/* Made in Illinois: the two barbed wire dioramas (a pasture about 1890, a trench and its wire about 1917-1918).
   Built in code as museum-style reconstructions. They are not photographs and not one exact place.
   The cattle were modelled in Blender and are loaded from cattle.bin with a small coat picture.
   (c) 2026 ShadowDog Digital Studios. All Rights Reserved. */
import * as T from '../three-bundle.js';
const {Group,Mesh,Vector3:V3}=T,PI=Math.PI,LINEAR=1006;
let sd=1;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*rnd();
const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return hash(i,j)*(1-a)*(1-b)+hash(i+1,j)*a*(1-b)+hash(i,j+1)*(1-a)*b+hash(i+1,j+1)*a*b};
const fbm=(x,y)=>noise(x,y)*.55+noise(x*2.1+7,y*2.1+3)*.3+noise(x*4.3+1,y*4.3+9)*.15;
const ctex=(w,h,f,rx=1,ry=1,srgb=true)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t};
const lin=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]};
class Fn extends T.Curve{constructor(f){super();this.f=f}getPoint(u,t=new V3){const p=this.f(u);return t.set(p[0],p[1],p[2])}}

/* ---------- a kit: paint each piece with vertex colours, then weld all pieces of one material into one mesh ---------- */
const paint=(g,c,j=0,f)=>{const P=g.attributes.position,n=P.count,a=new Uint8Array(n*3),b=typeof c==='number'?lin(c):c.map(v=>Math.pow(v,2.2)),k=1+(rnd()-.5)*j;for(let i=0;i<n;i++){const q=f?f(P.getX(i),P.getY(i),P.getZ(i)):1,m=Array.isArray(q)?q:[q,q,q];for(let e=0;e<3;e++)a[i*3+e]=Math.max(0,Math.min(255,b[e]*k*m[e]*255))}g.setAttribute('color',new T.BufferAttribute(a,3,true));return g};
const mv=(g,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1)=>{const o=new T.Object3D;o.position.set(x,y,z);o.rotation.set(rx,ry,rz);if(Array.isArray(s))o.scale.set(...s);else o.scale.setScalar(s);o.updateMatrix();g.applyMatrix4(o.matrix);return g};
const kit=()=>{const L={};return{L,put(k,g){if(!g.index){const n=g.attributes.position.count,ix=new Uint32Array(n);for(let i=0;i<n;i++)ix[i]=i;g.setIndex(new T.BufferAttribute(ix,1))}for(const a of Object.keys(g.attributes))if(!['position','normal','uv','color'].includes(a))g.deleteAttribute(a);if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));if(!g.attributes.normal)g.computeVertexNormals();if(!g.attributes.color)paint(g,0xffffff);(L[k]=L[k]||[]).push(g);return g},
 mesh(k,mat,cast=true){if(!L[k])return null;const m=new Mesh(T.mergeGeometries(L[k]),mat);for(const g of L[k])g.dispose();m.castShadow=cast;m.receiveShadow=true;return m}}};
/* a box whose long side runs from a to b (wood grain follows it) */
const beam=(a,b,w,t,roll=0)=>{const A=new V3(...a),B=new V3(...b),d=B.clone().sub(A),L=d.length(),g=new T.BoxGeometry(L,w,t);g.rotateX(roll);const q=new T.Quaternion().setFromUnitVectors(new V3(1,0,0),d.normalize());g.applyQuaternion(q);g.translate((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2);return g};
/* round timber, grain running up the pole */
const pole=(r1,r2,h,n=8,hs=1)=>{const g=new T.CylinderGeometry(r2,r1,h,n,hs),u=g.attributes.uv;for(let i=0;i<u.count;i++){const a=u.getX(i),b=u.getY(i);u.setXY(i,b*h*.8,a*3)}return g};
const stick=(a,b,r1,r2,n=7)=>{const A=new V3(...a),B=new V3(...b),d=B.clone().sub(A),L=d.length(),g=pole(r1,r2,L,n);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new V3(0,1,0),d.normalize()));g.translate((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2);return g};

/* ---------- shared pictures (small, painted once) ---------- */
let TX=null;const pics=()=>TX||(TX={
 grain:ctex(256,256,(c,w,h)=>{sd=91;c.fillStyle='#c9c9c9';c.fillRect(0,0,w,h);for(let i=0;i<520;i++){const y=rnd()*h,l=40+rnd()*200,x=rnd()*w,v=rnd();c.strokeStyle=v>.5?`rgba(255,255,255,${.05+rnd()*.14})`:`rgba(0,0,0,${.06+rnd()*.22})`;c.lineWidth=.6+rnd()*1.8;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+l*.3,y+rnd()*4-2,x+l*.6,y+rnd()*4-2,x+l,y+rnd()*3-1.5);c.stroke();if(x+l>w){c.beginPath();c.moveTo(x-w,y);c.lineTo(x+l-w,y);c.stroke()}}for(let i=0;i<7;i++){const x=rnd()*w,y=rnd()*h;c.fillStyle='rgba(40,28,18,.5)';c.beginPath();c.ellipse(x,y,5+rnd()*5,2+rnd()*2,0,0,7);c.fill()}},1,1),
 weave:ctex(128,128,(c,w,h)=>{sd=37;c.fillStyle='#cfcfcf';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){const o=((x+y)/4)%2;c.fillStyle=`rgba(${o?255:0},${o?255:0},${o?255:0},${.07+rnd()*.14})`;c.fillRect(x,y,4,4);c.fillStyle=`rgba(0,0,0,${.1+rnd()*.12})`;c.fillRect(x+(o?3:0),y+(o?0:3),o?1:4,o?4:1)}},9,6),
 soil:ctex(256,256,(c,w,h)=>{sd=53;const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3b2c1d');g.addColorStop(.16,'#4a3824');g.addColorStop(.2,'#6b5235');g.addColorStop(.62,'#7a6040');g.addColorStop(.66,'#8a7150');g.addColorStop(1,'#80694a');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const y=rnd()*h;c.fillStyle=`rgba(${rnd()>.5?'30,20,10':'190,165,120'},${.05+rnd()*.16})`;c.fillRect(rnd()*w,y,1+rnd()*5,1+rnd()*2)}for(let i=0;i<60;i++){c.fillStyle=`rgba(${150+rnd()*50|0},${140+rnd()*40|0},${120+rnd()*30|0},.75)`;c.beginPath();c.ellipse(rnd()*w,h*.22+rnd()*h*.75,1.5+rnd()*3.5,1+rnd()*2.4,rnd()*3,0,7);c.fill()}},1,1)});
let MT=null;const mats=()=>{if(MT)return MT;const t=pics();return MT={
 wood:new T.MeshStandardMaterial({map:t.grain,vertexColors:true,roughness:.92}),
 cloth:new T.MeshStandardMaterial({map:t.weave,vertexColors:true,roughness:1}),
 matte:new T.MeshStandardMaterial({vertexColors:true,roughness:.9}),
 iron:new T.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.75}),
 soil:new T.MeshStandardMaterial({map:t.soil,roughness:1,color:0xc9c2b8}),
 barb:new T.MeshStandardMaterial({roughness:.5,metalness:.35}),
 water:new T.MeshStandardMaterial({color:0x3b352c,roughness:.16,metalness:0,envMapIntensity:.7}),
 leaf:new T.MeshStandardMaterial({vertexColors:true,roughness:.85,side:T.DoubleSide})}};

