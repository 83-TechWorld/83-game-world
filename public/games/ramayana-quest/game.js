/* Ramayana: The Great Quest - game: play loop, demons, bosses, story scenes, menus and the Diwali finale. */
(function () {
'use strict';
const { T, BW, BH, H, PHY, parse, moverRange, mkBody, stepBody, LEVELS, FACTS } = window.RQ, A = window.ART;

// ---------------- save ----------------
const SAVE = { unlocked: 1, stars: {}, facts: [], snd: true, easy: false, sel: 1, intro: false, done: false };
try { Object.assign(SAVE, JSON.parse(localStorage.getItem('ramayana_quest_save') || '{}')); } catch (e) {}
if (!Array.isArray(SAVE.facts)) SAVE.facts = [];
const save = () => { try { localStorage.setItem('ramayana_quest_save', JSON.stringify(SAVE)); localStorage.setItem('dg_ramayana-quest', JSON.stringify({ stars: SAVE.stars, max: 90 })); } catch (e) {} };

// ---------------- canvas ----------------
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let VW = 0, VH = 0, SS = 1, DPR = 1;
const IS_TOUCH = (window.matchMedia && matchMedia('(pointer:coarse)').matches) || 'ontouchstart' in window;
function resize() { DPR = Math.min(2, window.devicePixelRatio || 1); VW = innerWidth; VH = innerHeight; cv.width = Math.round(VW * DPR); cv.height = Math.round(VH * DPR); cv.style.width = VW + 'px'; cv.style.height = VH + 'px';
  SS = Math.max(.55, Math.min(2.6, Math.min(VH / (12.5 * T), VW / (14 * T)))); }
addEventListener('resize', resize); resize();

// ---------------- sound ----------------
let AC = null;
function audio() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (AC && AC.state === 'suspended') AC.resume().catch(() => {}); }
function tone(f, d, type, v, delay, f2) { if (!SAVE.snd || !AC) return; try { const t = AC.currentTime + (delay || 0), o = AC.createOscillator(), g = AC.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v || .1, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .02); } catch (e) {} }
function noise(d, v, f) { if (!SAVE.snd || !AC) return; try { const n = AC.sampleRate * d, buf = AC.createBuffer(1, n, AC.sampleRate), ch = buf.getChannelData(0); for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = AC.createBufferSource(), g = AC.createGain(), fl = AC.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = f || 900; s.buffer = buf; g.gain.value = v || .15; s.connect(fl).connect(g).connect(AC.destination); s.start(); } catch (e) {} }
const SFX = {
  jump: () => tone(420, .14, 'sine', .07, 0, 760), dbl: () => tone(620, .16, 'sine', .07, 0, 1150), lad: () => { tone(1320, .07, 'sine', .06); tone(1760, .1, 'sine', .05, .05); },
  swing: () => noise(.12, .12, 2200), hit: () => tone(200, .12, 'triangle', .12, 0, 90), poof: () => { noise(.25, .12, 700); tone(700, .2, 'sine', .05, 0, 200); },
  hurt: () => tone(330, .2, 'triangle', .1, 0, 160), arrow: () => tone(900, .1, 'sine', .05, 0, 420), fire: () => { noise(.3, .12, 1500); tone(300, .3, 'sawtooth', .04, 0, 900); },
  shield: () => tone(880, .12, 'triangle', .05, 0, 1320), reflect: () => [1200, 1600].forEach((f, i) => tone(f, .1, 'triangle', .07, i * .05)),
  scroll: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, .18, 'sine', .07, i * .08)), herb: () => [392, 523, 659, 784, 1046].forEach((f, i) => tone(f, .2, 'triangle', .07, i * .06)),
  flag: () => [660, 990].forEach((f, i) => tone(f, .14, 'sine', .07, i * .08)), boss: () => { tone(90, .6, 'sawtooth', .07, 0, 60); noise(.5, .1, 400); },
  quake: () => { noise(.5, .2, 220); tone(60, .5, 'sine', .14, 0, 40); }, thunder: () => noise(.8, .22, 600), pound: () => { noise(.3, .18, 300); tone(90, .3, 'sine', .14, 0, 40); },
  bell: () => [1568, 2093, 2637].forEach((f, i) => tone(f, .9, 'sine', .05, i * .02)), win: () => [523, 659, 784, 1046, 1318, 1568].forEach((f, i) => tone(f, .22, 'triangle', .08, i * .09)),
  boom: () => { noise(.6, .16, 1200); tone(160, .4, 'sine', .06, 0, 60); }, conch: () => { tone(233, 1.2, 'sawtooth', .035, 0, 247); tone(466, 1.2, 'sine', .03, 0, 494); }, spring: () => tone(260, .3, 'sine', .08, 0, 1040),
};
const sfx = k => { try { SFX[k] && SFX[k](); } catch (e) {} };
// Music: a tanpura-style drone with a melody in raga Bhupali (Sa Re Ga Pa Dha) and a soft tabla beat.
let musT = null, musI = 0;
function music(mode) { clearInterval(musT); musT = null; if (!mode || !SAVE.snd) return;
  const sc = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21], root = mode === 'boss' ? 196 : mode === 'joy' ? 294 : 262; let note = 4;
  musT = setInterval(() => { if (!AC || !SAVE.snd || (G && G.paused)) return; const st = musI++ % 16;
    if (st === 0) { tone(root / 2, 2.6, 'sine', .028); tone(root * .75, 2.6, 'sine', .016, .7); tone(root / 2, 1.8, 'sine', .02, 1.4); }
    if (st % 4 === 0) tone(mode === 'boss' ? 70 : 95, .14, 'sine', .07, 0, 55); if (st % 4 === 2) noise(.05, .03, 3000);
    if (st % 2 === 0 || mode === 'joy') { note = Math.max(0, Math.min(sc.length - 1, note + [-2, -1, -1, 1, 1, 2, 0][Math.floor(Math.random() * 7)])); if (Math.random() < .8) tone(root * Math.pow(2, sc[note] / 12), .26, 'triangle', .025); }
  }, mode === 'boss' ? 150 : 185); }

// ---------------- input ----------------
const KEY = {}, TCH = {}, TAP = {};
const KMAP = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ArrowUp: 'j', w: 'j', W: 'j', ' ': 'j', z: 'j', Z: 'j', ArrowDown: 'd', s: 'd', S: 'd', x: 'a', X: 'a', j: 'a', J: 'a', c: 's', C: 's', k: 's', K: 's', Shift: 's' };
addEventListener('keydown', e => { if (e.target && e.target.tagName === 'INPUT') return; audio();
  if (SC) { if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') { e.preventDefault(); sceneNext(); } return; }
  const k = KMAP[e.key]; if (k) { if (!e.repeat) TAP[k] = true; KEY[k] = true; e.preventDefault(); }
  if ((e.key === 'p' || e.key === 'P' || e.key === 'Escape') && G && G.state === 'play') { e.preventDefault(); togglePause(); } });
addEventListener('keyup', e => { const k = KMAP[e.key]; if (k) KEY[k] = false; });
addEventListener('blur', () => { for (const k in KEY) KEY[k] = false; });
for (const [id, k] of [['lB', 'l'], ['rB', 'r'], ['dB', 'd'], ['jB', 'j'], ['aB', 'a'], ['sB', 's']]) { const b = document.getElementById(id);
  const on = e => { e.preventDefault(); audio(); TCH[k] = true; TAP[k] = true; b.classList.add('on'); try { b.setPointerCapture(e.pointerId); } catch (_) {} };
  const off = () => { TCH[k] = false; b.classList.remove('on'); };
  b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off); }
document.getElementById('pauseB').addEventListener('click', () => { if (G && G.state === 'play') togglePause(); });
const IN = () => { const r = {}; for (const k of ['l', 'r', 'd', 'j', 'a', 's']) r[k] = !!(KEY[k] || TCH[k] || TAP[k]); for (const k in TAP) TAP[k] = false; return r; };
function showBtns(on) { document.getElementById('btns').classList.toggle('hidden', !on); document.querySelectorAll('#btns button').forEach(b => { if (b.id !== 'pauseB') b.style.visibility = IS_TOUCH ? '' : 'hidden'; }); document.getElementById('rot').classList.toggle('show', on);
  if (on && G) { document.getElementById('sB').style.display = G.hero === 'r' ? '' : 'none'; document.getElementById('aB').textContent = G.hero === 'r' ? '🏹' : '🔨'; } }

// ---------------- level state ----------------
let G = null, SC = null, DW = null;
const k2 = (x, y) => x + ',' + y;
const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const pbox = p => ({ x: p.x, y: p.y, w: BW, h: BH });
const rnd = (a, b) => a + Math.random() * (b - a);
function tileAt(x, y) { if (x < 0 || x >= G.w) return '#'; if (y < 0 || y >= H) return '.'; const c = G.g[y][x];
  if (c === 'X' && G.broken.has(k2(x, y))) return '.'; if (c === 'C') { const s = G.crum.get(k2(x, y)); if (s && s.gone) return '.'; } return c; }
function solidAt(x, y) { const c = tileAt(x, y); return c === '#' || c === 'R' || c === 'X' || c === 'C' || (c === 'D' && G.arenaOn); }
const W = { tile: tileAt, solid: solidAt, plank: (x, y) => tileAt(x, y) === '=', get plats() { return G.movers; } };

function startLevel(li) {
  for (const k in TAP) TAP[k] = false;
  const L = LEVELS[li], P = parse(L, li), hero = L.hero, maxH = SAVE.easy ? 6 : 4, ch = li < 15 ? 1 : 2;
  G = { li, L, P, w: P.w, g: P.g, hero, ch, ab: { dbl: true, fly: hero === 'h' }, t: 0, hearts: maxH, maxH, inv: 0, cp: null,
    lads: [], lotus: [], herbs: [], scroll: null, flags: [], exit: null, sita: null, enemies: [], shots: [], parts: [], pops: [], waves: [], bolts: [], grabs: [],
    broken: new Set(), crum: new Map(), movers: [], cam: { x: 0, y: 0 }, state: 'play', paused: false, shake: 0, flash: 0, msg: null, got: 0, total: 0, found: false,
    power: 0, swingT: 0, swingId: 0, atkCd: 0, charge: 0, prevA: false, shieldT: 0, shieldCd: 0, trail: [], laks: null, boss: null, arena: P.arena, arenaOn: false,
    tiny: false, brahma: false, intro: 170, doneT: 0, gold: 0, hurtMsg: 0, tipX: {} };
  let sx = 2, sy = 11;
  for (const o of P.objs) { const { c, x, y } = o, px = x * T, py = y * T;
    if (c === '@') { sx = x; sy = y; }
    else if (c === 'M') G.flags.push({ x: px + 8, y: py, on: false });
    else if (c === 'o') G.lads.push({ x: px + 16, y: py + 16, ph: Math.random() * 6 });
    else if (c === 'l') G.lotus.push({ x: px + 16, y: py + 16 });
    else if (c === 'H') G.herbs.push({ x: px + 16, y: py + 16 });
    else if (c === '?') G.scroll = { x: px + 16, y: py + 16, got: false };
    else if (c === 'E') G.exit = { x: px + 16, y: py + T };
    else if (c === 'S') G.sita = { x: px + 16, y: py + T };
    else if (c === 'B') G.boss = mkBoss(L.boss, px, py);
    else G.enemies.push(mkEnemy(c, px, py, ch)); }
  G.total = G.lads.length;
  for (const m of P.movers) { const o = { x: m.x * T, y: m.y * T, w: m.n * T, h: 12, axis: m.axis, v: 1.3, dx: 0 }; [o.lo, o.hi] = moverRange(m, P, (x, y) => P.g[y] && '#RXC'.includes(P.g[y][x])); G.movers.push(o); }
  G.p = mkBody(sx * T + 6, (sy + 1) * T - BH); G.cp = { x: G.p.x, y: G.p.y };
  if (hero === 'r' && li !== 24) G.laks = { x: G.p.x - 30, y: G.p.y, face: 1, cd: 120, heal: SAVE.easy ? 900 : 1400, t: 0, draw: 0 };
  placeCam(true); music(L.boss === 'ravana' ? 'boss' : 'play'); showBtns(true);
  document.getElementById('menu').classList.add('hidden'); window.GNav && GNav.enter(() => showMenu());
}
function mkEnemy(c, px, py, ch) {
  const sp = SAVE.easy ? .75 : 1, base = { type: c, hp: 1, face: -1, t: Math.random() * 99, cd: 60 + Math.random() * 80, flash: 0, atk: 0, sp };
  if (c === 'r') return Object.assign(base, { x: px + 4, y: py + T - 34, w: 24, h: 34, vx: -.75 * sp, hp: ch === 2 ? 2 : 1 });
  if (c === 's') return Object.assign(base, { x: px + 4, y: py + T - 34, w: 24, h: 34, vx: 0, hp: 2 });
  if (c === 'f') return Object.assign(base, { x: px + 2, y: py + T - 36, w: 28, h: 36, vx: 0, hp: 2 });
  if (c === 'a') return Object.assign(base, { x: px + 2, y: py + T - 40, w: 28, h: 40, vx: -.5 * sp, hp: 4 });
  if (c === 'c') return Object.assign(base, { x: px - 10, y: py + T - 44, w: 52, h: 44, vx: -2.2 * sp, hp: 3 });
  return Object.assign(base, { type: 'b', x0: px + 16, y0: py + 16, x: px + 3, y: py + 6, w: 26, h: 20, vx: 0 });
}
function mkBoss(type, px, py) {
  const easy = SAVE.easy ? .7 : 1, A0 = G.arena, gy = 12 * T, hp = n => Math.max(2, Math.round(n * easy));
  const b = { type, t: 0, flash: 0, inv: 0, atk: 0, active: false, dead: false, face: -1, vx: 0, vy: 0, cyc: 0 };
  if (type === 'simhika') return Object.assign(b, { name: 'Simhika the Shadow-Catcher', w: 70, h: 80, hp: hp(5), x: A0.pools[0] * T + 16 - 35, y: gy + 20, st: 'hide', pool: 0 });
  if (type === 'surasa') return Object.assign(b, { name: 'Surasa, Mother of Serpents', w: 80, h: 50, hp: hp(4), x: (A0.x0 + 26) * T, y: 5 * T, hx: (A0.x0 + 26) * T, hy: 5 * T, st: 'up', mouth: 0 });
  if (type === 'lankini' || type === 'guard') return Object.assign(b, { type: 'brute', name: type === 'lankini' ? 'Lankini, Guardian of Lanka' : 'Captain of the Garden Guards', kind: type === 'lankini' ? 'lankini' : 'guard', w: 56, h: 100, hp: hp(6), x: px, y: gy - 100, st: 'walk', onG: true });
  if (type === 'kumbha') return Object.assign(b, { name: 'Kumbhakarna', w: 130, h: 236, hp: hp(12), x: (A0.x0 + 25) * T, y: gy - 236, phase: 'sleep', wake: 0 });
  if (type === 'meghnad') return Object.assign(b, { name: 'Meghnad (Indrajit)', w: 40, h: 76, hp: hp(8), x: (A0.x0 + 24) * T, y: 3 * T, vis: 0, st: 'hidden', tx: (A0.x0 + 24) * T, ty: 3 * T });
  if (type === 'ravana') return Object.assign(b, { name: 'Ravana, King of Lanka', w: 60, h: 110, hp: hp(8), max: 0, x: (A0.x0 + 26) * T, y: gy - 110, phase: 1, heads: 10, v: { x: (A0.x0 + 14) * T, y: 1.4 * T, w: 160, h: 70, flash: 0, rider: true } });
  return b;
}

