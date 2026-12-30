// ===== Blender art (rendered by ShadowDog Digital Studios). Atlases: name -> [x,y,w,h,ax,ay]; ax,ay = the model's centre point. =====
const B3={A:{},meta:{},
 add(id,src,pos,S,meta){const im=new Image();im.decoding='async';im.src=src;this.A[id]={im,pos,S};this.meta[id]=meta||{};},
 ok(id){const a=this.A[id];return !!(a&&a.im.complete&&a.im.naturalWidth);},
 // draw a sprite with its ground point at (x,y), logical units; o: s scale, rot, flip, a alpha
 put(c,id,n,x,y,o={}){const a=this.A[id];if(!a||!a.pos[n]||!a.im.complete||!a.im.naturalWidth)return false;const p=a.pos[n],m=this.meta[id][n],s=(o.s||1)/a.S,gy=m?m[2]*Math.sin(m[3]*Math.PI/180)*10*(o.s||1):0;
  c.save();c.translate(x,y);if(o.rot)c.rotate(o.rot);if(o.flip)c.scale(-1,1);if(o.sx||o.sy)c.scale(o.sx||1,o.sy||1);if(o.a!=null)c.globalAlpha*=o.a;c.imageSmoothingEnabled=true;c.drawImage(a.im,p[0],p[1],p[2],p[3],-p[4]*s,-gy-p[5]*s,p[2]*s,p[3]*s);c.restore();return true;}};
// draw straight onto the sharp 1280x960 layer, in 320x240 units
const sharp=()=>{X.setTransform(K,0,0,K,0,0);X.imageSmoothingEnabled=true;return X;},unsharp=()=>X.setTransform(1,0,0,1,0,0);

B3.add('auto','art/auto_atlas.webp',{"church":[0,0,220,269,66.0,137.0],"wagon0":[222,0,166,251,54.0,148.0],"wagon1":[390,0,166,251,54.0,148.0],"barn":[558,0,274,248,86.0,129.0],"house_a":[0,271,200,225,66.0,108.0],"house_b":[202,271,200,225,66.0,108.0],"shop_a":[404,271,224,219,76.0,99.0],"shop_b":[630,271,224,218,76.0,99.0],"stand":[0,498,400,209,172.0,128.0],"buggy0":[402,498,128,206,32.0,124.0],"buggy1":[532,498,129,206,33.0,124.0],"house_c":[663,498,176,204,66.0,87.0],"trolley":[0,709,408,195,168.0,120.0],"olds":[410,709,152,192,53.0,91.0],"racer_a":[564,709,97,163,37.0,80.0],"racer_b":[663,709,97,163,37.0,80.0],"coach":[0,906,384,153,161.0,72.0],"loco":[386,906,352,151,132.0,78.0],"tour_top":[740,906,120,145,45.0,68.0],"tour_green":[862,906,119,143,44.0,68.0],"charlie":[0,1061,104,136,42.0,67.0],"tree_a":[106,1061,155,115,53.0,62.0],"gateman":[263,1061,115,113,19.0,84.0],"tree_b":[380,1061,139,109,48.0,60.0],"arch":[521,1061,491,96,215.0,48.0],"poplar":[0,1199,116,95,28.0,49.0],"hay":[118,1199,103,84,41.0,42.0],"p30":[223,1199,93,74,17.0,42.0],"chicken1":[318,1199,112,73,32.0,50.0],"chicken0":[432,1199,112,69,32.0,50.0],"p10":[546,1199,69,62,17.0,30.0],"p11":[617,1199,78,62,22.0,30.0],"p31":[697,1199,78,62,22.0,30.0],"p50":[777,1199,69,62,17.0,30.0],"p51":[848,1199,78,62,22.0,30.0],"p70":[928,1199,69,62,17.0,30.0],"p71":[0,1296,78,62,22.0,30.0],"cow0":[80,1296,152,60,57.0,31.0],"cow1":[234,1296,152,60,57.0,31.0],"p00":[388,1296,65,52,16.0,26.0],"p01":[455,1296,78,52,22.0,26.0],"p40":[535,1296,65,52,16.0,26.0],"p41":[602,1296,78,52,22.0,26.0],"p20":[682,1296,62,51,16.0,25.0],"p21":[746,1296,78,51,22.0,25.0],"p60":[826,1296,62,51,16.0,25.0],"p61":[890,1296,78,51,22.0,25.0],"hatbox_a":[0,1360,59,50,22.0,26.0],"hatbox_b":[61,1360,59,50,22.0,26.0],"gas":[122,1360,54,37,18.0,18.0]},4,{"charlie": [3.0, 4.0, 0.6, 32], "olds": [3.6, 5.4, 0.7, 32], "racer_a": [2.8, 4.8, 0.6, 32], "racer_b": [2.8, 4.8, 0.6, 32], "tour_green": [3.0, 4.2, 0.7, 32], "tour_top": [3.0, 4.2, 0.7, 32], "buggy0": [2.4, 5.2, 0.7, 32], "buggy1": [2.4, 5.2, 0.7, 32], "wagon0": [3.2, 6.4, 0.6, 32], "wagon1": [3.2, 6.4, 0.6, 32], "cow0": [3.6, 2.6, 0.7, 32], "cow1": [3.6, 2.6, 0.7, 32], "chicken0": [1.6, 1.5, 0.4, 32], "chicken1": [1.6, 1.5, 0.4, 32], "gas": [1.3, 1.5, 0.4, 32], "hatbox_a": [1.3, 1.5, 0.35, 32], "hatbox_b": [1.3, 1.5, 0.35, 32], "tree_a": [3.4, 4.0, 1.0, 32], "tree_b": [3.4, 4.0, 1.0, 32], "poplar": [2.0, 4.2, 1.6, 32], "hay": [2.6, 2.6, 0.7, 32], "barn": [7.0, 8.0, 1.6, 32], "house_a": [5.0, 6.6, 1.4, 32], "house_b": [5.0, 6.6, 1.4, 32], "house_c": [5.0, 6.6, 1.4, 32], "shop_a": [5.0, 6.6, 1.4, 32], "shop_b": [5.0, 6.6, 1.4, 32], "church": [5.6, 8.6, 2.2, 32], "stand": [9.0, 6.0, 1.2, 32], "p00": [1.4, 2.3, 0.9, 32], "p01": [1.4, 2.3, 0.9, 32], "p10": [1.4, 2.3, 0.9, 32], "p11": [1.4, 2.3, 0.9, 32], "p20": [1.4, 2.3, 0.9, 32], "p21": [1.4, 2.3, 0.9, 32], "p30": [1.4, 2.3, 0.9, 32], "p31": [1.4, 2.3, 0.9, 32], "p40": [1.4, 2.3, 0.9, 32], "p41": [1.4, 2.3, 0.9, 32], "p50": [1.4, 2.3, 0.9, 32], "p51": [1.4, 2.3, 0.9, 32], "p60": [1.4, 2.3, 0.9, 32], "p61": [1.4, 2.3, 0.9, 32], "p70": [1.4, 2.3, 0.9, 32], "p71": [1.4, 2.3, 0.9, 32], "trolley": [9.6, 5.0, 1.2, 32], "loco": [9.0, 5.4, 1.4, 32], "coach": [9.0, 5.0, 1.2, 32], "gateman": [2.4, 3.2, 1.0, 32], "arch": [11.4, 5.2, 1.8, 32]});
B3.add('gal','art/gal_atlas.webp',{"rabbit":[0,0,119,155,62.0,75.0],"bear":[121,0,100,137,50.0,60.0],"owl":[223,0,109,136,55.0,65.0],"bull":[334,0,112,131,56.0,59.0],"bird":[448,0,124,124,62.0,71.0],"duck":[574,0,147,113,71.0,51.0],"star":[723,0,118,111,59.0,61.0],"pipe":[843,0,44,107,22.0,50.0],"lamp":[889,0,58,105,29.0,62.0],"bell":[0,157,100,97,50.0,46.0]},6,{"duck": [2.6, 2.3, 1.0, 88], "owl": [2.2, 2.6, 1.15, 88], "bull": [2.2, 2.4, 1.2, 88], "bear": [2.4, 2.8, 1.25, 88], "rabbit": [2.4, 2.9, 1.3, 88], "star": [2.4, 2.4, 1.2, 88], "pipe": [1.5, 2.2, 1.0, 88], "bird": [2.2, 2.4, 1.1, 88], "bell": [2.2, 2.4, 1.1, 88], "lamp": [1.6, 2.4, 1.1, 88]});

// ===== THE AUTO CHASE, second edition (Dec 2026): Blender-rendered cars, crowds, farms and a town; gasoline you save and spend;
// slipstreams; a trolley line; a railroad crossing with a ramp; and Reginald slips away twice before you can catch him for good. =====
Object.assign(AUTO,{limit:88,len:14500,startGap:560,regV:.9,silverLeft:12,bridge:[3520,3660],short:[2300,3020],mac:[[1350,1900],[7700,8900],[10800,11900]],
 town:[3760,5600],trolley:4700,rail:6900,boost:1.42,boostT:1.7,draft:1.13,escape:[330,330],HATS:4});
AK.hatbox={w:12,h:12,vy:0};AK.ramp={w:30,h:22,vy:0};AK.barrel={w:11,h:11,vy:0,keep:.6,txt:'BUMP! A BARREL!'};AK.auto.txt='ROAD HOG!';
ROADSIGNS.length=0;ROADSIGNS.push([150,-1,'ELGIN NATIONAL','ROAD RACE · 1910'],[700,1,'SPEED LIMIT','8 MILES AN HOUR'],[1300,-1,'OILED ROAD','SLIPPERY!'],[2210,1,'FARM LANE','SHORTCUT →'],[3020,-1,'FRESH EGGS','& PIE'],[3430,1,'NARROW','BRIDGE'],
 [4540,-1,'STREETCAR','LOOK BOTH WAYS'],[5800,1,'TO ELGIN','4 MILES'],[6330,-1,'RAILROAD','CROSSING'],[6560,1,'JUMP RAMP','LEFT LANE'],[8300,-1,'ELGIN','WATCH CO. CUP'],[9600,1,'SLOW!','RUTS AHEAD'],[10900,-1,'GOOD ROAD','NEXT MILE']);
const A2={pat:{},bgs:{},bg(n){let i=this.bgs[n];if(!i){i=this.bgs[n]=new Image();i.src='art/'+n+'.webp';}return i.complete&&i.naturalWidth?i:null;},
 pattern(c,k){if(this.pat[k])return this.pat[k];const S=k==='brick'?96:128,v=document.createElement('canvas');v.width=v.height=S;const g=v.getContext('2d'),r=n=>ahash(n+k.length*31);
  const base={dirt:'#cda877',mac:'#aaa391',brick:'#b0674c',plank:'#a07a4c',lane:'#b9945f'}[k];g.fillStyle=base;g.fillRect(0,0,S,S);
  if(k==='brick'){for(let y=0;y<8;y++)for(let x=-1;x<4;x++){g.fillStyle=['#b86d50','#a65c43','#c07a5c','#9d553e'][Math.floor(r(y*9+x)*4)];g.fillRect(x*32+(y%2)*16+1,y*12+1,30,10);}}
  else if(k==='plank'){for(let y=0;y<8;y++){g.fillStyle=['#a57e50','#93703f','#b08a5a'][Math.floor(r(y)*3)];g.fillRect(0,y*16,S,14);g.fillStyle='#4a3420';g.fillRect(0,y*16+14,S,2);g.fillRect(6,y*16+6,3,3);g.fillRect(S-9,y*16+6,3,3);}}
  else for(let i=0;i<110;i++){const d=k==='mac';g.fillStyle=(i%3?(d?'rgba(90,84,72,.35)':'rgba(140,104,60,.34)'):(d?'rgba(225,220,205,.5)':'rgba(238,212,164,.6)'));const x=r(i)*S,y=r(i+500)*S,w=2+r(i+900)*(d?4:7);g.beginPath();g.ellipse(x,y,w,1.4+r(i+77)*2,0,0,7);g.fill();}
  return this.pat[k]=c.createPattern(v,'repeat');},
 F:['wheat','corn','pasture','plowed','cabbage','pasture','corn'],img:{},
 field(n){return this.img[n]||(this.img[n]=(i=>{i.src='art/f_'+n+'.webp';return i;})(new Image()));},
 // a strip of the course between two x-functions, filled
 strip(c,G,fl,fr,fill,s0=-8,s1=248){c.beginPath();let first=true;for(let s=s0;s<=s1;s+=6){const x=fl(G.wy(s));first?c.moveTo(x,s):c.lineTo(x,s);first=false;}for(let s=s1;s>=s0;s-=6)c.lineTo(fr(G.wy(s)),s);c.closePath();c.fillStyle=fill;c.fill();},
 line(c,G,f,w,col,s0=-8,s1=248){c.beginPath();for(let s=s0;s<=s1;s+=6){const x=f(G.wy(s));s===s0?c.moveTo(x,s):c.lineTo(x,s);}c.strokeStyle=col;c.lineWidth=w;c.stroke();}};
