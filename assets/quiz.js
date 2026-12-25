/* Promise & Practice hub shell — quiz engine. One attempt + one retake, result code for Classroom.
   © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var SALT = 'sds-u4-quiz|'; var ES = !!(window.SDSI18N && SDSI18N.lang === 'es'); var ML = !!(window.SDSI18N && SDSI18N.lang === 'ml'); var ES = !!(window.SDSI18N && SDSI18N.lang === 'es');
  async function sha(s) {
    var b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join('');
  }
  function normName(n) { return String(n || '').toLowerCase().replace(/[^a-z]/g, ''); }
  async function makeCode(prefix, period, score, total, name, miss) {
    var core = prefix + '-P' + period + '-' + score + '/' + total + (miss ? '-Q' + String(miss).toUpperCase() : '');
    var chk = (await sha(SALT + normName(name) + '|' + core)).slice(0, 4).toUpperCase();
    return core + '-' + chk;
  }
  async function verify(name, code) {
    var m = String(code || '').trim().toUpperCase().match(/^([A-Z]+)-P(\d+)-(\d+)\/(\d+)(?:-Q([0-9A-F]+))?-([0-9A-F]{4})$/);
    if (!m) return 'That does not look like a result code.';
    var good = await makeCode(m[1], m[2], m[3], m[4], name, m[5]);
    return good === code.trim().toUpperCase() ? '✓ Valid: ' + m[3] + ' of ' + m[4] + ', period ' + m[2] + '.' : '✗ Does not match this name. Check the spelling of the name, or the code may have been changed.';
  }
  // Missed questions ride in the code as hex: digit d covers questions 4d+1..4d+4 (bit b = question 4d+b+1).
  function parse(code) {
    var m = String(code || '').trim().toUpperCase().match(/^([A-Z]+)-P(\d+)-(\d+)\/(\d+)(?:-Q([0-9A-F]+))?-([0-9A-F]{4})$/);
    if (!m) return null;
    var r = { prefix: m[1], period: m[2], score: +m[3], total: +m[4], missed: null };
    if (m[5]) { r.missed = []; for (var d = 0; d < m[5].length; d++) { var v = parseInt(m[5][d], 16); for (var b = 0; b < 4; b++) if (v & (1 << b)) r.missed.push(d * 4 + b); } }
    return r;
  }
  async function check(name, code) { var c = String(code || '').trim().toUpperCase(), p = parse(c); if (!p) return false; var q = c.match(/-Q([0-9A-F]+)-/); return (await makeCode(p.prefix, p.period, p.score, p.total, name, q ? q[1] : '')) === c; }
  window.SDSQuiz = { verify: verify, parse: parse, check: check };

  var root = document.querySelector('.quiz[data-quiz]'); if (!root) return;
  var slug = root.dataset.quiz, prefix = root.dataset.code, total = +root.dataset.total;
  var KEY = 'sds_u4_quiz_' + slug;
  var form = root.querySelector('.quiz-form'), status = root.querySelector('.quiz-status');
  var nameEl = document.getElementById('qz-name'), perEl = document.getElementById('qz-period');
  function load() { try { return JSON.parse(SDS.store(KEY) || '{}'); } catch (e) { return {}; } }
  function save(st) { SDS.store(KEY, JSON.stringify(st)); }
  var st = load(); st.attempts = st.attempts || []; st.draft = st.draft || {};

  function answers() { var o = {}; form.querySelectorAll('input[type=radio]:checked').forEach(function (r) { o[r.name] = r.value; }); return o; }
  function applyAnswers(a) { form.querySelectorAll('input[type=radio]').forEach(function (r) { r.checked = a[r.name] === r.value; }); }
  function countAnswered() { var n = Object.keys(answers()).length; root.querySelector('.answered').textContent = n + (ML ? ' / ' : ES ? ' de ' : ' of ') + total + (ML ? ' ഉത്തരം നൽകി' : ES ? ' respondidas' : ' answered'); return n; }
  function clearMarks() { form.querySelectorAll('.opt').forEach(function (o) { o.classList.remove('right', 'wrong'); }); form.querySelectorAll('.why').forEach(function (w) { w.hidden = true; }); }
  function mark(a) {
    var score = 0;
    form.querySelectorAll('.qq').forEach(function (fs, i) {
      var ans = fs.dataset.answer, pick = a['q' + i];
      fs.querySelectorAll('.opt').forEach(function (o) {
        var v = o.querySelector('input').value;
        if (v === ans) o.classList.add('right'); else if (v === pick) o.classList.add('wrong');
      });
      fs.querySelector('.why').hidden = false;
      if (pick === ans) score++;
    });
    return score;
  }
  function lockForm(on) { form.classList.toggle('quiz-done', on); form.querySelectorAll('input').forEach(function (i) { i.disabled = on; }); var sb = form.querySelector('[type=submit]'); if (sb) sb.hidden = on; }
  function best() { return st.attempts.reduce(function (b, x) { return !b || x.score > b.score ? x : b; }, null); }
  function showStatus() {
    if (!st.attempts.length) { status.hidden = true; return; }
    var b = best(), left = 2 - st.attempts.length;
    status.hidden = false;
    status.innerHTML = '<span class="kicker">' + (ML ? 'നിങ്ങളുടെ ഫലം' : ES ? 'Tu resultado' : 'Your result') + (st.attempts.length > 1 ? (ML ? ' (2 ശ്രമങ്ങളിൽ മികച്ചത്)' : ES ? ' (el mejor de 2 intentos)' : ' (best of 2 tries)') : '') + '<\/span>' +
      '<div class="big">' + b.score + (ML ? ' / ' : ES ? ' de ' : ' of ') + total + '<\/div>' +
      (ML ? '<p>ഈ ഫല കോഡ് ഗൂഗിൾ ക്ലാസ്റൂമിലേക്ക് പകർത്തുക:<\/p><code>' : ES ? '<p>Copia este código de resultado en Google Classroom:<\/p><code>' : '<p>Copy this result code into Google Classroom:<\/p><code>') + b.code + '<\/code>' +
      st.attempts.map(function (x, i) { return '<p class="credit">' + (ML ? 'ശ്രമം ' : ES ? 'Intento ' : 'Try ') + (i + 1) + ': ' + x.score + (ML ? ' / ' : ES ? ' de ' : ' of ') + total + ' · ' + new Date(x.at).toLocaleString() + ' · ' + x.code + '<\/p>'; }).join('') +
      (left > 0 ? (ML ? '<p><strong>നിങ്ങൾക്ക് ഒരു രണ്ടാം ശ്രമം കൂടിയുണ്ട്.<\/strong> ആദ്യം താഴെയുള്ള ഉത്തരങ്ങൾ പരിശോധിക്കുക. നിങ്ങളുടെ മികച്ച സ്കോറാണ് കണക്കാക്കുക.<\/p><div><button type="button" class="btn primary" data-retake>എന്റെ രണ്ടാം ശ്രമം തുടങ്ങുക<\/button><\/div>' : ES ? '<p><strong>Tienes un segundo intento.<\/strong> Primero revisa las respuestas de abajo. Cuenta tu mejor puntaje.<\/p><div><button type="button" class="btn primary" data-retake>Empezar mi segundo intento<\/button><\/div>' : '<p><strong>You have one retake.<\/strong> Review the answers below first. Your best score counts.<\/p><div><button type="button" class="btn primary" data-retake>Start my retake<\/button><\/div>') :
        (ML ? '<p>നിങ്ങൾ ആദ്യ ശ്രമവും രണ്ടാം ശ്രമവും ഉപയോഗിച്ചു. താഴെയുള്ള ഉത്തരങ്ങൾ പരിശോധിക്കുക.<\/p>' : ES ? '<p>Ya usaste tu intento y tu segundo intento. Revisa las respuestas de abajo.<\/p>' : '<p>You have used your try and your retake. Review the answers below.<\/p>'));
    var rb = status.querySelector('[data-retake]');
    if (rb) rb.onclick = function () {
      if (!confirm(ML ? 'രണ്ടാം ശ്രമം തുടങ്ങണോ? ഇത് നിങ്ങളുടെ അവസാന അവസരമാണ്.' : ES ? '¿Empezar tu segundo intento? Es tu última oportunidad.' : 'Start your retake? This is your last try.')) return;
      st.draft = {}; save(st); clearMarks(); applyAnswers({}); lockForm(false); countAnswered();
      status.hidden = true; form.scrollIntoView({ behavior: 'smooth' });
      st.retaking = true; save(st);
    };
  }

  if (st.name) nameEl.value = st.name; if (st.period) perEl.value = st.period;
  nameEl.addEventListener('input', function () { st.name = nameEl.value; save(st); });
  perEl.addEventListener('change', function () { st.period = perEl.value; save(st); });

  if (st.attempts.length && !st.retaking) {
    var last = st.attempts[st.attempts.length - 1];
    applyAnswers(last.answers); mark(last.answers); lockForm(true);
  } else applyAnswers(st.draft);
  showStatus(); countAnswered();

  form.addEventListener('change', function () { st.draft = answers(); save(st); countAnswered(); });
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (st.attempts.length >= 2) return;
    if (!nameEl.value.trim() || !perEl.value) { alert(ML ? 'ആദ്യം മുകളിൽ നിങ്ങളുടെ പേര് ടൈപ്പ് ചെയ്ത് പീരിയഡ് തിരഞ്ഞെടുക്കുക.' : ES ? 'Primero escribe tu nombre y elige tu periodo arriba.' : 'Type your name and choose your period at the top first.'); nameEl.focus(); return; }
    var n = countAnswered();
    if (n < total && !confirm(ML ? 'നിങ്ങൾ ' + total + ' ചോദ്യങ്ങളിൽ ' + n + ' എണ്ണത്തിന് ഉത്തരം നൽകി. എന്നാലും സമർപ്പിക്കണോ?' : ES ? 'Respondiste ' + n + ' de ' + total + ' preguntas. ¿Entregar de todos modos?' : 'You answered ' + n + ' of ' + total + ' questions. Submit anyway?')) return;
    var a = answers(); clearMarks(); var score = mark(a);
    var qs = form.querySelectorAll('.qq'), miss = '';
    for (var d = 0; d < Math.ceil(qs.length / 4); d++) { var v = 0; for (var b = 0; b < 4; b++) { var qi = d * 4 + b; if (qi < qs.length && a['q' + qi] !== qs[qi].dataset.answer) v |= 1 << b; } miss += v.toString(16).toUpperCase(); }
    var code = await makeCode(prefix, perEl.value, score, total, nameEl.value, miss);
    st.attempts.push({ score: score, code: code, at: new Date().toISOString(), answers: a });
    st.draft = {}; st.retaking = false; save(st);
    lockForm(true); showStatus(); status.scrollIntoView({ behavior: 'smooth' });
  });
  var tr = root.querySelector('[data-teacher-reset]');
  if (tr) tr.onclick = async function () {
    var k = prompt('Teacher master key:'); if (!k) return;
    if (await SDS.isMaster(k)) { SDS.store(KEY, null); location.reload(); } else alert('That is not the master key.');
  };
})();
