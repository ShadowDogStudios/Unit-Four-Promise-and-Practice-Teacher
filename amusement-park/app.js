/* A Day at the Amusement Park: Chicago, 1898–1920. Unit 4 deep dive.
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var S = window.PARK, root = document.getElementById('ap');
  if (!S || !root) return;
  var LANG = 'en';
  try { if (!window.SDS_NO_ES && localStorage.getItem('pp_lang') === 'es') LANG = 'es'; } catch (e) {}
  var ES = LANG === 'es', C = S[LANG];
  function T(en, es) { return ES ? es : en; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }

  /* ---------- the hub shell in Spanish (same words the other pages use) ---------- */
  if (ES) {
    var NAV = { 'Home': 'Inicio', 'Chapters': 'Capítulos', 'Assignments': 'Tareas', 'Deep Dives': 'A fondo', 'Quizzes': 'Pruebas', 'Exam Review': 'Repaso para el examen', 'Timeline': 'Línea de tiempo', 'Films': 'Películas', 'Music': 'Música', 'Images': 'Imágenes', 'Flip-Book': 'Libro digital', 'Key Terms A–Z': 'Palabras clave A–Z' };
    $$('.mast .nav a').forEach(function (a) { var t = a.textContent.trim(); if (NAV[t]) a.textContent = NAV[t]; });
    var u = $('.util .wrap span:not(.brand)'); if (u) u.textContent = 'Unidad 4 · Guerra e imperio · 1898–1920';
    var lg = $('.mast .logo span'); if (lg) lg.textContent = 'Unidad 4 · 1898–1920';
    var sk = $('a.sr'); if (sk) sk.textContent = 'Saltar al contenido';
    var sq = $('#q'); if (sq) sq.setAttribute('placeholder', 'Buscar personas, lugares, términos…');
    document.title = C.title + ': Chicago, 1898–1920 — Promise & Practice';
  }

  var NMC = C.mc.length, L = 'ABCD';
  var REDUCE = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* narration clips: every narrated element carries data-nw="NN"; one recording per part (audio/u4_park_NN.mp3) */
  var NWC = '';
  function nw() { return NWC ? ' data-nw="' + NWC + '"' : ''; }
  function nwSet(n) { NWC = (n < 10 ? '0' : '') + n; }
  /* the label is drawn by CSS from data-t, so the button adds no text to the student highlighter's zones */
  function lis(what) { if (!NWC) return ''; return '<button type="button" class="nb-l no-print" data-nl="' + NWC + '" aria-label="' + T('Listen: ', 'Escuchar: ') + esc(what) + '" data-t="' + T('Listen', 'Escuchar') + '" hidden></button>'; }
  var REC = T('Reconstruction. Not a photograph.', 'Reconstrucción. No es una fotografía.');
  var SECS = [['cover', T('Start', 'Inicio')]].concat(C.st.map(function (s) { return [s.id, s.tab]; }), [
    ['coaster', C.coaster.tab], ['source', C.source.tab], ['check', T('Check yourself', 'Compruébalo')], ['finish', T('Finish', 'Final')]]);

  function fig(k, cls) {
    var m = S.img[k]; if (!m) return '';
    var cap = m[LANG], alt = cap.split(' — ')[0];
    return '<figure class="fg ' + (cls || '') + '"><img src="' + m.f + '" width="' + m.w + '" height="' + m.h + '" alt="' + esc(alt) + '" loading="lazy" decoding="async"><figcaption class="credit">' + esc(cap) + '</figcaption></figure>';
  }
  function srcs(refs, label) {
    var seen = {}, out = [];
    refs.forEach(function (r) { var t = S.src[r]; if (t && !seen[t]) { seen[t] = 1; out.push(t); } });
    if (!out.length) return '';
    return '<details class="srcs"><summary>' + (label || T('Sources for this part', 'Fuentes de esta parte')) + '</summary><ul>' + out.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></details>';
  }
  function pager(id) {
    var i = SECS.map(function (s) { return s[0]; }).indexOf(id), p = SECS[i - 1], n = SECS[i + 1];
    return '<nav class="ap-pg no-print" aria-label="' + T('Move between parts', 'Ir a otra parte') + '">' +
      (p ? '<a class="btn" href="#' + p[0] + '">' + T('Back: ', 'Atrás: ') + esc(p[1]) + '</a>' : '<span></span>') +
      (n ? '<a class="btn primary" href="#' + n[0] + '">' + T('Next: ', 'Sigue: ') + esc(n[1]) + '</a>' : '') + '</nav>';
  }
  function written(name, n, q, st, rows) {
    var id = 'f_' + name;
    return '<div class="wq"><p class="wq-q"><label for="' + id + '">' + (n ? '<span class="ap-qn">' + n + '</span> ' : '') + esc(q) + '</label></p>' +
      '<p class="wq-s">' + T('Sentence starter: ', 'Para empezar: ') + st.map(function (x) { return '<i>' + esc(x) + '</i>'; }).join(' ') + '</p>' +
      '<textarea id="' + id + '" name="' + name + '" rows="' + (rows || 4) + '" placeholder="' + esc(st.join(' ')) + '"></textarea></div>';
  }
  function head(id, kicker, h, dq) {
    return '<header class="ap-hd"><p class="ap-time">' + String(kicker).split(' · ').map(function (k) { return '<span' + nw() + '>' + esc(k) + '</span>'; }).join(' · ') + '</p><h2 id="h-' + id + '"' + nw() + '>' + esc(h) + '</h2><p class="ap-dq"' + nw() + '>' + esc(dq) + '</p>' + lis(h) + '</header>';
  }
  function block(b) { return '<section class="pn"><h3' + nw() + '>' + esc(b.h) + '</h3><p' + nw() + '>' + esc(b.t) + '</p></section>'; }
  function bulbs() { return '<div class="bulbs" aria-hidden="true"></div>'; }

  /* ---------- cover ---------- */
  function cover() {
    var refs = []; C.timeline.forEach(function (t) { refs = refs.concat(t[2]); });
    nwSet(1);
    return '<section class="slide ap-sec ap-cover" id="s-cover" data-sec="cover" aria-labelledby="cv-h">' + bulbs() +
      '<p class="cv-folio"><span>' + T('Everyday life in Chicago', 'La vida diaria en Chicago') + '</span><span>1898–1920</span><span>' + T('Unit 4 deep dive', 'Unidad 4, a fondo') + '</span></p>' +
      '<h1 id="cv-h"' + nw() + '>' + esc(C.title) + '</h1><p class="cv-deck"' + nw() + '>' + esc(C.deck) + '</p>' + lis(C.title) +
      fig('lagoon', 'cv-fig') +
      '<div class="cv-cols" data-hl="cover"><div class="cv-lede"><p' + nw() + '>' + esc(C.lede) + '</p><p' + nw() + '>' + esc(C.madeup) + '</p><p class="cv-skill"' + nw() + '>' + esc(C.skill) + '</p></div>' +
      '<ol class="cv-tl">' + C.timeline.map(function (t) { return '<li><b' + nw() + '>' + t[0] + '</b><span' + nw() + '>' + esc(t[1]) + '</span></li>'; }).join('') + '</ol></div>' +
      srcs(refs.concat(['M4']), T('Sources for this page', 'Fuentes de esta página')) +
      '<p class="cv-go no-print"><a class="btn primary" href="#' + SECS[1][0] + '">' + T('Start the day', 'Empieza el día') + '</a></p></section>';
  }

  /* ---------- the budget: only prices found in the sources ---------- */
  function budget() {
    var B = C.budget;
    return '<section class="bud" aria-labelledby="bud-h"><h3 id="bud-h"' + nw() + '>' + esc(B.h) + '</h3><p class="bud-d"' + nw() + '>' + esc(B.d) + '</p>' +
      '<div class="bud-grid"><ul class="bud-list">' + B.items.map(function (it) {
        return '<li><label class="bud-it"><input type="checkbox" name="b_' + it.k + '" data-c="' + it.c + '"><span class="bud-t">' + esc(it.t) + '</span><b class="bud-c">' + (it.c ? it.c + '¢' : T('free', 'gratis')) + '</b></label></li>';
      }).join('') + '</ul>' +
      '<div class="bud-sum" aria-live="polite"><p class="bud-l">' + T('Your day costs', 'Tu día cuesta') + '</p><p class="bud-big" id="bud-big">0¢</p>' +
      '<div class="bud-bar" aria-hidden="true"><i id="bud-fill"></i></div><p class="bud-left" id="bud-left"></p><ul class="bud-msg" id="bud-msg"></ul></div></div>' +
      '<p class="bud-note"' + nw() + '>' + esc(B.note) + '</p></section>';
  }

  /* ---------- one station ---------- */
  function station(s, i) {
    var refs = [];
    nwSet(i + 2);
    s.blocks.forEach(function (b) { refs = refs.concat(b.r); });
    if (s.local) refs = refs.concat(s.local.r);
    if (s.sides) refs = refs.concat(s.sides.a.r, s.sides.b.r);
    s.after.forEach(function (b) { refs = refs.concat(b.r); });
    if (s.id === 'money') C.budget.items.forEach(function (it) { refs.push(it.r); });
    var figs = s.figs.map(function (k, j) { return fig(k, 'fg-st fg-' + k); }).join('');
    var sides = s.sides ? '<section class="sides" aria-labelledby="sd-' + s.id + '"><h3 id="sd-' + s.id + '"' + nw() + '>' + esc(s.sides.label) + '</h3><div class="sides-2">' +
      ['a', 'b'].map(function (k) { return '<div class="side side-' + k + '"><h4' + nw() + '>' + esc(s.sides[k].h) + '</h4><p' + nw() + '>' + esc(s.sides[k].t) + '</p></div>'; }).join('') + '</div></section>' : '';
    var local = s.local ? '<aside class="local"><h3' + nw() + '>' + esc(s.local.h) + '</h3><p' + nw() + '>' + esc(s.local.t) + '</p></aside>' : '';
    return '<section class="slide ap-sec ap-st ap-' + s.id + '" id="s-' + s.id + '" data-sec="' + s.id + '" aria-labelledby="h-' + s.id + '">' +
      head(s.id, T('Stop ', 'Parada ') + (i + 1) + ' · ' + s.time, s.h, s.dq) +
      '<div class="ap-body' + (figs ? ' has-figs' : '') + '"><div class="pns" data-hl="' + s.id + '">' + s.blocks.map(block).join('') + sides + s.after.map(block).join('') + local + '</div>' +
      (figs ? '<div class="ap-figs">' + figs + '</div>' : '') + '</div>' +
      (s.id === 'money' ? budget() : '') + srcs(refs) + pager(s.id) + '</section>';
  }

  /* ---------- build and test a coaster (the drawing is made in coaster.js when this part opens) ---------- */
  function coaster() {
    var K = C.coaster;
    nwSet(C.st.length + 2);
    return '<section class="slide ap-sec ap-coaster" id="s-coaster" data-sec="coaster" aria-labelledby="h-coaster">' +
      head('coaster', T('Try it', 'Pruébalo'), K.h, K.dq) +
      '<div class="pns co-how" data-hl="coaster">' + K.how.map(function (t) { return '<p' + nw() + '>' + esc(t) + '</p>'; }).join('') + '</div>' +
      '<div class="co" id="co"><p class="co-d"' + nw() + '>' + esc(K.d) + '</p>' +
      '<div class="co-stage" id="co-stage"><p class="co-load">' + T('Loading the track…', 'Cargando la vía…') + '</p></div>' +
      '<p class="rec-label">' + REC + '</p>' +
      '<div class="co-ctl">' + [1, 2, 3].map(function (n) {
        return '<label class="co-h"><span>' + esc(K.hill) + ' ' + n + '</span><input type="range" name="c_h' + n + '" min="10" max="60" step="2" value="' + [40, 46, 30][n - 1] + '"><output id="co-o' + n + '"></output></label>';
      }).join('') + '</div>' +
      '<p class="co-act no-print"><button type="button" class="btn primary" id="co-run">' + esc(K.run) + '</button> <button type="button" class="btn" id="co-reset">' + esc(K.reset) + '</button></p>' +
      '<p class="co-msg" id="co-msg" role="status" aria-live="polite">' + esc(K.ready) + '</p>' +
      '<p class="co-tally"><span>' + esc(K.tries) + ': <b id="co-n">0</b></span><span>' + esc(K.best) + ': <b id="co-k">0</b></span></p>' +
      '<input type="hidden" name="c_runs" value="0"><input type="hidden" name="c_ok" value="0">' +
      '<p class="co-chal"' + nw() + '>' + esc(K.chal) + '</p></div>' +
      '<div class="co-real">' + fig('toboggan', 'fg-co') + '<p data-hl="coaster2"' + nw() + '>' + esc(K.real) + '</p></div>' +
      written('cq', 0, K.q, K.s, 3) + srcs(K.src.concat(K.realsrc)) + pager('coaster') + '</section>';
  }

  /* ---------- reading three real sources ---------- */
  function sourceSec() {
    var A = C.source;
    nwSet(C.st.length + 3);
    var cards = A.items.map(function (it) {
      return '<article class="sc"><h3><b>' + it.l + '</b> ' + esc(it.d) + '</h3>' + fig(it.k, 'fg-sc') +
        '<details class="sc-tx"><summary>' + T('Hard to read? Open the words.', '¿Difícil de leer? Abre el texto.') + '</summary><p>' + esc(it.tx) + '</p></details></article>';
    }).join('');
    var chart = '<div class="sc-chart-w"><table class="sc-chart"><caption>' + T('Your source chart', 'Tu tabla de fuentes') + '</caption><thead><tr><th scope="col">' + T('Source', 'Fuente') + '</th>' + A.cols.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      A.items.map(function (it) { return '<tr><th scope="row">' + it.l + '</th>' + A.cols.map(function (c, j) { return '<td><textarea name="src_' + it.l + '_' + j + '" rows="3" aria-label="' + esc(T('Source ', 'Fuente ') + it.l + ': ' + c) + '"></textarea></td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    return '<section class="slide ap-sec ap-source" id="s-source" data-sec="source" aria-labelledby="h-source">' +
      head('source', T('Be the historian', 'Sé historiador'), A.h, A.dq) + '<p class="sc-d"' + nw() + '>' + esc(A.d) + '</p>' +
      '<div class="sc-grid">' + cards + '</div>' + chart +
      A.qs.map(function (q, i) { return written('sq_' + i, 0, q.q, q.s, 3); }).join('') +
      srcs(['M4', 'B1', 'B4']) + pager('source') + '</section>';
  }

  /* ---------- questions ---------- */
  function check() {
    NWC = '';
    var mc = '<section class="chk" aria-labelledby="ck-h"><h3 id="ck-h">' + T('Check yourself', 'Compruébalo') + '</h3><p class="chk-d">' + T('Choose one answer, then press Check. You get one try on each question.', 'Elige una respuesta y luego presiona Revisar. Tienes un intento en cada pregunta.') + '</p>' +
      C.mc.map(function (m, qi) {
        var nm = 'mc_' + qi;
        return '<fieldset class="mcq" data-q="' + qi + '" aria-labelledby="q-' + nm + '"><p class="mq" id="q-' + nm + '"><span class="ap-qn">' + (qi + 1) + '</span> ' + esc(m.q) + '</p>' +
          m.o.map(function (o, oi) { return '<label class="opt"><input type="radio" name="' + nm + '" value="' + oi + '"> <b class="ol">' + L[oi] + '</b> <span class="ot">' + esc(o) + '</span></label>'; }).join('') +
          '<input type="hidden" name="chk_' + qi + '" value="">' +
          '<div class="mc-act"><button type="button" class="btn" data-chk>' + T('Check my answer', 'Revisar mi respuesta') + '</button><span class="mark" aria-live="polite"></span> <a class="mc-back" href="#' + m.st + '">' + T('Look back at this part', 'Volver a esa parte') + '</a></div><p class="why" hidden></p></fieldset>';
      }).join('') + '</section>';
    var wq = '<section class="wr" aria-labelledby="wr-h"><h3 id="wr-h">' + T('Write about it', 'Escribe') + '</h3>' +
      C.wq.map(function (w, i) { return written('w_' + i, i + 1, w.q, w.s); }).join('') + '</section>';
    return '<section class="slide ap-sec ap-check" id="s-check" data-sec="check" aria-labelledby="h-check">' +
      head('check', T('After the park', 'Después del parque'), T('Questions', 'Preguntas'), T('Show what you found out. Use the reading and the sources.', 'Muestra lo que averiguaste. Usa la lectura y las fuentes.')) +
      '<div class="ap-work">' + mc + wq + '</div>' + pager('check') + '</section>';
  }

  function finish() {
    return '<section class="slide ap-sec ap-fin" id="s-finish" data-sec="finish" aria-labelledby="h-finish"><header class="ap-hd"><h2 id="h-finish">' + T('Finish and turn in', 'Termina y entrega') + '</h2></header>' +
      '<div class="fn"><div class="fn-score"><p class="fn-l">' + T('Check yourself: your score', 'Compruébalo: tu puntaje') + '</p><p class="fn-big" id="fn-big" aria-live="polite"></p><p class="fn-open" id="fn-open"></p></div>' +
      '<div class="fn-id"><div class="pk-id"><label>' + T('Name', 'Nombre') + ' <input name="name" autocomplete="name"></label><label>' + T('Period', 'Período') + ' <select name="period"><option value=""></option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<option>' + n + '</option>'; }).join('') + '</select></label></div>' +
      '<p class="no-print"><button type="button" class="btn primary" id="fn-code-b">' + T('Get my result code', 'Obtener mi código de resultado') + '</button> <span class="score" id="fn-msg" aria-live="polite"></span></p>' +
      '<div class="ti-result" id="fn-code" hidden></div>' +
      '<ol class="fn-steps no-print"><li>' + T('Press <strong>Get my result code</strong>.', 'Presiona <strong>Obtener mi código de resultado</strong>.') + '</li><li>' + T('Press <strong>Print my work / save as PDF</strong>. Choose <strong>Save to Google Drive</strong>.', 'Presiona <strong>Imprimir mi trabajo / guardar como PDF</strong>. Elige <strong>Guardar en Google Drive</strong>.') + '</li><li>' + T('In Google Classroom, add your PDF and copy in your result code. Then turn it in.', 'En Google Classroom, agrega tu PDF y copia tu código de resultado. Luego entrégalo.') + '</li></ol></div></div>' +
      '<div class="savebar no-print"><span data-save-status>' + T('Your answers save on this device as you type.', 'Tus respuestas se guardan en este dispositivo mientras escribes.') + '</span>' +
      '<div class="savebtns"><button type="button" class="btn" id="fn-print">' + T('Print my work / save as PDF', 'Imprimir mi trabajo / guardar como PDF') + '</button><button type="button" class="btn" data-work-act="download">' + T('Download my work', 'Descargar mi trabajo') + '</button><button type="button" class="btn" data-work-act="restore">' + T('Restore from file', 'Restaurar desde un archivo') + '</button><button type="button" class="btn" data-work-act="clear">' + T('Start over', 'Empezar de nuevo') + '</button></div>' +
      '<span class="paper-links" data-no-tr><span>' + T('Paper copy:', 'Copia en papel:') + '</span> <a class="btn" href="../assignments/paper/u4_amusement_park_paper' + (ES ? '-es' : '') + '.pdf" download>PDF</a> <a class="btn" href="../assignments/paper/u4_amusement_park_paper' + (ES ? '-es' : '') + '.docx" download>Word</a></span></div>' +
      '<nav class="ap-pg no-print"><a class="btn" href="#check">' + T('Back: ', 'Atrás: ') + T('Check yourself', 'Compruébalo') + '</a><a class="btn primary" href="../index.html#deepdives">' + T('Back to Unit 4', 'Volver a la Unidad 4') + '</a></nav></section>';
  }

  /* ---------- assemble ---------- */
  var stubs = '<nav class="ap-stubs no-print" aria-label="' + T('Parts of this deep dive', 'Partes de esta exploración') + '"><ol>' + SECS.map(function (s, i) {
    return '<li><a href="#' + s[0] + '" data-go="' + s[0] + '"><b>' + (i ? i : '★') + '</b><span>' + esc(s[1]) + '</span><i data-prog="' + s[0] + '"></i></a></li>';
  }).join('') + '</ol></nav>';
  root.innerHTML = '<nav class="crumbs no-print" aria-label="' + T('Breadcrumb', 'Ruta') + '"><a href="../index.html">' + T('Unit 4', 'Unidad 4') + '</a><span aria-hidden="true">›</span><a href="../index.html#deepdives">' + T('Deep Dives', 'A fondo') + '</a><span aria-hidden="true">›</span><span>' + esc(C.title) + '</span></nav>' +
    '<form class="ap-form" data-work="u4-amusement-park" autocomplete="off" novalidate>' + stubs +
    cover() + C.st.map(station).join('') + coaster() + sourceSec() + check() + finish() + '<div id="ap-print" class="ap-print" aria-hidden="true"></div></form>';
  var form = $('form', root);

  /* ---------- moving between parts ---------- */
  var cur = null, coLoaded = false;
  function loadCoaster() {
    if (coLoaded) return; coLoaded = true;
    var s = document.createElement('script'); s.src = 'coaster.js';
    s.onload = function () { if (window.PARK_COASTER) window.PARK_COASTER({ form: form, stage: $('#co-stage'), K: C.coaster, es: ES }); };
    s.onerror = function () { $('#co-stage').innerHTML = '<p class="co-load">' + T('The track could not load. Use the paper copy for this part.', 'No se pudo cargar la vía. Usa la copia en papel para esta parte.') + '</p>'; };
    document.body.appendChild(s);
  }
  function go(id, focus) {
    if (!SECS.some(function (s) { return s[0] === id; })) id = 'cover';
    if (cur === id) return; cur = id;
    $$('.ap-sec', root).forEach(function (s) { s.classList.toggle('on', s.dataset.sec === id); });
    $$('.ap-stubs a', root).forEach(function (a) { if (a.dataset.go === id) { a.setAttribute('aria-current', 'step'); try { var ol = a.closest('ol'); ol.scrollLeft = a.offsetLeft - ol.offsetLeft - (ol.clientWidth - a.offsetWidth) / 2; } catch (e) {} } else a.removeAttribute('aria-current'); });
    try { document.dispatchEvent(new CustomEvent('sds:slide')); } catch (e) {}
    if (id === 'coaster') loadCoaster();
    if (id === 'finish') score();
    if (focus) { window.scrollTo(0, Math.max(0, root.getBoundingClientRect().top + window.scrollY - 8)); var h = $('#s-' + id + ' h1, #s-' + id + ' h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  }
  window.addEventListener('hashchange', function () { go(location.hash.slice(1), true); });

  /* ---------- budget ---------- */
  function budgetCalc() {
    var total = 0, on = {};
    $$('.bud-it input', root).forEach(function (c) { if (c.checked) { total += +c.dataset.c; on[c.name.slice(2)] = 1; } });
    $('#bud-big').textContent = total + '¢';
    var fill = $('#bud-fill'); fill.style.width = Math.min(100, total * 2) + '%'; fill.className = total > 50 ? 'over' : '';
    $('#bud-left').textContent = total > 50 ? T('You are ', 'Te faltan ') + (total - 50) + T(' cents short.', ' centavos.') : T('You have ', 'Te quedan ') + (50 - total) + T(' cents left.', ' centavos.');
    var msg = [], any = Object.keys(on).length;
    if (any) {
      if (!on.gate) msg.push(T('You have no ticket at the gate yet.', 'Todavía no tienes boleto de entrada.'));
      if (!on.boat && !on.go) msg.push(T('You have no way to get to the park yet.', 'Todavía no tienes cómo llegar al parque.'));
      if (!on.boat && !on.back) msg.push(T('You have no way to get home yet.', 'Todavía no tienes cómo volver a casa.'));
      if (on.boat && (on.go || on.back)) msg.push(T('The steamer is a round trip. You may not need the streetcar too.', 'El vapor es de ida y vuelta. Quizá no necesitas también el tranvía.'));
      if (!msg.length && total <= 50) msg.push(T('This plan works. At $6.00 a week for six days, a day\'s pay is $1.00. Your day at the park costs ', 'Este plan funciona. Con $6.00 por semana en seis días, el sueldo de un día es $1.00. Tu día en el parque cuesta ') + total + T(' cents of it.', ' centavos de eso.'));
      if (total > 50) msg.push(T('Take something off the list.', 'Quita algo de la lista.'));
    }
    $('#bud-msg').innerHTML = msg.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('');
  }
  form.addEventListener('change', function (e) { if (e.target.closest && e.target.closest('.bud-it')) budgetCalc(); });

  /* ---------- self-checked questions (the same way the sports deep dive checks them) ---------- */
  function mcState(fs) {
    var qi = +fs.dataset.q, done = fs.querySelector('input[type=hidden]').value === '1';
    var pick = fs.querySelector('input[type=radio]:checked'), mark = fs.querySelector('.mark'), why = fs.querySelector('.why'), btn = fs.querySelector('[data-chk]');
    $$('.opt', fs).forEach(function (o) { o.classList.remove('right', 'wrong', 'key'); });
    if (!done || !pick) { $$('input[type=radio]', fs).forEach(function (r) { r.disabled = false; }); btn.hidden = false; mark.textContent = ''; mark.className = 'mark'; why.hidden = true; fs.classList.remove('done'); return null; }
    var ok = +pick.value === C.ans[qi];
    pick.closest('.opt').classList.add(ok ? 'right' : 'wrong');
    if (!ok) $$('.opt', fs)[C.ans[qi]].classList.add('key');
    $$('input[type=radio]', fs).forEach(function (r) { r.disabled = true; });
    btn.hidden = true; fs.classList.add('done');
    mark.textContent = ok ? T('✓ Right', '✓ Correcto') : T('✗ Not this one. The answer is ', '✗ Esta no. La respuesta es ') + L[C.ans[qi]] + '.'; mark.className = 'mark ' + (ok ? 'ok' : 'no');
    why.textContent = C.mc[qi].why; why.hidden = false;
    return ok;
  }
  function tally() {
    var res = { right: 0, done: 0 };
    $$('.mcq', root).forEach(function (fs) { var ok = mcState(fs); if (ok !== null) { res.done++; if (ok) res.right++; } });
    var pr = $('[data-prog="check"]', root); if (pr) pr.textContent = res.done ? res.done + '/' + NMC : '';
    return res;
  }
  function score() {
    var r = tally();
    $('#fn-big').textContent = r.right + T(' of ', ' de ') + NMC;
    $('#fn-open').textContent = r.done < NMC ? (NMC - r.done) + T(' questions are not checked yet. Go back and press Check on each one.', ' preguntas todavía no están revisadas. Regresa y presiona Revisar en cada una.') : T('All ' + NMC + ' questions are checked.', 'Las ' + NMC + ' preguntas están revisadas.');
    return r;
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-chk]'); if (!b) return;
    var fs = b.closest('.mcq'), mark = fs.querySelector('.mark');
    if (!fs.querySelector('input[type=radio]:checked')) { mark.textContent = T('Choose an answer first.', 'Primero elige una respuesta.'); mark.className = 'mark no'; return; }
    var h = fs.querySelector('input[type=hidden]'); h.value = '1'; h.dispatchEvent(new Event('input', { bubbles: true }));
    tally();
  });
  form.addEventListener('change', function (e) { var fs = e.target.closest && e.target.closest('.mcq'); if (fs && !fs.classList.contains('done')) { fs.querySelector('.mark').textContent = ''; } });

  /* ---------- result code: the same recipe the hub's graded assignments use (assets/assign.js) ---------- */
  var SALT = 'sds-u4-quiz|', PREFIX = 'DDAP';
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
    try { code = await makeCode(perEl.value, r.right, NMC, nameEl.value); } catch (e) { msg.textContent = T('This browser cannot make a code. Try Chrome.', 'Este navegador no puede crear un código. Prueba con Chrome.'); return ''; }
    lastCode = code;
    box.innerHTML = '<div class="ti-score"><span class="kicker">' + T('Your score', 'Tu puntaje') + '</span><div class="big">' + r.right + T(' of ', ' de ') + NMC + '</div></div><div class="ti-meta"><p><b>' + esc(C.title) + '</b></p><p>' + T('Name', 'Nombre') + ': <b>' + esc(nameEl.value.trim()) + '</b> · ' + T('Period', 'Período') + ': <b>' + esc(perEl.value) + '</b></p><p>' + T('Result code', 'Código de resultado') + ': <code id="fn-codev">' + esc(code) + '</code></p>' +
      (r.done < NMC ? '<p class="credit">' + (NMC - r.done) + T(' questions were not checked when this code was made.', ' preguntas no estaban revisadas cuando se creó este código.') + '</p>' : '') + '</div>';
    box.hidden = false; return code;
  }
  $('#fn-code-b').addEventListener('click', showCode);
  form.addEventListener('input', function (e) { if (e.target.name === 'name' || e.target.name === 'period') { $('#fn-code').hidden = true; lastCode = ''; } });

  /* ---------- print: one sheet with the student's own work ---------- */
  function val(n) { var f = form.elements[n]; return f ? (f.value || '') : ''; }
  function buildPrint() {
    var r = tally(), h = '<h1>' + esc(C.title) + '</h1><p class="pr-id">' + T('Name', 'Nombre') + ': <b>' + esc(val('name')) + '</b> &nbsp; ' + T('Period', 'Período') + ': <b>' + esc(val('period')) + '</b> &nbsp; ' + T('Date', 'Fecha') + ': ' + new Date().toLocaleDateString(ES ? 'es' : 'en-US') +
      '</p><p class="pr-id">' + T('Check yourself', 'Compruébalo') + ': <b>' + r.right + T(' of ', ' de ') + NMC + '</b>' + (lastCode ? ' &nbsp; ' + T('Result code', 'Código de resultado') + ': <b>' + esc(lastCode) + '</b>' : '') + '</p>';
    h += '<h2>' + esc(C.budget.h) + '</h2><p class="pr-a">' + (C.budget.items.filter(function (it) { return form.elements['b_' + it.k].checked; }).map(function (it) { return esc(it.t) + ' (' + it.c + '¢)'; }).join('; ') || T('Nothing chosen', 'Nada elegido')) + '. ' + T('Total: ', 'Total: ') + $('#bud-big').textContent + '</p>';
    h += '<h2>' + esc(C.coaster.h) + '</h2><p class="pr-id">' + [1, 2, 3].map(function (n) { return esc(C.coaster.hill) + ' ' + n + ': ' + val('c_h' + n) + ' ' + esc(C.coaster.feet); }).join(' &nbsp; ') + ' &nbsp; ' + esc(C.coaster.tries) + ': ' + (val('c_runs') || 0) + ' &nbsp; ' + esc(C.coaster.best) + ': ' + (val('c_ok') || 0) + '</p><p class="pr-q">' + esc(C.coaster.q) + '</p><p class="pr-a">' + esc(val('cq')) + '</p>';
    h += '<h2>' + esc(C.source.h) + '</h2><table class="pr-t"><tr><th></th>' + C.source.cols.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr>' + C.source.items.map(function (it) { return '<tr><th>' + it.l + '</th>' + C.source.cols.map(function (c, j) { return '<td>' + esc(val('src_' + it.l + '_' + j)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
    C.source.qs.forEach(function (q, i) { h += '<p class="pr-q">' + esc(q.q) + '</p><p class="pr-a">' + esc(val('sq_' + i)) + '</p>'; });
    h += '<h2>' + T('Check yourself', 'Compruébalo') + '</h2><ol class="pr-mc">';
    C.mc.forEach(function (m, qi) {
      var fs = $('.mcq[data-q="' + qi + '"]', root), pick = fs.querySelector('input[type=radio]:checked'), done = fs.classList.contains('done');
      h += '<li>' + esc(m.q) + '<br><b>' + (pick ? L[+pick.value] + '. ' + esc(m.o[+pick.value]) : T('Not answered', 'Sin responder')) + '</b>' + (done ? (+pick.value === C.ans[qi] ? ' ✓' : ' ✗') : '') + '</li>';
    });
    h += '</ol><h2>' + T('Write about it', 'Escribe') + '</h2>';
    C.wq.forEach(function (w, i) { h += '<p class="pr-q">' + (i + 1) + '. ' + esc(w.q) + '</p><p class="pr-a">' + esc(val('w_' + i)) + '</p>'; });
    h += '<p class="pr-c">© 2026 ShadowDog Digital Studios. All Rights Reserved.</p>';
    $('#ap-print').innerHTML = h;
  }
  window.addEventListener('beforeprint', buildPrint);
  $('#fn-print').addEventListener('click', function () { buildPrint(); window.print(); });

  /* ---------- saved work comes back (the hub's autosave fires "restored") ---------- */
  form.addEventListener('restored', function () { tally(); budgetCalc(); if (cur === 'finish') score(); $('#fn-code').hidden = true; lastCode = ''; form.dispatchEvent(new Event('ap:coaster')); });
  tally(); budgetCalc();

  /* ---------- narration: one recording per part; words light up as they are spoken.
     The same code the sports deep dive uses. It stops when the student uses the budget,
     the coaster, the source chart or a question.
     Recorded English only. Spanish keeps the hub's device-voice Read aloud unless Spanish recordings
     (audio/u4_park_NN_es.mp3 and "es" timings in audio/narr.json) are added later.
     Shares the hub's saved choices: sds_auto_narr and sds_read_rate. ---------- */
  var NR = (function () {
    var TM = null, au = new Audio(), q = [], qi = -1, mode = '', armed = false, follow = true, toks = [], tms = [], wi = -1, gap = 0, loaded = false;
    var HL = !!(window.CSS && CSS.highlights && window.Highlight), syn = window.speechSynthesis;
    au.preload = 'auto';
    function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
    function autoOn() { return ls('sds_auto_narr') !== 'off'; }
    function rate() { return parseFloat(ls('sds_read_rate') || '1') || 1; }
    function has(c) { return !!(TM && TM[c]); }
    function file(c) { return 'audio/u4_park_' + c + (ES ? '_es' : '') + '.mp3'; }
    function els(c) { return $$('[data-nw="' + c + '"]', root); }
    function shown(el) { return !!(el && el.getClientRects().length); }
    /* the clip of the part that is open now */
    function clips() {
      var seen = {}, out = [];
      $$('.ap-sec.on [data-nw]', root).forEach(function (el) { var c = el.getAttribute('data-nw'); if (!seen[c] && has(c) && shown(el)) { seen[c] = 1; out.push(c); } });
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
    function clr() { wi = -1; if (HL) CSS.highlights.delete('ap-narr'); $$('.nw-now', root).forEach(function (e) { e.classList.remove('nw-now'); }); }
    var bar = document.createElement('div');
    bar.className = 'read-bar ap-nb no-print'; bar.hidden = true; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', T('Narration controls', 'Controles de la narración'));
    bar.innerHTML = '<span class="rb-t">' + T('Narration', 'Narración') + '</span><button type="button" class="btn" data-n="pause"></button><button type="button" class="btn" data-n="stop">' + T('Stop', 'Parar') + '</button>' +
      '<label>' + T('Speed', 'Velocidad') + ' <select data-n="rate"><option value="0.8">' + T('Slow', 'Lenta') + '</option><option value="1">Normal</option><option value="1.2">' + T('Fast', 'Rápida') + '</option></select></label>';
    document.body.appendChild(bar);
    var autoB = document.createElement('button'); autoB.type = 'button'; autoB.className = 'btn ap-auto no-print'; autoB.hidden = true;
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
    function hubStop() { var b = document.querySelector('.read-bar:not(.ap-nb) [data-r="stop"]'); if (b && !b.closest('.read-bar').hidden) b.click(); }
    function tick() {
      if (mode !== 'rec') return;
      var t = au.currentTime + 0.04, k = -1;
      for (var j = 0; j < tms.length; j++) { if (tms[j] !== null && tms[j] <= t) k = j; else if (tms[j] !== null) break; }
      if (k !== wi && k >= 0 && toks.length === tms.length) {
        wi = k; var w = toks[k];
        if (!w.el.classList.contains('nw-now')) { $$('.nw-now', root).forEach(function (e) { e.classList.remove('nw-now'); }); w.el.classList.add('nw-now'); }
        var r = range(w);
        if (r) {
          if (HL) CSS.highlights.set('ap-narr', new Highlight(r));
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
    /* held back by the browser until the first click or key press */
    ['pointerup', 'keyup'].forEach(function (ev) {
      document.addEventListener(ev, function (e) {
        if (!armed) return; var t = e.target;
        if (t.closest && t.closest('a,button,summary,.read-bar,.tools-dock,.notes-panel,.nb-l,.langbar,input,textarea,select,label,.mcq,.bud,.co,.sc-chart-w')) return;
        armed = false; if (autoOn()) start(null, true);
      });
    });
    /* stop when the student starts to work: the budget, the coaster, the source chart, the questions */
    var WORK = '.mcq,.bud-grid,.co-stage,.co-ctl,.co-act,.sc-chart-w,.wq';
    document.addEventListener('pointerdown', function (e) { if ((mode || armed) && e.target.closest && e.target.closest(WORK)) stop(); }, true);
    document.addEventListener('focusin', function (e) { if ((mode || armed) && e.target.matches && e.target.matches('input,textarea,select') && !e.target.closest('.read-bar')) stop(); });
    document.addEventListener('keydown', function (e) { if ((mode || armed) && e.target.closest && e.target.closest('.bud-grid,.co-ctl,.co-act')) stop(); });
    document.addEventListener('change', function (e) { if ((mode || armed) && e.target.closest && e.target.closest('.bud-grid,.co-ctl')) stop(); }, true);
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
  go(location.hash.slice(1) || 'cover', false);
  window.PARK_APP = { go: go, makeCode: makeCode, narr: NR };
})();
