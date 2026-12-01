/* Ramayana: The Great Quest - core: physics, level builder, the 30 levels and the facts.
   Loaded by the game page and by the level checker in node (module.exports). One tile = 32 px. */
(function (root) {
'use strict';
const T = 32, BW = 20, BH = 30, H = 15;
const PHY = { g: .55, maxFall: 11, run: 3.5, acc: .6, airAcc: .45, jump: -10.6, dbl: -9.6, cut: -3.4, fly: -.9, glide: 1.4, meter: 100, spring: -15.5, coy: 6, buf: 7, pound: 13 };

/* Tiles:  # ground  = plank (stand on top, jump up through)  R floating Setu stone  X wooden or cracked wall (smash it)
   C crumbling stone  L fire pit  ~ deep water  ^ spikes  J lotus spring  D arena gate (closes during a boss fight)
   > sideways lift  | up-down lift  : lift stop
   Things: @ start  M checkpoint flag  o laddoo  l healing lotus  ? hidden scroll  H power herb  E exit gate  S Sita  B boss
   Demons: r rakshasa  b bat-demon  f fire-breather  s spear thrower  a armoured captain  c chariot */
function B(w) {
  const g = [...Array(H)].map(() => Array(w).fill('.'));
  const o = { g, w, h: H, meta: {},
    R(x0, x1, y0, y1, c) { for (let y = Math.max(0, y0); y <= Math.min(H - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(w - 1, x1); x++) g[y][x] = c; return o; },
    G(x0, x1, top) { return o.R(x0, x1, top, H - 1, '#'); },
    P(x, y, n) { return o.R(x, x + n - 1, y, y, '='); },
    put(x, y, c) { if (y >= 0 && y < H && x >= 0 && x < w) g[y][x] = c; return o; },
    coins(x, y, n, arc) { for (let i = 0; i < n; i++) o.put(x + i, y - (arc ? Math.round(Math.sin((i + .5) / n * Math.PI) * 1.4) : 0), 'o'); return o; } };
  return o;
}
function rng(seed) { let s = (seed >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const clampY = y => Math.max(6, Math.min(12, y));

// Builds one level from its recipe: a run of short pieces picked from the level's kit, then (on boss levels) an arena.
function gen(L, li) {
  const r = rng(L.seed || (li + 1) * 7919), b = B(460), s = { x: 0, gy: 12 };
  const pick = a => a[Math.floor(r() * a.length)], ri = (a, c) => a + Math.floor(r() * (c - a + 1));
  const pit = L.pit || '', en = (L.en || '').replace(/ /g, ''), dens = L.dens == null ? .45 : L.dens;
  const fill = (x0, x1) => { if (pit) b.R(x0, x1, 13, 14, pit); };
  const flat = n => { b.G(s.x, s.x + n - 1, s.gy); s.x += n; return s.x - n; };
  const foe = (x, y, force) => { if (!en || (!force && r() > dens)) return; const c = pick(en.split('')); b.put(x, c === 'b' ? y - 4 : y - 1, c); };
  const SEG = {
    f() { const n = ri(5, 8), x = flat(n); b.coins(x + 1, s.gy - 2, n - 2, true); foe(x + n - 2, s.gy); },
    u() { s.gy = clampY(s.gy - ri(1, 2)); const x = flat(ri(3, 5)); b.coins(x + 1, s.gy - 1, 2); },
    d() { s.gy = clampY(s.gy + ri(1, 3)); const x = flat(ri(3, 5)); b.coins(x + 1, s.gy - 1, 2); foe(x + 2, s.gy); },
    g() { const w = ri(2, 4); fill(s.x, s.x + w - 1); b.coins(s.x - 1, s.gy - 3, w + 2, true); s.x += w; s.gy = clampY(s.gy + ri(-1, 1)); flat(ri(3, 5)); },
    p() { const x = s.x, y2 = s.gy - ri(1, 3); fill(x, x + 15); b.P(x + 1, s.gy - 2, 3).P(x + 6, y2, 3).P(x + 11, s.gy - 2, 3);
      b.coins(x + 1, s.gy - 3, 3).coins(x + 6, y2 - 1, 3).coins(x + 11, s.gy - 3, 3); if (en.includes('b')) b.put(x + 7, y2 - 4, 'b'); s.x += 16; flat(3); },
    c() { const w = ri(8, 11); fill(s.x, s.x + w - 1); b.coins(s.x + 1, s.gy - 3, w - 2); if (en.includes('b') && r() < .6) b.put(s.x + (w >> 1), s.gy - 6, 'b'); s.x += w; flat(4); },
    s() { const x = flat(7); b.R(x + 2, x + 4, s.gy - 1, s.gy - 1, '^'); b.coins(x + 2, s.gy - 3, 3, true); },
    w() { flat(3); const h = ri(2, 3), x = flat(2); b.R(x, x + 1, s.gy - h, s.gy - 1, '#'); b.coins(x, s.gy - h - 1, 2); flat(3); },
    x() { const x = flat(7); b.R(x + 3, x + 3, 0, s.gy - 5, '#').R(x + 3, x + 3, s.gy - 4, s.gy - 1, 'X'); b.coins(x + 5, s.gy - 1, 2); foe(x + 5, s.gy); },
    m() { const w = ri(9, 11); fill(s.x, s.x + w - 1); b.R(s.x, s.x + 2, s.gy, s.gy, '>'); b.coins(s.x + 3, s.gy - 2, w - 5); s.x += w; flat(4); },
    k() { const w = ri(6, 8); fill(s.x, s.x + w - 1); b.R(s.x, s.x + w - 1, s.gy, s.gy, 'C'); b.coins(s.x + 1, s.gy - 2, w - 2); s.x += w; flat(3); },
    r() { const x0 = s.x, n = ri(4, 6); let cx = x0 + 2, sy = s.gy;
      for (let i = 0; i < n; i++) { sy = Math.max(8, Math.min(12, sy + ri(-1, 1))); b.R(cx, cx + 1, sy, sy, 'R'); b.coins(cx, sy - 1, 2); if (i === 2 && en.includes('b')) b.put(cx, sy - 5, 'b'); cx += 2 + ri(2, 3); }
      pit ? b.R(x0, cx - 1, 13, 14, pit) : 0; s.x = cx; s.gy = sy; flat(4); },
    j() { if (s.gy < 10) return SEG.f(); const x = flat(7); b.put(x + 2, s.gy - 1, 'J'); b.P(x + 3, s.gy - 6, 4); b.coins(x + 3, s.gy - 7, 4); },
    e() { const x = flat(10); b.coins(x + 1, s.gy - 2, 8, true); if (en) { foe(x + 4, s.gy, 1); foe(x + 8, s.gy, 1); } },
  };
  const secret = () => { const x = flat(7), hi = L.hero === 'h' ? 5 : 4; b.P(x + 2, s.gy - hi, 3); b.put(x + 3, s.gy - hi - 1, '?'); b.coins(x + 1, s.gy - 1, 1).coins(x + 5, s.gy - 1, 1); };
  const checkpoint = () => { const x = flat(5); b.put(x + 1, s.gy - 1, 'M').put(x + 3, s.gy - 2, 'l'); };
  const x0 = flat(8); b.put(x0 + 2, s.gy - 1, '@'); b.coins(x0 + 4, s.gy - 1, 3);
  const kit = (L.kit || 'f').split(''), n = L.len || 0, mid = n >> 1, sec = n > 2 ? 1 + Math.floor(r() * (n - 2)) : -1;
  let prev = '';
  for (let i = 0; i < n; i++) {
    if (i === mid && n > 3) checkpoint();
    if (i === sec) secret();
    if (i === 1 && L.herb) { const x = flat(4); b.put(x + 2, s.gy - 2, 'H'); }
    let k = pick(kit); if (k === prev && kit.length > 2) k = pick(kit); prev = k; SEG[k]();
  }
  if (L.boss) {
    while (s.gy < 12) { s.gy++; flat(2); }
    if (n <= 3) secret();
    checkpoint();
    const ax = s.x, A = { x0: ax + 1, x1: ax + 33, boss: L.boss };
    b.R(ax, ax, 0, 11, 'D'); b.G(ax, ax + 34, 12); b.R(ax + 34, ax + 35, 0, 14, '#');
    const bt = L.boss;
    if (bt === 'simhika') { b.R(ax + 9, ax + 11, 12, 14, '~').R(ax + 22, ax + 24, 12, 14, '~'); b.P(ax + 9, 9, 3).P(ax + 22, 9, 3); A.pools = [ax + 10, ax + 23]; }
    else if (bt === 'surasa') { b.R(ax + 22, ax + 33, 12, 14, '~'); b.P(ax + 8, 9, 3).P(ax + 15, 8, 3); }
    else if (bt === 'meghnad') { b.P(ax + 4, 9, 4).P(ax + 11, 6, 4).P(ax + 19, 8, 4).P(ax + 26, 5, 4); }
    else if (bt === 'kumbha') { b.P(ax + 4, 9, 4).P(ax + 11, 7, 4); }
    else { b.P(ax + 5, 9, 4).P(ax + 15, 7, 4).P(ax + 25, 9, 4); }
    b.coins(ax + 2, 11, 3); b.put(ax + 24, 11, 'B');
    if (L.end === 'sita') b.put(ax + 31, 11, 'S'); else if (bt !== 'surasa') b.put(ax + 31, 11, 'E');
    b.meta.arena = A; s.x = ax + 36;
  } else {
    const x = flat(12); b.put(x + 8, s.gy - 1, L.end === 'sita' ? 'S' : 'E'); b.coins(x + 2, s.gy - 2, 4, true);
  }
  const w = s.x, g = b.g.map(row => row.slice(0, w));
  return { w, h: H, g, meta: b.meta };
}

const OBJ = '@Mol?HESBrbfsac';
function parse(L, li) {
  const m = gen(L, li), { w, h, g } = m, objs = [], movers = [], marks = new Set();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = g[y][x];
    if (c === ':') { marks.add(x + ',' + y); g[y][x] = '.'; }
    else if (c === '>' || c === '|') { let k = 1; while (x + k < w && g[y][x + k] === c) k++; movers.push({ x, y, n: k, axis: c === '>' ? 'h' : 'v' }); for (let i = 0; i < k; i++) g[y][x + i] = '.'; }
    else if (OBJ.includes(c)) { objs.push({ c, x, y }); g[y][x] = '.'; } }
  return { w, h, g, objs, movers, marks, arena: m.meta.arena || null };
}
// how far a lift can travel: until a solid tile, a ':' stop or the map edge
function moverRange(m, P, solid) {
  if (m.axis === 'h') { let lo = m.x, hi = m.x + m.n - 1;
    while (lo - 1 >= 0 && !solid(lo - 1, m.y) && !P.marks.has((lo - 1) + ',' + m.y)) lo--;
    while (hi + 1 < P.w && !solid(hi + 1, m.y) && !P.marks.has((hi + 1) + ',' + m.y)) hi++;
    return [lo * T, (hi - m.n + 1) * T]; }
  const free = y => { for (let i = 0; i < m.n; i++) if (solid(m.x + i, y)) return false; return !P.marks.has(m.x + ',' + y); };
  let lo = m.y, hi = m.y; while (lo - 1 >= 0 && free(lo - 1)) lo--; while (hi + 1 < P.h && free(hi + 1)) hi++; return [lo * T, hi * T];
}
function mkBody(x, y) { return { x, y, vx: 0, vy: 0, onG: false, coy: 0, buf: 0, pj: false, dj: false, cut: false, face: 1, meter: PHY.meter, flying: false, pound: false, plat: null, haz: null, ev: null, slow: 1, standOn: null }; }
// One physics step. W gives tile(), solid(), plank() and plats (moving lifts). ab = {dbl, fly}.
function stepBody(p, inp, W, ab) {
  p.ev = null; p.haz = null;
  const jp = !!inp.j && !p.pj; p.pj = !!inp.j; if (jp) p.buf = PHY.buf; else if (p.buf > 0) p.buf--;
  const dir = (inp.r ? 1 : 0) - (inp.l ? 1 : 0); if (dir) p.face = dir;
  const a = p.onG ? PHY.acc : PHY.airAcc, top = PHY.run * (p.slow || 1);
  if (dir) p.vx += Math.max(-a, Math.min(a, dir * top - p.vx)); else { const f = p.onG ? PHY.acc : PHY.airAcc * .4; p.vx = Math.abs(p.vx) <= f ? 0 : p.vx - Math.sign(p.vx) * f; }
  p.flying = false;
  if (p.pound) { p.vy = PHY.pound; p.vx *= .5; }
  else {
    p.vy = Math.min(p.vy + PHY.g, PHY.maxFall);
    if (p.buf > 0 && (p.onG || p.coy > 0)) { p.vy = PHY.jump; p.onG = false; p.coy = 0; p.buf = 0; p.cut = true; p.dj = false; p.ev = 'jump'; }
    else if (jp && !p.onG && p.coy <= 0 && ab.dbl && !p.dj) { p.vy = PHY.dbl; p.dj = true; p.buf = 0; p.cut = true; p.ev = 'dbl'; }
    if (p.cut && !inp.j && p.vy < PHY.cut) p.vy = PHY.cut; if (p.vy >= 0) p.cut = false;
    if (ab.fly && inp.j && !p.onG && p.coy <= 0 && p.vy > -1) {
      if (p.meter > 0) { p.meter--; p.vy = Math.max(p.vy - 1.2, PHY.fly); p.flying = true; }
      else if (p.vy > PHY.glide) { p.vy = PHY.glide; p.flying = true; }
    }
  }
  p.x += p.vx;
  const t0 = Math.floor(p.y / T), t1 = Math.floor((p.y + BH - 1) / T);
  if (p.vx > 0) { const tx = Math.floor((p.x + BW) / T); for (let ty = t0; ty <= t1; ty++) if (W.solid(tx, ty)) { p.x = tx * T - BW; p.vx = 0; break; } }
  else if (p.vx < 0) { const tx = Math.floor(p.x / T); for (let ty = t0; ty <= t1; ty++) if (W.solid(tx, ty)) { p.x = (tx + 1) * T; p.vx = 0; break; } }
  if (p.x < 0) { p.x = 0; p.vx = 0; }
  const ob = p.y + BH; p.y += p.vy; const wasG = p.onG; p.onG = false; p.plat = null; p.standOn = null;
  const l = Math.floor(p.x / T), rr = Math.floor((p.x + BW - 1) / T);
  if (p.vy > 0) { const ty = Math.floor((p.y + BH) / T);
    for (let tx = l; tx <= rr; tx++) { if (W.solid(tx, ty) || (W.plank(tx, ty) && ob <= ty * T + .01 && !(inp.d && !p.pound))) { p.y = ty * T - BH; p.vy = 0; p.onG = true; p.standOn = [tx, ty]; break; } }
    if (!p.onG) for (const m of W.plats) { if (ob <= m.y + .01 && p.y + BH >= m.y && p.x + BW > m.x + 2 && p.x < m.x + m.w - 2) { p.y = m.y - BH; p.vy = 0; p.onG = true; p.plat = m; break; } }
    if (p.onG && p.pound) { p.pound = false; p.ev = 'pound'; }
  } else if (p.vy < 0) { const ty = Math.floor(p.y / T); for (let tx = l; tx <= rr; tx++) if (W.solid(tx, ty)) { p.y = (ty + 1) * T; p.vy = 0; break; } }
  if (p.onG) { const fy = Math.floor((p.y + BH - 2) / T), fx = Math.floor((p.x + BW / 2) / T); if (W.tile(fx, fy) === 'J') { p.vy = PHY.spring; p.onG = false; p.cut = false; p.dj = false; p.ev = 'spring'; } }
  p.coy = p.onG ? PHY.coy : Math.max(0, p.coy - 1); if (p.onG) { p.dj = false; p.meter = Math.min(PHY.meter, p.meter + 4); if (!wasG && !p.ev) p.ev = 'land'; }
  const hy = Math.floor((p.y + BH - 6) / T);
  for (let tx = l; tx <= rr; tx++) { const c = W.tile(tx, hy); if (c === 'L' || c === '~') { p.haz = c === 'L' ? 'fire' : 'water'; break; } if (c === '^' && p.y + BH > hy * T + T * .45) { p.haz = 'spike'; break; } }
  if (p.y > H * T + 40) p.haz = 'fall';
  return p;
}

// Chapter 1 (levels 1-15): Hanuman.  Chapter 2 (levels 16-30): Rama with Lakshmana, and Hanuman again for the Sanjeevani flight.
const LEVELS = [
  { name: 'Kishkindha Forest', hero: 'h', theme: 'forest', len: 9, kit: 'ffgudse', en: 'r', dens: .35, fact: 3, tip: 'Run with ◀ ▶ and jump with ⤒. Tap 🔨 to swing your gada (mace)!' },
  { name: 'Mount Mahendra', hero: 'h', theme: 'mountain', len: 11, kit: 'uuwgpfd', en: 'rb', fact: 5, tip: 'Tap ⤒ again in the air for a Wind Leap. It is a double jump!' },
  { name: 'Leap over the Ocean', hero: 'h', theme: 'ocean', len: 11, kit: 'cpcgr', en: 'b', pit: '~', fact: 11, tip: 'Hold ⤒ while falling to FLY like the son of Vayu! Watch your wind meter.' },
  { name: 'Simhika\'s Shadow', hero: 'h', theme: 'shadowsea', len: 6, kit: 'cpgc', en: 'b', pit: '~', boss: 'simhika', fact: 6, tip: 'Simhika grabs shadows! When a dark circle appears under you, move away.' },
  { name: 'Surasa\'s Test', hero: 'h', theme: 'sunsetsea', len: 5, kit: 'cgpc', en: 'b', pit: '~', boss: 'surasa', fact: 7, tip: 'Hit Surasa when she lowers her head. Then remember Hanuman\'s clever trick!' },
  { name: 'Shores of Lanka', hero: 'h', theme: 'shore', len: 12, kit: 'fgsudpe', en: 'rs', pit: '~', herb: 1, fact: 8, tip: 'A Sanjeevani herb makes Hanuman GIANT for a while. Nothing can hurt him!' },
  { name: 'Golden Walls', hero: 'h', theme: 'golden', len: 12, kit: 'uwpgdxe', en: 'rsb', fact: 4, tip: 'Smash cracked walls with your gada!' },
  { name: 'Moonlit Rooftops', hero: 'h', theme: 'night', len: 13, kit: 'gpgmudc', en: 'rb', fact: 9, tip: 'In the air, hold ▼ and tap 🔨 for a Ground Pound!' },
  { name: 'Streets of Lanka', hero: 'h', theme: 'palace', len: 13, kit: 'fexsuwm', en: 'rsf', fact: 0, tip: 'Fire demons breathe fireballs. Jump over them or smash the demon!' },
  { name: 'Lankini\'s Gate', hero: 'h', theme: 'golden', len: 6, kit: 'fuwe', en: 'rs', boss: 'lankini', fact: 10, tip: 'Lankini guards the gate. Jump over her shockwaves and strike!' },
  { name: 'Palace Gardens', hero: 'h', theme: 'garden', len: 13, kit: 'fpujgde', en: 'rbf', herb: 1, fact: 12, tip: 'Bounce on the lotus springs to reach high laddoos.' },
  { name: 'Fire Courtyard', hero: 'h', theme: 'fire', len: 14, kit: 'gpmfse', en: 'frs', pit: 'L', fact: 15, tip: 'Do not touch the fire pits. Fly over them!' },
  { name: 'Hedge Maze', hero: 'h', theme: 'maze', len: 14, kit: 'uwxdpjk', en: 'rsb', fact: 32, tip: 'Old stones crumble when you stand on them. Keep moving!' },
  { name: 'Hall of Guards', hero: 'h', theme: 'hall', len: 15, kit: 'exwgmsk', en: 'rsfa', fact: 2, tip: 'Armoured captains need several hits. Ground Pound them!' },
  { name: 'Ashoka Vatika', hero: 'h', theme: 'garden', len: 7, kit: 'fpue', en: 'rb', boss: 'guard', end: 'sita', fact: 13, tip: 'Beat the garden guard, then go to Mata Sita under the tree.' },
  { name: 'Shore of Rameswaram', hero: 'r', theme: 'setu', len: 9, kit: 'ffgudse', en: 'r', dens: .4, fact: 16, tip: 'Tap 🏹 to shoot arrows. They fly to the nearest demon!' },
  { name: 'Building Ram Setu', hero: 'r', theme: 'setu', len: 10, kit: 'rrfgr', en: 'b', pit: '~', fact: 17, tip: 'Hop across the floating stones. Each one has Rama\'s name on it!' },
  { name: 'Bridge of Stones', hero: 'r', theme: 'setu', len: 11, kit: 'rrxgr', en: 'bs', pit: '~', fact: 18, tip: 'Hold 🏹, then let go: a Fire Arrow burns wooden walls!' },
  { name: 'Storm over the Sea', hero: 'r', theme: 'storm', len: 12, kit: 'rgrpre', en: 'bs', pit: '~', fact: 19, tip: 'Press 🛡 to block spears. Block just in time to send them back!' },
  { name: 'Suvela Hill', hero: 'r', theme: 'suvela', len: 12, kit: 'uuwpgxe', en: 'rsb', herb: 1, fact: 21, tip: 'The Surya Blessing makes Rama glow. Nothing can hurt him for a while!' },
  { name: 'Battlefield Gates', hero: 'r', theme: 'battle', len: 13, kit: 'fexgsm', en: 'rsa', fact: 20, tip: 'Lakshmana is with you! He shoots arrows and brings healing lotuses.' },
  { name: 'Field of Banners', hero: 'r', theme: 'battle', len: 14, kit: 'egpkxs', en: 'rsfb', fact: 22, tip: 'Fire Arrows go straight through demons. Hold 🏹 to charge one.' },
  { name: 'Kumbhakarna Wakes', hero: 'r', theme: 'battle', len: 5, kit: 'fge', en: 'rs', boss: 'kumbha', fact: 23, tip: 'Kumbhakarna is asleep! Wake him with arrows, then aim for his head.' },
  { name: 'Meghnad in the Clouds', hero: 'r', theme: 'clouds', len: 6, kit: 'fpge', en: 'sb', boss: 'meghnad', fact: 24, tip: 'Meghnad turns invisible. Shoot him when he shimmers into sight!' },
  { name: 'Sanjeevani Mountain', hero: 'h', theme: 'snow', len: 14, kit: 'cpuwcgj', en: 'b', pit: '', end: 'mountain', fact: 25, tip: 'Fly, Hanuman! Bring the Sanjeevani mountain to heal Lakshmana.' },
  { name: 'Fortress Walls', hero: 'r', theme: 'fortress', len: 14, kit: 'kwxgkme', en: 'rsa', fact: 26, tip: 'Falling pillars and crumbling stones! Keep moving.' },
  { name: 'Chariot Road', hero: 'r', theme: 'fortress', len: 14, kit: 'fegfke', en: 'csr', fact: 27, tip: 'Demon chariots charge fast. Jump over them or shoot them three times!' },
  { name: 'Captains\' Hall', hero: 'r', theme: 'hall', len: 15, kit: 'exwkms', en: 'asf', herb: 1, fact: 28, tip: 'Armoured captains are tough. Fire Arrows hit them hard!' },
  { name: 'Ravana\'s Palace Steps', hero: 'r', theme: 'throne', len: 15, kit: 'uukxmes', en: 'asfb', fact: 31, tip: 'The last climb! Ravana is waiting at the top.' },
  { name: 'Ravana', hero: 'r', theme: 'throne', len: 0, boss: 'ravana', fact: 29, tip: 'Shoot the glowing gems on Ravana\'s flying chariot. Block his flaming spears!' },
];

// Kid-friendly facts. Index = LEVELS[i].fact for the scroll in that level; the rest show between levels.
const FACTS = [
  'The Ramayana was written long ago by the sage Valmiki, in the Sanskrit language. It has about 24,000 verses!',
  'Rama was a prince of Ayodhya. His father was King Dasharatha and his mother was Queen Kausalya.',
  'Rama, his wife Sita and his brother Lakshmana lived in the forest for 14 years.',
  'Kishkindha was the forest kingdom of the vanaras, the monkey people. Their king was Sugriva.',
  'Hanuman is the son of Vayu, the god of the wind. That is why he can leap so high and so far!',
  'Hanuman leapt across the ocean to Lanka from the top of Mount Mahendra.',
  'Simhika was a sea demoness who caught flyers by grabbing their shadows on the water.',
  'Surasa tested Hanuman by opening her mouth wide. Hanuman grew huge, then became tiny and flew in and out of her mouth!',
  'Lanka was the island kingdom of Ravana. Its city was said to shine with gold.',
  'Hanuman searched Lanka quietly at night, looking through palaces and gardens to find Sita.',
  'Lankini guarded the gates of Lanka. After Hanuman beat her, she let him pass.',
  'Mount Mainaka rose up out of the sea to offer Hanuman a place to rest on his long journey.',
  'Ashoka Vatika was a beautiful garden in Lanka. Ravana kept Sita there.',
  'Hanuman showed Sita Rama\'s ring so she would know he was Rama\'s messenger.',
  'Sita gave Hanuman her hair jewel, the chudamani, to take back to Rama.',
  'When Ravana\'s guards set Hanuman\'s tail on fire, he leapt across the rooftops and set Lanka ablaze. This is called Lanka Dahan.',
  'Rama\'s mighty bow was called the Kodanda.',
  'The vanara builders Nala and Nila led the building of the bridge to Lanka.',
  'Stories say the stones floated on the sea because Rama\'s name was written on them.',
  'A popular folk story says a little squirrel helped build the bridge too. Rama stroked its back to thank it, and that is how squirrels got their stripes!',
  'Ram Setu is also the name of a real chain of limestone shoals between Rameswaram in India and Mannar Island in Sri Lanka. It is about 48 km long.',
  'Vibhishana, Ravana\'s brother, told Ravana to give Sita back. When Ravana refused, Vibhishana joined Rama.',
  'Kumbhakarna was Ravana\'s giant brother. He slept for months at a time!',
  'To wake Kumbhakarna, the guards beat drums, blew conch shells and even had elephants walk over him.',
  'Meghnad was Ravana\'s son. He was called Indrajit because he once defeated Indra, the king of the gods.',
  'When Lakshmana was badly hurt, Hanuman flew to the Himalayas for the Sanjeevani herb. He could not tell which plant it was, so he carried the whole mountain!',
  'Ravana had ten heads. Stories say he was also a great scholar who played the veena.',
  'Ravana\'s flying chariot was the Pushpaka Vimana. Rama later flew home to Ayodhya in it.',
  'Before the final battle, the sage Agastya taught Rama a prayer to the Sun called the Aditya Hridayam.',
  'Rama defeated Ravana with the Brahmastra, a divine arrow. This victory is celebrated every year as Dussehra (Vijayadashami).',
  'Diwali celebrates Rama, Sita and Lakshmana returning to Ayodhya after 14 years. People lit rows of clay lamps (diyas) to welcome them home.',
  'Rama\'s brother Bharata looked after Ayodhya while Rama was away. He kept Rama\'s sandals on the throne.',
  'Jatayu the brave eagle tried to stop Ravana from taking Sita away.',
];

const api = { T, BW, BH, H, PHY, B, gen, parse, moverRange, mkBody, stepBody, LEVELS, FACTS };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.RQ = api;
})(typeof window !== 'undefined' ? window : globalThis);
