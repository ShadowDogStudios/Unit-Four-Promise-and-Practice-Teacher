/* Who Got the Headlines? Sports in Chicago and the Midwest, 1898–1920. Unit 4 deep dive.
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var S = window.SPORTS, root = document.getElementById('sp');
  if (!S || !root) return;
  var LANG = 'en';
  try { if (!window.SDS_NO_ES && localStorage.getItem('pp_lang') === 'es') LANG = 'es'; } catch (e) {}
  var ES = LANG === 'es', C = S[LANG];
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

  var SECS = [
    ['cover', T('Front page', 'Portada')], ['map', T('The map', 'El mapa')],
    ['football', T('Football', 'Fútbol americano')], ['baseball', T('Baseball', 'Béisbol')],
    ['boxing', T('Boxing', 'Boxeo')], ['racing', T('Horse racing', 'Carreras')],
    ['stories', T('Stories', 'Historias')], ['headlines', T('Headlines', 'Titulares')], ['finish', T('Finish', 'Final')]
  ];
  var SPORT = [
    { id: 'football', k: 'fb', t: T('College football', 'Fútbol americano universitario') },
    { id: 'baseball', k: 'bb', t: T('Professional baseball', 'Béisbol profesional') },
    { id: 'boxing', k: 'bx', t: T('Boxing and Jack Johnson', 'El boxeo y Jack Johnson') },
    { id: 'racing', k: 'hr', t: T('Horse racing', 'Carreras de caballos') }
  ];
  var L = 'ABCD';
  /* narration clips: every narrated element carries data-nw="NN"; one recording per number (audio/u4_sports_NN.mp3) */
  var ncN = 0;
  function nc() { ncN++; return (ncN < 10 ? '0' : '') + ncN; }
  function nw(c) { return ' data-nw="' + c + '"'; }
  /* the label is drawn by CSS from data-t, so the button adds no text to the student highlighter's zones */
  function lis(c, what) { return '<button type="button" class="nb-l no-print" data-nl="' + c + '" aria-label="' + T('Listen: ', 'Escuchar: ') + esc(what) + '" data-t="' + T('Listen', 'Escuchar') + '" hidden></button>'; }
  var REC = T('Reconstruction. Not a photograph.', 'Reconstrucción. No es una fotografía.');

  function fig(k, cls) {
    var m = S.img[k]; if (!m) return '';
    var cap = m[LANG], alt = cap.split(' — ')[0];
    return '<figure class="fg ' + (cls || '') + '"><img src="' + m.f + '" width="' + m.w + '" height="' + m.h + '" alt="' + esc(alt) + '" loading="lazy" decoding="async"><figcaption class="credit">' + esc(cap) + '</figcaption></figure>';
  }
  function srcLine(refs) {
    var seen = {}, out = [];
    refs.forEach(function (r) { var t = S.src[r]; if (t && !seen[t]) { seen[t] = 1; out.push(t); } });
    return out;
  }
  function pager(i) {
    var p = SECS[i - 1], n = SECS[i + 1];
    return '<nav class="sp-pg no-print" aria-label="' + T('Move between parts', 'Ir a otra parte') + '">' +
      (p ? '<a class="btn" href="#' + p[0] + '">' + T('Back: ', 'Atrás: ') + esc(p[1]) + '</a>' : '<span></span>') +
      (n ? '<a class="btn primary" href="#' + n[0] + '">' + T('Next: ', 'Sigue: ') + esc(n[1]) + '</a>' : '') + '</nav>';
  }
  function starter(list) { return list.join(' '); }
  function written(name, n, q, st) {
    var id = 'f_' + name;
    return '<div class="wq"><p class="wq-q"><label for="' + id + '"><span class="sp-qn">' + n + '</span> ' + esc(q) + '</label></p>' +
      '<p class="wq-s">' + T('Sentence starter: ', 'Para empezar: ') + st.map(function (x) { return '<i>' + esc(x) + '</i>'; }).join(' ') + '</p>' +
      '<textarea id="' + id + '" name="' + name + '" rows="4" placeholder="' + esc(starter(st)) + '"></textarea></div>';
  }

  /* ---------- cover ---------- */
  function cover() {
    var cut = C.title.indexOf('? ') + 1, h1 = C.title.slice(0, cut), deck = C.title.slice(cut + 1), c = nc();
    return '<section class="slide sp-sec sp-cover" id="s-cover" data-sec="cover" aria-labelledby="cv-h">' +
      '<p class="cv-folio"><span>' + T('Chicago and the Midwest', 'Chicago y el Medio Oeste') + '</span><span>1898–1920</span><span>' + T('Unit 4 deep dive', 'Unidad 4, a fondo') + '</span></p>' +
      '<h1 id="cv-h"' + nw(c) + '>' + esc(h1) + '</h1>' +
      '<p class="cv-deck"' + nw(c) + '>' + esc(deck) + '</p>' + lis(c, h1) +
      fig('I5', 'cv-fig') +
      '<div class="cv-cols"><div class="cv-lede"><p' + nw(c) + '>' + esc(C.opening) + '</p></div>' +
      '<div class="cv-box"><table><caption>' + T('Two crowds in Chicago', 'Dos multitudes en Chicago') + '</caption><tbody>' +
      '<tr><th scope="row">' + T('A horse race, 1904', 'Una carrera de caballos, 1904') + '</th><td>40,000</td></tr>' +
      '<tr><th scope="row">' + T('A World Series game, 1906', 'Un juego de la Serie Mundial, 1906') + '</th><td>19,249</td></tr></tbody></table></div>' +
      '<div class="cv-q"><p class="cv-ql"' + nw(c) + '>' + T('The question for this deep dive', 'La pregunta de esta exploración') + '</p><p class="cv-qq"' + nw(c) + '>' + esc(C.close.q) + '</p>' +
      '<p class="cv-go no-print"><a class="btn primary" href="#map">' + T('Start with the map', 'Empieza con el mapa') + '</a></p></div></div>' +
      '<p class="cv-links no-print"><a href="../index.html#deepdives">' + T('Back to Unit 4', 'Volver a la Unidad 4') + '</a>' +
      '<span data-no-tr>' + T('Paper copy: ', 'Copia en papel: ') + '<a href="../assignments/paper/u4_sports_paper' + (ES ? '-es' : '') + '.pdf" target="_blank" rel="noopener">PDF</a> · <a href="../assignments/paper/u4_sports_paper' + (ES ? '-es' : '') + '.docx" download>Word</a></span></p>' +
      '</section>';
  }

  /* ---------- the four sport sections ---------- */
  function sport(pi) {
    var P = C.parts[pi], sp = SPORT[pi], F = S.figs[pi], after = F.after || {};
    var hd = '<header class="sp-hd"><p class="sp-part">' + T('Part ', 'Parte ') + (pi + 1) + T(' of 4', ' de 4') + '</p><h2 id="h-' + sp.id + '">' + esc(sp.t) + '</h2><p class="sp-dq">' + esc(P.dq) + '</p></header>';
    var hc = pi === 2 ? nc() : '';
    var note = pi === 2 ? '<p class="sp-heads"' + nw(hc) + '>' + T('This part includes racist violence and a court case about a man’s marriages. It describes what happened in plain words.', 'Esta parte incluye violencia racista y un caso judicial sobre los matrimonios de un hombre. Describe lo que pasó con palabras sencillas.') + '</p>' + lis(hc, T('the heads-up', 'el aviso')) : '';
    var panels = P.panels.map(function (p, i) {
      var figs = (after[i + 1] || []).map(function (k) { return fig(k, 'fg-in fg-' + k); }).join(''), c = nc();
      return '<article class="pn" id="pn-' + sp.k + '-' + (i + 1) + '">' + (pi === 1 ? '<p class="pn-yr" aria-hidden="true">' + S.bbyears[i] + '</p>' : '') +
        '<div class="pn-b"><h3' + nw(c) + '><span class="pn-n">' + T('Panel ', 'Panel ') + (i + 1) + '</span> ' + esc(p.h) + '</h3><p' + nw(c) + '>' + esc(p.t) + '</p>' + lis(c, T('Panel ', 'Panel ') + (i + 1)) + '</div>' + (figs ? '<div class="pn-f">' + figs + '</div>' : '') + '</article>';
    }).join('');
    var terms = '<section class="sp-terms" aria-labelledby="tm-' + sp.k + '"><h3 id="tm-' + sp.k + '">' + T('Key terms', 'Palabras clave') + '</h3><ul>' +
      P.terms.map(function (t) { return '<li><b>' + esc(t.t) + '</b>: ' + esc(t.d) + '</li>'; }).join('') + '</ul></section>';
    var sc = nc();
    var sides = '<section class="sides" aria-labelledby="sd-' + sp.k + '"><h3 id="sd-' + sp.k + '"' + nw(sc) + '><span>' + esc(P.sides.label) + '</span> ' + esc(P.sides.title) + '</h3>' + lis(sc, P.sides.label) + '<div class="sides-2">' +
      ['a', 'b'].map(function (k) { return '<div class="side"><h4' + nw(sc) + '>' + esc(P.sides[k].h) + '</h4><p' + nw(sc) + '>' + esc(P.sides[k].t) + '</p></div>'; }).join('') + '</div></section>';
    var sure = '<section class="sure" aria-labelledby="su-' + sp.k + '"><h3 id="su-' + sp.k + '">' + esc(P.sure.title) + '</h3><p>' + esc(P.sure.t) + '</p></section>';
    var refs = []; P.panels.forEach(function (p) { refs = refs.concat(p.r); }); refs = refs.concat(P.sides.a.r, P.sides.b.r);
    var srcs = '<details class="srcs"><summary>' + T('Sources for this part', 'Fuentes de esta parte') + '</summary><ul>' + srcLine(refs).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></details>';
    var mc = '<section class="chk" aria-labelledby="ck-' + sp.k + '"><h3 id="ck-' + sp.k + '">' + T('Check yourself', 'Compruébalo') + '</h3><p class="chk-d">' + T('Choose one answer, then press Check. You get one try on each question.', 'Elige una respuesta y luego presiona Revisar. Tienes un intento en cada pregunta.') + '</p>' +
      P.mc.map(function (m, qi) {
        var nm = 'mc_' + pi + '_' + qi;
        return '<fieldset class="mcq" data-p="' + pi + '" data-q="' + qi + '" aria-labelledby="q-' + nm + '"><p class="mq" id="q-' + nm + '"><span class="sp-qn">' + (qi + 1) + '</span> ' + esc(m.q) + '</p>' +
          m.o.map(function (o, oi) { return '<label class="opt"><input type="radio" name="' + nm + '" value="' + oi + '"> <b class="ol">' + L[oi] + '</b> <span class="ot">' + esc(o) + '</span></label>'; }).join('') +
          '<input type="hidden" name="chk_' + pi + '_' + qi + '" value="">' +
          '<div class="mc-act"><button type="button" class="btn" data-chk>' + T('Check my answer', 'Revisar mi respuesta') + '</button><span class="mark" aria-live="polite"></span></div><p class="why" hidden></p></fieldset>';
      }).join('') + '</section>';
    var wq = '<section class="wr" aria-labelledby="wr-' + sp.k + '"><h3 id="wr-' + sp.k + '">' + T('Write about it', 'Escribe') + '</h3>' +
      P.wq.map(function (w, i) { return written('w_' + pi + '_' + i, i + 1, w.q, w.s); }).join('') + '</section>';
    var lead = fig(F.lead, 'fg-lead');
    var side = (F.side || []).map(function (k) { return fig(k, 'fg-side'); }).join('');
    return '<section class="slide sp-sec sp-sport sp-' + sp.k + '" id="s-' + sp.id + '" data-sec="' + sp.id + '" aria-labelledby="h-' + sp.id + '">' +
      '<div class="sp-top"><div class="sp-tl">' + hd + side + note + '</div>' + lead + '</div>' +
      '<div class="sp-read"><div class="pns" data-hl="' + sp.k + '">' + panels + '</div><div class="sp-aside">' + terms + '</div></div>' +
      '<div class="sp-think">' + sides + sure + '</div>' + srcs +
      '<div class="sp-work">' + mc + wq + '</div>' + pager(2 + pi) + '</section>';
  }

  /* ---------- the map ---------- */
  var KIND = [
    ['maj', T('Major league baseball', 'Béisbol de Grandes Ligas')], ['fed', T('Federal League', 'Liga Federal')], ['min', T('Minor league baseball', 'Béisbol de ligas menores')],
    ['bl', T('Negro leagues and Black clubs', 'Ligas Negras y clubes negros')], ['fb', T('College football', 'Fútbol americano universitario')]
  ];
  var SHAPE = {
    maj: '<circle r="7"/>', fed: '<path d="M0-8.5 8.5 0 0 8.5-8.5 0z"/>', min: '<rect x="-5.5" y="-5.5" width="11" height="11"/>',
    bl: '<path d="M0-8.5 8.6 6.4-8.6 6.4z"/>', fb: '<ellipse rx="9" ry="5.6" transform="rotate(-28)"/>'
  };
  function shapeSvg(k) { return '<svg class="shp k-' + k + '" viewBox="-11 -11 22 22" width="18" height="18" aria-hidden="true"><g class="mk-s">' + SHAPE[k] + '</g></svg>'; }
  function mapSec() {
    var M = S.map, n = {}, c = nc();
    S.teams.forEach(function (t) { n[t.k] = (n[t.k] || 0) + 1; });
    var chips = KIND.map(function (k) { return '<button type="button" class="sp-chip" data-k="' + k[0] + '" aria-pressed="true">' + shapeSvg(k[0]) + '<span>' + esc(k[1]) + '</span> <b>' + n[k[0]] + '</b></button>'; }).join('');
    var list = KIND.map(function (k) {
      return '<h4>' + shapeSvg(k[0]) + esc(k[1]) + '</h4><ul>' + S.teams.map(function (t, i) { return t.k !== k[0] ? '' : '<li><button type="button" class="ml" data-i="' + i + '">' + esc(ES ? t.nes : t.n) + '</button> <span>' + esc(t.c) + ', ' + t.s + '</span></li>'; }).join('') + '</ul>';
    }).join('');
    return '<section class="slide sp-sec sp-map" id="s-map" data-sec="map" aria-labelledby="h-map">' +
      '<header class="sp-hd"><h2 id="h-map"' + nw(c) + '>' + T('Where the teams were', 'Dónde estaban los equipos') + '</h2>' +
      '<p class="sp-dq"' + nw(c) + '>' + T('Each mark is a baseball club or a college football team that played between 1898 and 1920. There are 65. Choose a mark to read its card.', 'Cada marca es un club de béisbol o un equipo universitario de fútbol americano que jugó entre 1898 y 1920. Hay 65. Elige una marca para leer su tarjeta.') + '</p>' + lis(c, T('Where the teams were', 'Dónde estaban los equipos')) + '</header>' +
      '<div class="mp-ctl no-print"><div class="sp-chips" role="group" aria-label="' + T('Kinds of teams to show', 'Tipos de equipos para mostrar') + '">' + chips + '</div>' +
      '<div class="mp-row"><div class="sp-yr"><label for="mp-yr">' + T('Year', 'Año') + '</label><input type="range" id="mp-yr" min="1898" max="1920" step="1" value="1909" aria-describedby="mp-count">' +
      '<output id="mp-yv" for="mp-yr"></output><button type="button" class="sp-chip" id="mp-all" aria-pressed="true">' + T('All years', 'Todos los años') + '</button></div>' +
      '<div class="vws" role="group" aria-label="' + T('Zoom the map', 'Acercar el mapa') + '"><button type="button" class="sp-chip" data-v="mid" aria-pressed="true">' + T('Midwest', 'Medio Oeste') + '</button><button type="button" class="sp-chip" data-v="chi" aria-pressed="false">' + T('Chicago area', 'Zona de Chicago') + '</button><button type="button" class="sp-chip" data-v="all" aria-pressed="false">' + T('East too', 'También el Este') + '</button></div></div>' +
      '<p id="mp-count" class="mp-count" aria-live="polite"></p></div>' +
      '<div class="mp-body"><div class="mp-wrap"><svg id="mp-svg" role="group" aria-label="' + T('Map of the Midwest and the East with team marks. Use the arrow keys to move from team to team.', 'Mapa del Medio Oeste y del Este con marcas de equipos. Usa las flechas del teclado para pasar de un equipo a otro.') + '" preserveAspectRatio="xMidYMid meet">' +
      '<rect x="-600" y="-600" width="' + (M.W + 1200) + '" height="' + (M.H + 1200) + '" class="m-water"/><path class="m-can" d="' + M.canada + '"/><g class="m-st">' + M.states.map(function (s) { return '<path d="' + s.d + '"/>'; }).join('') + '</g><path class="m-lake" d="' + M.lake + '"/>' +
      '<g class="m-lab" aria-hidden="true">' + M.states.map(function (s) { return '<text x="' + s.c[0] + '" y="' + s.c[1] + '">' + s.a + '</text>'; }).join('') + '</g><g id="mp-lines" aria-hidden="true"></g><g id="mp-mk"></g></svg>' +
      '<p class="mp-note credit">' + REC + ' ' + T('Positions are approximate. More than one team can share a city, so marks are moved apart and a thin line points to the real place. Base map: U.S. Census Bureau and Natural Earth, public domain.', 'Las posiciones son aproximadas. Varios equipos pueden compartir una ciudad, así que las marcas se separan y una línea fina señala el lugar real. Mapa base: Oficina del Censo de EE. UU. y Natural Earth, dominio público.') + '</p></div>' +
      '<aside class="mp-card" id="mp-card" tabindex="-1" aria-live="polite"></aside></div>' +
      '<p class="mp-kb no-print">' + T('Keyboard: press Tab to reach the map, then use the arrow keys to move from team to team.', 'Teclado: presiona Tab para llegar al mapa y luego usa las flechas para pasar de un equipo a otro.') + '</p>' +
      '<details class="mp-list"><summary>' + T('Read all 65 teams as a list', 'Leer los 65 equipos como lista') + '</summary><div class="mp-lists">' + list + '</div></details>' +
      pager(1) + '</section>';
  }

  /* ---------- stories ---------- */
  function stories() {
    var idx = C.stories.map(function (s, i) { return '<li><button type="button" class="st-b" data-s="' + i + '" aria-pressed="' + (i === 0) + '"><b>' + (i + 1) + '</b><span>' + esc(s.h) + '<small>' + esc(s.where) + '</small></span></button></li>'; }).join('');
    var arts = C.stories.map(function (s, i) {
      var im = S.story_img[i], src = srcLine(s.r), c = nc();
      return '<article class="clip" id="st-' + i + '"' + (i ? ' hidden' : '') + ' aria-labelledby="st-h' + i + '"><p class="clip-w"' + nw(c) + '>' + esc(s.where) + '</p><h3 id="st-h' + i + '"' + nw(c) + '>' + esc(s.h) + '</h3>' + lis(c, s.h) +
        '<div class="clip-t" data-hl="st' + i + '"><p' + nw(c) + '>' + esc(s.t) + '</p></div>' + (im ? fig(im, 'fg-clip') : '') +
        '<p class="clip-src">' + T('Source: ', 'Fuente: ') + esc(src.join('; ')) + '</p></article>';
    }).join('');
    return '<section class="slide sp-sec sp-stories" id="s-stories" data-sec="stories" aria-labelledby="h-stories"><header class="sp-hd"><h2 id="h-stories">' + T('Ten true stories', 'Diez historias verdaderas') + '</h2>' +
      '<p class="sp-dq">' + T('Each story is one real person or one real day. Each one names its source.', 'Cada historia es una persona real o un día real. Cada una nombra su fuente.') + '</p></header>' +
      '<div class="st"><ol class="st-ix" aria-label="' + T('Choose a story', 'Elige una historia') + '">' + idx + '</ol><div class="st-view">' + arts +
      '<p class="st-nav no-print"><button type="button" class="btn" data-st="-1">' + T('Story before', 'Historia anterior') + '</button><span id="st-n" aria-live="polite"></span><button type="button" class="btn" data-st="1">' + T('Next story', 'Historia siguiente') + '</button></p></div></div>' + pager(6) + '</section>';
  }

  /* ---------- headlines activity ---------- */
  var PG = ['A', 'B', 'C', 'D'], SK = ['fb', 'bb', 'bx', 'hr', 'ot'];
  var GROUP = [0, 0, 0, 1, 0, 2, 2, 0, 1], GSPORT = ['hr', 'fb', 'bb', 'bb', 'bb', 'bb', 'bb', 'bb', 'bb'];
  function num(s) { var m = /(\d[\d,]*)/.exec(s); return m ? +m[1].replace(/,/g, '') : 0; }
  function chart() {
    var rows = C.act.data.slice(1), MAX = 600000;
    var G = [T('One day', 'Un solo día'), T('One World Series, all games', 'Una Serie Mundial, todos los juegos'), T('One season, all home games', 'Una temporada, todos los juegos en casa')];
    var out = '';
    [0, 1, 2].forEach(function (g) {
      out += '<tr class="ch-g"><th colspan="2" scope="colgroup">' + esc(G[g]) + '</th></tr>';
      rows.forEach(function (r, i) {
        if (GROUP[i] !== g) return; var v = num(r[3]);
        out += '<tr><th scope="row">' + esc(r[0]) + '<small>' + esc(r[1]) + ', ' + esc(r[2]) + '</small></th><td><div class="ch-t" style="--w:' + (v / MAX * 100).toFixed(2) + '%">' +
          (v ? '<span class="ch-b k-' + GSPORT[i] + '"></span>' : '') + '<span class="ch-v">' + esc(r[3]) + '</span></div></td></tr>';
      });
    });
    return '<figure class="sp-ch"><figcaption><b>' + T('Crowds, on one scale', 'El público, en una sola escala') + '</b> ' + T('Each bar starts at zero. The full width of the chart is 600,000 people.', 'Cada barra empieza en cero. El ancho completo de la gráfica es de 600,000 personas.') + '</figcaption>' +
      '<table class="ch-tb"><thead><tr><th scope="col">' + esc(C.act.data[0][0]) + '</th><th scope="col"><div class="ch-ax" aria-hidden="true"><span>0</span><span>200,000</span><span>400,000</span><span>600,000</span></div><span class="sr">' + esc(C.act.data[0][3]) + '</span></th></tr></thead><tbody>' + out + '</tbody></table>' +
      '<p class="ch-key"><span><i class="ch-sw k-hr"></i>' + esc(C.act.rec[4]) + '</span><span><i class="ch-sw k-bb"></i>' + esc(C.act.rec[2]) + '</span></p></figure>';
  }
  function headlines() {
    var A = C.act, c = nc(), c2 = nc();
    var tabs = A.pages.slice(1).map(function (r, i) {
      return '<button type="button" class="pg-b" data-pg="' + i + '" aria-pressed="' + (i === 0) + '"><img src="img/page_' + PG[i].toLowerCase() + '_s.jpg" alt="" width="66" height="84" loading="lazy"><span><b>' + T('Page ', 'Página ') + PG[i] + '</b>' + esc(r[1]) + '<small>' + esc(r[2]) + '</small></span></button>';
    }).join('');
    var tally = PG.map(function (p, i) {
      return '<div class="tl-g" data-pg="' + i + '"' + (i ? ' hidden' : '') + '>' + SK.map(function (k, j) {
        var nm = 't_' + p + '_' + k;
        return '<div class="tl-r"><label for="f_' + nm + '">' + esc(A.rec[j + 1]) + '</label><button type="button" class="tl-m" data-d="-1" aria-label="' + T('One fewer: ', 'Uno menos: ') + esc(A.rec[j + 1]) + '">−</button><input id="f_' + nm + '" name="' + nm + '" type="number" min="0" max="99" step="1" inputmode="numeric" placeholder="0"><button type="button" class="tl-m" data-d="1" aria-label="' + T('One more: ', 'Uno más: ') + esc(A.rec[j + 1]) + '">+</button></div>';
      }).join('') + '</div>';
    }).join('');
    var sum = '<table class="tl-sum"><caption>' + T('Your count so far', 'Tu cuenta hasta ahora') + '</caption><thead><tr>' + A.rec.map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      PG.map(function (p) { return '<tr><th scope="row">' + p + '</th>' + SK.map(function (k) { return '<td data-t="t_' + p + '_' + k + '">–</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    var data = '<div class="dt-wrap"><table class="dt"><caption>' + esc(A.datatitle) + '</caption><thead><tr>' + A.data[0].slice(0, 5).map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      A.data.slice(1).map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + '</th>' + r.slice(1, 5).map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    var refs = A.data.slice(1).map(function (r) { return r[5].replace(/[\[\]]/g, ''); });
    return '<section class="slide sp-sec sp-heads-sec" id="s-headlines" data-sec="headlines" aria-labelledby="h-headlines"><header class="sp-hd"><h2 id="h-headlines"' + nw(c) + '>' + esc(A.title) + '</h2>' +
      '<p class="sp-dq" data-hl="act"' + nw(c) + '>' + esc(A.dir) + '</p>' + lis(c, A.title) + '</header>' +
      '<div class="pg-tabs no-print" role="group" aria-label="' + T('Choose a newspaper page', 'Elige una página de periódico') + '">' + tabs + '</div>' +
      '<div class="hl-work"><div class="zm"><div class="zm-bar no-print"><button type="button" class="btn" data-z="in">' + T('Zoom in', 'Acercar') + '</button><button type="button" class="btn" data-z="out">' + T('Zoom out', 'Alejar') + '</button><button type="button" class="btn" data-z="fit">' + T('Whole page', 'Página entera') + '</button></div>' +
      '<div class="zm-stage" id="zm" tabindex="0" role="group" aria-label="' + T('Newspaper page. Press plus or minus to zoom. Use the arrow keys to move the page.', 'Página de periódico. Presiona más o menos para acercar o alejar. Usa las flechas para mover la página.') + '"><img id="zm-img" alt="" draggable="false"></div>' +
      '<p class="credit" id="zm-cap"></p><p class="zm-help no-print">' + T('Drag to move. Pinch or double-click to zoom. On a keyboard: + and − zoom, arrows move, 0 shows the whole page.', 'Arrastra para mover. Pellizca o haz doble clic para acercar. Con teclado: + y − acercan y alejan, las flechas mueven, 0 muestra la página entera.') + '</p></div>' +
      '<div class="tally"><h3 id="tl-h">' + T('Count the headlines on Page A', 'Cuenta los titulares de la Página A') + '</h3>' + tally + sum + '</div></div>' +
      '<div class="hl-data"><h3>' + T('Now compare with the crowds', 'Ahora compara con el público') + '</h3>' + chart() + data +
      '<p class="dt-note">' + esc(A.note) + '</p><details class="srcs"><summary>' + T('Sources for the numbers', 'Fuentes de los números') + '</summary><ul>' + srcLine(refs).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></details></div>' +
      '<section class="wr" aria-labelledby="aq-h"><h3 id="aq-h">' + T('Questions after counting', 'Preguntas después de contar') + '</h3>' + A.qs.map(function (q, i) { return written('aq_' + (i + 1), i + 1, q.q, q.s); }).join('') + '</section>' +
      '<section class="wr cl" aria-labelledby="cl-h"><h3 id="cl-h"' + nw(c2) + '>' + esc(C.close.q) + '</h3><p' + nw(c2) + '>' + esc(C.close.p[0]) + '</p><p' + nw(c2) + '>' + esc(C.close.p[1]) + '</p>' + lis(c2, C.close.q) +
      '<p class="wq-s">' + T('Sentence starters:', 'Para empezar:') + '</p><ul class="cl-s">' + C.close.s.map(function (x) { return '<li><i>' + esc(x) + '</i></li>'; }).join('') + '</ul>' +
      '<label class="sr" for="f_close">' + esc(C.close.q) + '</label><textarea id="f_close" name="close" rows="8"></textarea></section>' + pager(7) + '</section>';
  }

  /* ---------- finish ---------- */
  function finish() {
    return '<section class="slide sp-sec sp-fin" id="s-finish" data-sec="finish" aria-labelledby="h-finish"><header class="sp-hd"><h2 id="h-finish">' + T('Finish and turn in', 'Termina y entrega') + '</h2></header>' +
      '<div class="fn"><div class="fn-score"><p class="fn-l">' + T('Check yourself: your score', 'Compruébalo: tu puntaje') + '</p><p class="fn-big" id="fn-big" aria-live="polite"></p><ul class="fn-parts" id="fn-parts"></ul><p class="fn-open" id="fn-open"></p></div>' +
      '<div class="fn-id"><div class="pk-id"><label>' + T('Name', 'Nombre') + ' <input name="name" autocomplete="name"></label><label>' + T('Period', 'Período') + ' <select name="period"><option value=""></option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<option>' + n + '</option>'; }).join('') + '</select></label></div>' +
      '<p class="no-print"><button type="button" class="btn primary" id="fn-code-b">' + T('Get my result code', 'Obtener mi código de resultado') + '</button> <span class="score" id="fn-msg" aria-live="polite"></span></p>' +
      '<div class="ti-result" id="fn-code" hidden></div>' +
      '<ol class="fn-steps no-print"><li>' + T('Press <strong>Get my result code</strong>.', 'Presiona <strong>Obtener mi código de resultado</strong>.') + '</li><li>' + T('Press <strong>Print my work / save as PDF</strong>. Choose <strong>Save to Google Drive</strong>.', 'Presiona <strong>Imprimir mi trabajo / guardar como PDF</strong>. Elige <strong>Guardar en Google Drive</strong>.') + '</li><li>' + T('In Google Classroom, add your PDF and copy in your result code. Then turn it in.', 'En Google Classroom, agrega tu PDF y copia tu código de resultado. Luego entrégalo.') + '</li></ol></div></div>' +
      '<div class="savebar no-print"><span data-save-status>' + T('Your answers save on this device as you type.', 'Tus respuestas se guardan en este dispositivo mientras escribes.') + '</span>' +
      '<div class="savebtns"><button type="button" class="btn" id="fn-print">' + T('Print my work / save as PDF', 'Imprimir mi trabajo / guardar como PDF') + '</button><button type="button" class="btn" data-work-act="download">' + T('Download my work', 'Descargar mi trabajo') + '</button><button type="button" class="btn" data-work-act="restore">' + T('Restore from file', 'Restaurar desde un archivo') + '</button><button type="button" class="btn" data-work-act="clear">' + T('Start over', 'Empezar de nuevo') + '</button></div>' +
      '<span class="paper-links" data-no-tr><span>' + T('Paper copy:', 'Copia en papel:') + '</span> <a class="btn" href="../assignments/paper/u4_sports_paper' + (ES ? '-es' : '') + '.pdf" download>PDF</a> <a class="btn" href="../assignments/paper/u4_sports_paper' + (ES ? '-es' : '') + '.docx" download>Word</a></span></div>' +
      '<nav class="sp-pg no-print"><a class="btn" href="#headlines">' + T('Back: ', 'Atrás: ') + SECS[7][1] + '</a><a class="btn primary" href="../index.html#deepdives">' + T('Back to Unit 4', 'Volver a la Unidad 4') + '</a></nav></section>';
  }

  /* ---------- assemble ---------- */
  var stubs = '<nav class="sp-stubs no-print" aria-label="' + T('Parts of this deep dive', 'Partes de esta exploración') + '"><ol>' + SECS.map(function (s, i) {
    return '<li><a href="#' + s[0] + '" data-go="' + s[0] + '"><b>' + (i ? i : '★') + '</b><span>' + esc(s[1]) + '</span><i data-prog="' + s[0] + '"></i></a></li>';
  }).join('') + '</ol></nav>';
  root.innerHTML = '<nav class="crumbs no-print" aria-label="' + T('Breadcrumb', 'Ruta') + '"><a href="../index.html">' + T('Unit 4', 'Unidad 4') + '</a><span aria-hidden="true">›</span><a href="../index.html#deepdives">' + T('Deep Dives', 'A fondo') + '</a><span aria-hidden="true">›</span><span>' + esc(C.title.slice(0, C.title.indexOf('? ') + 1)) + '</span></nav>' +
    '<form class="sp-form" data-work="u4-sports" autocomplete="off" novalidate>' + stubs +
    cover() + mapSec() + sport(0) + sport(1) + sport(2) + sport(3) + stories() + headlines() + finish() + '<div id="sp-print" class="sp-print" aria-hidden="true"></div></form>';
  var form = $('form', root);

  /* ---------- moving between parts ---------- */
  var cur = null;
  function go(id, focus) {
    if (!SECS.some(function (s) { return s[0] === id; })) id = 'cover';
    if (cur === id) return; cur = id;
    $$('.sp-sec', root).forEach(function (s) { s.classList.toggle('on', s.dataset.sec === id); });
    $$('.sp-stubs a', root).forEach(function (a) { if (a.dataset.go === id) { a.setAttribute('aria-current', 'step'); try { a.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {} } else a.removeAttribute('aria-current'); });
    try { document.dispatchEvent(new CustomEvent('sds:slide')); } catch (e) {}
    if (id === 'map') setTimeout(layout, 0);
    if (id === 'headlines') setTimeout(function () { showPage(pgCur, true); }, 0);
    if (id === 'finish') score();
    if (focus) { window.scrollTo(0, Math.max(0, root.getBoundingClientRect().top + window.scrollY - 8)); var h = $('#s-' + id + ' h1, #s-' + id + ' h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  }
  window.addEventListener('hashchange', function () { go(location.hash.slice(1), true); });

  /* ---------- self-checked questions ---------- */
  function mcState(fs) {
    var pi = +fs.dataset.p, qi = +fs.dataset.q, P = C.parts[pi], done = fs.querySelector('input[type=hidden]').value === '1';
    var pick = fs.querySelector('input[type=radio]:checked'), mark = fs.querySelector('.mark'), why = fs.querySelector('.why'), btn = fs.querySelector('[data-chk]');
    $$('.opt', fs).forEach(function (o) { o.classList.remove('right', 'wrong', 'key'); });
    if (!done || !pick) { $$('input[type=radio]', fs).forEach(function (r) { r.disabled = false; }); btn.hidden = false; mark.textContent = ''; mark.className = 'mark'; why.hidden = true; fs.classList.remove('done'); return null; }
    var ok = +pick.value === P.ans[qi];
    pick.closest('.opt').classList.add(ok ? 'right' : 'wrong');
    if (!ok) $$('.opt', fs)[P.ans[qi]].classList.add('key');
    $$('input[type=radio]', fs).forEach(function (r) { r.disabled = true; });
    btn.hidden = true; fs.classList.add('done');
    mark.textContent = ok ? T('✓ Right', '✓ Correcto') : T('✗ Not this one. The answer is ', '✗ Esta no. La respuesta es ') + L[P.ans[qi]] + '.'; mark.className = 'mark ' + (ok ? 'ok' : 'no');
    why.textContent = P.mc[qi].why; why.hidden = false;
    return ok;
  }
  function tally() {
    var res = { right: 0, done: 0, parts: [] };
    C.parts.forEach(function (P, pi) {
      var r = 0, d = 0;
      $$('.mcq[data-p="' + pi + '"]', root).forEach(function (fs) { var ok = mcState(fs); if (ok !== null) { d++; if (ok) r++; } });
      res.parts.push([r, d]); res.right += r; res.done += d;
      var pr = $('[data-prog="' + SPORT[pi].id + '"]', root); if (pr) pr.textContent = d ? d + '/4' : '';
    });
    return res;
  }
  function score() {
    var r = tally(), big = $('#fn-big'), ul = $('#fn-parts'), op = $('#fn-open');
    big.textContent = r.right + T(' of ', ' de ') + '16';
    ul.innerHTML = SPORT.map(function (s, i) { return '<li><span>' + esc(s.t) + '</span><b>' + r.parts[i][0] + T(' of ', ' de ') + '4</b></li>'; }).join('');
    op.textContent = r.done < 16 ? (16 - r.done) + T(' questions are not checked yet. Go back and press Check on each one.', ' preguntas todavía no están revisadas. Regresa y presiona Revisar en cada una.') : T('All 16 questions are checked.', 'Las 16 preguntas están revisadas.');
    return r;
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-chk]'); if (!b) return;
    var fs = b.closest('.mcq'), mark = fs.querySelector('.mark');
    if (!fs.querySelector('input[type=radio]:checked')) { mark.textContent = T('Choose an answer first.', 'Primero elige una respuesta.'); mark.className = 'mark no'; return; }
    var h = fs.querySelector('input[type=hidden]'); h.value = '1'; h.dispatchEvent(new Event('input', { bubbles: true }));
    tally();
  });
  form.addEventListener('change', function (e) { var fs = e.target.closest && e.target.closest('.mcq'); if (fs && !fs.classList.contains('done')) { var m = fs.querySelector('.mark'); m.textContent = ''; } });

  /* ---------- result code: the same recipe the hub's graded assignments use (assets/assign.js) ---------- */
  var SALT = 'sds-u4-quiz|', PREFIX = 'DDSP';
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
    try { code = await makeCode(perEl.value, r.right, 16, nameEl.value); } catch (e) { msg.textContent = T('This browser cannot make a code. Try Chrome.', 'Este navegador no puede crear un código. Prueba con Chrome.'); return ''; }
    lastCode = code;
    box.innerHTML = '<div class="ti-score"><span class="kicker">' + T('Your score', 'Tu puntaje') + '</span><div class="big">' + r.right + T(' of ', ' de ') + '16</div></div><div class="ti-meta"><p><b>' + esc(C.title) + '</b></p><p>' + T('Name', 'Nombre') + ': <b>' + esc(nameEl.value.trim()) + '</b> · ' + T('Period', 'Período') + ': <b>' + esc(perEl.value) + '</b></p><p>' + T('Result code', 'Código de resultado') + ': <code id="fn-codev">' + esc(code) + '</code></p>' +
      (r.done < 16 ? '<p class="credit">' + (16 - r.done) + T(' questions were not checked when this code was made.', ' preguntas no estaban revisadas cuando se creó este código.') + '</p>' : '') + '</div>';
    box.hidden = false; return code;
  }
  $('#fn-code-b').addEventListener('click', showCode);
  form.addEventListener('input', function (e) { if (e.target.name === 'name' || e.target.name === 'period') { $('#fn-code').hidden = true; lastCode = ''; } });

  /* ---------- print: one sheet with the student's own work ---------- */
  function val(n) { var f = form.elements[n]; return f ? (f.value || '') : ''; }
  function buildPrint() {
    var r = tally(), h = '<h1>' + esc(C.title) + '</h1><p class="pr-id">' + T('Name', 'Nombre') + ': <b>' + esc(val('name')) + '</b> &nbsp; ' + T('Period', 'Período') + ': <b>' + esc(val('period')) + '</b> &nbsp; ' + T('Date', 'Fecha') + ': ' + new Date().toLocaleDateString(ES ? 'es' : 'en-US') +
      '</p><p class="pr-id">' + T('Check yourself', 'Compruébalo') + ': <b>' + r.right + T(' of ', ' de ') + '16</b>' + (lastCode ? ' &nbsp; ' + T('Result code', 'Código de resultado') + ': <b>' + esc(lastCode) + '</b>' : '') + '</p>';
    C.parts.forEach(function (P, pi) {
      h += '<h2>' + (pi + 1) + '. ' + esc(SPORT[pi].t) + '</h2><ol class="pr-mc">';
      P.mc.forEach(function (m, qi) {
        var fs = $('.mcq[data-p="' + pi + '"][data-q="' + qi + '"]', root), pick = fs.querySelector('input[type=radio]:checked'), done = fs.classList.contains('done');
        h += '<li>' + esc(m.q) + '<br><b>' + (pick ? L[+pick.value] + '. ' + esc(m.o[+pick.value]) : T('Not answered', 'Sin responder')) + '</b>' + (done ? (+pick.value === P.ans[qi] ? ' ✓' : ' ✗') : '') + '</li>';
      });
      h += '</ol>';
      P.wq.forEach(function (w, i) { h += '<p class="pr-q">' + esc(w.q) + '</p><p class="pr-a">' + esc(val('w_' + pi + '_' + i)) + '</p>'; });
    });
    h += '<h2>' + esc(C.act.title) + '</h2><table class="pr-t"><tr>' + C.act.rec.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr>' + PG.map(function (p) { return '<tr><th>' + p + '</th>' + SK.map(function (k) { return '<td>' + esc(val('t_' + p + '_' + k)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
    C.act.qs.forEach(function (q, i) { h += '<p class="pr-q">' + esc(q.q) + '</p><p class="pr-a">' + esc(val('aq_' + (i + 1))) + '</p>'; });
    h += '<h2>' + esc(C.close.q) + '</h2><p class="pr-a">' + esc(val('close')) + '</p><p class="pr-c">© 2026 ShadowDog Digital Studios. All Rights Reserved.</p>';
    $('#sp-print').innerHTML = h;
  }
  window.addEventListener('beforeprint', buildPrint);
  $('#fn-print').addEventListener('click', function () { buildPrint(); window.print(); });

  /* ---------- map ---------- */
  var svg = $('#mp-svg'), mkG = $('#mp-mk'), lnG = $('#mp-lines'), NS = 'http://www.w3.org/2000/svg';
  var on = { maj: 1, fed: 1, min: 1, bl: 1, fb: 1 }, year = null, view = 'mid', sel = -1, vbNow = null, order = [];
  var marks = S.teams.map(function (t, i) {
    var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'mk k-' + t.k); g.setAttribute('role', 'button'); g.setAttribute('tabindex', '-1'); g.dataset.i = i;
    g.setAttribute('aria-label', (ES ? t.nes : t.n) + ', ' + t.c + ', ' + t.s);
    g.innerHTML = '<circle class="mk-hit" r="13"/><circle class="mk-ring" r="12.5"/><g class="mk-s">' + SHAPE[t.k] + '</g>';
    mkG.appendChild(g); return g;
  });
  function visible(t) { if (!on[t.k]) return false; if (year == null) return true; return t.y.some(function (r) { return year >= r[0] && year <= r[1]; }); }
  function box(v) {
    var b = S.map.views[v].slice(), r = svg.getBoundingClientRect(), a = (r.width || 800) / (r.height || 500), cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2;
    if (b[2] / b[3] < a) b[2] = b[3] * a; else b[3] = b[2] / a;
    b[2] = Math.min(b[2], S.map.W); b[3] = Math.min(b[3], S.map.H);
    b[0] = Math.max(0, Math.min(S.map.W - b[2], cx - b[2] / 2)); b[1] = Math.max(0, Math.min(S.map.H - b[3], cy - b[3] / 2));
    return b;
  }
  function layout() {
    if (!svg.getBoundingClientRect().width) return;
    var b = box(view); vbNow = b; svg.setAttribute('viewBox', b.join(' '));
    var r = svg.getBoundingClientRect(), u = Math.max(b[2] / r.width, b[3] / r.height);
    var small = r.width < 520, D = small ? 25 : 24, sc = small ? 1.05 : 1.15;
    var pts = [];
    S.teams.forEach(function (t, i) {
      var v = visible(t); marks[i].style.display = v ? '' : 'none';
      if (v) pts.push({ i: i, ax: (t.p[0] - b[0]) / u, ay: (t.p[1] - b[1]) / u, x: 0, y: 0 });
    });
    pts.forEach(function (p) { p.x = p.ax; p.y = p.ay; });
    for (var it = 0; it < 140; it++) {
      for (var a = 0; a < pts.length; a++) for (var c = a + 1; c < pts.length; c++) {
        var p = pts[a], q = pts[c], dx = q.x - p.x, dy = q.y - p.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d >= D) continue;
        if (d < 0.01) { var ang = (p.i * 2.399963) % 6.2832; dx = Math.cos(ang); dy = Math.sin(ang); d = 1; }
        var m = (D - d) / 2 / d; p.x -= dx * m; p.y -= dy * m; q.x += dx * m; q.y += dy * m;
      }
      pts.forEach(function (p) { p.x += (p.ax - p.x) * 0.03; p.y += (p.ay - p.y) * 0.03; });
    }
    var lines = '';
    pts.forEach(function (p) {
      var x = b[0] + p.x * u, y = b[1] + p.y * u, t = S.teams[p.i];
      marks[p.i].setAttribute('transform', 'translate(' + x.toFixed(2) + ',' + y.toFixed(2) + ') scale(' + (u * sc).toFixed(4) + ')');
      if (Math.abs(p.x - p.ax) + Math.abs(p.y - p.ay) > 5) lines += '<line x1="' + t.p[0] + '" y1="' + t.p[1] + '" x2="' + x.toFixed(2) + '" y2="' + y.toFixed(2) + '"/><circle cx="' + t.p[0] + '" cy="' + t.p[1] + '" r="' + (1.6 * u).toFixed(3) + '"/>';
      p.sx = x; p.sy = y;
    });
    lnG.innerHTML = lines; lnG.style.strokeWidth = (0.9 * u).toFixed(3);
    $('.m-st', svg).style.strokeWidth = (0.8 * u).toFixed(3);
    $$('.m-lab text', svg).forEach(function (tx) { tx.style.fontSize = (11.5 * u).toFixed(2) + 'px'; tx.style.display = view === 'chi' ? 'none' : ''; });
    order = pts.filter(function (p) { return p.sx >= b[0] && p.sx <= b[0] + b[2] && p.sy >= b[1] && p.sy <= b[1] + b[3]; }).sort(function (p, q) { return p.sx - q.sx || p.sy - q.sy; }).map(function (p) { return p.i; });
    var all = pts.map(function (p) { return p.i; });
    all.forEach(function (i) { if (order.indexOf(i) < 0) order.push(i); });
    var tab = order.indexOf(sel) >= 0 ? sel : order[0];
    marks.forEach(function (g, i) { g.setAttribute('tabindex', i === tab ? '0' : '-1'); g.classList.toggle('sel', i === sel); });
    var inView = pts.filter(function (p) { return p.ax >= 0 && p.ax <= r.width && p.ay >= 0 && p.ay <= r.height; }).length;
    $('#mp-count').textContent = (year == null ? T('All years, 1898 to 1920: ', 'Todos los años, de 1898 a 1920: ') : T('In ', 'En ') + year + ': ') + pts.length + T(' of 65 teams shown', ' de 65 equipos a la vista') + (inView < pts.length ? T(' (' + (pts.length - inView) + ' are outside this zoom; choose “East too”)', ' (' + (pts.length - inView) + ' quedan fuera de este acercamiento; elige “También el Este”)') : '') + '. ' +
      (year == null ? '' : T('The slider uses only the years we checked. Read each card.', 'El control usa solo los años que comprobamos. Lee cada tarjeta.'));
    if (sel >= 0 && !visible(S.teams[sel])) pick(-1);
  }
  function card(i) {
    var el = $('#mp-card');
    if (i < 0) { el.innerHTML = '<p class="mc-empty">' + T('Choose a mark on the map, or open the list below it, to read about a team.', 'Elige una marca en el mapa, o abre la lista de abajo, para leer sobre un equipo.') + '</p>'; return; }
    var t = S.teams[i], d = t[LANG], k = KIND.filter(function (x) { return x[0] === t.k; })[0][1];
    var rows = [[T('League or conference', 'Liga o conferencia'), d[0]], [T('Years, 1898 to 1920', 'Años, de 1898 a 1920'), d[1]], [T('Home ground', 'Campo local'), d[2]], [T('What became of it', 'Qué fue de él'), d[3]]];
    el.innerHTML = '<p class="mc-k">' + shapeSvg(t.k) + esc(k) + '</p><h3>' + esc(ES ? t.nes : t.n) + '</h3><p class="mc-c">' + esc(t.c) + ', ' + t.s + '</p><dl>' +
      rows.map(function (r) { return r[1] ? '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>' : ''; }).join('') + '</dl><p class="mc-n">' + esc(d[4]) + '</p>' +
      '<p class="mc-nav no-print"><button type="button" class="btn" data-step="-1">' + T('Team before', 'Equipo anterior') + '</button><button type="button" class="btn" data-step="1">' + T('Next team', 'Equipo siguiente') + '</button></p>';
  }
  function pick(i, focusMark) {
    sel = i; marks.forEach(function (g, j) { g.classList.toggle('sel', j === i); if (i >= 0) g.setAttribute('tabindex', j === i ? '0' : '-1'); });
    card(i);
    if (i >= 0 && focusMark) marks[i].focus({ preventScroll: true });
  }
  function step(d) {
    if (!order.length) return; var k = order.indexOf(sel);
    k = k < 0 ? (d > 0 ? 0 : order.length - 1) : (k + d + order.length) % order.length; return order[k];
  }
  mkG.addEventListener('click', function (e) { var g = e.target.closest('.mk'); if (g) pick(+g.dataset.i, true); });
  mkG.addEventListener('focusin', function (e) { var g = e.target.closest('.mk'); if (g && +g.dataset.i !== sel) pick(+g.dataset.i); });
  mkG.addEventListener('keydown', function (e) {
    var k = e.key, n = null;
    if (k === 'ArrowRight' || k === 'ArrowDown') n = step(1); else if (k === 'ArrowLeft' || k === 'ArrowUp') n = step(-1);
    else if (k === 'Home') n = order[0]; else if (k === 'End') n = order[order.length - 1];
    else if (k === 'Enter' || k === ' ') { e.preventDefault(); var c = $('#mp-card'); c.focus(); return; }
    if (n != null) { e.preventDefault(); pick(n, true); }
  });
  $('#mp-card').addEventListener('click', function (e) { var b = e.target.closest('[data-step]'); if (!b) return; var n = step(+b.dataset.step); if (n != null) { pick(n); var nb = $('#mp-card [data-step="' + b.dataset.step + '"]'); if (nb) nb.focus(); } });
  $$('.mp-ctl .sp-chips .sp-chip', root).forEach(function (c) { c.addEventListener('click', function () { var k = c.dataset.k; on[k] = on[k] ? 0 : 1; c.setAttribute('aria-pressed', on[k] ? 'true' : 'false'); layout(); }); });
  var yr = $('#mp-yr'), yall = $('#mp-all');
  function setYear(y) { year = y; yall.setAttribute('aria-pressed', y == null ? 'true' : 'false'); yr.classList.toggle('idle', y == null); yr.setAttribute('aria-valuetext', y == null ? T('All years', 'Todos los años') : String(y)); $('#mp-yv').textContent = y == null ? '1898–1920' : String(y); layout(); }
  yr.addEventListener('input', function () { setYear(+yr.value); });
  yall.addEventListener('click', function () { setYear(year == null ? +yr.value : null); });
  var tween = 0;
  function setView(v) {
    $$('.vws .sp-chip', root).forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.v === v ? 'true' : 'false'); });
    var from = vbNow, same = view === v; view = v;
    if (REDUCE || !from || same) { layout(); return; }
    var to = box(v), t0 = performance.now(); cancelAnimationFrame(tween); svg.classList.add('moving');
    (function f(now) {
      var k = Math.min(1, (now - t0) / 380), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      svg.setAttribute('viewBox', from.map(function (a, i) { return (a + (to[i] - a) * e).toFixed(2); }).join(' '));
      if (k < 1) tween = requestAnimationFrame(f); else { svg.classList.remove('moving'); layout(); }
    })(t0);
  }
  $$('.vws .sp-chip', root).forEach(function (c) { c.addEventListener('click', function () { setView(c.dataset.v); }); });
  $('.mp-list', root).addEventListener('click', function (e) { var b = e.target.closest('.ml'); if (!b) return; var i = +b.dataset.i, t = S.teams[i]; if (!visible(t)) { on[t.k] = 1; $('.sp-chips .sp-chip[data-k="' + t.k + '"]', root).setAttribute('aria-pressed', 'true'); year = null; yall.setAttribute('aria-pressed', 'true'); yr.classList.add('idle'); layout(); } pick(i); var c = $('#mp-card'); c.focus({ preventScroll: true }); try { c.scrollIntoView({ block: 'nearest', behavior: REDUCE ? 'auto' : 'smooth' }); } catch (x) {} });
  var rz = 0, lastW = [0, 0];
  function relay() { clearTimeout(rz); rz = setTimeout(function () { if (cur === 'map') layout(); if (cur === 'headlines') showPage(pgCur, true); }, 90); }
  window.addEventListener('resize', relay);
  if (window.ResizeObserver) { var ro = new ResizeObserver(function () { var a = svg.getBoundingClientRect().width, b = stage.getBoundingClientRect().width; if (Math.abs(a - lastW[0]) > 1 || Math.abs(b - lastW[1]) > 1) { lastW = [a, b]; relay(); } }); ro.observe(svg); setTimeout(function () { ro.observe(stage); }, 0); }
  card(-1); yr.classList.add('idle'); $('#mp-yv').textContent = '1898–1920';

  /* ---------- stories ---------- */
  var stCur = 0;
  function story(i, focus) {
    var n = C.stories.length; stCur = (i + n) % n;
    $$('.clip', root).forEach(function (a, j) { a.hidden = j !== stCur; });
    $$('.st-b', root).forEach(function (b, j) { b.setAttribute('aria-pressed', j === stCur ? 'true' : 'false'); });
    $('#st-n').textContent = T('Story ', 'Historia ') + (stCur + 1) + T(' of ', ' de ') + n;
    try { document.dispatchEvent(new CustomEvent('sds:slide')); } catch (e) {}
    if (focus) { var h = $('#st-h' + stCur); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); var v = $('.st-view', root).getBoundingClientRect(); if (v.top < 0 || v.top > innerHeight * .6) window.scrollTo(0, v.top + scrollY - 70); }
  }
  $('.st', root).addEventListener('click', function (e) {
    var b = e.target.closest('.st-b'); if (b) { story(+b.dataset.s, true); return; }
    var n = e.target.closest('[data-st]'); if (n) story(stCur + (+n.dataset.st), true);
  });
  story(0);

  /* ---------- headlines: zoomable page and tally ---------- */
  var stage = $('#zm'), zimg = $('#zm-img'), pgCur = 0, Z = { z: 1, x: 0, y: 0, bw: 0, bh: 0, max: 5 };
  function fit() {
    var r = stage.getBoundingClientRect(), m = S.img['N-' + PG[pgCur]], s = Math.min(r.width / m.w, r.height / m.h);
    Z.bw = m.w * s; Z.bh = m.h * s; Z.max = Math.max(2.5, 1.6 * m.w / Z.bw); zimg.style.width = Z.bw + 'px'; zimg.style.height = Z.bh + 'px';
  }
  function apply() {
    var r = stage.getBoundingClientRect(), w = Z.bw * Z.z, h = Z.bh * Z.z;
    Z.x = w <= r.width ? (r.width - w) / 2 : Math.min(0, Math.max(r.width - w, Z.x));
    Z.y = h <= r.height ? (r.height - h) / 2 : Math.min(0, Math.max(r.height - h, Z.y));
    zimg.style.transform = 'translate(' + Z.x.toFixed(1) + 'px,' + Z.y.toFixed(1) + 'px) scale(' + Z.z.toFixed(4) + ')';
    stage.classList.toggle('zoomed', Z.z > 1.01);
  }
  function zoomAt(cx, cy, f) { var nz = Math.min(Z.max, Math.max(1, Z.z * f)); Z.x = cx - (cx - Z.x) * nz / Z.z; Z.y = cy - (cy - Z.y) * nz / Z.z; Z.z = nz; apply(); }
  function center() { var r = stage.getBoundingClientRect(); return [r.width / 2, r.height / 2]; }
  function showPage(i, keep) {
    var changed = i !== pgCur || !zimg.getAttribute('src'); pgCur = i;
    var m = S.img['N-' + PG[i]];
    if (changed) { zimg.setAttribute('src', m.f); }
    zimg.alt = m[LANG].split(' — ')[0]; $('#zm-cap').textContent = m[LANG];
    $$('.pg-b', root).forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
    $$('.tl-g', root).forEach(function (g, j) { g.hidden = j !== i; });
    $('#tl-h').textContent = T('Count the headlines on Page ', 'Cuenta los titulares de la Página ') + PG[i];
    $$('.tl-sum tbody tr', root).forEach(function (tr, j) { tr.classList.toggle('cur', j === i); });
    fit(); var sw = stage.getBoundingClientRect().width; if (!keep || changed || !Z.ready) { Z.z = Math.min(Z.max, Math.max(1, sw / (Z.bw || 1))); Z.x = 0; Z.y = 0; Z.ready = sw > 0; } apply();
  }
  $('.pg-tabs', root).addEventListener('click', function (e) { var b = e.target.closest('.pg-b'); if (b) showPage(+b.dataset.pg); });
  $('.zm-bar', root).addEventListener('click', function (e) {
    var b = e.target.closest('[data-z]'); if (!b) return; var c = center();
    if (b.dataset.z === 'in') zoomAt(c[0], c[1], 1.5); else if (b.dataset.z === 'out') zoomAt(c[0], c[1], 1 / 1.5); else { Z.z = 1; apply(); }
  });
  stage.addEventListener('keydown', function (e) {
    var k = e.key, c = center(), st = 60;
    if (k === '+' || k === '=') zoomAt(c[0], c[1], 1.4); else if (k === '-' || k === '_') zoomAt(c[0], c[1], 1 / 1.4); else if (k === '0') { Z.z = 1; apply(); }
    else if (k === 'ArrowLeft') { Z.x += st; apply(); } else if (k === 'ArrowRight') { Z.x -= st; apply(); } else if (k === 'ArrowUp') { Z.y += st; apply(); } else if (k === 'ArrowDown') { Z.y -= st; apply(); } else return;
    if (Z.z > 1.01 || !/^Arrow/.test(k)) e.preventDefault();
  });
  var ptr = {}, pd = 0, moved = false;
  function local(e) { var r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  stage.addEventListener('pointerdown', function (e) { ptr[e.pointerId] = local(e); moved = false; var ids = Object.keys(ptr); if (ids.length === 2) { var a = ptr[ids[0]], b = ptr[ids[1]]; pd = Math.hypot(a[0] - b[0], a[1] - b[1]); } if (Z.z > 1.01 || ids.length === 2) { try { stage.setPointerCapture(e.pointerId); } catch (x) {} } });
  stage.addEventListener('pointermove', function (e) {
    if (!ptr[e.pointerId]) return; var p = local(e), o = ptr[e.pointerId], ids = Object.keys(ptr);
    if (ids.length === 1) { if (Z.z > 1.01) { Z.x += p[0] - o[0]; Z.y += p[1] - o[1]; if (Math.abs(p[0] - o[0]) + Math.abs(p[1] - o[1]) > 2) moved = true; apply(); } }
    ptr[e.pointerId] = p;
    if (ids.length === 2) { var a = ptr[ids[0]], b = ptr[ids[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pd > 0) zoomAt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, d / pd); pd = d; moved = true; }
  });
  function up(e) { delete ptr[e.pointerId]; pd = 0; }
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up); stage.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && !e.buttons) up(e); });
  stage.addEventListener('dblclick', function (e) { var p = local(e); if (Z.z > Z.max * .8) { Z.z = 1; apply(); } else zoomAt(p[0], p[1], 2); });
  stage.addEventListener('click', function (e) { e.stopPropagation(); });
  stage.addEventListener('wheel', function (e) { if (!(e.ctrlKey || e.metaKey || document.activeElement === stage)) return; e.preventDefault(); var p = local(e); zoomAt(p[0], p[1], e.deltaY < 0 ? 1.2 : 1 / 1.2); }, { passive: false });
  zimg.addEventListener('load', function () { if (cur === 'headlines') { fit(); apply(); } });
  function sums() { $$('.tl-sum td[data-t]', root).forEach(function (td) { var v = val(td.dataset.t); td.textContent = v === '' ? '–' : v; }); }
  $('.tally', root).addEventListener('click', function (e) {
    var b = e.target.closest('.tl-m'); if (!b) return; var inp = b.parentNode.querySelector('input'), v = Math.max(0, Math.min(99, (parseInt(inp.value, 10) || 0) + (+b.dataset.d)));
    inp.value = String(v); inp.dispatchEvent(new Event('input', { bubbles: true }));
  });
  form.addEventListener('input', function (e) { if (e.target.name && e.target.name.indexOf('t_') === 0) sums(); });

  /* ---------- saved work comes back (the hub's autosave fires "restored") ---------- */
  form.addEventListener('restored', function () { tally(); sums(); if (cur === 'finish') score(); $('#fn-code').hidden = true; lastCode = ''; });
  tally(); sums();

  /* ---------- narration: one recording per panel, box or story; words light up as they are spoken.
     Recorded English only. Spanish keeps the hub's device-voice Read aloud unless Spanish recordings
     (audio/u4_sports_NN_es.mp3 and "es" timings in audio/narr.json) are added later.
     Shares the hub's saved choices: sds_auto_narr and sds_read_rate. ---------- */
  var NR = (function () {
    var TM = null, au = new Audio(), q = [], qi = -1, mode = '', armed = false, follow = true, toks = [], tms = [], wi = -1, gap = 0, loaded = false;
    var HL = !!(window.CSS && CSS.highlights && window.Highlight), syn = window.speechSynthesis;
    au.preload = 'auto';
    function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
    function autoOn() { return ls('sds_auto_narr') !== 'off'; }
    function rate() { return parseFloat(ls('sds_read_rate') || '1') || 1; }
    function has(c) { return !!(TM && TM[c]); }
    function file(c) { return 'audio/u4_sports_' + c + (ES ? '_es' : '') + '.mp3'; }
    function els(c) { return $$('[data-nw="' + c + '"]', root); }
    function shown(el) { return !!(el && el.getClientRects().length); }
    /* the clips of the part that is open now, in page order (only the story that is showing) */
    function clips() {
      var seen = {}, out = [];
      $$('.sp-sec.on [data-nw]', root).forEach(function (el) { var c = el.getAttribute('data-nw'); if (!seen[c] && has(c) && shown(el)) { seen[c] = 1; out.push(c); } });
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
    function clr() { wi = -1; if (HL) CSS.highlights.delete('sp-narr'); $$('.nw-now', root).forEach(function (e) { e.classList.remove('nw-now'); }); }
    var bar = document.createElement('div');
    bar.className = 'read-bar sp-nb no-print'; bar.hidden = true; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', T('Narration controls', 'Controles de la narración'));
    bar.innerHTML = '<span class="rb-t">' + T('Narration', 'Narración') + '</span><button type="button" class="btn" data-n="pause"></button><button type="button" class="btn" data-n="stop">' + T('Stop', 'Parar') + '</button>' +
      '<label>' + T('Speed', 'Velocidad') + ' <select data-n="rate"><option value="0.8">' + T('Slow', 'Lenta') + '</option><option value="1">Normal</option><option value="1.2">' + T('Fast', 'Rápida') + '</option></select></label>';
    document.body.appendChild(bar);
    var autoB = document.createElement('button'); autoB.type = 'button'; autoB.className = 'btn sp-auto no-print'; autoB.hidden = true;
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
    function hubStop() { var b = document.querySelector('.read-bar:not(.sp-nb) [data-r="stop"]'); if (b && !b.closest('.read-bar').hidden) b.click(); }
    function tick() {
      if (mode !== 'rec') return;
      var t = au.currentTime + 0.04, k = -1;
      for (var j = 0; j < tms.length; j++) { if (tms[j] !== null && tms[j] <= t) k = j; else if (tms[j] !== null) break; }
      if (k !== wi && k >= 0 && toks.length === tms.length) {
        wi = k; var w = toks[k];
        if (!w.el.classList.contains('nw-now')) { $$('.nw-now', root).forEach(function (e) { e.classList.remove('nw-now'); }); w.el.classList.add('nw-now'); }
        var r = range(w);
        if (r) {
          if (HL) CSS.highlights.set('sp-narr', new Highlight(r));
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
        if (t.closest && t.closest('a,.read-bar,.tools-dock,.notes-panel,.nb-l,.langbar,input,textarea,select,.mcq,.mp-ctl,.mp-body,.mp-list,.zm,.tally,.pg-tabs,.st-ix,.st-nav')) return;
        armed = false; if (autoOn()) start(null, true);
      });
    });
    /* stop when the student starts to work: answers, the map, the newspaper page, the tally */
    var WORK = '.mcq,.mp-ctl,.mp-body,.mp-list,.zm,.tally,.pg-tabs';
    document.addEventListener('pointerdown', function (e) { if ((mode || armed) && e.target.closest && e.target.closest(WORK)) stop(); }, true);
    document.addEventListener('focusin', function (e) { if ((mode || armed) && e.target.matches && e.target.matches('input,textarea,select') && !e.target.closest('.read-bar')) stop(); });
    document.addEventListener('keydown', function (e) { if ((mode || armed) && e.target.closest && e.target.closest('#mp-svg,#zm')) stop(); });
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
  window.SPORTS_APP = { makeCode: makeCode, go: go, narr: NR };
})();