/* ---------- the round base: a grid of ground that can rise, dip, and have a trench cut through it ---------- */
function ground({R=5,N=100,zcut=99,hf,col,hole,map,base=.4,rough=1}){const P=[],U=[],C=[],I=[],id=new Map,S=2*R/N;
 const vert=(i,j)=>{const k=i+'_'+j;if(id.has(k))return id.get(k);let x=-R+i*S,z=-R+j*S;const r=Math.hypot(x,z);if(r>R){x*=R/r;z*=R/r}if(z>zcut)z=zcut;const y=hf(x,z),c=col?col(x,z,y):[1,1,1];P.push(x,y,z);U.push((x+R)/(2*R),1-(z+R)/(2*R));C.push(c[0],c[1],c[2]);id.set(k,P.length/3-1);return P.length/3-1};
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x0=-R+i*S,z0=-R+j*S,xc=x0+S/2,zc=z0+S/2;if(Math.hypot(Math.abs(xc)-S/2,Math.abs(zc)-S/2)>R||z0>=zcut-1e-6)continue;if(hole&&hole(xc,zc))continue;const a=vert(i,j),b=vert(i+1,j),c=vert(i+1,j+1),d=vert(i,j+1);I.push(a,d,c,a,c,b)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
 const m=new Mesh(g,new T.MeshStandardMaterial({map,vertexColors:true,roughness:rough}));m.receiveShadow=true;m.castShadow=true;return m}
/* the cut side of the base, showing the soil */
function skirt(R,zcut,hf,base,prof){const q=new Group,M=mats().soil,a0=zcut>=R?-PI/2:Math.asin(zcut/R),P=[],U=[],I=[];let n=0;
 const A0=zcut>=R?0:PI-a0,A1=zcut>=R?2*PI:2*PI+a0,steps=120;for(let i=0;i<=steps;i++){const a=A0+(A1-A0)*i/steps,x=Math.cos(a)*R,z=Math.sin(a)*R,y=hf(x*.999,z*.999);P.push(x,y,z,x,-base,z);U.push(i/steps*9,1,i/steps*9,1-(y+base)/(base+.3));if(i){I.push(n-2,n,n-1,n,n+1,n-1)}n+=2}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const m=new Mesh(g,M);m.receiveShadow=true;q.add(m);
 if(zcut<R){const xc=Math.sqrt(R*R-zcut*zcut),s=new T.Shape,pts=[];for(let x=-xc;x<=xc+1e-6;x+=.05)pts.push([x,hf(x,zcut-.001)]);const out=prof?[]:pts;if(prof){for(const p of pts)if(p[0]<prof[0][0]-1e-6)out.push(p);for(const p of prof)out.push(p);for(const p of pts)if(p[0]>prof[prof.length-1][0]+1e-6)out.push(p)}s.moveTo(-xc,-base);for(const p of out)s.lineTo(p[0],p[1]);s.lineTo(xc,-base);s.closePath();const f=new T.ShapeGeometry(s),u=f.attributes.uv,p=f.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/2.2,(p.getY(i)+base)/(base+.3));f.translate(0,0,zcut);const fm=new Mesh(f,M);fm.receiveShadow=true;q.add(fm)}
 const bot=new Mesh(new T.CircleGeometry(R,48),mats().matte.clone());bot.material.vertexColors=false;bot.material.color.set(0x3a2c1e);bot.rotation.x=PI/2;bot.position.y=-base;q.add(bot);return q}

/* ---------- barbed wire: strands and barbs ---------- */
const BARB=(()=>{let g=null;return()=>{if(g)return g;const one=()=>{const a=new T.CylinderGeometry(0,.0075,.05,3,1,true).translate(0,.025,0),b=new T.CylinderGeometry(0,.0075,.05,3,1,true).rotateX(PI).translate(0,-.025,0);return T.mergeGeometries([a,b])};g=T.mergeGeometries([one().rotateZ(.55),one().rotateZ(-.55).rotateY(1.5)]);return g}})();
function wireKit(K,key='iron'){const barbs=[],o=new T.Object3D,up=new V3(0,1,0);
 const frame=(c,u)=>{const p=c.getPointAt(u),t=c.getTangentAt(u),n=new V3().crossVectors(t,Math.abs(t.y)>.95?new V3(1,0,0):up).normalize(),b=new V3().crossVectors(t,n);return{p,t,n,b}};
 return{barbs,
 /* one strand with barbs: light enough for long tangles */
 run(pts,{r=.011,gap=.19,col=0x8f8b84,seg=.11}={}){const c=pts.isCurve?pts:new T.CatmullRomCurve3(pts.map(p=>new V3(...p)),false,'centripetal'),L=c.getLength(),g=new T.TubeGeometry(c,Math.max(6,Math.ceil(L/seg)),r,4);K.put(key,paint(g,col,.12));const n=Math.floor(L/gap);for(let i=0;i<n;i++){const f=frame(c,(i+.5)/n);barbs.push([f.p,f.t,i*2.1+rnd()*6])}return c},
 /* two strands twisted together with barbs between them: for the close farm fence */
 twin(pts,{r=.0085,gap=.16,col=0x93908a}={}){const c=new T.CatmullRomCurve3(pts.map(p=>new V3(...p)),false,'centripetal'),L=c.getLength(),turns=L/.11;for(const ph of[0,PI]){const g=new T.TubeGeometry(new Fn(u=>{const f=frame(c,Math.min(.9999,Math.max(.0001,u))),a=u*turns*2*PI+ph;return[f.p.x+(f.n.x*Math.cos(a)+f.b.x*Math.sin(a))*.0095,f.p.y+(f.n.y*Math.cos(a)+f.b.y*Math.sin(a))*.0095,f.p.z+(f.n.z*Math.cos(a)+f.b.z*Math.sin(a))*.0095]}),Math.ceil(L/.022),r,3);K.put(key,paint(g,col,.1))}const n=Math.floor(L/gap);for(let i=0;i<n;i++){const f=frame(c,(i+.5)/n);barbs.push([f.p,f.t,i*1.9])}return c},
 done(col=0xa29f98,scale=1){const m=new T.InstancedMesh(BARB(),mats().barb,barbs.length),cc=new T.Color;barbs.forEach(([p,t,a],i)=>{o.position.copy(p);o.quaternion.setFromUnitVectors(new V3(1,0,0),t);o.rotateX(a);o.scale.setScalar(scale);o.updateMatrix();m.setMatrixAt(i,o.matrix);cc.set(col).multiplyScalar(.85+hash(i,3)*.3);m.setColorAt(i,cc)});m.castShadow=false;m.receiveShadow=false;return m}}}

