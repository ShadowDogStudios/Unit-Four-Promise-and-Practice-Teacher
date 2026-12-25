/* © 2026 ShadowDog Digital Studios. All Rights Reserved. */
(function(){var cur=null;function fmt(s){s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
document.querySelectorAll('.ply').forEach(function(p){var a=new Audio();a.preload='none';var b=p.querySelector('.ply-btn'),r=p.querySelector('.ply-bar'),t=p.querySelector('.ply-time'),drag=false;
b.addEventListener('click',function(){if(!a.src)a.src=p.getAttribute('data-src');if(a.paused){if(cur&&cur!==a)cur.pause();cur=a;a.play()}else a.pause()});
a.addEventListener('play',function(){p.classList.add('on')});a.addEventListener('pause',function(){p.classList.remove('on')});
a.addEventListener('timeupdate',function(){if(!drag&&a.duration)r.value=Math.round(a.currentTime/a.duration*1000);t.textContent=fmt(a.currentTime)+(a.duration?' / '+fmt(a.duration):'')});
r.addEventListener('input',function(){drag=true});r.addEventListener('change',function(){drag=false;if(!a.src)a.src=p.getAttribute('data-src');var go=function(){a.currentTime=r.value/1000*a.duration};if(a.duration)go();else a.addEventListener('loadedmetadata',go,{once:true})})})})();