(function(){
var D=window.SDS_EXHIBIT,KEY=D.key,root=document.getElementById('exh');if(!root)return;
var syn=window.speechSynthesis,voice=null,i=-1,playing=false,timer=null,narrate=true,utt=null;
function $(s){return root.querySelector(s)}
function seen(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
function mark(){try{localStorage.setItem(KEY,'1')}catch(e){}}
function pickVoice(){if(!syn)return;var vs=syn.getVoices();if(!vs.length)return;
 var pref=['Google US English','Samantha','Microsoft Aria','Microsoft Jenny','Microsoft Guy','Alex','Daniel'];
 for(var p=0;p<pref.length;p++)for(var k=0;k<vs.length;k++)if(vs[k].name.indexOf(pref[p])===0){voice=vs[k];return}
 for(k=0;k<vs.length;k++)if(/^en[-_]US/i.test(vs[k].lang)){voice=vs[k];return}
 for(k=0;k<vs.length;k++)if(/^en/i.test(vs[k].lang)){voice=vs[k];return}}
if(syn){pickVoice();if(syn.onvoiceschanged!==undefined)syn.onvoiceschanged=pickVoice}
var slides=root.querySelectorAll('.ex-slide'),dots=$('.ex-dots'),cap=$('.ex-cap'),ttl=$('h2'),lab=$('.ex-main .ex-label'),cred=$('.ex-credit'),end=$('.ex-end'),pp=$('[data-ex=pause]');
dots.innerHTML=D.stops.map(function(){return '<i></i>'}).join('');
function words(t){return t.split(/(\s+)/).map(function(w){return /\s/.test(w)?w:'<span class="w todo">'+w+'</span>'}).join('')}
function show(n){i=n;var s=D.stops[n];
 slides.forEach(function(el,k){el.classList.toggle('on',k===n)});
 lab.innerHTML=s.label;ttl.innerHTML=s.title;cap.innerHTML=words(s.say);cred.textContent=s.credit+(D.bgCredit?' · Music: '+D.bgCredit:'');
 dots.querySelectorAll('i').forEach(function(d,k){d.className=k<n?'done':(k===n?'now':'');});
 var est=Math.max(5,s.say.split(/\s+/).length/2.55);dots.children[n].style.setProperty('--d',est+'s');
 end.hidden=n!==D.stops.length-1;
 fit();
 speak(s.say,est)}
/* a whole picture fills the space above the words, however many lines they take */
function fit(){root.style.setProperty('--ex-top',$('.ex-main').offsetTop+'px')}
window.addEventListener('resize',fit);
function next(){clearTimeout(timer);if(i<D.stops.length-1)show(i+1);else{playing=false;pp.textContent='Replay';if(bg)fadeTo(0,6000,function(){bg.pause()})}}
function lightAll(){cap.querySelectorAll('.w').forEach(function(w){w.className='w said'})}
var aud=null;
function clip(n){return D.audio?D.audio.replace('NN',('0'+(n+1)).slice(-2)):null}
function speak(text,est){clearTimeout(timer);if(syn)syn.cancel();if(aud){aud.__dead=true;aud.pause();aud=null}
 if(narrate&&playing&&clip(i)&&!D.noClip){var a=new Audio(clip(i)),ws=cap.querySelectorAll('.w'),n=i;aud=a;
  var T=D.stops[n].t;
  function light(){if(a.__dead||!a.duration)return;var j,c=a.currentTime+.05,k=Math.floor(a.currentTime/a.duration*ws.length*1.04);
   for(j=0;j<ws.length;j++){var on=(T?T[j]<=c:j<=k)?'w said':'w todo';if(ws[j].className!==on)ws[j].className=on}}
  function tick(){if(a.__dead||a.ended)return;light();requestAnimationFrame(tick)}
  a.addEventListener('timeupdate',light);
  a.addEventListener('loadedmetadata',function(){if(!a.__dead)dots.children[n].style.setProperty('--d',a.duration+'s')});
  a.addEventListener('playing',function(){requestAnimationFrame(tick)},{once:true});
  a.addEventListener('playing',function(){if(!a.__dead)duck(true)});
  a.addEventListener('ended',function(){if(a.__dead)return;duck(false);lightAll();if(playing)timer=setTimeout(next,900)});
  a.addEventListener('error',function(){if(a.__dead)return;D.noClip=true;aud=null;speak(text,est)});
  a.play().catch(function(){if(a.__dead)return;D.noClip=true;aud=null;speak(text,est)});return}
 if(!narrate||!syn||!playing){lightAll();if(playing)timer=setTimeout(next,est*1000+900);return}
 var ws=cap.querySelectorAll('.w'),pos=[],c=0;text.split(/(\s+)/).forEach(function(w){if(!/\s/.test(w)&&w){pos.push(c)}c+=w.length});
 utt=new SpeechSynthesisUtterance(text);if(voice)utt.voice=voice;utt.lang=voice?voice.lang:'en-US';utt.rate=0.95;utt.pitch=1;
 var gotB=false,began=false;utt.onstart=function(){began=true;duck(true)};
 setTimeout(function(){if(!began&&!utt.__dead&&playing){utt.__dead=true;syn.cancel();lightAll();timer=setTimeout(next,est*1000)}},3000);
 utt.onboundary=function(e){if(e.name&&e.name!=='word')return;gotB=true;for(var k=0;k<pos.length;k++){ws[k].className='w '+(pos[k]<=e.charIndex?'said':'todo')}};
 utt.onend=function(){if(utt.__dead)return;duck(false);lightAll();if(playing)timer=setTimeout(next,900)};
 utt.onerror=function(){if(utt.__dead)return;lightAll();if(playing)timer=setTimeout(next,est*1000)};
 setTimeout(function(){if(!gotB)lightAll()},1500);
 /* Chrome stops long utterances after ~15s unless nudged */
 var keep=setInterval(function(){if(!syn.speaking){clearInterval(keep);return}syn.pause();syn.resume()},10000);
 syn.speak(utt)}
var bg=null,bgOn=true,BGV=0.2,DUCK=0.07,fadeT=null;
function duck(on){if(bg&&bgOn&&!bg.paused)fadeTo(on?DUCK:BGV,on?500:1400)}
function fadeTo(v,ms,done){if(!bg)return;clearInterval(fadeT);var s0=bg.volume,t0=Date.now();fadeT=setInterval(function(){var k=Math.min(1,(Date.now()-t0)/ms);bg.volume=Math.max(0,Math.min(1,s0+(v-s0)*k));if(k>=1){clearInterval(fadeT);if(done)done()}},50)}
function bgPlay(){if(!D.bg||!bgOn)return;if(!bg){bg=new Audio(D.bg);bg.loop=true;bg.volume=0}bg.play().then(function(){fadeTo((aud&&!aud.paused)||(syn&&syn.speaking)?DUCK:BGV,2500)}).catch(function(){})}
function bgStop(){if(bg)fadeTo(0,1500,function(){bg.pause()})}
function stopSpeech(){if(aud){aud.__dead=true;aud.pause();aud=null}if(utt)utt.__dead=true;if(syn)syn.cancel();clearTimeout(timer)}
function start(withVoice){if(root.hidden)open();narrate=withVoice;playing=true;bgPlay();$('.ex-door').hidden=true;pp.textContent='Pause';$('[data-ex=voice]').textContent=narrate?'Narration on':'Narration off';show(0);$('[data-ex=pause]').focus()}
function close(){document.documentElement.classList.remove('ex-pre');stopSpeech();bgStop();playing=false;mark();root.hidden=true;document.documentElement.style.overflow='';var h=document.querySelector('.hero h1');if(h){h.setAttribute('tabindex','-1');h.focus()}}
function open(){document.documentElement.classList.remove('ex-pre');root.hidden=false;document.documentElement.style.overflow='hidden';$('.ex-door').hidden=false;stopSpeech();i=-1;
 slides.forEach(function(el,k){el.classList.toggle('on',k===0)});setTimeout(function(){$('[data-ex=enter]').focus()},50);autoStart()}
/* Start talking as soon as the browser allows sound. It does right after a class code is typed. With no click yet, browsers
   refuse; then the first click or key press anywhere on the opening screen starts the tour. */
function atDoor(){return !root.hidden&&!$('.ex-door').hidden}
function autoStart(){if(!clip(0))return;var t=new Audio(clip(0));t.volume=0;t.play().then(function(){t.pause();if(atDoor())start(true)}).catch(function(){})}
$('.ex-door').addEventListener('click',function(e){if(!e.target.closest('[data-ex]'))start(true)});
root.addEventListener('click',function(e){var b=e.target.closest('[data-ex]');if(!b)return;var a=b.getAttribute('data-ex');
 if(a==='enter')start(true);else if(a==='quiet')start(false);else if(a==='skip'||a==='done')close();
 else if(a==='go'){mark();close();location.href=b.getAttribute('data-href')}
 else if(a==='next'){stopSpeech();if(i<D.stops.length-1){playing=true;pp.textContent='Pause';show(i+1)}}
 else if(a==='prev'){stopSpeech();if(i>0){playing=true;pp.textContent='Pause';show(i-1)}}
 else if(a==='pause'){if(pp.textContent==='Replay'){playing=true;pp.textContent='Pause';show(0)}else if(playing){playing=false;stopSpeech();if(bg)bg.pause();lightAll();pp.textContent='Play';dots.children[i].className='now';dots.children[i].style.animationPlayState='paused'}else{playing=true;pp.textContent='Pause';bgPlay();show(i)}}
 else if(a==='music'){bgOn=!bgOn;b.textContent=bgOn?'Music on':'Music off';b.setAttribute('aria-pressed',bgOn);if(bgOn&&playing)bgPlay();else if(bg){bg.pause()}}
 else if(a==='voice'){narrate=!narrate;b.textContent=narrate?'Narration on':'Narration off';if(playing)show(i)}});
document.addEventListener('keydown',function(e){if(root.hidden)return;if(e.key==='Escape')close();else if(atDoor()&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(Tab|Shift|Enter| )$/.test(e.key)){e.preventDefault();start(true)}else if(e.key==='ArrowRight'&&$('.ex-door').hidden)root.querySelector('[data-ex=next]').click();else if(e.key==='ArrowLeft'&&$('.ex-door').hidden)root.querySelector('[data-ex=prev]').click()});
document.querySelectorAll('[data-exhibit-open]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();open()})});
function locked(){return document.documentElement.classList.contains('locked')}
function maybe(){if(!seen()&&!locked()&&root.hidden)open()}
if(locked()){var mo=new MutationObserver(function(){if(!locked()){mo.disconnect();setTimeout(maybe,400)}});mo.observe(document.documentElement,{attributes:true,attributeFilter:['class']})}
else maybe();
if(root.hidden&&!locked())document.documentElement.classList.remove('ex-pre');
})();