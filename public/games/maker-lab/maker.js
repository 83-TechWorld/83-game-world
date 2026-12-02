/* Maker Lab: Best Out of Waste - 3D step-by-step builder. Uses three.js r128 (three.min.js in this folder).
   Each project in projects.js is a list of simple parts. A part appears at step `s`, flies in, glows, and can animate. */
(function () {
'use strict';
const PROJ = window.MAKER_PROJECTS, CATS = window.MAKER_CATS;
const $ = id => document.getElementById(id);
const SAVE = { done: {}, cat: 'all', cls: 'all' };
try { Object.assign(SAVE, JSON.parse(localStorage.getItem('maker_lab_save') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('maker_lab_save', JSON.stringify(SAVE)); const stars = {}; PROJ.forEach((p, i) => { if (SAVE.done[p.id]) stars[i + 1] = 3; }); localStorage.setItem('dg_maker-lab', JSON.stringify({ stars, max: PROJ.length * 3 })); } catch (e) {} };

// ---------------- three.js scene ----------------
const canvas = $('c3d');
let R = null; try { R = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true }); } catch (e) { R = null; }
const NO3D = !R; if (NO3D) { R = { setPixelRatio() {}, setSize() {}, render() {}, shadowMap: {} }; document.body.classList.add('no3d'); }
R.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#dff3ff');
const cam = new THREE.PerspectiveCamera(40, 1, .1, 200);
scene.add(new THREE.HemisphereLight(0xffffff, 0xc8b89a, .75));
const sun = new THREE.DirectionalLight(0xffffff, .85); sun.position.set(4, 9, 6); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 30 }); scene.add(sun);
const fill = new THREE.DirectionalLight(0xfff0dd, .3); fill.position.set(-5, 4, -3); scene.add(fill);
// table
const table = new THREE.Group(); scene.add(table);
const wood = new THREE.MeshStandardMaterial({ color: '#d9a066', roughness: .85 });
const top = new THREE.Mesh(new THREE.BoxGeometry(12, .3, 8), wood); top.position.y = -.15; top.receiveShadow = true; table.add(top);
const mat = new THREE.Mesh(new THREE.BoxGeometry(7, .02, 5), new THREE.MeshStandardMaterial({ color: '#7fd18b', roughness: 1 })); mat.position.y = .01; mat.receiveShadow = true; table.add(mat);
for (let i = -3; i <= 3; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(.02, .021, 5), new THREE.MeshBasicMaterial({ color: '#9fe0aa' })); l.position.set(i, .012, 0); table.add(l); }
const root = new THREE.Group(); scene.add(root);

const D2R = Math.PI / 180;
// ---------------- geometry helpers ----------------
const V2 = (x, y) => new THREE.Vector2(x, y), V3 = a => new THREE.Vector3(a[0], a[1], a[2]);
// a 1.5 L bottle profile, 0..1 in height; cut keeps y between y0 and y1 (fractions)
const BOT = [[0, 0], [.36, 0], [.44, .02], [.45, .05], [.45, .62], [.43, .7], [.33, .8], [.2, .88], [.15, .92], [.15, 1]];
function bottleGeo(h, r, y0, y1) { const pts = []; const at = y => { for (let i = 1; i < BOT.length; i++) if (BOT[i][1] >= y) { const a = BOT[i - 1], b = BOT[i], t = (y - a[1]) / ((b[1] - a[1]) || 1); return a[0] + (b[0] - a[0]) * t; } return BOT[BOT.length - 1][0]; };
  if (y0 <= 0) pts.push(V2(0.0001, 0)); else pts.push(V2(at(y0) / .45 * r, y0 * h));
  for (const [x, y] of BOT) if (y > y0 && y < y1) pts.push(V2(Math.max(.0001, x / .45 * r), y * h));
  pts.push(V2(at(y1) / .45 * r, y1 * h)); return new THREE.LatheGeometry(pts, 40); }
