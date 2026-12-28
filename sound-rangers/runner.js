/* The runner: the game at station 1 of Sound Rangers, 1918. (c) 2026 ShadowDog Digital Studios. All Rights Reserved.
   A made-up story: this runner, this message and this route never existed, and the page says so.
   The only history stated to students is that runners were a real job in the war. Sources:
     https://www.history.com/news/world-war-i-runners-1917
     https://en.wikipedia.org/wiki/Runner_(messenger)
   The game rules (a short count means stay, a long count means run) are game rules, not history.
   No synthesized audio here: every sound is a recorded file played through sfx()/loopOn() from app.js. */
export function runner(E){
const{L,$,sfx,loopOn,loopOff,good,bad,calm,TEST,S,save,audio}=E;
const box=$('#run'),cv=$('#rcv'),ui=$('#rui'),g=cv.getContext('2d');
const INK='#e9e2cf',AMB='#ffb02e',RUST='#b1442f',SERIF="'Goudy Bookletter',Georgia,serif",SANS='"Source Sans 3",system-ui,"Segoe UI",Roboto,Arial,sans-serif';
const SPEED=17,DARK=.74,hyp=Math.hypot,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),rnd=(a,b)=>a+Math.random()*(b-a);
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const dseg=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy,t=l?cl(((px-ax)*dx+(py-ay)*dy)/l,0,1):0;return hyp(px-ax-dx*t,py-ay-dy*t)};
const near=(x,y,polys,r)=>polys.some(p=>{for(let i=0;i<p.length-1;i++)if(dseg(x,y,p[i][0],p[i][1],p[i+1][0],p[i+1][1])<r)return true;return false});
const NAMES=[['The trenches','Las trincheras'],['No man’s land','Tierra de nadie'],['The town','El pueblo'],['The front line','El frente']];
const fmt=t=>{t=Math.round(t);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
const secs=n=>n===1?L('1 second','1 segundo'):L(n+' seconds',n+' segundos');

/* ---------- state ---------- */
let W=0,H=0,sc=1,dpr=1,layer=null,ph='off',si=0,st=null,T=0,clock=0,misses=0,hint=false,hold=0,tween=null,fx=[],decals=[],sky=null,flash=null,shake=0,cam=0,fade=0,
 act=false,skipped=false,bot=false,ptr=null,msg=null,intro=0,raf=0,last=0,lastStep=false,prog=0,capNow='',banNow='',tNow='';
const keys=new Set,P={x:0,y:0,a:0,w:0,moving:false,crouch:0};

/* ---------- drawing helpers (all in map units: the map is 100 units tall) ---------- */
function wob(q,pts,r,j=.5,close=false){q.beginPath();let first=true;const n=pts.length;for(let i=0;i<(close?n:n-1);i++){const a=pts[i],b=pts[(i+1)%n],k=Math.max(1,Math.round(hyp(b[0]-a[0],b[1]-a[1])/3.5));for(let u=first?0:1;u<=k;u++){const t=u/k,x=a[0]+(b[0]-a[0])*t+(r()-.5)*j,y=a[1]+(b[1]-a[1])*t+(r()-.5)*j;first?q.moveTo(x,y):q.lineTo(x,y);first=false}}if(close)q.closePath()}
function blob(q,x,y,rad,r,j=.22,n=18){q.beginPath();const o=r()*6;for(let i=0;i<=n;i++){const a=i/n*6.2832,k=rad*(1+(Math.sin(a*3+o)*.5+Math.sin(a*5+o*2)*.3+(r()-.5)*.5)*j);i?q.lineTo(x+Math.cos(a)*k,y+Math.sin(a)*k):q.moveTo(x+Math.cos(a)*k,y+Math.sin(a)*k)}q.closePath()}
function ground(q,len,col,r,tint='233,226,207'){q.fillStyle=col;q.fillRect(0,0,len,100);
 q.lineWidth=.14;q.strokeStyle=`rgba(${tint},.05)`;q.beginPath();for(let x=0;x<=len;x+=20){q.moveTo(x,0);q.lineTo(x,100)}for(let y=0;y<=100;y+=20){q.moveTo(0,y);q.lineTo(len,y)}q.stroke();
 q.lineWidth=.22;q.strokeStyle=`rgba(${tint},.075)`;for(let i=0;i<9;i++){const y0=r()*110-5,a=r()*6,b=4+r()*7;q.beginPath();for(let x=-2;x<=len+2;x+=5){const y=y0+Math.sin(x*.027+a)*b+Math.sin(x*.071+a*2)*2.5;x<0?q.moveTo(x,y):q.lineTo(x,y)}q.stroke()}
 q.fillStyle=`rgba(${tint},.09)`;for(let i=0;i<len*5;i++)q.fillRect(r()*len,r()*100,.22,.22);
 q.fillStyle='rgba(0,0,0,.16)';for(let i=0;i<len*.5;i++){blob(q,r()*len,r()*100,.6+r()*1.8,r,.4,9);q.fill()}}
function crater(q,x,y,rad,r){blob(q,x,y,rad,r,.3,14);q.fillStyle='rgba(8,9,7,.55)';q.fill();q.strokeStyle='rgba(233,226,207,.34)';q.lineWidth=.2;q.stroke();q.beginPath();for(let i=0;i<7;i++){const a=2.4+i*.33+r()*.2;q.moveTo(x+Math.cos(a)*rad*.95,y+Math.sin(a)*rad*.95);q.lineTo(x+Math.cos(a)*rad*.55,y+Math.sin(a)*rad*.55)}q.strokeStyle='rgba(233,226,207,.2)';q.stroke()}
function bigCrater(q,x,y,rad,r){blob(q,x,y,rad+1.6,r,.14,26);q.fillStyle='rgba(233,226,207,.08)';q.fill();blob(q,x,y,rad,r,.14,26);q.fillStyle='#100f0b';q.fill();q.strokeStyle='rgba(233,226,207,.8)';q.lineWidth=.42;q.stroke();
 q.strokeStyle='rgba(233,226,207,.38)';q.lineWidth=.24;q.beginPath();for(let i=0;i<34;i++){const a=i/34*6.2832+r()*.1,l=1.6+r()*2.2;q.moveTo(x+Math.cos(a)*(rad-.5),y+Math.sin(a)*(rad-.5));q.lineTo(x+Math.cos(a)*(rad-.5-l),y+Math.sin(a)*(rad-.5-l))}q.stroke();
 blob(q,x+.6,y+.8,rad*.42,r,.25,14);q.fillStyle='#1c262b';q.fill();q.strokeStyle='rgba(190,214,222,.4)';q.lineWidth=.2;q.stroke();
 q.setLineDash([1.3,1.5]);q.strokeStyle='rgba(255,176,46,.6)';q.lineWidth=.36;q.beginPath();q.arc(x,y,rad+2.4,0,6.2832);q.stroke();q.setLineDash([])}
function wire(q,pts,r){q.strokeStyle='rgba(233,226,207,.42)';q.lineWidth=.2;for(let k=0;k<2;k++){wob(q,pts.map(p=>[p[0]+k*.8,p[1]+k*1.2]),r,1.6);q.stroke()}
 q.beginPath();for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],d=hyp(b[0]-a[0],b[1]-a[1]);for(let u=0;u<d;u+=2.2){const x=a[0]+(b[0]-a[0])*u/d+(r()-.5),y=a[1]+(b[1]-a[1])*u/d+(r()-.5)+.5;q.moveTo(x-.55,y-.55);q.lineTo(x+.55,y+.55);q.moveTo(x+.55,y-.55);q.lineTo(x-.55,y+.55)}}q.stroke();
 q.fillStyle='rgba(233,226,207,.6)';for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],d=hyp(b[0]-a[0],b[1]-a[1]);for(let u=0;u<d;u+=9){q.beginPath();q.arc(a[0]+(b[0]-a[0])*u/d,a[1]+(b[1]-a[1])*u/d+.5,.36,0,6.2832);q.fill()}}}