// ---------------- helpers ----------------
function say(t, long) { G.msg = { t, life: long ? 300 : 190 }; }
function tipOnce(k, t) { if (G.tipX[k]) return; G.tipX[k] = 1; say(t, true); }
function burst(x, y, n, col, spd, grav) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = (spd || 3) * (.4 + Math.random()); G.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, life: 30 + Math.random() * 25, col: Array.isArray(col) ? col[i % col.length] : col, r: 2 + Math.random() * 2.5, g: grav == null ? .12 : grav }); } }
function pop(x, y, txt, col) { G.pops.push({ x, y, txt, life: 60, col: col || '#fff' }); }
function smoke(x, y) { for (let i = 0; i < 14; i++) G.parts.push({ x: x + rnd(-10, 10), y: y + rnd(-10, 10), vx: rnd(-1, 1), vy: rnd(-1.6, -.4), life: 40 + Math.random() * 20, col: 'rgba(220,220,235,.8)', r: 5 + Math.random() * 5, g: -.01, smoke: 1 }); burst(x, y, 8, ['#ffd23b', '#fff6a8'], 3); }
function respawn() { const p = G.p; burst(p.x + BW / 2, p.y + BH / 2, 16, '#ffffff', 3); G.p = mkBody(G.cp.x, G.cp.y); G.inv = 90; G.shake = 6; G.tiny = false; G.trail = []; }
function lose() { G.state = 'dead'; G.doneT = 0; sfx('hurt'); music(null); }
function hazard(kind) { if (G.state !== 'play') return; G.hearts--; sfx('hurt'); if (G.hearts <= 0) return lose();
  say(kind === 'water' ? 'Splash! Back to the last flag.' : kind === 'fire' ? 'Too hot! Back to the last flag.' : kind === 'spike' ? 'Ouch, spikes! Back to the last flag.' : 'Whoops! Back to the last flag.'); respawn(); }
function hurt(src) { if (G.inv > 0 || G.power > 0 || G.state !== 'play') return; const p = G.p; G.hearts--; G.inv = 90; sfx('hurt'); G.shake = 8; p.vy = -6; p.vx = (src && src.x + (src.w || 0) / 2 < p.x + BW / 2 ? 1 : -1) * 4; p.pound = false;
  if (G.hearts <= 0) lose(); else if (G.hurtMsg++ < 1) say(G.hero === 'r' ? 'Careful, Rama! Lakshmana will bring a healing lotus.' : 'Careful, Hanuman! Collect lotuses to heal.'); }
function heal(n, who) { const before = G.hearts; G.hearts = Math.min(G.maxH, G.hearts + n); if (G.hearts > before) { sfx('herb'); pop(G.p.x + BW / 2, G.p.y - 10, '+❤', '#ff8fb8'); } }

function defeat(e) { if (e.dead) return; e.dead = true; sfx('poof'); smoke(e.x + e.w / 2, e.y + e.h / 2); pop(e.x + e.w / 2, e.y - 6, '+50', '#ffe08a'); }
function damage(e, n) { if (e.dead) return; e.hp -= n; e.flash = 16; sfx('hit'); burst(e.x + e.w / 2, e.y + e.h / 2, 6, '#fff3b0', 2.5); if (e.hp <= 0) defeat(e); }
function breakWall(x, y, how) { const st = [[x, y]]; let n = 0; while (st.length && n < 12) { const [tx, ty] = st.pop(), k = k2(tx, ty); if (G.broken.has(k) || !G.g[ty] || G.g[ty][tx] !== 'X') continue; G.broken.add(k); n++;
    burst(tx * T + 16, ty * T + 16, 10, how === 'fire' ? ['#ff8a1a', '#ffd23b', '#c0302a'] : ['#9a7a5a', '#c8a880', '#6a5040'], 3.5); st.push([tx, ty - 1], [tx, ty + 1]); }
  if (n) { sfx(how === 'fire' ? 'fire' : 'pound'); G.shake = 6; } }

// targets that arrows can aim at: {x, y, ref}
function targets() { const out = []; for (const e of G.enemies) if (!e.dead) out.push({ x: e.x + e.w / 2, y: e.y + e.h / 2, e });
  const b = G.boss; if (b && b.active && !b.dead) { const w = weakPoint(b); if (w) out.push({ x: w.x + w.w / 2, y: w.y + w.h / 2, boss: 1 }); } return out; }
function aim(x, y, face, speed) { let best = null, bd = 1e9; for (const t of targets()) { const dx = t.x - x, dy = t.y - y; if (!t.boss && (dx * face < -8 || Math.abs(dx) > 520 || Math.abs(dy) > 330 || Math.abs(dy) > Math.abs(dx) * 1.8 + 40)) continue; if (t.boss && Math.hypot(dx, dy) > 760) continue; const d = Math.hypot(dx, dy); if (d < bd) { bd = d; best = t; } }
  if (!best) return [face * speed, 0]; const dx = best.x - x, dy = best.y - y, d = Math.hypot(dx, dy) || 1; return [dx / d * speed, dy / d * speed]; }
function shoot(kind) { const p = G.p, x = p.x + BW / 2 + p.face * 12, y = p.y + 8, sp = kind === 'arrow' ? 9 : 10, [vx, vy] = aim(x, y, p.face, sp);
  G.shots.push({ kind, friendly: true, x, y, vx, vy, life: kind === 'brahma' ? 160 : 75, dmg: kind === 'fire' ? 3 : kind === 'brahma' ? 99 : 1, pierce: kind !== 'arrow', hitSet: new Set() });
  sfx(kind === 'arrow' ? 'arrow' : 'fire'); if (kind === 'brahma') { G.flash = 12; G.shake = 10; } }

// ---------------- update ----------------
function update() {
  if (DW) return updDiwali(); if (SC) { SC.t++; return; }
  if (!G || G.paused) return;
  G.t++; if (G.intro > 0) G.intro--;
  if (G.state === 'dead') { G.doneT++; updParts(); if (G.doneT === 60) showDead(); return; }
  if (G.state === 'done') { G.doneT++; updParts(); if (G.t % 12 === 0) burst(G.p.x + BW / 2 + rnd(-80, 80), G.p.y - rnd(20, 80), 14, ['#ff5a3c', '#ffd23b', '#2fc76a', '#3a8bff', '#c45cff'], 3); if (G.doneT === 100) afterLevel(); return; }
  const inp = IN(), p = G.p, ab = G.ab;
  for (const m of G.movers) { const ox = m.x; if (m.axis === 'h') { m.x += m.v; if (m.x < m.lo || m.x > m.hi) { m.v = -m.v; m.x = Math.max(m.lo, Math.min(m.hi, m.x)); } } else { m.y += m.v; if (m.y < m.lo || m.y > m.hi) { m.v = -m.v; m.y = Math.max(m.lo, Math.min(m.hi, m.y)); } } m.dx = m.x - ox; }
  if (p.plat && p.plat.axis === 'h') p.x += p.plat.dx;
  // Rama's shield of light
  let shielding = false;
  if (G.hero === 'r') { if (G.shieldCd > 0) G.shieldCd--; if (inp.s && G.shieldCd <= 0) { if (G.shieldT === 0) sfx('shield'); G.shieldT++; shielding = true; if (G.shieldT > 110) { G.shieldT = 0; G.shieldCd = 45; } } else if (G.shieldT) { G.shieldT = 0; G.shieldCd = 8; } }
  p.slow = shielding ? .35 : 1;
  const wasVy = p.vy, wasPound = p.pound;
  stepBody(p, { l: inp.l, r: inp.r, j: inp.j, d: inp.d }, W, ab);
  if (p.ev === 'jump') sfx('jump'); else if (p.ev === 'dbl') { sfx('dbl'); burst(p.x + BW / 2, p.y + BH, 8, '#ffffff', 2); } else if (p.ev === 'spring') sfx('spring');
  if (p.flying && G.t % 5 === 0) G.parts.push({ x: p.x + BW / 2 - p.face * 10, y: p.y + BH / 2 + rnd(-6, 6), vx: -p.face * 1.5, vy: 0, life: 20, col: 'rgba(255,255,255,.7)', r: 2.5, g: 0 });
  if (p.ev === 'pound') poundLand();
  if (p.haz) { hazard(p.haz); return; }
  if (G.inv > 0) G.inv--; if (G.power > 0) { G.power--; if (G.power === 90) say('The power is fading...'); }
  if (G.atkCd > 0) G.atkCd--; if (G.swingT > 0) G.swingT--;
  // attacks
  if (G.hero === 'h') {
    if (inp.a && !G.prevA) { if (!p.onG && inp.d && !p.pound) { p.pound = true; p.vy = 0; sfx('swing'); } else if (G.swingT <= 0 && !p.pound) { G.swingT = 18; G.swingId++; sfx('swing'); } }
    if (G.swingT >= 5 && G.swingT <= 15) maceHits();
  } else if (!shielding) {
    if (inp.a && G.atkCd <= 0) G.charge++;
    if (!inp.a && G.prevA && G.charge > 0) { const c = G.charge; G.charge = 0; G.atkCd = 9; if (G.brahma && c >= 60) { G.brahma = false; shoot('brahma'); } else shoot(c >= 34 ? 'fire' : 'arrow'); }
    if (G.charge === 34) { sfx('shield'); burst(p.x + BW / 2 + p.face * 14, p.y + 10, 8, '#ffb347', 1.5, 0); }
    if (G.brahma && G.charge === 60) { sfx('bell'); burst(p.x + BW / 2, p.y + 10, 20, '#ffffff', 2, 0); }
  } else G.charge = 0;
  G.prevA = inp.a;
  // crumbling stones
  if (p.onG && p.standOn) { const [tx, ty] = p.standOn; if (G.g[ty][tx] === 'C') for (const dx of [-1, 0, 1]) { const k = k2(tx + dx, ty); if (G.g[ty][tx + dx] === 'C' && !G.crum.has(k)) G.crum.set(k, { t: 0, gone: false }); } }
  for (const [k, s] of G.crum) { s.t++; if (s.t === 40) { s.gone = true; const [x, y] = k.split(',').map(Number); burst(x * T + 16, y * T + 8, 6, ['#9a8f80', '#b8ad9c'], 2); } if (s.t > 260) { const [x, y] = k.split(',').map(Number); if (!hit(pbox(G.p), { x: x * T, y: y * T, w: T, h: T })) G.crum.delete(k); } }
  // pickups
  const cx = p.x + BW / 2, cy = p.y + BH / 2;
  for (let i = G.lads.length - 1; i >= 0; i--) { const l = G.lads[i]; if (Math.abs(l.x - cx) < 20 && Math.abs(l.y - cy) < 24) { G.lads.splice(i, 1); G.got++; sfx('lad'); burst(l.x, l.y, 5, '#ffd23b', 1.6); } }
  for (let i = G.lotus.length - 1; i >= 0; i--) { const l = G.lotus[i]; if (Math.abs(l.x - cx) < 20 && Math.abs(l.y - cy) < 24) { G.lotus.splice(i, 1); heal(1); if (G.hearts >= G.maxH) pop(l.x, l.y - 10, 'Full health!', '#ffd6e6'); burst(l.x, l.y, 10, '#ff8fb8', 2); } }
  for (let i = G.herbs.length - 1; i >= 0; i--) { const h = G.herbs[i]; if (Math.abs(h.x - cx) < 22 && Math.abs(h.y - cy) < 26) { G.herbs.splice(i, 1); G.power = 480; sfx('herb'); burst(h.x, h.y, 24, ['#9affb0', '#fff6a0'], 3);
      say(G.hero === 'h' ? 'Sanjeevani herb! Hanuman grows GIANT. Nothing can hurt him!' : 'Surya Blessing! Rama glows like the Sun. Nothing can hurt him!', true); } }
  if (G.scroll && !G.scroll.got && Math.abs(G.scroll.x - cx) < 22 && Math.abs(G.scroll.y - cy) < 26) { G.scroll.got = true; G.found = true; sfx('scroll'); burst(G.scroll.x, G.scroll.y, 20, ['#fff3b0', '#ffd23b'], 3); if (!SAVE.facts.includes(G.L.fact)) SAVE.facts.push(G.L.fact); save(); factCard(); return; }
  for (const f of G.flags) if (!f.on && cx > f.x) { f.on = true; G.cp = { x: f.x - 4, y: (Math.floor(f.y / T) + 1) * T - BH }; sfx('flag'); say('Checkpoint! If you fall, you start here.'); burst(f.x + 10, f.y, 14, ['#ff8c1a', '#fff3c0'], 2.5); }
  const exitOpen = !G.boss || G.boss.dead;
  if (G.exit && exitOpen && Math.abs(G.exit.x - cx) < 26 && cy > G.exit.y - 80) finish();
  if (G.sita && exitOpen && Math.abs(G.sita.x - cx) < 30) finish();
  if (G.sita && !exitOpen && cx > G.sita.x - 140) tipOnce('sita', 'Defeat the guard first!');
  // tips
  if (G.hero === 'h' && !G.tipX.fly && G.li >= 2 && !p.onG && p.vy > 1) tipOnce('fly', 'Hold ⤒ to fly with the wind!');
  updEnemies(shielding); updShots(shielding); updBoss(shielding); updHazards(); updLaks(); updParts();
  if (G.msg && --G.msg.life <= 0) G.msg = null;
  G.trail.push({ x: p.x, y: p.y, f: p.face, g: p.onG }); if (G.trail.length > 40) G.trail.shift();
  placeCam(false);
}
function maceHits() { const p = G.p, s = G.power > 0 ? 1.6 : 1, reach = { x: p.face > 0 ? p.x + BW - 4 : p.x - 34 * s + 4, y: p.y - 10 * s, w: 34 * s, h: BH + 12 * s };
  for (const e of G.enemies) if (!e.dead && e.hitBy !== G.swingId && hit(reach, e)) { e.hitBy = G.swingId; damage(e, e.type === 'a' ? 2 : 1); e.x += p.face * 6; }
  for (const s2 of G.shots) if (!s2.friendly && hit(reach, { x: s2.x - 6, y: s2.y - 6, w: 12, h: 12 })) { s2.dead = true; burst(s2.x, s2.y, 6, '#fff', 2); sfx('reflect'); }
  const b = G.boss; if (b && b.active && !b.dead && b.hitBy !== G.swingId) { const w = weakPoint(b); if (w && hit(reach, w)) { b.hitBy = G.swingId; bossHit(1); } }
  const tx = Math.floor((p.face > 0 ? p.x + BW + 6 : p.x - 6) / T); for (let ty = Math.floor((p.y - 4) / T); ty <= Math.floor((p.y + BH - 2) / T); ty++) if (tileAt(tx, ty) === 'X') breakWall(tx, ty, 'mace'); }
