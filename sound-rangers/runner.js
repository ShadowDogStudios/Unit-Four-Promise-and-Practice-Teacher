/* The runner: the game at station 1 of Sound Rangers, 1918. (c) 2026 ShadowDog Digital Studios. All Rights Reserved.
   A made-up story: this runner, this message, this route, the trench names and the night patrol never existed, and the page says so.
   The only history stated to students is that runners were a real job in the war. Sources:
     https://www.history.com/news/world-war-i-runners-1917
     https://en.wikipedia.org/wiki/Runner_(messenger)
   The game rules (a short count means stay, a long count means run; wait in a shadow while a lantern passes) are game rules, not history.
   The German soldiers are ordinary soldiers on night duty. Being seen is a checkpoint, never harm: nobody is hurt, chased or caught.
   No synthesized audio here: every sound is a recorded file played through sfx()/loopOn()/voice() from app.js. A missing file is silent. */
export function runner(E){
const{L,$,sfx,loopOn,loopOff,good,bad,TEST,S,save,audio}=E,calm=!!E.calm||/[?&]calm/.test(location.search),loopVol=E.loopVol||(()=>{}),voice=E.voice||(()=>{});
const box=$('#run'),cv=$('#rcv'),ui=$('#rui'),g=cv.getContext('2d');
const INK='#e9e2cf',AMB='#ffb02e',RUST='#b1442f',SERIF="'Goudy Bookletter',Georgia,serif",SANS='"Source Sans 3",system-ui,"Segoe UI",Roboto,Arial,sans-serif';
const SPEED=17,TAU=6.2832,hyp=Math.hypot,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),rnd=(a,b)=>a+Math.random()*(b-a),angd=(a,b)=>{const d=b-a;return Math.atan2(Math.sin(d),Math.cos(d))};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const dseg=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy,t=l?cl(((px-ax)*dx+(py-ay)*dy)/l,0,1):0;return hyp(px-ax-dx*t,py-ay-dy*t)};
const near=(x,y,polys,r)=>polys.some(p=>{for(let i=0;i<p.length-1;i++)if(dseg(x,y,p[i][0],p[i][1],p[i+1][0],p[i+1][1])<r)return true;return false});
const NAMES=[['The trenches','Las trincheras'],['No man’s land','Tierra de nadie'],['The town','El pueblo'],['The front line','El frente']];
const fmt=t=>{t=Math.round(t);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
const secs=n=>n===1?L('1 second','1 segundo'):L(n+' seconds',n+' segundos');
/* the game changed (a longer maze, a patrol in the town): a saved run or a best time from the older game does not carry over */
if(S.runV!==2){delete S.run;delete S.runBest;S.runV=2}

/* ---------- state ---------- */
let W=0,H=0,sc=1,dpr=1,layer=null,ph='off',si=0,st=null,T=0,clock=0,misses=0,hint=false,hold=0,tween=null,sky=null,flash=null,shake=0,cam=0,fade=0,
 act=false,skipped=false,bot=false,ptr=null,msg=null,intro=0,raf=0,last=0,prog=0,capNow='',banNow='',tNow='',ordNow='',saidNow='',jobs=[],costS=0,costMax=0,costN=0,mgT=9,mg=null,trc=[];
const keys=new Set,P={x:0,y:0,a:0,w:0,moving:false,crouch:0},VOL={},NOL=[],DK0={a:.86,r0:15,r1:66};
/* sound loops owned by the game: all of them stop on done, on leaving the station, and the part-only ones on every change of part */
const on=(k,n,v)=>{VOL[k]=v;loopOn(k,n,v)},off=k=>{delete VOL[k];loopOff(k)},vol=(k,v)=>{v=Math.round(cl(v,0,1)*40)/40;if(k in VOL&&VOL[k]!==v){VOL[k]=v;loopVol(k,v)}},hush=()=>['rsteps','rrain','rwind','rrum','rboots','rheart'].forEach(off);
const later=(t,f)=>jobs.push({t,f});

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
function sign(q,x,y,t,hot){TXT++;q.save();q.font='700 2.7px '+SANS;const w=q.measureText(t).width+2.6;q.fillStyle='#14120f';q.fillRect(x-.25,y+1.6,.5,2.6);q.fillRect(x-w/2-.3,y-2.5,w+.6,5);q.fillStyle=hot?AMB:'#d8d0b6';q.fillRect(x-w/2,y-2.2,w,4.4);q.fillStyle='#14120f';q.textAlign='center';q.textBaseline='middle';q.fillText(t,x,y+.2);q.restore();TXT--}
/* art made in Blender by the studio: four ground pictures, the runner and the German soldier. If a picture is missing, or its shape does not fit the part, the drawn map is used. */
let TXT=0;const DUM={addColorStop(){}},only=q=>new Proxy(q,{get:(t,k)=>{const v=t[k];return typeof v==='function'?(...a)=>TXT||k==='measureText'?v.apply(t,a):DUM:v},set:(t,k,v)=>{if(TXT)t[k]=v;return true}});
const pic=(src,cb)=>{const m=new Image;m.onload=()=>{m.ok=true;cb&&cb()};m.src=src;return m};
const redo=()=>{layer=null;if(!box.hidden&&st&&ph!=='off')render()},BG=[1,2,3,4].map(i=>pic('img/bg'+i+'.webp',redo)),MAN=pic('img/man.png'),GER=pic('img/ger.png');
const mk=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
/* soft round sprites, drawn once: glows, the amber pool a lamp throws on the ground, and the holes cut in the night */
const SPR={},rad=(key,stops)=>SPR[key]||(SPR[key]=(()=>{const c=mk(96),q=c.getContext('2d'),k=q.createRadialGradient(48,48,0,48,48,48);for(const[o,v]of stops)k.addColorStop(o,v);q.fillStyle=k;q.fillRect(0,0,96,96);return c})());
function glow(q,x,y,r_,a,col='255,190,80'){if(!(a>.004))return;const o=q.globalAlpha;q.globalAlpha=o*Math.min(1,a);q.drawImage(rad('g'+col,[[0,`rgba(${col},1)`],[.35,`rgba(${col},.45)`],[1,`rgba(${col},0)`]]),x-r_,y-r_,r_*2,r_*2);q.globalAlpha=o}
const POOL=()=>rad('pool',[[0,'rgba(214,132,52,1)'],[.3,'rgba(190,112,40,.6)'],[1,'rgba(150,84,26,0)']]),HOLE=p=>{p=cl(Math.round(p*20)/20,0,.9);return rad('h'+p,[[0,'rgba(255,255,255,1)'],[p,'rgba(255,255,255,1)'],[1,'rgba(255,255,255,0)']])};
function manOld(q,x,y,a,w,k,cap){
 q.save();q.translate(x,y);q.rotate(a);q.scale(k,k);const s=Math.sin(w*11)*1.25;
 q.fillStyle='#0d0e0a';q.beginPath();q.ellipse(s,-.95,1.15,.6,0,0,6.2832);q.ellipse(-s,.95,1.15,.6,0,0,6.2832);q.fill();
 q.fillStyle=cap?'#6c7257':'#7b7a57';q.strokeStyle='#14120f';q.lineWidth=.3;q.beginPath();q.ellipse(0,0,1.35,2.35,0,0,6.2832);q.fill();q.stroke();
 if(!cap){q.fillStyle=RUST;q.fillRect(-1.25,1.05,1.7,1.5);q.strokeRect(-1.25,1.05,1.7,1.5);q.strokeStyle='#14120f';q.beginPath();q.moveTo(.2,-1.9);q.lineTo(-.4,1.4);q.stroke()}
 if(cap){q.fillStyle='#3c4030';q.beginPath();q.ellipse(.75,0,.9,1.05,0,0,6.2832);q.fill();q.fillStyle='#8d9070';q.beginPath();q.arc(0,0,1.12,0,6.2832);q.fill();q.stroke()}
 else{q.fillStyle='#c9c2a4';q.beginPath();q.ellipse(0,0,1.5,1.36,0,0,6.2832);q.fill();q.stroke();q.fillStyle='#a8a183';q.beginPath();q.arc(-.1,0,.82,0,6.2832);q.fill()}
 q.restore()}
function man(q,x,y,a,w,k,cap){const d=9.6*k;q.fillStyle='rgba(0,3,6,.5)';q.beginPath();q.ellipse(x+.9,y+1.2,d*.25,d*.2,.6,0,TAU);q.fill();
 if(MAN.ok){const f=cap?9:P.moving||bot?Math.floor(w*11/TAU*8)%8:8;q.save();q.translate(x,y);q.rotate(a);q.drawImage(MAN,f*160,0,160,160,-d/2,-d/2,d,d);q.restore()}else manOld(q,x,y,a,w,k,cap);
 q.strokeStyle='rgba(176,214,232,.42)';q.lineWidth=.26;q.lineCap='round';q.beginPath();q.arc(x,y,d*.27,3.45,4.75);q.stroke()}
const onSeg=(p,i,t,off=0)=>{const a=p[i],b=p[i+1],d=hyp(b[0]-a[0],b[1]-a[1])||1;return[a[0]+(b[0]-a[0])*t-(b[1]-a[1])/d*off,a[1]+(b[1]-a[1])*t+(b[0]-a[0])/d*off]};
/* a path sampled every 2 units: used for the hint arrows and for the test player */
const sample=p=>{const o=[];let acc=0;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],d=hyp(b[0]-a[0],b[1]-a[1]);for(let u=0;u<d;u+=2)o.push([a[0]+(b[0]-a[0])*u/d,a[1]+(b[1]-a[1])*u/d,Math.atan2(b[1]-a[1],b[0]-a[0])]);acc+=d}o.push([...p[p.length-1],o.length?o[o.length-1][2]:0]);return o};
function arrows(q,S_){if(!hint)return;q.save();q.strokeStyle=AMB;q.lineWidth=.7;q.lineCap='round';q.lineJoin='round';const ph_=calm?0:(clock*2)%4;for(let i=prog+3;i<Math.min(S_.length,prog+26);i++){if((i+4-Math.floor(ph_))%4)continue;const[x,y,a]=S_[i];q.globalAlpha=cl(1-(i-prog)/26,.25,1);q.save();q.translate(x,y);q.rotate(a);q.beginPath();q.moveTo(-1.3,-1.6);q.lineTo(.9,0);q.lineTo(-1.3,1.6);q.stroke();q.restore()}q.restore()}
const flick=l=>calm?1:.86+Math.sin(clock*9+l[0])*.07+Math.sin(clock*23+l[1])*.05;
/* the moonlit film look: mist, rain and grain are small tiles drawn once and slid across the screen. None of them in calm mode. */
let dk=null,dq=null,MP=null,RP=null,GP=null;
function mistTile(){const n=256,c=mk(n),q=c.getContext('2d'),r=rng(77);for(let i=0;i<26;i++){const x=r()*n,y=r()*n,rd=26+r()*58,a=.1+r()*.22;for(const ox of[-n,0,n])for(const oy of[-n,0,n]){const X=x+ox,Y=y+oy;if(X<-rd||X>n+rd||Y<-rd||Y>n+rd)continue;const k=q.createRadialGradient(X,Y,0,X,Y,rd);k.addColorStop(0,`rgba(150,205,222,${a})`);k.addColorStop(1,'rgba(150,205,222,0)');q.fillStyle=k;q.fillRect(X-rd,Y-rd,rd*2,rd*2)}}return c}
function rainTile(){const w=256,h=384,c=mk(w,h),q=c.getContext('2d'),r=rng(31);q.lineWidth=1;q.lineCap='round';for(let i=0;i<46;i++){const x=r()*w,y=r()*h,ln=12+r()*26;q.strokeStyle=`rgba(156,186,202,${.14+r()*.42})`;for(const ox of[-w,0,w])for(const oy of[-h,0,h]){q.beginPath();q.moveTo(x+ox,y+oy);q.lineTo(x+ox+ln*.24,y+oy+ln);q.stroke()}}return c}
function grainTile(){const n=128,c=mk(n),q=c.getContext('2d'),d=q.createImageData(n,n),r=rng(5);for(let i=0;i<n*n*4;i+=4){const v=r()<.5?255:0;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=r()*44}q.putImageData(d,0,0);return c}
/* the night: a quarter-size mask with holes cut for the runner, the lamps and the shell bursts, and the mist drifting over it */
function night(lit,vw){const dw=Math.ceil(W/4),dh=Math.ceil(H/4);if(!dk||dk.width!==dw||dk.height!==dh){dk=mk(dw,dh);dq=dk.getContext('2d')}const d=dq,u=sc/4,D=st.dark||DK0;
 d.setTransform(1,0,0,1,0,0);d.globalAlpha=1;d.globalCompositeOperation='copy';d.fillStyle=`rgba(1,5,8,${D.a*(1-lit*.85)})`;d.fillRect(0,0,dw,dh);
 d.globalCompositeOperation='destination-out';d.setTransform(u,0,0,u,-cam*u,0);
 const hole=(x,y,r0,r1,a)=>{if(x<cam-r1||x>cam+vw+r1)return;d.globalAlpha=a;d.drawImage(HOLE(r0/r1),x-r1,y-r1,r1*2,r1*2)};
 hole(P.x,P.y,D.r0,D.r1,1);for(const l of st.lamps||NOL)l[2]?hole(l[0],l[1],3,18,.9):hole(l[0],l[1],2,12,.8);for(const b of bursts){const a=lightOf(b);if(a>.02)hole(b.x,b.y,4*b.k,34*b.k,Math.min(1,a))}if(st.holes)st.holes(hole);
 d.globalCompositeOperation='source-over';d.setTransform(1,0,0,1,0,0);
 if(!calm){MP=MP||d.createPattern(mistTile(),'repeat');d.fillStyle=MP;for(const[sz,vx,vy,al,o]of[[150,2.6,.5,.24,0],[240,-1.4,.9,.2,90]]){const k=sz*u/256,m=256*k,ox=(((-cam+clock*vx+o)*u)%m+m)%m,oy=((clock*vy+o)*u)%m;d.setTransform(k,0,0,k,ox,oy);d.globalAlpha=al;d.fillRect(-ox/k,-oy/k,dw/k+1,dh/k+1)}d.setTransform(1,0,0,1,0,0)}
 d.globalAlpha=1;g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=true;g.drawImage(dk,0,0,cv.width,cv.height)}

