/* Listen for the U-boat. The four game stages (2D charts, built when their station first opens).
   © 2026 ShadowDog Digital Studios. All Rights Reserved.
   Sound effects are the hub's own files in ../sea/snd/ (computer-made). Every sound also has a picture or words. */
(function () {
  'use strict';
  var A = null, built = {}, live = null, loops = [];
  function T(en, es) { return A.ES ? es : en; }
  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rad(d) { return d * Math.PI / 180; }
  function norm(d) { d = d % 360; return d < 0 ? d + 360 : d; }
  function diff(a, b) { var d = (a - b) % 360; if (d > 180) d -= 360; if (d < -180) d += 360; return d; }
  function brg(x, y, tx, ty) { return norm(Math.atan2(tx - x, -(ty - y)) * 180 / Math.PI); }
  function b3(d) { d = Math.round(norm(d)) % 360; return (d < 100 ? '0' : '') + (d < 10 ? '0' : '') + d; }
  function along(x, y, b, len) { return [x + Math.sin(rad(b)) * len, y - Math.cos(rad(b)) * len]; }
  var COLS = 'ABCDEFGH', SQ = 100, CW = 800, CH = 600;
  function sqOf(x, y) { return [Math.max(0, Math.min(7, Math.floor(x / SQ))), Math.max(0, Math.min(5, Math.floor(y / SQ)))]; }
  function sqName(s) { return COLS[s[0]] + (s[1] + 1); }

  /* ---------- sound ---------- */
  var ac = null, master = null, BUF = {}, on = true, held = false;
  /* the game's sounds wait (silent) while a narration clip is being read; they come back when the reading stops */
  function level() { return held ? 0 : .9; }
  function vol() { if (!master) return; try { var t = ac.currentTime; master.gain.cancelScheduledValues(t); if (held) master.gain.setValueAtTime(0, t); else master.gain.setTargetAtTime(.9, t, .04); } catch (e) { master.gain.value = level(); } }
  try { on = localStorage.getItem('hx_snd') !== '0'; } catch (e) {}
  var FILES = { prop: 'prop.wav', own: 'own.wav', tick: 'tick.mp3', good: 'good.mp3', bad: 'bad.mp3', clunk: 'clunk.mp3' };
  function audio() {
    if (!on) return null;
    if (!ac) {
      try {
        ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = level(); master.connect(ac.destination);
        Object.keys(FILES).forEach(function (n) {
          fetch('../sea/snd/' + FILES[n]).then(function (r) { return r.ok ? r.arrayBuffer() : Promise.reject(); }).then(function (b) { return ac.decodeAudioData(b); }).then(function (b) { BUF[n] = b; loops.forEach(function (l) { l.arm(); }); }).catch(function () {});
        });
      } catch (e) { ac = null; }
    }
    if (ac && ac.state === 'suspended') ac.resume();
    return ac;
  }
  function sfx(n, v, rate) {
    if (!audio() || !BUF[n]) return;
    var s = ac.createBufferSource(), g = ac.createGain(); s.buffer = BUF[n]; s.playbackRate.value = rate || 1; g.gain.value = v == null ? 1 : v; s.connect(g).connect(master); s.start();
  }
  /* a looping sound whose loudness and left/right balance can change */
  function loop(n) {
    var o = { v: 0, pan: 0, s: null, g: null, p: null, dead: false };
    o.arm = function () {
      if (o.s || o.dead || !ac || !BUF[n] || !on) return;
      o.s = ac.createBufferSource(); o.g = ac.createGain(); o.s.buffer = BUF[n]; o.s.loop = true; o.g.gain.value = o.v;
      if (ac.createStereoPanner) { o.p = ac.createStereoPanner(); o.p.pan.value = o.pan; o.s.connect(o.g).connect(o.p).connect(master); } else o.s.connect(o.g).connect(master);
      o.s.start();
    };
    o.set = function (v, pan) { o.v = v; o.pan = pan || 0; if (!o.s) { if (v > 0) { audio(); o.arm(); } return; } try { o.g.gain.setTargetAtTime(v, ac.currentTime, .05); if (o.p) o.p.pan.setTargetAtTime(o.pan, ac.currentTime, .05); } catch (e) { o.g.gain.value = v; } };
    o.stop = function () { o.dead = true; try { if (o.s) o.s.stop(); } catch (e) {} o.s = null; var i = loops.indexOf(o); if (i >= 0) loops.splice(i, 1); };
    loops.push(o); return o;
  }
  function quiet() { loops.slice().forEach(function (l) { l.stop(); }); }
  function sndBtn() { return '<button type="button" class="btn sm" data-snd aria-pressed="' + on + '">' + (on ? T('Sound: on', 'Sonido: activado') : T('Sound: off', 'Sonido: apagado')) + '</button>'; }
  function sndSet(v) {
    on = v; try { localStorage.setItem('hx_snd', v ? '1' : '0'); } catch (e) {}
    $$('[data-snd]').forEach(function (b) { b.setAttribute('aria-pressed', v); b.textContent = v ? T('Sound: on', 'Sonido: activado') : T('Sound: off', 'Sonido: apagado'); });
    if (!v) { quiet(); if (live && live.silence) live.silence(); } else { audio(); if (live && live.resound) live.resound(); }
    if (A && A.sound) A.sound(v);
  }

  /* ---------- shared pieces ---------- */
  function frame(kind, inner) {
    return '<div class="gm gm-' + kind + '">' + inner + '<p class="gm-tag">' + T('Reconstruction. Not a photograph.', 'Reconstrucción. No es una fotografía.') + ' ' + A.sndNote + '</p></div>';
  }
  function tell(el, html, cls) { el.className = 'gm-tell ' + (cls || ''); el.innerHTML = html; }
  function boatShape(x, y, label) {
    return '<g class="ch-boat" transform="translate(' + x + ' ' + y + ')"><path d="M0-19C8-9 9 6 6 17H-6C-9 6-8-9 0-19Z"/><text y="38" text-anchor="middle">' + label + '</text></g>';
  }
  function subShape(x, y) { return '<g class="ch-sub" transform="translate(' + x + ' ' + y + ')"><ellipse rx="30" ry="8"/><rect x="-6" y="-17" width="12" height="10"/></g>'; }
  function grid() {
    var h = '<rect class="ch-sea" width="' + CW + '" height="' + CH + '"/>', i;
    for (i = 1; i < 8; i++) h += '<line class="ch-grid" x1="' + i * SQ + '" y1="0" x2="' + i * SQ + '" y2="' + CH + '"/>';
    for (i = 1; i < 6; i++) h += '<line class="ch-grid" x1="0" y1="' + i * SQ + '" x2="' + CW + '" y2="' + i * SQ + '"/>';
    for (i = 0; i < 8; i++) h += '<text class="ch-lab" x="' + (i * SQ + 8) + '" y="18">' + COLS[i] + '</text>';
    for (i = 0; i < 6; i++) h += '<text class="ch-lab" x="' + (CW - 14) + '" y="' + (i * SQ + 56) + '">' + (i + 1) + '</text>';
    h += '<g class="ch-n" transform="translate(40 560)"><path d="M0-26 7 0H-7Z"/><text y="16" text-anchor="middle">N</text></g>';
    return h;
  }
  function chart(id, label) {
    return '<svg class="ch" id="' + id + '" viewBox="0 0 ' + CW + ' ' + CH + '" role="img" aria-label="' + label + '">' + grid() + '<rect class="ch-pick" width="' + SQ + '" height="' + SQ + '" visibility="hidden"/><g class="ch-dyn"></g></svg>';
  }
  function sqPick(id) {
    var c = '', r = '', i;
    for (i = 0; i < 8; i++) c += '<option value="' + i + '">' + COLS[i] + '</option>';
    for (i = 0; i < 6; i++) r += '<option value="' + i + '">' + (i + 1) + '</option>';
    return '<span class="gm-sq"><label>' + T('Column', 'Columna') + ' <select id="' + id + '-c"><option value=""></option>' + c + '</select></label><label>' + T('Row', 'Fila') + ' <select id="' + id + '-r"><option value=""></option>' + r + '</select></label></span>';
  }
  function svgPt(svg, e) { var r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * CW, (e.clientY - r.top) / r.height * CH]; }
  function bindPick(svg, id, ok) {
    var c = $('#' + id + '-c'), r = $('#' + id + '-r'), box = $('.ch-pick', svg);
    function show() { if (c.value === '' || r.value === '') { box.setAttribute('visibility', 'hidden'); return; } box.setAttribute('x', +c.value * SQ); box.setAttribute('y', +r.value * SQ); box.setAttribute('visibility', 'visible'); }
    svg.addEventListener('click', function (e) { if (!ok()) return; var p = svgPt(svg, e), s = sqOf(p[0], p[1]); c.value = s[0]; r.value = s[1]; show(); });
    c.addEventListener('change', show); r.addEventListener('change', show);
    return { get: function () { return c.value === '' || r.value === '' ? null : [+c.value, +r.value]; }, clear: function () { c.value = ''; r.value = ''; show(); } };
  }
  /* where three direction lines cross best (least squares) */
  function cross(L) {
    var a = 0, b = 0, d = 0, e = 0, f = 0;
    L.forEach(function (l) { var nx = Math.cos(rad(l.b)), ny = Math.sin(rad(l.b)), k = nx * l.x + ny * l.y; a += nx * nx; b += nx * ny; d += ny * ny; e += nx * k; f += ny * k; });
    var det = a * d - b * b; if (Math.abs(det) < 1e-6) return null;
    return [(e * d - b * f) / det, (a * f - b * e) / det];
  }
  function done(k, how) { A.set('g_' + k, how); A.changed(); if (A.done) A.done(k, how); }
  function skipBtn(k) { return '<button type="button" class="btn sm gm-skip" data-skip="' + k + '">' + T('Skip this part', 'Saltar esta parte') + '</button>'; }

  /* =====================================================================
     Stage 1. One ear: turn the tube until both ears match.
     ===================================================================== */
  function ear(el) {
    var tgt = 0, tube = 0, eng = true, miss = 0, lp = null, own = null, solved = false;
    var ticks = '';
    for (var i = 0; i < 360; i += 10) { var p1 = along(200, 200, i, i % 30 ? 168 : 160), p2 = along(200, 200, i, 176); ticks += '<line class="dl-tk" x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) + '"/>'; if (i % 30 === 0) { var p3 = along(200, 204, i, 143); ticks += '<text class="dl-n" x="' + p3[0].toFixed(1) + '" y="' + p3[1].toFixed(1) + '" text-anchor="middle">' + b3(i) + '</text>'; } }
    el.innerHTML = frame('ear',
      '<div class="gm-2"><div class="gm-a"><svg class="dl" viewBox="0 0 400 400" role="img" aria-label="' + T('Dial seen from above. Your boat is in the middle. The bar shows where the listening tube points.', 'Dial visto desde arriba. Tu barco está en el centro. La barra muestra hacia dónde apunta el tubo de escucha.') + '"><circle class="dl-sea" cx="200" cy="200" r="184"/>' + ticks +
      '<line class="dl-find" id="e-find" x1="200" y1="200" x2="200" y2="200" visibility="hidden"/><g id="e-bar"><line class="dl-bar" x1="200" y1="200" x2="200" y2="62"/><line class="dl-tee" x1="176" y1="200" x2="224" y2="200"/><circle class="dl-cat" cx="176" cy="200" r="7"/><circle class="dl-cat" cx="224" cy="200" r="7"/></g>' +
      '<path class="dl-boat" d="M200 172C211 184 212 206 208 226H192C188 206 189 184 200 172Z"/></svg></div>' +
      '<div class="gm-b"><ol class="gm-steps"><li>' + T('Stop your engines.', 'Apaga tus motores.') + '</li><li>' + T('Turn the tube until both ears are the same and as loud as they can be.', 'Gira el tubo hasta que los dos oídos estén iguales y lo más fuerte posible.') + '</li><li>' + T('Report the direction.', 'Informa la dirección.') + '</li></ol>' +
      '<div class="gm-row"><button type="button" class="btn sm" id="e-eng" aria-pressed="true">' + T('Engines: running', 'Motores: encendidos') + '</button>' + sndBtn() + '</div>' +
      '<div class="ears" aria-hidden="true"><span>' + T('Left ear', 'Oído izquierdo') + '</span><i><b id="e-L"></b></i><span>' + T('Right ear', 'Oído derecho') + '</span><i><b id="e-R"></b></i></div>' +
      '<p class="gm-tell" id="e-tell" aria-live="polite"></p>' +
      '<label class="gm-sl"><span>' + T('Turn the tube. It points at direction ', 'Gira el tubo. Apunta a la dirección ') + '<b id="e-num">000</b></span><span class="gm-slr"><button type="button" class="btn sm" data-e="-5" aria-label="' + T('Turn left 5 degrees', 'Girar 5 grados a la izquierda') + '">◀</button><input type="range" id="e-tube" min="0" max="359" step="1" value="0"><button type="button" class="btn sm" data-e="5" aria-label="' + T('Turn right 5 degrees', 'Girar 5 grados a la derecha') + '">▶</button></span></label>' +
      '<div class="gm-row"><button type="button" class="btn primary" id="e-rep">' + T('Report this direction', 'Informar esta dirección') + '</button><button type="button" class="btn sm" id="e-new">' + T('New sound', 'Otro sonido') + '</button>' + skipBtn('ear') + '</div>' +
      '<div class="gm-out" id="e-out" aria-live="polite" hidden></div></div></div>');
    var sl = $('#e-tube', el), tl = $('#e-tell', el), out = $('#e-out', el);
    function levels() {
      if (eng) return [1, 1, 0, 0];
      var d = diff(tgt, tube), g = .22 + .78 * (1 + Math.cos(rad(d))) / 2, pan = Math.sin(rad(d));
      return [g * (1 - .75 * Math.max(0, pan)), g * (1 - .75 * Math.max(0, -pan)), g, pan];
    }
    function draw() {
      var v = levels(), d = diff(tgt, tube);
      $('#e-L', el).style.width = Math.round(v[0] * 100) + '%'; $('#e-R', el).style.width = Math.round(v[1] * 100) + '%';
      el.querySelector('.ears').classList.toggle('noise', eng);
      $('#e-bar', el).setAttribute('transform', 'rotate(' + tube + ' 200 200)'); $('#e-num', el).textContent = b3(tube);
      sl.setAttribute('aria-valuetext', b3(tube));
      if (lp) lp.set(eng ? 0 : v[2] * .9, eng ? 0 : v[3] * .8); if (own) own.set(eng ? .8 : 0, 0);
      if (solved) return;
      if (eng) tell(tl, T('Both ears are full of your own engine noise. You cannot hear anything else.', 'Los dos oídos están llenos del ruido de tus propios motores. No puedes oír nada más.'));
      else if (Math.abs(d) <= 6) tell(tl, T('Both ears are the same, and loud.', 'Los dos oídos están iguales, y fuertes.'), 'ok');
      else if (Math.abs(d) > 150) tell(tl, T('Faint in both ears. The sound is behind the tube. Keep turning.', 'Débil en los dos oídos. El sonido está detrás del tubo. Sigue girando.'));
      else tell(tl, d > 0 ? T('Louder in the right ear.', 'Más fuerte en el oído derecho.') : T('Louder in the left ear.', 'Más fuerte en el oído izquierdo.') , '');
      if (!eng && miss >= 2 && Math.abs(d) > 6) tl.innerHTML += ' <b>' + (d > 0 ? T('Turn right ▶', 'Gira a la derecha ▶') : T('◀ Turn left', '◀ Gira a la izquierda')) + '</b>';
    }
    function fresh() {
      tgt = Math.round(rnd(20, 340)); do { tube = Math.round(rnd(0, 359)); } while (Math.abs(diff(tgt, tube)) < 60);
      sl.value = tube; miss = 0; solved = false; out.hidden = true; $('#e-find', el).setAttribute('visibility', 'hidden'); $('#e-rep', el).disabled = false; draw();
    }
    function setEng(v) { eng = v; var b = $('#e-eng', el); b.setAttribute('aria-pressed', v); b.textContent = v ? T('Engines: running', 'Motores: encendidos') : T('Engines: stopped', 'Motores: apagados'); audio(); sfx('clunk', .6); draw(); }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-e]');
      if (b) { tube = norm(tube + (+b.dataset.e)); sl.value = tube; audio(); draw(); return; }
      if (e.target.closest('#e-eng')) { setEng(!eng); return; }
      if (e.target.closest('#e-new')) { fresh(); return; }
      if (e.target.closest('#e-rep')) {
        audio();
        if (eng) { tell(tl, T('Stop your engines first. They cover the sound.', 'Primero apaga tus motores. Tapan el sonido.'), 'no'); sfx('bad', .5); return; }
        var d = Math.abs(diff(tgt, tube)), tol = miss >= 2 ? 12 : 6;
        if (d <= tol) {
          solved = true; sfx('good', .6); var p = along(200, 200, tube, 184), f = $('#e-find', el); f.setAttribute('x2', p[0]); f.setAttribute('y2', p[1]); f.setAttribute('visibility', 'visible');
          tell(tl, T('Good. Direction ', 'Bien. Dirección ') + b3(tube) + '.', 'ok'); $('#e-rep', el).disabled = true;
          out.innerHTML = '<p><b>' + T('You have a direction: ', 'Tienes una dirección: ') + b3(tube) + '.</b> ' + T('But look at the dotted line. Is the U-boat near the boat or far along the line? One listener cannot tell.', 'Pero mira la línea punteada. ¿El submarino está cerca del barco o lejos, a lo largo de la línea? Un solo escucha no puede saberlo.') + '</p>'; out.hidden = false;
          done('ear', 'ok');
        } else { miss++; sfx('bad', .5); tell(tl, T('Not yet. The two ears do not match. Keep turning.', 'Todavía no. Los dos oídos no están iguales. Sigue girando.') + (miss >= 2 ? ' ' + T('Follow the arrow.', 'Sigue la flecha.') : ''), 'no'); setTimeout(draw, 1400); }
      }
    });
    sl.addEventListener('input', function () { tube = +sl.value; audio(); draw(); });
    fresh();
    return {
      start: function () { lp = loop('prop'); own = loop('own'); draw(); }, stop: function () { lp = own = null; },
      silence: function () { lp = own = null; }, resound: function () { lp = loop('prop'); own = loop('own'); draw(); },
      test: function () { return { tgt: tgt, tube: tube, eng: eng, miss: miss, solved: solved }; }
    };
  }

  /* =====================================================================
     Stage 2. Three boats: draw three direction lines, mark where they cross.
     ===================================================================== */
  var BO = [[150, 560], [400, 560], [650, 560]];
  function fixg(el) {
    var sub, rep = null, mine = [0, 0, 0], phase = 'listen', round = 1, fix1 = null, missL = 0, missM = 0, drag = -1;
    var sliders = [0, 1, 2].map(function (i) {
      return '<label class="gm-sl gm-ln"><span><b class="ln-k ln-' + i + '"></b>' + T('Boat ', 'Barco ') + (i + 1) + T(' line: ', ', línea: ') + '<b id="f-n' + i + '">000</b> <em id="f-r' + i + '"></em></span><input type="range" id="f-s' + i + '" min="-89" max="89" step="1" value="0" disabled></label>';
    }).join('');
    el.innerHTML = frame('fix',
      '<div class="gm-2 gm-wide"><div class="gm-a">' + chart('f-ch', T('Chart with a grid. Three boats are at the bottom. Draw a line from each boat.', 'Carta con cuadrícula. Hay tres barcos abajo. Dibuja una línea desde cada barco.')) + '</div>' +
      '<div class="gm-b"><p class="gm-tell" id="f-tell" aria-live="polite"></p>' +
      '<div class="gm-row"><button type="button" class="btn primary" id="f-listen">' + T('Stop engines and listen', 'Apagar motores y escuchar') + '</button>' + sndBtn() + '</div>' +
      '<div id="f-plot" hidden>' + sliders + '<p class="gm-hint">' + T('You can also drag the round handle on each line.', 'También puedes arrastrar el círculo de cada línea.') + '</p><div class="gm-row"><button type="button" class="btn primary" id="f-chk">' + T('Check my lines', 'Revisar mis líneas') + '</button></div></div>' +
      '<div id="f-mark" hidden><p class="gm-hint">' + T('Click the square where the three lines cross, or choose it here.', 'Haz clic en el cuadro donde se cruzan las tres líneas, o elígelo aquí.') + '</p><div class="gm-row">' + sqPick('f-sq') + '<button type="button" class="btn primary" id="f-fix">' + T('Mark the fix', 'Marcar el «fix»') + '</button></div></div>' +
      '<div class="gm-row"><button type="button" class="btn sm" id="f-new">' + T('New hunt', 'Otra búsqueda') + '</button>' + skipBtn('fix') + '</div>' +
      '<div class="gm-out" id="f-out" aria-live="polite" hidden></div></div></div>');
    var svg = $('#f-ch', el), dyn = $('.ch-dyn', svg), tl = $('#f-tell', el), out = $('#f-out', el);
    var pk = bindPick(svg, 'f-sq', function () { return phase === 'mark'; });
    function place() { sub = [Math.round(rnd(1.2, 6.8) * SQ), Math.round(rnd(0.6, 3.4) * SQ)]; var fx = sub[0] % SQ, fy = sub[1] % SQ; if (fx < 22) sub[0] += 24; if (fx > 78) sub[0] -= 24; if (fy < 22) sub[1] += 24; if (fy > 78) sub[1] -= 24; }
    function hear() { rep = BO.map(function (b) { return Math.round(brg(b[0], b[1], sub[0], sub[1])); }); }
    function draw() {
      var h = '';
      if (fix1) h += '<g class="ch-old"><circle cx="' + fix1[0] + '" cy="' + fix1[1] + '" r="9"/><text x="' + (fix1[0] + 14) + '" y="' + (fix1[1] + 5) + '">' + T('fix 1', '«fix» 1') + '</text></g>';
      if (phase !== 'listen') BO.forEach(function (b, i) {
        var e = along(b[0], b[1], mine[i], 900), hd = along(b[0], b[1], mine[i], 150);
        if (missL >= 2 && phase === 'plot') { var g = along(b[0], b[1], rep[i], 900); h += '<line class="ch-guide" x1="' + b[0] + '" y1="' + b[1] + '" x2="' + g[0].toFixed(1) + '" y2="' + g[1].toFixed(1) + '"/>'; }
        h += '<line class="ch-line ln-' + i + '" x1="' + b[0] + '" y1="' + b[1] + '" x2="' + e[0].toFixed(1) + '" y2="' + e[1].toFixed(1) + '"/>';
        if (phase === 'plot') h += '<circle class="ch-hd ln-' + i + '" data-h="' + i + '" cx="' + hd[0].toFixed(1) + '" cy="' + hd[1].toFixed(1) + '" r="15"/>';
      });
      if (phase === 'won') { h += subShape(sub[0], sub[1]); if (fix1) h += '<line class="ch-track" x1="' + fix1[0] + '" y1="' + fix1[1] + '" x2="' + sub[0] + '" y2="' + sub[1] + '"/>'; }
      if (missM >= 2 && phase === 'mark') { var s = sqOf(sub[0], sub[1]), x0 = Math.max(0, Math.min(6, s[0] - (sub[0] % SQ < 50 ? 1 : 0))), y0 = Math.max(0, Math.min(4, s[1] - (sub[1] % SQ < 50 ? 1 : 0))); h += '<rect class="ch-near" x="' + x0 * SQ + '" y="' + y0 * SQ + '" width="' + 2 * SQ + '" height="' + 2 * SQ + '"/>'; }
      BO.forEach(function (b, i) { h += boatShape(b[0], b[1], T('Boat ', 'Barco ') + (i + 1)); });
      dyn.innerHTML = h;
      [0, 1, 2].forEach(function (i) { $('#f-n' + i, el).textContent = b3(mine[i]); $('#f-s' + i, el).value = diff(mine[i], 0); $('#f-s' + i, el).disabled = phase !== 'plot'; $('#f-s' + i, el).setAttribute('aria-valuetext', b3(mine[i])); $('#f-r' + i, el).textContent = rep && phase !== 'listen' ? T('(listener says ', '(el escucha dice ') + b3(rep[i]) + ')' : ''; });
      $('#f-plot', el).hidden = phase !== 'plot'; $('#f-mark', el).hidden = phase !== 'mark'; $('#f-listen', el).hidden = phase !== 'listen';
    }
    function fresh() { place(); round = 1; fix1 = null; phase = 'listen'; missL = missM = 0; mine = [0, 0, 0]; rep = null; out.hidden = true; pk.clear(); tell(tl, T('Three boats drift with engines stopped. Press the button to listen.', 'Tres barcos flotan con los motores apagados. Presiona el botón para escuchar.')); draw(); }
    function setLine(i, b) { var d = Math.max(-89, Math.min(89, diff(b, 0))); mine[i] = norm(d); draw(); }
    el.addEventListener('click', function (e) {
      if (e.target.closest('#f-new')) { fresh(); return; }
      if (e.target.closest('#f-listen')) {
        audio(); sfx('clunk', .6); hear(); phase = 'plot'; missL = 0; mine = [0, 0, 0];
        var l = loop('prop'); l.set(.5, 0); setTimeout(function () { l.stop(); }, 1600);
        tell(tl, T('Each listener reports a direction: ', 'Cada escucha informa una dirección: ') + rep.map(function (r, i) { return T('Boat ', 'Barco ') + (i + 1) + ': <b>' + b3(r) + '</b>'; }).join(' · ') + '. ' + T('Set each line to its number. 000 is straight up the chart (north). Numbers grow as you turn right.', 'Pon cada línea en su número. 000 es hacia arriba en la carta (norte). Los números crecen al girar a la derecha.')); draw(); return;
      }
      if (e.target.closest('#f-chk')) {
        var bad = [0, 1, 2].filter(function (i) { return Math.abs(diff(mine[i], rep[i])) > 3; });
        if (bad.length) { missL++; sfx('bad', .5); tell(tl, T('Not yet. Check the line for ', 'Todavía no. Revisa la línea de ') + bad.map(function (i) { return T('Boat ', 'Barco ') + (i + 1); }).join(T(' and ', ' y ')) + '.' + (missL >= 2 ? ' ' + T('Dotted guide lines now show the listeners’ directions.', 'Unas líneas punteadas muestran ahora las direcciones de los escuchas.') : ''), 'no'); draw(); return; }
        mine = rep.slice(); phase = 'mark'; missM = 0; pk.clear(); sfx('good', .5); tell(tl, T('The three lines cross. Now mark the square where they cross.', 'Las tres líneas se cruzan. Ahora marca el cuadro donde se cruzan.'), 'ok'); draw(); return;
      }
      if (e.target.closest('#f-fix')) {
        var s = pk.get(); if (!s) { tell(tl, T('Choose a square first.', 'Primero elige un cuadro.'), 'no'); return; }
        var t = sqOf(sub[0], sub[1]);
        if (s[0] !== t[0] || s[1] !== t[1]) { missM++; sfx('bad', .5); tell(tl, T('Not that square. Find the point where all three lines meet.', 'Ese cuadro no. Busca el punto donde se juntan las tres líneas.') + (missM >= 2 ? ' ' + T('It is inside the marked area.', 'Está dentro del área marcada.') : ''), 'no'); draw(); return; }
        sfx('good', .6);
        if (round === 1) {
          fix1 = sub.slice(); round = 2; var ox = sub[0], tries = 0;
          do { sub = [fix1[0] + pick([-1, 1]) * Math.round(rnd(110, 150)), fix1[1] + Math.round(rnd(-40, 60))]; tries++; } while ((sub[0] < 80 || sub[0] > 720 || sub[1] < 40 || sub[1] > 380 || sub[0] % SQ < 22 || sub[0] % SQ > 78 || sub[1] % SQ < 22 || sub[1] % SQ > 78) && tries < 60);
          if (tries >= 60) sub = [ox < 400 ? ox + 100 : ox - 100, fix1[1]];
          phase = 'listen'; pk.clear(); tell(tl, '<b>' + T('Fix 1: square ', '«Fix» 1: cuadro ') + sqName(t) + '.</b> ' + T('But while you were drawing, the U-boat moved. Listen again.', 'Pero mientras dibujabas, el submarino se movió. Escucha otra vez.'), 'ok'); draw();
        } else {
          phase = 'won'; tell(tl, '<b>' + T('Fix 2: square ', '«Fix» 2: cuadro ') + sqName(t) + '.</b>', 'ok');
          out.innerHTML = '<p>' + T('The dashed arrow shows how the U-boat moved between your two fixes. Real crews ran to each fix, stopped, and listened again. Each fix brought them closer. Press “New hunt” to play again.', 'La flecha de rayas muestra cómo se movió el submarino entre tus dos «fix». Las tripulaciones reales corrían a cada «fix», se detenían y escuchaban otra vez. Cada «fix» las acercaba más. Presiona «Otra búsqueda» para jugar de nuevo.') + '</p>'; out.hidden = false; draw(); done('fix', 'ok');
        }
      }
    });
    [0, 1, 2].forEach(function (i) { $('#f-s' + i, el).addEventListener('input', function (e) { if (phase === 'plot') setLine(i, +e.target.value); }); });
    svg.addEventListener('pointerdown', function (e) { var h = e.target.closest && e.target.closest('[data-h]'); if (!h || phase !== 'plot') return; drag = +h.dataset.h; try { svg.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
    svg.addEventListener('pointermove', function (e) { if (drag < 0) return; var p = svgPt(svg, e); setLine(drag, brg(BO[drag][0], BO[drag][1], p[0], Math.min(p[1], BO[drag][1] - 5))); });
    ['pointerup', 'pointercancel'].forEach(function (k) { svg.addEventListener(k, function () { drag = -1; }); });
    fresh();
    return { start: function () {}, stop: function () {}, test: function () { return { sub: sub, rep: rep, phase: phase, round: round, sq: sqOf(sub[0], sub[1]) }; } };
  }

  /* =====================================================================
     Stage 3. The echo experiment: send a sound, time the echo, halve it.
     ===================================================================== */
  var RNG = [300, 600, 900, 1200, 1500];
  function echo(el) {
    var range = 0, left = [], right = 0, tried = 0, miss = 0, busy = false, timed = null, raf = 0;
    function n(v) { return v.toLocaleString('en-US'); }
    var rows = RNG.map(function (r) { return '<tr data-r="' + r + '"><td>' + (r * 2 / 1500).toFixed(1) + ' s</td><td>' + n(r * 2) + ' m</td><td>' + n(r) + ' m</td></tr>'; }).join('');
    var opts = [300, 600, 900, 1200, 1500, 1800, 2400, 3000].map(function (v) { return '<option value="' + v + '">' + n(v) + ' ' + T('metres', 'metros') + '</option>'; }).join('');
    el.innerHTML = frame('echo',
      '<svg class="ec" viewBox="0 0 800 250" role="img" aria-label="' + T('Side view. A test ship floats on the left. Something is hidden in the dark water to the right.', 'Vista de lado. Un barco de pruebas flota a la izquierda. Hay algo escondido en el agua oscura a la derecha.') + '"><rect class="ec-sky" width="800" height="70"/><rect class="ec-sea" y="70" width="800" height="180"/><path class="ec-ship" d="M40 70H150L138 92H54Z"/><rect class="ec-ship" x="82" y="50" width="34" height="20"/><rect class="ec-box" x="92" y="92" width="14" height="24"/>' +
      '<g id="x-obj" visibility="hidden"></g><text class="ec-q" id="x-q" x="560" y="150" text-anchor="middle">?</text><circle class="ec-pulse" id="x-p" cx="99" cy="128" r="9" visibility="hidden"/>' +
      '<g class="ec-scale">' + [0, 300, 600, 900, 1200, 1500].map(function (r) { var x = 99 + r / 1500 * 600; return '<line x1="' + x + '" y1="226" x2="' + x + '" y2="236"/><text x="' + x + '" y="222" text-anchor="middle" id="x-s' + r + '" visibility="hidden">' + n(r) + ' m</text>'; }).join('') + '<line x1="99" y1="236" x2="699" y2="236"/></g></svg>' +
      '<div class="gm-2 gm-ec"><div class="gm-b"><div class="gm-row"><button type="button" class="btn primary" id="x-send">' + T('Send the sound', 'Enviar el sonido') + '</button>' + sndBtn() + '<span class="ec-watch" aria-live="off"><span>' + T('Stopwatch', 'Cronómetro') + '</span> <b id="x-t">0.0 s</b></span></div>' +
      '<p class="gm-tell" id="x-tell" aria-live="polite"></p>' +
      '<div class="gm-row" id="x-ans" hidden><label>' + T('How far away is it?', '¿A qué distancia está?') + ' <select id="x-pick"><option value=""></option>' + opts + '</select></label><button type="button" class="btn primary" id="x-chk">' + T('Check', 'Revisar') + '</button></div>' +
      '<div class="gm-row"><span class="ec-score" id="x-score"></span>' + skipBtn('echo') + '</div><div class="gm-out" id="x-out" aria-live="polite" hidden></div></div>' +
      '<div class="gm-a"><table class="ec-tab"><caption>' + T('Echo table (sound in sea water: about 1,500 metres a second)', 'Tabla de ecos (sonido en agua de mar: unos 1,500 metros por segundo)') + '</caption><thead><tr><th>' + T('Time until the echo', 'Tiempo hasta el eco') + '</th><th>' + T('The sound went (out and back)', 'El sonido recorrió (ida y vuelta)') + '</th><th>' + T('Distance to the object (half)', 'Distancia al objeto (la mitad)') + '</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="gm-hint">' + T('The real test sets made a sound too high for people to hear. One French set worked at about 38,000 vibrations a second. The tick you hear only marks the moment.', 'Los aparatos de prueba reales hacían un sonido demasiado agudo para el oído humano. Un aparato francés trabajaba a unas 38,000 vibraciones por segundo. El tic que oyes solo marca el momento.') + '</p></div></div>');
    var tl = $('#x-tell', el), out = $('#x-out', el), pulse = $('#x-p', el), watch = $('#x-t', el);
    function score() { $('#x-score', el).textContent = T('Right so far: ', 'Aciertos: ') + right + T(' (you need 2)', ' (necesitas 2)'); }
    function next() {
      if (!left.length) left = RNG.slice(); range = left.splice(Math.floor(Math.random() * left.length), 1)[0]; timed = null; miss = 0;
      $('#x-obj', el).setAttribute('visibility', 'hidden'); $('#x-q', el).setAttribute('visibility', 'visible'); $('#x-ans', el).hidden = true; $('#x-pick', el).value = ''; $('#x-send', el).disabled = false; watch.textContent = '0.0 s';
      $$('.ec-tab tr', el).forEach(function (r) { r.classList.remove('hl'); }); RNG.forEach(function (r) { $('#x-s' + r, el).setAttribute('visibility', 'hidden'); });
      tell(tl, T('Something is in the water. Send a sound and time the echo.', 'Hay algo en el agua. Envía un sonido y mide el tiempo del eco.'));
    }
    function heard(t) {
      busy = false; timed = t; watch.textContent = t.toFixed(1) + ' s'; pulse.setAttribute('visibility', 'hidden'); sfx('tick', .45, 1.5);
      tell(tl, T('Echo! It came back after ', '¡Eco! Regresó después de ') + '<b>' + t.toFixed(1) + T(' seconds', ' segundos') + '</b>. ' + T('Use the table. How far away is the object?', 'Usa la tabla. ¿A qué distancia está el objeto?'), 'ok'); $('#x-ans', el).hidden = false;
    }
    el.addEventListener('click', function (e) {
      if (e.target.closest('#x-send')) {
        if (busy) return; busy = true; audio(); sfx('tick', .9, 1.5); $('#x-send', el).disabled = true; $('#x-ans', el).hidden = true;
        var T2 = range * 2 / 1500, x1 = 99 + range / 1500 * 600, t0 = performance.now();
        tell(tl, T('Sound sent. Waiting for the echo …', 'Sonido enviado. Esperando el eco …'));
        if (A.REDUCE) { setTimeout(function () { heard(T2); }, T2 * 1000); return; }
        pulse.setAttribute('visibility', 'visible');
        (function step() {
          var t = (performance.now() - t0) / 1000; if (t >= T2) { heard(T2); return; }
          var f = t / T2, x = f < .5 ? 99 + (x1 - 99) * f * 2 : x1 - (x1 - 99) * (f - .5) * 2; pulse.setAttribute('cx', x.toFixed(1)); pulse.classList.toggle('back', f >= .5); watch.textContent = t.toFixed(1) + ' s'; raf = requestAnimationFrame(step);
        })(); return;
      }
      if (e.target.closest('#x-chk')) {
        var v = +$('#x-pick', el).value; if (!v) { tell(tl, T('Choose a distance first.', 'Primero elige una distancia.'), 'no'); return; }
        if (v === range) {
          right++; tried++; sfx('good', .6); score();
          var x = 99 + range / 1500 * 600; $('#x-obj', el).innerHTML = '<g class="ec-sub" transform="translate(' + x + ' 128)"><ellipse rx="34" ry="9" cx="30"/><rect x="24" y="-19" width="12" height="11"/></g>'; $('#x-obj', el).setAttribute('visibility', 'visible'); $('#x-q', el).setAttribute('visibility', 'hidden'); RNG.forEach(function (r) { $('#x-s' + r, el).setAttribute('visibility', 'visible'); });
          tell(tl, T('Right: ', 'Correcto: ') + n(range) + T(' metres. The sound went ', ' metros. El sonido recorrió ') + n(range * 2) + T(' metres, out and back.', ' metros, ida y vuelta.'), 'ok'); $('#x-ans', el).hidden = true;
          if (right >= 2) { out.innerHTML = '<p><b>' + T('You have the idea.', 'Ya tienes la idea.') + '</b> ' + T('An echo gives a distance, and it works even when the other boat is silent. In 1918 this was still a test. The best result that year was an echo from a submarine about 1,500 metres away.', 'Un eco da una distancia, y funciona aunque el otro barco esté en silencio. En 1918 esto todavía era una prueba. El mejor resultado de ese año fue un eco de un submarino a unos 1,500 metros.') + '</p><p><button type="button" class="btn sm" id="x-more">' + T('Send another', 'Enviar otro') + '</button></p>'; out.hidden = false; done('echo', 'ok'); }
          else setTimeout(next, A.REDUCE ? 1800 : 2600);
        } else {
          miss++; sfx('bad', .5);
          tell(tl, (v === range * 2 ? T('That is how far the sound went, out and back. Cut it in half.', 'Eso es lo que recorrió el sonido, ida y vuelta. Divídelo entre dos.') : T('Not that one. Find ', 'Esa no. Busca ') + timed.toFixed(1) + T(' s in the first column of the table.', ' s en la primera columna de la tabla.')) + (miss >= 2 ? ' ' + T('The row is marked for you.', 'La fila está marcada para ti.') : ''), 'no');
          if (miss >= 2) $('.ec-tab tr[data-r="' + range + '"]', el).classList.add('hl');
        }
        return;
      }
      if (e.target.closest('#x-more')) { out.hidden = true; next(); }
    });
    score(); next();
    return { start: function () {}, stop: function () { cancelAnimationFrame(raf); if (busy) { busy = false; $('#x-send', el).disabled = false; pulse.setAttribute('visibility', 'hidden'); } }, test: function () { return { range: range, timed: timed, right: right, busy: busy }; } };
  }

  /* =====================================================================
     Stage 4. The hunt: listen, close in, try the echo, signal the square.
     ===================================================================== */
  function hunt(el) {
    var sub, boats, lines, est, ring, turn, limit, miss, over, stale;
    el.innerHTML = frame('hunt',
      '<div class="hn-conv" aria-hidden="true"><span>' + T('Convoy', 'Convoy') + '</span><i><b id="k-cv"></b></i><span>' + T('this water', 'estas aguas') + '</span></div><p class="hn-turn" id="k-turn" aria-live="polite"></p>' +
      '<div class="gm-2 gm-wide"><div class="gm-a">' + chart('k-ch', T('Chart with a grid. Your three boats are near the bottom.', 'Carta con cuadrícula. Tus tres barcos están cerca de la parte de abajo.')) + '</div>' +
      '<div class="gm-b"><p class="gm-tell" id="k-tell" aria-live="polite"></p>' +
      '<div class="hn-acts"><button type="button" class="btn" id="k-listen">' + T('Stop and listen', 'Parar y escuchar') + '</button><button type="button" class="btn" id="k-run">' + T('Run toward the crossing', 'Correr hacia el cruce') + '</button><button type="button" class="btn" id="k-echo">' + T('Try the echo test set', 'Probar el aparato de eco') + '</button></div>' +
      '<p class="gm-hint">' + T('Each action takes one turn. When you think you know the square, signal it.', 'Cada acción toma un turno. Cuando creas saber el cuadro, envía la señal.') + '</p>' +
      '<div class="gm-row">' + sqPick('k-sq') + '<button type="button" class="btn primary" id="k-sig">' + T('Signal this square', 'Enviar señal de este cuadro') + '</button></div>' +
      '<div class="gm-row">' + sndBtn() + '<button type="button" class="btn sm" id="k-new">' + T('New hunt', 'Otra búsqueda') + '</button>' + skipBtn('hunt') + '</div>' +
      '<div class="gm-out" id="k-out" aria-live="polite" hidden></div></div></div>');
    var svg = $('#k-ch', el), dyn = $('.ch-dyn', svg), tl = $('#k-tell', el), out = $('#k-out', el);
    var pk = bindPick(svg, 'k-sq', function () { return !over; });
    function inSq(p) { var fx = p[0] % SQ, fy = p[1] % SQ; return fx > 20 && fx < 80 && fy > 20 && fy < 80; }
    function near() { return Math.min.apply(null, boats.map(function (b) { return Math.hypot(b[0] - sub[0], b[1] - sub[1]); })); }
    function draw() {
      var h = '';
      if (ring) h += '<circle class="ch-ring" cx="' + boats[1][0] + '" cy="' + boats[1][1] + '" r="' + ring + '"/>';
      if (lines) lines.forEach(function (l, i) { var e = along(l.x, l.y, l.b, 900); h += '<line class="ch-line ln-' + i + (stale ? ' old' : '') + '" x1="' + l.x + '" y1="' + l.y + '" x2="' + e[0].toFixed(1) + '" y2="' + e[1].toFixed(1) + '"/>'; });
      if (over === 'won') h += subShape(sub[0], sub[1]);
      boats.forEach(function (b, i) { h += boatShape(b[0], b[1], String(i + 1)); });
      dyn.innerHTML = h;
      var leftT = Math.max(0, limit - turn); $('#k-cv', el).style.width = Math.min(100, Math.round(turn / limit * 100)) + '%';
      $('#k-turn', el).textContent = over ? '' : T('The convoy gets here in ', 'El convoy llega en ') + leftT + (leftT === 1 ? T(' turn.', ' turno.') : T(' turns.', ' turnos.'));
      $('#k-run', el).disabled = !!over || !est; $('#k-listen', el).disabled = $('#k-echo', el).disabled = $('#k-sig', el).disabled = !!over;
    }
    function fresh() {
      do { sub = [Math.round(rnd(.3, 7.7) * SQ), Math.round(rnd(.3, 2.7) * SQ)]; } while (!inSq(sub));
      var cx = Math.round(rnd(250, 550)); boats = [[cx - 180, 540], [cx, 540], [cx + 180, 540]];
      lines = est = ring = null; turn = 0; limit = 8; miss = 0; over = null; stale = false; out.hidden = true; pk.clear();
      tell(tl, T('A U-boat is somewhere on this chart. Start by listening.', 'Hay un submarino en algún lugar de esta carta. Empieza por escuchar.')); draw();
    }
    function spend() {
      turn++;
      if (turn % 2 === 0 && !over) { /* the U-boat creeps one short step */
        for (var k = 0; k < 20; k++) { var d = pick([[70, 0], [-70, 0], [0, 60], [0, -60]]), p = [sub[0] + d[0], sub[1] + d[1]]; if (p[0] > 30 && p[0] < 770 && p[1] > 30 && p[1] < 370 && inSq(p) && Math.min.apply(null, boats.map(function (b) { return Math.hypot(b[0] - p[0], b[1] - p[1]); })) > 90) { sub = p; if (lines) stale = true; break; } }
      }
      if (turn >= limit && !over) {
        over = 'late'; sfx('clunk', .5);
        out.innerHTML = '<p><b>' + T('The convoy has reached this water before you found the U-boat.', 'El convoy llegó a estas aguas antes de que encontraras el submarino.') + '</b> ' + T('Its guard ships steer it away on a zigzag course. Real hunts often ended with nothing found. Press “New hunt” to try again.', 'Sus barcos de guardia lo desvían en zigzag. Muchas búsquedas reales terminaban sin encontrar nada. Presiona «Otra búsqueda» para intentarlo de nuevo.') + '</p>'; out.hidden = false;
      }
    }
    el.addEventListener('click', function (e) {
      if (e.target.closest('#k-new')) { fresh(); return; }
      if (over) return;
      if (e.target.closest('#k-listen')) {
        audio(); sfx('clunk', .6); spend(); if (over) { draw(); return; }
        var d = near(), amp = miss >= 2 || d < 260 ? 0 : Math.min(7, (d - 260) / 45), tries = 0, c, t = sqOf(sub[0], sub[1]);
        do { lines = boats.map(function (b) { return { x: b[0], y: b[1], b: brg(b[0], b[1], sub[0], sub[1]) + rnd(-amp, amp) }; }); c = cross(lines); tries++; } while (amp === 0 ? false : (!c || c[1] > 520 || c[1] < -200 || c[0] < -200 || c[0] > 1000) && tries < 20);
        if (!c) c = sub.slice(); est = c; stale = false; ring = null;
        var l = loop('prop'); l.set(Math.max(.12, Math.min(.8, 200 / d)), 0); setTimeout(function () { l.stop(); }, 1500);
        tell(tl, T('Directions: ', 'Direcciones: ') + lines.map(function (x, i) { return (i + 1) + ': <b>' + b3(x.b) + '</b>'; }).join(' · ') + '. ' + (amp > 0 ? T('The sound is faint and far away, so the lines are rough. They may not cross in the right square yet. Run closer and listen again.', 'El sonido es débil y lejano, así que las líneas son poco exactas. Puede que todavía no se crucen en el cuadro correcto. Acércate y escucha otra vez.') : T('The sound is loud and close. These lines are good.', 'El sonido es fuerte y cercano. Estas líneas son buenas.')), amp > 0 ? '' : 'ok'); draw(); return;
      }
      if (e.target.closest('#k-run')) {
        if (!est) return; audio(); var c0 = [(boats[0][0] + boats[2][0]) / 2, boats[1][1]], dx = est[0] - c0[0], dy = est[1] - c0[1], len = Math.hypot(dx, dy), go = Math.max(0, Math.min(170, len - 170));
        var mx = dx / (len || 1) * go, my = dy / (len || 1) * go; mx = Math.max(60 - boats[0][0], Math.min(740 - boats[2][0], mx)); my = Math.max(140 - boats[1][1], my);
        boats = boats.map(function (b) { return [Math.round(b[0] + mx), Math.round(b[1] + my)]; }); lines = est = ring = null;
        var o = loop('own'); o.set(.6, 0); setTimeout(function () { o.stop(); }, 1200); spend();
        if (!over) tell(tl, T('Engines on. You ran closer. While you move you hear nothing, and the old lines are gone. Stop and listen again.', 'Motores encendidos. Te acercaste. Mientras te mueves no oyes nada, y las líneas viejas ya no sirven. Para y escucha otra vez.')); draw(); return;
      }
      if (e.target.closest('#k-echo')) {
        audio(); sfx('tick', .9, 1.5); spend(); if (over) { draw(); return; }
        var r = Math.hypot(boats[1][0] - sub[0], boats[1][1] - sub[1]), m = Math.round(r * 5 / 50) * 50;
        if (r <= 300) { ring = r; setTimeout(function () { sfx('tick', .45, 1.5); }, Math.min(2000, m * 2 / 1.5)); tell(tl, T('Echo after ', 'Eco después de ') + (m * 2 / 1500).toFixed(1) + T(' seconds: the object is about ', ' segundos: el objeto está a unos ') + '<b>' + m.toLocaleString('en-US') + T(' metres', ' metros') + '</b>' + T(' from Boat 2. It is somewhere on the circle. (One square is 500 metres wide.)', ' del Barco 2. Está en algún punto del círculo. (Un cuadro mide 500 metros de ancho.)'), 'ok'); }
        else { ring = null; tell(tl, T('No echo. In 1918 the test sets reached only about 1,500 metres, which is three squares. Get closer first.', 'No hay eco. En 1918 los aparatos de prueba llegaban solo a unos 1,500 metros, que son tres cuadros. Primero acércate.')); }
        if (stale) tl.innerHTML += ' ' + T('Your direction lines are old now. The U-boat may have moved since you listened.', 'Tus líneas de dirección ya son viejas. El submarino pudo moverse desde que escuchaste.');
        draw(); return;
      }
      if (e.target.closest('#k-sig')) {
        var s = pk.get(); if (!s) { tell(tl, T('Choose a square first.', 'Primero elige un cuadro.'), 'no'); return; }
        audio(); var t2 = sqOf(sub[0], sub[1]);
        if (s[0] === t2[0] && s[1] === t2[1]) {
          over = 'won'; sfx('good', .7); A.set('g_hunt_turns', String(turn + 1)); tell(tl, '<b>' + T('Found. You signalled square ', 'Encontrado. Enviaste la señal del cuadro ') + sqName(t2) + '.</b>', 'ok');
          out.innerHTML = '<p>' + T('You found the U-boat and signalled its position in ', 'Encontraste el submarino y enviaste su posición en ') + (turn + 1) + T(' turns. The convoy can now steer around this water. Your part of the job is done.', ' turnos. Ahora el convoy puede rodear estas aguas. Tu parte del trabajo está hecha.') + '</p>'; out.hidden = false; draw(); done('hunt', 'ok'); return;
        }
        miss++; sfx('bad', .5); spend();
        if (miss === 2 && !over) { limit += 4; tell(tl, T('Not in that square. The convoy has slowed down, so you have 4 more turns. From now on your listeners give exact lines.', 'No está en ese cuadro. El convoy bajó la velocidad, así que tienes 4 turnos más. Desde ahora tus escuchas dan líneas exactas.'), 'no'); }
        else if (!over) tell(tl, T('Not in that square. Listen again. Closer boats give better lines.', 'No está en ese cuadro. Escucha otra vez. Los barcos más cercanos dan mejores líneas.'), 'no');
        draw();
      }
    });
    fresh();
    return { start: function () {}, stop: function () {}, test: function () { return { sub: sub, sq: sqOf(sub[0], sub[1]), turn: turn, limit: limit, over: over, miss: miss, boats: boats }; } };
  }

  var MAKE = { ear: ear, fix: fixg, echo: echo, hunt: hunt };
  window.HUNT_GAME = {
    init: function (api) {
      A = api;
      document.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('[data-snd]'); if (b) { sndSet(!on); return; }
        b = e.target.closest && e.target.closest('[data-skip]');
        if (b) { var k = b.dataset.skip; if (A.get('g_' + k) !== 'ok') done(k, 'skip'); A.skipped(k); }
      });
      window.addEventListener('pagehide', quiet);
    },
    show: function (k) {
      if (live && live.stop) live.stop(); quiet(); live = null;
      if (!MAKE[k]) return;
      var el = document.querySelector('[data-game="' + k + '"]'); if (!el) return;
      if (!built[k]) built[k] = MAKE[k](el);
      live = built[k]; if (live.start) live.start();
    },
    /* narration: hold(true) silences the game's sounds while a clip is read; sound() is the Sound on/off choice */
    hold: function (v) { v = !!v; if (v === held) return; held = v; vol(); },
    sound: function () { return on; },
    soundOn: function () { if (!on) sndSet(true); },
    snd: function () { return { on: on, held: held, gain: master ? master.gain.value : null, state: ac ? ac.state : '', loops: loops.filter(function (l) { return l.s; }).length }; },
    test: function (k) { return built[k] && built[k].test(); }
  };
})();