function stump(q,x,y,r){q.strokeStyle='rgba(233,226,207,.45)';q.lineWidth=.22;q.fillStyle='#0f100c';blob(q,x,y,.9+r()*.5,r,.4,8);q.fill();q.stroke();q.beginPath();for(let i=0;i<3;i++){const a=r()*6.28;q.moveTo(x,y);q.lineTo(x+Math.cos(a)*2.2,y+Math.sin(a)*2.2)}q.stroke()}
function rubble(q,x,y,rad,r,n=12){for(let i=0;i<n;i++){const a=r()*6.28,d=Math.sqrt(r())*rad;blob(q,x+Math.cos(a)*d,y+Math.sin(a)*d,.35+r()*.9,r,.5,6);q.fillStyle=r()<.5?'#3d3b33':'#59554a';q.fill();q.strokeStyle='rgba(233,226,207,.4)';q.lineWidth=.14;q.stroke()}}
function trench(q,polys,hw,r){const path=()=>{q.beginPath();for(const p of polys){q.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)q.lineTo(p[i][0],p[i][1])}};q.lineJoin='round';q.lineCap='round';
 path();q.strokeStyle='rgba(6,8,5,.6)';q.lineWidth=2*hw+6;q.stroke();
 path();q.strokeStyle='#857b5d';q.lineWidth=2*hw+3.2;q.stroke();
 q.lineCap='butt';q.setLineDash([.3,2.3]);path();q.strokeStyle='#2b2a1f';q.stroke();q.setLineDash([]);q.lineCap='round';
 path();q.strokeStyle='#d8d0b6';q.lineWidth=2*hw+.7;q.stroke();
 path();q.strokeStyle='#262b20';q.lineWidth=2*hw;q.stroke();
 q.lineCap='butt';q.setLineDash([.9,1.5]);path();q.strokeStyle='#4a4735';q.lineWidth=4.4;q.stroke();q.setLineDash([]);
 q.strokeStyle='rgba(233,226,207,.2)';q.lineWidth=.2;for(const p of polys)for(const o of[-2.2,2.2]){q.beginPath();for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],d=hyp(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d*o,ny=(b[0]-a[0])/d*o;q.moveTo(a[0]+nx,a[1]+ny);q.lineTo(b[0]+nx,b[1]+ny)}q.stroke()}q.lineCap='round'}
function title(q,x,y,n){TXT++;q.save();q.font='italic 5px '+SERIF;try{q.letterSpacing='1.1px'}catch(e){}q.fillStyle='rgba(233,226,207,.5)';q.textBaseline='alphabetic';q.fillText(L(...n).toUpperCase(),x,y);q.restore();TXT--}
function note(q,x,y,t,al='left',sz=2.9){TXT++;q.save();q.font='italic '+sz+'px '+SERIF;q.textAlign=al;q.fillStyle='rgba(233,226,207,.72)';q.fillText(t,x,y);q.restore();TXT--}
function sign(q,x,y,t,hot){TXT++;q.save();q.font='700 2.7px '+SANS;const w=q.measureText(t).width+2.6;q.fillStyle='#14120f';q.fillRect(x-w/2-.3,y-2.3,w+.6,4.6);q.fillStyle=hot?AMB:'#d8d0b6';q.fillRect(x-w/2,y-2,w,4);q.fillStyle='#14120f';q.textAlign='center';q.textBaseline='middle';q.fillText(t,x,y+.15);q.restore();TXT--}
/* art made in Blender by the studio: four ground pictures and the runner. If a picture is missing, the drawn map is used. */
let TXT=0;const DUM={addColorStop(){}},only=q=>new Proxy(q,{get:(t,k)=>{const v=t[k];return typeof v==='function'?(...a)=>TXT||k==='measureText'?v.apply(t,a):DUM:v},set:(t,k,v)=>{if(TXT)t[k]=v;return true}});
const pic=(src,cb)=>{const m=new Image;m.onload=()=>{m.ok=true;cb&&cb()};m.src=src;return m};
const BG=[1,2,3,4].map(i=>pic('img/bg'+i+'.webp',()=>{layer=null;if(!box.hidden&&st&&ph!=='off')render()})),MAN=pic('img/man.png');
function man(q,x,y,a,w,k,cap){if(MAN.ok){const f=cap?9:P.moving||bot?Math.floor(w*11/6.2832*8)%8:8,d=9.6*k;q.save();q.translate(x,y);q.fillStyle='rgba(0,0,0,.35)';q.beginPath();q.ellipse(.7,.9,d*.2,d*.2,0,0,6.2832);q.fill();q.rotate(a);q.drawImage(MAN,f*160,0,160,160,-d/2,-d/2,d,d);q.restore();return}
 q.save();q.translate(x,y);q.rotate(a);q.scale(k,k);const s=Math.sin(w*11)*1.25;
 q.fillStyle='#0d0e0a';q.beginPath();q.ellipse(s,-.95,1.15,.6,0,0,6.2832);q.ellipse(-s,.95,1.15,.6,0,0,6.2832);q.fill();
 q.fillStyle=cap?'#6c7257':'#7b7a57';q.strokeStyle='#14120f';q.lineWidth=.3;q.beginPath();q.ellipse(0,0,1.35,2.35,0,0,6.2832);q.fill();q.stroke();
 if(!cap){q.fillStyle=RUST;q.fillRect(-1.25,1.05,1.7,1.5);q.strokeRect(-1.25,1.05,1.7,1.5);q.strokeStyle='#14120f';q.beginPath();q.moveTo(.2,-1.9);q.lineTo(-.4,1.4);q.stroke()}
 if(cap){q.fillStyle='#3c4030';q.beginPath();q.ellipse(.75,0,.9,1.05,0,0,6.2832);q.fill();q.fillStyle='#8d9070';q.beginPath();q.arc(0,0,1.12,0,6.2832);q.fill();q.stroke()}
 else{q.fillStyle='#c9c2a4';q.beginPath();q.ellipse(0,0,1.5,1.36,0,0,6.2832);q.fill();q.stroke();q.fillStyle='#a8a183';q.beginPath();q.arc(-.1,0,.82,0,6.2832);q.fill()}
 q.restore()}