/* ---------- messages ---------- */
const say=(en,es,d=4,c='')=>{msg={en,es,t:d,c}};
function miss(en,es,d=4.5,quiet){misses++;if(!quiet)bad();say(en,es,d,'warn');if(misses>=2&&!hint){hint=true}}
const boomText=(sub='')=>{sky={txt:L('BOOM','¡BUM!'),t:1.6,c:INK,sub}};

/* ---------- shell bursts ----------
   Layers: a white-hot core, a shock ring, a pool of warm light on the ground, dirt streaks with shadows, sparks, smoke that lingers,
   a crater that stays, and a shake that dies away. Calm mode gets the soft version: no core, no sparks, no shake.
   Budget: no per-pixel work per frame. Dirt and sparks live in fixed typed arrays (a pool); smoke and craters are sprites drawn once. */
const FN=640,fk=new Uint8Array(FN),fpx=new Float32Array(FN),fpy=new Float32Array(FN),fpz=new Float32Array(FN),fvx=new Float32Array(FN),fvy=new Float32Array(FN),fvz=new Float32Array(FN),fl=new Float32Array(FN),fs=new Float32Array(FN),fc=new Uint8Array(FN),DPU=6;
let fh=0,alive=0,bursts=[],shells=[],dec=null,decG=null,decN=0,SMK=null,WARM=null,CRT=null,bseed=7;
const sm=[];for(let i=0;i<64;i++)sm.push({on:false,x:0,y:0,vx:0,vy:0,r0:0,r1:0,t:0,d:1,rot:0,tint:0,warm:0,a:1});
function spawn(k,x,y,z,ax,ay,az,l,s,c){for(let n=0;n<FN;n++){fh=(fh+1)%FN;if(!fk[fh]){const i=fh;fk[i]=k;fpx[i]=x;fpy[i]=y;fpz[i]=z;fvx[i]=ax;fvy[i]=ay;fvz[i]=az;fl[i]=l;fs[i]=s;fc[i]=c;alive++;return}}}
function puff(o){for(const p of sm)if(!p.on){Object.assign(p,o,{on:true});return}}
function smokeSprite(rgb,sd){const c=mk(96),q=c.getContext('2d'),r=rng(sd);for(let i=0;i<7;i++){const a=r()*TAU,d=i?10+r()*14:0,x=48+Math.cos(a)*d,y=48+Math.sin(a)*d,rd=i?14+r()*10:26,k=q.createRadialGradient(x,y,0,x,y,rd);k.addColorStop(0,`rgba(${rgb},.62)`);k.addColorStop(.55,`rgba(${rgb},.3)`);k.addColorStop(1,`rgba(${rgb},0)`);q.fillStyle=k;q.fillRect(0,0,96,96)}return c}
function craterSprite(k,r){const u=30*k,c=mk(Math.ceil(u*8)),q=c.getContext('2d');q.scale(8,8);q.translate(u/2,u/2);
 const gr=q.createRadialGradient(0,0,0,0,0,10*k);gr.addColorStop(0,'rgba(5,5,4,.78)');gr.addColorStop(.45,'rgba(8,7,5,.5)');gr.addColorStop(1,'rgba(8,7,5,0)');q.fillStyle=gr;q.fillRect(-u/2,-u/2,u,u);
 q.fillStyle='rgba(186,170,134,.3)';for(let i=0;i<18;i++){const a=i/18*TAU+r()*.3,l=(9+r()*5.5)*k,w=.1+r()*.1;q.beginPath();q.moveTo(Math.cos(a-w)*3*k,Math.sin(a-w)*3*k);q.lineTo(Math.cos(a)*l,Math.sin(a)*l);q.lineTo(Math.cos(a+w)*3*k,Math.sin(a+w)*3*k);q.fill()}
 q.fillStyle='rgba(6,6,4,.55)';for(let i=0;i<26;i++){const a=i/26*TAU+r()*.2,l=(5+r()*8)*k,w=.05+r()*.07;q.beginPath();q.moveTo(Math.cos(a-w)*2.5*k,Math.sin(a-w)*2.5*k);q.lineTo(Math.cos(a)*l,Math.sin(a)*l);q.lineTo(Math.cos(a+w)*2.5*k,Math.sin(a+w)*2.5*k);q.fill()}
 const bl=(rd,j)=>{q.beginPath();const o=r()*6;for(let i=0;i<=20;i++){const a=i/20*TAU,m=rd*(1+(Math.sin(a*3+o)*.5+Math.sin(a*5+o*2)*.3)*j);i?q.lineTo(Math.cos(a)*m,Math.sin(a)*m):q.moveTo(Math.cos(a)*m,Math.sin(a)*m)}q.closePath()};
 bl(5.3*k,.34);q.fillStyle='rgba(168,150,116,.42)';q.fill();bl(4.1*k,.26);q.fillStyle='#0b0a07';q.fill();
 q.lineWidth=.35*k;q.strokeStyle='rgba(214,200,168,.5)';q.beginPath();q.arc(0,0,4.3*k,3.6,5.1);q.stroke();q.strokeStyle='rgba(0,0,0,.55)';q.beginPath();q.arc(0,0,3.8*k,.4,2.2);q.stroke();
 q.fillStyle='rgba(60,52,40,.9)';for(let i=0;i<34;i++){const a=r()*TAU,d=(4+r()*8)*k;q.beginPath();q.arc(Math.cos(a)*d,Math.sin(a)*d,.12+r()*.3,0,TAU);q.fill()}return c}
function fxWarm(){if(SMK)return;SMK=[smokeSprite('62,55,46',3),smokeSprite('132,121,102',5),smokeSprite('172,160,137',9)];WARM=smokeSprite('255,150,60',4);CRT=[[3,5,8].map(s=>craterSprite(1,rng(s))),[4,6,9].map(s=>craterSprite(.6,rng(s)))]}
function burst(x,y,far){fxWarm();const r=rng(bseed+=13),k=far?.6:1,soft=calm,n=soft?(far?40:60):(far?60:110),sp=soft?.72:1;
 for(let i=0;i<n;i++){const a=r()*TAU,u=r(),v=(12+72*Math.pow(u,1.4))*k*sp,up=(15+27*r())*Math.sqrt(k)*sp;spawn(1,x+Math.cos(a)*1.5*k,y+Math.sin(a)*1.5*k,.3,Math.cos(a)*v,Math.sin(a)*v,up,0,(.5+r()*.95)*(far?.8:1),i%3)}
 if(!soft)for(let i=0;i<16;i++){const a=r()*TAU,v=(34+r()*44)*k;spawn(3,x,y,0,Math.cos(a)*v,Math.sin(a)*v,0,.22+r()*.26,.3,0)}
 for(let i=0,m=far?8:13;i<m;i++){const a=r()*TAU,d=r()*2.6*k,v=(3+r()*11)*k;puff({x:x+Math.cos(a)*d,y:y+Math.sin(a)*d,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r0:(3+r()*2)*k,r1:(11+r()*6)*k,t:-r()*.22-(soft?.1:0),d:2.7+r()*.9,rot:r()*TAU,tint:i%3,warm:soft?0:1,a:.78+r()*.22})}
 bursts.push({x,y,t:0,soft,far:!!far,k,decal:CRT[far?1:0][Math.floor(r()*3)],dur:3.7})}
/* a shell on its way: a shadow grows on the ground for the last 0.6 s, then the burst and its sounds */
const shell=(x,y,d,far,cb)=>shells.push({x,y,t:d,far:!!far,cb});
function hit(x,y,far){burst(x,y,far);if(far)sfx('burst_far',.5);else{sfx('burst_near',1);later(.25,()=>sfx('debris',.7))}}
function fxClear(){bursts=[];shells=[];fk.fill(0);alive=0;for(const p of sm)p.on=false;if(decG&&decN)decG.clearRect(0,0,dec.width,dec.height);decN=0}
function stamp(b){const w=st.len*DPU;if(!dec||dec.width!==w){dec=mk(w,100*DPU);decG=dec.getContext('2d')}const u=30*b.k;decG.drawImage(b.decal,(b.x-u/2)*DPU,(b.y-u/2)*DPU,u*DPU,u*DPU);decN++}
function fxUpdate(dt){const G=62;
 for(const s of[...shells]){s.t-=dt;if(s.t<=0){shells.splice(shells.indexOf(s),1);hit(s.x,s.y,s.far);s.cb&&s.cb()}}
 if(alive)for(let i=0;i<FN;i++){const k=fk[i];if(!k)continue;
  if(k===1){fvz[i]-=G*dt;const dr=Math.max(0,1-1.7*dt);fvx[i]*=dr;fvy[i]*=dr;fpx[i]+=fvx[i]*dt;fpy[i]+=fvy[i]*dt;fpz[i]+=fvz[i]*dt;if(fpz[i]<=0){fpz[i]=0;fk[i]=2;fl[i]=.55}}
  else if(k===2){fl[i]-=dt;if(fl[i]<=0){fk[i]=0;alive--}}
  else{fl[i]-=dt;const dr=Math.max(0,1-5*dt);fvx[i]*=dr;fvy[i]*=dr;fpx[i]+=fvx[i]*dt;fpy[i]+=fvy[i]*dt;if(fl[i]<=0){fk[i]=0;alive--}}}
 for(const p of sm){if(!p.on)continue;p.t+=dt;if(p.t<0)continue;if(p.t>=p.d){p.on=false;continue}const dr=Math.max(0,1-2.4*dt);p.vx*=dr;p.vy*=dr;p.x+=(p.vx+1.7)*dt;p.y+=(p.vy-.9)*dt}
 for(const b of[...bursts]){b.t+=dt;if(b.t>=b.dur){stamp(b);bursts.splice(bursts.indexOf(b),1)}}}
/* how much each burst lights the scene: a 60 ms white flash, then a warm pool that fades */
const lightOf=b=>b.soft?(b.t<.3?.46*b.t/.3:.46*Math.pow(1-cl((b.t-.3)/1.1,0,1),1.5)):b.t<.06?1:.75*Math.exp(-(b.t-.06)/.24);
function fxGround(g){if(decN)g.drawImage(dec,0,0,st.len,100);
 for(const b of bursts){const u=30*b.k;g.globalAlpha=cl(b.t/(b.soft?.5:.12),0,1);g.drawImage(b.decal,b.x-u/2,b.y-u/2,u,u)}g.globalAlpha=1;
 for(const s of shells){if(s.t>.6)continue;const k=1-s.t/.6,rd=(1.2+5.2*k)*(s.far?.6:1);g.fillStyle=`rgba(0,2,4,${.14+.42*k})`;g.beginPath();g.ellipse(s.x,s.y,rd,rd*.8,0,0,TAU);g.fill()}
 if(!bursts.length&&!alive)return;
 g.globalCompositeOperation='lighter';for(const b of bursts){const a=lightOf(b);if(a>.01)glow(g,b.x,b.y,(b.soft?24:30)*b.k,a*.62,'255,170,84')}g.globalCompositeOperation='source-over';
 for(const b of bursts){const d=b.soft?.8:.45,k=b.t/d;if(k>=1)continue;const e=1-Math.pow(1-k,3),rd=(2.5+25*e)*b.k,a=Math.pow(1-k,1.4);g.strokeStyle=`rgba(170,155,125,${a*.28})`;g.lineWidth=5*b.k*(1-k*.4);g.beginPath();g.arc(b.x,b.y,rd*.86,0,TAU);g.stroke();
  g.strokeStyle=`rgba(255,238,205,${a*(b.soft?.4:.85)})`;g.lineWidth=(.9*(1-k)+.18)*b.k;g.beginPath();g.arc(b.x,b.y,rd,0,TAU);g.stroke()}
 if(alive){g.fillStyle='rgba(0,0,0,.34)';g.beginPath();for(let i=0;i<FN;i++)if(fk[i]===1){const z=fpz[i],x=fpx[i]+z*.3,y=fpy[i]+z*.38;g.moveTo(x+fs[i],y);g.ellipse(x,y,fs[i],fs[i]*.7,0,0,TAU)}g.fill();
  g.fillStyle='#3a3327';g.beginPath();for(let i=0;i<FN;i++)if(fk[i]===2){const r_=fs[i]*.8*Math.min(1,fl[i]/.3);g.moveTo(fpx[i]+r_,fpy[i]);g.arc(fpx[i],fpy[i],r_,0,TAU)}g.fill();
  const C=['#9a8a68','#665a45','#c2b391'];for(let c=0;c<3;c++){g.fillStyle=C[c];g.beginPath();for(let i=0;i<FN;i++)if(fk[i]===1&&fc[i]===c){const w=fs[i]*(1+fpz[i]/11),x=fpx[i],y=fpy[i],m=hyp(fvx[i],fvy[i])||1,tl=Math.min(7,m*.085)+w,tx=x-fvx[i]/m*tl,ty=y-fvy[i]/m*tl,nx=-fvy[i]/m*w*.42,ny=fvx[i]/m*w*.42;g.moveTo(x+nx,y+ny);g.lineTo(x+fvx[i]/m*w*.5,y+fvy[i]/m*w*.5);g.lineTo(x-nx,y-ny);g.lineTo(tx,ty)}g.fill()}}}
function fxAir(g){if(!bursts.length&&!alive)return;
 for(const p of sm){if(!p.on||p.t<0)continue;const k=p.t/p.d,e=1-Math.pow(1-k,2.2),rd=p.r0+(p.r1-p.r0)*e,a=p.a*cl(p.t/.16,0,1)*Math.pow(1-k,.95);g.save();g.translate(p.x,p.y);g.rotate(p.rot+k*.5);g.globalAlpha=a;g.drawImage(SMK[p.tint],-rd,-rd,rd*2,rd*2);
  if(p.warm&&p.t<.4){g.globalCompositeOperation='lighter';g.globalAlpha=a*(1-p.t/.4)*.8;g.drawImage(WARM,-rd,-rd,rd*2,rd*2);g.globalCompositeOperation='source-over'}g.restore()}g.globalAlpha=1;
 g.globalCompositeOperation='lighter';if(alive){g.strokeStyle='rgba(255,214,150,.9)';g.lineWidth=.28;g.lineCap='round';g.beginPath();for(let i=0;i<FN;i++)if(fk[i]===3){g.moveTo(fpx[i],fpy[i]);g.lineTo(fpx[i]-fvx[i]*.035,fpy[i]-fvy[i]*.035)}g.stroke()}
 for(const b of bursts){if(b.soft)continue;if(b.t<.06){glow(g,b.x,b.y,15*b.k,1,'255,250,236');g.fillStyle='#fffdf4';g.beginPath();g.arc(b.x,b.y,(3+b.t/.06*5)*b.k,0,TAU);g.fill()}else if(b.t<.3)glow(g,b.x,b.y,11*b.k,(1-(b.t-.06)/.24)*.9,'255,214,150')}
 g.globalCompositeOperation='source-over'}

