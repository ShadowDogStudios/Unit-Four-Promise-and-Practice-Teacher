/* Promise & Practice: picture-led chapter slides, shared engine. Each chapter only needs a settings list (window.CHX).
   The chapter text is never changed, so the recorded narration and its word timing still fit. (c) 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var X = window.CHX, deck = document.querySelector('.deck'); if (!X || !deck) return;
  var es = false; try { es = (localStorage.getItem('pp_lang') || 'en') === 'es'; } catch (e) {}
  var KEY = 'sds_chx_' + X.id, S = {}; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function L(a) { return Array.isArray(a) ? a[es ? 1 : 0] : a; }
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  var slides = [].slice.call(deck.querySelectorAll('.slide')), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.body.classList.add('chx'); for (var k in X.colors || {}) document.body.style.setProperty(k, X.colors[k]);
  function by(t) { return slides.filter(function (s) { return s.getAttribute('data-title') === t; })[0]; }
  /* start a new paragraph at a phrase; the words and their order stay the same */
  function split(p, phrase) {
    if (p.hasAttribute('data-es')) return null; // Spanish paragraphs are already divided
    var w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), n, at;
    while ((n = w.nextNode())) { at = n.nodeValue.indexOf(phrase); if (at < 0) continue;
      var r = document.createRange(); if (at === 0 && n.parentNode !== p) r.setStartBefore(n.parentNode); else r.setStart(n, at);
      r.setEndAfter(p.lastChild); var q = document.createElement('p'); q.appendChild(r.extractContents()); p.parentNode.insertBefore(q, p.nextSibling); return q; }
    return null;
  }
  /* Spanish reading: one list per slide, in the order of its headings and paragraphs. A paragraph mark starts a new paragraph.
     The recordings are in English, so a translated slide uses the device's own Spanish voice. */
  if (es && window.CHX_ES) {
    slides.forEach(function (s) {
      var a = window.CHX_ES[s.getAttribute('data-title')], e = s.querySelectorAll('.sl-text h2,.sl-text p:not(.no-print)');
      if (a && a.length === e.length) a.forEach(function (h, i) { var at = e[i]; h.split('\u00b6').forEach(function (t, k) { var q = at; if (k) { q = el('p'); at.parentNode.insertBefore(q, at.nextSibling); at = q; } q.innerHTML = t; q.setAttribute('data-es', '1'); }); });
      else if (a) return;
      s.removeAttribute('data-narr'); s.removeAttribute('data-narr-t');
    });
    var bw = document.createTreeWalker(document.querySelector('.deck-bar'), NodeFilter.SHOW_TEXT), bn, D = window.SDS_ES || {};
    while ((bn = bw.nextNode())) { var bt = bn.nodeValue.replace(/\s+/g, ' ').trim(); if (D[bt]) bn.nodeValue = (/^\s/.test(bn.nodeValue) ? ' ' : '') + D[bt]; }
    window.addEventListener('load', function () { [].forEach.call(document.querySelectorAll('.dots button'), function (b, i) { b.setAttribute('aria-label', 'Diapositiva ' + (i + 1)); }); });
  }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  var MAKE = {
    nums: function (o) { var d = el('div', 'nums'); o.items.forEach(function (i) { var b = el('div', '', '<b></b><span></span>'), t = b.firstChild; t.textContent = (i.pre || '') + (i.show || fmt(i.n)) + (L(i.post) || ''); if (i.n) { t.dataset.n = i.n; t.dataset.a = i.pre || ''; t.dataset.z = L(i.post) || ''; t.dataset.f = i.show ? '1' : ''; } b.lastChild.textContent = L(i.t); d.appendChild(b); }); return d; },
    time: function (o) { var d = el('ol', 'tl'); o.items.forEach(function (i, n) { var li = el('li'); li.style.setProperty('--i', n); li.appendChild(el('b')).textContent = L(i[0]); li.appendChild(document.createTextNode(L(i[1]))); d.appendChild(li); }); return d; },
    votes: function (o) { var d = el('div', 'vt'); o.rows.forEach(function (r) { var t = r[1] + r[2], q = el('div', 'vt-r'); q.appendChild(el('span')).textContent = L(r[0]); var b = q.appendChild(el('div', 'vt-b')); b.innerHTML = '<i class="vt-y" style="flex:0 0 ' + (r[1] / t * 100).toFixed(2) + '%">' + r[1] + ' ' + L(['yes', 'sí']) + '</i><i class="vt-n">' + (r[2] / t > .13 ? r[2] + ' no' : r[2]) + '</i>' + (o.need ? '<span class="vt-need"></span>' : ''); q.setAttribute('role', 'img'); q.setAttribute('aria-label', L(r[0]) + ': ' + r[1] + ' yes, ' + r[2] + ' no'); d.appendChild(q); }); if (o.need) d.appendChild(el('span', 'vt-k')).textContent = L(['The dashed line is two-thirds, the number a treaty needs.', 'La línea punteada marca dos tercios, lo que necesita un tratado.']); return d; },
    bars: function (o) { var d = el('div', 'bars'), m = Math.max.apply(0, o.items.map(function (i) { return i[1]; })); o.items.forEach(function (i) { var b = d.appendChild(el('div', '', '<b></b><i></i><span></span>')); b.children[0].textContent = fmt(i[1]); b.children[1].style.setProperty('--h', (i[1] / m * 118) + 'px'); b.children[2].textContent = L(i[0]); }); return d; },
    poll: function (o) { var d = el('div', 'do', '<h3></h3><div class="bt"></div><div class="msg" aria-live="polite"></div>'), m = d.querySelector('.msg'); d.querySelector('h3').textContent = L(o.q); var bs = o.a.map(function (a, i) { var b = d.querySelector('.bt').appendChild(el('button')); b.type = 'button'; b.textContent = L(a); b.onclick = function () { S[o.k] = i; save(); show(); }; return b; });
      function show() { bs.forEach(function (b, i) { b.classList.toggle('on', S[o.k] === i); b.setAttribute('aria-pressed', S[o.k] === i); }); if (S[o.k] == null) return; var t = L(o.done) || ''; if (o.before) { var was = S[o.before]; t = was == null ? L(['Your vote is saved.', 'Tu voto está guardado.']) : was === S[o.k] ? L(['You voted the same way at the start. Which fact made you more sure?', 'Votaste igual al principio. ¿Qué dato te dio más seguridad?']) : L(['You changed your mind. At the start you said: ', 'Cambiaste de opinión. Al principio dijiste: ']) + '“' + L(o.a[was]) + '.” ' + L(['What changed it?', '¿Qué la cambió?']); } m.textContent = t; }
      d._show = show; show(); return d; },
    quick: function (o) { var d = el('div', 'do', '<h3></h3>'); d.querySelector('h3').textContent = L(o.q); o.items.forEach(function (it, n) { var q = d.appendChild(el('div', 'qk', '<div></div><div class="bt"></div>')); q.firstChild.textContent = L(it[0]); o.a.forEach(function (a, i) { var b = q.lastChild.appendChild(el('button')); b.type = 'button'; b.textContent = L(a); b.onclick = function () { [].forEach.call(q.querySelectorAll('button'), function (z) { z.className = ''; }); b.className = i === it[1] ? 'yes' : 'no'; b.setAttribute('aria-label', L(a) + (i === it[1] ? L([': right', ': correcto']) : L([': look again', ': mira otra vez']))); }; }); }); return d; },
    guess: function (o) { var d = el('div', 'do', '<h3></h3><output></output><input type="range"><div class="bt"><button type="button"></button></div><div class="msg" aria-live="polite"></div>'), r = d.querySelector('input'), u = d.querySelector('output'), b = d.querySelector('button'); d.querySelector('h3').textContent = L(o.q); r.min = o.min; r.max = o.max; r.step = o.step; r.value = S[o.k] || o.min; r.setAttribute('aria-label', L(o.q)); b.textContent = L(['Check my guess', 'Revisar']); function f() { u.textContent = fmt(+r.value); } f(); r.oninput = f; b.onclick = function () { S[o.k] = +r.value; save(); d.querySelector('.msg').textContent = L(o.tell); u.textContent = fmt(+r.value) + ' → ' + fmt(o.n); }; return d; },
    write: function (o) { var d = el('div', 'do', '<h3></h3><textarea rows="3"></textarea>'), t = d.querySelector('textarea'); d.querySelector('h3').textContent = L(o.q); t.placeholder = L(o.start); t.setAttribute('aria-label', L(o.q)); t.value = S[o.k] || ''; t.oninput = function () { S[o.k] = t.value; save(); }; return d; }
  };
  X.slides.forEach(function (c) {
    var s = by(c.t); if (!s) return; s.classList.add('x'); if (c.l) s.classList.add('x-' + c.l);
    var box = s.querySelector('.sl-text'), fig = s.querySelector('.sl-media'); if (!box) return;
    if (c.pic) { fig = el('figure', 'sl-media'); var im = fig.appendChild(el('img')); im.src = c.pic[0]; im.alt = L(c.pic[1]); im.loading = 'lazy'; fig.appendChild(el('figcaption', 'credit')).textContent = c.pic[2]; box.parentNode.appendChild(fig); }
    if (fig) { if (c.paper) fig.classList.add('paper'); if (c.pos) fig.style.setProperty('--pos', c.pos); if (c.pw) s.style.setProperty('--pw', c.pw); if (c.ph) s.style.setProperty('--ph', c.ph); } else s.classList.remove('x-l', 'x-r', 'x-t');
    if (c.h) { var h = el('div', 'cx hx'); h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '2'); h.textContent = L(c.h); box.insertBefore(h, box.firstChild); }
    (c.split || []).forEach(function (ph) { [].slice.call(box.querySelectorAll('p')).some(function (p) { return split(p, ph); }); });
    var ps = [].slice.call(box.querySelectorAll('p:not(.no-print)'));
    if (c.sides && ps.length > c.sides.b[0]) { var w = el('div', 'sides'), a = w.appendChild(el('div', 'side-a')), b = w.appendChild(el('div', 'side-b')); ps[c.sides.a[0]].parentNode.insertBefore(w, ps[c.sides.a[0]]); a.appendChild(el('div', 'cx side-h')).textContent = L(c.sides.a[1]); b.appendChild(el('div', 'cx side-h')).textContent = L(c.sides.b[1]); a.appendChild(ps[c.sides.a[0]]); b.appendChild(ps[c.sides.b[0]]); }
    if (c.cols != null && ps[Math.floor(c.cols)]) { c.cols = Math.floor(c.cols); var g = el('div', 'cols c' + (ps.length - c.cols === 3 ? 3 : 2)); ps[c.cols].parentNode.insertBefore(g, ps[c.cols]); ps.slice(c.cols).forEach(function (p) { g.appendChild(p); }); }
    (c.add || []).forEach(function (o) { var e = MAKE[o.is](o); e.classList.add('cx'); var ref = o.after == null ? null : o.after < 0 ? box.querySelector('p') : (ps[Math.min(o.after, ps.length - 1)]); if (ref) { var top = ref; while (top.parentNode !== box) top = top.parentNode; box.insertBefore(e, o.after < 0 ? top : top.nextSibling); } else box.appendChild(e); });
  });
  function lang() { var b = document.querySelector('.langbar'), d = document.querySelector('.deck-bar'); if (b && d && b.parentNode !== d) { b.classList.remove('fixed'); (d.querySelector('.wrap') || d).insertBefore(b, d.querySelector('a.btn')); } }
  lang(); window.addEventListener('load', lang);
  /* section strip */
  var nav = el('nav', 'secs'); nav.setAttribute('aria-label', L(['Parts of this chapter', 'Partes de este capítulo'])); var secs = X.sections.map(function (q, i) { var b = nav.appendChild(el('button')); b.type = 'button'; b.textContent = L(q[1]); b.style.setProperty('--n', (X.sections[i + 1] || [slides.length + 1])[0] - q[0]); b.onclick = function () { location.hash = '#' + q[0]; }; return b; });
  deck.insertBefore(nav, deck.firstChild);
  var last = -1;
  function enter() {
    var i = slides.findIndex(function (s) { return s.classList.contains('on'); }), s = slides[i]; if (!s) return;
    secs.forEach(function (b, n) { var a = X.sections[n][0], z = (X.sections[n + 1] || [999])[0]; b.className = i + 1 >= z ? 'past' : i + 1 >= a ? 'on' : ''; if (b.className === 'on') b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    [].forEach.call(s.querySelectorAll('.do'), function (d) { d._show && d._show(); });
    if (i === last) return; last = i; if (still) return;
    [].forEach.call(s.querySelectorAll('.nums b[data-n]'), function (b) { if (b.dataset.f) return; var n = +b.dataset.n, t0 = performance.now(); (function f(t) { var q = Math.min(1, Math.max(0, (t - t0) / 1100)); b.textContent = b.dataset.a + fmt(n * (1 - Math.pow(1 - q, 3))) + b.dataset.z; if (q < 1 && s.classList.contains('on')) requestAnimationFrame(f); else b.textContent = b.dataset.a + fmt(n) + b.dataset.z; })(t0); });
  }
  document.addEventListener('sds:slide', enter); window.addEventListener('load', enter);
  /* while the narrator reads, words still to come wait in gray */
  var mo = new MutationObserver(function (ms) { ms.forEach(function (m) { var t = m.target; if (t.classList.contains('reading-now') && !t.classList.contains('said')) { var s = t.closest('.slide'); if (s && s.classList.contains('narr')) t.classList.add('said'); } }); });
  mo.observe(deck, { subtree: true, attributes: true, attributeFilter: ['class'] });
  function off() { [].forEach.call(deck.querySelectorAll('.narr'), function (s) { s.classList.remove('narr'); }); [].forEach.call(deck.querySelectorAll('.said'), function (s) { s.classList.remove('said'); }); }
  document.addEventListener('sds:readstart', function () { off(); setTimeout(function () { var s = deck.querySelector('.slide.x.on'); if (s && s.querySelector('.reading-now')) { s.classList.add('narr'); s.querySelector('.reading-now').classList.add('said'); } }, 700); });
  document.addEventListener('sds:readstop', off);
})();
