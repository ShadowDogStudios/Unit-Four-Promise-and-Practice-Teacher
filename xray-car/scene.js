/* The X-ray Car: the car and X-ray set in 3D. (c) 2026 ShadowDog Digital Studios. All Rights Reserved.
   Reconstruction, not a photograph. Units are metres. Loaded only when a 3D station opens.
   Modelled in Blender after the two photographs on Plate IV of Marie Curie, La radiologie et la guerre, 1921, and her text:
   the low sloping hood with the radiator behind the engine, the cab with the round-cornered opening, the box body under a canvas cover,
   the dynamo on the running board; in the room, the table with raised ends, the tube stand with levelling screws, the board and the
   tapered case that raise the voltage, the valve and the stacked packing cases. Colors, sizes, the inside of the car and small parts
   are guesses. No person is shown. */
import * as T from '../full-kit/three-bundle.js';

const mat = (c, r = .9, m = 0, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: m }, o || {}));
const M = {
  grass: mat('#8a9a70', 1), dirt: mat('#b9ae93', 1), body: mat('#d9d6c8', .9), canvas: mat('#c9c2a8', 1), frame: mat('#3a3d3c', .7, .2),
  tire: mat('#e4e1d6', .95), spoke: mat('#b9a37a', .9), hood: mat('#cfccbe', .8, .1), brassy: mat('#a98a45', .45, .6), dark: mat('#23282b', .7, .2),
  wood: mat('#9a7a52', .95), woodD: mat('#6a5237', .95), floor: mat('#b49a74', .95), wall: mat('#e7e3d6', 1), curtain: mat('#1b1d1f', 1),
  metal: mat('#8d9697', .5, .5), lead: mat('#4b5055', .6, .4), plate: mat('#15181b', .8), seat: mat('#5a4634', .9), steel: mat('#c9ced0', .35, .8)
};
function box(w, h, d, m, x, y, z) { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); return o; }
function cyl(r1, r2, h, m, x, y, z, seg = 14) { const o = new T.Mesh(new T.CylinderGeometry(r1, r2, h, seg), m); o.position.set(x, y, z); return o; }
function ball(r, m, x, y, z) { const o = new T.Mesh(new T.SphereGeometry(r, 16, 12), m); o.position.set(x, y, z); return o; }

function topTex() {      /* pencil lines and letters on the top of the block, so squares can be named */
  const c = document.createElement('canvas'); c.width = c.height = 384; const g = c.getContext('2d');
  g.fillStyle = '#b98f5c'; g.fillRect(0, 0, 384, 384);
  g.strokeStyle = 'rgba(90,60,30,.25)'; g.lineWidth = 2; for (let i = 0; i < 26; i++) { g.beginPath(); const y = 8 + i * 15 + (i % 3) * 2; g.moveTo(0, y); g.bezierCurveTo(120, y + 5, 260, y - 6, 384, y + 2); g.stroke(); }
  g.strokeStyle = '#3b2a18'; g.lineWidth = 4; g.strokeRect(4, 4, 376, 376); [128, 256].forEach(v => { g.beginPath(); g.moveTo(v, 4); g.lineTo(v, 380); g.moveTo(4, v); g.lineTo(380, v); g.stroke(); });
  g.fillStyle = '#2a1d10'; g.font = '700 44px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
  /* canvas y = 0 is the back of the block (row 3); y = 384 is the front (row 1) */
  'ABC'.split('').forEach((l, ci) => [3, 2, 1].forEach((n, ri) => g.fillText(l + n, 64 + ci * 128, 64 + ri * 128)));
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}

