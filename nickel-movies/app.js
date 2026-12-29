/* Nickel Movies: Chicago, 1905–1918. Unit 4 deep dive.
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var S = window.NICKEL, root = document.getElementById('nm');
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
    document.title = C.title + ': Chicago, 1905–1918 — Promise & Practice';
  }

  var NMC = C.mc.length, L = 'ABCD';
  var REC = T('Reconstruction. Not a photograph.', 'Reconstrucción. No es una fotografía.');
  var SECS = [['cover', T('Start', 'Inicio')]].concat(C.st.map(function (s) { return [s.id, s.tab]; }), [
    ['proj', C.proj.tab], ['source', C.source.tab], ['check', T('Check yourself', 'Compruébalo')], ['finish', T('Finish', 'Final')]]);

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
    return '<nav class="nm-pg no-print" aria-label="' + T('Move between parts', 'Ir a otra parte') + '">' +
      (p ? '<a class="btn" href="#' + p[0] + '">' + T('Back: ', 'Atrás: ') + esc(p[1]) + '</a>' : '<span></span>') +
      (n ? '<a class="btn primary" href="#' + n[0] + '">' + T('Next: ', 'Sigue: ') + esc(n[1]) + '</a>' : '') + '</nav>';
  }
  function written(name, n, q, st, rows) {
    var id = 'f_' + name;
    return '<div class="wq"><p class="wq-q"><label for="' + id + '">' + (n ? '<span class="nm-qn">' + n + '</span> ' : '') + esc(q) + '</label></p>' +
      '<p class="wq-s">' + T('Sentence starter: ', 'Para empezar: ') + st.map(function (x) { return '<i>' + esc(x) + '</i>'; }).join(' ') + '</p>' +
      '<textarea id="' + id + '" name="' + name + '" rows="' + (rows || 4) + '" placeholder="' + esc(st.join(' ')) + '"></textarea></div>';
  }
  function head(id, kicker, h, dq) {
    return '<header class="nm-hd"><p class="nm-time">' + esc(kicker) + '</p><h2 id="h-' + id + '">' + esc(h) + '</h2><p class="nm-dq">' + esc(dq) + '</p></header>';
  }
  function block(b) { return '<section class="pn"><h3>' + esc(b.h) + '</h3><p>' + esc(b.t) + '</p></section>'; }

  /* ---------- cover ---------- */
  function cover() {
    var refs = []; C.timeline.forEach(function (t) { refs = refs.concat(t[2]); });
    return '<section class="slide nm-sec nm-cover" id="s-cover" data-sec="cover" aria-labelledby="cv-h"><div class="bulbs" aria-hidden="true"></div>' +
      '<p class="cv-folio"><span>' + T('Everyday life in Chicago', 'La vida diaria en Chicago') + '</span><span>1905–1918</span><span>' + T('Unit 4 deep dive', 'Unidad 4, a fondo') + '</span></p>' +
      '<h1 id="cv-h">' + esc(C.title) + '</h1><p class="cv-deck">' + esc(C.deck) + '</p>' +
      fig('franklin', 'cv-fig') +
      '<div class="cv-cols" data-hl="cover"><div class="cv-lede"><p>' + esc(C.lede) + '</p><p>' + esc(C.about) + '</p><p class="cv-skill">' + esc(C.skill) + '</p>' +
      '<p class="cv-tank no-print"><a href="../backyard-tank/index.html">' + esc(C.tank) + '</a></p></div>' +
      '<ol class="cv-tl">' + C.timeline.map(function (t) { return '<li><b>' + t[0] + '</b><span>' + esc(t[1]) + '</span></li>'; }).join('') + '</ol></div>' +
      srcs(refs.concat(['N7']), T('Sources for this page', 'Fuentes de esta página')) +
      '<p class="cv-go no-print"><a class="btn primary" href="#' + SECS[1][0] + '">' + T('Start', 'Empezar') + '</a></p></section>';
  }

  /* ---------- a nickel against a day's pay: only wages found in the sources ---------- */
  function payBox() {
    var P = C.pay;
    return '<section class="pay" aria-labelledby="pay-h"><h3 id="pay-h">' + esc(P.h) + '</h3><p class="pay-d">' + esc(P.d) + '</p>' +
      '<div class="pay-grid"><fieldset class="pay-jobs"><legend class="sr">' + esc(P.h) + '</legend>' + P.jobs.map(function (j, i) {
        return '<label class="pay-job"><input type="radio" name="pay_job" value="' + j.k + '"' + (i ? '' : ' checked') + '><span>' + esc(j.t) + '</span><b>$' + j.w + '.00 ' + esc(P.week) + '</b></label>';
      }).join('') + '</fieldset>' +
      '<div class="pay-out" aria-live="polite"><dl><dt>' + esc(P.day) + '</dt><dd id="pay-day"></dd><dt>' + esc(P.shows) + '</dt><dd id="pay-shows"></dd><dt>' + esc(P.bway) + '</dt><dd id="pay-bway"></dd></dl>' +
      '<div class="pay-coin"><span>' + esc(P.nick) + '</span><span class="pay-bar" aria-hidden="true"><i id="pay-fill"></i></span><span id="pay-frac"></span></div></div></div></section>';
  }

  /* ---------- one station ---------- */
  function station(s, i) {
    var refs = [];
    s.blocks.forEach(function (b) { refs = refs.concat(b.r); });
    if (s.local) refs = refs.concat(s.local.r);
    if (s.sides) refs = refs.concat(s.sides.a.r, s.sides.b.r);
    s.after.forEach(function (b) { refs = refs.concat(b.r); });
    if (s.id === 'pay') C.pay.jobs.forEach(function (j) { refs.push(j.r); });
    var figs = s.figs.map(function (k) { return fig(k, 'fg-st fg-' + k); }).join('');
    var sides = s.sides ? '<section class="sides" aria-labelledby="sd-' + s.id + '"><h3 id="sd-' + s.id + '">' + esc(s.sides.label) + '</h3><div class="sides-2">' +
      ['a', 'b'].map(function (k) { return '<div class="side side-' + k + '"><h4>' + esc(s.sides[k].h) + '</h4><p>' + esc(s.sides[k].t) + '</p></div>'; }).join('') + '</div></section>' : '';
    var local = s.local ? '<aside class="local"><h3>' + esc(s.local.h) + '</h3><p>' + esc(s.local.t) + '</p>' + (s.local.fig ? fig(s.local.fig, 'fg-local') : '') + '</aside>' : '';
    return '<section class="slide nm-sec nm-st nm-' + s.id + '" id="s-' + s.id + '" data-sec="' + s.id + '" aria-labelledby="h-' + s.id + '">' +
      head(s.id, T('Part ', 'Parte ') + (i + 1) + ' · ' + s.time, s.h, s.dq) +
      '<div class="nm-body' + (figs ? ' has-figs' : '') + '"><div class="pns" data-hl="' + s.id + '">' + s.blocks.map(block).join('') + sides + s.after.map(block).join('') + local + '</div>' +
      (figs ? '<div class="nm-figs">' + figs + '</div>' : '') + '</div>' +
      (s.id === 'pay' ? payBox() : '') +
      '<div class="st-q">' + written('st_' + s.id, 0, s.q.q, s.q.s, 3) + '</div>' +
      srcs(refs) + pager(s.id) + '</section>';
  }

  /* ---------- turn the crank (the drawing is made in projector.js when this part opens) ---------- */
  function proj() {
    var K = C.proj;
    return '<section class="slide nm-sec nm-proj" id="s-proj" data-sec="proj" aria-labelledby="h-proj">' +
      head('proj', T('Try it', 'Pruébalo'), K.h, K.dq) +
      '<div class="pj-top"><div class="pns pj-how" data-hl="proj">' + K.how.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' + fig('rich', 'fg-rich') + '</div>' +
      '<div class="pj" id="pj"><p class="pj-d">' + esc(K.d) + '</p><p class="pj-warn">' + esc(K.warn) + '</p>' +
      '<div class="pj-stage" id="pj-stage"><p class="pj-load">' + T('Loading the projector…', 'Cargando el proyector…') + '</p></div>' +
      '<p class="rec-label">' + REC + '</p>' +
      '<div class="pj-ctl"><div><label class="pj-sl"><span>' + esc(K.speed) + '</span><input type="range" id="pj-speed" min="0" max="2.5" step="0.05" value="0"></label>' +
      '<div class="pj-opt no-print"><button type="button" class="btn" id="pj-stop">' + esc(K.stop) + '</button><label><input type="checkbox" name="p_blink" checked> ' + esc(K.blink) + '</label></div></div>' +
      '<div><p class="pj-read"><b id="pj-pps">0</b><span>' + esc(K.pps) + '</span></p>' +
      '<fieldset class="pj-strips"><legend>' + esc(K.which) + '</legend>' + [['ball', K.ball], ['runner', K.runner], ['mine', K.mine]].map(function (o, i) {
        return '<label><input type="radio" name="p_strip" value="' + o[0] + '"' + (i ? '' : ' checked') + '> ' + esc(o[1]) + '</label>';
      }).join('') + '</fieldset></div></div>' +
      '<p class="pj-msg" id="pj-msg" role="status" aria-live="polite">' + esc(K.msg.zero) + '</p>' +
      '<p class="pj-tally"><span class="pj-goal" id="pj-goal">' + esc(K.goal) + '</span><span>' + esc(K.top) + ': <b id="pj-top">0</b></span></p>' +
      '<input type="hidden" name="p_top" value="0"><input type="hidden" name="p_goal" value="0"><input type="hidden" name="p_mine" value=""></div>' +
      '<div class="mk" id="mk"><h3>' + esc(K.makeh) + '</h3><p class="mk-d">' + esc(K.maked) + '</p><div class="mk-row" id="mk-row"></div>' +
      '<p class="rec-label">' + REC + '</p><p class="mk-tip">' + esc(K.maketip) + '</p>' +
      '<p class="mk-act no-print"><button type="button" class="btn" id="mk-clear">' + esc(K.clear) + '</button></p></div>' +
      '<div class="st-q">' + written('pq', 0, K.q.q, K.q.s, 3) + '</div>' + srcs(K.src) + pager('proj') + '</section>';
  }

  /* ---------- reading three real sources ---------- */
  function sourceSec() {
    var A = C.source;
    var cards = A.items.map(function (it) {
      return '<article class="sc"><h3><b>' + it.l + '</b> ' + esc(it.d) + '</h3>' + (it.k ? fig(it.k, 'fg-sc') +
        '<details class="sc-tx"><summary>' + T('Hard to read? Open the words.', '¿Difícil de leer? Abre el texto.') + '</summary><p>' + esc(it.tx) + '</p></details>' :
        '<div class="sc-tx"><p>' + esc(it.tx) + '</p></div>') + '</article>';
    }).join('');
    var chart = '<div class="sc-chart-w"><table class="sc-chart"><caption>' + T('Your source chart', 'Tu tabla de fuentes') + '</caption><thead><tr><th scope="col">' + T('Source', 'Fuente') + '</th>' + A.cols.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      A.items.map(function (it) { return '<tr><th scope="row">' + it.l + '</th>' + A.cols.map(function (c, j) { return '<td><textarea name="src_' + it.l + '_' + j + '" rows="3" aria-label="' + esc(T('Source ', 'Fuente ') + it.l + ': ' + c) + '"></textarea></td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    return '<section class="slide nm-sec nm-source" id="s-source" data-sec="source" aria-labelledby="h-source">' +
      head('source', T('Be the historian', 'Sé historiador'), A.h, A.dq) + '<p class="sc-d">' + esc(A.d) + '</p>' +
      '<div class="sc-grid">' + cards + '</div>' + chart +
      A.qs.map(function (q, i) { return written('sq_' + i, 0, q.q, q.s, 3); }).join('') +
      srcs(['TR', 'KL', 'AD']) + pager('source') + '</section>';
  }

  /* ---------- questions ---------- */
  function check() {
    var mc = '<section class="chk" aria-labelledby="ck-h"><h3 id="ck-h">' + T('Check yourself', 'Compruébalo') + '</h3><p class="chk-d">' + T('Choose one answer, then press Check. You get one try on each question.', 'Elige una respuesta y luego presiona Revisar. Tienes un intento en cada pregunta.') + '</p>' +
      C.mc.map(function (m, qi) {
        var nm = 'mc_' + qi;
        return '<fieldset class="mcq" data-q="' + qi + '" aria-labelledby="q-' + nm + '"><p class="mq" id="q-' + nm + '"><span class="nm-qn">' + (qi + 1) + '</span> ' + esc(m.q) + '</p>' +
          m.o.map(function (o, oi) { return '<label class="opt"><input type="radio" name="' + nm + '" value="' + oi + '"> <b class="ol">' + L[oi] + '</b> <span class="ot">' + esc(o) + '</span></label>'; }).join('') +
          '<input type="hidden" name="chk_' + qi + '" value="">' +
          '<div class="mc-act"><button type="button" class="btn" data-chk>' + T('Check my answer', 'Revisar mi respuesta') + '</button><span class="mark" aria-live="polite"></span> <a class="mc-back" href="#' + m.st + '">' + T('Look back at this part', 'Volver a esa parte') + '</a></div><p class="why" hidden></p></fieldset>';
      }).join('') + '</section>';
    var wq = '<section class="wr" aria-labelledby="wr-h"><h3 id="wr-h">' + T('Write about it', 'Escribe') + '</h3>' +
      C.wq.map(function (w, i) { return written('w_' + i, 0, w.q, w.s, 6); }).join('') + '</section>';
    return '<section class="slide nm-sec nm-check" id="s-check" data-sec="check" aria-labelledby="h-check">' +
      head('check', T('After the show', 'Después de la función'), T('Questions', 'Preguntas'), T('Show what you found out. Use the reading and the sources.', 'Muestra lo que averiguaste. Usa la lectura y las fuentes.')) +
      '<div class="nm-work">' + mc + wq + '</div>' + pager('check') + '</section>';
  }

  function finish() {
    return '<section class="slide nm-sec nm-fin" id="s-finish" data-sec="finish" aria-labelledby="h-finish"><header class="nm-hd"><h2 id="h-finish">' + T('Finish and turn in', 'Termina y entrega') + '</h2></header>' +
      '<div class="fn"><div class="fn-score"><p class="fn-l">' + T('Check yourself: your score', 'Compruébalo: tu puntaje') + '</p><p class="fn-big" id="fn-big" aria-live="polite"></p><p class="fn-open" id="fn-open"></p></div>' +
      '<div class="fn-id"><div class="pk-id"><label>' + T('Name', 'Nombre') + ' <input name="name" autocomplete="name"></label><label>' + T('Period', 'Período') + ' <select name="period"><option value=""></option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<option>' + n + '</option>'; }).join('') + '</select></label></div>' +
      '<p class="no-print"><button type="button" class="btn primary" id="fn-code-b">' + T('Get my result code', 'Obtener mi código de resultado') + '</button> <span class="score" id="fn-msg" aria-live="polite"></span></p>' +
      '<div class="ti-result" id="fn-code" hidden></div>' +
      '<ol class="fn-steps no-print"><li>' + T('Press <strong>Get my result code</strong>.', 'Presiona <strong>Obtener mi código de resultado</strong>.') + '</li><li>' + T('Press <strong>Print my work / save as PDF</strong>. Choose <strong>Save to Google Drive</strong>.', 'Presiona <strong>Imprimir mi trabajo / guardar como PDF</strong>. Elige <strong>Guardar en Google Drive</strong>.') + '</li><li>' + T('In Google Classroom, add your PDF and copy in your result code. Then turn it in.', 'En Google Classroom, agrega tu PDF y copia tu código de resultado. Luego entrégalo.') + '</li></ol></div></div>' +
      '<div class="savebar no-print"><span data-save-status>' + T('Your answers save on this device as you type.', 'Tus respuestas se guardan en este dispositivo mientras escribes.') + '</span>' +
      '<div class="savebtns"><button type="button" class="btn" id="fn-print">' + T('Print my work / save as PDF', 'Imprimir mi trabajo / guardar como PDF') + '</button><button type="button" class="btn" data-work-act="download">' + T('Download my work', 'Descargar mi trabajo') + '</button><button type="button" class="btn" data-work-act="restore">' + T('Restore from file', 'Restaurar desde un archivo') + '</button><button type="button" class="btn" data-work-act="clear">' + T('Start over', 'Empezar de nuevo') + '</button></div>' +
      '<span class="paper-links" data-no-tr><span>' + T('Paper copy:', 'Copia en papel:') + '</span> <a class="btn" href="../assignments/paper/u4_nickel_movies_paper' + (ES ? '-es' : '') + '.pdf" download>PDF</a> <a class="btn" href="../assignments/paper/u4_nickel_movies_paper' + (ES ? '-es' : '') + '.docx" download>Word</a></span></div>' +
      '<nav class="nm-pg no-print"><a class="btn" href="#check">' + T('Back: ', 'Atrás: ') + T('Check yourself', 'Compruébalo') + '</a><a class="btn primary" href="../index.html#deepdives">' + T('Back to Unit 4', 'Volver a la Unidad 4') + '</a></nav></section>';
  }

  /* ---------- assemble ---------- */
  var stubs = '<nav class="nm-stubs no-print" aria-label="' + T('Parts of this deep dive', 'Partes de esta exploración') + '"><ol>' + SECS.map(function (s, i) {
    return '<li><a href="#' + s[0] + '" data-go="' + s[0] + '"><b>' + (i ? i : '★') + '</b><span>' + esc(s[1]) + '</span><i data-prog="' + s[0] + '"></i></a></li>';
  }).join('') + '</ol></nav>';
  root.innerHTML = '<nav class="crumbs no-print" aria-label="' + T('Breadcrumb', 'Ruta') + '"><a href="../index.html">' + T('Unit 4', 'Unidad 4') + '</a><span aria-hidden="true">›</span><a href="../index.html#deepdives">' + T('Deep Dives', 'A fondo') + '</a><span aria-hidden="true">›</span><span>' + esc(C.title) + '</span></nav>' +
    '<form class="nm-form" data-work="u4-nickel-movies" autocomplete="off" novalidate>' + stubs +
    cover() + C.st.map(station).join('') + proj() + sourceSec() + check() + finish() + '<div id="nm-print" class="nm-print" aria-hidden="true"></div></form>';
  var form = $('form', root);

  /* ---------- moving between parts ---------- */
  var cur = null, pjLoaded = false, PJ = null;
  function loadProj() {
    if (pjLoaded) { if (PJ) PJ.wake(); return; } pjLoaded = true;
    var s = document.createElement('script'); s.src = 'projector.js';
    s.onload = function () { if (window.NICKEL_PROJ) PJ = window.NICKEL_PROJ({ form: form, stage: $('#pj-stage'), K: C.proj, es: ES }); };
    s.onerror = function () { $('#pj-stage').innerHTML = '<p class="pj-load">' + esc(C.proj.fail) + '</p>'; };
    document.body.appendChild(s);
  }
  function go(id, focus) {
    if (!SECS.some(function (s) { return s[0] === id; })) id = 'cover';
    if (cur === id) return;
    if (cur === 'proj' && PJ) PJ.sleep();
    cur = id;
    $$('.nm-sec', root).forEach(function (s) { s.classList.toggle('on', s.dataset.sec === id); });
    $$('.nm-stubs a', root).forEach(function (a) { if (a.dataset.go === id) { a.setAttribute('aria-current', 'step'); try { var ol = a.closest('ol'); ol.scrollLeft = a.offsetLeft - ol.offsetLeft - (ol.clientWidth - a.offsetWidth) / 2; } catch (e) {} } else a.removeAttribute('aria-current'); });
    try { document.dispatchEvent(new CustomEvent('sds:slide')); } catch (e) {}
    if (id === 'proj') loadProj();
    if (id === 'finish') score();
    if (focus) { window.scrollTo(0, Math.max(0, root.getBoundingClientRect().top + window.scrollY - 8)); var h = $('#s-' + id + ' h1, #s-' + id + ' h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  }
  window.addEventListener('hashchange', function () { go(location.hash.slice(1), true); });

  /* ---------- a nickel against a day's pay ---------- */
  function payCalc() {
    var pick = form.querySelector('input[name=pay_job]:checked'), job = null;
    C.pay.jobs.forEach(function (j) { if (pick && j.k === pick.value) job = j; });
    if (!job) job = C.pay.jobs[0];
    var day = job.w / 6, shows = Math.round(day / 0.05), bw = 2.5 / day;
    $('#pay-day').textContent = '$' + day.toFixed(2);
    $('#pay-shows').textContent = String(shows);
    $('#pay-bway').textContent = (Math.round(bw * 10) / 10).toString().replace('.', ES ? ',' : '.');
    $('#pay-fill').style.width = (100 / shows) + '%';
    $('#pay-frac').textContent = '1/' + shows + ' ' + C.pay.of;
  }
  form.addEventListener('change', function (e) { if (e.target.name === 'pay_job') payCalc(); });

  /* ---------- self-checked questions (the same way the other deep dives check them) ---------- */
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
  var SALT = 'sds-u4-quiz|', PREFIX = 'DDNM';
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
    var r = tally(), K = C.proj, h = '<h1>' + esc(C.title) + '</h1><p class="pr-id">' + T('Name', 'Nombre') + ': <b>' + esc(val('name')) + '</b> &nbsp; ' + T('Period', 'Período') + ': <b>' + esc(val('period')) + '</b> &nbsp; ' + T('Date', 'Fecha') + ': ' + new Date().toLocaleDateString(ES ? 'es' : 'en-US') +
      '</p><p class="pr-id">' + T('Check yourself', 'Compruébalo') + ': <b>' + r.right + T(' of ', ' de ') + NMC + '</b>' + (lastCode ? ' &nbsp; ' + T('Result code', 'Código de resultado') + ': <b>' + esc(lastCode) + '</b>' : '') + '</p>';
    h += '<h2>' + T('The reading', 'La lectura') + '</h2>';
    C.st.forEach(function (s, i) { h += '<p class="pr-q">' + (i + 1) + '. ' + esc(s.q.q) + '</p><p class="pr-a">' + esc(val('st_' + s.id)) + '</p>'; });
    var made = 0; try { made = (JSON.parse(val('p_mine') || '[]') || []).filter(function (x) { return x; }).length; } catch (e) {}
    h += '<h2>' + esc(K.h) + '</h2><p class="pr-id">' + esc(K.top) + ': ' + (val('p_top') || 0) + ' ' + esc(K.pps.toLowerCase()) + ' &nbsp; ' + esc(K.goal) + ' ' + (val('p_goal') === '1' ? T('Met.', 'Cumplida.') : T('Not met yet.', 'Todavía no.')) + ' &nbsp; ' + esc(K.mine) + ': ' + made + '/8</p><p class="pr-q">' + esc(K.q.q) + '</p><p class="pr-a">' + esc(val('pq')) + '</p>';
    h += '<h2>' + esc(C.source.h) + '</h2><table class="pr-t"><tr><th></th>' + C.source.cols.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr>' + C.source.items.map(function (it) { return '<tr><th>' + it.l + '</th>' + C.source.cols.map(function (c, j) { return '<td>' + esc(val('src_' + it.l + '_' + j)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
    C.source.qs.forEach(function (q, i) { h += '<p class="pr-q">' + esc(q.q) + '</p><p class="pr-a">' + esc(val('sq_' + i)) + '</p>'; });
    h += '<h2>' + T('Check yourself', 'Compruébalo') + '</h2><ol class="pr-mc">';
    C.mc.forEach(function (m, qi) {
      var fs = $('.mcq[data-q="' + qi + '"]', root), pick = fs.querySelector('input[type=radio]:checked'), done = fs.classList.contains('done');
      h += '<li>' + esc(m.q) + '<br><b>' + (pick ? L[+pick.value] + '. ' + esc(m.o[+pick.value]) : T('Not answered', 'Sin responder')) + '</b>' + (done ? (+pick.value === C.ans[qi] ? ' ✓' : ' ✗') : '') + '</li>';
    });
    h += '</ol><h2>' + T('Write about it', 'Escribe') + '</h2>';
    C.wq.forEach(function (w, i) { h += '<p class="pr-q">' + esc(w.q) + '</p><p class="pr-a">' + esc(val('w_' + i)) + '</p>'; });
    h += '<p class="pr-c">© 2026 ShadowDog Digital Studios. All Rights Reserved.</p>';
    $('#nm-print').innerHTML = h;
  }
  window.addEventListener('beforeprint', buildPrint);
  $('#fn-print').addEventListener('click', function () { buildPrint(); window.print(); });

  /* ---------- saved work comes back (the hub's autosave fires "restored") ---------- */
  form.addEventListener('restored', function () { tally(); payCalc(); if (cur === 'finish') score(); $('#fn-code').hidden = true; lastCode = ''; form.dispatchEvent(new Event('nm:proj')); });
  tally(); payCalc();
  go(location.hash.slice(1) || 'cover', false);
  window.NICKEL_APP = { go: go, makeCode: makeCode };
})();
