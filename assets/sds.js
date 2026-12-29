/* Promise & Practice hub shell — language switch: English / Español + an optional third language.
   Third-language hook: set "languages" in unit.json, e.g. [["en","English"],["es","Español"],["tl","Tagalog"]], and add
   units/uN/i18n/tl.json. The build then defines window.SDS_TL (and SDS_TL_ATTR, SDS_TL_OPT, SDS_TERMS_TL, SDS_SEARCH_TL,
   SDS_TITLE_TL, SDS_TL_FONT) exactly the way Unit 3 did for Malayalam (SDS_ML…).
   Same switch and setting (pp_lang) as Unit 2, so a student's choice carries across units.
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  if (window.SDS_NO_ES) { window.SDSI18N = { lang: 'en', collect: function () { return { seg: [], attr: [], title: '' }; } }; return; }
  var KEY = 'pp_lang';
  var LANGS = window.SDS_LANGS || [['en', 'English'], ['es', 'Español']];
  function getLang() { try { var l = localStorage.getItem(KEY); return LANGS.some(function (x) { return x[0] === l; }) ? l : 'en'; } catch (e) { return 'en'; } }
  var LANG = getLang();
  var UP = LANG.toUpperCase();
  function W(name) { return window[name.replace('XX', UP)]; }
  var D = W('SDS_XX') || {};            // normalized English text -> translated HTML
  var A = W('SDS_XX_ATTR') || {};       // normalized English attribute text -> translation
  var SKIP = /^(SCRIPT|STYLE|NOSCRIPT|SVG|CODE|TEXTAREA|SELECT|OPTION|INPUT|IFRAME|VIDEO|AUDIO|CANVAS|MATH)$/;
  var SKIPSEL = '.mentor-bar,.coach-drawer,.coach-tab,.langbar,[data-no-tr],.cn-body,.demo-bar,#exh,.lockscreen,#lock,.t-layer,[lang=tl],[lang=haw],.credit,.trk-top h3,.fig-cred';
  var BARRIER = /^(ADDRESS|ARTICLE|ASIDE|BLOCKQUOTE|DETAILS|DIALOG|DD|DIV|DL|DT|FIELDSET|FIGCAPTION|FIGURE|FOOTER|FORM|H1|H2|H3|H4|H5|H6|HEADER|HR|LI|MAIN|NAV|OL|P|PRE|SECTION|TABLE|TBODY|THEAD|TFOOT|TR|TD|TH|UL|SUMMARY|LEGEND|INPUT|SELECT|TEXTAREA|BUTTON|IFRAME|VIDEO|AUDIO|CANVAS|BR|IMG)$/;
  var _ta = document.createElement('textarea'); function dec(h) { _ta.innerHTML = h; return _ta.value; }
  function norm(t) { return String(t || '').replace(/\s+/g, ' ').trim(); }
  function hasText(el) { return /[A-Za-z]/.test(el.textContent || ''); }
  function skipEl(el) { return SKIP.test(el.tagName) || (el.closest && el.closest(SKIPSEL)); }
  function hasBarrier(el) {
    var all = el.getElementsByTagName('*');
    for (var i = 0; i < all.length; i++) if (BARRIER.test(all[i].tagName) && all[i].tagName !== 'IMG' && all[i].tagName !== 'BR') return true;
    return false;
  }
  // Visit translatable units under root: whole leaf blocks, or loose text nodes beside blocks.
  function walk(root, onEl, onText) {
    if (root.nodeType !== 1 || skipEl(root)) return;
    if (!hasBarrier(root)) { if (hasText(root)) onEl(root); return; }
    var kids = root.childNodes;
    for (var i = 0; i < kids.length; i++) {
      var k = kids[i];
      if (k.nodeType === 3) { if (/[A-Za-z]/.test(k.nodeValue)) onText(k); }
      else if (k.nodeType === 1) walk(k, onEl, onText);
    }
  }
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  function attrs(root, fn) {
    var els = root.querySelectorAll ? root.querySelectorAll('[placeholder],[title],[aria-label],img[alt]') : [];
    for (var i = 0; i < els.length; i++) { if (els[i].closest(SKIPSEL)) continue; ATTRS.forEach(function (a) { var v = els[i].getAttribute(a); if (v && /[A-Za-z]/.test(v)) fn(els[i], a, v); }); }
  }
  var NUMIDX = null;
  function lookup(k) {
    if (D[k] != null) return D[k];
    var m = /^(\d+) (.+)$/.exec(k); if (!m) return null;
    if (!NUMIDX) { NUMIDX = {}; for (var key in D) { var mm = /^(\d+) (.+)$/.exec(key); if (mm) NUMIDX[mm[2]] = [mm[1], key]; } }
    var hit = NUMIDX[m[2]]; if (!hit) return null;
    return D[hit[1]].replace('>' + hit[0] + '<', '>' + m[1] + '<');
  }
  function translate(root) {
    if (root.nodeType !== 1) return;
    walk(root, function (el) {
      var es = lookup(norm(el.textContent)); if (es != null && !el.hasAttribute('data-es')) { el.setAttribute('data-es', '1'); el.innerHTML = es; }
    }, function (tn) {
      var t = norm(tn.nodeValue), es = D[t]; if (es != null) { var lead = /^\s/.test(tn.nodeValue) ? ' ' : '', trail = /\s$/.test(tn.nodeValue) ? ' ' : ''; tn.nodeValue = lead + dec(es.replace(/<[^>]+>/g, '')) + trail; }
    });
    attrs(root, function (el, a, v) { var es = A[norm(v)]; if (es != null) el.setAttribute(a, dec(es)); });
    var opts = root.querySelectorAll ? root.querySelectorAll('option') : [];
    for (var i = 0; i < opts.length; i++) { var o = opts[i], t = norm(o.textContent), es = (W('SDS_XX_OPT') || {})[t];
      if (es != null && !o.hasAttribute('data-es')) { if (!o.hasAttribute('value')) o.setAttribute('value', o.textContent); o.setAttribute('data-es', '1'); o.textContent = dec(es); } }
  }
  // Collect mode (used only when building the dictionary)
  window.SDSI18N = {
    collect: function () {
      var seg = [], at = [];
      walk(document.body, function (el) { seg.push({ k: norm(el.textContent), h: el.innerHTML.trim() }); }, function (tn) { seg.push({ k: norm(tn.nodeValue), h: norm(tn.nodeValue) }); });
      attrs(document.body, function (el, a, v) { at.push(norm(v)); });
      var op = []; document.querySelectorAll('option').forEach(function (o) { var t = norm(o.textContent); if (/[A-Za-z]/.test(t)) op.push(t); });
      return { seg: seg, attr: at, opt: op, title: document.title };
    },
    lang: LANG
  };
  if (window.SDS_COLLECT) return;

  // The switch
  function bar() {
    var b = document.createElement('div'); b.className = 'langbar no-print'; b.setAttribute('role', 'group'); b.setAttribute('aria-label', 'Language / Idioma');
    b.innerHTML = LANGS.map(function (x) { return '<button type="button" data-l="' + x[0] + '" lang="' + x[0] + '">' + x[1] + '</button>'; }).join('');
    b.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-l') === LANG); x.setAttribute('aria-pressed', x.getAttribute('data-l') === LANG ? 'true' : 'false');
      x.onclick = function () { var l = x.getAttribute('data-l'); if (l === LANG) return; try { localStorage.setItem(KEY, l); } catch (e) {} location.reload(); }; });
    document.body.appendChild(b);
  }
  if (LANG !== 'en') {
    document.documentElement.lang = LANG; document.documentElement.setAttribute('data-lang', LANG);
    if (W('SDS_XX_FONT')) { var fs = document.createElement('style'); fs.textContent = W('SDS_XX_FONT'); document.head.appendChild(fs); }
    if (W('SDS_TERMS_XX')) window.SDS_TERMS = W('SDS_TERMS_XX');
    if (W('SDS_SEARCH_XX')) window.SDS_SEARCH = W('SDS_SEARCH_XX');
    if (W('SDS_TITLE_XX')) document.title = dec(W('SDS_TITLE_XX'));
    translate(document.body);
    var busy = false;
    new MutationObserver(function (ms) {
      if (busy) return; busy = true;
      try { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1 && !(n.closest && n.closest('mark'))) translate(n.parentNode && n.parentNode.nodeType === 1 && n.tagName === 'MARK' ? n.parentNode : n); }); }); } finally { busy = false; }
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bar); else bar();
})();
(function(){function p(){var b=document.querySelector('.langbar');if(!b)return;var u=document.querySelector('.util .wrap');if(u){u.appendChild(b)}else b.classList.add('fixed')}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(p,0)});else setTimeout(p,0)})();

/* Promise & Practice hub shell (teacher) — master-key handling. TEACHER EDITION ONLY.
   The teacher layer ships only as AES-GCM ciphertext. The key is derived from the master key with
   PBKDF2-SHA256 (210,000 rounds). Nothing here can recognise the master key except by decrypting with it.
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  /* WRAP: other teacher codes, each opening the same layer. Remove an entry to end that code. */
  var WRAP = [{"i": "SxvbrHoeLY3IhHEp", "c": "LSm0b6+5czk4EXx2Bzv2TKLknt270CAtZldwK6AtcT/z5KY0Zp2ClLzlkaLrjk9HeSTciw/qG4GuGLT5mSjj8wkfb5mCTJC8frd1iD4M"}];
  var KS = 'sds_u4_tk2', SALT = 'Bae+ljwkbEhnBsvyfw9GhQ==', N = 210000, CHECK = {"i": "KFnep+Zaz3IYwVgK", "c": "KKl8KIHEv/2LLOwlbr10RI1yNRPrgzrKzw=="};
  function u8(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }
  function b64(buf) { var b = new Uint8Array(buf), s = ''; for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s); }
  function st(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  var mem = null;
  async function derive(code) {
    var km = await crypto.subtle.importKey('raw', new TextEncoder().encode(String(code).toLowerCase().replace(/[^a-z0-9]/g, '')), 'PBKDF2', false, ['deriveKey']);
    var k = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: u8(SALT), iterations: N, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, true, ['decrypt']);
    return b64(await crypto.subtle.exportKey('raw', k));
  }
  async function imp(s) { return crypto.subtle.importKey('raw', u8(s), { name: 'AES-GCM' }, false, ['decrypt']); }
  async function dec(s, blob) { return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u8(blob.i) }, await imp(s), u8(blob.c)))); }
  /* verify(code): true only if the code decrypts the check blob. Stores the derived key on this device unless noStore. */
  async function verify(code, noStore) {
    var s; try { s = await derive(code); } catch (e) { return false; }
    try { var d = await dec(s, CHECK); if (d && d.ok === 1) { if (!noStore) { mem = s; st(KS, s); st('sds_u4_shared', null); } return true; } } catch (e) {}
    for (var i = 0; i < WRAP.length; i++) { try { var w = await dec(s, WRAP[i]); if (w && w.ok === 1) { if (!noStore) { mem = w.k; st(KS, w.k); st('sds_u4_shared', '1'); } return true; } } catch (e) {} }
    return false;
  }
  async function remember(code) { if (!(await verify(code))) throw new Error('not the master key'); return true; }
  async function open(blob) { var s = mem || st(KS); if (!s) throw new Error('no key'); return dec(s, blob); }
  window.SDSTeacher = { verify: verify, remember: remember, open: open, hasKey: function () { return !!(mem || st(KS)); }, forget: function () { mem = null; st(KS, null); } };
})();

