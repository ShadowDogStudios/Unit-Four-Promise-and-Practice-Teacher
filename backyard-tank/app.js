/* The War in a Backyard Tank. Unit 4 deep dive (Chapter 1, next to yellow journalism).
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var S = window.TANK, root = document.getElementById('bt');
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
  var PAPER = '../assignments/paper/u4_backyard_tank_paper' + (ES ? '-es' : '');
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
    return '<nav class="bt-pg no-print" aria-label="' + T('Move between stations', 'Ir a otra estación') + '">' +
      (p ? '<a class="btn" href="#' + p[0] + '">' + T('Back: ', 'Atrás: ') + esc(p[1]) + '</a>' : '<span></span>') +
      (n ? '<a class="btn primary" href="#' + n[0] + '">' + T('Next: ', 'Sigue: ') + esc(n[1]) + '</a>' : '') + '</nav>';
  }
  function written(name, n, w) {
    var id = 'f_' + name;
    return '<div class="wq"><p class="wq-q"><label for="' + id + '"><span class="bt-qn">' + n + '</span> ' + esc(w.q) + '</label></p>' +
      '<p class="wq-s">' + T('Sentence starter: ', 'Para empezar: ') + w.s.map(function (x) { return '<i>' + esc(x) + '</i>'; }).join(' ') + '</p>' +
      '<textarea id="' + id + '" name="' + name + '" rows="4" placeholder="' + esc(w.s.join(' ')) + '"></textarea></div>';
  }
  var wqN = 0, mcN = 0;
  function mcBlock(si) {
    var s = ST[si], e = EN.stations[si]; if (!s.mc.length) return '';
    return s.mc.map(function (m, qi) {
      var nm = 'mc_' + si + '_' + qi; mcN++;
      return '<fieldset class="mcq" data-s="' + si + '" data-q="' + qi + '" aria-labelledby="q-' + nm + '"><p class="mq" id="q-' + nm + '"><span class="bt-qn">' + mcN + '</span> ' + esc(m.q) + '</p>' +
        m.o.map(function (o, oi) { return '<label class="opt"><input type="radio" name="' + nm + '" value="' + oi + '"> <b class="ol">' + L[oi] + '</b> <span class="ot">' + esc(o) + '</span></label>'; }).join('') +
        '<input type="hidden" name="chk_' + si + '_' + qi + '" value="">' +
        '<div class="mc-act"><button type="button" class="btn" data-chk>' + T('Check my answer', 'Revisar mi respuesta') + '</button><span class="mark" aria-live="polite"></span></div><p class="why" hidden></p></fieldset>';
    }).join('');
  }
  function checks(si, extra) {
    var mc = mcBlock(si); if (!mc && !extra) return '';
    if (si === 6) mcN++;   /* number 10 is the sort */
    return '<section class="chk" aria-labelledby="ck-' + si + '"><h3 id="ck-' + si + '">' + T('Check yourself', 'Compruébalo') + '</h3><p class="chk-d">' + T('Choose one answer, then press Check. You get one try on each question.', 'Elige una respuesta y luego presiona Revisar. Tienes un intento en cada pregunta.') + '</p>' + mc + (extra || '') + '</section>';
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
    return '<header class="bt-hd"><p class="bt-part">' + T('Station ', 'Estación ') + (si + 1) + T(' of ', ' de ') + N + '</p><h2 id="h-' + s.id + '"' + nw() + '>' + esc(s.h) + '</h2><p class="bt-dq"' + nw() + '>' + esc(s.dq) + '</p></header>';
  }
  function open(si, cls) { var s = ST[si]; return '<section class="slide bt-sec ' + (cls || '') + '" id="s-' + s.id + '" data-sec="' + s.id + '" aria-labelledby="h-' + s.id + '">' + head(si); }
  function close(si) { return sources(si) + checks(si, EXTRA[si]) + writes(si) + pager(si + 1) + '</section>'; }
  var EXTRA = {};

  /* ---------- cover ---------- */
  function cover() {
    var c = nw();
    return '<section class="slide bt-sec bt-cover" id="s-cover" data-sec="cover" aria-labelledby="cv-h">' +
      '<div class="cv-grid"><div class="cv-txt"><p class="cv-kick">' + T('Unit 4 deep dive · Chapter 1', 'Unidad 4, a fondo · Capítulo 1') + '</p>' +
      '<h1 id="cv-h"' + c + '>' + esc(C.title) + '</h1><p class="cv-deck"' + c + '>' + esc(C.deck) + '</p>' +
      '<div data-hl="bt-cover"><p class="cv-lede"' + c + '>' + esc(C.opening) + '</p></div>' +
      '<div class="cv-q"><p class="cv-ql">' + T('The question', 'La pregunta') + '</p><p class="cv-qq"' + c + '>' + esc(C.question) + '</p></div>' +
      '<p class="cv-skill"><b>' + esc(C.skill) + '.</b> ' + esc(C.skillNote) + '</p>' +
      '<p class="cv-go no-print"><a class="btn primary" href="#' + ST[0].id + '">' + esc(C.start) + '</a></p>' +
      '<p class="cv-links no-print"><a href="../index.html#deepdives">' + T('Back to Unit 4', 'Volver a la Unidad 4') + '</a>' +
      '<span data-no-tr>' + T('Paper copy: ', 'Copia en papel: ') + '<a href="' + PAPER + '.pdf" target="_blank" rel="noopener">PDF</a> · <a href="' + PAPER + '.docx" download>Word</a></span></p></div>' +
      fig('cover', 'cv-fig') + '</div></section>';
  }

  /* ---------- the 3D stage (one canvas, shared by stations 3 and 4, built when first opened) ---------- */
  function stageSlot(k) { return '<div class="st3-slot" data-slot="' + k + '"></div>'; }
  var stage = document.createElement('div'); stage.className = 'st3';
  stage.innerHTML = '<div class="st3-view"><canvas tabindex="0" aria-label="' + T('3D model of the yard. Drag, or use the arrow keys, to turn it.', 'Modelo 3D del patio. Arrastra, o usa las teclas de flecha, para girarlo.') + '"></canvas><div class="st3-labs" aria-hidden="true"></div>' +
    '<div class="st3-film" aria-hidden="true"></div><p class="st3-rec">' + T('REC', 'GRABANDO') + '</p>' +
    '<p class="st3-tag">' + REC + '</p><p class="st3-wait">' + T('Building the model …', 'Construyendo el modelo …') + '</p></div>' +
    '<p class="st3-no" hidden>' + T('This device cannot show the 3D model. You can still read the station, use the buttons and answer the questions.', 'Este dispositivo no puede mostrar el modelo 3D. Aún puedes leer la estación, usar los botones y contestar las preguntas.') + '</p>';

  function tankSec() {
    var si = 2, s = ST[si];
    return open(si, 'bt-tank') + '<div class="two"><div class="two-a">' + stageSlot('tank') +
      '<div class="st3-bar no-print" role="group" aria-label="' + T('Model controls', 'Controles del modelo') + '">' +
      '<button type="button" class="btn sm" data-3d="left" aria-label="' + T('Turn left', 'Girar a la izquierda') + '">↺</button><button type="button" class="btn sm" data-3d="right" aria-label="' + T('Turn right', 'Girar a la derecha') + '">↻</button>' +
      '<button type="button" class="btn sm" data-3d="in" aria-label="' + T('Closer', 'Más cerca') + '">+</button><button type="button" class="btn sm" data-3d="out" aria-label="' + T('Farther', 'Más lejos') + '">−</button>' +
      '<span class="st3-sz"><span>' + T('Tank size:', 'Tamaño del tanque:') + '</span><button type="button" class="btn sm" data-size="24" aria-pressed="true">18 × 24 ' + T('ft', 'pies') + '</button><button type="button" class="btn sm" data-size="14" aria-pressed="false">18 × 14 ' + T('ft', 'pies') + '</button></span></div>' +
      '<p class="guess">' + esc(C.guess) + '</p></div>' +
      '<div class="two-b" data-hl="bt-' + s.id + '">' + blocks(s) + dis(s) + '</div></div>' + close(si);
  }
  var POS = [T('Low, at the edge of the water', 'Abajo, al borde del agua'), T('High, on a stand behind the tank', 'Arriba, en una tarima detrás del tanque'), T('Off to one side', 'A un lado')];
  function filmSec() {
    var si = 3, s = ST[si];
    return open(si, 'bt-film') + '<div class="two"><div class="two-a">' + stageSlot('film') +
      '<div class="fl-view no-print" role="group" aria-label="' + T('What you are looking at', 'Lo que estás mirando') + '"><button type="button" class="btn sm" data-view="orbit" aria-pressed="true">' + T('See the whole yard', 'Ver todo el patio') + '</button><button type="button" class="btn sm" data-view="lens" aria-pressed="false">' + T('Look through the camera', 'Mirar por la cámara') + '</button></div>' +
      '<div class="fl-strip" id="fl-strip" hidden></div></div>' +
      '<div class="two-b"><div data-hl="bt-' + s.id + '">' + blocks(s) + '</div>' +
      '<ol class="fl-steps no-print">' +
      '<li><p class="fl-h"><b>1</b> ' + T('Place the camera', 'Coloca la cámara') + '</p><div class="fl-pos" role="group" aria-label="' + T('Camera spot', 'Lugar de la cámara') + '">' + POS.map(function (p, i) { return '<button type="button" class="btn sm" data-pos="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(p) + '</button>'; }).join('') + '</div></li>' +
      '<li><p class="fl-h"><b>2</b> <label for="fl-ship">' + T('Move the lead ship', 'Mueve el barco principal') + '</label></p><input type="range" id="fl-ship" min="0" max="100" value="30" step="1"></li>' +
      '<li><p class="fl-h"><b>3</b> ' + T('Make smoke and waves', 'Haz humo y olas') + '</p><div class="fl-pos"><button type="button" class="btn sm" data-fx="smoke">' + T('Puff of smoke', 'Soplo de humo') + '</button><button type="button" class="btn sm" data-fx="fan" aria-pressed="false">' + T('Fan for waves', 'Ventilador para olas') + '</button></div></li>' +
      '<li><p class="fl-h"><b>4</b> ' + T('Roll the camera', 'Echa a andar la cámara') + '</p><div class="fl-pos"><button type="button" class="btn primary" id="fl-roll">' + T('Roll the camera (8 seconds)', 'Filmar (8 segundos)') + '</button></div><p class="fl-msg" id="fl-msg" aria-live="polite"></p></li></ol>' +
      '<input type="hidden" name="film_pos" value=""><input type="hidden" name="film_takes" value="0"><input type="hidden" name="film_smoke" value="">' +
      '<div class="fl-rep" id="fl-rep" hidden></div></div></div>' + close(si);
  }

  /* ---------- station 6: the two advertisements ---------- */
  function sourceSec() {
    var si = 5, s = ST[si];
    var a = '<div class="src-a"><p class="src-l">' + esc(s.aLabel) + '</p><div data-hl="bt-src-a">' + '<div class="pn"><p' + nw() + '>' + esc(s.blocks[0].t) + '</p></div></div>' + fig('war', 'fg-ad') +
      '<details class="tr" open><summary>' + esc(s.aRead) + '</summary><div class="tr-b" data-no-tr>' + s.aText.map(function (t, i) { return '<p class="' + (i === 0 || i === 5 ? 'tr-h' : '') + '">' + esc(t) + '</p>'; }).join('') + (s.aNote ? '<p class="tr-n">' + esc(s.aNote) + '</p>' : '') + '</div></details>' +
      '<p class="src-more"' + nw() + '>' + esc(s.aMore) + '</p>' + fig('mat', 'fg-ad fg-mat') + '</div>';
    var b = '<div class="src-b"><p class="src-l">' + esc(s.bLabel) + '</p><div data-hl="bt-src-b"><div class="pn"><p' + nw() + '>' + esc(s.blocks[1].t) + '</p></div></div>' +
      '<div class="adb" data-no-tr role="group" aria-label="' + esc(s.bLabel) + '">' + s.bText.map(function (t, i) { return '<p class="adb-' + i + '">' + esc(t) + '</p>'; }).join('') + '</div><p class="adb-n">' + esc(s.bNote) + '</p>' +
      '<div class="src-help"><h3>' + esc(s.stepsH) + '</h3><ol>' + s.steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><h3>' + esc(s.wordsH) + '</h3><dl>' + s.words.map(function (w) { return '<dt>' + esc(w[0]) + '</dt><dd>' + esc(w[1]) + '</dd>'; }).join('') + '</dl></div>' +
      '<p class="hist"' + nw() + '>' + esc(s.hist) + '</p></div>';
    return open(si, 'bt-source') + '<div class="src-grid">' + a + b + '</div>' + close(si);
  }

  /* ---------- station 7: two cases, a sort ---------- */
  function newsSec() {
    var si = 6, s = ST[si], e = EN.stations[si];
    var cases = '<section class="cases" aria-labelledby="cs-h"><h3 id="cs-h">' + esc(s.casesH) + '</h3><div class="cases-2" data-hl="bt-cases">' + s.cases.map(function (c, i) { var k = nw(); return '<div class="case case-' + i + '"><h4' + k + '>' + esc(c.h) + '</h4><ul>' + c.p.map(function (p) { return '<li' + k + '>' + esc(p) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div></section>';
    var sort = '<fieldset class="sortq" id="sortq"><legend><span class="bt-qn">' + '10' + '</span> ' + esc(s.sortH) + '</legend><p class="chk-d">' + esc(s.sortD) + '</p><div class="so-head" aria-hidden="true"><span></span><b>' + esc(s.sortCols[0]) + '</b><b>' + esc(s.sortCols[1]) + '</b></div>' +
      s.sort.map(function (it, i) { return '<div class="so-row" role="radiogroup" aria-labelledby="so-t' + i + '"><p id="so-t' + i + '">' + esc(it.t) + '</p>' + [0, 1].map(function (c) { return '<label class="so-o"><input type="radio" name="so_' + i + '" value="' + c + '"><span>' + esc(s.sortCols[c]) + '</span></label>'; }).join('') + '</div>'; }).join('') +
      '<input type="hidden" name="chk_sort" value=""><div class="mc-act"><button type="button" class="btn" data-chk-sort>' + T('Check my sort', 'Revisar mi clasificación') + '</button><span class="mark" aria-live="polite"></span></div><p class="why" hidden></p></fieldset>';
    EXTRA[si] = sort;
    return open(si, 'bt-news') + '<div class="two"><div class="two-b" data-hl="bt-' + s.id + '">' + blocks(s) + '<p class="no-print"><a class="btn" href="../chapter1.html">' + esc(s.link) + '</a></p></div><div class="two-a">' + fig('yellow', 'fg-yellow') + '</div></div>' + cases + close(si);
  }
  function nextSec() {
    var si = 7, s = ST[si];
    EXTRA[si] = '<fieldset class="ordq" id="ordq"><legend><span class="bt-qn">12</span> ' + esc(s.orderH) + '</legend><p class="chk-d">' + esc(s.orderD) + '</p><ol class="ord" id="ord"></ol>' +
      '<input type="hidden" name="ord" value="' + EN.stations[si].orderStart.join(',') + '"><input type="hidden" name="chk_ord" value="">' +
      '<div class="mc-act"><button type="button" class="btn" data-chk-ord>' + T('Check my order', 'Revisar mi orden') + '</button><span class="mark" aria-live="polite"></span></div><p class="why" hidden></p></fieldset>';
    return open(si, 'bt-next') + '<div class="cols" data-hl="bt-' + s.id + '">' + blocks(s) + '</div>' + dis(s) + close(si);
  }
  function plainSec(si, cls) {
    var s = ST[si], f = s.fig ? fig(s.fig, 'fg-side', s.figNote) : '';
    return open(si, cls) + (f ? '<div class="two"><div class="two-b" data-hl="bt-' + s.id + '">' + blocks(s) + dis(s) + '</div><div class="two-a">' + f + '</div></div>' : '<div class="cols" data-hl="bt-' + s.id + '">' + blocks(s) + '</div>' + dis(s)) + close(si);
  }

  /* ---------- finish ---------- */
  function finish() {
    return '<section class="slide bt-sec bt-fin" id="s-finish" data-sec="finish" aria-labelledby="h-finish"><header class="bt-hd"><h2 id="h-finish">' + T('Finish and turn in', 'Termina y entrega') + '</h2></header>' +
      '<div class="fn"><div class="fn-score"><p class="fn-l">' + T('Check yourself: your score', 'Compruébalo: tu puntaje') + '</p><p class="fn-big" id="fn-big" aria-live="polite"></p><p class="fn-open" id="fn-open"></p><p class="fn-wr" id="fn-wr"></p></div>' +
      '<div class="fn-id"><div class="pk-id"><label>' + T('Name', 'Nombre') + ' <input name="name" autocomplete="name"></label><label>' + T('Period', 'Período') + ' <select name="period"><option value=""></option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<option>' + n + '</option>'; }).join('') + '</select></label></div>' +
      '<p class="no-print"><button type="button" class="btn primary" id="fn-code-b">' + T('Get my result code', 'Obtener mi código de resultado') + '</button> <span class="score" id="fn-msg" aria-live="polite"></span></p>' +
      '<div class="ti-result" id="fn-code" hidden></div>' +
      '<ol class="fn-steps no-print"><li>' + T('Press <strong>Get my result code</strong>.', 'Presiona <strong>Obtener mi código de resultado</strong>.') + '</li><li>' + T('Press <strong>Print my work / save as PDF</strong>. Choose <strong>Save to Google Drive</strong>.', 'Presiona <strong>Imprimir mi trabajo / guardar como PDF</strong>. Elige <strong>Guardar en Google Drive</strong>.') + '</li><li>' + T('In Google Classroom, add your PDF and copy in your result code. Then turn it in.', 'En Google Classroom, agrega tu PDF y copia tu código de resultado. Luego entrégalo.') + '</li></ol></div></div>' +
      '<div class="savebar no-print"><span data-save-status>' + T('Your answers save on this device as you type.', 'Tus respuestas se guardan en este dispositivo mientras escribes.') + '</span>' +
      '<div class="savebtns"><button type="button" class="btn" id="fn-print">' + T('Print my work / save as PDF', 'Imprimir mi trabajo / guardar como PDF') + '</button><button type="button" class="btn" data-work-act="download">' + T('Download my work', 'Descargar mi trabajo') + '</button><button type="button" class="btn" data-work-act="restore">' + T('Restore from file', 'Restaurar desde un archivo') + '</button><button type="button" class="btn" data-work-act="clear">' + T('Start over', 'Empezar de nuevo') + '</button></div>' +
      '<span class="paper-links" data-no-tr><span>' + T('Paper copy:', 'Copia en papel:') + '</span> <a class="btn" href="' + PAPER + '.pdf" download>PDF</a> <a class="btn" href="' + PAPER + '.docx" download>Word</a></span></div>' +
      '<nav class="bt-pg no-print"><a class="btn" href="#' + ST[N - 1].id + '">' + T('Back: ', 'Atrás: ') + esc(ST[N - 1].nav) + '</a><a class="btn primary" href="../index.html#deepdives">' + T('Back to Unit 4', 'Volver a la Unidad 4') + '</a></nav></section>';
  }

  /* ---------- assemble (stations in page order so question numbers run 1 to 12) ---------- */
  var stubs = '<nav class="bt-stubs no-print" aria-label="' + T('Stations of this deep dive', 'Estaciones de esta exploración') + '"><ol>' + SECS.map(function (s, i) {
    return '<li><a href="#' + s[0] + '" data-go="' + s[0] + '"><b>' + (i === 0 ? '★' : i === SECS.length - 1 ? '✓' : i) + '</b><span>' + esc(s[1]) + '</span><i data-prog="' + s[0] + '"></i></a></li>';
  }).join('') + '</ol></nav>';
  var body = cover() + plainSec(0, 'bt-wk') + plainSec(1, 'bt-nc') + tankSec() + filmSec() + plainSec(4, 'bt-show') + sourceSec() + newsSec() + nextSec() + finish();
  root.innerHTML = '<nav class="crumbs no-print" aria-label="' + T('Breadcrumb', 'Ruta') + '"><a href="../index.html">' + T('Unit 4', 'Unidad 4') + '</a><span aria-hidden="true">›</span><a href="../index.html#deepdives">' + T('Deep Dives', 'A fondo') + '</a><span aria-hidden="true">›</span><span>' + esc(C.title) + '</span></nav>' +
    '<form class="bt-form" data-work="u4-backyard-tank" autocomplete="off" novalidate>' + stubs + body + '<div id="bt-print" class="bt-print" aria-hidden="true"></div></form>';
  var form = $('form', root);

  /* ---------- moving between stations ---------- */
  var cur = null;
  function go(id, focus) {
    if (!SECS.some(function (s) { return s[0] === id; })) id = 'cover';
    if (cur === id) return; cur = id;
    $$('.bt-sec', root).forEach(function (s) { s.classList.toggle('on', s.dataset.sec === id); });
    $$('.bt-stubs a', root).forEach(function (a) { if (a.dataset.go === id) { a.setAttribute('aria-current', 'step'); try { a.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {} } else a.removeAttribute('aria-current'); });
    try { document.dispatchEvent(new CustomEvent('sds:slide')); } catch (e) {}
    stage3d(id);
    if (id === 'finish') score();
    if (focus) { window.scrollTo(0, Math.max(0, root.getBoundingClientRect().top + window.scrollY - 8)); var h = $('#s-' + id + ' h1, #s-' + id + ' h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  }
  window.addEventListener('hashchange', function () { go(location.hash.slice(1), true); });

  /* ---------- 3D: build on first use, park when the station closes ---------- */
  var V = null, loading = false, failed = false, size3 = '24';
  function webgl() { try { var c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }
  function stage3d(id) {
    if (id !== 'tank' && id !== 'film') { if (V) V.stop(); return; }
    $('[data-slot="' + id + '"]', root).appendChild(stage);
    if (failed) return;
    if (V) { ready(id); return; }
    if (loading) return;
    if (!webgl()) { fail(); return; }
    loading = true;
    import('./scene.js').then(function (m) {
      V = m.create($('canvas', stage), $('.st3-labs', stage), C.labels); loading = false; stage.classList.add('ready');
      if (cur === 'tank' || cur === 'film') ready(cur);
    }).catch(function () { loading = false; fail(); });
  }
  function fail() { failed = true; stage.classList.add('none'); $('.st3-no', stage).hidden = false; }
  function ready(id) {
    if (!V) return;
    if (id === 'tank') { V.mode('orbit'); V.fan(false); setFan(false); }
    else { setView(viewNow); V.camPos(posNow); V.shipAt(+$('#fl-ship').value / 100); }
    V.start();
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-3d]');
    if (b && V) { var k = b.dataset['3d']; if (k === 'left') V.turn(-.35, 0); else if (k === 'right') V.turn(.35, 0); else if (k === 'in') V.zoom(-7); else V.zoom(7); return; }
    b = e.target.closest('[data-size]');
    if (b) { size3 = b.dataset.size; $$('[data-size]', root).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); if (V) { if (size3 === '24') V.tankSize(24, 18); else V.tankSize(18, 14); } }
  });

  /* ---------- station 4: film the battle ---------- */
  var posNow = 0, viewNow = 'orbit', takes = 0, smokeUsed = false;
  function setView(v) {
    viewNow = v; $$('[data-view]', root).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.view === v ? 'true' : 'false'); });
    if (V && cur === 'film') V.mode(v);
  }
  function setPos(i) {
    posNow = i; $$('[data-pos]', root).forEach(function (x) { x.setAttribute('aria-pressed', +x.dataset.pos === i ? 'true' : 'false'); });
    if (V) V.camPos(i);
  }
  function setFan(on) { var f = $('[data-fx="fan"]', root); f.setAttribute('aria-pressed', on ? 'true' : 'false'); if (V) V.fan(on); }
  /* what each camera spot lets a viewer see: [tank edge, yard and fence, fan or end of the painted coast] */
  var SEES = [[0, 0, 0], [1, 1, 0], [0, 1, 1]];
  function report() {
    var rep = $('#fl-rep'), p = +form.elements.film_pos.value, n = +form.elements.film_takes.value || 0;
    if (!n || isNaN(p)) { rep.hidden = true; return; }
    var smoke = form.elements.film_smoke.value === '1', s = SEES[p] || SEES[0];
    var rows = [[T('The ships', 'Los barcos'), 1], [T('The painted coast', 'La costa pintada'), 1], [T('Smoke', 'Humo'), smoke ? 1 : 0], [T('The edge of the tank', 'El borde del tanque'), s[0]], [T('The yard and the fence', 'El patio y la cerca'), s[1]], [T('The fan, or the end of the painted coast', 'El ventilador, o el final de la costa pintada'), s[2]]];
    var give = s[0] + s[1] + s[2];
    rep.innerHTML = '<h3>' + T('Your film, take ', 'Tu película, toma ') + n + '</h3><p class="fl-cam">' + T('Camera: ', 'Cámara: ') + esc(POS[p].toLowerCase()) + '</p><p>' + T('A viewer of this film could see:', 'Un espectador de esta película podía ver:') + '</p><ul>' +
      rows.map(function (r) { return '<li class="' + (r[1] ? 'y' : 'n') + '"><b>' + (r[1] ? T('Yes', 'Sí') : T('No', 'No')) + '</b> ' + esc(r[0]) + '</li>'; }).join('') + '</ul><p class="fl-say">' +
      (give ? T('This frame shows things that give the tank away. Try another camera spot and roll again.', 'Este cuadro muestra cosas que delatan el tanque. Prueba otro lugar para la cámara y filma otra vez.') : T('Nothing in this frame shows how small the ships are. The viewer sees only what the camera was pointed at.', 'Nada en este cuadro muestra lo pequeños que son los barcos. El espectador ve solo aquello a lo que apuntaba la cámara.')) + '</p>';
    rep.hidden = false;
  }
  function setField(n, v) { var f = form.elements[n]; f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); }
  function endTake(frames) {
    takes = (+form.elements.film_takes.value || 0) + 1; setField('film_pos', String(posNow)); setField('film_smoke', smokeUsed ? '1' : '0'); setField('film_takes', String(takes));
    var roll = $('#fl-roll'), msg = $('#fl-msg'), strip = $('#fl-strip');
    roll.disabled = false; stage.classList.remove('rolling'); msg.textContent = T('Take ', 'Toma ') + takes + T(' is done. Read the report below.', ' está lista. Lee el informe de abajo.');
    if (frames && frames.length) { strip.innerHTML = '<p>' + T('Four frames from your film', 'Cuatro cuadros de tu película') + ' <span class="st3-tag2">' + REC + '</span></p><div>' + frames.map(function (f, i) { return '<img src="' + f + '" alt="' + T('Frame ', 'Cuadro ') + (i + 1) + '">'; }).join('') + '</div>'; strip.hidden = false; }
    smokeUsed = false; report(); prog();
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-view]'); if (b) { if (V && V.busy()) return; setView(b.dataset.view); return; }
    b = e.target.closest('[data-pos]'); if (b) { if (V && V.busy()) return; setPos(+b.dataset.pos); return; }
    b = e.target.closest('[data-fx]');
    if (b) { if (b.dataset.fx === 'smoke') { smokeUsed = true; if (V) V.puff(2.5); } else setFan(b.getAttribute('aria-pressed') !== 'true'); return; }
    if (e.target.closest('#fl-roll')) {
      var roll = $('#fl-roll'), msg = $('#fl-msg'); roll.disabled = true;
      if (!V) { smokeUsed = smokeUsed || false; endTake(null); return; }
      setView('lens'); stage.classList.add('rolling'); msg.textContent = T('Rolling … you can still make smoke.', 'Filmando … todavía puedes hacer humo.');
      var frames = [], marks = [.12, .4, .68, .95], mi = 0, sl = $('#fl-ship'), dur = REDUCE ? 3 : 8;
      V.take(dur, function (p) { sl.value = Math.round(V.t * 100); if (mi < marks.length && p >= marks[mi]) { mi++; try { frames.push(V.snap(240)); } catch (x) {} } }, function () { endTake(frames); });
    }
  });
  root.addEventListener('input', function (e) { if (e.target.id === 'fl-ship' && V && !V.busy()) V.shipAt(+e.target.value / 100); });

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
  var SORT = EN.stations[6].sort, ORD = EN.stations[7];
  function sortState() {
    var fs = $('#sortq'), done = form.elements.chk_sort.value === '1', mark = $('.mark', fs), why = $('.why', fs), btn = $('[data-chk-sort]', fs), right = 0, all = true;
    $$('.so-row', fs).forEach(function (row, i) {
      var pick = row.querySelector('input:checked'); row.classList.remove('right', 'wrong'); if (!pick) { all = false; return; }
      if (done) { var ok = +pick.value === SORT[i].c; row.classList.add(ok ? 'right' : 'wrong'); if (ok) right++; }
    });
    $$('input[type=radio]', fs).forEach(function (r) { r.disabled = done && all; });
    if (!done || !all) { btn.hidden = false; why.hidden = true; fs.classList.remove('done'); if (!done) { mark.textContent = ''; mark.className = 'mark'; } return null; }
    btn.hidden = true; fs.classList.add('done'); var ok = right === SORT.length;
    mark.textContent = ok ? T('✓ All six are right', '✓ Las seis están bien') : '✗ ' + right + T(' of 6 are in the right place. The marked rows belong under the other heading.', ' de 6 están en su lugar. Las filas marcadas van bajo el otro título.'); mark.className = 'mark ' + (ok ? 'ok' : 'no');
    why.textContent = ST[6].sortWhy; why.hidden = false; return ok;
  }
  function ordList() { var v = (form.elements.ord.value || '').split(',').map(Number); return v.length === 5 && v.slice().sort().join() === '0,1,2,3,4' ? v : ORD.orderStart.slice(); }
  function ordState() {
    var fs = $('#ordq'), ol = $('#ord'), v = ordList(), done = form.elements.chk_ord.value === '1', mark = $('.mark', fs), why = $('.why', fs), btn = $('[data-chk-ord]', fs);
    var ok = v.join() === '0,1,2,3,4';
    ol.innerHTML = v.map(function (k, i) {
      return '<li class="' + (done ? (k === i ? 'right' : 'wrong') : '') + '"><span class="ord-n">' + (i + 1) + '</span><span class="ord-t">' + esc(ST[7].order[k]) + '</span>' +
        (done ? '' : '<span class="ord-b"><button type="button" class="btn sm" data-mv="-1" data-i="' + i + '"' + (i === 0 ? ' disabled' : '') + ' aria-label="' + T('Move up: ', 'Subir: ') + esc(ST[7].order[k]) + '">↑</button><button type="button" class="btn sm" data-mv="1" data-i="' + i + '"' + (i === 4 ? ' disabled' : '') + ' aria-label="' + T('Move down: ', 'Bajar: ') + esc(ST[7].order[k]) + '">↓</button></span>') + '</li>';
    }).join('');
    if (!done) { btn.hidden = false; why.hidden = true; fs.classList.remove('done'); mark.textContent = ''; mark.className = 'mark'; return null; }
    btn.hidden = true; fs.classList.add('done');
    mark.textContent = ok ? T('✓ Right order', '✓ Orden correcto') : T('✗ Not this order. The marked lines are out of place.', '✗ Este no es el orden. Las líneas marcadas están fuera de lugar.'); mark.className = 'mark ' + (ok ? 'ok' : 'no');
    why.textContent = (ok ? '' : T('Right order: ', 'Orden correcto: ') + ST[7].order.map(function (t, i) { return (i + 1) + '. ' + t; }).join(' ') + ' ') + ST[7].orderWhy; why.hidden = false; return ok;
  }
  function tally() {
    var res = { right: 0, done: 0, by: {} };
    function add(id, ok) { var b = res.by[id] || (res.by[id] = [0, 0, 0]); b[2]++; if (ok !== null) { b[1]++; res.done++; if (ok) { b[0]++; res.right++; } } }
    $$('.mcq', root).forEach(function (fs) { add(ST[+fs.dataset.s].id, mcState(fs)); });
    add('news', sortState()); add('next', ordState());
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
  function setFieldEl(f, v) { f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); }
  form.addEventListener('change', function (e) { var fs = e.target.closest && e.target.closest('.mcq,.sortq'); if (fs && !fs.classList.contains('done')) fs.querySelector('.mark').textContent = ''; });

  /* ---------- result code: the same recipe the hub's graded assignments use (assets/assign.js) ---------- */
  var SALT = 'sds-u4-quiz|', PREFIX = 'DDBT';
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
  function val(n) { var f = form.elements[n]; return f ? (f.value || '') : ''; }
  function buildPrint() {
    var r = score(), h = '<h1>' + esc(C.title) + '</h1><p class="pr-id">' + T('Name', 'Nombre') + ': <b>' + esc(val('name')) + '</b> &nbsp; ' + T('Period', 'Período') + ': <b>' + esc(val('period')) + '</b> &nbsp; ' + T('Date', 'Fecha') + ': ' + new Date().toLocaleDateString(ES ? 'es-US' : 'en-US') +
      '</p><p class="pr-id">' + T('Check yourself', 'Compruébalo') + ': <b>' + r.right + T(' of ', ' de ') + TOTAL + '</b>' + (lastCode ? ' &nbsp; ' + T('Result code', 'Código de resultado') + ': <b>' + esc(lastCode) + '</b>' : '') + '</p>';
    var qn = 0;
    ST.forEach(function (s, si) {
      if (!s.mc.length && !s.wq.length && si < 6) return;
      h += '<h2>' + (si + 1) + '. ' + esc(s.h) + '</h2>';
      s.mc.forEach(function (m, qi) {
        qn++; var pick = form.querySelector('input[name="mc_' + si + '_' + qi + '"]:checked'), done = val('chk_' + si + '_' + qi) === '1';
        h += '<p class="pr-q">' + qn + '. ' + esc(m.q) + '</p><p class="pr-a">' + (pick ? L[+pick.value] + '. ' + esc(m.o[+pick.value]) + (done ? (+pick.value === EN.stations[si].mc[qi].a ? ' ✓' : ' ✗') : T(' (not checked)', ' (sin revisar)')) : '—') + '</p>';
      });
      if (si === 6) { qn++; h += '<p class="pr-q">10. ' + esc(s.sortH) + '</p>' + s.sort.map(function (it, i) { var p = form.querySelector('input[name="so_' + i + '"]:checked'); return '<p class="pr-a">' + esc(it.t) + ' → ' + (p ? esc(s.sortCols[+p.value]) : '—') + '</p>'; }).join(''); }
      if (si === 7) { h += '<p class="pr-q">12. ' + esc(s.orderH) + '</p>' + ordList().map(function (k, i) { return '<p class="pr-a">' + (i + 1) + '. ' + esc(s.order[k]) + '</p>'; }).join(''); }
      if (si === 3 && +val('film_takes')) h += '<p class="pr-a">' + T('Film takes: ', 'Tomas filmadas: ') + esc(val('film_takes')) + '. ' + T('Last camera spot: ', 'Último lugar de la cámara: ') + esc((POS[+val('film_pos')] || '').toLowerCase()) + '.</p>';
      s.wq.forEach(function (w, i) { h += '<p class="pr-q">' + esc(w.q) + '</p><p class="pr-a pr-w">' + esc(val('w_' + si + '_' + i)) + '</p>'; });
    });
    h += '<p class="pr-f">© 2026 ShadowDog Digital Studios. All Rights Reserved.</p>';
    $('#bt-print').innerHTML = h;
  }
  $('#fn-print').addEventListener('click', function () { buildPrint(); window.print(); });
  window.addEventListener('beforeprint', buildPrint);

  /* ---------- saved work comes back (the hub's autosave fires "restored") ---------- */
  function restored() {
    takes = +val('film_takes') || 0; var p = +val('film_pos'); if (val('film_pos') !== '' && p >= 0 && p <= 2) setPos(p); smokeUsed = false;
    report(); prog(); if (cur === 'finish') score(); $('#fn-code').hidden = true; lastCode = '';
  }
  form.addEventListener('restored', restored);
  form.addEventListener('reset', function () {
    $$('input[type=hidden]', form).forEach(function (h) { h.value = h.name === 'ord' ? ORD.orderStart.join(',') : h.name === 'film_takes' ? '0' : ''; });
    $('#fl-strip').hidden = true; $('#fl-msg').textContent = ''; setTimeout(restored, 0);
  });
  prog();
  /* ---------- narration: one recording per station panel; words light up as they are spoken.
     Each recording covers a run of the numbered reading blocks (data-nw), listed in CLIPS.
     Recorded English only. Spanish keeps the hub's device-voice Read aloud unless Spanish recordings
     (audio/u4_tank_NN_es.mp3 and "es" timings in audio/narr.json) are added later.
     Shares the hub's saved choices: sds_auto_narr and sds_read_rate.
     Narration stops as soon as the student uses the model, the film controls or a question. ---------- */
  var NR = (function () {
    var CLIPS = { '01': ['01'], '02': ['02', '03', '04', '05', '06'], '03': ['07', '08', '09'], '04': ['10', '11', '12', '13'], '05': ['14', '15', '16'],
      '06': ['17', '18', '19', '20'], '07': ['21', '22', '23'], '08': ['24', '25', '26', '27'], '09': ['28', '29', '30', '31'], '10': ['32', '33', '34', '35'],
      '11': ['40', '41', '36', '37'], '12': ['38', '39'], '13': ['44', '45', '46', '47'], '14': ['42', '43'], '15': ['48', '49', '50', '51'], '16': ['52', '53', '54', '55'] };
    var OF = {}; Object.keys(CLIPS).forEach(function (c) { CLIPS[c].forEach(function (n) { OF[n] = c; }); });
    var TM = null, au = new Audio(), q = [], qi = -1, mode = '', armed = false, follow = true, toks = [], tms = [], wi = -1, gap = 0, loaded = false;
    var HL = !!(window.CSS && CSS.highlights && window.Highlight), syn = window.speechSynthesis;
    au.preload = 'auto';
    function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
    function autoOn() { return ls('sds_auto_narr') !== 'off'; }
    function rate() { return parseFloat(ls('sds_read_rate') || '1') || 1; }
    function has(c) { return !!(TM && TM[c]); }
    function file(c) { return 'audio/u4_tank_' + c + (ES ? '_es' : '') + '.mp3'; }
    function els(c) { return $$('[data-nw]', root).filter(function (el) { return OF[el.getAttribute('data-nw')] === c; }); }
    function shown(el) { return !!(el && el.getClientRects().length); }
    /* the label is drawn by CSS from data-t, so the button adds no text to the student highlighter's zones */
    Object.keys(CLIPS).forEach(function (c) {
      var f = els(c)[0]; if (!f) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'nb-l no-print'; b.hidden = true;
      b.setAttribute('data-nl', c); b.setAttribute('data-t', T('Listen', 'Escuchar'));
      b.setAttribute('aria-label', T('Listen: ', 'Escuchar: ') + f.textContent.trim().slice(0, 60));
      var hd = f.closest('.bt-hd'), cs = f.closest('.cases-2'), pn = f.closest('.pn'), dk = f.closest('.cv-txt') && $('.cv-deck', root);
      if (hd) hd.appendChild(b); else if (dk) dk.parentNode.insertBefore(b, dk.nextSibling); else { var a = cs || pn || f; a.parentNode.insertBefore(b, a); }
    });
    /* the clips of the station that is open now, in page order */
    function clips() {
      var seen = {}, out = [];
      $$('.bt-sec.on [data-nw]', root).forEach(function (el) { var c = OF[el.getAttribute('data-nw')]; if (c && !seen[c] && has(c) && shown(el)) { seen[c] = 1; out.push(c); } });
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
    function clr() { wi = -1; if (HL) CSS.highlights.delete('bt-narr'); $$('.nw-now', root).forEach(function (e) { e.classList.remove('nw-now'); }); }
    var bar = document.createElement('div');
    bar.className = 'read-bar bt-nb no-print'; bar.hidden = true; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', T('Narration controls', 'Controles de la narración'));
    bar.innerHTML = '<span class="rb-t">' + T('Narration', 'Narración') + '</span><button type="button" class="btn" data-n="pause"></button><button type="button" class="btn" data-n="stop">' + T('Stop', 'Parar') + '</button>' +
      '<label>' + T('Speed', 'Velocidad') + ' <select data-n="rate"><option value="0.8">' + T('Slow', 'Lenta') + '</option><option value="1">Normal</option><option value="1.2">' + T('Fast', 'Rápida') + '</option></select></label>';
    document.body.appendChild(bar);
    var autoB = document.createElement('button'); autoB.type = 'button'; autoB.className = 'btn bt-auto no-print'; autoB.hidden = true;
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
    function hubStop() { var b = document.querySelector('.read-bar:not(.bt-nb) [data-r="stop"]'); if (b && !b.closest('.read-bar').hidden) b.click(); }
    function tick() {
      if (mode !== 'rec') return;
      var t = au.currentTime + 0.04, k = -1;
      for (var j = 0; j < tms.length; j++) { if (tms[j] !== null && tms[j] <= t) k = j; else if (tms[j] !== null) break; }
      if (k !== wi && k >= 0 && toks.length === tms.length) {
        wi = k; var w = toks[k];
        if (!w.el.classList.contains('nw-now')) { $$('.nw-now', root).forEach(function (e) { e.classList.remove('nw-now'); }); w.el.classList.add('nw-now'); }
        var r = range(w);
        if (r) {
          if (HL) CSS.highlights.set('bt-narr', new Highlight(r));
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
    /* stop when the student starts to work: the 3D model, the film controls, the questions */
    var WORK = '.st3,.st3-bar,.fl-view,.fl-steps,.mcq,.sortq,.ordq';
    /* held back by the browser until the first click or key press */
    ['pointerup', 'keyup'].forEach(function (ev) {
      document.addEventListener(ev, function (e) {
        if (!armed) return; var t = e.target;
        if (t.closest && t.closest('a,.read-bar,.tools-dock,.notes-panel,.nb-l,.langbar,input,textarea,select,' + WORK)) return;
        armed = false; if (autoOn()) start(null, true);
      });
    });
    function work(e) { if ((mode || armed) && e.target.closest && e.target.closest(WORK)) stop(); }
    ['pointerdown', 'click', 'keydown', 'input', 'wheel'].forEach(function (ev) { document.addEventListener(ev, work, true); });
    document.addEventListener('focusin', function (e) { if ((mode || armed) && e.target.matches && e.target.matches('input,textarea,select') && !e.target.closest('.read-bar')) stop(); });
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
  window.TANK_APP = { go: go, narr: NR };
  go(location.hash.slice(1) || 'cover');
})();