/* one file per place: positions, normals and picture coordinates, packed small; one picture carries color and soft shading */
async function part(name) {
  const raw = await (await fetch(new URL('mdl/' + name + '.bin', import.meta.url))).arrayBuffer(), z = new Uint8Array(raw, 0, 2);
  const buf = z[0] === 31 && z[1] === 139 ? await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : raw;
  const n = new Uint32Array(buf, 0, 1)[0], o = 4 + n, H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n)));
  const im = await new Promise((y, x) => { const i = new Image(); i.onload = () => y(i); i.onerror = x; i.src = new URL('mdl/' + name + '.webp', import.meta.url).href; });
  const map = new T.CanvasTexture(im); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 8; map.flipY = true;
  const K = { 0: [.88, 0], 1: [.42, 0], 2: [.3, 1], 3: [.36, 1] }, mm = {}, G = {};
  H.parts.forEach(p => {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(new Int16Array(buf, o + p.p, p.v * 4), 4, true)); g.setAttribute('normal', new T.BufferAttribute(new Int8Array(buf, o + p.n, p.v * 4), 4, true));
    g.setAttribute('uv', new T.BufferAttribute(new Uint16Array(buf, o + p.u, p.v * 2), 2, true)); g.setIndex(new T.BufferAttribute(new (p.b ? Uint32Array : Uint16Array)(buf, o + p.x, p.i), 1));
    const k = p.c[0], m = mm[p.c] || (mm[p.c] = k === '4' ? mat('#141517', .97, 0, { side: T.DoubleSide }) : new T.MeshStandardMaterial({ map, roughness: K[k][0], metalness: K[k][1], side: p.c[1] ? T.DoubleSide : 0 })), me = new T.Mesh(g, m);
    me.scale.setScalar(H.s); me.castShadow = me.receiveShadow = true; (G[p.g] || (G[p.g] = new T.Group())).add(me);
  });
  return G;
}
function speck(a, b, n) {      /* grass and dirt: a small repeating picture */
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = a; g.fillRect(0, 0, 256, 256); let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) { g.globalAlpha = .1 + R() * .3; g.fillStyle = R() > .5 ? b : '#2f3222'; const x = R() * 256, y = R() * 256, h = 1 + R() * 5; g.fillRect(x, y, 1.2, h); g.fillRect(x - 256, y, 1.2, h); g.fillRect(x, y - 256, 1.2, h); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t;
}