/* Promise & Practice hub shell — shared page code.
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var LOCK = {"salt": "sds-u4|", "end": "2027-06-08", "windows": [["2026-11-03", ["d038e01737e701c3fc74c3cf", "7935b7096dc9d1f5d4a3d378", "dee3a419dc41d8dcc5ad9464", "999a8cb0f6f5c57b6511c79c", "4f7edcc4dbd415c5aa940b77"]], ["2026-12-03", ["ff18616a71b6f42099086a16", "1098966455c7993cf91bd0fe", "a32f2d62ec90136bf5b317bc", "bab18c08335914007d0b6f34", "ee8efd2356d4b5847c472ad9"]]], "mv": "9f278c19"};
  var SEARCH = window.SDS_SEARCH || [];
  var KEY_UNLOCK = 'sds_u4_unlock_v1';
  var PAGE = (document.body && document.body.getAttribute('data-page')) || location.pathname;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- class-code lock ---------- */
  function windowIndex(now) {
    var d = now || new Date(); var iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    if (iso >= LOCK.end) return -1;
    var idx = -1;
    for (var i = 0; i < LOCK.windows.length; i++) if (iso >= LOCK.windows[i][0]) idx = i;
    return idx;
  }
  async function hash(code) {
    var norm = LOCK.salt + String(code).toLowerCase().replace(/[^a-z0-9]/g, '');
    var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(norm));
    return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('').slice(0, 24);
  }
  function unlocked() {
    var v = store(KEY_UNLOCK);
    if (!v) return false;
    if (v === 'm:' + LOCK.mv) return SDSTeacher.hasKey();   /* opened from the student hub: ask once for the key that decrypts the teacher pages */
    var w = windowIndex();
    return w >= 0 && v === 'w' + w;
  }
  function showLock() {
    var el = document.createElement('div');
    el.id = 'sds-lock';
    el.innerHTML = '<form class="panel" novalidate><span class="kicker">Promise &amp; Practice<\/span>' +
      '<h1>War &amp; Empire<\/h1><span class="sub">Unit 4 · 1898–1920<\/span><span class="rule"><\/span><p>Your teacher gives each class a code. Type it once on this device and the whole Unit 4 site opens.<\/p>' +
      '<label class="sr" for="sds-code">Class code<\/label><input id="sds-code" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Class code">' +
      '<div class="err" role="alert"><\/div><button class="btn primary" type="submit">Open Unit 4<\/button>' +
      '<small>© 2026 ShadowDog Digital Studios. All Rights Reserved.<\/small><\/form>';
    document.body.appendChild(el);
    var input = el.querySelector('input'), err = el.querySelector('.err');
    setTimeout(function () { input.focus(); }, 50);
    el.querySelector('form').addEventListener('submit', async function (e) {
      e.preventDefault();
      var v = input.value.trim(); if (!v) { err.textContent = 'Type your class code.'; return; }
      var h; try { h = await hash(v); } catch (x) { err.textContent = 'This browser cannot check codes. Try Chrome.'; return; }
      var w = windowIndex();
      if (w >= 0 && LOCK.windows[w][1].indexOf(h) >= 0) { store(KEY_UNLOCK, 'w' + w); return open(); }
      /* Master key (teacher edition only): there is no hash of it anywhere. It is recognised only by decrypting with it. */
      if (window.SDSTeacher) {
        err.textContent = 'Checking…';
        if (await SDSTeacher.verify(v)) { store(KEY_UNLOCK, 'm:' + LOCK.mv); document.documentElement.classList.add('is-master'); open(); try { document.dispatchEvent(new CustomEvent('sds:master')); } catch (x) {} return; }
      }
      err.textContent = 'That code did not work here. This is the Unit 4 Teacher Edition, so it takes a teacher code.';
      input.select();
    });
    function open() { if (document.body.getAttribute('data-page') === 'u4-flipbook') { location.reload(); return; } el.remove(); document.documentElement.classList.remove('locked'); }
  }

  /* ---------- search ---------- */
  function initSearch() {
    document.querySelectorAll('.search').forEach(function (box) {
      var input = box.querySelector('input'); var res = document.createElement('div');
      res.className = 'search-results'; res.setAttribute('role', 'listbox'); box.appendChild(res);
      var base = document.body.getAttribute('data-root') || '';
      function run() {
        var q = input.value.trim().toLowerCase();
        if (q.length < 2) { res.classList.remove('open'); res.innerHTML = ''; return; }
        var hits = SEARCH.filter(function (s) { return (s.t + ' ' + (s.k || '')).toLowerCase().indexOf(q) >= 0; }).slice(0, 10);
        res.innerHTML = hits.length ? hits.map(function (h) { return '<a href="' + base + h.u + '"><small>' + h.c + '<\/small>' + h.t + '<\/a>'; }).join('') : '<div class="none">No matches in Unit 4.<\/div>';
        res.classList.add('open');
      }
      input.addEventListener('input', run);
      input.addEventListener('focus', run);
      document.addEventListener('click', function (e) { if (!box.contains(e.target)) res.classList.remove('open'); });
      input.addEventListener('keydown', function (e) { if (e.key === 'Escape') { res.classList.remove('open'); input.blur(); } if (e.key === 'Enter') { var a = res.querySelector('a'); if (a) location.href = a.href; } });
    });
  }

  /* ---------- highlighter ---------- */
  var HL_KEY = 'sds_hl_' + PAGE + (window.SDSI18N && SDSI18N.lang !== 'en' ? '_' + SDSI18N.lang : '');
  var hlOn = false;
  function zones() { return Array.prototype.slice.call(document.querySelectorAll('[data-hl]')); }
  function textNodes(root) { var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), a = [], n; while ((n = w.nextNode())) if (!(n.parentNode.closest && n.parentNode.closest('.cx'))) a.push(n); return a; }
  function serialize() {
    var data = {};
    zones().forEach(function (z) {
      var off = 0, ranges = [];
      textNodes(z).forEach(function (t) {
        var len = t.nodeValue.length, m = t.parentNode.closest && t.parentNode.closest('mark.hl');
        if (m && z.contains(m)) { var last = ranges[ranges.length - 1]; if (last && last[1] === off) last[1] = off + len; else ranges.push([off, off + len]); }
        off += len;
      });
      if (ranges.length) data[z.getAttribute('data-hl')] = ranges;
    });
    store(HL_KEY, Object.keys(data).length ? JSON.stringify(data) : null);
  }
  function wrapOffsets(z, s, e) {
    var off = 0;
    textNodes(z).forEach(function (t) {
      var len = t.nodeValue.length, a = Math.max(s, off), b = Math.min(e, off + len);
      if (b > a && !(t.parentNode.closest && t.parentNode.closest('mark.hl'))) {
        var node = t;
        if (a > off) node = node.splitText(a - off);
        if (b < off + len) node.splitText(b - a);
        if (/\S/.test(node.nodeValue)) { var m = document.createElement('mark'); m.className = 'hl'; node.parentNode.insertBefore(m, node); m.appendChild(node); }
      }
      off += len;
    });
  }
  function restore() {
    var raw = store(HL_KEY); if (!raw) return;
    try { var data = JSON.parse(raw); zones().forEach(function (z) { (data[z.getAttribute('data-hl')] || []).forEach(function (r) { wrapOffsets(z, r[0], r[1]); }); }); } catch (e) {}
  }
  function offsetIn(z, node, nodeOff) {
    var off = 0, found = -1;
    textNodes(z).some(function (t) { if (t === node) { found = off + nodeOff; return true; } off += t.nodeValue.length; return false; });
    return found;
  }
  function onSelect() {
    if (!hlOn) return;
    var sel = window.getSelection(); if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    var r = sel.getRangeAt(0);
    zones().forEach(function (z) {
      if (!r.intersectsNode(z)) return;
      var s = 0, e = z.textContent.length;
      if (z.contains(r.startContainer) && r.startContainer.nodeType === 3) s = offsetIn(z, r.startContainer, r.startOffset);
      if (z.contains(r.endContainer) && r.endContainer.nodeType === 3) e = offsetIn(z, r.endContainer, r.endOffset);
      if (s >= 0 && e > s) wrapOffsets(z, s, e);
    });
    sel.removeAllRanges(); serialize();
  }
  function onMarkClick(e) {
    var m = e.target.closest && e.target.closest('mark.hl'); if (!m || !hlOn) return;
    var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize(); serialize();
  }

  /* ---------- notes ---------- */
  var NOTE_KEY = 'sds_notes_' + PAGE;
  function initTools() {
    if (!zones().length && !document.body.hasAttribute('data-notes')) return;
    var dock = document.createElement('div'); dock.className = 'tools-dock no-print';
    var tip = '<div class="hl-tip" role="status">Highlighter is on. Select words to highlight them. Click a highlight to remove it. Highlights save on this device.<\/div>';
    dock.innerHTML = tip + '<button type="button" class="btn" data-act="notes">My Notes<\/button>' + (zones().length ? '<button type="button" class="btn" data-act="hl" aria-pressed="false">Highlighter<\/button>' : '');
    document.body.appendChild(dock);
    var panel = document.createElement('div'); panel.className = 'notes-panel no-print'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'My Notes');
    panel.innerHTML = '<header>My Notes <button type="button" class="btn" data-act="close" style="min-height:36px;padding:0 12px">Close<\/button><\/header>' +
      '<label class="sr" for="sds-notes">My notes for this page<\/label><textarea id="sds-notes" placeholder="Type your notes. They save on this device."><\/textarea>' +
      '<footer><span>Saves automatically<\/span><button type="button" class="btn" data-act="dl" style="min-height:36px;padding:0 12px">Download<\/button><button type="button" class="btn" data-act="clearhl" style="min-height:36px;padding:0 12px">Clear highlights<\/button><\/footer>';
    document.body.appendChild(panel);
    var ta = panel.querySelector('textarea'); ta.value = store(NOTE_KEY) || '';
    ta.addEventListener('input', function () { store(NOTE_KEY, ta.value || null); });
    dock.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.act === 'notes') { panel.classList.toggle('open'); if (panel.classList.contains('open')) ta.focus(); }
      if (b.dataset.act === 'hl') { hlOn = !hlOn; document.documentElement.classList.toggle('hl-on', hlOn); b.setAttribute('aria-pressed', hlOn); dock.querySelector('.hl-tip').classList.toggle('show', hlOn); }
    });
    panel.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.act === 'close') panel.classList.remove('open');
      if (b.dataset.act === 'dl') download((document.title || 'notes') + ' - my notes.txt', document.title + '\n\n' + ta.value, 'text/plain');
      if (b.dataset.act === 'clearhl' && confirm((window.SDSI18N && SDSI18N.lang === 'es') ? '¿Quitar todo lo resaltado en esta página?' : 'Remove all highlights on this page?')) { document.querySelectorAll('mark.hl').forEach(function (m) { var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize(); }); store(HL_KEY, null); }
    });
    document.addEventListener('mouseup', onSelect);
    document.addEventListener('touchend', function () { setTimeout(onSelect, 30); });
    document.addEventListener('click', onMarkClick);
    restore();
  }

  function download(name, text, type) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type || 'application/octet-stream' }));
    a.download = name.replace(/[\\/:*?"<>|]/g, '-'); document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ---------- assignment autosave ---------- */
  function initWork() {
    var form = document.querySelector('form[data-work]'); if (!form) return;
    var KEY = 'sds_work_' + form.getAttribute('data-work');
    var status = document.querySelector('[data-save-status]');
    function fields() { return Array.prototype.slice.call(form.querySelectorAll('[name]')); }
    function collect() { var o = {}; fields().forEach(function (f) { if (f.type === 'radio') { if (f.checked) o[f.name] = f.value; } else if (f.type === 'checkbox') { o[f.name] = f.checked; } else o[f.name] = f.value; }); return o; }
    function apply(o) { fields().forEach(function (f) { if (!(f.name in o)) return; if (f.type === 'radio') f.checked = (o[f.name] === f.value); else if (f.type === 'checkbox') f.checked = !!o[f.name]; else f.value = o[f.name]; }); form.dispatchEvent(new Event('restored')); }
    function save() { store(KEY, JSON.stringify(collect())); if (status) { status.textContent = ((window.SDSI18N && SDSI18N.lang === 'es') ? 'Guardado en este dispositivo ' : 'Saved on this device ') + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); } }
    try { var saved = JSON.parse(store(KEY) || 'null'); if (saved) { apply(saved); if (status) status.textContent = 'Your saved work was restored.'; } } catch (e) {}
    form.addEventListener('input', save); form.addEventListener('change', save);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    document.querySelectorAll('[data-work-act]').forEach(function (b) {
      b.addEventListener('click', function () {
        var act = b.getAttribute('data-work-act');
        if (act === 'print') window.print();
        if (act === 'download') download(form.getAttribute('data-work') + ' - my work.json', JSON.stringify({ page: form.getAttribute('data-work'), saved: new Date().toISOString(), work: collect() }, null, 1), 'application/json');
        if (act === 'restore') { var fi = document.createElement('input'); fi.type = 'file'; fi.accept = '.json,application/json'; fi.onchange = function () { var r = new FileReader(); r.onload = function () { try { var d = JSON.parse(r.result); apply(d.work || d); save(); if (status) status.textContent = (window.SDSI18N && SDSI18N.lang === 'es') ? 'Tu trabajo se restauró desde el archivo.' : 'Work restored from your file.'; } catch (x) { alert((window.SDSI18N && SDSI18N.lang === 'es') ? 'No se pudo leer ese archivo.' : 'That file could not be read.'); } }; r.readAsText(fi.files[0]); }; fi.click(); }
        if (act === 'clear' && confirm((window.SDSI18N && SDSI18N.lang === 'es') ? '¿Borrar todas tus respuestas en esta página? No se puede deshacer.' : 'Erase all your answers on this page? This cannot be undone.')) { store(KEY, null); form.reset(); form.dispatchEvent(new Event('restored')); if (status) status.textContent = (window.SDSI18N && SDSI18N.lang === 'es') ? 'Borrado.' : 'Cleared.'; }
      });
    });
  }

  function masterDevice() { return !!window.SDSTeacher && store(KEY_UNLOCK) === 'm:' + LOCK.mv; }
  if (masterDevice()) document.documentElement.classList.add('is-master');
  window.SDS = { masterDevice: masterDevice, store: store, download: download, hash: hash, windowIndex: windowIndex,
    isMaster: async function (code) { try { return !!window.SDSTeacher && (await SDSTeacher.verify(code, true)); } catch (e) { return false; } } };

  /* ---------- The Reading Room: flip-book reader ---------- */
  var reader = null;
  function openReader(ch) {
    var base = document.body.getAttribute('data-root') || '';
    var url = base + 'flipbook/index.html' + (ch ? '#ch' + ch : '');
    if (!reader) {
      reader = document.createElement('div'); reader.className = 'reader no-print'; reader.setAttribute('role', 'dialog'); reader.setAttribute('aria-label', 'Unit 4 book');
      var rib = ''; for (var i = 1; i <= 5; i++) rib += '<button type="button" data-rch="' + i + '" aria-label="Go to Chapter ' + i + '">' + i + '<\/button>';
      reader.innerHTML = '<div class="reader-bar"><span class="rt"><small>The Reading Room<\/small>Unit 4 · War &amp; Empire<\/span>' +
        '<a class="btn" data-full href="' + base + 'flipbook/index.html" target="_blank" rel="noopener">Open in its own tab<\/a><button type="button" class="btn dark" data-close>Close the book<\/button><\/div>' +
        '<div class="reader-body"><nav class="reader-ribbons" aria-label="Chapters">' + rib + '<\/nav><iframe title="Unit 4 flip-book" loading="lazy"><\/iframe><\/div>';
      document.body.appendChild(reader);
      reader.querySelector('[data-close]').addEventListener('click', closeReader);
      reader.addEventListener('click', function (e) { var b = e.target.closest('[data-rch]'); if (b) goChapter(+b.dataset.rch); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && reader && !reader.hidden) closeReader(); });
    }
    var fr = reader.querySelector('iframe');
    if (!fr.getAttribute('src')) fr.setAttribute('src', url); else if (ch) goChapter(ch);
    markRibbon(ch); reader.hidden = false; document.documentElement.style.overflow = 'hidden';
    setTimeout(function () { reader.querySelector('[data-close]').focus(); }, 50);
  }
  function goChapter(ch) {
    var fr = reader.querySelector('iframe');
    try { fr.contentWindow.location.hash = 'ch' + ch; } catch (e) { fr.setAttribute('src', (document.body.getAttribute('data-root') || '') + 'flipbook/index.html#ch' + ch); }
    markRibbon(ch);
  }
  function markRibbon(ch) { reader.querySelectorAll('[data-rch]').forEach(function (b) { b.setAttribute('aria-current', String(+b.dataset.rch === +ch)); }); }
  function closeReader() { reader.hidden = true; document.documentElement.style.overflow = ''; document.querySelectorAll('.book3d.opening').forEach(function (b) { b.classList.remove('opening'); }); }
  function initReader() {
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-reader]'); if (!t) return;
      e.preventDefault();
      var ch = t.getAttribute('data-reader') || '';
      if (t.classList.contains('book3d')) { t.classList.add('opening'); setTimeout(function () { openReader(ch); }, 650); }
      else openReader(ch);
    });
  }

  function ready() {
    if (!unlocked()) showLock(); else document.documentElement.classList.remove('locked');
    initSearch(); initTools(); initWork(); initReader();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();

/* Promise & Practice hub shell — learning supports (read-aloud, word definitions, about panel).
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var TERMS = window.SDS_TERMS || [];
  var PAGE = document.body.getAttribute('data-page') || '';
  var synth = window.speechSynthesis;
  var HL = (window.CSS && CSS.highlights && window.Highlight) ? true : false;

  function dock() { return document.querySelector('.tools-dock'); }
  function lang() { var l = document.documentElement.getAttribute('data-lang') || document.documentElement.lang || 'en'; return l; }
  var VOICE_LANG = { en: 'en-US', es: 'es-US', ml: 'ml-IN', tl: 'fil-PH' };

  /* ---------- read-aloud with word highlighting ---------- */
  var SKIP = 'script,style,button:not(.term-def),.credit,.cx,.no-print,.tools-dock,.notes-panel,.term-pop,details:not([open]),figcaption,nav,.deck-bar,.deck-nav,input,textarea,select,[aria-hidden="true"]';
  function target() {
    var s = document.querySelector('.slide.on .sl-in') || document.querySelector('.slide.on');
    return s || document.querySelector('.lp-main') || document.querySelector('main') || document.querySelector('.wrap') || document.body;
  }
  function blocks(root) {
    var out = [];
    root.querySelectorAll('h1,h2,h3,h4,p,li,.ly-line,.dq p,label').forEach(function (el) {
      if (el.closest(SKIP)) return;
      if (el.querySelector('p,li')) return;
      var t = el.textContent.replace(/\s+/g, ' ').trim();
      if (t.length > 1) out.push(el);
    });
    return out;
  }
  function textNodes(el) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.parentElement && n.parentElement.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
    var a = [], n; while ((n = w.nextNode())) a.push(n); return a;
  }
  function rangeAt(nodes, start, len) {
    var pos = 0, r = document.createRange(), set = false;
    for (var i = 0; i < nodes.length; i++) {
      var L = nodes[i].nodeValue.length;
      if (!set && start < pos + L) { r.setStart(nodes[i], start - pos); set = true; }
      if (set && start + len <= pos + L) { r.setEnd(nodes[i], Math.max(start + len - pos, 0)); return r; }
      pos += L;
    }
    return set ? r : null;
  }
  var reading = null;
  function clearHL() { if (HL) CSS.highlights.delete('sds-read'); document.querySelectorAll('.reading-now').forEach(function (e) { e.classList.remove('reading-now'); }); }
  function stopRead() { if (synth) synth.cancel(); if (reading && reading.audio) { reading.audio.pause(); } reading = null; clearHL(); setBar(false); listenState(null); document.dispatchEvent(new CustomEvent('sds:readstop')); }
  // finished on its own (not stopped by the reader): run what comes next, such as the next gallery card
  function endRead() { var d = reading && reading.done; stopRead(); if (d) d(); document.dispatchEvent(new CustomEvent('sds:readend')); }
  function listenState(btn) { document.querySelectorAll('[data-listen]').forEach(function (b) { var on = b === btn; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = on ? '■ Stop' : '🔊 Listen'; }); }
  function pickVoice() {
    var want = VOICE_LANG[lang()] || 'en-US', vs = synth.getVoices();
    var pre = want.split('-')[0]; return vs.find(function (v) { return v.lang === want; }) || vs.find(function (v) { var p = v.lang.split(/[-_]/)[0]; return p === pre || (pre === 'fil' && p === 'tl'); }) || null;
  }
  function readFrom(list, i) {
    if (!reading) { stopRead(); return; }
    if (i >= list.length) { endRead(); return; }
    var el = list[i], nodes = textNodes(el), text = nodes.map(function (n) { return n.nodeValue; }).join('');
    clearHL(); el.classList.add('reading-now');
    try { el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
    var u = new SpeechSynthesisUtterance(text);
    var v = pickVoice(); if (v) u.voice = v; u.lang = (v && v.lang) || VOICE_LANG[lang()] || 'en-US';
    u.rate = reading.rate;
    u.onboundary = function (e) {
      if (!HL || e.name && e.name !== 'word') return;
      var m = text.slice(e.charIndex).match(/^[^\s]+/); if (!m) return;
      var r = rangeAt(nodes, e.charIndex, (e.charLength || m[0].length)); if (r) CSS.highlights.set('sds-read', new Highlight(r));
    };
    u.onend = function () { if (reading && !reading.paused) readFrom(list, i + 1); };
    u.onerror = function () { if (reading) readFrom(list, i + 1); };
    reading.i = i; synth.speak(u);
  }
  function startRead(part, done) {
    stopRead(); document.dispatchEvent(new CustomEvent('sds:readstart'));
    var root = part || target(), narr = root.closest('[data-narr]') || root.querySelector('[data-narr]');
    if (narr) {  // recorded narration (e.g. ElevenLabs) — used automatically when a file is attached
      var a = new Audio(narr.getAttribute('data-narr')); reading = { audio: a, done: done }; a.onended = endRead;
      try { a.playbackRate = parseFloat(localStore('sds_read_rate') || '1') || 1; } catch (e) {}
      // word-by-word highlighting timed to the recording: data-narr-t holds one start time per word on the slide (null = not spoken)
      var tm = null; try { tm = JSON.parse(narr.getAttribute('data-narr-t') || 'null'); } catch (e) {}
      if (tm && HL) {
        var toks = []; blocks(root).forEach(function (el) {
          var nodes = textNodes(el), text = nodes.map(function (n) { return n.nodeValue; }).join(''), re = /\S+/g, m;
          while ((m = re.exec(text))) toks.push({ el: el, nodes: nodes, at: m.index, len: m[0].length });
        });
        if (toks.length === tm.length) {
          var last = -1, me = reading;
          var tick = function () {
            if (reading !== me) return;
            var t = a.currentTime + 0.04, k = -1;
            for (var j = 0; j < tm.length; j++) { if (tm[j] !== null && tm[j] <= t) k = j; }
            if (k !== last && k >= 0) {
              last = k; var w = toks[k], r = rangeAt(w.nodes, w.at, w.len);
              document.querySelectorAll('.reading-now').forEach(function (e) { if (e !== w.el) e.classList.remove('reading-now'); });
              if (!w.el.classList.contains('reading-now')) { w.el.classList.add('reading-now'); try { w.el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {} }
              if (r) CSS.highlights.set('sds-read', new Highlight(r));
            }
            requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      }
      var mine = reading; a.play().catch(function () { if (reading === mine) stopRead(); }); setBar(true); return;
    }
    if (!synth) { alert((window.SDSI18N && SDSI18N.lang === 'es') ? 'La lectura en voz alta no funciona en este navegador. Prueba con Chrome.' : 'Read-aloud is not available in this browser. Try Chrome.'); return; }
    if (!synth.getVoices().length) { setTimeout(function () { if (!synth.getVoices().length) alert((window.SDSI18N && SDSI18N.lang === 'es') ? 'Este dispositivo todavía no tiene una voz de lectura. En un Chromebook, abre Configuración → Accesibilidad → Texto a voz para agregar una.' : 'No reading voice is installed on this device yet. On a Chromebook, open Settings → Accessibility → Text-to-Speech to add one.'); }, 600); }
    var list = blocks(root); if (!list.length) return;
    reading = { rate: parseFloat(localStore('sds_read_rate') || '1'), paused: false, list: list, done: done };
    setBar(true); readFrom(list, 0);
  }
  // galleries: the main button reads the introduction and then every card that is showing; each card has its own Listen button
  function parts() { return Array.prototype.filter.call(document.querySelectorAll('[data-gal-intro],.mii-card'), function (c) { return !c.hidden; }); }
  function listenTo(part, done) { startRead(part, done); listenState(part.querySelector('[data-listen]')); }
  function readGallery(i) { var ps = parts(); if (i < ps.length) listenTo(ps[i], function () { readGallery(i + 1); }); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-listen]'); if (!b) return;
    if (b.getAttribute('aria-pressed') === 'true') stopRead(); else listenTo(b.closest('[data-gal-intro],.mii-card'));
  });
  function localStore(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var bar;
  function setBar(on) {
    if (!bar) return;
    bar.hidden = !on;
    var b = document.querySelector('[data-act="read"]'); if (b) b.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  /* Narration starts by itself on each recorded slide. The choice is kept on this device. Browsers may hold sound until the first click. */
  function autoOn() { return localStore('sds_auto_narr') !== 'off'; }
  function autoRead() {
    if (!autoOn() || lang() !== 'en' || document.documentElement.classList.contains('locked')) return;
    var s = document.querySelector('.deck .slide.on') || document.querySelector('[data-gal-intro]');
    if (!s || !(s.matches('[data-narr]') || s.querySelector('[data-narr]'))) return;
    if (s.matches('.slide')) startRead(s); else listenTo(s);
  }
  function autoButton() {
    if (!document.querySelector('.deck [data-narr],[data-gal-intro]')) return null;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.setAttribute('data-act', 'auto');
    var set = function () { b.setAttribute('aria-pressed', autoOn() ? 'true' : 'false'); b.textContent = autoOn() ? 'Auto narration: on' : 'Auto narration: off'; }; set();
    b.onclick = function () { localStore('sds_auto_narr', autoOn() ? 'off' : 'on'); set(); if (autoOn()) autoRead(); else stopRead(); };
    return b;
  }
  function buildBar() {
    bar = document.createElement('div'); bar.className = 'read-bar no-print'; bar.hidden = true; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Read aloud controls');
    bar.innerHTML = '<span class="rb-t">Reading aloud<\/span><button type="button" class="btn" data-r="pause">Pause<\/button><button type="button" class="btn" data-r="stop">Stop<\/button>' +
      '<label>Speed <select data-r="rate"><option value="0.8">Slow<\/option><option value="1">Normal<\/option><option value="1.2">Fast<\/option><\/select><\/label>';
    document.body.appendChild(bar);
    var sel = bar.querySelector('select'); sel.value = localStore('sds_read_rate') || '1';
    sel.onchange = function () { localStore('sds_read_rate', sel.value); if (reading && reading.audio) { try { reading.audio.playbackRate = parseFloat(sel.value) || 1; } catch (e) {} } if (reading && reading.list) { reading.rate = parseFloat(sel.value); var i = reading.i; synth.cancel(); reading.paused = false; readFrom(reading.list, i); } };
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-r]'); if (!b || !reading) return;
      if (b.dataset.r === 'stop') stopRead();
      if (b.dataset.r === 'pause') {
        if (reading.audio) { if (reading.audio.paused) { reading.audio.play(); b.textContent = lang() === 'es' ? 'Pausa' : 'Pause'; } else { reading.audio.pause(); b.textContent = lang() === 'es' ? 'Seguir' : 'Resume'; } return; }
        if (synth.paused) { synth.resume(); reading.paused = false; b.textContent = lang() === 'es' ? 'Pausa' : 'Pause'; } else { synth.pause(); reading.paused = true; b.textContent = lang() === 'es' ? 'Seguir' : 'Resume'; }
      }
    });
    document.addEventListener('sds:slide', stopRead);
    document.addEventListener('sds:slide', autoRead);
    window.addEventListener('hashchange', stopRead);
    window.addEventListener('pagehide', stopRead);
    // a song or film on the page always wins over the narration
    document.addEventListener('play', function () { if (reading) stopRead(); }, true);
  }

  /* ---------- click-a-word definitions ---------- */
  var NO_TERMS = /^u4-quiz|^u4-lessons|^u4-teacher|^u4-review/;
  var TSKIP = '.cx,a,button,mark,h1,h2,h3,label,summary,.credit,.lbl,.kicker,.sl-kick,.tools-dock,.notes-panel,.term-pop,.no-print,input,textarea,select,.terms-list,.ly-body,.vocab,script,style';
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function markTerms() {
    if (window.SDS_COLLECT || !TERMS.length || NO_TERMS.test(PAGE) || (lang() !== 'en' && lang() !== 'es')) return;
    var sorted = TERMS.slice().sort(function (a, b) { return b.t.length - a.t.length; });
    var scopes = document.querySelectorAll('.slide, [data-hl], .film-body, .wk-film');
    if (!scopes.length) scopes = [document.querySelector('main') || document.body];
    Array.prototype.forEach.call(scopes, function (scope) {
      if (scope.closest('.slide') && scope !== scope.closest('.slide') && scopes.length > 1 && scope.matches('[data-hl]')) { /* slide handles it */ }
      var used = {};
      sorted.forEach(function (term) {
        if (used[term.t.toLowerCase()]) return;
        var re = new RegExp('(?<![\\p{L}\\p{N}])(' + esc(term.t) + ')(?![\\p{L}\\p{N}])', 'iu');
        var w = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.parentElement.closest(TSKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
        var n;
        while ((n = w.nextNode())) {
          var m = re.exec(n.nodeValue); if (!m) continue;
          var after = n.splitText(m.index); after.splitText(m[1].length);
          var b = document.createElement('button'); b.type = 'button'; b.className = 'term-def'; b.setAttribute('data-term', term.t); b.setAttribute('aria-label', m[1] + (lang() === 'es' ? ' — ver definición' : ' — show definition'));
          after.parentNode.insertBefore(b, after); b.appendChild(after);
          used[term.t.toLowerCase()] = 1; break;
        }
      });
    });
  }
  var pop;
  function showDef(btn) {
    var t = TERMS.find(function (x) { return x.t === btn.getAttribute('data-term'); }); if (!t) return;
    if (!pop) { pop = document.createElement('div'); pop.className = 'term-pop'; pop.setAttribute('role', 'dialog'); document.body.appendChild(pop); }
    pop.innerHTML = '<strong>' + t.t + '<\/strong><p>' + t.d + '<\/p><div class="tp-act"><button type="button" class="btn" data-tp="say">🔊 Read it<\/button><a class="btn" href="' + (document.body.getAttribute('data-root') || '') + 'terms.html#' + t.id + '">Key terms<\/a><button type="button" class="btn" data-tp="x">Close<\/button><\/div>';
    var r = btn.getBoundingClientRect(); pop.style.left = Math.max(8, Math.min(window.innerWidth - 330, r.left)) + 'px'; pop.style.top = (window.scrollY + r.bottom + 6) + 'px'; pop.hidden = false;
    pop.querySelector('[data-tp="x"]').onclick = function () { pop.hidden = true; btn.focus(); };
    pop.querySelector('[data-tp="say"]').onclick = function () { if (!synth) return; synth.cancel(); var u = new SpeechSynthesisUtterance(t.t + '. ' + t.d); var v = pickVoice(); if (v) u.voice = v; synth.speak(u); };
    pop.querySelector('[data-tp="say"]').focus();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.term-def');
    if (b) { if (document.documentElement.classList.contains('hl-on')) return; e.preventDefault(); showDef(b); return; }
    if (pop && !pop.hidden && !e.target.closest('.term-pop')) pop.hidden = true;
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (pop) pop.hidden = true; } });

  /* ---------- about these supports (UDL) ---------- */
  function about() {
    var d = document.createElement('div'); d.className = 'about-pop no-print'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'About these supports');
    d.innerHTML = '<div class="ab-in"><span class="kicker">About this adaptation<\/span><h2>Supports built into Unit 4<\/h2>' +
      '<p>Every page is designed with <strong>Universal Design for Learning (UDL)<\/strong>: more than one way to take in the content, more than one way to show what you know, and choices that keep you interested.<\/p>' +
      '<h3>Ways to take in the content<\/h3><ul><li><strong>🔊 Read aloud<\/strong> reads the page or slide and lights up each word as it is spoken. Choose slow, normal, or fast.<\/li>' +
      '<li><strong>Dotted words<\/strong> are key terms. Click one for a plain-language definition you can also hear.<\/li>' +
      '<li>Every idea comes with pictures, primary sources, music, or film, each with a caption.<\/li><li>Song tiles have a lyrics drop-down.<\/li><\/ul>' +
      '<h3>Ways to show what you know<\/h3><ul><li><strong>Highlighter<\/strong> and <strong>My Notes<\/strong> save on this device.<\/li><li>Questions use plain words with <strong>sentence starters<\/strong>.<\/li>' +
      '<li>Your answers <strong>save as you type<\/strong>; you can download, restore, or print them. Paper copies are available from your teacher.<\/li><\/ul>' +
      '<h3>Choices<\/h3><ul><li>Pick a deep dive, a film, or the book. Move at your own pace with the arrows, dots, keyboard, or swipe.<\/li><\/ul>' +
      '<p class="ab-k">Keyboard: ← → move between slides · Esc closes pop-ups.<\/p><button type="button" class="btn primary" data-ab="x">Close<\/button><\/div>';
    document.body.appendChild(d);
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-ab="x"]')) d.remove(); });
    d.querySelector('[data-ab="x"]').focus();
  }

  function init() {
    var dk = dock();
    if (dk) {
      var rb = document.createElement('button'); rb.type = 'button'; rb.className = 'btn'; rb.setAttribute('data-act', 'read'); rb.setAttribute('aria-pressed', 'false'); rb.textContent = '🔊 Read aloud';
      rb.onclick = function () { if (reading) stopRead(); else if (document.querySelector('[data-gal-intro]')) readGallery(0); else startRead(); };
      var ab = document.createElement('button'); ab.type = 'button'; ab.className = 'btn ab-btn'; ab.textContent = 'ⓘ Supports'; ab.setAttribute('aria-label', 'About these supports'); ab.onclick = about;
      dk.insertBefore(rb, dk.firstChild.nextSibling); var au = autoButton(); if (au) dk.insertBefore(au, rb.nextSibling); dk.appendChild(ab);
      buildBar();
      if (au) {
        if (!document.documentElement.classList.contains('locked')) setTimeout(autoRead, 300);
        else { var mo = new MutationObserver(function () { if (!document.documentElement.classList.contains('locked')) { mo.disconnect(); setTimeout(autoRead, 400); } }); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] }); }
      }
    }
    setTimeout(markTerms, 60);
    if (synth) { synth.getVoices(); synth.onvoiceschanged = function () {}; }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.SDSAccess = { read: function () { startRead(); }, stop: stopRead, markTerms: markTerms };
})();