function glow(q,x,y,rad,a,col='255,190,80'){const k=q.createRadialGradient(x,y,0,x,y,rad);k.addColorStop(0,`rgba(${col},${a})`);k.addColorStop(.35,`rgba(${col},${a*.45})`);k.addColorStop(1,`rgba(${col},0)`);q.fillStyle=k;q.fillRect(x-rad,y-rad,rad*2,rad*2)}
const onSeg=(p,i,t,off=0)=>{const a=p[i],b=p[i+1],d=hyp(b[0]-a[0],b[1]-a[1])||1;return[a[0]+(b[0]-a[0])*t-(b[1]-a[1])/d*off,a[1]+(b[1]-a[1])*t+(b[0]-a[0])/d*off]};
/* a path sampled every 2 units: used for the hint arrows and for the test player */
const sample=p=>{const o=[];let acc=0;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],d=hyp(b[0]-a[0],b[1]-a[1]);for(let u=0;u<d;u+=2)o.push([a[0]+(b[0]-a[0])*u/d,a[1]+(b[1]-a[1])*u/d,Math.atan2(b[1]-a[1],b[0]-a[0])]);acc+=d}o.push([...p[p.length-1],o.length?o[o.length-1][2]:0]);return o};
function arrows(q,S_){if(!hint)return;q.save();q.strokeStyle=AMB;q.lineWidth=.7;q.lineCap='round';q.lineJoin='round';const ph_=calm?0:(clock*2)%4;for(let i=prog+3;i<Math.min(S_.length,prog+26);i++){if((i+4-Math.floor(ph_))%4)continue;const[x,y,a]=S_[i];q.globalAlpha=cl(1-(i-prog)/26,.25,1);q.save();q.translate(x,y);q.rotate(a);q.beginPath();q.moveTo(-1.3,-1.6);q.lineTo(.9,0);q.lineTo(-1.3,1.6);q.stroke();q.restore()}q.restore()}
const lamp=(q,x,y)=>{const f=calm?1:.86+Math.sin(clock*9+x)*.07+Math.sin(clock*23+y)*.05;q.globalCompositeOperation='lighter';glow(q,x,y,9,.5*f);q.globalCompositeOperation='source-over';q.fillStyle='#fff0c2';q.beginPath();q.arc(x,y,.75,0,6.2832);q.fill();q.strokeStyle='#14120f';q.lineWidth=.22;q.stroke()};

/* ---------- messages ---------- */
const say=(en,es,d=4,c='')=>{msg={en,es,t:d,c}};
function miss(en,es,d=4.5){misses++;bad();say(en,es,d,'warn');if(misses>=2&&!hint){hint=true}}
function burst(x,y,big=1){for(let i=0;i<26*big;i++){const a=rnd(0,6.2832),v=rnd(5,22)*big;fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,d:rnd(.45,.95),r:rnd(.25,.6),c:Math.random()<.5?'#cfc6aa':'#7a705a'})}fx.push({ring:1,x,y,t:0,d:.6,r:7*big});decals.push([x,y,2.4*big,Math.random()*9]);if(decals.length>14)decals.shift();shake=.35}
const boomText=(sub='')=>{sky={txt:L('BOOM','¡BUM!'),t:1.6,c:INK,sub}};

/* ================= the four parts ================= */
/* 1. the trenches: follow the lamps; a wrong turn is a dead end */
const M1=[[4,52],[38,52],[52,34],[84,34],[98,56],[126,56],[140,36],[170,36],[184,60],[214,60],[228,40],[258,40]],B1=[[[84,34],[100,20],[124,20]],[[126,56],[142,72],[168,72]],[[170,36],[190,24],[214,24]]];
const S1={len:250,seed:11,start:[11,52],path:sample(M1),polys:[M1,...B1],lamps:[[0,.62,-5.2],[3,.42,5.2],[5,.42,-5.2],[7,.42,5.2],[9,.5,-5.2],[10,.55,5.2]].map(l=>onSeg(M1,l[0],l[1],l[2])),
 cap:()=>hint?L('Hint: follow the gold arrows.','Pista: sigue las flechas doradas.'):L('Follow the lamps through the trench.','Sigue las lámparas por la trinchera.'),
 init(){this.deadAt=-1},walk(x,y){return x>3&&near(x,y,this.polys,4.4)},go:()=>true,light:()=>0,ban:()=>'',
 paint(q,r){ground(q,this.len,'#1b2019',r);wire(q,[[0,9],[60,7],[130,10],[200,7],[250,9]],r);wire(q,[[0,90],[70,93],[150,90],[250,93]],r);
  for(let i=0;i<34;i++){const x=r()*this.len,y=8+r()*84;if(!near(x,y,this.polys,12))crater(q,x,y,1.3+r()*3,r)}for(let i=0;i<16;i++){const x=r()*this.len,y=6+r()*88;if(!near(x,y,this.polys,10))stump(q,x,y,r)}
  q.fillStyle='#15170f';q.strokeStyle='rgba(233,226,207,.6)';q.lineWidth=.35;wob(q,[[2,60],[18,60],[18,72],[2,72]],r,.5,true);q.fill();q.stroke();q.strokeStyle='rgba(233,226,207,.16)';q.lineWidth=.2;q.beginPath();for(let x=3;x<18;x+=2){q.moveTo(x,60.6);q.lineTo(x,71.4)}q.stroke();
  trench(q,this.polys,6,r);for(const b of B1){const e=b[b.length-1];rubble(q,e[0]+4,e[1],4.6,r,22);q.strokeStyle='rgba(233,226,207,.5)';q.lineWidth=.4;q.beginPath();q.moveTo(e[0]+1,e[1]-4);q.lineTo(e[0]+5,e[1]+3);q.moveTo(e[0]+6,e[1]-4);q.lineTo(e[0]+2,e[1]+4);q.stroke()}
  title(q,8,19,NAMES[0]);note(q,20,65,L('Dugout','Refugio'));note(q,7,45,L('Start','Inicio'));note(q,246,31,L('To no man’s land','A tierra de nadie'),'right')},
 update(){B1.forEach((b,i)=>{const e=b[b.length-1],d=hyp(P.x-e[0],P.y-e[1]);if(d<6&&this.deadAt!==i){this.deadAt=i;miss('Dead end. Go back and follow the lamps.','No hay salida. Regresa y sigue las lámparas.')}});if(this.deadAt>=0){const e=B1[this.deadAt][2];if(hyp(P.x-e[0],P.y-e[1])>16)this.deadAt=-1}if(P.x>this.len-4)next()},
 dyn(){},post(q){this.lamps.forEach(l=>lamp(q,l[0],l[1]));arrows(q,this.path)}};