function poundLand() { const p = G.p, cx = p.x + BW / 2, by = p.y + BH; sfx('pound'); G.shake = 10; burst(cx, by, 22, ['#c8b090', '#fff3c0'], 4);
  G.waves.push({ x: cx, y: by, dir: 1, sp: 5, life: 26, friendly: 1 }, { x: cx, y: by, dir: -1, sp: 5, life: 26, friendly: 1 });
  for (const e of G.enemies) if (!e.dead && Math.abs(e.x + e.w / 2 - cx) < 95 && Math.abs(e.y + e.h - by) < 60) damage(e, 2);
  const b = G.boss; if (b && b.active && !b.dead) { const w = weakPoint(b); if (w && Math.abs(w.x + w.w / 2 - cx) < 90 && Math.abs(w.y + w.h - by) < 110) bossHit(1); }
  for (const dx of [-1, 0, 1]) { const tx = Math.floor(cx / T) + dx, ty = Math.floor(by / T); if (tileAt(tx, ty) === 'X') breakWall(tx, ty, 'mace'); } }

function onGround(e) { const tx = Math.floor((e.vx > 0 ? e.x + e.w + 2 : e.x - 2) / T), ty = Math.floor((e.y + e.h + 4) / T), my = Math.floor((e.y + e.h - 8) / T); return { wall: solidAt(tx, my), floor: solidAt(tx, ty) || W.plank(tx, ty) }; }
function updEnemies(shielding) {
  const p = G.p, pb = pbox(p), cx = p.x + BW / 2, big = G.power > 0;
  for (const e of G.enemies) { if (e.dead) continue; e.t++; if (e.flash > 0) e.flash--; if (e.atk > 0) e.atk--;
    const ex = e.x + e.w / 2, dx = cx - ex, dy = p.y - e.y, near = Math.abs(dx) < 620;
    if (!near) continue;
    if (e.type === 'r' || e.type === 'a' || e.type === 'c') {
      if (e.type === 'a' && Math.abs(dx) < 260 && Math.abs(dy) < 70) e.vx = Math.sign(dx) * .6 * e.sp;
      const o = onGround(e); if (o.wall || !o.floor) e.vx = -e.vx || -.6; e.x += e.vx; e.face = e.vx > 0 ? 1 : -1;
      if (e.type === 'r' && Math.abs(dx) < 46 && Math.abs(dy) < 40 && e.atk <= 0) e.atk = 24;
    } else if (e.type === 's' || e.type === 'f') { e.face = dx > 0 ? 1 : -1; e.cd -= 1 * e.sp;
      if (e.cd <= 0 && Math.abs(dx) < (e.type === 's' ? 400 : 320) && Math.abs(dy) < 110) { e.cd = (e.type === 's' ? 150 : 170) + Math.random() * 40; e.atk = 22;
        if (e.type === 's') G.shots.push({ kind: 'spear', x: ex + e.face * 12, y: e.y + 12, vx: e.face * 4.6 * e.sp, vy: 0, life: 130 });
        else G.shots.push({ kind: 'fireball', x: ex + e.face * 14, y: e.y + 12, vx: e.face * 2.8 * e.sp, vy: 0, life: 120 }); } }
    else if (e.type === 'b') { const home = Math.abs(dx) < 190 && Math.abs(dy) < 200; const tx = home ? cx : e.x0 + Math.sin(e.t * .02) * 60, ty = home ? p.y - 4 : e.y0 + Math.sin(e.t * .05) * 22;
      e.x += Math.max(-1.3, Math.min(1.3, (tx - (e.x + e.w / 2)) * .04)) * e.sp; e.y += Math.max(-1.3, Math.min(1.3, (ty - (e.y + e.h / 2)) * .04)) * e.sp; e.face = dx > 0 ? 1 : -1; }
    if (hit(pb, e)) {
      if (big) { defeat(e); continue; }
      if (p.vy > 0.5 && p.y + BH - e.y < 16 && e.type !== 'f') { damage(e, e.type === 'r' && G.ch === 1 ? 1 : 1); p.vy = -8; p.dj = false; p.pound = false; sfx('jump'); continue; }
      if (p.pound) { damage(e, 2); p.vy = -7; p.pound = false; continue; }
      hurt(e);
    }
  }
}
function updShots(shielding) {
  const p = G.p, pb = pbox(p);
  for (const s of G.shots) { if (s.dead) continue; s.x += s.vx; s.y += s.vy; if (s.g) s.vy += s.g; if (--s.life <= 0) { s.dead = true; continue; }
    if (s.kind === 'brahma' && G.t % 2 === 0) G.parts.push({ x: s.x, y: s.y, vx: -s.vx * .1, vy: rnd(-.5, .5), life: 26, col: '#fff6c0', r: 4, g: 0 });
    if (s.kind === 'fire' && G.t % 2 === 0) G.parts.push({ x: s.x, y: s.y, vx: -s.vx * .1, vy: rnd(-.6, .2), life: 18, col: '#ff9a2a', r: 3, g: -.02 });
    const tx = Math.floor(s.x / T), ty = Math.floor(s.y / T), tc = tileAt(tx, ty);
    if (s.kind !== 'brahma' && (solidAt(tx, ty))) { if (tc === 'X' && s.friendly && (s.kind === 'fire')) breakWall(tx, ty, 'fire'); else if (tc === 'X' && s.friendly && G.hero === 'r') tipOnce('woodX', 'Wood is too strong for a normal arrow. Hold 🏹 to charge a Fire Arrow!');
      if (!(s.kind === 'boulder' && tc !== 'X')) { s.dead = true; burst(s.x, s.y, 4, '#ddd', 1.5); continue; } }
    if (s.friendly) {
      for (const e of G.enemies) if (!e.dead && !s.hitSet.has(e) && hit({ x: s.x - 5, y: s.y - 5, w: 10, h: 10 }, e)) { s.hitSet.add(e); damage(e, s.dmg); if (!s.pierce) { s.dead = true; break; } }
      const b = G.boss; if (!s.dead && b && b.active && !b.dead && !s.hitSet.has(b)) { const w = weakPoint(b); if (w && hit({ x: s.x - 6, y: s.y - 6, w: 12, h: 12 }, w)) { s.hitSet.add(b); bossHit(s.kind === 'brahma' ? 99 : s.reflected ? 2 : s.kind === 'fire' ? 2 : 1, s.kind); if (s.kind !== 'brahma') s.dead = true; } }
    } else {
      const sb = { x: s.x - 7, y: s.y - 7, w: 14, h: 14 };
      if (shielding) { const front = { x: p.face > 0 ? p.x + BW - 2 : p.x - 22, y: p.y - 14, w: 24, h: BH + 16 }; if (hit(sb, front) || hit(sb, pb)) { const perfect = G.shieldT < 14;
          s.friendly = true; s.reflected = true; s.hitSet = new Set(); s.vx = -s.vx * 1.4; s.vy = s.kind === 'fspear' ? -Math.abs(s.vy) * 1.3 - 3 : -s.vy; s.g = 0; s.life = 120; sfx('reflect'); burst(s.x, s.y, 10, '#ffe066', 2.5);
          if (perfect) pop(s.x, s.y - 14, 'Perfect block!', '#fff3b0'); const [vx, vy] = aim(s.x, s.y, Math.sign(s.vx) || 1, 8); s.vx = vx; s.vy = vy; continue; } }
      if (hit(sb, pb)) { s.dead = true; hurt(s); }
    }
  }
  G.shots = G.shots.filter(s => !s.dead);
}
function updHazards() {
  const p = G.p, cx = p.x + BW / 2, by = p.y + BH;
  for (const w of G.waves) { w.x += w.dir * w.sp; w.life--; if (!w.friendly && Math.abs(w.x - cx) < 16 && by > w.y - 22 && by <= w.y + 4) hurt({ x: w.x, w: 0 }); if (solidAt(Math.floor(w.x / T), Math.floor((w.y - 10) / T))) w.life = 0; if (G.t % 3 === 0) G.parts.push({ x: w.x, y: w.y - 4, vx: 0, vy: -1.4, life: 14, col: w.friendly ? 'rgba(255,240,180,.8)' : 'rgba(200,170,130,.9)', r: 4, g: .05 }); }
  G.waves = G.waves.filter(w => w.life > 0);
  for (const b of G.bolts) { b.t++; if (b.t === b.warn) { sfx('thunder'); G.flash = 6; G.shake = 6; } if (b.t >= b.warn && b.t < b.warn + 12 && Math.abs(cx - b.x) < 22) hurt({ x: b.x, w: 0 }); }
  G.bolts = G.bolts.filter(b => b.t < b.warn + 16);
  for (const g of G.grabs) { g.t++; if (g.t >= 55 && g.t < 80 && Math.abs(cx - g.x) < 24 && Math.abs(by - g.y) < 40) hurt({ x: g.x, w: 0 }); }
  G.grabs = G.grabs.filter(g => g.t < 82);
}
function updLaks() { const L2 = G.laks; if (!L2) return; L2.t++; const tr = G.trail[0] || { x: G.p.x - 30, y: G.p.y, f: 1 }, tx = tr.x - G.p.face * 4, ty = tr.y;
  L2.x += (tx - L2.x) * .2; L2.y += (ty - L2.y) * .25; L2.face = G.p.face; if (L2.draw > 0) L2.draw--;
  if (--L2.cd <= 0) { L2.cd = 130; const x = L2.x + BW / 2, y = L2.y + 8; let best = null, bd = 380; for (const t of targets()) { const d = Math.hypot(t.x - x, t.y - y); if (d < bd) { bd = d; best = t; } }
    if (best) { const d = bd || 1; L2.face = best.x > x ? 1 : -1; L2.draw = 14; G.shots.push({ kind: 'arrow', friendly: true, x, y, vx: (best.x - x) / d * 8, vy: (best.y - y) / d * 8, life: 70, dmg: 1, hitSet: new Set() }); sfx('arrow'); } }
  if (--L2.heal <= 0) { L2.heal = SAVE.easy ? 900 : 1400; if (G.hearts < G.maxH) { heal(1); say('Lakshmana: A healing lotus for you, brother!'); burst(G.p.x + BW / 2, G.p.y, 14, '#ff8fb8', 2); } } }
