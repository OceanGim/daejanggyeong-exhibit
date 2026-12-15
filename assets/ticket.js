/* #W43 입장권 발부 (디자인 #D-ticket2b 입장카드형). 이름은 이 기기의 캔버스에만 그리고 어디에도 보내거나 저장하지 않는다.
   QR은 assets/tk/qrcode.js(qrcode-generator 1.4.4, MIT)로 기기 안에서 만든다. 글꼴은 assets/tk/ (SIL OFL 1.1).
   좌표는 디자인 시안(검토_2026-12-15/D-ticket2/src/tk2.mjs)을 같은 글꼴로 잰 값(qa/W38/layout2.mjs → layout2.json). */
(function () {
  "use strict";
  const sec = document.getElementById("ticket"); if (!sec) return;
  const cs = document.currentScript; if (!cs || !cs.src) { sec.hidden = true; return; } // 단일 파일 사본 등: 자산 경로를 알 수 없으면 숨김
  const BASE = new URL(".", cs.src).href;
  const SITE = "https://oceangim.github.io/daejanggyeong-exhibit/";
  // 순번 서버 주소. 비어 있거나 응답이 없으면 큰 글자는 '입장권'만 쓴다(무작위 번호 없음). 서버에는 이름을 보내지 않는다.
  const COUNTER = "https://dj-ticket-counter.vercel.app/api/n";
  const LAY = {"feed":{"tk":[180,75,720,1200],"sc":[225.0,315.0,405.0,495.0,585.0,675.0,765.0,855.0],"scY":[75,1275],"scR":18.0,"eb":[232,150.0,616,160],"ttl":[232,211,616],"rules":[369.97,591.41],"l2":[470.97,542.69,58.8],"l3":657.41,"num":818.16,"fb":814.16,"grid":850.16,"dt":894.16,"nm":934.16,"dd":931.16,"perf":964,"qr":[232,1022,205],"st":[1066.2,1105.59,1133.59,1173.59,1200.19],"stx":465},"story":{"tk":[150,330,780,1260],"sc":[199.0,296.0,394.0,491.0,589.0,686.0,784.0,881.0],"scY":[330,1590],"scR":20.0,"eb":[206,407.5,668,418],"ttl":[206,465,668],"rules":[632.02,861.67],"l2":[736.02,813.84,63.8],"l3":925.67,"num":1097.11,"fb":1093.11,"grid":1135.11,"dt":1185.11,"nm":1228.11,"dd":1225.11,"perf":1265,"qr":[206,1327,205],"st":[1365.7,1409.5,1438.89,1484.28,1512.28],"stx":439}};
  // 제목 글자(D-logo2 글자 모양, 경판 기호 없음). viewBox 0 56.3 539.5 104.2
  const WMD = "M0 58.4L61.3 58.3L61.3 113.8L0 113.8L0 58.4ZM21.4 95.8L41 95.8L41 76.5L21.4 76.5L21.4 95.8Z M72.3 127.3L72.3 56.4L95.2 56.3L95.2 127.3Z M9.2 159.5C9.3 154.8 9.6 126.3 9.7 121.6L36.2 121.6L36 139.8L36.7 139.8C47.9 139.8 90.9 138.8 96.8 138.7L96.8 159.5L9.2 159.5Z M107.4 91.6C109.3 91.5 114.3 91.3 120.8 90.6C136.7 88.8 142.4 82.2 142.4 77.1L142.4 76.4L112 76.4L112 58.6L201.5 58.5L201.5 76.3L170.9 76.4L170.9 77C170.7 82.5 176.1 89.4 191.8 90.6C194.9 90.8 198 91 200.9 91C203 91 204.5 90.9 205.4 90.9L200.9 110.4C197.8 110.3 182.1 109.8 175 107.5C166.1 104.7 160.1 100.6 157.1 95.4L156.5 94.4L155.9 95.4C152.9 100.6 146.9 104.7 138 107.5C130.9 109.7 116 110.3 113 110.4L107.4 91.6Z M144 159.6C144 157.4 144.1 148.8 144.4 136.4L144.4 135.7L107.5 135.7L107.5 115.9L205.8 115.8L205.8 135.8L168.7 135.8L169.1 159.7L144 159.7Z M218 58.4L270 58.4L270 76.5L237 76.5L237 128.5L237.6 128.5C237.7 128.5 242 128.6 249.2 128.6C256.6 128.6 264.4 125.7 266.5 124.9L270.9 143C268.9 143.7 262.5 145.9 249.9 145.9C237.8 145.9 222.3 146 219.1 146Z M278 152L278 58.4L297 58.4L297 93L305 93L305 56.3L326 56.3L326 160L305 160L305 111L297 111L297 152Z M337 91.6C338.25 91.5 341.55 91.3 345.84 90.6C356.34 88.8 360.1 82.2 360.1 77.1L360.1 76.4L340.04 76.4L340.04 58.6L399.11 58.5L399.11 76.3L378.91 76.4L378.91 77C378.78 82.5 382.34 89.4 392.7 90.6C394.75 90.8 396.8 91 398.71 91C400.1 91 401.09 90.9 401.68 90.9L398.71 110.4C396.66 110.3 386.3 109.8 381.62 107.5C375.74 104.7 371.78 100.6 369.8 95.4L369.41 94.4L369.01 95.4C367.03 100.6 363.07 104.7 357.2 107.5C352.51 109.7 342.68 110.3 340.7 110.4L337 91.6Z M405 110.9L405 56.5L426.1 56.5L426.1 80.8L436.5 80.1L436.5 100.4L426.1 100.3L426.1 110.9Z M386.6 160.5C371.6 160.5 360.4 158.4 353.4 154.1C347.1 150.3 344 144.9 344 137.6C344 122.1 357.9 114.6 386.6 114.6C415.3 114.6 429.2 122.1 429.2 137.6C429.2 144.9 426.1 150.3 419.8 154.1C412.8 158.3 401.6 160.5 386.6 160.5ZM386.6 130.9C381.4 130.9 374.6 131.9 370.5 133.2C368.8 133.7 367.9 135 367.9 136.9C367.9 138.7 368.8 139.9 370.5 140.6L370.5 140.6C374.7 142 381.4 142.9 386.6 142.9C391.8 142.9 398.6 141.9 402.7 140.6L402.7 140.6C404.4 139.9 405.3 138.7 405.3 136.9C405.3 135 404.4 133.7 402.7 133.2C398.6 131.8 391.8 130.9 386.6 130.9Z M447.5 58.4L500.5 58.4C500.5 80 497.5 97 487.5 112L470.5 103C477.5 93 480.5 86 481 76.5L447.5 76.5Z M518.5 110.9L518.5 56.4L539.5 56.4L539.5 110.9ZM504.5 64L518.5 64L518.5 80L504.5 80ZM504.5 88L518.5 88L518.5 104L504.5 104Z M493.1 160.5C478.1 160.5 466.9 158.4 459.9 154.1C453.6 150.3 450.5 144.9 450.5 137.6C450.5 122.1 464.4 114.6 493.1 114.6C521.8 114.6 535.7 122.1 535.7 137.6C535.7 144.9 532.6 150.3 526.3 154.1C519.3 158.3 508.1 160.5 493.1 160.5ZM493.1 130.9C487.9 130.9 481.1 131.9 477 133.2C475.3 133.7 474.4 135 474.4 136.9C474.4 138.7 475.3 139.9 477 140.6L477 140.6C481.2 142 487.9 142.9 493.1 142.9C498.3 142.9 505.1 141.9 509.2 140.6L509.2 140.6C510.9 139.9 511.8 138.7 511.8 136.9C511.8 135 510.9 133.7 509.2 133.2C505.1 131.8 498.3 130.9 493.1 130.9Z";
  const T = {
    eyebrow: "공개 발언 기록 전시",
    main: ["할 때마다 달라지는", "말들을 기록합니다"],
    unit: "번째 입장권", fb: "입장권", who: "관람객", off: "일반 입장", dt: "발부일",
    k: "관람처", url: ["oceangim.github.io/", "daejanggyeong-exhibit"],
    disc: ["신전대협 제작 비공식 전시", "더불어민주당 및 모든 정당과 무관"]
  };
  const BG = "#0F335A";
  const $ = s => sec.querySelector(s);
  const img = $("[data-tk-img]"), on = $("[data-tk-on]"), nm = $("[data-tk-name]"), mk = $("[data-tk-mask]");
  const hint = $("[data-tk-hint]"), live = $("[data-tk-live]");
  const st = { fmt: "feed", n: null, blob: null, url: "", seq: 0, qr: null, ready: null };

  function loadScript(src) { return new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  async function count() {
    if (!COUNTER) return null;
    try {
      const c = new AbortController(), t = setTimeout(() => c.abort(), 2000);
      const r = await fetch(COUNTER, { method: "POST", signal: c.signal, cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer" });
      clearTimeout(t); const j = await r.json(); const n = parseInt(j && j.n, 10);
      return Number.isFinite(n) && n > 0 ? n : null;
    } catch (e) { return null; }
  }
  function qr() {
    const q = window.qrcode(0, "M"); q.addData(SITE); q.make();
    const n = q.getModuleCount(), m = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) m.push([c, r]);
    return { n, m };
  }
  function prep() {
    if (st.ready) return st.ready;
    const F = ['400 24px "TK Sans"', '500 24px "TK Sans"', '700 24px "TK Sans"', '900 42px "TK Sans"', '700 72px "TK Num"', '600 24px "TK Mont"'];
    st.ready = Promise.all([
      loadScript(BASE + "tk/qrcode.js").then(() => { st.qr = qr(); }),
      Promise.all(F.map(f => document.fonts.load(f, "입장권 0123456789 abc./-")))
    ]);
    return st.ready;
  }
  const kst = () => { const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()).split("-"); return `${p[0]}. ${p[1]}. ${p[2]}`; };
  // 이름 가리기: 2자 → 첫 글자 + ○, 3자 이상 → 첫·끝 글자만 남김. 결과는 [글자, 가림여부] 목록
  function nameParts() {
    const v = (nm.value || "").trim().replace(/\s+/g, " ");
    if (!on.checked || !v) return null;
    const c = [...v].slice(0, 10);
    if (!mk.checked || c.length < 2) return c.map(ch => [ch, false]);
    if (c.length === 2) return [[c[0], false], ["○", true]];
    return c.map((ch, i) => [i === 0 || i === c.length - 1 ? ch : "○", i > 0 && i < c.length - 1]);
  }
  function rr(x, y, w, h, r, ctx) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  // CSS linear-gradient(각도) → 캔버스 그라데이션(같은 상자)
  function cssGrad(x, X, Y, W, H, deg, stops) {
    const a = deg * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a), len = Math.abs(W * dx) + Math.abs(H * dy), cx = X + W / 2, cy = Y + H / 2;
    const g = x.createLinearGradient(cx - dx * len / 2, cy - dy * len / 2, cx + dx * len / 2, cy + dy * len / 2);
    stops.forEach(s => g.addColorStop(s[0], s[1])); return g;
  }

  function draw(fmt) {
    const S = fmt === "story", L = LAY[fmt], W = 1080, H = S ? 1920 : 1350;
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const x = cv.getContext("2d"), LS = "letterSpacing" in x;
    const font = (w, size, fam) => `${w} ${size}px ${fam || '"TK Sans"'}, sans-serif`;
    const set = (f, ls, size) => { x.font = f; if (LS) x.letterSpacing = (ls == null ? -0.02 : ls) * size + "px"; };
    const wid = (s, w, size, ls, fam) => { set(font(w, size, fam), ls, size); return x.measureText(s).width; };
    const txt = (s, X, Y, w, size, ls, al, fam) => { set(font(w, size, fam), ls, size); x.fillStyle = "#fff"; x.textAlign = al || "left"; x.textBaseline = "alphabetic"; x.fillText(s, X, Y); return x.measureText(s).width; };
    const [tx, ty, tw, th] = L.tk, cx = tx + tw / 2, [px, , pw] = L.eb, pr = px + pw;
    x.fillStyle = BG; x.fillRect(0, 0, W, H);
    // 카드: D-logo2 그라데이션(165°) 위에 위쪽만 남색을 42%→0%로 덮음
    rr(tx, ty, tw, th, 28, x);
    x.fillStyle = cssGrad(x, tx, ty, tw, th, 165, [[0, "#2BA84A"], [.34, "#14A0A0"], [.68, "#0E6FC0"], [1, "#1F4FA6"]]); x.fill();
    x.fillStyle = cssGrad(x, tx, ty, tw, th, 180, [[0, "rgba(15,51,90,.42)"], [.4, "rgba(15,51,90,.32)"], [.7, "rgba(15,51,90,.12)"], [1, "rgba(15,51,90,0)"]]); x.fill();
    // 위·아래 절취 홈
    x.fillStyle = BG; L.scY.forEach(y => L.sc.forEach(c => { x.beginPath(); x.arc(c, y, L.scR, 0, Math.PI * 2); x.fill(); }));
    // 머리말(양옆 선)
    { const [, ey, , eb] = L.eb, w = txt(T.eyebrow, cx, eb, 500, S ? 24 : 23, null, "center"); x.fillStyle = "#fff";
      x.fillRect(px, ey - 1, cx - w / 2 - 18 - px, 2); x.fillRect(cx + w / 2 + 18, ey - 1, pr - (cx + w / 2 + 18), 2); }
    // 제목
    { const [gx, gy, gw] = L.ttl, k = gw / 539.5; x.save(); x.translate(gx, gy - 56.3 * k); x.scale(k, k); x.fillStyle = "#fff"; x.fill(new Path2D(WMD)); x.restore(); }
    x.fillStyle = "#fff"; L.rules.forEach(y => x.fillRect(px, y, pw, 2));
    // #W43c(팀장): 본문 두 줄만 굵게 가운데. 긴 줄이 제목 폭을 넘지 않게 크기 맞춤
    { let f = L.l2[2] * 1.5; const mw = s => Math.max(...T.main.map(r => wid(r, 900, s, -0.04)));
      if (mw(f) > pw) f = Math.floor(f * pw / mw(f) * 10) / 10;
      // #W43d(팀장 7a8c9a7): 1.5배, 두 줄 묶음을 두 가로선 사이 세로 가운데(실제 글자 높이 기준)
      set(font(900, f), -0.04, f);
      const m0 = x.measureText(T.main[0]), m1 = x.measureText(T.main[1]);
      const lh = f * 1.22, top = -m0.actualBoundingBoxAscent, bot = lh + m1.actualBoundingBoxDescent;
      const mid = (L.rules[0] + 2 + L.rules[1]) / 2, b0 = mid - (top + bot) / 2;
      T.main.forEach((r, i) => txt(r, cx, b0 + i * lh, 900, f, -0.04, "center")); }
    // 순번: 있으면 'N 번째 입장권', 없으면 '입장권'만
    // #W43e(팀장): 1.5배, 아래 두 가로선(본문 아래 선 ~ 관람객 위 선) 사이 세로 가운데(실제 글자 높이 기준), 폭 넘치면 줄임
    { const band0 = L.rules[1] + 2, band1 = L.grid, mid = (band0 + band1) / 2;
      const box = (s, w, f, ls, fam) => { set(font(w, f, fam), ls, f); const m = x.measureText(s); return [m.width, m.actualBoundingBoxAscent, m.actualBoundingBoxDescent]; };
      if (st.n) { const ns = String(st.n); let fn = (S ? 80 : 72) * 1.5, fu = (S ? 38 : 34) * 1.5, g = 15;
        const tot = () => box(ns, 700, fn, -0.01, '"TK Num"')[0] + g + box(T.unit, 900, fu, -0.04)[0];
        if (tot() > pw) { const k = Math.floor(pw / tot() * 1000) / 1000; fn *= k; fu *= k; g *= k; }
        const A = box(ns, 700, fn, -0.01, '"TK Num"'), B = box(T.unit, 900, fu, -0.04), s0 = cx - (A[0] + g + B[0]) / 2;
        const asc = Math.max(A[1], B[1]), dsc = Math.max(A[2], B[2]), y = mid + (asc - dsc) / 2;
        txt(ns, s0, y, 700, fn, -0.01, "left", '"TK Num"'); txt(T.unit, s0 + A[0] + g, y, 900, fu, -0.04); }
      else { let f = (S ? 56 : 50) * 1.5; const w0 = box(T.fb, 900, f, -0.04)[0]; if (w0 > pw) f = Math.floor(f * pw / w0 * 10) / 10;
        const [, asc, dsc] = box(T.fb, 900, f, -0.04); txt(T.fb, cx, mid + (asc - dsc) / 2, 900, f, -0.04, "center"); } }
    // 관람객 | 발부일
    x.fillStyle = "#fff"; x.fillRect(px, L.grid, pw, 2);
    txt(T.who, px, L.dt, 400, S ? 22 : 21); txt(T.dt, pr, L.dt, 400, S ? 22 : 21, null, "right");
    const dw = txt(kst(), pr, L.dd, 600, S ? 34 : 31, 0, "right", '"TK Mont"');
    { const parts = nameParts(), ns = S ? 34 : 31, max = pr - dw - 30 - px;
      if (parts) {
        const F = '"TK Name", "TK Sans"', k = .58;
        const meas = s => parts.reduce((t, [c, m]) => t + (m ? wid(c, 700, s * k, null, F) + s * k * .12 : wid(c, 700, s, null, F)), 0);
        let s = ns; while (s > 18 && meas(s) > max) s -= 1;
        let nx = px;
        parts.forEach(([c, m]) => {
          if (m) { x.globalAlpha = .8; nx += s * k * .06; nx += txt(c, nx, L.nm - s * k * .22, 700, s * k, null, "left", F); nx += s * k * .06; x.globalAlpha = 1; }
          else nx += txt(c, nx, L.nm, 700, s, null, "left", F);
        });
      } else txt(T.off, px, L.nm, 700, ns);
    }
    // 절취선(점선 + 양옆 홈)
    { const py = L.perf; x.strokeStyle = "rgba(255,255,255,.85)"; x.lineWidth = 3; x.setLineDash([6, 3]); x.beginPath(); x.moveTo(tx + 36, py + 20.5); x.lineTo(tx + tw - 36, py + 20.5); x.stroke(); x.setLineDash([]);
      x.fillStyle = BG; [tx, tx + tw].forEach(c => { x.beginPath(); x.arc(c, py + 20, 20, 0, Math.PI * 2); x.fill(); }); }
    // QR(흰 바탕, 남색 모듈 5px, 여백 4모듈)
    { const [qx, qy, qw] = L.qr; x.fillStyle = "#fff"; rr(qx, qy, qw, qw, 12, x); x.fill();
      if (st.qr) { const n = st.qr.n, m = Math.floor(qw / (n + 8)), o = Math.round((qw - m * n) / 2); x.fillStyle = BG; st.qr.m.forEach(([c, r]) => x.fillRect(qx + o + c * m, qy + o + r * m, m, m)); } }
    { const X = L.stx, Y = L.st; txt(T.k, X, Y[0], 400, S ? 22 : 21);
      txt(T.url[0], X, Y[1], 600, S ? 21 : 20, 0, "left", '"TK Mont"'); txt(T.url[1], X, Y[2], 600, S ? 21 : 20, 0, "left", '"TK Mont"');
      txt(T.disc[0], X, Y[3], 500, S ? 20 : 19); txt(T.disc[1], X, Y[4], 500, S ? 20 : 19); }
    return cv;
  }
  async function render() {
    const my = ++st.seq;
    await prep();
    if (nameParts()) await document.fonts.load('700 56px "TK Name"', nm.value).catch(() => {});
    if (my !== st.seq) return;
    const cv = draw(st.fmt);
    const blob = await new Promise(r => cv.toBlob(r, "image/png"));
    if (my !== st.seq || !blob) return;
    if (st.url) URL.revokeObjectURL(st.url);
    st.blob = blob; st.url = URL.createObjectURL(blob);
    img.width = 1080; img.height = st.fmt === "story" ? 1920 : 1350; img.src = st.url; img.dataset.fmt = st.fmt;
    sec.dataset.tkReady = st.fmt + ":" + my;
  }
  let tmr = 0; const later = () => { clearTimeout(tmr); tmr = setTimeout(render, 150); };
  const fname = () => `minjudaejanggyeong-ticket-${st.fmt}.png`;
  const inApp = /KAKAOTALK|Instagram|FBAN|FBAV|FB_IAB|NAVER\(inapp|Line\/|DaumApps|everytimeApp|; wv\)/i.test(navigator.userAgent);
  const say = t => { live.textContent = ""; setTimeout(() => { live.textContent = t; }, 30); };
  function showHint() { hint.hidden = false; img.scrollIntoView({ block: "center", behavior: "smooth" }); say(hint.textContent); }
  function download() { const a = document.createElement("a"); a.href = st.url; a.download = fname(); document.body.appendChild(a); a.click(); a.remove(); }
  // 순번: 페이지를 볼 때가 아니라 이 세션에서 처음 저장·공유할 때 한 번만 올리고, 같은 세션에선 같은 번호를 다시 쓴다. 실패·2초 초과면 번호 없이 "입장권".
  let tried = false;
  async function issue() {
    if (st.n || tried) return; tried = true;
    let n = null; try { n = parseInt(sessionStorage.getItem("djTkN"), 10) || null; } catch (e) {}
    if (!n) { n = await count(); if (n) try { sessionStorage.setItem("djTkN", String(n)); } catch (e) {} }
    if (n) { st.n = n; st.blob = null; }
  }
  async function ensure() { await issue(); if (!st.blob || tmr) { clearTimeout(tmr); tmr = 0; await render(); } }
  // #W45 저장·공유가 실제로 끝나면 전시로 부드럽게 내려간다. 인앱(길게 눌러 저장 안내)·공유 취소는 그대로 머문다
  const RMq = matchMedia("(prefers-reduced-motion: reduce)");
  function advance() { const ex = document.getElementById("exhibit"); if (ex) setTimeout(() => ex.scrollIntoView({ block: "start", behavior: RMq.matches ? "auto" : "smooth" }), 700); }
  $("[data-tk-save]").addEventListener("click", async () => { await ensure(); if (inApp) return showHint(); download(); advance(); });
  $("[data-tk-share]").addEventListener("click", async () => {
    await ensure(); if (inApp) return showHint();
    const f = new File([st.blob], fname(), { type: "image/png" });
    if (navigator.canShare && navigator.share && navigator.canShare({ files: [f] })) {
      try { await navigator.share({ files: [f] }); advance(); } catch (e) { if (e && e.name !== "AbortError") { download(); advance(); } }
    } else { download(); advance(); }
  });
  const cp = $("[data-tk-copy]"), cpT = cp.textContent;
  cp.addEventListener("click", async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(SITE); ok = true; } catch (e) {
      const t = document.createElement("textarea"); t.value = SITE; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select();
      try { ok = document.execCommand("copy"); } catch (e2) { ok = false; } t.remove();
    }
    if (ok) { cp.textContent = "복사했습니다"; say("복사했습니다"); setTimeout(() => { cp.textContent = cpT; }, 1800); }
  });
  sec.querySelectorAll("[data-tk-fmt]").forEach(b => b.addEventListener("click", () => {
    st.fmt = b.dataset.tkFmt; sec.querySelectorAll("[data-tk-fmt]").forEach(o => o.setAttribute("aria-pressed", String(o === b))); render();
  }));
  nm.addEventListener("input", later); on.addEventListener("change", () => { nm.disabled = !on.checked; mk.disabled = !on.checked; render(); }); mk.addEventListener("change", render);
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); render(); } }, { rootMargin: "600px 0px" });
  io.observe(sec);
})();