/* 2. no man's land: light is fast, sound is slow. Count from the flash to the boom. */
const CV=[[14,52,10],[84,36,10],[156,62,10],[228,40,10],[300,54,10]],CN=CV.length-1;
const S2={len:312,seed:23,start:[14,52],path:sample(CV.map(c=>[c[0],c[1]])),
 init(){this.c={ph:'idle',t:2.2,n:0,near:true,d:2,el:0,safe:false,nears:0};this.ci=0;this.legit=0;this.inC=0;this.shown=0;this.res=null},
 walk:(x,y)=>x>3&&x<309&&y>16&&y<82,
 go(){return this.inC<0||this.c.safe},light:()=>flash?flash.a*.6:0,
 ban(){if(!hint)return'';const c=this.c;return c.ph==='danger'?L('STAY','QUÉDATE'):c.safe&&this.inC>=0?L('RUN','CORRE'):''},
 cap(){const c=this.c;if(this.inC<0)return L('Run! Get to the next big hole.','¡Corre! Llega al siguiente hoyo grande.');if(c.ph==='count')return L('Flash! Count the seconds until the boom.','¡Destello! Cuenta los segundos hasta el estruendo.');if(this.res)return this.res;return L('Wait in the hole. Watch the hills for a flash.','Espera en el hoyo. Mira las colinas hasta ver un destello.')},
 paint(q,r){ground(q,this.len,'#27241d',r,'236,224,200');
  q.beginPath();q.moveTo(0,0);for(let x=0;x<=this.len;x+=6)q.lineTo(x,8+Math.sin(x*.05)*2+Math.sin(x*.13)*1.2+r()*.8);q.lineTo(this.len,0);q.closePath();q.fillStyle='#0d0c09';q.fill();q.strokeStyle='rgba(233,226,207,.4)';q.lineWidth=.3;q.stroke();
  const far=(x,y,k)=>CV.every(c=>hyp(x-c[0],y-c[1])>c[2]+k);
  for(let i=0;i<120;i++){const x=r()*this.len,y=15+r()*76,s=1+r()*2.3;if(far(x,y,s+4))crater(q,x,y,s,r)}
  for(let i=0;i<12;i++){const x=r()*this.len,y=18+r()*66;if(far(x,y,6)){blob(q,x,y,2+r()*2.4,r,.35,12);q.fillStyle='#1b262b';q.fill();q.strokeStyle='rgba(190,214,222,.32)';q.lineWidth=.18;q.stroke()}}
  for(let i=0;i<18;i++){const x=r()*this.len,y=16+r()*70;if(far(x,y,4))stump(q,x,y,r)}
  wire(q,[[36,13],[40,28],[37,41]],r);wire(q,[[38,54],[41,70],[36,88]],r);wire(q,[[120,13],[124,30],[121,44]],r);wire(q,[[190,13],[194,34],[191,47]],r);wire(q,[[192,60],[195,74],[190,88]],r);wire(q,[[264,13],[268,30],[265,40]],r);wire(q,[[266,56],[269,74],[264,88]],r);
  trench(q,[[[-6,52],[6,52]]],5,r);CV.forEach(c=>bigCrater(q,c[0],c[1],c[2],r));
  q.strokeStyle='rgba(233,226,207,.75)';q.lineWidth=.9;wob(q,[[309,18],[309,40]],r,.6);q.stroke();wob(q,[[310,66],[310,84]],r,.6);q.stroke();rubble(q,308,43,3,r,9);rubble(q,309,64,2.5,r,7);
  title(q,8,19,NAMES[1]);note(q,60,13.4,L('Hills. The guns are over there.','Colinas. Los cañones están allá.'));note(q,304,38,L('To the town','Al pueblo'),'right')},
 fire(force){const c=this.c;c.near=force||(c.n===0?true:c.n===1?false:c.nears>=2?false:Math.random()<.42);c.d=c.near?(force?1:c.n===0?2:1+Math.floor(Math.random()*2)):(c.n===1?5:4+Math.floor(Math.random()*2));c.tut=c.n<2&&!force;c.n++;c.nears=c.near?c.nears+1:0;c.ph='count';c.el=0;c.safe=false;this.shown=0;this.res=null;flash={x:cam+W/sc*rnd(.25,.75),a:1};sky={txt:L('FLASH','¡DESTELLO!'),t:.95,c:AMB,sub:''};msg=null},
 boom(){const c=this.c,n=Math.max(1,Math.floor(c.d+.01)),nr=c.near;sfx(nr?'boom_near':'boom_far',nr?1:.85);boomText(secs(n));shake=nr?.3:.15;const full=c.tut||hint;
  this.res=nr?(full?L(`Boom after ${secs(n)}. A short wait: the gun is near. Stay in the hole.`,`Estruendo a los ${secs(n)}. Espera corta: el cañón está cerca. Quédate en el hoyo.`):L(`Boom after ${secs(n)}. Is the gun near or far? Stay or run.`,`Estruendo a los ${secs(n)}. ¿El cañón está cerca o lejos? Quédate o corre.`))
   :(full?L(`Boom after ${secs(n)}. A long wait: the gun is far. Run to the next big hole!`,`Estruendo a los ${secs(n)}. Espera larga: el cañón está lejos. ¡Corre al siguiente hoyo grande!`):L(`Boom after ${secs(n)}. Is the gun near or far? Stay or run.`,`Estruendo a los ${secs(n)}. ¿El cañón está cerca o lejos? Quédate o corre.`));
  if(nr){c.ph='danger';c.t=1.5;sfx('whistle',.7)}else{c.ph='idle';c.t=3.4;c.safe=true}},
 land(){const c=this.c,open=this.inC<0&&this.legit<=0;let x,y;if(open){x=cl(P.x+9,6,306);y=cl(P.y+rnd(-5,5),20,78)}else{const a=CV[this.ci],b=CV[Math.min(CN,this.ci+1)],t=rnd(.35,.65);x=a[0]+(b[0]-a[0])*t+rnd(-4,4);y=a[1]+(b[1]-a[1])*t+rnd(-7,7)}burst(x,y);sfx('crack',.9);c.ph='idle';c.t=2.2;c.safe=false;
  if(open){const h=CV[this.ci];tween={x0:P.x,y0:P.y,x1:h[0],y1:h[1],t:0,d:.55};hold=2.6;this.res=null;miss('That gun was near. A shell lands close. You jump back into the hole and wait.','Ese cañón estaba cerca. Un proyectil cae cerca. Saltas de vuelta al hoyo y esperas.',5)}},
 update(dt){const c=this.c,was=this.inC;this.inC=CV.findIndex(k=>hyp(P.x-k[0],P.y-k[1])<k[2]-1);
  if(this.inC>=0){this.legit=0;if(this.inC>this.ci){this.ci=this.inC;sfx('tick',.6);this.res=null;if(this.ci===CN)return next()}}
  else if(was>=0&&c.safe)this.legit=6.5;if(this.legit>0)this.legit-=dt;
  const open=this.inC<0&&this.legit<=0&&!tween&&hold<=0;P.crouch=this.inC>=0?1:0;
  if(c.ph==='idle'){if(open&&!c.safe)c.t=Math.min(c.t,.3);if(c.safe&&this.legit>0)return;c.t-=dt;if(c.t<=0)this.fire(open)}
  else if(c.ph==='count'){c.el+=dt;if(open&&!c.near&&c.el<2.6){c.near=true;c.tut=false;c.d=cl(Math.ceil(c.el+.05),1,2.6)}const k=Math.floor(c.el+.001);if(k>this.shown&&k<c.d+.01){this.shown=k;sky={txt:''+k,t:9,c:AMB,sub:L('seconds','segundos')};if(c.el<c.d-.05)sfx('tick',.5)}if(!c.near&&c.el>=3)c.safe=true;if(c.el>=c.d)this.boom()}
  else if(c.ph==='danger'){c.t-=dt;if(c.t<=0)this.land()}},
 dyn(q){for(const d of decals){q.fillStyle='rgba(6,6,4,.6)';q.beginPath();q.ellipse(d[0],d[1],d[2],d[2]*.8,d[3],0,6.2832);q.fill();q.strokeStyle='rgba(233,226,207,.3)';q.lineWidth=.2;q.stroke()}},
 post(q){arrows(q,this.path)}};

