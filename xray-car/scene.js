/* The X-ray Car: the code-built car and X-ray set. (c) 2026 ShadowDog Digital Studios. All Rights Reserved.
   Reconstruction, not a photograph. Units are metres. Built only when a 3D station opens.
   From the sources (Marie Curie, La radiologie et la guerre, 1921, text and Plate IV): a car with a box body and a canvas cover,
   a dynamo on the running board driven by the engine, packing cases, a long cable, a light table, a tube stand, a glass tube,
   boxes that raise the voltage. Everything else here (sizes, colors, exact shapes, positions) is a guess. No person is shown. */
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

function wheel(x, z) {
  const g = new T.Group(), r = .42;
  const tire = new T.Mesh(new T.TorusGeometry(r, .055, 10, 30), M.tire); g.add(tire);
  const rim = new T.Mesh(new T.TorusGeometry(r - .07, .025, 8, 30), M.spoke); g.add(rim);
  for (let i = 0; i < 12; i++) { const s = box(.03, r * 2 - .16, .03, M.spoke, 0, 0, 0); s.rotation.z = i * Math.PI / 6; if (i < 6) g.add(s); }
  const hub = cyl(.07, .07, .16, M.frame, 0, 0, 0, 12); hub.rotation.x = Math.PI / 2; g.add(hub);
  g.position.set(x, r + .055, z); return g;
}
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

