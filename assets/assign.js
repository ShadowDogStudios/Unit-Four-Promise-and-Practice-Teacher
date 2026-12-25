/* Promise & Practice hub shell — assignment self-checks and self-grading. © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var form = document.querySelector('form[data-work]');
  function clearMarks(part) {
    part.querySelectorAll('.mark').forEach(function (m) { m.textContent = ''; m.className = 'mark'; });
    part.querySelectorAll('.opt').forEach(function (o) { o.classList.remove('right', 'wrong'); });
    part.querySelectorAll('.why').forEach(function (w) { w.hidden = true; });
    part.querySelectorAll('.year').forEach(function (y) { y.textContent = ''; });
    var s = part.querySelector('.score'); if (s) s.textContent = '';
  }
  /* ---------- practice pages (study guide): check one part at a time, as often as you like ---------- */
  function check(part) {
    clearMarks(part);
    var right = 0, total = 0, blank = 0;
    part.querySelectorAll('.sort-row').forEach(function (row) {
      var sel = row.querySelector('select'); if (!sel) return;
      total++;
      var m = row.querySelector('.mark');
      if (sel.value === '') { blank++; m.textContent = 'Not answered'; m.className = 'mark no'; return; }
      var ok = sel.value === row.dataset.answer;
      if (ok) right++;
      m.textContent = ok ? '✓ Correct' : '✗ Try again'; m.className = 'mark ' + (ok ? 'ok' : 'no');
      var y = row.querySelector('.year'); if (y && row.dataset.year && ok) y.textContent = row.dataset.year;
      if (row.dataset.src && ok) { var c = row.querySelector('.src-hide'); if (c) c.textContent = row.dataset.src; }
    });
    part.querySelectorAll('fieldset.mc').forEach(function (fs) {
      total++;
      var pick = fs.querySelector('input:checked');
      if (!pick) { blank++; return; }
      var ok = pick.value === fs.dataset.answer; if (ok) right++;
      pick.closest('.opt').classList.add(ok ? 'right' : 'wrong');
      if (ok) fs.querySelector('.why').hidden = false;
    });
    var s = part.querySelector('.score');
    if (s) s.textContent = right + ' of ' + total + ' correct' + (blank ? ' · ' + blank + ' not answered' : '') + (right === total ? ' — nice work!' : '');
  }
  document.querySelectorAll('[data-check]').forEach(function (b) {
    b.addEventListener('click', function () { check(b.closest('.part')); });
  });
  if (!form) return;
  if (!form.hasAttribute('data-graded')) { form.addEventListener('restored', function () { document.querySelectorAll('.part').forEach(clearMarks); }); return; }

  /* ---------- graded assignments: two tries, best score counts, result code for Google Classroom ---------- */
  var SALT = 'sds-u4-quiz|', TRIES = 2;
  var KEY = 'sds_u4_asg_' + form.getAttribute('data-work'), prefix = form.getAttribute('data-code');
  var box = form.querySelector('[data-result]'), btn = form.querySelector('[data-grade]'), pbtn = form.querySelector('[data-results-print]'), msg = form.querySelector('[data-grade-msg]');
  var slip = form.querySelector('[data-slip]');
  var nameEl = form.querySelector('[name=name]'), perEl = form.querySelector('[name=period]');
  function load() { try { return JSON.parse(SDS.store(KEY) || '{}'); } catch (e) { return {}; } }
  var st = load(); st.attempts = st.attempts || [];
  function save() { SDS.store(KEY, JSON.stringify(st)); }
  async function sha(s) { var b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join(''); }
  async function makeCode(period, score, total, name) {
    var core = prefix + '-P' + period + '-' + score + '/' + total;
    return core + '-' + (await sha(SALT + String(name || '').toLowerCase().replace(/[^a-z]/g, '') + '|' + core)).slice(0, 4).toUpperCase();
  }
  function fields() { return Array.prototype.slice.call(form.querySelectorAll('[name]')); }
  function snap() { var o = {}; fields().forEach(function (f) { if (f.type === 'radio') { if (f.checked) o[f.name] = f.value; } else if (f.type === 'checkbox') o[f.name] = f.checked; else o[f.name] = f.value; }); return o; }
  function put(o) { fields().forEach(function (f) { if (f.type === 'radio') f.checked = o[f.name] === f.value; else if (f.type === 'checkbox') f.checked = !!o[f.name]; else if (f.name in o) f.value = o[f.name]; }); }
  function setMark(m, state, pts) {
    if (!m) return;
    m.textContent = state === 'ok' ? '✓ Right' : state === 'blank' ? 'Not answered' : state === 'part' ? '◐ ' + pts + ' — not yet' : '✗ Not yet';
    m.className = 'mark ' + (state === 'ok' ? 'ok' : 'no');
  }
  /* one fieldset where exactly N boxes may be ticked */
  function limit(el, n) {
    el.addEventListener('change', function (e) {
      var t = e.target; if (t.type !== 'checkbox' || !t.checked) return;
      if (el.querySelectorAll('input[type=checkbox]:checked').length > n) { t.checked = false; t.dispatchEvent(new Event('input', { bubbles: true })); }
    });
  }
  form.querySelectorAll('fieldset.pick').forEach(function (fs) { limit(fs, +fs.dataset.n); });
  form.querySelectorAll('.bstep[data-n]').forEach(function (s) { if (+s.dataset.n > 1) limit(s, +s.dataset.n); });
  /* the paragraph a student has built so far */
  function para(b) {
    var out = [], c = b.querySelector('[data-step=claim] input:checked');
    if (c) out.push(c.closest('.opt').querySelector('span').textContent.trim());
    b.querySelectorAll('.bstep[data-n]').forEach(function (s) {
      var picks = s.querySelectorAll('input:checked'); if (!picks.length) return;
      var lead = s.dataset.lead || '';
      picks.forEach(function (p, i) { out.push((i === 0 && lead ? lead + ' ' : '') + p.closest('.opt').querySelector('span').textContent.trim()); });
    });
    var p = b.querySelector('[data-para]');
    p.textContent = out.length ? out.join(' ') : 'Make your choices above. Your paragraph will build here.'; p.classList.toggle('empty', !out.length);
  }
  form.querySelectorAll('[data-build]').forEach(function (b) { b.addEventListener('change', function () { para(b); }); });
  function paras() { form.querySelectorAll('[data-build]').forEach(para); }

  /* grade(show): returns {score,total}; marks each item when show is true; reveal adds the explanations */
  function grade(show, reveal) {
    var score = 0, total = 0;
    if (show) clearMarks(form);
    form.querySelectorAll('.sort-row').forEach(function (row) {
      var sel = row.querySelector('select'); if (!sel) return; total++;
      var ok = sel.value === row.dataset.answer; if (ok) score++;
      if (!show) return;
      setMark(row.querySelector('.mark'), sel.value === '' ? 'blank' : ok ? 'ok' : 'no');
      var y = row.querySelector('.year'); if (y && row.dataset.year && (ok || reveal)) y.textContent = row.dataset.year;
    });
    form.querySelectorAll('fieldset.mc').forEach(function (fs) {
      total++; var pick = fs.querySelector('input:checked'), ok = !!pick && pick.value === fs.dataset.answer; if (ok) score++;
      if (!show) return;
      setMark(fs.querySelector('.mark'), !pick ? 'blank' : ok ? 'ok' : 'no');
      if (pick) pick.closest('.opt').classList.add(ok ? 'right' : 'wrong');
      if (ok || reveal) { var w = fs.querySelector('.why'); if (w && w.textContent.trim()) w.hidden = false; }
    });
    form.querySelectorAll('fieldset.pick').forEach(function (fs) {
      var n = +fs.dataset.n, ans = fs.dataset.answer.split(','), got = 0, picks = fs.querySelectorAll('input:checked'); total += n;
      picks.forEach(function (p) { var ok = ans.indexOf(p.value) >= 0; if (ok) got++; if (show) p.closest('.opt').classList.add(ok ? 'right' : 'wrong'); });
      score += got;
      if (show) setMark(fs.querySelector('.mark'), !picks.length ? 'blank' : got === n ? 'ok' : got ? 'part' : 'no', got + ' of ' + n);
    });
    form.querySelectorAll('[data-build]').forEach(function (b) {
      var cs = b.querySelector('[data-step=claim]'), c = cs.querySelector('input:checked'); total++;
      if (c) score++;
      if (show) setMark(cs.querySelector('.mark'), c ? 'ok' : 'blank');
      b.querySelectorAll('.bstep[data-n]').forEach(function (s) {
        var n = +s.dataset.n, picks = Array.prototype.slice.call(s.querySelectorAll('input:checked')), got = 0, sides = {}; total += n;
        picks.forEach(function (p) {
          var ok = !!c && p.dataset.fits.split(',').indexOf(c.value) >= 0;
          if (ok && c.dataset.mix && n > 1) { if (sides[p.dataset.side]) ok = false; else sides[p.dataset.side] = 1; }
          if (ok) got++;
          if (show) p.closest('.opt').classList.add(ok ? 'right' : 'wrong');
        });
        score += got;
        if (show) setMark(s.querySelector('.mark'), !picks.length ? 'blank' : got === n ? 'ok' : got ? 'part' : 'no', got + ' of ' + n);
      });
    });
    return { score: score, total: total };
  }
  function best() { return st.attempts.reduce(function (b, x) { return !b || x.score > b.score ? x : b; }, null); }
  function lock(on) { form.classList.toggle('asg-done', on); form.querySelectorAll('.part input, .part select, .part textarea').forEach(function (i) { i.disabled = on; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function show() {
    var n = st.attempts.length, b = best();
    btn.hidden = n >= TRIES; btn.textContent = 'Check my work (try ' + Math.min(n + 1, TRIES) + ' of ' + TRIES + ')';
    pbtn.hidden = !n; box.hidden = !n; if (slip) slip.hidden = !n; if (!n) return;
    if (slip) slip.innerHTML = '<b>Result: ' + b.score + ' of ' + b.total + '</b> · ' + esc(b.name) + ' · Period ' + esc(b.period) + ' · ' + new Date(b.at).toLocaleDateString() + ' · Code <code>' + esc(b.code) + '</code>' + (n > 1 ? ' · best of ' + n + ' tries' : ' · try 1');
    box.innerHTML = '<div class="ti-score"><span class="kicker">Your score' + (n > 1 ? ' (best of ' + n + ' tries)' : '') + '</span><div class="big">' + b.score + ' of ' + b.total + '</div></div>' +
      '<div class="ti-meta"><p><b>' + esc(form.getAttribute('data-title')) + '</b></p><p>Name: <b>' + esc(b.name) + '</b> · Period: <b>' + esc(b.period) + '</b></p>' +
      '<p>Result code: <code>' + esc(b.code) + '</code></p>' +
      st.attempts.map(function (x, i) { return '<p class="credit">Try ' + (i + 1) + ': ' + x.score + ' of ' + x.total + ' · ' + new Date(x.at).toLocaleString() + '</p>'; }).join('') +
      '<p class="no-print">' + (n < TRIES ? '<strong>You have one more try.</strong> Fix the answers marked Not yet, then check again. Or keep this score and save your results.' : 'You have used both tries. The answers are shown above. Save your results and turn them in.') + '</p></div>';
  }
  btn.addEventListener('click', async function () {
    if (st.attempts.length >= TRIES) return;
    if (!nameEl.value.trim() || !perEl.value) { msg.textContent = 'Type your name and choose your period at the top first.'; nameEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); nameEl.focus(); return; }
    msg.textContent = '';
    var last = st.attempts.length + 1 >= TRIES;
    if (last && !confirm('Check your work now? This is your last try.')) return;
    var g = grade(true, last);
    var code = await makeCode(perEl.value, g.score, g.total, nameEl.value);
    st.attempts.push({ score: g.score, total: g.total, code: code, name: nameEl.value.trim(), period: perEl.value, at: new Date().toISOString(), answers: snap() });
    save(); if (last) lock(true); show(); box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  pbtn.addEventListener('click', function () { window.print(); });
  var tr = form.querySelector('[data-teacher-reset]');
  if (tr) tr.onclick = async function () { var k = prompt('Teacher master key:'); if (!k) return; if (await SDS.isMaster(k)) { SDS.store(KEY, null); location.reload(); } else alert('That is not the master key.'); };
  form.addEventListener('restored', function () {
    if (st.attempts.length >= TRIES) { put(st.attempts[st.attempts.length - 1].answers); grade(true, true); } else clearMarks(form);
    paras();
  });
  /* on load: a finished assignment shows its last try, marked and locked; an unfinished one shows no marks (no free checks) */
  if (st.attempts.length >= TRIES) { put(st.attempts[st.attempts.length - 1].answers); grade(true, true); lock(true); }
  paras(); show();
})();