/* ================= the four parts ================= */
/* 1. the trenches: a maze. Lamps show the way in the first third; in the middle third the lamps are out, so read the orders and the signs;
   lamps again in the last third. M1 is the one right way, B1 every other trench (the ground picture is rendered from these same lines).
   The trench names are invented, and the title card says so. */
const M1=[[6,50],[22,50],[30,40],[44,40],[52,52],[66,52],[74,64],[90,64],[98,52],[110,52],[110,44],[122,44],[122,30],[110,30],[110,20],[132,20],[140,30],[154,30],[162,18],[176,18],[176,34],[184,42],[184,52],[196,52],[204,44],[214,44],[224,56],[238,56],[248,68],[264,68],[264,62],[276,62],[276,55],[286,55],[293,48],[304,48]];
const B1=[[[44,40],[48,26],[40,16]],[[66,52],[70,38],[84,32]],[[110,52],[110,58],[122,58],[122,72],[110,72],[110,84]],[[122,64],[136,64],[144,56],[154,56],[162,64],[162,82]],[[110,84],[128,84],[134,88],[148,88],[154,82],[170,82],[178,88],[192,88]],[[176,18],[190,18],[198,26],[206,26]],[[214,44],[224,32],[238,32],[248,20],[258,16],[264,16]],[[264,16],[264,20],[276,20],[276,34],[264,34],[264,48],[276,48],[276,55]],[[264,68],[264,76],[276,76],[276,88]],[[276,27],[286,27],[292,20]]];
const P1=[M1,...B1],DEAD1=['block','stores',0,0,'cavein','flood',0,0,'block','post'].map((k,i)=>{const p=B1[i],e=p[p.length-1];return k?{x:e[0],y:e[1],k,from:p[p.length-2]}:0}).filter(Boolean);
/* two lanes are shut in the lamps-out third, so a wrong turn there is a real dead end. Drawn over the picture; the centre lines are not changed. */
const GATE1=[[149,56,'cavein'],[141,88,'noroad']];for(const[x,y,k]of GATE1)DEAD1.push({x,y,k,gate:1});
const DMSG={noroad:['Dead end. The board says NO ROAD. Go back.','No hay salida. El letrero dice NO HAY PASO. Regresa.'],block:['Dead end. The trench is blocked. Go back.','No hay salida. La trinchera está bloqueada. Regresa.'],stores:['Dead end: the stores. Go back.','No hay salida: el almacén. Regresa.'],cavein:['Dead end. The wall fell in. Go back.','No hay salida. La pared se cayó. Regresa.'],flood:['Dead end. This trench is flooded. Go back.','No hay salida. Esta trinchera está inundada. Regresa.'],post:['Dead end. Sap 1 is only a listening post. Go back.','No hay salida. Sap 1 es solo un puesto de escucha. Regresa.']};
const LIT1=[[0,.7,-5.2],[2,.5,5.2],[3,.55,-5.2],[5,.5,5.2],[6,.6,-5.2],[7,.6,5.2],[25,.6,5.2],[26,.6,-5.2],[28,.45,5.2],[30,.5,-5.2],[32,.6,5.2],[34,.45,-5.2]].map(l=>onSeg(M1,...l)),OUT1=[[11,.5,5.2],[14,.5,-5.2],[16,.5,5.2],[18,.4,-5.2],[20,.5,5.2],[22,.5,-5.2]].map(l=>onSeg(M1,...l));
const CP1=[[11,50],[104,52],[214,44]],CPL1=[onSeg(M1,8,.43,5.4),onSeg(M1,24,1,-5.6)],PUMP=[176,10.4];
/* signboards: [x, y, English, Spanish, gold?]. Trench names stay as names in both languages. */
const SIGN1=[[20,43,'OAK LANE →','OAK LANE →'],[85,44.6,'↖ STORES','↖ ALMACÉN'],[127,48.5,'↑ RIVER STREET','↑ RIVER STREET'],[127,53.7,'↓ CHURCH ROW','↓ CHURCH ROW'],[133,70.8,'MILL LANE →','MILL LANE →'],[122,12.4,'RIVER STREET →','RIVER STREET →'],[164,10.2,'PUMP','BOMBA DE AGUA'],[193.5,37.4,'↓ KING STREET','↓ KING STREET'],[192,59.6,'KING STREET →','KING STREET →'],[231,25,'FOX LANE →','FOX LANE →'],[231,63.2,'KING STREET →','KING STREET →'],[247,76.2,'FRONT LINE →','FRONT LINE →'],[286,33.6,'SAP 1','SAP 1'],[286,61.8,'SAP 2 →','SAP 2 →',1]];
const ORD1=[
 {h:['Orders 1 of 3','Órdenes 1 de 3'],s:[['Follow the lamps to the big lamp.','Sigue las lámparas hasta la lámpara grande.',CP1[1]]]},
 {h:['Orders 2 of 3: the lamps are out','Órdenes 2 de 3: las lámparas están apagadas'],s:[['Turn left. Go to River Street.','Dobla a la izquierda. Ve a River Street.',[110,20]],['Take River Street to the pump.','Sigue River Street hasta la bomba de agua (PUMP).',[176,18]],['Turn right at the pump.','Dobla a la derecha en la bomba de agua.',[184,50]],['Take King Street to the big lamp.','Sigue King Street hasta la lámpara grande.',CP1[2]]]},
 {h:['Orders 3 of 3','Órdenes 3 de 3'],s:[['Follow the lamps to the Front Line.','Sigue las lámparas hasta el frente (FRONT LINE).',[264,66]],['Find the sign SAP 2. It leads to no man’s land.','Busca el letrero SAP 2. Lleva a tierra de nadie.',[300,48]]]}];
/* the trench graph: a point every 2 units, each knowing its next step toward the exit. Used for the gold arrows and the test player. */
const ND=[];(()=>{const link=(a,b)=>{const d=hyp(ND[a].x-ND[b].x,ND[a].y-ND[b].y);ND[a].nb.push([b,d]);ND[b].nb.push([a,d])};
 P1.forEach((p,pi)=>{let prev=-1;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],n=Math.max(1,Math.round(hyp(b[0]-a[0],b[1]-a[1])/2));for(let u=i?1:0;u<=n;u++){const x=a[0]+(b[0]-a[0])*u/n,y=a[1]+(b[1]-a[1])*u/n;if(GATE1.some(t=>hyp(x-t[0],y-t[1])<4.8)){prev=-1;continue}const id=ND.push({x,y,p:pi,nb:[],d:1e9,nx:-1})-1;if(prev>=0)link(prev,id);prev=id}}});
 for(let i=0;i<ND.length;i++)for(let j=i+1;j<ND.length;j++)if(ND[i].p!==ND[j].p&&hyp(ND[i].x-ND[j].x,ND[i].y-ND[j].y)<1.3)link(i,j);
 const end=ND.findIndex(n=>n.p===0&&n.x===304);ND[end].d=0;const open=new Set([end]);while(open.size){let b=-1;for(const i of open)if(b<0||ND[i].d<ND[b].d)b=i;open.delete(b);for(const[j,w]of ND[b].nb)if(ND[b].d+w<ND[j].d){ND[j].d=ND[b].d+w;ND[j].nx=b;open.add(j)}}})();
const nearest=(x,y)=>{let b=0,bd=1e9;for(let i=0;i<ND.length;i++){if(ND[i].d>=1e9)continue;const d=hyp(x-ND[i].x,y-ND[i].y);if(d<bd){bd=d;b=i}}return b};
function arrows1(q){let k=ND[nearest(P.x,P.y)],i=0;q.save();q.strokeStyle=AMB;q.lineWidth=.7;q.lineCap='round';q.lineJoin='round';const p_=calm?0:Math.floor(clock*2)%2;while(k.nx>=0&&i<28){const n=ND[k.nx];if(i>1&&(i+p_)%2===0){q.globalAlpha=cl(1-i/28,.25,1);q.save();q.translate(k.x,k.y);q.rotate(Math.atan2(n.y-k.y,n.x-k.x));q.beginPath();q.moveTo(-1.3,-1.6);q.lineTo(.9,0);q.lineTo(-1.3,1.6);q.stroke();q.restore()}k=n;i++}q.restore()}
const D1A={a:.975,r0:11,r1:31},D1B={a:.975,r0:8,r1:24};
function trench1(q,polys,hw){const path=()=>{q.beginPath();for(const p of polys){q.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)q.lineTo(p[i][0],p[i][1])}};q.lineJoin='round';q.lineCap='round';
 path();q.strokeStyle='rgba(6,8,5,.6)';q.lineWidth=2*hw+4;q.stroke();path();q.strokeStyle='#857b5d';q.lineWidth=2*hw+2.4;q.stroke();
 q.lineCap='butt';q.setLineDash([.3,2.3]);path();q.strokeStyle='#2b2a1f';q.stroke();q.setLineDash([]);q.lineCap='round';
 path();q.strokeStyle='#d8d0b6';q.lineWidth=2*hw+.7;q.stroke();path();q.strokeStyle='#262b20';q.lineWidth=2*hw;q.stroke();
 q.lineCap='butt';q.setLineDash([.9,1.5]);path();q.strokeStyle='#4a4735';q.lineWidth=4.2;q.stroke();q.setLineDash([]);q.lineCap='round'}
