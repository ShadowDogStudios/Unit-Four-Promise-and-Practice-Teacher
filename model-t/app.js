/* The Car That Changed Everything: Henry Ford and the Model T. Unit 4 deep dive (Chapter 5).
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var S = window.FORDT, root = document.getElementById('xr');
  if (!S || !root) return;
  var LANG = 'en';
  try { if (!window.SDS_NO_ES && localStorage.getItem('pp_lang') === 'es') LANG = 'es'; } catch (e) {}
  var ES = LANG === 'es', C = S[LANG], EN = S.en;
  function T(en, es) { return ES ? es : en; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  var REDUCE = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- the hub shell in Spanish (same words the other pages use) ---------- */
  if (ES) {
    var NAV = { 'Home': 'Inicio', 'Chapters': 'Capítulos', 'Assignments': 'Tareas', 'Deep Dives': 'A fondo', 'Quizzes': 'Pruebas', 'Exam Review': 'Repaso para el examen', 'Timeline': 'Línea de tiempo', 'Films': 'Películas', 'Music': 'Música', 'Images': 'Imágenes', 'Flip-Book': 'Libro digital', 'Key Terms A–Z': 'Palabras clave A–Z' };
    $$('.mast .nav a').forEach(function (a) { var t = a.textContent.trim(); if (NAV[t]) a.textContent = NAV[t]; });
    var u = $('.util .wrap span:not(.brand)'); if (u) u.textContent = 'Unidad 4 · Guerra e imperio · 1898–1920';
    var lg = $('.mast .logo span'); if (lg) lg.textContent = 'Unidad 4 · 1898–1920';
    var sk = $('a.sr'); if (sk) sk.textContent = 'Saltar al contenido';
    var sq = $('#q'); if (sq) sq.setAttribute('placeholder', 'Buscar personas, lugares, términos…');
    document.title = C.title + ' — Promise & Practice';
  }

  var ST = C.stations, N = ST.length, TOTAL = 14, L = 'ABCD';
  ST.forEach(function (s, i) { s.id = EN.stations[i].id; });
  var SECS = [['cover', T('Start', 'Inicio')]].concat(ST.map(function (s) { return [s.id, s.nav]; })).concat([['finish', T('Finish', 'Final')]]);
  var REC = C.rec;
  var PAPER = '../assignments/paper/u4_model_t_paper' + (ES ? '-es' : '');
  /* question numbers in page order: 1-2 price, 3 the car, 4-5 starting and gears, 6 order, 7 the line, 8-9 the job, 10 daily life, 11-12 war, 13 source, 14 sort */
  var MCBASE = { 0: 1, 1: 3, 2: 4, 3: 7, 4: 8, 5: 10, 6: 11, 7: 13 }, QORD = 6, QSORT = 14;
  var PARTS = ['frame', 'axles', 'tank', 'motor', 'dash', 'radiator', 'wheels', 'body'];
  /* reading blocks carry data-nw="NN" in page order, so a narration script can follow them one by one */
  var ncN = 0;
  function nw() { ncN++; return ' data-nw="' + (ncN < 10 ? '0' : '') + ncN + '"'; }

  function fig(k, cls, note) {
    var m = S.img[k]; if (!m) return '';
    return '<figure class="fg ' + (cls || '') + '"><img src="' + m.f + '" width="' + m.w + '" height="' + m.h + '" alt="' + esc(m.alt[LANG]) + '" loading="lazy" decoding="async">' +
      '<figcaption>' + (note ? '<span class="fg-note">' + esc(note) + '</span> ' : '') + '<span class="credit">' + esc(m[LANG]) + '</span></figcaption></figure>';
  }
  function pager(i) {
    var p = SECS[i - 1], n = SECS[i + 1];
    return '<nav class="xr-pg no-print" aria-label="' + T('Move between stations', 'Ir a otra estación') + '">' +
      (p ? '<a class="btn" href="#' + p[0] + '">' + T('Back: ', 'Atrás: ') + esc(p[1]) + '</a>' : '<span></span>') +
      (n ? '<a class="btn primary" href="#' + n[0] + '">' + T('Next: ', 'Sigue: ') + esc(n[1]) + '</a>' : '') + '</nav>';
  }
  var wqN = 0;
  function written(name, n, w) {
    var id = 'f_' + name;
    return '<div class="wq"><p class="wq-q"><label for="' + id + '"><span class="xr-qn">W' + n + '</span> ' + esc(w.q) + '</label></p>' +
      '<p class="wq-s">' + T('Sentence starter: ', 'Para empezar: ') + w.s.map(function (x) { return '<i>' + esc(x) + '</i>'; }).join(' ') + '</p>' +
      '<textarea id="' + id + '" name="' + name + '" rows="4" placeholder="' + esc(w.s.join(' ')) + '"></textarea></div>';
  }
  function mcBlock(si) {
    var s = ST[si]; if (!s.mc.length) return '';
    return s.mc.map(function (m, qi) {
      var nm = 'mc_' + si + '_' + qi;
      return '<fieldset class="mcq" data-s="' + si + '" data-q="' + qi + '" aria-labelledby="q-' + nm + '"><p class="mq" id="q-' + nm + '"><span class="xr-qn">' + (MCBASE[si] + qi) + '</span> ' + esc(m.q) + '</p>' +
        m.o.map(function (o, oi) { return '<label class="opt"><input type="radio" name="' + nm + '" value="' + oi + '"> <b class="ol">' + L[oi] + '</b> <span class="ot">' + esc(o) + '</span></label>'; }).join('') +
        '<input type="hidden" name="chk_' + si + '_' + qi + '" value="">' +
        '<div class="mc-act"><button type="button" class="btn" data-chk>' + T('Check my answer', 'Revisar mi respuesta') + '</button><span class="mark" aria-live="polite"></span></div><p class="why" hidden></p></fieldset>';
    }).join('');
  }
  var BEFORE = {}, AFTER = {};
  function checks(si) {
    var mc = mcBlock(si), b = BEFORE[si] || '', a = AFTER[si] || ''; if (!mc && !b && !a) return '';
    return '<section class="chk" aria-labelledby="ck-' + si + '"><h3 id="ck-' + si + '">' + T('Check yourself', 'Compruébalo') + '</h3><p class="chk-d">' + T('Choose one answer, then press Check. You get one try on each question.', 'Elige una respuesta y luego presiona Revisar. Tienes un intento en cada pregunta.') + '</p>' + b + mc + a + '</section>';
  }
  function writes(si) {
    var s = ST[si]; if (!s.wq.length) return '';
    return '<section class="wr" aria-labelledby="wr-' + si + '"><h3 id="wr-' + si + '">' + T('Write about it', 'Escribe') + '</h3>' + s.wq.map(function (w, i) { wqN++; return written('w_' + si + '_' + i, wqN, w); }).join('') + '</section>';
  }
  function sources(si) {
    var refs = EN.stations[si].r || [];
    return '<details class="srcs"><summary>' + T('Sources for this station', 'Fuentes de esta estación') + '</summary><ul>' + refs.map(function (r) { return '<li>' + esc(S.src[r]) + '</li>'; }).join('') + '</ul></details>';
  }
  function blocks(s, from, to) {
    return s.blocks.slice(from || 0, to == null ? s.blocks.length : to).map(function (b) { var c = nw(); return '<div class="pn"><h3' + c + '>' + esc(b.h) + '</h3><p' + c + '>' + esc(b.t) + '</p></div>'; }).join('');
  }
  function dis(s) { return s.dis ? '<p class="dis"' + nw() + '>' + esc(s.dis) + '</p>' : ''; }
  function head(si) {
    var s = ST[si];
    return '<header class="xr-hd"><p class="xr-part">' + T('Station ', 'Estación ') + (si + 1) + T(' of ', ' de ') + N + '</p><h2 id="h-' + s.id + '"' + nw() + '>' + esc(s.h) + '</h2><p class="xr-dq"' + nw() + '>' + esc(s.dq) + '</p></header>';
  }
  function open(si, cls) { var s = ST[si]; return '<section class="slide xr-sec ' + (cls || '') + '" id="s-' + s.id + '" data-sec="' + s.id + '" aria-labelledby="h-' + s.id + '">' + head(si); }
  function close(si) { return sources(si) + checks(si) + writes(si) + pager(si + 1) + '</section>'; }

  /* ---------- cover ---------- */
  function cover() {
    var c = nw();
    return '<section class="slide xr-sec xr-cover" id="s-cover" data-sec="cover" aria-labelledby="cv-h">' +
      '<div class="cv-grid"><div class="cv-txt"><p class="cv-kick">' + T('Unit 4 deep dive · Chapter 5', 'Unidad 4, a fondo · Capítulo 5') + '</p>' +
      '<h1 id="cv-h"' + c + '>' + esc(C.title) + '</h1><p class="cv-deck"' + c + '>' + esc(C.deck) + '</p>' +
      '<div data-hl="xr-cover"><p class="cv-lede"' + c + '>' + esc(C.opening) + '</p></div>' +
      '<div class="cv-q"><p class="cv-ql">' + T('The question', 'La pregunta') + '</p><p class="cv-qq"' + c + '>' + esc(C.question) + '</p></div>' +
      '<p class="cv-skill"><b>' + esc(C.skill) + '.</b> ' + esc(C.skillNote) + '</p>' +
      '<p class="cv-go no-print"><a class="btn primary" href="#' + ST[0].id + '">' + esc(C.start) + '</a></p>' +
      '<p class="cv-links no-print"><a href="../index.html#deepdives">' + T('Back to Unit 4', 'Volver a la Unidad 4') + '</a>' +
      '<span data-no-tr>' + T('Paper copy: ', 'Copia en papel: ') + '<a href="' + PAPER + '.pdf" target="_blank" rel="noopener">PDF</a> · <a href="' + PAPER + '.docx" download>Word</a></span></p></div>' +
      fig('cover', 'cv-fig') + '</div></section>';
  }

  /* ---------- the 3D stage (one canvas, shared by stations 2, 3 and 4, built when first opened) ---------- */
  function stageSlot(k) { return '<div class="st3-slot" data-slot="' + k + '"></div>'; }
  var stage = document.createElement('div'); stage.className = 'st3';
  stage.innerHTML = '<div class="st3-view"><canvas tabindex="0" aria-label="' + T('3D model of the Model T. Drag, or use the arrow keys, to turn it.', 'Modelo 3D del Modelo T. Arrastra, o usa las teclas de flecha, para girarlo.') + '"></canvas><div class="st3-labs" aria-hidden="true"></div>' +
    '<p class="st3-tag">' + esc(REC) + '</p><p class="st3-wait">' + T('Building the model …', 'Construyendo el modelo …') + '</p></div>' +
    '<p class="st3-no" hidden>' + T('This device cannot show the 3D model. You can still read the station, use the buttons and answer the questions.', 'Este dispositivo no puede mostrar el modelo 3D. Aún puedes leer la estación, usar los botones y contestar las preguntas.') + '</p>';
  function bar(extra) {
    return '<div class="st3-bar no-print" role="group" aria-label="' + T('Model controls', 'Controles del modelo') + '">' +
      '<button type="button" class="btn sm" data-3d="left" aria-label="' + T('Turn left', 'Girar a la izquierda') + '">↺</button><button type="button" class="btn sm" data-3d="right" aria-label="' + T('Turn right', 'Girar a la derecha') + '">↻</button>' +
      '<button type="button" class="btn sm" data-3d="in" aria-label="' + T('Closer', 'Más cerca') + '">+</button><button type="button" class="btn sm" data-3d="out" aria-label="' + T('Farther', 'Más lejos') + '">−</button>' + (extra || '') + '<button type="button" class="btn sm sfx-b" data-sfx aria-pressed="true"></button></div>';
  }

  function num(n) { return n.toLocaleString('en-US'); }
  function priceSec() {
    var si = 0, s = ST[si], n = S.price.length;
    var ch = '<section class="tb pc" aria-labelledby="pc-h"><h3 id="pc-h"' + nw() + '>' + esc(s.chartH) + '</h3><div data-hl="xr-chart"><p' + nw() + '>' + esc(s.chartD) + '</p></div>' +
      '<div class="pc-now" aria-live="polite"><p><span>' + esc(s.cYear) + '</span><b id="pc-y"></b></p><p><span>' + esc(s.cPrice) + '</span><b id="pc-p"></b></p><p><span>' + esc(s.cMade) + '</span><b id="pc-m"></b></p></div>' +
      '<label class="sr" for="pc-r">' + esc(s.cYear) + '</label><input type="range" id="pc-r" class="no-print" min="0" max="' + (n - 1) + '" step="1" value="0">' +
      '<div class="pc-g" id="pc-g"><div class="pc-row pc-a" aria-hidden="true"><i>' + esc(s.cPrice) + '</i>' + S.price.map(function (p, i) { return '<span data-pi="' + i + '" style="height:' + (p[1] / 9.5).toFixed(1) + '%"></span>'; }).join('') + '</div><div class="pc-row pc-b" aria-hidden="true"><i>' + esc(s.cMade) + '</i>' + S.price.map(function (p, i) { return '<span data-pi="' + i + '" style="height:' + (p[2] / 7854.32).toFixed(1) + '%"></span>'; }).join('') + '</div></div>' +
      '<p class="pc-n" id="pc-n">' + esc(s.cNote) + '</p></section>';
    return open(si, 'xr-rays') + '<div class="two"><div class="two-b" data-hl="xr-' + s.id + '">' + blocks(s) + '</div><div class="two-a">' + fig('ford', 'fg-side', s.figNote) + '</div></div>' + ch + close(si);
  }
  function carSec() {
    var si = 1, s = ST[si];
    return open(si, 'xr-car') + '<div class="two"><div class="two-a">' + stageSlot('car') +
      bar('<button type="button" class="btn primary car-open" id="car-open" aria-pressed="false">' + esc(s.openB) + '</button>') + '<p class="guess">' + esc(s.guess + T(' The sound effects are computer-made.', ' Los efectos de sonido están hechos por computadora.')) + '</p>' + fig('fill', 'xr-set', s.figNote) + '</div>' +
      '<div class="two-b"><div class="pt"><h3>' + esc(s.partsH) + '</h3><p class="chk-d">' + esc(s.partsD) + '</p><div class="pt-b no-print" role="group" aria-label="' + esc(s.partsH) + '">' + PARTS.map(function (k) { return '<button type="button" class="btn sm" data-part="' + k + '" aria-pressed="false">' + esc(C.labels[k]) + '</button>'; }).join('') + '</div><p class="pt-t" id="pt-t" aria-live="polite" hidden></p><p class="no-print"><button type="button" class="btn sm" id="pt-all" hidden>' + esc(s.allB) + '</button></p></div>' +
      '<div data-hl="xr-' + s.id + '">' + blocks(s) + '</div></div></div>' + close(si);
  }
  var GEARS = ['neutral', 'low', 'high', 'reverse', 'brake'];
  function driveSec() {
    var si = 2, s = ST[si];
    function pane(i, h) { return '<div class="dv-p" data-pane="' + i + '" role="tabpanel" aria-labelledby="dv-t' + i + '"' + (i ? ' hidden' : '') + '>' + h + '</div>'; }
    var start = '<p class="chk-d">' + esc(s.startD) + '</p><ol class="dv-s no-print" id="dv-steps">' + s.steps.map(function (x, i) { return '<li data-li="' + (i + 1) + '"><button type="button" class="btn" data-ds="' + (i + 1) + '"><b>' + (i + 1) + '</b><span>' + esc(x.b) + '</span></button><p class="dv-m" hidden>' + esc(x.m) + '</p></li>'; }).join('') + '</ol>' +
      '<div class="dv-k no-print"><button type="button" class="btn sm" id="dv-kick">' + esc(s.kickB) + '</button><button type="button" class="btn sm" id="dv-again">' + esc(s.again) + '</button></div><p class="dv-m dv-km" id="dv-km" aria-live="polite" hidden>' + esc(s.kickM) + '</p><input type="hidden" name="start_n" value="0">';
    var inside = '<p class="chk-d">' + esc(s.inD) + '</p><div class="dv-k no-print"><button type="button" class="btn primary" id="en-move">' + esc(s.moveB) + '</button><button type="button" class="btn" id="en-run" aria-pressed="false">' + esc(s.runB) + '</button></div>' +
      '<h4 class="dv-h">' + esc(s.cylH) + '</h4><table class="cy" id="cy"><thead><tr><th scope="col">' + esc(s.cyl) + '</th>' + s.moves.map(function (m, i) { return '<th scope="col"><i class="c' + i + '"></i>' + esc(m) + '</th>'; }).join('') + '</tr></thead><tbody>' + [1, 2, 3, 4].map(function (n) { return '<tr data-cy="' + (n - 1) + '"><th scope="row">' + n + '</th>' + '<td></td><td></td><td></td><td></td>'.replace(/<td>/g, '<td>') + '</tr>'; }).join('') + '</tbody></table>';
    var gears = '<p class="chk-d">' + esc(s.gearD) + '</p><div class="gr-b no-print" role="group" aria-label="' + esc(s.tabs[2]) + '">' + GEARS.map(function (k) { return '<button type="button" class="btn" data-gear="' + k + '" aria-pressed="false">' + esc(s.gears[k].b) + '</button>'; }).join('') + '</div>' +
      '<p class="gr-t" id="gr-t" aria-live="polite"></p><dl class="gr-n"><div><dt>' + esc(s.spE) + '</dt><dd id="gr-e"></dd></div><div><dt>' + esc(s.spS) + '</dt><dd id="gr-s"></dd></div><div><dt>' + esc(s.spC) + '</dt><dd id="gr-c"></dd></div></dl><p class="guess">' + esc(s.slow) + '</p><p class="no-print"><button type="button" class="btn sm" id="gr-run" aria-pressed="true"></button></p>';
    return open(si, 'xr-drive') + '<div class="dv-tabs no-print" role="tablist">' + s.tabs.map(function (t, i) { return '<button type="button" class="btn" role="tab" id="dv-t' + i + '" data-dt="' + i + '" aria-selected="' + (i === 0) + '">' + esc(t) + '</button>'; }).join('') + '</div>' +
      '<div class="dv"><div class="dv-a">' + stageSlot('drive') + bar() + '</div><div class="dv-b">' + pane(0, start) + pane(1, inside) + pane(2, gears) + '</div></div><p class="guess" id="dv-g"></p>' +
      '<div class="cols" data-hl="xr-' + s.id + '">' + blocks(s) + '</div>' + close(si);
  }
  function runSec() {
    var si = 3, s = ST[si], mix = [5, 3, 7, 1, 4, 6, 2];
    BEFORE[si] = '<fieldset class="ordq" id="ordq"><legend><span class="xr-qn">' + QORD + '</span> ' + esc(s.orderH) + '</legend><p class="chk-d">' + esc(s.orderD) + '</p><ol class="ord" id="ord"></ol>' +
      '<input type="hidden" name="ord" value="' + EN.stations[si].orderStart.join(',') + '"><input type="hidden" name="chk_ord" value="">' +
      '<div class="mc-act"><button type="button" class="btn" data-chk-ord>' + T('Check my order', 'Revisar mi orden') + '</button><span class="mark" aria-live="polite"></span></div><p class="why" hidden></p></fieldset>';
    var build = '<section class="bl" aria-labelledby="bl-h"><h3 id="bl-h">' + esc(s.buildH) + '</h3><p class="bl-d">' + esc(s.buildD) + '</p><div class="bl-g"><div>' + stageSlot('line') + bar() + '</div><div class="bl-c"><p class="bl-say" id="bl-say" aria-live="polite"></p>' +
      '<div class="bl-b no-print" id="bl-b" role="group" aria-label="' + esc(s.buildH) + '">' + mix.map(function (i) { return '<button type="button" class="btn" data-put="' + i + '">' + esc(C.labels[PARTS[i]]) + '</button>'; }).join('') + '</div>' +
      '<p class="no-print"><button type="button" class="btn" id="bl-again" hidden>' + esc(s.buildAgain) + '</button></p><input type="hidden" name="line_n" value="1"></div></div><p class="guess">' + esc(s.guess + T(' The sound effects are computer-made.', ' Los efectos de sonido están hechos por computadora.')) + '</p></section>';
    var car8 = '<svg viewBox="0 0 46 24" aria-hidden="true"><path d="M3 17V12l12-2 2-7h20l3 9v5z"/><circle cx="12" cy="18" r="5"/><circle cx="35" cy="18" r="5"/></svg>';
    var tb = '<section class="tb" aria-labelledby="tb-h"><h3 id="tb-h"' + nw() + '>' + esc(s.timeH) + '</h3><div data-hl="xr-time"><p' + nw() + '>' + esc(s.timeT) + '</p></div><ul class="wy">' +
      s.ways.map(function (w, i) { return '<li><p class="wy-n">' + esc(w.n) + '</p><div class="wy-r"><span class="wy-b" style="width:' + (EN.stations[si].ways[i].m / 7.48).toFixed(1) + '%"></span><b>' + esc(w.t) + '</b></div></li>'; }).join('') + '</ul>' +
      '<div class="wy-c" aria-hidden="true"><span>' + car8 + '</span><i></i><span>' + new Array(9).join(car8) + '</span></div><p class="tb-rule"' + nw() + '>' + esc(s.timeRule) + '</p></section>';
    return open(si, 'xr-run') + '<div class="two"><div class="two-b" data-hl="xr-' + s.id + '">' + blocks(s) + '</div><div class="two-a">' + fig('dash', '', s.figNote) + '</div></div>' + build + tb + close(si);
  }
  function stance(k, l) { var s = ST[4]; return '<div class="st-r" role="group" aria-label="' + esc(l) + '"><span>' + esc(l) + '</span>' + s.stO.map(function (o, i) { return '<button type="button" class="btn" data-st="' + k + ',' + i + '" aria-pressed="false">' + esc(o) + '</button>'; }).join('') + '<input type="hidden" name="st_' + k + '" value=""></div>'; }
  function jobSec() {
    var si = 4, s = ST[si];
    return open(si, 'xr-job') + '<div class="st-x" id="st-first"><h3 data-nw="50" data-nx="50">' + esc(s.stH) + '</h3><p class="chk-d" data-nw="50" data-nx="50">' + esc(s.stNote) + '</p>' + stance('a', s.stA) + '<p class="st-w" id="st-w" role="status" hidden>' + T('Choose your answer first. Then the reading goes on.', 'Primero elige tu respuesta. Después sigue la lectura.') + '</p></div>' +
      '<div class="two"><div class="two-b" data-hl="xr-' + s.id + '">' + blocks(s) + '</div><div class="two-a">' + fig('crowd', '', s.figNote) + '</div></div>' +
      '<div class="st-x"><h3>' + esc(s.stH) + '</h3>' + stance('b', s.stB) + '<p class="st-m" id="st-m" aria-live="polite" hidden></p></div>' + close(si);
  }
  function lifeSec() {
    var si = 5, s = ST[si], sq = ''; for (var i = 0; i < 100; i++) sq += '<i' + (i < 31 ? ' class="on"' : '') + '></i>';
    return open(si, 'xr-life') + '<div class="two"><div class="two-b" data-hl="xr-' + s.id + '">' + blocks(s) + '</div><div class="two-a">' + fig('street', '', s.figNote) + '</div></div>' +
      '<div class="lf"><section class="tb"><h3>' + esc(s.regH) + '</h3><ul class="wy rg">' + S.reg.map(function (r) { return '<li><b>' + r[0] + '</b><div class="wy-r"><span class="wy-b" style="width:' + Math.max(.6, r[1] / 9.2 * 100).toFixed(1) + '%"></span><b>' + (r[1] < .1 ? num(r[1] * 1e6) : r[1] < 1 ? num(Math.round(r[1] * 1e6)) : r[1] + ' ' + esc(s.regU)) + '</b></div></li>'; }).join('') + '</ul></section>' +
      '<section class="tb"><h3>' + esc(s.farmH) + '</h3><div class="fm-g" aria-hidden="true">' + sq + '</div><p class="fm-t">' + esc(s.farmT) + '</p></section></div>' + close(si);
  }
  function warSec() {
    var si = 6, s = ST[si];
    return open(si, 'xr-crew') + '<div class="two"><div class="two-b" data-hl="xr-' + s.id + '">' + blocks(s) + '<p class="no-print"><a class="btn" href="../xray-car/index.html">' + esc(s.link) + '</a></p></div><div class="two-a">' + fig('fordint', 'fg-side', s.figNote) + '</div></div><div class="wp">' + ['oscar', 'jones', 'amb'].map(function (k) { return fig(k, '', s.pics[k]); }).join('') + '</div>' + close(si);
  }
  function sourceSec() {
    var si = 7, s = ST[si];
    function box(h, t, x) { return '<div class="tr vo"><h4>' + esc(h) + '</h4><div class="tr-b">' + t.map(function (p) { return '<p' + nw() + '>' + esc(p) + '</p>'; }).join('') + (x || '') + '</div></div>'; }
    return open(si, 'xr-source') + '<div class="src-grid"><div class="src-a">' + fig('motor', '', s.figNote) + '</div><div class="src-b"><div data-hl="xr-' + s.id + '">' + blocks(s) + '</div>' + box(s.aH, s.aT) + box(s.bH, s.bT, '<p class="vo-l">' + esc(s.bLink) + '</p>') +
      '<div class="src-help"><h3>' + esc(s.stepsH) + '</h3><ol>' + s.steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><h3>' + esc(s.wordsH) + '</h3><dl>' + s.words.map(function (w) { return '<dt>' + esc(w[0]) + '</dt><dd>' + esc(w[1]) + '</dd>'; }).join('') + '</dl></div>' +
      '<p class="hist"' + nw() + '>' + esc(s.hist) + '</p></div></div>' + close(si);
  }
  function weighSec() {
    var si = 8, s = ST[si];
    var cases = '<section class="cases" aria-labelledby="cs-h"><h3 id="cs-h">' + esc(s.casesH) + '</h3><div class="cases-2" data-hl="xr-cases">' + s.cases.map(function (c, i) { var k = nw(); return '<div class="case case-' + i + '"><h4' + k + '>' + esc(c.h) + '</h4><ul>' + c.p.map(function (p) { return '<li' + k + '>' + esc(p) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div></section>';
    AFTER[si] = '<fieldset class="sortq" id="sortq"><legend><span class="xr-qn">' + QSORT + '</span> ' + esc(s.sortH) + '</legend><p class="chk-d">' + esc(s.sortD) + '</p><div class="so-head" aria-hidden="true"><span></span><b>' + esc(s.sortCols[0]) + '</b><b>' + esc(s.sortCols[1]) + '</b></div>' +
      s.sort.map(function (it, i) { return '<div class="so-row" role="radiogroup" aria-labelledby="so-t' + i + '"><p id="so-t' + i + '">' + esc(it.t) + '</p>' + [0, 1].map(function (c) { return '<label class="so-o"><input type="radio" name="so_' + i + '" value="' + c + '"><span>' + esc(s.sortCols[c]) + '</span></label>'; }).join('') + '</div>'; }).join('') +
      '<input type="hidden" name="chk_sort" value=""><div class="mc-act"><button type="button" class="btn" data-chk-sort>' + T('Check my sort', 'Revisar mi clasificación') + '</button><span class="mark" aria-live="polite"></span></div><p class="why" hidden></p></fieldset>';
    return open(si, 'xr-weigh') + '<div class="two"><div class="two-b" data-hl="xr-' + s.id + '">' + blocks(s) + '</div><div class="two-a">' + fig('swift', '', s.figNote) + '</div></div>' + cases + close(si);
  }
  /* ---------- finish ---------- */
  function finish() {
    return '<section class="slide xr-sec xr-fin" id="s-finish" data-sec="finish" aria-labelledby="h-finish"><header class="xr-hd"><h2 id="h-finish">' + T('Finish and turn in', 'Termina y entrega') + '</h2></header>' +
      '<div class="fn"><div class="fn-score"><p class="fn-l">' + T('Check yourself: your score', 'Compruébalo: tu puntaje') + '</p><p class="fn-big" id="fn-big" aria-live="polite"></p><p class="fn-open" id="fn-open"></p><p class="fn-wr" id="fn-wr"></p></div>' +
      '<div class="fn-id"><div class="pk-id"><label>' + T('Name', 'Nombre') + ' <input name="name" autocomplete="name"></label><label>' + T('Period', 'Período') + ' <select name="period"><option value=""></option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<option>' + n + '</option>'; }).join('') + '</select></label></div>' +
      '<p class="no-print"><button type="button" class="btn primary" id="fn-code-b">' + T('Get my result code', 'Obtener mi código de resultado') + '</button> <span class="score" id="fn-msg" aria-live="polite"></span></p>' +
      '<div class="ti-result" id="fn-code" hidden></div>' +
      '<ol class="fn-steps no-print"><li>' + T('Press <strong>Get my result code</strong>.', 'Presiona <strong>Obtener mi código de resultado</strong>.') + '</li><li>' + T('Press <strong>Print my work / save as PDF</strong>. Choose <strong>Save to Google Drive</strong>.', 'Presiona <strong>Imprimir mi trabajo / guardar como PDF</strong>. Elige <strong>Guardar en Google Drive</strong>.') + '</li><li>' + T('In Google Classroom, add your PDF and copy in your result code. Then turn it in.', 'En Google Classroom, agrega tu PDF y copia tu código de resultado. Luego entrégalo.') + '</li></ol></div></div>' +
      '<div class="savebar no-print"><span data-save-status>' + T('Your answers save on this device as you type.', 'Tus respuestas se guardan en este dispositivo mientras escribes.') + '</span>' +
      '<div class="savebtns"><button type="button" class="btn" id="fn-print">' + T('Print my work / save as PDF', 'Imprimir mi trabajo / guardar como PDF') + '</button><button type="button" class="btn" data-work-act="download">' + T('Download my work', 'Descargar mi trabajo') + '</button><button type="button" class="btn" data-work-act="restore">' + T('Restore from file', 'Restaurar desde un archivo') + '</button><button type="button" class="btn" data-work-act="clear">' + T('Start over', 'Empezar de nuevo') + '</button></div>' +
      '<span class="paper-links" data-no-tr><span>' + T('Paper copy:', 'Copia en papel:') + '</span> <a class="btn" href="' + PAPER + '.pdf" download>PDF</a> <a class="btn" href="' + PAPER + '.docx" download>Word</a></span></div>' +
      '<nav class="xr-pg no-print"><a class="btn" href="#' + ST[N - 1].id + '">' + T('Back: ', 'Atrás: ') + esc(ST[N - 1].nav) + '</a><a class="btn primary" href="../index.html#deepdives">' + T('Back to Unit 4', 'Volver a la Unidad 4') + '</a></nav></section>';
  }

  /* ---------- assemble (stations in page order so reading blocks are numbered in order) ---------- */
  var stubs = '<nav class="xr-stubs no-print" aria-label="' + T('Stations of this deep dive', 'Estaciones de esta exploración') + '"><ol>' + SECS.map(function (s, i) {
    return '<li><a href="#' + s[0] + '" data-go="' + s[0] + '"><b>' + (i === 0 ? '★' : i === SECS.length - 1 ? '✓' : i) + '</b><span>' + esc(s[1]) + '</span><i data-prog="' + s[0] + '"></i></a></li>';
  }).join('') + '</ol></nav>';
  var body = cover() + priceSec() + carSec() + driveSec() + runSec() + jobSec() + lifeSec() + warSec() + sourceSec() + weighSec() + finish();
  root.innerHTML = '<nav class="crumbs no-print" aria-label="' + T('Breadcrumb', 'Ruta') + '"><a href="../index.html">' + T('Unit 4', 'Unidad 4') + '</a><span aria-hidden="true">›</span><a href="../index.html#deepdives">' + T('Deep Dives', 'A fondo') + '</a><span aria-hidden="true">›</span><span>' + esc(C.title) + '</span></nav>' +
    '<form class="xr-form" data-work="u4-model-t" autocomplete="off" novalidate>' + stubs + body + '<div id="xr-print" class="xr-print" aria-hidden="true"></div></form>';
  /* narration clips: reading blocks that belong together (a station heading, one panel, one box) share one
     data-nw number in page order; one recording per number (audio/u4_ford_NN.mp3). The Listen label is drawn
     by CSS from data-t, so the button adds no text to the student highlighter's zones. */
  (function () {
    var n = 0, seen = [], codes = [];
    $$('[data-nw]', root).forEach(function (el) {
      var box = el.closest('.xr-hd,.pn,.tb,.tr-b,.case,.cv-txt') || el, i = seen.indexOf(box), fx = el.getAttribute('data-nx');
      if (fx) { box = el.parentNode; i = seen.indexOf(box); if (i < 0) { seen.push(box); codes.push(fx); } return; }   /* a clip added later keeps its own number */
      if (i < 0) { n++; seen.push(box); codes.push((n < 10 ? '0' : '') + n); i = seen.length - 1; }
      el.setAttribute('data-nw', codes[i]);
    });
    seen.forEach(function (box, i) {
      var els = $$('[data-nw="' + codes[i] + '"]', root), b = document.createElement('button');
      b.type = 'button'; b.className = 'nb-l no-print'; b.hidden = true; b.setAttribute('data-nl', codes[i]);
      b.setAttribute('aria-label', T('Listen: ', 'Escuchar: ') + els[0].textContent.trim().slice(0, 60)); b.setAttribute('data-t', T('Listen', 'Escuchar'));
      if (box.classList.contains('cv-txt')) { var d = $('.cv-deck', box); d.parentNode.insertBefore(b, d.nextSibling); }
      else if (box.classList.contains('tb')) { var h = $('h3', box); h.parentNode.insertBefore(b, h.nextSibling); }
      else if (box === els[0]) box.parentNode.insertBefore(b, box.nextSibling);
      else box.appendChild(b);
    });
  })();
  var form = $('form', root);
  function val(n) { var f = form.elements[n]; return f ? (f.value || '') : ''; }
  function setFieldEl(f, v) { f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); }
  function setField(n, v) { setFieldEl(form.elements[n], v); }
  function press(sel, fn) { $$(sel, root).forEach(function (x) { x.setAttribute('aria-pressed', fn(x) ? 'true' : 'false'); }); }

  /* ---------- moving between stations ---------- */
  var cur = null;
  function go(id, focus) {
    if (!SECS.some(function (s) { return s[0] === id; })) id = 'cover';
    if (cur === id) return; cur = id;
    $$('.xr-sec', root).forEach(function (s) { s.classList.toggle('on', s.dataset.sec === id); });
    $$('.xr-stubs a', root).forEach(function (a) { if (a.dataset.go === id) { a.setAttribute('aria-current', 'step'); try { a.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {} } else a.removeAttribute('aria-current'); });
    try { document.dispatchEvent(new CustomEvent('sds:slide')); } catch (e) {}
    stage3d(id);
    if (id === 'finish') score();
    if (focus) { window.scrollTo(0, Math.max(0, root.getBoundingClientRect().top + window.scrollY - 8)); var h = $('#s-' + id + ' h1, #s-' + id + ' h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  }
  window.addEventListener('hashchange', function () { go(location.hash.slice(1), true); });

  /* ---------- 3D: build on first use, park when the station closes ---------- */
  var V = null, loading = false, failed = false, IS3D = { car: 1, drive: 1, line: 1 };
  function webgl() { try { var c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }
  function stage3d(id) {
    if (!IS3D[id]) { if (V) V.stop(); return; }
    $('[data-slot="' + id + '"]', root).appendChild(stage);
    if (failed) return;
    if (V) { ready(id); return; }
    if (loading) return;
    if (!webgl()) { fail(); return; }
    loading = true;
    import('./scene.js').then(function (m) { return m.create($('canvas', stage), $('.st3-labs', stage), C.labels); }).then(function (v) {
      V = v; loading = false; stage.classList.add('ready'); window.__xr3d = V;
      if (IS3D[cur]) ready(cur);
    }).catch(function () { loading = false; fail(); });
  }
  function fail() { failed = true; stage.classList.add('none'); $('.st3-no', stage).hidden = false; }
  function ready(id) {
    if (!V) return;
    if (id === 'car') { V.view('car', true); V.boom(carOpen, true); if (carPart) V.pick(carPart); }
    else if (id === 'drive') dvView(true);
    else { V.built(lineN()); V.view('line', true); }
    V.start();
  }
  /* ---------- station 2: take the car apart ---------- */
  var carOpen = false, carPart = '';
  function carShow() {
    var s = ST[1], cb = $('#car-open'), t = $('#pt-t'); cb.setAttribute('aria-pressed', carOpen ? 'true' : 'false'); cb.textContent = carOpen ? s.shutB : s.openB;
    press('[data-part]', function (x) { return x.dataset.part === carPart; }); t.hidden = !carPart; $('#pt-all').hidden = !carPart;
    if (carPart) t.innerHTML = '<b>' + esc(C.labels[carPart]) + '.</b> ' + esc(s.parts[carPart]);
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-3d]');
    if (b && V) { var k = b.dataset['3d']; if (k === 'left') V.turn(-.4, 0); else if (k === 'right') V.turn(.4, 0); else if (k === 'in') V.zoom(-1); else V.zoom(1); return; }
    if (e.target.closest('#car-open')) { carOpen = !carOpen; carPart = ''; carShow(); if (V) V.boom(carOpen); return; }
    if (e.target.closest('#pt-all')) { carPart = ''; carShow(); if (V) V.pick(''); $('#car-open').focus(); return; }
    b = e.target.closest('[data-part]'); if (b) { carPart = b.dataset.part; if (!carOpen) { carOpen = true; if (V) V.boom(true); } carShow(); if (V) V.pick(carPart); return; }
    b = e.target.closest('[data-put]'); if (b) { put(+b.dataset.put, b); return; }
    if (e.target.closest('#bl-again')) { setField('line_n', '1'); if (V) V.built(1); lineShow(); var f = $('#bl-b button'); if (f) f.focus(); return; }
    b = e.target.closest('[data-st]'); if (b) { var p = b.dataset.st.split(','); setField('st_' + p[0], p[1]); stShow(); if (p[0] === 'a') document.dispatchEvent(new Event('ford:voted')); }
  });

  /* ---------- sound effects: recorded files in snd/ (computer-made, ElevenLabs). A missing file is silent. ---------- */
  var SFX = (function () {
    var ac, master, BUF = {}, loop = null, on = true, N = ['crank', 'start', 'kick', 'chain', 'bolt', 'horn', 'clunk', 'tick', 'idle'], timers = [];
    try { on = localStorage.getItem('sds_ford_sfx') !== 'off'; } catch (e) {}
    function level() { var a = window.__fnarr; return !on ? 0 : a && !a.paused ? .25 : .85; }
    function ctx() {
      if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = level(); master.connect(ac.destination);
        N.forEach(function (n) { fetch('snd/' + n + (n === 'idle' ? '.wav' : '.mp3')).then(function (r) { return r.ok ? r.arrayBuffer() : Promise.reject(); }).then(function (b) { return new Promise(function (ok, no) { ac.decodeAudioData(b, ok, no); }); }).then(function (b) { BUF[n] = b; }).catch(function () {}); }); } catch (e) { ac = null; } }
      if (ac && ac.state === 'suspended') ac.resume(); return ac;
    }
    function play(n, v, rate, wait) {
      if (!on || !ctx()) return; var id = setTimeout(function () { if (!BUF[n] || !on) return; var s = ac.createBufferSource(), g = ac.createGain(); s.buffer = BUF[n]; s.playbackRate.value = rate || 1; g.gain.value = v == null ? 1 : v; s.connect(g); g.connect(master); s.start(); }, wait || 0); timers.push(id);
    }
    function hum(v, rate) {   /* the engine sound: one loop, started, changed or stopped */
      if (!v || !on) { if (loop) { try { loop.g.gain.setTargetAtTime(0, ac.currentTime, .12); loop.s.stop(ac.currentTime + .6); } catch (e) {} loop = null; } return; }
      if (!ctx() || !BUF.idle) return;
      if (!loop) { var s = ac.createBufferSource(), g = ac.createGain(); s.buffer = BUF.idle; s.loop = true; g.gain.value = 0; s.connect(g); g.connect(master); s.start(); loop = { s: s, g: g }; }
      loop.g.gain.setTargetAtTime(v, ac.currentTime, .25); loop.s.playbackRate.setTargetAtTime(rate || 1, ac.currentTime, .3);
    }
    function hush() { timers.forEach(clearTimeout); timers = []; }
    setInterval(function () { if (master) master.gain.setTargetAtTime(level(), ac.currentTime, .1); }, 250);
    return { play: play, hum: hum, hush: hush, ctx: ctx, on: function () { return on; }, set: function (v) { on = v; try { localStorage.setItem('sds_ford_sfx', v ? 'on' : 'off'); } catch (e) {} if (!v) { hush(); hum(0); } else ctx(); } };
  })();
  var engOn = false;
  function sfxShow() { $$('[data-sfx]', root).forEach(function (b) { b.textContent = SFX.on() ? T('Sounds: on', 'Sonidos: sí') : T('Sounds: off', 'Sonidos: no'); b.setAttribute('aria-pressed', SFX.on() ? 'true' : 'false'); }); }
  root.addEventListener('click', function (e) { if (e.target.closest('[data-sfx]')) { SFX.set(!SFX.on()); sfxShow(); } });
  /* the engine is heard only where it is running on screen */
  setInterval(function () {
    var d = cur === 'drive' && !document.hidden;
    if (d && dvT === 0 && engOn) SFX.hum(.5, sn() > 6 ? 1.08 : 1); else if (d && dvT === 1 && enRun) SFX.hum(.3, .8); else if (d && dvT === 2 && grRun) SFX.hum(.3, 1.15); else SFX.hum(0);
  }, 300);
  /* ---------- station 3: start it, look inside, change gears ---------- */
  var dvT = 0, enRun = false, grRun = !REDUCE, gear = 'neutral', DS = ST[2];
  function sn() { var n = +val('start_n') || 0; return n < 0 || n > 7 ? 0 : n; }
  function dvView(snap) {
    if (!V) return;
    if (dvT === 0) { V.view('start', snap); V.startAt(sn() > 6 ? 8 : sn(), false); if (sn() > 6) V.sview(8); return; }
    V.unit(cyShow).then(function () {
      if (cur !== 'drive' || dvT === 0) return;
      if (dvT === 1) { V.view('engine', snap); V.gear('neutral'); V.spin(enRun, 1.5); } else { V.view('gears', snap); V.gear(gear); V.spin(grRun, 2.4); }
    }).catch(function () {});
  }
  /* k: how many half turns have passed since cylinder 1 began to burn. Order 1, 2, 4, 3. */
  function cyShow(k) { [0, 1, 3, 2].forEach(function (w, c) { var m = (k - w + 4) % 4, col = [2, 3, 0, 1][m]; $$('[data-cy="' + c + '"] td', root).forEach(function (td, i) { td.className = i === col ? 'on c' + i : ''; td.textContent = i === col ? DS.moves[i] : ''; }); }); }
  function dvShow() {
    var n = sn(); $$('[data-dt]', root).forEach(function (b) { var on = +b.dataset.dt === dvT; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; }); $$('[data-pane]', root).forEach(function (p) { p.hidden = +p.dataset.pane !== dvT; });
    $$('#dv-steps li', root).forEach(function (li) { var i = +li.dataset.li; li.className = i <= n ? 'done' : i === n + 1 ? 'next' : ''; $('button', li).disabled = i !== n + 1; $('.dv-m', li).hidden = i !== n; });
    $('#dv-g').textContent = (dvT === 0 ? ST[1].guess : DS.guess) + T(' The sound effects are computer-made.', ' Los efectos de sonido están hechos por computadora.');
    var r = $('#en-run'); r.textContent = enRun ? DS.stopB : DS.runB; r.setAttribute('aria-pressed', enRun ? 'true' : 'false'); $('#en-move').disabled = enRun;
    press('[data-gear]', function (x) { return x.dataset.gear === gear; }); $('#gr-t').textContent = DS.gears[gear].t;
    /* 900 turns a minute; tooth counts give 11 to 4 in low and 4 to 1 in reverse; back axle 40 to 11; 30-inch wheels */
    var q = { neutral: 0, low: 4 / 11, high: 1, reverse: -.25, brake: 0 }[gear], sh = Math.round(900 * Math.abs(q)), mph = Math.round(sh * 11 / 40 * Math.PI * 30 / 12 * 60 / 5280), bk = q < 0 ? ', ' + DS.back : '';
    $('#gr-e').textContent = '900 ' + DS.rpm; $('#gr-s').textContent = q ? DS.about + ' ' + sh + ' ' + DS.rpm + bk : DS.still; $('#gr-c').textContent = q ? DS.about + ' ' + mph + ' ' + DS.mph + bk : DS.still; $('#gr-run').textContent = grRun ? DS.pause : DS.play; $('#gr-run').setAttribute('aria-pressed', grRun ? 'true' : 'false');
  }
  function dvTab(i) { dvT = i; dvShow(); dvView(true); }
  $('.dv-tabs').addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); dvTab((dvT + d + 3) % 3); $('#dv-t' + dvT).focus(); });
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-dt]'); if (b) { dvTab(+b.dataset.dt); return; }
    b = e.target.closest('[data-ds]'); if (b) { var i = +b.dataset.ds; if (i !== sn() + 1) return; setField('start_n', String(i)); $('#dv-km').hidden = true; dvShow(); if (V) V.startAt(i, true); SFX.hush(); if (i === 2) SFX.play('crank', .6, 1, 700); else if (i === 6) { SFX.play('crank', .9, 1, 250); SFX.play('start', .9, 1, 1300); setTimeout(function () { if (sn() >= 6) engOn = true; }, 4300); } else SFX.play('tick', .9, i === 1 ? .6 : 1, 350); var nx = $('#dv-steps [data-ds="' + (i + 1) + '"]') || $('#dv-again'); nx.focus({ preventScroll: true }); return; }
    if (e.target.closest('#dv-again')) { setField('start_n', '0'); engOn = false; SFX.hush(); $('#dv-km').hidden = true; dvShow(); if (V) V.startAt(0, true); $('#dv-steps [data-ds="1"]').focus({ preventScroll: true }); return; }
    if (e.target.closest('#dv-kick')) { $('#dv-km').hidden = false; if (V) V.kick(); SFX.play('kick', 1, 1, 250); return; }
    if (e.target.closest('#en-move')) { if (V) V.stroke(); SFX.play('tick', .5, .7); return; }
    if (e.target.closest('#en-run')) { enRun = !enRun; dvShow(); if (V) V.spin(enRun, 1.5); return; }
    b = e.target.closest('[data-gear]'); if (b) { gear = b.dataset.gear; SFX.play('clunk', .7); if (!REDUCE) grRun = true; dvShow(); if (V) { V.gear(gear); V.spin(grRun, 2.4); } return; }
    if (e.target.closest('#gr-run')) { grRun = !grRun; dvShow(); if (V) V.spin(grRun, 2.4); }
  });
  /* ---------- station 4: build a car on the line ---------- */
  function lineN() { var n = +val('line_n') || 1; return n < 1 || n > 8 ? 1 : n; }
  function lineShow(msg, bad) {
    var n = lineN(), s = ST[3], say = $('#bl-say');
    $$('[data-put]', root).forEach(function (b) { var i = +b.dataset.put; b.disabled = i < n; b.classList.toggle('on', i < n); });
    say.className = 'bl-say' + (bad ? ' no' : ''); say.innerHTML = '<b class="bl-n">' + n + '/8</b> ' + esc(msg || (n === 1 ? s.buildStart : n === 8 ? s.buildDone : s.buildMsg[PARTS[n - 1]])); $('#bl-again').hidden = n < 8; $('#bl-b').hidden = n > 7;
  }
  function put(i, b) {
    var n = lineN(), s = ST[3]; if (V && V.busy()) return;
    if (i !== n) { lineShow(s.buildNo, true); SFX.play('clunk', .5, .7); return; }
    setField('line_n', String(n + 1)); lineShow(n === 7 ? s.buildMsg.body + ' ' + s.buildDone : ''); if (V) V.add(); SFX.hush(); SFX.play('bolt', .9, 1, n === 7 ? 1800 : 900); if (n < 7) SFX.play('chain', .55, 1, 1900); else SFX.play('horn', .8, 1, 3600);
    if (n === 7) $('#bl-again').focus();
  }
  /* ---------- station 1: the price chart; station 4: before and after ---------- */
  function pcShow() {
    var i = +$('#pc-r').value, p = S.price[i], s = ST[0]; $('#pc-y').textContent = p[0]; $('#pc-p').textContent = '$' + p[1]; $('#pc-m').textContent = num(p[2]);
    $$('[data-pi]', root).forEach(function (x) { x.classList.toggle('on', +x.dataset.pi === i); }); $('#pc-n').style.visibility = i > 7 ? 'visible' : 'hidden';
    $('#pc-r').setAttribute('aria-valuetext', p[0] + ', $' + p[1] + ', ' + num(p[2]));
  }
  $('#pc-r').addEventListener('input', function (e) { e.stopPropagation(); pcShow(); });
  $('#pc-g').addEventListener('click', function (e) { var x = e.target.closest('[data-pi]'); if (x) { $('#pc-r').value = x.dataset.pi; pcShow(); } });
  function stShow() {
    press('[data-st]', function (x) { var p = x.dataset.st.split(','); return val('st_' + p[0]) === p[1]; });
    var a = val('st_a'), b = val('st_b'), m = $('#st-m'); m.hidden = a === '' || b === ''; m.textContent = a === b ? ST[4].stSame : ST[4].stDiff;
  }

  /* ---------- self-checked questions ---------- */
  function mcState(fs) {
    var si = +fs.dataset.s, qi = +fs.dataset.q, ans = EN.stations[si].mc[qi].a, done = fs.querySelector('input[type=hidden]').value === '1';
    var pick = fs.querySelector('input[type=radio]:checked'), mark = fs.querySelector('.mark'), why = fs.querySelector('.why'), btn = fs.querySelector('[data-chk]');
    $$('.opt', fs).forEach(function (o) { o.classList.remove('right', 'wrong', 'key'); });
    if (!done || !pick) { $$('input[type=radio]', fs).forEach(function (r) { r.disabled = false; }); btn.hidden = false; if (!done) { mark.textContent = ''; mark.className = 'mark'; } why.hidden = true; fs.classList.remove('done'); return null; }
    var ok = +pick.value === ans;
    pick.closest('.opt').classList.add(ok ? 'right' : 'wrong');
    if (!ok) $$('.opt', fs)[ans].classList.add('key');
    $$('input[type=radio]', fs).forEach(function (r) { r.disabled = true; });
    btn.hidden = true; fs.classList.add('done');
    mark.textContent = ok ? T('✓ Right', '✓ Correcto') : T('✗ Not this one. The answer is ', '✗ Esta no. La respuesta es ') + L[ans] + '.'; mark.className = 'mark ' + (ok ? 'ok' : 'no');
    why.textContent = ST[si].mc[qi].why; why.hidden = false;
    return ok;
  }
  var SORT = EN.stations[8].sort, ORD = EN.stations[3], OS = ST[3];
  function sortState() {
    var fs = $('#sortq'), done = val('chk_sort') === '1', mark = $('.mark', fs), why = $('.why', fs), btn = $('[data-chk-sort]', fs), right = 0, all = true;
    $$('.so-row', fs).forEach(function (row, i) {
      var pick = row.querySelector('input:checked'); row.classList.remove('right', 'wrong'); if (!pick) { all = false; return; }
      if (done) { var ok = +pick.value === SORT[i].c; row.classList.add(ok ? 'right' : 'wrong'); if (ok) right++; }
    });
    $$('input[type=radio]', fs).forEach(function (r) { r.disabled = done && all; });
    if (!done || !all) { btn.hidden = false; why.hidden = true; fs.classList.remove('done'); if (!done) { mark.textContent = ''; mark.className = 'mark'; } return null; }
    btn.hidden = true; fs.classList.add('done'); var ok = right === SORT.length;
    mark.textContent = ok ? T('✓ All six are right', '✓ Las seis están bien') : '✗ ' + right + T(' of 6 are in the right place. The marked rows belong under the other heading.', ' de 6 están en su lugar. Las filas marcadas van bajo el otro título.'); mark.className = 'mark ' + (ok ? 'ok' : 'no');
    why.textContent = ST[8].sortWhy; why.hidden = false; return ok;
  }
  function ordList() { var v = val('ord').split(',').map(Number); return v.length === 5 && v.slice().sort().join() === '0,1,2,3,4' ? v : ORD.orderStart.slice(); }
  function ordState() {
    var fs = $('#ordq'), ol = $('#ord'), v = ordList(), done = val('chk_ord') === '1', mark = $('.mark', fs), why = $('.why', fs), btn = $('[data-chk-ord]', fs);
    var ok = v.join() === '0,1,2,3,4';
    ol.innerHTML = v.map(function (k, i) {
      return '<li class="' + (done ? (k === i ? 'right' : 'wrong') : '') + '"><span class="ord-n">' + (i + 1) + '</span><span class="ord-t">' + esc(OS.order[k]) + '</span>' +
        (done ? '' : '<span class="ord-b"><button type="button" class="btn sm" data-mv="-1" data-i="' + i + '"' + (i === 0 ? ' disabled' : '') + ' aria-label="' + T('Move up: ', 'Subir: ') + esc(OS.order[k]) + '">↑</button><button type="button" class="btn sm" data-mv="1" data-i="' + i + '"' + (i === 4 ? ' disabled' : '') + ' aria-label="' + T('Move down: ', 'Bajar: ') + esc(OS.order[k]) + '">↓</button></span>') + '</li>';
    }).join('');
    if (!done) { btn.hidden = false; why.hidden = true; fs.classList.remove('done'); mark.textContent = ''; mark.className = 'mark'; return null; }
    btn.hidden = true; fs.classList.add('done');
    mark.textContent = ok ? T('✓ Right order', '✓ Orden correcto') : T('✗ Not this order. The marked lines are out of place.', '✗ Este no es el orden. Las líneas marcadas están fuera de lugar.'); mark.className = 'mark ' + (ok ? 'ok' : 'no');
    why.textContent = (ok ? '' : T('Right order: ', 'Orden correcto: ') + OS.order.map(function (t, i) { return (i + 1) + '. ' + t; }).join(' ') + ' ') + OS.orderWhy; why.hidden = false; return ok;
  }
  function tally() {
    var res = { right: 0, done: 0, by: {} };
    function add(id, ok) { var b = res.by[id] || (res.by[id] = [0, 0, 0]); b[2]++; if (ok !== null) { b[1]++; res.done++; if (ok) { b[0]++; res.right++; } } }
    $$('.mcq', root).forEach(function (fs) { add(ST[+fs.dataset.s].id, mcState(fs)); });
    add('line', ordState()); add('weigh', sortState());
    return res;
  }
  function prog() {
    var r = tally();
    Object.keys(r.by).forEach(function (id) { var pr = $('[data-prog="' + id + '"]', root), b = r.by[id]; if (pr) pr.textContent = b[1] ? b[1] + '/' + b[2] : ''; });
    return r;
  }
  function wrDone() { var n = 0, t = 0; $$('textarea', form).forEach(function (a) { t++; if (a.value.trim()) n++; }); return [n, t]; }
  function score() {
    var r = prog(), w = wrDone();
    $('#fn-big').textContent = r.right + T(' of ', ' de ') + TOTAL;
    $('#fn-open').textContent = r.done < TOTAL ? (TOTAL - r.done) + T(' questions are not checked yet. Go back and press Check on each one.', ' preguntas todavía no están revisadas. Regresa y presiona Revisar en cada una.') : T('All 14 questions are checked.', 'Las 14 preguntas están revisadas.');
    $('#fn-wr').textContent = T('Written answers: ', 'Respuestas escritas: ') + w[0] + T(' of ', ' de ') + w[1] + '.';
    return r;
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-chk]');
    if (b) {
      var fs = b.closest('.mcq'), mark = fs.querySelector('.mark');
      if (!fs.querySelector('input[type=radio]:checked')) { mark.textContent = T('Choose an answer first.', 'Primero elige una respuesta.'); mark.className = 'mark no'; return; }
      setFieldEl(fs.querySelector('input[type=hidden]'), '1'); prog(); return;
    }
    if (e.target.closest('[data-chk-sort]')) {
      var m = $('#sortq .mark');
      if ($$('#sortq .so-row').some(function (r) { return !r.querySelector('input:checked'); })) { m.textContent = T('Sort all six first.', 'Primero clasifica las seis.'); m.className = 'mark no'; return; }
      setField('chk_sort', '1'); prog(); return;
    }
    if (e.target.closest('[data-chk-ord]')) { setField('chk_ord', '1'); prog(); return; }
    b = e.target.closest('[data-mv]');
    if (b) {
      var v = ordList(), i = +b.dataset.i, j = i + (+b.dataset.mv); if (j < 0 || j > 4) return;
      var t = v[i]; v[i] = v[j]; v[j] = t; setField('ord', v.join(',')); ordState();
      var nb = $('#ord [data-i="' + j + '"][data-mv="' + b.dataset.mv + '"]'); if (nb && nb.disabled) nb = $('#ord [data-i="' + j + '"]:not([disabled])'); if (nb) nb.focus();
    }
  });
  form.addEventListener('change', function (e) { var fs = e.target.closest && e.target.closest('.mcq,.sortq'); if (fs && !fs.classList.contains('done')) fs.querySelector('.mark').textContent = ''; });

  /* ---------- result code: the same recipe the hub's graded assignments use (assets/assign.js) ---------- */
  var SALT = 'sds-u4-quiz|', PREFIX = 'DDMT';
  async function sha(s) { var b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join(''); }
  async function makeCode(period, sc, total, name) {
    var core = PREFIX + '-P' + period + '-' + sc + '/' + total;
    return core + '-' + (await sha(SALT + String(name || '').toLowerCase().replace(/[^a-z]/g, '') + '|' + core)).slice(0, 4).toUpperCase();
  }
  var lastCode = '';
  async function showCode() {
    var nameEl = form.elements.name, perEl = form.elements.period, msg = $('#fn-msg'), box = $('#fn-code');
    if (!nameEl.value.trim() || !perEl.value) { msg.textContent = T('Type your name and choose your period first.', 'Primero escribe tu nombre y elige tu período.'); nameEl.focus(); return ''; }
    msg.textContent = '';
    var r = score(), code = '';
    try { code = await makeCode(perEl.value, r.right, TOTAL, nameEl.value); } catch (e) { msg.textContent = T('This browser cannot make a code. Try Chrome.', 'Este navegador no puede crear un código. Prueba con Chrome.'); return ''; }
    lastCode = code;
    box.innerHTML = '<div class="ti-score"><span class="kicker">' + T('Your score', 'Tu puntaje') + '</span><div class="big">' + r.right + T(' of ', ' de ') + TOTAL + '</div></div><div class="ti-meta"><p><b>' + esc(C.title) + '</b></p><p>' + T('Name', 'Nombre') + ': <b>' + esc(nameEl.value.trim()) + '</b> · ' + T('Period', 'Período') + ': <b>' + esc(perEl.value) + '</b></p><p>' + T('Result code', 'Código de resultado') + ': <code id="fn-codev">' + esc(code) + '</code></p>' +
      (r.done < TOTAL ? '<p class="credit">' + (TOTAL - r.done) + T(' questions were not checked when this code was made.', ' preguntas no estaban revisadas cuando se creó este código.') + '</p>' : '') + '</div>';
    box.hidden = false; return code;
  }
  $('#fn-code-b').addEventListener('click', showCode);
  form.addEventListener('input', function (e) { if (e.target.name === 'name' || e.target.name === 'period') { $('#fn-code').hidden = true; lastCode = ''; } if (e.target.tagName === 'TEXTAREA' && cur === 'finish') score(); });

  /* ---------- print my work ---------- */
  function buildPrint() {
    var r = score(), h = '<h1>' + esc(C.title) + '</h1><p class="pr-id">' + T('Name', 'Nombre') + ': <b>' + esc(val('name')) + '</b> &nbsp; ' + T('Period', 'Período') + ': <b>' + esc(val('period')) + '</b> &nbsp; ' + T('Date', 'Fecha') + ': ' + new Date().toLocaleDateString(ES ? 'es-US' : 'en-US') +
      '</p><p class="pr-id">' + T('Check yourself', 'Compruébalo') + ': <b>' + r.right + T(' of ', ' de ') + TOTAL + '</b>' + (lastCode ? ' &nbsp; ' + T('Result code', 'Código de resultado') + ': <b>' + esc(lastCode) + '</b>' : '') + '</p>';
    var wn = 0;
    ST.forEach(function (s, si) {
      h += '<h2>' + (si + 1) + '. ' + esc(s.h) + '</h2>';
      if (si === 3) h += '<p class="pr-q">' + QORD + '. ' + esc(s.orderH) + '</p>' + ordList().map(function (k, i) { return '<p class="pr-a">' + (i + 1) + '. ' + esc(s.order[k]) + '</p>'; }).join('');
      s.mc.forEach(function (m, qi) {
        var pick = form.querySelector('input[name="mc_' + si + '_' + qi + '"]:checked'), done = val('chk_' + si + '_' + qi) === '1';
        h += '<p class="pr-q">' + (MCBASE[si] + qi) + '. ' + esc(m.q) + '</p><p class="pr-a">' + (pick ? L[+pick.value] + '. ' + esc(m.o[+pick.value]) + (done ? (+pick.value === EN.stations[si].mc[qi].a ? ' ✓' : ' ✗') : T(' (not checked)', ' (sin revisar)')) : '—') + '</p>';
      });
      if (si === 4) h += '<p class="pr-q">' + esc(s.stH) + '</p><p class="pr-a">' + esc(s.stA) + ': ' + (val('st_a') === '' ? '—' : esc(s.stO[+val('st_a')])) + '. ' + esc(s.stB) + ': ' + (val('st_b') === '' ? '—' : esc(s.stO[+val('st_b')])) + '</p>';
      if (si === 8) h += '<p class="pr-q">' + QSORT + '. ' + esc(s.sortH) + '</p>' + s.sort.map(function (it, i) { var p = form.querySelector('input[name="so_' + i + '"]:checked'); return '<p class="pr-a">' + esc(it.t) + ' → ' + (p ? esc(s.sortCols[+p.value]) : '—') + '</p>'; }).join('');
      s.wq.forEach(function (w, i) { wn++; h += '<p class="pr-q">W' + wn + '. ' + esc(w.q) + '</p><p class="pr-a pr-w">' + esc(val('w_' + si + '_' + i)) + '</p>'; });
    });
    h += '<p class="pr-f">© 2026 ShadowDog Digital Studios. All Rights Reserved.</p>';
    $('#xr-print').innerHTML = h;
  }
  $('#fn-print').addEventListener('click', function () { buildPrint(); window.print(); });
  window.addEventListener('beforeprint', buildPrint);

  /* ---------- saved work comes back (the hub's autosave fires "restored") ---------- */
  function restored() {
    if (V && cur === 'line') V.built(lineN()); lineShow(); stShow(); dvShow(); if (V && cur === 'drive') dvView(true); prog(); if (cur === 'finish') score(); $('#fn-code').hidden = true; lastCode = '';
  }
  form.addEventListener('restored', restored);
  form.addEventListener('reset', function () {
    $$('input[type=hidden]', form).forEach(function (h) { h.value = h.name === 'ord' ? ORD.orderStart.join(',') : h.name === 'line_n' ? '1' : ''; });
    setTimeout(restored, 0);
  });
  sfxShow(); pcShow(); carShow(); dvShow(); cyShow(0); lineShow(); stShow(); prog();

  /* ---------- narration: one recording per station heading, panel or box; words light up as they are spoken.
     Recorded English only. Spanish keeps the hub's device-voice Read aloud unless Spanish recordings
     (audio/u4_ford_NN_es.mp3 and "es" timings in audio/narr.json) are added later.
     Shares the hub's saved choices: sds_auto_narr and sds_read_rate. ---------- */
  var NR = (function () {
    var TM = null, au = window.__fnarr = new Audio(), q = [], qi = -1, mode = '', armed = false, follow = true, toks = [], tms = [], wi = -1, gap = 0, loaded = false;
    var HL = !!(window.CSS && CSS.highlights && window.Highlight), syn = window.speechSynthesis;
    au.preload = 'auto';
    function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
    function autoOn() { return ls('sds_auto_narr') !== 'off'; }
    function rate() { return parseFloat(ls('sds_read_rate') || '1') || 1; }
    function has(c) { return !!(TM && TM[c]); }
    function file(c) { return 'audio/u4_ford_' + c + (ES ? '_es' : '') + '.mp3'; }
    function els(c) { return $$('[data-nw="' + c + '"]', root); }
    function shown(el) { return !!(el && el.getClientRects().length); }
    /* the clips of the station that is open now, in page order */
    function clips() {
      var seen = {}, out = [];
      $$('.xr-sec.on [data-nw]', root).forEach(function (el) { var c = el.getAttribute('data-nw'); if (!seen[c] && has(c) && shown(el)) { seen[c] = 1; out.push(c); } });
      return out;
    }
    function words(c) {
      var out = [];
      els(c).forEach(function (el) {
        var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), nodes = [], n, text = '', re = /\S+/g, m;
        while ((n = w.nextNode())) nodes.push(n);
        nodes.forEach(function (x) { text += x.nodeValue; });
        while ((m = re.exec(text))) out.push({ el: el, nodes: nodes, at: m.index, len: m[0].length });
      });
      return out;
    }
    function range(w) {
      var pos = 0, r = document.createRange(), set = false;
      for (var i = 0; i < w.nodes.length; i++) {
        var n = w.nodes[i].nodeValue.length;
        if (!set && w.at < pos + n) { r.setStart(w.nodes[i], w.at - pos); set = true; }
        if (set && w.at + w.len <= pos + n) { r.setEnd(w.nodes[i], w.at + w.len - pos); return r; }
        pos += n;
      }
      return null;
    }
    function clr() { wi = -1; if (HL) CSS.highlights.delete('xr-narr'); $$('.nw-now', root).forEach(function (e) { e.classList.remove('nw-now'); }); }
    var bar = document.createElement('div');
    bar.className = 'read-bar xr-nb no-print'; bar.hidden = true; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', T('Narration controls', 'Controles de la narración'));
    bar.innerHTML = '<span class="rb-t">' + T('Narration', 'Narración') + '</span><button type="button" class="btn" data-n="pause"></button><button type="button" class="btn" data-n="stop">' + T('Stop', 'Parar') + '</button>' +
      '<label>' + T('Speed', 'Velocidad') + ' <select data-n="rate"><option value="0.8">' + T('Slow', 'Lenta') + '</option><option value="1">Normal</option><option value="1.2">' + T('Fast', 'Rápida') + '</option></select></label>';
    document.body.appendChild(bar);
    var autoB = document.createElement('button'); autoB.type = 'button'; autoB.className = 'btn xr-auto no-print'; autoB.hidden = true;
    function sync() {
      bar.hidden = !mode;
      $('[data-n="pause"]', bar).textContent = au.paused && mode ? T('Resume', 'Seguir') : T('Pause', 'Pausa');
      var sel = $('select', bar), r = String(rate()); if (sel.value !== r) sel.value = r; if (sel.selectedIndex < 0) sel.value = '1';
      autoB.textContent = autoOn() ? T('Auto narration: on', 'Narración automática: sí') : T('Auto narration: off', 'Narración automática: no');
      autoB.setAttribute('aria-pressed', autoOn() ? 'true' : 'false');
      var now = mode ? q[qi] : '';
      $$('.nb-l', root).forEach(function (b) { var on = b.dataset.nl === now; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.setAttribute('data-t', on ? T('Stop', 'Parar') : T('Listen', 'Escuchar')); });
      var rb = document.querySelector('.tools-dock [data-act="read"]'); if (rb && TM) rb.setAttribute('aria-pressed', mode ? 'true' : 'false');
    }
    function stop() { armed = false; clearTimeout(gap); mode = ''; q = []; qi = -1; try { au.pause(); } catch (e) {} clr(); sync(); }
    function hubStop() { var b = document.querySelector('.read-bar:not(.xr-nb) [data-r="stop"]'); if (b && !b.closest('.read-bar').hidden) b.click(); }
    function tick() {
      if (mode !== 'rec') return;
      var t = au.currentTime + 0.04, k = -1;
      for (var j = 0; j < tms.length; j++) { if (tms[j] !== null && tms[j] <= t) k = j; else if (tms[j] !== null) break; }
      if (k !== wi && k >= 0 && toks.length === tms.length) {
        wi = k; var w = toks[k];
        if (!w.el.classList.contains('nw-now')) { $$('.nw-now', root).forEach(function (e) { e.classList.remove('nw-now'); }); w.el.classList.add('nw-now'); }
        var r = range(w);
        if (r) {
          if (HL) CSS.highlights.set('xr-narr', new Highlight(r));
          var b = r.getBoundingClientRect();
          if (follow && (b.height || b.width) && (b.bottom > innerHeight - 120 || b.top < 70)) window.scrollTo({ top: window.scrollY + b.top - innerHeight * 0.35, behavior: REDUCE ? 'auto' : 'smooth' });
        }
      }
      if (!au.paused) requestAnimationFrame(tick);
    }
    function play(auto) {
      var c = q[qi]; if (!c) { stop(); return; }
      var first = els(c)[0];
      if (!has(c) || !shown(first)) { stop(); return; }
      hubStop(); try { syn && syn.cancel(); } catch (e) {}
      toks = words(c); tms = TM[c]; clr();
      var src = file(c); if (au.getAttribute('src') !== src) au.setAttribute('src', src); else { try { au.currentTime = 0; } catch (e) {} }
      au.playbackRate = rate();
      var p = au.play(), mine = c;
      var ok = function () { if (q[qi] !== mine) return; armed = false; mode = 'rec'; sync(); requestAnimationFrame(tick); };
      var no = function (e) {
        if (q[qi] !== mine) return;
        if (e && e.name === 'NotAllowedError' && auto) { var keep = q.slice(); stop(); q = keep; qi = 0; armed = true; return; }
        if (e && e.name === 'AbortError') return;
        stop(); if (!auto) hubRead();
      };
      if (p && p.then) p.then(ok, no); else ok();
    }
    /* the hub's own device-voice reader (used when a recording cannot be played) */
    function hubRead() { var rb = document.querySelector('.tools-dock [data-act="read"]'); if (rb && rb.onclick) rb.onclick(); }
    function start(from, auto) {
      stop(); if (!TM || document.documentElement.classList.contains('locked')) return false;
      var list = clips(); if (from) { var i = list.indexOf(from); if (i < 0) return false; list = list.slice(i); }
      if (!list.length) return false;
      q = list; qi = 0; if (!auto) follow = true; play(!!auto); return true;
    }
    var voteWait = '';
    document.addEventListener('ford:voted', function () { var bx = $('#st-first'); if (bx) { bx.classList.remove('wait'); $('#st-w').hidden = true; } if (voteWait && cur === 'job' && autoOn()) { var c = voteWait; voteWait = ''; setTimeout(function () { if (!mode) start(c, true); }, 500); } voteWait = ''; });
    function open() { voteWait = ''; stop(); follow = true; if (TM && autoOn()) setTimeout(function () { if (!mode && !armed && autoOn()) start(null, true); }, 250); }
    au.addEventListener('ended', function () {
      if (mode !== 'rec') return; clr();
      if (cur === 'job' && q[qi] === '50' && qi + 1 < q.length && val('st_a') === '' && autoOn()) { var rest = q[qi + 1]; stop(); voteWait = rest; var bx = $('#st-first'); if (bx) { bx.classList.add('wait'); $('#st-w').hidden = false; } return; }
      if (qi + 1 < q.length) { gap = setTimeout(function () { if (mode === 'rec') { qi++; play(false); } }, 450); } else stop();
    });
    au.addEventListener('error', function () { if (mode || q.length) { var m = mode; stop(); if (m) hubRead(); } });
    au.addEventListener('play', sync); au.addEventListener('pause', sync);
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-n]'); if (!b || !mode) return;
      if (b.dataset.n === 'stop') stop();
      if (b.dataset.n === 'pause') { if (au.paused) { var p = au.play(); if (p && p.catch) p.catch(function () {}); requestAnimationFrame(tick); } else au.pause(); }
    });
    $('select', bar).addEventListener('change', function (e) { ls('sds_read_rate', e.target.value); au.playbackRate = rate(); });
    autoB.addEventListener('click', function () { ls('sds_auto_narr', autoOn() ? 'off' : 'on'); sync(); if (autoOn()) start(null, false); else stop(); });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('.nb-l'); if (!b) return;
      if (mode && q[qi] === b.dataset.nl) stop(); else start(b.dataset.nl, false);
    });
    /* the dock's Read aloud button plays the recordings on this page when there are any */
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.tools-dock [data-act="read"]'); if (!b || !TM) return;
      if (mode || armed) { e.stopPropagation(); e.preventDefault(); stop(); return; }
      if (clips().length) { e.stopPropagation(); e.preventDefault(); start(null, false); }
    }, true);
    /* stop when the student starts to work */
    var WORK = '.st3,.st3-bar,.dv-tabs,.dv-b,.pt-b,.bl-b,.st-r,.pc input,.pc-g,.mcq,.ordq,.sortq,.fn-id,.savebar';
    function work(e) { if ((mode || armed) && e.target.closest && e.target.closest(WORK)) stop(); }
    document.addEventListener('pointerdown', work, true);
    document.addEventListener('click', work, true);
    document.addEventListener('keydown', function (e) { if ((mode || armed) && e.target.closest && e.target.closest('.st3')) stop(); }, true);
    document.addEventListener('focusin', function (e) { if ((mode || armed) && e.target.matches && e.target.matches('input,textarea,select') && !e.target.closest('.read-bar')) stop(); });
    /* held back by the browser until the first click or key press */
    ['pointerup', 'keyup'].forEach(function (ev) {
      document.addEventListener(ev, function (e) {
        if (!armed) return; var t = e.target;
        if (t.closest && t.closest('a,button,.read-bar,.tools-dock,.notes-panel,.langbar,input,textarea,select,' + WORK)) return;
        armed = false; if (autoOn()) start(null, true);
      });
    });
    ['wheel', 'touchmove'].forEach(function (ev) { window.addEventListener(ev, function () { follow = false; }, { passive: true }); });
    document.addEventListener('sds:slide', open);
    document.addEventListener('sds:readstart', stop);
    window.addEventListener('pagehide', stop);
    function ready() {
      if (!TM) return; loaded = true;
      $$('.nb-l', root).forEach(function (b) { b.hidden = !has(b.dataset.nl); });
      autoB.hidden = false; var dk = document.querySelector('.tools-dock'), rb = dk && dk.querySelector('[data-act="read"]');
      if (dk) dk.insertBefore(autoB, rb ? rb.nextSibling : dk.firstChild); else { autoB.classList.add('fixed'); document.body.appendChild(autoB); }
      sync();
      if (!document.documentElement.classList.contains('locked')) open();
      else { var mo = new MutationObserver(function () { if (!document.documentElement.classList.contains('locked')) { mo.disconnect(); open(); } }); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] }); }
    }
    function boot() {
      if (!window.fetch) return;
      fetch('audio/narr.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        var t = j && j[LANG]; if (t && Object.keys(t).length) { TM = t; ready(); }
      }).catch(function () {});
    }
    if (document.readyState === 'complete') setTimeout(boot, 0); else window.addEventListener('load', function () { setTimeout(boot, 0); });
    return { au: au, clips: clips, words: words, start: start, stop: stop, st: function () { return { mode: mode, armed: armed, clip: mode || armed ? q[qi] : '', q: q.slice(), wi: wi, n: toks.length, t: tms.length, loaded: loaded, paused: au.paused, word: wi >= 0 && toks[wi] ? String(range(toks[wi])) : '' }; }, tm: function () { return TM; } };
  })();
  go(location.hash.slice(1) || 'cover');
  window.FORDT_APP = { go: go, narr: NR };
})();
