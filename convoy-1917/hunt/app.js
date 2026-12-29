/* Listen for the U-boat. Unit 4 deep dive and game (Chapter 5, next to Convoy 1917).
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

  var NR = null;
  var ST = C.stations, N = ST.length, TOTAL = 12, L = 'ABCD';
  var SECS = [['cover', T('Start', 'Inicio')]].concat(ST.map(function (s) { return [s.id, s.nav]; })).concat([['finish', T('Finish', 'Final')]]);
  var GAMES = { ear: 1, fix: 1, echo: 1, hunt: 1 };
  var PAPER = R0 + 'assignments/paper/u4_sub_hunt_paper' + (ES ? '-es' : '');
  /* narration clips: every narrated element carries data-nw="NN"; one recording per number (audio/u4_hunt_NN.mp3).
     nc() starts the next clip; nw() marks an element as part of the clip that is open. */
  var ncN = 0;
  function nc() { ncN++; return ''; }
  function ncode() { return (ncN < 10 ? '0' : '') + ncN; }
  function nw() { return ' data-nw="' + ncode() + '"'; }
  /* a Listen button for the clip that is open; its label is drawn by CSS from data-t, so it adds no text to the highlighter's zones */
  function lis(what) { return '<button type="button" class="nb-l no-print" data-nl="' + ncode() + '" aria-label="' + T('Listen: ', 'Escuchar: ') + esc(what) + '" data-t="' + T('Listen', 'Escuchar') + '" hidden></button>'; }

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
    return '<header class="bt-hd"><p class="bt-part">' + T('Station ', 'Estación ') + (si + 1) + T(' of ', ' de ') + N + '</p><h2 id="h-' + s.id + '"' + nw() + '>' + esc(s.h) + '</h2><p class="bt-dq"' + nw() + '>' + esc(s.dq) + '</p>' + lis(s.h) + '</header>';
  }
  function open(si, cls) { var s = ST[si]; nc(); return '<section class="slide bt-sec ' + (cls || '') + '" id="s-' + s.id + '" data-sec="' + s.id + '" aria-labelledby="h-' + s.id + '">' + head(si); }
  function close(si) { return sources(si) + checks(si) + writes(si) + pager(si + 1) + '</section>'; }
  function gameSlot(k) {
    return '<section class="gm-wrap no-print" aria-label="' + T('Game', 'Juego') + '"><div data-game="' + k + '"><p class="gm-wait">' + T('The game opens here.', 'El juego se abre aquí.') + '</p></div>' +
      '<p class="gm-skipnote" id="skip-' + k + '" tabindex="-1" hidden></p><p class="gm-phone">' + T('This game is easier on a laptop-size screen. On a small phone you can skip it, or use the paper copy.', 'Este juego es más fácil en una pantalla del tamaño de una laptop. En un teléfono pequeño puedes saltarlo, o usar la copia en papel.') + '</p>' +
      '<input type="hidden" name="g_' + k + '" value=""></section>';
  }

  /* ---------- cover ---------- */
  function cover() {
    nc(); var c = nw();
    return '<section class="slide bt-sec bt-cover" id="s-cover" data-sec="cover" aria-labelledby="cv-h">' +
      '<div class="cv-grid"><div class="cv-txt"><p class="cv-kick">' + T('Unit 4 deep dive and game · Chapter 5', 'Unidad 4, a fondo y juego · Capítulo 5') + '</p>' +
      '<h1 id="cv-h"' + c + '>' + esc(C.title) + '</h1><p class="cv-deck"' + c + '>' + esc(C.deck) + '</p>' + lis(C.title) +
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
      (s.after || s.learn ? nc() + lis(s.after ? s.after[0].h : T('What you learned', 'Lo que aprendiste')) : '') + (s.after ? '<div class="cols hx-after" data-hl="hx-' + s.id + '-b">' + s.after.map(block).join('') + '</div>' : '') +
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
    var s = ST[si], top = open(si, 'hx-views') + '<div class="cols one" data-hl="hx-' + s.id + '">' + blocks(s) + '</div>';
    var cases = '<section class="cases" aria-labelledby="cs-h"><h3 id="cs-h">' + esc(s.casesH) + '</h3><div class="cases-2" data-hl="hx-cases">' + s.cases.map(function (c, i) { nc(); var k = nw(); return '<div class="case case-' + i + '"><h4' + k + '>' + esc(c.h) + '</h4><ul>' + c.p.map(function (p) { return '<li' + k + '>' + esc(p) + '</li>'; }).join('') + '</ul>' + lis(c.h) + '</div>'; }).join('') + '</div></section>';
    return top + cases + close(si);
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
    skipped: function (k) { var p = $('#skip-' + k); p.textContent = SKIPS[k]; p.hidden = false; p.focus(); prog(); },
    /* a stage was finished or skipped: the reading under the game may start */
    done: function (k) { if (NR) NR.after(k); },
    /* Sound: off also silences the narration */
    sound: function (v) { if (!v && NR) NR.stop(); }
  });

  /* ---------- moving between stations ---------- */
  var cur = null;
  function go(id, focus) {
    if (!SECS.some(function (s) { return s[0] === id; })) id = 'cover';
    if (cur === id) return; cur = id; document.dispatchEvent(new CustomEvent("sds:bgm",{detail:!GAMES[id]}));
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

  /* ---------- narration: one recording per station (and per panel group under a game); words light up as they are spoken.
     Recorded English only. Spanish keeps the hub's device-voice Read aloud unless Spanish recordings
     (audio/u4_hunt_NN_es.mp3 and "es" timings in audio/narr.json) are added later.
     Shares the hub's saved choices: sds_auto_narr and sds_read_rate.
     This is a game page: the game's sounds wait while a clip is being read (HUNT_GAME.hold), any game action stops
     the reading, and the game's "Sound: off" also silences the narration. ---------- */
  NR = (function () {
    var G = window.HUNT_GAME, TM = null, au = new Audio(), q = [], qi = -1, mode = '', armed = false, follow = true, toks = [], tms = [], wi = -1, gap = 0, wait = 0, loaded = false;
    var soon = false, upause = false, hub = false, hubT = 0, said = {};
    var HL = !!(window.CSS && CSS.highlights && window.Highlight), syn = window.speechSynthesis;
    au.preload = 'auto';
    function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
    function autoOn() { return ls('sds_auto_narr') !== 'off'; }
    function rate() { return parseFloat(ls('sds_read_rate') || '1') || 1; }
    function sndOn() { return !G || !G.sound || G.sound(); }
    var booting = !!window.fetch && autoOn() && sndOn();
    /* the game's sounds stay silent while a clip is being read, is about to start, or the device voice is reading */
    function hold() { if (G && G.hold) G.hold(booting || soon || hub || (mode === 'rec' && !upause)); }
    function has(c) { return !!(TM && TM[c]); }
    function file(c) { return 'audio/u4_hunt_' + c + (ES ? '_es' : '') + '.mp3'; }
    function els(c) { return $$('[data-nw="' + c + '"]', root); }
    function shown(el) { return !!(el && el.getClientRects().length); }
    /* 0 = above the game on this station, 1 = under it */
    function side(c) { var s = $('.bt-sec.on', root), g = s && $('.gm-wrap', s), e = els(c)[0]; return g && e && (g.compareDocumentPosition(e) & 4) ? 1 : 0; }
    /* the clips of the station that is open now, in page order */
    function clips() {
      var seen = {}, out = [];
      $$('.bt-sec.on [data-nw]', root).forEach(function (el) { var c = el.getAttribute('data-nw'); if (!seen[c] && has(c) && shown(el)) { seen[c] = 1; out.push(c); } });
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
    function clr() { wi = -1; if (HL) CSS.highlights.delete('hx-narr'); $$('.nw-now', root).forEach(function (e) { e.classList.remove('nw-now'); }); }
    var bar = document.createElement('div');
    bar.className = 'read-bar hx-nb no-print'; bar.hidden = true; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', T('Narration controls', 'Controles de la narración'));
    bar.innerHTML = '<span class="rb-t">' + T('Narration', 'Narración') + '</span><button type="button" class="btn" data-n="pause"></button><button type="button" class="btn" data-n="stop">' + T('Stop', 'Parar') + '</button>' +
      '<label>' + T('Speed', 'Velocidad') + ' <select data-n="rate"><option value="0.8">' + T('Slow', 'Lenta') + '</option><option value="1">Normal</option><option value="1.2">' + T('Fast', 'Rápida') + '</option></select></label>';
    document.body.appendChild(bar);
    var autoB = document.createElement('button'); autoB.type = 'button'; autoB.className = 'btn hx-auto no-print'; autoB.hidden = true;
    function sync() {
      bar.hidden = !mode;
      $('[data-n="pause"]', bar).textContent = au.paused && mode ? T('Resume', 'Seguir') : T('Pause', 'Pausa');
      var sel = $('select', bar), r = String(rate()); if (sel.value !== r) sel.value = r; if (sel.selectedIndex < 0) sel.value = '1';
      autoB.textContent = autoOn() ? T('Auto narration: on', 'Narración automática: sí') : T('Auto narration: off', 'Narración automática: no');
      autoB.setAttribute('aria-pressed', autoOn() ? 'true' : 'false');
      var now = mode ? q[qi] : '';
      $$('.nb-l', root).forEach(function (b) { var on = b.dataset.nl === now; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.setAttribute('data-t', on ? T('Stop', 'Parar') : T('Listen', 'Escuchar')); });
      var rb = document.querySelector('.tools-dock [data-act="read"]'); if (rb && TM) rb.setAttribute('aria-pressed', mode ? 'true' : 'false');
      hold();
    }
    function stop() { armed = false; clearTimeout(gap); clearTimeout(wait); soon = false; upause = false; mode = ''; q = []; qi = -1; try { au.pause(); } catch (e) {} clr(); sync(); }
    function hubBar() { return document.querySelector('.read-bar:not(.hx-nb)'); }
    function hubStop() { var hb = hubBar(), b = hb && !hb.hidden && hb.querySelector('[data-r="stop"]'); if (b) b.click(); }
    function tick() {
      if (mode !== 'rec') return;
      var t = au.currentTime + 0.04, k = -1;
      for (var j = 0; j < tms.length; j++) { if (tms[j] !== null && tms[j] <= t) k = j; else if (tms[j] !== null) break; }
      if (k !== wi && k >= 0 && toks.length === tms.length) {
        wi = k; var w = toks[k];
        if (!w.el.classList.contains('nw-now')) { $$('.nw-now', root).forEach(function (e) { e.classList.remove('nw-now'); }); w.el.classList.add('nw-now'); }
        var r = range(w);
        if (r) {
          if (HL) CSS.highlights.set('hx-narr', new Highlight(r));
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
      soon = true; hold();
      var p = au.play(), mine = c;
      var ok = function () { if (q[qi] !== mine) return; armed = false; soon = false; mode = 'rec'; sync(); requestAnimationFrame(tick); };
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
    /* from: start at this clip. all: read past the game too (the dock's Read aloud). Otherwise the reading stays on its own side of the game. */
    function start(from, auto, all) {
      stop(); if (!TM || document.documentElement.classList.contains('locked')) return false;
      var list = clips(); if (from) { var i = list.indexOf(from); if (i < 0) return false; list = list.slice(i); }
      if (!list.length) return false;
      if (!all) { var sd = side(list[0]); list = list.filter(function (c) { return side(c) === sd; }); }
      if (!sndOn()) { if (auto) return false; if (G && G.soundOn) G.soundOn(); }
      q = list; qi = 0; if (!auto) follow = true; play(!!auto); return true;
    }
    function open() {
      stop(); follow = true;
      if (TM && autoOn() && sndOn() && clips().length) { soon = true; hold(); wait = setTimeout(function () { if (!mode && !armed && autoOn()) { if (!start(null, true)) { soon = false; hold(); } } else { soon = false; hold(); } }, 250); }
    }
    /* a game stage was finished or skipped: read what is under the game, once */
    function after(k) {
      if (said[k] || !TM || !autoOn() || !sndOn() || cur !== k) return;
      var list = clips().filter(function (c) { return side(c) === 1; }); if (!list.length) return;
      said[k] = 1; stop();
      wait = setTimeout(function () { if (cur === k && !mode && autoOn()) start(list[0], true); }, 1100);
    }
    au.addEventListener('ended', function () {
      if (mode !== 'rec') return; clr();
      if (qi + 1 < q.length) { gap = setTimeout(function () { if (mode === 'rec') { qi++; play(false); } }, 450); } else stop();
    });
    au.addEventListener('error', function () { if (mode || q.length) { var m = mode; stop(); if (m) hubRead(); } });
    au.addEventListener('play', sync); au.addEventListener('pause', sync);
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-n]'); if (!b || !mode) return;
      if (b.dataset.n === 'stop') stop();
      if (b.dataset.n === 'pause') { if (au.paused) { upause = false; var p = au.play(); if (p && p.catch) p.catch(function () {}); requestAnimationFrame(tick); } else { upause = true; au.pause(); } sync(); }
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
      if (clips().length) { e.stopPropagation(); e.preventDefault(); start(null, false, true); }
    }, true);
    /* held back by the browser until the first click or key press */
    ['pointerup', 'keyup'].forEach(function (ev) {
      document.addEventListener(ev, function (e) {
        if (!armed) return; var t = e.target;
        if (t.closest && t.closest('a,button,.read-bar,.tools-dock,.notes-panel,.langbar,input,textarea,select,.mcq,.gm-wrap,.bt-stubs,.bt-pg')) return;
        var keep = q[0]; armed = false; if (autoOn()) start(keep, true);
      });
    });
    /* stop when the student starts to work: any game action, an answer, a written answer */
    var WORK = '.gm-wrap,.mcq';
    function work(e) { if (!(e.target.closest && e.target.closest(WORK))) return; if (e.type === 'keydown' && (e.key === 'Tab' || e.key === 'Shift')) return; if (mode || armed || soon) stop(); if (hub) hubStop(); }
    ['pointerdown', 'keydown', 'input', 'change'].forEach(function (ev) { document.addEventListener(ev, work, true); });
    document.addEventListener('focusin', function (e) { if ((mode || armed) && e.target.matches && e.target.matches('input,textarea,select') && !e.target.closest('.read-bar,.gm-wrap')) stop(); });
    ['wheel', 'touchmove'].forEach(function (ev) { window.addEventListener(ev, function () { follow = false; }, { passive: true }); });
    document.addEventListener('sds:slide', open);
    /* the device voice (Spanish, or a recording that would not play): this page's recording stops, and the game's sounds wait for it too */
    document.addEventListener('sds:readstart', function () {
      stop(); hub = true; hold(); clearInterval(hubT);
      hubT = setInterval(function () { var hb = hubBar(); if (!hb || hb.hidden) { hub = false; clearInterval(hubT); hold(); } }, 400);
    });
    document.addEventListener('sds:readstop', function () { hub = false; clearInterval(hubT); hold(); });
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
      var fin = function () { booting = false; hold(); };
      if (!window.fetch) { fin(); return; }
      fetch('audio/narr.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        var t = j && j[LANG]; booting = false; if (t && Object.keys(t).length) { TM = t; ready(); } else hold();
      }).catch(fin);
    }
    hold();
    if (document.readyState === 'complete') setTimeout(boot, 0); else window.addEventListener('load', function () { setTimeout(boot, 0); });
    setTimeout(function () { if (booting) { booting = false; hold(); } }, 6000);
    return { au: au, clips: clips, words: words, start: start, stop: stop, after: after, st: function () { return { mode: mode, armed: armed, soon: soon, hub: hub, clip: mode || armed ? q[qi] : '', q: q.slice(), wi: wi, n: toks.length, t: tms.length, loaded: loaded, paused: au.paused, word: wi >= 0 && toks[wi] ? String(range(toks[wi])) : '' }; }, tm: function () { return TM; } };
  })();
  go(location.hash.slice(1) || 'cover');
  window.HUNT_APP = { go: go, narr: NR };
})();