function labelTex(text, bg, fg) { const c = document.createElement('canvas'), x = c.getContext('2d'); const fs = 44; x.font = `800 ${fs}px system-ui,sans-serif`; const w = Math.ceil(x.measureText(text).width) + 40; c.width = w; c.height = 72;
  x.font = `800 ${fs}px system-ui,sans-serif`; x.fillStyle = bg || '#ffffff'; const r = 30; x.beginPath(); x.moveTo(r, 4); x.arcTo(w - 2, 4, w - 2, 68, r); x.arcTo(w - 2, 68, 2, 68, r); x.arcTo(2, 68, 2, 4, r); x.arcTo(2, 4, w - 2, 4, r); x.fill();
  x.fillStyle = fg || '#27315a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2, 38); const t = new THREE.CanvasTexture(c); return { t, aspect: w / 72 }; }
function makeMesh(sp) {
  const a = sp.a || [], k = sp.k; let g, m, obj;
  const col = sp.c || '#cccccc', op = sp.o == null ? 1 : sp.o;
  const std = () => new THREE.MeshStandardMaterial({ color: col, roughness: sp.rough == null ? .6 : sp.rough, metalness: sp.metal || 0, transparent: op < 1, opacity: op, side: sp.ds || op < 1 ? THREE.DoubleSide : THREE.FrontSide, depthWrite: op >= .9, emissive: sp.glow ? new THREE.Color(sp.glow) : new THREE.Color(0), emissiveIntensity: sp.glow ? 1 : 0 });
  if (k === 'label') { const L = labelTex(sp.text, sp.bg, sp.fg); m = new THREE.SpriteMaterial({ map: L.t, depthTest: false, transparent: true }); obj = new THREE.Sprite(m); const s = sp.size || .32; obj.scale.set(s * L.aspect, s, 1); obj.renderOrder = 10; return obj; }
  if (k === 'box') g = new THREE.BoxGeometry(a[0], a[1], a[2]);
  else if (k === 'cyl') g = new THREE.CylinderGeometry(a[0], a[1] == null ? a[0] : a[1], a[2], sp.seg || 32, 1, !!sp.open);
  else if (k === 'sph') g = new THREE.SphereGeometry(a[0], 24, 16, 0, Math.PI * 2, 0, sp.half ? Math.PI / 2 : Math.PI);
  else if (k === 'cone') g = new THREE.ConeGeometry(a[0], a[1], sp.seg || 28);
  else if (k === 'torus') g = new THREE.TorusGeometry(a[0], a[1], 12, 40, sp.arc ? sp.arc * Math.PI / 180 : Math.PI * 2);
  else if (k === 'plane') g = new THREE.PlaneGeometry(a[0], a[1]);
  else if (k === 'disc') g = new THREE.CircleGeometry(a[0], 40);
  else if (k === 'wedge') { g = new THREE.CircleGeometry(a[0], 20, a[1] * D2R, a[2] * D2R); sp.ds = true; }
  else if (k === 'ring') g = new THREE.RingGeometry(a[0], a[1], 40);
  else if (k === 'bottle') g = bottleGeo(a[0], a[1], a[2] || 0, a[3] == null ? 1 : a[3]);
  else if (k === 'tube') { const pts = a.map(V3); g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.max(16, pts.length * 12), sp.w || .025, 8, false); }
  else if (k === 'prism') { const sh = new THREE.Shape(); sh.moveTo(-a[0] / 2, 0); sh.lineTo(a[0] / 2, 0); sh.lineTo(0, a[1]); sh.lineTo(-a[0] / 2, 0); g = new THREE.ExtrudeGeometry(sh, { depth: a[2], bevelEnabled: false }); g.translate(0, 0, -a[2] / 2); }
  else if (k === 'leaf') { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(a[0] * .6, a[1] * .5, 0, a[1]); sh.quadraticCurveTo(-a[0] * .6, a[1] * .5, 0, 0); g = new THREE.ShapeGeometry(sh); sp.ds = true; }
  else if (k === 'star') { const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? a[0] * .45 : a[0], an = i / 10 * Math.PI * 2 + Math.PI / 2; i ? sh.lineTo(Math.cos(an) * rr, Math.sin(an) * rr) : sh.moveTo(Math.cos(an) * rr, Math.sin(an) * rr); } g = new THREE.ShapeGeometry(sh); sp.ds = true; }
  else g = new THREE.BoxGeometry(.2, .2, .2);
  if (k === 'bottle') m = new THREE.MeshPhysicalMaterial({ color: col === '#cccccc' ? '#cfeeff' : col, roughness: .08, transmission: 0, transparent: true, opacity: op === 1 ? .38 : op, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 });
  else m = std();
  obj = new THREE.Mesh(g, m); obj.castShadow = op > .5 && k !== 'plane'; obj.receiveShadow = true;
  if (k === 'bottle' && sp.cap) { const cap = new THREE.Mesh(new THREE.CylinderGeometry(a[1] * .37, a[1] * .37, a[0] * .06, 24), new THREE.MeshStandardMaterial({ color: sp.cap === true ? '#2f80ed' : sp.cap })); cap.position.y = a[0] * (a[3] == null ? 1 : a[3]) + a[0] * .03; obj.add(cap); }
  if (k === 'bottle') obj.renderOrder = 2;
  return obj;
}

