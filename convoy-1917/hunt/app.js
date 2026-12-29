/* Listen for the U-boat. Unit 4 deep dive and game (Chapter 4, next to Convoy 1917).
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var S = window.HUNT, root = document.getElementById('bt');
  if (!S || !root) return;
  var LANG = 'en';
  try { if (!window.SDS_NO_ES && localStorage.getItem('pp_lang') === 'es') LANG = 'es'; } catch (e) {}
  var ES = LANG === 'es', C = S[LANG], EN = S.en;
  function T(en, es) { return ES ? es : en; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  var REDUCE = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var R0 = '../../';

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
  var GAMES = { ear: 1, fix: 1, echo: 1, hunt: 1 };
  var PAPER = R0 + 'assignments/paper/u4_sub_hunt_paper' + (ES ? '-es' : '');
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
    return '<div class="wq"><p class="wq-q"><label for="' + id + '"><span class="bt-qn">W' + n + '</span> ' + esc(w.q) + '</label></p>' +
      '<p class="wq-s">' + T('Sentence starter: ', 'Para empezar: ') + w.s.map(function (x) { return '<i>' + esc(x) + '</i>'; }).join(' ') + '</p>' +
      '<textarea id="' + id + '" name="' + name + '" rows="4" placeholder="' + esc(w.s.join(' ')) + '"></textarea></div>';
  }
  var wqN = 0, mcN = 0;
  function mcBlock(si) {
    var s = ST[si]; if (!s.mc.length) return '';
    return s.mc.map(function (m, qi) {
      var nm = 'mc_' + si + '_' + qi; mcN++;
      return '<fieldset class="mcq" data-s="' + si + '" data-q="' + qi + '" aria-labelledby="q-' + nm + '"><p class="mq" id="q-' + nm + '"><span class="bt-qn">' + mcN + '</span> ' + esc(m.q) + '</p>' +
        m.o.map(function (o, oi) { return '<label class="opt"><input type="radio" name="' + nm + '" value="' + oi + '"> <b class="ol">' + L[oi] + '</b> <span class="ot">' + esc(o) + '</span></label>'; }).join('') +
        '<input type="hidden" name="chk_' + si + '_' + qi + '" value="">' +
        '<div class="mc-act"><button type="button" class="btn" data-chk>' + T('Check my answer', 'Revisar mi respuesta') + '</button><span class="mark" aria-live="polite"></span></div><p class="why" hidden></p></fieldset>';
    }).join('');
  }
  function checks(si) {
    var mc = mcBlock(si); if (!mc) return '';
    return '<section class="chk" aria-labelledby="ck-' + si + '"><h3 id="ck-' + si + '">' + T('Check yourself', 'Compruébalo') + '</h3><p class="chk-d">' + T('Choose one answer, then press Check. You get one try on each question.', 'Elige una respuesta y luego presiona Revisar. Tienes un intento en cada pregunta.') + '</p>' + mc + '</section>';
  }
  function writes(si) {
    var s = ST[si]; if (!s.wq.length) return '';
    return '<section class="wr" aria-labelledby="wr-' + si + '"><h3 id="wr-' + si + '">' + T('Write about it', 'Escribe') + '</h3>' + s.wq.map(function (w, i) { wqN++; return written('w_' + si + '_' + i, wqN, w); }).join('') + '</section>';
  }
  function sources(si) {
    var refs = EN.stations[si].r || [];
    return '<details class="srcs"><summary>' + T('Sources for this station', 'Fuentes de esta estación') + '</summary><ul>' + refs.map(function (r) { return '<li>' + esc(S.src[r]) + '</li>'; }).join('') + '</ul></details>';
  }
  function block(b) { var c = nw(); return '<div class="pn"><h3' + c + '>' + esc(b.h) + '</h3><p' + c + '>' + esc(b.t) + '</p></div>'; }
  function blocks(s) { return s.blocks.map(block).join(''); }
  function dis(s) { return s.dis ? '<p class="dis"' + nw() + '>' + esc(s.dis) + '</p>' : ''; }
  function head(si) {
    var s = ST[si];
    return '<header class="bt-hd"><p class="bt-part">' + T('Station ', 'Estación ') + (si + 1) + T(' of ', ' de ') + N + '</p><h2 id="h-' + s.id + '"' + nw() + '>' + esc(s.h) + '</h2><p class="bt-dq"' + nw() + '>' + esc(s.dq) + '</p></header>';
  }
  function open(si, cls) { var s = ST[si]; return '<section class="slide bt-sec ' + (cls || '') + '" id="s-' + s.id + '" data-sec="' + s.id + '" aria-labelledby="h-' + s.id + '">' + head(si); }
  function close(si) { return sources(si) + checks(si) + writes(si) + pager(si + 1) + '</section>'; }
  function gameSlot(k) {
    return '<section class="gm-wrap no-print" aria-label="' + T('Game', 'Juego') + '"><div data-game="' + k + '"><p class="gm-wait">' + T('The game opens here.', 'El juego se abre aquí.') + '</p></div>' +
      '<p class="gm-skipnote" id="skip-' + k + '" tabindex="-1" hidden></p><p class="gm-phone">' + T('This game is easier on a laptop-size screen. On a small phone you can skip it, or use the paper copy.', 'Este juego es más fácil en una pantalla del tamaño de una laptop. En un teléfono pequeño puedes saltarlo, o usar la copia en papel.') + '</p>' +
      '<input type="hidden" name="g_' + k + '" value=""></section>';
  }

  /* ---------- cover ---------- */
  function cover() {
    var c = nw();
    return '<section class="slide bt-sec bt-cover" id="s-cover" data-sec="cover" aria-labelledby="cv-h">' +
      '<div class="cv-grid"><div class="cv-txt"><p class="cv-kick">' + T('Unit 4 deep dive and game · Chapter 4', 'Unidad 4, a fondo y juego · Capítulo 4') + '</p>' +
      '<h1 id="cv-h"' + c + '>' + esc(C.title) + '</h1><p class="cv-deck"' + c + '>' + esc(C.deck) + '</p>' +
      '<div data-hl="hx-cover"><p class="cv-lede"' + c + '>' + esc(C.opening) + '</p></div>' +
      '<div class="cv-q"><p class="cv-ql">' + T('The question', 'La pregunta') + '</p><p class="cv-qq"' + c + '>' + esc(C.question) + '</p></div>' +
      '<p class="dis cv-sonar"' + c + '>' + esc(C.sonar) + '</p>' +
      '<p class="cv-skill"><b>' + esc(C.skill) + '.</b> ' + esc(C.skillNote) + '</p>' +
      '<p class="cv-go no-print"><a class="btn primary" href="#' + ST[0].id + '">' + esc(C.start) + '</a></p>' +
      '<p class="cv-links no-print"><a href="' + R0 + 'index.html#deepdives">' + T('Back to Unit 4', 'Volver a la Unidad 4') + '</a><a href="../sea/index.html">' + T('Convoy 1917: At Sea', 'Convoy 1917: En el mar') + '</a>' +
      '<span data-no-tr>' + T('Paper copy: ', 'Copia en papel: ') + '<a href="' + PAPER + '.pdf" target="_blank" rel="noopener">PDF</a> · <a href="' + PAPER + '.docx" download>Word</a></span></p></div>' +
      fig('cover', 'cv-fig') + '</div></section>';
  }
  function plainSec(si, cls) {
    var s = ST[si], f = s.fig ? fig(s.fig, 'fg-side') : '';
    return open(si, cls) + (f ? '<div class="two"><div class="two-b" data-hl="hx-' + s.id + '">' + blocks(s) + dis(s) + '</div><div class="two-a">' + f + '</div></div>' : '<div class="cols" data-hl="hx-' + s.id + '">' + blocks(s) + '</div>' + dis(s)) + close(si);
  }
  function gameSec(si) {
    var s = ST[si];
    return open(si, 'hx-game hx-' + s.id) + '<div class="cols" data-hl="hx-' + s.id + '">' + blocks(s) + '</div>' + dis(s) + gameSlot(s.id) +
      (s.after ? '<div class="cols hx-after" data-hl="hx-' + s.id + '-b">' + s.after.map(block).join('') + '</div>' : '') +
      (s.learn ? '<p class="dis hx-learn"' + nw() + '>' + esc(s.learn) + '</p>' : '') + close(si);
  }
  function sourceSec(si) {
    var s = ST[si];
    return open(si, 'hx-source') + '<div class="src-grid"><div class="src-a">' + fig('fix', 'fg-ad') +
      '<div class="tr-q"><p class="src-l">' + esc(s.quoteL) + '</p><div data-no-tr>' + s.quotes.map(function (q) { return '<blockquote lang="en">' + esc(q) + '</blockquote>'; }).join('') + '</div><p class="tr-n">' + esc(s.quoteN) + '</p></div></div>' +
      '<div class="src-b"><div data-hl="hx-' + s.id + '">' + blocks(s) + '</div><div class="src-help"><h3>' + esc(s.stepsH) + '</h3><ol>' + s.steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></div>' +
      '<p class="hist"' + nw() + '>' + esc(s.hist) + '</p></div></div>' + close(si);
  }
  function viewsSec(si) {
    var s = ST[si];
    var cases = '<section class="cases" aria-labelledby="cs-h"><h3 id="cs-h">' + esc(s.casesH) + '</h3><div class="cases-2" data-hl="hx-cases">' + s.cases.map(function (c, i) { var k = nw(); return '<div class="case case-' + i + '"><h4' + k + '>' + esc(c.h) + '</h4><ul>' + c.p.map(function (p) { return '<li' + k + '>' + esc(p) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div></section>';
    return open(si, 'hx-views') + '<div class="cols one" data-hl="hx-' + s.id + '">' + blocks(s) + '</div>' + cases + close(si);
  }

  /* ---------- finish ---------- */
  function finish() {
    return '<section class="slide bt-sec bt-fin" id="s-finish" data-sec="finish" aria-labelledby="h-finish"><header class="bt-hd"><h2 id="h-finish">' + T('Finish and turn in', 'Termina y entrega') + '</h2></header>' +
      '<div class="fn"><div class="fn-score"><p class="fn-l">' + T('Check yourself: your score', 'Compruébalo: tu puntaje') + '</p><p class="fn-big" id="fn-big" aria-live="polite"></p><p class="fn-open" id="fn-open"></p><p class="fn-wr" id="fn-wr"></p><p class="fn-wr" id="fn-gm"></p></div>' +
      '<div class="fn-id"><div class="pk-id"><label>' + T('Name', 'Nombre') + ' <input name="name" autocomplete="name"></label><label>' + T('Period', 'Período') + ' <select name="period"><option value=""></option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<option>' + n + '</option>'; }).join('') + '</select></label></div>' +
      '<p class="no-print"><button type="button" class="btn primary" id="fn-code-b">' + T('Get my result code', 'Obtener mi código de resultado') + '</button> <span class="score" id="fn-msg" aria-live="polite"></span></p>' +
      '<div class="ti-result" id="fn-code" hidden></div>' +
      '<ol class="fn-steps no-print"><li>' + T('Press <strong>Get my result code</strong>.', 'Presiona <strong>Obtener mi código de resultado</strong>.') + '</li><li>' + T('Press <strong>Print my work / save as PDF</strong>. Choose <strong>Save to Google Drive</strong>.', 'Presiona <strong>Imprimir mi trabajo / guardar como PDF</strong>. Elige <strong>Guardar en Google Drive</strong>.') + '</li><li>' + T('In Google Classroom, add your PDF and copy in your result code. Then turn it in.', 'En Google Classroom, agrega tu PDF y copia tu código de resultado. Luego entrégalo.') + '</li></ol></div></div>' +
      '<div class="savebar no-print"><span data-save-status>' + T('Your answers save on this device as you type.', 'Tus respuestas se guardan en este dispositivo mientras escribes.') + '</span>' +
      '<div class="savebtns"><button type="button" class="btn" id="fn-print">' + T('Print my work / save as PDF', 'Imprimir mi trabajo / guardar como PDF') + '</button><button type="button" class="btn" data-work-act="download">' + T('Download my work', 'Descargar mi trabajo') + '</button><button type="button" class="btn" data-work-act="restore">' + T('Restore from file', 'Restaurar desde un archivo') + '</button><button type="button" class="btn" data-work-act="clear">' + T('Start over', 'Empezar de nuevo') + '</button></div>' +
      '<span class="paper-links" data-no-tr><span>' + T('Paper copy:', 'Copia en papel:') + '</span> <a class="btn" href="' + PAPER + '.pdf" download>PDF</a> <a class="btn" href="' + PAPER + '.docx" download>Word</a></span></div>' +
      '<nav class="bt-pg no-print"><a class="btn" href="#' + ST[N - 1].id + '">' + T('Back: ', 'Atrás: ') + esc(ST[N - 1].nav) + '</a><a class="btn primary" href="' + R0 + 'index.html#deepdives">' + T('Back to Unit 4', 'Volver a la Unidad 4') + '</a></nav></section>';
  }

  /* ---------- assemble (stations in page order so question numbers run 1 to 12) ---------- */
  var stubs = '<nav class="bt-stubs no-print" aria-label="' + T('Stations', 'Estaciones') + '"><ol>' + SECS.map(function (s, i) {
    return '<li><a href="#' + s[0] + '" data-go="' + s[0] + '"><b>' + (i === 0 ? '★' : i === SECS.length - 1 ? '✓' : i) + '</b><span>' + esc(s[1]) + '</span><i data-prog="' + s[0] + '"></i></a></li>';
  }).join('') + '</ol></nav>';
  var body = cover() + ST.map(function (s, si) {
    return GAMES[s.id] ? gameSec(si) : s.id === 'source' ? sourceSec(si) : s.id === 'views' ? viewsSec(si) : plainSec(si, 'hx-' + s.id);
  }).join('') + finish();
  root.innerHTML = '<nav class="crumbs no-print" aria-label="' + T('Breadcrumb', 'Ruta') + '"><a href="' + R0 + 'index.html">' + T('Unit 4', 'Unidad 4') + '</a><span aria-hidden="true">›</span><a href="' + R0 + 'index.html#deepdives">' + T('Deep Dives', 'A fondo') + '</a><span aria-hidden="true">›</span><span>' + esc(C.title) + '</span></nav>' +
    '<form class="bt-form" data-work="u4-sub-hunt" autocomplete="off" novalidate>' + stubs + body + '<div id="bt-print" class="bt-print" aria-hidden="true"></div></form>';
  var form = $('form', root);
  function val(n) { var f = form.elements[n]; return f ? (f.value || '') : ''; }
  function setField(n, v) { var f = form.elements[n]; if (!f) return; f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); }

  /* ---------- the games ---------- */
  var SKIPS = {
    ear: T('Skipped. Here is what the game shows: one boat gets a line, not a place, and it must stop its engines to listen.', 'Saltado. Esto es lo que muestra el juego: un solo barco obtiene una línea, no un lugar, y tiene que apagar sus motores para escuchar.'),
    fix: T('Skipped. Here is what the game shows: lines from three boats cross at one place, the fix. Then the U-boat moves, so the crews listen again.', 'Saltado. Esto es lo que muestra el juego: las líneas de tres barcos se cruzan en un lugar, el «fix». Luego el submarino se mueve, así que las tripulaciones escuchan otra vez.'),
    echo: T('Skipped. Here is what the game shows: time the echo, work out how far the sound went, and cut it in half to get the distance.', 'Saltado. Esto es lo que muestra el juego: mide el tiempo del eco, calcula cuánto recorrió el sonido y divídelo entre dos para obtener la distancia.'),
    hunt: T('Skipped. Here is what the game shows: far away, the direction lines are rough. Crews had to run closer, stop, and listen again, and the U-boat kept moving.', 'Saltado. Esto es lo que muestra el juego: de lejos, las líneas de dirección son poco exactas. Las tripulaciones tenían que acercarse, parar y escuchar otra vez, y el submarino seguía moviéndose.')
  };
  if (window.HUNT_GAME) window.HUNT_GAME.init({
    ES: ES, REDUCE: REDUCE, sndNote: C.sndNote, learn: ST[1].learn,
    set: setField, get: val, changed: function () { prog(); },
    skipped: function (k) { var p = $('#skip-' + k); p.textContent = SKIPS[k]; p.hidden = false; p.focus(); prog(); }
  });

  /* ---------- moving between stations ---------- */
  var cur = null;
  function go(id, focus) {
    if (!SECS.some(function (s) { return s[0] === id; })) id = 'cover';
    if (cur === id) return; cur = id;
    $$('.bt-sec', root).forEach(function (s) { s.classList.toggle('on', s.dataset.sec === id); });
    $$('.bt-stubs a', root).forEach(function (a) { if (a.dataset.go === id) { a.setAttribute('aria-current', 'step'); try { a.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {} } else a.removeAttribute('aria-current'); });
    try { document.dispatchEvent(new CustomEvent('sds:slide')); } catch (e) {}
    if (window.HUNT_GAME) window.HUNT_GAME.show(GAMES[id] ? id : null);
    if (id === 'finish') score();
    if (focus) { window.scrollTo(0, Math.max(0, root.getBoundingClientRect().top + window.scrollY - 8)); var h = $('#s-' + id + ' h1, #s-' + id + ' h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  }
  window.addEventListener('hashchange', function () { go(location.hash.slice(1), true); });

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
  function tally() {
    var res = { right: 0, done: 0, by: {} };
    $$('.mcq', root).forEach(function (fs) { var id = ST[+fs.dataset.s].id, ok = mcState(fs), b = res.by[id] || (res.by[id] = [0, 0, 0]); b[2]++; if (ok !== null) { b[1]++; res.done++; if (ok) { b[0]++; res.right++; } } });
    return res;
  }
  function gmWord(v) { return v === 'ok' ? T('done', 'hecho') : v === 'skip' ? T('skipped', 'saltado') : T('not done yet', 'sin hacer'); }
  function prog() {
    var r = tally();
    SECS.forEach(function (s) {
      var pr = $('[data-prog="' + s[0] + '"]', root), b = r.by[s[0]], t = b && b[1] ? b[1] + '/' + b[2] : '';
      if (GAMES[s[0]]) { var g = val('g_' + s[0]); t = (g === 'ok' ? '✓ ' : g === 'skip' ? '↷ ' : '') + t; }
      if (pr) pr.textContent = t.trim();
    });
    return r;
  }
  function wrDone() { var n = 0, t = 0; $$('textarea', form).forEach(function (a) { t++; if (a.value.trim()) n++; }); return [n, t]; }
  function score() {
    var r = prog(), w = wrDone();
    $('#fn-big').textContent = r.right + T(' of ', ' de ') + TOTAL;
    $('#fn-open').textContent = r.done < TOTAL ? (TOTAL - r.done) + T(' questions are not checked yet. Go back and press Check on each one.', ' preguntas todavía no están revisadas. Regresa y presiona Revisar en cada una.') : T('All 12 questions are checked.', 'Las 12 preguntas están revisadas.');
    $('#fn-wr').textContent = T('Written answers: ', 'Respuestas escritas: ') + w[0] + T(' of ', ' de ') + w[1] + '.';
    $('#fn-gm').textContent = T('Game stages: ', 'Etapas del juego: ') + ['ear', 'fix', 'echo', 'hunt'].map(function (k, i) { return (i + 1) + ' ' + gmWord(val('g_' + k)); }).join(' · ') + '. ' + T('The game does not change your score.', 'El juego no cambia tu puntaje.');
    return r;
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-chk]');
    if (b) {
      var fs = b.closest('.mcq'), mark = fs.querySelector('.mark');
      if (!fs.querySelector('input[type=radio]:checked')) { mark.textContent = T('Choose an answer first.', 'Primero elige una respuesta.'); mark.className = 'mark no'; return; }
      var h = fs.querySelector('input[type=hidden]'); h.value = '1'; h.dispatchEvent(new Event('input', { bubbles: true })); prog();
    }
  });
  form.addEventListener('change', function (e) { var fs = e.target.closest && e.target.closest('.mcq'); if (fs && !fs.classList.contains('done')) fs.querySelector('.mark').textContent = ''; });

  /* ---------- result code: the same recipe the hub's graded assignments use (assets/assign.js) ---------- */
  var SALT = 'sds-u4-quiz|', PREFIX = 'DDSH';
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
      '</p><p class="pr-id">' + T('Check yourself', 'Compruébalo') + ': <b>' + r.right + T(' of ', ' de ') + TOTAL + '</b>' + (lastCode ? ' &nbsp; ' + T('Result code', 'Código de resultado') + ': <b>' + esc(lastCode) + '</b>' : '') + '</p><p class="pr-id">' + esc($('#fn-gm').textContent) + '</p>';
    var qn = 0, wn = 0;
    ST.forEach(function (s, si) {
      if (!s.mc.length && !s.wq.length) return;
      h += '<h2>' + (si + 1) + '. ' + esc(s.h) + '</h2>';
      s.mc.forEach(function (m, qi) {
        qn++; var pick = form.querySelector('input[name="mc_' + si + '_' + qi + '"]:checked'), done = val('chk_' + si + '_' + qi) === '1';
        h += '<p class="pr-q">' + qn + '. ' + esc(m.q) + '</p><p class="pr-a">' + (pick ? L[+pick.value] + '. ' + esc(m.o[+pick.value]) + (done ? (+pick.value === EN.stations[si].mc[qi].a ? ' ✓' : ' ✗') : T(' (not checked)', ' (sin revisar)')) : '—') + '</p>';
      });
      s.wq.forEach(function (w, i) { wn++; h += '<p class="pr-q">W' + wn + '. ' + esc(w.q) + '</p><p class="pr-a pr-w">' + esc(val('w_' + si + '_' + i)) + '</p>'; });
    });
    h += '<p class="pr-f">© 2026 ShadowDog Digital Studios. All Rights Reserved.</p>';
    $('#bt-print').innerHTML = h;
  }
  $('#fn-print').addEventListener('click', function () { buildPrint(); window.print(); });
  window.addEventListener('beforeprint', buildPrint);

  /* ---------- saved work comes back (the hub's autosave fires "restored") ---------- */
  function restored() { prog(); if (cur === 'finish') score(); $('#fn-code').hidden = true; lastCode = ''; }
  form.addEventListener('restored', restored);
  form.addEventListener('reset', function () { $$('input[type=hidden]', form).forEach(function (h) { h.value = ''; }); $$('.gm-skipnote', form).forEach(function (p) { p.hidden = true; }); setTimeout(restored, 0); });
  prog();
  go(location.hash.slice(1) || 'cover');
})();
