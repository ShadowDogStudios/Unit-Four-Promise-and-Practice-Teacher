/* The War in a Backyard Tank: the code-built yard. (c) 2026 ShadowDog Digital Studios. All Rights Reserved.
   Reconstruction, not a photograph. Units are feet. Built only when a 3D station opens.
   From the sources: a shallow tank (18 x 24 or 18 x 14 feet), a painted backdrop of the Cuban coast, sheet-metal
   ships 3.5 to 5.5 feet long, smoke, a switch board and a large fan off camera. Everything else here is a guess. */
import * as T from '../full-kit/three-bundle.js';

const mat = (c, r = .9, m = 0) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
const M = {
  grass: mat('#7f9363', 1), wood: mat('#8a6a45', .95), woodD: mat('#5f4830', .95), metal: mat('#9aa3a3', .55, .35),
  metalD: mat('#6f7878', .6, .35), deck: mat('#b9b7a6', .8, .1), black: mat('#1c1f1e', .7, .1), brass: mat('#b08a3c', .4, .7),
  red: mat('#a33a2a', .8), white: mat('#ecebe4', .9), post: mat('#e9e4d2', .9), band: mat('#b1442f', .9)
};
function box(w, h, d, m, x, y, z) { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); return o; }
function cyl(r1, r2, h, m, x, y, z, seg = 14) { const o = new T.Mesh(new T.CylinderGeometry(r1, r2, h, seg), m); o.position.set(x, y, z); return o; }

function backdropTex() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 300; const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 300); sky.addColorStop(0, '#b9cdd0'); sky.addColorStop(.7, '#e6e2cf'); sky.addColorStop(1, '#d9d2b8');
  g.fillStyle = sky; g.fillRect(0, 0, 1024, 300);
  g.fillStyle = '#dfe6e2'; [[150, 60, 90], [520, 45, 120], [840, 75, 80]].forEach(([x, y, w]) => { g.beginPath(); g.ellipse(x, y, w, 14, 0, 0, 7); g.fill(); });
  const hill = (col, base, amp, f, ph) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, 300); for (let x = 0; x <= 1024; x += 8) g.lineTo(x, base - amp * (Math.sin(x * f + ph) * .6 + Math.sin(x * f * 2.3 + ph * 2) * .4)); g.lineTo(1024, 300); g.fill(); };
  hill('#8fa39a', 190, 46, .011, 1); hill('#6f8a72', 222, 30, .017, 2.4); hill('#587459', 252, 16, .03, .6);
  g.fillStyle = '#cfc6a6'; g.fillRect(0, 276, 1024, 8);                                    /* beach */
  g.fillStyle = '#b9ad8c'; g.fillRect(610, 232, 120, 30); g.fillRect(650, 216, 40, 18);    /* a fort on the shore */
  g.fillStyle = '#2f6f66'; g.fillRect(0, 284, 1024, 16);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
function smokeTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 2, 32, 32, 30); r.addColorStop(0, 'rgba(250,250,246,.9)'); r.addColorStop(.6, 'rgba(225,225,218,.45)'); r.addColorStop(1, 'rgba(220,220,214,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c);
}
function ship(len, funnels) {
  const g = new T.Group(), b = len / 6.5, s = new T.Shape(), h = len / 2;
  s.moveTo(h, 0); s.quadraticCurveTo(h * .55, b / 2, h * .1, b / 2); s.lineTo(-h * .8, b / 2); s.quadraticCurveTo(-h, b / 2, -h, 0);
  s.quadraticCurveTo(-h, -b / 2, -h * .8, -b / 2); s.lineTo(h * .1, -b / 2); s.quadraticCurveTo(h * .55, -b / 2, h, 0);
  const hull = new T.Mesh(new T.ExtrudeGeometry(s, { depth: len * .075, bevelEnabled: false, curveSegments: 8 }), M.metal);
  hull.rotation.x = -Math.PI / 2; g.add(hull);
  const top = len * .075;
  g.add(box(len * .42, len * .05, b * .62, M.deck, 0, top + len * .025, 0));
  g.add(box(len * .1, len * .05, b * .4, M.deck, len * .16, top + len * .075, 0));
  const fx = funnels === 3 ? [-.1, 0, .1] : [-.06, .06]; g.userData.funnels = [];
  fx.forEach(f => { g.add(cyl(len * .022, len * .026, len * .13, M.metalD, len * f, top + len * .1, 0)); g.userData.funnels.push(new T.Vector3(len * f, top + len * .18, 0)); });
  [-.3, .3].forEach(f => { g.add(cyl(len * .045, len * .045, len * .03, M.metalD, len * f, top + len * .015, 0)); const gun = cyl(len * .008, len * .008, len * .11, M.black, len * (f + Math.sign(f) * .07), top + len * .022, 0, 6); gun.rotation.z = Math.PI / 2; g.add(gun); });
  [-.22, .23].forEach(f => g.add(cyl(len * .005, len * .007, len * .3, M.black, len * f, top + len * .17, 0, 6)));
  const flag = box(len * .07, len * .04, .01, M.red, -len * .22 - len * .037, top + len * .3, 0); g.add(flag);
  return g;
}
function person() {      /* a plain 5 ft 8 in standing figure, for scale only */
  const g = new T.Group(), m = mat('#3b4a55', 1);
  g.add(cyl(.3, .34, 2.9, m, 0, 1.45, 0, 10)); g.add(cyl(.42, .3, 1.8, m, 0, 3.8, 0, 10)); const hd = new T.Mesh(new T.SphereGeometry(.36, 12, 10), mat('#c9b8a0', 1)); hd.position.set(0, 5.2, 0); g.add(hd); return g;
}