// ---------------- build a project ----------------
let P = null, step = 0, parts = [], groups = {}, stepT0 = 0, drops = [], camGoal = null;
function build(p) {
  while (root.children.length) root.remove(root.children[0]);
  parts = []; groups = {}; drops = [];
  for (const [id, gs] of Object.entries(p.groups || {})) { const g = new THREE.Group(); g.position.copy(V3(gs.p || [0, 0, 0])); if (gs.r) g.rotation.set(gs.r[0] * D2R, gs.r[1] * D2R, gs.r[2] * D2R); g.userData = { sp: gs, base: g.position.clone(), rot: g.rotation.clone() }; groups[id] = g; }
  for (const [id, g] of Object.entries(groups)) { const par = g.userData.sp.g; (par && groups[par] ? groups[par] : root).add(g); }
  for (const sp of p.parts) { const o = makeMesh(sp); const pos = V3(sp.p || [0, 0, 0]); o.position.copy(pos); if (sp.r) o.rotation.set(sp.r[0] * D2R, sp.r[1] * D2R, sp.r[2] * D2R); if (sp.sc) o.scale.set(sp.sc[0], sp.sc[1], sp.sc[2]);
    const parent = sp.g && groups[sp.g] ? groups[sp.g] : root; parent.add(o); o.visible = false;
    parts.push({ sp, o, base: pos.clone(), rot: o.rotation.clone(), sc: o.scale.clone(), s: sp.s == null ? 1 : sp.s, h: sp.h == null ? 1e9 : sp.h }); }
}
function visibleAt(pt, i) { return pt.s <= i && pt.h > i; }
function fitCam(i, snap) { const box = new THREE.Box3(); let any = false;
  for (const pt of parts) if (visibleAt(pt, i) && pt.sp.k !== 'label' && !pt.sp.nofit) { pt.o.updateWorldMatrix(true, false); const b = new THREE.Box3().setFromObject(pt.o); if (pt.sp.f && pt.s === i) b.translate(V3(pt.sp.f).multiplyScalar(-1)); box.union(b); any = true; }
  if (!any) box.set(new THREE.Vector3(-1, 0, -1), new THREE.Vector3(1, 1.5, 1));
  const c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3()), r = Math.max(1.2, s.length() * .62);
  const st = P.steps[i] || {}, view = st.view || P.view || [35, 22];
  camGoal = { target: c, dist: r / Math.tan(cam.fov * D2R / 2) * (st.zoom || P.zoom || 1) * (VW < VH ? 1.35 : 1), yaw: view[0] * D2R, pitch: view[1] * D2R };
  if (snap || !orbit.dist) Object.assign(orbit, { yaw: camGoal.yaw, pitch: camGoal.pitch, dist: camGoal.dist, target: c.clone() }); else { orbit.yaw = orbit.yaw + angleDiff(orbit.yaw, camGoal.yaw) * 0; }
}
const angleDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
function setStep(i, snap) { step = Math.max(0, Math.min(P.steps.length - 1, i)); stepT0 = performance.now() / 1000;
  for (const pt of parts) { const v = visibleAt(pt, step); pt.o.visible = v; pt.o.position.copy(pt.base); pt.o.rotation.copy(pt.rot); pt.o.scale.copy(pt.sc); pt.fly = v && pt.s === step && !snap && pt.sp.f !== 0 ? (pt.sp.f ? V3(pt.sp.f) : new THREE.Vector3(0, 1.6, 0)) : null; pt.isNew = v && pt.s === step && step > 0;
    const m = pt.o.material; if (m && m.emissive) { if (pt.sp.glow) { m.emissive.set(pt.sp.glow); m.emissiveIntensity = 1; } else m.emissiveIntensity = 0; if (pt.sp.k !== 'bottle' && m.opacity != null) m.opacity = pt.sp.o == null ? 1 : pt.sp.o; } }
  for (const g of Object.values(groups)) { g.position.copy(g.userData.base); g.rotation.copy(g.userData.rot); g.scale.set(1, 1, 1); }
  for (const d of drops) root.remove(d.o); drops = [];
  manual = false; fitCam(step, snap); ui(); speakStep(); }