const S1={len:304,seed:11,start:[11,50],get dark(){return this.cp===1&&!hint?D1B:D1A},polys:P1,lamps:[...LIT1.map(l=>[l[0],l[1],0]),...CPL1.map(l=>[l[0],l[1],1])],
 init(){this.deadAt=-1;this.cp=0;this.step=0;this.secT=0},walk:(x,y)=>x>3&&x<303.5&&near(x,y,P1,4.4)&&!GATE1.some(t=>hyp(x-t[0],y-t[1])<4.7),go:()=>true,light:()=>0,ban:()=>'',
 aim(){let k=ND[nearest(P.x,P.y)];for(let i=0;i<2&&k.nx>=0;i++)k=ND[k.nx];return[k.x,k.y]},
 resume(cp){this.cp=cl(cp|0,0,2);P.x=CP1[this.cp][0];P.y=CP1[this.cp][1]},
 back(){P.x=CP1[this.cp][0];P.y=CP1[this.cp][1];this.deadAt=-1;tween=null;cam=camTarget();say('Back at the last big lamp.','De vuelta en la última lámpara grande.',3)},
 cap(){for(const s of SIGN1)if(hyp(P.x-s[0],P.y-s[1])<9.5)return L('Sign: ','Letrero: ')+L(s[2],s[3]);if(hint)return L('Hint: follow the gold arrows.','Pista: sigue las flechas doradas.');
  return this.cp===0?L('Follow the lamps through the trench.','Sigue las lámparas por la trinchera.'):this.cp===1?L('The lamps are out. Read your orders and the signs.','Las lámparas están apagadas. Lee tus órdenes y los letreros.'):L('Follow the lamps. Then find the sign SAP 2.','Sigue las lámparas. Luego busca el letrero SAP 2.')},
 orders(){const o=ORD1[this.cp];return{k:this.cp+'/'+this.step,html:`<b>${L(...o.h)}</b><ol>${o.s.map((s,i)=>`<li class="${i<this.step?'done':i===this.step?'cur':''}">${o.s.length>1?i+1+'. ':''}${L(s[0],s[1])}</li>`).join('')}</ol>`}},
 paint(q,r){ground(q,this.len,'#1b2019',r);wire(q,[[0,4],[80,3],[160,5],[240,3],[262,5]],r);wire(q,[[282,8],[288,12],[296,10],[304,13]],r);wire(q,[[284,74],[290,82],[286,96]],r);wire(q,[[296,28],[299,38],[297,42]],r);
  for(let i=0;i<44;i++){const x=r()*this.len,y=6+r()*88;if(!near(x,y,P1,11))crater(q,x,y,1.2+r()*2.8,r)}
  q.fillStyle='#15170f';q.strokeStyle='rgba(233,226,207,.6)';q.lineWidth=.35;wob(q,[[3,58],[19,58],[19,70],[3,70]],r,.5,true);q.fill();q.stroke();q.strokeStyle='rgba(233,226,207,.16)';q.lineWidth=.2;q.beginPath();for(let x=4;x<19;x+=2){q.moveTo(x,58.6);q.lineTo(x,69.4)}q.stroke();
  trench1(q,P1,4.9);
  /* the front line: a fire step on the side that faces no man's land */
  q.strokeStyle='rgba(233,226,207,.55)';q.lineWidth=.5;q.setLineDash([1.6,1.3]);q.beginPath();for(const[x,y0,y1]of[[276,21,24.5],[276,29.5,33],[264,36,46],[276,49,52.5],[276,57.5,61],[264,64,74],[276,78,86]]){q.moveTo(x+5.1,y0);q.lineTo(x+5.1,y1)}q.stroke();q.setLineDash([]);
  title(q,8,84,NAMES[0]);note(q,5,56,L('Dugout','Refugio'));note(q,5,43,L('Start','Inicio'));note(q,303,41.5,L('To no man’s land','A tierra de nadie'),'right')},
 /* drawn over the ground picture too: the dead ends, the pump, the lamps that are out and the signboards */
 marks(q,r){for(const[x,y,k]of GATE1){if(k==='noroad'){q.strokeStyle='#14120f';q.lineWidth=1.5;q.beginPath();q.moveTo(x,y-4.6);q.lineTo(x,y+4.6);q.stroke();q.strokeStyle='#d8d0b6';q.lineWidth=.9;q.setLineDash([1.4,1.1]);q.beginPath();q.moveTo(x,y-4.6);q.lineTo(x,y+4.6);q.stroke();q.setLineDash([]);sign(q,x,y-7.6,L('NO ROAD','NO HAY PASO'))}else{rubble(q,x,y,4.6,r,26);q.strokeStyle='rgba(233,226,207,.55)';q.lineWidth=.4;q.beginPath();q.moveTo(x-3,y-3);q.lineTo(x+3,y+3);q.moveTo(x+3,y-3);q.lineTo(x-3,y+3);q.stroke()}}
  for(const d of DEAD1){if(d.gate)continue;const ax=d.x-d.from[0],ay=d.y-d.from[1],m=hyp(ax,ay)||1,ex=d.x+ax/m*3.4,ey=d.y+ay/m*3.4;
   if(d.k==='flood'){blob(q,d.x-ax/m*2,d.y-ay/m*2,4.4,r,.2,14);q.fillStyle='#1c2a31';q.fill();q.strokeStyle='rgba(190,214,222,.5)';q.lineWidth=.22;q.stroke();q.beginPath();q.arc(d.x-ax/m*2,d.y-ay/m*2,1.6,0,TAU);q.stroke()}
   else if(d.k==='post'){q.fillStyle='#14160f';q.strokeStyle='#d8d0b6';q.lineWidth=.6;q.beginPath();q.arc(d.x+ax/m,d.y+ay/m,5,0,TAU);q.fill();q.stroke()}
   else if(d.k==='stores'){q.fillStyle='#4a4130';q.strokeStyle='rgba(233,226,207,.55)';q.lineWidth=.25;for(const[bx,by]of[[-2,-2],[1.4,-1],[-1,1.6],[2.4,2.2]]){q.fillRect(d.x+bx,d.y+by,2.8,2.4);q.strokeRect(d.x+bx,d.y+by,2.8,2.4)}}
   else{rubble(q,ex,ey,4.4,r,22);q.strokeStyle='rgba(233,226,207,.5)';q.lineWidth=.4;q.beginPath();q.moveTo(ex-3,ey-3);q.lineTo(ex+3,ey+3);q.moveTo(ex+3,ey-3);q.lineTo(ex-3,ey+3);q.stroke()}}
  q.fillStyle='#1c2a31';blob(q,PUMP[0]+2.6,PUMP[1]+1.4,1.8,r,.3,10);q.fill();q.fillStyle='#8d8a78';q.strokeStyle='#14120f';q.lineWidth=.3;q.beginPath();q.arc(PUMP[0],PUMP[1],1.7,0,TAU);q.fill();q.stroke();q.lineWidth=.7;q.strokeStyle='#c9c2a4';q.beginPath();q.moveTo(PUMP[0],PUMP[1]);q.lineTo(PUMP[0]+2.6,PUMP[1]+1.2);q.moveTo(PUMP[0],PUMP[1]);q.lineTo(PUMP[0]-3.2,PUMP[1]-1.4);q.stroke();
  for(const l of OUT1){q.fillStyle='#4a4735';q.strokeStyle='#14120f';q.lineWidth=.22;q.beginPath();q.arc(l[0],l[1],.75,0,TAU);q.fill();q.stroke()}
  for(const s of SIGN1)sign(q,s[0],s[1],L(s[2],s[3]),s[4])},
 update(dt){this.secT+=dt;
  if(this.cp<2&&hyp(P.x-CP1[this.cp+1][0],P.y-CP1[this.cp+1][1])<7){this.cp++;this.secT=0;this.step=0;sfx('lamp',.7);if(S.run){S.run.cp=this.cp;S.run.t=Math.round(T);save()}this.cp===1?say('Checkpoint. The lamps are out ahead. Read your new orders.','Punto de control. Adelante las lámparas están apagadas. Lee tus nuevas órdenes.',5):say('Checkpoint. Lamps again. Read your new orders.','Punto de control. Hay lámparas otra vez. Lee tus nuevas órdenes.',5);E.onCp&&E.onCp(this.cp)}
  const o=ORD1[this.cp].s;while(this.step<o.length-1&&hyp(P.x-o[this.step][2][0],P.y-o[this.step][2][1])<8){this.step++;sfx('sign',.6)}
  DEAD1.forEach((d,i)=>{if(hyp(P.x-d.x,P.y-d.y)<(d.gate?7.6:6)&&this.deadAt!==i){this.deadAt=i;miss(...DMSG[d.k])}});if(this.deadAt>=0&&hyp(P.x-DEAD1[this.deadAt].x,P.y-DEAD1[this.deadAt].y)>16)this.deadAt=-1;
  if(this.secT>75&&!hint){hint=true;say('Hint: follow the gold arrows.','Pista: sigue las flechas doradas.',4)}
  if(P.x>300)next()},
 dyn(){},post(q){if(hint&&ph==='play')arrows1(q)}};

/* 2. no man's land: light is fast, sound is slow. Count from the flash to the boom. */
const CV=[[14,52,10],[84,36,10],[156,62,10],[228,40,10],[300,54,10]],CN=CV.length-1;
const S2={len:312,seed:23,start:[14,52],path:sample(CV.map(c=>[c[0],c[1]])),
 init(){this.c={ph:'idle',t:2.2,n:0,near:true,d:2,el:0,safe:false,nears:0};this.ci=0;this.legit=0;this.inC=0;this.shown=0;this.res=null;this.x2=null;this.two=0;this.dbl=0},
 walk:(x,y)=>x>3&&x<309&&y>16&&y<82,
 go(){return this.inC<0||this.c.safe},light:()=>flash?flash.a*.6:0,
 ban(){if(!hint)return'';const c=this.c;return c.ph==='danger'?L('STAY','QUÉDATE'):c.safe&&this.inC>=0?L('RUN','CORRE'):''},
 cap(){const c=this.c;if(this.inC<0)return L('Run! Get to the next big hole.','¡Corre! Llega al siguiente hoyo grande.');if(c.ph==='count')return this.two?L('Two flashes! Count each one. A short count means stay.','¡Dos destellos! Cuenta cada uno. Una cuenta corta significa: quédate.'):L('Flash! Count the seconds until the boom.','¡Destello! Cuenta los segundos hasta el estruendo.');if(this.res)return this.res;return L('Wait in the hole. Watch the hills for a flash.','Espera en el hoyo. Mira las colinas hasta ver un destello.')},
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
 fire(force){E.count&&E.count();const c=this.c;c.near=force||(c.n===0?true:c.n===1?false:c.nears>=2?false:Math.random()<(misses>=2?.42:.55));c.d=c.near?(force?1:c.n===0?2:1+Math.floor(Math.random()*2)):(c.n===1?5:4+Math.floor(Math.random()*2));c.tut=c.n<2&&!force;c.n++;c.nears=c.near?c.nears+1:0;c.ph='count';c.el=0;c.safe=false;this.shown=0;this.res=null;this.two=0;this.x2=null;if(!force&&this.ci===2&&!this.dbl&&misses<2){this.dbl=1;this.two=1;c.near=false;c.d=6;c.tut=false;c.nears=0;this.x2={el:-1.2,d:2,ph:0,t:0,sh:0}}flash={x:cam+W/sc*rnd(.25,.75),a:1};sky={txt:L('FLASH','¡DESTELLO!'),t:.95,c:AMB,sub:''};msg=null},
 boom(){const c=this.c,n=Math.max(1,Math.floor(c.d+.01)),nr=c.near;sfx(nr?'boom_near':'boom_far',nr?1:.85);boomText(secs(n));shake=nr?.3:.15;const full=c.tut||hint;
  this.res=nr?(full?L(`Boom after ${secs(n)}. A short wait: the gun is near. Stay in the hole.`,`Estruendo a los ${secs(n)}. Espera corta: el cañón está cerca. Quédate en el hoyo.`):L(`Boom after ${secs(n)}. Is the gun near or far? Stay or run.`,`Estruendo a los ${secs(n)}. ¿El cañón está cerca o lejos? Quédate o corre.`))
   :(full?L(`Boom after ${secs(n)}. A long wait: the gun is far. Run to the next big hole!`,`Estruendo a los ${secs(n)}. Espera larga: el cañón está lejos. ¡Corre al siguiente hoyo grande!`):L(`Boom after ${secs(n)}. Is the gun near or far? Stay or run.`,`Estruendo a los ${secs(n)}. ¿El cañón está cerca o lejos? Quédate o corre.`));
  if(this.two&&!nr){msg=null;this.res=L(`1st flash: boom after ${secs(n)}. That gun is far. Now run to the next big hole!`,`1.er destello: estruendo a los ${secs(n)}. Ese cañón está lejos. ¡Ahora corre al siguiente hoyo grande!`)}
  if(nr){c.ph='danger';c.t=1.5;c.sh=0;sfx('whistle',.7)}else{c.ph='idle';c.t=misses>=2?3.4:2.6;c.safe=true;later(.8,()=>hit(P.x>70?P.x-rnd(44,58):P.x+rnd(50,62),rnd(30,74),true))}},
 /* where the near shell comes down: beside the runner if he is out in the open, or else between this hole and the next */
 fall(){if(this.inC<0&&this.legit<=0)return[cl(P.x+9,6,306),cl(P.y+rnd(-5,5),30,78)];const a=CV[this.ci],b=CV[Math.min(CN,this.ci+1)],t=misses>=2?rnd(.35,.65):rnd(.2,.42);return[a[0]+(b[0]-a[0])*t+rnd(-4,4),a[1]+(b[1]-a[1])*t+rnd(-7,7)]},
 land(){const c=this.c;c.ph='idle';c.t=misses>=2?2.2:1.6;c.safe=false;this.hitOpen()},
 hitOpen(){if(this.inC<0&&this.legit<=0){const h=CV[this.ci];tween={x0:P.x,y0:P.y,x1:h[0],y1:h[1],t:0,d:.55};hold=2.6;this.res=null;miss('That gun was near. A shell lands close. You jump back into the hole and wait.','Ese cañón estaba cerca. Un proyectil cae cerca. Saltas de vuelta al hoyo y esperas.',5)}},
 update(dt){const c=this.c,was=this.inC;this.inC=CV.findIndex(k=>hyp(P.x-k[0],P.y-k[1])<k[2]-1);
  if(this.inC>=0){this.legit=0;if(this.inC>this.ci){this.ci=this.inC;sfx('tick',.6);this.res=null;if(this.ci===CN)return next()}}
  else if(was>=0&&c.safe)this.legit=misses>=2?6.5:5.5;if(this.legit>0)this.legit-=dt;
  const open=this.inC<0&&this.legit<=0&&!tween&&hold<=0;P.crouch=this.inC>=0?1:0;
  /* the hard stretch: a second gun flashes 1.2 s after the first, and it is the near one. Both counts show side by side. */
  const x=this.x2;if(x){x.el+=dt;if(x.ph===0&&x.el>=0){x.ph=1;flash={x:cam+W/sc*rnd(.25,.75),a:1};sky={txt:L('FLASH','¡DESTELLO!'),t:.8,c:AMB,sub:L('2nd flash','2.º destello')}}
   else if(x.ph===1&&x.el>=x.d){x.ph=2;x.t=1.5;sfx('boom_near',1);sfx('whistle',.7);boomText(L('2nd flash: ','2.º destello: ')+secs(2));shake=.3;this.res=null;say('2nd flash: boom after 2 seconds. That gun is near. Stay in the hole.','2.º destello: estruendo a los 2 segundos. Ese cañón está cerca. Quédate en el hoyo.',3.4)}
   else if(x.ph===2){x.t-=dt;if(x.t<=.6&&!x.sh){x.sh=1;const[a,b]=this.fall();shell(a,b,Math.max(.05,x.t),false,()=>{this.x2=null;this.hitOpen()})}}}
  if(c.ph==='idle'){if(open&&!c.safe)c.t=Math.min(c.t,.3);if(c.safe&&this.legit>0)return;/* the first flash waits while a narration clip is speaking */if(!open&&E.narr&&E.narr())return;c.t-=dt;if(c.t<=0)this.fire(open)}
  else if(c.ph==='count'){c.el+=dt;if(open&&!c.near&&c.el<2.6){c.near=true;c.tut=false;c.d=cl(Math.ceil(c.el+.05),1,2.6);this.x2=null;this.two=0}
   const y=this.x2,two=y&&y.ph===1&&y.el>.6,k=Math.floor(c.el+.001),key=k*10+(two?Math.floor(y.el+.001)+1:0);if(key>this.shown&&k<c.d+.01&&(k>0||two)){this.shown=key;sky=two?{txt:k+'  ·  '+Math.floor(y.el+.001),t:9,c:AMB,sub:L('1st flash  ·  2nd flash','1.er destello  ·  2.º destello')}:{txt:''+k,t:9,c:AMB,sub:L('seconds','segundos')};if(c.el<c.d-.05)sfx('tick',.5)}
   if(!c.near&&c.el>=3&&!this.x2)c.safe=true;if(c.el>=c.d)this.boom()}
  else if(c.ph==='danger'){c.t-=dt;if(c.t<=.6&&!c.sh){c.sh=1;const[x,y]=this.fall();shell(x,y,Math.max(.05,c.t),false,()=>this.land())}}},
 dyn(){},post(q){arrows(q,this.path)}};

/* 3. the town: a German night patrol. Three soldiers walk fixed beats with lanterns; the light stops at walls.
   Six shadows are hiding places and checkpoints. Half a second in the light: "You were spotted. Back to the last shadow." Nothing else happens.
   Each soldier is a pure function of his own clock, so the hint, the test player and the fairness check can look ahead. */