/* Promise & Practice hub shell — pop-out image viewer with zoom and pan.
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var SKIP = 'a, button, .lightbox, .film-frame, .tracks, .tools-dock, .notes-panel, .lp-nav, .card, .film-card, .rr-book, header, footer, .zv';
  var list = [], cur = -1, z = 1, tx = 0, ty = 0, MIN = 1, MAX = 6;
  var v, img, cap, cnt, stage, last;

  function eligible(im) {
    if (!im.src || im.closest(SKIP)) return false;
    if ((im.naturalWidth || im.width) < 80 && !im.closest('figure')) return false;
    return true;
  }
  function captionFor(im) {
    var f = im.closest('figure, .wk-fig, .od-person, .sl-media');
    var c = f && f.querySelector('figcaption, .credit');
    if (f && f.classList.contains('od-gal')) {   // gallery: Top/Left/Right credits in one caption
      var imgs = [].slice.call(f.querySelectorAll('img')), k = imgs.indexOf(im), lines = (c ? c.innerText : '').split('\n');
      if (lines[k]) return lines[k].replace(/^(Top|Left|Right):\s*/, '');
    }
    return (c && c.textContent.trim()) || im.alt || '';
  }
  function build() {
    v = document.createElement('div'); v.className = 'zv'; v.hidden = true; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', 'Image viewer');
    v.innerHTML = '<div class="zv-stage"><img alt="" draggable="false"><\/div>' +
      '<div class="zv-bar"><span class="zv-cnt"><\/span><p class="zv-cap"><\/p>' +
      '<div class="zv-btns"><button type="button" data-z="prev" aria-label="Previous image">‹<\/button><button type="button" data-z="out" aria-label="Zoom out">−<\/button>' +
      '<button type="button" data-z="reset" aria-label="Fit to screen">Fit<\/button><button type="button" data-z="in" aria-label="Zoom in">+<\/button>' +
      '<button type="button" data-z="next" aria-label="Next image">›<\/button><button type="button" data-z="close" class="zv-x" aria-label="Close">✕ Close<\/button><\/div>' +
      '<p class="zv-help">Scroll or pinch to zoom · drag to move · double-click to zoom · ← → for more images · Esc to close<\/p><\/div>';
    document.body.appendChild(v);
    stage = v.querySelector('.zv-stage'); img = stage.querySelector('img'); cap = v.querySelector('.zv-cap'); cnt = v.querySelector('.zv-cnt');
    v.querySelector('.zv-btns').addEventListener('click', function (e) {
      var b = e.target.closest('[data-z]'); if (!b) return;
      var a = b.dataset.z;
      if (a === 'close') close(); else if (a === 'next') go(1); else if (a === 'prev') go(-1);
      else if (a === 'in') zoomAt(z * 1.5); else if (a === 'out') zoomAt(z / 1.5); else reset();
    });
    stage.addEventListener('click', function (e) { if (e.target === stage && z === 1) close(); });
    stage.addEventListener('dblclick', function (e) { if (z > 1) reset(); else zoomAt(2.5, e.clientX, e.clientY); });
    stage.addEventListener('wheel', function (e) { e.preventDefault(); zoomAt(z * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); }, { passive: false });
    // drag + pinch with pointer events
    var pts = {}, startD = 0, startZ = 1, drag = null;
    stage.addEventListener('pointerdown', function (e) {
      if (e.target !== img) return;
      stage.setPointerCapture(e.pointerId); pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2) { var a = pts[ids[0]], b = pts[ids[1]]; startD = Math.hypot(a.x - b.x, a.y - b.y); startZ = z; drag = null; }
      else drag = { x: e.clientX - tx, y: e.clientY - ty };
    });
    stage.addEventListener('pointermove', function (e) {
      if (!pts[e.pointerId]) return; pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2 && startD) { var a = pts[ids[0]], b = pts[ids[1]]; zoomAt(startZ * Math.hypot(a.x - b.x, a.y - b.y) / startD, (a.x + b.x) / 2, (a.y + b.y) / 2); }
      else if (drag && z > 1) { tx = e.clientX - drag.x; ty = e.clientY - drag.y; apply(); }
    });
    function up(e) { delete pts[e.pointerId]; if (Object.keys(pts).length < 2) startD = 0; if (!Object.keys(pts).length) drag = null; }
    stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
    // keys: capture so the slideshow does not also move
    window.addEventListener('keydown', function (e) {
      if (!v || v.hidden) return;
      var k = e.key, hit = true;
      if (k === 'Escape') close(); else if (k === 'ArrowRight') go(1); else if (k === 'ArrowLeft') go(-1);
      else if (k === '+' || k === '=') zoomAt(z * 1.5); else if (k === '-') zoomAt(z / 1.5); else if (k === '0') reset();
      else if (k === 'Tab') { trap(e); hit = false; } else hit = false;
      if (hit) { e.preventDefault(); e.stopPropagation(); }
    }, true);
  }
  function trap(e) {
    var f = [].slice.call(v.querySelectorAll('button')); var i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { f[f.length - 1].focus(); e.preventDefault(); } else if (!e.shiftKey && i === f.length - 1) { f[0].focus(); e.preventDefault(); }
  }
  function apply() {
    var r = stage.getBoundingClientRect(), w = img.offsetWidth * z, h = img.offsetHeight * z;
    var mx = Math.max(0, (w - r.width) / 2), my = Math.max(0, (h - r.height) / 2);
    tx = Math.min(mx, Math.max(-mx, tx)); ty = Math.min(my, Math.max(-my, ty));
    img.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + z + ')';
    img.style.cursor = z > 1 ? 'grab' : 'zoom-in';
    v.querySelector('[data-z="reset"]').textContent = z > 1.01 ? Math.round(z * 100) + '%' : 'Fit';
  }
  function zoomAt(nz, cx, cy) {
    nz = Math.min(MAX, Math.max(MIN, nz));
    var r = stage.getBoundingClientRect();
    if (cx === undefined) { cx = r.left + r.width / 2; cy = r.top + r.height / 2; }
    var ox = cx - (r.left + r.width / 2), oy = cy - (r.top + r.height / 2);
    tx = ox - (ox - tx) * nz / z; ty = oy - (oy - ty) * nz / z; z = nz;
    if (z === 1) { tx = 0; ty = 0; }
    apply();
  }
  function reset() { z = 1; tx = 0; ty = 0; apply(); }
  function show(i) {
    cur = (i + list.length) % list.length; var im = list[cur];
    img.src = im.getAttribute('data-full') || im.currentSrc || im.src; img.alt = im.alt || '';
    cap.textContent = captionFor(im);
    cnt.textContent = list.length > 1 ? (cur + 1) + ' / ' + list.length : '';
    v.querySelector('[data-z="prev"]').hidden = v.querySelector('[data-z="next"]').hidden = list.length < 2;
    reset();
  }
  function go(d) { if (list.length > 1) show(cur + d); }
  function open(im) {
    if (!v) build();
    list = [].slice.call(document.querySelectorAll('img')).filter(eligible);
    if (list.indexOf(im) < 0) list = [im];
    last = document.activeElement; v.hidden = false; document.documentElement.classList.add('zv-open');
    show(Math.max(0, list.indexOf(im)));
    v.querySelector('.zv-x').focus();
  }
  function close() { v.hidden = true; document.documentElement.classList.remove('zv-open'); img.removeAttribute('src'); if (last && last.focus) last.focus(); }

  // open on click (not while the highlighter is on)
  document.addEventListener('click', function (e) {
    var im = e.target.closest && e.target.closest('img');
    if (!im || !eligible(im) || document.documentElement.classList.contains('hl-on')) return;
    e.preventDefault(); open(im);
  });
  // mark zoomable images and make them keyboard-reachable
  function mark() {
    document.querySelectorAll('img').forEach(function (im) {
      if (im.dataset.zv || !eligible(im)) return;
      im.dataset.zv = '1'; im.classList.add('zv-able'); im.tabIndex = 0; im.setAttribute('role', 'button');
      im.setAttribute('aria-label', 'Enlarge image: ' + (im.alt || captionFor(im)).slice(0, 120));
      im.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(im); } });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mark); else mark();
  window.addEventListener('load', mark);
  // the Image Library's own viewer gets zoom too
  document.addEventListener('click', function (e) {
    var lbImg = e.target.closest && e.target.closest('.lightbox .lb-in img');
    if (lbImg) { e.preventDefault(); open(lbImg); }
  }, true);
  window.SDSZoom = { open: open };
})();