const Auto1={enter:Auto.enter,step:Auto.step,feed:Auto.feed,controls:Auto.controls,ai:Auto.ai,road:Auto.road,makePlan:Auto.makePlan,bump:Auto.bump,honk:Auto.honk,hud:Auto.hud,draw:Auto.draw};
Object.assign(Auto,{
 medalGoals:{silver:'catch him for good with 12 seconds left',gold:'12 seconds left, 4 hat boxes, and no more than 2 crashes'},
 medal(){if(this.res!=='win')return 'bronze';const sil=this.time>=AUTO.silverLeft;return sil&&this.crashes<=2&&this.hats>=AUTO.HATS?'gold':sil?'silver':'bronze';},
 scoreNow(){return Math.max(0,(this.res==='win'?1000+20*Math.round(this.time):0)+200*this.caught+100*this.hats+50*this.shooed+30*this.shaves+(this.jumped?250:0)-100*this.crashes);},
 enter(){this.caught=0;this.hats=0;this.tank=1;this.air=0;this.jumped=false;this.draftT=0;this.drafting=false;this.escT=0;this.train=null;this.trol=null;this.stop=0;this.drop=0;this.told={};
  Auto1.enter.call(this);this.boostT=0;for(const n of new Set(A2.F.concat('lawn')))A2.field(n);},
 road(y){const R=Auto1.road.call(this,y),T=AUTO.town;R.town=y>=T[0]&&y<T[1];
  // the road runs straight and level at the two crossings
  for(const c of [AUTO.trolley,AUTO.rail]){const d=Math.abs(y-c);if(d<260){const t=1-smooth((d-90)/170);R.cx=lerp(R.cx,160,t);}}
  return R;},
 makePlan(){const A=AUTO;Auto1.makePlan.call(this);const T=A.town;
  this.plan=this.plan.filter(p=>!(Math.abs(p.y-A.trolley)<150||Math.abs(p.y-A.rail)<230)&&!(p.y>T[0]-40&&p.y<T[1]&&(p.k==='cow'||p.k==='mud'||p.k==='pothole')));
  const P=this.plan;let n=0;for(let y=T[0]+150;y<T[1]-80;y+=190){if(Math.abs(y-A.trolley)<190)continue;const l=Math.floor(ahash(y+this.seed)*3);P.push({k:n++%2?'barrel':'chicken',y,lane:l},{k:n%3?'barrel':'gas',y:y+70,lane:(l+1)%3});}
  P.push({k:'ramp',y:A.rail-58,lane:0},{k:'gas',y:A.rail-330,lane:1});
  P.sort((a,b)=>a.y-b.y);},
 ai(){const c=Auto1.ai.call(this);if(this.tank>0&&this.boostT<=0&&!this.air&&this.y>300&&!c.brake&&(this.tank>1||this.gap()<260))c.boost=true;
  const A=AUTO,d=A.rail-this.y;if(d>0&&d<420){c.tx=this.laneX(this.road(A.rail-58),0);c.brake=false;}
  const t=A.trolley-this.y;if(t>0&&t<330&&this.trol){const Q=this.road(A.trolley),at=this.trol.x+this.trol.v*t/Math.max(40,this.v);c.tx=at>160?this.laneX(Q,0):this.laneX(Q,2);c.boost=false;if(t<70&&Math.abs(this.trol.x-this.x)<62)c.brake=true;}return c;},
 controls(){const c=Auto1.controls.call(this);if(!this.bot&&!this.autopilot)c.boost=Input.pressed('up')||Input.pressed('rb')||Input.pressed('skip');return c;},
 burn(){if(this.over||this.tank<1||this.boostT>0)return;this.tank--;this.boostT=AUTO.boostT;Snd.whoosh();Snd.fx('sfx_ford_engine',null,.5);this.say('FULL THROTTLE!');for(let i=0;i<8;i++)this.parts.push({k:'fire',x:this.x+rnd(-4,4),y:this.y-15,vx:rnd(-14,14),vy:rnd(-60,-10),t:0});},
 // Reginald slips away the first two times: a burst of speed, and Josephine's hat boxes bounce off the back
 catchIt(how){if(this.over||this.escT>0)return;if(this.caught<2){this.caught++;this.escT=1.3;this.reg.goal=AUTO.escape[this.caught-1];this.reg.esc=true;this.drop=this.caught===1?3:4;this.dropT=.25;Snd.honk();this.shake=1;
   this.pop('GOTCHA! '+this.caught+' of 3');this.say(this.caught===1?'"TALLY-HO, HAYSEED!"':'"YOU AGAIN?"',true);if(typeof Voice!=='undefined')try{Voice.say('reg',HLINES.tally.text,HLINES.tally.id);}catch(e){}
   if(this.caught===2)this.tank=Math.min(3,this.tank+1);return;}
  this.caught=3;const R=this.road(this.reg.y);this.reg.stuck=true;this.reg.how=how;this.reg.sx=this.reg.x;this.reg.ditch=R.cx+(this.reg.x<R.cx?-1:1)*(R.hw+10);this.say('CAUGHT YOU, REGINALD!',true);this.end('win');
  this.slowT=.8;this.catchT=0;this.shake=4/3;for(let i=0;i<24;i++)this.parts.push({k:'mud',x:this.reg.x+rnd(-8,8),y:this.reg.y+rnd(-10,10),vx:rnd(-70,70)+(this.reg.ditch-this.reg.x)*.8,vy:rnd(-50,70),t:0});},
 closeTo(){if(this.escT>0||this.reg.esc)return false;const g=this.gap();return g>-this.carH-6&&g<this.carH+26&&Math.abs(this.reg.x-this.x)<36;},
 step(dt,c){const A=AUTO,g=this.reg;if(c.boost)this.burn();
  this.escT=Math.max(0,this.escT-dt);
  // slipstream: tuck in close behind anything moving
  this.drafting=false;if(!this.over&&!this.air)for(const o of this.objs)if((o.k==='racer'||o.k==='auto'||o.k==='wagon')&&!o.hit){const d=o.y-this.y;if(d>(o.h+A.carH)/2-2&&d<78&&Math.abs(o.x-this.x)<9){this.drafting=true;break;}}
  if(g.y-this.y>34&&g.y-this.y<95&&Math.abs(g.x-this.x)<9)this.drafting=true;
  this.draftT=this.drafting?Math.min(1.2,this.draftT+dt):Math.max(0,this.draftT-dt*2);
  const k0=A.top,kk=1+(A.draft-1)*Math.min(1,this.draftT/.5);
  // the ramp: up and over
  if(this.air>0){this.air-=dt;if(this.air<=0){this.air=0;this.shake=.7;Snd.thud();for(let i=0;i<10;i++)this.parts.push({k:'dust',x:this.x+rnd(-9,9),y:this.y-8,t:0});}}
  if(this.stop>0){this.stop-=dt;c=Object.assign({},c,{brake:true});this.v=Math.min(this.v,12);}
  const inv0=this.inv;if(this.air>0)this.inv=Math.max(this.inv,.05);
  A.top=k0*kk;const b0=this.boostT;this.boostT=0;if(b0>0)A.top=k0*kk*A.boost;const rv=A.regV;A.regV=rv*k0/A.top;
  const regTop=k0*rv;if(g.esc&&!g.stuck){A.regV*=1.75;}
  try{Auto1.step.call(this,dt,c);}finally{A.top=k0;A.regV=rv;}
  this.boostT=Math.max(0,b0-dt);
  if(g.esc&&this.gap()>=g.goal){g.esc=false;this.say('HE GOT AWAY! AFTER HIM!');}
  if(this.boostT>0&&Math.random()<dt*30)this.parts.push({k:'fire',x:this.x+rnd(-3,3),y:this.y-16,vx:rnd(-8,8),vy:rnd(-30,0),t:.1});
  // hat boxes tumble off the back of the Olds
  if(this.drop>0&&(this.dropT-=dt)<=0){this.drop--;this.dropT=.42;const RR=this.road(g.y),l=clamp(g.x-RR.cx+(this.drop%2?1:-1)*rnd(8,34),-RR.hw+10,RR.hw-10);this.spawn('hatbox',g.y-14,RR.cx+l,{v:this.drop%2,ph:rnd(0,6)});}
  this.crossings(dt);},
 // the streetcar rolls back and forth across Main Street; the 3:15 train crosses once, just as you get there
 crossings(dt){const A=AUTO,d1=A.trolley-this.y;if(d1<560&&d1>-200){if(!this.trol){this.trol={x:-70,v:62};}this.trol.x+=this.trol.v*dt;if(this.trol.x>420)this.trol.v=-62;if(this.trol.x<-110)this.trol.v=62;
    if(d1<430&&!this.told.trol){this.told.trol=1;Snd.fx('sfx_bike_bell','ding');this.say('STREETCAR! GO BEHIND IT',true);}
    if(!this.air&&!this.over&&Math.abs(d1)<18&&Math.abs(this.trol.x-this.x)<48&&this.inv<=0)this.clang('CLANG! STREETCAR!');}
  else this.trol=null;
  const d2=A.rail-this.y;if(d2<700&&d2>-260){if(!this.train){this.train={x:-14,on:false,len:330};}
    const T=this.train;if(!T.on&&d2<Math.max(150,this.v*1.95)){T.on=true;Snd.fx('sfx_train','whoosh');tone(311,.9,'sawtooth',.03);tone(392,.9,'sawtooth',.03);this.say('TRAIN! HIT THE RAMP OR BRAKE',true);}
    if(T.on)T.x+=165*dt;
    if(!this.air&&!this.over&&Math.abs(d2)<20&&T.x>this.x-14&&T.x-T.len<this.x+14&&this.inv<=0)this.clang('WHOA! WAIT FOR THE TRAIN');}
  else this.train=null;},
 clang(txt){this.crashes++;this.hits++;this.inv=.7;this.stop=.9;this.v=0;this.y-=16;this.shake=1.3;Snd.crash();this.say(txt,true);},
 feed(){Auto1.feed.call(this);for(const o of this.objs){if(o.hit||this.over||this.air)continue;const near=Math.abs(o.x-this.x)<(o.w+AUTO.carW)/2&&Math.abs(o.y-this.y)<(o.h+AUTO.carH*.8)/2;if(!near)continue;
   if(o.k==='gas'){o.hit=o.gone=true;this.tank=Math.min(3,this.tank+1);Snd.sel();this.pop('GASOLINE! +1');if(!this.told.gas){this.told.gas=1;}}
   else if(o.k==='hatbox'){o.hit=o.gone=true;this.hats++;Snd.ding();this.pop('HAT BOX! +100');}
   else if(o.k==='ramp'){o.hit=true;this.air=1.05+(this.boostT>0?.25:0);this.jumped=true;Snd.whoosh();Snd.fx('sfx_applause',null,.5);this.v=Math.max(this.v,AUTO.top);this.say('OVER THE TRACKS!',true);this.pop('LEAP! +250');}}},
 bump(o){if(o.k==='ramp'||o.k==='hatbox'||this.air>0)return;Auto1.bump.call(this,o);},
 // ---------- drawing ----------
 draw(){if(!B3.ok('auto'))return Auto1.draw.call(this);const T=now(),A=AUTO,z=this.zoom(),c=sharp(),me=this,H=ahash;c.save();c.beginPath();c.rect(0,0,320,240);c.clip();
  if(z>1.001){const fx=clamp(this.reg.ditch??this.reg.x,60,260),fy=clamp(this.sy(this.reg.y),60,200);c.translate(fx*(1-z),fy*(1-z));c.scale(z,z);}
  const sh=this.shake*3;c.translate(rnd(-sh,sh),rnd(-sh,sh)*.4);
  const G={wy:s=>me.y+A.cary-s},RM=new Map(),R=y=>{let r=RM.get(y);if(!r){r=me.road(y);RM.set(y,r);}return r;},
   FL=y=>{const r=R(y);return r.cx-r.hw-A.shoulder-4;},FR=y=>{const r=R(y);return r.short&&r.sep>.05?r.sx+r.shw+A.shoulder+4:r.cx+r.hw+A.shoulder+4;};
  // the fields: one rendered field to a side in every 170-unit cell, with a split-rail fence between
  const y0=this.y+A.cary-246,y1=this.y+A.cary+8;
  for(let cl=Math.floor(y1/170);cl>=Math.floor(y0/170);cl--){const top=this.sy((cl+1)*170),wm=cl*170+85,town=wm>A.town[0]-60&&wm<A.town[1],st=wm<520;
   for(const side of [0,1]){const n=st||town?'lawn':A2.F[Math.floor(H(cl*2.7+side*5.1)*A2.F.length)],im=A2.field(n);c.save();if(side){c.beginPath();c.rect(160,top-1,170,172);c.clip();}
    if(im.complete&&im.naturalWidth)c.drawImage(im,-4,top-.5,328,171.2);else{c.fillStyle='#86a852';c.fillRect(-4,top-.5,328,171.5);}c.restore();}
   if(!st){c.fillStyle='rgba(30,40,16,.5)';c.fillRect(-4,top-1.4,328,2);c.fillStyle='#e9dcbb';for(let x=2;x<320;x+=15)c.fillRect(x,top-4,1.6,5);c.fillRect(-4,top-3.4,328,.8);c.fillRect(-4,top-1.6,328,.8);}}
  // creek under the bridge
  const b0=this.sy(A.bridge[1]-22),b1=this.sy(A.bridge[0]+22);if(b1>-10&&b0<250){c.fillStyle='#4a93a6';c.fillRect(-4,b0,328,b1-b0);c.fillStyle='#3d7a4a';c.fillRect(-4,b0-3,328,4);c.fillRect(-4,b1-2,328,4);c.strokeStyle='rgba(226,244,240,.75)';c.lineWidth=1;for(let i=0;i<18;i++){const x=(i*47+T*22)%350-15,y=b0+6+H(i)*(b1-b0-12);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+6,y-2,x+13,y);c.stroke();}}
  const inB=y=>y>A.bridge[0]&&y<A.bridge[1];
  // verge, farm lane, the road itself with its surface
  const seg=(f,a,b)=>{const s1=Math.min(248,this.sy(a)),s0=Math.max(-8,this.sy(b));if(s1>s0)f(s0,s1);};
  for(const [a,b] of [[-500,A.bridge[0]+20],[A.bridge[1]-20,A.len*2]])seg((s0,s1)=>A2.strip(c,G,FL,FR,'#7f9c49',s0,s1),a,b);
  seg((s0,s1)=>{A2.strip(c,G,y=>R(y).sx-R(y).shw,y=>R(y).sx+R(y).shw,A2.pattern(c,'lane'),s0,s1);},A.short[0],A.short[1]);
  const surf=(k,a,b)=>seg((s0,s1)=>{const p=A2.pattern(c,k),m=new DOMMatrix().translate(0,(this.y+A.cary)%(k==='brick'?24:32)).scale(.25);p.setTransform(m);A2.strip(c,G,y=>R(y).cx-R(y).hw-1.2,y=>R(y).cx+R(y).hw+1.2,INK,s0,s1);A2.strip(c,G,y=>R(y).cx-R(y).hw,y=>R(y).cx+R(y).hw,p,s0,s1);},a,b);
  surf('dirt',-500,A.len*2);for(const [a,b] of A.mac)surf('mac',a,b);surf('brick',A.town[0],A.town[1]);surf('plank',A.bridge[0],A.bridge[1]);
  // ruts, kerbs, bridge rails, fences
  c.globalAlpha=.5;for(const l of [-1,0,1])for(const o of [-7,7])seg((s0,s1)=>A2.line(c,G,y=>R(y).cx+(R(y).hw<46?l*.5:l)*A.lane+o,this.y>9500?1.8:1.1,'#a07c4c',s0,s1),l||o?-500:-500,A.bridge[0]);
  for(const l of [-1,0,1])for(const o of [-7,7])seg((s0,s1)=>A2.line(c,G,y=>R(y).cx+l*A.lane+o,this.y>9500?1.8:1.1,'#a07c4c',s0,s1),A.town[1],A.len*2);c.globalAlpha=1;
  seg((s0,s1)=>{for(const q of [-1,1]){A2.line(c,G,y=>R(y).cx+q*(R(y).hw+2),4,'#d9cfb8',s0,s1);A2.line(c,G,y=>R(y).cx+q*(R(y).hw+4.4),.8,INK,s0,s1);}},A.town[0],A.town[1]);
  seg((s0,s1)=>{for(const q of [-1,1]){A2.line(c,G,y=>R(y).cx+q*(R(y).hw+2),4,INK,s0,s1);A2.line(c,G,y=>R(y).cx+q*(R(y).hw+2),2.4,'#8a5a32',s0,s1);}},A.bridge[0]-4,A.bridge[1]+4);
  for(const [a,b] of [[-500,A.bridge[0]-10],[A.bridge[1]+10,A.town[0]-20],[A.town[1]+10,A.len*2]])seg((s0,s1)=>{for(const f of [FL,FR]){A2.line(c,G,f,2,'rgba(30,24,14,.55)',s0,s1);A2.line(c,G,f,1,'#f2ead8',s0,s1);}},a,b);
  // the tracks
  for(const [ry,k] of [[A.trolley,0],[A.rail,1]]){const s=this.sy(ry);if(s<-40||s>280)continue;if(k){c.fillStyle='#8f8a80';c.fillRect(-4,s-10,328,20);c.fillStyle='#5a3a22';for(let x=-2;x<324;x+=9)c.fillRect(x,s-9,4,18);}
   for(const o of [-5,5]){c.fillStyle=INK;c.fillRect(-4,s+o-1.4,328,3);c.fillStyle='#c9ccd2';c.fillRect(-4,s+o-1,328,1.5);}}
  if(this.warn&&Math.floor(T*8)%2){c.fillStyle='rgba(226,56,42,.3)';c.fillRect(this.warn.x-12,0,24,240);}
  // flat hazards on the road
  for(const o of this.objs)if(o.k==='mud'||o.k==='oil'||o.k==='pothole'){const s=this.sy(o.y);if(s<-20||s>260)continue;c.save();c.translate(o.x,s);
    const blob=(w,h,col)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<=14;i++){const a=i/14*6.283,q=1+.16*Math.sin(a*3+o.ph)+.1*Math.sin(a*5+o.ph*2);c.lineTo(Math.cos(a)*w*q,Math.sin(a)*h*q);}c.closePath();c.fill();};
    if(o.k==='mud'){blob(13.4,8.2,INK);blob(12.4,7.2,'#6b4726');blob(8,4,'#83592f');c.fillStyle='rgba(255,244,220,.7)';c.fillRect(-6,-4,4,1);c.fillRect(3,1,3,.8);}
    else if(o.k==='oil'){blob(13,8.6,'#17151c');blob(9,5.4,'#2c2a44');c.strokeStyle='rgba(150,190,220,.7)';c.lineWidth=.9;c.beginPath();c.arc(-2,-1,5,3.6,5.4);c.stroke();c.strokeStyle='rgba(222,150,190,.6)';c.beginPath();c.arc(1,1,3.4,.4,2.2);c.stroke();}
    else{blob(7,5,INK);blob(6,4,'#4d3620');c.fillStyle='#e6c795';c.fillRect(-4.5,3.2,8,1);}c.restore();}
  for(const p of this.parts)if(p.k==='ring'){const s=this.sy(p.y);c.strokeStyle=`rgba(255,248,220,${Math.max(0,1-p.t*2)})`;c.lineWidth=1.6;for(const q of [0,9]){c.beginPath();c.arc(p.x,s,6+q+p.t*90,-2.7,-.45);c.stroke();}}
  if(this.reg.stuck){const s=this.sy(this.reg.y);c.fillStyle=INK;c.beginPath();c.ellipse(this.reg.ditch,s+5,25,16,0,0,7);c.fill();c.fillStyle='#6b4726';c.beginPath();c.ellipse(this.reg.ditch,s+5,23.6,14.6,0,0,7);c.fill();}
  // everything that stands up, far to near
  const D=[],put=(y,f)=>D.push([y,f]),spr=(n,x,y,o)=>put(y,()=>B3.put(c,'auto',n,x,me.sy(y),o));
  this.scenery(put,spr,R,FL,FR,y0-60,y1+30,T);
  if(this.trol){const x=this.trol.x;put(A.trolley-4,()=>B3.put(c,'auto','trolley',x,me.sy(A.trolley)+6,{flip:me.trol&&me.trol.v>0}));}
  if(this.train&&this.train.on){const x=this.train.x,s=this.sy(A.rail)+7;put(A.rail-5,()=>{for(let i=3;i>=1;i--)B3.put(c,'auto','coach',x-45-i*80,s);B3.put(c,'auto','loco',x-45,s);for(let i=0;i<7;i++){const k=(T*1.6+i/7)%1;c.fillStyle=`rgba(245,240,228,${.75*(1-k)})`;c.beginPath();c.arc(x-20-k*70,s-34-k*26,4+k*11,0,7);c.fill();}});}
  for(const o of this.objs)if(!(o.k==='mud'||o.k==='oil'||o.k==='pothole'))put(o.y,()=>me.obj2(c,o,T));
  if(this.reg.y-this.y<330)put(this.reg.y,()=>{const g=me.reg,s=me.sy(g.y),bob=Math.sin(T*26)*.35;B3.put(c,'auto','olds',g.x,s+bob+4,{rot:g.stuck?clamp((g.ditch-g.sx)*.012,-.35,.35):clamp((g.tdx-g.dx)*.012,-.13,.13)});if(g.esc){c.fillStyle='#fff';for(let i=0;i<4;i++)c.fillRect(g.x-9+i*6,s+26+((T*200+i*17)%26),1,8);}});
  put(this.y,()=>{const lift=me.air>0?Math.sin(Math.min(1,me.air/1.05)*Math.PI)*26:0,s=A.cary,bob=me.v>20?Math.sin(T*30)*.4:0;if(lift){c.fillStyle='rgba(20,14,10,.35)';c.beginPath();c.ellipse(me.x+lift*.4,s+4,11,14,0,0,7);c.fill();}
   if(!(me.inv>0&&!me.air&&Math.floor(T*16)%2))B3.put(c,'auto','charlie',me.x,s+4+bob-lift,{rot:me.vx/A.steer*.2+(me.oilT>0?Math.sin(T*14)*.12:0),s:1+lift*.012});});
  D.sort((a,b)=>b[0]-a[0]);for(const d of D)d[1]();
  // particles
  for(const p of this.parts){if(p.k==='ring')continue;const s=this.sy(p.y),a=Math.max(0,1-p.t/(p.k==='feather'?1.1:.8));
   if(p.k==='dust'){c.fillStyle=`rgba(240,224,190,${a*.55})`;c.beginPath();c.arc(p.x,s,2+p.t*8,0,7);c.fill();}
   else if(p.k==='fire'){c.fillStyle=p.t<.25?`rgba(255,222,120,${a})`:`rgba(226,96,42,${a*.8})`;c.beginPath();c.arc(p.x,s,2.6*(1-p.t*.7),0,7);c.fill();}
   else if(p.k==='mud'){c.fillStyle=`rgba(84,56,32,${a})`;c.beginPath();c.arc(p.x,s,1.5,0,7);c.fill();}
   else if(p.k==='feather'){c.fillStyle=`rgba(252,250,242,${a})`;c.save();c.translate(p.x+Math.sin(p.t*12)*2,s);c.rotate(p.t*6);c.beginPath();c.ellipse(0,0,2.4,.9,0,0,7);c.fill();c.restore();}}
  if(this.boostT>0||this.drafting){c.strokeStyle=`rgba(255,255,255,${this.boostT>0?.6:.35})`;c.lineWidth=1;for(let i=0;i<9;i++){const x=(H(i)*320),y=(T*420+i*61)%280-30;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+22);c.stroke();}}
  c.restore();unsharp();this.hud(T);},
 obj2(c,o,T){const s=this.sy(o.y);if(s<-60||s>300)return;const f=Math.floor(T*(o.fled?12:6)+o.ph)%2,p=(n,q)=>B3.put(c,'auto',n,o.x,s+3,q);
  if(o.k==='chicken'){const hop=o.fled?Math.abs(Math.sin(T*18))*4:0;B3.put(c,'auto','chicken'+f,o.x,s+2-hop,{flip:o.vx<0||(!o.vx&&Math.sin(o.ph)<0),s:.95});}
  else if(o.k==='cow')p('cow'+f,{flip:o.vx<0});
  else if(o.k==='buggy')p('buggy'+f);else if(o.k==='wagon')p('wagon'+f);
  else if(o.k==='auto')p(ahash(o.ph)<.5?'tour_green':'tour_top');
  else if(o.k==='racer')p(o.make==='NATIONAL'?'racer_b':'racer_a',{rot:Math.sin(T*30)*.012});
  else if(o.k==='gas'){const b=Math.sin(T*5+o.ph)*1.5;c.strokeStyle=`rgba(255,236,150,${.5+.4*Math.sin(T*7)})`;c.lineWidth=1.2;c.beginPath();c.ellipse(o.x,s+2,8,5,0,0,7);c.stroke();B3.put(c,'auto','gas',o.x,s-2+b,{s:1.35});}
  else if(o.k==='hatbox'){const b=Math.abs(Math.sin(T*6+o.ph))*3;B3.put(c,'auto',o.v?'hatbox_b':'hatbox_a',o.x,s-b,{s:1.25,rot:Math.sin(T*6+o.ph)*.2});}
  else if(o.k==='barrel'){c.fillStyle=INK;c.beginPath();c.ellipse(o.x,s,6.4,7,0,0,7);c.fill();c.fillStyle='#9a6536';c.beginPath();c.ellipse(o.x,s,5.6,6.2,0,0,7);c.fill();c.fillStyle='#7a4e28';c.beginPath();c.ellipse(o.x,s-2.6,4.6,2.6,0,0,7);c.fill();c.strokeStyle='#4b525c';c.lineWidth=1;c.beginPath();c.ellipse(o.x,s+1.5,5.6,2.4,0,0,3.14);c.stroke();}
  else if(o.k==='ramp'){c.fillStyle=INK;c.beginPath();c.moveTo(o.x-15.6,s+13);c.lineTo(o.x-13.6,s-11);c.lineTo(o.x+13.6,s-11);c.lineTo(o.x+15.6,s+13);c.closePath();c.fill();for(let i=0;i<6;i++){c.fillStyle=i%2?'#c48f54':'#d6a468';c.fillRect(o.x-14.2+i*.3,s+8.4-i*3.8,28.4-i*.6,3.4);}c.fillStyle=Math.floor(T*6)%2?'#ffe27a':'#c8322a';c.beginPath();c.moveTo(o.x-6,s+6);c.lineTo(o.x,s-6);c.lineTo(o.x+6,s+6);c.lineTo(o.x,s+2.5);c.closePath();c.fill();}},
 // trees, crowds, farms, and the town, fixed to the ground so they scroll with it
 scenery(put,spr,R,FL,FR,y0,y1,T){const A=AUTO,H=ahash;
  for(let cl=Math.floor(y1/22);cl>=Math.floor(y0/22);cl--){const y=cl*22;if(y>A.bridge[0]-14&&y<A.bridge[1]+14||Math.abs(y-A.rail)<20)continue;const town=y>A.town[0]&&y<A.town[1],cross=Math.abs(y-A.trolley)<30;
   for(const side of [-1,1]){const e=side<0?FL(y):FR(y),h=H(cl*3.1+side*.37),lane=R(y).short&&side>0;
    const crowd=y<620||(town?h<.75:Math.abs(y-A.rail)<160||h<(y>8000?.36:.2));
    if(crowd&&!cross)for(let i=0;i<2;i++){const v=Math.floor(H(cl*11+i*5+side)*8),up=H(cl+i*3+side)<.6&&Math.floor(T*4+H(cl*7+i)*9)%2;spr('p'+v+(up?1:0),e+side*(6+i*8+H(cl+i)*4),y+i*7,{flip:H(cl+i*2)<.5});}
    if(town){if(cl%3===0&&!cross){const n=['shop_a','house_a','shop_b','house_b','house_c','shop_a'][Math.floor(H(cl*1.7+side)*6)],x=e+side*(cl%15===0?48:42);spr(cl%30===0&&side<0?'church':n,x,y+10);if(cl%2===0)spr('tree_a',e+side*76,y,{s:.8});}}
    else if(!crowd&&!lane){if(h<.5)spr(['tree_a','tree_b','poplar'][Math.floor(H(cl*9+side)*3)],e+side*(20+H(cl*9+side)*70),y,{s:.75+H(cl)*.45});else if(h<.57)spr('hay',e+side*(26+H(cl*4)*55),y);}
    if(crowd&&!town&&!lane&&H(cl*5+side)<.2)spr(H(cl)<.5?'tour_top':'buggy0',e+side*40,y+6);}
   if(cl%41===7&&!town&&y>700){const side=H(cl)<.5?-1:1;if(!(R(y).short&&side>0))spr('barn',side<0?FL(y)-52:FR(y)+52,y);}}
  if(y0<140){spr('stand',FL(60)-52,60);spr('stand',FR(60)+52,60);}const ax=R(95).cx;if(y0<110)spr('arch',ax,95,{s:1.05});
  if(y0<A.rail&&y1>A.rail-60){spr('gateman',FR(A.rail)+8,A.rail-26);}},
 hud(T){const A=AUTO,z=this.zoom()>1.001;
  this._signs=[];if(!z)for(const [wy,side,a,b] of ROADSIGNS){const s=this.sy(wy);if(s<30||s>260)continue;const Q=this.road(wy),x=side<0?Q.cx-Q.hw-A.shoulder-32:(Q.short&&Q.sep>.05?Q.sx+Q.shw:Q.cx+Q.hw)+A.shoulder+32;
   X.fillStyle='#4a3420';X.fillRect((x-19)*K,(s+4)*K,2.4*K,13*K);X.fillRect((x+17)*K,(s+4)*K,2.4*K,13*K);X.fillStyle=INK;X.fillRect((x-30)*K,(s-9)*K,60*K,18*K);X.fillStyle='#f6ecd2';X.fillRect((x-29)*K,(s-8)*K,58*K,16*K);HUD.text(a,x,s-3.6,{size:5.6,fill:PAL.red,stroke:0,shadow:false,font:'Rye'});HUD.text(b,x,s+3.8,{size:6,fill:'#151210',stroke:0,shadow:false});}
  const as=this.sy(95);if(!z&&as>-20&&as<270)HUD.text('ELGIN NATIONAL ROAD RACE',this.road(95).cx,as-14.6,{size:6.6,fill:PAL.red,stroke:0,shadow:false,font:'Rye'});
  HUD.text('THE AUTO CHASE',8,10,{size:9,font:'Rye',align:'left',grad:['#fff7d1','#f3c64e','#c9701c']});
  HUD.text(Math.ceil(this.time)+' s',312,11,{size:13,align:'right',fill:this.time<12?'#ff8a7a':'#fff8e6'});
  // how close: Charlie's car creeps up on Reginald's
  const f=clamp(1-(this.gap()-this.carH)/(A.startGap-this.carH),0,1);X.fillStyle='rgba(12,9,6,.75)';X.beginPath();X.roundRect(92*K,5*K,136*K,17*K,4*K);X.fill();
  HUD.text(this.over&&this.res==='win'?'GOT HIM!':`REGINALD: ${this.yards()} YARDS`,160,10,{size:8.5,fill:'#fff1c4',stroke:0});X.fillStyle='#5a5048';X.fillRect(98*K,16*K,124*K,3*K);X.fillStyle='#e2b857';X.fillRect(98*K,16*K,124*K*f,3*K);
  for(let i=0;i<3;i++){const x=(240+i*10)*K;X.fillStyle=INK;X.beginPath();X.arc(x,13*K,4.2*K,0,7);X.fill();X.fillStyle=i<this.caught?'#ffe27a':'#5a5048';X.beginPath();X.arc(x,13*K,3*K,0,7);X.fill();}HUD.text('CATCHES',250,22.5,{size:6.5,fill:'#fff1c4'});
  const rs=this.sy(this.reg.y);if(rs<-18&&!this.over){const rx=clamp(this.reg.x,34,286);HUD.text('▲',rx,31,{size:9,fill:'#cfe0ff',font:'sans-serif'});HUD.pill('REGINALD',rx,40,{size:7.5,fill:'#cfe0ff'});}
  // the gasoline: three cans
  const ty=Input.touch?224:222;for(let i=0;i<3;i++){const x=12+i*13,on=i<this.tank;X.globalAlpha=on?1:.35;X.fillStyle=INK;X.fillRect((x-5)*K,(ty-6)*K,10*K,13*K);X.fillStyle=on?'#c8322a':'#6a5a52';X.fillRect((x-4)*K,(ty-4)*K,8*K,10*K);X.fillStyle='#e2b857';X.fillRect((x+.5)*K,(ty-7.4)*K,3*K,3*K);X.globalAlpha=1;}
  HUD.text(this.boostT>0?'BURNING!':'GASOLINE',8,ty-12,{size:7.5,align:'left',fill:this.boostT>0?'#ffe27a':'#fff8e6'});if(this.tank>0&&!Input.touch&&this.boostT<=0)HUD.text(Input.padId?'RB':'↑',50,ty,{size:10,align:'left',fill:Math.floor(T*3)%2?'#ffe27a':'#fff8e6'});
  HUD.text(Math.round(this.v/A.top*40)+' MPH',312,226,{size:9,align:'right',font:'Rye',fill:this.boostT>0?'#ffe27a':'#fff8e6'});if(this.hats)HUD.text(`HAT BOXES ${this.hats}`,312,215,{size:8,align:'right',fill:'#f7c9d8'});
  if(this.drafting&&this.draftT>.25&&!this.over)HUD.pill('SLIPSTREAM! STAY BEHIND',160,212,{size:8.5,fill:'#cfe0ff'});
  if(this.mudT>0)HUD.pill('STUCK IN THE MUD!',160,212,{size:8.5,fill:'#e8c08a'});else if(this.oilT>0)HUD.pill('SLIDING!',160,212,{size:8.5,fill:'#cfe0ff'});
  if(this.warn&&Math.floor(T*6)%2)HUD.callout('RACER BEHIND YOU! MOVE OVER',{size:10,y:56,fill:'#ff9a7a'});
  const btn=HUD.act();if(!this.over){
   if(this.clock<4.5)HUD.pill(Input.touch?'SLIDE YOUR LEFT THUMB TO STEER':Input.padId?'STEER WITH THE STICK':'◀ ▶ ARROW KEYS STEER',160,150,{size:9});
   else if(this.tank>0&&!this.told.burned&&this.clock<11&&!this.air){if(this.boostT>0)this.told.burned=1;HUD.pill(Input.touch?'TAP GAS FOR A BURST OF SPEED':Input.padId?'RB = BURN GASOLINE':'↑ = BURN GASOLINE FOR SPEED',160,150,{size:9,fill:'#ffe27a'});}
   const ani=this.objs.find(o=>(o.k==='chicken'||o.k==='cow')&&!o.fled&&o.y-this.y<170&&o.y-this.y>0);
   if(this.prompt==='honk'&&!this.reg.esc&&this.escT<=0){if(Math.floor(T*5)%2)HUD.text(Input.touch?'HONK AT HIM!':`HONK AT HIM!  ${btn}`,160,96,{size:15,font:'Rye',grad:['#fff','#ffe27a','#c46a12'],strokeW:7});}
   else if(ani&&this.honked<3&&this.clock>4.5&&!(this.tank>0&&!this.told.burned&&this.clock<11))HUD.pill(`${Input.touch?'HONK':btn+' = HONK!'} scares the ${ani.k==='cow'?'COWS':'CHICKENS'} away`,160,150,{size:9,fill:'#fff3b0'});}
  {const p=this.pops[this.pops.length-1];if(p&&!this.over)HUD.callout(p.txt,{x:160,y:76-Math.round(p.t*6),size:10,fill:'#ffe27a'});}
  if(this.msg&&!(this.over&&this.msg.big))HUD.callout(this.msg.txt,{size:this.msg.big?11:9.5,y:228});
  if(this.over&&this.endT>.15){if(this.res==='win'){HUD.text('CAUGHT YOU, REGINALD!',160,104,{size:19,font:'Rye',grad:['#fff','#ffe27a','#c46a12'],strokeW:8});HUD.text("(HE'S STUCK IN THE MUD.)",160,124,{size:9,font:'Rye',fill:'#f2ead8'});}
   else HUD.text('THEY GOT AWAY...',160,110,{size:20,font:'Rye',grad:['#fff','#a9c4ff','#3b5bb5'],strokeW:8});}}});