const BL=[[18,14,38,22],[66,14,36,28],[114,14,44,18],[170,14,32,26],[212,14,30,20],[12,60,34,24],[56,62,40,22],[106,48,30,36],[148,62,42,22],[200,54,36,30]],FOUNT=[160,52,4.4];
const VR=24,HALF=.52,SPOT=.5,GS=7.5,HR=4.4,NR=7,RMAX=16,NOS={say:null};
/* how far the sound of running carries: it grows the longer the runner keeps running, and it is nothing when he stands still or is in a shadow. Smaller after two misses. */
const noiseR=(u,ez)=>cl(7+5.5*u,7,RMAX)*(ez?.6:1);
/* German, English, Spanish. These five lines are the only ones spoken; only the first is shouted. */
const PHR={halt:['Halt! Wer da?','Stop! Who is there?','¡Alto! ¿Quién va?'],parole:['Parole?','Password?','¿Contraseña?'],ruhe:['Ruhe!','Quiet!','¡Silencio!'],alles:['Alles ruhig.','All quiet.','Todo tranquilo.'],weiter:['Weitergehen.','Move along.','Sigan.']};
/* the suggested way: h marks a shadow (a hiding place and a checkpoint) */
const RT=[{x:6,y:48,h:1},{x:42,y:39.8,h:1},{x:74,y:45.8,h:1},{x:104,y:45},{x:136,y:36,h:1},{x:163,y:36.6,h:1},{x:167,y:43.2},{x:188,y:44.4,h:1},{x:204,y:43.2},{x:226,y:37.8,h:1},{x:256,y:44,h:1,exit:1}],HIDES=RT.filter(n=>n.h&&!n.exit);
function mkGuard(pts,loop,off_,extra={}){const ord=loop?[...pts,pts[0]]:[...pts,...pts.slice(0,-1).reverse()],segs=[],n=ord.length-1;let t=0;const ang=i=>Math.atan2(ord[i+1][1]-ord[i][1],ord[i+1][0]-ord[i][0]);
 for(let i=0;i<n;i++){const a=ord[i],b=ord[i+1],an=ang(i),pa=ang((i-1+n)%n),d=hyp(b[0]-a[0],b[1]-a[1]);
  if(a[2]){segs.push({t0:t,t1:t+a[2],x0:a[0],y0:a[1],x1:a[0],y1:a[1],a0:pa,a1:an,pause:1,say:'alles'});t+=a[2]}
  segs.push({t0:t,t1:t+d/GS,x0:a[0],y0:a[1],x1:b[0],y1:b[1],a0:a[2]?an:pa,a1:an,say:extra[i]||(a[2]?'weiter':null)});t+=d/GS}
 return{segs,cycle:t,off:off_,tg:off_,meter:0,freeze:0,bub:null,cur:null,dist:99,hn:0,bn:0,rate:1,r0:1,inv:null,deaf:0,seg:null}}
function gat(k,t){t=((t%k.cycle)+k.cycle)%k.cycle;let s=k.segs[0];for(const e of k.segs)if(t>=e.t0&&t<e.t1){s=e;break}const u=(t-s.t0)/(s.t1-s.t0);
 /* at a corner he stops, sweeps the lantern left and right, then turns to walk on */
 if(s.pause)return{x:s.x0,y:s.y0,a:u<.7?s.a0+Math.sin(u/.7*TAU)*.6:s.a0+angd(s.a0,s.a1)*((u-.7)/.3),moving:false,s,st:t-s.t0};
 return{x:s.x0+(s.x1-s.x0)*u,y:s.y0+(s.y1-s.y0)*u,a:s.a0+angd(s.a0,s.a1)*Math.min(1,(t-s.t0)/.35),moving:true,s,st:t-s.t0}}
const mkGuards=()=>[mkGuard([[61,18,1.5],[61,48],[51,57],[51,80,1.5]],false,7,{4:'ruhe'}),mkGuard([[142,42],[180,44],[180,58],[142,58,1.2]],true,3,{2:'ruhe',0:'alles'}),mkGuard([[207,18,1.5],[207,47],[244,47,1.5]],false,12,{1:'ruhe'})].map((k,i)=>(k.i=i,k));
/* where a ray from (x,y) toward angle a stops: at a wall, the fountain, or the end of the light */
function ray(x,y,a,len){const dx=Math.cos(a),dy=Math.sin(a);let best=len;for(const b of BL){let t0=0,t1=best,ok=true;for(const[o,d,lo,hi]of[[x,dx,b[0],b[0]+b[2]],[y,dy,b[1],b[1]+b[3]]]){if(Math.abs(d)<1e-9){if(o<lo||o>hi){ok=false;break}}else{let u=(lo-o)/d,v=(hi-o)/d;if(u>v)[u,v]=[v,u];t0=Math.max(t0,u);t1=Math.min(t1,v);if(t0>t1){ok=false;break}}}if(ok&&t0<best)best=t0}
 const fx_=FOUNT[0]-x,fy_=FOUNT[1]-y,p=fx_*dx+fy_*dy,q=fx_*fx_+fy_*fy_-p*p,r2=FOUNT[2]*FOUNT[2];if(p>0&&q<r2){const t=p-Math.sqrt(r2-q);if(t>0&&t<best)best=t}return best}
function sees(c,px,py,inf=0){const dx=px-c.x,dy=py-c.y,d=hyp(dx,dy);if(d<3.2)return true;if(d>VR+inf)return false;const a=Math.atan2(dy,dx);if(d>NR+inf*.6&&Math.abs(angd(c.a,a))>HALF+inf*.03)return false;return ray(c.x,c.y,a,d)>=d-.01}
const inHide=(x,y)=>x>249.5||RT.some(n=>n.h&&hyp(x-n.x,y-n.y)<HR);
function legFrom(i){const pts=[RT[i]];let j=i+1;while(j<RT.length){pts.push(RT[j]);if(RT[j].h)break;j++}let len=0;const cum=[0];for(let k=1;k<pts.length;k++){len+=hyp(pts[k].x-pts[k-1].x,pts[k].y-pts[k-1].y);cum.push(len)}
 return{pts,len,end:j,pos(d){d=cl(d,0,len);let k=1;while(k<pts.length-1&&cum[k]<d)k++;const u=(d-cum[k-1])/((cum[k]-cum[k-1])||1);return[pts[k-1].x+(pts[k].x-pts[k-1].x)*u,pts[k-1].y+(pts[k].y-pts[k-1].y)*u]}}}
const LEG=RT.map((n,i)=>n.h&&i<RT.length-1?legFrom(i):null);
/* would a runner who leaves a shadow now and runs straight to the next one be seen or heard on the way? clk holds each soldier's clock.
   It assumes every soldier stays on his beat at his present pace. It checks a start a tenth of a second early, a prompt start and a start a quarter second late (one glimpse is enough to stop a soldier and fill his ring). Margins: 3 units of extra sight, 1.5 units of extra hearing. */
function crossOk(lg,G,clk,ez,r0=0){const D=lg.len/(SPEED*.92)+.5;for(let u=0;u<D;u+=.06)for(const late of[-.1,0,.25]){const ur=Math.max(0,u-late),[x,y]=lg.pos(ur*SPEED*(late>0?.92:1));if(inHide(x,y))continue;const R=noiseR(r0+u,ez)+1.5;for(let i=0;i<G.length;i++){const c=gat(G[i],clk[i]+u*G[i].rate);if(sees(c,x,y,3)||hyp(c.x-x,c.y-y)<R)return false}}return true}
/* the hint (WAIT / GO) and the test player use this. While a soldier is off his beat, looking for a noise, the answer is always "wait". */
function safeNow(i,G){if(i>=RT.length-1||!LEG[i])return true;if(G.some(k=>k.inv||k.freeze>0||k.meter>0))return false;return crossOk(LEG[i],G,G.map(k=>k.tg),misses>=2,S3.run||0)}
/* the fairness check. For every crossing it tries a start every 0.1 s over four minutes of patrol and counts the starts that get across unseen and unheard.
   What it shows: with all soldiers on their beats at one steady pace (o.rate, default 1; the game varies the pace between 0.9 and 1.12, and 0.8 times that after two misses)
   and at the given starting phases (o.phase shifts each soldier's clock), every crossing has clear starts and the wait for one is never over 30 s.
   What it cannot show: every mix of paces at once, or a soldier who has left his beat to look for a noise. Those cases rest on two rules instead:
   a shadow is always safe, and a soldier who goes to look always walks back to the exact place he left within about 10 seconds. */
function fair(span=240,o={}){const gs=mkGuards(),rate=o.rate||1,ez=!!o.ease,out=[],r1=v=>Math.round(v*10)/10;gs.forEach((k,i)=>{k.rate=rate;if(o.phase)k.off+=o.phase[i]||0});
 for(let i=0;i<RT.length-1;i++){const lg=LEG[i];if(!lg)continue;const good=[];for(let t=0;t<=span;t+=.1)if(crossOk(lg,gs,gs.map(k=>k.off+t*rate),ez))good.push(t);
  let wait=good.length?good[0]:span,wins=good.length?1:0,run=0,best=0;for(let k=1;k<good.length;k++){if(good[k]-good[k-1]>.15){wait=Math.max(wait,good[k]-good[k-1]);wins++;run=0}else run+=.1;if(run>best)best=run}
  out.push({leg:i+'>'+lg.end,len:r1(lg.len),cross:r1(lg.len/SPEED),goodStarts:good.length,windows:wins,longestWindow:r1(best),longestWait:r1(wait),ok:good.length>0&&wait<=30})}return out}
/* a German soldier from above, facing right: field-grey coat, a helmet with a wide skirt at the back, a lantern in one hand. Used when img/ger.png is missing. */
function german(q,x,y,a,w,moving,k=1.5){q.save();q.translate(x,y);q.fillStyle='rgba(0,3,6,.45)';q.beginPath();q.ellipse(.7,.9,2.2*k,2.2*k,0,0,TAU);q.fill();q.rotate(a);q.scale(k,k);const s=moving?Math.sin(w*9)*1.1:0;
 q.fillStyle='#16170f';q.beginPath();q.ellipse(s,-.95,1.15,.6,0,0,TAU);q.ellipse(-s,.95,1.15,.6,0,0,TAU);q.fill();
 q.fillStyle='#89958d';q.strokeStyle='#0c0e0c';q.lineWidth=.3;q.beginPath();q.ellipse(-.1,0,1.35,2.5,0,0,TAU);q.fill();q.stroke();
 q.fillStyle='#667069';q.fillRect(-1.75,-1.1,.9,2.2);q.strokeRect(-1.75,-1.1,.9,2.2);
 q.strokeStyle='#3c423d';q.lineWidth=.5;q.beginPath();q.moveTo(.3,2.1);q.lineTo(1.7,2.5);q.stroke();q.fillStyle='#ffdf9a';q.strokeStyle='#3a2c12';q.lineWidth=.2;q.beginPath();q.arc(2,2.6,.55,0,TAU);q.fill();q.stroke();
 q.fillStyle='#6f7b73';q.strokeStyle='#0c0e0c';q.lineWidth=.3;q.beginPath();q.moveTo(1.75,0);q.quadraticCurveTo(1.5,-1.25,.2,-1.4);q.lineTo(-1.2,-1.95);q.quadraticCurveTo(-2.25,0,-1.2,1.95);q.lineTo(.2,1.4);q.quadraticCurveTo(1.5,1.25,1.75,0);q.closePath();q.fill();q.stroke();
 q.fillStyle='#9ba79f';q.beginPath();q.ellipse(.15,0,1.2,1.08,0,0,TAU);q.fill();q.fillStyle='#343b36';q.beginPath();q.arc(.25,-1.12,.2,0,TAU);q.arc(.25,1.12,.2,0,TAU);q.fill();q.restore()}
/* the same figure from the sprite sheet (9 frames of 160 px: 0-7 walk, 8 stand), drawn at the runner's size */
function ger(q,x,y,a,t,moving){if(!GER.ok)return german(q,x,y,a,t,moving);const d=12;q.fillStyle='rgba(0,3,6,.5)';q.beginPath();q.ellipse(x+.9,y+1.2,d*.25,d*.2,.6,0,TAU);q.fill();q.save();q.translate(x,y);q.rotate(a);q.drawImage(GER,(moving?Math.floor(t*6.2)%8:8)*160,0,160,160,-d/2,-d/2,d,d);q.restore();q.strokeStyle='rgba(176,214,232,.42)';q.lineWidth=.26;q.lineCap='round';q.beginPath();q.arc(x,y,d*.27,3.45,4.75);q.stroke()}
function hideMark(q,x,y){q.fillStyle='rgba(3,5,10,.6)';q.beginPath();q.arc(x,y,HR,0,TAU);q.fill();q.setLineDash([1.3,1.5]);q.strokeStyle='rgba(255,176,46,.7)';q.lineWidth=.36;q.beginPath();q.arc(x,y,HR+.2,0,TAU);q.stroke();q.setLineDash([])}
/* a speech bubble in screen pixels: the German line, and its meaning underneath in the player's language */
function bubble(q,X,Y,p,hot,Yb=Y){const de='“'+p[0]+'”',me=L(p[1],p[2]),small=W<520,f1=`700 ${small?15:18}px ${SANS}`,f2=`italic ${small?12:14}px ${SANS}`;q.font=f1;const w1=q.measureText(de).width;q.font=f2;const w=Math.max(w1,q.measureText(me).width)+18,h=small?42:50;
 const x=cl(X-w/2,6,W-w-6);let y=Y-h-16;if(y<64)y=Yb+22;const bg=hot?'#fff3d6':'#e9e2cf';q.fillStyle=bg;q.strokeStyle=hot?AMB:'#14120f';q.lineWidth=2;q.beginPath();q.roundRect?q.roundRect(x,y,w,h,6):q.rect(x,y,w,h);q.fill();q.stroke();
 q.beginPath();const tx=cl(X,x+12,x+w-12);if(y<Y){q.moveTo(tx-6,y+h-1);q.lineTo(tx,y+h+9);q.lineTo(tx+6,y+h-1)}else{q.moveTo(tx-6,y+1);q.lineTo(tx,y-9);q.lineTo(tx+6,y+1)}q.fillStyle=bg;q.fill();
 q.fillStyle='#14120f';q.textAlign='center';q.textBaseline='alphabetic';q.font=f1;q.fillText(de,x+w/2,y+(small?18:22));q.font=f2;q.fillStyle='#3a352a';q.fillText(me,x+w/2,y+h-(small?8:9))}
