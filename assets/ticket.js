(function() {
  "use strict";
  const sec = document.getElementById("ticket");
  if (!sec) return;
  const cs = document.currentScript;
  if (!cs || !cs.src) {
    sec.hidden = true;
    return;
  }
  const BASE = new URL(".", cs.src).href;
  const SITE = "https://oceangim.github.io/daejanggyeong-exhibit/";
  const COUNTER = "https://dj-ticket-counter.vercel.app/api/n";
  const LAY = { "feed": { "tk": [90, 146.42, 900, 1057.16], "top": [90, 146.42, 900, 66], "wm": [138, 260.42, 500, 115.88], "gl": [138, 396.3, 150, 4], "tally": [138, 672.98, 804, 102.59], "who": [138, 795.58, 804, 85], "perf": [90, 906.58, 900, 36], "stub": [90, 942.58, 900, 261], "qr": [737, 970.58, 205, 205], "cells": [[139, 673.98, 267.33, 100.59], [406.33, 673.98, 267.33, 100.59], [673.66, 673.98, 267.34, 100.59]], "b_top": 186.42, "b_num": 497.3, "b_tag1": 559.3, "b_tag2": 601.14, "b_meta": 644.98, "b_c0": 707.98, "b_c1": 707.98, "b_c2": 707.98, "b_v0": 749.98, "b_v1": 749.98, "b_v2": 749.98, "b_wl": 845.58, "b_wn": 845.58, "b_dt1": 1027.08, "b_dd1": 1058.08, "b_dt2": 1101.08, "b_dd2": 1132.08, "x": 138, "wnx": 237.97 }, "story": { "tk": [110, 343.75, 860, 1232.48], "top": [110, 343.75, 860, 75], "wm": [166, 474.75, 620, 143.69], "gl": [166, 648.44, 150, 4], "tally": [166, 986.44, 748, 121.8], "who": [166, 1138.23, 748, 93], "perf": [110, 1267.23, 860, 36], "stub": [110, 1303.23, 860, 273], "qr": [709, 1337.23, 205, 205], "cells": [[167, 987.44, 248.66, 119.8], [415.66, 987.44, 248.67, 119.8], [664.33, 987.44, 248.67, 119.8]], "b_top": 388.75, "b_num": 778.44, "b_tag1": 857.44, "b_tag2": 903.94, "b_meta": 948.44, "b_c0": 1027.44, "b_c1": 1027.44, "b_c2": 1027.44, "b_v0": 1074.44, "b_v1": 1074.44, "b_v2": 1074.44, "b_wl": 1194.23, "b_wn": 1194.23, "b_dt1": 1393.73, "b_dd1": 1424.73, "b_dt2": 1467.73, "b_dd2": 1498.73, "x": 166, "wnx": 265.97 } };
  const WMD = "M0 58.4L61.3 58.3L61.3 113.8L0 113.8L0 58.4ZM21.4 95.8L41 95.8L41 76.5L21.4 76.5L21.4 95.8Z M72.3 127.3L72.3 56.4L95.2 56.3L95.2 127.3Z M9.2 159.5C9.3 154.8 9.6 126.3 9.7 121.6L36.2 121.6L36 139.8L36.7 139.8C47.9 139.8 90.9 138.8 96.8 138.7L96.8 159.5L9.2 159.5Z M107.4 91.6C109.3 91.5 114.3 91.3 120.8 90.6C136.7 88.8 142.4 82.2 142.4 77.1L142.4 76.4L112 76.4L112 58.6L201.5 58.5L201.5 76.3L170.9 76.4L170.9 77C170.7 82.5 176.1 89.4 191.8 90.6C194.9 90.8 198 91 200.9 91C203 91 204.5 90.9 205.4 90.9L200.9 110.4C197.8 110.3 182.1 109.8 175 107.5C166.1 104.7 160.1 100.6 157.1 95.4L156.5 94.4L155.9 95.4C152.9 100.6 146.9 104.7 138 107.5C130.9 109.7 116 110.3 113 110.4L107.4 91.6Z M144 159.6C144 157.4 144.1 148.8 144.4 136.4L144.4 135.7L107.5 135.7L107.5 115.9L205.8 115.8L205.8 135.8L168.7 135.8L169.1 159.7L144 159.7Z M218 58.4L270 58.4L270 76.5L237 76.5L237 128.5L237.6 128.5C237.7 128.5 242 128.6 249.2 128.6C256.6 128.6 264.4 125.7 266.5 124.9L270.9 143C268.9 143.7 262.5 145.9 249.9 145.9C237.8 145.9 222.3 146 219.1 146Z M278 152L278 58.4L297 58.4L297 93L305 93L305 56.3L326 56.3L326 160L305 160L305 111L297 111L297 152Z M337 91.6C338.25 91.5 341.55 91.3 345.84 90.6C356.34 88.8 360.1 82.2 360.1 77.1L360.1 76.4L340.04 76.4L340.04 58.6L399.11 58.5L399.11 76.3L378.91 76.4L378.91 77C378.78 82.5 382.34 89.4 392.7 90.6C394.75 90.8 396.8 91 398.71 91C400.1 91 401.09 90.9 401.68 90.9L398.71 110.4C396.66 110.3 386.3 109.8 381.62 107.5C375.74 104.7 371.78 100.6 369.8 95.4L369.41 94.4L369.01 95.4C367.03 100.6 363.07 104.7 357.2 107.5C352.51 109.7 342.68 110.3 340.7 110.4L337 91.6Z M405 110.9L405 56.5L426.1 56.5L426.1 80.8L436.5 80.1L436.5 100.4L426.1 100.3L426.1 110.9Z M386.6 160.5C371.6 160.5 360.4 158.4 353.4 154.1C347.1 150.3 344 144.9 344 137.6C344 122.1 357.9 114.6 386.6 114.6C415.3 114.6 429.2 122.1 429.2 137.6C429.2 144.9 426.1 150.3 419.8 154.1C412.8 158.3 401.6 160.5 386.6 160.5ZM386.6 130.9C381.4 130.9 374.6 131.9 370.5 133.2C368.8 133.7 367.9 135 367.9 136.9C367.9 138.7 368.8 139.9 370.5 140.6L370.5 140.6C374.7 142 381.4 142.9 386.6 142.9C391.8 142.9 398.6 141.9 402.7 140.6L402.7 140.6C404.4 139.9 405.3 138.7 405.3 136.9C405.3 135 404.4 133.7 402.7 133.2C398.6 131.8 391.8 130.9 386.6 130.9Z M447.5 58.4L500.5 58.4C500.5 80 497.5 97 487.5 112L470.5 103C477.5 93 480.5 86 481 76.5L447.5 76.5Z M518.5 110.9L518.5 56.4L539.5 56.4L539.5 110.9ZM504.5 64L518.5 64L518.5 80L504.5 80ZM504.5 88L518.5 88L518.5 104L504.5 104Z M493.1 160.5C478.1 160.5 466.9 158.4 459.9 154.1C453.6 150.3 450.5 144.9 450.5 137.6C450.5 122.1 464.4 114.6 493.1 114.6C521.8 114.6 535.7 122.1 535.7 137.6C535.7 144.9 532.6 150.3 526.3 154.1C519.3 158.3 508.1 160.5 493.1 160.5ZM493.1 130.9C487.9 130.9 481.1 131.9 477 133.2C475.3 133.7 474.4 135 474.4 136.9C474.4 138.7 475.3 139.9 477 140.6L477 140.6C481.2 142 487.9 142.9 493.1 142.9C498.3 142.9 505.1 141.9 509.2 140.6L509.2 140.6C510.9 139.9 511.8 138.7 511.8 136.9C511.8 135 510.9 133.7 509.2 133.2C505.1 131.8 498.3 130.9 493.1 130.9Z";
  const T = {
    top: "신전대협 제작 비공식 전시 · 더불어민주당 및 모든 정당과 무관",
    tag1: "‘고유 권한’을 둘러싼 공인의 발언을",
    tag2: "원문 그대로, 날짜순으로 새겨 보관합니다.",
    meta: "공개 발언 기록 전시",
    unit: "번째 입장권",
    fb: "입장권",
    who: "관람객",
    cells: [["대통령 특별전시", "장"], ["탄핵의 주역들", "명"], ["발언 기록", "건"]],
    dt1: "발부일",
    dt2: "관람처",
    url: "oceangim.github.io/daejanggyeong-exhibit"
  };
  const $ = (s) => sec.querySelector(s);
  const img = $("[data-tk-img]"), on = $("[data-tk-on]"), nm = $("[data-tk-name]"), mk = $("[data-tk-mask]");
  const hint = $("[data-tk-hint]"), live = $("[data-tk-live]");
  const st = { fmt: "feed", n: null, stats: null, range: "", blob: null, url: "", seq: 0, qr: null, ready: null };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  function loadScript(src) {
    return new Promise((ok, no) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = ok;
      s.onerror = no;
      document.head.appendChild(s);
    });
  }
  async function stats() {
    for (let i = 0; i < 150; i++) {
      const D2 = window.DJ && window.DJ.data, R2 = window.DJ_R6;
      const rg = document.querySelector("[data-range]"), rt = rg ? rg.textContent.trim() : "";
      if (D2 && R2 && /\d{4}\.\d{2}/.test(rt)) return { s: { p: R2.president.length, m: D2.cosponsors.length, r: D2.records.length }, range: rt };
      await sleep(100);
    }
    const D = window.DJ && window.DJ.data, R = window.DJ_R6;
    return { s: D && R ? { p: R.president.length, m: D.cosponsors.length, r: D.records.length } : null, range: "" };
  }
  async function count() {
    if (!COUNTER) return null;
    try {
      const c = new AbortController(), t = setTimeout(() => c.abort(), 2e3);
      const r = await fetch(COUNTER, { method: "POST", signal: c.signal, cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer" });
      clearTimeout(t);
      const j = await r.json();
      const n = parseInt(j && j.n, 10);
      return Number.isFinite(n) && n > 0 ? n : null;
    } catch (e) {
      return null;
    }
  }
  function qr() {
    const q = window.qrcode(0, "M");
    q.addData(SITE);
    q.make();
    const n = q.getModuleCount(), m = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) m.push([c, r]);
    return { n, m };
  }
  function prep() {
    if (st.ready) return st.ready;
    const F = ['400 24px "TK Sans"', '500 24px "TK Sans"', '700 24px "TK Sans"', '900 42px "TK Sans"', '700 100px "TK Num"'];
    st.ready = Promise.all([
      loadScript(BASE + "tk/qrcode.js").then(() => {
        st.qr = qr();
      }),
      Promise.all(F.map((f) => document.fonts.load(f, "입장권 0123456789"))),
      stats().then((o) => {
        st.stats = o.s;
        st.range = o.range;
      })
    ]);
    return st.ready;
  }
  const kst = () => {
    const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).format(/* @__PURE__ */ new Date()).split("-");
    return `${p[0]}. ${p[1]}. ${p[2]}`;
  };
  function nameParts() {
    const v = (nm.value || "").trim().replace(/\s+/g, " ");
    if (!on.checked || !v) return null;
    const c = [...v].slice(0, 10);
    if (!mk.checked || c.length < 2) return c.map((ch) => [ch, false]);
    if (c.length === 2) return [[c[0], false], ["○", true]];
    return c.map((ch, i) => [i === 0 || i === c.length - 1 ? ch : "○", i > 0 && i < c.length - 1]);
  }
  function rr(x, y, w, h, r, ctx) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function draw(fmt) {
    const S = fmt === "story", L = LAY[fmt], W = 1080, H = S ? 1920 : 1350;
    const cv = document.createElement("canvas");
    cv.width = W;
    cv.height = H;
    const x = cv.getContext("2d"), LS = "letterSpacing" in x;
    const txt = (s, X, Y, font, size, col, ls, al) => {
      x.font = font.replace("#", size + "px");
      x.fillStyle = col;
      x.textAlign = al || "left";
      x.textBaseline = "alphabetic";
      if (LS) x.letterSpacing = (ls == null ? -0.02 : ls) * size + "px";
      x.fillText(s, X, Y);
      return x.measureText(s).width;
    };
    const wid = (s, font, size, ls) => {
      x.font = font.replace("#", size + "px");
      if (LS) x.letterSpacing = (ls == null ? -0.02 : ls) * size + "px";
      return x.measureText(s).width;
    };
    const SANS = (w) => `${w} # "TK Sans", sans-serif`;
    x.fillStyle = "#F2F8FF";
    x.fillRect(0, 0, W, H);
    const [tx, ty, tw, th] = L.tk;
    x.save();
    x.fillStyle = "#fff";
    x.shadowColor = "rgba(0,0,0,.12)";
    x.shadowBlur = 28;
    x.shadowOffsetY = 14;
    rr(tx, ty, tw, th, 20, x);
    x.fill();
    x.shadowColor = "rgba(0,0,0,.1)";
    x.shadowBlur = 6;
    x.shadowOffsetY = 3;
    x.fill();
    x.restore();
    x.save();
    rr(tx, ty, tw, th, 20, x);
    x.clip();
    x.fillStyle = "#fff";
    x.fillRect(tx, ty, tw, th);
    x.fillStyle = "#004EA1";
    x.fillRect(...L.top);
    txt(T.top, tx + tw / 2, L.b_top, SANS(500), S ? 25 : 24, "#fff", null, "center");
    {
      const [wx, wy, ww] = L.wm, k = ww / 582.5;
      x.save();
      x.translate(wx + 2 * k, wy - 27 * k);
      x.scale(k, k);
      const g = x.createLinearGradient(0, 0, 539.5, 0);
      [[0, "#2BA84A"], [0.38, "#14A0A0"], [0.7, "#0E6FC0"], [1, "#1F4FA6"]].forEach((a) => g.addColorStop(...a));
      x.fillStyle = g;
      x.fill(new Path2D(WMD));
      x.translate(558.5, 53);
      x.rotate(-8 * Math.PI / 180);
      x.translate(-558.5, -53);
      const g2 = x.createLinearGradient(542, 33, 575, 72);
      g2.addColorStop(0, "#2D9BE0");
      g2.addColorStop(1, "#1A4FA8");
      [[544.12, 34.02, 28.75, 37.95, 2.07, g2], [542.28, 33.34, 32.43, 5.06, 1.61, g2], [542.28, 67.38, 32.43, 5.06, 1.61, g2], [549.3, 43.45, 18.4, 3.22, 1.61, "#fff"], [549.3, 51.05, 18.4, 3.22, 1.61, "#fff"], [549.3, 58.63, 11.04, 3.22, 1.61, "#fff"]].forEach(([a, b, c, d, r, f]) => {
        x.fillStyle = f;
        rr(a, b, c, d, r, x);
        x.fill();
      });
      x.restore();
    }
    {
      const [gx, gy, gw, gh] = L.gl, g = x.createLinearGradient(gx, 0, gx + gw, 0);
      [[0, "#2BA84A"], [1 / 3, "#14A0A0"], [2 / 3, "#0E6FC0"], [1, "#1F4FA6"]].forEach((a) => g.addColorStop(...a));
      x.fillStyle = g;
      x.fillRect(gx, gy, gw, gh);
    }
    if (st.n) {
      const w = txt(String(st.n), L.x, L.b_num, '700 # "TK Num", sans-serif', S ? 124 : 100, "#0F335A", -0.02);
      txt(T.unit, L.x + w + 12, L.b_num, SANS(900), S ? 50 : 42, "#0F335A", -0.04);
    } else txt(T.fb, L.x, L.b_num, SANS(900), S ? 96 : 80, "#0F335A", -0.04);
    txt(T.tag1, L.x, L.b_tag1, SANS(400), S ? 30 : 27, "#111");
    txt(T.tag2, L.x, L.b_tag2, SANS(400), S ? 30 : 27, "#111");
    txt(st.range ? `${T.meta} · ${st.range}` : T.meta, L.x, L.b_meta, SANS(400), 25, "#666");
    {
      const [ax, ay, aw, ah] = L.tally;
      x.strokeStyle = "#E6E6E6";
      x.lineWidth = 1;
      rr(ax + 0.5, ay + 0.5, aw - 1, ah - 1, 20, x);
      x.stroke();
      L.cells.forEach(([cx, , cw], i) => {
        if (i) {
          x.fillStyle = "#E6E6E6";
          x.fillRect(cx, ay + 1, 1, ah - 2);
        }
        const mid = cx + (i ? 1 : 0) + (cw - (i ? 1 : 0)) / 2, v = st.stats ? String([st.stats.p, st.stats.m, st.stats.r][i]) : "";
        txt(T.cells[i][0], mid, L["b_c" + i], SANS(400), 22, "#666", null, "center");
        if (v) {
          const bs = S ? 44 : 38, a = wid(v, SANS(700), bs), u = wid(T.cells[i][1], SANS(400), 22), s0 = mid - (a + 3 + u) / 2;
          txt(v, s0, L["b_v" + i], SANS(700), bs, "#111");
          txt(T.cells[i][1], s0 + a + 3, L["b_v" + i], SANS(400), 22, "#666");
        }
      });
    }
    txt(T.who, L.x, L.b_wl, SANS(400), 25, "#666");
    {
      const parts = nameParts(), ns = S ? 62 : 56, max = L.who[0] + L.who[2] - L.wnx;
      if (parts) {
        const F = '700 # "TK Name", "TK Sans", sans-serif';
        const meas = (s2) => parts.reduce((t, [c, m]) => t + (m ? wid(c, F, s2 * 0.58) + s2 * 0.58 * 0.12 : wid(c, F, s2)), 0);
        let s = ns;
        while (s > 28 && meas(s) > max) s -= 2;
        let cx = L.wnx;
        parts.forEach(([c, m]) => {
          if (m) {
            x.globalAlpha = 0.7;
            cx += s * 0.58 * 0.06;
            cx += txt(c, cx, L.b_wn - s * 0.58 * 0.22, F, s * 0.58, "#111");
            cx += s * 0.58 * 0.06;
            x.globalAlpha = 1;
          } else cx += txt(c, cx, L.b_wn, F, s, "#111");
        });
      }
      const [wx, wy, ww, wh] = L.who;
      x.fillStyle = "#0F335A";
      x.fillRect(wx, wy + wh - 3, ww, 3);
    }
    {
      const [, py] = L.perf;
      x.strokeStyle = "#C9D6E6";
      x.lineWidth = 3;
      x.setLineDash([9, 6]);
      x.beginPath();
      x.moveTo(tx + 34, py + 18.5);
      x.lineTo(tx + tw - 34, py + 18.5);
      x.stroke();
      x.setLineDash([]);
    }
    {
      const [sx, sy, sw, sh] = L.stub;
      x.fillStyle = "#0F335A";
      x.fillRect(sx, sy, sw, sh);
      txt(T.dt1, L.x, L.b_dt1, SANS(400), 21, "#A9C1DD");
      txt(kst(), L.x, L.b_dd1, SANS(500), 24, "#fff");
      txt(T.dt2, L.x, L.b_dt2, SANS(400), 21, "#A9C1DD");
      txt(T.url, L.x, L.b_dd2, SANS(500), 24, "#fff");
      const qx = Math.round(L.qr[0]), qy = Math.round(L.qr[1]), qw = L.qr[2];
      x.fillStyle = "#fff";
      rr(qx, qy, qw, qw, 10, x);
      x.fill();
      if (st.qr) {
        const n = st.qr.n, m = Math.floor(qw / (n + 8)), o = Math.round((qw - m * n) / 2);
        x.fillStyle = "#0F335A";
        st.qr.m.forEach(([c, r]) => x.fillRect(qx + o + c * m, qy + o + r * m, m, m));
      }
    }
    x.restore();
    {
      const [, py] = L.perf;
      x.fillStyle = "#F2F8FF";
      [tx, tx + tw].forEach((cx) => {
        x.beginPath();
        x.arc(cx, py + 18, 18, 0, Math.PI * 2);
        x.fill();
      });
    }
    return cv;
  }
  async function render() {
    const my = ++st.seq;
    await prep();
    if (nameParts()) await document.fonts.load('700 56px "TK Name"', nm.value).catch(() => {
    });
    if (my !== st.seq) return;
    const cv = draw(st.fmt);
    const blob = await new Promise((r) => cv.toBlob(r, "image/png"));
    if (my !== st.seq || !blob) return;
    if (st.url) URL.revokeObjectURL(st.url);
    st.blob = blob;
    st.url = URL.createObjectURL(blob);
    img.width = 1080;
    img.height = st.fmt === "story" ? 1920 : 1350;
    img.src = st.url;
    sec.dataset.tkReady = st.fmt + ":" + my;
  }
  let tmr = 0;
  const later = () => {
    clearTimeout(tmr);
    tmr = setTimeout(render, 150);
  };
  const fname = () => `minjudaejanggyeong-ticket-${st.fmt}.png`;
  const inApp = /KAKAOTALK|Instagram|FBAN|FBAV|FB_IAB|NAVER\(inapp|Line\/|DaumApps|everytimeApp|; wv\)/i.test(navigator.userAgent);
  const say = (t) => {
    live.textContent = "";
    setTimeout(() => {
      live.textContent = t;
    }, 30);
  };
  function showHint() {
    hint.hidden = false;
    img.scrollIntoView({ block: "center", behavior: "smooth" });
    say(hint.textContent);
  }
  function download() {
    const a = document.createElement("a");
    a.href = st.url;
    a.download = fname();
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  let tried = false;
  async function issue() {
    if (st.n || tried) return;
    tried = true;
    let n = null;
    try {
      n = parseInt(sessionStorage.getItem("djTkN"), 10) || null;
    } catch (e) {
    }
    if (!n) {
      n = await count();
      if (n) try {
        sessionStorage.setItem("djTkN", String(n));
      } catch (e) {
      }
    }
    if (n) {
      st.n = n;
      st.blob = null;
    }
  }
  async function ensure() {
    await issue();
    if (!st.blob || tmr) {
      clearTimeout(tmr);
      tmr = 0;
      await render();
    }
  }
  $("[data-tk-save]").addEventListener("click", async () => {
    await ensure();
    if (inApp) return showHint();
    download();
  });
  $("[data-tk-share]").addEventListener("click", async () => {
    await ensure();
    if (inApp) return showHint();
    const f = new File([st.blob], fname(), { type: "image/png" });
    if (navigator.canShare && navigator.share && navigator.canShare({ files: [f] })) {
      try {
        await navigator.share({ files: [f] });
      } catch (e) {
        if (e && e.name !== "AbortError") download();
      }
    } else download();
  });
  const cp = $("[data-tk-copy]"), cpT = cp.textContent;
  cp.addEventListener("click", async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(SITE);
      ok = true;
    } catch (e) {
      const t = document.createElement("textarea");
      t.value = SITE;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      try {
        ok = document.execCommand("copy");
      } catch (e2) {
        ok = false;
      }
      t.remove();
    }
    if (ok) {
      cp.textContent = "복사했습니다";
      say("복사했습니다");
      setTimeout(() => {
        cp.textContent = cpT;
      }, 1800);
    }
  });
  sec.querySelectorAll("[data-tk-fmt]").forEach((b) => b.addEventListener("click", () => {
    st.fmt = b.dataset.tkFmt;
    sec.querySelectorAll("[data-tk-fmt]").forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
    render();
  }));
  nm.addEventListener("input", later);
  on.addEventListener("change", () => {
    nm.disabled = !on.checked;
    mk.disabled = !on.checked;
    render();
  });
  mk.addEventListener("change", render);
  const io = new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting)) {
      io.disconnect();
      render();
    }
  }, { rootMargin: "600px 0px" });
  io.observe(sec);
})();
