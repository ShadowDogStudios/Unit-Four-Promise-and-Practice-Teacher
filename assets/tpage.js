/* Promise & Practice hub shell (teacher) — encrypted teacher pages. © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var B = window.SDS_TPAGE, main = document.getElementById('tmain'), gate = document.getElementById('tgate');
  var NAME = main.getAttribute('data-tpage'), KEY = 'sds_u4_t_' + NAME, KQ = 'sds_u4_tnotes_v1';
  function st(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fields() { return Array.prototype.slice.call(main.querySelectorAll('[name]')); }
  function collect() { var o = {}; fields().forEach(function (f) { if (f.type === 'radio') { if (f.checked) o[f.name] = f.value; } else if (f.type === 'checkbox') o[f.name] = f.checked; else o[f.name] = f.value; }); return o; }
  function apply(o) { fields().forEach(function (f) { if (!(f.name in o)) return; if (f.type === 'radio') f.checked = o[f.name] === f.value; else if (f.type === 'checkbox') f.checked = !!o[f.name]; else f.value = o[f.name]; }); }
  function status(t) { var s = main.querySelector('.mtools .st'); if (s) s.textContent = t; }
  function save() { st(KEY, JSON.stringify(collect())); status('Saved on this device ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })); }
  function bind() {
    try { var o = JSON.parse(st(KEY) || 'null'); if (o) apply(o); } catch (e) {}
    main.addEventListener('input', save); main.addEventListener('change', save);
    main.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]'); if (!b) return; var a = b.getAttribute('data-t');
      if (a === 'print') window.print();
      if (a === 'pwshow') ownerPw(b); if (a === 'pwhide') ownerPw(b, true);
      if (a === 'codecheck') { (async function () {
        var nm = main.querySelector('[data-cc-name]').value, code = main.querySelector('[data-cc-code]').value.trim().toUpperCase(), out = main.querySelector('[data-cc-out]');
        var m = code.match(/^([A-Z]+)-P(\d+)-(\d+)\/(\d+)(?:-Q([0-9A-F]+))?-([0-9A-F]{4})$/);
        if (!m) { out.textContent = 'That does not look like a result code.'; return; }
        var core = code.slice(0, code.lastIndexOf('-'));
        var b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('sds-u4-quiz|' + nm.toLowerCase().replace(/[^a-z]/g, '') + '|' + core));
        var chk = Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join('').slice(0, 4).toUpperCase();
        out.textContent = chk === m[6] ? '✓ Matches: ' + m[3] + ' of ' + m[4] + ', period ' + m[2] + '.' : '✗ Does not match this name. Check the spelling of the name, or the code was changed.';
      })(); }
      if (a === 'openall' || a === 'closeall') main.querySelectorAll('details').forEach(function (d) { d.open = a === 'openall'; });
      if (a === 'download' && window.SDS) SDS.download('Unit 4 teacher notes - ' + NAME + '.json', JSON.stringify({ page: KEY, saved: new Date().toISOString(), work: collect() }, null, 1), 'application/json');
      if (a === 'restore') { var fi = document.createElement('input'); fi.type = 'file'; fi.accept = '.json,application/json'; fi.onchange = function () { var r = new FileReader(); r.onload = function () { try { var d = JSON.parse(r.result); apply(d.work || d); save(); } catch (x) { alert('That file could not be read.'); } }; r.readAsText(fi.files[0]); }; fi.click(); }
      if (a === 'nbclear' && confirm('Erase all of your slide notes on this device?')) { st(KQ, null); notebook(); }
      if (a === 'nbdl' && window.SDS) { var q = notes(); SDS.download('Unit 4 notebook.txt', q.map(function (n) { return n.pageTitle + (n.slide ? ' · slide ' + n.slide + ' (' + n.slideTitle + ')' : '') + '\n' + n.text + '\n'; }).join('\n'), 'text/plain'); }
    });
  }
  /* Owner's password list: locked a second time with the master password alone, so other teacher codes cannot open it. Never stored. */
  async function ownerPw(b, hide) {
    var box = document.getElementById('owner-pw'), inp = document.getElementById('opw'), msg = document.getElementById('opw-m'), list = document.getElementById('opw-list');
    var showB = box.querySelector('[data-t="pwshow"]'), hideB = box.querySelector('[data-t="pwhide"]');
    function set(open) { inp.hidden = showB.hidden = open; hideB.hidden = !open; }
    if (hide) { list.innerHTML = ''; msg.textContent = ''; set(false); return; }
    msg.textContent = 'Checking…';
    try {
      var d = JSON.parse(box.getAttribute('data-b')), u = function (s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); };
      var km = await crypto.subtle.importKey('raw', new TextEncoder().encode(inp.value.toLowerCase().replace(/[^a-z0-9]/g, '')), 'PBKDF2', false, ['deriveKey']);
      var k = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: u(d.s), iterations: 210000, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      var o = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u(d.i) }, k, u(d.c))));
      list.innerHTML = o.h; inp.value = ''; msg.textContent = ''; set(true);
    } catch (e) { msg.textContent = 'That is not the master password.'; }
  }
  function notes() { var all = {}; try { all = JSON.parse(st(KQ) || '{}'); } catch (e) {} return Object.keys(all).map(function (k) { return all[k]; }).sort(function (a, b) { return (a.page + ('00' + (a.slide || 0)).slice(-3)).localeCompare(b.page + ('00' + (b.slide || 0)).slice(-3)); }); }
  function notebook() {
    var box = document.getElementById('nb'); if (!box) return; var q = notes();
    box.innerHTML = q.length ? q.map(function (n) { return '<div class="nb-item"><small>' + esc(n.pageTitle) + (n.slide ? ' · slide ' + n.slide + ': ' + esc(n.slideTitle) : '') + '</small><p>' + esc(n.text) + '</p></div>'; }).join('') : '<div class="mbox tip">No notes yet. Open any chapter, press <b>C</b> for the Coach panel, and type in “My note on this slide.”</div>';
  }
  function coachView(all) {
    var box = document.getElementById('cv'); if (!box) return;
    function row(l, t) { return t ? '<div class="mbox"><b style="display:block;font:700 12px/1.3 sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#2A6F92">' + l + '</b><p style="margin:4px 0 0;font-size:18px">' + esc(t) + '</p></div>' : ''; }
    function draw(page, slide) {
      var C = all[page]; if (!C) { box.innerHTML = '<div class="mbox tip">Waiting for the slides… Change a slide in the main window and these notes will follow.</div>'; return; }
      var n = (C.slides && C.slides.length) ? C.slides[Math.min(slide, C.slides.length - 1)] : (C.card || {});
      box.innerHTML = '<p class="meta" style="margin:0">' + esc(C.title) + (C.slides && C.slides.length ? ' · slide ' + (slide + 1) + ' of ' + C.slides.length + (n.t ? ' · about ' + n.t + ' min' : '') : '') + '</p><h2 style="margin:4px 0 8px">' + esc(n.title || C.title) + '</h2>' +
        row('Say', n.say) + row('Ask', n.ask) + row('Good answers sound like', n.ans) + row('Pause here', n.act) + row('Listen for', n.hear) + (n.steps ? '<div class="mbox"><ol>' + n.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>' : '') + row('Watch for', n.watch) + row('Support move', n.move) + row('English learners', n.el) + row('Honors push', n.ext);
    }
    var h = decodeURIComponent(location.hash.slice(1)).split('|'); draw(h[0], +(h[1] || 0));
    try { new BroadcastChannel('sds-u4-coach').onmessage = function (e) { draw(e.data.page, e.data.slide); }; } catch (e) {}
    window.addEventListener('storage', function (e) { if (e.key === 'sds_u4_coach_now') { try { var d = JSON.parse(e.newValue); draw(d.page, d.slide); } catch (x) {} } });
  }
  function show(d) {
    gate.hidden = true; main.innerHTML = d.h; bind();
    var op = document.getElementById('owner-pw');
    if (op) { if (st('sds_u4_shared') === '1') op.remove(); else document.getElementById('opw').addEventListener('keydown', function (e) { if (e.key === 'Enter') op.querySelector('[data-t="pwshow"]').click(); }); } notebook(); if (d.x) coachView(d.x);
    if (location.hash && NAME !== 'coach-view') { var el = document.getElementById(location.hash.slice(1)); if (el) { if (el.tagName === 'DETAILS') el.open = true; setTimeout(function () { el.scrollIntoView(); }, 60); } }
  }
  function tryOpen() { return SDSTeacher.open(B).then(show); }
  tryOpen().catch(function () { gate.hidden = false; });
  var go = document.getElementById('tgo'), inp = document.getElementById('tk'), err = gate.querySelector('.err');
  go.onclick = async function () {
    err.textContent = 'Checking…';
    try { await SDSTeacher.remember(inp.value); await tryOpen(); err.textContent = ''; }
    catch (e) { SDSTeacher.forget(); err.textContent = 'That is not the master key.'; }
  };
  inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go.click(); });
})();