/* 3. the town: move in the dark, stand still while a flare lights the ground */
const BL=[[18,14,38,22],[66,14,36,28],[114,14,44,18],[170,14,32,26],[212,14,30,20],[12,60,34,24],[56,62,40,22],[106,48,30,36],[148,62,42,22],[200,54,36,30]],FOUNT=[160,52,4.4];
const S3={len:256,seed:37,start:[6,48],path:sample([[6,48],[58,51],[98,52],[112,40],[142,40],[154,44],[172,50],[196,50],[208,45],[240,44],[258,44]]),
 init(){this.f={ph:'dark',t:2.6,x:0,el:0}},
 walk:(x,y)=>x>3&&x<260&&y>15.5&&y<84&&!BL.some(b=>x>b[0]-1.7&&x<b[0]+b[2]+1.7&&y>b[1]-1.7&&y<b[1]+b[3]+1.7)&&hyp(x-FOUNT[0],y-FOUNT[1])>FOUNT[2]+1.7,
 go(){const f=this.f;return!(f.ph==='lit'||(f.ph==='warn'&&f.t<.45))},
 light(){const f=this.f;return f.ph==='lit'?1:f.ph==='fade'?f.t/.5:f.ph==='warn'?.12*(1-f.t/f.w):0},
 ban(){if(!hint)return'';const f=this.f;return f.ph==='lit'||f.ph==='warn'?L('STOP','ALTO'):L('GO','AVANZA')},
 cap(){const f=this.f;return f.ph==='warn'?L('A flare is going up. Stop!','Sube una bengala. ¡Detente!'):f.ph==='lit'?L('Flare! Stay still until it fades.','¡Bengala! No te muevas hasta que se apague.'):L('It is dark. Move through the town.','Está oscuro. Avanza por el pueblo.')},
 paint(q,r){ground(q,this.len,'#1c2025',r,'214,222,230');
  q.fillStyle='rgba(214,222,230,.13)';for(let i=0;i<2600;i++){const x=r()*this.len,y=15+r()*69;if(this.walk(x,y)){q.beginPath();q.arc(x,y,.3+r()*.25,0,6.2832);q.fill()}}
  for(const[x,y,w,h]of BL){q.fillStyle='#111417';q.fillRect(x,y,w,h);q.save();q.beginPath();q.rect(x,y,w,h);q.clip();q.strokeStyle='rgba(214,222,230,.1)';q.lineWidth=.2;q.beginPath();for(let k=-h;k<w;k+=2.2){q.moveTo(x+k,y+h);q.lineTo(x+k+h,y)}q.stroke();
   q.strokeStyle='rgba(233,226,207,.4)';q.lineWidth=.3;const px=x+w*(.35+r()*.3),py=y+h*(.4+r()*.2);wob(q,[[px,y],[px,y+h]],r,.4);q.stroke();wob(q,[[x,py],[px,py]],r,.4);q.stroke();q.restore();
   q.strokeStyle='#d8d0b6';q.lineWidth=1;q.lineCap='butt';const side=(a,b)=>{const g0=.15+r()*.55,gl=r()<.7?.08+r()*.16:0,d=hyp(b[0]-a[0],b[1]-a[1]),at=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];wob(q,[a,at(g0)],r,.35);q.stroke();wob(q,[at(g0+gl),b],r,.35);q.stroke();if(gl){const m=at(g0+gl/2);rubble(q,m[0],m[1],1.2+gl*d*.35,r,8)}};
   side([x,y],[x+w,y]);side([x+w,y],[x+w,y+h]);side([x+w,y+h],[x,y+h]);side([x,y+h],[x,y])}
  {const b=BL[2];q.strokeStyle='#d8d0b6';q.lineWidth=1;q.fillStyle='#111417';q.beginPath();q.arc(b[0]+b[2],b[1]+b[3]/2,5.4,-1.5708,1.5708);q.fill();q.stroke();q.lineWidth=.5;q.beginPath();q.moveTo(b[0]+14,b[1]+5);q.lineTo(b[0]+14,b[1]+13);q.moveTo(b[0]+10.6,b[1]+8);q.lineTo(b[0]+17.4,b[1]+8);q.stroke();note(q,b[0]+20,b[1]+10,L('Church','Iglesia'))}
  q.fillStyle='#1b262b';q.strokeStyle='#d8d0b6';q.lineWidth=.7;q.beginPath();q.arc(FOUNT[0],FOUNT[1],FOUNT[2],0,6.2832);q.fill();q.stroke();q.lineWidth=.3;q.beginPath();q.arc(FOUNT[0],FOUNT[1],1.4,0,6.2832);q.stroke();note(q,FOUNT[0],FOUNT[1]+8.2,L('Fountain','Fuente'),'center',2.5);
  for(const[x,y]of[[60,40],[104,38],[142,54],[196,46],[206,40],[50,56],[246,60],[244,38]]){q.strokeStyle='rgba(233,226,207,.45)';q.lineWidth=.22;for(let k=0;k<3;k++){blob(q,x+(r()-.5),y+(r()-.5),2.2-k*.5,r,.5,10);q.stroke()}}
  for(let i=0;i<16;i++){const x=6+r()*244,y=18+r()*64;if(this.walk(x,y)&&!near(x,y,[[[6,48],[58,51],[98,52],[112,40],[142,40],[154,44],[172,50],[196,50],[208,45],[240,44],[258,44]]],4))rubble(q,x,y,1.6,r,6)}
  title(q,8,11,NAMES[2]);note(q,6,43,L('From no man’s land','De tierra de nadie'),'left',2.6);note(q,250,39,L('To the front line','Al frente'),'right')},
 update(dt,want){const f=this.f;f.t-=dt;
  if(f.ph==='dark'){if(f.t<=0){f.ph='warn';f.w=f.t=hint?1.6:1.1;f.x=cam+W/sc*rnd(.3,.7);sfx('flare',.8)}}
  else if(f.ph==='warn'){if(f.t<=0){f.ph='lit';f.t=2.6;f.el=0}}
  else if(f.ph==='lit'){f.el+=dt;if(want&&f.el>.4&&hold<=0){hold=2.6;f.ph='fade';f.t=.5;miss('The flare caught you moving. You hide by a wall and wait.','La bengala te descubrió en movimiento. Te escondes junto a un muro y esperas.',4)}else if(f.t<=0){f.ph='fade';f.t=.5;say('Dark again. Move!','Está oscuro otra vez. ¡Avanza!',1.6)}}
  else if(f.t<=0){f.ph='dark';f.t=rnd(3.2,4.4)}
  P.crouch=hold>0?1:0;if(P.x>this.len-5)next()},
 dyn(){},
 post(q){arrows(q,this.path);const f=this.f;if(f.ph==='dark')return;const k=f.ph==='warn'?1-f.t/f.w:1,a=f.ph==='lit'?1:f.ph==='fade'?f.t/.5:.5*k,y=f.ph==='warn'?4+k*12:f.ph==='lit'?16+f.el*2.4:22.4;q.globalCompositeOperation='lighter';glow(q,f.x,y,f.ph==='warn'?7:46,a*.6,'255,244,214');glow(q,f.x,y,7,a,'255,250,235');q.globalCompositeOperation='source-over';
  if(f.ph==='warn'){q.strokeStyle=`rgba(255,244,214,${.5*k})`;q.lineWidth=.3;q.beginPath();q.moveTo(f.x-1.5,0);q.quadraticCurveTo(f.x-1,y-4,f.x,y);q.stroke()}q.fillStyle=`rgba(255,252,240,${a})`;q.beginPath();q.arc(f.x,y,1,0,6.2832);q.fill()}};