function updParts() { for (const q of G.parts) { q.x += q.vx; q.y += q.vy; q.vy += q.g; q.life--; if (q.smoke) q.r += .15; } G.parts = G.parts.filter(q => q.life > 0); if (G.parts.length > 500) G.parts.splice(0, G.parts.length - 500);
  for (const q of G.pops) { q.y -= .6; q.life--; } G.pops = G.pops.filter(q => q.life > 0); if (G.shake > 0) G.shake *= .85; if (G.shake < .3) G.shake = 0; if (G.flash > 0) G.flash--; }

// ---------------- bosses ----------------
function weakPoint(b) {
  if (b.type === 'simhika') return b.st === 'up' || b.st === 'rise' ? { x: b.x, y: b.y - 24, w: b.w, h: 70 } : null;
  if (b.type === 'surasa') return b.st === 'low' ? { x: b.hx - 40, y: b.hy - 30, w: 84, h: 60 } : null;
  if (b.type === 'brute') return { x: b.x, y: b.y, w: b.w, h: b.h };
  if (b.type === 'kumbha') return { x: b.x + 30, y: b.y, w: 70, h: 90 };
  if (b.type === 'meghnad') return b.vis > .5 ? { x: b.x - 6, y: b.y - 6, w: b.w + 12, h: b.h + 12 } : null;
  if (b.type === 'ravana') { if (b.phase === 1) return { x: b.v.x + b.v.w / 2 - 60, y: b.v.y + b.v.h / 2 - 10, w: 120, h: 40 }; if (b.phase === 2) return { x: b.x, y: b.y - 10, w: b.w, h: 60 }; if (b.phase === 3) return { x: b.x - 10, y: b.y - 20, w: b.w + 20, h: b.h + 20 }; }
  return null;
}
function bossHit(n, kind) { const b = G.boss; if (!b || b.dead || b.inv > 0) return;
  if (b.type === 'kumbha' && b.phase === 'sleep') { b.wake++; b.flash = 14; b.inv = 12; sfx('hit'); pop(b.x + 60, b.y - 10, b.wake < 3 ? 'Snore... ' + (3 - b.wake) + ' more!' : 'He is awake!', '#fff'); if (b.wake >= 3) { b.phase = 'awake'; b.cyc = 60; G.shake = 16; sfx('quake'); say('Kumbhakarna is awake! Aim for his head. Jump over his shockwaves!', true); } return; }
  if (b.type === 'ravana' && b.phase === 3) { if (kind !== 'brahma') { tipOnce('brahmaOnly', 'Only the Brahmastra can stop Ravana now!'); return; } return ravanaFall(); }
  if (b.type === 'ravana' && b.phase === 2) { b.heads = Math.max(0, b.heads - 1); b.flash = 20; b.inv = 26; sfx('hit'); G.shake = 6; pop(b.x + b.w / 2, b.y - 20, b.heads ? 'A head is dizzy! ' + b.heads + ' left' : 'All ten heads are dizzy!', '#ffe066');
    if (b.heads <= 0) { b.phase = 3; b.cyc = 0; G.brahmaDrop = { x: (G.arena.x0 + 14) * T, y: -40, vy: 1.2 }; sfx('bell'); say('The sage Agastya sends a gift: the Brahmastra! Grab the glowing arrow!', true); } return; }
  b.hp -= n; b.flash = 20; b.inv = b.type === 'brute' ? 40 : 24; sfx('hit'); G.shake = 8; burst(b.x + b.w / 2, b.y + 20, 16, ['#ffd23b', '#fff'], 4);
  if (b.type === 'ravana') { b.v.flash = 20; if (b.hp <= 0) { b.phase = 'lift'; b.cyc = 0; b.inv = 9999; sfx('boom'); say('The Pushpaka Vimana is damaged! Ravana jumps down...', true); } return; }
  if (b.type === 'surasa') { b.st = 'up'; b.cyc = 0; }
  if (b.type === 'simhika') { b.st = 'sink'; b.cyc = 0; }
  if (b.hp <= 0) bossDown(); }
function bossDown() { const b = G.boss; b.dead = true; music('play'); G.shake = 14; sfx('boom'); smoke(b.x + b.w / 2, b.y + b.h / 2); burst(b.x + b.w / 2, b.y + b.h / 2, 50, ['#ffd23b', '#ff8c1a', '#fff'], 5); G.arenaOn = false;
  const L = { simhika: 'Simhika sinks into the deep sea and lets Hanuman pass!', lankini: 'Lankini bows: "You are truly strong, Hanuman. Enter Lanka!"', guard: 'The guard runs away! Now go to Mata Sita under the tree.', kumbha: 'Kumbhakarna falls with a mighty THUD! The ground shakes one last time.', meghnad: 'Meghnad flees into the clouds. The path is clear!' }[b.type === 'brute' ? b.kind : b.type];
  if (b.type === 'surasa') { b.dead = false; b.st = 'open'; b.inv = 9999; G.orb = { x: (G.arena.x0 + 6) * T, y: 10 * T }; say('Surasa: "To pass, you must enter my mouth!" Grab the wind orb and become TINY, just like Hanuman did!', true); return; }
  if (L) say(L, true); }
