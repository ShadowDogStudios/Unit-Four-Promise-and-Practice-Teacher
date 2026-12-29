/* The Camera in the Sky. Unit 4 deep dive (Chapter 5, World War I technology).
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var S = window.SKY, LAND = window.SKYLAND, root = document.getElementById('cs');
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
  var SECS = [['cover', T('Start', 'Inicio')]].concat(ST.map(function (s) { return [s.id, s.nav]; })).concat([['finish', T('Finish', 'Final')]]);
  var REC = T('Reconstruction. Not a photograph.', 'Reconstrucción. No es una fotografía.');
  var PAPER = '../assignments/paper/u4_camera_sky_paper' + (ES ? '-es' : '');
  /* reading blocks carry data-nw="NN" in page order, so a narration script can follow them one by one */
  var ncN = 0;
  function nw() { ncN++; return ' data-nw="' + (ncN < 10 ? '0' : '') + ncN + '"'; }
  var qN = 0, wqN = 0;
  function num() { return ++qN; }

  function fig(k, cls, note) {
    var m = S.img[k]; if (!m) return '';
    return '<figure class="fg ' + (cls || '') + '"><img src="' + m.f + '" width="' + m.w + '" height="' + m.h + '" alt="' + esc(m.alt[LANG]) + '" loading="lazy" decoding="async">' +
      '<figcaption>' + (note ? '<span class="fg-note">' + esc(note) + '</span> ' : '') + '<span class="credit">' + esc(m[LANG]) + '</span></figcaption></figure>';
  }
  function pager(i) {
    var p = SECS[i - 1], n = SECS[i + 1];
    return '<nav class="cs-pg no-print" aria-label="' + T('Move between stations', 'Ir a otra estación') + '">' +
      (p ? '<a class="btn" href="#' + p[0] + '">' + T('Back: ', 'Atrás: ') + esc(p[1]) + '</a>' : '<span></span>') +
      (n ? '<a class="btn primary" href="#' + n[0] + '">' + T('Next: ', 'Sigue: ') + esc(n[1]) + '</a>' : '') + '</nav>';
  }
  function written(name, n, w) {
    var id = 'f_' + name;
    return '<div class="wq"><p class="wq-q"><label for="' + id + '"><span class="cs-qn">W' + n + '</span> ' + esc(w.q) + '</label></p>' +
      '<p class="wq-s">' + T('Sentence starter: ', 'Para empezar: ') + w.s.map(function (x) { return '<i>' + esc(x) + '</i>'; }).join(' ') + '</p>' +
      '<textarea id="' + id + '" name="' + name + '" rows="4" placeholder="' + esc(w.s.join(' ')) + '"></textarea></div>';
  }
  function mcBlock(si) {
    var s = ST[si];
    return s.mc.map(function (m, qi) {
      var nm = 'mc_' + si + '_' + qi, n = num(); MCN[nm] = n;
      return '<fieldset class="mcq" data-s="' + si + '" data-q="' + qi + '" aria-labelledby="q-' + nm + '"><p class="mq" id="q-' + nm + '"><span class="cs-qn">' + n + '</span> ' + esc(m.q) + '</p>' +
        m.o.map(function (o, oi) { return '<label class="opt"><input type="radio" name="' + nm + '" value="' + oi + '"> <b class="ol">' + L[oi] + '</b> <span class="ot">' + esc(o) + '</span></label>'; }).join('') +
        '<input type="hidden" name="chk_' + si + '_' + qi + '" value="">' +
        '<div class="mc-act"><button type="button" class="btn" data-chk>' + T('Check my answer', 'Revisar mi respuesta') + '</button><span class="mark" aria-live="polite"></span></div><p class="why" hidden></p></fieldset>';
    }).join('');
  }
  var MCN = {}, EXTRA = {};
  function checks(si) {
    var mc = mcBlock(si), extra = EXTRA[si] ? EXTRA[si]() : ''; if (!mc && !extra) return '';
    return '<section class="chk" aria-labelledby="ck-' + si + '"><h3 id="ck-' + si + '">' + T('Check yourself', 'Compruébalo') + '</h3><p class="chk-d">' + T('Choose one answer, then press Check. You get one try on each question.', 'Elige una respuesta y luego presiona Revisar. Tienes un intento en cada pregunta.') + '</p>' + mc + extra + '</section>';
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
    return s.blocks.slice(from || 0, to == null ? s.blocks.length : to).map(function (b) { var c = nw(); return '<div class="pn">' + (b.h ? '<h3' + c + '>' + esc(b.h) + '</h3>' : '') + '<p' + c + '>' + esc(b.t) + '</p></div>'; }).join('');
  }
  function dis(s) { return s.dis ? '<p class="dis"' + nw() + '>' + esc(s.dis) + '</p>' : ''; }
  function links(s) { return s.links ? '<p class="cs-links no-print">' + (s.linksH ? '<b>' + esc(s.linksH) + '</b>' : '') + s.links.map(function (l) { return '<a class="btn" href="' + l[0] + '">' + esc(l[1]) + '</a>'; }).join('') + '</p>' : ''; }
  function head(si) {
    var s = ST[si];
    return '<header class="cs-hd"><p class="cs-part">' + T('Station ', 'Estación ') + (si + 1) + T(' of ', ' de ') + N + '</p><h2 id="h-' + s.id + '"' + nw() + '>' + esc(s.h) + '</h2><p class="cs-dq"' + nw() + '>' + esc(s.dq) + '</p></header>';
  }
  function open(si, cls) { var s = ST[si]; return '<section class="slide cs-sec ' + (cls || '') + '" id="s-' + s.id + '" data-sec="' + s.id + '" aria-labelledby="h-' + s.id + '">' + head(si); }
  function close(si) { return sources(si) + checks(si) + writes(si) + pager(si + 1) + '</section>'; }
  function recTag() { return '<p class="rec-tag">' + REC + '</p>'; }
  function wait() { return '<p class="cv-wait">' + T('Building the model …', 'Construyendo el modelo …') + '</p>'; }

  /* ---------- cover ---------- */
  function cover() {
    var c = nw();
    return '<section class="slide cs-sec cs-cover" id="s-cover" data-sec="cover" aria-labelledby="cv-h">' +
      '<div class="cv-grid"><div class="cv-txt"><p class="cv-kick">' + T('Unit 4 deep dive · Chapter 5', 'Unidad 4, a fondo · Capítulo 5') + '</p>' +
      '<h1 id="cv-h"' + c + '>' + esc(C.title) + '</h1><p class="cv-deck"' + c + '>' + esc(C.deck) + '</p>' +
      '<div data-hl="cs-cover"><p class="cv-lede"' + c + '>' + esc(C.opening) + '</p></div>' +
      '<div class="cv-q"><p class="cv-ql">' + T('The question', 'La pregunta') + '</p><p class="cv-qq"' + c + '>' + esc(C.question) + '</p></div>' +
      '<p class="cv-skill"><b>' + esc(C.skill) + '.</b> ' + esc(C.skillNote) + '</p>' +
      '<p class="cv-go no-print"><a class="btn primary" href="#' + ST[0].id + '">' + esc(C.start) + '</a></p>' +
      '<p class="cv-links no-print"><a href="../index.html#deepdives">' + T('Back to Unit 4', 'Volver a la Unidad 4') + '</a>' +
      '<span data-no-tr>' + T('Paper copy: ', 'Copia en papel: ') + '<a href="' + PAPER + '.pdf" target="_blank" rel="noopener">PDF</a> · <a href="' + PAPER + '.docx" download>Word</a></span></p></div>' +
      fig('cover', 'cv-fig') + '</div></section>';
  }
  function plainSec(si, cls) {
    var s = ST[si], f = EN.stations[si].fig ? fig(EN.stations[si].fig, 'fg-side', s.figNote) : '';
    return open(si, cls) + (f ? '<div class="two"><div class="two-b" data-hl="cs-' + s.id + '">' + blocks(s) + dis(s) + '</div><div class="two-a">' + f + '</div></div>' : '<div class="cols" data-hl="cs-' + s.id + '">' + blocks(s) + '</div>' + dis(s)) + links(s) + close(si);
  }

  /* ---------- station 3: fly the line ---------- */
  var FR_ALONG = 960, FR_ACROSS = 720, SPEED = 200 / 3.6, LINE = 3840;   /* meters, meters per second */
  function flySec() {
    var si = 2, s = ST[si];
    var model = '<section class="task" aria-labelledby="fl-h"><h3 id="fl-h">' + T('Your turn: fly the line', 'Tu turno: vuela la línea') + '</h3><div class="task-grid"><div class="task-a">' +
      '<div class="cv cv-fly"><canvas id="fly-view" width="960" height="480" role="img" aria-label="' + T('View straight down from the plane onto a model landscape of fields, a village, trench lines and a wood', 'Vista hacia abajo desde el avión sobre un paisaje de modelo con campos, un pueblo, líneas de trincheras y un bosque') + '"></canvas>' + recTag() + wait() + '</div>' +
      '<p class="cv-cap" id="fly-hud" aria-live="off">' + T('The view straight down from the plane.', 'La vista hacia abajo desde el avión.') + '</p>' +
      '<p class="strip-h">' + T('Your strip of prints', 'Tu tira de copias') + '</p>' +
      '<div class="cv cv-strip"><canvas id="fly-strip" width="1440" height="300" role="img" aria-label="' + T('The pictures you took, laid out along the line', 'Las imágenes que tomaste, puestas a lo largo de la línea') + '"></canvas></div><p class="cv-cap">' + REC + '</p></div>' +
      '<div class="task-b"><ol class="steps no-print">' +
      '<li><p class="st-h"><b>1</b> <label for="fly-t">' + T('Seconds between pictures', 'Segundos entre una imagen y la siguiente') + '</label>: <output id="fly-tv" for="fly-t"></output></p><input type="range" id="fly-t" min="4" max="22" step="1" value="12"><p class="st-n" id="fly-move"></p></li>' +
      '<li><p class="st-h"><b>2</b> ' + T('Fly the line and take the pictures', 'Vuela la línea y toma las imágenes') + '</p><div class="st-b"><button type="button" class="btn primary" id="fly-go">' + T('Fly the line', 'Volar la línea') + '</button></div></li>' +
      '<li><p class="st-h"><b>3</b> ' + T('Join the prints into one map', 'Une las copias en un solo mapa') + '</p><div class="st-b"><button type="button" class="btn" id="fly-join" disabled>' + T('Join the strip', 'Unir la tira') + '</button></div><p class="st-msg" id="fly-msg" aria-live="polite"></p></li>' +
      '<li><p class="st-h"><b>4</b> ' + T('Try again. Can you fly a strip with no gaps? Can you fly one good enough for 3D?', 'Inténtalo otra vez. ¿Puedes volar una tira sin huecos? ¿Puedes volar una que sirva para 3D?') + '</p></li></ol>' +
      '<div class="rep" id="fly-rep" hidden></div><input type="hidden" name="fly_log" value=""></div></div><p class="guess"' + nw() + '>' + esc(s.guess) + '</p></section>';
    return open(si, 'cs-fly') + '<div class="two"><div class="two-b" data-hl="cs-' + s.id + '">' + blocks(s) + '</div><div class="two-a">' + fig('mosaic', 'fg-side') + '</div></div>' + model + close(si);
  }

  /* ---------- station 4: two pictures, one hill ---------- */
  function stereoSec() {
    var si = 3, s = ST[si];
    return open(si, 'cs-stereo') + '<div class="two"><div class="two-a">' +
      '<ol class="steps no-print">' +
      '<li><p class="st-h"><b>1</b> <label for="st-fit">' + T('Slide the two pictures together until the ground matches', 'Desliza las dos imágenes hasta que el terreno coincida') + '</label></p>' +
      '<div class="cv cv-pair"><canvas id="st-pair" width="1320" height="480" role="img" aria-label="' + T('Two overlapping model air photographs of the same trench lines, side by side', 'Dos fotografías aéreas de modelo que se traslapan, con las mismas líneas de trincheras, una junto a la otra') + '"></canvas>' + recTag() + wait() + '</div>' +
      '<input type="range" id="st-fit" min="0" max="100" step="1" value="0"><p class="st-msg" id="st-msg" aria-live="polite"></p></li>' +
      '<li><p class="st-h"><b>2</b> <label for="st-rock">' + T('Rock the shared part from one view to the other', 'Mece la parte compartida de una vista a la otra') + '</label></p>' +
      '<div class="cv cv-3d"><canvas id="st-3d" width="384" height="480" role="img" aria-label="' + T('The part both pictures share. As it rocks, the ridge, the trees and the roofs lean, and the trench lines sink.', 'La parte que comparten las dos imágenes. Al mecerse, la loma, los árboles y los techos se inclinan, y las líneas de trincheras se hunden.') + '"></canvas><div class="cv-labs" id="st-labs" aria-hidden="true" hidden></div>' + recTag() + '</div>' +
      '<input type="range" id="st-rock" min="-100" max="100" step="1" value="0" disabled>' +
      '<div class="st-b"><button type="button" class="btn sm" id="st-wig" aria-pressed="false" disabled>' + T('Wiggle', 'Vaivén') + '</button><button type="button" class="btn sm" id="st-lab" aria-pressed="false" disabled>' + T('Show labels', 'Mostrar rótulos') + '</button></div></li></ol>' +
      '<p class="guess"' + nw() + '>' + esc(s.guess) + '</p></div>' +
      '<div class="two-b"><div data-hl="cs-' + s.id + '">' + blocks(s) + '</div>' + fig('stereo', 'fg-side') + '</div></div>' + close(si);
  }

  /* ---------- station 5: read the ground ---------- */
  var COLS = 'ABCD', SQ = []; (function () { for (var r = 1; r <= 3; r++) for (var c = 0; c < 4; c++) SQ.push(COLS[c] + r); })();
  var ANS = { track: ['B3', 'B2'], cover: ['B2'], dummy: ['C1'] };
  function readSec() {
    var si = 4, s = ST[si];
    var rows = s.marks.map(function (m, i) {
      var n = num(); MKN[m.k] = n;
      return '<div class="mk" data-mk="' + m.k + '"><p class="mk-l"><span class="cs-qn">' + n + '</span> <label for="mk-' + m.k + '">' + esc(m.label) + '</label></p>' +
        '<div class="mk-c"><select id="mk-' + m.k + '" name="mk_' + m.k + '"><option value="">' + T('square …', 'cuadro …') + '</option>' + SQ.map(function (q) { return '<option>' + q + '</option>'; }).join('') + '</select>' +
        '<button type="button" class="btn sm" data-use="' + m.k + '">' + T('Use the square I tapped', 'Usar el cuadro que toqué') + '</button></div><p class="why" hidden></p></div>';
    }).join('');
    var task = '<section class="task" aria-labelledby="tk-h"><h3 id="tk-h"' + nw() + '>' + esc(s.taskH) + '</h3><p class="task-d"' + nw() + '>' + esc(s.taskD) + '</p>' +
      '<div class="task-grid"><div class="task-a">' +
      '<div class="st-b no-print" role="group" aria-label="' + T('Which photograph', 'Cuál fotografía') + '"><button type="button" class="btn sm" data-week="old" aria-pressed="false">' + T('Last week', 'La semana pasada') + '</button><button type="button" class="btn sm" data-week="new" aria-pressed="true">' + T('Today', 'Hoy') + '</button></div>' +
      '<div class="cv cv-read"><canvas id="rd-photo" width="640" height="480" tabindex="0" role="img" aria-label="' + T('Model air photograph with a grid of twelve squares, A1 to D3. It shows a wood, fields, a road, a farm and haystacks.', 'Fotografía aérea de modelo con una cuadrícula de doce cuadros, de A1 a D3. Muestra un bosque, campos, un camino, una granja y montones de heno.') + '"></canvas>' + recTag() + wait() + '</div>' +
      '<p class="st-h rd-rk"><label for="rd-rock">' + T('Rock the 3D view', 'Mece la vista 3D') + '</label></p><input type="range" id="rd-rock" min="-100" max="100" step="1" value="0"></div>' +
      '<div class="task-b"><p class="zoom-h" id="rd-zh">' + T('Tap a square to look closer.', 'Toca un cuadro para mirarlo de cerca.') + '</p>' +
      '<div class="cv cv-zoom"><canvas id="rd-zoom" width="480" height="480" role="img" aria-label="' + T('A closer look at the square you tapped', 'Una mirada de cerca al cuadro que tocaste') + '"></canvas>' + recTag() + '</div>' +
      '<div class="mks">' + rows + '<input type="hidden" name="chk_marks" value=""><div class="mc-act"><button type="button" class="btn" data-chk-marks>' + T('Check my marks', 'Revisar mis marcas') + '</button><span class="mark" id="mk-mark" aria-live="polite"></span></div><p class="why" id="mk-why" hidden></p></div>' +
      '</div></div><p class="guess"' + nw() + '>' + esc(s.guess) + '</p></section>';
    return open(si, 'cs-read') + '<div class="two"><div class="two-b" data-hl="cs-' + s.id + '">' + blocks(s) + '</div><div class="two-a">' + fig('trench', 'fg-side', s.figNote) + '</div></div>' + task + close(si);
  }
  var MKN = {};

  /* ---------- station 6: a real photograph and its reading ---------- */
  function sourceSec() {
    var si = 5, s = ST[si];
    EXTRA[si] = function () {
      var n = num(); SORTN = n;
      return '<fieldset class="sortq" id="sortq"><legend><span class="cs-qn">' + n + '</span> ' + esc(s.sortH) + '</legend><p class="chk-d">' + esc(s.sortD) + '</p><div class="so-head" aria-hidden="true"><span></span><b>' + esc(s.sortCols[0]) + '</b><b>' + esc(s.sortCols[1]) + '</b></div>' +
        s.sort.map(function (it, i) { return '<div class="so-row" role="radiogroup" aria-labelledby="so-t' + i + '"><p id="so-t' + i + '">' + esc(it.t) + '</p>' + [0, 1].map(function (c) { return '<label class="so-o"><input type="radio" name="so_' + i + '" value="' + c + '"><span>' + esc(s.sortCols[c]) + '</span></label>'; }).join('') + '</div>'; }).join('') +
        '<input type="hidden" name="chk_sort" value=""><div class="mc-act"><button type="button" class="btn" data-chk-sort>' + T('Check my sort', 'Revisar mi clasificación') + '</button><span class="mark" aria-live="polite"></span></div><p class="why" hidden></p></fieldset>';
    };
    var a = '<div class="src-a"><p class="src-l">' + esc(s.aLabel) + '</p>' + fig('sqp', 'fg-ad') + '<div data-hl="cs-src-a">' + blocks(s, 0, 1) + '</div>' +
      '<div class="src-help"><h3>' + esc(s.stepsH) + '</h3><ol>' + s.steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></div></div>';
    var b = '<div class="src-b"><p class="src-l">' + esc(s.bLabel) + '</p>' + fig('sqd', 'fg-ad') + '<div data-hl="cs-src-b">' + blocks(s, 1, 2) + '</div>' +
      '<div class="src-help"><h3>' + esc(s.wordsH) + '</h3><dl data-no-tr>' + s.words.map(function (w) { return '<dt>' + esc(w[0]) + '</dt><dd>' + esc(w[1]) + '</dd>'; }).join('') + '</dl></div>' +
      '<p class="hist"' + nw() + '>' + esc(s.hist) + '</p></div>';
    return open(si, 'cs-source') + '<div class="src-grid">' + a + b + '</div>' + close(si);
  }
  var SORTN = 0;

  /* ---------- station 7: people, cost, two views ---------- */
  function peopleSec() {
    var si = 6, s = ST[si];
    var cases = '<section class="cases" aria-labelledby="cs-h"><h3 id="cs-h"' + nw() + '>' + esc(s.casesH) + '</h3><div class="cases-2" data-hl="cs-cases">' + s.cases.map(function (c, i) { var k = nw(); return '<div class="case case-' + i + '"><h4' + k + '>' + esc(c.h) + '</h4><ul>' + c.p.map(function (p) { return '<li' + k + '>' + esc(p) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div></section>';
    return open(si, 'cs-people') + '<div class="two"><div class="two-b" data-hl="cs-' + s.id + '">' + blocks(s) + dis(s) + '</div><div class="two-a">' + fig('lab', 'fg-side') + '</div></div>' + cases + close(si);
  }

  /* ---------- finish ---------- */
  function finish() {
    return '<section class="slide cs-sec cs-fin" id="s-finish" data-sec="finish" aria-labelledby="h-finish"><header class="cs-hd"><h2 id="h-finish">' + T('Finish and turn in', 'Termina y entrega') + '</h2></header>' +
      '<div class="fn"><div class="fn-score"><p class="fn-l">' + T('Check yourself: your score', 'Compruébalo: tu puntaje') + '</p><p class="fn-big" id="fn-big" aria-live="polite"></p><p class="fn-open" id="fn-open"></p><p class="fn-wr" id="fn-wr"></p></div>' +
      '<div class="fn-id"><div class="pk-id"><label>' + T('Name', 'Nombre') + ' <input name="name" autocomplete="name"></label><label>' + T('Period', 'Período') + ' <select name="period"><option value=""></option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<option>' + n + '</option>'; }).join('') + '</select></label></div>' +
      '<p class="no-print"><button type="button" class="btn primary" id="fn-code-b">' + T('Get my result code', 'Obtener mi código de resultado') + '</button> <span class="score" id="fn-msg" aria-live="polite"></span></p>' +
      '<div class="ti-result" id="fn-code" hidden></div>' +
      '<ol class="fn-steps no-print"><li>' + T('Press <strong>Get my result code</strong>.', 'Presiona <strong>Obtener mi código de resultado</strong>.') + '</li><li>' + T('Press <strong>Print my work / save as PDF</strong>. Choose <strong>Save to Google Drive</strong>.', 'Presiona <strong>Imprimir mi trabajo / guardar como PDF</strong>. Elige <strong>Guardar en Google Drive</strong>.') + '</li><li>' + T('In Google Classroom, add your PDF and copy in your result code. Then turn it in.', 'En Google Classroom, agrega tu PDF y copia tu código de resultado. Luego entrégalo.') + '</li></ol></div></div>' +
      '<div class="savebar no-print"><span data-save-status>' + T('Your answers save on this device as you type.', 'Tus respuestas se guardan en este dispositivo mientras escribes.') + '</span>' +
      '<div class="savebtns"><button type="button" class="btn" id="fn-print">' + T('Print my work / save as PDF', 'Imprimir mi trabajo / guardar como PDF') + '</button><button type="button" class="btn" data-work-act="download">' + T('Download my work', 'Descargar mi trabajo') + '</button><button type="button" class="btn" data-work-act="restore">' + T('Restore from file', 'Restaurar desde un archivo') + '</button><button type="button" class="btn" data-work-act="clear">' + T('Start over', 'Empezar de nuevo') + '</button></div>' +
      '<span class="paper-links" data-no-tr><span>' + T('Paper copy:', 'Copia en papel:') + '</span> <a class="btn" href="' + PAPER + '.pdf" download>PDF</a> <a class="btn" href="' + PAPER + '.docx" download>Word</a></span></div>' +
      '<nav class="cs-pg no-print"><a class="btn" href="#' + ST[N - 1].id + '">' + T('Back: ', 'Atrás: ') + esc(ST[N - 1].nav) + '</a><a class="btn primary" href="../index.html#deepdives">' + T('Back to Unit 4', 'Volver a la Unidad 4') + '</a></nav></section>';
  }

  /* ---------- assemble (stations in page order, so question numbers run 1 to 12) ---------- */
  var body = cover() + plainSec(0, 'cs-eye') + plainSec(1, 'cs-cam') + flySec() + stereoSec() + readSec() + sourceSec() + peopleSec() + plainSec(7, 'cs-after') + finish();
  var stubs = '<nav class="cs-stubs no-print" aria-label="' + T('Stations of this deep dive', 'Estaciones de esta exploración') + '"><ol>' + SECS.map(function (s, i) {
    return '<li><a href="#' + s[0] + '" data-go="' + s[0] + '"><b>' + (i === 0 ? '★' : i === SECS.length - 1 ? '✓' : i) + '</b><span>' + esc(s[1]) + '</span><i data-prog="' + s[0] + '"></i></a></li>';
  }).join('') + '</ol></nav>';
  root.innerHTML = '<nav class="crumbs no-print" aria-label="' + T('Breadcrumb', 'Ruta') + '"><a href="../index.html">' + T('Unit 4', 'Unidad 4') + '</a><span aria-hidden="true">›</span><a href="../index.html#deepdives">' + T('Deep Dives', 'A fondo') + '</a><span aria-hidden="true">›</span><span>' + esc(C.title) + '</span></nav>' +
    '<form class="cs-form" data-work="u4-camera-in-the-sky" autocomplete="off" novalidate>' + stubs + body + '<div id="cs-print" class="cs-print" aria-hidden="true"></div></form>';
  var form = $('form', root);
  function val(n) { var f = form.elements[n]; return f ? (f.value || '') : ''; }
  function setField(n, v) { var f = form.elements[n]; f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); }
  function setFieldEl(f, v) { f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); }

  /* ---------- moving between stations ---------- */
  var cur = null;
  function go(id, focus) {
    if (!SECS.some(function (s) { return s[0] === id; })) id = 'cover';
    if (cur === id) return; cur = id;
    $$('.cs-sec', root).forEach(function (s) { s.classList.toggle('on', s.dataset.sec === id); });
    $$('.cs-stubs a', root).forEach(function (a) { if (a.dataset.go === id) { a.setAttribute('aria-current', 'step'); try { a.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {} } else a.removeAttribute('aria-current'); });
    try { document.dispatchEvent(new CustomEvent('sds:slide')); } catch (e) {}
    stopWig(); stopFly();
    if (id === 'fly') flyOpen(); else if (id === 'stereo') stereoOpen(); else if (id === 'read') readOpen();
    if (id === 'finish') score();
    if (focus) { window.scrollTo(0, Math.max(0, root.getBoundingClientRect().top + window.scrollY - 8)); var h = $('#s-' + id + ' h1, #s-' + id + ' h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  }
  window.addEventListener('hashchange', function () { go(location.hash.slice(1), true); });
  function ready(el) { var c = el.closest('.cv'); if (c) c.classList.add('ready'); }
  function ink() { return getComputedStyle(root).getPropertyValue('--sky').trim() || '#2E5F7A'; }

  /* =====================================================================
     Station 3. Fly the line: a camera, a clock, and a strip of prints.
     ===================================================================== */
  var world = null, worldImg = null, building = false, fly = { shots: [], x: 0, raf: 0, busy: false, joined: 0, done: false };
  var MPP = LAND ? LAND.MPP : 1.5;
  function flyOpen() {
    flyLabel();
    if (world) { drawFly(); drawStrip(); return; }
    if (building || !LAND) return; building = true;
    LAND.build().then(function (w) {
      world = w; worldImg = LAND.paint(w, 0, w.w, 0); building = false; ready($('#fly-view')); fly.x = FR_ALONG / 2;
      if (cur === 'fly') { drawFly(); drawStrip(); }
    });
  }
  function spacing() { return SPEED * +$('#fly-t').value; }
  function flyLabel() {
    var t = +$('#fly-t').value, m = Math.round(SPEED * t / 10) * 10;
    $('#fly-tv').textContent = t + ' s';
    $('#fly-move').textContent = T('The plane moves about ' + m + ' meters between pictures. One picture covers 960 meters along the line.', 'El avión avanza unos ' + m + ' metros entre una imagen y la siguiente. Una imagen cubre 960 metros a lo largo de la línea.');
  }
  function plan(t) { var s = SPEED * t, n = Math.ceil((LINE - FR_ALONG) / s) + 1, c = []; for (var k = 0; k < n; k++) c.push(FR_ALONG / 2 + k * s); return { s: s, c: c, ov: 1 - s / FR_ALONG }; }
  function drawPlane(g, x, y, k) {
    g.save(); g.translate(x, y); g.scale(k, k); g.lineJoin = 'round';
    g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(10, 14, 30, 8, 0, 0, 7); g.fill();
    g.fillStyle = '#F4F1E6'; g.strokeStyle = '#1F2A33'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(-26, -3); g.lineTo(20, -4.5); g.lineTo(27, 0); g.lineTo(20, 4.5); g.lineTo(-26, 3); g.closePath(); g.fill(); g.stroke();   /* body */
    g.beginPath(); g.rect(4, -34, 12, 68); g.fill(); g.stroke();                                                                                /* wings */
    g.beginPath(); g.rect(-28, -12, 7, 24); g.fill(); g.stroke();                                                                               /* tail */
    g.fillStyle = '#1F2A33'; g.beginPath(); g.arc(1, 0, 2.6, 0, 7); g.arc(-7, 0, 2.6, 0, 7); g.fill();                                           /* pilot and observer */
    g.restore();
  }
  function drawFly(flash) {
    var cv = $('#fly-view'); if (!cv || !worldImg) return; var g = cv.getContext('2d'), W = cv.width, H = cv.height;
    var px = fly.x / MPP, sx = Math.max(0, Math.min(worldImg.width - W, px - W / 2));
    g.drawImage(worldImg, sx, 0, W, H, 0, 0, W, H);
    g.globalCompositeOperation = 'multiply'; g.fillStyle = '#E9ECD6'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
    function X(m) { return m / MPP - sx; }
    g.lineWidth = 2; g.setLineDash([10, 8]); g.strokeStyle = 'rgba(255,255,255,.85)';                      /* the line to fly */
    g.beginPath(); g.moveTo(X(0), H / 2); g.lineTo(X(LINE), H / 2); g.stroke(); g.setLineDash([]);
    [[0, T('START', 'INICIO')], [LINE, T('END OF LINE', 'FIN DE LA LÍNEA')]].forEach(function (e) {
      var x = X(e[0]); if (x < -80 || x > W + 80) return; g.fillStyle = '#fff'; g.fillRect(x - 1.5, 0, 3, H); g.font = '700 15px system-ui, sans-serif'; var tw = g.measureText(e[1]).width + 14;
      var lx = e[0] ? x - tw - 4 : x + 4; g.fillStyle = '#1F2A33'; g.fillRect(lx, 10, tw, 24); g.fillStyle = '#fff'; g.fillText(e[1], lx + 7, 27);
    });
    g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.9)';
    fly.shots.forEach(function (c) { g.strokeRect(X(c - FR_ALONG / 2) + 1, 2, FR_ALONG / MPP - 2, H - 4); });
    if (fly.busy || !fly.shots.length) { g.setLineDash([6, 6]); g.strokeStyle = '#F2C14E'; g.lineWidth = 3; g.strokeRect(X(fly.x - FR_ALONG / 2) + 2, 3, FR_ALONG / MPP - 4, H - 6); g.setLineDash([]); }
    if (flash > 0) { g.fillStyle = 'rgba(255,255,255,' + (.6 * flash).toFixed(2) + ')'; g.fillRect(X(fly.lastShot - FR_ALONG / 2), 0, FR_ALONG / MPP, H); }
    drawPlane(g, X(fly.x), H / 2, 1.25);
  }
  function drawStrip() {
    var cv = $('#fly-strip'); if (!cv) return; var g = cv.getContext('2d'), W = cv.width, H = cv.height, k = W / LAND.WM, fh = FR_ACROSS * k, y0 = (H - fh) / 2;
    g.fillStyle = '#EFEBDD'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#B9B29A'; g.lineWidth = 1; g.setLineDash([5, 5]); g.strokeRect(.5, y0 + .5, LINE * k - 1, fh - 1); g.setLineDash([]);
    g.fillStyle = '#5A5545'; g.font = '600 24px system-ui, sans-serif';
    if (!fly.shots.length) { g.fillText(T('No pictures yet. The dotted box is the ground you must cover.', 'Todavía no hay imágenes. El cuadro punteado es el terreno que debes cubrir.'), 16, y0 + fh / 2 + 6); return; }
    var j = fly.joined;
    fly.shots.forEach(function (c, i) {
      var x = (c - FR_ALONG / 2) * k, w = FR_ALONG * k, y = y0 + (1 - j) * (i % 2 ? 16 : -16), sw = Math.min(FR_ALONG / MPP, worldImg.width - (c - FR_ALONG / 2) / MPP);
      g.save(); g.shadowColor = 'rgba(0,0,0,' + (.35 * (1 - j)).toFixed(2) + ')'; g.shadowBlur = 6; g.shadowOffsetY = 2; g.fillStyle = '#fff'; g.fillRect(x, y, w, fh); g.restore();
      if (sw > 0) g.drawImage(worldImg, (c - FR_ALONG / 2) / MPP, 0, sw, worldImg.height, x, y, sw * MPP * k, fh);
      g.strokeStyle = 'rgba(255,255,255,' + (1 - .75 * j).toFixed(2) + ')'; g.lineWidth = 2; g.strokeRect(x + 1, y + 1, w - 2, fh - 2);
    });
    if (j >= 1) {                                                   /* joined: show any ground the strip missed */
      var p = plan(fly.t), gap = p.s - FR_ALONG;
      if (gap > 0) for (var q = 0; q < p.c.length - 1; q++) {
        var gx = (p.c[q] + FR_ALONG / 2) * k, gw = gap * k; g.save(); g.beginPath(); g.rect(gx, y0, gw, fh); g.clip();
        g.fillStyle = '#FBF3F0'; g.fillRect(gx, y0, gw, fh); g.strokeStyle = '#B1442F'; g.lineWidth = 1.5; for (var d = -fh; d < gw + fh; d += 9) { g.beginPath(); g.moveTo(gx + d, y0 + fh); g.lineTo(gx + d + fh, y0); g.stroke(); } g.restore();
        g.strokeStyle = '#B1442F'; g.lineWidth = 2; g.strokeRect(gx, y0, gw, fh);
      }
      g.fillStyle = '#1F2A33'; g.font = '700 22px system-ui, sans-serif';
      g.fillText(gap > 0 ? T('Joined. The striped parts are ground with no picture.', 'Unida. Las partes rayadas son terreno sin imagen.') : T('Joined into one mosaic.', 'Unida en un solo mosaico.'), 12, 24);
    }
  }
  function flyReport() {
    var rep = $('#fly-rep'), log = val('fly_log').split(';').filter(Boolean); if (!log.length) { rep.hidden = true; return; }
    var last = log[log.length - 1].split(','), t = +last[0], p = plan(t), pct = Math.round(p.ov * 100), gap = Math.round(p.s - FR_ALONG);
    var noGap = p.ov >= 0, d3 = pct >= 55 && pct <= 70, many = pct > 70, thin = noGap && pct < 10;
    var rows = [[noGap, T('No gaps. The strip can be joined into a map.', 'Sin huecos. La tira se puede unir en un mapa.'), T('Gaps. Each one is about ' + gap + ' meters of ground with no picture.', 'Huecos. Cada uno es de unos ' + gap + ' metros de terreno sin imagen.')],
      [d3 || many, T('Enough overlap for 3D pairs.', 'Traslape suficiente para pares en 3D.'), T('Not enough overlap for 3D pairs. They need about 60 percent.', 'No hay traslape suficiente para pares en 3D. Necesitan cerca de 60 por ciento.')]];
    var say = !noGap ? T('The plane moved farther than one picture covers before the next picture was taken. Wait fewer seconds.', 'El avión avanzó más de lo que cubre una imagen antes de tomar la siguiente. Espera menos segundos.') :
      thin ? T('The edges only just meet. A small change in speed would leave a gap. Ives gives 20 percent as the usual overlap for a map.', 'Los bordes apenas se tocan. Un pequeño cambio de velocidad dejaría un hueco. Ives da 20 por ciento como el traslape usual para un mapa.') :
      many ? T('This works, but it uses many plates. Ives wrote that the observer should not be wasteful of plates. Each one weighed three quarters of a pound or more.', 'Esto funciona, pero usa muchas placas. Ives escribió que el observador no debía desperdiciar placas. Cada una pesaba tres cuartos de libra o más.') :
      d3 ? T('This strip can be joined into a map, and each pair of pictures next to each other can be viewed in 3D.', 'Esta tira se puede unir en un mapa, y cada par de imágenes vecinas se puede ver en 3D.') :
      T('Good for a plain map. For 3D, each picture must share more than half its ground with the next one.', 'Sirve para un mapa sencillo. Para 3D, cada imagen debe compartir más de la mitad de su terreno con la siguiente.');
    rep.innerHTML = '<h3>' + T('Flight ', 'Vuelo ') + log.length + '</h3><p>' + T('One picture every ' + t + ' seconds. Pictures taken: ' + p.c.length + '. ', 'Una imagen cada ' + t + ' segundos. Imágenes tomadas: ' + p.c.length + '. ') +
      (noGap ? T('Overlap: ' + pct + ' percent.', 'Traslape: ' + pct + ' por ciento.') : T('Overlap: none.', 'Traslape: ninguno.')) + '</p><ul>' +
      rows.map(function (r) { return '<li class="' + (r[0] ? 'y' : 'n') + '"><b>' + (r[0] ? '✓' : '✗') + '</b> ' + (r[0] ? r[1] : r[2]) + '</li>'; }).join('') + '</ul><p class="rep-say">' + say + '</p>';
    rep.hidden = false;
  }
  function stopFly() { if (fly.raf) cancelAnimationFrame(fly.raf); fly.raf = 0; if (fly.busy) { fly.busy = false; var b = $('#fly-go'); if (b) b.disabled = false; } }
  function flyRun() {
    if (!world || fly.busy) return;
    var t = +$('#fly-t').value, p = plan(t), go = $('#fly-go'), join = $('#fly-join'), hud = $('#fly-hud'), msg = $('#fly-msg');
    fly.t = t; fly.shots = []; fly.joined = 0; fly.busy = true; fly.done = false; fly.lastShot = 0; go.disabled = true; join.disabled = true; msg.textContent = ''; $('#fly-rep').hidden = true;
    var x0 = FR_ALONG / 2 - 150, x1 = p.c[p.c.length - 1] + 150, dur = REDUCE ? 1 : 9000, start = 0, next = 0, flashAt = -1e9;
    function end() {
      fly.busy = false; fly.done = true; fly.raf = 0; fly.shots = p.c.slice(); fly.x = Math.min(x1, LAND.WM - 200); go.disabled = false; join.disabled = false; drawFly(); drawStrip();
      var log = val('fly_log').split(';').filter(Boolean); log.push(t + ',' + Math.round(p.ov * 100)); setField('fly_log', log.slice(-8).join(';'));
      hud.textContent = T('Flight done. ' + p.c.length + ' pictures. Now join the strip.', 'Vuelo terminado. ' + p.c.length + ' imágenes. Ahora une la tira.'); flyReport();
    }
    if (REDUCE) { end(); return; }
    function frame(now) {
      if (!start) start = now; var f = Math.min(1, (now - start) / dur); fly.x = x0 + (x1 - x0) * f;
      while (next < p.c.length && fly.x >= p.c[next]) { fly.shots.push(p.c[next]); fly.lastShot = p.c[next]; flashAt = now; next++; drawStrip(); }
      drawFly(Math.max(0, 1 - (now - flashAt) / 260));
      hud.textContent = T('Time in the air: ', 'Tiempo en el aire: ') + Math.round(Math.max(0, fly.x - FR_ALONG / 2) / SPEED) + ' s · ' + T('Pictures: ', 'Imágenes: ') + fly.shots.length;
      if (f < 1) fly.raf = requestAnimationFrame(frame); else end();
    }
    fly.raf = requestAnimationFrame(frame);
  }
  function flyJoin() {
    if (!fly.done) return; var start = 0, msg = $('#fly-msg');
    function fin() { fly.joined = 1; drawStrip(); msg.textContent = plan(fly.t).ov >= 0 ? T('The prints are joined. Read the report.', 'Las copias están unidas. Lee el informe.') : T('The prints do not meet. Read the report.', 'Las copias no se tocan. Lee el informe.'); }
    if (REDUCE) { fin(); return; }
    (function step(now) { if (!start) start = now || performance.now(); var f = Math.min(1, ((now || start) - start) / 700); fly.joined = f; drawStrip(); if (f < 1) requestAnimationFrame(step); else fin(); })();
  }
  $('#fly-go').addEventListener('click', flyRun);
  $('#fly-join').addEventListener('click', flyJoin);
  $('#fly-t').addEventListener('input', flyLabel);

  /* =====================================================================
     Station 4. Two overlapping pictures, slid together, then rocked.
     ===================================================================== */
  var PA = Math.round(1576 / MPP), FW = 640, SHIFT = 256, pairSrc = null, pairA = null, pairB = null, wig = 0, PMAX = .2;
  var ST_LABS = [[2380, 300, T('Ridge', 'Loma')], [2062, 455, T('Trench line', 'Línea de trincheras')], [2424, 150, T('Trees', 'Árboles')], [2312, 530, T('Farm roofs', 'Techos de una granja')]];
  function stereoOpen() {
    if (!LAND) return;
    if (!pairSrc) {
      setTimeout(function () {
        pairSrc = LAND.region(PA, FW + SHIFT, false); pairA = LAND.paint(pairSrc, 0, FW, -PMAX); pairB = LAND.paint(pairSrc, SHIFT, FW, PMAX);
        ready($('#st-pair')); ready($('#st-3d')); stLabels(); if (cur === 'stereo') { drawPair(); draw3d(); }
      }, 30);
    } else { drawPair(); draw3d(); }
  }
  function fit() { return +$('#st-fit').value / 100; }
  function drawPair() {
    var cv = $('#st-pair'); if (!cv || !pairA) return; var g = cv.getContext('2d'), W = cv.width, H = cv.height, f = fit(), bx = 680 + (SHIFT - 680) * f, total = bx + FW, ox = (W - total) / 2;
    g.fillStyle = '#EFEBDD'; g.fillRect(0, 0, W, H);
    g.drawImage(pairA, ox, 0); g.globalAlpha = f > .02 ? .62 : 1; g.drawImage(pairB, ox + bx, 0); g.globalAlpha = 1;
    g.lineWidth = 3; g.strokeStyle = '#fff'; g.strokeRect(ox + 1.5, 1.5, FW - 3, H - 3); g.strokeRect(ox + bx + 1.5, 1.5, FW - 3, H - 3);
    g.font = '700 20px system-ui, sans-serif';
    [[ox + 10, T('Picture 1', 'Imagen 1')], [ox + bx + FW - 10, T('Picture 2', 'Imagen 2')]].forEach(function (l, i) { var tw = g.measureText(l[1]).width + 16, x = i ? l[0] - tw : l[0]; g.fillStyle = '#1F2A33'; g.fillRect(x, 10, tw, 30); g.fillStyle = '#fff'; g.fillText(l[1], x + 8, 32); });
    if (f >= .97) { g.strokeStyle = '#F2C14E'; g.lineWidth = 5; g.strokeRect(ox + SHIFT + 2.5, 2.5, FW - SHIFT - 5, H - 5); }
  }
  function draw3d() {
    var cv = $('#st-3d'); if (!cv || !pairSrc) return; var g = cv.getContext('2d'), on = fit() >= .97, p = on ? +$('#st-rock').value / 100 * PMAX : 0;
    g.drawImage(LAND.paint(pairSrc, SHIFT, FW - SHIFT, p), 0, 0);
    if (!on) { g.fillStyle = 'rgba(239,235,221,.82)'; g.fillRect(0, 0, cv.width, cv.height); g.fillStyle = '#1F2A33'; g.font = '600 19px system-ui, sans-serif'; wrap(g, T('Finish step 1 first. Slide the two pictures together.', 'Termina primero el paso 1. Desliza las dos imágenes hasta juntarlas.'), 24, 210, cv.width - 48, 26); }
  }
  function wrap(g, text, x, y, w, lh) { var words = text.split(' '), line = ''; words.forEach(function (wd) { var t = line ? line + ' ' + wd : wd; if (g.measureText(t).width > w && line) { g.fillText(line, x, y); y += lh; line = wd; } else line = t; }); if (line) g.fillText(line, x, y); }
  function stLabels() {
    var box = $('#st-labs'); box.innerHTML = ST_LABS.map(function (l) { var x = (l[0] / MPP - PA - SHIFT) / (FW - SHIFT) * 100, y = l[1] / LAND.HM * 100; return '<span style="left:' + x.toFixed(1) + '%;top:' + y.toFixed(1) + '%">' + esc(l[2]) + '</span>'; }).join('');
  }
  function stState() {
    var on = fit() >= .97, msg = $('#st-msg');
    $('#st-rock').disabled = !on; $('#st-wig').disabled = !on; $('#st-lab').disabled = !on;
    msg.textContent = on ? T('The ground matches. The yellow box is the part both pictures show. Go to step 2.', 'El terreno coincide. El cuadro amarillo es la parte que muestran las dos imágenes. Pasa al paso 2.') : fit() > 0 ? T('Keep sliding until the trench lines sit on top of each other.', 'Sigue deslizando hasta que las líneas de trincheras queden una encima de la otra.') : '';
    if (!on) { stopWig(); }
  }
  function stopWig() { if (wig) { cancelAnimationFrame(wig); wig = 0; } var b = $('#st-wig'); if (b) b.setAttribute('aria-pressed', 'false'); }
  function startWig() {
    var b = $('#st-wig'), rk = $('#st-rock'), t0 = 0; b.setAttribute('aria-pressed', 'true');
    (function step(now) { if (!t0) t0 = now || 0; var ph = ((now || 0) - t0) / (REDUCE ? 2400 : 900); rk.value = Math.round(100 * (REDUCE ? (Math.floor(ph) % 2 ? 1 : -1) : Math.sin(ph * 6.2832))); draw3d(); wig = requestAnimationFrame(step); })();
  }
  $('#st-fit').addEventListener('input', function () { drawPair(); stState(); draw3d(); });
  $('#st-rock').addEventListener('input', function () { stopWig(); draw3d(); });
  $('#st-wig').addEventListener('click', function () { if (wig) stopWig(); else startWig(); });
  $('#st-lab').addEventListener('click', function () { var on = this.getAttribute('aria-pressed') !== 'true'; this.setAttribute('aria-pressed', on ? 'true' : 'false'); $('#st-labs').hidden = !on; });

  /* =====================================================================
     Station 5. The interpreter's table: last week, today, a grid, three marks.
     ===================================================================== */
  var RX = Math.round(2440 / MPP), RW = 640, rd = { now: null, old: null, week: 'new', sq: '' }, CELL = 160;
  function readOpen() {
    if (!LAND) return;
    if (!rd.now) { setTimeout(function () { rd.now = LAND.region(RX, RW, false); rd.old = LAND.region(RX, RW, true); ready($('#rd-photo')); if (cur === 'read') drawRead(); }, 30); }
    else drawRead();
  }
  function sqRect(q) { var c = COLS.indexOf(q[0]), r = +q[1] - 1; return [c * CELL, r * CELL]; }
  function sqOf(m) { return COLS[Math.floor((m[0] / MPP - RX) / CELL)] + (Math.floor(m[1] / MPP / CELL) + 1); }
  function drawRead() {
    var cv = $('#rd-photo'); if (!cv || !rd.now) return; var g = cv.getContext('2d'), src = rd.week === 'new' ? rd.now : rd.old, p = +$('#rd-rock').value / 100 * PMAX, img = LAND.paint(src, 0, RW, p);
    g.drawImage(img, 0, 0);
    g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.5; var i;
    for (i = 1; i < 4; i++) { g.beginPath(); g.moveTo(i * CELL, 0); g.lineTo(i * CELL, 480); g.stroke(); }
    for (i = 1; i < 3; i++) { g.beginPath(); g.moveTo(0, i * CELL); g.lineTo(640, i * CELL); g.stroke(); }
    g.font = '700 17px system-ui, sans-serif';
    SQ.forEach(function (q) { var r = sqRect(q); g.fillStyle = 'rgba(31,42,51,.82)'; g.fillRect(r[0] + 4, r[1] + 4, 34, 24); g.fillStyle = '#fff'; g.fillText(q, r[0] + 9, r[1] + 22); });
    if (rd.sq) { var s = sqRect(rd.sq); g.strokeStyle = '#F2C14E'; g.lineWidth = 5; g.strokeRect(s[0] + 2.5, s[1] + 2.5, CELL - 5, CELL - 5); }
    if (val('chk_marks') === '1' && rd.week === 'new') {                       /* after checking: show where the three things are */
      [['track', [2792, 520]], ['cover', LAND.marks.cover], ['dummy', LAND.marks.dummy]].forEach(function (a) {
        var x = a[1][0] / MPP - RX, y = a[1][1] / MPP; g.strokeStyle = '#F2C14E'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, a[0] === 'dummy' ? 34 : 20, 0, 7); g.stroke();
        g.fillStyle = '#F2C14E'; g.beginPath(); g.arc(x + (a[0] === 'dummy' ? 40 : 28), y - 20, 13, 0, 7); g.fill(); g.fillStyle = '#1F2A33'; g.font = '700 16px system-ui, sans-serif'; g.fillText(String(MKN[a[0]]), x + (a[0] === 'dummy' ? 35 : 23), y - 14);
      });
    }
    var z = $('#rd-zoom'), zg = z.getContext('2d');
    var zq = rd.sq || 'A1', s2 = sqRect(zq); zg.imageSmoothingEnabled = true; zg.drawImage(img, s2[0], s2[1], CELL, CELL, 0, 0, 480, 480);
    $('#rd-zh').textContent = T('Square ', 'Cuadro ') + zq + ' · ' + (rd.week === 'new' ? T('today', 'hoy') : T('last week', 'la semana pasada')) + (rd.sq ? '' : T('. Tap a square to look closer.', '. Toca un cuadro para mirarlo de cerca.'));
  }
  function pickSq(q) { rd.sq = q; drawRead(); }
  $('#rd-photo').addEventListener('click', function (e) {
    var r = this.getBoundingClientRect(), c = Math.min(3, Math.max(0, Math.floor((e.clientX - r.left) / r.width * 4))), w = Math.min(2, Math.max(0, Math.floor((e.clientY - r.top) / r.height * 3)));
    pickSq(COLS[c] + (w + 1));
  });
  $('#rd-photo').addEventListener('keydown', function (e) {
    var k = e.key, i = rd.sq ? SQ.indexOf(rd.sq) : -1, c = i < 0 ? 0 : i % 4, r = i < 0 ? 0 : (i / 4) | 0;
    if (k === 'ArrowRight') c = Math.min(3, c + 1); else if (k === 'ArrowLeft') c = Math.max(0, c - 1); else if (k === 'ArrowDown') r = Math.min(2, r + 1); else if (k === 'ArrowUp') r = Math.max(0, r - 1); else return;
    e.preventDefault(); pickSq(COLS[c] + (r + 1));
  });
  $('#rd-rock').addEventListener('input', drawRead);
  function marksState() {
    var done = val('chk_marks') === '1', res = { right: 0, done: 0 }, s = ST[4];
    s.marks.forEach(function (m) {
      var row = $('[data-mk="' + m.k + '"]', root), sel = $('select', row), why = $('.why', row), ok = ANS[m.k].indexOf(sel.value) >= 0;
      row.classList.remove('right', 'wrong'); sel.disabled = done; $('button', row).disabled = done;
      if (done) { res.done++; if (ok) res.right++; row.classList.add(ok ? 'right' : 'wrong'); why.textContent = (ok ? '✓ ' : '✗ ') + (ok ? m.ok : m.no + ' ' + T('It is in square ', 'Está en el cuadro ') + ANS[m.k][0] + '.'); why.hidden = false; }
      else why.hidden = true;
    });
    var btn = $('[data-chk-marks]', root), mark = $('#mk-mark'), all = $('#mk-why');
    btn.hidden = done; all.hidden = !done; if (done) { all.textContent = s.marksWhy; mark.textContent = res.right + T(' of 3 right', ' de 3 correctas'); mark.className = 'mark ' + (res.right === 3 ? 'ok' : 'no'); } else if (mark.className !== 'mark no') { mark.textContent = ''; mark.className = 'mark'; }
    return res;
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-week]');
    if (b) { rd.week = b.dataset.week; $$('[data-week]', root).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); drawRead(); return; }
    b = e.target.closest('[data-use]');
    if (b) { var mk = $('#mk-mark'); if (!rd.sq) { mk.textContent = T('Tap a square on the photograph first.', 'Primero toca un cuadro de la fotografía.'); mk.className = 'mark no'; return; } mk.textContent = ''; mk.className = 'mark'; setFieldEl($('#mk-' + b.dataset.use), rd.sq); return; }
    if (e.target.closest('[data-chk-marks]')) {
      var m = $('#mk-mark');
      if (ST[4].marks.some(function (x) { return !val('mk_' + x.k); })) { m.textContent = T('Choose a square for all three first.', 'Primero elige un cuadro para las tres.'); m.className = 'mark no'; return; }
      m.className = 'mark'; setField('chk_marks', '1'); rd.week = 'new'; $$('[data-week]', root).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.week === 'new' ? 'true' : 'false'); }); prog(); drawRead();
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
  var SORT = EN.stations[5].sort;
  function sortState() {
    var fs = $('#sortq'), done = form.elements.chk_sort.value === '1', mark = $('.mark', fs), why = $('.why', fs), btn = $('[data-chk-sort]', fs), right = 0, all = true;
    $$('.so-row', fs).forEach(function (row, i) {
      var pick = row.querySelector('input:checked'); row.classList.remove('right', 'wrong'); if (!pick) { all = false; return; }
      if (done) { var ok = +pick.value === SORT[i].c; row.classList.add(ok ? 'right' : 'wrong'); if (ok) right++; }
    });
    $$('input[type=radio]', fs).forEach(function (r) { r.disabled = done && all; });
    if (!done || !all) { btn.hidden = false; why.hidden = true; fs.classList.remove('done'); if (!done) { mark.textContent = ''; mark.className = 'mark'; } return null; }
    btn.hidden = true; fs.classList.add('done'); var ok2 = right === SORT.length;
    mark.textContent = ok2 ? T('✓ All six are right', '✓ Las seis están bien') : '✗ ' + right + T(' of 6 are in the right place. The marked rows belong under the other heading.', ' de 6 están en su lugar. Las filas marcadas van bajo el otro título.'); mark.className = 'mark ' + (ok2 ? 'ok' : 'no');
    why.textContent = ST[5].sortWhy; why.hidden = false; return ok2;
  }
  function tally() {
    var res = { right: 0, done: 0, by: {} };
    function add(id, ok) { var b = res.by[id] || (res.by[id] = [0, 0, 0]); b[2]++; if (ok !== null) { b[1]++; res.done++; if (ok) { b[0]++; res.right++; } } }
    $$('.mcq', root).forEach(function (fs) { add(ST[+fs.dataset.s].id, mcState(fs)); });
    var mk = marksState(), done = val('chk_marks') === '1';
    ST[4].marks.forEach(function (m) { add('read', done ? ANS[m.k].indexOf(val('mk_' + m.k)) >= 0 : null); });
    add('source', sortState());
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
  });
  form.addEventListener('change', function (e) { var fs = e.target.closest && e.target.closest('.mcq,.sortq'); if (fs && !fs.classList.contains('done')) fs.querySelector('.mark').textContent = ''; });

  /* ---------- result code: the same recipe the hub's graded assignments use (assets/assign.js) ---------- */
  var SALT = 'sds-u4-quiz|', PREFIX = 'DDCS';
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
    var wn = 0, mkDone = val('chk_marks') === '1';
    ST.forEach(function (s, si) {
      h += '<h2>' + (si + 1) + '. ' + esc(s.h) + '</h2>';
      if (si === 2) { var log = val('fly_log').split(';').filter(Boolean); h += '<p class="pr-a">' + (log.length ? T('Flights: ', 'Vuelos: ') + log.map(function (x) { var a = x.split(','); return a[0] + ' s → ' + (+a[1] < 0 ? T('gaps', 'huecos') : a[1] + '%'); }).join(' · ') : T('No flights yet.', 'Todavía no hay vuelos.')) + '</p>'; }
      if (si === 4) s.marks.forEach(function (m) { var v = val('mk_' + m.k); h += '<p class="pr-q">' + MKN[m.k] + '. ' + esc(m.label) + '</p><p class="pr-a">' + (v ? T('Square ', 'Cuadro ') + esc(v) + (mkDone ? (ANS[m.k].indexOf(v) >= 0 ? ' ✓' : ' ✗') : T(' (not checked)', ' (sin revisar)')) : '—') + '</p>'; });
      s.mc.forEach(function (m, qi) {
        var pick = form.querySelector('input[name="mc_' + si + '_' + qi + '"]:checked'), done = val('chk_' + si + '_' + qi) === '1';
        h += '<p class="pr-q">' + MCN['mc_' + si + '_' + qi] + '. ' + esc(m.q) + '</p><p class="pr-a">' + (pick ? L[+pick.value] + '. ' + esc(m.o[+pick.value]) + (done ? (+pick.value === EN.stations[si].mc[qi].a ? ' ✓' : ' ✗') : T(' (not checked)', ' (sin revisar)')) : '—') + '</p>';
      });
      if (si === 5) { h += '<p class="pr-q">' + SORTN + '. ' + esc(s.sortH) + '</p>' + s.sort.map(function (it, i) { var p = form.querySelector('input[name="so_' + i + '"]:checked'); return '<p class="pr-a">' + esc(it.t) + ' → ' + (p ? esc(s.sortCols[+p.value]) : '—') + '</p>'; }).join(''); }
      s.wq.forEach(function (w, i) { wn++; h += '<p class="pr-q">W' + wn + '. ' + esc(w.q) + '</p><p class="pr-a pr-w">' + esc(val('w_' + si + '_' + i)) + '</p>'; });
    });
    h += '<p class="pr-f">© 2026 ShadowDog Digital Studios. All Rights Reserved.</p>';
    $('#cs-print').innerHTML = h;
  }
  $('#fn-print').addEventListener('click', function () { buildPrint(); window.print(); });
  window.addEventListener('beforeprint', buildPrint);

  /* ---------- saved work comes back (the hub's autosave fires "restored") ---------- */
  function restored() { flyReport(); prog(); if (cur === 'finish') score(); if (cur === 'read') drawRead(); $('#fn-code').hidden = true; lastCode = ''; }
  form.addEventListener('restored', restored);
  form.addEventListener('reset', function () {
    $$('input[type=hidden]', form).forEach(function (h) { h.value = ''; });
    fly.shots = []; fly.done = false; fly.joined = 0; $('#fly-join').disabled = true; $('#fly-msg').textContent = ''; $('#mk-mark').className = 'mark'; $('#mk-mark').textContent = '';
    setTimeout(function () { restored(); if (world) { drawFly(); drawStrip(); } }, 0);
  });
  /* ---------- narration: one recording per group of reading blocks; words light up as they are spoken.
     Recorded English only. Spanish keeps the hub's device-voice Read aloud unless Spanish recordings
     (audio/u4_sky_NN_es.mp3 and "es" timings in audio/narr.json) are added later.
     audio/narr.json: "groups" lists the data-nw blocks each clip reads, in reading order.
     Shares the hub's saved choices: sds_auto_narr and sds_read_rate. ---------- */
  var NR = (function () {
    var TM = null, GR = [], GM = {}, au = new Audio(), q = [], qi = -1, mode = '', armed = false, follow = true, toks = [], tms = [], wi = -1, gap = 0, loaded = false;
    var HL = !!(window.CSS && CSS.highlights && window.Highlight), syn = window.speechSynthesis;
    au.preload = 'auto';
    function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
    function autoOn() { return ls('sds_auto_narr') !== 'off'; }
    function rate() { return parseFloat(ls('sds_read_rate') || '1') || 1; }
    function has(c) { return !!(TM && TM[c] && GM[c]); }
    function file(c) { return 'audio/u4_sky_' + c + (ES ? '_es' : '') + '.mp3'; }
    function els(c) { var out = []; (GM[c] || []).forEach(function (n) { $$('[data-nw="' + n + '"]', root).forEach(function (e) { out.push(e); }); }); return out; }
    function shown(el) { return !!(el && el.getClientRects().length); }
    /* the clips of the station that is open now, in reading order */
    function clips() {
      var sec = $('.cs-sec.on', root), out = []; if (!sec) return out;
      GR.forEach(function (g) { var e = els(g[0])[0]; if (e && sec.contains(e) && has(g[0]) && shown(e)) out.push(g[0]); });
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
    function clr() { wi = -1; if (HL) CSS.highlights.delete('cs-narr'); $$('.nw-now', root).forEach(function (e) { e.classList.remove('nw-now'); }); }
    var bar = document.createElement('div');
    bar.className = 'read-bar cs-nb no-print'; bar.hidden = true; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', T('Narration controls', 'Controles de la narración'));
    bar.innerHTML = '<span class="rb-t">' + T('Narration', 'Narración') + '</span><button type="button" class="btn" data-n="pause"></button><button type="button" class="btn" data-n="stop">' + T('Stop', 'Parar') + '</button>' +
      '<label>' + T('Speed', 'Velocidad') + ' <select data-n="rate"><option value="0.8">' + T('Slow', 'Lenta') + '</option><option value="1">Normal</option><option value="1.2">' + T('Fast', 'Rápida') + '</option></select></label>';
    document.body.appendChild(bar);
    var autoB = document.createElement('button'); autoB.type = 'button'; autoB.className = 'btn cs-auto no-print'; autoB.hidden = true;
    function sync() {
      bar.hidden = !mode;
      $('[data-n="pause"]', bar).textContent = au.paused && mode ? T('Resume', 'Seguir') : T('Pause', 'Pausa');
      var sel = $('select', bar), r = String(rate()); if (sel.value !== r) sel.value = r; if (sel.selectedIndex < 0) sel.value = '1';
      autoB.textContent = autoOn() ? T('Auto narration: on', 'Narración automática: sí') : T('Auto narration: off', 'Narración automática: no');
      autoB.setAttribute('aria-pressed', autoOn() ? 'true' : 'false');
      var rb = document.querySelector('.tools-dock [data-act="read"]'); if (rb && TM) rb.setAttribute('aria-pressed', mode ? 'true' : 'false');
    }
    function stop() { armed = false; clearTimeout(gap); mode = ''; q = []; qi = -1; try { au.pause(); } catch (e) {} clr(); sync(); }
    function hubStop() { var b = document.querySelector('.read-bar:not(.cs-nb) [data-r="stop"]'); if (b && !b.closest('.read-bar').hidden) b.click(); }
    function tick() {
      if (mode !== 'rec') return;
      var t = au.currentTime + 0.04, k = -1;
      for (var j = 0; j < tms.length; j++) { if (tms[j] !== null && tms[j] <= t) k = j; else if (tms[j] !== null) break; }
      if (k !== wi && k >= 0 && toks.length === tms.length) {
        wi = k; var w = toks[k];
        if (!w.el.classList.contains('nw-now')) { $$('.nw-now', root).forEach(function (e) { e.classList.remove('nw-now'); }); w.el.classList.add('nw-now'); }
        var r = range(w);
        if (r) {
          if (HL) CSS.highlights.set('cs-narr', new Highlight(r));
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
    /* the dock's Read aloud button plays the recordings on this page when there are any */
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.tools-dock [data-act="read"]'); if (!b || !TM) return;
      if (mode || armed) { e.stopPropagation(); e.preventDefault(); stop(); return; }
      if (clips().length) { e.stopPropagation(); e.preventDefault(); start(null, false); }
    }, true);
    /* the student's own work: answers, the flight, the 3D pair, the interpreter's table */
    var WORK = '.mcq,.sortq,.mks,.steps,.cv,.task .st-b,.task input,.wq,.fn';
    /* held back by the browser until the first click or key press */
    ['pointerup', 'keyup'].forEach(function (ev) {
      document.addEventListener(ev, function (e) {
        if (!armed) return; var t = e.target;
        if (t.closest && t.closest('a,.read-bar,.tools-dock,.notes-panel,.langbar,input,textarea,select,button,' + WORK)) return;
        armed = false; if (autoOn()) start(null, true);
      });
    });
    /* stop when the student uses a control */
    document.addEventListener('pointerdown', function (e) { if ((mode || armed) && e.target.closest && e.target.closest(WORK)) stop(); }, true);
    document.addEventListener('focusin', function (e) { if ((mode || armed) && e.target.matches && e.target.matches('input,textarea,select') && !e.target.closest('.read-bar')) stop(); });
    document.addEventListener('keydown', function (e) { if ((mode || armed) && e.target.closest && e.target.closest('canvas,' + WORK)) stop(); });
    form.addEventListener('input', function () { if (mode || armed) stop(); });
    ['wheel', 'touchmove'].forEach(function (ev) { window.addEventListener(ev, function () { follow = false; }, { passive: true }); });
    document.addEventListener('sds:slide', open);
    document.addEventListener('sds:readstart', stop);
    window.addEventListener('pagehide', stop);
    function ready() {
      if (!TM) return; loaded = true;
      autoB.hidden = false; var dk = document.querySelector('.tools-dock'), rb = dk && dk.querySelector('[data-act="read"]');
      if (dk) dk.insertBefore(autoB, rb ? rb.nextSibling : dk.firstChild); else { autoB.classList.add('fixed'); document.body.appendChild(autoB); }
      sync();
      if (!document.documentElement.classList.contains('locked')) open();
      else { var mo = new MutationObserver(function () { if (!document.documentElement.classList.contains('locked')) { mo.disconnect(); open(); } }); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] }); }
    }
    function boot() {
      if (!window.fetch) return;
      fetch('audio/narr.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        var t = j && j[LANG]; if (!t || !Object.keys(t).length || !j.groups) return;
        GR = j.groups; GR.forEach(function (g) { GM[g[0]] = g[1]; }); TM = t; ready();
      }).catch(function () {});
    }
    if (document.readyState === 'complete') setTimeout(boot, 0); else window.addEventListener('load', function () { setTimeout(boot, 0); });
    return { au: au, clips: clips, words: words, start: start, stop: stop, st: function () { return { mode: mode, armed: armed, clip: mode || armed ? q[qi] : '', q: q.slice(), wi: wi, n: toks.length, t: tms.length, loaded: loaded, paused: au.paused, word: wi >= 0 && toks[wi] ? String(range(toks[wi])) : '' }; }, tm: function () { return TM; } };
  })();
  prog(); flyLabel();
  go(location.hash.slice(1) || 'cover');
  window.SKY_APP = { go: go, narr: NR };
})();
