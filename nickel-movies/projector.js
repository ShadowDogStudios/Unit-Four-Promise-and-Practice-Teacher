/* Nickel Movies: the hand-cranked projector and the strip maker. Drawn by code. A reconstruction, not a photograph.
   One turn of the crank moves one foot of film, and one foot holds 16 pictures (F. H. Richardson, Motion Picture Handbook, 1910).
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
window.NICKEL_PROJ = function (o) {
  'use strict';
  var form = o.form, stage = o.stage, K = o.K;
  var NS = 'http://www.w3.org/2000/svg', PER_TURN = 16, N = 8;
  function $(s, el) { return (el || document).querySelector(s); }
  function f1(x) { return Math.round(x * 10) / 10; }

  /* ---------- the pictures on the strips (our own drawings) ---------- */
  var mine = [];
  function readMine() {
    var a = []; try { a = JSON.parse(form.elements.p_mine.value || '[]') || []; } catch (e) { a = []; }
    mine = []; for (var i = 0; i < N; i++) mine.push(a[i] && a[i].length === 2 ? [Math.min(1, Math.max(0, +a[i][0])), Math.min(1, Math.max(0, +a[i][1]))] : null);
  }
  function frame(kind, i, w, h, ink) {
    ink = ink || '#2A1622';
    var g = h * 0.86, s = '<line x1="0" y1="' + f1(g) + '" x2="' + w + '" y2="' + f1(g) + '" stroke="' + ink + '" stroke-width="' + f1(h / 60) + '"/>';
    if (kind === 'mine') {
      var p = mine[i]; if (!p) return '';
      return '<circle cx="' + f1(p[0] * w) + '" cy="' + f1(p[1] * h) + '" r="' + f1(h * 0.09) + '" fill="' + ink + '"/>';
    }
    if (kind === 'ball') {
      var t = i / N, r = h * 0.1, up = 4 * t * (1 - t), cy = g - r - up * h * 0.6, sq = i === 0 ? 1.25 : 1;
      return s + '<ellipse cx="' + f1(w / 2) + '" cy="' + f1(g + h * 0.03) + '" rx="' + f1(r * (1.2 - up * 0.6)) + '" ry="' + f1(h * 0.018) + '" fill="' + ink + '" opacity=".35"/>' +
        '<ellipse cx="' + f1(w / 2) + '" cy="' + f1(cy + (sq > 1 ? r * 0.2 : 0)) + '" rx="' + f1(r * sq) + '" ry="' + f1(r / sq) + '" fill="' + ink + '"/>';
    }
    /* a running stick figure */
    var a = 2 * Math.PI * i / N, sw = f1(h / 30), hx = w / 2, hy = h * 0.52 - Math.abs(Math.sin(a)) * h * 0.03, L1 = h * 0.17, L2 = h * 0.17, out = s;
    for (var k = 0; k < 6; k++) { var tx = ((k * w / 5 - i * w / 20) % w + w) % w; out += '<line x1="' + f1(tx) + '" y1="' + f1(g) + '" x2="' + f1(tx - h * 0.04) + '" y2="' + f1(g + h * 0.06) + '" stroke="' + ink + '" stroke-width="' + f1(h / 80) + '"/>'; }
    function limb(x, y, a1, a2, l1, l2) {
      var x1 = x + Math.sin(a1) * l1, y1 = y + Math.cos(a1) * l1, x2 = x1 + Math.sin(a2) * l2, y2 = y1 + Math.cos(a2) * l2;
      return '<polyline points="' + f1(x) + ',' + f1(y) + ' ' + f1(x1) + ',' + f1(y1) + ' ' + f1(x2) + ',' + f1(y2) + '" fill="none" stroke="' + ink + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    var th = Math.sin(a) * 0.8, sx = hx + h * 0.05, sy = hy - h * 0.2;
    out += limb(hx, hy, th, th - 0.5 - 0.5 * Math.max(0, -Math.cos(a)), L1, L2) + limb(hx, hy, -th, -th - 0.5 - 0.5 * Math.max(0, Math.cos(a)), L1, L2);
    out += '<line x1="' + f1(hx) + '" y1="' + f1(hy) + '" x2="' + f1(sx) + '" y2="' + f1(sy) + '" stroke="' + ink + '" stroke-width="' + sw + '" stroke-linecap="round"/>';
    out += limb(sx, sy, -th * 0.9, -th * 0.9 + 1.1, h * 0.11, h * 0.1) + limb(sx, sy, th * 0.9, th * 0.9 + 1.1, h * 0.11, h * 0.1);
    out += '<circle cx="' + f1(sx + h * 0.025) + '" cy="' + f1(sy - h * 0.075) + '" r="' + f1(h * 0.055) + '" fill="' + ink + '"/>';
    return out;
  }

  /* ---------- the drawing ---------- */
  var svg, G = {}, narrow = null, kind = 'ball', SW = 240, SH = 180, PITCH = 36;
  function build() {
    narrow = stage.clientWidth < 560;
    var VW = narrow ? 420 : 900, VH = narrow ? 590 : 400;
    var M = narrow ? { x: 14, y: 236, s: 0.98 } : { x: 36, y: 34, s: 1 };
    var SC = narrow ? { x: 90, y: 16 } : { x: 624, y: 70 };
    var tip = { x: M.x + 378 * M.s, y: M.y + 175 * M.s };
    var beam = narrow ? [[SC.x, SC.y + SH], [SC.x + SW, SC.y + SH]] : [[SC.x, SC.y], [SC.x, SC.y + SH]];
    var L = K.lab, h = '';
    h += '<rect width="' + VW + '" height="' + VH + '" fill="#2A1622"/>';
    h += '<polygon id="pj-beam" points="' + tip.x + ',' + tip.y + ' ' + beam[0].join(',') + ' ' + beam[1].join(',') + '" fill="#FFE7A6" opacity=".22"/>';
    /* screen */
    h += '<g transform="translate(' + SC.x + ' ' + SC.y + ')"><rect x="-8" y="-8" width="' + (SW + 16) + '" height="' + (SH + 16) + '" fill="#120A0F"/><rect width="' + SW + '" height="' + SH + '" fill="#F6EFE0"/>' +
      '<g id="pj-pic"></g><rect id="pj-dark" width="' + SW + '" height="' + SH + '" fill="#2A1622" opacity="0"/>' +
      '<text x="0" y="' + (SH + 28) + '">' + L.screen + '</text><text id="pj-fn" x="' + SW + '" y="' + (SH + 28) + '" text-anchor="end"></text></g>';
    /* machine */
    h += '<g transform="translate(' + M.x + ' ' + M.y + ') scale(' + M.s + ')">';
    h += '<rect x="10" y="318" width="350" height="12" fill="#8A6A4A"/><path d="M40 330 L28 352 M330 330 L342 352" stroke="#8A6A4A" stroke-width="8"/>';
    h += '<rect x="24" y="120" width="112" height="198" fill="#4B4B52" stroke="#8D8D96" stroke-width="2"/><rect x="60" y="94" width="40" height="28" fill="#4B4B52" stroke="#8D8D96" stroke-width="2"/>' +
      '<circle cx="80" cy="185" r="26" fill="#F2B544" opacity=".9"/><circle cx="80" cy="185" r="13" fill="#FFF3C4"/><path d="M40 285h80M40 297h80" stroke="#8D8D96" stroke-width="3"/><rect x="136" y="160" width="30" height="34" fill="#4B4B52" stroke="#8D8D96" stroke-width="2"/>';
    h += '<g id="pj-r1" transform="rotate(0 215 48)"><circle cx="215" cy="48" r="38" fill="#3B2A22" stroke="#C9B79A" stroke-width="3"/><path d="M215 12v72M179 48h72" stroke="#C9B79A" stroke-width="3"/><circle cx="215" cy="48" r="7" fill="#C9B79A"/></g>';
    h += '<g id="pj-r2" transform="rotate(0 215 292)"><circle cx="215" cy="292" r="30" fill="#3B2A22" stroke="#C9B79A" stroke-width="3"/><path d="M215 264v56M187 292h56" stroke="#C9B79A" stroke-width="3"/><circle cx="215" cy="292" r="6" fill="#C9B79A"/></g>';
    h += '<rect x="166" y="92" width="104" height="170" fill="#5A3A2A" stroke="#C9B79A" stroke-width="2"/>';
    h += '<clipPath id="pj-clip"><rect x="178" y="100" width="48" height="154"/></clipPath><rect x="176" y="98" width="52" height="158" fill="#120A0F"/>' +
      '<g clip-path="url(#pj-clip)"><g id="pj-film"></g></g><rect x="176" y="159" width="52" height="34" fill="none" stroke="#F2B544" stroke-width="3"/>';
    h += '<rect x="270" y="160" width="62" height="30" fill="#B9A36B" stroke="#7A6A3A" stroke-width="2"/><rect x="332" y="154" width="14" height="42" fill="#B9A36B" stroke="#7A6A3A" stroke-width="2"/>';
    h += '<circle cx="362" cy="175" r="21" fill="none" stroke="#C9B79A" stroke-width="2"/><g id="pj-sh" transform="rotate(0 362 175)"><path d="M362 175 L362 154 A21 21 0 0 1 383 175 Z" fill="#C9B79A"/></g>';
    h += '<g id="pj-crank" transform="rotate(0 252 236)"><circle cx="252" cy="236" r="13" fill="#C9B79A"/><rect x="247" y="190" width="10" height="46" rx="4" fill="#C9B79A"/><circle cx="252" cy="190" r="13" fill="#F2B544" stroke="#7A5200" stroke-width="2"/></g>' +
      '<circle class="pj-crank-hit" id="pj-hit" cx="252" cy="236" r="78" fill="#fff" fill-opacity="0.001"/>';
    h += '<text x="80" y="84" text-anchor="middle">' + L.lamp + '</text><text x="262" y="30">' + L.film + '</text><text x="300" y="150" text-anchor="middle">' + L.lens + '</text>' +
      '<text x="362" y="216" text-anchor="middle">' + L.shutter + '</text><text x="300" y="296">' + L.crank + '</text>';
    h += '</g>';
    stage.innerHTML = '<svg class="pj-svg" xmlns="' + NS + '" viewBox="0 0 ' + VW + ' ' + VH + '" role="img" aria-label="' + K.alt.replace(/"/g, '&quot;') + '">' + h + '</svg>';
    svg = $('svg', stage);
    ['pic', 'dark', 'fn', 'film', 'r1', 'r2', 'sh', 'crank', 'hit', 'beam'].forEach(function (k) { G[k] = $('#pj-' + k, stage); });
    G.hit.addEventListener('pointerdown', down);
    G.hit.addEventListener('pointermove', move);
    G.hit.addEventListener('pointerup', up); G.hit.addEventListener('pointercancel', up);
    last = { idx: -1, dark: -1 }; paint(true);
  }

  /* ---------- state ---------- */
  var turns = 0, auto = 0, drag = null, samples = [], speed = 0, last = { idx: -1, dark: -1 }, raf = 0, tPrev = 0, hold = 0, running = false;
  var slider = $('#pj-speed'), ppsEl = $('#pj-pps'), msgEl = $('#pj-msg'), goalEl = $('#pj-goal'), topEl = $('#pj-top');
  function blinkOn() { var c = form.elements.p_blink; return !!(c && c.checked); }
  function ang(e) {
    var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    var m = G.hit.getScreenCTM(); if (!m) return 0; var p = pt.matrixTransform(m.inverse());
    return Math.atan2(p.x - 252, -(p.y - 236));
  }
  function down(e) { e.preventDefault(); try { G.hit.setPointerCapture(e.pointerId); } catch (x) {} drag = { a: ang(e) }; samples = [[performance.now(), turns]]; auto = 0; slider.value = 0; start(); }
  function move(e) {
    if (!drag) return; var a = ang(e), d = a - drag.a;
    if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
    drag.a = a; turns += d / (2 * Math.PI);
    var now = performance.now(); samples.push([now, turns]); while (samples.length > 2 && now - samples[0][0] > 400) samples.shift();
  }
  function up() { drag = null; }
  function fps() {
    if (auto) return auto * PER_TURN;
    var now = performance.now(); if (!samples.length || now - samples[samples.length - 1][0] > 220) return 0;
    var a = samples[0], b = samples[samples.length - 1], dt = (b[0] - a[0]) / 1000; if (dt < 0.05) return speed;
    return Math.abs(b[1] - a[1]) / dt * PER_TURN;
  }
  function paint(force) {
    var pos = turns * PER_TURN, idx = ((Math.floor(pos) % N) + N) % N, ph = pos - Math.floor(pos);
    var dark = blinkOn() && speed > 0.5 && ph > 0.72 ? 1 : 0, deg = turns * 360;
    G.crank.setAttribute('transform', 'rotate(' + f1(deg) + ' 252 236)');
    G.r1.setAttribute('transform', 'rotate(' + f1(deg * 0.4) + ' 215 48)'); G.r2.setAttribute('transform', 'rotate(' + f1(deg * 0.5) + ' 215 292)');
    G.sh.setAttribute('transform', 'rotate(' + f1(ph * 360) + ' 362 175)');
    if (force || idx !== last.idx) {
      G.pic.innerHTML = frame(kind, idx, SW, SH);
      G.fn.textContent = (idx + 1) + ' / ' + N;
      var s = '';
      for (var k = -3; k <= 3; k++) {
        var j = (((idx - k) % N) + N) % N, y = 160 + k * PITCH;
        s += '<g transform="translate(180 ' + y + ')"><rect width="44" height="32" fill="#F6EFE0"/>' + frame(kind, j, 44, 32) + '</g>';
      }
      G.film.innerHTML = s; last.idx = idx;
    }
    G.film.setAttribute('transform', 'translate(0 ' + f1((ph > 0.72 ? (ph - 0.72) / 0.28 : 0) * PITCH) + ')');
    if (force || dark !== last.dark) { G.dark.setAttribute('opacity', dark ? '0.38' : '0'); G.beam.setAttribute('opacity', dark ? '0.1' : '0.22'); last.dark = dark; }
  }
  function note(x) { var e = form.elements[x[0]]; if (e && e.value !== String(x[1])) { e.value = String(x[1]); e.dispatchEvent(new Event('input', { bubbles: true })); } }
  function status() {
    var p = Math.round(speed), m = K.msg, t = p < 1 ? m.zero : p < 8 ? m.slow : p < 13 ? m.mid : p <= 19 ? m.good : m.fast;
    ppsEl.textContent = String(p);
    if (msgEl.textContent !== t) { msgEl.textContent = t; msgEl.className = 'pj-msg' + (t === m.good ? ' ok' : ''); }
    var top = +form.elements.p_top.value || 0; if (p > top) { note(['p_top', Math.min(40, p)]); }
    topEl.textContent = form.elements.p_top.value || '0';
    var met = form.elements.p_goal.value === '1';
    goalEl.textContent = met ? K.done : K.goal; goalEl.className = 'pj-goal' + (met ? ' ok' : '');
  }
  var tStat = 0;
  function tick(t) {
    raf = 0; if (!running) return;
    var dt = Math.min(0.1, (t - (tPrev || t)) / 1000); tPrev = t;
    if (auto) turns += auto * dt;
    var f = fps(); speed = speed + (f - speed) * Math.min(1, dt * 8); if (f === 0 && speed < 0.3) speed = 0;
    if (speed >= 14 && speed <= 18) { hold += dt; if (hold >= 3 && form.elements.p_goal.value !== '1') note(['p_goal', 1]); } else hold = 0;
    paint(false);
    if (t - tStat > 200) { tStat = t; status(); }
    if (auto || drag || speed > 0) raf = requestAnimationFrame(tick); else { running = false; status(); }
  }
  function start() { if (running) return; running = true; tPrev = 0; raf = requestAnimationFrame(tick); }

  slider.addEventListener('input', function () { auto = +slider.value || 0; samples = []; start(); });
  $('#pj-stop').addEventListener('click', function () { auto = 0; slider.value = 0; samples = []; });
  form.addEventListener('change', function (e) {
    if (e.target.name === 'p_strip') { kind = e.target.value; paint(true); }
    if (e.target.name === 'p_blink') paint(true);
  });

  /* ---------- make your own 8-picture strip ---------- */
  var row = $('#mk-row');
  function drawMaker() {
    for (var i = 0; i < N; i++) {
      var b = row.children[i], p = mine[i];
      $('svg', b).innerHTML = (p ? '<circle cx="' + f1(p[0] * 80) + '" cy="' + f1(p[1] * 60) + '" r="5.5" fill="#2A1622"/>' : '') + '<text x="4" y="13">' + (i + 1) + '</text>';
      b.setAttribute('aria-label', K.frame + ' ' + (i + 1) + (p ? ': ' + Math.round(p[0] * 100) + ', ' + Math.round(p[1] * 100) : ''));
    }
  }
  function saveMine(pickIt) {
    note(['p_mine', JSON.stringify(mine.map(function (p) { return p ? [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100] : null; }))]); drawMaker();
    if (pickIt) { var r = form.querySelector('input[name=p_strip][value=mine]'); if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); r.dispatchEvent(new Event('input', { bubbles: true })); } }
    kind = (form.querySelector('input[name=p_strip]:checked') || {}).value || 'ball'; paint(true);
  }
  (function () {
    var h = ''; for (var i = 0; i < N; i++) h += '<button type="button" class="mk-f" data-i="' + i + '"><svg viewBox="0 0 80 60" xmlns="' + NS + '" aria-hidden="true"></svg></button>';
    row.innerHTML = h;
    function place(b, e) { var r = b.getBoundingClientRect(); mine[+b.dataset.i] = [Math.min(0.95, Math.max(0.05, (e.clientX - r.left) / r.width)), Math.min(0.92, Math.max(0.08, (e.clientY - r.top) / r.height))]; saveMine(true); }
    var act = null;
    row.addEventListener('pointerdown', function (e) { var b = e.target.closest('.mk-f'); if (!b) return; act = b; try { b.setPointerCapture(e.pointerId); } catch (x) {} place(b, e); });
    row.addEventListener('pointermove', function (e) { if (act) place(act, e); });
    row.addEventListener('pointerup', function () { act = null; }); row.addEventListener('pointercancel', function () { act = null; });
    row.addEventListener('keydown', function (e) {
      var b = e.target.closest('.mk-f'); if (!b) return; var i = +b.dataset.i, p = mine[i], d = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, -0.06], ArrowDown: [0, 0.06] }[e.key];
      if (e.key === 'Enter' || e.key === ' ') { if (!p) mine[i] = [0.5, 0.5]; } else if (e.key === 'Delete' || e.key === 'Backspace') { mine[i] = null; } else if (d) { p = p || [0.5, 0.5]; mine[i] = [Math.min(0.95, Math.max(0.05, p[0] + d[0])), Math.min(0.92, Math.max(0.08, p[1] + d[1]))]; } else return;
      e.preventDefault(); saveMine(true);
    });
    $('#mk-clear').addEventListener('click', function () { for (var i = 0; i < N; i++) mine[i] = null; saveMine(false); });
  })();

  function sync() {
    readMine(); drawMaker();
    kind = (form.querySelector('input[name=p_strip]:checked') || {}).value || 'ball';
    paint(true); status();
  }
  form.addEventListener('nm:proj', sync);
  try { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches && form.elements.p_blink) form.elements.p_blink.checked = false; } catch (e) {}
  var rz = 0;
  window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (stage.clientWidth && (stage.clientWidth < 560) !== narrow) build(); }, 150); });
  readMine(); build(); sync();
  return {
    sleep: function () { auto = 0; slider.value = 0; samples = []; drag = null; },
    wake: function () { if (stage.clientWidth && (stage.clientWidth < 560) !== narrow) build(); sync(); },
    state: function () { return { turns: turns, speed: speed, kind: kind, narrow: narrow }; }
  };
};