const S3={len:256,seed:37,start:[RT[0].x,RT[0].y],path:sample(RT.map(n=>[n.x,n.y])),
 init(){this.G=mkGuards();this.cpi=0;this.ni=0;this.going=false;this.speak=null;this.speakT=0;this.vk='';this.haltT=0;this.log=[];this.maxM=0;this.run=0;this.R=0;this.hailT=10;this.heardN=0;this.fl={t:3.5,on:0,x:0};say('A German night patrol has slipped into the empty town. Stay in the shadows.','Una patrulla nocturna alemana entró sin ruido al pueblo vacío. Quédate en las sombras.',6.5)},
 walk:(x,y)=>x>3&&x<260&&y>15.5&&y<84&&!BL.some(b=>x>b[0]-1.7&&x<b[0]+b[2]+1.7&&y>b[1]-1.7&&y<b[1]+b[3]+1.7)&&hyp(x-FOUNT[0],y-FOUNT[1])>FOUNT[2]+1.7,
 hid:()=>inHide(P.x,P.y),alert(){return this.G.some(k=>k.meter>0)},heard(){return this.G.some(k=>k.inv&&k.inv.ph!=='back')},said(){return this.speak||''},
 go(){return!this.hid()||safeNow(this.cpi,this.G)},light:()=>0,
 aim(){const n=RT[Math.min(RT.length-1,(bot?this.ni:this.cpi)+1)];return[n.x,n.y]},
 ban(){if(!hint||!this.hid()||this.alert())return'';return safeNow(this.cpi,this.G)?L('GO','CORRE'):L('WAIT','ESPERA')},
 capc(){return this.alert()||(this.heard()&&!this.hid())?'warn':''},
 cap(){return this.alert()?L('A soldier is looking at you. Get into a shadow!','Un soldado te está mirando. ¡Métete en una sombra!'):this.heard()?(this.hid()?L('A soldier heard you. Stay in the shadow until he goes back.','Un soldado te oyó. Quédate en la sombra hasta que regrese.'):L('A soldier heard you running. Get into a shadow!','Un soldado te oyó correr. ¡Métete en una sombra!')):this.hid()?L('You are in a shadow. Wait until the soldier looks away. Then run.','Estás en una sombra. Espera a que el soldado mire a otro lado. Luego corre.'):L('Stay out of the lantern light. Running makes noise. Get to the next shadow.','No entres en la luz de la linterna. Correr hace ruido. Llega a la siguiente sombra.')},
 /* the test player: wait in each shadow until the whole crossing is clear, then go */
 bot(){const here=RT[this.ni];if(!this.going&&here.h&&hyp(P.x-here.x,P.y-here.y)<1.2&&safeNow(this.ni,this.G)){this.going=true;TEST&&this.log.push({t:+T.toFixed(2),GO:this.ni,x:+P.x.toFixed(1),y:+P.y.toFixed(1),g:this.G.map(k=>k.cur?[+k.cur.x.toFixed(1),+k.cur.y.toFixed(1),+k.cur.a.toFixed(2),+k.cur.st.toFixed(2),+k.rate.toFixed(2),+k.tg.toFixed(2)]:0)})}const tg=this.going?RT[this.ni+1]:here,ix=tg.x-P.x,iy=tg.y-P.y,d=hyp(ix,iy);if(d<.6){if(this.going){this.ni++;if(RT[this.ni].h)this.going=false}return null}return[ix,iy,d+.01]},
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
 marks(q){for(const h of HIDES)hideMark(q,h.x,h.y)},
 holes(hole){for(const k of this.G)if(k.cur)hole(k.cur.x,k.cur.y,2,10,.45)},
 spotted(k){for(const o of this.G)o.meter=0;k.freeze=1.8;k.bn++;k.bub={k:'parole',t:2.4};const c=RT[this.cpi];P.x=c.x;P.y=c.y;this.ni=this.cpi;this.going=false;tween=null;hold=1.4;fade=calm?0:1;cam=camTarget();TEST&&this.log.push({t:+T.toFixed(1),who:k.i,inv:k.inv?k.inv.ph:'',gx:+k.cur.x.toFixed(1),gy:+k.cur.y.toFixed(1),ga:+k.cur.a.toFixed(2),x:+P.x.toFixed(1),y:+P.y.toFixed(1),rate:+k.rate.toFixed(2),st:+k.cur.st.toFixed(2),pause:!!k.cur.s.pause});sfx('spot',.8);miss('You were spotted. Back to the last shadow.','Te vieron. Vuelve a la última sombra.',4.5,true)},
 update(dt){const G=this.G,hid=inHide(P.x,P.y),ez=misses>=2;for(let i=this.cpi+1;i<RT.length-1;i++)if(RT[i].h&&hyp(P.x-RT[i].x,P.y-RT[i].y)<HR){this.cpi=i;if(!bot)this.ni=i}
  /* the sound of running */
  if(P.moving&&!hid)this.run+=dt;else this.run=Math.max(0,this.run-dt*3);const R=this.R=P.moving&&!hid?noiseR(this.run,ez):0;
  let best=null,dmin=99,mm=0;
  for(const k of G){let c;if(k.deaf>0)k.deaf-=dt;
   if(k.inv){/* he heard something: wait a moment, walk to the place, look around, say "all quiet", walk back to his beat */
    const v=k.inv;if(k.meter<=0&&k.freeze<=0){v.t+=dt;
     if(v.ph==='wait'){if(v.t>(ez?1.4:.9)){v.ph='go';v.t=0}}
     else if(v.ph==='go'){const dx=v.x-v.cx,dy=v.y-v.cy,d=hyp(dx,dy)||1;v.a+=cl(angd(v.a,Math.atan2(dy,dx)),-2.4*dt,2.4*dt);const sp=GS*dt,nx=v.cx+dx/d*sp,ny=v.cy+dy/d*sp;if(d<1.5||v.t>3.2||!this.walk(nx,ny)){v.ph='look';v.t=0;v.a0=v.a}else{v.cx=nx;v.cy=ny}}
     else if(v.ph==='look'){v.a=v.a0+Math.sin(v.t*2.4)*.8;if(v.t>2.6){v.ph='back';v.t=0;k.bub={k:'alles',t:2};k.bn++}}
     else{const dx=v.ox-v.cx,dy=v.oy-v.cy,d=hyp(dx,dy);if(d<GS*dt+.05){k.inv=null;k.deaf=3}else{v.a+=cl(angd(v.a,Math.atan2(dy,dx)),-3*dt,3*dt);v.cx+=dx/d*GS*dt;v.cy+=dy/d*GS*dt}}}
    c=k.cur=k.inv?{x:v.cx,y:v.cy,a:v.a,moving:(v.ph==='go'||v.ph==='back')&&k.meter<=0&&k.freeze<=0,s:NOS,st:0}:gat(k,k.tg)}
   else{c=k.cur=gat(k,k.tg);if(c.s!==k.seg){k.seg=c.s;if(c.s.pause)k.r0=rnd(.9,1.12)}k.rate=k.r0*(ez?.8:1)}
   const vis=!hid&&hold<=0&&sees(c,P.x,P.y),was=k.meter>0;if(vis)k.meter+=dt;else k.meter=Math.max(0,k.meter-dt*1.5);if(k.meter>0&&!was){k.hn++;TEST&&this.log.push({t:+T.toFixed(2),ring:k.i,x:+P.x.toFixed(1),y:+P.y.toFixed(1),gx:+c.x.toFixed(1),gy:+c.y.toFixed(1),ga:+c.a.toFixed(2),st:+c.st.toFixed(2),ni:this.ni,going:this.going,rate:+k.rate.toFixed(2),inv:k.inv?k.inv.ph:''})}
   if(k.freeze>0)k.freeze-=dt;else if(k.meter<=0&&!k.inv)k.tg+=dt*k.rate;if(k.bub){k.bub.t-=dt;if(k.bub.t<=0)k.bub=null}
   const d=k.dist=hyp(P.x-c.x,P.y-c.y);dmin=Math.min(dmin,d);mm=Math.max(mm,k.meter);
   if(!k.inv&&k.meter<=0&&k.freeze<=0&&k.deaf<=0&&R>0&&d<R){k.inv={ph:'wait',t:0,x:P.x,y:P.y,cx:c.x,cy:c.y,a:c.a,a0:c.a,ox:c.x,oy:c.y};k.bub={k:'ruhe',t:1.8};k.bn++;this.heardN++;TEST&&this.log.push({t:+T.toFixed(1),heard:k.i,d:+d.toFixed(1),R:+R.toFixed(1),run:+this.run.toFixed(2),x:+P.x.toFixed(1),y:+P.y.toFixed(1),gx:+c.x.toFixed(1),gy:+c.y.toFixed(1)})}
   const par=k.bub&&k.bub.k==='parole';k.key=par?'parole':k.meter>0?'halt':k.bub?k.bub.k:!k.inv&&c.s.say&&c.st>.2&&c.st<2.7&&d<44?c.s.say:null;k.vid=k.key?k.i+k.key+(par?'b'+k.bn:k.meter>0?'h'+k.hn:k.bub?'b'+k.bn:c.s.t0+'/'+Math.floor(k.tg/k.cycle)):'';
   if(k.key&&(!best||d<best.dist))best=k;if(k.meter>=SPOT){mm=SPOT;this.spotted(k);break}}
  /* two soldiers who come within call of each other sometimes trade "Alles ruhig." */
  if(this.hailT>0)this.hailT-=dt;else for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){const A=G[i],B=G[j];if(A.inv||B.inv||A.meter>0||B.meter>0||A.bub||B.bub||!A.cur||!B.cur)continue;const dx=B.cur.x-A.cur.x,dy=B.cur.y-A.cur.y,d=hyp(dx,dy);if(d<32&&ray(A.cur.x,A.cur.y,Math.atan2(dy,dx),d)>=d-.01){this.hailT=rnd(20,32);if(Math.random()<.75){A.bub={k:'alles',t:1.8};A.bn++;later(1.3,()=>{if(!B.bub&&B.meter<=0){B.bub={k:'alles',t:1.8};B.bn++}})}}}
  if(this.haltT>0)this.haltT-=dt;
  /* one voice at a time: the nearest soldier who is speaking. "Halt!" is the only loud one. */
  if(best){this.speak=best.key;this.speakT=4;if(best.vid!==this.vk){this.vk=best.vid;const h=best.key==='halt';if(!h||this.haltT<=0){voice('ger_'+best.key,h?1:.5,h||best.key==='parole');if(h)this.haltT=2.5}}}else if(this.speak&&(this.speakT-=dt)<=0)this.speak=null;
  this.maxM=Math.max(this.maxM,mm);vol('rboots',Math.pow(cl(1-dmin/48,0,1),2)*.5);vol('rheart',Math.max(cl(mm/SPOT,0,1),cl(1-(dmin-8)/12,0,1)*.55)*.85);
  /* one far-off flare, only scenery: it lights nothing and asks nothing of the player */
  const f=this.fl;f.t-=dt;if(!f.on&&f.t<=0){f.on=1;f.t=4.2;f.x=cam+W/sc*.8;sfx('flare',.3)}else if(f.on===1&&f.t<=0)f.on=2;
  P.crouch=hid&&!P.moving?1:0;if(P.x>this.len-5)next()},
 dyn(){},
 post(q){const G=this.G,vw=W/sc;
  if(hint&&ph==='play'){let j=this.cpi+1;while(j<RT.length-1&&!RT[j].h)j++;const h=RT[j];q.save();q.strokeStyle=AMB;q.lineWidth=.7;q.lineCap='round';q.lineJoin='round';let px=P.x,py=P.y,n=0;for(let i=RT.findIndex((r,ii)=>ii>this.cpi&&hyp(r.x-P.x,r.y-P.y)>2);i<=j&&i>0;i++){const r=RT[i],d=hyp(r.x-px,r.y-py),a=Math.atan2(r.y-py,r.x-px);for(let u=4;u<d-2;u+=4){q.globalAlpha=cl(1-n/14,.3,1);n++;q.save();q.translate(px+Math.cos(a)*u,py+Math.sin(a)*u);q.rotate(a);q.beginPath();q.moveTo(-1.3,-1.6);q.lineTo(.9,0);q.lineTo(-1.3,1.6);q.stroke();q.restore()}px=r.x;py=r.y}q.globalAlpha=1;if(!h.exit){q.lineWidth=.5;q.beginPath();q.arc(h.x,h.y,HR+1.2+(calm?0:Math.sin(clock*5)*.4),0,TAU);q.stroke()}q.restore()}
  q.setLineDash([1.3,1.5]);q.strokeStyle='rgba(255,176,46,.5)';q.lineWidth=.36;for(const h of HIDES){q.beginPath();q.arc(h.x,h.y,HR+.2,0,TAU);q.stroke()}q.setLineDash([]);
  for(const k of G){const c=k.cur||(k.cur=gat(k,k.tg));if(c.x<cam-30||c.x>cam+vw+30)continue;if(c.moving&&k.meter<=0&&k.dist<48&&!calm){const u=(k.tg*1.6)%1;q.strokeStyle=`rgba(233,226,207,${(1-u)*.3*cl(1-k.dist/48,0,1)})`;q.lineWidth=.25;q.beginPath();q.arc(c.x,c.y,2.5+u*5,0,TAU);q.stroke()}ger(q,c.x,c.y,c.a,k.inv?clock:k.tg,c.moving&&k.meter<=0)}
  /* lantern light: a soft cone that stops at walls, and a small circle round the soldier */
  q.globalCompositeOperation='lighter';for(const k of G){const c=k.cur;if(c.x<cam-30||c.x>cam+vw+30)continue;const hot=k.meter>0,gr=q.createRadialGradient(c.x,c.y,1,c.x,c.y,VR);gr.addColorStop(0,hot?'rgba(255,224,160,.5)':'rgba(255,196,120,.36)');gr.addColorStop(.7,hot?'rgba(255,214,140,.26)':'rgba(255,190,110,.16)');gr.addColorStop(1,'rgba(255,190,110,0)');q.fillStyle=gr;q.beginPath();q.moveTo(c.x,c.y);for(let i=0;i<=22;i++){const a=c.a-HALF+i/22*HALF*2,d=ray(c.x,c.y,a,VR);q.lineTo(c.x+Math.cos(a)*d,c.y+Math.sin(a)*d)}q.closePath();q.fill();glow(q,c.x,c.y,NR+1.5,hot?.34:.24,'255,196,120');
   glow(q,c.x+Math.cos(c.a)*2.6-Math.sin(c.a)*3.4,c.y+Math.sin(c.a)*2.6+Math.cos(c.a)*3.4,5,.55,'255,200,120')}
  const f=this.fl;if(f.on===1){const el=4.2-f.t,y=el<1?13-el*8:5+(el-1)*.7,a=el<1?el:cl(f.t/1.6,0,1);glow(q,f.x,y,11,a*.5,'255,244,214');glow(q,f.x,y,2.2,a,'255,250,235')}
  q.globalCompositeOperation='source-over';
  /* shown fairly: a ring for how far the runner's noise carries, and a "?" over a soldier who has heard it */
  if(this.R>0&&ph==='play'){q.strokeStyle='rgba(233,226,207,.34)';q.lineWidth=.3;q.setLineDash([1.1,1.3]);q.beginPath();q.arc(P.x,P.y,this.R,0,TAU);q.stroke();q.setLineDash([])}
  for(const k of G)if(k.inv&&k.inv.ph!=='back'&&k.meter<=0){const c=k.cur,y=c.y-8;q.fillStyle=AMB;q.strokeStyle='#14120f';q.lineWidth=.35;q.beginPath();q.arc(c.x,y,2.5,0,TAU);q.fill();q.stroke();q.fillStyle='#14120f';q.font='700 3.8px '+SANS;q.textAlign='center';q.textBaseline='middle';q.fillText('?',c.x,y+.25)}
  /* the notice ring: it fills in half a second */
  for(const k of G)if(k.meter>0){const c=k.cur;q.strokeStyle='rgba(13,15,11,.8)';q.lineWidth=1.3;q.beginPath();q.arc(c.x,c.y,4.6,0,TAU);q.stroke();q.strokeStyle=AMB;q.lineWidth=.8;q.beginPath();q.arc(c.x,c.y,4.6,-1.5708,-1.5708+TAU*cl(k.meter/SPOT,0,1));q.stroke()}},
 over(q){for(const k of this.G)if(k.key&&k.cur){const X=(k.cur.x-cam)*sc,Y=k.cur.y*sc;if(X>-40&&X<W+40){/* a soldier with a "?" over his head: the bubble sits above the "?", never on it */const qm=k.inv&&k.inv.ph!=='back'&&k.meter<=0;bubble(q,X,Y-(qm?11.2:5)*sc,PHR[k.key],k.key==='halt'||k.key==='parole',Y-5*sc)}}}};