function ravanaFall() { const b = G.boss; b.dead = true; b.phase = 4; G.flash = 30; G.shake = 20; sfx('boom'); sfx('conch'); burst(b.x + b.w / 2, b.y + b.h / 2, 90, ['#ffffff', '#fff6c0', '#ffd23b'], 6); G.gold = 1; say('Ravana is defeated! Good wins over evil. Jai Shri Ram!', true); G.arenaOn = false; setTimeout(() => { if (G && G.boss === b) finish(); }, 2600); }
function updBoss(shielding) {
  const b = G.boss; if (!b) return; const p = G.p, cx = p.x + BW / 2, A0 = G.arena, gy = 12 * T;
  if (b.flash > 0) b.flash--; if (b.inv > 0 && b.inv < 9000) b.inv--; if (b.atk > 0) b.atk--; if (b.v && b.v.flash > 0) b.v.flash--;
  if (G.orb && Math.abs(G.orb.x - cx) < 24 && Math.abs(G.orb.y - (p.y + BH / 2)) < 30) { G.orb = null; G.tiny = true; sfx('herb'); burst(cx, p.y, 20, '#c8f0ff', 3); say('You are tiny! Fly into Surasa\'s open mouth and out again!', true); }
  if (G.brahmaDrop) { const d = G.brahmaDrop; if (d.y < gy - 40) d.y += d.vy; if (Math.abs(d.x - cx) < 26 && Math.abs(d.y - (p.y + BH / 2)) < 40) { G.brahmaDrop = null; G.brahma = true; sfx('bell'); say('Hold 🏹 until the arrow glows white, then let go!', true); } }
  if (b.dead) return;
  if (!b.active) { if (cx > (A0.x0 + 2) * T) { b.active = true; G.arenaOn = true; sfx('boss'); music('boss'); say(b.name + '!', false); G.bossIntro = 120; } else return; }
  if (G.bossIntro > 0) G.bossIntro--;
  b.t++; b.cyc++;
  const rage = b.hp != null && b.max0 ? 1 : 1; if (!b.max0) { b.max0 = b.hp; b.max = b.hp; }
  if (b.type === 'simhika') {
    const pools = A0.pools, px = pools[b.pool] * T + 16;
    if (b.st === 'hide') { b.y = gy + 20; if (b.cyc > 70) { b.pool = Math.abs(cx - (pools[0] * T + 16)) < Math.abs(cx - (pools[1] * T + 16)) ? 0 : 1; b.x = pools[b.pool] * T + 16 - b.w / 2; b.st = 'rise'; b.cyc = 0; } }
    else if (b.st === 'rise') { b.y = gy + 20 - Math.min(1, b.cyc / 40) * 84; if (b.cyc >= 40) { b.st = 'up'; b.cyc = 0; } }
    else if (b.st === 'up') { if (b.cyc % 55 === 25) { const dx = cx - (b.x + b.w / 2); G.shots.push({ kind: 'orb', x: b.x + b.w / 2, y: b.y, vx: Math.max(-4, Math.min(4, dx / 50)), vy: -6, g: .16, life: 160 }); } if (b.cyc > 160) { b.st = 'sink'; b.cyc = 0; } }
    else if (b.st === 'sink') { b.y = Math.min(gy + 20, b.y + 3); if (b.cyc > 40) { b.st = 'hide'; b.cyc = 0; } }
    if (b.t % 150 === 60 && p.onG) { G.grabs.push({ x: cx, y: p.y + BH, t: 0 }); }
    if (b.st === 'up' && hit(pbox(p), { x: b.x + 10, y: b.y + 30, w: b.w - 20, h: 60 }) && !(p.vy > 0 && p.y + BH < b.y + 20)) hurt(b);
    if ((b.st === 'up' || b.st === 'rise') && p.vy > 0 && hit(pbox(p), { x: b.x, y: b.y - 26, w: b.w, h: 30 })) { bossHit(1); p.vy = -10; p.pound = false; }
  }
  else if (b.type === 'surasa') {
    const lowX = (A0.x0 + 20) * T + 10, lowY = gy - 40, upX = (A0.x0 + 27) * T, upY = 5 * T;
    if (b.st === 'up') { b.hx += (upX - b.hx) * .06; b.hy += (upY - b.hy) * .06; b.mouth = Math.max(0, b.mouth - .05);
      if (b.cyc % 60 === 30) { const dx = cx - b.hx; G.shots.push({ kind: 'orb', x: b.hx - 30, y: b.hy + 10, vx: Math.max(-6, dx / 60), vy: -3, g: .14, life: 200 }); b.mouth = .6; }
      if (b.cyc > 170) { b.st = 'inhale'; b.cyc = 0; } }
    else if (b.st === 'inhale') { b.mouth = Math.min(1, b.mouth + .05); if (p.onG || true) p.x += 1.1; if (G.t % 3 === 0) G.parts.push({ x: cx + rnd(-60, 0), y: p.y + rnd(-30, 30), vx: 4, vy: 0, life: 20, col: 'rgba(255,255,255,.6)', r: 2, g: 0 }); if (b.cyc === 1) say('Surasa breathes in! Run the other way!'); if (b.cyc > 90) { b.st = 'low'; b.cyc = 0; } }
    else if (b.st === 'low') { b.hx += (lowX - b.hx) * .1; b.hy += (lowY - b.hy) * .1; b.mouth = Math.max(0, b.mouth - .08); if (b.cyc === 20) tipOnce('surasaLow', 'Now! Hit Surasa\'s head with your gada!'); if (b.cyc > 120) { b.st = 'up'; b.cyc = 0; } }
    else if (b.st === 'open') { b.hx += (lowX + 10 - b.hx) * .08; b.hy += (gy - 52 - b.hy) * .08; b.mouth = Math.min(1, b.mouth + .05);
      if (G.tiny && Math.abs(cx - (b.hx - 26)) < 30 && Math.abs(p.y + BH / 2 - (b.hy + 12)) < 40) { b.dead = true; G.tiny = false; sfx('herb'); burst(b.hx, b.hy, 50, ['#9affb0', '#fff6a0', '#ffd23b'], 5); say('Surasa smiles: "Clever Hanuman! You passed my test. Go to Lanka with my blessing!"', true); setTimeout(() => { if (G && G.boss === b) finish(); }, 2200); } }
    b.x = b.hx - b.w / 2; b.y = b.hy - b.h / 2;
  }
  else if (b.type === 'brute') {
    const dx = cx - (b.x + b.w / 2), sp = (b.hp < b.max / 2 ? 1.5 : 1.1) * (SAVE.easy ? .8 : 1);
    if (b.st === 'walk') { b.face = dx > 0 ? 1 : -1; b.vx = b.face * sp; b.x += b.vx; if (b.cyc > 70) { b.cyc = 0; b.vx = 0; const r = Math.random(); b.st = Math.abs(dx) > 220 && r < .5 ? 'jump' : b.kind === 'guard' && r < .7 ? 'throw' : 'slam'; if (b.st === 'jump') { b.vy = -11; b.vx = Math.max(-4, Math.min(4, dx / 40)); } if (b.st === 'slam') b.atk = 30; } }
    else if (b.st === 'slam') { if (b.atk === 1) { sfx('quake'); G.shake = 10; G.waves.push({ x: b.x + b.w / 2 + b.face * 40, y: gy, dir: 1, sp: 4, life: 120 }, { x: b.x + b.w / 2 + b.face * 40, y: gy, dir: -1, sp: 4, life: 120 }); } if (b.cyc > 50) { b.st = 'walk'; b.cyc = 0; } }
    else if (b.st === 'throw') { if (b.cyc === 15) { b.atk = 20; G.shots.push({ kind: 'spear', x: b.x + b.w / 2, y: b.y + 40, vx: b.face * 5, vy: 0, life: 140 }); } if (b.cyc > 45) { b.st = 'walk'; b.cyc = 0; } }
    else if (b.st === 'jump') { b.vy += .5; b.x += b.vx; b.y += b.vy; if (b.y >= gy - b.h) { b.y = gy - b.h; b.vy = 0; b.st = 'walk'; b.cyc = 0; sfx('quake'); G.shake = 10; G.waves.push({ x: b.x + b.w / 2, y: gy, dir: 1, sp: 4, life: 110 }, { x: b.x + b.w / 2, y: gy, dir: -1, sp: 4, life: 110 }); } }
    b.x = Math.max((A0.x0) * T, Math.min((A0.x1 - 1) * T - b.w, b.x));
    if (hit(pbox(p), { x: b.x + 6, y: b.y + 10, w: b.w - 12, h: b.h - 10 })) { if (p.vy > 0 && p.y + BH < b.y + 30) { bossHit(1); p.vy = -10; p.pound = false; } else hurt(b); }
  }
  else if (b.type === 'kumbha') {
    if (b.phase === 'sleep') { if (b.cyc % 150 === 0 && cx > b.x - 360) { p.vx -= 5; say('SNORE! Kumbhakarna\'s snore blows you back. Wake him up with arrows!'); for (let i = 0; i < 12; i++) G.parts.push({ x: b.x + rnd(-20, 20), y: b.y + 60 + rnd(-10, 10), vx: -rnd(3, 6), vy: rnd(-.5, .5), life: 40, col: 'rgba(255,255,255,.6)', r: 3, g: 0 }); } }
    else { const fast = b.hp < b.max / 2 ? .7 : 1, period = Math.round(170 * fast * (SAVE.easy ? 1.25 : 1));
      if (b.cyc >= period) { b.cyc = 0; const r = Math.random(); b.mv = r < .4 ? 'stomp' : r < .7 ? 'swing' : 'throw'; b.atk = 40; }
      if (b.atk === 1) { if (b.mv === 'stomp') { sfx('quake'); G.shake = 16; G.waves.push({ x: b.x + 10, y: gy, dir: -1, sp: 4.5, life: 200 }); }
        else if (b.mv === 'throw') { const dx = cx - b.x; G.shots.push({ kind: 'boulder', x: b.x + 10, y: b.y + 60, vx: Math.max(-8, dx / 70), vy: -7, g: .2, life: 200 }); }
        else { G.sweep = 14; sfx('swing'); } }
      if (G.sweep > 0) { G.sweep--; if (hit(pbox(p), { x: b.x - 170, y: gy - 46, w: 180, h: 46 })) hurt({ x: b.x, w: 0 }); } }
    if (hit(pbox(p), { x: b.x + 10, y: b.y + 90, w: b.w - 20, h: b.h - 90 })) { hurt({ x: b.x + b.w, w: 0 }); p.x = Math.min(p.x, b.x - BW - 2); }
  }
  else if (b.type === 'meghnad') {
    if (b.st === 'hidden') { b.vis = Math.max(.06, b.vis - .05); b.x += (b.tx - b.x) * .03; b.y += (b.ty - b.y) * .03; if (b.cyc > 90) { b.st = 'appear'; b.cyc = 0; } }
    else if (b.st === 'appear') { b.vis = Math.min(1, b.vis + .04); if (b.vis >= 1) { b.st = 'shown'; b.cyc = 0; } }
    else if (b.st === 'shown') { b.face = cx > b.x ? 1 : -1; if (b.cyc === 25 || b.cyc === 75) { b.atk = 16; const ox = b.x + b.w / 2, oy = b.y + 30, dx = cx - ox, dy = p.y + 10 - oy, d = Math.hypot(dx, dy) || 1; for (const a of [-.18, 0, .18]) { const c = Math.cos(a), s = Math.sin(a), vx = (dx / d * c - dy / d * s) * 4.4, vy = (dx / d * s + dy / d * c) * 4.4; G.shots.push({ kind: 'earrow', x: ox, y: oy, vx, vy, life: 200 }); } sfx('arrow'); }
      if (b.cyc > 115) { b.st = 'fade'; b.cyc = 0; } }
    else if (b.st === 'fade') { b.vis -= .05; if (b.vis <= .06) { b.st = 'hidden'; b.cyc = 0; b.tx = (A0.x0 + 3 + Math.random() * 27) * T; b.ty = (1.5 + Math.random() * 4) * T; } }
    if (b.t % 210 === 100) G.bolts.push({ x: cx, t: 0, warn: SAVE.easy ? 70 : 55 });
  }
  else if (b.type === 'ravana') {
    const v = b.v;
    if (b.phase === 1) { v.x = (A0.x0 + 16) * T - v.w / 2 + Math.sin(b.t * .012) * 11 * T; v.y = 1.2 * T + Math.sin(b.t * .03) * 14;
      if (b.cyc % (SAVE.easy ? 140 : 105) === 50) { const ox = v.x + v.w / 2, oy = v.y + v.h, dx = cx - ox, dy = p.y - oy, d = Math.hypot(dx, dy) || 1; G.shots.push({ kind: 'fspear', x: ox, y: oy, vx: dx / d * 4.2, vy: dy / d * 4.2, life: 220 }); sfx('fire'); }
      if (b.t % 230 === 140) G.bolts.push({ x: cx, t: 0, warn: SAVE.easy ? 70 : 55 });
      if (b.t === 60) tipOnce('rav1', 'Shoot the glowing gems! Block his flaming spears with 🛡 to send them back!'); }
    else if (b.phase === 'lift') { v.y -= 2.4; v.rider = false; if (b.cyc === 30) { b.x = v.x + v.w / 2; b.y = v.y; } if (b.cyc > 30) { b.vy = (b.vy || 0) + .5; b.y = Math.min(gy - b.h, b.y + b.vy); } if (b.cyc > 90) { b.phase = 2; b.cyc = 0; b.inv = 0; G.shake = 14; sfx('quake'); say('Ravana shows his ten heads! Each arrow makes one head dizzy.', true); } }
    else if (b.phase === 2 || b.phase === 3) { const dx = cx - (b.x + b.w / 2), tired = b.phase === 3, sp = tired ? .4 : (1 + (10 - b.heads) * .1) * (SAVE.easy ? .8 : 1);
      if (!b.st || b.st === 'walk') { b.st = 'walk'; b.face = dx > 0 ? 1 : -1; b.vx = Math.abs(dx) > 60 ? b.face * sp : 0; b.x += b.vx;
        if (b.cyc > (tired ? 160 : Math.max(50, 90 - (10 - b.heads) * 4))) { b.cyc = 0; b.vx = 0; const r = Math.random(); b.st = r < .45 ? 'swing' : r < .8 ? 'throw' : 'jump'; if (b.st === 'swing') b.atk = 30; if (b.st === 'jump') { b.vy = -11; b.jvx = Math.max(-4, Math.min(4, dx / 40)); } } }
      else if (b.st === 'swing') { if (b.atk === 1) { sfx('quake'); G.shake = 8; G.waves.push({ x: b.x + b.w / 2 + b.face * 30, y: gy, dir: b.face, sp: 4.5, life: 120 }); } if (b.cyc > 45) { b.st = 'walk'; b.cyc = 0; } }
      else if (b.st === 'throw') { if (b.cyc === 12) { b.atk = 16; const ox = b.x + b.w / 2, oy = b.y + 30, dx2 = cx - ox, dy2 = p.y + 10 - oy, d = Math.hypot(dx2, dy2) || 1; G.shots.push({ kind: 'fspear', x: ox, y: oy, vx: dx2 / d * 5, vy: dy2 / d * 5, life: 200 }); sfx('fire'); } if (b.cyc > 40) { b.st = 'walk'; b.cyc = 0; } }
      else if (b.st === 'jump') { b.vy += .5; b.x += b.jvx; b.y += b.vy; if (b.y >= gy - b.h) { b.y = gy - b.h; b.vy = 0; b.st = 'walk'; b.cyc = 0; sfx('quake'); G.shake = 10; G.waves.push({ x: b.x + b.w / 2, y: gy, dir: 1, sp: 4, life: 100 }, { x: b.x + b.w / 2, y: gy, dir: -1, sp: 4, life: 100 }); } }
      b.x = Math.max(A0.x0 * T, Math.min((A0.x1 - 1) * T - b.w, b.x));
      if (hit(pbox(p), { x: b.x + 8, y: b.y + 20, w: b.w - 16, h: b.h - 20 })) hurt(b);
      if (b.phase === 3 && b.t % 260 === 0) G.bolts.push({ x: cx, t: 0, warn: 70 }); }
  }
}

// ---------------- camera & drawing ----------------
function placeCam(snap) { const A0 = G.arena, tz = G.arenaOn ? Math.max(SS * .6, Math.min(SS, VW / ((A0.x1 - A0.x0 + 3) * T))) : SS; G.z = snap || !G.z ? tz : G.z + (tz - G.z) * .05;
  const S = G.z, p = G.p, vw = VW / S, vh = VH / S, W2 = G.w * T, H2 = H * T;
  let tx = p.x + BW / 2 - vw * .42 + p.face * 30, ty = p.y + BH / 2 - vh * .55;
  const minX = G.arenaOn ? (G.arena.x0 - 1) * T : 0; tx = Math.max(minX, Math.min(W2 - vw, tx)); if (W2 < vw) tx = (W2 - vw) / 2;
  ty = vh >= H2 ? H2 - vh : Math.max(0, Math.min(H2 - vh, ty));
  if (snap) { G.cam.x = tx; G.cam.y = ty; } else { G.cam.x += (tx - G.cam.x) * .14; G.cam.y += (ty - G.cam.y) * .1; } }
function drawTiles(th, t) { const S = G.z, c = G.cam, vw = VW / S, vh = VH / S, x0 = Math.max(0, Math.floor(c.x / T) - 1), x1 = Math.min(G.w - 1, Math.ceil((c.x + vw) / T) + 1), y0 = Math.max(0, Math.floor(c.y / T) - 1), y1 = Math.min(H - 1, Math.ceil((c.y + vh) / T)), ram = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const ch = tileAt(x, y); if (ch === '.') continue; let above = false, info = null;
    if (ch === '#') above = !solidAt(x, y - 1); else if (ch === '~' || ch === 'L') above = tileAt(x, y - 1) === ch;
    if (ch === 'R') info = { first: tileAt(x - 1, y) !== 'R' && tileAt(x + 1, y) === 'R' };
    else if (ch === 'X') info = { wood: G.hero === 'r' };
    else if (ch === 'C') { const s = G.crum.get(k2(x, y)); info = { shake: s && !s.gone }; }
    else if (ch === 'D') info = { on: G.arenaOn };
    else if (ch === 'J') info = { sq: G.p.onG && Math.floor((G.p.x + BW / 2) / T) === x && Math.floor((G.p.y + BH) / T) === y + 1 };
    A.tile(ctx, th, ch, x * T, y * T, t, above, info); if (ch === 'R' && info.first) ram.push([x * T, y * T]); }
  for (const [x, y] of ram) A.ramText(ctx, x, y, t); }