// ===== THE SHOOTING GALLERY, second edition (Dec 2026): a Blender-built stall, bigger tin targets, and three rounds against Reginald.
// 1 THE BELTS, 2 MIND THE SONGBIRD (don't hit the bird), 3 LIGHTS OUT (hit the bell to bring the lights back), then his hat. =====
const G2={RH:.8,PICK:.12,SH:8,S:1.32,T:[14,14,16],shelf:[197,155,113],x0:36,x1:284,pts:{duck:1,bull:2,owl:2,pipe:3,rabbit:3,bear:5,star:5,bell:3,bird:-3},r:{duck:14,bull:14,owl:14,pipe:9.5,rabbit:15,bear:15,star:14,bell:13,bird:14},mid:{duck:14,bull:16.5,owl:16,pipe:14,rabbit:16,bear:17,star:16,bell:11,bird:15},
 NAME:['ROUND 1: THE BELTS','ROUND 2: MIND THE SONGBIRD!','ROUND 3: LIGHTS OUT!'],SUB:['Ducks 1 · Bull’s-eyes 2 · Owls 2 · Bears 5','Clay pipes 3 · Do NOT hit the bluebird','Rabbits 3 · Stars 5 · Hit the bell for light'],
 rounds:[[[30,['duck','duck','bull','duck','duck','bull']],[-40,['owl','bull','owl','duck','owl','bull']],[52,['duck','bear','duck','bull','duck']]],
  [[-38,['pipe','pipe','duck','pipe','pipe','duck','pipe']],[46,['owl','bird','owl','bull','bird','owl']],[-60,['bear','bird','bull','duck','bear']]],
  [[42,['duck','pipe','bull','duck','pipe','bull']],[0,[]],[-78,['star','owl','duck','star','owl']]]]};
Object.assign(Gallery,{
 medalGoals:{silver:'score 110 points or more',gold:'score 200 points, hit his hat, and spare every songbird'},SILVER:110,GOLD:200,
 medal(){return this.score>=this.GOLD&&this.hatHit&&!this.birds?'gold':this.score>=this.SILVER?'silver':'bronze';},perfect(){return this.medal()==='gold';},
 won(){return this.score>this.reg.score;},pts(k){return G2.pts[k]||1;},hitR(p){return p==='touch'?5:2;},
 regHit(){return Math.min(.93,G2.RH+.08*(Flow.D()-1));},regGap(){return 1.15/Math.sqrt(Flow.D());},
 enter(){this.hits=0;this.score=0;this.streak=0;this.best=0;this.bonus=0;this.over=false;this.done=false;this.cx=160;this.cy=130;this.flash=0;this.kick=0;this.lastM=[Input.mouse.x,Input.mouse.y];this.msg=null;this.t=0;this.puffs=[];this.pop=[];this.bits=[];this.src='mouse';
  this.hat=null;this.extra=0;this.hatHit=false;this.yelp=null;this.dead=0;this.birds=0;this.hatMsg=null;this.hatFly=null;this.said=null;this.sayT=0;this.dark=0;this.shake=0;this.bang=0;
  this.reg={score:0,shots:0,streak:0,cx:250,cy:110,tgt:null,aimT:0,next:1.2,steal:false,flash:0};this.saidStart=false;this.round=-1;this.nextRound();},
 nextRound(){this.round++;this.shots=G2.SH;this.reg.shots=G2.SH;this.reg.tgt=null;this.reg.next=1;this.time=Math.max(9,G2.T[this.round]-1.5*Flow.lap());this.wait=this.round?2.1:2.6;this.started=false;this.items=[];this.pups=.4;this.lit=this.round<2;
  G2.rounds[this.round].forEach(([v,ks],row)=>{const gap=Math.max(48,(G2.x1-G2.x0+44)/Math.max(1,ks.length));ks.forEach((k,i)=>this.items.push({row,kind:k,x:G2.x0-20+i*gap,v,span:gap*ks.length,down:0,ph:i}));});
  if(this.round===2)this.items.push({row:3,kind:'bell',x:160,v:0,down:0,ph:0,fix:1});Snd.fx('sfx_bike_bell','ding');},
 at(it,back){let x=it.x;if(back&&it.v)x-=it.v*this.speed()*back;const y=it.row===3?62:G2.shelf[it.row],up=it.pop!=null?clamp(Math.min(it.pop*6,(it.life-it.pop)*6),0,1):1;return {x:it.row===3?160+Math.sin(this.t*1.6)*30:x,y:y-G2.mid[it.kind]*(it.row===3?0:1)*up+(it.row===3?6:0),r:G2.r[it.kind]*(up<.5?0:1),it,up};},
 onScreen(back){const o=[];for(const it of this.items){if(it.down)continue;const p=this.at(it,back);if(p.x<G2.x0+3||p.x>G2.x1-3||p.r<=0)continue;o.push(p);}return o.sort((a,b)=>Math.hypot(a.x-this.cx,a.y-this.cy)-Math.hypot(b.x-this.cx,b.y-this.cy));},
 speed(){return (1+Math.min(.45,.05*this.streak))*Flow.D();},
 hatPos(){const h=this.hat;return !h||h.hit||h.gone||h.up<.6?null:{x:160+h.x,y:132,r:13};},
 fire(){if(this.over||!this.started)return;const lag=this.STICKY,R=this.hitR(this.src==='mouse'?this.ptr:'mouse'),hp=this.hatPos();
  if(this.extra>0&&hp&&(Math.hypot(hp.x-this.cx,hp.y-this.cy)<hp.r+R||this.shots<=0)){this.extra=0;this.bangs();if(Math.hypot(hp.x-this.cx,hp.y-this.cy)<hp.r+R){this.hat.hit=true;this.hatHit=true;this.score+=5;Snd.fx('sfx_tin_target','clank');Snd.fx('sfx_whoosh','pop');this.float('HAT TRICK! +5',hp.x,hp.y-10,1);this.hatFly={x:hp.x,y:hp.y,t:0};this.yelp=0;}else{this.hat.gone=true;this.miss();}this.check();return;}
  if(this.shots<=0){tone(180,.05,'square',.03);return;}this.shots--;this.bangs();
  const d=o=>Math.hypot(o.x-this.cx,o.y-this.cy)-o.r,a=this.onScreen().filter(o=>d(o)<=R).sort((p,q)=>d(p)-d(q))[0]||this.onScreen(lag).filter(o=>d(o)<=0)[0];
  if(!a){this.streak=0;this.miss();this.check();return;}
  const it=a.it,k=it.kind;it.down=.01;Snd.fx('sfx_tin_target','clank');this.burst(a.x,a.y,k);
  if(k==='bird'){this.birds++;this.streak=0;this.score=Math.max(0,this.score-3);this.float('NOT THE BIRD! −3',a.x,a.y-10,0);Snd.womp&&tone(300,.3,'sawtooth',.03,0,140);this.shake=1;this.check();return;}
  if(k==='bell'){this.lit=true;Snd.ding();this.float('LIGHTS! +3',a.x,a.y+18,1);this.score+=3;this.streak++;this.hits++;it.down=.01;it.keep=1;this.check();return;}
  this.hits++;this.streak++;this.best=Math.max(this.best,this.streak);const dc=Math.hypot(a.x-this.cx,a.y-this.cy)<=3.2,m=this.mult(this.streak),p=this.pts(k)*m+(dc?1:0);if(dc){this.dead++;tone(1760,.07,'sine',.035,0,2640);}
  this.score+=p;if(k==='bear')this.bark('cbear');if(this.reg.tgt===it&&this.reg.steal)this.bark('foiled',true);this.float((dc?'DEAD CENTER ':'')+'+'+p+(m>1?' x'+m:''),a.x,a.y-12,1);if(this.streak===8)this.float('ON FIRE! x3',160,84,1);this.check();},
 mult(n){return n>=8?3:n>=4?2:1;},
 bangs(){this.flash=1;this.kick=1;Snd.fx('sfx_cork_gun','pop');if(typeof Front!=='undefined')Front.rumble(45,.3,.2);},
 miss(){this.puffs.push({x:this.cx,y:this.cy,t:0});if(this.started&&Math.random()<.35)this.bark('cmiss');tone(2100,.05,'triangle',.04,0,1300);noise(.08,3000,500,.07);},
 float(txt,x,y,good){this.pop.push({txt,x:clamp(x,58,262),y,t:0,good});},
 burst(x,y,k){const c=k==='pipe'?'#fbf6ea':k==='bird'?'#7fc0ef':'#ffe27a';for(let i=0;i<9;i++)this.bits.push({x,y,vx:rnd(-70,70),vy:rnd(-90,10),t:0,c});},
 hatLive(){return !!(this.hat&&!this.hat.hit&&!this.hat.gone&&this.extra>0);},
 check(){if(this.shots<=0&&this.reg.shots<=0&&!this.hatLive()&&!(this.round===2&&!this.hat))this.endRound();},
 endRound(){if(this.over||!this.started)return;this.started=false;const b=this.shots;if(b>0&&this.time<=0)this.shots=0;if(this.round<2){this.wait=99;this.gapT=1;}else this.end(this.won()?'win':'fail');},
 end(r){if(this.over)return;this.over=true;this.endT=0;this.res=r;},
 update(dt){this.t+=dt;this.puffs=this.puffs.filter(p=>(p.t+=dt)<.6);this.pop=this.pop.filter(p=>(p.t+=dt)<1);for(const b of this.bits){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=260*dt;}this.bits=this.bits.filter(b=>b.t<.7);this.shake=Math.max(0,this.shake-dt*3);
  this.flash*=.8;this.kick*=.82;if(this.hatFly&&(this.hatFly.t+=dt)>1.2)this.hatFly=null;if(this.hatMsg&&(this.hatMsg.t+=dt)>1.6)this.hatMsg=null;
  if(this.yelp!=null&&((this.yelp+=dt)>1.5||typeof Voice==='undefined'||!Voice.busy())){this.yelp=null;this.said={txt:'My HAT!',t:0,len:0};this.sayT=4;}
  this.sayT-=dt;if(this.said&&(this.said.t+=dt)>Math.max(2.2,this.said.len||0))this.said=null;
  const want=this.round===2&&!this.lit&&this.started?1:0;this.dark+=(want-this.dark)*Math.min(1,dt*5);
  if(this.over){this.endT+=dt;if(this.endT>1.7&&!this.done){this.done=true;Flow.finish(this.res);}return;}
  this.crosshair(dt);
  if(this.gapT){this.gapT-=dt;if(this.gapT<=0){this.gapT=0;this.nextRound();}return;}
  if(!this.started){this.wait-=dt;if((Input.pressed('act')||Input.cur.click)&&this.wait<(this.round?1.4:1.9))this.wait=0;this.belts(dt*.5);if(this.wait<=0){this.started=true;if(!this.saidStart){this.saidStart=true;this.bark('start',true);}}return;}
  this.time=Math.max(0,this.time-dt);if(Input.pressed('act')||Input.cur.click)this.fire();if(!this.started)return;
  if(this.round===2&&!this.hat&&(this.time<=6||this.shots<=2)){this.hat={up:0,t:0,x:0,v:(Math.random()<.5?-1:1)*92,hit:false,gone:false};this.extra=1;this.hatMsg={txt:'BONUS SHOT! HIT HIS HAT!',t:0};Snd.fx('sfx_pop','pop');}
  if(this.hat&&!this.hat.hit){const h=this.hat;h.t+=dt;if(!h.gone&&h.t>=4.2){h.gone=true;this.extra=0;this.hatMsg={txt:"TOO SLOW! HAT'S GONE",t:0};this.check();}h.up=h.gone?Math.max(0,h.up-dt*4):Math.min(1,h.up+dt*4);h.x+=h.v*dt;if(Math.abs(h.x)>82){h.x=Math.sign(h.x)*82;h.v=-h.v;}}
  // rabbits pop up on the middle shelf in the dark
  if(this.round===2){this.pups-=dt;const up=this.items.filter(i=>i.pop!=null&&!i.down);if(this.pups<=0&&up.length<3&&!(this.hat&&!this.hat.gone&&!this.hat.hit)){this.pups=.55+Math.random()*.5;const s=[66,104,142,180,218,256].filter(x=>!up.some(u=>Math.abs(u.x-x)<20));this.items.push({row:1,kind:Math.random()<.16?'bird':'rabbit',x:s[Math.floor(Math.random()*s.length)],v:0,down:0,pop:0,life:1.7,ph:0});}
   for(const i of this.items)if(i.pop!=null&&!i.down&&(i.pop+=dt)>i.life)i.dead=1;this.items=this.items.filter(i=>!i.dead);}
  this.regAI(dt);this.belts(dt);if(this.started&&this.time<=0)this.endRound();else if(this.started&&this.shots<=0&&this.reg.shots<=0)this.check();},
 belts(dt){const sp=this.speed();for(const it of this.items){if(it.v){it.x+=it.v*sp*dt;const a=G2.x0-24,b=a+it.span;if(it.x>b)it.x-=it.span;if(it.x<a)it.x+=it.span;}if(it.down&&!it.keep){it.down+=dt*3;if(it.down>(it.pop!=null?1.4:4.5)){if(it.pop!=null)it.dead=1;else it.down=0;}}}this.items=this.items.filter(i=>!i.dead);},
 crosshair(dt){if(Input.mouse.x!==this.lastM[0]||Input.mouse.y!==this.lastM[1]){this.lastM=[Input.mouse.x,Input.mouse.y];this.aim(...this.lastM);this.src='mouse';}
  const m=190*dt,kx=(Input.down('right')?1:0)-(Input.down('left')?1:0),ky=(Input.down('down')?1:0)-(Input.down('up')?1:0),pa=Input.padAim&&(Input.padAim[0]||Input.padAim[1])?Input.padAim:null;
  if(kx||ky){this.cx+=kx*m;this.cy+=ky*m;this.src='keys';}if(pa){this.cx+=pa[0]*m*1.4;this.cy+=pa[1]*m*1.4;this.src='pad';}this.aim(this.cx,this.cy);
  if(kx||ky||pa){const o=this.onScreen().find(o=>o.it.kind!=='bird');if(o&&Math.hypot(o.x-this.cx,o.y-this.cy)<=16){const f=1-Math.pow(.88,dt*60);this.aim(this.cx+(o.x-this.cx)*f,this.cy+(o.y-this.cy)*f);}}},
 regAI(dt){const g=this.reg;g.flash*=.8;if(g.shots<=0)return;if(!g.tgt){g.next-=dt*(this.shots<=0?3:1);if(g.next>0)return;const vis=this.onScreen().filter(o=>o.it.kind!=='bird'&&o.it.kind!=='bell'&&(o.it.pop==null||o.it.life-o.it.pop>.8));if(!vis.length)return;
   const mine=vis.find(o=>Math.hypot(o.x-this.cx,o.y-this.cy)<18);g.steal=!!mine&&Math.random()<.25;const best=[...vis].sort((a,b)=>this.pts(b.it.kind)-this.pts(a.it.kind))[0],o=g.steal?mine:Math.random()<G2.PICK?best:vis[Math.floor(Math.random()*vis.length)];g.tgt=o.it;g.aimT=g.steal?.85:.6;if(g.steal)this.bark('steal',true);return;}
  const o=this.onScreen().find(o=>o.it===g.tgt),f=1-Math.pow(.0005,dt);if(o){g.cx+=(o.x-g.cx)*f;g.cy+=(o.y-g.cy)*f;}if((g.aimT-=dt*(this.shots<=0?2:1))>0)return;g.shots--;g.flash=1;Snd.fx('sfx_cork_gun','pop',.6);
  if(o&&Math.random()<this.regHit()){g.tgt.down=.01;g.streak++;const p=this.pts(g.tgt.kind)*(g.streak>=3?2:1);g.score+=p;this.pop.push({txt:'+'+p,x:o.x,y:o.y-10,t:0,reg:1});if(g.tgt.kind==='bear')this.bark('bear');}else{g.streak=0;this.puffs.push({x:g.cx+rnd(-9,9),y:g.cy+rnd(-7,7),t:0});if(o&&Math.random()<.4)this.bark('miss');}
  g.tgt=null;g.steal=false;g.next=this.regGap()*rnd(.8,1.25);this.check();},
 draw(){const T=now(),c=sharp(),me=this;c.save();c.beginPath();c.rect(0,0,320,240);c.clip();if(this.shake>0)c.translate(rnd(-2,2)*this.shake,rnd(-1,1)*this.shake);
  const bg=A2.bg('stall'),fr=A2.bg('front');c.fillStyle='#23406a';c.fillRect(0,0,320,240);if(bg)c.drawImage(bg,0,0,320,240);
  // the targets, back shelf first
  const S=[...this.items].sort((a,b)=>b.row-a.row);for(const it of S){const p=this.at(it);if(p.x<G2.x0-22||p.x>G2.x1+22)continue;const y=it.row===3?58:G2.shelf[it.row],fall=it.down&&!it.keep?Math.max(.04,1-it.down*2.2):1;if(it.down&&!it.keep&&it.down>.6)continue;
   if(it.row===3){c.strokeStyle=INK;c.lineWidth=1.2;c.beginPath();c.moveTo(160,34);c.lineTo(p.x,p.y-10);c.stroke();B3.put(c,'gal','bell',p.x,p.y+14,{s:1.25,rot:Math.sin(T*1.6)*.12+(it.keep?Math.sin(T*22)*.25:0)});continue;}
   const wob=it.v?Math.sin(T*7+it.ph)*.05:0;c.save();c.beginPath();c.rect(0,0,320,y+3);c.clip();B3.put(c,'gal',it.kind,p.x,y+4+(1-p.up)*38,{s:G2.S,sy:fall,rot:wob,flip:it.kind!=='bull'&&it.v<0});if(it.kind==='star'){c.fillStyle=`rgba(255,246,190,${.5+.5*Math.sin(T*12+it.ph)})`;for(let i=0;i<3;i++){const a=T*3+i*2.1;c.fillRect(p.x+Math.cos(a)*14,p.y+Math.sin(a)*13,1.4,1.4);}}c.restore();}
  if(this.hat&&!this.hat.hit&&this.hat.up>0){const x=160+this.hat.x,y=155-24*this.hat.up;c.fillStyle='#6b4224';c.fillRect(x-1.2,y,2.4,26);unsharp();ART.drawBoater(X,x*K,y*K,30*K,COL.blue);sharp();}
  // dark: only a lantern's worth of light follows the sights
  if(this.dark>.02){const g=c.createRadialGradient(this.cx,this.cy,14,this.cx,this.cy,74);g.addColorStop(0,'rgba(6,8,22,0)');g.addColorStop(.55,`rgba(6,8,22,${.45*this.dark})`);g.addColorStop(1,`rgba(6,8,22,${.86*this.dark})`);c.fillStyle=g;c.fillRect(0,0,320,240);
   const b=this.items.find(i=>i.kind==='bell');if(b&&!b.down){const p=this.at(b),q=c.createRadialGradient(p.x,p.y,2,p.x,p.y,24);q.addColorStop(0,`rgba(255,226,130,${.5*this.dark})`);q.addColorStop(1,'rgba(255,226,130,0)');c.fillStyle=q;c.fillRect(p.x-26,p.y-26,52,52);B3.put(c,'gal','bell',p.x,p.y+14,{s:1.25,rot:Math.sin(T*1.6)*.12});}}
  for(const p of this.puffs){const k=p.t/.6;c.fillStyle=`rgba(236,222,190,${.8*(1-k)})`;for(let i=0;i<5;i++){const a=i*1.26;c.beginPath();c.arc(p.x+Math.cos(a)*k*8,p.y+Math.sin(a)*k*6-k*4,2+k*3,0,7);c.fill();}}
  for(const b of this.bits){c.globalAlpha=1-b.t/.7;c.fillStyle=INK;c.fillRect(b.x-1.4,b.y-1.4,3.2,3.2);c.fillStyle=b.c;c.fillRect(b.x-.9,b.y-.9,2.2,2.2);}c.globalAlpha=1;
  if(fr)c.drawImage(fr,0,0,320,240);
  for(let i=0;i<17;i++)if((i+Math.floor(T*5))%3===0){c.fillStyle='rgba(255,226,130,.55)';c.beginPath();c.arc(i*20,2.6,5,0,7);c.fill();}
  // Josephine and Reginald at the ends of the counter
  ART.SC=3;const jo=ART.jo(this.streak>=4?'swoon':this.time<5&&this.started?'bored':'watch'),jh=104,rg=ART.reg(this.reg.score>this.score?'laugh':this.reg.score<this.score-6?'sour':'smug',true),rh=112;ART.SC=null;
  c.drawImage(jo,22-jh*jo.width/jo.height/2,230-jh,jh*jo.width/jo.height,jh);c.drawImage(rg,300-rh*rg.width/rg.height/2,232-rh,rh*rg.width/rg.height,rh);
  // the two rifles
  const gun=(x,y,tx,ty,k,s)=>{c.save();c.translate(x,y);c.rotate(Math.atan2(ty-y,tx-x));c.translate(-k*5,0);c.scale(s,s);c.fillStyle=INK;c.beginPath();c.moveTo(-20,-5);c.lineTo(8,-4.4);c.lineTo(52,-3.6);c.lineTo(52,3.4);c.lineTo(8,4.4);c.lineTo(-20,9);c.closePath();c.fill();c.fillStyle='#a8682f';c.beginPath();c.moveTo(-18.6,-3.6);c.lineTo(9,-3);c.lineTo(9,3);c.lineTo(-18.6,7.2);c.closePath();c.fill();c.fillStyle='#c98a4a';c.fillRect(-17,-2.8,25,1.6);c.fillStyle='#5b636e';c.fillRect(9,-2.4,42,4.6);c.fillStyle='#aeb6c0';c.fillRect(9,-2.4,42,1.4);c.fillStyle='#e0b64e';c.fillRect(7.6,-3.2,2.4,6.4);if(k>.3){c.fillStyle=`rgba(255,244,190,${k})`;c.beginPath();c.arc(55,0,8*k,0,7);c.fill();}c.restore();};
  gun(278,158,this.reg.cx,this.reg.cy,this.reg.flash,.62);gun(206+(this.cx-160)*.22,244,this.cx,this.cy,this.kick,1.15);
  // the sights
  const ring=(x,y,r,a,b)=>{for(const [w,col] of [[2.6,INK],[1.2,a]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,0,7);c.moveTo(x-r-4,y);c.lineTo(x-3,y);c.moveTo(x+3,y);c.lineTo(x+r+4,y);c.moveTo(x,y-r-4);c.lineTo(x,y-3);c.moveTo(x,y+3);c.lineTo(x,y+r+4);c.stroke();}c.fillStyle=b;c.beginPath();c.arc(x,y,1.1,0,7);c.fill();};
  if(this.started&&this.reg.shots>0){ring(this.reg.cx,this.reg.cy,6.5,this.reg.steal&&Math.floor(T*8)%2?'#ff6a5a':'#9ab6ff','#9ab6ff');}
  if(!Input.touch||this.flash>.2||this.src!=='mouse')ring(this.cx,this.cy,8,'#fff6d0','#ff5a4a');
  if(this.flash>.05){c.fillStyle=`rgba(255,240,190,${this.flash*.16})`;c.fillRect(0,0,320,240);}
  c.restore();unsharp();if(this.hatFly){const f=this.hatFly,t=f.t;X.save();X.globalAlpha=Math.max(0,1-t/1.2);ART.drawBoater(X,(f.x+70*t)*K,(f.y-110*t+160*t*t)*K,26*K,COL.blue,t*12);X.restore();}
  this.hud(T);},
 hud(T){HUD.text('SHOOTING GALLERY',160,16.5,{size:15.5,font:'Rye',grad:['#fff7d1','#f3c64e','#d9862c'],strokeW:5});
  const plate=(x,w)=>{X.fillStyle='rgba(18,12,9,.82)';X.beginPath();X.roundRect(x*K,7*K,w*K,21*K,4*K);X.fill();};plate(2,31);HUD.text('ROUND',17.5,12.5,{size:6.5,fill:'#fff1c4',stroke:0});HUD.text(`${Math.min(3,this.round+1)}/3`,17.5,21.5,{size:10,fill:'#ffe27a',stroke:0});plate(287,31);HUD.text(Math.ceil(this.time)+' s',302.5,17.5,{size:12,fill:this.time<5?'#ff8a7a':'#fff8e6',stroke:0});
  // the counter holds the score
  X.fillStyle='rgba(18,12,9,.8)';X.beginPath();X.roundRect(48*K,213*K,224*K,25*K,5*K);X.fill();const lead=this.score-this.reg.score;
  HUD.text('CHARLIE',54,219.5,{size:7.5,align:'left',fill:'#ffe27a',stroke:0});HUD.text(this.score,54,230.5,{size:13,align:'left',font:'Rye',fill:'#fff6d8',stroke:0});HUD.text('REGINALD',266,219.5,{size:7.5,align:'right',fill:'#a9c4ff',stroke:0});HUD.text(this.reg.score,266,230.5,{size:13,align:'right',font:'Rye',fill:'#e2ecff',stroke:0});
  HUD.text(lead>0?'YOU LEAD!':lead?`BEHIND BY ${-lead}`:'ALL EVEN',160,232,{size:8,fill:lead>0?'#ffe27a':lead?'#ff9a8a':'#fff8e6',stroke:0});
  for(let i=0;i<G2.SH;i++){const x=(160-G2.SH*4.5+i*9+1.6)*K,on=i<this.shots;X.globalAlpha=on?1:.25;X.fillStyle='#e0b64e';X.fillRect(x,217*K,6*K,8.5*K);X.fillStyle='#c8322a';X.fillRect(x,215*K,6*K,3*K);X.globalAlpha=1;}if(this.hatLive())HUD.text('+1',204,220,{size:9,fill:'#9ab6ff',stroke:0});
  for(const p of this.pop){const y=p.y-p.t*16;X.globalAlpha=Math.min(1,(1-p.t)*2.5);HUD.text(p.txt,p.x,y,{size:p.reg?9:10.5,font:'Rye',fill:p.reg?'#b9ccff':p.good?'#ffe27a':'#ff9a8a',strokeW:5});X.globalAlpha=1;}
  if(this.streak>=4&&!this.over)HUD.pill(`${this.streak} IN A ROW · x${this.mult(this.streak)}`,160,204,{size:8.5,fill:'#ffb07a'});if(this.hatMsg)HUD.callout(this.hatMsg.txt,{y:92,size:11,fill:'#ffe27a'});
  if(this.said)HUD.say(this.said.txt,214,66,282,132,{w:104,size:7.5,who:'reg'});
  if(!this.started&&!this.over&&!this.gapT){X.fillStyle='rgba(10,8,18,.45)';X.fillRect(0,34*K,CW,176*K);HUD.callout(G2.NAME[this.round],{y:100,size:15});HUD.pill(G2.SUB[this.round],160,122,{size:9});if(!this.round)HUD.pill(Input.touch?'TAP A TARGET TO SHOOT IT':Input.padId?'AIM: STICK · SHOOT: A':'AIM: MOUSE or ARROWS · SHOOT: CLICK or SPACE',160,140,{size:9,fill:'#fff3b0'});else HUD.pill('8 FRESH SHOTS',160,140,{size:9,fill:'#fff3b0'});}
  if(this.over){HUD.text(this.res==='win'?'SHARPSHOOTER!':'REGINALD WINS!',160,108,{size:24,font:'Rye',grad:this.res==='win'?['#fff','#ffe27a','#c46a12']:['#fff','#a9c4ff','#3b5bb5'],strokeW:8});HUD.pill(`CHARLIE ${this.score} · REGINALD ${this.reg.score}`,160,132,{size:10,fill:'#fff3b0'});}}});
