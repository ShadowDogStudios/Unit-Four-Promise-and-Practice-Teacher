/* The Camera in the Sky. The code-built landscape for the three models.
   Everything here is invented and drawn by code: a reconstruction, not a photograph.
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
window.SKYLAND = (function () {
  'use strict';
  var MPP = 1.5, WM = 4320, HM = 720, W = WM / MPP, H = HM / MPP, PAD = 18;

  /* ---------- small deterministic noise ---------- */
  function hash(ix, iy, s) {
    var n = (Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(s | 0, 1442695041)) | 0;
    n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  }
  function vn(x, y, s) {
    var ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    var a = hash(ix, iy, s), b = hash(ix + 1, iy, s), c = hash(ix, iy + 1, s), d = hash(ix + 1, iy + 1, s);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  }
  function fbm(x, y, s, o) { var v = 0, a = .5, t = 0; for (var i = 0; i < o; i++) { v += a * vn(x, y, s + i * 17); t += a; a *= .5; x *= 2.03; y *= 2.03; } return v / t; }
  function rng(seed) { var s = seed >>> 0; return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }

  /* ---------- the lie of the land (meters) ---------- */
  function baseH(mx, my) {
    var h = 11 * fbm(mx / 800, my / 800, 3, 3);
    var dx = (mx - 2380) / 250, dy = (my - 300) / 400; h += 34 * Math.exp(-(dx * dx + dy * dy) / 2);      /* the ridge */
    dx = (mx - 620) / 170; dy = (my - 150) / 150; h += 13 * Math.exp(-(dx * dx + dy * dy) / 2);             /* a knoll */
    dx = (mx - 3560) / 260; dy = (my - 520) / 260; h += 16 * Math.exp(-(dx * dx + dy * dy) / 2);            /* low hill, east */
    var sx = 1400 + 55 * Math.sin(my / 130) + 20 * Math.sin(my / 47); dx = (mx - sx) / 45; h -= 6 * Math.exp(-dx * dx / 2);   /* stream valley */
    return h;
  }
  var CA = Math.cos(.33), SA = Math.sin(.33);
  function cellOf(mx, my) {
    var u = mx * CA + my * SA, v = -mx * SA + my * CA, su = u / 175 + .35 * vn(v / 420, 0, 5), i = Math.floor(su);
    return [i, Math.floor((v + 400 * hash(i, 1, 7)) / (110 + 170 * hash(i, 0, 7)))];
  }
  var NEWFIELD = cellOf(3300, 668);
  function field(mx, my, old) {
    var u = mx * CA + my * SA, v = -mx * SA + my * CA;
    var su = u / 175 + .35 * vn(v / 420, 0, 5), i = Math.floor(su), fu = su - i;
    var hgt = 110 + 170 * hash(i, 0, 7), sv = (v + 400 * hash(i, 1, 7)) / hgt, j = Math.floor(sv), fv = sv - j;
    var id = hash(i, j, 11), t = 96 + 78 * id, k = hash(i, j, 13);
    if (!old && i === NEWFIELD[0] && j === NEWFIELD[1]) { t = 182; k = .9; }                               /* ploughed since last week */
    if (k > .35) t += 5.5 * Math.sin((k > .68 ? u : v) * 6.2832 / (5 + 4 * hash(i, j, 15)));              /* plough and crop lines */
    t += 26 * (fbm(mx / 230, my / 230, 21, 3) - .5) + 12 * (fbm(mx / 38, my / 38, 23, 2) - .5);
    var e = Math.min(fu, 1 - fu) * 175, e2 = Math.min(fv, 1 - fv) * hgt;
    if (hash(i, j, 17) > .45 && (e < 2.2 || e2 < 2.2)) t -= 26;                                           /* hedges on some edges */
    return t;
  }

  /* ---------- features, drawn on two layers: tone (what the plate records) and height ---------- */
  function hv(dh) { return Math.max(0, Math.min(255, Math.round(128 + dh * 4))); }
  function trenchLine(xc, y0, y1, amp, ph, seed) {
    var pts = [], r = rng(seed), side = 1, y = y0;
    function cx(yy) { return xc + amp * Math.sin(yy / 170 + ph) + amp * .35 * Math.sin(yy / 58 + ph * 2); }
    pts.push([cx(y) + 3 * side, y]);
    while (y < y1) { var len = 8 + 3 * r(); y += len; pts.push([cx(y) + 3 * side, y]); side = -side; pts.push([cx(y) + 3 * side, y]); }
    return { pts: pts, cx: cx };
  }
  function zig(a, b, seg, amp) {
    var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), n = Math.max(2, Math.round(L / seg)), pts = [a], nx = -dy / L, ny = dx / L;
    for (var i = 1; i < n; i++) { var t = i / n, s = (i % 2 ? 1 : -1) * amp; pts.push([a[0] + dx * t + nx * s, a[1] + dy * t + ny * s]); }
    pts.push(b); return pts;
  }
  var T1 = trenchLine(2060, -12, 734, 26, .4, 101), T2 = trenchLine(2235, -12, 734, 22, 1.7, 202);
  var COMM = [zig([T1.cx(150), 150], [T2.cx(182), 182], 15, 7), zig([T1.cx(372), 372], [T2.cx(350), 350], 15, 7), zig([T1.cx(590), 590], [T2.cx(615), 615], 15, 7),
    zig([T2.cx(250), 250], [2330, 262], 14, 6), zig([T2.cx(505), 505], [2318, 548], 14, 6)];
  var ROAD = [[-20, 432], [420, 412], [900, 400], [1300, 440], [1800, 470], [2400, 585], [2800, 604], [3280, 588], [3700, 556], [4340, 590]];
  var LANES = [[[870, -10], [888, 200], [900, 400], [930, 560], [975, 730]], [[900, 400], [1100, 330], [1380, 300], [1640, 250]],
    [[3280, 588], [3275, 470], [3262, 352]], [[2318, 548], [2330, 566], [2338, 580]]];
  var NEWTRACK = [[2802, 603], [2798, 540], [2786, 478], [2776, 432], [2770, 400], [2766, 384]];
  var COVER = [2764, 372], DUMMY = [3040, 150];
  function path(c, pts, smooth) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    if (smooth) { for (var i = 1; i < pts.length - 1; i++) { var mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; c.quadraticCurveTo(pts[i][0], pts[i][1], mx, my); } c.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); }
    else for (var k = 1; k < pts.length; k++) c.lineTo(pts[k][0], pts[k][1]);
  }
  function g(v, a) { return 'rgba(' + v + ',' + v + ',' + v + ',' + (a == null ? 1 : a) + ')'; }
  function blob(c, cx, cy, rx, ry, seed, wob) {
    c.beginPath();
    for (var i = 0; i <= 48; i++) { var a = i / 48 * 6.2832, k = 1 + wob * (fbm(Math.cos(a) * 1.6 + 5, Math.sin(a) * 1.6 + 5, seed, 3) - .5) * 2; var x = cx + Math.cos(a) * rx * k, y = cy + Math.sin(a) * ry * k; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
    c.closePath();
  }
  function house(ct, ch, x, y, w, d, rot, hgt, tone) {
    [ct, ch].forEach(function (c, li) {
      c.save(); c.translate(x, y); c.rotate(rot);
      if (li === 0) { c.fillStyle = g(tone); c.fillRect(-w / 2, -d / 2, w, d / 2); c.fillStyle = g(Math.round(tone * .62)); c.fillRect(-w / 2, 0, w, d / 2); }
      else { c.fillStyle = 'rgb(' + hv(hgt) + ',0,0)'; c.fillRect(-w / 2, -d / 2, w, d); c.fillStyle = 'rgb(' + hv(hgt + 2) + ',0,0)'; c.fillRect(-w / 2, -1.2, w, 2.4); }
      c.restore();
    });
  }
  function drawFeatures(ct, ch, old) {
    var r = rng(77), i, k;
    ch.fillStyle = 'rgb(128,0,0)'; ch.fillRect(-60, -60, WM + 120, HM + 120);
    ct.lineJoin = ch.lineJoin = 'round'; ct.lineCap = ch.lineCap = 'round';
    /* stream and pond */
    var st = []; for (var y = -20; y <= HM + 20; y += 20) st.push([1400 + 55 * Math.sin(y / 130) + 20 * Math.sin(y / 47), y]);
    path(ct, st, true); ct.strokeStyle = g(86, .55); ct.lineWidth = 22; ct.stroke(); path(ct, st, true); ct.strokeStyle = g(34, .95); ct.lineWidth = 4.5; ct.stroke();
    ct.fillStyle = g(30, .96); blob(ct, 2505, 528, 26, 17, 31, .25); ct.fill();
    /* woods (mask in the green channel of the height layer; the canopy is textured later) */
    ch.fillStyle = 'rgb(128,255,0)';
    [[2760, 232, 205, 168, 41, .28], [1650, 150, 120, 95, 42, .3], [2424, 176, 46, 38, 43, .25], [3640, 300, 90, 70, 44, .3], [330, 610, 110, 70, 45, .3]].forEach(function (w) { blob(ch, w[0], w[1], w[2], w[3], w[4], w[5]); ch.fill(); });
    /* orchard by the village */
    for (i = 0; i < 6; i++) for (k = 0; k < 7; k++) { var ox = 1020 + k * 13 + i * 3, oy = 262 + i * 13 - k * 2; ct.fillStyle = g(52, .9); ct.beginPath(); ct.arc(ox, oy, 3.6, 0, 7); ct.fill(); ch.fillStyle = 'rgb(' + hv(4) + ',0,0)'; ch.beginPath(); ch.arc(ox, oy, 3.4, 0, 7); ch.fill(); }
    /* single trees: along the stream, by the lanes, and here and there in the hedges */
    var tr = rng(4242);
    for (i = 0; i < 420; i++) {
      var tx = tr() * WM, ty = tr() * HM, kind = tr(), rad = 2.6 + tr() * 2.4;
      if (kind < .22) { ty = tr() * HM; tx = 1400 + 55 * Math.sin(ty / 130) + 20 * Math.sin(ty / 47) + (tr() - .5) * 46; }
      else if (kind < .34) { tx = 700 + tr() * 420; ty = 250 + tr() * 320; }
      if (Math.abs(tx - 2150) < 170 || (Math.abs(tx - DUMMY[0]) < 70 && Math.abs(ty - DUMMY[1]) < 45)) continue;
      ct.fillStyle = g(46 + Math.round(tr() * 22), .92); ct.beginPath(); ct.arc(tx, ty, rad, 0, 7); ct.fill();
      ch.fillStyle = 'rgb(' + hv(3 + rad * 1.4) + ',0,0)'; ch.beginPath(); ch.arc(tx, ty, rad * .9, 0, 7); ch.fill();
    }
    /* roads, lanes, old tracks */
    path(ct, ROAD, true); ct.strokeStyle = g(120, .5); ct.lineWidth = 11; ct.stroke(); path(ct, ROAD, true); ct.strokeStyle = g(214, .96); ct.lineWidth = 6.5; ct.stroke();
    LANES.forEach(function (l, n) { path(ct, l, true); ct.strokeStyle = g(200, n === 3 ? .7 : .9); ct.lineWidth = n === 3 ? 2 : 3.6; ct.stroke(); });
    /* village */
    var vr = rng(909);
    for (i = 0; i < 34; i++) {
      var along = vr() < .6, bx, by, rot;
      if (along) { var t = 760 + vr() * 300; bx = t; by = 407 - (t - 900) * .02 + (vr() < .5 ? -1 : 1) * (11 + vr() * 12); rot = -.03 + (vr() - .5) * .25; }
      else { var t2 = 250 + vr() * 300; bx = 893 + (t2 - 250) * .09 + (vr() < .5 ? -1 : 1) * (10 + vr() * 10); by = t2; rot = 1.5 + (vr() - .5) * .25; }
      house(ct, ch, bx, by, 9 + vr() * 8, 7 + vr() * 3, rot, 6 + vr() * 3, 168 + Math.round(vr() * 60));
    }
    house(ct, ch, 925, 372, 26, 11, .1, 13, 205); house(ct, ch, 912, 372, 7, 7, .1, 22, 225);                 /* church and tower */
    /* farms: one by the east lane, one behind the ridge */
    house(ct, ch, 3262, 338, 22, 9, .2, 7, 205); house(ct, ch, 3240, 318, 14, 8, 1.7, 6, 180); house(ct, ch, 3284, 322, 12, 8, 1.2, 6, 196);
    house(ct, ch, 2318, 536, 16, 8, .5, 6, 200); house(ct, ch, 2300, 552, 10, 7, 2, 5, 178);
    /* haystacks: real, round, they stand up */
    [[3000, 402], [3018, 398], [3036, 404], [3054, 399]].forEach(function (p) { ct.fillStyle = g(188, .95); ct.beginPath(); ct.arc(p[0], p[1], 4.6, 0, 7); ct.fill(); ch.fillStyle = 'rgb(' + hv(4.5) + ',0,0)'; ch.beginPath(); ch.arc(p[0], p[1], 4.3, 0, 7); ch.fill(); });
    /* barbed wire: gray bands in front of the first trench */
    [-42, -33, -24].forEach(function (off, n) {
      var w = []; for (var y2 = -12; y2 <= HM + 12; y2 += 12) w.push([T1.cx(y2) + off + (n % 2 ? 2 : -2) * Math.sin(y2 / 9), y2]);
      path(ct, w, false); ct.strokeStyle = g(74, .42); ct.lineWidth = 4.2; ct.setLineDash([9, 3]); ct.stroke(); ct.setLineDash([]);
    });
    /* trenches: white dug-out earth beside a thin dark line */
    [T1.pts, T2.pts].concat(COMM).forEach(function (p, n) {
      var fire = n < 2;
      path(ct, p, false); ct.strokeStyle = g(226, fire ? .8 : .62); ct.lineWidth = fire ? 7 : 5.2; ct.stroke();
      path(ch, p, false); ch.strokeStyle = 'rgb(' + hv(.9) + ',0,0)'; ch.lineWidth = fire ? 7 : 5.2; ch.stroke();
      path(ct, p, false); ct.strokeStyle = g(22, .96); ct.lineWidth = fire ? 2.7 : 2.2; ct.stroke();
      path(ch, p, false); ch.strokeStyle = 'rgb(' + hv(-2.6) + ',0,255)'; ch.lineWidth = fire ? 2.9 : 2.4; ch.stroke();
    });
    if (old) return;
    /* ---- what is new "today" ---- */
    path(ct, NEWTRACK, true); ct.strokeStyle = g(232, .9); ct.lineWidth = 2.1; ct.stroke();                   /* a fresh track into the wood */
    ct.save(); ct.translate(COVER[0], COVER[1]); ct.rotate(-.25);                                              /* cut branches over a position: lighter than the living trees */
    ct.fillStyle = g(112, .94); ct.fillRect(-17, -11, 34, 22); ct.fillStyle = g(132, .75); ct.fillRect(-11, -6, 10, 7); ct.fillRect(3, -1, 9, 7); ct.restore();
    ch.save(); ch.translate(COVER[0], COVER[1]); ch.rotate(-.25); ch.fillStyle = 'rgb(' + hv(2.5) + ',0,0)'; ch.fillRect(-18, -12, 36, 24); ch.restore();
    for (i = 0; i < 3; i++) {                                                                                  /* the dummy: painted canvas, flat on the field, no track */
      var dx = DUMMY[0] - 38 + i * 38, dy = DUMMY[1] + (i - 1) * 7;
      ct.fillStyle = g(202, .88); ct.beginPath(); ct.arc(dx, dy, 14, 2.6, 6.8); ct.arc(dx, dy, 9.5, 6.8, 2.6, true); ct.closePath(); ct.fill();
      ct.fillStyle = g(38, .96); ct.fillRect(dx - 7.5, dy - 3.2, 15, 6.4); ct.fillRect(dx - 1.5, dy - 11, 3, 9);
      ct.fillStyle = g(70, .8); ct.fillRect(dx - 4, dy + 4.5, 15, 4);                                           /* a painted "shadow" */
    }
  }
  function layers(x0, w, old) {
    function mk() { var c = document.createElement('canvas'); c.width = w; c.height = H; var x = c.getContext('2d', { willReadFrequently: true }); x.setTransform(1 / MPP, 0, 0, 1 / MPP, -x0, 0); return x; }
    var ct = mk(), ch = mk(); drawFeatures(ct, ch, old);
    return { t: ct.getImageData(0, 0, w, H).data, h: ch.getImageData(0, 0, w, H).data };
  }

  /* ---------- build a block of ground: tone as the plate would record it, and a height for the 3D view ---------- */
  function Builder(x0, w, old) {
    var L = layers(x0, w, old), n = w * H, hs = new Float32Array(n), hp = new Int16Array(n), raw = new Float32Array(n), tone = new Uint8Array(n);
    var cw = Math.ceil(w / 8) + 2, chh = H / 8 + 2, coarse = new Float32Array(cw * chh);
    for (var cy = 0; cy < chh; cy++) for (var cx = 0; cx < cw; cx++) coarse[cy * cw + cx] = baseH((x0 + cx * 8) * MPP, cy * 8 * MPP);
    function pass1(ya, yb) {
      for (var y = ya; y < yb; y++) {
        var my = y * MPP, gy = y / 8, iy = gy | 0, fy = gy - iy;
        for (var x = 0; x < w; x++) {
          var i = y * w + x, mx = (x0 + x) * MPP, gx = x / 8, ix = gx | 0, fx = gx - ix, q = iy * cw + ix;
          var hb = (coarse[q] * (1 - fx) + coarse[q + 1] * fx) * (1 - fy) + (coarse[q + cw] * (1 - fx) + coarse[q + cw + 1] * fx) * fy;
          var t = field(mx, my, old), dh = (L.h[i * 4] - 128) / 4, wood = L.h[i * 4 + 1] / 255;
          if (wood > .02) { var c1 = vn(mx / 6.5, my / 6.5, 61), c2 = vn(mx / 2.6, my / 2.6, 62); t = t * (1 - wood) + (40 + 46 * c1 + 16 * c2) * wood; dh += wood * (9 + 7 * c1 + 2.5 * c2); }
          var a = L.t[i * 4 + 3] / 255; if (a > 0) t = t * (1 - a) + L.t[i * 4] * a;
          raw[i] = t; hs[i] = hb + dh; hp[i] = Math.round((hb + dh * 2 - L.h[i * 4 + 2] / 255 * 8) * 16);
        }
      }
    }
    function pass2(ya, yb) {
      for (var y = ya; y < yb; y++) for (var x = 0; x < w; x++) {
        var i = y * w + x, h0 = hs[i], t = raw[i];
        var xa = x > 0 ? x - 1 : x, ya2 = y > 0 ? y - 1 : y, xb = x < w - 1 ? x + 1 : x, yb2 = y < H - 1 ? y + 1 : y;
        var d = hs[ya2 * w + xa] - hs[yb2 * w + xb]; t *= 1 - Math.max(-.3, Math.min(.38, d * .085));          /* light from the upper left */
        for (var k = 1; k <= 13; k++) { var sx = x - k, sy = y - k; if (sx < 0 || sy < 0) break; if (hs[sy * w + sx] - h0 > k * 1.55 + .6) { t *= .52; break; } }   /* shadows fall toward the viewer */
        t += (hash(x0 + x, y, 99) - .5) * 15;
        t = (t - 128) * 1.08 + 126; tone[i] = t < 0 ? 0 : t > 255 ? 255 : t;
      }
    }
    function soften() {   /* a light blur of the 3D heights, so thin lines move in one piece */
      var tmp = new Int16Array(n), x, y, i;
      for (y = 0; y < H; y++) for (x = 0; x < w; x++) { i = y * w + x; tmp[i] = (hp[x > 0 ? i - 1 : i] + 2 * hp[i] + hp[x < w - 1 ? i + 1 : i]) >> 2; }
      for (y = 0; y < H; y++) for (x = 0; x < w; x++) { i = y * w + x; hp[i] = (tmp[y > 0 ? i - w : i] + 2 * tmp[i] + tmp[y < H - 1 ? i + w : i]) >> 2; }
    }
    return { w: w, h: H, tone: tone, hp: hp, pass1: pass1, pass2: pass2, done: function () { soften(); hs = raw = L = coarse = null; } };
  }
  function crop(b, pad, w) {
    var tone = new Uint8Array(w * H), hp = new Int16Array(w * H);
    for (var y = 0; y < H; y++) { tone.set(b.tone.subarray(y * b.w + pad, y * b.w + pad + w), y * w); hp.set(b.hp.subarray(y * b.w + pad, y * b.w + pad + w), y * w); }
    return { w: w, h: H, tone: tone, hp: hp };
  }
  /* a smaller block, built at once (x0 and w in pixels) */
  function region(x0, w, old) {
    var a = Math.max(0, x0 - PAD), b = Builder(a, Math.min(W, x0 + w + 2) - a, old); b.pass1(0, H); b.pass2(0, H); b.done(); return crop(b, x0 - a, w);
  }
  /* the whole strip, built a slice at a time so the page stays awake */
  function build(onProgress) {
    return new Promise(function (resolve) {
      var b = Builder(0, W, false), y = 0, phase = 1, STEP = 40;
      (function step() {
        var t0 = Date.now();
        while (Date.now() - t0 < 28) {
          var y2 = Math.min(H, y + STEP); if (phase === 1) b.pass1(y, y2); else b.pass2(y, y2); y = y2;
          if (y >= H) { if (phase === 1) { phase = 2; y = 0; } else { b.done(); resolve({ w: W, h: H, tone: b.tone, hp: b.hp }); return; } }
        }
        if (onProgress) onProgress(((phase - 1) * H + y) / (2 * H));
        setTimeout(step, 0);
      })();
    });
  }
  /* gray picture of part of a block; p shifts each point sideways by its height (the two views of a 3D pair) */
  function paint(src, x0, w, p) {
    var c = document.createElement('canvas'); c.width = w; c.height = src.h; var cx = c.getContext('2d'), im = cx.createImageData(w, src.h), d = im.data, sw = src.w, tn = src.tone, hp = src.hp;
    var k = (p || 0) / 16, ref = 0;
    if (k) { var s = 0, cnt = 0; for (var q = 0; q < w * src.h; q += 97) { s += hp[((q / w) | 0) * sw + x0 + (q % w)]; cnt++; } ref = s / cnt; }
    for (var y = 0; y < src.h; y++) for (var x = 0; x < w; x++) {
      var xs = x0 + x;
      if (k) { var e = Math.round(xs - k * (hp[y * sw + xs] - ref)); if (e < 0) e = 0; else if (e >= sw) e = sw - 1; e = Math.round(xs - k * (hp[y * sw + e] - ref)); xs = e < 0 ? 0 : e >= sw ? sw - 1 : e; }
      var v = tn[y * sw + xs], o = (y * w + x) * 4; d[o] = d[o + 1] = d[o + 2] = v; d[o + 3] = 255;
    }
    cx.putImageData(im, 0, 0); return c;
  }
  return { MPP: MPP, WM: WM, HM: HM, W: W, H: H, build: build, region: region, paint: paint,
    marks: { track: NEWTRACK, cover: COVER, dummy: DUMMY } };
})();
