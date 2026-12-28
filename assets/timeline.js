/* Unit 4 timeline: filters and the date line. © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function(){var th='All',il=false,Q=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))},ev=Q('.ev'),dots=Q('.tw-line a'),ticks=Q('.tw-line i');
function es(){return (document.documentElement.getAttribute('data-lang')||document.documentElement.lang)==='es'}
function names(){dots.forEach(function(d,i){var t=d.dataset.y+': '+ev[i].querySelector('h3').textContent;d.title=t;d.setAttribute('aria-label',t)})}
function apply(){names();var n=0;ev.forEach(function(e,k){var ok=(th==='All'||e.dataset.th.split(' ').indexOf(th)>=0)&&(!il||e.dataset.il==='1');e.hidden=!ok;dots[k].classList.toggle('off',!ok);dots[k].tabIndex=ok?0:-1;if(ok)n++});Q('.tw-y').forEach(function(y){y.hidden=!y.querySelector('.ev:not([hidden])')});var g=document.querySelector('.tw-gap');if(g)g.hidden=th!=='All'||il;document.querySelector('.count').textContent=n+(es()?' eventos':' events');see()}
Q('[data-th-f]').forEach(function(b){b.onclick=function(){th=b.dataset.thF;Q('[data-th-f]').forEach(function(x){x.classList.toggle('dark',x===b);x.setAttribute('aria-pressed',x===b)});apply()}});
var ib=document.querySelector('[data-il-f]');ib.onclick=function(){il=!il;ib.setAttribute('aria-pressed',il);ib.classList.toggle('on',il);apply()};
/* light the event being read */
var w=0;function see(){w=0;var k=-1;ev.forEach(function(e,i){if(!e.hidden&&e.getBoundingClientRect().top<innerHeight*.45)k=i});dots.forEach(function(d,i){d.classList.toggle('cur',i===k)});var y=k<0?'':ev[k].closest('.tw-y').id.slice(1);ticks.forEach(function(t){t.classList.toggle('cur',t.textContent===y)})}
addEventListener('scroll',function(){if(!w)w=requestAnimationFrame(see)},{passive:true});new MutationObserver(function(){setTimeout(apply,0)}).observe(document.documentElement,{attributes:true,attributeFilter:['data-lang','lang']});addEventListener('load',function(){setTimeout(apply,50)});apply()})();