// ---------------- animation ----------------
function animate(o, an, base, rot, t, sc) {
  const sp = an.v || 1;
  if (an.t === 'spin') o.rotation[an.ax || 'y'] = rot[an.ax || 'y'] + t * sp * 3;
  else if (an.t === 'bob') o.position.y = base.y + Math.sin(t * 3 * sp) * (an.amp || .08);
  else if (an.t === 'grow') { const k = Math.min(1, t / (an.dur || 1.6)); const e = 1 - Math.pow(1 - k, 3); if (an.ax) { o.scale[an.ax] = sc[an.ax] * Math.max(.01, e); if (an.ax === 'y' && an.anchor !== false) o.position.y = base.y - (1 - e) * (an.h || 0) / 2; } else o.scale.set(sc.x * Math.max(.01, e), sc.y * Math.max(.01, e), sc.z * Math.max(.01, e)); }
  else if (an.t === 'move') { const per = an.per || 3, k = (t % per) / per, d = an.d; o.position.set(base.x + d[0] * k, base.y + d[1] * k, base.z + d[2] * k); if (an.shrink) { const s = 1 - k * an.shrink; o.scale.set(sc.x * s, sc.y * s, sc.z * s); } }
  else if (an.t === 'slide') { const per = an.per || 2, k = .5 - .5 * Math.cos(t / per * Math.PI * 2), d = an.d; o.position.set(base.x + d[0] * k, base.y + d[1] * k, base.z + d[2] * k); }
  else if (an.t === 'swing') { const per = an.per || 2, k = .5 - .5 * Math.cos(t / per * Math.PI * 2); o.rotation[an.ax || 'x'] = rot[an.ax || 'x'] + (an.deg || 30) * D2R * k; }
  else if (an.t === 'wobble') { const w = Math.sin(t * 40) * (an.amp || .3) * (.6 + .4 * Math.sin(t * 2)); o.scale.set(sc.x, sc.y, sc.z); o.position.z = base.z + w * .03; }
  else if (an.t === 'pulse') { const k = .5 + .5 * Math.sin(t * 4 * sp); if (o.material && o.material.emissive) { o.material.emissive.set(an.c || o.material.color); o.material.emissiveIntensity = .2 + k * .9; } if (an.s) { const s = 1 + k * an.s; o.scale.set(sc.x * s, sc.y * s, sc.z * s); } }
  else if (an.t === 'blink') { const per = an.per || 3, ph = ((t + (an.off || 0) * per / 3) % per) / per; if (o.material && o.material.emissive) { const on = ph < 1 / 3; o.material.emissive.set(an.c || o.material.color); o.material.emissiveIntensity = on ? 1.2 : 0; o.material.opacity = 1; } }
  else if (an.t === 'light') { const per = an.per || 2.6, k = .5 - .5 * Math.cos(t / per * Math.PI * 2), on = k > .78; if (o.material) { if (an.glowOnly) { o.material.opacity = on ? .35 : 0; } else { o.material.emissive.set(an.c || '#ffd23b'); o.material.emissiveIntensity = on ? 1.6 : 0; } } }
  else if (an.t === 'breathe') { const per = an.per || 3, k = .5 - .5 * Math.cos(t / per * Math.PI * 2), m = 1 + k * (an.amt || .4); o.scale.set(sc.x * m, sc.y * m, sc.z * m); }
  else if (an.t === 'rise') { const k = Math.min(1, t / (an.dur || 3)), d = an.d; o.position.set(base.x + d[0] * k, base.y + d[1] * k, base.z + d[2] * k); }
  else if (an.t === 'arc') { const per = an.per || 2.5, k = (t % per) / per, d = an.d; o.position.set(base.x + d[0] * k, base.y + d[1] * k + Math.sin(k * Math.PI) * (an.h || 1.5), base.z + d[2] * k); }
  else if (an.t === 'fly') { const per = an.per || 3, k = (t % per) / per, h = Math.sin(k * Math.PI) * (an.h || 3); o.position.y = base.y + h; o.rotation.z = rot.z + (k > .5 ? Math.PI : 0) * 0; }
}
function spawnDrops(pt, t) { const an = pt.sp.an; const every = an.every || .18; pt.lastDrop = pt.lastDrop || 0; if (t - pt.lastDrop < every) return; pt.lastDrop = t;
  const g = new THREE.SphereGeometry(an.size || .045, 8, 6), m = new THREE.MeshStandardMaterial({ color: an.c || '#4fb3ff', transparent: true, opacity: .9, emissive: new THREE.Color(an.c || '#4fb3ff'), emissiveIntensity: .25 }); const o = new THREE.Mesh(g, m);
  const sp = an.spread || [0, 0, 0], k0 = an.tight ? 0 : 1, from = pt.o.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3((Math.random() - .5) * sp[0] * k0, (Math.random() - .5) * sp[1] * k0, (Math.random() - .5) * sp[2] * k0));
  const path = (an.path || [an.to]).map(V3); if (an.rel) { path.forEach(q => q.add(from)); if (an.ring) { const a = Math.random() * Math.PI * 2; path[path.length - 1].set(from.x + Math.cos(a), from.y - .02, from.z + Math.sin(a)); } } else if (!an.path) path[0].add(new THREE.Vector3((Math.random() - .5) * sp[0], 0, (Math.random() - .5) * sp[2]));
  o.position.copy(from); root.add(o); drops.push({ o, pts: [from, ...path], t: 0, dur: an.dur || 1.1, col2: an.c2 }); }
