/* 민주대장경 목업 공통 엔진: 데이터 로드 · 특별 전시 · 의원 그리드 · 필터 · 발언 팝업
 * 각 목업 페이지는 DJ.init({...}) 에 자기 카드 템플릿만 넘깁니다.
 * 데이터는 공개용 번들 assets/data_verified.js(qa/build_public.py 생성) 하나만 읽습니다. http·file 모두 같음. 없으면 예시 데이터.
 */
window.DJ = (function () {
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const SHOW_BOX = ["main", "event", "non_impeachment"];          // 이 세 종류만 화면에 씀
  const ymd = d => d ? d.replace(/-/g, ".") : "";
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } };
  const SRC_NAME = { "record.assembly.go.kr": "국회 회의록", "theminjoo.kr": "더불어민주당 누리집", "likms.assembly.go.kr": "의안정보시스템", "law.go.kr": "국가법령정보센터", "x.com": "X 원문" };
  /* 화면 표기 문구(검증 단계에서 확정) */
  const NOTE = {
    N01: "2024. 7. 2. 국회의장 우원식, 김홍일 방통위원장 탄핵소추안 보고 직후",
    N03: "검찰 내부망 게시글의 주장을 요약하며",
    N25: "봉건우 대변인의 헌재 판시 요약(헌재 결정문 원문 아님)"
  };

  /* 공개용 번들 → 화면용 구조 */
  function normalize(sj, cj, sample) {
    const members = (cj.members || cj.cosponsors || cj).map(m => ({
      id: "m" + String(m.order).padStart(3, "0"), order: m.order, name: m.display_name || m.name, plainName: m.name,
      party: m.party, district: m.district, photo: null /* 사진 사용 허락 전: 자리표시 */, member_page: m.member_page,
      role: m.role_on_bill === "대표발의" ? "대표발의 · 공동발의자" : "공동발의자"
    }));
    const byName = {}; members.forEach(m => (byName[m.plainName] = byName[m.plainName] || []).push(m));
    const all = (sj.statements || sj).filter(x => SHOW_BOX.includes(x.box));
    all.forEach(x => {
      x.venue = (x.venue || "").replace(/\s*@\S+/g, "");             // S01: 계정 아이디 표기 안 함
      if (x.party_at_time) x.party_at_time = x.party_at_time.replace(/\s*—\s*\S+\.json/g, ""); // D01: 내부 파일명 표기 제거
      // 내부 ID(N04 등)가 맥락에 섞여 있으면 날짜 표기로 바꿈 (데이터 파일은 그대로)
      ["context", "quote_full_context"].forEach(k => {
        if (typeof x[k] === "string") x[k] = x[k].replace(/(?<![A-Za-z0-9])([NSDL]\d{2})(?!\d)([와과](?=\s))?\s*/g, (_, id, pt) => {
          const r = all.find(y => y.id === id);
          return r ? ymd(r.date) + (pt ? " 기록과 " : " ") : "";
        });
      });
      if (x.quote_full_context_display === false) x.quote_full_context = null;
      const hit = byName[x.speaker];
      if (hit && hit.length === 1 && !x.speaker_group) x.member_id = hit[0].id;   // 관련 기록(event·non_impeachment)도 본인 카드에 태그와 함께 연결
    });
    all.sort((a, b) => (a.date || "").localeCompare(b.date || "") || (a.seq || 0) - (b.seq || 0) || a.id.localeCompare(b.id));
    const s01 = all.find(x => x.id === "S01");
    const vr = sj.vote_record || {}, meta = cj.meta || {};
    const president = {
      title: "대통령 발언",
      items: s01 ? [s01] : [],
      timeline: [
        s01 && { date: ymd(s01.date), label: "대통령 X 게시글" },
        meta.proposed && { date: ymd(meta.proposed), label: "대법원장 탄핵소추안 발의 (의안정보시스템)" },
        vr.plenary_vote && { date: ymd(vr.plenary_vote.date), label: "본회의 가결 (국회 회의록)" }
      ].filter(Boolean)
    };
    const parties = meta.by_party ? Object.entries(meta.by_party) : [];
    const dates = all.map(x => x.date).filter(Boolean).sort();
    const ym = d => d.slice(0, 7).replace("-", ".");
    return {
      cosponsors: members, statements: all, president, parties, sample,
      records: all.filter(x => x.box === "main" && x.id !== "S01"),
      related: all.filter(x => x.box !== "main"),
      reference: (sj.statements || sj).filter(x => x.box === "reference" && x.excerpt),   // 맥락 연표(허용 목록만, 빌드에서 거름)
      range: dates.length ? ym(dates[0]) + " ~ " + ym(dates[dates.length - 1]) : ""
    };
  }

  async function load() {
    if (window.DJ_VERIFIED) return Object.assign(normalize(DJ_VERIFIED.statements, DJ_VERIFIED.cosponsors, false), { via: "bundle" });
    const ph = window.DJ_PLACEHOLDER;   // 검증 데이터가 없을 때만 예시 자리
    return { cosponsors: ph.cosponsors, statements: ph.statements, president: ph.president, parties: ph.parties, sample: true, records: [], related: [], range: "", via: "placeholder" };
  }

  function photo(m) {
    if (m && m.photo) return `<img src="${esc(m.photo)}" alt="${esc(m.name)} 의원 (${esc(m.party)}, ${esc(m.district)}) 국회 공식 프로필 사진" loading="lazy">`;
    return '<svg viewBox="0 0 120 150" aria-hidden="true" class="sil"><rect width="120" height="150" fill="currentColor" opacity=".10"/><circle cx="60" cy="58" r="26" fill="currentColor" opacity=".32"/><path d="M14 150c4-34 24-50 46-50s42 16 46 50z" fill="currentColor" opacity=".32"/></svg>';
  }

  function badge(v) {
    if (v === "primary_confirmed") return '<span class="dj-badge ok"><i aria-hidden="true">✓</i> 1차 출처 확인</span>';
    if (v === "official_mirror_confirmed") return '<span class="dj-badge press"><i aria-hidden="true">≡</i> 공식 게재본만 · 원문 확인 대기</span>';
    if (v === "press_confirmed") return '<span class="dj-badge press"><i aria-hidden="true">≡</i> 언론 보도만 · 원문 확인 대기</span>';
    return '<span class="dj-badge wait"><i aria-hidden="true">⋯</i> 1차 출처 확인 대기</span>';
  }

  /* 검수 E1·E2: 원문은 1차 출처 확인(primary_confirmed)일 때만 싣는다. 그 외에는 안내 한 줄 + 상태 배지. */
  const PENDING = "1차 출처 확인 전이라 원문을 싣지 않습니다.";
  const isPrimary = st => !!(st && st.verification === "primary_confirmed" && st.quote);
  const quoteHTML = (st, cls) => isPrimary(st)
    ? `<div class="${cls}">“${esc(st.quote)}”</div>`
    : `<div class="${cls} dj-pend">${PENDING}</div>`;
  const srcLink = st => st.primary_source
    ? `<a href="${esc(st.primary_source)}" target="_blank" rel="noopener">${esc(st.source_label || SRC_NAME[host(st.primary_source)] || "원문")} 보기</a>`
    : "1차 출처 없음";
  const when = st => esc(ymd(st.date) + (st.time ? " " + st.time : ""));
  const who = st => esc(st.speaker) + (st.role_at_time ? " · " + esc(st.role_at_time) : "") + (st.party_at_time ? " · " + esc(st.party_at_time) : "");
  const RELATED_LABEL = { event: "관련 사건 기록", non_impeachment: "탄핵 외 발언" };

  /* 발언 한 건 (#W6 발췌 우선): 기본 = 날짜·발언자·발췌(크게)·1차 출처 배지·[맥락 보기]
   * 접힌 부분 = 화면 안내·맥락·발언 전문·앞뒤 맥락·발언자 직함·일시·장소·출처 링크. 지우지 않고 접기만 함. */
  const NOTE_OPEN = { N25: 1 };   // 발언 주체를 밝히는 안내(요약·원문 아님)는 접지 않음
  let foldSeq = 0;
  function recordHTML(st, opt) {
    opt = opt || {};
    const prim = isPrimary(st), fid = "dj-fold-" + (++foldSeq);
    const ex = prim ? (st.excerpt || st.quote) : "";
    const same = prim && ex === st.quote;
    const full = prim && st.quote_full_context && st.quote_full_context !== st.quote
      ? `<details class="dj-full"><summary>앞뒤 맥락 원문</summary><p>${esc(st.quote_full_context)}</p></details>` : "";
    const note = NOTE[st.id] ? `<p class="dj-note-line">${esc(NOTE[st.id])}</p>` : "";
    const head = prim
      ? `<div class="dj-slot-ex${same ? " dj-slot-quote" : ""}">“${esc(ex)}”</div>`
      : quoteHTML(st, "dj-slot-ex");
    return `<section class="dj-slot dj-entry" data-sid="${esc(st.id)}">
      <p class="dj-slot-period"><b>${esc(ymd(st.date))}</b>${opt.noWho ? "" : ` <span class="dj-who">${esc(st.speaker)}</span>`}${RELATED_LABEL[st.box] ? ` <span class="dj-tag">${RELATED_LABEL[st.box]}</span>` : ""}${st.speaker_group ? ' <span class="dj-tag">단체 발언</span>' : ""}</p>
      ${NOTE_OPEN[st.id] ? note : ""}${head}
      <div class="dj-fold-bar">${badge(st.verification)}<button type="button" class="dj-fold-btn" aria-expanded="false" aria-controls="${fid}">맥락 보기</button></div>
      <div class="dj-fold" id="${fid}" hidden>
      ${NOTE_OPEN[st.id] ? "" : note}
      ${st.context ? `<p class="dj-slot-ctx"><span>맥락</span> ${esc(st.context)}</p>` : ""}
      ${prim && !same ? `<p class="dj-fold-lbl">발언 전문</p><div class="dj-slot-quote">“${esc(st.quote)}”</div>` : ""}${full}
      <dl class="dj-slot-meta"><dt>발언자</dt><dd>${who(st)}</dd><dt>일시·장소</dt><dd>${when(st)} · ${esc(st.venue || "")}</dd>
      <dt>출처</dt><dd>${srcLink(st)} ${badge(st.verification)}</dd></dl></div></section>`;
  }
  /* 맥락 보기 / 접기 (버튼 + aria-expanded, 키보드는 버튼 기본 동작) */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(".dj-fold-btn"); if (!b) return;
    const box = document.getElementById(b.getAttribute("aria-controls")); if (!box) return;
    const open = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", String(open)); box.hidden = !open; b.textContent = open ? "맥락 접기" : "맥락 보기";
  });

  /* 맥락 연표(box reference): 발언 카드가 아님. 접힌 한 줄 목록, 얼굴 카드에 연결하지 않음 */
  function referenceHTML(data) {
    const r = (data && data.reference) || []; if (!r.length) return "";
    return `<details class="dj-ref"><summary>맥락 연표 <span class="dj-tag">권한 표현 없음 · 사건 흐름 참고용</span> (${r.length})</summary><ol>${
      r.map(x => `<li><b>${esc(ymd(x.date))}</b> · ${esc(x.speaker || "")}${x.speaker_group ? " (단체)" : ""} · ${esc(x.venue || "")} · “${esc(x.excerpt)}” · ${srcLink(x)}</li>`).join("")}</ol></details>`;
  }

  function memberModal(m, sts) {
    const mine = sts.filter(s => s.member_id === m.id);
    const body = mine.length ? mine.map(s => recordHTML(s, { noWho: false })).join("")
      : `<section class="dj-slot empty"><div class="dj-slot-quote">이 전시의 수록 기준(‘고유 권한’·‘통치행위’·‘탄핵소추권’ 관련 1차 출처 발언)에 해당하는 기록이 없습니다.</div></section>`;
    return `<header class="dj-m-head"><div class="dj-m-photo">${photo(m)}</div>
      <div><p class="dj-m-party">${esc(m.party)} · ${esc(m.role || "공동발의자")}</p><h2 class="dj-m-name" id="dj-m-title">${esc(m.name)}</h2>
      <p class="dj-m-sub">${esc(m.district || "")}${m.sample ? ' <span class="dj-badge sample">예시</span>' : ""}</p></div></header>
      <div class="dj-m-body dj-m-list">${body}</div>
      <p class="dj-m-foot">대법원장 탄핵소추안 <b>공동발의자</b> 명단입니다. 무기명 투표라 개인별 표결 내용은 공개되지 않습니다. · 오류 제보 자리</p>`;
  }

  function presidentModal(it, pres) {
    return `<header class="dj-m-head"><div class="dj-m-photo">${photo(null)}</div>
      <div><p class="dj-m-party">[특별 전시]</p><h2 class="dj-m-name" id="dj-m-title">${esc(pres.title)}</h2><p class="dj-m-sub">${esc(it.speaker || "")} ${esc(it.role_at_time || "")}${it.sample ? ' <span class="dj-badge sample">예시</span>' : ""}</p></div></header>
      <div class="dj-m-body dj-m-list">${it.speaker ? recordHTML(it) : `<section class="dj-slot">${quoteHTML(it, "dj-slot-quote")}</section>`}</div>
      <p class="dj-m-foot">원문 링크는 본인 게시물입니다. 인용된 일반인 계정은 화면에 싣지 않습니다.</p>`;
  }

  function mountModal(cls) {
    const w = document.createElement("div");
    w.className = "dj-modal " + (cls || ""); w.hidden = true;
    w.innerHTML = '<div class="dj-backdrop" data-close></div><div class="dj-panel" role="dialog" aria-modal="true" aria-labelledby="dj-m-title"><span class="dj-handle" aria-hidden="true"></span><button type="button" class="dj-close" data-close aria-label="닫기">×</button><div class="dj-content"></div></div>';
    document.body.appendChild(w);
    let last = null;
    const close = () => { if (w.hidden) return; w.hidden = true; document.body.classList.remove("dj-lock"); if (last) last.focus(); };
    w.addEventListener("click", e => { if (e.target.closest("[data-close]")) close(); });
    document.addEventListener("keydown", e => {
      if (w.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "Tab") { // 포커스 가두기
        const f = [...w.querySelectorAll('button,a[href],[tabindex]:not([tabindex="-1"])')]; if (!f.length) return;
        const a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
    // 모바일 시트: 손잡이·패널 맨 위에서 아래로 쓸어 닫기
    const panel = w.querySelector(".dj-panel"); let y0 = null, dy = 0;
    panel.addEventListener("touchstart", e => { if (panel.scrollTop <= 0) { y0 = e.touches[0].clientY; dy = 0; } }, { passive: true });
    panel.addEventListener("touchmove", e => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); panel.style.transform = dy ? `translateY(${dy}px)` : ""; }, { passive: true });
    panel.addEventListener("touchend", () => { if (y0 == null) return; panel.style.transform = ""; if (dy > 90) close(); y0 = null; });
    return html => { last = document.activeElement; w.querySelector(".dj-content").innerHTML = html; w.hidden = false; document.body.classList.add("dj-lock"); w.querySelector(".dj-panel").scrollTop = 0; w.querySelector(".dj-close").focus(); };
  }

  /* opts: grid(el), card(m, photoHTML, hasQuote) → html, president(el), presItem(it, i) → html,
           timeline(el), timelineItem(t, i) → html, modalClass, chipsEl */
  async function init(opts) {
    const data = await load();
    api.data = data;
    const open = mountModal(opts.modalClass);
    const qn = {}, rn = {}; data.statements.forEach(s => { if (!s.member_id) return; const o = s.box === "main" ? qn : rn; o[s.member_id] = (o[s.member_id] || 0) + 1; });
    if (data.range) document.querySelectorAll("[data-range]").forEach(el => el.textContent = data.range);
    if (!data.sample) {
      document.querySelectorAll(".dj-note").forEach(el => { if (!el.classList.contains("dj-disc")) el.innerHTML = el.innerHTML.replace(/모든 이름·사진·발언은.*$/, "이름·발언은 <b>검증 데이터</b>, 사진은 사용 허락 전이라 <b>자리표시</b>입니다."); });
      document.querySelectorAll(".dj-mock").forEach(el => el.textContent = el.textContent.replace("예시 데이터", "검증 데이터 · 사진 자리"));
    }
    const recs = document.querySelector("[data-records]"), rel = document.querySelector("[data-related]");
    if (recs) recs.innerHTML = data.records.length ? data.records.map(st => recordHTML(st)).join("") : '<p class="dj-empty">검증 데이터를 불러오지 못했습니다.</p>';
    if (rel) rel.innerHTML = data.related.map(st => recordHTML(st)).join("");
    const refEl = rel || recs; if (refEl && data.reference && data.reference.length) refEl.insertAdjacentHTML("afterend", referenceHTML(data));
    document.querySelectorAll("[data-records-count]").forEach(el => el.textContent = data.records.length);
    const quoted = { has: id => !!(qn[id] || rn[id]) };
    const order = data.parties.map(p => p[0]);
    data.cosponsors.sort((a, b) => (order.indexOf(a.party) - order.indexOf(b.party)) || a.name.localeCompare(b.name, "ko"));

    if (opts.president && opts.presItem) {
      opts.president.innerHTML = data.president.items.map((it, i) => `<button type="button" class="dj-pres" data-i="${i}">${opts.presItem(it, i, badge(it.verification))}</button>`).join("");
      opts.president.addEventListener("click", e => { const b = e.target.closest(".dj-pres"); if (b) open(presidentModal(data.president.items[b.dataset.i], data.president)); });
    }
    if (opts.timeline && opts.timelineItem) opts.timeline.innerHTML = data.president.timeline.map(opts.timelineItem).join("");

    if (opts.chipsEl) {
      const chips = [["all", "전체 " + data.cosponsors.length]].concat(data.parties.map(([p, c]) => [p, p + " " + c]), [["quote", "발언 기록 있음"]]);
      opts.chipsEl.innerHTML = chips.map(([k, l], i) => `<button type="button" class="dj-chip${i ? "" : " on"}" data-filter="${esc(k)}" aria-pressed="${i ? "false" : "true"}">${esc(l)}</button>`).join("");
    }
    let filter = "all", term = "", list = [], shown = 0;
    const BATCH = 60;
    const sentinel = document.createElement("div"); sentinel.className = "dj-sentinel"; sentinel.style.height = "1px";
    opts.grid.after(sentinel);
    const cardHTML = (m, i) => {
      const n = qn[m.id] || 0, r = rn[m.id] || 0;
      const lbl = n ? "기록 " + n + "건" : r ? "관련 기록 " + r + "건" : "기록 없음";
      const rec = `<span class="dj-rec${n || r ? " has" : ""}">${lbl}</span>`;
      return `<button type="button" class="dj-card" data-id="${m.id}" aria-label="${esc(m.name)} · ${esc(m.party)} · ${n ? "발언 기록 " + n + "건" : r ? "관련 기록 " + r + "건" : "발언 기록 없음"} · 자세히 보기">${opts.card(m, photo(m), n || r, rec, i)}</button>`;
    };
    const more = () => {
      if (shown >= list.length) return;
      const next = list.slice(shown, shown + BATCH);
      opts.grid.insertAdjacentHTML("beforeend", next.map((m, k) => cardHTML(m, shown + k)).join(""));
      shown += next.length;
    };
    const draw = () => {
      const t = term.trim();
      list = data.cosponsors.filter(m => (filter === "all" || (filter === "quote" ? quoted.has(m.id) : m.party === filter)) && (!t || m.name.includes(t) || (m.district || "").includes(t)));
      opts.grid.innerHTML = ""; shown = 0; more();
      if (!list.length) opts.grid.innerHTML = '<p class="dj-empty">조건에 맞는 공동발의자가 없습니다.</p>';
      document.querySelectorAll("[data-count]").forEach(el => el.textContent = list.length);
    };
    if ("IntersectionObserver" in window) new IntersectionObserver(es => { if (es[0].isIntersecting) more(); }, { rootMargin: "800px 0px" }).observe(sentinel);
    else window.addEventListener("scroll", () => more());
    DJ.renderAll = () => { while (shown < list.length) more(); };
    document.querySelectorAll("[data-search]").forEach(inp => inp.addEventListener("input", () => { term = inp.value; draw(); }));
    opts.grid.addEventListener("click", e => { const b = e.target.closest(".dj-card"); if (b) open(memberModal(data.cosponsors.find(m => m.id === b.dataset.id), data.statements)); });
    document.addEventListener("click", e => {
      const c = e.target.closest("[data-filter]"); if (!c) return;
      filter = c.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach(x => { const on = x === c; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
      draw();
    });
    draw();
    document.documentElement.dataset.djReady = "1";
    return data;
  }

  /* #W12: 날짜축 라벨의 괄호 출처는 따로 한 줄(끝줄 한 낱말 방지) */
  const axisLabel = l => esc(l || "").replace(/ \(([^)]*)\)$/, '<span class="dj-ax-src">($1)</span>');
  const api = { init, photo, badge, esc, isPrimary, PENDING, recordHTML, referenceHTML, memberModal, presidentModal, load, mountModal, ymd, axisLabel };
  return api;
})();