/* 4. the front line: find the captain, hear a gun with no flash, hand over the message */
const M4=[[-4,52],[26,52],[40,34],[58,34],[58,46],[78,46],[78,34],[98,34],[98,46],[118,46],[118,34],[138,34],[138,46],[158,46],[158,34],[178,34],[178,46],[198,46],[198,34],[204,34]],D4=[[[68,46],[68,64]],[[108,46],[108,64]],[[188,46],[188,64]]],CAP=[188,63];
const S4={len:210,seed:51,start:[5,52],path:sample([...M4.slice(0,17),[188,46],CAP]),polys:[M4,...D4],
 init(){this.wrong=-1;this.heard=false;this.told=0},walk(x,y){return x>3&&near(x,y,this.polys,4)},go:()=>true,light:()=>ph==='done'?.5:0,ban:()=>'',
 cap(){return act?L('You found the captain. Give the message.','Encontraste al capitán. Entrega el mensaje.'):hint?L('Hint: follow the gold arrows to the captain.','Pista: sigue las flechas doradas hasta el capitán.'):L('Find the dugout with the sign “Captain.”','Busca el refugio con el letrero “Capitán”.')},
 paint(q,r){ground(q,this.len,'#1b2019',r);for(const y of[9,15,21])wire(q,[[0,y],[50,y+2],[110,y-1],[170,y+2],[210,y]],r);
  for(let i=0;i<26;i++){const x=r()*this.len,y=r()<.6?4+r()*20:66+r()*26;if(!near(x,y,this.polys,12)&&!D4.some(d=>hyp(x-d[1][0],y-70)<13))crater(q,x,y,1.3+r()*3,r)}
  for(const d of D4){const x=d[1][0];q.fillStyle='#13150e';q.strokeStyle='#d8d0b6';q.lineWidth=.5;wob(q,[[x-9,62],[x+9,62],[x+9,76],[x-9,76]],r,.4,true);q.fill();q.stroke();q.strokeStyle='rgba(233,226,207,.18)';q.lineWidth=.22;q.beginPath();for(let k=x-8;k<x+9;k+=2){q.moveTo(k,62.6);q.lineTo(k,75.4)}q.stroke()}
  trench(q,this.polys,5.5,r);q.strokeStyle='rgba(233,226,207,.55)';q.lineWidth=.45;q.beginPath();for(const x0 of[40,78,118,158,198])for(let x=x0+2;x<x0+(x0===198?6:19);x+=3){q.moveTo(x,27.2);q.lineTo(x+1.6,27.2)}q.stroke();
  sign(q,82,58,L('STORES','ALMACÉN'));sign(q,121,58,L('COOK','COCINA'));sign(q,174,58,L('CAPTAIN','CAPITÁN'),true);
  title(q,8,34,NAMES[3]);note(q,6,45,L('From the town','Del pueblo'),'left',2.6);note(q,105,5.5,L('No man’s land','Tierra de nadie'),'center',2.6)},
 update(){[0,1].forEach(i=>{const e=D4[i][1];if(hyp(P.x-e[0],P.y-e[1])<5.5&&this.wrong!==i){this.wrong=i;miss('This is not the captain’s dugout. Read the signs.','Este no es el refugio del capitán. Lee los letreros.')}});if(this.wrong>=0&&P.y<50)this.wrong=-1;
  if(!this.heard&&P.x>124)this.hear();act=hyp(P.x-CAP[0],P.y-CAP[1])<6;if(act&&msg&&!this.told){this.told=1;msg=null}},
 hear(){this.heard=true;sfx('boom_near',.95);boomText();shake=.3;say('Boom! But you saw no flash. Where is that gun?','¡Bum! Pero no viste ningún destello. ¿Dónde está ese cañón?',6.5,'warn')},
 dyn(q){man(q,191.5,68,-2.2,0,1.25,true)},post(q){lamp(q,181.5,60.5);arrows(q,this.path)}};
const ST=[S1,S2,S3,S4];