if(typeof QA!=='undefined'&&QA.bots)QA.bots.gallery=e=>{const h=e.extra>0&&e.hatPos(),t=h||e.onScreen().filter(o=>o.it.kind!=='bird')[0];if(!t)return;e.aim(t.x,t.y);QA._g=(QA._g||0)+1;if(QA._g%6===0)QA.press('act');};

// ===== THE STEEPLECHASE and THE HIGH-WHEEL RACE, second edition scenery (Dec 2026): Blender farmland, fairground, tin horses and grandstand =====
B3.add('race','art/race_atlas.webp',{"gate":[0,0,456,461,223.0,218.0],"stand":[0,463,582,371,282.0,181.0],"elm":[584,463,157,356,82.0,173.0],"oak":[743,463,279,328,140.0,145.0],"nagb":[0,836,383,300,189.0,154.0],"nagg":[385,836,383,300,189.0,154.0],"nagp":[0,1138,383,300,189.0,154.0],"nagt":[385,1138,383,300,189.0,154.0],"nagw":[0,1440,383,300,189.0,154.0],"board":[385,1440,324,263,162.0,125.0],"post":[711,1440,180,148,90.0,70.0],"postr":[0,1742,180,148,90.0,70.0],"goose":[182,1742,95,86,49.0,46.0],"fence":[279,1742,88,82,44.0,44.0],"hedge":[369,1742,112,54,56.0,19.0],"fallen":[483,1742,111,52,51.0,26.0]},4,{"nagw": [10.4, 8.6, 4.0, 88], "nagb": [10.4, 8.6, 4.0, 88], "nagt": [10.4, 8.6, 4.0, 88], "nagp": [10.4, 8.6, 4.0, 88], "nagg": [10.4, 8.6, 4.0, 88], "fence": [2.6, 2.2, 0.9, 86], "fallen": [3.0, 1.6, 0.5, 86], "hedge": [2.8, 2.0, 0.8, 86], "stand": [15, 9.5, 4.2, 80], "gate": [12, 12.5, 6.0, 86], "oak": [9, 9.5, 4.4, 86], "elm": [7, 9.5, 4.4, 86], "post": [5.0, 4.2, 1.9, 86], "postr": [5.0, 4.2, 1.9, 86], "board": [9, 7.5, 3.4, 86], "goose": [2.6, 2.4, 1.0, 86]});
{const old=horse;horse=function(body,mane,saddle){const n={'#3a3a42':'nagb','#2a2a2e':'nagb','#c9a070':'nagt','#b8865a':'nagg','#e8c8d0':'nagp','#e8d0b0':'nagt'}[body]||'nagw';if(!B3.ok('race')||!B3.put(Q,'race',n,0,-2,{s:1.88}))old(body,mane,saddle);};}
const Races={
 sky(c,a,b,h){const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(-6,-6,332,h+8);},
 clouds(c,off,col='rgba(255,252,238,.92)'){for(let i=0;i<6;i++){const x=((i*83-off)%470+470)%470-70,y=30+(i*17)%34,s=.8+(i%3)*.25;c.fillStyle='rgba(120,150,170,.22)';c.beginPath();c.ellipse(x+2,y+5*s,25*s,4*s,0,0,7);c.fill();c.fillStyle=col;c.beginPath();for(const [dx,dy,r] of [[-15,1,7],[-4,-4,10],[9,-2,8],[18,2,6]]){c.moveTo(x+dx*s+r*s,y+dy*s);c.arc(x+dx*s,y+dy*s,r*s,0,7);}c.fill();c.fillRect(x-17*s,y+1*s,37*s,6*s);}},
 strip(c,n,off,y,w=640){const im=A2.bg(n);if(!im)return;const h=w*im.naturalHeight/im.naturalWidth;let x=-(((off%w)+w)%w);for(;x<322;x+=w-.4)c.drawImage(im,x,y-h,w,h);},
 label(c,t,x,y,px,col='#ffe27a',f='Rye'){c.fillStyle=col;c.font=`${px}px ${f}`;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y);c.textBaseline='alphabetic';},
 horse(S,T){const c=sharp(),H=HORSE,sh=S.shake>0?Math.sin(T*60)*S.shake*3:0;c.save();c.translate(sh,0);
  this.sky(c,'#6fb4dc','#fbeec6',112);this.clouds(c,S.x*.05);this.strip(c,'farm',S.x*.12,96,560);this.strip(c,'fair',S.x*.42+80,107,700);
  for(let i=0;i<3;i++){const x=((i*330+190-S.x*.8)%990+990)%990-150;if(x>-60&&x<380){B3.put(c,'race','board',x,112,{s:.8});const [a,b]=[['COUNTY FAIR','STEEPLECHASE'],['RIDE THE','HORSES · 10¢'],['GRAND RACES','TODAY']][i];this.label(c,a,x,71.5,6.6);this.label(c,b,x,79.8,5.6,'#fff6e0');}}
  const g=c.createLinearGradient(0,104,0,240);g.addColorStop(0,'#8fb35a');g.addColorStop(.12,'#8fb35a');g.addColorStop(.125,'#edd39c');g.addColorStop(1,'#d9b071');c.fillStyle=g;c.fillRect(-6,104,332,140);
  c.fillStyle='rgba(150,105,55,.35)';for(let i=0;i<44;i++){const x=((i*31-S.x*2)%360+360)%360-20;c.fillRect(x,126+(i*13)%112,5+i%4*3,1);}
  {const L2=[];for(let i=0;i<60;i++){const x=((i*9-S.x*.9)%540+540)%540-60;if(x<-12||x>332)continue;L2.push({id:Crowd.pick(Crowd.ALL,i*7+3),x,y:115+(i%3)*.8,h:20-(i%3),flip:i%2===1,f:Math.floor(T*5+i)%2,clipY:114.5,shadow:false});}Crowd.draw(c,L2,T);}
  for(let i=0;i<32;i++){const x=((i*12-S.x*.9)%384+384)%384-20;c.fillStyle=INK;c.fillRect(x-.5,110.4,3,9.6);c.fillStyle='#f7f1e2';c.fillRect(x,110.9,2,8.6);}
  c.fillStyle=INK;c.fillRect(-6,111.4,332,3.4);c.fillStyle='#f7f1e2';c.fillRect(-6,112,332,2.2);
  for(const s0 of [-36,S.dist+62])this.stand(S,c,S.sx(s0),T,s0>0);
  for(const [f,lab] of [[.25,'¼'],[.5,'½'],[.75,'¾']]){const x=S.sx(S.dist*f);if(x<-20||x>340)continue;B3.put(c,'race','postr',x,132,{s:.8,sx:.6});this.label(c,lab,x,109,8,'#fff');}
  S.track(c,134,.82);S.rider(c,'reg',S.rx,134,.82,T);S.track(c,196,1);S.rider(c,'hero',S.x,196,1,T);
  const fx=S.sx(S.dist);if(fx>-70&&fx<390){c.fillStyle=INK;c.fillRect(fx-2.6,58,5.2,166);for(let y=58,i=0;y<224;y+=8,i++){c.fillStyle=i%2?'#f7f1e2':PAL.red;c.fillRect(fx-1.8,y,3.6,8);}c.fillStyle=INK;c.beginPath();c.roundRect(fx-29,50,58,15,3);c.fill();c.fillStyle='#24305e';c.beginPath();c.roundRect(fx-28,51,56,13,2.4);c.fill();this.label(c,'FINISH',fx,58,9);}
  if(S.hatFly&&S.hatFly.t<3){const k=S.hatFly.t,x=S.sx(S.hatFly.s)-k*28,y=134-S.h(S.hatFly.s)*.82-44-k*40+k*k*22;if(y<230)ART.drawBoater(c,x,Math.min(y,214),17,COL.blue,k*7);}
  c.restore();unsharp();},
 stand(S,c,x,T,fin){if(x<-90||x>410)return;B3.put(c,'race','stand',x,114,{s:.86});this.label(c,'STEEPLECHASE',x,48.4,7.4);
  for(let r=0;r<2;r++)Crowd.row(c,{x0:x-48,x1:x+48,y:97+r*12.5,h:21,gap:9.6,ids:r?Crowd.ALL:Crowd.SIT.concat(Crowd.ALL),seed:r+(fin?5:1),t:T,cheer:.5,clipY:95+r*12,flip:'alt',shadow:false});
  if(fin){const won=S.over&&S.res==='win',jv=ART.jo(S.over?(won?'swoon':'bored'):S.x>S.rx?'swoon':undefined,false),h=50,w=h*jv.width/jv.height,bob=Math.max(0,Math.sin(T*6))*(S.x>S.rx||won?3:0);c.drawImage(jv,x+30-w/2,116-h-bob,w,h);}
  else{const bv=hBarker(),h=50,w=h*bv.width/bv.height;c.drawImage(bv,x+30-w/2,116-h-(S.clock<1.5?Math.abs(Math.sin(T*9))*2:0),w,h);}},
 track(S,c,base,k){const H=HORSE,y=s=>base-S.h(s)*k,s0=S.x-H.CX/H.SC-10,s1=S.x+(330-H.CX)/H.SC,ln=(col,w,f)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();f();c.stroke();},gy=base+26*k;c.lineCap='butt';
  const legs=()=>{for(let s=Math.ceil(s0/10)*10;s<s1;s+=10){const x=S.sx(s);c.moveTo(x,y(s)+2);c.lineTo(x,gy);}},brace=()=>{for(let s=Math.ceil(s0/20)*20;s<s1;s+=20){const x=S.sx(s),x2=S.sx(s+10);c.moveTo(x,y(s)+5);c.lineTo(x2,gy-2);c.moveTo(x2,y(s+10)+5);c.lineTo(x,gy-2);}},rail=()=>{for(let s=s0;s<=s1;s+=2){const x=S.sx(s);s===s0?c.moveTo(x,y(s)):c.lineTo(x,y(s));}};
  c.fillStyle='rgba(90,55,20,.22)';c.fillRect(-6,gy-1.5,332,4*k);ln(INK,2.2*k,brace);ln('#b27a44',1.1*k,brace);ln(INK,4*k,legs);ln('#c98f54',2.5*k,legs);
  for(const h of S.hurdles)if(h.water){const x=S.sx(h.s);if(x>-60&&x<380){c.fillStyle=INK;c.beginPath();c.ellipse(x,base+21*k,33*k,7.4*k,0,0,7);c.fill();c.fillStyle='#4fa3c4';c.beginPath();c.ellipse(x,base+21*k,31.8*k,6.4*k,0,0,7);c.fill();c.fillStyle='#d8f0f6';for(let i=0;i<5;i++)c.fillRect(x-24*k+i*11*k+Math.sin(now()*3+i)*2,base+(18.5+i%2*3)*k,7*k,.9);}}
  c.lineJoin='round';ln(INK,6.4*k,rail);ln('#8b5a34',4.6*k,rail);c.save();c.translate(0,-1.6*k);ln('#e6ebf0',1.5*k,rail);c.restore();
  for(const h of S.hurdles){const x=S.sx(h.s);if(x<-24||x>344)continue;const yy=y(h.s)-2*k;
   if(h.water)B3.put(c,'race','hedge',x,yy,{s:.78*k});else B3.put(c,'race',h.hit&&k===1?'fallen':'fence',x,yy,{s:.8*k});
   if(k===1&&h===S.next()&&S.inWindow()&&!S.over){c.strokeStyle=`rgba(255,226,122,${.6+.4*Math.sin(now()*20)})`;c.lineWidth=2;c.beginPath();c.arc(x,yy-7,14,0,7);c.stroke();}}
  if(k===1&&S.splash&&S.splash.t<.8){const x=S.sx(S.splash.s),t=S.splash.t;c.fillStyle='#d8f0f6';for(let i=0;i<12;i++){const a=-Math.PI*(i+.5)/12;c.beginPath();c.arc(x+Math.cos(a)*t*46,y(S.splash.s)-4+Math.sin(a)*t*52+t*t*70,2.2*(1-t),0,7);c.fill();}}},
 wheel(S,T){const c=sharp(),PX=WHEEL.PX,CX=WHEEL.CX,cam=S.x,sx=s=>CX+(s-cam)*PX,off=cam*PX,hy=x=>S.hh(cam+(x-CX)/PX);
  this.sky(c,'#5fa9d8','#ffe9b8',150);c.fillStyle='rgba(255,246,206,.5)';c.beginPath();c.arc(252,62,22,0,7);c.fill();c.fillStyle='#fff6d0';c.beginPath();c.arc(252,62,14,0,7);c.fill();this.clouds(c,off*.03);
  this.strip(c,'farm',off*.12,136,640);const fx=(S.dist-cam)*PX*.3+30;if(fx<330){const im=A2.bg('fair');if(im){const w=560,h=w*im.naturalHeight/im.naturalWidth;c.drawImage(im,fx,142-h,w,h);}}
  const g=c.createLinearGradient(0,132,0,176);g.addColorStop(0,'#86ab50');g.addColorStop(1,'#6f9644');c.fillStyle=g;c.beginPath();c.moveTo(-6,136);for(let x=-6;x<=326;x+=8)c.lineTo(x,136-hy(x)*.45);c.lineTo(326,244);c.lineTo(-6,244);c.fill();
  for(let i=0;i<6;i++){const x=((i*118-off*.5)%708+708)%708-120;if(x<-60||x>380)continue;B3.put(c,'race',i%2?'elm':'oak',x,150-hy(x)*.6,{s:.62+(i%3)*.1});}
  // the road over the hills
  c.beginPath();c.moveTo(-6,244);for(let x=-6;x<=326;x+=3)c.lineTo(x,170-hy(x));c.lineTo(326,244);c.closePath();const r=c.createLinearGradient(0,150,0,240);r.addColorStop(0,'#e8c48a');r.addColorStop(1,'#cf9f5c');c.fillStyle=r;c.fill();c.strokeStyle=INK;c.lineWidth=1.4;c.stroke();
  for(const [y0,a] of [[191,.28],[214,.32]]){c.strokeStyle=`rgba(130,85,40,${a})`;c.lineWidth=3;c.beginPath();for(let x=-6;x<=326;x+=6)c.lineTo(x,y0-hy(x));c.stroke();}
  c.fillStyle='rgba(120,78,36,.45)';for(let i=0;i<30;i++){const x=((i*29-off)%364+364)%364-20;c.fillRect(x,178+(i*17)%56-hy(x),5+i%3*3,1.2);}
  // white board fence and wildflowers along the road
  const F=[];for(let i=0;i<14;i++){const x=((i*30-off)%420+420)%420-40;F.push(x);}F.sort((a,b)=>a-b);
  for(const dy of [-15,-8]){c.beginPath();F.forEach((x,i)=>i?c.lineTo(x,170-hy(x)+dy):c.moveTo(x,170-hy(x)+dy));c.strokeStyle=INK;c.lineWidth=4.2;c.stroke();c.strokeStyle='#f7f1e2';c.lineWidth=2.8;c.stroke();}
  F.forEach(x=>{const y=170-hy(x);c.fillStyle=INK;c.fillRect(x-2.6,y-20.6,5.2,21);c.fillStyle='#f7f1e2';c.fillRect(x-1.9,y-20,3.8,20);c.fillStyle='#d9d2c0';c.fillRect(x+.6,y-20,1.3,20);});
  for(let i=0;i<34;i++){const x=((i*12.4-off)%422+422)%422-40,y=170-hy(x);c.strokeStyle='#4f7a34';c.lineWidth=1.1;c.beginPath();c.moveTo(x-2,y-4);c.lineTo(x,y+1);c.lineTo(x+2.4,y-4.6);c.stroke();if(i%3===0){c.fillStyle=['#f2c33a','#e8574a','#fff'][i/3%3];c.beginPath();c.arc(x+2.4,y-5,1.5,0,7);c.fill();}}
  // geese wander at the roadside and flap off when the riders come by
  for(const s of [38,124,140,232]){for(let j=0;j<3;j++){const d=cam-s+6,fly=Math.max(0,d+j*.6),x=sx(s+j*1.6)+fly*4,y=182+j*4-hy(clamp(x,0,320))-fly*fly*1.6;if(x<-30||x>350||y<10)continue;B3.put(c,'race','goose',x,y,{s:.62,rot:fly>0?Math.sin(T*30+j)*.14-.25:Math.sin(T*4+j)*.04});if(fly>0){c.strokeStyle=INK;c.lineWidth=3.6;c.beginPath();c.moveTo(x-1,y-6);c.lineTo(x-7,y-12-Math.sin(T*30+j)*7);c.stroke();c.strokeStyle='#f7f1e2';c.lineWidth=2.2;c.stroke();}}}
  for(const h of S.hills)for(const [s,lab,n] of [[h.top,'LEGS UP','post'],[h.bot,'TAP!','postr']]){const x=sx(s);if(x<-40||x>360)continue;const y=171-S.hh(s);B3.put(c,'race',n,x,y,{s:1.15});this.label(c,lab,x,y-32.6,8.6,n==='post'?'#ffe27a':'#fff');}
  const gx=sx(S.dist);if(gx<390){B3.put(c,'race','gate',gx+34,176,{s:1});this.label(c,'FAIR GATE',gx+34,95.5,12);}
  const regMood=S.over?(S.res==='win'?'sour':'laugh'):S.rx>S.x+6?'laugh':S.rx<S.x-6?'sour':'smug',rsx=sx(S.rx)+18;
  if(rsx>-60&&rsx<380){const gy=198-S.hh(S.rx);if(S.rx>S.x&&S.rx-S.x<9){const k=S.drafting?1:.45;c.strokeStyle=`rgba(255,255,255,${.6*k})`;c.lineWidth=1.3;for(let i=0;i<6;i++){const y=gy-70+i*9,o=(T*90+i*23)%60;c.beginPath();c.moveTo(rsx-30-o,y);c.lineTo(rsx-52-o,y);c.stroke();}}
   if(S.surgeT>0)this.dust(c,rsx-24,gy,T);drawRig(c,'reg',rsx,gy,{ang:S.rang,crank:S.rang/2.4,mood:regMood,tilt:Math.atan(-S.slope(S.rx)),h:119});}
  const heroMood=S.over?(S.res==='win'?'win':'fail'):S.cue==='easy'?'fail':'grit',wob=S.cue==='easy'&&!S.over?Math.sin(T*16)*.05:0,cy=216-S.hh(S.x);
  if(S.boost>.3||(S.coast&&S.v>WHEEL.V0)){c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=1.4;for(let i=0;i<6;i++){const o=(T*170+i*37)%50;c.beginPath();c.moveTo(CX-50-o,cy-16-i*15);c.lineTo(CX-74-o,cy-16-i*15);c.stroke();}}
  if(S.boost>.3||S.sprint)this.dust(c,CX-28,cy,T);
  drawRig(c,'hero',CX,cy,{ang:S.ang,crank:S.ang,mood:heroMood,legsUp:S.coast,lean:S.sprint?.3:.18,tilt:Math.atan(-S.slope(S.x))+wob,h:132});unsharp();},
 dust(c,x,y,T){for(let i=0;i<7;i++){const k=(T*2.2+i/7)%1;c.fillStyle=`rgba(240,214,160,${.75*(1-k)})`;c.beginPath();c.arc(x-k*38,y-2-k*12-(i%3)*3,2+k*6,0,7);c.fill();}}};