export function create(cv, labEl, L) {
  const R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: false, powerPreference: 'low-power' });
  R.setClearColor('#d5dedd'); R.toneMapping = 0;
  const S = new T.Scene(); S.fog = new T.Fog('#d5dedd', 26, 60);
  S.add(new T.HemisphereLight('#ffffff', '#8a8f7c', 2.1)); const sun = new T.DirectionalLight('#fff3dc', 1.7); sun.position.set(-6, 12, 9); S.add(sun);
  const cam = new T.PerspectiveCamera(34, 4 / 3, .2, 120);
  const ground = new T.Mesh(new T.PlaneGeometry(120, 120), M.grass); ground.rotation.x = -Math.PI / 2; S.add(ground);
  const CX = -3.3;
  const road = box(11, .02, 4.4, M.dirt, CX, .01, .2); S.add(road);

  /* ---------- the car (it faces left, as in the 1921 photograph) ---------- */
  const car = new T.Group(); car.position.set(CX, 0, 0); S.add(car);
  car.add(box(3.9, .1, .9, M.frame, -.1, .56, 0));
  [[-1.6, .74], [-1.6, -.74], [1.25, .74], [1.25, -.74]].forEach(([x, z]) => car.add(wheel(x, z)));
  [-1.6, 1.25].forEach(x => { const ax = cyl(.035, .035, 1.5, M.frame, x, .475, 0, 8); ax.rotation.x = Math.PI / 2; car.add(ax); });
  const hood = new T.Group(); car.add(hood);
  hood.add(box(1.0, .5, .78, M.hood, -1.35, .98, 0), box(1.0, .08, .6, M.hood, -1.35, 1.26, 0), box(.07, .66, .82, M.brassy, -1.9, 1.0, 0), box(.05, .5, .66, M.dark, -1.94, 1.0, 0));
  const crank = new T.Group(); crank.position.set(-2.0, .62, 0); const ch = cyl(.02, .02, .22, M.frame, .0, 0, .11, 6); ch.rotation.x = Math.PI / 2; crank.add(cyl(.02, .02, .16, M.frame, -.03, 0, 0, 6), ch); crank.children[0].rotation.z = Math.PI / 2; car.add(crank);
  [.74, -.74].forEach(z => { const f = box(1.05, .04, .3, M.frame, -1.6, .98, z); car.add(f); const f2 = box(.04, .34, .3, M.frame, -1.1, .82, z); f2.rotation.z = -.5; car.add(f2); });
  [.44, -.44].forEach(z => { const lamp = cyl(.09, .07, .12, M.brassy, -2.02, 1.02, z, 12); lamp.rotation.z = Math.PI / 2; car.add(lamp); });
  car.add(box(.1, .62, 1.0, M.body, -.82, 1.02, 0));                                   /* dashboard */
  const wheelCol = cyl(.02, .02, .7, M.frame, -.62, 1.18, .3, 6); wheelCol.rotation.z = -.9; car.add(wheelCol);
  const sw = new T.Mesh(new T.TorusGeometry(.17, .018, 6, 20), M.frame); sw.position.set(-.36, 1.4, .3); sw.rotation.y = Math.PI / 2; sw.rotation.z = .68; car.add(sw);
  car.add(box(.5, .12, 1.2, M.seat, -.28, .95, 0), box(.75, .3, 1.3, M.body, -.3, .74, 0));   /* seat and its box */
  car.add(box(1.05, .05, 1.42, M.canvas, -.4, 2.07, 0));                                 /* cab roof */
  [.66, -.66].forEach(z => car.add(cyl(.02, .02, 1.05, M.frame, -.86, 1.55, z, 6)));
  /* box body: floor, front, back and far side stay; the near side and the canvas cover can be lifted away */
  const bx = 1.0, bl = 2.0, bw = 1.42, bh = 1.3, by = .7;
  car.add(box(bl, .07, bw, M.woodD, bx, by, 0), box(.05, bh, bw, M.body, bx - bl / 2, by + bh / 2, 0), box(.05, bh, bw, M.body, bx + bl / 2, by + bh / 2, 0), box(bl, bh, .05, M.body, bx, by + bh / 2, -bw / 2));
  const side = box(bl, bh, .05, M.body, bx, by + bh / 2, bw / 2); car.add(side);
  const cover = new T.Group(); cover.add(box(bl + .12, .09, bw + .12, M.canvas, bx, by + bh + .05, 0), box(bl + .16, .16, .03, M.canvas, bx, by + bh - .04, bw / 2 + .06), box(bl + .16, .16, .03, M.canvas, bx, by + bh - .04, -bw / 2 - .06)); car.add(cover);
  [.74, -.74].forEach(z => { const f = new T.Mesh(new T.TorusGeometry(.56, .03, 6, 20, Math.PI), M.frame); f.position.set(1.25, .5, z); car.add(f); });
  [.86, -.86].forEach(z => car.add(box(1.75, .05, .26, M.frame, -.3, .5, z)));          /* running boards */
  /* packing cases and the folded table, inside the box body */
  const load = new T.Group();
  load.add(box(.7, .5, .55, M.wood, bx - .55, by + .29, -.34), box(.62, .44, .5, M.wood, bx + .25, by + .26, -.38), box(.5, .62, .46, M.woodD, bx + .68, by + .35, .36), box(.9, .07, .5, M.floor, bx - .35, by + .09, .34), box(.9, .07, .5, M.floor, bx - .35, by + .17, .34));
  [[bx - .55, -.34, .7, .55, .56], [bx + .25, -.38, .62, .5, .5]].forEach(([x, z, w, d, y]) => { load.add(box(w + .02, .03, .04, M.woodD, x, by + y, z + d / 2 - .06), box(w + .02, .03, .04, M.woodD, x, by + y, z - d / 2 + .06)); });
  car.add(load);
  /* the dynamo on the near running board, and the belt that links it to the engine */
  const dyn = new T.Group(); dyn.position.set(-1.02, .7, .86);
  const dbody = cyl(.15, .15, .34, M.dark, 0, 0, 0, 16); dbody.rotation.z = Math.PI / 2; dyn.add(dbody, box(.3, .05, .26, M.frame, 0, -.16, 0));
  const pulley = cyl(.09, .09, .05, M.brassy, -.22, 0, 0, 14); pulley.rotation.z = Math.PI / 2; dyn.add(pulley);
  const mark = box(.052, .03, .15, M.frame, -.22, 0, 0); dyn.add(mark); car.add(dyn);
  const engPulley = cyl(.11, .11, .05, M.brassy, -1.24, .8, .44, 14); engPulley.rotation.z = Math.PI / 2; car.add(engPulley);
  const beltM = mat('#5b3f27', .9), belt = new T.Group();
  { const a = new T.Vector3(-1.24, .8, .44), b = new T.Vector3(-1.24, .7, .86), d = b.clone().sub(a), len = d.length();
    [.1, -.1].forEach(o => { const s = box(.035, .012, len, beltM, 0, 0, 0); s.position.copy(a).add(b).multiplyScalar(.5); s.position.y += o; s.rotation.x = Math.atan2(-d.y, d.z); belt.add(s); }); }
  belt.visible = false; car.add(belt);

  /* ---------- the room where the set is unpacked ---------- */
  const room = new T.Group(); S.add(room);
  const RX = 3.6;                                   /* centre of the room floor */
  room.add(box(5.2, .06, 4.4, M.floor, RX, .03, 0), box(5.2, 2.5, .08, M.wall, RX, 1.25, -2.2), box(.08, 2.5, 2.2, M.wall, RX + 2.6, 1.25, -1.1));
  room.add(box(1.1, 1.3, .03, M.curtain, RX - 1.2, 1.5, -2.14), box(1.3, .05, .06, M.woodD, RX - 1.2, 2.18, -2.12));   /* a window with a black curtain */
  const TB = { x: RX - .1, y: .8, z: .35 };         /* table top centre */
  room.add(box(1.9, .045, .78, M.floor, TB.x, TB.y, TB.z));
  [[-.88, -.33], [.88, -.33], [-.88, .33], [.88, .33]].forEach(([x, z]) => room.add(box(.06, TB.y, .06, M.woodD, TB.x + x, TB.y / 2, TB.z + z)));
  room.add(box(1.8, .04, .04, M.woodD, TB.x, .25, TB.z - .33), box(1.8, .04, .04, M.woodD, TB.x, .25, TB.z + .33));
  /* small table with the boxes that raise the voltage, and the valve */
  const ST = { x: RX + 1.55, z: -1.35 };
  room.add(box(1.1, .04, .6, M.woodD, ST.x, .78, ST.z)); [[-.5, -.25], [.5, -.25], [-.5, .25], [.5, .25]].forEach(([x, z]) => room.add(box(.05, .78, .05, M.woodD, ST.x + x, .39, ST.z + z)));
  const boxA = box(.46, .52, .34, M.dark, ST.x - .25, 1.06, ST.z), boxB = box(.36, .44, .32, M.woodD, ST.x + .28, 1.02, ST.z); room.add(boxA, boxB);
  for (let i = 0; i < 6; i++) room.add(cyl(.018, .018, .02, M.brassy, ST.x - .4 + i * .06, 1.26, ST.z + .175, 8));
  [[-.33, 1.1], [-.17, 1.1]].forEach(([x, y]) => { const d = cyl(.05, .05, .012, M.steel, ST.x + x, y, ST.z + .176, 16); d.rotation.x = Math.PI / 2; room.add(d); });
  const valve = ball(.07, mat('#cfe3da', .1, 0, { transparent: true, opacity: .55 }), ST.x + .28, 1.34, ST.z); room.add(valve, cyl(.015, .015, .12, M.metal, ST.x + .28, 1.26, ST.z, 6));
  room.add(box(.55, .6, .5, M.wood, RX + 2.0, .33, .9), box(.6, .04, .55, M.woodD, RX + 2.0, .65, .9));              /* a packing case on the floor */
  /* the tube stand and the tube */
  const stand = new T.Group(); room.add(stand);
  const SB = { x: TB.x - .45, z: TB.z - .62 };
  stand.add(cyl(.2, .24, .05, M.frame, SB.x, .055, SB.z, 16), cyl(.022, .022, 1.9, M.metal, SB.x, 1.0, SB.z, 10));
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
  const pts = [[CX - 1.02, .7, .98], [CX - 1.0, .12, 1.25], [CX + .8, .04, 1.7], [-.3, .04, 1.5], [1.6, .08, .2], [RX + .6, .08, -1.2], [ST.x - .25, .5, ST.z + .32], [ST.x - .25, .86, ST.z + .19]].map(p => new T.Vector3(p[0], p[1], p[2]));
  const cable = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 60, .022, 6), cableM); S.add(cable);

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
    glow.position.copy(tubePos);
    while (wires.children.length) { const w = wires.children.pop(); w.geometry.dispose(); }
    [[-.39, ST.x - .32], [.35, ST.x + .28]].forEach(([dx, sx], i) => {
      const end = tubePos.clone(); if (k < .5) end.x += dx; else end.y += dx;
      const c = new T.CatmullRomCurve3([new T.Vector3(sx, i ? 1.4 : 1.33, ST.z), new T.Vector3((sx + end.x) / 2, 2.05, (ST.z + end.z) / 2), end]);
      wires.add(new T.Mesh(new T.TubeGeometry(c, 16, .007, 5), wireM));
    });
    state.need = true;
  }
  function size() {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); state.need = true;
  }
  const A = {
    car: { engine: new T.Vector3(CX - 1.35, 1.5, 0), dynamo: new T.Vector3(CX - 1.02, .95, .86), cases: new T.Vector3(CX + 1.1, 2.25, 0), roof: null, cable: new T.Vector3(CX + 1.9, .25, 1.6) },
    run: { dynamo: new T.Vector3(CX - 1.02, .95, .86), cable: new T.Vector3(-.3, .25, 1.5), tube: null, block: null },
    room: { tube: null, stand: new T.Vector3(SB.x, 2.05, SB.z), boxes: new T.Vector3(ST.x, 1.55, ST.z), table: new T.Vector3(TB.x + .8, TB.y + .08, TB.z + .3), block: null, plate: null, cable: new T.Vector3(1.6, .3, .2) }
  };
  const tmp = new T.Vector3();
  function labels() {
    if (!labEl) return; const w = cv.clientWidth, h = cv.clientHeight, set = state.view === 'car' ? A.car : state.view === 'run' ? A.run : A.room;
    A.room.tube = A.run.tube = tubePos.clone().add(new T.Vector3(0, .2, 0)); A.run.block = new T.Vector3(BK.x + .3, BK.y + .1, BK.z + .3); A.room.block = null; A.room.plate = state.view === 'find' ? platePos.clone().add(new T.Vector3(.1, .28 * state.tm + .04, .2)) : null;
    A.car.cases = state.open ? new T.Vector3(CX + 1.1, 1.75, .1) : null; A.car.roof = state.open ? null : new T.Vector3(CX + 1, 2.2, 0);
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
    const ok = state.open ? 1 : 0; if (Math.abs(ok - state.openK) > .002) { state.openK += (ok - state.openK) * Math.min(1, dt * 6); busy = true; }
    side.position.y = by + bh / 2 + state.openK * 2.1; cover.position.y = state.openK * 1.5; side.visible = cover.visible = state.openK < .97;
    if (Math.abs(state.tmT - state.tm) > .002) { state.tm += (state.tmT - state.tm) * Math.min(1, dt * 6); place(); busy = true; } else if (state.tm !== state.tmT) { state.tm = state.tmT; place(); }
    const pkT = state.step >= 4 ? 1 : 0; if (state.view === 'run' && Math.abs(pkT - (state.pk || 0)) > .002) { state.pk = (state.pk || 0) + (pkT - (state.pk || 0)) * Math.min(1, dt * 5); place(); busy = true; }
    const anim = state.view === 'run' && state.step >= 1;
    if (anim) {
      hood.position.y = Math.sin(t * 46) * .004; hood.position.z = Math.cos(t * 39) * .003; crank.rotation.x = 0;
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
    R.render(S, cam); labels();
  }
  function still() { hood.position.set(0, 0, 0); belt.visible = state.step >= 2 && state.view === 'run'; cableM.emissiveIntensity = 0; if (state.flash <= 0) { glassM.emissiveIntensity = 0; glow.intensity = 0; } }
  function aimBeam() {
    const mid = tubePos.clone().add(platePos).multiplyScalar(.5), len = tubePos.distanceTo(platePos); beam.scale.set(1, len, 1); beam.position.copy(mid);
    beam.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), tubePos.clone().sub(platePos).normalize());
  }
  const VW = { car: [CX - .1, 1.05, 0, -.45, .27, 8.6], run: [.35, .9, .2, -.06, .24, 15.2], find: [TB.x, TB.y + .25, TB.z, .5, .42, 3.5] };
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
  place(); api.view('car', true); return api;
}