/* ---------- flow ---------- */
function enter(i,keepT){si=i;st=ST[i];layer=null;misses=0;hint=false;hold=0;tween=null;fx=[];decals=[];sky=null;flash=null;act=false;msg=null;ptr=null;keys.clear();P.x=st.start[0];P.y=st.start[1];P.a=0;P.w=0;P.crouch=0;P.moving=false;prog=0;st.init();cam=camTarget();fade=calm?0:1;intro=2.8;if(ph==='play'){S.run={si:i,t:Math.round(T),sk:skipped?1:0};save();E.onStage(i)}}
function next(){loopOff('rsteps');if(si>=3)return;sfx('good',.5);enter(si+1)}
function begin(from){audio();ph='play';T=from?S.run.t||0:0;skipped=!!(from&&S.run.sk);clock=0;enter(from?cl(S.run.si|0,0,3):0);loopOn('rrain','rain',.22);$('#rcard').hidden=true;try{cv.focus({preventScroll:true})}catch(e){}if(innerWidth<=860&&!TEST)try{box.parentNode.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})}catch(e){}sync();if(!TEST)kick()}
function give(){if(ph!=='play'||!act)return;audio();ph='done';loopOff('rsteps');loopOff('rrain');keys.clear();ptr=null;const t=Math.round(T);let best=S.runBest;if(!skipped&&(best==null||t<best))best=S.runBest=t;S.run=null;save();good();card(true,t,best);sync();E.onDone(t,best,skipped)}
function skip(){if(ph!=='play')return;audio();skipped=true;if(si<3)return next();if(!st.heard)st.hear();P.x=CAP[0];P.y=CAP[1]-3;tween=null;hold=0;cam=camTarget();sync()}
const doneText=()=>L('Near the end you heard a boom, but you saw no flash. A hidden gun cannot be found by watching for a flash. The next stations show how soldiers found one by sound.','Cerca del final oíste un estruendo, pero no viste ningún destello. Un cañón escondido no se puede encontrar buscando un destello. Las siguientes estaciones muestran cómo los soldados lo encontraban con el sonido.');
function card(fin,t,best){const c=$('#rcard');c.hidden=false;const sv=S.run&&S.run.si>0;
 c.innerHTML=fin?`<h3>${L('Message delivered!','¡Mensaje entregado!')}</h3><p class="rbig">${L('Your time','Tu tiempo')}: <b>${fmt(t)}</b>${best!=null?` &nbsp; ${L('Best time','Mejor tiempo')}: <b>${fmt(best)}</b>`:''}</p>${skipped?`<p class="rsm">${L('A best time is saved only when you do not skip a part.','El mejor tiempo se guarda solo si no saltas ninguna parte.')}</p>`:''}<p>${doneText()}</p><div class="rrow"><button type="button" id="rgo">${L('Run again','Correr otra vez')}</button></div>`
 :`<h3>${L('The runner','El mensajero')}</h3><p>${L('The telephone wire is cut. Carry the message to the captain before dawn.','El cable del teléfono está cortado. Lleva el mensaje al capitán antes del amanecer.')}</p><p class="rsm">${L('Keyboard: arrow keys or W A S D. Touch: hold your finger where you want to go.','Teclado: flechas o W A S D. Pantalla táctil: mantén el dedo donde quieres ir.')}</p>${S.runBest!=null?`<p class="rsm">${L('Your best time','Tu mejor tiempo')}: <b>${fmt(S.runBest)}</b></p>`:''}<div class="rrow">${sv?`<button type="button" id="rcon" class="go">${L('Continue: part','Continuar: parte')} ${S.run.si+1}</button><button type="button" id="rgo">${L('Start again','Empezar de nuevo')}</button>`:`<button type="button" id="rgo" class="go">${L('Start','Empezar')}</button>`}</div>`;
 $('#rgo').onclick=()=>begin(false);const k=$('#rcon');if(k)k.onclick=()=>begin(true);if(fin)try{$('#rgo').focus({preventScroll:true})}catch(e){}}
function sync(){const playing=ph==='play';$('#rskip').hidden=!playing||act;$('#ract').hidden=!(playing&&act);
 const cap=playing?(msg?L(msg.en,msg.es):st.cap()):'',cc=playing&&msg?msg.c:'';if(cap+cc!==capNow){capNow=cap+cc;const e=$('#rc');e.textContent=cap;e.className='rc '+cc}
 const ban=playing?(intro>0?L('Part','Parte')+` ${si+1} `+L('of 4','de 4')+': '+L(...NAMES[si]):st.ban()):'';if(ban!==banNow){banNow=ban;const b=$('#rban');b.hidden=!ban;b.textContent=ban;b.className='rban'+(intro>0?' in':/^(STAY|STOP|QUÉDATE|ALTO)$/.test(ban)?' no':' yes')}
 const tt=ph==='off'||ph==='title'?'':fmt(T);if(tt!==tNow){tNow=tt;$('#rt').textContent=tt}
 const key=ph+si;if(sync.k!==key){sync.k=key;$('#rp').innerHTML=NAMES.map((n,i)=>`<li class="${ph==='done'||(playing&&i<si)?'ok':playing&&i===si?'now':''}"${playing&&i===si?' aria-current="step"':''}><b>${i+1}</b> <span>${L(...n)}</span></li>`).join('')}}

/* ---------- one step of the game ---------- */
const camTarget=()=>{const vw=W/sc||100;return st.len<=vw?(st.len-vw)/2:cl(P.x-vw*(vw<110?.36:.42),0,st.len-vw)};
function move(ix,iy,dt){const m=hyp(ix,iy);if(!m)return false;const a0=Math.atan2(iy,ix),d=SPEED*dt;for(const da of[0,.35,-.35,.7,-.7,1.05,-1.05,1.36,-1.36]){const a=a0+da,k=Math.max(.55,Math.cos(da)),nx=P.x+Math.cos(a)*d*k,ny=P.y+Math.sin(a)*d*k;if(st.walk(nx,ny)){P.x=nx;P.y=ny;let t=a-P.a;t=Math.atan2(Math.sin(t),Math.cos(t));P.a+=t*Math.min(1,dt*14);return true}}return false}
function target(){const S_=st.path;let b=prog,bd=1e9;for(let i=Math.max(0,prog-12);i<Math.min(S_.length,prog+40);i++){const d=hyp(P.x-S_[i][0],P.y-S_[i][1]);if(d<bd){bd=d;b=i}}if(bd<6)prog=b;return S_[Math.min(S_.length-1,b+3)]}
function update(dt){clock+=dt;if(flash){flash.a-=dt/.8;if(flash.a<=0)flash=null}if(shake>0)shake-=dt;if(fade>0)fade-=dt/.5;if(sky){sky.t-=dt;if(sky.t<=0)sky=null}
 for(const p of[...fx]){p.t+=dt;if(p.t>=p.d)fx.splice(fx.indexOf(p),1);else if(!p.ring){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.9;p.vy*=.9}}
 if(ph!=='play')return;T+=dt;if(intro>0)intro-=dt;if(msg){msg.t-=dt;if(msg.t<=0)msg=null}
 const tg=target();let ix=0,iy=0;if(bot&&TEST){if(act)return give();if(st.go()){ix=tg[0]-P.x;iy=tg[1]-P.y}}else{ix=(keys.has('r')?1:0)-(keys.has('l')?1:0);iy=(keys.has('d')?1:0)-(keys.has('u')?1:0);if(!ix&&!iy&&ptr){const r=cv.getBoundingClientRect(),wx=cam+(ptr.x-r.left)/sc,wy=(ptr.y-r.top)/sc;if(hyp(wx-P.x,wy-P.y)>1.6){ix=wx-P.x;iy=wy-P.y}}}
 let want=!!(ix||iy),moved=false;if(tween){tween.t+=dt;const k=cl(tween.t/tween.d,0,1);P.x=tween.x0+(tween.x1-tween.x0)*k;P.y=tween.y0+(tween.y1-tween.y0)*k;if(k>=1)tween=null;want=false}else if(hold>0){hold-=dt;want=false}else if(want)moved=move(ix,iy,dt);
 if(moved)P.w+=dt;if(moved!==P.moving){P.moving=moved;moved?loopOn('rsteps','steps',.5):loopOff('rsteps')}
 st.update(dt,want);if(ph!=='play')return;const ct=camTarget();cam=calm?ct:cam+(ct-cam)*Math.min(1,dt*7)}