function drawHeroAt(kind, x, y, o) { A.HERO[kind](ctx, x, y, o); }
function render() {
  if (DW) return drawDiwali(); if (SC) return drawScene(); if (!G) return drawTitle();
  const S = G.z, th = A.TH[G.L.theme], t = G.t, vw = VW / S, vh = VH / S;
  ctx.setTransform(DPR * S, 0, 0, DPR * S, 0, 0); A.scenery(ctx, th, vw, vh, G.cam.x, G.cam.y, t);
  if (G.gold) { ctx.fillStyle = `rgba(255,214,110,${Math.min(.55, G.gold * .004)})`; ctx.fillRect(0, 0, vw, vh); G.gold++; }
  const sh = G.shake ? (Math.random() - .5) * G.shake : 0;
  ctx.setTransform(DPR * S, 0, 0, DPR * S, Math.round((-G.cam.x + sh) * S * DPR), Math.round((-G.cam.y + sh * .5) * S * DPR));
  if (G.exit) { if (G.L.end === 'mountain') A.mountain(ctx, G.exit.x, G.exit.y, t); else A.gate(ctx, G.exit.x, G.exit.y, t, !G.boss || G.boss.dead); }
  if (G.sita) A.ashoka(ctx, G.sita.x + 30, G.sita.y, t);
  drawTiles(th, t);
  for (const m of G.movers) { ctx.fillStyle = th.cloudPlank ? '#fff' : '#a07a48'; A.rr(ctx, m.x, m.y, m.w, 12, 5); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(m.x + 3, m.y + 2, m.w - 6, 2); ctx.fillStyle = '#ffcf3f'; for (let k = 0; k < m.w / 16; k++) A.circ(ctx, m.x + 8 + k * 16, m.y + 7, 1.6, '#ffcf3f'); }
  for (const f of G.flags) A.flag(ctx, f.x, f.y, f.on, t);
  for (const l of G.lads) A.laddoo(ctx, l.x, l.y, t, l.ph);
  for (const l of G.lotus) A.lotus(ctx, l.x, l.y, t);
  for (const h of G.herbs) A.herb(ctx, h.x, h.y, t, G.hero === 'r' ? 2 : 1);
  if (G.scroll && !G.scroll.got) A.scroll(ctx, G.scroll.x, G.scroll.y, t);
  if (G.orb) { A.herb(ctx, G.orb.x, G.orb.y, t, 1); ctx.fillStyle = '#fff'; ctx.font = '800 9px system-ui'; ctx.textAlign = 'center'; ctx.fillText('WIND ORB', G.orb.x, G.orb.y - 18); }
  if (G.brahmaDrop) { const d = G.brahmaDrop; const g2 = ctx.createRadialGradient(d.x, d.y, 2, d.x, d.y, 40); g2.addColorStop(0, 'rgba(255,255,255,1)'); g2.addColorStop(1, 'rgba(255,230,120,0)'); ctx.fillStyle = g2; ctx.fillRect(d.x - 40, d.y - 40, 80, 80); A.line(ctx, [d.x - 18, d.y + 14, d.x + 18, d.y - 14], '#fff6c0', 3); A.circ(ctx, d.x + 18, d.y - 14, 4, '#ffffff'); }
  for (const g of G.grabs) { const k = Math.min(1, g.t / 55); ctx.fillStyle = `rgba(20,10,40,${.25 + k * .45})`; A.ell(ctx, g.x, g.y - 2, 10 + k * 16, 5 + k * 3); ctx.fill(); if (g.t >= 55) { const up = Math.min(1, (g.t - 55) / 8) * 44; ctx.fillStyle = '#2f6a80'; A.rr(ctx, g.x - 8, g.y - up, 16, up, 6); ctx.fill(); for (let k2_ = 0; k2_ < 4; k2_++) A.circ(ctx, g.x - 6 + k2_ * 4, g.y - up, 3, '#2f6a80'); } }
  for (const b of G.bolts) { if (b.t < b.warn) { const a = .3 + .3 * Math.sin(b.t * .5); ctx.fillStyle = `rgba(255,240,120,${a})`; A.ell(ctx, b.x, 12 * T - 2, 22, 6); ctx.fill(); A.cloud(ctx, b.x - 30, G.cam.y + 30, 20, 'rgba(60,60,90,.8)'); } else { ctx.strokeStyle = '#fffbe0'; ctx.lineWidth = 4; ctx.beginPath(); let y = G.cam.y, x = b.x; ctx.moveTo(x, y); while (y < 12 * T) { y += 28; x = b.x + rnd(-12, 12); ctx.lineTo(x, y); } ctx.stroke(); ctx.lineWidth = 1.5; ctx.strokeStyle = '#a0c8ff'; ctx.stroke(); } }
  drawBoss(t);
  for (const e of G.enemies) if (!e.dead && Math.abs(e.x - G.cam.x - vw / 2) < vw) A.demon(ctx, e, t, (G.p.x > e.x ? 1 : -1) * (e.face || -1));
  if (G.laks) drawHeroAt('lakshmana', G.laks.x + BW / 2, G.laks.y + BH, { face: G.laks.face, t, run: Math.abs(G.p.vx) > .5, air: false, draw: G.laks.draw > 0 ? 1 : 0 });
  if (G.sita) drawHeroAt('sita', G.sita.x, G.sita.y, { face: -1, t, glow: G.boss && G.boss.dead });
  drawPlayer(t);
  for (const s of G.shots) drawShot(s, t);
  for (const w of G.waves) { ctx.fillStyle = w.friendly ? 'rgba(255,240,180,.7)' : 'rgba(170,130,80,.85)'; ctx.beginPath(); ctx.moveTo(w.x - 14, w.y); ctx.quadraticCurveTo(w.x, w.y - 26, w.x + 14, w.y); ctx.fill(); }
  for (const q of G.parts) { ctx.globalAlpha = Math.min(1, q.life / 20); A.circ(ctx, q.x, q.y, q.r, q.col); } ctx.globalAlpha = 1;
  ctx.textAlign = 'center'; for (const q of G.pops) { ctx.globalAlpha = Math.min(1, q.life / 20); ctx.font = '900 13px system-ui,sans-serif'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.strokeText(q.txt, q.x, q.y); ctx.fillStyle = q.col; ctx.fillText(q.txt, q.x, q.y); } ctx.globalAlpha = 1;
  ctx.setTransform(DPR * S, 0, 0, DPR * S, 0, 0); A.weather(ctx, th, vw, vh, t);
  if (G.flash) { ctx.fillStyle = `rgba(255,255,255,${G.flash / 14})`; ctx.fillRect(0, 0, vw, vh); }
  drawHUD();
}
let TT = 0;
function drawTitle() { TT++; const K = VH / 420, vw = VW / K, vh = VH / K; ctx.setTransform(DPR * K, 0, 0, DPR * K, 0, 0); A.scenery(ctx, A.TH.sunsetsea, vw, vh, TT * 1.2, 60, TT);
  const x = ((TT * 2.2) % (vw + 200)) - 100, y = vh * .42 + Math.sin(TT * .03) * 24; ctx.save(); ctx.translate(x, y); ctx.scale(2, 2); A.HERO.hanuman(ctx, 0, 0, { face: 1, t: TT, fly: true }); ctx.restore();
  for (let i = 0; i < 6; i++) { const px = x - 30 - i * 16, py = y - 30 + Math.sin(TT * .1 + i) * 4; ctx.globalAlpha = .5 - i * .07; A.circ(ctx, px, py, 4 - i * .4, '#fff'); } ctx.globalAlpha = 1; }
