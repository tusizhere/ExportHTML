/* Gấu Style · bộ đổi giao diện cho web THPT Bảo Lộc
   - Nhớ style theo từng máy (localStorage "bl-style", "bl-fx").
   - Trang nằm trong khung (iframe) không hiện nút, chỉ nghe style từ trang ngoài.
   - Máy bật "giảm chuyển động" thì hiệu ứng rơi chậm và thưa hơn; tắt hẳn bằng nút trong bảng chọn.
   - Gắn: <script src="gau-style.js" defer></script> trước </body>. */
(function () {
  if (window.__gauStyle) return; window.__gauStyle = 1;
  var D = document, H = D.documentElement, W = window;
  var inFrame = false; try { inFrame = W.self !== W.top; } catch (e) { inFrame = true; }

  var T = {
    goc:   { ten: 'Tím retro',      sub: 'Bản gốc', fx: '', sw: 'linear-gradient(135deg,#A98CF2,#F7AEDF)' },
    tuyet: { ten: 'Tuyết lấp lánh', sub: 'Mùa đông', fx: 'snow', sw: 'linear-gradient(135deg,#9CC3F5,#F3F8FF)' },
    dau:   { ten: 'Kẹo dâu',        sub: 'Tim rơi', fx: 'heart', sw: 'linear-gradient(135deg,#FF9CC8,#FFE3EF)' },
    bacha: { ten: 'Bạc hà sữa',     sub: 'Bong bóng', fx: 'bubble', sw: 'linear-gradient(135deg,#7FD9B4,#E6FBF1)' },
    tet:   { ten: 'Tết mai vàng',   sub: 'Hoa mai rơi', fx: 'mai', sw: 'linear-gradient(135deg,#E8413C,#FFD54A)' },
    dem:   { ten: 'Đêm sao',        sub: 'Sao băng', fx: 'star', sw: 'linear-gradient(135deg,#2A1B5E,#7A5CD6)' }
  };
  var ORDER = ['goc', 'tuyet', 'dau', 'bacha', 'tet', 'dem'];

  var grid = function (bg, line, top, bot) {
    return 'background:linear-gradient(' + line + ' 2px,transparent 2px) 0 0/34px 34px,linear-gradient(90deg,' + line + ' 2px,transparent 2px) 0 0/34px 34px,linear-gradient(180deg,' + top + ',' + bot + ') !important;background-color:' + bg + ' !important;background-attachment:fixed !important';
  };
  var CSS =
    /* ----- Tuyết lấp lánh ----- */
    'html[data-gs="tuyet"]{--ol:#1F2D5C;--ink:#1F2D5C;--vi:#3A5BAE;--deep:#2C4A96;--lav:#B9D4FA;--lav2:#E4EFFF;--grid:#A9CBF6;--line:#CFE2FC;--pink:#CDE2FF;--pink2:#9EC5F5;--hot:#4F86DD;--paper:#F8FBFF;--cream:#F4F9FF;--side:#22356A;--navy:#22356A;--bar:#A9CBF6;--bg:#EAF3FF;--pk:#CDE2FF;--cy:#7CC6F2;--sky:#7CC6F2;--cyan:#7CC6F2;--gold:#FFE07A;--yel:#FFE07A}' +
    'html[data-gs="tuyet"] body{' + grid('#BFD9FA', 'rgba(255,255,255,.55)', '#A9CBF6', '#E6F1FF') + '}' +
    'html[data-gs="tuyet"] .bar{background:repeating-linear-gradient(180deg,#D7E8FF 0 3px,#C3DBFB 3px 6px) !important}' +
    /* ----- Kẹo dâu ----- */
    'html[data-gs="dau"]{--ol:#5A1A3E;--ink:#5A1A3E;--vi:#C2367F;--deep:#A8286A;--lav:#FFC4DF;--lav2:#FFE8F3;--grid:#FFB3D4;--line:#FFD0E5;--pink:#FFC4DF;--pink2:#FF8DBD;--hot:#E64592;--paper:#FFF8FB;--cream:#FFF6FA;--side:#6E1F49;--navy:#6E1F49;--bar:#FFB3D4;--bg:#FFF0F6;--pk:#FFC4DF}' +
    'html[data-gs="dau"] body{' + grid('#FFC6DF', 'rgba(255,255,255,.6)', '#FFB3D4', '#FFEAF4') + '}' +
    /* ----- Bạc hà sữa ----- */
    'html[data-gs="bacha"]{--ol:#17463A;--ink:#17463A;--vi:#24896A;--deep:#1C7458;--lav:#B4EDD6;--lav2:#E3FAF0;--grid:#8FDDBC;--line:#BFF0DA;--pink:#C8F2E2;--pink2:#7FD9B4;--hot:#22A77C;--paper:#F7FFFB;--cream:#F4FFF9;--side:#1B4F41;--navy:#1B4F41;--bar:#8FDDBC;--bg:#EAFBF3;--pk:#C8F2E2;--mint:#BFF0DA}' +
    'html[data-gs="bacha"] body{' + grid('#A6E6CB', 'rgba(255,255,255,.55)', '#8FDDBC', '#E8FCF3') + '}' +
    'html[data-gs="bacha"] .bar{background:repeating-linear-gradient(180deg,#C8F2E2 0 3px,#B0EAD3 3px 6px) !important}' +
    /* ----- Tết mai vàng ----- */
    'html[data-gs="tet"]{--ol:#5A1210;--ink:#5A1210;--vi:#C8322D;--deep:#A92420;--lav:#FFD79A;--lav2:#FFF1D6;--grid:#F2B04A;--line:#FFD488;--pink:#FFD0B8;--pink2:#F59A7A;--hot:#D9362F;--paper:#FFFBF2;--cream:#FFF8EA;--side:#7A1814;--navy:#7A1814;--bar:#F7C063;--bg:#FFF4E0;--pk:#FFD0B8;--gold:#FFCF33;--yel:#FFCF33}' +
    'html[data-gs="tet"] body{' + grid('#F7C468', 'rgba(255,240,200,.6)', '#F2A93B', '#FFF0CF') + '}' +
    'html[data-gs="tet"] .bar{background:repeating-linear-gradient(180deg,#FFD9A0 0 3px,#FFC57A 3px 6px) !important}' +
    /* ----- Đêm sao: nền tối, thẻ vẫn sáng để dễ đọc ----- */
    'html[data-gs="dem"]{--grid:#2B1F63;--line:rgba(160,140,255,.16);--lav2:#E9E2FF;--side:#1A1240;--navy:#1A1240}' +
    'html[data-gs="dem"] body{' + grid('#22184F', 'rgba(170,150,255,.12)', '#160F38', '#3B2A86') + '}' +
    'html[data-gs="dem"] body>header.top,html[data-gs="dem"] .desk>.top,html[data-gs="dem"] .wrap>.hd:first-child{background:rgba(255,255,255,.92);border:3px solid var(--ol);border-radius:16px;box-shadow:4px 4px 0 var(--ol)}' +
    /* hero trang chủ */
    'html[data-gs="tuyet"] .scene{background:linear-gradient(160deg,#4E7FD6 0%,#7FB0F0 55%,#CFE4FF 100%) !important}' +
    'html[data-gs="dau"] .scene{background:linear-gradient(160deg,#E0559A 0%,#F48DBE 55%,#FFC9E1 100%) !important}' +
    'html[data-gs="bacha"] .scene{background:linear-gradient(160deg,#2FA57E 0%,#5CCBA2 55%,#BDF0DA 100%) !important}' +
    'html[data-gs="tet"] .scene{background:linear-gradient(160deg,#C8322D 0%,#E8613A 55%,#FFC24A 100%) !important}' +
    'html[data-gs="dem"] .scene{background:linear-gradient(160deg,#1E1450 0%,#3C2A8C 55%,#7A5CD6 100%) !important}' +
    /* body::before của trang chủ vẽ lưới riêng: ẩn đi khi đổi style */
    'html[data-gs]:not([data-gs="goc"]) body::before{background:none !important}' +
    /* ----- lớp hiệu ứng + nút + bảng chọn ----- */
    '#gsFx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:35}' +
    '#gsBtn{position:fixed;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:45;width:46px;height:46px;border-radius:50%;border:3px solid var(--ol,#32183F);background:#fff;box-shadow:3px 3px 0 var(--ol,#32183F);display:grid;place-items:center;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#gsBtn svg{width:26px;height:26px}' +
    '#gsBtn:active{transform:translate(2px,2px);box-shadow:1px 1px 0 var(--ol,#32183F)}' +
    '#gsOv{position:fixed;inset:0;z-index:70;background:rgba(30,16,50,.45);display:flex;align-items:flex-end;justify-content:center;padding:0 8px}' +
    '#gsOv[hidden]{display:none}' +
    '#gsSh{width:100%;max-width:460px;background:#FFFDFE;color:var(--ol,#32183F);border:3px solid var(--ol,#32183F);border-bottom:0;border-radius:20px 20px 0 0;box-shadow:0 -4px 0 var(--ol,#32183F);padding:14px 14px calc(16px + env(safe-area-inset-bottom));font:500 15px/1.4 "Lexend",system-ui,sans-serif;animation:gsUp .22s ease-out}' +
    '@keyframes gsUp{from{transform:translateY(40px);opacity:0}}' +
    '#gsSh h2{margin:0 0 10px;font:800 20px/1.1 "Baloo 2","Lexend",sans-serif;display:flex;align-items:center;gap:8px}' +
    '#gsSh h2 span{flex:1}' +
    '#gsX{width:34px;height:32px;border:2.5px solid var(--ol,#32183F);border-radius:9px;background:#FFE4F4;font:700 15px monospace;cursor:pointer;color:inherit}' +
    '.gs-g{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}' +
    '.gs-t{border:2.5px solid var(--ol,#32183F);border-radius:14px;background:#fff;padding:6px 6px 8px;text-align:center;cursor:pointer;color:inherit;font:600 13px/1.2 "Lexend",sans-serif;box-shadow:2px 2px 0 var(--ol,#32183F)}' +
    '.gs-t i{display:block;height:46px;border-radius:9px;border:2px solid var(--ol,#32183F);margin-bottom:6px;position:relative;overflow:hidden}' +
    '.gs-t small{display:block;font-weight:500;font-size:11.5px;opacity:.7;margin-top:2px}' +
    '.gs-t[aria-pressed="true"]{outline:3px solid var(--hot,#E35DB4);outline-offset:2px}' +
    '.gs-t[aria-pressed="true"] i::after{content:"✓";position:absolute;right:4px;top:2px;width:20px;height:20px;border-radius:50%;background:#fff;border:2px solid var(--ol,#32183F);font:800 12px/16px sans-serif}' +
    '.gs-fx{display:flex;align-items:center;gap:10px;margin-top:12px;padding:10px 12px;border:2.5px solid var(--ol,#32183F);border-radius:14px;background:#F7F2FF}' +
    '.gs-fx span{flex:1}' +
    '.gs-sw{width:54px;height:30px;border-radius:99px;border:2.5px solid var(--ol,#32183F);background:#ddd;position:relative;cursor:pointer;padding:0}' +
    '.gs-sw::after{content:"";position:absolute;top:2px;left:2px;width:21px;height:21px;border-radius:50%;background:#fff;border:2px solid var(--ol,#32183F);transition:left .2s}' +
    '.gs-sw[aria-checked="true"]{background:var(--hot,#E35DB4)}' +
    '.gs-sw[aria-checked="true"]::after{left:25px}' +
    '.gs-note{margin:8px 2px 0;font-size:12.5px;opacity:.72}' +
    '@media (min-width:900px){#gsBtn{bottom:24px;right:24px}}';

  function get(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var st = D.createElement('style'); st.id = 'gsCss'; st.textContent = CSS; (D.head || H).appendChild(st);
  var cur = get('bl-style', 'goc'); if (!T[cur]) cur = 'goc';
  var fxOn = get('bl-fx', '1') !== '0';
  var reduce = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function apply(id, save) {
    if (!T[id]) return; cur = id;
    if (id === 'goc') H.removeAttribute('data-gs'); else H.setAttribute('data-gs', id);
    if (save) put('bl-style', id);
    var tc = D.querySelector('meta[name="theme-color"]');
    if (tc) { if (!tc.dataset.gsGoc) tc.dataset.gsGoc = tc.content; tc.content = id === 'goc' ? tc.dataset.gsGoc : ({ tuyet: '#A9CBF6', dau: '#FFB3D4', bacha: '#8FDDBC', tet: '#F2A93B', dem: '#160F38' })[id]; }
    if (mode === 'host') {
      D.querySelectorAll('iframe').forEach(function (f) { try { f.contentWindow.postMessage({ gauStyle: id, gsHost: 1 }, '*'); } catch (e) {} });
      SUBS.forEach(function (w) { try { w.postMessage({ gauStyle: id, gsHost: 1 }, '*'); } catch (e) {} });
      FX.set(fxOn ? T[id].fx : '');
    }
    D.querySelectorAll('.gs-t').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.id === id ? 'true' : 'false'); });
  }

  /* ---------- trang trong khung: chỉ nghe style ----------
     mode: 'host' = trang chính (có nút + hiệu ứng), 'inner' = trang nằm trong app sổ thi đua, 'wait' = đang hỏi. */
  var mode = inFrame ? 'wait' : 'host', SUBS = [];
  W.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.gauStyle && d.gsHost && T[d.gauStyle] && mode !== 'host') { mode = 'inner'; apply(d.gauStyle, false); }
    if (d.gauStyleAsk && mode === 'host' && e.source && e.source !== W) {
      if (SUBS.indexOf(e.source) < 0) SUBS.push(e.source);
      try { e.source.postMessage({ gauStyle: cur, gsHost: 1 }, '*'); } catch (x) {}
    }
  });

  /* ---------- hiệu ứng rơi (canvas, nhẹ cho điện thoại) ---------- */
  var FX = (function () {
    var cv, cx, P = [], kind = '', raf = 0, w = 0, h = 0, dpr = 1, last = 0, shoot = null;
    function size() { dpr = Math.min(W.devicePixelRatio || 1, 1.5); w = W.innerWidth; h = W.innerHeight; cv.width = w * dpr; cv.height = h * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function count() { var n = w < 600 ? 44 : 80; if (kind === 'star') n = w < 600 ? 46 : 80; if (kind === 'bubble') n = Math.round(n * .55); return reduce ? Math.round(n * .45) : n; }
    function R(a, b) { return a + Math.random() * (b - a); }
    function mk(top) {
      var p = { x: R(0, w), y: top ? R(-h, 0) : R(0, h), s: R(.6, 1), a: R(0, 6.28), v: R(.4, 1), r: R(-1, 1) };
      if (kind === 'snow') { p.sp = Math.random() < .28; p.z = p.sp ? R(3, 6) : R(1.6, 4.2); }
      if (kind === 'heart') p.z = R(6, 11);
      if (kind === 'mai') p.z = R(6, 10);
      if (kind === 'bubble') { p.z = R(5, 14); if (top) p.y = h + R(0, h); }
      if (kind === 'star') { p.z = R(.8, 2.4); p.y = R(0, h); p.sp = Math.random() < .3; }
      return p;
    }
    function star4(x, y, r, al) {
      cx.save(); cx.globalAlpha = al; cx.translate(x, y); cx.beginPath();
      cx.moveTo(0, -r); cx.quadraticCurveTo(r * .18, -r * .18, r, 0); cx.quadraticCurveTo(r * .18, r * .18, 0, r); cx.quadraticCurveTo(-r * .18, r * .18, -r, 0); cx.quadraticCurveTo(-r * .18, -r * .18, 0, -r);
      cx.fill(); cx.restore();
    }
    function heart(x, y, z, rot) {
      cx.save(); cx.translate(x, y); cx.rotate(rot); cx.scale(z / 10, z / 10); cx.beginPath();
      cx.moveTo(0, 3); cx.bezierCurveTo(-9, -4, -5, -11, 0, -6); cx.bezierCurveTo(5, -11, 9, -4, 0, 3); cx.fill(); cx.stroke(); cx.restore();
    }
    function mai(x, y, z, rot) {
      cx.save(); cx.translate(x, y); cx.rotate(rot);
      for (var i = 0; i < 5; i++) { cx.rotate(Math.PI * 2 / 5); cx.beginPath(); cx.ellipse(0, -z * .55, z * .34, z * .5, 0, 0, 6.28); cx.fill(); }
      cx.fillStyle = '#E8862A'; cx.beginPath(); cx.arc(0, 0, z * .2, 0, 6.28); cx.fill(); cx.restore();
    }
    function frame(t) {
      raf = requestAnimationFrame(frame);
      var dt = Math.min(50, t - (last || t)); last = t; var k = dt / 16.7 * (reduce ? .45 : 1);
      cx.clearRect(0, 0, w, h);
      for (var i = 0; i < P.length; i++) {
        var p = P[i]; p.a += .02 * k;
        if (kind === 'snow') {
          p.y += (.55 + p.z * .22) * p.v * k; p.x += Math.sin(p.a) * .35 * k;
          if (p.sp) { cx.fillStyle = '#fff'; cx.shadowColor = 'rgba(90,140,230,.8)'; cx.shadowBlur = 8; star4(p.x, p.y, p.z * (.75 + .35 * Math.sin(p.a * 3)), .55 + .45 * Math.abs(Math.sin(p.a * 2))); cx.shadowBlur = 0; }
          else { cx.globalAlpha = .95; cx.fillStyle = '#fff'; cx.shadowColor = 'rgba(60,110,190,.55)'; cx.shadowBlur = 5; cx.beginPath(); cx.arc(p.x, p.y, p.z, 0, 6.28); cx.fill(); cx.shadowBlur = 0; }
        } else if (kind === 'heart') {
          p.y += (.6 + p.v * .7) * k; p.x += Math.sin(p.a) * .4 * k; p.r += .004 * k;
          cx.globalAlpha = .8; cx.fillStyle = i % 3 ? '#FF8DBD' : '#FFB3D4'; cx.strokeStyle = 'rgba(90,26,62,.35)'; cx.lineWidth = 1.2; heart(p.x, p.y, p.z, Math.sin(p.a) * .35);
        } else if (kind === 'mai') {
          p.y += (.6 + p.v * .6) * k; p.x += Math.sin(p.a) * .55 * k; p.r += .015 * k;
          cx.globalAlpha = .9; cx.fillStyle = i % 4 ? '#FFD23F' : '#FFE27A'; mai(p.x, p.y, p.z, p.r);
        } else if (kind === 'bubble') {
          p.y -= (.35 + p.v * .5) * k; p.x += Math.sin(p.a) * .3 * k;
          cx.globalAlpha = .55; cx.strokeStyle = '#fff'; cx.lineWidth = 1.8; cx.fillStyle = 'rgba(255,255,255,.18)';
          cx.beginPath(); cx.arc(p.x, p.y, p.z, 0, 6.28); cx.fill(); cx.stroke();
          cx.globalAlpha = .8; cx.beginPath(); cx.arc(p.x - p.z * .35, p.y - p.z * .35, p.z * .18, 0, 6.28); cx.fillStyle = '#fff'; cx.fill();
          if (p.y < -20) { P[i] = mk(false); P[i].y = h + 20; }
          continue;
        } else if (kind === 'star') {
          var al = .35 + .65 * Math.abs(Math.sin(p.a * (p.sp ? 1.6 : .8)));
          cx.fillStyle = p.sp ? '#FFE7A3' : '#fff';
          if (p.sp) star4(p.x, p.y, p.z * 2.6, al); else { cx.globalAlpha = al; cx.beginPath(); cx.arc(p.x, p.y, p.z, 0, 6.28); cx.fill(); }
          continue;
        }
        if (p.y > h + 20) { P[i] = mk(false); P[i].y = -15; P[i].x = R(0, w); }
        if (p.x < -20) p.x = w + 10; if (p.x > w + 20) p.x = -10;
      }
      if (kind === 'star' && !reduce) {
        if (!shoot && Math.random() < .004 * k) shoot = { x: R(w * .2, w), y: R(0, h * .4), l: 0 };
        if (shoot) {
          shoot.l += 1 * k; var sx = shoot.x - shoot.l * 9, sy = shoot.y + shoot.l * 4.5;
          var g = cx.createLinearGradient(sx, sy, sx + 70, sy - 35); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,255,255,0)');
          cx.globalAlpha = Math.max(0, 1 - shoot.l / 45); cx.strokeStyle = g; cx.lineWidth = 2.2; cx.beginPath(); cx.moveTo(sx, sy); cx.lineTo(sx + 70, sy - 35); cx.stroke();
          if (shoot.l > 45) shoot = null;
        }
      }
      cx.globalAlpha = 1;
    }
    function stop() { cancelAnimationFrame(raf); raf = 0; if (cx) cx.clearRect(0, 0, w, h); }
    function start() { if (!kind || raf || D.hidden) return; last = 0; raf = requestAnimationFrame(frame); }
    D.addEventListener('visibilitychange', function () { if (D.hidden) { cancelAnimationFrame(raf); raf = 0; } else start(); });
    W.addEventListener('resize', function () { if (cv) { size(); } });
    return {
      set: function (k) {
        stop(); kind = k || '';
        if (!kind) { if (cv) cv.style.display = 'none'; return; }
        if (!cv) { cv = D.createElement('canvas'); cv.id = 'gsFx'; cv.setAttribute('aria-hidden', 'true'); D.body.appendChild(cv); cx = cv.getContext('2d'); }
        cv.style.display = ''; size(); P = []; for (var i = 0, n = count(); i < n; i++) P.push(mk(true));
        if (kind === 'star' || kind === 'bubble') for (var j = 0; j < P.length; j++) P[j].y = R(0, h);
        start();
      }
    };
  })();

  /* ---------- nút + bảng chọn ---------- */
  var PAL = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.8 3 3 8.4 3 15.1 3 21.6 8.3 27 14.9 27c1.6 0 2.4-.9 2.4-2.1 0-1.5-1.3-2-1.3-3.5 0-1.3 1-2.2 2.4-2.2h3.1C26 19.2 29 16.6 29 12.9 29 7.4 23.2 3 16 3z" fill="#FFE8F5" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><circle cx="9.5" cy="14" r="2.3" fill="#7FC6F2"/><circle cx="12.8" cy="8.6" r="2.3" fill="#FFCC3D"/><circle cx="19.2" cy="8.2" r="2.3" fill="#E35DB4"/><circle cx="23.8" cy="12.6" r="2.3" fill="#7FD9B4"/></svg>';
  function ui() {
    var b = D.createElement('button'); b.id = 'gsBtn'; b.type = 'button'; b.setAttribute('aria-label', 'Đổi style giao diện'); b.title = 'Đổi style'; b.innerHTML = PAL; b.style.color = 'var(--ol,#32183F)';
    var ov = D.createElement('div'); ov.id = 'gsOv'; ov.hidden = true;
    ov.innerHTML = '<div id="gsSh" role="dialog" aria-modal="true" aria-labelledby="gsH"><h2><span id="gsH">Chọn style</span><button id="gsX" type="button" aria-label="Đóng">X</button></h2>' +
      '<div class="gs-g">' + ORDER.map(function (id) { var t = T[id]; return '<button class="gs-t" type="button" data-id="' + id + '" aria-pressed="false"><i style="background:' + t.sw + '"></i>' + t.ten + '<small>' + t.sub + '</small></button>'; }).join('') + '</div>' +
      '<div class="gs-fx"><span>Hiệu ứng rơi (tuyết, tim, hoa…)</span><button class="gs-sw" id="gsSw" type="button" role="switch" aria-checked="' + fxOn + '" aria-label="Bật tắt hiệu ứng rơi"></button></div>' +
      '<p class="gs-note">Máy này sẽ nhớ style bạn chọn.' + (reduce ? ' Máy đang bật giảm chuyển động nên hiệu ứng chạy chậm và thưa hơn.' : '') + '</p></div>';
    D.body.appendChild(b); D.body.appendChild(ov);
    var close = function () { ov.hidden = true; b.focus(); };
    b.onclick = function () { ov.hidden = false; var a = ov.querySelector('.gs-t[aria-pressed="true"]'); (a || ov.querySelector('.gs-t')).focus(); };
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.querySelector('#gsX').onclick = close;
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !ov.hidden) close(); });
    ov.querySelectorAll('.gs-t').forEach(function (x) { x.onclick = function () { apply(x.dataset.id, true); }; });
    var sw = ov.querySelector('#gsSw');
    sw.onclick = function () { fxOn = !fxOn; put('bl-fx', fxOn ? '1' : '0'); sw.setAttribute('aria-checked', String(fxOn)); FX.set(fxOn ? T[cur].fx : ''); };
  }

  function host() { if (mode === 'inner' || D.getElementById('gsBtn')) return; mode = 'host'; ui(); apply(cur, false); }
  function boot() {
    apply(cur, false);
    if (mode === 'host') { mode = 'wait'; host(); }
    else {
      /* hỏi trang ngoài cùng (app sổ thi đua trên GitHub) và trang cha; không ai trả lời thì tự làm trang chính */
      [W.top, W.parent].forEach(function (w) { try { if (w && w !== W) w.postMessage({ gauStyleAsk: 1 }, '*'); } catch (e) {} });
      setTimeout(function () { if (mode === 'wait') host(); }, 600);
    }
    /* khung mới tải xong thì gửi lại style */
    D.querySelectorAll('iframe').forEach(function (f) { f.addEventListener('load', function () { if (mode === 'host') try { f.contentWindow.postMessage({ gauStyle: cur, gsHost: 1 }, '*'); } catch (e) {} }); });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boot); else boot();
  W.GauStyle = { apply: function (id) { apply(id, true); }, list: ORDER.slice() };
})();