export function create(cv, labEl, L) {
  const R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: false, powerPreference: 'low-power' });
  R.setClearColor('#cfdcdc'); R.toneMapping = 0;
  const S = new T.Scene(); S.fog = new T.Fog('#cfdcdc', 70, 150);
  S.add(new T.HemisphereLight('#ffffff', '#7c8a68', 2.0)); const sun = new T.DirectionalLight('#fff3dc', 1.9); sun.position.set(-14, 22, 16); S.add(sun);
  const orbit = new T.PerspectiveCamera(34, 1, .5, 300), lens = new T.PerspectiveCamera(24, 4 / 3, .3, 300);
  const ground = new T.Mesh(new T.PlaneGeometry(260, 260), M.grass); ground.rotation.x = -Math.PI / 2; S.add(ground);

  let W = 24, D = 18, yard = null, water = null, ships = [], camRig = null, anchors = {}, wbase = null;
  const state = { mode: 'orbit', pos: 0, t: .3, smoke: 0, fan: false, az: -.5, el: .36, dist: 43, taz: -.5, tel: .36, tdist: 43, run: false, need: true, take: null };
  const stex = smokeTex(), puffs = [];
  for (let i = 0; i < 54; i++) { const sp = new T.Sprite(new T.SpriteMaterial({ map: stex, transparent: true, depthWrite: false, opacity: 0 })); sp.visible = false; sp.userData = { life: 0 }; S.add(sp); puffs.push(sp); }
  const btex = backdropTex();

  function build() {
    if (yard) { S.remove(yard); yard.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
    yard = new T.Group(); S.add(yard); ships = []; anchors = {};
    const hw = W / 2, hd = D / 2, wh = 1.1, th = .3;
    yard.add(box(W + th * 2, wh, th, M.wood, 0, wh / 2, hd + th / 2), box(W + th * 2, wh, th, M.wood, 0, wh / 2, -hd - th / 2), box(th, wh, D, M.wood, -hw - th / 2, wh / 2, 0), box(th, wh, D, M.wood, hw + th / 2, wh / 2, 0));
    yard.add(box(W, .1, D, M.woodD, 0, .05, 0));
    water = new T.Mesh(new T.PlaneGeometry(W, D, 28, 20), new T.MeshStandardMaterial({ color: '#2f7068', roughness: .28, metalness: .15, transparent: true, opacity: .93 }));
    water.rotation.x = -Math.PI / 2; water.position.y = .85; yard.add(water); wbase = water.geometry.attributes.position.array.slice();
    /* painted backdrop on a frame along the back wall */
    const bh = 7.5, bd = new T.Mesh(new T.PlaneGeometry(W + 3, bh), new T.MeshStandardMaterial({ map: btex, roughness: 1, side: T.DoubleSide }));
    bd.position.set(0, .6 + bh / 2, -hd - th - .15); yard.add(bd);
    yard.add(box(W + 3.2, bh + .2, .12, M.woodD, 0, .6 + bh / 2, -hd - th - .26));
    [-hw - 1.2, 0, hw + 1.2].forEach(x => { const p = box(.3, bh + 1, .3, M.woodD, x, (bh + 1) / 2, -hd - th - 1.4); p.rotation.x = -.16; yard.add(p); });
    /* board fence and a hint of the yard */
    for (let x = -42; x <= 42; x += 1.5) yard.add(box(1.3, 6, .15, M.wood, x, 3, -hd - 13));
    yard.add(box(86, .3, .3, M.woodD, 0, 4.6, -hd - 12.8));
    /* ships: three sizes inside the 3.5 to 5.5 ft range the museum gives */
    [[5.5, 2, -hd * .12], [4.5, 2, -hd * .42], [3.5, 3, -hd * .62]].forEach(([len, f, z], i) => { const s = ship(len, f); s.position.set(0, .82, z); s.userData.len = len; s.userData.x0 = [-hw * .55, hw * .3, -hw * .05][i]; s.rotation.y = i === 1 ? Math.PI : 0; yard.add(s); ships.push(s); });
    /* switch board on a small table, off to the left */
    const sb = new T.Group(); sb.add(box(2.4, .12, 1.4, M.wood, 0, 2.6, 0)); [[-1, -.55], [1, -.55], [-1, .55], [1, .55]].forEach(([x, z]) => sb.add(box(.14, 2.6, .14, M.woodD, x, 1.3, z)));
    const face = box(2.2, 1.5, .1, M.black, 0, 3.45, -.4); face.rotation.x = -.3; sb.add(face);
    for (let i = 0; i < 8; i++) { const k = cyl(.07, .07, .18, M.brass, -.8 + (i % 4) * .53, 3.2 + Math.floor(i / 4) * .55, -.28 - Math.floor(i / 4) * .17, 8); k.rotation.x = Math.PI / 2 - .3; sb.add(k); }
    sb.position.set(-hw - 5, 0, hd - 2); sb.rotation.y = .6; yard.add(sb);
    /* large fan on a stand, off to the right */
    const fan = new T.Group(); fan.add(cyl(.12, .12, 3.4, M.black, 0, 1.7, 0, 8), cyl(.9, 1, .15, M.black, 0, .08, 0, 12));
    const ring = new T.Mesh(new T.TorusGeometry(1.5, .07, 8, 28), M.black); ring.position.y = 3.9; fan.add(ring);
    const hub = new T.Group(); hub.position.y = 3.9; for (let i = 0; i < 4; i++) { const b = box(1.3, .5, .05, M.brass, .7, 0, 0); const h = new T.Group(); h.rotation.z = i * Math.PI / 2; h.add(b); hub.add(h); } fan.add(hub); fan.userData.hub = hub;
    fan.position.set(hw + 4.5, 0, hd * .1); fan.rotation.y = -Math.PI / 2 + .25; yard.add(fan); yard.userData.fan = fan;
    /* a 6-foot pole with one-foot bands, and a plain figure, for scale */
    const pole = new T.Group(); for (let i = 0; i < 6; i++) pole.add(cyl(.09, .09, 1, i % 2 ? M.post : M.band, 0, i + .5, 0, 8)); pole.position.set(-hw - 1.6, 0, hd + 1.2); yard.add(pole);
    /* the film camera on a tripod */
    camRig = new T.Group(); const body = new T.Group(); body.add(box(.75, .8, 1.05, M.wood, 0, 0, 0), cyl(.16, .16, .35, M.brass, 0, 0, -.68, 12)); body.children[1].rotation.x = Math.PI / 2;
    const crank = cyl(.03, .03, .4, M.brass, .5, 0, .1, 6); crank.rotation.z = Math.PI / 2; body.add(crank); camRig.add(body); camRig.userData.body = body;
    const legs = new T.Group(); camRig.add(legs); camRig.userData.legs = legs; yard.add(camRig);
    const fig = person(); yard.add(fig); camRig.userData.fig = fig;
    anchors = { tank: new T.Vector3(hw * .55, 1.2, hd), back: new T.Vector3(hw * .4, 7.4, -hd - .4), ship: new T.Vector3(ships[0].userData.x0, 2.1, ships[0].position.z), cam: null, board: new T.Vector3(-hw - 5, 4.6, hd - 2), fan: new T.Vector3(hw + 4.5, 5.7, hd * .1), pole: new T.Vector3(-hw - 1.6, 6.3, hd + 1.2) };
    placeCam(); placeShips(); state.need = true;
  }
  /* three camera spots: 0 low and close, 1 high on a stand, 2 off to one side */
  function spot() {
    const hw = W / 2, hd = D / 2;
    return [{ p: [-hw * .12, 1.75, hd + 2.6], look: [-hw * .1, 1.55, -hd] }, { p: [0, 8.6, hd + 9], look: [0, .8, -hd * .2] }, { p: [hw + 5.5, 2.4, hd + 3.4], look: [-hw * .5, 2.4, -hd * .7] }][state.pos];
  }
  function placeCam() {
    const s = spot(), b = camRig.userData.body, legs = camRig.userData.legs;
    b.position.set(s.p[0], s.p[1], s.p[2]); b.lookAt(s.look[0], s.look[1], s.look[2]); b.rotateY(Math.PI);
    while (legs.children.length) legs.remove(legs.children[0]);
    const y = s.p[1] - .4;
    [[0, -1], [.87, .5], [-.87, .5]].forEach(([dx, dz]) => { const sp = Math.max(.6, y * .32), len = Math.hypot(y, sp), leg = cyl(.05, .05, len, M.woodD, s.p[0] + dx * sp / 2, y / 2, s.p[2] + dz * sp / 2, 6); leg.rotation.z = -Math.atan2(dx * sp, y); leg.rotation.x = Math.atan2(dz * sp, y); legs.add(leg); });
    if (state.pos === 1) legs.add(box(2.2, .15, 2.2, M.wood, s.p[0], y - 2.2, s.p[2] + 1.4), box(.2, y - 2.2, .2, M.woodD, s.p[0] - 1, (y - 2.2) / 2, s.p[2] + .4), box(.2, y - 2.2, .2, M.woodD, s.p[0] + 1, (y - 2.2) / 2, s.p[2] + .4), box(.2, y - 2.2, .2, M.woodD, s.p[0] - 1, (y - 2.2) / 2, s.p[2] + 2.4), box(.2, y - 2.2, .2, M.woodD, s.p[0] + 1, (y - 2.2) / 2, s.p[2] + 2.4));
    const f = camRig.userData.fig; f.position.set(s.p[0] + 1.7, state.pos === 1 ? y - 2.1 : 0, s.p[2] + 2.2); f.visible = true;
    lens.position.set(s.p[0], s.p[1], s.p[2]); lens.fov = state.pos === 1 ? 46 : state.pos === 2 ? 40 : 30; lens.lookAt(s.look[0], s.look[1], s.look[2]); lens.updateProjectionMatrix();
    anchors.cam = new T.Vector3(s.p[0], s.p[1] + 1.1, s.p[2]); state.need = true;
  }
  function placeShips() {
    const hw = W / 2;
    ships.forEach((s, i) => { const span = hw * .5; s.position.x = i === 0 ? -hw * .7 + state.t * (W * .7 - s.userData.len * .2) : s.userData.x0 + (i === 1 ? -1 : 1) * (state.t - .3) * span * .5; s.position.x = Math.max(-hw + s.userData.len / 2 + .2, Math.min(hw - s.userData.len / 2 - .2, s.position.x)); });
    if (anchors.ship) anchors.ship.x = ships[0].position.x; state.need = true;
  }
  const tmp = new T.Vector3();
  function emit(now) {
    ships.forEach(s => s.userData.funnels.forEach(f => {
      if (Math.random() > .5) return; const p = puffs.find(q => q.userData.life <= 0); if (!p) return;
      tmp.copy(f); s.localToWorld(tmp); p.position.copy(tmp); p.userData = { life: 1, vx: (Math.random() - .3) * .5 + (state.fan ? -.9 : 0), vy: .9 + Math.random() * .5, k: s.userData.len / 5 }; p.visible = true; p.scale.setScalar(.35 * p.userData.k);
    }));
  }
  function size() {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); R.setSize(w, h, false); orbit.aspect = w / h; orbit.updateProjectionMatrix(); lens.aspect = w / h; lens.updateProjectionMatrix(); state.need = true;
  }
  function labels() {
    if (!labEl) return; const show = state.mode === 'orbit'; labEl.hidden = !show; if (!show) return;
    const w = cv.clientWidth, h = cv.clientHeight;
    Object.keys(anchors).forEach(k => {
      let el = labEl.querySelector('[data-k="' + k + '"]'); if (!el) { el = document.createElement('span'); el.dataset.k = k; el.textContent = L[k]; labEl.appendChild(el); }
      if (!anchors[k]) { el.hidden = true; return; } tmp.copy(anchors[k]).project(orbit);
      const x = (tmp.x + 1) / 2 * w, y = (1 - tmp.y) / 2 * h; el.hidden = tmp.z > 1 || x < 56 || x > w - 56 || y < 12 || y > h - 12; el.style.transform = 'translate(-50%,-100%) translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
    });
  }
  let last = 0, wt = 0, raf = 0;
  function frame(now) {
    if (!state.run) { raf = 0; return; } raf = requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; let busy = false;
    if (Math.abs(state.taz - state.az) + Math.abs(state.tel - state.el) + Math.abs(state.tdist - state.dist) / 40 > .002) { const k = Math.min(1, dt * 9); state.az += (state.taz - state.az) * k; state.el += (state.tel - state.el) * k; state.dist += (state.tdist - state.dist) * k; busy = true; }
    if (state.take) { const tk = state.take; tk.e += dt; const p = Math.min(1, tk.e / tk.dur); state.t = tk.from + (tk.to - tk.from) * p; placeShips(); if (tk.onTick) tk.onTick(p); busy = true; if (p >= 1) { const done = tk.onDone; state.take = null; if (done) setTimeout(done, 0); } }
    if (state.smoke > 0) { state.smoke -= dt; emit(now); busy = true; }
    let live = false; puffs.forEach(p => { const u = p.userData; if (u.life <= 0) return; u.life -= dt * .42; if (u.life <= 0) { p.visible = false; p.material.opacity = 0; return; } live = true; p.position.x += u.vx * dt; p.position.y += u.vy * dt; const a = 1 - u.life; p.scale.setScalar((.35 + a * 1.5) * u.k); p.material.opacity = Math.min(.8, u.life * 1.2); }); if (live) busy = true;
    if (state.fan || state.take) { wt += dt; const a = water.geometry.attributes.position, amp = state.fan ? .07 : .035; for (let i = 0; i < a.count; i++) { const x = wbase[i * 3], y = wbase[i * 3 + 1]; a.array[i * 3 + 2] = Math.sin(x * 1.3 + wt * 3.1) * amp + Math.sin(y * 1.7 - wt * 2.3) * amp * .7; } a.needsUpdate = true; water.geometry.computeVertexNormals(); ships.forEach((s, i) => { s.rotation.z = Math.sin(wt * 2 + i) * (state.fan ? .03 : .012); }); const hub = yard.userData.fan.userData.hub; if (state.fan) hub.rotation.z += dt * 14; busy = true; }
    if (busy || state.need) { state.need = false; draw(); }
  }
  function draw() {
    const cam = state.mode === 'lens' ? lens : orbit;
    if (state.mode === 'orbit') { const ce = Math.cos(state.el); orbit.position.set(Math.sin(state.az) * ce * state.dist, Math.sin(state.el) * state.dist + 1, Math.cos(state.az) * ce * state.dist); orbit.lookAt(0, 2.2, 0); }
    camRig.userData.body.visible = state.mode === 'orbit'; camRig.userData.legs.visible = state.mode === 'orbit'; camRig.userData.fig.visible = state.mode === 'orbit';
    R.render(S, cam); labels();
  }
  const ro = new ResizeObserver(size); ro.observe(cv);
  /* drag or arrow keys to turn the yard */
  let px = null, py = null;
  cv.addEventListener('pointerdown', e => { if (state.mode !== 'orbit') return; px = e.clientX; py = e.clientY; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener('pointermove', e => { if (px == null) return; api.turn((px - e.clientX) * .008, (e.clientY - py) * .004); px = e.clientX; py = e.clientY; });
  ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, () => { px = null; }));
  cv.addEventListener('keydown', e => { const k = e.key; if (state.mode !== 'orbit') return; if (k === 'ArrowLeft') api.turn(-.25, 0); else if (k === 'ArrowRight') api.turn(.25, 0); else if (k === 'ArrowUp') api.turn(0, .1); else if (k === 'ArrowDown') api.turn(0, -.1); else if (k === '+' || k === '=') api.zoom(-6); else if (k === '-') api.zoom(6); else return; e.preventDefault(); });

  const api = {
    start() { if (state.run) return; state.run = true; state.need = true; size(); last = performance.now(); raf = requestAnimationFrame(frame); },
    stop() { state.run = false; state.smoke = 0; state.fan = false; if (state.take) state.take = null; },
    turn(a, e) { state.taz = Math.max(-1.9, Math.min(1.9, state.taz + a)); state.tel = Math.max(.12, Math.min(1.25, state.tel + (e || 0))); },
    zoom(d) { state.tdist = Math.max(22, Math.min(70, state.tdist + d)); },
    home() { state.taz = -.5; state.tel = .36; state.tdist = W > 20 ? 43 : 36; },
    tankSize(w, d) { W = w; D = d; build(); api.home(); },
    mode(m) { state.mode = m; cv.parentNode.classList.toggle('lens', m === 'lens'); size(); state.need = true; },
    camPos(i) { state.pos = i; placeCam(); },
    shipAt(t) { state.t = Math.max(0, Math.min(1, t)); placeShips(); },
    puff(sec) { state.smoke = Math.max(state.smoke, sec || 2.5); },
    fan(on) { state.fan = !!on; if (!on) { const a = water.geometry.attributes.position; for (let i = 0; i < a.count; i++) a.array[i * 3 + 2] = 0; a.needsUpdate = true; } state.need = true; },
    take(dur, onTick, onDone) { const from = Math.min(state.t, .55); state.take = { e: 0, dur: dur, from: from, to: Math.min(1, from + .45), onTick: onTick, onDone: onDone }; },
    busy() { return !!state.take; },
    snap(w) { draw(); const c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * cv.height / cv.width); const g = c.getContext('2d'); g.filter = 'grayscale(1) contrast(1.25) brightness(1.05)'; g.drawImage(cv, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .7); },
    get t() { return state.t; },
    dispose() { api.stop(); ro.disconnect(); R.dispose(); }
  };
  build(); return api;
}
