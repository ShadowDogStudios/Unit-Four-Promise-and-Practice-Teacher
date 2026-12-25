/* Timeline filters (Unit 3). */

(function(){var th='All',il=false;function apply(){var n=0;document.querySelectorAll('.ev').forEach(function(e){var ok=(th==='All'||e.dataset.th.split(' ').indexOf(th)>=0)&&(!il||e.dataset.il==='1');e.hidden=!ok;if(ok)n++});document.querySelector('.count').textContent=n+(document.documentElement.lang==='ml'?' സംഭവങ്ങൾ':' events')}
document.querySelectorAll('[data-th-f]').forEach(function(b){b.onclick=function(){th=b.dataset.thF;document.querySelectorAll('[data-th-f]').forEach(function(x){x.classList.toggle('dark',x===b)});apply()}});
var ib=document.querySelector('[data-il-f]');ib.onclick=function(){il=!il;ib.setAttribute('aria-pressed',il);ib.classList.toggle('on',il);apply()};apply();})();