function drawPlayer(t) { const p = G.p; if (G.inv > 0 && (G.inv >> 2) % 2 && G.state === 'play') return;
  const o = { face: p.face, t, run: p.onG && Math.abs(p.vx) > .4, air: !p.onG, fly: p.flying && p.vy < 2, pound: p.pound, glow: G.power > 0 && (G.power > 90 || (G.power >> 3) % 2), scale: G.tiny ? .45 : G.power > 0 && G.hero === 'h' ? 1.6 : 1 };
  if (G.hero === 'h') { o.swing = G.swingT > 0 ? 1 - G.swingT / 18 : -1; drawHeroAt('hanuman', p.x + BW / 2, p.y + BH, o); }
  else { o.draw = Math.min(1, G.charge / 20); o.fireGlow = G.brahma && G.charge >= 60 ? 2 : G.charge >= 34 ? 1 : 0; o.shield = G.shieldT > 0; drawHeroAt('rama', p.x + BW / 2, p.y + BH, o);
    if (G.brahma) { const g2 = ctx.createRadialGradient(p.x + BW / 2, p.y + 10, 2, p.x + BW / 2, p.y + 10, 30); g2.addColorStop(0, 'rgba(255,255,255,.5)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g2; ctx.fillRect(p.x - 20, p.y - 20, 60, 60); } } }
function drawShot(s, t) { ctx.save(); ctx.translate(s.x, s.y); const a = Math.atan2(s.vy, s.vx); ctx.rotate(a);
  if (s.kind === 'arrow' || s.kind === 'earrow') { A.line(ctx, [-12, 0, 8, 0], s.kind === 'earrow' ? '#6a4a8a' : '#c8a060', 2); ctx.fillStyle = s.kind === 'earrow' ? '#d0b0ff' : '#e0e0e0'; ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(6, -3.5); ctx.lineTo(6, 3.5); ctx.fill(); ctx.fillStyle = s.friendly ? '#e8243c' : '#6a4a8a'; ctx.fillRect(-13, -2.5, 4, 5); }
  else if (s.kind === 'fire') { const g2 = ctx.createRadialGradient(6, 0, 1, 6, 0, 14); g2.addColorStop(0, '#fff6c0'); g2.addColorStop(.4, '#ff9a2a'); g2.addColorStop(1, 'rgba(255,80,20,0)'); ctx.fillStyle = g2; ctx.fillRect(-12, -14, 30, 28); A.line(ctx, [-12, 0, 10, 0], '#c8a060', 2.4); }
  else if (s.kind === 'brahma') { const g2 = ctx.createRadialGradient(0, 0, 2, 0, 0, 46); g2.addColorStop(0, '#ffffff'); g2.addColorStop(.4, 'rgba(255,240,170,.9)'); g2.addColorStop(1, 'rgba(255,200,80,0)'); ctx.fillStyle = g2; ctx.fillRect(-50, -46, 100, 92); A.line(ctx, [-30, 0, 24, 0], '#ffffff', 5); }
  else if (s.kind === 'spear' || s.kind === 'fspear') { A.line(ctx, [-18, 0, 10, 0], '#7a5a30', 2.4); ctx.fillStyle = s.kind === 'fspear' ? '#ffb347' : '#d0d4dc'; ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(8, -4); ctx.lineTo(8, 4); ctx.fill();
    if (s.kind === 'fspear' || s.reflected) { const g2 = ctx.createRadialGradient(12, 0, 1, 12, 0, 12); g2.addColorStop(0, s.reflected ? 'rgba(255,255,200,.9)' : 'rgba(255,170,40,.9)'); g2.addColorStop(1, 'rgba(255,100,20,0)'); ctx.fillStyle = g2; ctx.fillRect(0, -12, 26, 24); } }
  else if (s.kind === 'fireball') { const g2 = ctx.createRadialGradient(0, 0, 1, 0, 0, 11); g2.addColorStop(0, '#fff3b0'); g2.addColorStop(.5, '#ff8a1a'); g2.addColorStop(1, 'rgba(200,40,0,0)'); ctx.fillStyle = g2; ctx.fillRect(-12, -12, 24, 24); }
  else if (s.kind === 'orb') { A.circ(ctx, 0, 0, 8, 'rgba(120,200,255,.75)'); A.circ(ctx, -2, -2, 3, 'rgba(255,255,255,.9)'); }
  else if (s.kind === 'boulder') { ctx.rotate(t * .2); A.circ(ctx, 0, 0, 12, '#7a6a5a'); A.circ(ctx, -4, -3, 3, '#9a8a7a'); }
  ctx.restore(); }
function drawBoss(t) { const b = G.boss; if (!b) return; if (b.dead && b.type !== 'ravana' && b.type !== 'surasa') return;
  if (b.type === 'simhika') { if (b.st !== 'hide') { ctx.save(); ctx.beginPath(); ctx.rect(b.x - 60, 0, b.w + 120, 12 * T + 6); ctx.clip(); A.simhika(ctx, b, t); ctx.restore(); } }
  else if (b.type === 'surasa') { if (!b.dead || b.st === 'open') A.surasa(ctx, b, t); }
  else if (b.type === 'brute') A.brute(ctx, b, t, b.kind);
  else if (b.type === 'kumbha') { A.kumbha(ctx, b, t); if (G.sweep > 0) { ctx.fillStyle = 'rgba(255,230,160,.5)'; ctx.fillRect(b.x - 170, 12 * T - 40, 180, 40); } }
  else if (b.type === 'meghnad') A.meghnad(ctx, b, t);
  else if (b.type === 'ravana') { if (b.phase === 1 || b.phase === 'lift') A.vimana(ctx, b.v, t, b.phase === 1); if (b.phase !== 1 && !(b.phase === 'lift' && b.cyc < 30)) { if (b.dead) { ctx.globalAlpha = Math.max(0, 1 - G.gold * .01); } A.ravana(ctx, b, t); ctx.globalAlpha = 1; } }
}
function drawHUD() { ctx.setTransform(DPR, 0, 0, DPR, 0, 0); const sc = Math.max(.8, Math.min(1.3, VH / 560)); ctx.save(); ctx.scale(sc, sc); const W2 = VW / sc;
  let x = 14, y = 34; for (let i = 0; i < G.maxH; i++) { ctx.font = '22px system-ui'; ctx.globalAlpha = i < G.hearts ? 1 : .25; ctx.fillText('❤️', x + i * 26, y); } ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(255,255,255,.9)'; A.rr(ctx, 12, 46, 112, 26, 13); ctx.fill(); A.laddoo(ctx, 26, 59, 0, 0); ctx.fillStyle = '#5a3a10'; ctx.font = '900 15px system-ui,sans-serif'; ctx.textAlign = 'left'; ctx.fillText(G.got + ' / ' + G.total, 40, 64);
  ctx.globalAlpha = G.found ? 1 : .3; A.scroll(ctx, 142, 58, 0); ctx.globalAlpha = 1;
  if (G.hero === 'h') { const m = G.p.meter / PHY.meter; ctx.fillStyle = 'rgba(0,0,0,.35)'; A.rr(ctx, 12, 80, 112, 12, 6); ctx.fill(); ctx.fillStyle = m > .25 ? '#8ee6ff' : '#ff9a7a'; A.rr(ctx, 12, 80, Math.max(6, 112 * m), 12, 6); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = '800 9px system-ui'; ctx.fillText('WIND', 130, 90); }
  if (G.hero === 'r' && (G.charge > 0 || G.brahma)) { const need = G.brahma ? 60 : 34, m = Math.min(1, G.charge / need); ctx.fillStyle = 'rgba(0,0,0,.35)'; A.rr(ctx, 12, 80, 112, 12, 6); ctx.fill(); ctx.fillStyle = m >= 1 ? (G.brahma ? '#ffffff' : '#ff9a2a') : '#ffd23b'; A.rr(ctx, 12, 80, Math.max(6, 112 * m), 12, 6); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = '800 9px system-ui'; ctx.fillText(G.brahma ? 'BRAHMASTRA' : 'FIRE ARROW', 130, 90); }
  if (G.power > 0) { ctx.fillStyle = '#fff6a0'; ctx.font = '900 13px system-ui'; ctx.fillText((G.hero === 'h' ? '🌿 GIANT ' : '☀️ GLOW ') + Math.ceil(G.power / 60) + 's', 14, 112); }
  const b = G.boss; if (b && b.active && !b.dead && b.max) { const bw = Math.min(360, W2 - 200), bx = (W2 - bw) / 2; ctx.fillStyle = '#fff'; ctx.font = '900 14px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.5)';
    const label = b.type === 'ravana' && b.phase !== 1 ? 'Ravana: ' + (b.phase === 3 ? 'use the Brahmastra!' : b.heads + ' heads awake') : b.type === 'kumbha' && b.phase === 'sleep' ? 'Kumbhakarna is asleep... wake him!' : b.name; ctx.strokeText(label, W2 / 2, 22); ctx.fillText(label, W2 / 2, 22);
    if (b.type === 'ravana' && b.phase !== 1) A.hpBar(ctx, { hp: b.heads, max: 10 }, bx, 30, bw); else A.hpBar(ctx, b, bx, 30, bw); }
  const name = 'Level ' + (G.li + 1) + ': ' + G.L.name; if (G.intro > 0) { const a = Math.min(1, G.intro / 30); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.font = '900 26px system-ui,sans-serif'; ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(40,10,0,.6)'; const yy = VH / sc * .3; ctx.strokeText(name, W2 / 2, yy); ctx.fillStyle = '#ffe08a'; ctx.fillText(name, W2 / 2, yy);
    ctx.font = '800 15px system-ui,sans-serif'; wrapText(G.L.tip, W2 / 2, yy + 30, Math.min(520, W2 - 40), 20, '#fff'); ctx.globalAlpha = 1; }
  if (G.msg) { ctx.globalAlpha = Math.min(1, G.msg.life / 20); ctx.font = '800 15px system-ui,sans-serif'; ctx.textAlign = 'center'; const mw = Math.min(560, W2 - 120); const lines = wrapLines(G.msg.t, mw - 24); const hh = lines.length * 20 + 14, my = b && b.active && !b.dead ? 50 : 16;
    ctx.fillStyle = 'rgba(255,250,235,.95)'; A.rr(ctx, W2 / 2 - mw / 2, my, mw, hh, 14); ctx.fill(); ctx.fillStyle = '#4a2a10'; lines.forEach((l, i) => ctx.fillText(l, W2 / 2, my + 22 + i * 20)); ctx.globalAlpha = 1; }
  ctx.restore(); }
function wrapLines(text, maxW) { const words = String(text).split(' '), out = []; let cur = ''; for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; }
function wrapText(text, x, y, maxW, lh, col) { const lines = wrapLines(text, maxW); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.55)'; lines.forEach((l, i) => { ctx.strokeText(l, x, y + i * lh); ctx.fillStyle = col; ctx.fillText(l, x, y + i * lh); }); return lines.length; }

let last = 0, acc = 0;
function loop(ts) { requestAnimationFrame(loop); const dt = Math.min(100, ts - (last || ts)); last = ts; acc += dt; let n = 0; while (acc >= 1000 / 60 && n < 5) { update(); acc -= 1000 / 60; n++; } try { render(); } catch (e) { console.error(e); } }
requestAnimationFrame(loop);

// ---------------- story scenes ----------------
const SCENES = {
  intro: { bg: 'kishkindha', actors: [['rama', .3, 1], ['lakshmana', .17, 1], ['hanuman', .7, -1]], lines: [
    ['', 'Long ago, the demon king Ravana took Princess Sita away to his island kingdom of Lanka.'],
    ['', 'Prince Rama and his brother Lakshmana searched far and wide, and made friends with the vanaras of Kishkindha.'],
    ['rama', 'Brave Hanuman, Sita has been taken across the great ocean to Lanka. Take my royal ring as proof of who you are. Find her, and tell her I am on my way.'],
    ['hanuman', 'Jai Shri Ram! Nothing will stop me until I find Mata Sita and bring back word of her safety.'],
    ['lakshmana', 'Go with the wind, Hanuman. You are the son of Vayu!'] ] },
  sita: { bg: 'garden', actors: [['hanuman', .35, 1], ['sita', .66, -1]], tree: 1, lines: [
    ['hanuman', 'Mother Sita, do not worry! Lord Rama has sent me. Here is his ring.'],
    ['hanuman', 'He is gathering a great army and will come to rescue you very soon.'],
    ['sita', 'Bless you, brave Hanuman! Take my hair jewel, my chudamani, to Rama. Tell him I wait for him with hope and courage.'] ] },
  report: { bg: 'kishkindha', actors: [['rama', .3, 1], ['lakshmana', .17, 1], ['hanuman', .7, -1]], lines: [
    ['', 'Hanuman leaps back across the ocean.'],
    ['hanuman', 'Prabhu, I have found Mata Sita in Ashoka Vatika! Here is her chudamani. She waits for you.'],
    ['rama', 'Well done, Hanuman! Now we will build a bridge across the sea and bring Sita home.'],
    ['', 'Chapter 2: Rama\'s Rescue. Now you play as Rama, with Lakshmana at your side!'] ] },
  hurt: { bg: 'battle', actors: [['rama', .3, 1], ['lakshmana', .5, -1], ['hanuman', .75, -1]], lines: [
    ['', 'Meghnad\'s magic arrows have hurt Lakshmana badly.'],
    ['rama', 'Hanuman! Only the Sanjeevani herb from the Himalaya mountains can heal my brother.'],
    ['hanuman', 'I will fly there and back before sunrise. Jai Shri Ram!'] ] },
  healed: { bg: 'suvela', actors: [['rama', .3, 1], ['lakshmana', .5, -1], ['hanuman', .75, -1]], lines: [
    ['hanuman', 'I could not tell which plant was the Sanjeevani, so I brought the whole mountain!'],
    ['lakshmana', 'I feel strong again! Thank you, Hanuman.'],
    ['rama', 'Now, on to Ravana\'s fortress!'] ] },
  victory: { bg: 'suvela', actors: [['rama', .32, 1], ['sita', .5, -1], ['lakshmana', .17, 1], ['hanuman', .72, -1]], lines: [
    ['', 'Ravana is defeated, and Sita is free at last!'],
    ['sita', 'Rama! I knew you would come.'],
    ['rama', 'Thank you, Hanuman, Lakshmana and all the brave vanaras. Let us go home to Ayodhya!'],
    ['', 'They fly home in the Pushpaka Vimana. Fourteen years have passed, and all of Ayodhya is waiting...'] ] },
};
const NAMES = { rama: 'Rama', sita: 'Sita', hanuman: 'Hanuman', lakshmana: 'Lakshmana', '': '' };
function playScene(key, onEnd) { SC = { key, ...SCENES[key], i: 0, t: 0, onEnd }; showBtns(false); document.getElementById('menu').classList.add('hidden'); document.getElementById('skip').hidden = false; music('joy'); }
function sceneNext() { if (!SC) return; audio(); if (SC.t < 12) return; SC.i++; SC.t = 0; sfx('lad'); if (SC.i >= SC.lines.length) { const f = SC.onEnd; SC = null; document.getElementById('skip').hidden = true; music(null); f && f(); } }
function sceneSkip() { if (!SC) return; SC.i = SC.lines.length - 1; SC.t = 99; sceneNext(); }
cv.addEventListener('pointerdown', e => { audio(); if (SC) sceneNext(); else if (DW) dwTap(e); });
document.getElementById('skip').addEventListener('click', e => { e.stopPropagation(); sceneSkip(); });
function drawScene() { const th = A.TH[SC.bg], t = SC.t + (SC.i * 1000), K = VH / 420, vw = VW / K, vh = VH / K;
  ctx.setTransform(DPR * K, 0, 0, DPR * K, 0, 0); A.scenery(ctx, th, vw, vh, SC.i * 40, 60, t);
  const gy = vh * .7; ctx.fillStyle = th.body; ctx.fillRect(0, gy, vw, vh - gy); ctx.fillStyle = th.top; ctx.fillRect(0, gy, vw, 10);
  if (SC.tree) A.ashoka(ctx, vw * .78, gy, t);
  const line = SC.lines[SC.i], who = line[0], cs = Math.min(3.2, vh * .4 / 46);
  for (const [k, x, f] of SC.actors) { const bob = k === who ? Math.sin(t * .2) * 2 : 0; ctx.save(); ctx.translate(vw * x, gy + bob); ctx.scale(cs, cs); A.HERO[k](ctx, 0, 0, { face: f, t: t * .3, glow: k === who && SC.key === 'victory' }); ctx.restore(); }
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0); const bw = Math.min(760, VW - 32), bx = (VW - bw) / 2, fs = Math.max(15, Math.min(21, VW / 42)); ctx.font = `700 ${fs}px system-ui,sans-serif`; const lines = wrapLines(line[1], bw - 40), bh = lines.length * fs * 1.35 + (who ? 48 : 30), by = VH - bh - 16;
  ctx.fillStyle = 'rgba(255,250,236,.96)'; A.rr(ctx, bx, by, bw, bh, 18); ctx.fill(); ctx.strokeStyle = '#e0a82a'; ctx.lineWidth = 3; ctx.stroke();
  ctx.textAlign = 'left'; let ty = by + 28; if (who) { ctx.fillStyle = { rama: '#2a5ab0', sita: '#b0103a', hanuman: '#c0561a', lakshmana: '#1f7a70' }[who]; ctx.font = `900 ${fs}px system-ui,sans-serif`; ctx.fillText(NAMES[who], bx + 20, ty); ty += fs * 1.3; ctx.font = `700 ${fs}px system-ui,sans-serif`; }
  ctx.fillStyle = '#3a2410'; const shown = Math.floor(SC.t * 1.6); let used = 0; lines.forEach((l, i) => { const part = l.slice(0, Math.max(0, shown - used)); used += l.length; ctx.fillText(part, bx + 20, ty + i * fs * 1.35); });
  ctx.textAlign = 'right'; ctx.fillStyle = '#a0702a'; ctx.font = '800 13px system-ui,sans-serif'; if ((SC.t >> 4) % 2) ctx.fillText('Tap to continue ▶', bx + bw - 16, by + bh - 10); }

// ---------------- Diwali finale ----------------
function startDiwali() { DW = { t: 0, rockets: [], sparks: [], tapped: 0 }; showBtns(false); document.getElementById('menu').classList.add('hidden'); music('joy'); sfx('conch'); }
function dwTap(e) { const r = cv.getBoundingClientRect(); DW.rockets.push({ x: VW / 2 + rnd(-40, 40), y: VH, tx: e.clientX - r.left, ty: Math.min(VH * .6, e.clientY - r.top), t: 0 }); DW.tapped++; sfx('jump'); }
function updDiwali() { DW.t++; if (DW.t % 50 === 0) DW.rockets.push({ x: rnd(VW * .1, VW * .9), y: VH, tx: rnd(VW * .1, VW * .9), ty: rnd(VH * .08, VH * .4), t: 0 });
  for (const r of DW.rockets) { r.t++; r.x += (r.tx - r.x) * .06; r.y += (r.ty - r.y) * .06; if (Math.abs(r.y - r.ty) < 6 && !r.done) { r.done = 1; sfx('boom'); const cols = [['#ff5a3c', '#ffd23b'], ['#3a8bff', '#c8f0ff'], ['#2fc76a', '#fff6a0'], ['#c45cff', '#ff8fc8']][Math.floor(Math.random() * 4)]; for (let i = 0; i < 70; i++) { const a = i / 70 * 6.28, v = rnd(1.5, 4.5); DW.sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rnd(50, 90), col: cols[i % 2] }); } } }
  DW.rockets = DW.rockets.filter(r => !r.done); for (const s of DW.sparks) { s.x += s.vx; s.y += s.vy; s.vy += .04; s.vx *= .99; s.life--; } DW.sparks = DW.sparks.filter(s => s.life > 0);
  if (DW.t === 420) document.getElementById('finishB').hidden = false; }
function diya(x, y, t, i, s) { s = s || 1; ctx.fillStyle = '#b5652a'; ctx.beginPath(); ctx.ellipse(x, y, 7 * s, 3.4 * s, 0, 0, Math.PI); ctx.fill(); ctx.fillRect(x - 7 * s, y - 1 * s, 14 * s, 2 * s); const fl = 1 + Math.sin(t * .3 + i * 1.7) * .15;
  const g2 = ctx.createRadialGradient(x, y - 6 * s, 1, x, y - 6 * s, 14 * s); g2.addColorStop(0, 'rgba(255,220,120,.7)'); g2.addColorStop(1, 'rgba(255,180,60,0)'); ctx.fillStyle = g2; ctx.fillRect(x - 14 * s, y - 20 * s, 28 * s, 28 * s);
  ctx.fillStyle = '#ffb12a'; ctx.beginPath(); ctx.moveTo(x - 2.6 * s, y - 1 * s); ctx.quadraticCurveTo(x, y - 12 * s * fl, x + 2.6 * s, y - 1 * s); ctx.fill(); ctx.fillStyle = '#fff3b0'; ctx.beginPath(); ctx.ellipse(x, y - 3 * s, 1.2 * s, 2.6 * s, 0, 0, 6.28); ctx.fill(); }
function rangoli(x, y, r, t) { const cols = ['#ff5a3c', '#ffd23b', '#2fc76a', '#3a8bff', '#c45cff', '#ff8fc8']; for (let ring = 3; ring >= 0; ring--) { const n = 8 + ring * 4, rr = r * (ring + 1) / 4; for (let k = 0; k < n; k++) { const a = k / n * 6.28 + ring * .2 + t * .002; ctx.fillStyle = cols[(k + ring) % cols.length]; ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * rr * .75, y + Math.sin(a) * rr * .3, rr * .28, rr * .1, a, 0, 6.28); ctx.fill(); } } ctx.fillStyle = '#fff3b0'; ctx.beginPath(); ctx.ellipse(x, y, r * .2, r * .08, 0, 0, 6.28); ctx.fill(); }
function drawDiwali() { const t = DW.t, K = VH / 420, vw = VW / K, vh = VH / K; ctx.setTransform(DPR * K, 0, 0, DPR * K, 0, 0); A.scenery(ctx, A.TH.ayodhya, vw, vh, 0, 60, t);
  const gy = vh * .74; // palace
  ctx.fillStyle = '#3a2a5a'; const px = vw / 2; ctx.fillRect(px - 190, gy - 150, 380, 150); ctx.beginPath(); ctx.moveTo(px - 70, gy - 150); ctx.quadraticCurveTo(px, gy - 270, px + 70, gy - 150); ctx.fill(); for (const k of [-1, 1]) { ctx.fillRect(px + k * 160 - 22, gy - 210, 44, 60); ctx.beginPath(); ctx.moveTo(px + k * 160 - 26, gy - 210); ctx.quadraticCurveTo(px + k * 160, gy - 260, px + k * 160 + 26, gy - 210); ctx.fill(); }
  ctx.fillStyle = '#ff9a2a'; ctx.beginPath(); ctx.moveTo(px, gy - 300); ctx.lineTo(px + 26, gy - 292 + Math.sin(t * .1) * 3); ctx.lineTo(px, gy - 284); ctx.fill(); ctx.fillStyle = '#3a2a5a'; ctx.fillRect(px - 1, gy - 300, 2, 40);
  ctx.fillStyle = 'rgba(255,200,100,.6)'; for (let k = 0; k < 6; k++) { A.rr(ctx, px - 160 + k * 60, gy - 120, 20, 34, 10); ctx.fill(); }
  for (let k = 0; k < 16; k++) diya(px - 180 + k * 24, gy - 150, t, k, .8); for (let k = 0; k < 9; k++) diya(px - 96 + k * 24, gy - 2, t, k + 20, .9);
  ctx.fillStyle = '#5a3a2a'; ctx.fillRect(0, gy, vw, vh - gy); ctx.fillStyle = '#7a5a3a'; ctx.fillRect(0, gy, vw, 6);
  for (let k = 0; k < Math.ceil(vw / 30); k++) diya(15 + k * 30, gy + 4, t, k + 40, 1);
  rangoli(px, gy + 52, 70, t);
  const cs = Math.min(2.6, vh * .32 / 46); [['lakshmana', .2, 1], ['rama', .33, 1], ['sita', .67, -1], ['hanuman', .8, -1]].forEach(([k, x, f]) => { ctx.save(); ctx.translate(vw * x, gy + 30); ctx.scale(cs, cs); A.HERO[k](ctx, 0, 0, { face: f, t: t * .3, glow: 1 }); ctx.restore(); });
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  for (const r of DW.rockets) { A.circ(ctx, r.x, r.y, 3, '#fff6c0'); ctx.fillStyle = 'rgba(255,220,150,.4)'; ctx.fillRect(r.x - 1, r.y, 2, 16); }
  for (const s of DW.sparks) { ctx.globalAlpha = Math.min(1, s.life / 30); A.circ(ctx, s.x, s.y, 2.2, s.col); } ctx.globalAlpha = 1;
  ctx.textAlign = 'center'; const fs = Math.max(26, Math.min(58, VW / 14)); ctx.font = `900 ${fs}px system-ui,sans-serif`; ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(60,20,0,.6)'; const a = Math.min(1, t / 60); ctx.globalAlpha = a; ctx.strokeText('Happy Diwali!', VW / 2, VH * .14); ctx.fillStyle = '#ffd23b'; ctx.fillText('Happy Diwali!', VW / 2, VH * .14);
  ctx.font = `800 ${Math.max(14, fs * .32)}px system-ui,sans-serif`; ctx.lineWidth = 4; const sub = DW.tapped ? 'Keep tapping for more fireworks!' : 'Tap the sky to launch fireworks!'; ctx.strokeText(sub, VW / 2, VH * .14 + fs * .7); ctx.fillStyle = '#fff'; ctx.fillText(sub, VW / 2, VH * .14 + fs * .7); ctx.globalAlpha = 1; }
