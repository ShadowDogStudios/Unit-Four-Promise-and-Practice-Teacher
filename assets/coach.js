/* Promise & Practice hub shell (teacher) — Coach panel (decrypts with the master key; never shown to students).
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var ENC = window.SDS_COACH_ENC; if (!ENC) return;
  var started = false;
  function boot() {
    if (started || !window.SDSTeacher || !SDSTeacher.hasKey()) return;
    if (!document.documentElement.classList.contains('is-master')) return;
    SDSTeacher.open(ENC).then(function (C) { if (!started) { started = true; start(C); } }).catch(function () {});
  }
  document.addEventListener('sds:master', boot);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  function start(C) {
    var ROOT = document.body.getAttribute('data-root') || '';
    var KQ = 'sds_u4_tnotes_v1';
    function st(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
    function loadQ() { try { return JSON.parse(st(KQ) || '{}'); } catch (e) { return {}; } }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var bc = null; try { bc = new BroadcastChannel('sds-u4-coach'); } catch (e) {}
    var deck = C.slides && C.slides.length;
    var cur = 0;
    if (deck) { var on = document.querySelector('.slide.on'); var all = document.querySelectorAll('.slide'); for (var i = 0; i < all.length; i++) if (all[i] === on) cur = i; }

    var tab = document.createElement('button'); tab.type = 'button'; tab.className = 'coach-tab no-print'; tab.setAttribute('aria-expanded', 'false'); tab.setAttribute('aria-controls', 'coach-drawer');
    tab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>Coach'; tab.title = 'Coach notes (C)';
    var dr = document.createElement('aside'); dr.id = 'coach-drawer'; dr.className = 'coach-drawer no-print'; dr.setAttribute('aria-label', 'Coach notes'); dr.hidden = true;
    document.body.appendChild(tab); document.body.appendChild(dr);

    function current() { return deck ? C.slides[Math.min(cur, C.slides.length - 1)] : C.card; }
    function qKey() { return C.page + '|' + (deck ? cur : 'page'); }
    function row(label, cls, text) { return text ? '<div class="cn-row ' + cls + '"><span class="cn-lbl">' + label + '</span><p>' + esc(text) + '</p></div>' : ''; }
    function render() {
      var n = current() || {};
      var head = deck ? 'Slide ' + (cur + 1) + ' of ' + C.slides.length + (n.t ? ' · about ' + n.t + ' min' : '') : (n.kind || 'This page');
      var steps = n.steps ? '<div class="cn-row cn-steps"><span class="cn-lbl">How to run it</span><ol>' + n.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>' : '';
      var q = loadQ()[qKey()];
      dr.innerHTML = '<header class="cn-head"><div><span class="cn-kick">Coach · ' + esc(head) + '</span><h2>' + esc(deck ? n.title : C.title) + '</h2></div>' +
        '<button type="button" class="cn-x" data-c="close" aria-label="Close coach notes">×</button></header>' +
        '<div class="cn-body">' +
        row('Say', 'cn-say', n.say) + row('Ask', 'cn-ask', n.ask) + row('Good answers sound like', 'cn-ans', n.ans) + row('Pause here', 'cn-ask', n.act) + row('Listen for', 'cn-ans', n.hear) + steps +
        row('Watch for', 'cn-watch', n.watch) + row('Support move', 'cn-move', n.move) + row('English learners', 'cn-move', n.el) + row('Honors push', 'cn-ask', n.ext) +
        '<div class="cn-links">' +
        '<button type="button" class="btn" data-c="pop">Pop out on my screen</button>' +
        (C.day ? '<a class="btn" href="' + ROOT + 'teacher/run-of-show.html#day' + C.day + '" target="_blank" rel="noopener">Day ' + C.day + ' plan</a>' : '') +
        (C.primer ? '<a class="btn" href="' + ROOT + 'teacher/primers.html#ch' + C.primer + '" target="_blank" rel="noopener">Chapter primer</a>' : '') +
        (C.key ? '<a class="btn" href="' + ROOT + 'teacher/keys.html" target="_blank" rel="noopener">Answer key</a>' : '') +
        '</div>' +
        '<label class="cn-q"><span class="cn-lbl">My note on this ' + (deck ? 'slide' : 'page') + '</span><textarea data-c="q" placeholder="What worked? What would you change next time? It saves on this device and collects in your Notebook.">' + esc(q ? q.text : '') + '</textarea></label>' +
        '<p class="cn-foot">Projecting? Use <b>Pop out on my screen</b> so these notes stay off the projector. Press <kbd>C</kbd> to show or hide. Students never see this panel: it is encrypted and opens only on a device where the master key was entered.</p>' +
        '</div>';
    }
    function open(on) {
      dr.hidden = !on; tab.setAttribute('aria-expanded', on ? 'true' : 'false'); document.documentElement.classList.toggle('coach-open', on);
      if (on) render();
    }
    function post() { if (bc) try { bc.postMessage({ page: C.page, slide: cur }); } catch (e) {} st('sds_u4_coach_now', JSON.stringify({ page: C.page, slide: cur, at: Date.now() })); }
    tab.addEventListener('click', function () { open(dr.hidden); });
    dr.addEventListener('click', function (e) {
      var b = e.target.closest('[data-c]'); if (!b) return;
      if (b.dataset.c === 'close') open(false);
      if (b.dataset.c === 'pop') { window.open(ROOT + 'teacher/coach-view.html#' + encodeURIComponent(C.page) + '|' + cur, 'sds-u4-coach-view', 'width=560,height=820'); setTimeout(post, 900); }
    });
    dr.addEventListener('input', function (e) {
      if (e.target.dataset.c !== 'q') return;
      var all = loadQ(), k = qKey();
      if (e.target.value.trim()) all[k] = { text: e.target.value, page: C.page, pageTitle: C.title, slide: deck ? cur + 1 : null, slideTitle: deck ? (current() || {}).title : null, at: new Date().toISOString() };
      else delete all[k];
      st(KQ, JSON.stringify(all));
    });
    document.addEventListener('sds:slide', function (e) { cur = +(e.detail || 0); if (!dr.hidden) render(); post(); });
    document.addEventListener('keydown', function (e) {
      var a = document.activeElement;
      if ((e.key === 'c' || e.key === 'C') && !e.metaKey && !e.ctrlKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && !a.isContentEditable) open(dr.hidden);
      if (e.key === 'Escape' && !dr.hidden) open(false);
    });
    document.addEventListener('mousedown', function (e) { if (!dr.hidden && !dr.contains(e.target) && !tab.contains(e.target)) open(false); });
    post();
  }
})();