/* 4. the front line: find the captain, hear a gun with no flash, hand over the message */
const M4=[[-4,52],[26,52],[40,34],[58,34],[58,46],[78,46],[78,34],[98,34],[98,46],[118,46],[118,34],[138,34],[138,46],[158,46],[158,34],[178,34],[178,46],[198,46],[198,34],[204,34]],D4=[[[68,46],[68,64]],[[108,46],[108,64]],[[188,46],[188,64]]],CAP=[188,63];
const S4={len:210,seed:51,start:[5,52],path:sample([...M4.slice(0,17),[188,46],CAP]),polys:[M4,...D4],lamps:[[181.5,60.5,0]],
 init(){this.wrong=-1;this.heard=false;this.told=0;this.pt=3.5;this.q=0},walk(x,y){return x>3&&near(x,y,this.polys,4)},go:()=>true,light:()=>ph==='done'?.5:0,ban:()=>'',
 cap(){return act?L('You found the captain. Give the message.','Encontraste al capitán. Entrega el mensaje.'):hint?L('Hint: follow the gold arrows to the captain.','Pista: sigue las flechas doradas hasta el capitán.'):L('Find the dugout with the sign “Captain.”','Busca el refugio con el letrero “Capitán”.')},
 paint(q,r){ground(q,this.len,'#1b2019',r);for(const y of[9,15,21])wire(q,[[0,y],[50,y+2],[110,y-1],[170,y+2],[210,y]],r);
  for(let i=0;i<26;i++){const x=r()*this.len,y=r()<.6?4+r()*20:66+r()*26;if(!near(x,y,this.polys,12)&&!D4.some(d=>hyp(x-d[1][0],y-70)<13))crater(q,x,y,1.3+r()*3,r)}
  for(const d of D4){const x=d[1][0];q.fillStyle='#13150e';q.strokeStyle='#d8d0b6';q.lineWidth=.5;wob(q,[[x-9,62],[x+9,62],[x+9,76],[x-9,76]],r,.4,true);q.fill();q.stroke();q.strokeStyle='rgba(233,226,207,.18)';q.lineWidth=.22;q.beginPath();for(let k=x-8;k<x+9;k+=2){q.moveTo(k,62.6);q.lineTo(k,75.4)}q.stroke()}
  trench(q,this.polys,5.5,r);q.strokeStyle='rgba(233,226,207,.55)';q.lineWidth=.45;q.beginPath();for(const x0 of[40,78,118,158,198])for(let x=x0+2;x<x0+(x0===198?6:19);x+=3){q.moveTo(x,27.2);q.lineTo(x+1.6,27.2)}q.stroke();
  sign(q,82,58,L('STORES','ALMACÉN'));sign(q,121,58,L('COOK','COCINA'));sign(q,174,58,L('CAPTAIN','CAPITÁN'),true);
  title(q,8,34,NAMES[3]);note(q,6,45,L('From the town','Del pueblo'),'left',2.6);note(q,105,5.5,L('No man’s land','Tierra de nadie'),'center',2.6)},
 update(dt){[0,1].forEach(i=>{const e=D4[i][1];if(hyp(P.x-e[0],P.y-e[1])<5.5&&this.wrong!==i){this.wrong=i;miss('This is not the captain’s dugout. Read the signs.','Este no es el refugio del capitán. Lee los letreros.')}});if(this.wrong>=0&&P.y<50)this.wrong=-1;
  /* pressure while the player reads the signs: shells come down out in no man's land, never in the trench. Fewer after two misses; none near the ending. */
  /* the hold: nothing may light the ground near the "no flash" lesson. New shells stop well before the spot; the boom waits until the sky has been dark for 2 s; nothing else is fired until the message is gone (see hush()). */
  this.q=shells.length||mg||trc.length||bursts.some(b=>b.t<1.2)?0:this.q+dt;
  if(!this.heard&&P.x<96){this.pt-=dt;if(this.pt<=0){this.pt=misses>=2?rnd(9,12):rnd(4,6.5);sfx('whistle',.45);shell(cl(P.x+rnd(-22,26),10,200),rnd(7,18),.9,false)}}
  if(!this.heard&&P.x>124&&this.q>=2)this.hear();act=hyp(P.x-CAP[0],P.y-CAP[1])<6;if(act&&msg&&!this.told){this.told=1;msg=null}},
 /* the lesson: a boom with no flash. A moment later the shell comes down out in no man's land, well away from the trench. */
 hush(){return this.heard?!!msg:P.x>=84},
 hear(){this.heard=true;sfx('boom_near',.95);boomText();shake=.3;say('Boom! But you saw no flash. Where is that gun?','¡Bum! Pero no viste ningún destello. ¿Dónde está ese cañón?',6.5,'warn');E.onHear&&E.onHear();const x=cl(P.x+16,24,196);later(.7,()=>{sfx('whistle',.6);shell(x,13,.9,false)})},
 dyn(q){man(q,191.5,68,-2.2,0,1.25,true)},post(q){arrows(q,this.path)}};
const ST=[S1,S2,S3,S4];

/* ---------- flow ---------- */
/* the sounds that belong to one part: a far rumble of guns in no man's land and at the front; boots and a heartbeat in the town (no heartbeat in calm mode) */
function amb(){off('rsteps');si===1||si===3?on('rrum','rumble',.2):off('rrum');if(si===2){on('rboots','boots',0);calm?off('rheart'):on('rheart','heart',0)}else{off('rboots');off('rheart')}}
function enter(i,from){si=i;st=ST[i];layer=null;misses=0;hint=false;hold=0;tween=null;sky=null;flash=null;act=false;msg=null;ptr=null;jobs=[];mg=null;trc=[];mgT=rnd(5,9);keys.clear();fxClear();P.x=st.start[0];P.y=st.start[1];P.a=0;P.w=0;P.crouch=0;P.moving=false;prog=0;st.init();if(from&&st.resume&&S.run&&S.run.cp)st.resume(S.run.cp);cam=camTarget();fade=calm?0:1;intro=2.8;if(i===1||i===3)fxWarm();if(ph==='play'){S.run={si:i,t:Math.round(T),sk:skipped?1:0,cp:st.cp||0};save();amb();E.onStage(i,st.cp||0)}}
function next(){off('rsteps');if(si>=3)return;sfx('good',.5);enter(si+1)}
function begin(from){audio();ph='play';T=from?S.run.t||0:0;skipped=!!(from&&S.run.sk);clock=0;enter(from?cl(S.run.si|0,0,3):0,from);on('rrain','rain',.22);on('rwind','wind',.14);$('#rcard').hidden=true;try{cv.focus({preventScroll:true})}catch(e){}if(innerWidth<=860&&!TEST)try{box.parentNode.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})}catch(e){}sync();if(!TEST)kick()}
function give(){if(ph!=='play'||!act)return;audio();ph='done';hush();keys.clear();ptr=null;const t=Math.round(T);let best=S.runBest;if(!skipped&&(best==null||t<best))best=S.runBest=t;S.run=null;save();good();card(true,t,best);sync();E.onDone(t,best,skipped)}
function skip(){if(ph!=='play')return;audio();skipped=true;if(si<3)return next();off('rsteps');P.moving=false;if(!st.heard)st.hear();P.x=CAP[0];P.y=CAP[1]-3;tween=null;hold=0;cam=camTarget();sync()}
function back(){if(ph!=='play'||!st.back)return;audio();st.back();sync();try{cv.focus({preventScroll:true})}catch(e){}}
const doneText=()=>L('Near the end you heard a boom, but you saw no flash. A hidden gun cannot be found by watching for a flash. The next stations show how soldiers found one by sound.','Cerca del final oíste un estruendo, pero no viste ningún destello. Un cañón escondido no se puede encontrar buscando un destello. Las siguientes estaciones muestran cómo los soldados lo encontraban con el sonido.');
function card(fin,t,best){const c=$('#rcard');c.hidden=false;const sv=S.run&&(S.run.si>0||S.run.cp>0);
 c.innerHTML=fin?`<h3>${L('Message delivered!','¡Mensaje entregado!')}</h3><p class="rbig">${L('Your time','Tu tiempo')}: <b>${fmt(t)}</b>${best!=null?` &nbsp; ${L('Best time','Mejor tiempo')}: <b>${fmt(best)}</b>`:''}</p>${skipped?`<p class="rsm">${L('A best time is saved only when you do not skip a part.','El mejor tiempo se guarda solo si no saltas ninguna parte.')}</p>`:''}<p>${doneText()}</p><div class="rrow"><button type="button" id="rgo">${L('Run again','Correr otra vez')}</button></div>`
 :`<h3>${L('The runner','El mensajero')}</h3><p>${L('The telephone wire is cut. Carry the message to the captain before dawn.','El cable del teléfono está cortado. Lleva el mensaje al capitán antes del amanecer.')}</p><p class="rsm">${L('Keyboard: arrow keys or W A S D. Touch: hold your finger where you want to go.','Teclado: flechas o W A S D. Pantalla táctil: mantén el dedo donde quieres ir.')}</p><p class="rsm">${L('The trench names in this game are invented.','Los nombres de las trincheras de este juego son inventados.')}</p>${S.runBest!=null?`<p class="rsm">${L('Your best time','Tu mejor tiempo')}: <b>${fmt(S.runBest)}</b></p>`:''}<div class="rrow">${sv?`<button type="button" id="rcon" class="go">${L('Continue: part','Continuar: parte')} ${S.run.si+1}</button><button type="button" id="rgo">${L('Start again','Empezar de nuevo')}</button>`:`<button type="button" id="rgo" class="go">${L('Start','Empezar')}</button>`}</div>`;
 $('#rgo').onclick=()=>begin(false);const k=$('#rcon');if(k)k.onclick=()=>begin(true);if(fin)try{$('#rgo').focus({preventScroll:true})}catch(e){}}
function sync(){const playing=ph==='play';$('#rskip').hidden=!playing||act;$('#ract').hidden=!(playing&&act);$('#rback').hidden=!(playing&&st.back);
 const cap=playing?(msg?L(msg.en,msg.es):st.cap()):'',cc=playing?(msg?msg.c:st.capc?st.capc():''):'';if(cap+cc!==capNow){capNow=cap+cc;const e=$('#rc');e.textContent=cap;e.className='rc '+cc}
 const ban=playing?(intro>0?L('Part','Parte')+` ${si+1} `+L('of 4','de 4')+': '+L(...NAMES[si]):st.ban()):'';if(ban!==banNow){banNow=ban;const b=$('#rban');b.hidden=!ban;b.textContent=ban;b.className='rban'+(intro>0?' in':/^(STAY|STOP|WAIT|QUÉDATE|ALTO|ESPERA)$/.test(ban)?' no':' yes')}
 const tt=ph==='off'||ph==='title'?'':fmt(T);if(tt!==tNow){tNow=tt;$('#rt').textContent=tt}
 const od=playing&&st.orders?st.orders():null,ok=od?od.k:'';if(ok!==ordNow){ordNow=ok;const e=$('#rord');e.hidden=!od;e.innerHTML=od?od.html:''}
 const sk=playing&&st.said?st.said():'';if(sk!==saidNow){saidNow=sk;const p=PHR[sk];$('#rsaid').innerHTML=p?`${L('German soldier','Soldado alemán')}: <b lang="de">“${p[0]}”</b>&nbsp;<i>= ${L(p[1],p[2])}</i>`:''}
 const key=ph+si;if(sync.k!==key){sync.k=key;$('#rp').innerHTML=NAMES.map((n,i)=>`<li class="${ph==='done'||(playing&&i<si)?'ok':playing&&i===si?'now':''}"${playing&&i===si?' aria-current="step"':''}><b>${i+1}</b> <span>${L(...n)}</span></li>`).join('')}}