document.getElementById('finishB').addEventListener('click', e => { e.stopPropagation(); document.getElementById('finishB').hidden = true; DW = null; music(null); trophy(); });

// ---------------- flow & menus ----------------
function finish() { if (G.state !== 'play') return; G.state = 'done'; G.doneT = 0; sfx('win'); sfx('bell'); music(null);
  const st = 1 + (G.total === 0 || G.got / G.total >= .7 ? 1 : 0) + (G.found ? 1 : 0), li = G.li; G.stars = st;
  SAVE.stars[li + 1] = Math.max(SAVE.stars[li + 1] || 0, st); SAVE.unlocked = Math.max(SAVE.unlocked, Math.min(LEVELS.length, li + 2)); SAVE.sel = Math.min(LEVELS.length, li + 2); if (li === LEVELS.length - 1) SAVE.done = true; save(); }
function afterLevel() { const li = G.li; const then = () => (li === LEVELS.length - 1 ? startDiwali() : showDone());
  if (li === 14) playScene('sita', () => playScene('report', then)); else if (li === 23) playScene('hurt', then); else if (li === 24) playScene('healed', then); else if (li === 29) playScene('victory', then); else then(); }
function card(html) { showBtns(false); window.GNav && GNav.leave(); document.getElementById('card').innerHTML = html; document.getElementById('menu').classList.remove('hidden'); document.getElementById('card').scrollTop = 0; }
const $ = id => document.getElementById(id);
const starTxt = n => '<span class="' + (n >= 1 ? 'on' : '') + '">⭐</span><span class="' + (n >= 2 ? 'on' : '') + '">⭐</span><span class="' + (n >= 3 ? 'on' : '') + '">⭐</span>';
function factCard() { G.paused = true; music(null); card(`<div class="scroll-ic">📜</div><h2>Did you know?</h2><p class="fact">${FACTS[G.L.fact]}</p><p class="small">This fact is now in your Fact Book (${SAVE.facts.length} of 30).</p><button class="go" id="resume">Keep going ▶</button>`);
  $('resume').onclick = resume; }
function resume() { if (!G) return; G.paused = false; document.getElementById('menu').classList.add('hidden'); showBtns(true); music(G.L.boss === 'ravana' || (G.boss && G.boss.active && !G.boss.dead) ? 'boss' : 'play'); window.GNav && GNav.enter(() => showMenu()); for (const k in KEY) KEY[k] = false; for (const k in TCH) TCH[k] = false; }
function togglePause() { if (!G) return; G.paused = true; music(null); card(`<h2>⏸ Paused</h2><p>Level ${G.li + 1}: ${G.L.name}</p><p class="small">${G.L.tip}</p><button class="go" id="resume">Keep playing ▶</button><button class="go alt" id="restart">↻ Restart level</button><button class="go alt" id="tomenu">☰ Levels</button>`);
  $('resume').onclick = resume; $('restart').onclick = () => startLevel(G.li); $('tomenu').onclick = showMenu; }
function showDead() { card(`<h2>Oh no! Try again</h2><p>${G.hero === 'h' ? 'Hanuman' : 'Rama'} ran out of hearts. Every hero needs another try!</p><p class="small">Tip: ${G.L.tip}</p><button class="go" id="again">↻ Try again</button><button class="go alt" id="tomenu">☰ Levels</button>`);
  $('again').onclick = () => startLevel(G.li); $('tomenu').onclick = showMenu; }
function showDone() { const li = G.li, st = G.stars || 1, extra = FACTS[[30, 31, 1, 14][li % 4]];
  card(`<h2>🎉 Level ${li + 1} complete!</h2><div class="stars">${starTxt(st)}</div><p>Laddoos: ${G.got} / ${G.total} ${G.got / Math.max(1, G.total) >= .7 ? '✅' : '(collect 70% for a star)'} · Scroll: ${G.found ? 'found ✅' : 'not found'}</p>
  <div class="factbox"><b>📜 Did you know?</b><br>${G.found ? FACTS[G.L.fact] : extra}${G.found ? '' : '<br><small>Find the hidden scroll in this level to add a new fact to your Fact Book!</small>'}</div>
  ${li + 1 < LEVELS.length ? `<button class="go" id="next">Next: ${LEVELS[li + 1].name} ▶</button>` : ''}<button class="go alt" id="again">↻ Play again</button><button class="go alt" id="tomenu">☰ Levels</button>`);
  if ($('next')) $('next').onclick = () => startLevel(li + 1); $('again').onclick = () => startLevel(li); $('tomenu').onclick = showMenu; }
function trophy() { const tot = Object.values(SAVE.stars).reduce((a, b) => a + b, 0);
  card(`<div class="trophy">🏆</div><h1>Happy Diwali!<small>You completed the Ramayana Quest!</small></h1><p>Rama, Sita, Lakshmana and Hanuman are home in Ayodhya, and the whole city is glowing with diyas.</p><p class="factbox">${FACTS[30]}</p><p><b>Stars: ${tot} / 90 · Facts found: ${SAVE.facts.length} / 30</b></p>
  <button class="go" id="book">📜 Fact Book</button><button class="go alt" id="tomenu">☰ Levels</button>`); $('book').onclick = factBook; $('tomenu').onclick = showMenu; }
function factBook() { const list = LEVELS.map((L, i) => SAVE.facts.includes(L.fact) ? `<li><b>${i + 1}. ${L.name}:</b> ${FACTS[L.fact]}</li>` : `<li class="locked"><b>${i + 1}. ${L.name}:</b> find the hidden scroll in this level.</li>`).join('');
  card(`<h2>📜 Fact Book: ${SAVE.facts.length} of 30</h2><p class="small">Every level hides one golden scroll, often up high. Each one teaches a real fact from the Ramayana.</p><ol class="facts">${list}</ol><button class="go" id="tomenu">☰ Back</button>`); $('tomenu').onclick = showMenu; }
function showMenu() { music(null); if (G) { G.paused = false; G.state = 'over'; } G = null; SC = null; DW = null; $('skip').hidden = true; $('finishB').hidden = true;
  const sel = Math.min(SAVE.sel || 1, SAVE.unlocked), tot = Object.values(SAVE.stars).reduce((a, b) => a + b, 0);
  const btn = i => { const L = LEVELS[i], n = i + 1, ok = n <= SAVE.unlocked; return `<button class="lv${L.boss ? ' boss' : ''}${L.hero === 'h' ? ' hh' : ' rr'}${n === sel ? ' sel' : ''}" data-l="${n}" ${ok ? '' : 'disabled'}>${ok ? n : '🔒'}<small>${L.name}</small><span>${'⭐'.repeat(SAVE.stars[n] || 0)}</span></button>`; };
  card(`<h1>Ramayana: The Great Quest<small>🐒 Hanuman's leap · 🏹 Rama's rescue · 🪔 Diwali</small></h1>
  <div class="chap"><b>Chapter 1: Hanuman's Search</b> <span>Fly over the ocean and find Sita in Lanka</span></div><div class="lvls">${LEVELS.slice(0, 15).map((_, i) => btn(i)).join('')}</div>
  <div class="chap two"><b>Chapter 2: Rama's Rescue</b> <span>Build Ram Setu, win the battle of Lanka, bring Sita home</span></div><div class="lvls">${LEVELS.slice(15).map((_, i) => btn(i + 15)).join('')}</div>
  <div class="opts"><button class="tg ${SAVE.snd ? 'on' : ''}" id="snd">${SAVE.snd ? '🔊 Sound on' : '🔇 Sound off'}</button><button class="tg ${SAVE.easy ? 'on' : ''}" id="easy">🧒 Easy mode: ${SAVE.easy ? 'on' : 'off'}</button><button class="tg" id="book">📜 Fact Book ${SAVE.facts.length}/30</button><button class="tg" id="story">📖 Story</button></div>
  <button class="go" id="play">▶ Play level ${sel}</button><p class="small">⭐ ${tot} / 90 stars</p>
  <p class="help">${IS_TOUCH ? '◀ ▶ run · ⤒ jump (tap again in the air to double jump, hold to fly as Hanuman) · 🔨 gada / 🏹 arrows (hold to charge a Fire Arrow) · 🛡 block · ▼ + 🔨 in the air: Ground Pound' : 'Arrow keys or A/D to run · Space or W to jump (again in the air to double jump, hold to fly as Hanuman) · X to swing the gada or shoot (hold X to charge a Fire Arrow) · C or Shift to block · S + X in the air: Ground Pound · P to pause'}</p>`);
  document.querySelectorAll('.lv').forEach(b => b.onclick = () => { SAVE.sel = +b.dataset.l; save(); document.querySelectorAll('.lv').forEach(x => x.classList.toggle('sel', x === b)); $('play').textContent = '▶ Play level ' + SAVE.sel; });
  $('snd').onclick = () => { SAVE.snd = !SAVE.snd; save(); audio(); showMenu(); };
  $('easy').onclick = () => { SAVE.easy = !SAVE.easy; save(); showMenu(); };
  $('book').onclick = factBook; $('story').onclick = () => { audio(); playScene('intro', showMenu); };
  $('play').onclick = () => { audio(); const n = (SAVE.sel || 1) - 1; if (n === 0 && !SAVE.intro) { SAVE.intro = true; save(); playScene('intro', () => startLevel(0)); } else startLevel(n); };
}
showMenu();
window.__RQ = { start: startLevel, get G() { return G; }, scene: playScene, diwali: startDiwali, menu: showMenu };
})();