function render(){if(!W||!st)return;const s=sc*dpr;if(!layer){layer=document.createElement('canvas');layer.width=Math.ceil(st.len*s);layer.height=Math.ceil(100*s);const q=layer.getContext('2d');q.scale(s,s);const im=BG[si];if(im.ok){q.drawImage(im,0,0,st.len,100);st.paint(only(q),rng(st.seed))}else st.paint(q,rng(st.seed))}
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#0d0f0b';g.fillRect(0,0,cv.width,cv.height);const vw=W/sc,sh=shake>0&&!calm?shake*7:0;g.setTransform(s,0,0,s,-cam*s+(Math.random()-.5)*sh*dpr,(Math.random()-.5)*sh*dpr);
 g.drawImage(layer,0,0,layer.width/s,layer.height/s);st.dyn(g);
 for(const p of fx){const k=p.t/p.d;if(p.ring){g.strokeStyle=`rgba(233,226,207,${.7*(1-k)})`;g.lineWidth=.5;g.beginPath();g.arc(p.x,p.y,1+p.r*k,0,6.2832);g.stroke()}else{g.fillStyle=p.c;g.globalAlpha=1-k;g.beginPath();g.arc(p.x,p.y,p.r,0,6.2832);g.fill();g.globalAlpha=1}}
 g.strokeStyle='rgba(255,176,46,.55)';g.lineWidth=.3;g.beginPath();g.arc(P.x,P.y,4.6,0,6.2832);g.stroke();man(g,P.x,P.y,P.a,P.w,1.25-P.crouch*.25,false);
 const lit=cl(st.light(),0,1),a=DARK*(1-lit*.85),k=g.createRadialGradient(P.x,P.y,15,P.x,P.y,66);k.addColorStop(0,'rgba(7,9,7,0)');k.addColorStop(1,`rgba(7,9,7,${a})`);g.fillStyle=k;g.fillRect(cam-4,-4,vw+8,108);
 if(lit>0&&si===2){g.fillStyle=`rgba(255,240,205,${.09*lit})`;g.fillRect(cam-4,-4,vw+8,108)}
 st.post(g);
 if(flash){g.globalCompositeOperation='lighter';glow(g,flash.x,-4,calm?50:90,flash.a*.9,'255,214,140');glow(g,flash.x,6,14,flash.a,'255,240,200');g.globalCompositeOperation='source-over'}
 if(fade>0){g.fillStyle=`rgba(13,15,11,${cl(fade,0,1)})`;g.fillRect(cam-4,-4,vw+8,108)}
 if(sky&&ph==='play'){g.setTransform(dpr,0,0,dpr,0,0);const z=cl(H*.17,44,84),y=Math.max(64,H*.13)+z*.8;g.textAlign='center';g.textBaseline='alphabetic';g.font=`700 ${z}px ${SERIF}`;g.lineJoin='round';g.lineWidth=6;g.strokeStyle='rgba(13,15,11,.85)';g.strokeText(sky.txt,W/2,y);g.fillStyle=sky.c;g.fillText(sky.txt,W/2,y);if(sky.sub){g.font=`600 15px ${SANS}`;g.lineWidth=4;g.strokeText(sky.sub,W/2,y+20);g.fillText(sky.sub,W/2,y+20)}}}
function tick(dt){if(box.hidden)return;update(dt);sync();if(!E.mute||!E.mute())render()}
function frame(t){raf=0;if(box.hidden||ph==='off')return;const dt=Math.min((t-last)/1000,.06);last=t;if(dt>0)tick(dt);raf=requestAnimationFrame(frame)}
const kick=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}};
function size(){const r=box.getBoundingClientRect();if(!r.width||!r.height)return;W=r.width;H=r.height;dpr=Math.min(devicePixelRatio||1,1.5);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);sc=H/100;layer=null;if(st){cam=camTarget();render()}}

/* ---------- controls: keyboard, mouse and touch ---------- */
const KM={ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r',ArrowUp:'u',w:'u',W:'u',ArrowDown:'d',s:'d',S:'d'};
document.addEventListener('keydown',e=>{if(ph!=='play'||box.hidden||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target,tag=t&&t.tagName||'';if(/^(TEXTAREA|INPUT|SELECT)$/.test(tag))return;const k=KM[e.key];if(k){keys.add(k);e.preventDefault();return}if((e.key==='Enter'||e.key===' ')&&act&&!/^(BUTTON|A|SUMMARY)$/.test(tag)){e.preventDefault();give()}});
document.addEventListener('keyup',e=>{const k=KM[e.key];if(k)keys.delete(k)});addEventListener('blur',()=>{keys.clear();ptr=null});
cv.addEventListener('pointerdown',e=>{if(ph!=='play')return;audio();ptr={x:e.clientX,y:e.clientY,id:e.pointerId};try{cv.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()});
cv.addEventListener('pointermove',e=>{if(ptr&&e.pointerId===ptr.id){ptr.x=e.clientX;ptr.y=e.clientY}});
for(const n of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(n,e=>{if(ptr&&e.pointerId===ptr.id)ptr=null});
cv.addEventListener('contextmenu',e=>e.preventDefault());
ui.innerHTML='<div class="rtop"><ol class="rp" id="rp"></ol><b class="rt" id="rt"></b></div><div class="rban" id="rban" hidden></div><div class="rcard" id="rcard" hidden></div><button type="button" id="ract" hidden></button><div class="rbot"><p class="rc" id="rc" aria-live="polite"></p><button type="button" id="rskip" hidden></button></div>';
$('#rskip').onclick=skip;$('#ract').onclick=give;new ResizeObserver(size).observe(box);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{layer=null;if(!box.hidden&&st)render()});

const api={
 start(){box.hidden=false;ph='title';sync.k='';capNow=banNow=tNow='\u0001';si=0;st=S1;layer=null;fx=[];decals=[];sky=null;flash=null;msg=null;act=false;hint=false;hold=0;tween=null;bot=false;P.x=S1.start[0];P.y=S1.start[1];P.a=0;P.crouch=0;S1.init();T=0;fade=0;intro=0;
  $('#rskip').textContent=L('Skip this part','Saltar esta parte');$('#ract').textContent=L('Give the message','Entregar el mensaje');cv.setAttribute('aria-label',L('Game map. Move the runner with the arrow keys.','Mapa del juego. Mueve al mensajero con las flechas.'));size();cam=camTarget();card(false);sync();render();if(!TEST)kick()},
 stop(){if(ph==='off')return;ph='off';box.hidden=true;loopOff('rsteps');loopOff('rrain');keys.clear();ptr=null;if(raf){cancelAnimationFrame(raf);raf=0}},
 tick,
 /* for tests: read the state, let the page play itself, or steer with real keys toward tx,ty */
 info(){const tg=st?st.path[Math.min(st.path.length-1,prog+3)]:[0,0];return{ph,si,x:P.x,y:P.y,tx:tg[0],ty:tg[1],go:!!(st&&ph==='play'&&st.go()&&hold<=0&&!tween),act,misses,hint,t:T,skipped,cap:$('#rc').textContent}},
 bot(v){bot=!!v},skip};
if(TEST||/[?&]hook/.test(location.search))window.__run=api;
return api}