Horse.track=function(c,b,k){Races.track(this,c,b,k);};

// the carousel's horses match the tin horses
{const old=ringHorse;ringHorse=function(dark,b,m,sd){if(B3.ok('race'))horse(b||'#f4ecd8',m||PAL.red,sd||PAL.teal);else old(dark,b,m,sd);};}
// the fairground behind the 3-D contests: farmland, then tents, carousel and stalls (transparent above, so each contest keeps its own sky)
const Pano={c:{},make(key,W,H,gy,hill,fair,shift){if(this.c[key])return this.c[key];const a=A2.bg('farm'),b=A2.bg('fair');if(!a||!b)return null;const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),row=(im,w,y,x0)=>{const h=w*im.naturalHeight/im.naturalWidth;for(let x=x0-w;x<W;x+=w-1)if(x+w>0)g.drawImage(im,x,y-h,w,h);return h;};
  const h1=hill*a.naturalHeight/a.naturalWidth;row(a,hill,gy-h1*.12,-W*.07);g.fillStyle='#7f9f4c';g.fillRect(0,gy-h1*.14,W,H);row(b,fair,gy+4,-fair*shift);
  g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,238,206,.16)';g.fillRect(0,0,W,H);return this.c[key]=c;}};
{const old=backdrop;backdrop=function(z=-30,w=72,h=40,key='chutes'){const W=1900,H=700,ph=key==='night'?null:Pano.make(key,W,H,H*.862,1500,1900,key==='pavilion'?.72:.42);if(!ph)return old(z,w,h,key);const hw=80,hh=59,lo=-hh*.1;return [Object.assign(quad([[-hw,hh+lo,z],[hw,hh+lo,z],[hw,lo,z],[-hw,lo,z]],ph,1,[[0,.06],[1,.06],[1,.94],[0,.94]]),{nofog:true,ink:false})];};}
{const old=skyBand;skyBand=function(sk){const f=A2.bg('fair'),a=A2.bg('farm');if(!f||!a)return old(sk);if(Pano.sb)return Pano.sb;const w=1280,h=Math.round(w*sk.height/sk.width*.42),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),ah=w*1.1*a.naturalHeight/a.naturalWidth,fh=w*f.naturalHeight/f.naturalWidth;g.drawImage(a,-w*.05,h-ah-fh*.12,w*1.1,ah);g.drawImage(f,0,h-fh+6,w,fh);
 g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,238,206,.16)';g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-in';const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.1,'#000');gr.addColorStop(.9,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);return Pano.sb=c;};}

// ===== THE FLYING MACHINE RACE, second edition (Dec 2026). Two cameras: a chase camera set high and well back for the race, so the
// gate you are aiming at is never hidden behind your own machine; and a straight-down camera for the flour-bag bombing. =====
B3.add('fly','art/fly_atlas.webp',{"finish":[0,0,918,673,459.0,346.0],"pond":[0,675,566,476,276.0,247.0],"wagon":[568,675,148,380,74.0,274.0],"et1":[718,675,290,290,152.0,116.0],"et3":[0,1153,290,290,138.0,116.0],"rt1":[292,1153,290,290,152.0,116.0],"rt3":[584,1153,290,290,138.0,116.0],"et0":[0,1445,272,289,145.0,115.0],"et4":[274,1445,272,289,127.0,115.0],"rt0":[548,1445,272,289,145.0,115.0],"rt4":[0,1736,272,289,127.0,115.0],"et2":[274,1736,288,282,144.0,111.0],"rt2":[564,1736,288,282,144.0,111.0],"tent0":[0,2027,200,232,100.0,108.0],"tent1":[202,2027,200,232,100.0,108.0],"tent2":[404,2027,200,232,100.0,108.0],"barn":[606,2027,258,225,100.0,97.0],"e01":[0,2261,278,218,148.0,120.0],"e41":[280,2261,279,218,131.0,120.0],"r01":[561,2261,278,218,148.0,120.0],"r41":[0,2481,279,218,131.0,120.0],"e02":[281,2481,284,215,150.0,118.0],"e42":[567,2481,284,215,134.0,118.0],"r02":[0,2701,284,215,150.0,118.0],"r42":[286,2701,284,215,134.0,118.0],"e00":[572,2701,273,212,146.0,117.0],"e40":[0,2918,273,212,127.0,117.0],"r00":[275,2918,273,212,146.0,117.0],"r40":[550,2918,273,212,127.0,117.0],"bal0":[825,2918,136,208,68.0,104.0],"bal1":[0,3132,136,208,68.0,104.0],"bal2":[138,3132,136,208,68.0,104.0],"raft":[276,3132,194,195,97.0,98.0],"e12":[472,3132,292,174,152.0,90.0],"e32":[0,3342,292,174,140.0,90.0],"r12":[294,3342,292,174,152.0,90.0],"r32":[588,3342,292,174,140.0,90.0],"e11":[0,3518,291,160,152.0,90.0],"e31":[293,3518,291,160,139.0,90.0],"r11":[586,3518,291,160,152.0,90.0],"r31":[0,3680,291,160,139.0,90.0],"e10":[293,3680,290,158,152.0,86.0],"e30":[585,3680,290,158,138.0,86.0],"r10":[0,3842,290,158,152.0,86.0],"r30":[292,3842,290,158,138.0,86.0],"e22":[584,3842,288,157,144.0,73.0],"r22":[0,4002,288,157,144.0,73.0],"e21":[290,4002,288,138,144.0,74.0],"r21":[580,4002,288,138,144.0,74.0],"e20":[0,4161,288,137,144.0,71.0],"r20":[290,4161,288,137,144.0,71.0],"hay":[580,4161,104,123,52.0,60.0],"bag":[686,4161,71,89,36.0,44.0],"wash":[759,4161,260,79,130.0,33.0]},4,{"e00": [8.6, 7.0, 0, 78], "e01": [8.6, 7.0, 0, 78], "e02": [8.6, 7.0, 0, 78], "et0": [8.6, 8.8, 0, 4], "e10": [8.6, 7.0, 0, 78], "e11": [8.6, 7.0, 0, 78], "e12": [8.6, 7.0, 0, 78], "et1": [8.6, 8.8, 0, 4], "e20": [8.6, 7.0, 0, 78], "e21": [8.6, 7.0, 0, 78], "e22": [8.6, 7.0, 0, 78], "et2": [8.6, 8.8, 0, 4], "e30": [8.6, 7.0, 0, 78], "e31": [8.6, 7.0, 0, 78], "e32": [8.6, 7.0, 0, 78], "et3": [8.6, 8.8, 0, 4], "e40": [8.6, 7.0, 0, 78], "e41": [8.6, 7.0, 0, 78], "e42": [8.6, 7.0, 0, 78], "et4": [8.6, 8.8, 0, 4], "r00": [8.6, 7.0, 0, 78], "r01": [8.6, 7.0, 0, 78], "r02": [8.6, 7.0, 0, 78], "rt0": [8.6, 8.8, 0, 4], "r10": [8.6, 7.0, 0, 78], "r11": [8.6, 7.0, 0, 78], "r12": [8.6, 7.0, 0, 78], "rt1": [8.6, 8.8, 0, 4], "r20": [8.6, 7.0, 0, 78], "r21": [8.6, 7.0, 0, 78], "r22": [8.6, 7.0, 0, 78], "rt2": [8.6, 8.8, 0, 4], "r30": [8.6, 7.0, 0, 78], "r31": [8.6, 7.0, 0, 78], "r32": [8.6, 7.0, 0, 78], "rt3": [8.6, 8.8, 0, 4], "r40": [8.6, 7.0, 0, 78], "r41": [8.6, 7.0, 0, 78], "r42": [8.6, 7.0, 0, 78], "rt4": [8.6, 8.8, 0, 4], "bal0": [4.2, 6.4, 0.4, 86], "bal1": [4.2, 6.4, 0.4, 86], "bal2": [4.2, 6.4, 0.4, 86], "tent0": [5.6, 6.4, 2.5, 74], "tent1": [5.6, 6.4, 2.5, 74], "tent2": [5.6, 6.4, 2.5, 74], "barn": [8.4, 6.4, 2.6, 74], "hay": [3.4, 3.8, 1.2, 74], "finish": [23, 18, 8, 84], "wagon": [5.4, 14.6, 1.8, 4], "raft": [5.4, 5.4, 0.5, 4], "pond": [14.5, 12.5, 0, 4], "wash": [7.4, 3.4, 1.5, 8], "bag": [2.4, 2.8, 0.2, 60]});
Object.assign(BOSS_TUNE,{gateHalf:3.4,gateRadius:2.3,hoopR:2.1,flourV:15,reg:[0,21.2,20.4,14.9,22],bumpSteal:4,bumpV:.55,par:97});
const F2={D:9.5,F:215,HZ:88,PU:4,Y0:212,LEAD:78,FALL:.5,RELOAD:.95,R:[7,14,21],LX:17,WASH:2,
 // the bombing course: d = yards after the stage starts, X = pixels from the middle; k: ring | wagon | raft | auto | big
 T:[[50,0,'ring'],[96,-66,'ring'],[142,0,'wagon',70,.9],[188,62,'ring'],[234,-24,'raft',26,1.3],[280,-78,'ring'],[326,0,'wagon',84,1.35],[370,58,'auto'],[416,0,'big']],
 W:[[190,-6],[282,-20],[371,-34]]};