let last = performance.now() / 1000, manual = false;
const orbit = { yaw: .6, pitch: .4, dist: 0, target: new THREE.Vector3() };
function tick() { requestAnimationFrame(tick); const now = performance.now() / 1000, dt = Math.min(.05, now - last); last = now; if (!P || $('work').hidden) return;
  const t = now - stepT0;
  for (const pt of parts) { if (!pt.o.visible) continue; const o = pt.o;
    if (pt.fly) { const k = Math.min(1, t / .75), e = 1 - Math.pow(1 - k, 3); o.position.copy(pt.base).addScaledVector(pt.fly, 1 - e); if (k >= 1) pt.fly = null; }
    const an = pt.sp.an; if (an && step >= (an.at == null ? pt.s : an.at)) { const at = an.at == null ? pt.s : an.at; const tt = step === at ? t : t + 10;
      if (an.t === 'drops') spawnDrops(pt, now); else if (!pt.fly) animate(o, an, pt.base, pt.rot, an.t === 'grow' ? (step === at ? Math.max(0, t - .2) : 99) : tt, pt.sc); }
    if (pt.isNew && o.material && o.material.emissive && !(an && (an.t === 'pulse' || an.t === 'blink' || an.t === 'light'))) { const k = Math.max(0, 1 - t / 1.8); o.material.emissive.set('#ffe066'); o.material.emissiveIntensity = (pt.sp.glow ? 1 : 0) + k * (.35 + .35 * Math.sin(t * 10)); if (k === 0 && !pt.sp.glow) { o.material.emissiveIntensity = 0; pt.isNew = false; } } }
  for (const g of Object.values(groups)) { const an = g.userData.sp.an; if (an && step >= (an.at == null ? 1 : an.at)) animate(g, an, g.userData.base, g.userData.rot, t, new THREE.Vector3(1, 1, 1)); }
  for (const d of drops) { d.t += dt; const k = Math.min(1, d.t / d.dur), n = d.pts.length - 1, seg = Math.min(n - 1, Math.floor(k * n)), kk = k * n - seg; d.o.position.lerpVectors(d.pts[seg], d.pts[seg + 1], kk); if (d.col2 && k > .5) d.o.material.color.set(d.col2), d.o.material.emissive.set(d.col2); if (k >= 1) { root.remove(d.o); d.dead = 1; } }
  drops = drops.filter(d => !d.dead);
  if (camGoal) { orbit.target.lerp(camGoal.target, .08); orbit.dist += (camGoal.dist * zoomK - orbit.dist) * .08; if (!manual) { orbit.yaw += angleDiff(orbit.yaw, camGoal.yaw + Math.sin(now * .25) * .25) * .03; orbit.pitch += (camGoal.pitch - orbit.pitch) * .05; } }
  const cp = Math.cos(orbit.pitch); cam.position.set(orbit.target.x + Math.sin(orbit.yaw) * cp * orbit.dist, orbit.target.y + Math.sin(orbit.pitch) * orbit.dist, orbit.target.z + Math.cos(orbit.yaw) * cp * orbit.dist); cam.lookAt(orbit.target);
  R.render(scene, cam); }

