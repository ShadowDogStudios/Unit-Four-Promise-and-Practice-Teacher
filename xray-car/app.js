/* The X-ray Car. Unit 4 deep dive (Chapter 5, technology of the World War).
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var S = window.XRAY, root = document.getElementById('xr');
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

  var ST = C.stations, N = ST.length, TOTAL = 12, L = 'ABCD';
  ST.forEach(function (s, i) { s.id = EN.stations[i].id; });
  var SECS = [['cover', T('Start', 'Inicio')]].concat(ST.map(function (s) { return [s.id, s.nav]; })).concat([['finish', T('Finish', 'Final')]]);
  var REC = C.rec;
  var PAPER = '../assignments/paper/u4_xray_car_paper' + (ES ? '-es' : '');
  /* question numbers in page order: 1-2 X-rays, 3 the car, 4 order, 5 time, 6-7 find, 8-9 crews, 10 U.S. Army, 11 source, 12 sort */
  var MCBASE = { 0: 1, 1: 3, 2: 5, 4: 8, 5: 10, 6: 11 }, QORD = 4, QFIND = [0, 6, 7], QSORT = 12;
  /* where each hidden thing sits: [column 0-2 = A-C, row 0-2 = 1-3 (front to back), depth 0-2 = top to bottom] */
  var POS = [[1, 0, 1], [2, 2, 0], [0, 1, 2]];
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
  stage.innerHTML = '<div class="st3-view"><canvas tabindex="0" aria-label="' + T('3D model of the car and the X-ray set. Drag, or use the arrow keys, to turn it.', 'Modelo 3D del auto y del equipo de rayos X. Arrastra, o usa las teclas de flecha, para girarlo.') + '"></canvas><div class="st3-labs" aria-hidden="true"></div>' +
    '<p class="st3-tag">' + esc(REC) + '</p><p class="st3-wait">' + T('Building the model …', 'Construyendo el modelo …') + '</p></div>' +
    '<p class="st3-no" hidden>' + T('This device cannot show the 3D model. You can still read the station, use the buttons and answer the questions.', 'Este dispositivo no puede mostrar el modelo 3D. Aún puedes leer la estación, usar los botones y contestar las preguntas.') + '</p>';
  function bar(extra) {
    return '<div class="st3-bar no-print" role="group" aria-label="' + T('Model controls', 'Controles del modelo') + '">' +
      '<button type="button" class="btn sm" data-3d="left" aria-label="' + T('Turn left', 'Girar a la izquierda') + '">↺</button><button type="button" class="btn sm" data-3d="right" aria-label="' + T('Turn right', 'Girar a la derecha') + '">↻</button>' +
      '<button type="button" class="btn sm" data-3d="in" aria-label="' + T('Closer', 'Más cerca') + '">+</button><button type="button" class="btn sm" data-3d="out" aria-label="' + T('Farther', 'Más lejos') + '">−</button>' + (extra || '') + '</div>';
  }

  function carSec() {
    var si = 1, s = ST[si];
    return open(si, 'xr-car') + '<div class="two"><div class="two-a">' + stageSlot('car') +
      bar('<button type="button" class="btn sm car-open" id="car-open" aria-pressed="false">' + T('Open the car', 'Abrir el auto') + '</button>') +
      '<p class="guess">' + esc(s.guess) + '</p>' + fig(s.fig, 'xr-set', s.figNote) + '</div>' +
      '<div class="two-b" data-hl="xr-' + s.id + '">' + blocks(s) + '</div></div>' + close(si);
  }
  function plateBox(id, w, h) { return '<div class="pl-fr"><canvas id="' + id + '" width="' + w + '" height="' + h + '" role="img"></canvas></div>'; }
  function runSec() {
    var si = 2, s = ST[si];
    BEFORE[si] = '<fieldset class="ordq" id="ordq"><legend><span class="xr-qn">' + QORD + '</span> ' + esc(s.orderH) + '</legend><p class="chk-d">' + esc(s.orderD) + '</p><ol class="ord" id="ord"></ol>' +
      '<input type="hidden" name="ord" value="' + EN.stations[si].orderStart.join(',') + '"><input type="hidden" name="chk_ord" value="">' +
      '<div class="mc-act"><button type="button" class="btn" data-chk-ord>' + T('Check my order', 'Revisar mi orden') + '</button><span class="mark" aria-live="polite"></span></div><p class="why" hidden></p></fieldset>';
    var tb = '<section class="tb" aria-labelledby="tb-h"><h3 id="tb-h"' + nw() + '>' + esc(s.timeH) + '</h3><div data-hl="xr-time"><p' + nw() + '>' + esc(s.timeT) + '</p></div>' +
      '<div class="tb-g"><div class="no-print"><div class="tb-row" role="group" aria-label="' + esc(s.timeDist) + '"><span>' + esc(s.timeDist) + '</span>' + [15, 30].map(function (d) { return '<button type="button" class="btn sm" data-td="' + d + '" aria-pressed="' + (d === 15) + '">' + d + ' ' + esc(s.inches) + '</button>'; }).join('') + '</div>' +
      '<div class="tb-row" role="group" aria-label="' + esc(s.timeSec) + '"><span>' + esc(s.timeSec) + '</span>' + [2, 4, 8].map(function (t) { return '<button type="button" class="btn sm" data-tt="' + t + '" aria-pressed="' + (t === 2) + '">' + t + ' ' + esc(s.seconds) + '</button>'; }).join('') + '</div>' +
      '<p class="tb-res" id="tb-res" aria-live="polite"></p></div><div>' + plateBox('tb-cv', 240, 240) + '<span class="pl-tag">' + esc(REC) + '</span></div></div>' +
      '<p class="tb-rule"' + nw() + '>' + esc(s.timeRule) + '</p></section>';
    return open(si, 'xr-run') + '<div class="two"><div class="two-a">' + stageSlot('run') + bar() +
      '<div class="pl-out" id="pl-out" hidden><h3>' + esc(s.plateH) + '</h3>' + plateBox('run-cv', 360, 360) + '<span class="pl-tag">' + esc(REC) + '</span><p class="pl-d">' + esc(s.plateD) + '</p></div></div>' +
      '<div class="two-b"><div data-hl="xr-' + s.id + '">' + blocks(s) + '</div>' +
      '<p class="fl-h" style="margin-top:6px">' + esc(s.stepsH) + '</p><ol class="fl-steps no-print" id="run-steps">' +
      s.steps.map(function (x, i) { return '<li data-li="' + (i + 1) + '"><p class="fl-h"><b>' + (i + 1) + '</b> <button type="button" class="btn sm" data-step="' + (i + 1) + '">' + esc(x.b) + '</button></p><p class="fl-msg" hidden>' + esc(x.m) + '</p></li>'; }).join('') + '</ol>' +
      '<p class="no-print" style="margin-top:10px"><button type="button" class="btn sm" id="run-again">' + T('Start the steps again', 'Empezar los pasos otra vez') + '</button></p>' +
      '<input type="hidden" name="run_step" value="0"></div></div>' + tb + close(si);
  }
  function findSec() {
    var si = 3, s = ST[si];
    var tabs = '<div class="fd-tabs no-print" role="group" aria-label="' + T('Choose a block', 'Elige un bloque') + '">' + s.blocksN.map(function (n, k) { return '<button type="button" class="btn sm" data-blk="' + k + '" aria-pressed="' + (k === 0) + '">' + esc(n) + '<i data-blk-m="' + k + '"></i></button>'; }).join('') + '</div>';
    var hid = [0, 1, 2].map(function (k) { return '<input type="hidden" name="xr' + k + '_top" value=""><input type="hidden" name="xr' + k + '_side" value=""><input type="hidden" name="sq' + k + '" value=""><input type="hidden" name="dp' + k + '" value=""><input type="hidden" name="chk_loc' + k + '" value="">'; }).join('');
    var grid = ''; [2, 1, 0].forEach(function (r) { [0, 1, 2].forEach(function (c) { grid += '<button type="button" class="btn sm" data-sq="' + c + ',' + r + '" aria-pressed="false">' + 'ABC'[c] + (r + 1) + '</button>'; }); });
    var fd = '<section class="fd" aria-labelledby="fd-h"><h3 class="sr" id="fd-h">' + esc(s.h) + '</h3>' + tabs + '<div class="fd-g"><div class="fd-a">' + stageSlot('find') + bar() +
      '<div class="fd-shots no-print"><button type="button" class="btn primary" data-shot="top">' + esc(s.topB) + '</button><button type="button" class="btn primary" data-shot="side">' + esc(s.sideB) + '</button></div>' +
      '<p class="guess">' + esc(s.guess) + '</p></div>' +
      '<div class="fd-b"><div class="fd-pl"><figure>' + '<div class="pl-fr"><canvas id="fd-top" width="360" height="360" role="img" aria-label="' + esc(s.topL) + '"></canvas><p class="fd-none" id="fd-top-n">' + esc(s.none) + '</p></div><figcaption><b>' + esc(s.topL) + '</b>' + esc(s.topHelp) + '</figcaption></figure>' +
      '<figure><div class="pl-fr"><canvas id="fd-side" width="360" height="360" role="img" aria-label="' + esc(s.sideL) + '"></canvas><p class="fd-none" id="fd-side-n">' + esc(s.none) + '</p></div><figcaption><b>' + esc(s.sideL) + '</b>' + esc(s.sideHelp) + '</figcaption></figure></div>' +
      '<span class="pl-tag">' + esc(REC) + '</span><p class="fd-say" id="fd-say" aria-live="polite" hidden></p>' +
      '<fieldset class="fd-pick" id="fd-pick"><legend><span class="xr-qn" id="fd-qn"></span> <span id="fd-q"></span></legend><div class="fd-pk"><div><p>' + esc(s.pickSq) + '</p><span class="fd-top-l">' + esc(s.back) + '</span><div class="fd-grid" role="group" aria-label="' + esc(s.pickSq) + '">' + grid + '</div><small>' + esc(s.front) + '</small></div>' +
      '<div><p>' + esc(s.pickDp) + '</p><div class="fd-dp" role="group" aria-label="' + esc(s.pickDp) + '">' + s.depths.map(function (d, i) { return '<button type="button" class="btn sm" data-dp="' + i + '" aria-pressed="false">' + esc(d) + '</button>'; }).join('') + '</div></div></div>' +
      '<div class="mc-act"><button type="button" class="btn" id="fd-chk">' + esc(s.chk) + '</button><span class="mark" id="fd-mark" aria-live="polite"></span></div><p class="why" id="fd-why" hidden></p></fieldset>' + hid + '</div></div></section>';
    return open(si, 'xr-find') + '<div class="cols" data-hl="xr-' + s.id + '">' + blocks(s) + '</div>' + fd + close(si);
  }
  function sourceSec() {
    var si = 6, s = ST[si], e = EN.stations[si];
    var caps = '<details class="tr" open><summary>' + esc(s.capH) + '</summary><div class="tr-b" data-no-tr>' + e.cap.map(function (t) { return '<p lang="fr">' + esc(t) + '</p>'; }).join('') + '</div></details>' +
      '<details class="tr" open><summary>' + esc(s.trH) + '</summary><div class="tr-b">' + s.tr.map(function (t) { return '<p' + nw() + '>' + esc(t) + '</p>'; }).join('') + '</div></details>';
    return open(si, 'xr-source') + '<div class="src-grid"><div class="src-a">' + fig('page', 'fg-page') + '</div><div class="src-b"><div data-hl="xr-' + s.id + '">' + blocks(s) + '</div>' + caps +
      '<div class="src-help"><h3>' + esc(s.stepsH) + '</h3><ol>' + s.steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><h3>' + esc(s.wordsH) + '</h3><dl>' + s.words.map(function (w) { return '<dt>' + esc(w[0]) + '</dt><dd>' + esc(w[1]) + '</dd>'; }).join('') + '</dl></div>' +
      '<p class="hist"' + nw() + '>' + esc(s.hist) + '</p></div></div>' + close(si);
  }
  function weighSec() {
    var si = 7, s = ST[si];
    var cases = '<section class="cases" aria-labelledby="cs-h"><h3 id="cs-h">' + esc(s.casesH) + '</h3><div class="cases-2" data-hl="xr-cases">' + s.cases.map(function (c, i) { var k = nw(); return '<div class="case case-' + i + '"><h4' + k + '>' + esc(c.h) + '</h4><ul>' + c.p.map(function (p) { return '<li' + k + '>' + esc(p) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div></section>';
    AFTER[si] = '<fieldset class="sortq" id="sortq"><legend><span class="xr-qn">' + QSORT + '</span> ' + esc(s.sortH) + '</legend><p class="chk-d">' + esc(s.sortD) + '</p><div class="so-head" aria-hidden="true"><span></span><b>' + esc(s.sortCols[0]) + '</b><b>' + esc(s.sortCols[1]) + '</b></div>' +
      s.sort.map(function (it, i) { return '<div class="so-row" role="radiogroup" aria-labelledby="so-t' + i + '"><p id="so-t' + i + '">' + esc(it.t) + '</p>' + [0, 1].map(function (c) { return '<label class="so-o"><input type="radio" name="so_' + i + '" value="' + c + '"><span>' + esc(s.sortCols[c]) + '</span></label>'; }).join('') + '</div>'; }).join('') +
      '<input type="hidden" name="chk_sort" value=""><div class="mc-act"><button type="button" class="btn" data-chk-sort>' + T('Check my sort', 'Revisar mi clasificación') + '</button><span class="mark" aria-live="polite"></span></div><p class="why" hidden></p></fieldset>';
    return open(si, 'xr-weigh') + '<div class="cols" data-hl="xr-' + s.id + '">' + blocks(s) + '</div>' + dis(s) + cases + close(si);
  }
  function plainSec(si, cls) {
    var s = ST[si], f = EN.stations[si].fig ? fig(EN.stations[si].fig, 'fg-side', s.figNote) : '';
    return open(si, cls) + (f ? '<div class="two"><div class="two-b" data-hl="xr-' + s.id + '">' + blocks(s) + dis(s) + '</div><div class="two-a">' + f + '</div></div>' : '<div class="cols" data-hl="xr-' + s.id + '">' + blocks(s) + '</div>' + dis(s)) + close(si);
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
  var body = cover() + plainSec(0, 'xr-rays') + carSec() + runSec() + findSec() + plainSec(4, 'xr-crew') + plainSec(5, 'xr-us') + sourceSec() + weighSec() + finish();
  root.innerHTML = '<nav class="crumbs no-print" aria-label="' + T('Breadcrumb', 'Ruta') + '"><a href="../index.html">' + T('Unit 4', 'Unidad 4') + '</a><span aria-hidden="true">›</span><a href="../index.html#deepdives">' + T('Deep Dives', 'A fondo') + '</a><span aria-hidden="true">›</span><span>' + esc(C.title) + '</span></nav>' +
    '<form class="xr-form" data-work="u4-xray-car" autocomplete="off" novalidate>' + stubs + body + '<div id="xr-print" class="xr-print" aria-hidden="true"></div></form>';
  /* narration clips: reading blocks that belong together (a station heading, one panel, one box) share one
     data-nw number in page order; one recording per number (audio/u4_xray_NN.mp3). The Listen label is drawn
     by CSS from data-t, so the button adds no text to the student highlighter's zones. */
  (function () {
    var n = 0, seen = [], codes = [];
    $$('[data-nw]', root).forEach(function (el) {
      var box = el.closest('.xr-hd,.pn,.tb,.tr-b,.case,.cv-txt') || el, i = seen.indexOf(box);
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

  /* ---------- drawn X-ray plates (2D). A plate is a negative: where rays arrive it turns dark; metal stays light. ---------- */
  function plate(cv, o) {
    /* o: {kind:'top'|'side', k: thing index or 'ring', exp: 0 pale | 1 right | 2 dark, grid: true} */
    var g = cv.getContext('2d'), W = cv.width, H = cv.height, u = W / 360, exp = o.exp == null ? 1 : o.exp;
    var bw = 250 * u, bh = (o.kind === 'side' ? 250 * 30 / 36 : 250) * u, x0 = (W - bw) / 2 + 14 * u, y0 = (H - bh) / 2 - 8 * u;
    g.fillStyle = exp === 0 ? '#7f8b90' : exp === 2 ? '#020304' : '#0b1216'; g.fillRect(0, 0, W, H);
    /* the wood lets most rays through, so it is only a little lighter than the bare plate */
    g.fillStyle = exp === 0 ? '#939ea2' : exp === 2 ? '#06090b' : '#22313a'; g.fillRect(x0, y0, bw, bh);
    if (exp !== 2) { g.strokeStyle = exp === 0 ? 'rgba(255,255,255,.10)' : 'rgba(160,190,200,.13)'; g.lineWidth = 1.2 * u; for (var i = 0; i < 12; i++) { var yy = y0 + (i + .5) * bh / 12; g.beginPath(); g.moveTo(x0, yy); g.bezierCurveTo(x0 + bw * .3, yy + 4 * u, x0 + bw * .7, yy - 4 * u, x0 + bw, yy + 1); g.stroke(); } }
    var metal = exp === 0 ? '#aeb8bb' : '#f1f4ef';
    function cx(c) { return x0 + (c + .5) * bw / 3; }
    if (o.grid) {
      g.setLineDash([4 * u, 5 * u]); g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 1 * u;
      [1, 2].forEach(function (i) { g.beginPath(); g.moveTo(x0 + i * bw / 3, y0); g.lineTo(x0 + i * bw / 3, y0 + bh); g.moveTo(x0, y0 + i * bh / 3); g.lineTo(x0 + bw, y0 + i * bh / 3); g.stroke(); }); g.setLineDash([]);
      g.fillStyle = '#cfd8d6'; g.font = '700 ' + Math.round(15 * u) + 'px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      if (o.kind === 'top') { 'ABC'.split('').forEach(function (l, c) { g.fillText(l, cx(c), y0 + bh + 18 * u); }); [0, 1, 2].forEach(function (r) { g.fillText(String(r + 1), x0 - 16 * u, y0 + bh - (r + .5) * bh / 3); }); }
      else { [0, 1, 2].forEach(function (r) { g.fillText(String(r + 1), cx(r), y0 + bh + 18 * u); }); g.font = '600 ' + Math.round(11.5 * u) + 'px Arial, sans-serif'; g.textAlign = 'right'; [T('top', 'arriba'), T('middle', 'medio'), T('bottom', 'fondo')].forEach(function (t, d) { g.fillText(t, x0 - 5 * u, y0 + (d + .5) * bh / 3); }); }
    }
    /* lead tacks at the thirds of two edges */
    if (exp !== 2) { g.fillStyle = metal; for (var t = 0; t < 4; t++) { g.beginPath(); g.arc(x0 + t * bw / 3, y0 + bh, 3 * u, 0, 7); g.fill(); g.beginPath(); g.arc(x0 + bw, y0 + bh - t * bh / 3, 3 * u, 0, 7); g.fill(); } }
    g.fillStyle = metal; g.strokeStyle = metal; g.shadowColor = 'rgba(255,255,255,.35)'; g.shadowBlur = 5 * u;
    var m = 250 * u / .36;        /* pixels per metre of block */
    if (o.k === 'ring') { g.lineWidth = 9 * u; g.beginPath(); g.arc(x0 + bw / 2, y0 + bh / 2, 26 * u, 0, 7); g.stroke(); }
    else {
      var p = POS[o.k], X, Y;
      if (o.kind === 'top') { X = cx(p[0]); Y = y0 + bh - (p[1] + .5) * bh / 3; } else { X = cx(p[1]); Y = y0 + (p[2] + .5) * bh / 3; }
      if (o.k === 0) {        /* nail, upright */
        if (o.kind === 'top') { g.beginPath(); g.arc(X, Y, .02 * m, 0, 7); g.fill(); }
        else { g.beginPath(); g.moveTo(X - .007 * m, Y - .05 * m); g.lineTo(X + .007 * m, Y - .05 * m); g.lineTo(X + .002 * m, Y + .058 * m); g.lineTo(X - .002 * m, Y + .058 * m); g.fill(); g.fillRect(X - .02 * m, Y - .058 * m, .04 * m, .01 * m); }
      } else if (o.k === 1) { /* key, lying flat */
        if (o.kind === 'top') { g.lineWidth = .012 * m; g.beginPath(); g.arc(X - .034 * m, Y, .024 * m, 0, 7); g.stroke(); g.fillRect(X - .012 * m, Y - .006 * m, .064 * m, .012 * m); g.fillRect(X + .038 * m, Y - .03 * m, .012 * m, .03 * m); g.fillRect(X + .02 * m, Y - .024 * m, .012 * m, .024 * m); }
        else { g.fillRect(X - .032 * m, Y - .005 * m, .064 * m, .01 * m); }
      } else {                /* coin, on its edge */
        if (o.kind === 'top') { g.fillRect(X - .004 * m, Y - .042 * m, .008 * m, .084 * m); }
        else { g.beginPath(); g.arc(X, Y, .042 * m, 0, 7); g.fill(); }
      }
    }
    g.shadowBlur = 0;
  }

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
  var V = null, loading = false, failed = false, IS3D = { car: 1, run: 1, find: 1 };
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
    if (id === 'car') { V.step(0); V.view('car', true); V.open(carOpen); }
    else if (id === 'run') { V.step(+val('run_step') || 0); V.view('run', true); }
    else { V.step(0); V.view('find', true); findShow(true); }
    V.start();
  }
  var carOpen = false;
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-3d]');
    if (b && V) { var k = b.dataset['3d']; if (k === 'left') V.turn(-.4, 0); else if (k === 'right') V.turn(.4, 0); else if (k === 'in') V.zoom(-1); else V.zoom(1); return; }
    if (e.target.closest('#car-open')) { carOpen = !carOpen; var cb = $('#car-open'); cb.setAttribute('aria-pressed', carOpen ? 'true' : 'false'); cb.textContent = carOpen ? T('Close the car', 'Cerrar el auto') : T('Open the car', 'Abrir el auto'); if (V) V.open(carOpen); }
  });

  /* ---------- station 3: run the set ---------- */
  function runState() {
    var n = +val('run_step') || 0;
    $$('#run-steps li', root).forEach(function (li) {
      var i = +li.dataset.li, btn = $('button', li), msg = $('.fl-msg', li);
      li.classList.toggle('done', i <= n); li.classList.toggle('next', i === n + 1); btn.disabled = i !== n + 1; msg.hidden = i !== n;
    });
    var out = $('#pl-out'); out.hidden = n < 5; if (n >= 5) plate($('#run-cv'), { kind: 'top', k: 'ring' });
    return n;
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-step]');
    if (b) {
      var i = +b.dataset.step; if (i !== (+val('run_step') || 0) + 1) return;
      setField('run_step', String(i)); if (V) { V.step(i); if (i === 5) V.flash(); } runState();
      var nx = $('#run-steps [data-step="' + (i + 1) + '"]'); if (nx) nx.focus(); else if (i === 5) { var o = $('#pl-out'); try { o.scrollIntoView({ block: 'nearest', behavior: REDUCE ? 'auto' : 'smooth' }); } catch (x) {} }
      return;
    }
    if (e.target.closest('#run-again')) { setField('run_step', '0'); if (V) V.step(0); runState(); var f = $('#run-steps [data-step="1"]'); if (f) f.focus(); return; }
    b = e.target.closest('[data-td]'); if (b) { tbD = +b.dataset.td; tbShow(); return; }
    b = e.target.closest('[data-tt]'); if (b) { tbT = +b.dataset.tt; tbShow(); }
  });
  var tbD = 15, tbT = 2;
  function tbShow() {
    press('[data-td]', function (x) { return +x.dataset.td === tbD; }); press('[data-tt]', function (x) { return +x.dataset.tt === tbT; });
    var need = 2 * (tbD / 15) * (tbD / 15), r = tbT < need ? 0 : tbT > need ? 2 : 1;
    plate($('#tb-cv'), { kind: 'top', k: 'ring', exp: r }); $('#tb-res').textContent = ST[2].timeRes[r];
  }

  /* ---------- station 4: find the metal ---------- */
  var curB = 0, FS = ST[3], shotT = 0;
  function locText(p) { return 'ABC'[p[0]] + (p[1] + 1) + ', ' + FS.depths[p[2]].toLowerCase(); }
  function findOk(k) {
    var sq = val('sq' + k).split(','), dp = val('dp' + k); if (sq.length !== 2 || dp === '') return null;
    return +sq[0] === POS[k][0] && +sq[1] === POS[k][1] && +dp === POS[k][2];
  }
  function findState(k) { return k > 0 && val('chk_loc' + k) === '1' ? !!findOk(k) : null; }
  function findShow(snap) {
    var k = curB, top = val('xr' + k + '_top') === '1', sd = val('xr' + k + '_side') === '1', done = val('chk_loc' + k) === '1', ok = findOk(k);
    press('[data-blk]', function (x) { return +x.dataset.blk === k; });
    [1, 2].forEach(function (j) { var m = $('[data-blk-m="' + j + '"]', root), r = findState(j); m.textContent = r === null ? '' : r ? '✓' : '✗'; });
    $('#fd-top-n').hidden = top; $('#fd-side-n').hidden = sd;
    var ct = $('#fd-top'), cs = $('#fd-side');
    if (top) plate(ct, { kind: 'top', k: k, grid: true }); else { ct.getContext('2d').fillStyle = '#0b1216'; ct.getContext('2d').fillRect(0, 0, ct.width, ct.height); }
    if (sd) plate(cs, { kind: 'side', k: k, grid: true }); else { cs.getContext('2d').fillStyle = '#0b1216'; cs.getContext('2d').fillRect(0, 0, cs.width, cs.height); }
    var say = $('#fd-say'), txt = k === 0 ? (top && sd ? FS.prac2 : top ? FS.prac1 : '') : '';
    say.textContent = txt; say.hidden = !txt;
    $('#fd-qn').textContent = k === 0 ? '★' : String(QFIND[k]);
    $('#fd-q').textContent = FS.blocksN[k] + ': ' + FS.pickH;
    var sq = val('sq' + k), dp = val('dp' + k), lock = done && k > 0;
    $$('[data-sq]', root).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.sq === sq ? 'true' : 'false'); x.disabled = lock; x.classList.remove('right', 'wrong', 'key'); });
    $$('[data-dp]', root).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.dp === dp ? 'true' : 'false'); x.disabled = lock; x.classList.remove('right', 'wrong', 'key'); });
    var mark = $('#fd-mark'), why = $('#fd-why'), chk = $('#fd-chk');
    if (done) {
      var p = POS[k], sqOk = sq === p[0] + ',' + p[1], dpOk = dp === String(p[2]);
      var sb = $('[data-sq="' + sq + '"]', root), db = $('[data-dp="' + dp + '"]', root);
      if (sb) sb.classList.add(sqOk ? 'right' : 'wrong'); if (db) db.classList.add(dpOk ? 'right' : 'wrong');
      if (!sqOk) $('[data-sq="' + p[0] + ',' + p[1] + '"]', root).classList.add('key'); if (!dpOk) $('[data-dp="' + p[2] + '"]', root).classList.add('key');
      mark.textContent = ok ? FS.right : FS.wrong + locText(p) + '.'; mark.className = 'mark ' + (ok ? 'ok' : 'no');
      why.textContent = FS.whys[k]; why.hidden = false; chk.hidden = k > 0; chk.textContent = FS.again;
    } else { mark.textContent = ''; mark.className = 'mark'; why.hidden = true; chk.hidden = false; chk.textContent = FS.chk; }
    if (V && cur === 'find') {
      V.lines(k === 0 && top && !done ? [POS[0][0], POS[0][1]] : null, k === 0 && sd && !done ? [POS[0][1], POS[0][2]] : null);
      V.reveal(done ? k : -1, POS[k]);
      if (done) V.side(false); else if (snap) V.side(lastShot === 'side' && sd);
    }
  }
  var lastShot = '';
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-blk]');
    if (b) { curB = +b.dataset.blk; lastShot = ''; if (V) V.side(false); findShow(); return; }
    b = e.target.closest('[data-shot]');
    if (b) {
      var kind = b.dataset.shot, k = curB; lastShot = kind; clearTimeout(shotT);
      if (V) { V.side(kind === 'side'); shotT = setTimeout(function () { if (cur === 'find') V.flash(); }, REDUCE ? 0 : 650); }
      setField('xr' + k + '_' + kind, '1');
      setTimeout(function () { if (curB === k) findShow(); }, V && !REDUCE ? 900 : 0); return;
    }
    b = e.target.closest('[data-sq]'); if (b && !b.disabled) { if (curB === 0 && val('chk_loc0') === '1') setField('chk_loc0', ''); setField('sq' + curB, b.dataset.sq); findShow(); return; }
    b = e.target.closest('[data-dp]'); if (b && !b.disabled) { if (curB === 0 && val('chk_loc0') === '1') setField('chk_loc0', ''); setField('dp' + curB, b.dataset.dp); findShow(); return; }
    if (e.target.closest('#fd-chk')) {
      var kk = curB, mark = $('#fd-mark');
      if (kk === 0 && val('chk_loc0') === '1') { setField('chk_loc0', ''); setField('sq0', ''); setField('dp0', ''); findShow(); return; }
      if (val('xr' + kk + '_top') !== '1' || val('xr' + kk + '_side') !== '1' || findOk(kk) === null) { mark.textContent = FS.need; mark.className = 'mark no'; return; }
      setField('chk_loc' + kk, '1'); findShow(); prog();
    }
  });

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
  var SORT = EN.stations[7].sort, ORD = EN.stations[2], OS = ST[2];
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
    why.textContent = ST[7].sortWhy; why.hidden = false; return ok;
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
    add('run', ordState()); add('find', findState(1)); add('find', findState(2)); add('weigh', sortState());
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
    $('#fn-open').textContent = r.done < TOTAL ? (TOTAL - r.done) + T(' questions are not checked yet. Go back and press Check on each one.', ' preguntas todavía no están revisadas. Regresa y presiona Revisar en cada una.') : T('All 12 questions are checked.', 'Las 12 preguntas están revisadas.');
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
  var SALT = 'sds-u4-quiz|', PREFIX = 'DDXR';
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
      if (si === 2) h += '<p class="pr-q">' + QORD + '. ' + esc(s.orderH) + '</p>' + ordList().map(function (k, i) { return '<p class="pr-a">' + (i + 1) + '. ' + esc(s.order[k]) + '</p>'; }).join('');
      s.mc.forEach(function (m, qi) {
        var pick = form.querySelector('input[name="mc_' + si + '_' + qi + '"]:checked'), done = val('chk_' + si + '_' + qi) === '1';
        h += '<p class="pr-q">' + (MCBASE[si] + qi) + '. ' + esc(m.q) + '</p><p class="pr-a">' + (pick ? L[+pick.value] + '. ' + esc(m.o[+pick.value]) + (done ? (+pick.value === EN.stations[si].mc[qi].a ? ' ✓' : ' ✗') : T(' (not checked)', ' (sin revisar)')) : '—') + '</p>';
      });
      if (si === 3) [1, 2].forEach(function (k) {
        var sq = val('sq' + k).split(','), dp = val('dp' + k), st = findState(k);
        h += '<p class="pr-q">' + QFIND[k] + '. ' + esc(s.blocksN[k] + ': ' + s.pickH) + '</p><p class="pr-a">' + (sq.length === 2 && dp !== '' ? 'ABC'[+sq[0]] + (+sq[1] + 1) + ', ' + esc(s.depths[+dp].toLowerCase()) + (st === null ? T(' (not checked)', ' (sin revisar)') : st ? ' ✓' : ' ✗') : '—') + '</p>';
      });
      if (si === 7) h += '<p class="pr-q">' + QSORT + '. ' + esc(s.sortH) + '</p>' + s.sort.map(function (it, i) { var p = form.querySelector('input[name="so_' + i + '"]:checked'); return '<p class="pr-a">' + esc(it.t) + ' → ' + (p ? esc(s.sortCols[+p.value]) : '—') + '</p>'; }).join('');
      s.wq.forEach(function (w, i) { wn++; h += '<p class="pr-q">W' + wn + '. ' + esc(w.q) + '</p><p class="pr-a pr-w">' + esc(val('w_' + si + '_' + i)) + '</p>'; });
    });
    h += '<p class="pr-f">© 2026 ShadowDog Digital Studios. All Rights Reserved.</p>';
    $('#xr-print').innerHTML = h;
  }
  $('#fn-print').addEventListener('click', function () { buildPrint(); window.print(); });
  window.addEventListener('beforeprint', buildPrint);

  /* ---------- saved work comes back (the hub's autosave fires "restored") ---------- */
  function restored() {
    lastShot = ''; var n = runState(); if (V && cur === 'run') V.step(n);
    findShow(true); prog(); if (cur === 'finish') score(); $('#fn-code').hidden = true; lastCode = '';
  }
  form.addEventListener('restored', restored);
  form.addEventListener('reset', function () {
    $$('input[type=hidden]', form).forEach(function (h) { h.value = h.name === 'ord' ? ORD.orderStart.join(',') : h.name === 'run_step' ? '0' : ''; });
    setTimeout(restored, 0);
  });
  runState(); tbShow(); findShow(); prog();

  /* ---------- narration: one recording per station heading, panel or box; words light up as they are spoken.
     Recorded English only. Spanish keeps the hub's device-voice Read aloud unless Spanish recordings
     (audio/u4_xray_NN_es.mp3 and "es" timings in audio/narr.json) are added later.
     Shares the hub's saved choices: sds_auto_narr and sds_read_rate. ---------- */
  var NR = (function () {
    var TM = null, au = new Audio(), q = [], qi = -1, mode = '', armed = false, follow = true, toks = [], tms = [], wi = -1, gap = 0, loaded = false;
    var HL = !!(window.CSS && CSS.highlights && window.Highlight), syn = window.speechSynthesis;
    au.preload = 'auto';
    function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
    function autoOn() { return ls('sds_auto_narr') !== 'off'; }
    function rate() { return parseFloat(ls('sds_read_rate') || '1') || 1; }
    function has(c) { return !!(TM && TM[c]); }
    function file(c) { return 'audio/u4_xray_' + c + (ES ? '_es' : '') + '.mp3'; }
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
    function open() { stop(); follow = true; if (TM && autoOn()) setTimeout(function () { if (!mode && !armed && autoOn()) start(null, true); }, 250); }
    au.addEventListener('ended', function () {
      if (mode !== 'rec') return; clr();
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
    /* stop when the student starts to work: the 3D model and its buttons, the steps of the X-ray set, the time buttons,
       the two pictures and the square/depth choices, and every question */
    var WORK = '.st3,.st3-bar,#run-steps,#run-again,.tb-row,.fd-tabs,.fd-shots,.fd-pick,.mcq,.ordq,.sortq,.fn-id,.savebar';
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
  window.XRAY_APP = { go: go, narr: NR };
})();