const Fly2={
 setup(S){const s3=S.stageStart(3);S.targets=F2.T.map(([d,X,k,amp,w],i)=>({d:s3+d,X,x:X/F2.LX,k,amp:amp||0,w:w||0,i,done:false,bagged:false,regDone:false,pts:0,splat:null}));S.wash=F2.W.map(([d,X])=>({d:s3+d,X,hit:false}));
  S.stock=3;S.reload=0;S.regPts=0;S.cy=null;S.bankV=0;S.regBank=0;S.lp=S.rpx;S.tut=0;},
 X(S){return S.px*F2.LX;},Y(S){return F2.Y0-(S.py-1.6)*6;},
 tX(t,T){return t.X+(t.amp?Math.sin(T*t.w+t.i)*t.amp:0);},
 // where the next bag lands: always the same distance ahead of the nose
 aim(S){return {X:clamp(this.X(S)+S.vx*F2.LX*F2.FALL*.5,-138,138),d:S.x+(F2.Y0-this.Y(S)+F2.LEAD)/F2.PU};},
 reach(S,a,at){let best=null;for(const t of S.targets){if(t.done)continue;const r=Math.hypot(this.tX(t,at)-a.X,(t.d-a.d)*F2.PU)/(t.k==='big'?1.35:1);if(!best||r<best.r)best={t,r};}return best;},
 pts(t,r){if(t.k==='auto')return r<=F2.R[1]+2?5:0;const i=F2.R.findIndex(q=>r<=q);return i<0?0:3-i;},
 total(S){return Math.max(0,S.targets.reduce((n,t)=>n+t.pts,0)-F2.WASH*S.wash.filter(w=>w.hit).length);},
 bomb(S,c,dt){if(S.stock<3&&(S.reload+=dt)>=F2.RELOAD){S.stock++;S.reload=0;}
  if(!c.act)return;if(!S.stock){tone(170,.05,'square',.03);S.msg={txt:'TYING UP ANOTHER BAG...',t:.4};return;}S.stock--;const a=this.aim(S);S.bags.push({who:'el',X0:this.X(S),Y0:this.Y(S)-10,X:a.X,d:a.d,t:0,flight:F2.FALL});Snd.whoosh();},
 land(S,b){const best=this.reach(S,b,S.t),p=best?this.pts(best.t,best.r):0;Snd.thud();Snd.fx('sfx_popcorn_pop','pop',.7);const big=p>=3;for(let i=0;i<(big?22:12);i++){const a=Math.random()*7,v=(big?60:36)*(.3+Math.random());S.parts.push({X:b.X,d:b.d,vX:Math.cos(a)*v,vY:Math.sin(a)*v,t:0,life:.5+Math.random()*.5,r:2+Math.random()*4});}
  if(b.who==='reg'){if(b.hit){S.regPts+=b.hit;b.tg.rs=[b.X,b.d];}else if(!S.saidBag){S.saidBag=1;S.say(BOSS_LINES.bag);}return;}
  if(p){const t=best.t;t.done=t.bagged=true;t.pts=p;t.splat=[b.X-this.tX(t,S.t),b.d-t.d];t.hitT=S.t;S.drops.push({who:'el',pts:p,d:t.d});
   if(p===5){S.msg={txt:"REGINALD'S SPARE AUTO! +5",t:0};Snd.fx('sfx_applause',null,.8);S.boosts=Math.min(3,S.boosts+1);}else if(p===3){S.boosts=Math.min(3,S.boosts+1);S.msg={txt:'BULL’S-EYE! +3',t:0};Snd.fx('sfx_applause',null,.8);}else S.msg={txt:`+${p} FLOUR!`,t:0};return;}
  const w=S.wash.find(w=>!w.hit&&Math.abs(w.X-b.X)<25&&Math.abs(w.d-b.d)*F2.PU<12);if(w){w.hit=true;S.msg={txt:'THE CLEAN WASH! −2',t:0};Snd.womp&&tone(300,.3,'sawtooth',.03,0,140);return;}
  S.msg={txt:'MISSED!',t:.3};},
 stepBags(S,dt){for(const b of S.bags){b.t+=dt;if(b.t>=b.flight&&!b.landed){b.landed=true;this.land(S,b);}}S.bags=S.bags.filter(b=>!b.landed);for(const q of S.parts)if(q.vX!=null){q.X+=q.vX*dt;q.d-=q.vY*dt/F2.PU;q.vX*=.94;q.vY*=.94;}},
 // Reginald bombs the same course from the other side of the sky
 regBomb(S){const t=S.targets.find(t=>!t.regDone);if(!t)return [0,5];const X=this.tX(t,S.t);if(S.rx>=t.d-(F2.LEAD-20)/F2.PU){t.regDone=true;const r=Math.random(),hit=t.k==='auto'?0:r<.2?3:r<.45?2:r<.66?1:0,a=Math.random()*7,q=hit?[0,17,10,3][hit]:30;S.bags.push({who:'reg',X0:S.rpx*F2.LX,Y0:null,X:X+Math.cos(a)*q,d:t.d+Math.sin(a)*q/F2.PU,t:0,flight:F2.FALL,hit,tg:t});}
  const me=this.X(S);let w=X;{const sd=Math.sign(S.rpx*F2.LX-me)||1;if(Math.abs(w-me)<70||Math.sign(w-me)!==sd&&Math.abs(S.rx-S.x)<14)w=me+sd*70;if(Math.abs(w)>132&&Math.abs(me)<70)w=me+sd*66;}const px=S.rpx*F2.LX,gap=px-me;if(Math.abs(gap)<66)S.rpx=clamp((me+(gap||1)/Math.abs(gap||1)*Math.min(66,Math.abs(gap)+3.2))/F2.LX,-8,8);return [clamp(w,-125,125)/F2.LX,5];},
 leave(S){const me=this.total(S),he=S.regPts;if(me>he){S.boosts=3;S.msg={txt:`FLOUR FIGHT: ${me} TO ${he}. YOU WIN! 3 BOOSTS`,t:-.8};Snd.fx('sfx_applause');}else if(he>me)S.msg={txt:`FLOUR FIGHT: REGINALD WINS ${he} TO ${me}`,t:-.8};},
 prompt(S,A){return '';},tip(S,A){if(S.tut>=2||S.count>0||S.over||S.callout||S.msg)return '';const b=this.reach(S,this.aim(S),S.t+F2.FALL);if(!b)return '';if(b.r<=F2.R[1])return `${A}: DROP NOW!`;return b.t.d-S.x<62&&b.t.d-S.x>10?'PUT THE RING ON THE TARGET':'';},
 ai(S){const at=S.t+F2.FALL,a=this.aim(S),t=S.targets.find(t=>!t.done&&!t.miss&&t.d>=a.d-1.5);if(!t)return {tx:0,ty:3,act:false};const X=this.tX(t,at),k=Math.hypot(X-a.X,(t.d-a.d)*F2.PU);const q=S.bags.some(b=>b.who==='el');return {tx:X/F2.LX,ty:3,act:!q&&k<5.5};},
 // ---------------- drawing ----------------
 pose(b){return Math.round(clamp(b,-1,1)*2)+2;},
 draw(S,T,st){const c=sharp(),dt=Math.min(.05,T-(this.lt||T));this.lt=T;S.regPP=null;const k=1-Math.exp(-dt*9);S.bankV=lerp(S.bankV||0,S.over?0:S.vx/7.5,k);S.pitV=lerp(S.pitV||0,S.over?0:S.vy/6.5,k);if(dt>0){const v=clamp((S.rpx-(S.lp??S.rpx))/dt/6,-1,1);S.regBank=lerp(S.regBank||0,v,k*.6);S.lp=S.rpx;}
  c.save();c.beginPath();c.rect(0,0,320,240);c.clip();if(st===3)this.top(S,c,T);else this.chase(S,c,T,st);this.clouds(S,c,T);
  if(S.teachT>0||S.patchT>0||S.offer){c.fillStyle=S.patchT>0||S.offer?'rgba(30,14,10,.5)':'rgba(20,30,60,.22)';c.fillRect(0,0,320,240);}c.restore();unsharp();},
 // the machine climbs into a cloud and comes out looking down (and back again)
 clouds(S,c,T){let q=0;if(S.count<=0)for(const n of [3,4])q=Math.max(q,1-Math.abs(S.x-S.stageStart(n))/11);if(q<=0)return;const e=Math.min(1,q*1.5);for(let i=0;i<26;i++){const a=i*2.4,r=i%2?1:.6,x=160+Math.cos(a)*180*r*(1.25-e*.45),y=120+Math.sin(a)*140*r*(1.3-e*.5);c.fillStyle=i%3?'#fffaf0':'#e9eef2';c.globalAlpha=Math.min(1,e*1.3);c.beginPath();c.arc(x,y,96*e*(.75+(i%4)*.12),0,7);c.fill();}c.globalAlpha=1;},
 plane(c,w,b,p,x,y,s,T,boost){const i=this.pose(b),j=p<-.35?0:p>.35?2:1,rot=(b*2-(i-2))*.13;
  if(boost)for(let q=0;q<9;q++){const f=(T*3+q/9)%1;c.fillStyle=`rgba(255,${150+q*9|0},70,${.7*(1-f)})`;c.beginPath();c.arc(x+Math.sin(q*9+T*20)*3*s*2,y+4*s+f*46*s,(3+f*8)*s*1.6,0,7);c.fill();}
  B3.put(c,'fly',w+i+j,x,y,{s,rot});const a=T*34;c.save();c.translate(x,y);c.rotate(b*.5);c.fillStyle='rgba(70,50,30,.16)';c.beginPath();c.arc(0,1*s,11*s,0,7);c.fill();c.strokeStyle='rgba(60,38,20,.6)';c.lineWidth=1.6*s;c.beginPath();c.moveTo(Math.cos(a)*11*s,1*s+Math.sin(a)*11*s);c.lineTo(-Math.cos(a)*11*s,1*s-Math.sin(a)*11*s);c.stroke();c.restore();},
 chase(S,c,T,st){const G=BOSS_TUNE,boost=S.boostT>0,cyT=3.9+S.py*.75;S.cy=S.cy==null||Math.abs(S.cy-cyT)>6?cyT:lerp(S.cy,cyT,.16);this.zoom=lerp(this.zoom||1,boost?.93:1,.08);
  const cy=S.cy,cx=S.px*.8,cd=S.x-F2.D,f=F2.F*this.zoom,hz=F2.HZ+(S.wobble>0&&!BOSS_REDUCED_MOTION.matches?Math.sin(T*50)*S.wobble*3:0),P=(x,y,d)=>{const z=d-cd,s=f/z;return [160+(x-cx)*s,hz+(cy-y)*s,s,z];};this.P=P;
  const roll=BOSS_REDUCED_MOTION.matches?0:-S.bankV*(st===2?.085:.05);c.save();c.translate(160,120);c.rotate(roll);c.translate(-160,-120);
  const g=c.createLinearGradient(0,-30,0,hz);g.addColorStop(0,'#3f93d6');g.addColorStop(.75,'#a9d9ee');g.addColorStop(1,'#fdeccb');c.fillStyle=g;c.fillRect(-60,-60,440,hz+62);
  for(let i=0;i<7;i++){const x=((i*97-cx*3-T*2)%560+560)%560-120,y=14+(i*23)%46+(cy-7)*1.2,s=.7+(i%3)*.3;c.fillStyle='rgba(255,253,244,.92)';c.beginPath();for(const [dx,dy,r] of [[-15,1,7],[-4,-4,10],[9,-2,8],[18,2,6]]){c.moveTo(x+dx*s+r*s,y+dy*s);c.arc(x+dx*s,y+dy*s,r*s,0,7);}c.fill();c.fillRect(x-17*s,y+s,37*s,6*s);}
  const far=A2.bg('farm'),fr=A2.bg('fair');for(const [im,w,sh,dy] of [[far,760,2.2,3],[fr,700,4,4]])if(im){const h=w*im.naturalHeight/im.naturalWidth;let x=-(((cx*sh+(im===fr?250:60))%w)+w)%w-60;for(;x<384;x+=w-.5)c.drawImage(im,x,hz+dy-h,w,h);}
  // farmland, row by row, so every field slides under you at the right speed
  const H=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5;return v-Math.floor(v);},C=['#7fa94c','#8fb35a','#d9c25a','#a9bd62','#b98a52','#6f9c45','#c9b45a'];
  for(let y=Math.ceil(hz)+1;y<286;y+=y<hz+40?.75:1.5){const z=(cy+6)*f/(y-hz),d=cd+z,s=f/z,r=Math.floor(d/34),far2=z>150,hgt=y<hz+40?1:1.75;
   if(far2){c.fillStyle='#a3bb66';c.fillRect(-60,y,440,hgt);}else{const a=Math.floor((cx-220/s)/30),b=Math.ceil((cx+220/s)/30);for(let q=a;q<=b;q++){c.fillStyle=C[Math.floor(H(q,r)*7)];const x0=160+(q*30-cx)*s;c.fillRect(x0,y,30*s+.6,hgt);if(z<90){c.fillStyle='rgba(60,80,20,.3)';c.fillRect(x0,y,Math.max(.6,.5*s),hgt);}}}
   const xl=160+(-10-cx)*s,m=z<110&&Math.floor(d/5)&1;c.fillStyle=m?'#7fb04a':'#8cbd55';c.fillRect(xl,y,20*s,hgt);c.fillStyle='#f4ecd6';c.fillRect(xl-.35*s,y,.7*s,hgt);c.fillRect(xl+20*s-.35*s,y,.7*s,hgt);}
  const hg=c.createLinearGradient(0,hz,0,hz+34);hg.addColorStop(0,'rgba(253,238,206,.7)');hg.addColorStop(1,'rgba(253,238,206,0)');c.fillStyle=hg;c.fillRect(-60,hz,440,34);
  // everything that stands on the ground or hangs in the air, far to near
  const D=[],add=(d,fn)=>{const z=d-cd;if(z>2.2&&z<190)D.push([d,fn,Math.min(1,(190-z)/40)]);},gy=-6,sp=(n,x,y,d,s,o={})=>add(d,()=>{const p=P(x,y,d);if(p[0]>-120&&p[0]<440)B3.put(c,o.id||'fly',n,p[0],p[1],Object.assign({s:p[2]/10*s},o));});
  for(let q=Math.floor(cd/13);q<(cd+190)/13;q++)for(const side of [-1,1]){const h=H(q,side+3),d=q*13+H(q,side+9)*8,x=side*(13+H(q,side+5)*(h<.3?14:42));if(d>S.len-14&&Math.abs(x)<22)continue;if(h<.2)sp('tent'+(q%3+3)%3,x,gy,d,1.35);else if(h<.27)sp('barn',side*(22+h*40),gy,d,1.7);else if(h<.42)sp('hay',x,gy,d,.9);else sp(h<.7?'oak':'elm',x,gy,d,.62+H(q,side)*.35,{id:'race'});}
  const ng=(st===1||st===4)&&S.nextGate(),nh=st===2&&S.nextHoop();
  for(const g of S.gates)if(g.d<S.len-4)add(g.d,()=>this.gate(c,P,g,g===ng,T));for(const h of S.hoops)add(h.d,()=>this.hoop(c,P,h,h===nh,T));
  for(const b of S.balloons)if(!b.hit)add(b.d,()=>{const p=P(b.x,b.y+Math.sin(T*1.5+b.d)*.15,b.d),s=p[2]/10;B3.put(c,'fly','bal'+(BCOL.indexOf(b.c)%3+3)%3,p[0],p[1]+.6*p[2],{s:s*.78});if(b.fresh){c.strokeStyle=`rgba(255,59,42,${.55+.45*Math.sin(T*14)})`;c.lineWidth=2;c.beginPath();c.arc(p[0],p[1],1.7*p[2],0,7);c.stroke();}});
  add(S.len,()=>{const p=P(0,gy,S.len),s=p[2]/10;B3.put(c,'fly','finish',p[0],p[1],{s});Races.label(c,'FINISH',p[0],p[1]-13.9*p[2],Math.max(3,2*p[2]));if(p[2]>2.2){const jw=5*p[2],j=ART.jo('watch'),jh=jw*j.height/j.width;c.drawImage(j,p[0]+9*p[2]-jw/2,p[1]-11.4*p[2]-jh*.78,jw,jh);if(S.hat)drawBoater(c,p[0]+9*p[2],p[1]-11.4*p[2]-jh*.76,jw*.3);}});
  const tr=S.trick,warn=tr&&tr.t<tr.warn;
  if(S.rx+S.roff-S.x>-1.5)add(S.rx+S.roff,()=>{const p=P(S.rpx,S.rpy,S.rx+S.roff),s=p[2]/10*.52;S.regPP=p;if(warn&&tr.k==='snip'){B3.put(c,'fly','bal0',p[0],p[1]+2.6*p[2],{s:p[2]/10*.78});}
   this.plane(c,'r',warn&&tr.k==='swerve'?Math.sin(T*22)*.8:S.regBank,0,p[0],p[1],s,T,false);if(warn){const q=Math.max(9,2*p[2]);c.font=`${q|0}px Rye`;c.textAlign='center';c.lineWidth=3;c.strokeStyle=INK;c.fillStyle=tr.k==='swerve'?'#ff5a4a':'#ffd23a';const t=tr.k==='swerve'?'!':'SNIP!';c.strokeText(t,p[0],p[1]-1.9*p[2]);c.fillText(t,p[0],p[1]-1.9*p[2]);}});
  const me=[S.x,()=>{const p=P(S.px,S.py-(S.fallT>0?S.fallT*2:0),S.x);this.me=p;this.plane(c,'e',clamp(S.bankV+(S.wobble>0?Math.sin(T*25)*S.wobble*.5:0),-1,1),S.pitV,p[0],p[1],p[2]/10*.52,T,boost);},1];D.push(me);
  D.sort((a,b)=>b[0]-a[0]);for(const [d,fn,a] of D){c.globalAlpha=a;fn();}c.globalAlpha=1;
  // the sight: where your machine will cross the next gate or hoop. Green = you will go through.
  const nx=nh||ng;if(nx&&S.count<=0&&!S.over&&S.fallT<=0){const z=nx.d-S.x;if(z>1.5&&z<66){const p=P(S.px,S.py,nx.d),ok=nh?Math.hypot(S.px-nx.x,S.py-nx.y)<=G.hoopR*.92:Math.abs(S.px-nx.x)<=G.gateRadius*.92,r=Math.max(3.4,.62*p[2]);for(const [w,col] of [[3,INK],[1.5,ok?'#8dff7a':'#fff3c0']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(p[0],p[1],r,0,7);for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){c.moveTo(p[0]+a*r*.6,p[1]+b*r*.6);c.lineTo(p[0]+a*r*1.6,p[1]+b*r*1.6);}c.stroke();}
    // arrows beside the machine when you are off the line
    if(!ok&&z<50){const m=P(S.px,S.py,S.x),dx=nx.x-S.px,dy=nh?nx.y-S.py:0,k=.6+.4*Math.sin(T*14),lim=nh?.9:G.gateRadius*.7,ar=(x,y,a)=>{c.save();c.translate(x,y);c.rotate(a);c.globalAlpha=k;c.fillStyle='#ffe27a';c.strokeStyle=INK;c.lineWidth=1.6;c.beginPath();c.moveTo(9,0);c.lineTo(-5,-8);c.lineTo(-1,0);c.lineTo(-5,8);c.closePath();c.fill();c.stroke();c.restore();};
     if(Math.abs(dx)>lim)ar(m[0]+Math.sign(dx)*60,m[1],dx>0?0:Math.PI);if(Math.abs(dy)>lim)ar(m[0],m[1]-Math.sign(dy)*(dy>0?38:34),dy>0?-Math.PI/2:Math.PI/2);}}}
  // Reginald lies in wait: a red ring at the height he will hit. Climb or dive out of it.
  if(tr&&tr.k==='swerve'&&S.fallT<=0){const p=P(S.px,tr.ty,S.x+2),a=.55+.45*Math.sin(T*16),r=1.9*p[2];c.strokeStyle=`rgba(255,59,42,${a})`;c.lineWidth=3;c.beginPath();c.ellipse(p[0],p[1],r*1.25,r*.8,0,0,7);c.stroke();for(const s of [-1,1]){c.fillStyle='#ff5a4a';c.strokeStyle=INK;c.lineWidth=1.6;const y=p[1]+s*(r*.8+9);c.beginPath();c.moveTo(p[0],y+s*9);c.lineTo(p[0]-9,y);c.lineTo(p[0]+9,y);c.closePath();c.fill();c.stroke();}}
  for(const q of S.parts)if(q.vX==null){const p=P(q.x,q.y,q.z);if(p[3]<2)continue;}
  if(boost){c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1.4;for(let i=0;i<16;i++){const a=i*.4+Math.floor(T*20)*.7,r0=96+((i*37+T*300)%50),x=160,y=120;c.beginPath();c.moveTo(x+Math.cos(a)*r0*1.3,y+Math.sin(a)*r0);c.lineTo(x+Math.cos(a)*(r0+30)*1.3,y+Math.sin(a)*(r0+30));c.stroke();}}
  c.restore();},
 gate(c,P,g,next,T){const G=BOSS_TUNE,a=P(g.x-G.gateHalf,-6,g.d),b=P(g.x+G.gateHalf,-6,g.d),s=a[2],top=a[1]-17.4*s,w=Math.max(1.2,.62*s),lw=Math.max(.6,Math.min(2,.09*s)),dim=g.done;
  if(next&&!dim){c.fillStyle=`rgba(255,232,140,${.13+.07*Math.sin(T*6)})`;c.fillRect(a[0],top+2*s,b[0]-a[0],a[1]-top-2*s);}
  for(const p of [a,b]){c.fillStyle=INK;c.fillRect(p[0]-w/2-lw,top-lw,w+2*lw,a[1]-top+lw);for(let i=0;i<10;i++){c.fillStyle=i%2?'#f7f1e2':dim?'#a08a80':'#d8362c';c.fillRect(p[0]-w/2,top+i*1.74*s,w,1.74*s+.3);}c.fillStyle='rgba(20,10,0,.2)';c.fillRect(p[0]+w*.18,top,w*.32,a[1]-top);c.fillStyle=INK;c.beginPath();c.arc(p[0],top-.3*s,w*.75+lw,0,7);c.fill();c.fillStyle='#e2b857';c.beginPath();c.arc(p[0],top-.3*s,w*.75,0,7);c.fill();}
  const h=1.5*s;c.fillStyle=INK;c.fillRect(a[0]+w/2,top+.5*s-lw,b[0]-a[0]-w,h+2*lw);c.fillStyle=dim?'#6a6070':'#24305e';c.fillRect(a[0]+w/2,top+.5*s,b[0]-a[0]-w,h);if(s>2)for(let i=0;i<5;i++){const x=a[0]+(b[0]-a[0])*(i+.5)/5;c.fillStyle=['#d8362c','#f7f1e2','#e2b857'][i%3];c.beginPath();c.moveTo(x-.55*s,top+.5*s+h);c.lineTo(x+.55*s,top+.5*s+h);c.lineTo(x,top+1.5*s+h);c.fill();}
  if(s>3)Races.label(c,String(g.i+1),(a[0]+b[0])/2,top+.5*s+h/2,1.3*s);},
 hoop(c,P,h,next,T){const p=P(h.x,h.y,h.d),s=p[2],r=(BOSS_TUNE.hoopR+.45)*s,w=Math.max(1.4,.5*s),b=P(h.x,-6,h.d);c.strokeStyle=INK;c.lineWidth=Math.max(1,.3*s);c.beginPath();c.moveTo(p[0],p[1]+r);c.lineTo(p[0],b[1]);c.stroke();c.strokeStyle='#b27a44';c.lineWidth=Math.max(.6,.16*s);c.stroke();
  if(next&&!h.done){c.fillStyle=`rgba(255,232,140,${.16+.08*Math.sin(T*6)})`;c.beginPath();c.arc(p[0],p[1],r,0,7);c.fill();}
  c.strokeStyle=INK;c.lineWidth=w+Math.min(3,.2*s+1);c.beginPath();c.arc(p[0],p[1],r,0,7);c.stroke();c.lineWidth=w;for(let i=0;i<16;i++){c.strokeStyle=h.done?(h.ok?(i%2?'#e2b857':'#f7f1e2'):(i%2?'#9a8a78':'#6a5a4a')):i%2?'#f7f1e2':next?'#ff4a34':'#c8322a';c.beginPath();c.arc(p[0],p[1],r,i/16*Math.PI*2-.02,(i+1)/16*Math.PI*2+.02);c.stroke();}
  if(s>2.4)for(const a of [-2.3,-1.57,-.84]){const x=p[0]+Math.cos(a)*(r+w/2),y=p[1]+Math.sin(a)*(r+w/2);c.strokeStyle=INK;c.lineWidth=.12*s;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-1.1*s);c.stroke();c.fillStyle='#e2b857';c.beginPath();c.moveTo(x,y-1.1*s);c.lineTo(x+.9*s,y-.8*s);c.lineTo(x,y-.5*s);c.fill();}},
 // ---------------- looking straight down on the infield ----------------
 top(S,c,T){const PU=F2.PU,sy=d=>F2.Y0-(d-S.x)*PU,sc=S.x*PU,H=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5;return v-Math.floor(v);},s3=S.stageStart(3);
  const im=A2.field('lawn');c.fillStyle='#8cbd55';c.fillRect(0,0,320,240);if(im.complete&&im.naturalWidth){const h=170,o=((sc%h)+h)%h;for(let y=-h+o;y<240;y+=h)c.drawImage(im,0,y,320,h+.4);}
  c.fillStyle='rgba(255,255,220,.10)';for(let q=Math.floor((S.x-10)/14);q<(S.x+60)/14;q++)if(q&1)c.fillRect(22,sy((q+1)*14),276,14*PU);
  c.fillStyle='#f4ecd6';c.fillRect(20,0,2.4,240);c.fillRect(297.6,0,2.4,240);
  // cart tracks for the wagons
  for(const t of S.targets)if(t.k==='wagon'){const y=sy(t.d);if(y<-30||y>270)continue;c.fillStyle='#c79a5c';c.fillRect(0,y-15,320,30);c.fillStyle='rgba(120,80,35,.45)';c.fillRect(0,y-8,320,3);c.fillRect(0,y+5,320,3);}
  for(let q=Math.floor((S.x-14)/9);q<(S.x+64)/9;q++)for(const side of [0,1]){const h=H(q,side+2),y=sy(q*9),x=side?320-9:9;if(h<.62){const v=Math.floor(H(q,side+7)*8),up=Math.floor(T*4+q)%2;B3.put(c,'auto','p'+v+up,x+(side?-6:6),y,{});B3.put(c,'auto','p'+(v+3)%8+(1-up),x+(side?3:-3),y+6,{});}else B3.put(c,'auto',h<.8?'tree_a':'tree_b',side?316:4,y,{s:.8});}
  const V=[];for(const t of S.targets){const y=sy(t.d),X=160+this.tX(t,t.done&&t.hitT&&t.k!=='wagon'&&t.k!=='raft'?0:S.t);if(y<-60||y>300){if(y>300)t.miss=true;}else V.push([t,X,y]);if(y>250&&!t.done&&!t.cnt){t.cnt=1;S.tut++;}}
  for(const [t,X,y] of V){c.save();if(t.k==='ring'||t.k==='big'){const q=t.k==='big'?1.35:1;for(const [r,col] of [[F2.R[2]+1.8,INK],[F2.R[2]+.6,'#fdf8ea'],[F2.R[1],'#d8362c'],[F2.R[0],'#fdf8ea'],[2.2,'#d8362c']]){c.fillStyle=col;c.beginPath();c.arc(X,y,r*q,0,7);c.fill();}}
   else if(t.k==='wagon'){const dir=Math.cos(S.t*t.w+t.i)>=0?1:-1;c.save();c.translate(X,y);c.scale(1.17,1.17);c.rotate(dir*Math.PI/2);B3.put(c,'fly','wagon',0,0,{s:1});c.restore();}
   else if(t.k==='raft'){B3.put(c,'fly','pond',160+t.X,y,{s:1.05});B3.put(c,'fly','raft',X,y+Math.sin(T*2)*.6,{s:1.05,rot:Math.sin(T*1.2)*.06});}
   else if(t.k==='auto'){c.fillStyle='#c79a5c';c.fillRect(X-24,y-24,48,48);B3.put(c,'auto','racer_b',X,y,{s:1.05});Races.label(c,'REGINALD’S',X,y+23,6,INK,'Pix');}
   if(t.splat){c.fillStyle='#fffdf6';const a=X+t.splat[0],b=y-t.splat[1]*PU;for(let i=0;i<9;i++){const g=i*2.4;c.beginPath();c.arc(a+Math.cos(g)*(i%3)*5,b+Math.sin(g)*(i%3)*5,7-(i%3)*1.6,0,7);c.fill();}}
   if(t.rs){c.fillStyle='rgba(220,230,255,.9)';c.beginPath();c.arc(160+t.rs[0],sy(t.rs[1]),5,0,7);c.fill();}c.restore();}
  for(const w of S.wash){const y=sy(w.d);if(y>-30&&y<270){B3.put(c,'fly','wash',160+w.X,y,{s:.68});if(w.hit){c.fillStyle='#fffdf6';for(let i=0;i<7;i++){c.beginPath();c.arc(160+w.X-15+i*5,y-4+(i%2)*5,5,0,7);c.fill();}}}}
  for(let i=0;i<4;i++){const y=((sc*1.25+i*91)%364)-60,x=(i*137)%300;c.fillStyle='rgba(30,60,20,.10)';c.beginPath();c.ellipse(x,y,38,18,.3,0,7);c.fill();}
  // the aiming ring, on the ground ahead of the nose
  const me=[160+this.X(S),this.Y(S)],live=S.count<=0&&!S.over&&S.fallT<=0&&S.patchT<=0,a=this.aim(S),b=this.reach(S,a,S.t+F2.FALL),good=b&&this.pts(b.t,b.r);
  if(live){const x=160+a.X,y=sy(a.d),r=9+Math.sin(T*8)*.6;c.setLineDash([3,3]);c.strokeStyle='rgba(255,246,208,.75)';c.lineWidth=1.3;c.beginPath();c.moveTo(me[0],me[1]-24);c.lineTo(x,y+r);c.stroke();c.setLineDash([]);const col=!S.stock?'#b8b0a0':good?'#8dff7a':'#ffe27a';for(const [w,k] of [[4,INK],[2.2,col]]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.arc(x,y,r,0,7);c.moveTo(x-r-5,y);c.lineTo(x-r+3,y);c.moveTo(x+r-3,y);c.lineTo(x+r+5,y);c.moveTo(x,y-r-5);c.lineTo(x,y-r+3);c.moveTo(x,y+r-3);c.lineTo(x,y+r+5);c.stroke();}}
  // where the next target is coming from
  const nt=S.targets.find(t=>!t.done&&sy(t.d)<26);if(nt&&live&&sy(nt.d)>-230){const x=clamp(160+this.tX(nt,S.t),30,290),k=.6+.4*Math.sin(T*10);c.globalAlpha=k;c.fillStyle='#ffe27a';c.strokeStyle=INK;c.lineWidth=1.5;c.beginPath();c.moveTo(x,53);c.lineTo(x-7,64);c.lineTo(x+7,64);c.closePath();c.fill();c.stroke();c.globalAlpha=1;}
  for(const q of S.parts)if(q.vX!=null){const k=q.t/q.life;c.fillStyle=`rgba(255,253,246,${.9*(1-k)})`;c.beginPath();c.arc(160+q.X,sy(q.d),q.r*(1+k*1.6),0,7);c.fill();}
  const sh=(x,y)=>{c.save();c.translate(x+20,y+26);c.fillStyle='rgba(20,40,10,.26)';c.fillRect(-26,-5,52,10);c.fillRect(-3,-24,6,52);c.fillRect(-9,24,18,5);c.fillRect(-7,-26,14,4);c.restore();},ry=clamp(F2.Y0-14-(S.rx-S.x)*PU,72,226),rX=160+S.rpx*F2.LX;sh(me[0],me[1]);sh(rX,ry);
  for(const g of S.bags){const k=g.t/g.flight,x0=160+g.X0,y0=g.Y0??ry-10,x=lerp(x0,160+g.X,k),y=lerp(y0,sy(g.d),k)-Math.sin(k*Math.PI)*16;B3.put(c,'fly','bag',x,y,{s:.9-.5*k,rot:k*9});}
  const pl=(w,x,y,b)=>{const i=this.pose(b);B3.put(c,'fly',w+'t'+i,x,y,{s:.84,rot:(b*2-(i-2))*.1});const q=T*36;c.strokeStyle='rgba(60,38,20,.55)';c.lineWidth=1.6;c.beginPath();c.moveTo(x+Math.cos(q)*9,y+8+Math.sin(q)*1.2);c.lineTo(x-Math.cos(q)*9,y+8-Math.sin(q)*1.2);c.stroke();};
  pl('r',rX,ry,S.regBank);S.regPP=[rX,ry-20,20];pl('e',me[0],me[1]+(S.fallT>0?S.fallT*20:0),S.bankV);
  for(let i=0;i<3;i++){const y=((sc*2.1+i*170)%520)-140,x=(i*211+60)%340;c.fillStyle='rgba(255,253,246,.34)';for(const [dx,dy,r] of [[-22,3,14],[0,-4,20],[20,2,15]]){c.beginPath();c.arc(x+dx,y+dy,r,0,7);c.fill();}}},
 hud(S,T){const tip=this.tip(S,HUD.act());if(tip)HUD.pill(tip,160,44,{size:9,fill:tip.includes('NOW')?'#8dff7a':'#fff3b0'});const plate=(x,y,w,h)=>{X.fillStyle='rgba(18,12,9,.82)';X.beginPath();X.roundRect(x*K,y*K,w*K,h*K,5*K);X.fill();};
  plate(4,208,66,28);HUD.text('FLOUR BAGS',37,214,{size:7,fill:'#fff1c4',stroke:0});sharp();for(let i=0;i<3;i++)B3.put(X,'fly','bag',18+i*19,227,{s:.52,a:i<S.stock?1:.2});unsharp();if(S.stock<3){X.fillStyle='#e2b857';X.fillRect(8*K,233.5*K,58*K*Math.min(1,S.reload/F2.RELOAD),1.6*K);}
  plate(244,208,72,28);HUD.text('FLOUR POINTS',280,214,{size:7,fill:'#fff1c4',stroke:0});HUD.text(`${this.total(S)}`,262,226,{size:13,font:'Rye',fill:'#ffe27a',stroke:0});HUD.text(`${S.regPts}`,298,226,{size:13,font:'Rye',fill:'#a9c4ff',stroke:0});HUD.text('–',280,226,{size:9,fill:'#fff',stroke:0});}};
Object.assign(Boss,{medalGoals:{silver:'fly through every gate and score 12 flour points',gold:'every gate, all 8 hoops, 22 flour points, and no broken struts'},
 bombPts(){return Fly2.total(this);},curTarget(){return this.targets.find(t=>!t.done&&!t.miss);},
 medal(){if(this.res!=='win')return 'bronze';const all=Object.keys(this.passed).length>=this.gates.length,b=this.bombPts(),sil=all&&b>=12;return sil&&this.hoopsThru()===this.hoops.length&&b>=22&&this.lost===0?'gold':sil?'silver':'bronze';}});
{const e=Boss.enter;Boss.enter=function(){e.call(this);Fly2.setup(this);};const r=Boss.resetFrom;Boss.resetFrom=function(x){r.call(this,x);for(const t of this.targets)if(t.d>x){t.miss=t.cnt=false;t.rs=null;t.hitT=0;}for(const w of this.wash)if(w.d>x)w.hit=false;if(x<=this.stageStart(3)+1)this.regPts=0;this.stock=3;this.reload=0;};
 const g=Boss.enterStage;Boss.enterStage=function(st){if(st===4)Fly2.leave(this);const m=this.msg;g.call(this,st);if(st===4&&m)this.msg=m;if(st===3){this.stock=3;this.reload=0;this.boostT=0;this.bags=[];}};
 matchFlightGate=function(){};}

// ===== THE BARBERSHOP BATTLE, second edition (Dec 2026). The voices are REAL: the Haydn Quartet, recorded 1906-1909 (Library of Congress
// National Jukebox, public domain). Sing the right note and the record rings out; miss it and the sound goes muffled and wobbly.
// Three notes: HIGH, MIDDLE, LOW. Press on the beat and HOLD as long as the quartet holds. Round 3: copy what Reginald's men just sang. =====
const Q2={PPS:74,NOW:66,Y:[74,51,28],BH:17,OK:.2,FINE:.11,LATE:.45,REG:[.53,.545,.505],
 // [start, length, lane 0 low 1 middle 2 high, words]; times are on the clip's own clock
 C:{q_adeline:{o:79.7,n:[[80.5,1.4,2,'Sweet'],[82.12,1,1,'Ad - e -'],[83.23,1.05,0,'line'],[86.82,.45,1,'my'],[87.4,.75,1,'Ad - e -'],[88.24,1.3,0,'line'],[92.05,.38,1,'at'],[92.5,.95,2,'night'],[93.62,1.2,1,'dear heart'],[97.2,.42,0,'for'],[97.71,.6,1,'you'],[98.42,1.05,0,'I pine'],[102.56,.7,2,'in'],[103.4,.65,1,'all'],[104.16,.5,0,'my'],[104.78,1.9,1,'dreams']],e:[[84.45,'Sweet Adeline'],[89.8,'my Adeline'],[95.1,'dear heart'],[99.7,'for you I pine']]},
  q_summer:{o:96.4,n:[[97.02,.75,0,'In the'],[97.92,.85,0,'good old'],[98.92,.65,1,'sum-mer'],[99.65,.8,2,'time'],[100.72,.5,2,'in the'],[101.32,.8,1,'good old'],[102.26,.6,1,'sum-mer'],[102.95,1.1,0,'time'],[104.4,.85,2,'Stroll-ing'],[105.42,.8,1,'through the'],[106.38,.6,2,'sha-dy'],[107.1,.55,1,'lanes'],[107.8,.95,0,'with your'],[108.93,.58,2,'ba-by'],[109.62,.95,1,'mine'],[111.05,.45,1,'You'],[111.64,.58,1,'hold her'],[112.32,.7,0,'hand'],[113.2,.72,2,'and she holds'],[114.08,.65,1,'yours,'],[114.96,.65,2,'and that’s a'],[115.74,.7,1,'ver-y good'],[116.54,.85,0,'sign'],[117.58,.6,2,'that she’s'],[118.26,.75,0,'your'],[119.18,.75,1,'toot-sie'],[120.04,.75,2,'woot-sie'],[120.92,.62,0,'in the'],[121.66,.68,1,'good old'],[122.46,.7,1,'sum-mer'],[123.27,1.05,2,'time!']]},
  q_rose_a:{o:148.9,n:[[149.62,1.2,0,'My'],[151.02,1.15,2,'wild'],[152.36,.9,1,'I - rish'],[153.44,1.35,0,'rose']]},q_rose_b:{o:155.2,n:[[155.64,.95,1,'sweet-est'],[156.74,.72,2,'flow-er'],[157.58,.38,1,'that'],[158.04,1.05,0,'grows']]},q_rose_c:{o:159.45,n:[[159.76,.6,0,'You may search'],[160.48,1.15,2,'ev-’ry-where'],[162.24,.46,1,'but none'],[162.8,.4,0,'can com-'],[163.3,.65,1,'pare']]},
  q_rose_d:{o:182.4,n:[[183.44,.85,1,'take the'],[184.9,.95,2,'bloom from'],[186.1,.55,1,'my'],[186.76,.55,2,'wild'],[187.4,1.6,0,'I - rish'],[189.28,2.1,2,'ROSE!']]}},
 // what happens, in order. call = the Gilded Gents sing it first; hide = how much of the answer you can see
 SHOW:[{r:0,c:'q_adeline'},{r:1,c:'q_summer'},{r:2,c:'q_rose_a',call:1},{r:2,c:'q_rose_a',hide:0},{r:2,c:'q_rose_b',call:1},{r:2,c:'q_rose_b',hide:1},{r:2,c:'q_rose_c',call:1},{r:2,c:'q_rose_c',hide:2},{r:2,c:'q_rose_d',big:1}],
 NAME:['SWEET ADELINE','IN THE GOOD OLD SUMMER TIME','COPY THAT, HAYSEED!'],REC:['The Haydn Quartet, recorded 1906','The Haydn Quartet, recorded 1906','“My Wild Irish Rose,” recorded 1909'],TIP:['Sing the note. HOLD it as long as they do.','Faster now! Listen for the tune.','Reginald’s men sing first. Then you copy them.']};
