/* Promise & Practice hub shell — gallery filters. © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function () {
  'use strict';
  var bs = document.querySelectorAll('.mii-filter [data-f]'), cs = document.querySelectorAll('.mii-card'), ct = document.querySelector('[data-gcount]');
  bs.forEach(function (b) { b.addEventListener('click', function () {
    var f = b.getAttribute('data-f'), n = 0;
    document.dispatchEvent(new Event('sds:slide'));  // stop any reading: the cards are changing
    bs.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    cs.forEach(function (c) { var on = f === 'all' || c.getAttribute('data-tags').split(' ').indexOf(f) >= 0; c.hidden = !on; if (on) n++; });
    ct.textContent = n + ' ' + ct.getAttribute(n === 1 ? 'data-one' : 'data-many');
  }); });
})();