/* ---------- one step of the game ---------- */
const camTarget=()=>{const vw=W/sc||100;return st.len<=vw?(st.len-vw)/2:cl(P.x-vw*(vw<110?.36:.42),0,st.len-vw)};
function move(ix,iy,dt,lim){const m=hyp(ix,iy);if(!m)return false;const a0=Math.atan2(iy,ix),d=Math.min(SPEED*dt,lim||1e9);for(const da of[0,.35,-.35,.7,-.7,1.05,-1.05,1.36,-1.36]){const a=a0+da,k=Math.max(.55,Math.cos(da)),nx=P.x+Math.cos(a)*d*k,ny=P.y+Math.sin(a)*d*k;if(st.walk(nx,ny)){P.x=nx;P.y=ny;P.a+=angd(P.a,a)*Math.min(1,dt*14);return true}}return false}
function target(){const S_=st.path;let b=prog,bd=1e9;for(let i=Math.max(0,prog-12);i<Math.min(S_.length,prog+40);i++){const d=hyp(P.x-S_[i][0],P.y-S_[i][1]);if(d<bd){bd=d;b=i}}if(bd<6)prog=b;return S_[Math.min(S_.length-1,b+3)]}
function update(dt){clock+=dt;if(flash){flash.a-=dt/.8;if(flash.a<=0)flash=null}if(shake>0)shake-=dt;if(fade>0)fade-=dt/.5;if(sky){sky.t-=dt;if(sky.t<=0)sky=null}
 fxUpdate(dt);if(ph!=='play')return;for(const j of[...jobs]){j.t-=dt;if(j.t<=0){jobs.splice(jobs.indexOf(j),1);j.f()}}
 T+=dt;if(intro>0)intro-=dt;if(msg){msg.t-=dt;if(msg.t<=0)msg=null}
 const tg=st.aim?st.aim():target();let ix=0,iy=0,lim=0;if(bot&&TEST){if(act)return give();if(st.bot){const b=hold>0?null:st.bot();if(b){ix=b[0];iy=b[1];lim=b[2]}}else if(st.go()){ix=tg[0]-P.x;iy=tg[1]-P.y}}else{ix=(keys.has('r')?1:0)-(keys.has('l')?1:0);iy=(keys.has('d')?1:0)-(keys.has('u')?1:0);if(!ix&&!iy&&ptr){const r=cv.getBoundingClientRect(),wx=cam+(ptr.x-r.left)/sc,wy=(ptr.y-r.top)/sc;if(hyp(wx-P.x,wy-P.y)>1.6){ix=wx-P.x;iy=wy-P.y}}}
 let want=!!(ix||iy),moved=false;if(tween){tween.t+=dt;const k=cl(tween.t/tween.d,0,1);P.x=tween.x0+(tween.x1-tween.x0)*k;P.y=tween.y0+(tween.y1-tween.y0)*k;if(k>=1)tween=null;want=false}else if(hold>0){hold-=dt;want=false}else if(want)moved=move(ix,iy,dt,lim);
 /* footsteps: mud in the trenches and in no man's land, cobbles in the town */
 if(moved)P.w+=dt;if(moved!==P.moving){P.moving=moved;moved?on('rsteps',si===2?'steps':'mud',.5):off('rsteps')}
 st.update(dt,want);if(ph!=='play')return;
 /* far-off machine guns, only for mood: a burst every 6 to 18 s, quieter in the town, never during a flash-to-boom count. Nobody is the target. */
 mgT-=dt;if(mgT<=0){const c=si===1?st.c:null;if(si===3&&st.hush())mgT=1;else if(c&&(c.ph==='count'||st.x2||(c.ph==='idle'&&c.t<1.8&&!(c.safe&&st.legit>0))))mgT=1;else{mgT=rnd(6,18);const mid=Math.random()<.22;sfx(mid?'mg_mid':'mg_far',(si===2?.2:.42)*(calm?.5:1));
   if(!calm){const vw=W/sc,lf=Math.random()<.5;mg={t:0,d:mid?1.6:.9,x:lf?.04:.96};if((si===1||si===3)&&P.y>32&&Math.random()<.5){const dir=lf?1:-1,y0=rnd(8,13),sl=rnd(-.03,.05);for(let i=0;i<(mid?9:6);i++)trc.push({t:-i*.085-rnd(0,.03),x:lf?cam-8:cam+vw+8,y:y0,vx:dir*rnd(150,170),vy:sl*160})}}}}
 if(mg){mg.t+=dt;if(mg.t>=mg.d)mg=null}for(let i=trc.length-1;i>=0;i--){const t=trc[i];t.t+=dt;if(t.t>0){t.x+=t.vx*dt;t.y+=t.vy*dt}if(t.t>2.2)trc.splice(i,1)}
 const ct=camTarget();cam=calm?ct:cam+(ct-cam)*Math.min(1,dt*7)}
function render(){if(!W||!st)return;const s=sc*dpr,vw=W/sc;
 if(!layer){layer=mk(Math.ceil(st.len*s),Math.ceil(100*s));const q=layer.getContext('2d');q.scale(s,s);const im=BG[si];if(im.ok&&Math.abs(im.naturalWidth/im.naturalHeight-st.len/100)<.03){q.drawImage(im,0,0,st.len,100);st.paint(only(q),rng(st.seed))}else st.paint(q,rng(st.seed));if(st.marks)st.marks(q,rng(st.seed+1))}
 let sx=0,sy=0,lit=cl(st.light(),0,1);for(const b of bursts){lit=Math.max(lit,lightOf(b)*(b.far?.6:1));if(!b.soft&&b.t<.45){const a=1.15*b.k*Math.exp(-b.t*8);sx+=Math.sin(b.t*71)*a;sy+=Math.cos(b.t*83)*a}}
 if(shake>0&&!calm){const sh=shake*7/sc;sx+=(Math.random()-.5)*sh;sy+=(Math.random()-.5)*sh}
 const wt=()=>g.setTransform(s,0,0,s,(-cam+sx)*s,sy*s),lp=st.lamps||NOL,seen=l=>l[0]>cam-22&&l[0]<cam+vw+22;
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#05090b';g.fillRect(0,0,cv.width,cv.height);wt();
 g.drawImage(layer,0,0,layer.width/s,layer.height/s);fxGround(g);st.dyn(g);
 /* amber lamp pools: they brighten the ground itself */
 if(lp.length){g.globalCompositeOperation='color-dodge';for(const l of lp)if(seen(l)){const r_=l[2]?21:14;g.globalAlpha=.85*flick(l);g.drawImage(POOL(),l[0]-r_,l[1]-r_,r_*2,r_*2)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 g.strokeStyle='rgba(255,176,46,.55)';g.lineWidth=.3;g.beginPath();g.arc(P.x,P.y,4.6,0,TAU);g.stroke();man(g,P.x,P.y,P.a,P.w,1.25-P.crouch*.25,false);
 fxAir(g);night(lit,vw);wt();
 for(const l of lp)if(seen(l)){const f=flick(l),b=l[2];g.globalCompositeOperation='lighter';glow(g,l[0],l[1],b?15:9,(b?.62:.5)*f);g.globalCompositeOperation='source-over';g.fillStyle='#fff0c2';g.beginPath();g.arc(l[0],l[1],b?1.15:.75,0,TAU);g.fill();g.strokeStyle='#14120f';g.lineWidth=.22;g.stroke();if(b){g.strokeStyle='rgba(255,176,46,.8)';g.lineWidth=.3;g.beginPath();g.arc(l[0],l[1],2.4,0,TAU);g.stroke()}}
 st.post(g);
 if(flash){g.globalCompositeOperation='lighter';glow(g,flash.x,-4,calm?50:90,flash.a*.9,'255,214,140');glow(g,flash.x,6,14,flash.a,'255,240,200');g.globalCompositeOperation='source-over'}
 if(mg||trc.length){g.globalCompositeOperation='lighter';if(mg)glow(g,cam+vw*mg.x,7,13,.2*(.55+.45*Math.sin(mg.t*40))*Math.min(1,(mg.d-mg.t)*4),'255,226,180');
  if(trc.length){g.strokeStyle='rgba(255,224,170,.7)';g.lineWidth=.24;g.lineCap='round';g.beginPath();for(const t of trc)if(t.t>0){const m=hyp(t.vx,t.vy);g.moveTo(t.x,t.y);g.lineTo(t.x-t.vx/m*5,t.y-t.vy/m*5)}g.stroke()}g.globalCompositeOperation='source-over'}
 if(fade>0){g.fillStyle=`rgba(5,9,11,${cl(fade,0,1)})`;g.fillRect(cam-4,-4,vw+8,108)}
 /* thin rain and a little film grain over everything */
 if(!calm){RP=RP||g.createPattern(rainTile(),'repeat');GP=GP||g.createPattern(grainTile(),'repeat');const oy=(clock*820)%384*dpr,ox=(clock*820*.24)%256*dpr;g.setTransform(dpr,0,0,dpr,ox,oy);g.globalAlpha=.5;g.fillStyle=RP;g.fillRect(-ox/dpr,-oy/dpr,W,H);
  const n=Math.floor(clock*8),gx=n*73%128,gy=n*151%128,z=dpr*1.5;g.setTransform(z,0,0,z,gx,gy);g.globalAlpha=.55;g.fillStyle=GP;g.fillRect(-gx/z,-gy/z,W/1.5,H/1.5);g.globalAlpha=1}
 g.setTransform(dpr,0,0,dpr,0,0);if(st.over&&ph==='play')st.over(g);
 if(sky&&ph==='play'){g.setTransform(dpr,0,0,dpr,0,0);const z=cl(H*.17,44,84),y=Math.max(64,H*.13)+z*.8;g.textAlign='center';g.textBaseline='alphabetic';g.font=`700 ${z}px ${SERIF}`;g.lineJoin='round';g.lineWidth=6;g.strokeStyle='rgba(13,15,11,.85)';g.strokeText(sky.txt,W/2,y);g.fillStyle=sky.c;g.fillText(sky.txt,W/2,y);if(sky.sub){g.font=`600 15px ${SANS}`;g.lineWidth=4;g.strokeText(sky.sub,W/2,y+20);g.fillText(sky.sub,W/2,y+20)}}}
function tick(dt){if(box.hidden)return;const t0=performance.now();update(dt);sync();if(!E.mute||!E.mute()){render();const c=performance.now()-t0;costN++;costS+=c;if(c>costMax)costMax=c}}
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
ui.innerHTML='<div class="rtop"><ol class="rp" id="rp"></ol><b class="rt" id="rt"></b></div><div class="rban" id="rban" hidden></div><div class="rord" id="rord" aria-live="polite" hidden></div><div class="rcard" id="rcard" hidden></div><button type="button" id="ract" hidden></button><div class="rbot"><div class="rtxt"><p class="rsaid" id="rsaid" aria-live="polite"></p><p class="rc" id="rc" aria-live="polite"></p></div><div class="rbtn"><button type="button" id="rback" hidden></button><button type="button" id="rskip" hidden></button></div></div>';
$('#rskip').onclick=skip;$('#rback').onclick=back;$('#ract').onclick=give;new ResizeObserver(size).observe(box);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{layer=null;if(!box.hidden&&st)render()});

const api={
 start(){box.hidden=false;ph='title';sync.k='';capNow=banNow=tNow=ordNow=saidNow='\u0001';si=0;st=S1;layer=null;fxClear();jobs=[];sky=null;flash=null;msg=null;act=false;hint=false;hold=0;tween=null;bot=false;P.x=S1.start[0];P.y=S1.start[1];P.a=0;P.crouch=0;P.moving=false;S1.init();T=0;fade=0;intro=0;
  $('#rskip').textContent=L('Skip this part','Saltar esta parte');$('#rback').textContent=L('Back to the last big lamp','Volver a la lámpara');$('#ract').textContent=L('Give the message','Entregar el mensaje');cv.setAttribute('aria-label',L('Game map. Move the runner with the arrow keys.','Mapa del juego. Mueve al mensajero con las flechas.'));size();cam=camTarget();card(false);sync();render();if(!TEST)kick()},
 stop(){if(ph==='off')return;ph='off';box.hidden=true;hush();jobs=[];keys.clear();ptr=null;if(raf){cancelAnimationFrame(raf);raf=0}},
 tick,
 /* for tests: read the state, let the page play itself, or steer with real keys toward tx,ty */
 info(){const tg=st?(st.aim?st.aim():st.path[Math.min(st.path.length-1,prog+3)]):[0,0];return{ph,si,x:P.x,y:P.y,tx:tg[0],ty:tg[1],go:!!(st&&ph==='play'&&st.go()&&hold<=0&&!tween),act,misses,hint,t:T,skipped,cap:$('#rc').textContent,
  cp:st&&(st.cp||st.cpi)||0,orders:$('#rord').textContent,said:$('#rsaid').textContent,ban:$('#rban').hidden?'':$('#rban').textContent,hid:!!(st&&st.hid&&st.hid()),maxMeter:S3.maxM||0,heard:S3.heardN||0,log:S3.log||[],loops:Object.keys(VOL).join(),calm,drawn:!(BG[si].ok&&Math.abs(BG[si].naturalWidth/BG[si].naturalHeight-(st?st.len:0)/100)<.03),ger:!!GER.ok,fx:{alive,smoke:sm.filter(p=>p.on).length,bursts:bursts.length,lit:bursts.filter(b=>b.t<1.2).length,shells:shells.length,mg:!!mg||trc.length>0,craters:decN}}},
 bot(v){bot=!!v},skip,back,
 /* true during a flash-to-boom count: narration must not speak then */
 busy(){return ph==='play'&&si===1&&!!(st.c&&(st.c.ph==='count'||st.x2))},
 /* the patrol's fairness check, a shell on demand, a jump to a spot, and the cost of a frame (update + draw, in ms) */
 _x:{mk:mkGuards,LEG,gat,sees,inHide,crossOk,S1,S2,S3,S4,mg(){mgT=0;const r=Math.random;Math.random=()=>.3;update(.001);Math.random=r}},fair,fire(x,y,far,d=.6){shell(x,y,d,far);return true},put(x,y){P.x=x;P.y=y;tween=null;cam=camTarget()},
 cost(reset){const r={avg:costN?costS/costN:0,max:costMax,n:costN};if(reset){costS=costMax=costN=0}return r}};
if(TEST||/[?&]hook/.test(location.search))window.__run=api;
return api}
