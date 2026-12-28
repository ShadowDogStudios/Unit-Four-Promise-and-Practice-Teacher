/* Build and test a wooden coaster: a side-view drawing made by code. Loaded only when its part opens.
   Model: the cable lifts the car to the top of Hill 1; after that the car's climbing power falls 4 feet between hills.
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
window.PARK_COASTER = function (o) {
  'use strict';
  var form = o.form, stage = o.stage, K = o.K;
  var NS = 'http://www.w3.org/2000/svg', H = 330, GY = 296, FT = 3.7, LOW = 6, LOSS = 4;
  /* on a phone the same track is drawn closer together, so the hills stay tall enough to read */
  var SX = (stage.clientWidth || 800) < 520 ? .62 : 1, W = Math.round(800 * SX);
  var X = { st0: 24, st1: 92, h1: 236, v1: 326, h2: 414, v2: 502, h3: 590, v3: 676, end: 776 };
  Object.keys(X).forEach(function (k) { X[k] = Math.round((X[k] - 24) * SX) + (SX < 1 ? 14 : 24); });
  var REDUCE = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var F = [form.elements.c_h1, form.elements.c_h2, form.elements.c_h3], runs = form.elements.c_runs, oks = form.elements.c_ok;
  var raf = 0, busy = false;

  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function hs() { return F.map(function (f) { return +f.value; }); }
  function ease(a, b, t) { return a + (b - a) * (1 - Math.cos(Math.PI * t)) / 2; }
  /* height of the track in feet at x */
  function ht(x, h) {
    var p = [[X.st0, LOW], [X.st1, LOW], [X.h1, h[0]], [X.v1, LOW], [X.h2, h[1]], [X.v2, LOW], [X.h3, h[2]], [X.v3, LOW], [X.end, LOW]];
    if (x <= p[0][0]) return LOW;
    for (var i = 1; i < p.length; i++) if (x <= p[i][0]) {
      var t = (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0]);
      if (i === 2) { t = Math.min(1, t * 1.12); return t < .82 ? p[1][1] + (p[2][1] - p[1][1]) * (t / .82) * .93 : ease(p[1][1] + (p[2][1] - p[1][1]) * .93, p[2][1], (t - .82) / .18); }
      return ease(p[i - 1][1], p[i][1], t);
    }
    return LOW;
  }
  function y(ft) { return GY - ft * FT; }
  /* how high the car can still climb, in feet, at x (only after the top of Hill 1) */
  function reach(x, h) {
    if (x <= X.h1) return h[0];
    if (x <= X.h2) return h[0] - LOSS * (x - X.h1) / (X.h2 - X.h1);
    if (x <= X.h3) return h[0] - LOSS - LOSS * (x - X.h2) / (X.h3 - X.h2);
    return h[0] - 2 * LOSS;
  }

  stage.innerHTML = '';
  var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': K.alt, class: 'co-svg', preserveAspectRatio: 'xMidYMid meet' }, stage);
  el('rect', { x: 0, y: 0, width: W, height: H, class: 'co-sky' }, svg);
  var gScale = el('g', { class: 'co-scale' }, svg), gWood = el('g', { class: 'co-wood' }, svg), gReach = el('path', { class: 'co-reach', fill: 'none' }, svg);
  var track = el('path', { class: 'co-track', fill: 'none' }, svg), cable = el('path', { class: 'co-cable', fill: 'none' }, svg), gLab = el('g', { class: 'co-lab' }, svg);
  el('rect', { x: 0, y: GY, width: W, height: H - GY, class: 'co-ground' }, svg);
  /* the loading station */
  var stn = el('g', { class: 'co-stn' }, svg);
  el('rect', { x: X.st0 - 6, y: y(LOW) - 34, width: 50, height: 4, class: 'co-roof' }, stn);
  el('path', { d: 'M' + (X.st0 - 10) + ' ' + (y(LOW) - 34) + ' L' + (X.st0 + 19) + ' ' + (y(LOW) - 50) + ' L' + (X.st0 + 48) + ' ' + (y(LOW) - 34) + 'Z', class: 'co-roof' }, stn);
  el('line', { x1: X.st0 - 2, y1: y(LOW) - 30, x2: X.st0 - 2, y2: GY, class: 'co-post' }, stn);
  el('line', { x1: X.st0 + 40, y1: y(LOW) - 30, x2: X.st0 + 40, y2: y(LOW), class: 'co-post' }, stn);
  /* the car */
  var car = el('g', { class: 'co-car' }, svg);
  el('rect', { x: -15, y: -13, width: 30, height: 10, rx: 2, class: 'co-body' }, car);
  el('circle', { cx: -6, cy: -17, r: 3.4, class: 'co-rider' }, car); el('circle', { cx: 5, cy: -17, r: 3.4, class: 'co-rider' }, car);
  el('circle', { cx: -9, cy: -2.5, r: 2.6, class: 'co-wheel' }, car); el('circle', { cx: 9, cy: -2.5, r: 2.6, class: 'co-wheel' }, car);
  /* height marks at the left edge */
  [20, 40, 60].forEach(function (f) { el('line', { x1: 0, y1: y(f), x2: W, y2: y(f) }, gScale); var t = el('text', { x: W - 6, y: y(f) - 4, 'text-anchor': 'end' }, gScale); t.textContent = f + ' ' + K.feet; });

  function place(x, h) {
    var a = Math.atan2(y(ht(x + 3, h)) - y(ht(x - 3, h)), 6) * 180 / Math.PI;
    car.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y(ht(x, h)).toFixed(1) + ') rotate(' + a.toFixed(1) + ')');
  }
  function draw() {
    var h = hs(), d = '', x, i;
    for (x = X.st0; x <= X.end; x += 3) d += (d ? 'L' : 'M') + x + ' ' + y(ht(x, h)).toFixed(1);
    track.setAttribute('d', d);
    cable.setAttribute('d', 'M' + X.st1 + ' ' + (y(LOW) + 5) + ' L' + (X.h1 - 14) + ' ' + (y(ht(X.h1 - 14, h)) + 5).toFixed(1));
    /* trestle: posts, level rails every 12 feet, and cross braces */
    var w = '', step = SX < 1 ? 16 : 22, px = [];
    for (x = X.st1 + 8; x <= X.end - 4; x += step) px.push(x);
    px.forEach(function (x, n) {
      var top = y(ht(x, h));
      w += 'M' + x + ' ' + top.toFixed(1) + 'V' + GY;
      if (n) {
        var x0 = px[n - 1], t0 = y(ht(x0, h)), lvl;
        for (lvl = 12; y(lvl) > Math.max(top, t0) + 4; lvl += 12) {
          w += 'M' + x0 + ' ' + y(lvl).toFixed(1) + 'H' + x;
          w += (n % 2 ? 'M' + x0 + ' ' + y(lvl - 12).toFixed(1) + 'L' + x + ' ' + y(lvl).toFixed(1) : 'M' + x0 + ' ' + y(lvl).toFixed(1) + 'L' + x + ' ' + y(lvl - 12).toFixed(1));
        }
      }
    });
    while (gWood.firstChild) gWood.removeChild(gWood.firstChild);
    el('path', { d: w, fill: 'none' }, gWood);
    gReach.setAttribute('d', 'M' + X.h1 + ' ' + y(h[0]) + ' L' + X.h2 + ' ' + y(h[0] - LOSS) + ' L' + X.h3 + ' ' + y(h[0] - 2 * LOSS) + ' L' + X.end + ' ' + y(h[0] - 2 * LOSS));
    while (gLab.firstChild) gLab.removeChild(gLab.firstChild);
    [X.h1, X.h2, X.h3].forEach(function (hx, n) {
      var t = el('text', { x: hx, y: Math.max(14, y(h[n]) - 22), 'text-anchor': 'middle' }, gLab); t.textContent = K.hill + ' ' + (n + 1);
      var t2 = el('text', { x: hx, y: Math.max(28, y(h[n]) - 8), 'text-anchor': 'middle', class: 'co-ft' }, gLab); t2.textContent = h[n] + ' ' + K.feet;
      var out = document.getElementById('co-o' + (n + 1)); if (out) out.textContent = h[n] + ' ' + K.feet;
    });
    place(X.st0 + 22, h);
  }
  function say(t, cls) { var m = document.getElementById('co-msg'); m.textContent = t; m.className = 'co-msg' + (cls ? ' ' + cls : ''); }
  function counts() { document.getElementById('co-n').textContent = +runs.value || 0; document.getElementById('co-k').textContent = +oks.value || 0; }
  function stop() { cancelAnimationFrame(raf); busy = false; document.getElementById('co-run').disabled = false; F.forEach(function (f) { f.disabled = false; }); }
  function result(h) { return h[1] > h[0] - LOSS ? 2 : h[2] > h[0] - 2 * LOSS ? 3 : 0; }
  function finish(h, fail) {
    stop();
    runs.value = (+runs.value || 0) + 1; if (!fail) oks.value = (+oks.value || 0) + 1;
    runs.dispatchEvent(new Event('input', { bubbles: true })); counts();
    say(fail === 2 ? K.fail2 : fail === 3 ? K.fail3 : K.ok, fail ? 'no' : 'ok');
  }
  function run() {
    if (busy) return;
    var h = hs(), fail = result(h), x = X.st0 + 22, stallX = null, last = 0, back = null;
    /* where the car stops: the first place past Hill 1 where the track is higher than the car can climb */
    if (fail) { var a = fail === 2 ? X.v1 : X.v2, b = fail === 2 ? X.h2 : X.h3; stallX = b; for (var s = a; s <= b; s += 1) if (ht(s, h) > reach(s, h)) { stallX = s; break; } }
    var valley = fail === 2 ? X.v1 : X.v2;
    if (REDUCE) { place(fail ? valley : X.end - 30, h); finish(h, fail); return; }
    busy = true; document.getElementById('co-run').disabled = true; F.forEach(function (f) { f.disabled = true; });
    say('', '');
    raf = requestAnimationFrame(function step(now) {
      var dt = Math.min(.05, last ? (now - last) / 1000 : 0); last = now;
      if (back === null) {
        var v = SX * (x < X.h1 ? 62 : 46 + 30 * Math.sqrt(Math.max(0, reach(x, h) - ht(x, h))));
        if (!fail && x > X.v3) v = Math.max(30, v * (X.end - 24 - x) / (X.end - 24 - X.v3) + 12);
        x += v * dt;
        if (fail && x >= stallX) { x = stallX; back = 0; }
        if (!fail && x >= X.end - 30) { place(X.end - 30, h); finish(h, 0); return; }
      } else {
        back += dt; var t = Math.min(1, back / 1.8);
        x = valley + (stallX - valley) * Math.cos(t * Math.PI * 2.5) * (1 - t);
        if (t >= 1) { place(valley, h); finish(h, fail); return; }
      }
      place(x, h); raf = requestAnimationFrame(step);
    });
  }
  function reset() { stop(); draw(); say(K.ready, ''); }
  F.forEach(function (f) { f.addEventListener('input', reset); });
  document.getElementById('co-run').addEventListener('click', run);
  document.getElementById('co-reset').addEventListener('click', reset);
  form.addEventListener('ap:coaster', function () { reset(); counts(); });
  draw(); counts();
  window.PARK_COASTER_TEST = { result: result, hs: hs, busy: function () { return busy; } };
};