for(const k in Q2.C){const C=Q2.C[k];C.N=C.n.map(([t,d,l,s],i)=>({t:t-C.o,d,l,s,i}));C.E=(C.e||[]).map(([t,s])=>[t-C.o,s]);C.len=Math.max(...C.N.map(n=>n.t+n.d));}
const Q2A={B:{},c:null,src:null,load(){const c=ac();if(!c)return;this.c=c;for(const k in Q2.C)if(!this.B[k]){this.B[k]=1;fetch(`music/${k}.mp3`).then(r=>r.arrayBuffer()).then(b=>new Promise((y,n)=>{const p=c.decodeAudioData(b,y,n);if(p&&p.catch)p.catch(n);})).then(b=>{this.B[k]=b;}).catch(()=>{this.B[k]=null;});}},
 ready(){return Object.keys(Q2.C).every(k=>this.B[k]!==1&&this.B[k]!==undefined);},
 play(k,at,o={}){this.stop();const c=ac(),b=this.B[k],out=sfxMaster();if(!c||!out||!b||b===1)return false;const s=c.createBufferSource();s.buffer=b;const m=c.createGain();m.gain.value=o.vol||1.15;m.connect(out);
  const cl=c.createGain();cl.gain.value=o.dull?0:1;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=430;lp.Q.value=.8;const dl=c.createDelay(.05);dl.delayTime.value=.012;const lfo=c.createOscillator();lfo.frequency.value=5.2;const lg=c.createGain();lg.gain.value=.0032;lfo.connect(lg);lg.connect(dl.delayTime);const mg=c.createGain();mg.gain.value=o.dull?1:0;s.connect(cl);cl.connect(m);s.connect(lp);lp.connect(dl);dl.connect(mg);mg.connect(m);
  if(o.gents){const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=520;s.disconnect();s.connect(hp);hp.connect(cl);}
  lfo.start();const st=Math.max(0,at);s.start(c.currentTime+Math.max(0,-at),st);this.src={s,cl,mg,m,lfo,t0:c.currentTime-at,c,k};return true;},
 pos(){const q=this.src;return q?q.c.currentTime-q.t0-Math.min(.12,q.c.outputLatency||0):null;},
 mix(v){const q=this.src;if(!q||q.v===v)return;q.v=v;const t=q.c.currentTime;q.cl.gain.setTargetAtTime(v,t,.035);q.mg.gain.setTargetAtTime((1-v)*.95,t,.045);},
 bend(r){const q=this.src;if(q)q.s.playbackRate.setTargetAtTime(r,q.c.currentTime,.12);},
 stop(){const q=this.src;this.src=null;if(!q)return;try{q.m.gain.setTargetAtTime(0,q.c.currentTime,.05);q.s.stop(q.c.currentTime+.25);q.lfo.stop(q.c.currentTime+.3);}catch(e){}}};
const Q2KEYS=[['down','left'],['act','right'],['up']];
Object.assign(Quartet,{music:null,
 medalGoals:{silver:'sing 80% or better in every round',gold:'97% in every round, and hold the last chord to the end'},
 medal(){if(this.res!=='win')return 'bronze';const m=Math.min(...(this.rq.length?this.rq:[0]));return m>=.97&&this.bigHeld?'gold':m>=.8?'silver':'bronze';},
 enter(){this.t=0;this.clock=0;this.k=-1;this.round=-1;this.st='wait';this.pt=0;this.held=null;this.heldT=0;this.lane=1;this.lead=1;this.res=null;this.over=false;this.done=false;this.ts=1;this.autopilot=false;this.bot=null;this.rq=[];this.regq=[];this.cards={c:[],r:[]};this.tot={c:0,r:0};this.sum=0;this.max=0;this.acc=[];this.streak=0;this.bestStreak=0;this.shine=0;this.fb=null;this.bal=null;this.pop=null;this.spark=[];this.crack=0;this.flat=0;this.glare=0;this.sour=0;this.score=0;this.bigHeld=false;this.beatN=null;this.endT=0;this.btn=[0,0,0];this.ptr={};this.shake=0;
  if(typeof Music!=='undefined')Music.to(null);Q2A.load();SR.say('The Barbershop Battle. Sing with a real quartet from 1906. Three notes: high, middle and low.');
  const cv=this._cv=document.getElementById('cv');const ln=e=>{const r=cv.getBoundingClientRect(),y=(e.clientY-r.top)/r.height*240;return y<8||y>92?null:y<39.5?2:y<62.5?1:0;};
  this._pd=e=>{const l=ln(e);if(l!=null)this.ptr[e.pointerId]=l;};this._pm=e=>{if(this.ptr[e.pointerId]!=null){const l=ln(e);if(l!=null)this.ptr[e.pointerId]=l;}};this._pu=e=>{delete this.ptr[e.pointerId];};
  cv.addEventListener('pointerdown',this._pd);cv.addEventListener('pointermove',this._pm);addEventListener('pointerup',this._pu);addEventListener('pointercancel',this._pu);
  this._iv=setInterval(()=>{if(Q2A.src&&(Game.paused||Game.scene!==this||document.hidden))Q2A.stop();},120);},
 exit(){clearInterval(this._iv);Q2A.stop();if(typeof SING!=='undefined')SING.hero=SING.reg=null;if(this._cv){this._cv.removeEventListener('pointerdown',this._pd);this._cv.removeEventListener('pointermove',this._pm);removeEventListener('pointerup',this._pu);removeEventListener('pointercancel',this._pu);}},
 relabel(){},stopRec(){},
 say(txt,who,voice=true){const P={reg:[250,112,232,140],elmer:[84,112,76,142]}[who]||[160,112,160,130];this.bal={txt,who,x:P[0],y:P[1],tx:P[2],ty:P[3],t:0,len:voice?Voice.len(null,txt):0};if(voice)try{Voice.say(who,txt);}catch(e){}},
 seg(){return Q2.SHOW[Math.max(0,this.k)];},clip(){return Q2.C[this.seg().c];},
 // ---- the running order ----
 next(){this.k++;const s=Q2.SHOW[this.k];if(!s){this.end();return;}if(s.r!==this.round){this.round=s.r;this.sum=this.max=0;this.regqNow=clamp(Q2.REG[s.r]+(Flow.D()-1)*.3+rnd(-.03,.03),.3,.9);this.st='card';this.t=0;Q2A.stop();SR.say(`Round ${s.r+1}. ${Q2.NAME[s.r]}.`);return;}this.begin();},
 begin(){const s=this.seg(),C=this.clip();this.acc=C.N.map(()=>({q:0,h:0,got:0,done:0}));this.lead0=s.call?.9:this.k&&Q2.SHOW[this.k-1].call&&!s.call?.75:1.9;this.pt=-this.lead0;this.st=s.call?'call':'sing';this.t=0;this.held=null;this.beatN=null;this.started=false;this.shine=0;this.sour=0;if(s.call)this.pop={txt:'LISTEN...',t:0};else if(s.big)this.pop={txt:'THE BIG FINISH! ALL TOGETHER!',t:0};else if(this.round===2)this.pop={txt:s.hide?'YOUR TURN — FROM MEMORY!':'YOUR TURN!',t:0};},
 // which note you are pressing (null = none)
 input(){if(this.autopilot||this.bot){const f=this.bot||(()=>{const n=this.clip().N.find(n=>this.pt>=n.t-.02&&this.pt<n.t+n.d-.02);return n?n.l:null;});return f(this);}
  const T=Object.values(this.ptr);if(T.length)return T[T.length-1];let l=null;for(let i=0;i<3;i++)for(const k of Q2KEYS[i]){if(Input.pressed(k))this.lastL=i;}const dn=i=>Q2KEYS[i].some(k=>Input.down(k));if(this.lastL!=null&&dn(this.lastL))l=this.lastL;else for(let i=0;i<3;i++)if(dn(i))l=this.lastL=i;return l;},
 update(rdt){const dt=rdt*this.ts;let left=dt;while(left>1e-9){const h=Math.min(left,1/60);this.step(h,rdt);left-=h;if(this.over&&this.done)return;}this.anim(dt);},
 step(h){this.clock+=h;this.t+=h;
  if(this.over){this.endT+=h;if(this.endT>2.4&&!this.done){this.done=true;Flow.finish(this.res);}return;}
  if(this.st==='wait'){if(this.t>.35&&(Q2A.ready()||this.t>3||this.ts!==1))this.next();return;}
  if(this.st==='card'){const go=!this.autopilot&&!this.bot&&this.t>.7&&(Input.pressed('act')||Input.cur.click);if(this.t>(this.round===0?4.2:3.4)||go||(this.ts!==1&&this.t>1)){this.ptr={};this.begin();}return;}
  if(this.st==='judge'){if(this.t>=2.5)this.next();return;}
  const s=this.seg(),C=this.clip();this.pt+=h;
  // keep the notes locked to the record
  if(this.ts===1&&!this.mute){const p=Q2A.pos();if(!Q2A.src||Q2A.src.k!==s.c||Math.abs(p-this.pt)>.25){if(this.pt<C.len+.2)Q2A.play(s.c,this.pt,s.call?{gents:1,vol:1.2}:{});}else this.pt+=(p-this.pt)*.08;}
  if(!s.call){const b=Math.ceil(this.pt/.5);if(this.pt<0&&b!==this.beatN&&this.lead0>1){this.beatN=b;QTick(b===0);}}
  const n=C.N.find(n=>this.pt>=n.t-Q2.OK&&this.pt<n.t+n.d),on=C.N.find(n=>this.pt>=n.t&&this.pt<n.t+n.d);
  if(s.call){this.lane=on?on.l:this.lane;this.flat=this.k===4&&this.pt>1.55&&this.pt<2.3?1:0;if(this.flat&&!this.flatSaid){this.flatSaid=1;Q2A.bend(.93);}if(!this.flat&&this.flatSaid===1){this.flatSaid=2;Q2A.bend(1);this.say(QLINES.flat[0],'reg');}Q2A.mix(1);if(this.pt>=C.len+.15)this.next();return;}
  // your singing
  const l=this.input(),prev=this.held;this.press=l!=null&&l!==prev;if(this.press){this.lane=l;this.heldAt=this.pt;}this.held=l;
  C.N.forEach((n,i)=>{const a=this.acc[i];if(a.done)return;
   if(!a.got&&this.press&&l===n.l&&this.pt>=n.t-Q2.OK&&this.pt<=n.t+Math.min(Q2.LATE,n.d*.75)){const e=Math.abs(this.pt-n.t);a.got=1;a.q=e<=Q2.FINE?1:e<=Q2.OK?.8:.55;a.at=this.pt;this.streak++;this.bestStreak=Math.max(this.bestStreak,this.streak);this.fb={txt:e<=Q2.FINE?'PERFECT!':e<=Q2.OK?'GOOD!':'LATE',ok:e<=Q2.OK,t:0,l:n.l};this.burst(n.l,e<=Q2.FINE);if(this.streak%8===0){this.pop={txt:`${this.streak} IN A ROW!`,t:0};Snd.fx('sfx_applause',null,.35);}}
   if(!a.got&&!a.bad&&!this.press&&l===n.l&&prev===l&&this.pt>=n.t+.1&&this.pt<n.t+n.d*.6){a.got=1;a.q=.7;a.at=this.pt;this.streak++;this.fb={txt:'HELD OVER',ok:1,t:0,l:n.l};}
   if(!a.got&&this.press&&l!==n.l&&this.pt>=n.t-.05&&this.pt<n.t+n.d*.7&&!a.bad){a.bad=1;this.sour=.45;this.streak=0;this.crackN=(this.crackN||0)+1;this.fb={txt:l>n.l?'TOO HIGH':'TOO LOW',ok:0,t:0,l};if(this.crackN%3===1){this.crack=.5;tone(300,.14,'triangle',.05,0,620);}}
   if(a.got&&this.pt>=n.t&&this.pt<n.t+n.d&&l===n.l)a.h+=h;
   if(this.pt>=n.t+n.d){a.done=1;const need=Math.max(.12,n.d-Math.max(0,(a.at??n.t)-n.t)-.17);a.hold=a.got?clamp(a.h/need,0,1):0;const w=this.wt(n),v=a.got?a.q*(.45+.55*a.hold):0;a.v=v;this.sum+=v*w;if(!a.got){this.streak=0;if(!a.bad)this.fb={txt:'MISSED',ok:0,t:0,l:n.l};}
    if(n.i===C.N.length-1&&s.big){this.bigHeld=a.got&&a.hold>.94;if(this.bigHeld){this.pop={txt:'WHAT A CHORD!',t:0};Snd.fx('sfx_applause');}}}});
  // the record rings when you are on the note, and between the notes; it goes dull when you should be singing and are not
  const a=on&&this.acc[on.i],good=!on?1:a.got&&l===on.l?1:this.pt-on.t<.13&&!a.bad?.9:.0;this.good=good;this.sour=Math.max(0,this.sour-h);Q2A.mix(good);this.shine+=((on&&good===1&&a.got?1:0)-this.shine)*Math.min(1,h*7);
  this.ring=this.max?this.sum/this.max:0;{let m=0;for(let i=0;i<Q2.SHOW.length;i++){const z=Q2.SHOW[i];if(z.r===this.round&&!z.call)for(const n of Q2.C[z.c].N)m+=(z.big&&n.i===Q2.C[z.c].N.length-1)?3:Math.min(1.6,.6+n.d*.5);}this.max=m;}
  if(this.pt>=C.len+.45){const z=Q2.SHOW[this.k+1];if(z&&z.r===this.round)this.next();else this.judgeRound();}},
 wt(n){return this.seg().big&&n.i===this.clip().N.length-1?3:Math.min(1.6,.6+n.d*.5);},
 judgeRound(){Q2A.stop();this.ring=this.sum/this.max;this.rq[this.round]=this.ring;this.regq[this.round]=this.regqNow;this.st='judge';this.t=0;const card=q=>clamp(Math.round(q*10+rnd(-.45,.45)),1,10),c=[0,1,2].map(()=>card(this.ring)),r=[0,1,2].map(()=>card(this.regqNow));this.cards.c.push(c);this.cards.r.push(r);const S=a=>a[0]+a[1]+a[2];this.tot.c+=S(c);this.tot.r+=S(r);Snd.fx('sfx_judges_cards',()=>noise(.07,5000,900,.14));Snd.fx('sfx_applause');
  if(S(c)>=S(r)){Snd.ding();this.say(QLINES.lead[this.round%2],'reg');}else this.say(QLINES.behind[this.round%2],'reg');SR.say(`Round ${this.round+1}: you ${S(c)}, Reginald ${S(r)}.`);},
 end(){this.over=true;this.endT=0;this.res=this.tot.c>=this.tot.r?'win':'fail';this.score=Math.max(0,Math.round(this.rq.reduce((a,b)=>a+b,0)*1000/3+(this.tot.c-this.tot.r)*10));if(this.res==='win'){Snd.fanfare();Snd.fx('sfx_applause');}else Snd.womp();},
 burst(l,big){const y=Q2.Y[l];for(let i=0;i<(big?14:7);i++){const a=Math.random()*7,v=20+Math.random()*50;this.spark.push({x:Q2.NOW,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0});}},
 anim(dt){for(const s of this.spark){s.t+=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=60*dt;}this.spark=this.spark.filter(s=>s.t<.6);if(this.fb&&(this.fb.t+=dt)>.8)this.fb=null;if(this.pop&&(this.pop.t+=dt)>1.5)this.pop=null;if(this.crack>0)this.crack-=dt;if(this.bal){this.bal.t+=dt;if(this.bal.t>Math.max(1.9,this.bal.len+.3))this.bal=null;}this.lead+=(this.lane-this.lead)*Math.min(1,dt*22);
  const g=this.st==='judge'&&this.t<1.6&&this.tot.c>this.tot.r||this.flat;this.glare=g?1:0;}});