/* ---------- cattle: read the Blender models ---------- */
let HERD=null;const herd=()=>HERD||(HERD=fetch(new URL('./cattle.bin',import.meta.url)).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(buf=>{const dv=new DataView(buf),hn=dv.getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hn)));let o=4+hn;const out={},c=H.cell,S=H.size,per=Math.floor(S/c),W=S*2;
 const tex=new T.TextureLoader().load(new URL('./cattle_coat.webp',import.meta.url).href,()=>{HERD.dirty&&HERD.dirty()});tex.colorSpace=T.SRGBColorSpace;tex.generateMipmaps=false;tex.minFilter=LINEAR;tex.magFilter=LINEAR;
 const mat=new T.MeshStandardMaterial({map:tex,vertexColors:true,roughness:.86});
 const A=[[1.5,1.5],[c-3.5,1.5],[1.5,c-3.5]],B=[[c-1.5,c-1.5],[3.5,c-1.5],[c-1.5,3.5]];
 for(const a of H.a){const q=new Uint16Array(buf.slice(o,o+a.v*6));o+=a.v*6;const nq=new Int8Array(buf,o,a.v*3);o+=a.v*3;const ao=new Uint8Array(buf,o,a.v);o+=a.v;const ix=new Uint16Array(buf.slice(o,o+a.t*6));o+=a.t*6;
  const n=a.t*3,P=new Float32Array(n*3),Nn=new Int8Array(n*3),C=new Uint8Array(n*3),U=new Float32Array(n*2),x0=a.cell[0]*S,y0=a.cell[1]*S;
  for(let t=0;t<a.t;t++){const cx=(t>>1)%per,cy=Math.floor((t>>1)/per),Q=t&1?B:A;for(let k=0;k<3;k++){const v=ix[t*3+k],e=t*3+k;for(let d=0;d<3;d++){P[e*3+d]=a.lo[d]+q[v*3+d]/65535*(a.hi[d]-a.lo[d]);Nn[e*3+d]=nq[v*3+d];C[e*3+d]=ao[v]}U[e*2]=(x0+cx*c+Q[k][0])/W;U[e*2+1]=(y0+cy*c+Q[k][1])/W}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Nn,3,true));g.setAttribute('color',new T.BufferAttribute(C,3,true));g.setAttribute('uv',new T.BufferAttribute(U,2));out[a.n]=g}
 return{geo:out,mat}}));

/* =====================================================================================================
   VIEW 1: an Illinois pasture, about 1890. Shorthorn and Hereford cattle behind a four-wire fence.
   ===================================================================================================== */