/* Promise & Practice — paper copies show every dropdown choice.
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  function build() {
    document.querySelectorAll('form select, .packet select').forEach(function (sel) {
      if (sel.nextElementSibling && sel.nextElementSibling.classList.contains('sel-print')) return;
      var ul = document.createElement('ul'); ul.className = 'sel-print'; ul.setAttribute('aria-hidden', 'true');
      Array.prototype.forEach.call(sel.options, function (o) {
        if (!o.value && !o.textContent.trim()) return;
        if (!o.value && /choose|elige|selecciona/i.test(o.textContent)) return;
        var li = document.createElement('li'); li.textContent = o.textContent; li.setAttribute('data-v', o.value || o.textContent); ul.appendChild(li);
      });
      if (!ul.children.length) return;
      sel.parentNode.insertBefore(ul, sel.nextSibling);
    });
    mark();
  }
  function mark() {
    document.querySelectorAll('select').forEach(function (sel) {
      var ul = sel.nextElementSibling; if (!ul || !ul.classList.contains('sel-print')) return;
      ul.querySelectorAll('li').forEach(function (li, i) { var o = Array.prototype.filter.call(sel.options, function (x) { return (x.value || x.textContent) === li.getAttribute('data-v'); })[0]; li.classList.toggle('on', !!o && o.selected && !!sel.value); });
    });
  }
  function rebuild() { document.querySelectorAll('.sel-print').forEach(function (u) { u.remove(); }); build(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(build, 50); }); else setTimeout(build, 50);
  document.addEventListener('change', function (e) { if (e.target.tagName === 'SELECT') mark(); });
  window.addEventListener('beforeprint', rebuild);
})();