// drag to turn, wheel or pinch to zoom
let zoomK = 1; const ptrs = new Map(); let pinch0 = 0;
canvas.addEventListener('pointerdown', e => { ptrs.set(e.pointerId, [e.clientX, e.clientY]); canvas.setPointerCapture(e.pointerId); manual = true; $('hint').classList.add('gone'); });
canvas.addEventListener('pointermove', e => { if (!ptrs.has(e.pointerId)) return; const [x, y] = ptrs.get(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch0) zoomK = Math.max(.45, Math.min(2.2, zoomK * pinch0 / d)); pinch0 = d; return; }
  orbit.yaw -= (e.clientX - x) * .008; orbit.pitch = Math.max(-.05, Math.min(1.35, orbit.pitch + (e.clientY - y) * .006)); });
const up = e => { ptrs.delete(e.pointerId); pinch0 = 0; }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
canvas.addEventListener('wheel', e => { e.preventDefault(); zoomK = Math.max(.45, Math.min(2.2, zoomK * (1 + Math.sign(e.deltaY) * .1))); }, { passive: false });

let VW = 1, VH = 1;
function resize() { const box = $('view').getBoundingClientRect(); VW = Math.max(1, box.width); VH = Math.max(1, box.height); R.setSize(VW, VH, false); cam.aspect = VW / VH; cam.updateProjectionMatrix(); if (P) fitCam(step, false); }
addEventListener('resize', resize);
requestAnimationFrame(tick);

// ---------------- sound ----------------
let AC = null; const audio = () => { if (!AC) try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} if (AC && AC.state === 'suspended') AC.resume(); };
function tone(f, d, v, delay) { if (!AC) return; try { const t = AC.currentTime + (delay || 0), o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; g.gain.setValueAtTime(v || .06, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .02); } catch (e) {} }
const ding = () => { audio(); tone(880, .15); tone(1320, .2, .05, .08); }, fanfare = () => { audio(); [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, .25, .07, i * .1)); };