export function pasture(dirty){sd=11;const q=new Group,K=kit(),M=mats(),FZ=1.5,FX=-3.6;
 const inside=(x,z)=>x>FX&&z<FZ;
 /* the worn cattle path that follows the fence on the inside */
 const pathK=(x,z)=>{if(!inside(x,z))return 0;const w=.07*Math.sin(x*1.7)+.05*Math.sin(z*2.3),a=1-sm(.26,.46,Math.abs(z-(FZ-.62+w))),b=(1-sm(.24,.42,Math.abs(x-(FX+.62+w))))*(z<FZ-.3?1:0);return Math.max(a*(x>FX+.3?1:0),b)*(.75+.25*noise(x*5,z*5))};
 const hf=(x,z)=>.10*(fbm(x*.45+3,z*.45+1)-.5)+.03*(noise(x*2.2,z*2.2)-.5)-.035*pathK(x,z)+(inside(x,z)?0:.02);
 const gt=ctex(1024,1024,(c,w,h)=>{sd=29;const W=x=>(x+5)/10*w,Hh=z=>(z+5)/10*h,S=256,sc=document.createElement('canvas');sc.width=sc.height=S;const sx=sc.getContext('2d'),im=sx.createImageData(S,S),d=im.data;
   for(let j=0;j<S;j++)for(let i=0;i<S;i++){const x=(i+.5)/S*10-5,z=(j+.5)/S*10-5,ins=inside(x,z),n=fbm(x*.9+2,z*.9+5),n2=noise(x*7,z*7),p=pathK(x,z);let r,g,b;
    if(ins){r=84+32*n+14*n2;g=108+28*n+14*n2;b=48+14*n}else{r=54+34*n+12*n2;g=86+30*n+14*n2;b=36+12*n}
    const dry=sm(.55,.8,noise(x*1.6+9,z*1.6+4))*(ins?.55:.25);r+=(150-r)*dry;g+=(142-g)*dry;b+=(78-b)*dry;
    const e=Math.min(1,p*1.25),dn=noise(x*14,z*14);r+=(112+24*dn-r)*e;g+=(86+18*dn-g)*e;b+=(58+12*dn-b)*e;
    const o=(j*S+i)*4;d[o]=r;d[o+1]=g;d[o+2]=b;d[o+3]=255}
   sx.putImageData(im,0,0);c.imageSmoothingQuality='high';c.drawImage(sc,0,0,w,h);
   /* thousands of short strokes read as grass at this distance */
   for(let i=0;i<26000;i++){const x=rnd()*10-5,z=rnd()*10-5,ins=inside(x,z);if(pathK(x,z)>.45&&rnd()>.12)continue;const l=ins?2+rnd()*4:4+rnd()*8,v=rnd();c.strokeStyle=v>.72?`rgba(${150+rnd()*30|0},${160+rnd()*24|0},${80+rnd()*30|0},${.2+rnd()*.3})`:`rgba(${30+rnd()*40|0},${70+rnd()*50|0},${20+rnd()*24|0},${.2+rnd()*.35})`;c.lineWidth=.8+rnd()*.9;c.beginPath();c.moveTo(W(x),Hh(z));c.lineTo(W(x)+rnd()*3-1.5,Hh(z)-l);c.stroke()}
   /* hoof marks and stones on the path */
   for(let i=0;i<900;i++){const x=rnd()*10-5,z=rnd()*10-5;if(pathK(x,z)<.5)continue;c.fillStyle=rnd()>.2?`rgba(60,42,26,${.18+rnd()*.25})`:`rgba(190,180,160,.6)`;c.beginPath();c.ellipse(W(x),Hh(z),1.5+rnd()*2.2,1.2+rnd()*1.6,rnd()*3,0,7);c.fill()}},1,1);
 gt.wrapS=gt.wrapT=1001;
 const G=ground({hf,map:gt,col:(x,z)=>{const k=.9+.2*noise(x*1.3+4,z*1.3);return[k,k,k]}});q.add(G);
 q.add(skirt(5,99,hf,.4));
 /* ---- fence: split posts, four strands of two-strand barbed wire on the cattle side, braced corner ---- */
 const post=(x,z,h=1.62,r=.082,lean=0)=>{const g=pole(r*1.12,r*.92,h+.25,7,5),p=g.attributes.position,s=rnd()*9;for(let i=0;i<p.count;i++){const y=p.getY(i),a=Math.atan2(p.getZ(i),p.getX(i)),k=1+.16*(noise(a*1.3+s,y*1.5+s)-.5)+(Math.abs(a-1)<.7?-.2:0);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);if(y>h/2+.1)p.setY(i,y+.05*(noise(a*2+s,s)-.5))}g.computeVertexNormals();const w=rnd();paint(g,[.55+.08*w,.52+.07*w,.47+.06*w],0,(x,y)=>y>h/2+.11?1.25:.82+.3*sm(-h/2,h/2,y)+.12*Math.sin(y*37)*0);mv(g,x,h/2-.125+hf(x,z),z,rr(-.03,.03)+lean,rnd()*6,rr(-.03,.03));K.put('wood',g)};
 const PX=[FX,-2.0,-.4,1.2,2.8,4.35],PZ=[-.1,-1.7,-3.25];for(const x of PX)post(x,FZ,x===FX?1.78:1.62,x===FX?.115:.082);for(const z of PZ)post(FX,z);
 /* corner braces: a pole from high on the corner post down to the foot of the next post */
 K.put('wood',paint(stick([FX+.1,1.22,FZ],[-2.06,.16,FZ],.05,.045),[.54,.51,.46],.15));K.put('wood',paint(stick([FX,1.22,FZ-.1],[FX,.16,-.04],.05,.045),[.54,.51,.46],.15));
 const WK=wireKit(K),HY=[.42,.70,.98,1.26],wz=FZ-.1,wx=FX+.1;
 for(const y of HY){const pts=[];PX.forEach((x,i)=>{const gy=hf(x,FZ);if(i)pts.push([(x+PX[i-1])/2,y+gy-.028-rnd()*.03,wz+rr(-.012,.012)]);pts.push([x===FX?wx:x,y+gy,wz])});pts.push([4.72,y+hf(4.7,FZ)-.02,wz]);WK.twin(pts);
  const p2=[[wx,y+hf(FX,FZ),wz-.04]];PZ.forEach((z,i)=>{const z0=i?PZ[i-1]:FZ;p2.push([wx+rr(-.012,.012),y+hf(FX,z)-.028-rnd()*.03,(z+z0)/2]);p2.push([wx,y+hf(FX,z),z])});p2.push([wx,y-.02,-3.42]);WK.twin(p2);
  /* staples */
  const st=(x,z,ry)=>{const g=new T.TorusGeometry(.02,.005,4,6,PI);mv(g,x,y+hf(x,z),z,0,ry,PI/2+.3);K.put('iron',paint(g,0x6d6a66))};for(const x of PX.slice(1))st(x,wz+.012,PI/2);for(const z of PZ)st(wx-.012,z,0)}
 q.add(WK.done(0xb0ada6));
 /* ---- a plank water trough and a salt block ---- */
 {const tx=2.5,tz=-2.7,ry=-.5,L=1.7,Wd=.5,Hh=.42,T0=new Group,wc=[.52,.46,.38],pl=(a,b,w,t,r)=>{const g=paint(beam(a,b,w,t,r),wc,.22,(x,y)=>.8+.25*sm(0,.5,y));K2.push(g)},K2=[];
  for(const s of[-1,1]){for(let k=0;k<2;k++)pl([-L/2,.14+.1+k*.2,s*Wd/2],[L/2,.14+.1+k*.2,s*Wd/2],.19,.035);pl([s*L/2,.14+.2,-Wd/2-.02],[s*L/2,.14+.2,Wd/2+.02],.4,.035);for(const e of[-.55,.55])pl([e+s*.0,.08,s*(Wd/2+.035)],[e,.14+Hh+.02,s*(Wd/2+.035)],.07,.035)}
  pl([-L/2,.155,0],[L/2,.155,0],.03,Wd,0);for(const e of[-.6,.6])pl([e,.06,-Wd/2-.1],[e,.06,Wd/2+.1],.1,.1);
  for(const g of K2){mv(g,tx,hf(tx,tz)-.02,tz,0,ry,0);K.put('wood',g)}
  const w=new Mesh(new T.PlaneGeometry(L-.06,Wd-.04),M.water);w.rotation.set(-PI/2,0,ry);w.position.set(tx,hf(tx,tz)+.14+Hh-.1,tz);w.receiveShadow=true;q.add(w);
  const sx=.7,sz=-3.5,sb=new T.BoxGeometry(.2,.15,.17);K.put('matte',mv(paint(sb,[.86,.76,.72],0,(x,y)=>.9+.8*y),sx,hf(sx,sz)+.305,sz,0,.4,.04));K.put('wood',mv(paint(pole(.17,.15,.26,9),[.5,.44,.36],0,(x,y)=>y>.12?1.3:.9),sx,hf(sx,sz)+.1,sz))}
 /* ---- grass: short where it is grazed, tall on the far side of the wire and under the fence ---- */
 {const B=[],bl=(a,l,w,bend)=>{const c=Math.cos(a),s=Math.sin(a),g=new T.BufferGeometry,p=[],col=[];const pt=(t,side)=>{const y=l*t,o=bend*t*t,ww=w*(1-t*.85)*side;p.push(c*o-s*ww,y,s*o+c*ww);col.push(.34+.46*t,.42+.5*t,.24+.3*t)};for(const t of[0,.5,1]){pt(t,-1);pt(t,1)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex([0,1,2,1,3,2,2,3,4,3,5,4]);g.computeVertexNormals();const n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,n.getX(i)*.35,.9,n.getZ(i)*.35);return g};
  sd=77;for(let i=0;i<7;i++)B.push(bl(i*.9+rnd(),.13+rnd()*.1,.009+rnd()*.006,.03+rnd()*.07).translate(rr(-.035,.035),0,rr(-.035,.035)));const tg=T.mergeGeometries(B),spots=[];
  const add=(x,z,s,dry)=>{if(Math.hypot(x,z)>4.9)return;spots.push([x,z,s,dry])};
  for(let i=0;i<1500;i++){const a=rnd()*2*PI,r=Math.sqrt(rnd())*4.9,x=Math.cos(a)*r,z=Math.sin(a)*r;if(inside(x,z))continue;add(x,z,.9+rnd()*1.3*noise(x*.9+2,z*.9),rnd())}
  for(let i=0;i<340;i++){const u=rnd();if(u<.63){add(rr(FX,4.8),FZ+rr(-.16,.1),1+rnd()*1.2,rnd())}else add(FX+rr(-.1,.16),rr(-3.5,FZ),1+rnd()*1.2,rnd())}
  for(let i=0;i<2600;i++){const a=rnd()*2*PI,r=Math.sqrt(rnd())*4.9,x=Math.cos(a)*r,z=Math.sin(a)*r;if(!inside(x,z)||pathK(x,z)>.3)continue;if(noise(x*1.1+3,z*1.1)<.42&&rnd()>.45)continue;add(x,z,.35+rnd()*.5,rnd())}
  const im=new T.InstancedMesh(tg,M.leaf,spots.length),o=new T.Object3D,c=new T.Color;spots.forEach(([x,z,s,d],i)=>{o.position.set(x,hf(x,z)-.01,z);o.rotation.set(0,rnd()*6.3,0);o.scale.set(s,s*(.8+rnd()*.5),s);o.updateMatrix();im.setMatrixAt(i,o.matrix);d>.86?c.setRGB(.56,.50,.26):c.setRGB(.17+.18*d,.33+.18*d,.10+.08*d);im.setColorAt(i,c)});im.receiveShadow=true;q.add(im);
  /* prairie flowers outside the fence: black-eyed Susan, purple coneflower, white fleabane */
  const hg=new T.CircleGeometry(.038,9).rotateX(-PI/2),hp=hg.attributes.position,hc=[];for(let i=0;i<hp.count;i++){const r=Math.hypot(hp.getX(i),hp.getZ(i));hp.setY(i,r<.01?.012:-(r*.3));hc.push(...(r<.01?[.12,.07,.03]:[1,1,1]))}hg.setAttribute('color',new T.Float32BufferAttribute(hc,3));const ctr=new T.SphereGeometry(.017,6,4);ctr.setAttribute('color',new T.Float32BufferAttribute(new Array(ctr.attributes.position.count*3).fill(0).map((v,i)=>[.16,.09,.04][i%3]),3));ctr.translate(0,.008,0);const fg=T.mergeGeometries([hg.toNonIndexed(),ctr.toNonIndexed()].map(g=>{g.deleteAttribute('uv');g.computeVertexNormals();return g}));
  const sg=new T.CylinderGeometry(.004,.006,1,3);sg.translate(0,.5,0);paint(sg,[.42,.55,.25]);const nf=95,fm=new T.InstancedMesh(fg,M.leaf,nf),smh=new T.InstancedMesh(sg,M.leaf,nf),cols=[[.95,.72,.08],[.95,.72,.08],[.66,.38,.66],[.94,.93,.88]];let k=0;sd=5;
  while(k<nf){const a=rnd()*2*PI,r=Math.sqrt(rnd())*4.75,x=Math.cos(a)*r,z=Math.sin(a)*r;if(inside(x,z)&&!(z>FZ-.12||x<FX+.12))continue;if(inside(x,z)&&rnd()>.25)continue;const h=.3+rnd()*.3,y=hf(x,z),ci=cols[Math.floor(noise(x*.8,z*.8+2)*3.99+rnd()*.8)%4];o.position.set(x,y,z);o.rotation.set(rr(-.12,.12),0,rr(-.12,.12));o.scale.set(1,h,1);o.updateMatrix();smh.setMatrixAt(k,o.matrix);o.position.set(x,y+h,z);o.rotation.set(rr(-.5,.5),rnd()*6,rr(-.5,.5));o.scale.setScalar(.75+rnd()*.6);o.updateMatrix();fm.setMatrixAt(k,o.matrix);c.setRGB(...ci);fm.setColorAt(k,c);k++}q.add(fm,smh)}
 for(const k of['wood','iron','matte']){const m=K.mesh(k,M[k]);if(m)q.add(m)}
 /* ---- the cattle arrive when their file has loaded ---- */
 const put=(h,n,x,z,ry,s=1)=>{const m=new Mesh(h.geo[n],h.mat);m.position.set(x,hf(x,z)-.012,z);m.rotation.y=ry;m.scale.setScalar(s);m.castShadow=m.receiveShadow=true;q.add(m)};
 herd().then(h=>{HERD.dirty=dirty;put(h,'hereford',-.55,-.5,-1.33);put(h,'cow',-1.9,-1.2,-2.5);put(h,'roan',2.9,.88,PI-.04);put(h,'calf',-.6,-2.5,.5,.6);dirty&&dirty()}).catch(()=>{});
 return q}