function QTick(hi){tone(hi?1500:1100,.045,'square',.035);}
const Quartet2={
 draw(S,T){const c=sharp();Races.sky(c,'#5fb0de','#fdf0cf',200);Races.clouds(c,T*2.2+40);const pn=Pano.make('band',1500,560,470,1500,2100,.18);if(pn)c.drawImage(pn,-8,66,336,125);const st=A2.bg('bandstand');if(st)c.drawImage(st,0,90,320,150);
  const sing=S.st==='sing',call=S.st==='call',C=S.k>=0&&Q2.C[S.seg().c],on=C&&(sing||call)&&C.N.find(n=>S.pt>=n.t&&S.pt<n.t+n.d),ech=C&&sing&&C.E.some(([t])=>S.pt>=t&&S.pt<t+1.7),me=sing&&S.held!=null,ok=S.good===1;
  const m=k=>.35+.55*Math.abs(Math.sin(S.clock*7+k)),bob=k=>Math.sin(S.clock*3.4+k)*1.1;
  if(S.shine>.05){const g=c.createRadialGradient(80,170,6,80,170,92);g.addColorStop(0,`rgba(255,226,120,${.6*S.shine})`);g.addColorStop(1,'rgba(255,210,90,0)');c.fillStyle=g;c.fillRect(0,92,180,130);}
  if(call){const g=c.createRadialGradient(240,170,6,240,170,92);g.addColorStop(0,'rgba(170,200,255,.45)');g.addColorStop(1,'rgba(170,200,255,0)');c.fillStyle=g;c.fillRect(150,92,170,130);}
  ART.SC=3;const put=(cv,x,h,flip,k,ft=209)=>{const s=h/232,w=cv.width/cv.height*270*s;c.save();c.fillStyle='rgba(40,22,8,.3)';c.beginPath();c.ellipse(x,ft,h*.2,2.4,0,0,7);c.fill();c.translate(x,ft+bob(k));if(flip)c.scale(-1,1);c.drawImage(cv,-w/2,-262*s,w,270*s);c.restore();};
  const mate=(key,x,op,k,flip,sour,flat)=>{QMATE.m=op?m(k):0;QMATE.sour=sour?1:0;QMATE.flat=flat||0;put(qMate(key,QLOOK[key]),x,74,flip,k);};const bad=S.sour>0||(on&&sing&&!ok&&S.pt-on.t>.25);
  mate('ten',26,(on||ech)&&sing,0,false,bad);mate('bass',110,(on||ech)&&sing,2,false,bad);mate('bari',137,(on||ech)&&sing,3,false,bad);
  put(ART.hero(S.over?(S.res==='win'?'win':'fail'):S.crack>0?'fail':me?'sing':'watch',null,false),68,86,false,1);
  mate('rbari',186,call&&(on||S.flat),4,true,false,S.flat);mate('rbass',262,call&&on,6,true);mate('rten',291,call&&on,7,true);put(ART.reg(S.over?(S.res==='win'?'sour':'laugh'):S.glare?'sour':call?'sing':'smug',true),224,87,true,5);ART.SC=null;
  if((call||sing)&&on)for(let k=0;k<4;k++){const p=(T*.6+k/4)%1,x=(call?232:74)+Math.sin(T*2+k*2)*18-20+k*13;c.globalAlpha=1-p;c.fillStyle=call?'#cfe0ff':ok?'#ffe27a':'#9a90a8';c.strokeStyle=INK;c.lineWidth=2.4;c.font='13px serif';const g=k%2?'♪':'♫';c.strokeText(g,x,138-p*36);c.fillText(g,x,138-p*36);c.globalAlpha=1;}
  c.fillStyle='#8a5a32';c.strokeStyle=INK;c.lineWidth=1.2;c.fillRect(96,224,128,20);c.strokeRect(96,224,128,20);['#c8322a','#f7f1e2','#24305e'].forEach((q,k)=>{c.fillStyle=q;c.fillRect(96.6,224.6+k*3,126.8,3);});const jb=S.st==='judge'?6:0;for(const [x,id,h,fl] of [[126,'sit_gent_a',46,false],[160,'gent_back',55,false],[194,'sit_gent_a',46,true]])Crowd.single(c,id,x,207+h,h,{flip:fl,shadow:false,t:jb?S.clock:0,fps:jb,clipY:240});
  this.lanes(S,c,T,C,on);unsharp();this.hud(S,T);},
 lanes(S,c,T,C,on){const N=Q2.NOW,P=Q2.PPS,H=Q2.BH,col=['#3fb0a8','#f0b93a','#ee5b4c'],dk=['#17403f','#4a3714','#4a1c1a'];
  c.fillStyle=INK;c.beginPath();c.roundRect(3,12.5,314,79,6);c.fill();c.fillStyle='#e2b857';c.beginPath();c.roundRect(4,13.5,312,77,5);c.fill();c.fillStyle='#1b1730';c.beginPath();c.roundRect(5.4,15,309.2,74,4);c.fill();c.save();c.beginPath();c.roundRect(5.4,15,309.2,74,4);c.clip();
  for(let l=0;l<3;l++){const hot=S.held===l&&S.st==='sing';c.fillStyle=dk[l];c.globalAlpha=hot?.95:.5;c.fillRect(5,Q2.Y[l]-11.2,310,22.4);c.globalAlpha=1;}
  const s=S.k>=0&&S.seg();if(C&&(S.st==='sing'||S.st==='call')){const pt=S.pt;
   for(let b=Math.floor(pt*2)-2;b<pt*2+9;b++){const x=N+(b/2-pt)*P;c.fillStyle='rgba(255,255,255,.07)';c.fillRect(x,15,1,74);}
   C.E.forEach(([t,w])=>{if(S.st==='sing'){const x=N+(t-pt)*P;if(x<320&&x>-140){c.fillStyle='rgba(255,246,216,.5)';c.font='italic 9.5px Fell';c.textAlign='left';c.fillText('♪ '+w+' ♪',x,Q2.Y[1]+3);}}});
   for(const n of C.N){const x=N+(n.t-pt)*P,w=n.d*P-2.5,a=S.acc[n.i]||{};if(x>322||x+w<4)continue;const y=Q2.Y[n.l],lit=S.st==='call'?pt>=n.t&&pt<n.t+n.d:a.got&&pt<n.t+n.d&&S.held===n.l,gone=S.st==='sing'&&(a.done&&!a.got||a.bad&&!a.got),mystery=S.st==='sing'&&s.hide&&!a.got&&n.t-pt>[9,.95,.5][s.hide];
    if(mystery){c.fillStyle='rgba(255,246,216,.13)';c.strokeStyle='rgba(255,246,216,.6)';c.lineWidth=1.2;c.setLineDash([3,3]);c.beginPath();c.roundRect(x,19,w,66,5);c.fill();c.stroke();c.setLineDash([]);c.fillStyle='#fff6d8';c.font='15px Rye';c.textAlign='center';c.fillText('?',x+w/2,56);continue;}
    const big=s.big&&n.i===C.N.length-1,h=big?H+5:H;if(lit){c.fillStyle='rgba(255,246,190,.45)';c.beginPath();c.roundRect(x-3,y-h/2-3,w+6,h+6,8);c.fill();}
    c.fillStyle=INK;c.beginPath();c.roundRect(x-1.3,y-h/2-1.3,w+2.6,h+2.6,6.4);c.fill();c.fillStyle=gone?'#5d5668':S.st==='call'?'#86a9ee':col[n.l];c.beginPath();c.roundRect(x,y-h/2,w,h,5.4);c.fill();if(lit){const q=clamp((pt-n.t)*P,0,w);c.fillStyle='#fff3b0';c.beginPath();c.roundRect(x,y-h/2,Math.max(6,q),h,5.4);c.fill();}c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.roundRect(x+3,y-h/2+1.6,Math.max(1,w-6),3,1.5);c.fill();
    let fs=9.4;c.font=`${fs}px Rye`;const tw=c.measureText(n.s).width;if(tw>w-5)fs=Math.max(5.6,fs*(w-5)/tw);c.font=`${fs}px Rye`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=gone?'#b8b0c0':INK;c.fillText(n.s,x+w/2,y+1);c.textBaseline='alphabetic';}
   const cy=Q2.Y[0]+(Q2.Y[2]-Q2.Y[0])*S.lead/2;c.fillStyle='#fff6d8';c.fillRect(N-.9,15,1.8,74);if(S.st==='sing'){const hd=S.held!=null,r=hd?7.4:5.4;c.fillStyle=INK;c.beginPath();c.arc(N,cy,r+1.5,0,7);c.fill();c.fillStyle=hd?(S.good===1?'#fff3b0':'#b9a8c8'):'#f7f1e2';c.beginPath();c.arc(N,cy,r,0,7);c.fill();c.fillStyle=INK;c.beginPath();c.arc(N-2,cy-1,1,0,7);c.arc(N+2,cy-1,1,0,7);c.fill();c.beginPath();c.ellipse(N,cy+2,1.8,hd?2.4:.6,0,0,7);c.fill();}}
  // the three keys
  const lab=Input.touch?['LOW','MID','HIGH']:Input.padId?['▼','A','▲']:['↓','SPACE','↑'];for(let l=0;l<3;l++){const d=S.held===l&&S.st==='sing',y=Q2.Y[l];c.fillStyle='#1b1730';c.fillRect(5,y-11.2,41,22.4);c.fillStyle=INK;c.beginPath();c.roundRect(7,y-8.6+(d?1.4:0),36,17.4,4);c.fill();c.fillStyle=d?'#fff3b0':col[l];c.beginPath();c.roundRect(8.3,y-7.3+(d?1.4:0),33.4,14.6,3);c.fill();c.fillStyle=INK;c.font=`800 ${lab[l].length>1?9:13}px system-ui`;c.textAlign='center';c.textBaseline='middle';c.fillText(lab[l],25,y+.8+(d?1.4:0));c.textBaseline='alphabetic';}
  for(const q of S.spark){c.fillStyle=`rgba(255,240,170,${1-q.t/.6})`;c.fillRect(q.x-1.2,q.y-1.2,2.6,2.6);}c.restore();},
 hud(S,T){HUD.text('THE BARBERSHOP BATTLE',8,6.5,{size:8.5,font:'Rye',align:'left',grad:['#fff7d1','#f3c64e','#c9701c']});if(S.round>=0)HUD.text(`ROUND ${Math.min(3,S.round+1)} OF 3`,312,6.5,{size:8.5,align:'right'});
  for(const [x,nm,sc,q] of [[48,'HAYSEED FOUR',S.tot.c,PAL.red],[272,'GILDED GENTS',S.tot.r,PAL.navy]]){X.fillStyle=INK;X.beginPath();X.roundRect((x-43)*K,214*K,86*K,24*K,4*K);X.fill();X.fillStyle=q;X.beginPath();X.roundRect((x-42)*K,215*K,84*K,22*K,3*K);X.fill();HUD.text(nm,x,220.5,{size:8,fill:'#fff3c8',strokeW:2.5});HUD.text(String(sc),x,231,{size:10,font:'Rye',fill:'#ffe27a',strokeW:3});}
  if(S.st==='sing'||S.st==='judge'){const v=S.ring||0,x=70,w=180,y=95;X.fillStyle=INK;X.beginPath();X.roundRect((x-2)*K,(y-2)*K,(w+4)*K,11*K,4*K);X.fill();X.fillStyle='#3a3340';X.fillRect(x*K,y*K,w*K,7*K);const g=X.createLinearGradient(x*K,0,(x+w)*K,0);g.addColorStop(0,'#c9701c');g.addColorStop(1,'#fff1a0');X.fillStyle=g;X.fillRect(x*K,y*K,w*K*clamp(v,0,1),7*K);const rx=(x+w*S.regqNow);X.fillStyle='#a9c4ff';X.fillRect((rx-1)*K,(y-3)*K,2*K,13*K);HUD.text('YOU',x-5,y+3.6,{size:8,align:'right',fill:'#ffe27a'});HUD.text('BEAT REGINALD',clamp(rx,x+34,x+w-30),y+14,{size:7,fill:'#cfe0ff',strokeW:3});if(S.streak>=4)HUD.text(`${S.streak} IN A ROW`,x+w+5,y+3.6,{size:7.5,align:'left',fill:'#ffb07a',strokeW:3});}
  if(S.fb&&S.st==='sing')HUD.text(S.fb.txt,72,119-S.fb.t*8,{size:S.fb.ok?13:11,font:'Rye',fill:S.fb.ok?'#fff3b0':'#ffb0a0',strokeW:5});
  if(S.st==='sing'&&S.pt<0&&S.lead0>1){const n=Math.ceil(-S.pt/.5);HUD.text(n>3?'READY...':String(n),190,52,{size:22,font:'Rye',grad:['#fff','#ffe27a','#c46a12'],strokeW:7});}
  if(S.st==='call'){HUD.pill('THE GILDED GENTS SING. LISTEN AND REMEMBER!',160,99,{size:8.5,fill:'#cfe0ff'});if(S.flat)HUD.text('♭',186,128+Math.sin(T*9)*2,{size:18,font:'serif',fill:'#9be08a',strokeW:4});}
  if(S.st==='card'){X.fillStyle='rgba(10,8,18,.5)';X.fillRect(0,0,CW,CH);HUD.poster(`ROUND ${S.round+1}`,Q2.NAME[S.round],82,{w:270,h:50,size:18});HUD.pill(Q2.REC[S.round],160,122,{size:9.5,fill:'#fff3b0'});HUD.pill(Q2.TIP[S.round],160,140,{size:9.5});HUD.pill(Input.touch?'HIGH · MIDDLE · LOW: hold the matching button':Input.padId?'▲ HIGH · A MIDDLE · ▼ LOW':'↑ HIGH · SPACE MIDDLE · ↓ LOW',160,158,{size:9.5,fill:'#cfe0ff'});}
  if(S.st==='wait')HUD.pill('WINDING THE GRAMOPHONE...',160,52,{size:10});
  if((S.st==='judge'||S.over)&&S.cards.c.length){const i=S.cards.c.length-1,q=S.over?99:S.t;[122,160,198].forEach((x,j)=>{const up=clamp((q-.25-j*.3)*4,0,1);if(up<=0)return;const y=216-up*34;for(const [dx,num,col] of [[-8,S.cards.c[i][j],PAL.red],[8,S.cards.r[i][j],PAL.navy]]){X.fillStyle='#5e3f22';X.fillRect((x+dx-.8)*K,y*K,1.6*K,(222-y)*K);X.fillStyle=INK;X.fillRect((x+dx-7.6)*K,(y-9.6)*K,15.2*K,17.2*K);X.fillStyle=col;X.fillRect((x+dx-6.8)*K,(y-8.8)*K,13.6*K,15.6*K);X.fillStyle='#fbf6ea';X.fillRect((x+dx-5.6)*K,(y-7.6)*K,11.2*K,13.2*K);HUD.text(String(num),x+dx,y-.6,{size:10,font:'Rye',fill:col,stroke:0,shadow:false});}});if(!S.over)HUD.callout(`YOU ${Math.round(S.rq[S.round]*100)}% · REGINALD ${Math.round(S.regq[S.round]*100)}%`,{y:52,size:13,fill:S.rq[S.round]>=S.regq[S.round]?'#ffe27a':'#ffb0a0'});}
  if(S.pop&&!S.over)HUD.callout(S.pop.txt,{y:116-S.pop.t*3,size:11.5,fill:'#ffe27a'});if(S.bal)HUD.say(S.bal.txt,S.bal.x,S.bal.y,S.bal.tx,S.bal.ty,{w:98,size:7.5,who:S.bal.who});
  if(S.over&&S.endT>.3){const w=S.res==='win';HUD.text(w?'THE HAYSEED FOUR WIN!':'THE GILDED GENTS WIN!',160,48,{size:19,font:'Rye',grad:w?['#fff','#ffe27a','#c46a12']:['#fff','#a9c4ff','#3b5bb5'],strokeW:8});HUD.text(`${S.tot.c} to ${S.tot.r}`,160,70,{size:11,font:'Rye'});}}};
Quartet.draw=function(){Quartet2.draw(this,now());};

// ===== TOUCH CONTROLS, second edition (Dec 2026): each contest gets its own big, plainly labelled buttons; menus answer a tap. =====
const Pad={cur:null,st:null,
 // for each screen: which buttons show. steer = slide a thumb on the left side; b = [key, word, small word]
 L:{strength:{b:[['x','SWING','TAP']]},gallery:{b:[]},ring:{b:[['x','GRAB','THEN TOSS']]},auto:{steer:1,b:[['x','HONK','SCARE & CATCH'],['up','GAS','BURST']]},
  menu:{dpad:1,b:[['x','OK',''],['o','BACK','']]},options:{dpad:1,b:[['x','OK',''],['o','BACK','']]},extras:{dpad:1,b:[['x','OK',''],['o','BACK','']]},shelf:{dpad:1,b:[['x','HEAR HER',''],['o','BACK','']]},jukebox:{dpad:1,b:[['x','PLAY',''],['o','BACK',''],['tri','+10 s','']]},
  memcard:{b:[['x','LOAD',''],['o','BACK','']]},title:{b:[['x','START','']]},result:{dpad:1,b:[['x','OK',''],['o','BACK',''],['tri','SKIP','']]},ending:{b:[['x','NEXT',''],['o','AGAIN',''],['tri','TITLE','']]},quartet:{tri:1},horse:{own:1},wheel:{own:1},boss:{own:1}},
 DEF:{b:[['x','NEXT',''],['o','BACK','']]},
 css:`#pad2{display:none}body.touch #pad2{display:block}body.touch #tpad .dp,body.touch #tpad .ab{display:none!important}
 #pad2 button,#pad2 .dz{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none}
 #pad2 button{position:fixed;z-index:42;border:0;border-radius:50%;width:var(--w);height:var(--w);font:800 var(--f,20px)/1.02 system-ui,sans-serif;letter-spacing:.02em;color:#fff6d8;background:radial-gradient(circle at 38% 28%,#5c5146,#221b16 72%);box-shadow:0 4px 0 #0a0807,0 0 0 3px #0a0807,inset 0 0 0 3px var(--c,#c9a24a);opacity:.9;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px}
 #pad2 button::after{content:"";position:absolute;inset:-14px;border-radius:50%}
 #pad2 button small{font:700 11px system-ui,sans-serif;letter-spacing:.06em;color:#e9dcc0}
 #pad2 button.on{transform:translateY(3px);box-shadow:0 1px 0 #0a0807,0 0 0 3px #0a0807,inset 0 0 0 4px #fff0b0;opacity:1}
 #pad2 .dz{position:fixed;left:0;top:0;bottom:0;width:62vw;z-index:39}
 #pad2 .kn{position:fixed;left:calc(16px + env(safe-area-inset-left));bottom:calc(26px + env(safe-area-inset-bottom));width:132px;height:58px;border-radius:30px;z-index:40;pointer-events:none;background:rgba(24,20,16,.6);box-shadow:0 0 0 3px #0a0807,inset 0 0 0 3px #7fa7e8}
 #pad2 .kn::before{content:"◀      ▶";white-space:pre;position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 10px;color:#cfe0ff;font:700 16px system-ui;justify-content:center}
 #pad2 .kn i{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#a9c8f7,#3d5f9c 75%);box-shadow:0 0 0 2px #0a0807}
 #pad2 .kn.on{box-shadow:0 0 0 3px #0a0807,inset 0 0 0 4px #fff0b0}
 body.touch #tpad .mid b{height:44px;width:64px;font-size:12px}
 body.touch.acting #u4back,body.touch.acting #u3back{display:none}
 #tpad .pd b.hot{background:linear-gradient(#e8b23a,#b46a12)!important;color:#1c120a!important;box-shadow:0 0 0 4px #fff0b0,0 0 26px #ffd23a}#tpad .pd b.hot small{color:#1c120a!important}
 body.touch.pedals #tpad .pd b{font-size:26px;opacity:.94}#tpad .pd b::after{content:"";position:absolute;inset:-16px}#tpad .pd b small{font-size:12px;letter-spacing:.04em}
 @media (orientation:portrait){#pad2 .kn{bottom:calc(92px + env(safe-area-inset-bottom))}}
 @media (orientation:landscape){#tpad .pd b{height:min(46vh,190px)!important}}`,
 build(){if(this.el)return;const st=document.createElement('style');st.textContent=this.css;document.head.appendChild(st);const p=this.el=document.createElement('div');p.id='pad2';p.setAttribute('role','group');p.setAttribute('aria-label','Game controls');(document.getElementById('game')||document.body).appendChild(p);
  p.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('dblclick',e=>{if(Touch.on)e.preventDefault();});},
 room(){const r=CV.getBoundingClientRect();return {side:Math.max(0,r.left),land:innerWidth>innerHeight};},
 show(id){if(!Touch.on)return;this.build();const L=this.L[id]||(ACTS.find(a=>a.id===id)?{b:[]}:this.DEF);this.cur=id;this.el.innerHTML='';this.st=null;Auto.finger=null;document.body.classList.toggle('acting',!!ACTS.find(a=>a.id===id));
  for(const k of ['up','down','left','right','x','o','tri'])Touch.set(k,false);if(L.own)return;
  const {side,land}=this.room(),big=clamp(land?side-26:108,84,118),mid=Math.min(big,86),sr='env(safe-area-inset-right)',sb='env(safe-area-inset-bottom)';
  (L.b||[]).forEach(([k,w,s],i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=w+(s?`<small>${s}</small>`:'');b.setAttribute('aria-label',w);const z=i?mid:big;b.style.setProperty('--w',z+'px');b.style.setProperty('--f',(w.length>6?14:w.length>4?17:i?20:24)+'px');if(k==='o')b.style.setProperty('--c','#ee6b6b');if(k==='up')b.style.setProperty('--c','#c8322a');
   if(land){b.style.right=`calc(12px + ${sr})`;b.style.bottom=`calc(${18+(i===0?0:i===1?big+20:big+mid+38)}px + ${sb})`;if(i)b.style.right=`calc(${12+(big-mid)/2}px + ${sr})`;}
   else{b.style.right=`calc(${16+(i===0?0:i===1?big+18:0)}px + ${sr})`;b.style.bottom=`calc(${76+(i===2?big+18:0)}px + ${sb})`;}
   const dn=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch(_){}Game.wake();if(Game.paused){Game.pause(false);return;}Touch.set(k,true);b.classList.add('on');},up=()=>{Touch.set(k,false);b.classList.remove('on');};
   b.addEventListener('pointerdown',dn);for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,up);b.addEventListener('click',e=>{if(e.detail===0){Touch.set(k,true);setTimeout(()=>Touch.set(k,false),60);}});this.el.appendChild(b);});
  if(L.tri)this.tri(land,side);if(L.steer)this.steer();if(L.dpad)this.dpad(land,side);},
 // slide a thumb anywhere on the left: the car follows how far the thumb has moved, so the thumb never covers the road
 steer(){const z=document.createElement('div');z.className='dz';z.setAttribute('aria-label','Slide to steer');const kn=document.createElement('div');kn.className='kn';kn.innerHTML='<i></i>';this.el.append(z,kn);const nub=kn.firstChild;let id=null,x0=0,c0=0;
  const rest=()=>{id=null;Auto.finger=null;nub.style.transform='';kn.classList.remove('on');kn.style.left=kn.style.top=kn.style.bottom='';};
  z.addEventListener('pointerdown',e=>{if(id!==null)return;e.preventDefault();id=e.pointerId;try{z.setPointerCapture(id);}catch(_){}Game.wake();if(Game.paused){Game.pause(false);}x0=e.clientX;c0=Auto.x;Auto.finger=c0;kn.classList.add('on');kn.style.left=(x0-66)+'px';kn.style.top=clamp(e.clientY+26,10,innerHeight-66)+'px';kn.style.bottom='auto';});
  z.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const g=1.15;let t=c0+(e.clientX-x0)*g;const R=Auto.road(Auto.y),lo=R.cx-R.hw-6,hi=(R.short&&R.sep>.05?R.sx+R.shw:R.cx+R.hw)+6;if(t<lo){c0+=lo-t;t=lo;}if(t>hi){c0-=t-hi;t=hi;}Auto.finger=t;nub.style.transform=`translateX(${clamp((t-Auto.x)*1.6,-42,42)}px)`;});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])z.addEventListener(ev,e=>{if(e.pointerId===id)rest();});},
 tri(land,side){const w=clamp(side-18,86,150),h=land?clamp((innerHeight-150)/3,58,84):78,mk=(k,t,i,css,col)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-label',t);b.style.cssText=`${css};height:${h}px;border-radius:14px;--w:${w}px;--f:${land?21:24}px;--c:${col};background:linear-gradient(#5c5146,#221b16)`;const up=()=>{Touch.set(k,false);b.classList.remove('on');};b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch(_){}Game.wake();if(Game.paused){Game.pause(false);return;}Touch.set(k,true);b.classList.add('on');});for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,up);this.el.appendChild(b);};
  [['down','LOW','#3fb0a8'],['x','MIDDLE','#f0b93a'],['up','HIGH','#ee5b4c']].forEach(([k,t,c],i)=>{const y=`bottom:calc(${(land?14:76)+i*(h+9)}px + env(safe-area-inset-bottom))`;if(land){mk(k,t==='MIDDLE'?'MID':t,i,`left:calc(9px + env(safe-area-inset-left));${y}`,c);mk(k,t==='MIDDLE'?'MID':t,i,`right:calc(9px + env(safe-area-inset-right));${y}`,c);}else mk(k,t,i,`left:16px;right:16px;width:auto;${y}`,c);});},
 dpad(land,side){const w=clamp(land?side-20:150,120,158),q=w/3;for(const [k,t,x,y] of [['up','▲',1,2],['down','▼',1,0],['left','◀',0,1],['right','▶',2,1]]){const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-label',{up:'Up',down:'Down',left:'Left',right:'Right'}[k]);b.style.cssText=`--w:${q-2}px;--f:18px;border-radius:12px;left:calc(${10+x*q}px + env(safe-area-inset-left));bottom:calc(${(land?22:76)+y*q}px + env(safe-area-inset-bottom))`;
   const up=()=>{Touch.set(k,false);b.classList.remove('on');};b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch(_){}Game.wake();Touch.set(k,true);b.classList.add('on');});for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,up);this.el.appendChild(b);}}};
{const go=Game.goto.bind(Game);Game.goto=function(id,arg){const r=go(id,arg);Pad.show(this.id);return r;};
 const en=Touch.enable.bind(Touch);Touch.enable=function(){const was=this.on;en();if(!was){Pad.build();if(Game.id)Pad.show(Game.id);this.el.querySelector('[data-k="start"]').textContent='PAUSE';}};
 let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>Game.id&&Pad.show(Game.id),180);});if(Touch.on){Pad.build();if(Game.id)Pad.show(Game.id);}}
// pressing the picture in the Auto Chase no longer steers; the thumb slide does
Auto.showPad=function(){};
// tap a menu line to choose it (mouse too)
const tapList=(id,hit,pick)=>{const s=Game.scenes[id];if(!s)return;const u=s._u=s.update;s.update=function(dt){if(Input.cur.click&&this.t>.25){const i=hit.call(this,Input.mouse.x,Input.mouse.y);if(i!=null){Input.cur.click=false;if(pick.call(this,i)!==false)return;}}return u.call(this,dt);};};
tapList('menu',function(x,y){if(this.ask){if(Math.abs(y-144)<14&&x>90&&x<230){this.ask.yes=x<160;return -1;}return null;}const i=Math.round((y-72)/27);return x>170&&i>=0&&i<this.items.length&&Math.abs(y-72-i*27)<13&&!this.items[i].off?i:null;},
 function(i){if(i<0){const a=this.ask;this.ask=null;if(a.yes){Snd.sel();a.go();}else Snd.tick();return;}this.i=i;this.choose(this.items[i].id);});
// the words on the screen match the words on the buttons
{const act0=HUD.act.bind(HUD),W={strength:'SWING',quartet:'MID',ring:'GRAB',auto:'HONK',gallery:'a tap',horse:'LEAN',wheel:'either pedal',boss:'BOOST'};HUD.act=function(){if(!Input.touch||Input.padId)return act0();if(Game.id==='boss'&&Boss.stage()===3)return 'DROP';const id=Game.id==='howto'?Game.scene.ev:Game.id;return W[id]||'OK';};
 const lg=HUD.legend;HUD.legend=function(l){if(Input.touch&&!Input.padId)return;return lg.apply(this,arguments);};
 const H=Game.scenes.howto,l0=H.lines;H.lines=function(){const pad=!!Input.padId,t=Input.touch&&!pad;return l0.call(this).map(x=>x.replace('the arrow keys',t&&this.ev==='auto'?'your left thumb':'the arrow keys').replace('{DOWNKEY}',pad?'Pull back to brake.':t?'Slide on the left side of the screen.':'DOWN is the brake.').replace('{UPKEY}',pad?'RB':t?'GAS':'UP'));};}
tapList('extras',function(x,y){const i=Math.round((y-66)/20);return x>136&&x<294&&i>=0&&i<this.items.length&&Math.abs(y-66-i*20)<10?i:null;},function(i){this.i=i;this.choose(this.items[i].id);});
tapList('options',function(x,y){if(this.adj)return null;const i=Math.round((y-48)/14.6);return x>44&&x<276&&i>=0&&i<this.rows().length?[i,x]:null;},
 function([i,x]){this.i=i;const id=this.rows()[i][0];if(id==='adj'||id==='def'||id==='exit'){const u=Input.pressed;Input.pressed=k=>k==='act';try{this._u.call(this,0);}finally{Input.pressed=u;}}else this.change(id,x>=226?1:x>=150?-1:1);});
// the Steeplechase pedals glow when it is their moment (the picture no longer repeats them)
{const u=Horse.update;Horse.update=function(dt){u.call(this,dt);if(!Touch.el)return;const l=Touch.el.querySelector('.pd .pl'),r=Touch.el.querySelector('.pd .pr');if(!l||!r)return;const q=this.q(this.x);l.classList.toggle('hot',!this.over&&q<-.15&&this.air<=0);r.classList.toggle('hot',!this.over&&(this.inWindow()||this.sprint));};
 const e=Horse.exit;Horse.exit=function(){for(const b of Touch.el?Touch.el.querySelectorAll('.pd .hot'):[])b.classList.remove('hot');return e.call(this);};}