export async function create(cv, labEl, L) {
  const [CAR, ROOM] = await Promise.all([part('car'), part('room')]);
  const R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: false, powerPreference: 'low-power' });
  R.setClearColor('#cfd9da'); R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.0; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
  const S = new T.Scene(); S.fog = new T.Fog('#cfd9da', 22, 55);
  { const pm = new T.PMREMGenerator(R); S.environment = pm.fromScene(new T.RoomEnvironment(), .04).texture; S.environmentIntensity = .55; pm.dispose(); }
  S.add(new T.HemisphereLight('#f4f8ff', '#7d7a62', 1.0)); const sun = new T.DirectionalLight('#fff0d6', 2.05); sun.position.set(-7, 11, 9); S.add(sun);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); { const c = sun.shadow.camera; c.left = -9; c.right = 9; c.top = 6; c.bottom = -6; c.near = 2; c.far = 32; } sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; sun.shadow.radius = 4;
  const cam = new T.PerspectiveCamera(34, 4 / 3, .2, 120);
  const ground = new T.Mesh(new T.PlaneGeometry(120, 120), mat('#ffffff', 1, 0, { map: speck('#646f50', '#7d8763', 2600) })); ground.material.map.repeat.set(60, 60); ground.receiveShadow = true; ground.rotation.x = -Math.PI / 2; S.add(ground);
  const CX = -3.3;
  const road = box(11, .02, 4.4, mat('#ffffff', 1, 0, { map: speck('#968b74', '#aba088', 1500) }), CX, .003, .2); road.material.map.repeat.set(5, 2); road.receiveShadow = true; S.add(road);

  /* ---------- the car (it faces left, as in the 1921 photograph) ---------- */
  const car = new T.Group(); car.position.set(CX, 0, 0); S.add(car);
  car.add(CAR.body, CAR.load, CAR.hood, CAR.side, CAR.cover); const hood = CAR.hood, side = CAR.side, cover = CAR.cover;      /* the near side and the canvas top can be lifted away */
  /* the belt that links the dynamo to the engine */
  const pulley = cyl(.075, .075, .045, M.brassy, -.655, .5, .77, 20); pulley.rotation.z = Math.PI / 2; car.add(pulley);
  const mark = box(.047, .025, .125, M.frame, -.655, .5, .77); car.add(mark);
  const engPulley = cyl(.09, .09, .045, M.brassy, -.655, .585, .5, 20); engPulley.rotation.z = Math.PI / 2; car.add(engPulley);
  const beltM = mat('#5b3f27', .9), belt = new T.Group();
  { const a = new T.Vector3(-.655, .585, .5), b = new T.Vector3(-.655, .5, .77), d = b.clone().sub(a), len = d.length();
    [.08, -.08].forEach(o => { const s = box(.035, .012, len, beltM, 0, 0, 0); s.position.copy(a).add(b).multiplyScalar(.5); s.position.y += o; s.rotation.x = Math.atan2(-d.y, d.z); belt.add(s); }); }
  belt.visible = false; car.add(belt);

  /* ---------- the room where the set is unpacked ---------- */
  const room = new T.Group(); S.add(room);
  const RX = 3.6;                                   /* centre of the room floor */
  room.add(ROOM.room);
  const TB = { x: RX - .1, y: .8, z: .35 };         /* table top centre */
  /* small table with the boxes that raise the voltage, and the valve */
  const ST = { x: RX + 1.55, z: -1.35 };
  const valve = ball(.052, mat('#dbe9e2', .06, 0, { transparent: true, opacity: .42 }), ST.x + .56, 1.33, ST.z); valve.scale.y = 1.9; room.add(valve, cyl(.004, .004, .17, M.metal, ST.x + .56, 1.31, ST.z, 6));
  /* the tube stand and the tube */
  const stand = new T.Group(); room.add(stand);
  const SB = { x: TB.x - .45, z: TB.z - .62 };
  const arm = new T.Group(); stand.add(arm);
  const glassM = mat('#d7ebe2', .08, 0, { transparent: true, opacity: .5, emissive: '#4fe08f', emissiveIntensity: 0 });
  const tube = new T.Group();
  tube.add(ball(.115, glassM, 0, 0, 0));
  const n1 = cyl(.03, .03, .3, glassM, -.22, 0, 0, 10), n2 = cyl(.03, .03, .26, glassM, .2, 0, 0, 10); n1.rotation.z = n2.rotation.z = Math.PI / 2; tube.add(n1, n2);
  tube.add(cyl(.012, .012, .1, M.metal, -.39, 0, 0, 6), cyl(.012, .012, .1, M.metal, .35, 0, 0, 6)); tube.children[3].rotation.z = tube.children[4].rotation.z = Math.PI / 2;
  const cup = new T.Mesh(new T.SphereGeometry(.135, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), M.lead); tube.add(cup);     /* lead cup over the tube */
  arm.add(tube);
  const armBar = box(.03, .03, 1, M.metal, 0, 0, 0); arm.add(armBar);
  const glow = new T.PointLight('#7dffb3', 0, 3); room.add(glow);
  /* wires from the boxes to the tube; rebuilt when the tube moves */
  const wires = new T.Group(); room.add(wires);
  const wireM = mat('#2b2b2b', .8);
  /* block, plate, beam, hidden things */
  const BK = { s: .36, h: .3, x: TB.x, y: TB.y + .0225 + .022 + .15, z: TB.z };
  const blockM = [mat('#b98f5c', .9), mat('#b98f5c', .9), new T.MeshStandardMaterial({ map: topTex(), roughness: .9 }), mat('#a47c4d', .9), mat('#b98f5c', .9), mat('#b98f5c', .9)];
  blockM.forEach(m => { m.transparent = true; });
  const block = new T.Mesh(new T.BoxGeometry(BK.s, BK.h, BK.s), blockM); block.position.set(BK.x, BK.y, BK.z); room.add(block);
  const tacks = new T.Group(); room.add(tacks);
  for (let i = 0; i < 4; i++) { const v = -BK.s / 2 + i * BK.s / 3; tacks.add(ball(.012, M.lead, BK.x + v, BK.y + BK.h / 2, BK.z + BK.s / 2), ball(.012, M.lead, BK.x + BK.s / 2, BK.y + BK.h / 2, BK.z + v), ball(.012, M.lead, BK.x + BK.s / 2, BK.y + BK.h / 2 - i * BK.h / 3, BK.z + BK.s / 2)); }
  const plate = box(.46, .018, .46, M.plate, 0, 0, 0); room.add(plate);
  const beam = new T.Mesh(new T.CylinderGeometry(.02, .3, 1, 20, 1, true), new T.MeshBasicMaterial({ color: '#b9ffd6', transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false })); beam.visible = false; room.add(beam);
  const lineM = new T.MeshBasicMaterial({ color: '#b1442f' });
  const lineV = cyl(.006, .006, BK.h + .5, lineM, 0, 0, 0, 6), lineH = cyl(.006, .006, BK.s + .6, lineM, 0, 0, 0, 6); lineH.rotation.z = Math.PI / 2; lineV.visible = lineH.visible = false; room.add(lineV, lineH);
  const things = new T.Group(); room.add(things);
  function thing(k) {
    const g = new T.Group();
    if (k === 0) { g.add(cyl(.008, .003, .11, M.steel, 0, 0, 0, 8), cyl(.02, .02, .008, M.steel, 0, .058, 0, 10)); }                       /* nail, upright */
    else if (k === 1) { const ring = new T.Mesh(new T.TorusGeometry(.028, .008, 6, 16), M.brassy); ring.rotation.x = Math.PI / 2; ring.position.x = -.04; g.add(ring, box(.07, .008, .012, M.brassy, .02, 0, 0), box(.012, .008, .03, M.brassy, .045, 0, .014), box(.012, .008, .022, M.brassy, .028, 0, .011)); }   /* key, flat */
    else { const c = cyl(.042, .042, .006, M.brassy, 0, 0, 0, 20); c.rotation.z = Math.PI / 2; g.add(c); }                                 /* coin, on its edge, face to the side */
    return g;
  }

  /* cable from the dynamo to the boxes */
  const cableM = mat('#2a2a2a', .8, 0, { emissive: '#ffb347', emissiveIntensity: 0 });
  const pts = [[CX - .4, .67, .77], [CX - .3, .66, .98], [CX - .05, .2, 1.22], [CX + .5, .03, 1.5], [CX + 2.2, .03, 1.75], [-.2, .03, 1.5], [1.5, .06, .3], [RX + .5, .055, -1.1], [ST.x - .3, .5, ST.z + .36], [ST.x - .25, .86, ST.z + .19]].map(p => new T.Vector3(p[0], p[1], p[2]));
  const cable = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 110, .019, 7), cableM); cable.castShadow = true; S.add(cable);

  const state = { view: 'car', open: false, step: 0, mode: 'top', lines: null, reveal: -1, az: -.35, el: .3, dist: 9, taz: -.35, tel: .3, tdist: 9, tx: -4, ty: 1, tz: 0, ttx: -4, tty: 1, ttz: 0, run: false, need: true, flash: 0, openK: 0, tm: 0, tmT: 0 };
  const tubePos = new T.Vector3(), platePos = new T.Vector3();
  function place() {
    /* tm = 0: tube above the block, plate under it. tm = 1: tube at the left side, plate standing at the right side. */
    const k = state.tm, topT = new T.Vector3(BK.x, BK.y + .62, BK.z), sideT = new T.Vector3(BK.x - .62, BK.y, BK.z);
    tubePos.lerpVectors(topT, sideT, k); tube.position.copy(tubePos); tube.rotation.z = k * Math.PI / 2;        /* the lead cup turns with the tube, so its open side always faces the block */
    const from = new T.Vector3(SB.x, tubePos.y, SB.z), d = tubePos.clone().sub(from), len = d.length();
    armBar.scale.z = Math.max(.05, len - .12); armBar.position.copy(from).add(tubePos).multiplyScalar(.5); armBar.lookAt(tubePos);
    const under = new T.Vector3(BK.x, TB.y + .0225 + .011, BK.z), parked = new T.Vector3(BK.x + .62, TB.y + .0225 + .011, BK.z), upright = new T.Vector3(BK.x + BK.s / 2 + .03, BK.y + .04, BK.z);
    const slid = state.view === 'run' ? (state.pk || 0) : 1;
    platePos.lerpVectors(parked, under, slid); if (state.view !== 'run') platePos.lerpVectors(under, upright, k);
    plate.position.copy(platePos); plate.rotation.z = (state.view !== 'run' ? k : 0) * Math.PI / 2;
    glow.position.copy(tubePos); state.sh = true;
    while (wires.children.length) { const w = wires.children.pop(); w.geometry.dispose(); }
    [[-.39, ST.x + .21], [.35, ST.x + .35]].forEach(([dx, sx], i) => {
      const end = tubePos.clone(); if (k < .5) end.x += dx; else end.y += dx;
      const c = new T.CatmullRomCurve3([new T.Vector3(sx, 1.35, ST.z + .06), new T.Vector3((sx + end.x) / 2, 2.0, (ST.z + end.z) / 2), end]);
      wires.add(new T.Mesh(new T.TubeGeometry(c, 16, .007, 5), wireM));
    });
    state.need = true;
  }
  function size() {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); state.need = true;
  }
  const A = {
    car: { engine: new T.Vector3(CX - 1.2, 1.12, 0), dynamo: new T.Vector3(CX - .42, .72, .8), cases: new T.Vector3(CX + 1.5, 2.1, 0), roof: null, cable: new T.Vector3(CX + 2.2, .12, 1.75) },
    run: { dynamo: new T.Vector3(CX - .42, .72, .8), cable: new T.Vector3(-.3, .25, 1.5), tube: null, block: null },
    room: { tube: null, stand: new T.Vector3(SB.x, 2.05, SB.z), boxes: new T.Vector3(ST.x, 1.55, ST.z), table: new T.Vector3(TB.x + .8, TB.y + .08, TB.z + .3), block: null, plate: null, cable: new T.Vector3(1.6, .3, .2) }
  };
  const tmp = new T.Vector3();
  function labels() {
    if (!labEl) return; const w = cv.clientWidth, h = cv.clientHeight, set = state.view === 'car' ? A.car : state.view === 'run' ? A.run : A.room;
    A.room.tube = A.run.tube = tubePos.clone().add(new T.Vector3(0, .2, 0)); A.run.block = new T.Vector3(BK.x + .3, BK.y + .1, BK.z + .3); A.room.block = null; A.room.plate = state.view === 'find' ? platePos.clone().add(new T.Vector3(.1, .28 * state.tm + .04, .2)) : null;
    A.car.cases = state.open ? new T.Vector3(CX + 1.5, 1.56, -.1) : null; A.car.roof = state.open ? null : new T.Vector3(CX + 1.2, 1.98, .3);
    const used = {};
    Object.keys(set).forEach(k => {
      let el = labEl.querySelector('[data-k="' + k + '"]'); if (!el) { el = document.createElement('span'); el.dataset.k = k; el.textContent = L[k]; labEl.appendChild(el); }
      used[k] = 1; if (!set[k]) { el.hidden = true; return; } tmp.copy(set[k]).project(cam);
      const x = (tmp.x + 1) / 2 * w, y = (1 - tmp.y) / 2 * h, half = el.offsetWidth / 2 + 4; el.hidden = tmp.z > 1 || x < half || x > w - half || y < 26 || y > h - 30; el.style.transform = 'translate(-50%,-100%) translate(' + x.toFixed(1) + 'px,' + (y - 8).toFixed(1) + 'px)';
    });
    Array.prototype.forEach.call(labEl.children, el => { if (!used[el.dataset.k]) el.hidden = true; });
  }
  let last = 0, t = 0, raf = 0;
  function frame(now) {
    if (!state.run) { raf = 0; return; } raf = requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; let busy = false; t += dt;
    const dc = Math.abs(state.taz - state.az) + Math.abs(state.tel - state.el) + Math.abs(state.tdist - state.dist) / 10 + Math.abs(state.ttx - state.tx) + Math.abs(state.tty - state.ty) + Math.abs(state.ttz - state.tz);
    if (dc > .002) { const k = Math.min(1, dt * 7); ['az', 'el', 'dist'].forEach(n => { state[n] += (state['t' + n] - state[n]) * k; }); ['x', 'y', 'z'].forEach(n => { state['t' + n] += (state['tt' + n] - state['t' + n]) * k; }); busy = true; }
    const ok = state.open ? 1 : 0; if (Math.abs(ok - state.openK) > .002) { state.openK += (ok - state.openK) * Math.min(1, dt * 6); busy = state.sh = true; }
    side.position.y = state.openK * 2.1; cover.position.y = state.openK * 1.5; side.visible = cover.visible = state.openK < .97;
    if (Math.abs(state.tmT - state.tm) > .002) { state.tm += (state.tmT - state.tm) * Math.min(1, dt * 6); place(); busy = true; } else if (state.tm !== state.tmT) { state.tm = state.tmT; place(); }
    const pkT = state.step >= 4 ? 1 : 0; if (state.view === 'run' && Math.abs(pkT - (state.pk || 0)) > .002) { state.pk = (state.pk || 0) + (pkT - (state.pk || 0)) * Math.min(1, dt * 5); place(); busy = true; }
    const anim = state.view === 'run' && state.step >= 1;
    if (anim) {
      hood.position.y = Math.sin(t * 46) * .004; hood.position.z = Math.cos(t * 39) * .003;
      if (state.step >= 2) { pulley.rotation.x += dt * 16; mark.rotation.x += dt * 16; engPulley.rotation.x += dt * 12; cableM.emissiveIntensity = .35 + .25 * Math.sin(t * 7); }
      if (state.step >= 3) { glassM.emissiveIntensity = .55 + .12 * Math.sin(t * 23); glow.intensity = 1.2; }
      busy = true;
    }
    if (state.flash > 0) { state.flash -= dt; const a = Math.max(0, state.flash); beam.visible = a > 0; beam.material.opacity = Math.min(.5, a * .9); glassM.emissiveIntensity = a > 0 ? 1.3 : (anim && state.step >= 3 ? .55 : 0); glow.intensity = a > 0 ? 3 : (anim && state.step >= 3 ? 1.2 : 0); busy = true; if (a <= 0) state.need = true; }
    if (busy || state.need) { state.need = false; draw(); }
  }
  function draw() {
    const ce = Math.cos(state.el);
    cam.position.set(state.tx + Math.sin(state.az) * ce * state.dist, state.ty + Math.sin(state.el) * state.dist, state.tz + Math.cos(state.az) * ce * state.dist); cam.lookAt(state.tx, state.ty, state.tz);
    if (state.sh) { R.shadowMap.needsUpdate = true; state.sh = false; } R.render(S, cam); labels();
  }
  function still() { hood.position.set(0, 0, 0); belt.visible = state.step >= 2 && state.view === 'run'; cableM.emissiveIntensity = 0; if (state.flash <= 0) { glassM.emissiveIntensity = 0; glow.intensity = 0; } }
  function aimBeam() {
    const mid = tubePos.clone().add(platePos).multiplyScalar(.5), len = tubePos.distanceTo(platePos); beam.scale.set(1, len, 1); beam.position.copy(mid);
    beam.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), tubePos.clone().sub(platePos).normalize());
  }
  const VW = { car: [CX + .05, .98, 0, -.5, .2, 8.4], run: [.35, .9, .2, -.06, .24, 15.2], find: [TB.x, TB.y + .25, TB.z, .5, .42, 3.5] };
  const ro = new ResizeObserver(size); ro.observe(cv);
  let px = null, py = null;
  cv.addEventListener('pointerdown', e => { px = e.clientX; py = e.clientY; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener('pointermove', e => { if (px == null) return; api.turn((px - e.clientX) * .008, (e.clientY - py) * .004); px = e.clientX; py = e.clientY; });
  ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, () => { px = null; }));
  cv.addEventListener('keydown', e => { const k = e.key; if (k === 'ArrowLeft') api.turn(-.25, 0); else if (k === 'ArrowRight') api.turn(.25, 0); else if (k === 'ArrowUp') api.turn(0, .1); else if (k === 'ArrowDown') api.turn(0, -.1); else if (k === '+' || k === '=') api.zoom(-1); else if (k === '-') api.zoom(1); else return; e.preventDefault(); });

  const api = {
    start() { if (state.run) return; state.run = true; state.need = true; size(); last = performance.now(); raf = requestAnimationFrame(frame); },
    stop() { state.run = false; },
    turn(a, e) { state.taz += a; state.tel = Math.max(.06, Math.min(1.3, state.tel + (e || 0))); },
    zoom(d) { const v = VW[state.view][5]; state.tdist = Math.max(v * .45, Math.min(v * 1.7, state.tdist + d * v * .14)); },
    view(v, snap) {
      state.view = v; const p = VW[v]; state.ttx = p[0]; state.tty = p[1]; state.ttz = p[2]; state.taz = p[3]; state.tel = p[4]; state.tdist = p[5];
      if (snap) { state.tx = p[0]; state.ty = p[1]; state.tz = p[2]; state.az = p[3]; state.el = p[4]; state.dist = state.tdist; }
      block.visible = tacks.visible = true; if (v !== 'find') { state.tmT = state.tm = 0; lineV.visible = lineH.visible = false; api.reveal(-1); }
      if (v === 'run') { state.pk = state.step >= 4 ? 1 : 0; state.open = true; state.openK = 1; } else if (v === 'find') { state.open = true; } still(); place();
    },
    open(on) { state.open = !!on; state.need = true; },
    isOpen() { return state.open; },
    step(n) { state.step = n; still(); state.need = true; },
    flash() { place(); aimBeam(); state.flash = REDUCE ? .25 : .9; },
    side(on) { state.tmT = on ? 1 : 0; if (REDUCE) { state.tm = state.tmT; place(); } state.need = true; },
    lines(top, sd) {       /* top: [col,row] or null; sd: [row,depth] or null. Thin red lines through the block. */
      const cx = c => BK.x + (c - 1) * BK.s / 3, rz = r => BK.z + (1 - r) * BK.s / 3, dy = d => BK.y + (1 - d) * BK.h / 3;
      lineV.visible = !!top; if (top) lineV.position.set(cx(top[0]), BK.y, rz(top[1]));
      lineH.visible = !!sd; if (sd) lineH.position.set(BK.x, dy(sd[1]), rz(sd[0]));
      state.need = true;
    },
    reveal(k, pos) {       /* k: -1 closes the block; otherwise shows thing k at pos [col,row,depth] */
      while (things.children.length) things.remove(things.children[0]);
      const o = k < 0 ? 1 : .16; blockM.forEach(m => { m.opacity = o; m.depthWrite = k < 0; });
      if (k >= 0) { const g = thing(k); g.scale.setScalar(1.5); g.position.set(BK.x + (pos[0] - 1) * BK.s / 3, BK.y + (1 - pos[2]) * BK.h / 3, BK.z + (1 - pos[1]) * BK.s / 3); things.add(g); }
      state.need = true;
    },
    snap(w) { draw(); const c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * cv.height / cv.width); c.getContext('2d').drawImage(cv, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .86); },
    dispose() { api.stop(); ro.disconnect(); R.dispose(); }
  };
  const REDUCE = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  [tube, arm, block, plate, engPulley, pulley].forEach(g => g.traverse(o => { if (o.isMesh && !(o.material.transparent && o !== block)) o.castShadow = true; })); plate.receiveShadow = true;
  place(); api.view('car', true); return api;
}