/* =====================================================================================================
   VIEW 2: a trench and its wire, Western Front, 1917-1918. No people. Not one exact place or army.
   ===================================================================================================== */
export function trench(dirty){sd=23;const q=new Group,K=kit(),M=mats(),ZC=3.4,X0=1.6,XS=2.05,X1=2.9,ZE=-3.2,YS=-1.3,YF=-1.76,YB=-2.0,BASE=2.4;
 const holes=[[-2.7,-1.7,.95,.5],[-3.7,1.5,.7,.36],[-.35,1.2,.6,.3],[-1.4,-3.6,.6,.3],[-4.1,-.6,.45,.22],[.1,-2.2,.4,.2]];
 const inTr=(x,z)=>x>X0&&x<X1&&z>ZE;
 const hf=(x,z)=>{let y=.11*(fbm(x*.7+1,z*.7+8)-.5)+.05*(noise(x*2.6,z*2.6)-.5);for(const[a,b,r,d]of holes){const e=Math.hypot(x-a,z-b)/r;y+=-d*Math.exp(-e*e*2.4)+.09*Math.exp(-((e-1.05)*(e-1.05))/.06)}
  /* earth thrown up in front of the parapet and behind the trench */
  const along=sm(ZE-1.1,ZE-.5,z);y+=along*(.34*sm(-.1,.75,x)*(1-sm(.8,1,x))+.16*sm(3.5,3.75,x)*(1-sm(3.9,4.5,x)));
  return y*(1-sm(.85,1,x)*(1-sm(X1+.62,X1+.8,x))*along)};
 const mud=ctex(1024,1024,(c,w,h)=>{sd=41;const S=256,sc=document.createElement('canvas');sc.width=sc.height=S;const sx=sc.getContext('2d'),im=sx.createImageData(S,S),d=im.data;for(let j=0;j<S;j++)for(let i=0;i<S;i++){const x=(i+.5)/S*10-5,z=(j+.5)/S*10-5,n=fbm(x*1.1+4,z*1.1+2),n2=noise(x*9,z*9),n3=noise(x*31,z*31),wet=sm(.5,.72,fbm(x*.8+11,z*.8+6));let r=66+26*n+11*n2+9*n3,g=56+22*n+9*n2+8*n3,b=45+17*n+7*n2+6*n3;r-=28*wet;g-=23*wet;b-=16*wet;const o=(j*S+i)*4;d[o]=r;d[o+1]=g;d[o+2]=b;d[o+3]=255}sx.putImageData(im,0,0);c.imageSmoothingQuality='high';c.drawImage(sc,0,0,w,h);for(let i=0;i<60000;i++){const v=rnd();c.fillStyle=v>.5?`rgba(30,22,14,${.05+rnd()*.12})`:`rgba(150,132,108,${.04+rnd()*.1})`;c.fillRect(rnd()*w,rnd()*h,1+rnd()*2,1+rnd()*2)}
   for(let i=0;i<5200;i++){const x=rnd()*w,y=rnd()*h,v=rnd();c.fillStyle=v>.6?`rgba(40,28,18,${.12+rnd()*.25})`:v>.2?`rgba(120,104,82,${.06+rnd()*.1})`:`rgba(118,110,98,.4)`;c.beginPath();c.ellipse(x,y,1+rnd()*5,1+rnd()*3,rnd()*3,0,7);c.fill()}
   /* boot and wheel ruts toward the trench */
   c.strokeStyle='rgba(45,32,20,.3)';c.lineWidth=3;for(let i=0;i<9;i++){c.beginPath();let x=rnd()*w,y=rnd()*h;c.moveTo(x,y);for(let k=0;k<6;k++){x+=rnd()*60-30;y+=30+rnd()*30;c.lineTo(x,y)}c.stroke()}},1,1);
 mud.wrapS=mud.wrapT=1001;
 const G=ground({hf,map:mud,zcut:ZC,hole:inTr,rough:.94,col:(x,z,y)=>{let k=1.02+.9*Math.min(.12,Math.max(-.3,y));for(const[a,b,r]of holes){const e=Math.hypot(x-a,z-b)/r;k-=.3*Math.exp(-e*e*3)}return[k,k*.99,k*.97]}});q.add(G);
 q.add(skirt(5,ZC,hf,BASE,[[X0,0],[X0,YS],[XS,YS],[XS,YB],[X1,YB],[X1,0]]));
 /* ---- the cut itself: earth walls, fire step, sump ---- */
 const earth=(g,k=1)=>K.put('matte',paint(g,[.42*k,.35*k,.27*k],.06,(x,y,z)=>.72+.3*sm(YB,0,y)+.1*(noise(z*5,y*5)-.5))),LZ=ZC-ZE,mz=(ZC+ZE)/2;
 earth(new T.PlaneGeometry(LZ,-YS,30,6).rotateY(PI/2).translate(X0,YS/2,mz));earth(new T.PlaneGeometry(LZ,XS-X0,30,2).rotateX(-PI/2).rotateY(PI/2).translate((X0+XS)/2,YS,mz));
 earth(new T.PlaneGeometry(LZ,YS-YB,30,3).rotateY(PI/2).translate(XS,(YS+YB)/2,mz));earth(new T.PlaneGeometry(LZ,X1-XS,30,2).rotateX(-PI/2).rotateY(PI/2).translate((XS+X1)/2,YB,mz),.6);
 earth(new T.PlaneGeometry(LZ,-YB,30,8).rotateY(-PI/2).translate(X1,YB/2,mz));
 {const s=new T.Shape;s.moveTo(X0,0);s.lineTo(X0,YS);s.lineTo(XS,YS);s.lineTo(XS,YB);s.lineTo(X1,YB);s.lineTo(X1,0);s.closePath();earth(new T.ShapeGeometry(s).translate(0,0,ZE))}
 {const w=new Mesh(new T.PlaneGeometry(X1-XS-.04,LZ-.04),M.water);w.rotation.x=-PI/2;w.position.set((XS+X1)/2,YB+.07,mz);w.receiveShadow=true;q.add(w)}
 /* ---- revetment: corrugated iron and stakes on the front wall, planks on the back wall ---- */
 const wd=(g,c=[.40,.33,.24],j=.25)=>K.put('wood',paint(g,c.map(v=>v*.95),j,(x,y)=>.8+.25*sm(YB,0,y)));
 for(let z=ZE+.02,i=0;z<ZC-.2;z+=.86,i++){const wdt=Math.min(.9,ZC-z),g=new T.PlaneGeometry(wdt,1.22,Math.round(wdt*26),1),p=g.attributes.position;for(let k=0;k<p.count;k++)p.setZ(k,.016*Math.sin(p.getX(k)*2*PI/.095));g.computeVertexNormals();const rust=rnd(),s0=rnd()*9;paint(g,[.55,.56,.56],.1,(x,y)=>{const u=sm(.25,.8,noise(x*6+s0,y*2.2+s0)*.6+(.5-y)*.42+rust*.25);return[1-.25*u,1-.52*u,1-.72*u]});mv(g,X0+.045+(i%2)*.022,YS+.63,z+wdt/2,0,PI/2,rr(-.012,.012));K.put('iron',g)}
 for(let z=ZE+.25;z<ZC;z+=.86)wd(mv(pole(.04,.032,1.5,6),X0+.105,YS+.72,z,0,0,rr(-.03,.03)));
 wd(beam([X0+.12,-.12,ZE],[X0+.12,-.12,ZC],.07,.05),[.38,.31,.22]);
 for(let k=0;k<5;k++)for(let z=ZE;z<ZC-.01;z+=2.2){const l=Math.min(2.2,ZC-z);wd(beam([X1-.035,YF+.13+k*.33+rr(-.01,.01),z+.01],[X1-.035,YF+.13+k*.33+rr(-.01,.01),z+l-.01],.27,.03),[.43,.35,.25],.3)}
 for(let z=ZE+.5;z<ZC;z+=1.32)wd(mv(pole(.045,.036,1.75,6),X1-.09,-.83,z+.28,0,0,rr(-.02,.02)));
 /* fire step: plank riser and a board to stand on */
 for(let k=0;k<2;k++)wd(beam([XS+.02,YF+.1+k*.22,ZE],[XS+.02,YF+.1+k*.22,ZC],.2,.03),[.41,.34,.24],.2);
 for(const o of[.12,.33])wd(beam([X0+o,YS+.018,ZE],[X0+o,YS+.018,ZC],.035,.19,0),[.45,.37,.27],.2);
 /* A-frames (set upside down) carry the duckboards over the wet sump */
 const AZ=[];for(let z=ZE+.45;z<ZC;z+=1.3)AZ.push(z);
 for(const z of AZ){const ax=(XS+X1)/2,c=[.44,.36,.25];wd(beam([ax-.06,YB+.02,z],[XS+.06,YS-.02,z],.075,.05),c);wd(beam([ax+.06,YB+.02,z+.05],[X1-.06,YS-.02,z+.05],.075,.05),c);wd(beam([XS+.05,YF-.045,z+.1],[X1-.05,YF-.045,z+.1],.075,.05),c);wd(beam([XS+.04,YS-.09,z-.05],[X1-.04,YS-.09,z-.05],.06,.045),c)}
 for(let z=ZE+.05;z<ZC-.2;z+=1.72){const l=Math.min(1.66,ZC-z-.02);for(const s of[-.2,.2])wd(beam([(XS+X1)/2+s,YF,z],[(XS+X1)/2+s,YF,z+l],.045,.06),[.42,.35,.25]);for(let u=.05;u<l;u+=.118)wd(beam([(XS+X1)/2-.3,YF+.035,z+u],[(XS+X1)/2+.3,YF+.035,z+u+rr(-.012,.012)],.022,.085),[.47,.39,.28],.35)}
 /* a ladder for going over the top */
 {const z=.95,a=[XS-.02,YS+.03],b=[X0+.07,.5];for(const s of[-.19,.19])wd(beam([a[0],a[1],z+s],[b[0],b[1],z+s],.05,.035),[.5,.41,.29]);for(let k=1;k<7;k++){const t=k/7;wd(beam([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,z-.22],[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,z+.22],.032,.032),[.5,.41,.29])}}
 /* ---- sandbags: each one sewn, filled, laid and beaten flat; courses break joint ---- */
 const bagG=new T.SphereGeometry(1,16,10).rotateZ(PI/2);
 const bag=(x,y,z,ry,L=.6,W=.31,H=.165,tone=rnd())=>{const g=bagG.clone(),p=g.attributes.position,s=rnd()*20,droop=rr(.0,.25);for(let i=0;i<p.count;i++){let a=p.getX(i),b=p.getY(i),c=p.getZ(i);const m=Math.max(Math.abs(a),Math.abs(b),Math.abs(c)),f=.36+.64/m;a*=f;b*=f;c*=f;const e=Math.max(Math.abs(a)**3,Math.abs(c)**3);b*=1-.3*e;a*=1+.05*(1-b*b);c*=1+.08*(1-b*b);b+=.1*(noise(a*2+s,c*2+s)-.5)-droop*.3*Math.max(0,Math.abs(a)-.55)**2*4;if(Math.abs(a)>.93){c*=.82;b*=.8}p.setXYZ(i,a*L/2,b*H/2,c*W/2)}g.computeVertexNormals();const t=[.56+.1*tone,.50+.085*tone,.38+.06*tone],damp=rnd()>.7?.74:1;paint(g,t.map(v=>v*damp),.1,(a,b,c)=>(.62+.42*sm(-H/2,H/2,b))*(.9+.2*noise(a*9+s,c*9)));mv(g,x,y,z,rr(-.04,.04),ry+rr(-.07,.07),rr(-.04,.04));K.put('cloth',g)};
 const HB=.148;
 /* parapet (toward the enemy): header, stretcher, header */
 for(let c=0;c<4;c++){const y=HB*(c+.5);if(c%2===0){for(let z=ZE-.35+(c?.16:0);z<ZC-.12;z+=.325){if(c===2&&Math.abs(z-(-1.3))<.3)continue;bag(1.22+rr(-.02,.02)-(c?.03:0),y+hf(.9,z)*.0,z,0)}}else if(c===1){for(const x of[1.07,1.40])for(let z=ZE-.2+(x>1.2?.3:0);z<ZC-.25;z+=.62)bag(x,y,z,PI/2)}else{for(let z=ZE+.3;z<ZC-.3;z+=.62){if(Math.abs(z-(-1.3))<.6||Math.abs(z-1.9)<.4)continue;bag(1.3,y-.01,z,PI/2)}}}
 /* parados (behind) and the block at the end of the bay */
 for(let c=0;c<2;c++){const y=HB*(c+.5);if(c===0)for(const x of[3.1,3.43])for(let z=ZE+(x>3.2?.3:0);z<ZC-.25;z+=.62)bag(x,y,z,PI/2);else for(let z=ZE+.1;z<ZC-.12;z+=.325){if(Math.abs(z-.55)<.5)continue;bag(3.26,y,z,0)}}
 for(let c=0;c<3;c++)for(let x=X0+.2+(c%2)*.3;x<X1+.1;x+=.62)bag(x,HB*(c+.5),ZE-.22-(c%2)*.05,0);
 for(const[x,z]of[[.55,-2.3],[.62,2.5],[3.75,2.2]])bag(x,hf(x,z)+.06,z,rr(0,3),.6,.31,.165,.2);
 /* ---- the wire obstacle ---- */
 const WK=wireKit(K),ic=0x5e5a55;
 /* screw picket: an iron rod with eyes, twisted into the ground like a corkscrew so no hammering gave the party away */
 const picket=(x,z,h,eyes,lean=0,la=0)=>{const pts=[],gy=hf(x,z);for(let i=0;i<=14;i++){const a=i/14*PI*3;pts.push([Math.cos(a)*.045*(i/14<.85?1:.4),-.1+i*.013,Math.sin(a)*.045*(i/14<.85?1:.4)])}pts.push([0,.12,0]);const top=[];for(const e of eyes){const y=h*e;pts.push([0,y-.07,0]);for(let i=1;i<=8;i++){const a=-PI/2+i/8*2*PI;pts.push([.001*i,y+.045+Math.sin(a)*.045,Math.cos(a)*.045])}top.push(y+.045)}if(eyes[eyes.length-1]<1)pts.push([0,h,0]);const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new V3(...p)),false,'catmullrom',.5),pts.length*3,.0125,5);paint(g,ic,.2,(a,b)=>b<.06?[1.15,.8,.6]:1);mv(g,x,gy,z,Math.cos(la)*lean,rnd()*.01+la,Math.sin(la)*lean);K.put('iron',g);return top.map(y=>[x-Math.sin(la)*0*y,gy+y,z])};
 const sagW=(a,b,s=.05,o={})=>{const m=[(a[0]+b[0])/2+rr(-.03,.03),(a[1]+b[1])/2-s-rnd()*s,(a[2]+b[2])/2+rr(-.03,.03)];return WK.run([a,m,b],o)};
 /* double apron fence: tall pickets down the middle, short anchor pickets each side, wire laid like a tent */
 const AX=-.95,LZs=[-3.55,-1.75,.05,1.85],SZs=[-4.0,-2.65,-.85,.95,2.75],longs=LZs.map(z=>picket(AX+rr(-.04,.04),z,1.42,[.3,.56,.8,.97])),sh={};
 for(const s of[-1,1])sh[s]=SZs.map(z=>{const x=AX+s*1.28+rr(-.05,.05);return Math.hypot(x,z)<4.85&&z<ZC-.2?picket(x,z,.5,[.86],.12,s>0?PI/2:-PI/2)[0]:null});
 for(let k=0;k<4;k++){for(let i=0;i<longs.length-1;i++)sagW(longs[i][k],longs[i+1][k],.03);sagW(longs[longs.length-1][k],[AX,longs[3][k][1]-.03,ZC-.02],.01);sagW([AX+.02,longs[0][k][1],-4.4],longs[0][k],.01)}
 for(const s of[-1,1]){const A=sh[s];for(let i=0;i<longs.length;i++){const t=longs[i][3];for(const j of[i,i+1]){if(A[j])sagW(t,A[j],.02)}}
  /* three wires along each sloping apron, tied to the diagonals */
  for(const f of[.3,.6,.9]){const pts=[];for(let i=0;i<longs.length;i++){const t=longs[i][3],a=A[i],b=A[i+1];if(a)pts.push([a[0]+(t[0]-a[0])*(1-f),a[1]+(t[1]-a[1])*(1-f)-.02,a[2]+(t[2]-a[2])*(1-f)]);if(b)pts.push([b[0]+(t[0]-b[0])*(1-f),b[1]+(t[1]-b[1])*(1-f)-.02,b[2]+(t[2]-b[2])*(1-f)])}if(pts.length>2)WK.run(pts)}
  const an=A.filter(Boolean);for(let i=0;i<an.length-1;i++)sagW(an[i],an[i+1],.02)}
 /* farther out: loose coils of wire held up by angle-iron posts */
 const angle=(x,z,h,lean=0)=>{const gy=hf(x,z),g=T.mergeGeometries([new T.BoxGeometry(.045,h+.2,.007).translate(.0225,0,0),new T.BoxGeometry(.007,h+.2,.045).translate(0,0,.0225)]);paint(g,0x6b5a4c,.25,(a,b)=>[1,1-.12*noise(b*9,a),1-.2*noise(b*9,a)]);mv(g,x,gy+h/2-.1,z,lean,rnd()*6,rr(-.08,.08));K.put('iron',g);return[x,gy+h,z]};
 const coil=(x,z0,z1,R,ph,y0=0)=>{const n=Math.round((z1-z0)/.3),pts=[],N=n*10;for(let i=0;i<=N;i++){const t=i/N,z=z0+(z1-z0)*t,a=t*n*2*PI+ph,r=R*(.86+.28*noise(t*n*.7+ph,3)),xx=x+Math.cos(a)*r*1.04+.12*Math.sin(z*1.7+ph),gy=hf(xx,z),yy=Math.max(gy+.03,y0+gy+R*.92+Math.sin(a)*r*.9);if(Math.hypot(xx,z)<4.88&&z<ZC-.03)pts.push([xx,yy,z])}if(pts.length>4)WK.run(pts,{seg:.13,gap:.24})};
 coil(-2.85,-3.5,1.5,.45,0);coil(-3.55,-2.5,1.4,.43,2);coil(-3.2,-3.1,1.3,.38,4,.62);
 const ap=[[-3.2,-2.9],[-3.25,-1.45],[-3.15,0],[-3.2,1.45]].map(([x,z])=>angle(x,z,1.35,rr(-.07,.07)));for(let i=0;i<ap.length-1;i++){sagW(ap[i],ap[i+1],.06);sagW([ap[i][0],ap[i][1]-.5,ap[i][2]],[ap[i+1][0],ap[i+1][1]-.55,ap[i+1][2]],.05)}
 /* low trip wire on wooden stakes between the fence and the parapet */
 {const st=[];for(const[x,z]of[[-.05,-2.9],[.25,-1.6],[-.1,-.4],[.3,.5],[-.05,2.4],[.45,-2.4],[.5,1.6],[.2,3.0]]){const gy=hf(x,z),h=rr(.42,.6);const g=pole(.035,.028,h+.25,6);paint(g,[.36,.29,.2],.25);mv(g,x,gy+h/2-.12,z,rr(-.14,.14),0,rr(-.14,.14));K.put('wood',g);st.push([x,gy+h-.06,z])}
  for(const[a,b]of[[0,1],[1,2],[2,3],[3,4],[0,5],[5,1],[1,3],[3,6],[6,4],[2,6],[4,7],[6,7],[5,2]])sagW(st[a],[st[b][0],st[b][1]-(a%2)*.22,st[b][2]],.05)}
 /* knife rests: wooden frames wrapped in wire, carried out to close a gap */
 const rest=(cx,cz,ry,L=2.3)=>{const O=new T.Object3D;O.position.set(cx,hf(cx,cz),cz);O.rotation.y=ry;O.updateMatrix();const P=(x,y,z)=>new V3(x,y,z).applyMatrix4(O.matrix).toArray(),tips=[[],[],[],[]];for(const e of[-1,0,1]){const x=e*L/2*.92;wd(stick(P(x,.02,-.42),P(x,.98,.42),.034,.03,6),[.42,.35,.25]);wd(stick(P(x+.05,.02,.42),P(x+.05,.98,-.42),.034,.03,6),[.42,.35,.25]);tips[0].push(P(x,.06,-.4));tips[1].push(P(x,.94,.4));tips[2].push(P(x,.06,.4));tips[3].push(P(x,.94,-.4))}wd(stick(P(-L/2-.12,.5,0),P(L/2+.12,.5,0),.036,.034,6),[.4,.33,.23]);
  for(const t of tips)for(let i=0;i<2;i++)sagW(t[i],t[i+1],.02);const sp=[];for(let i=0;i<=56;i++){const t=i/56,a=t*7*2*PI,sq=1/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));sp.push(P((t-.5)*L*.95,.5+Math.sin(a)*.3*sq*1.45,Math.cos(a)*.3*sq*1.3))}WK.run(sp,{seg:.12})};
 rest(-3.1,2.4,PI/2+.22,1.7);rest(4.0,-1.7,PI/2+.12,1.5);
 q.add(WK.done(0x77736c,.9));
 /* ---- broken ground: puddles in the shell holes, splintered stumps ---- */
 for(const[a,b,r,d]of holes.slice(0,5)){const w=new Mesh(new T.CircleGeometry(r*.55,20),M.water);w.rotation.x=-PI/2;w.position.set(a,hf(a,b)+d*.36,b);w.receiveShadow=true;q.add(w)}
 const stump=(x,z,h,r,lean)=>{const g=pole(r*1.2,r*.9,h,9,5),p=g.attributes.position,s=rnd()*9;for(let i=0;i<p.count;i++){const y=p.getY(i),a=Math.atan2(p.getZ(i),p.getX(i)),rad=Math.hypot(p.getX(i),p.getZ(i));if(rad<.001){p.setY(i,y>0?y-.1:y);continue}let k=1+.22*(noise(a*1.6+s,y*2+s)-.5);if(y<-h/2+.01)k*=1.25+.3*Math.sin(a*3+s);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);if(y>h/2-.01)p.setY(i,y+h*.5*Math.pow(noise(a*2.2+s,1.5),2.2))}g.computeVertexNormals();paint(g,[.34,.30,.26],.2,(a,y)=>y>h/2-.02?1.7:.8+.35*sm(-h/2,h/2,y));mv(g,x,hf(x,z)+h/2-.06,z,lean,rnd()*6,lean*.6);K.put('wood',g);for(let i=0;i<3;i++){const a=rnd()*6,l=rr(.12,.3);K.put('wood',paint(stick([x+Math.cos(a)*r*.5,hf(x,z)+h-.1,z+Math.sin(a)*r*.5],[x+Math.cos(a)*r*.75,hf(x,z)+h+l,z+Math.sin(a)*r*.75],.022,.003,4),[.5,.42,.3],.2))}};
 stump(-4.25,.45,.85,.15,.06);stump(-1.75,-4.25,.55,.13,-.1);stump(-.55,3.0,.4,.12,.05);stump(4.3,1.6,.7,.14,-.05);
 /* ---- left by the wiring party: a helmet on the parapet, a reel of wire, gloves, cutters ---- */
 {const pr=[[0,.118],[.045,.113],[.085,.098],[.112,.07],[.124,.04],[.13,.026],[.165,.012],[.176,.004],[.172,0],[.126,.014]].reverse().map(p=>new T.Vector2(p[0],p[1])),g=new T.LatheGeometry(pr,22);g.scale(1.08,1,.94);paint(g,[.31,.32,.24],0,(a,b)=>.8+1.2*b);mv(g,1.26,HB*3+.045,1.92,.1,.6,-.14);K.put('matte',g);
  const rx=3.95,rz=.4,gy=hf(rx,rz);for(const s of[-1,1]){const d=pole(.24,.24,.03,14);paint(d,[.5,.41,.28],.1);mv(d,rx,gy+.25,rz+s*.17,PI/2,0,0);K.put('wood',d)}K.put('wood',mv(paint(pole(.07,.07,.34,8),[.4,.33,.23]),rx,gy+.25,rz,PI/2,0,0));
  const cw=[];for(let i=0;i<=150;i++){const t=i/150,a=t*15*2*PI;cw.push([rx+Math.cos(a)*(.12+.05*t),gy+.25+Math.sin(a)*(.12+.05*t),rz-.13+.26*((t*3)%1)])}cw.push([rx+.3,gy+.1,rz+.2],[rx+.42,gy+.025,rz+.5],[rx+.25,gy+.03,rz+.85]);K.put('iron',paint(new T.TubeGeometry(new T.CatmullRomCurve3(cw.map(p=>new V3(...p))),420,.011,4),0x7d7870,.1));
  for(const s of[0,1]){const gx=3.62+s*.2,gz=1.02+s*.1,y=hf(gx,gz)+.03,gl=[];const e=(r,x,yy,z,sx,sy,sz)=>{const g=new T.SphereGeometry(r,10,7);g.scale(sx,sy,sz);g.translate(x,yy,z);gl.push(g)};e(.07,0,0,0,1,.36,1.25);e(.07,0,0,-.13,1.15,.34,.9);e(.03,.075,0,.02,.8,.6,1.7);for(let f=0;f<4;f++)e(.019,-.045+f*.03,0,.12,1,.75,2.6);const g=T.mergeGeometries(gl);paint(g,[.46,.35,.22],.1,(a,b,c)=>c<-.1?.8:1);mv(g,gx,y,gz,0,.5+s*1.1,s*.1);K.put('matte',g)}}
 for(const k of['wood','iron','matte','cloth']){const m=K.mesh(k,M[k]);if(m)q.add(m)}
 return q}