// ---------------- recorded voice (Kokoro clips in /voice/c, listed in /voice/maker-lab.json; see scripts/voice-harvest.mjs) ----------------
const voiceKey = t => String(t).toLowerCase().replace(/[^a-z0-9']+/g, ' ').split(' ').map(w => w.replace(/^'+|'+$/g, '')).filter(Boolean).join(' ');
function voiceId(k) { let h = 0x811c9dc5; for (let i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); }
let VMAN = null, curAudio = null, vq = [], vtok = 0;
try { fetch('/voice/maker-lab.json').then(r => r.ok ? r.json() : null).then(a => { if (Array.isArray(a)) VMAN = new Set(a); }).catch(() => {}); } catch (e) {}
const speaking = on => { const b = $('voiceB'); if (b) b.classList.toggle('talk', !!on); };
function stopVoice() { vq = []; vtok++; if (curAudio) { try { curAudio.pause(); } catch (e) {} curAudio = null; } try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} speaking(false); }
function sayLines(lines) { stopVoice(); if (SAVE.voice === false) return; vq = lines.filter(Boolean); nextLine(vtok); }
function nextLine(tok) { if (tok !== vtok) return; const t = vq.shift(); if (!t) { speaking(false); return; } const k = voiceKey(t); speaking(true);
  const tts = () => { try { const u = new SpeechSynthesisUtterance(t); u.lang = 'en-IN'; u.rate = .95; u.onend = () => nextLine(tok); u.onerror = () => nextLine(tok); speechSynthesis.speak(u); } catch (e) { nextLine(tok); } };
  if (VMAN && VMAN.has(k)) { const a = new Audio('/voice/c/' + voiceId(k) + '.mp3'); curAudio = a; a.onended = () => nextLine(tok); a.onerror = () => { if (tok === vtok) tts(); }; a.play().catch(() => speaking(false)); } else tts(); }
function speakStep() { if (!P) return; const s = P.steps[step], last = step === P.steps.length - 1; sayLines([step === 0 ? P.title : '', s.t, last ? 'Why it works. ' + P.why : '']); }

// ---------------- UI ----------------
function ui() { const s = P.steps[step], n = P.steps.length;
  $('stepNo').textContent = step === 0 ? 'Get ready' : step === n - 1 ? 'Try it!' : 'Step ' + step + ' of ' + (n - 2);
  $('stepText').textContent = s.t; $('adult').hidden = !s.adult; $('tip').hidden = !s.tip; $('tip').textContent = s.tip ? '💡 ' + s.tip : '';
  $('dots').innerHTML = P.steps.map((_, i) => `<i class="${i === step ? 'on' : i < step ? 'done' : ''}"></i>`).join('');
  $('prev').disabled = step === 0; $('next').textContent = step === n - 1 ? '🎉 I made it!' : step === 0 ? 'Start building ▶' : 'Next step ▶';
  $('need').hidden = step !== 0; $('extra').hidden = step !== n - 1;
  if (step === 0) $('need').innerHTML = '<b>You need:</b><ul>' + P.need.map(([e, t]) => `<li><span>${e}</span>${t}</li>`).join('') + '</ul>' + (P.safety ? `<p class="safe">👩‍🏫 ${P.safety}</p>` : '');
  if (step === n - 1) $('extra').innerHTML = `<div class="why"><b>🔬 Why it works</b><p>${P.why}</p></div><div class="uniq"><b>✨ Make it your own</b><ul>${P.unique.map(u => `<li>${u}</li>`).join('')}</ul></div><div class="show"><b>🎤 Show it at school</b><p>${P.show}</p></div>`;
  $('panel').scrollTop = 0; }
function openProject(id, stepI) { audio(); P = PROJ.find(p => p.id === id); if (!P) return; $('gallery').hidden = true; $('work').hidden = false; document.body.classList.add('working');
  $('ptitle').innerHTML = `<span>${P.emoji}</span> ${P.title}`; $('pmeta').textContent = `${CATS[P.cat].name} · ${P.cls} · about ${P.time}`;
  build(P); zoomK = 1; resize(); setStep(stepI || 0, true); $('hint').classList.remove('gone'); window.GNav && GNav.enter(() => showGallery());
  try { history.replaceState(history.state, '', '#' + id); } catch (e) {} }
function showGallery() { stopVoice(); $('work').hidden = true; $('gallery').hidden = false; document.body.classList.remove('working'); $('done').hidden = true; renderCards(); try { history.replaceState(history.state, '', location.pathname); } catch (e) {} }
$('prev').onclick = () => { ding(); setStep(step - 1); };
$('next').onclick = () => { if (step < P.steps.length - 1) { ding(); setStep(step + 1); } else finish(); };
$('replay').onclick = () => { setStep(step); };
$('voiceB').onclick = () => { SAVE.voice = SAVE.voice === false; save(); $('voiceB').textContent = SAVE.voice === false ? '🔇' : '🔊'; if (SAVE.voice === false) stopVoice(); else speakStep(); };
$('voiceB').textContent = SAVE.voice === false ? '🔇' : '🔊';
$('home').onclick = () => { window.GNav && GNav.playing ? GNav.leave() : 0; showGallery(); };
addEventListener('keydown', e => { if ($('work').hidden || !$('done').hidden) return; if (e.key === 'ArrowRight') $('next').click(); if (e.key === 'ArrowLeft' && step > 0) $('prev').click(); });
function finish() { stopVoice(); fanfare(); SAVE.done[P.id] = true; save(); const idx = PROJ.indexOf(P), nx = PROJ[(idx + 1) % PROJ.length];
  $('done').hidden = false; $('doneBox').innerHTML = `<div class="big">🏅</div><h2>Super maker!</h2><p>You built the <b>${P.title}</b>. Take a photo of your project and show your family and teacher!</p><p class="cnt">Projects made: ${Object.keys(SAVE.done).length} of ${PROJ.length}</p>
   <button class="btn pri" id="nextP">Next project: ${nx.emoji} ${nx.title} ▶</button><button class="btn" id="allP">🗂 All projects</button><button class="btn" id="stay">↩ Back to my model</button>`;
  confetti();
  $('nextP').onclick = () => { const go = () => { $('done').hidden = true; openProject(nx.id); }; window.KGAds ? KGAds.levelBreak(go, { pause() { stopVoice(); if (AC && AC.suspend) AC.suspend(); }, resume: audio }) : go(); };
  $('allP').onclick = () => { $('home').click(); }; $('stay').onclick = () => { $('done').hidden = true; }; }
function confetti() { const box = $('confetti'); box.innerHTML = ''; const cols = ['#ff5a3c', '#ffd23b', '#2fc76a', '#3a8bff', '#c45cff', '#ff8fc8'];
  for (let i = 0; i < 80; i++) { const s = document.createElement('i'); s.style.left = Math.random() * 100 + '%'; s.style.background = cols[i % cols.length]; s.style.animationDelay = Math.random() * .6 + 's'; s.style.animationDuration = 1.6 + Math.random() * 1.4 + 's'; box.appendChild(s); } setTimeout(() => box.innerHTML = '', 3500); }

// gallery with thumbnails rendered from each finished model
const THUMB = {};
function thumb(p) { if (NO3D) return ''; if (THUMB[p.id]) return THUMB[p.id]; const keep = P; P = p; build(p); const n = p.steps.length - 1;
  for (const pt of parts) { pt.o.visible = visibleAt(pt, n); }
  const W = 360, Hh = 260; R.setSize(W, Hh, false); cam.aspect = W / Hh; cam.updateProjectionMatrix(); VW = W; VH = Hh; fitCam(n, true); orbit.dist *= .78; const cp = Math.cos(orbit.pitch);
  cam.position.set(orbit.target.x + Math.sin(orbit.yaw) * cp * orbit.dist, orbit.target.y + Math.sin(orbit.pitch) * orbit.dist, orbit.target.z + Math.cos(orbit.yaw) * cp * orbit.dist); cam.lookAt(orbit.target);
  for (const pt of parts) { const an = pt.sp.an; if (an && an.t === 'grow') pt.o.scale.copy(pt.sc); }
  R.render(scene, cam); THUMB[p.id] = canvas.toDataURL('image/jpeg', .82); P = keep; if (keep) build(keep); return THUMB[p.id]; }
function renderCards() {
  const f = PROJ.filter(p => (SAVE.cat === 'all' || p.cat === SAVE.cat) && (SAVE.cls === 'all' || p.lvl === SAVE.cls));
  $('chips').innerHTML = [['all', '🌈 All projects'], ...Object.entries(CATS).map(([k, c]) => [k, c.icon + ' ' + c.name])].map(([k, t]) => `<button class="chip ${SAVE.cat === k ? 'on' : ''}" data-cat="${k}">${t}</button>`).join('');
  $('lvls').innerHTML = [['all', 'Every class'], ['1', 'LKG – UKG'], ['2', 'Class 1 – 3'], ['3', 'Class 4 – 5']].map(([k, t]) => `<button class="chip small ${SAVE.cls === k ? 'on' : ''}" data-cls="${k}">${t}</button>`).join('');
  $('count').textContent = `${Object.keys(SAVE.done).length} of ${PROJ.length} projects made`;
  $('cards').innerHTML = f.map(p => `<button class="card" data-id="${p.id}" style="--cc:${CATS[p.cat].color}"><div class="th">${NO3D ? `<i class="emo">${p.emoji}</i>` : `<img alt="${p.title} 3D model" data-id="${p.id}">`}${SAVE.done[p.id] ? '<em>✅ Made</em>' : ''}</div><b>${p.emoji} ${p.title}</b><small>${CATS[p.cat].icon} ${CATS[p.cat].name} · ${p.cls}</small><span>${p.blurb}</span><u>${'⏱ ' + p.time} · ${p.steps.length - 2} steps</u></button>`).join('') || '<p>No projects here yet. Try another filter!</p>';
  document.querySelectorAll('.chip[data-cat]').forEach(b => b.onclick = () => { SAVE.cat = b.dataset.cat; save(); renderCards(); });
  document.querySelectorAll('.chip[data-cls]').forEach(b => b.onclick = () => { SAVE.cls = b.dataset.cls; save(); renderCards(); });
  document.querySelectorAll('.card').forEach(b => b.onclick = () => openProject(b.dataset.id));
  const imgs = [...document.querySelectorAll('.card img')]; let i = 0;
  const next = () => { if (i >= imgs.length || !$('work').hidden) return; const im = imgs[i++]; im.src = thumb(PROJ.find(p => p.id === im.dataset.id)); setTimeout(next, 10); }; next();
}
// show the parent guide (written by scripts/seo.mjs) under the project list
const guide = $('game-guide'); if (guide) { $('gallery').appendChild(guide); guide.hidden = false; }
const hashId = location.hash.slice(1); renderCards(); if (hashId && PROJ.some(p => p.id === hashId)) openProject(hashId);
window.__ML = { open: openProject, step: i => setStep(i), get step() { return step; }, finish };
})();
