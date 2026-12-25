/* © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function(){var aud=new Audio();aud.loop=true;var owner=null;
document.querySelectorAll('.flm').forEach(function(c){var v=c.querySelector('video'),s=c.querySelector('[data-snd]');if(!v)return;
c.querySelectorAll('[data-reel]').forEach(function(b){b.addEventListener('click',function(){var play=!v.paused;v.src=b.getAttribute('data-reel');c.querySelectorAll('[data-reel]').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});if(play)v.play()})});
var g=c.querySelector('[data-show]');if(g)g.addEventListener('click',function(){var h=c.querySelector('.hard-gate');h.nextElementSibling.hidden=false;h.remove()});
v.addEventListener('play',function(){document.querySelectorAll('.flm video').forEach(function(o){if(o!==v&&!o.paused)o.pause()});if(s&&s.value){if(owner!==v||aud.getAttribute('data-s')!==s.value){aud.src=s.value;aud.setAttribute('data-s',s.value)}owner=v;aud.play()}});
v.addEventListener('pause',function(){if(owner===v)aud.pause()});v.addEventListener('ended',function(){if(owner===v)aud.pause()});
if(s)s.addEventListener('change',function(){if(owner===v){aud.pause();owner=null}if(!v.paused&&s.value){aud.src=s.value;aud.setAttribute('data-s',s.value);owner=v;aud.play()}})});
var ck=document.getElementById('rr-check');if(ck)ck.addEventListener('click',function(){var n=0,t=0;document.querySelectorAll('[data-rr]').forEach(function(d){t++;var a=d.getAttribute('data-rr'),x=d.querySelector('input:checked'),o=d.querySelector('.rr-fb');
if(!x){o.textContent='Choose an answer first.';o.className='rr-fb';return}var ok=x.value===a;if(ok)n++;o.textContent=(ok?'Yes. ':'Not quite. ')+(a==='1'?'This was reenacted for the camera.':'This is real footage.');o.className='rr-fb '+(ok?'ok':'no')});
document.getElementById('rr-score').textContent=n+' of '+t+' correct'})})();