/* Ramayana: The Great Quest - drawing: scenery themes, heroes, demons and bosses. Everything is drawn with canvas paths. */
(function () {
'use strict';
const PI = Math.PI, TAU = PI * 2;
const TH = {
  forest:   { sky: ['#8fd8ff', '#eafbe2'], orb: 'sun', far: ['hills', '#9fd68a'], near: ['trees', '#4f9e4c'], g: 'grass', top: '#5fc55a', body: '#8a5a32', body2: '#744a28', plank: '#b07a40' },
  mountain: { sky: ['#78b4ff', '#f6e7d2'], orb: 'sun', far: ['peaks', '#a6abd0'], near: ['hills', '#8a9a6e'], g: 'rock', top: '#a4a67e', body: '#7d6a55', body2: '#6a5946', plank: '#9a7a52' },
  ocean:    { sky: ['#4fbfff', '#e2f8ff'], orb: 'sun', far: ['sea', '#3aa6e0'], near: ['none'], g: 'rock', top: '#e6cf8e', body: '#8b775a', body2: '#776448', plank: '#c48c50', cloudy: 1 },
  shadowsea:{ sky: ['#24244e', '#6a5a92'], orb: 'moon', far: ['sea', '#2a3f78'], near: ['none'], g: 'rock', top: '#8a86a8', body: '#4b4766', body2: '#3e3a58', plank: '#7a6a8a', stars: 1 },
  sunsetsea:{ sky: ['#ff8f5a', '#ffe3a6'], orb: 'sunset', far: ['sea', '#e07a6a'], near: ['none'], g: 'rock', top: '#e2c08a', body: '#8f6a50', body2: '#7a5842', plank: '#c08050', cloudy: 1 },
  shore:    { sky: ['#ffb26b', '#ffefcc'], orb: 'sunset', far: ['domes', '#d9a24a'], near: ['palms', '#3f8a52'], g: 'sand', top: '#f3d58c', body: '#d9b26a', body2: '#c99f58', plank: '#b98048' },
  golden:   { sky: ['#8fd3ff', '#fff3c9'], orb: 'sun', far: ['domes', '#e8be52'], near: ['wall', '#d9a43a'], g: 'brick', top: '#ffd85a', body: '#d69e2e', body2: '#bf8a22', plank: '#e0b050' },
  night:    { sky: ['#0d1238', '#383a7c'], orb: 'moon', far: ['domes', '#2a2a66'], near: ['domes', '#1b1c48'], g: 'roof', top: '#c0603a', body: '#7a3a28', body2: '#6a3020', plank: '#8a5a3a', stars: 1 },
  palace:   { sky: ['#3d2160', '#b06aa6'], orb: 'moon', far: ['domes', '#5e3c80'], near: ['wall', '#43285e'], g: 'marble', top: '#f2e6d0', body: '#c9b494', body2: '#b5a080', plank: '#d8c09a', stars: 1 },
  garden:   { sky: ['#ffd3e2', '#fff7e2'], orb: 'sun', far: ['trees', '#7fbf6a', 1], near: ['trees', '#4e9a48', 1], g: 'grass', top: '#6ccf5e', body: '#7a5634', body2: '#684828', plank: '#a87444' },
  fire:     { sky: ['#360808', '#c4461c'], orb: null, far: ['domes', '#4e1a10'], near: ['flames', '#7a2410'], g: 'brick', top: '#8a5a4a', body: '#5a3028', body2: '#4a2620', plank: '#7a5040', embers: 1 },
  maze:     { sky: ['#ff92a2', '#ffdca6'], orb: 'sunset', far: ['trees', '#5aa060', 1], near: ['hedge', '#2f7a3e'], g: 'grass', top: '#5cbf50', body: '#6a4a2c', body2: '#5a3e24', plank: '#9a6a3c' },
  hall:     { sky: ['#20133a', '#5a2a5a'], orb: null, far: ['pillars', '#3a2250'], near: ['none'], g: 'marble', top: '#d8c8a8', body: '#8a7a68', body2: '#786a58', plank: '#a88a5a', torches: 1 },
  setu:     { sky: ['#62cbff', '#eafcff'], orb: 'sun', far: ['sea', '#38b0e8'], near: ['none'], g: 'sand', top: '#f3dc96', body: '#d8b874', body2: '#c8a864', plank: '#b98048', cloudy: 1 },
  storm:    { sky: ['#2f3c5c', '#7f8ca8'], orb: null, far: ['sea', '#3a5a80'], near: ['none'], g: 'rock', top: '#a8a8a0', body: '#6a6a66', body2: '#5a5a56', plank: '#8a7050', rain: 1 },
  suvela:   { sky: ['#ffc48a', '#fff2d6'], orb: 'sunset', far: ['peaks', '#9ab07a'], near: ['trees', '#5c8a46'], g: 'grass', top: '#7cc65a', body: '#8a6440', body2: '#765434', plank: '#a87444' },
  battle:   { sky: ['#8c2c2a', '#f2a862'], orb: 'sunset', far: ['fort', '#5a2a2a'], near: ['banners', '#3a1a1a'], g: 'dirt', top: '#a8844e', body: '#7a5a38', body2: '#684c2e', plank: '#8a6a40', embers: 1 },
  clouds:   { sky: ['#4c4c86', '#c6c6e8'], orb: null, far: ['clouds', '#9a9ad0'], near: ['clouds', '#d8d8f0'], g: 'rock', top: '#b8b8c8', body: '#7a7a90', body2: '#6a6a80', plank: '#ffffff', cloudPlank: 1, rain: 1 },
  snow:     { sky: ['#13204e', '#5a7cba'], orb: 'moon', far: ['snowpeaks', '#c8d6f0'], near: ['snowpeaks', '#8aa0c8'], g: 'snow', top: '#ffffff', body: '#8aa0c0', body2: '#7a90b0', plank: '#c0d0e0', stars: 1, snowfall: 1 },
  fortress: { sky: ['#5a2626', '#d88a52'], orb: 'sunset', far: ['fort', '#4a2424'], near: ['fort', '#331818'], g: 'brick', top: '#9a8a7a', body: '#6a5c50', body2: '#5a4e44', plank: '#7a6048', embers: 1 },
  throne:   { sky: ['#2a0a2c', '#8c2a4c'], orb: 'moon', far: ['domes', '#4a1a4a'], near: ['pillars', '#2e0e30'], g: 'marble', top: '#e0b850', body: '#5a2a4a', body2: '#4a2240', plank: '#c09040', stars: 1, embers: 1 },
  ayodhya:  { sky: ['#0a0f30', '#3a2a6a'], orb: 'moon', far: ['domes', '#2a2050'], near: ['domes', '#1a1438'], g: 'marble', top: '#f2e0b0', body: '#c0a070', body2: '#a88a5a', plank: '#d0a060', stars: 1 },
  kishkindha:{ sky: ['#8fd8ff', '#eafbe2'], orb: 'sun', far: ['peaks', '#9fc68a'], near: ['trees', '#4f9e4c'], g: 'grass', top: '#5fc55a', body: '#8a5a32', body2: '#744a28', plank: '#b07a40' },
};
const hsh = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function ell(c, x, y, rx, ry, col, rot) { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot || 0, 0, TAU); if (col) { c.fillStyle = col; c.fill(); } }
function circ(c, x, y, r, col) { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); if (col) { c.fillStyle = col; c.fill(); } }
function line(c, pts, col, w) { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); }
function shade(hex, f) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255; const t = f < 0 ? 0 : 255, p = Math.abs(f); return `rgb(${Math.round(r + (t - r) * p)},${Math.round(g + (t - g) * p)},${Math.round(b + (t - b) * p)})`; }

// ---------- scenery (screen space; vw, vh in world px; cx = camera x) ----------
function sky(c, th, vw, vh, cx, t) {
  const gr = c.createLinearGradient(0, 0, 0, vh); gr.addColorStop(0, th.sky[0]); gr.addColorStop(1, th.sky[1]); c.fillStyle = gr; c.fillRect(0, 0, vw, vh);
  if (th.stars) for (let i = 0; i < 70; i++) { const x = (hsh(i) * vw * 1.3 - cx * .03) % vw, y = hsh(i + 9) * vh * .6, a = .4 + .6 * Math.abs(Math.sin(t * .02 + i)); c.globalAlpha = a; circ(c, (x + vw) % vw, y, hsh(i + 3) * 1.3 + .4, '#fff'); }
  c.globalAlpha = 1;
  if (th.orb === 'sun') { const g2 = c.createRadialGradient(vw * .8, vh * .18, 4, vw * .8, vh * .18, 70); g2.addColorStop(0, 'rgba(255,246,190,1)'); g2.addColorStop(.35, 'rgba(255,230,120,.9)'); g2.addColorStop(1, 'rgba(255,230,120,0)'); c.fillStyle = g2; c.fillRect(vw * .8 - 70, vh * .18 - 70, 140, 140); }
  if (th.orb === 'sunset') { const g2 = c.createRadialGradient(vw * .72, vh * .42, 6, vw * .72, vh * .42, 110); g2.addColorStop(0, 'rgba(255,240,170,1)'); g2.addColorStop(.3, 'rgba(255,170,90,.9)'); g2.addColorStop(1, 'rgba(255,140,80,0)'); c.fillStyle = g2; c.fillRect(vw * .72 - 110, vh * .42 - 110, 220, 220); }
  if (th.orb === 'moon') { const x = vw * .82, y = vh * .16; const g2 = c.createRadialGradient(x, y, 10, x, y, 60); g2.addColorStop(0, 'rgba(255,250,220,.5)'); g2.addColorStop(1, 'rgba(255,250,220,0)'); c.fillStyle = g2; c.fillRect(x - 60, y - 60, 120, 120); circ(c, x, y, 20, '#fff8dc'); circ(c, x - 6, y - 4, 4, 'rgba(200,190,160,.5)'); circ(c, x + 6, y + 6, 3, 'rgba(200,190,160,.5)'); }
  if (th.cloudy) for (let i = 0; i < 6; i++) { const x = ((hsh(i) * 1600 - cx * .1 - t * .15) % 1600 + 1600) % 1600 - 200, y = 30 + hsh(i + 4) * vh * .3; cloud(c, x, y, 26 + hsh(i + 7) * 20, 'rgba(255,255,255,.9)'); }
}
function cloud(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.arc(x + r * .9, y - r * .35, r * .8, 0, TAU); c.arc(x + r * 1.8, y, r * .85, 0, TAU); c.arc(x + r * .9, y + r * .25, r * .9, 0, TAU); c.fill(); }
function layer(c, kind, col, f, vw, vh, cx, t, base, flowers) {
  const off = cx * f;
  if (kind === 'none') return;
  if (kind === 'hills') { c.fillStyle = col; c.beginPath(); c.moveTo(0, vh); for (let x = 0; x <= vw + 20; x += 20) { const wx = x + off; c.lineTo(x, base - 40 - Math.sin(wx * .006) * 34 - Math.sin(wx * .017) * 12); } c.lineTo(vw, vh); c.fill(); return; }
  if (kind === 'peaks' || kind === 'snowpeaks') { const sp = 260, i0 = Math.floor(off / sp) - 1; for (let i = i0; i < i0 + vw / sp + 3; i++) { const x = i * sp - off, h = 150 + hsh(i) * 140, w = 180 + hsh(i + 2) * 120; c.fillStyle = col; c.beginPath(); c.moveTo(x - w / 2, base); c.lineTo(x, base - h); c.lineTo(x + w / 2, base); c.fill();
      c.fillStyle = kind === 'snowpeaks' ? '#ffffff' : 'rgba(255,255,255,.75)'; c.beginPath(); c.moveTo(x - w * .13, base - h * .74); c.lineTo(x, base - h); c.lineTo(x + w * .13, base - h * .74); c.lineTo(x + w * .05, base - h * .7); c.lineTo(x - w * .03, base - h * .77); c.fill(); }
    c.fillStyle = col; c.fillRect(0, base - 1, vw, vh - base + 1); return; }
  if (kind === 'sea') { const y = base - 20; c.fillStyle = col; c.fillRect(0, y, vw, vh - y); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; for (let r = 0; r < 5; r++) { c.beginPath(); for (let x = 0; x <= vw; x += 8) { const yy = y + 10 + r * 24 + Math.sin((x + off * (1 + r * .3)) * .04 + t * .05 + r) * 3; x ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke(); } return; }
  if (kind === 'domes' || kind === 'wall' || kind === 'fort' || kind === 'pillars') {
    const sp = kind === 'pillars' ? 150 : 120, i0 = Math.floor(off / sp) - 1; c.fillStyle = col;
    for (let i = i0; i < i0 + vw / sp + 3; i++) { const x = i * sp - off, hh = 90 + hsh(i) * 120;
      if (kind === 'domes') { const w = 50 + hsh(i + 1) * 40; c.fillRect(x, base - hh, w, hh); c.beginPath(); c.moveTo(x - 4, base - hh); c.quadraticCurveTo(x + w / 2, base - hh - w * 1.1, x + w + 4, base - hh); c.fill(); c.fillRect(x + w / 2 - 1.5, base - hh - w * .75 - 16, 3, 16); circ(c, x + w / 2, base - hh - w * .75 - 18, 3, col);
        if (hsh(i + 5) > .3) { c.fillStyle = 'rgba(255,220,120,.55)'; for (let k = 0; k < 3; k++) rr(c, x + 8 + k * (w - 16) / 3, base - hh + 18, 7, 12, 3), c.fill(); c.fillStyle = col; } }
      else if (kind === 'wall') { c.fillRect(x, base - 60, sp + 1, 60); for (let k = 0; k < 4; k++) c.fillRect(x + k * 30, base - 72, 18, 12); }
      else if (kind === 'fort') { c.fillRect(x, base - 70, sp + 1, 70); for (let k = 0; k < 4; k++) c.fillRect(x + k * 30, base - 82, 18, 12); if (hsh(i) > .5) { c.fillRect(x + 40, base - 150, 40, 80); for (let k = 0; k < 3; k++) c.fillRect(x + 40 + k * 15, base - 160, 10, 10); c.fillStyle = '#c0302a'; c.beginPath(); c.moveTo(x + 60, base - 190); c.lineTo(x + 84, base - 182 + Math.sin(t * .1 + i) * 3); c.lineTo(x + 60, base - 174); c.fill(); c.fillStyle = col; c.fillRect(x + 59, base - 190, 2, 30); } }
      else { c.fillRect(x + 30, base - 260, 34, 260); c.fillRect(x + 22, base - 268, 50, 14); c.fillRect(x + 22, base - 20, 50, 20); } }
    return; }
  if (kind === 'trees' || kind === 'palms' || kind === 'hedge') { const sp = kind === 'hedge' ? 90 : 110, i0 = Math.floor(off / sp) - 1;
    for (let i = i0; i < i0 + vw / sp + 3; i++) { const x = i * sp - off + hsh(i) * 30, h = 60 + hsh(i + 3) * 60;
      if (kind === 'trees') { c.fillStyle = shade(col, -.35); c.fillRect(x - 5, base - h, 10, h); ell(c, x, base - h - 18, 34, 30, col); ell(c, x - 20, base - h, 22, 18, col); ell(c, x + 20, base - h - 4, 22, 18, col);
        if (flowers) { c.fillStyle = '#ff4f5e'; for (let k = 0; k < 7; k++) circ(c, x - 26 + hsh(i * 9 + k) * 52, base - h - 34 + hsh(i * 7 + k) * 40, 3.2, '#ff5a4f'); } }
      else if (kind === 'palms') { c.strokeStyle = shade(col, -.4); c.lineWidth = 7; c.beginPath(); c.moveTo(x, base); c.quadraticCurveTo(x + 14, base - h * .6, x + 6, base - h - 30); c.stroke(); c.fillStyle = col; for (let k = 0; k < 5; k++) { const a = -PI / 2 + (k - 2) * .62; ell(c, x + 6 + Math.cos(a) * 26, base - h - 30 + Math.sin(a) * 12 + 8, 30, 7, col, a); } }
      else { rr(c, x, base - 70, sp - 8, 80, 18); c.fillStyle = col; c.fill(); c.fillStyle = 'rgba(255,255,255,.08)'; c.fill(); } }
    return; }
  if (kind === 'flames') { for (let x = -20; x < vw + 20; x += 26) { const wx = x + off % 26, h = 40 + Math.sin(x * .3 + t * .2) * 14; c.fillStyle = 'rgba(255,90,30,.35)'; c.beginPath(); c.moveTo(wx - 14, base); c.quadraticCurveTo(wx - 6, base - h * .6, wx, base - h); c.quadraticCurveTo(wx + 6, base - h * .6, wx + 14, base); c.fill(); } return; }
  if (kind === 'banners') { const sp = 160, i0 = Math.floor(off / sp) - 1; for (let i = i0; i < i0 + vw / sp + 3; i++) { const x = i * sp - off; c.fillStyle = col; c.fillRect(x, base - 120, 3, 120); c.fillStyle = hsh(i) > .5 ? '#ff9a1a' : '#c0302a'; c.beginPath(); c.moveTo(x + 3, base - 120); c.lineTo(x + 36, base - 110 + Math.sin(t * .1 + i) * 4); c.lineTo(x + 3, base - 96); c.fill(); } return; }
  if (kind === 'clouds') { for (let i = 0; i < 8; i++) { const x = ((hsh(i + 30) * 2000 - off - t * .2) % 2000 + 2000) % 2000 - 200; cloud(c, x, base - 60 - hsh(i) * 200, 30 + hsh(i + 1) * 30, col); } }
}
function scenery(c, th, vw, vh, cx, cy, t) {
  sky(c, th, vw, vh, cx, t);
  const horizon = vh * .78 - (cy - 60) * .15;
  layer(c, th.far[0], th.far[1], .2, vw, vh, cx, t, horizon, th.far[2]);
  layer(c, th.near[0], th.near[1], .42, vw, vh, cx, t, horizon + 50, th.near[2]);
}
function weather(c, th, vw, vh, t) {
  if (th.rain) { c.strokeStyle = 'rgba(200,220,255,.35)'; c.lineWidth = 1.2; c.beginPath(); for (let i = 0; i < 90; i++) { const x = (hsh(i) * vw + t * 3) % vw, y = (hsh(i + 50) * vh + t * 11) % vh; c.moveTo(x, y); c.lineTo(x - 4, y + 12); } c.stroke(); }
  if (th.snowfall) { c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 70; i++) { const x = (hsh(i) * vw + Math.sin(t * .02 + i) * 20 + vw) % vw, y = (hsh(i + 50) * vh + t * (1 + hsh(i) * 1.2)) % vh; circ(c, x, y, 1 + hsh(i + 2) * 1.6, 'rgba(255,255,255,.85)'); } }
  if (th.embers) for (let i = 0; i < 30; i++) { const x = (hsh(i) * vw + Math.sin(t * .03 + i) * 16 + vw) % vw, y = vh - (hsh(i + 50) * vh + t * (.6 + hsh(i))) % vh; c.globalAlpha = .7; circ(c, x, y, 1.6, i % 2 ? '#ffb347' : '#ff6a2a'); c.globalAlpha = 1; }
}

// ---------- tiles (world space) ----------
function ramText(c, X, Y, t) { const y = Y + Math.sin(t * .05 + X * .1) * 1.5; c.fillStyle = '#e8590c'; c.font = '900 13px "Noto Sans Devanagari","Kohinoor Devanagari",system-ui,sans-serif'; c.textAlign = 'center'; c.fillText('राम', X + 32, y + 15); }
function tile(c, th, ch, X, Y, t, above, info) {
  const T = 32;
  if (ch === '#') {
    c.fillStyle = th.body; c.fillRect(X, Y, T + .6, T + .6);
    if (th.g === 'brick' || th.g === 'marble') { c.fillStyle = th.body2; const o = (Y / T) % 2 ? 0 : 16; c.fillRect(X, Y + 15, T, 2); c.fillRect(X + o, Y, 2, 15); c.fillRect(X + (o + 16) % 32, Y + 17, 2, 15); }
    else if (th.g === 'roof') { c.fillStyle = th.body2; for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(X + 4 + k * 8, Y + 10, 4, 0, PI); c.fill(); c.beginPath(); c.arc(X + k * 8, Y + 24, 4, 0, PI); c.fill(); } }
    else { c.fillStyle = th.body2; circ(c, X + 8 + (X * 7 % 13), Y + 12 + (Y * 3 % 9), 3, th.body2); circ(c, X + 22 - (X * 5 % 7), Y + 24, 2.2, th.body2); }
    if (above) {
      if (th.g === 'grass') { c.fillStyle = th.top; c.fillRect(X, Y, T, 9); for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(X + k * 8, Y + 9); c.lineTo(X + k * 8 + 4, Y + 14); c.lineTo(X + k * 8 + 8, Y + 9); c.fill(); } c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(X, Y, T, 2); }
      else if (th.g === 'snow') { c.fillStyle = '#fff'; c.fillRect(X, Y, T, 8); circ(c, X + 8, Y + 8, 4, '#fff'); circ(c, X + 22, Y + 9, 5, '#fff'); }
      else { c.fillStyle = th.top; c.fillRect(X, Y, T, 6); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(X, Y, T, 2); }
    }
    return;
  }
  if (ch === '=') {
    if (th.cloudPlank) { c.globalAlpha = .95; cloud(c, X + 6, Y + 8, 9, '#ffffff'); c.globalAlpha = 1; return; }
    c.fillStyle = th.plank; rr(c, X, Y, T, 10, 3); c.fill(); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(X, Y + 8, T, 2); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(X + 2, Y + 1, T - 4, 2); return;
  }
  if (ch === 'R') { const bob = Math.sin(t * .05 + X * .1) * 1.5, y = Y + bob; c.fillStyle = '#8f96a3'; rr(c, X + 1, y, T - 2, 20, 8); c.fill(); c.fillStyle = '#a9b0bd'; rr(c, X + 3, y + 1, T - 6, 8, 5); c.fill();
 return; }
  if (ch === 'X') { if (info && info.wood) { c.fillStyle = '#9a6234'; c.fillRect(X + 3, Y, T - 6, T); c.fillStyle = '#7a4a24'; c.fillRect(X + 3, Y + 6, T - 6, 3); c.fillRect(X + 3, Y + 22, T - 6, 3); c.fillStyle = '#c08a50'; c.fillRect(X + 9, Y, 3, T); c.fillRect(X + 19, Y, 3, T); circ(c, X + 10, Y + 7, 1.5, '#333'); circ(c, X + 21, Y + 23, 1.5, '#333'); }
    else { c.fillStyle = shade(th.body, .15); c.fillRect(X, Y, T, T); line(c, [X + 6, Y + 2, X + 14, Y + 14, X + 9, Y + 22, X + 16, Y + 31], 'rgba(0,0,0,.45)', 2); line(c, [X + 14, Y + 14, X + 26, Y + 12], 'rgba(0,0,0,.45)', 2); } return; }
  if (ch === 'C') { const sh = info && info.shake ? (Math.random() - .5) * 3 : 0; c.fillStyle = '#9a8f80'; c.fillRect(X + 1 + sh, Y, T - 2, 14); c.fillStyle = '#b8ad9c'; c.fillRect(X + 1 + sh, Y, T - 2, 3); line(c, [X + 8 + sh, Y + 2, X + 12 + sh, Y + 8, X + 9 + sh, Y + 13], 'rgba(0,0,0,.4)', 1.5); line(c, [X + 22 + sh, Y + 3, X + 19 + sh, Y + 11], 'rgba(0,0,0,.4)', 1.5); return; }
  if (ch === '^') { c.fillStyle = '#c9ced8'; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(X + 2 + k * 10, Y + T); c.lineTo(X + 7 + k * 10, Y + 12); c.lineTo(X + 12 + k * 10, Y + T); c.fill(); } c.fillStyle = '#8a8f9a'; c.fillRect(X, Y + T - 4, T, 4); return; }
  if (ch === 'J') { const sq = info && info.sq ? 4 : 0; ell(c, X + 16, Y + 28 + sq * .5, 15, 5 - sq * .5, '#3aa860'); for (let k = 0; k < 5; k++) { const a = -PI + (k + .5) * PI / 5; ell(c, X + 16 + Math.cos(a) * 7, Y + 24 + Math.sin(a) * 6 + sq, 4, 8, k % 2 ? '#ff8fb8' : '#ff6aa2', a + PI / 2); } circ(c, X + 16, Y + 24 + sq, 3, '#ffd23b'); return; }
  if (ch === 'L') { const surf = !above; c.fillStyle = '#5a0a00'; c.fillRect(X, Y, T, T); if (surf) { const g2 = c.createLinearGradient(0, Y - 18, 0, Y + T); g2.addColorStop(0, 'rgba(255,200,60,0)'); g2.addColorStop(.4, '#ff8a1a'); g2.addColorStop(1, '#c02a00'); c.fillStyle = g2; c.beginPath(); c.moveTo(X, Y + T); for (let k = 0; k <= 4; k++) { const fx = X + k * 8, fh = 10 + Math.sin(t * .25 + X * .3 + k * 2) * 7; c.lineTo(fx, Y + 6 - fh); c.lineTo(fx + 4, Y + 6); } c.lineTo(X + T, Y + T); c.fill(); } return; }
  if (ch === '~') { const surf = !above; c.fillStyle = surf ? '#2a8fd0' : '#1f6fb0'; c.fillRect(X, Y, T, T); if (surf) { c.fillStyle = '#56b8ee'; c.beginPath(); c.moveTo(X, Y + 8); for (let k = 0; k <= 8; k++) c.lineTo(X + k * 4, Y + 4 + Math.sin((X + k * 4) * .15 + t * .08) * 3); c.lineTo(X + T, Y + 8); c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(X + ((t * .5 + X) % 28), Y + 4, 6, 2); } return; }
  if (ch === 'D') { if (!(info && info.on)) return; c.fillStyle = 'rgba(255,210,80,.18)'; c.fillRect(X, Y, T, T); c.fillStyle = '#e0a82a'; for (let k = 0; k < 3; k++) c.fillRect(X + 4 + k * 10, Y, 4, T); }
}

// ---------- characters (origin at the feet, facing right before c.scale(face,1)) ----------
const SKIN = { hanuman: '#e07f2e', rama: '#3f82d8', lakshmana: '#f1c08f', sita: '#f1c08f' };
function legs(c, o, col, dark) {
  const sw = o.run ? Math.sin(o.t * .32) * .7 : 0, air = o.air;
  for (const k of [-1, 1]) { const a = air ? (k > 0 ? -.5 : .4) : sw * k; const kx = Math.sin(a) * 7, ky = Math.cos(a) * 7, fx = kx + Math.sin(a * .6) * 6, fy = ky + Math.cos(a * .6) * 6;
    line(c, [k * 2, -13, k * 2 + kx, -13 + ky, k * 2 + fx, -13 + ky + fy - 1], k > 0 ? col : dark, 4.6); ell(c, k * 2 + fx + 2, -13 + ky + fy, 3.4, 2, k > 0 ? col : dark); }
}
function crown(c, x, y, s, gem) {
  c.fillStyle = '#ffcf3f'; c.beginPath(); c.moveTo(x - 6 * s, y); c.lineTo(x - 6.5 * s, y - 5 * s); c.lineTo(x - 3.5 * s, y - 3.5 * s); c.lineTo(x, y - 11 * s); c.lineTo(x + 3.5 * s, y - 3.5 * s); c.lineTo(x + 6.5 * s, y - 5 * s); c.lineTo(x + 6 * s, y); c.closePath(); c.fill();
  c.strokeStyle = '#c8901a'; c.lineWidth = 1; c.stroke(); circ(c, x, y - 3 * s, 1.8 * s, gem || '#e8243c'); circ(c, x, y - 11 * s, 1.4 * s, '#fff2a8');
}
function gada(c, hx, hy, ang, s) {
  c.save(); c.translate(hx, hy); c.rotate(ang); line(c, [0, 3, 0, -14 * s], '#a06a1a', 2.8 * s); circ(c, 0, 4, 2.2 * s, '#ffcf3f');
  const g2 = c.createRadialGradient(-2 * s, -20 * s, 1, 0, -18 * s, 8 * s); g2.addColorStop(0, '#fff3b0'); g2.addColorStop(.5, '#ffc72c'); g2.addColorStop(1, '#c88a10'); c.fillStyle = g2; ell(c, 0, -19 * s, 6.5 * s, 7.5 * s); c.fill();
  c.strokeStyle = '#b87a10'; c.lineWidth = 1; c.beginPath(); c.ellipse(0, -19 * s, 6.5 * s, 2.4 * s, 0, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(0, -26.5 * s); c.lineTo(0, -30 * s); c.stroke(); circ(c, 0, -30 * s, 1.6 * s, '#ffcf3f'); c.restore();
}
function hanuman(c, x, y, o) {
  const s = o.scale || 1, fur = '#e07f2e', dark = '#a9531c', face = '#f6cf9c';
  c.save(); c.translate(x, y); c.scale((o.face || 1) * s, s); if (o.fly) c.rotate(.42);
  if (o.glow) { const g2 = c.createRadialGradient(0, -20, 4, 0, -20, 34); g2.addColorStop(0, 'rgba(255,240,150,.6)'); g2.addColorStop(1, 'rgba(255,240,150,0)'); c.fillStyle = g2; c.fillRect(-36, -56, 72, 72); }
  // tail
  const tw = Math.sin(o.t * .12) * 3; c.strokeStyle = dark; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-5, -13); c.bezierCurveTo(-20, -12, -22 + tw, -30, -13, -38); c.bezierCurveTo(-8, -42, -4, -38, -7 + tw * .3, -34); c.stroke();
  if (o.fly) { line(c, [-2, -13, -9, -4, -16, -2], fur, 4.6); line(c, [2, -13, -4, -3, -11, 0], dark, 4.6); } else legs(c, o, fur, dark);
  // dhoti
  c.fillStyle = '#d7263d'; rr(c, -7.5, -17, 15, 8, 3); c.fill(); c.fillStyle = '#ffcf3f'; c.fillRect(-7.5, -10.5, 15, 1.8);
  ell(c, 0, -22, 7.5, 7, fur); ell(c, 1.5, -21.5, 4.2, 5, face);
  line(c, [-5, -27, 5, -17], '#ffcf3f', 1.6);
  line(c, [-3, -25, -8, -16], dark, 4); // back arm
  // head
  circ(c, 1, -32, 7.6, fur); circ(c, -5.6, -32, 2.6, face); ell(c, 4, -29.6, 5.2, 4, face); ell(c, 2.4, -34, 4.4, 2.6, face);
  circ(c, 2.2, -34.2, 1.25, '#1b1b1b'); circ(c, 5.6, -34.2, 1.25, '#1b1b1b'); circ(c, 2.6, -34.6, .45, '#fff'); circ(c, 6, -34.6, .45, '#fff');
  c.strokeStyle = '#7a3a12'; c.lineWidth = 1; c.beginPath(); c.arc(5, -29.4, 2.4, .2, PI - .3); c.stroke(); circ(c, 7.6, -30.6, .9, '#7a3a12');
  crown(c, 1, -38.5, .9);
  // front arm and gada
  const sw = o.swing >= 0 ? o.swing : -1, ang = o.pound ? -.25 : sw >= 0 ? -3.7 + sw * 3.1 : (o.fly ? -2.0 : -3.8);
  const hx = 3 + Math.cos(ang + PI / 2) * 6, hy = -24 + Math.sin(ang + PI / 2) * 6;
  line(c, [3, -24, hx, hy], fur, 4.2); gada(c, hx, hy, ang + PI, 1);
  if (sw >= 0 && sw < .85) { c.strokeStyle = 'rgba(255,240,160,.75)'; c.lineWidth = 5; c.beginPath(); c.arc(3, -24, 27, -3.7 + PI / 2, ang + PI / 2); c.stroke(); }
  c.restore();
}
function bow(c, x, y, draw, glow, s) {
  s = s || 1; c.strokeStyle = '#8a4a14'; c.lineWidth = 2.6 * s; c.beginPath(); c.moveTo(x, y - 15 * s); c.quadraticCurveTo(x + 9 * s, y, x, y + 15 * s); c.stroke();
  circ(c, x, y - 15 * s, 1.4 * s, '#ffcf3f'); circ(c, x, y + 15 * s, 1.4 * s, '#ffcf3f'); c.fillStyle = '#ffcf3f'; c.fillRect(x + 3.4 * s, y - 2 * s, 2.4 * s, 4 * s);
  const px = x - draw * 9 * s; c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = .9; c.beginPath(); c.moveTo(x, y - 15 * s); c.lineTo(px, y); c.lineTo(x, y + 15 * s); c.stroke();
  if (draw > 0) { line(c, [px, y, x + 12 * s, y], '#c8a060', 1.6); c.fillStyle = glow ? '#ff7a1a' : '#d8d8d8'; c.beginPath(); c.moveTo(x + 16 * s, y); c.lineTo(x + 11 * s, y - 3 * s); c.lineTo(x + 11 * s, y + 3 * s); c.fill();
    if (glow) { const g2 = c.createRadialGradient(x + 13 * s, y, 1, x + 13 * s, y, 12 * s); g2.addColorStop(0, glow === 2 ? 'rgba(255,255,255,1)' : 'rgba(255,200,60,.9)'); g2.addColorStop(1, 'rgba(255,120,20,0)'); c.fillStyle = g2; c.fillRect(x, y - 12 * s, 26 * s, 24 * s); } }
}
function prince(c, x, y, o, skin, dhoti, sash, big) {
  const s = o.scale || 1; c.save(); c.translate(x, y); c.scale((o.face || 1) * s, s);
  if (o.glow) { const g2 = c.createRadialGradient(0, -22, 4, 0, -22, 36); g2.addColorStop(0, 'rgba(255,240,150,.7)'); g2.addColorStop(1, 'rgba(255,240,150,0)'); c.fillStyle = g2; c.fillRect(-40, -60, 80, 80); }
  // quiver and hair behind
  c.save(); c.rotate(-.35); c.fillStyle = '#8a4a1a'; rr(c, -11, -32, 6, 16, 2); c.fill(); for (let k = 0; k < 3; k++) { line(c, [-9.5 + k * 1.8, -32, -9.5 + k * 1.8, -36], '#ddd', 1); } c.restore();
  c.fillStyle = '#1a1210'; rr(c, -6, -36, 9, 16, 4); c.fill();
  legs(c, o, skin, shade(skin, -.25));
  c.fillStyle = dhoti; c.beginPath(); c.moveTo(-7, -18); c.lineTo(7, -18); c.lineTo(8, -8); c.lineTo(-8, -8); c.closePath(); c.fill(); c.fillStyle = '#ffcf3f'; c.fillRect(-8, -9.5, 16, 1.6);
  rr(c, -6.5, -28, 13, 11, 4); c.fillStyle = skin; c.fill();
  line(c, [-5.5, -28, 5.5, -18], sash, 2.6); c.fillStyle = '#ffcf3f'; c.beginPath(); c.arc(0, -27.5, 4.5, 0, PI); c.lineWidth = 1.4; c.strokeStyle = '#ffcf3f'; c.stroke();
  line(c, [-3, -26, -7, -17], shade(skin, -.2), 3.4);
  circ(c, 1, -33, 6.4, skin); circ(c, 3.4, -34, 1, '#1b1b1b'); circ(c, 6, -34, 1, '#1b1b1b'); c.strokeStyle = shade(skin, -.45); c.lineWidth = .9; c.beginPath(); c.arc(4.6, -31.4, 1.8, .3, PI - .3); c.stroke();
  line(c, [3.6, -39.4, 3.6, -36.2], '#e8243c', 1.3); circ(c, 7.2, -32.8, .7, shade(skin, -.3));
  circ(c, -4.4, -31.2, 1.4, '#ffcf3f');
  crown(c, 1, -38.6, big ? 1 : .85, big ? '#e8243c' : '#2a9d8f');
  // bow arm
  const dr = o.draw || 0, sh = o.shield;
  line(c, [3, -26, 9, -24], skin, 3.4);
  if (sh) { const g2 = c.createRadialGradient(14, -20, 2, 14, -20, 20); g2.addColorStop(0, 'rgba(255,255,230,.95)'); g2.addColorStop(.6, 'rgba(255,214,90,.6)'); g2.addColorStop(1, 'rgba(255,190,60,0)'); c.fillStyle = g2; c.fillRect(-6, -42, 42, 44); c.strokeStyle = '#ffd23b'; c.lineWidth = 2.4; c.beginPath(); c.arc(8, -20, 16, -1.1, 1.1); c.stroke(); }
  bow(c, 11, -22, dr, o.fireGlow, 1);
  if (dr > 0) line(c, [3, -24, 11 - dr * 9, -22], skin, 3);
  c.restore();
}
function rama(c, x, y, o) { prince(c, x, y, o, '#3f82d8', '#ffc21a', '#e0553a', 1); }
function lakshmana(c, x, y, o) { prince(c, x, y, o, '#f1c08f', '#ff9f1c', '#2a9d8f', 0); }
function sita(c, x, y, o) {
  const s = o.scale || 1, skin = '#f1c08f'; c.save(); c.translate(x, y); c.scale((o.face || 1) * s, s);
  if (o.glow) { const g2 = c.createRadialGradient(0, -22, 4, 0, -22, 36); g2.addColorStop(0, 'rgba(255,240,170,.6)'); g2.addColorStop(1, 'rgba(255,240,150,0)'); c.fillStyle = g2; c.fillRect(-40, -60, 80, 80); }
  c.fillStyle = '#1a1210'; rr(c, -7, -38, 8, 24, 4); c.fill(); circ(c, -4, -15, 2.4, '#fff'); circ(c, -6, -16, 2, '#ff9fc0');
  c.fillStyle = '#c9184a'; c.beginPath(); c.moveTo(-6, -24); c.lineTo(6, -24); c.lineTo(10, 0); c.lineTo(-10, 0); c.closePath(); c.fill();
  c.fillStyle = '#ffcf3f'; c.fillRect(-10, -3, 20, 2.4); line(c, [-5, -14, 8, -6], '#ffcf3f', 1.4);
  rr(c, -6, -30, 12, 9, 4); c.fillStyle = '#e8b030'; c.fill(); line(c, [-6, -30, 6, -20], '#c9184a', 4);
  c.fillStyle = '#c9184a'; c.beginPath(); c.moveTo(-8, -40); c.quadraticCurveTo(-12, -24, -6, -20); c.lineTo(-3, -36); c.fill();
  line(c, [3, -27, 8, -20], skin, 3);
  circ(c, 1, -34, 6.2, skin); c.fillStyle = '#1a1210'; c.beginPath(); c.arc(1, -35, 6.6, PI, TAU); c.fill();
  circ(c, 3.4, -34.4, 1, '#1b1b1b'); circ(c, 6, -34.4, 1, '#1b1b1b'); circ(c, 4.8, -37.4, .9, '#e8243c'); c.strokeStyle = '#a0504a'; c.lineWidth = .9; c.beginPath(); c.arc(4.6, -31.8, 1.6, .3, PI - .3); c.stroke();
  circ(c, -3.2, -31.6, 1.5, '#ffcf3f'); line(c, [-3, -41, 5, -41], '#ffcf3f', 1.6); circ(c, 1, -41.4, 1.4, '#e8243c');
  c.restore();
}
const HERO = { hanuman, rama, lakshmana, sita };

// ---------- demons ----------
const DEM = { r: ['#7b52c9', '#5a3aa0'], s: ['#2a9d8f', '#1f7a70'], f: ['#e76f51', '#c0502e'], a: ['#5f6f86', '#44526a'], b: ['#6a3d9a', '#4a2a70'], c: ['#9a3a3a', '#7a2a2a'] };
function eyes(c, x, y, look, r) { r = r || 3.4; for (const k of [-1, 1]) { circ(c, x + k * r * 1.15, y, r, '#fff'); circ(c, x + k * r * 1.15 + look * r * .4, y + .4, r * .48, '#1b1b1b'); } c.strokeStyle = '#1b1b1b'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - r * 2.2, y - r * 1.5); c.lineTo(x - r * .3, y - r * .9); c.moveTo(x + r * 2.2, y - r * 1.5); c.lineTo(x + r * .3, y - r * .9); c.stroke(); }
function demon(c, e, t, look) {
  const [col, dk] = DEM[e.type] || DEM.r, cx = e.x + e.w / 2, by = e.y + e.h; c.save();
  if (e.flash > 0 && (e.flash >> 1) % 2) c.globalAlpha = .45;
  if (e.type === 'b') { const fl = Math.sin(t * .4) * .6; c.translate(cx, e.y + e.h / 2); c.fillStyle = dk; for (const k of [-1, 1]) { c.save(); c.scale(k, 1); c.rotate(fl * .6); c.beginPath(); c.moveTo(4, -2); c.quadraticCurveTo(18, -16, 24, -4); c.quadraticCurveTo(18, -6, 16, 2); c.quadraticCurveTo(11, -2, 4, 4); c.fill(); c.restore(); }
    ell(c, 0, 0, 10, 9, col); c.fillStyle = '#f5e6c8'; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 4, -7); c.lineTo(k * 7, -14); c.lineTo(k * 8, -6); c.fill(); } eyes(c, 0, -1, look, 2.6); line(c, [-3, 5, 3, 5], '#2a1a3a', 1.4); c.restore(); return; }
  if (e.type === 'c') { c.translate(cx, by); c.scale(e.face || -1, 1); c.fillStyle = '#7a4a1a'; rr(c, -26, -22, 44, 16, 4); c.fill(); c.fillStyle = '#ffcf3f'; c.fillRect(-26, -22, 44, 3); for (const wx of [-16, 10]) { circ(c, wx, -6, 7, '#3a2a1a'); c.strokeStyle = '#c8a060'; c.lineWidth = 1.4; c.beginPath(); for (let k = 0; k < 4; k++) { const a = t * .3 * Math.sign(e.vx || 1) + k * PI / 4; c.moveTo(wx + Math.cos(a) * 6, -6 + Math.sin(a) * 6); c.lineTo(wx - Math.cos(a) * 6, -6 - Math.sin(a) * 6); } c.stroke(); }
    ell(c, -8, -30, 7, 8, col); eyes(c, -6, -32, 1, 2.4); c.fillStyle = '#f5e6c8'; c.beginPath(); c.moveTo(-12, -37); c.lineTo(-14, -44); c.lineTo(-9, -38); c.fill(); line(c, [18, -18, 26, -26], '#c0302a', 2); c.restore(); return; }
  const sq = Math.sin(t * .2 + e.x) * (e.vx ? 1.2 : .5), big = e.type === 'a' ? 1.15 : e.type === 'f' ? 1.1 : 1;
  c.translate(cx, by); c.scale((e.face || -1) * big, big);
  for (const k of [-1, 1]) line(c, [k * 4, -9, k * 5 + (e.vx ? Math.sin(t * .3) * 3 * k : 0), 0], dk, 4.4);
  c.fillStyle = e.type === 'a' ? '#b8862a' : '#ffcf3f'; rr(c, -9, -12, 18, 5, 2); c.fill();
  ell(c, 0, -18 + sq * .3, e.type === 'f' ? 12 : 10, 10, col);
  if (e.type === 'a') { c.fillStyle = '#c99a3a'; rr(c, -9, -26, 18, 12, 4); c.fill(); circ(c, 0, -20, 2.4, '#e8243c'); }
  else ell(c, 0, -16 + sq * .3, e.type === 'f' ? 7 : 5.5, 6, shade(col, .3));
  circ(c, 0, -31 + sq * .2, 8.5, col);
  c.fillStyle = '#f5e6c8'; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 4, -37); c.lineTo(k * 7.5, -45); c.lineTo(k * 8, -35); c.fill(); }
  if (e.type === 's' || e.type === 'a') { c.fillStyle = e.type === 'a' ? '#8a9ab0' : '#c99a3a'; c.beginPath(); c.arc(0, -33, 9, PI, TAU); c.fill(); c.fillRect(-1.5, -46, 3, 6); }
  eyes(c, 0, -32, look, 2.8);
  c.fillStyle = '#2a1a3a'; rr(c, -4.4, -27, 8.8, 3.4, 1.6); c.fill(); c.fillStyle = '#fff'; c.fillRect(-3.4, -27, 1.6, 2.2); c.fillRect(1.8, -27, 1.6, 2.2);
  if (e.type === 'r') { const a = e.atk > 0 ? -.6 : .5; c.save(); c.translate(8, -20); c.rotate(a); c.fillStyle = '#6a4020'; rr(c, -2, -18, 5, 20, 2); c.fill(); ell(c, .5, -18, 4.5, 6, '#7a4a28'); c.restore(); }
  if (e.type === 's') { line(c, [9, -6, 9, -40], '#7a5a30', 2); c.fillStyle = '#d0d4dc'; c.beginPath(); c.moveTo(9, -48); c.lineTo(6, -40); c.lineTo(12, -40); c.fill(); }
  if (e.type === 'a') { c.fillStyle = '#b8862a'; ell(c, 11, -18, 6, 9); c.fill(); circ(c, 11, -18, 2.6, '#ffcf3f'); }
  if (e.type === 'f' && e.atk > 0) { c.fillStyle = 'rgba(255,140,30,.8)'; ell(c, 8, -26, 5, 3); c.fill(); }
  c.restore();
}

// ---------- bosses ----------
function hpBar(c, b, x, y, w) { c.fillStyle = 'rgba(0,0,0,.4)'; rr(c, x, y, w, 8, 4); c.fill(); c.fillStyle = '#ff4d6d'; rr(c, x, y, w * Math.max(0, b.hp) / b.max, 8, 4); c.fill(); }
function simhika(c, b, t) { const cx = b.x + b.w / 2, top = b.y; c.save(); c.translate(cx, top); if (b.flash > 0 && (b.flash >> 1) % 2) c.globalAlpha = .5;
  c.fillStyle = '#25506a'; c.beginPath(); c.moveTo(-34, 70); c.quadraticCurveTo(-30, 10, 0, 6); c.quadraticCurveTo(30, 10, 34, 70); c.fill();
  for (const k of [-1, 1]) { const a = Math.sin(t * .08 + k) * .3; c.save(); c.translate(k * 26, 30); c.rotate(k * (.9 + a)); c.fillStyle = '#2f6a80'; rr(c, -5, -40, 10, 42, 5); c.fill(); for (let f = 0; f < 3; f++) circ(c, -4 + f * 4, -42, 3, '#2f6a80'); c.restore(); }
  circ(c, 0, 0, 24, '#2f6a80'); c.fillStyle = '#1d8a6a'; for (let k = 0; k < 7; k++) { c.beginPath(); c.moveTo(-22 + k * 7, -14); c.quadraticCurveTo(-26 + k * 7 + Math.sin(t * .1 + k) * 4, 14, -20 + k * 7, 26); c.lineTo(-18 + k * 7, -10); c.fill(); }
  for (const k of [-1, 1]) { circ(c, k * 9, -4, 6, '#ffe45a'); circ(c, k * 9, -3, 2.6, '#1b1b1b'); } c.fillStyle = '#123'; rr(c, -9, 8, 18, 6, 3); c.fill(); c.fillStyle = '#fff'; c.fillRect(-6, 8, 2, 3); c.fillRect(4, 8, 2, 3); c.restore(); }
function surasa(c, b, t) { const cx = b.x + b.w / 2, hy = b.y; c.save(); if (b.flash > 0 && (b.flash >> 1) % 2) c.globalAlpha = .5;
  c.strokeStyle = '#3a9a5a'; c.lineWidth = 30; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx + 40, 420); c.bezierCurveTo(cx + 70, 330, cx + 10, hy + 90, cx + 6, hy + 30); c.stroke();
  c.strokeStyle = '#a8e08a'; c.lineWidth = 12; c.beginPath(); c.moveTo(cx + 30, 420); c.bezierCurveTo(cx + 58, 330, cx - 2, hy + 90, cx - 4, hy + 34); c.stroke();
  c.translate(cx, hy); c.scale(-1, 1); const open = b.mouth || 0;
  c.fillStyle = '#7a3aa0'; c.beginPath(); c.moveTo(-40, -6); c.quadraticCurveTo(0, -56, 40, -6); c.quadraticCurveTo(0, -24, -40, -6); c.fill(); for (let k = -2; k <= 2; k++) circ(c, k * 13, -30 + Math.abs(k) * 6, 3, '#ffcf3f');
  ell(c, 0, 0, 34, 22, '#4caf6a'); ell(c, 22, 6 + open * 8, 22, 9 + open * 4, '#4caf6a'); if (open > 0) { ell(c, 24, 10, 18, 4 + open * 12, '#5a1020'); ell(c, 24, 14 + open * 6, 8, 3 + open * 4, '#ff6a8a'); }
  for (const k of [-1, 1]) { circ(c, 6 + k * 4, -10, 5.5, '#fff5a0'); circ(c, 7.5 + k * 4, -10, 2.2, '#1b1b1b'); }
  c.strokeStyle = '#ff4d6d'; c.lineWidth = 2; if (!open) { c.beginPath(); c.moveTo(42, 8); c.lineTo(54, 8 + Math.sin(t * .4) * 4); c.stroke(); } c.restore(); }
function brute(c, b, t, kind) {
  const cx = b.x + b.w / 2, by = b.y + b.h; c.save(); c.translate(cx, by); c.scale(b.face || -1, 1); if (b.flash > 0 && (b.flash >> 1) % 2) c.globalAlpha = .5;
  const sk = kind === 'lankini' ? '#b03a48' : '#4a5aa8', dk = shade(sk, -.3), step = b.vx ? Math.sin(t * .2) * 5 : 0;
  for (const k of [-1, 1]) line(c, [k * 10, -24, k * 12 + step * k, 0], dk, 10);
  c.fillStyle = kind === 'lankini' ? '#2a1a3a' : '#7a4a1a'; c.beginPath(); c.moveTo(-18, -38); c.lineTo(18, -38); c.lineTo(22, -18); c.lineTo(-22, -18); c.fill(); c.fillStyle = '#ffcf3f'; c.fillRect(-22, -21, 44, 3);
  ell(c, 0, -50, 22, 18, sk); ell(c, 0, -46, 13, 12, shade(sk, .25));
  if (kind === 'lankini') for (let k = 0; k < 4; k++) circ(c, -12 + k * 8, -60, 2.6, '#ffcf3f');
  circ(c, 0, -76, 16, sk);
  if (kind === 'lankini') { c.fillStyle = '#1a0a1a'; for (let k = 0; k < 9; k++) { c.beginPath(); c.moveTo(-16 + k * 4, -84); c.lineTo(-22 + k * 5.4 + Math.sin(t * .1 + k) * 2, -100 - (k % 3) * 3); c.lineTo(-12 + k * 4, -86); c.fill(); } }
  else { c.fillStyle = '#c0302a'; c.beginPath(); c.arc(0, -80, 17, PI, TAU); c.fill(); circ(c, 0, -96, 4, '#ffcf3f'); }
  c.fillStyle = '#f5e6c8'; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 8, -88); c.lineTo(k * 14, -100); c.lineTo(k * 15, -86); c.fill(); }
  eyes(c, 2, -78, 1, 4.4); c.fillStyle = '#2a1a1a'; rr(c, -7, -69, 14, 5, 2); c.fill(); c.fillStyle = '#fff'; c.fillRect(-5, -69, 2.5, 3.6); c.fillRect(3, -69, 2.5, 3.6);
  const sw = b.atk > 0 ? -1.4 + (1 - b.atk / 30) * 2.4 : .3; c.save(); c.translate(18, -56); c.rotate(sw); line(c, [0, 0, 6, 16], sk, 8); c.fillStyle = '#5a3a1a'; rr(c, 2, 10, 7, 36, 3); c.fill(); ell(c, 5.5, 46, 8, 12, '#6a4422'); c.restore();
  c.restore(); }
function kumbha(c, b, t) {
  const cx = b.x + b.w / 2, by = b.y + b.h; c.save(); c.translate(cx, by); c.scale(-1, 1); if (b.flash > 0 && (b.flash >> 1) % 2) c.globalAlpha = .55;
  const sk = '#8a5a3a', dk = '#6a4228', asleep = b.phase === 'sleep', bob = asleep ? Math.sin(t * .05) * 3 : 0;
  for (const k of [-1, 1]) { c.fillStyle = dk; rr(c, k * 26 - 12, -60, 24, 60, 10); c.fill(); ell(c, k * 26, -2, 18, 7, dk); }
  c.fillStyle = '#e0a020'; c.beginPath(); c.moveTo(-50, -96); c.lineTo(50, -96); c.lineTo(56, -56); c.lineTo(-56, -56); c.fill();
  ell(c, 0, -118 + bob, 62, 52, sk); ell(c, 0, -108 + bob, 40, 34, '#b07a50'); circ(c, 0, -104 + bob, 4, dk);
  c.fillStyle = '#ffcf3f'; c.fillRect(-60, -98 + bob, 120, 6);
  circ(c, 0, -186 + bob, 34, sk); c.fillStyle = '#ffcf3f'; c.beginPath(); c.moveTo(-26, -210 + bob); c.lineTo(-20, -232 + bob); c.lineTo(0, -222 + bob); c.lineTo(20, -232 + bob); c.lineTo(26, -210 + bob); c.fill();
  for (const k of [-1, 1]) circ(c, k * 33, -184 + bob, 6, '#ffcf3f');
  if (asleep) { c.strokeStyle = '#2a1a1a'; c.lineWidth = 3; for (const k of [-1, 1]) { c.beginPath(); c.arc(k * 12, -190 + bob, 7, .2, PI - .2); c.stroke(); } ell(c, 0, -166 + bob, 7 + Math.sin(t * .05) * 3, 5 + Math.sin(t * .05) * 2, '#3a1a1a'); }
  else { eyes(c, 0, -192, 1, 7); c.fillStyle = '#3a1a1a'; rr(c, -14, -170, 28, 10, 4); c.fill(); c.fillStyle = '#fff'; c.fillRect(-10, -170, 4, 5); c.fillRect(6, -170, 4, 5); }
  c.strokeStyle = '#2a1a1a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-20, -166 + bob); c.quadraticCurveTo(0, -158 + bob, 20, -166 + bob); if (!asleep) c.stroke();
  const sw = b.atk > 0 ? -2 + (1 - b.atk / 40) * 2.6 : .4; c.save(); c.translate(52, -130 + bob); c.rotate(sw); c.fillStyle = sk; rr(c, -9, 0, 18, 50, 9); c.fill(); c.fillStyle = '#4a2a14'; rr(c, -5, 40, 10, 70, 4); c.fill(); ell(c, 0, 112, 15, 22, '#5a3418'); c.restore();
  c.save(); c.translate(-52, -130 + bob); c.rotate(-.3); c.fillStyle = sk; rr(c, -9, 0, 18, 56, 9); c.fill(); c.restore();
  c.restore();
  if (asleep) { c.fillStyle = '#fff'; c.font = '900 22px system-ui'; for (let k = 0; k < 3; k++) { const p = ((t * .6 + k * 30) % 90) / 90; c.globalAlpha = 1 - p; c.fillText('Z', cx - 30 - p * 30 - k * 4, by - 230 - p * 60); } c.globalAlpha = 1; }
}
function meghnad(c, b, t) {
  const cx = b.x + b.w / 2, by = b.y + b.h; c.save(); c.globalAlpha = Math.max(.08, b.vis); if (b.flash > 0 && (b.flash >> 1) % 2) c.globalAlpha *= .5;
  cloud(c, cx - 40, by + 2, 18, 'rgba(110,100,150,.85)'); c.translate(cx, by); c.scale(b.face || -1, 1);
  c.fillStyle = '#3a2a5a'; c.beginPath(); c.moveTo(-14, -40); c.lineTo(14, -40); c.lineTo(18, -4); c.lineTo(-18, -4); c.fill(); c.fillStyle = '#ffcf3f'; c.fillRect(-18, -8, 36, 3);
  c.fillStyle = '#8a2a8a'; c.beginPath(); c.moveTo(-12, -44); c.quadraticCurveTo(-30, -20, -24, 0); c.lineTo(-10, -30); c.fill();
  ell(c, 0, -46, 13, 10, '#5a4a8a'); circ(c, 0, -62, 10, '#7a6a9a'); crown(c, 0, -70, 1.1, '#7a2ae8');
  eyes(c, 2, -62, 1, 2.8); line(c, [-4, -55, 5, -55], '#2a1a3a', 1.6);
  bow(c, 16, -44, b.atk > 0 ? .8 : 0, 0, 1.2); c.restore();
  if (b.vis > .4) { c.save(); c.globalAlpha = (b.vis - .4) * .8; c.strokeStyle = '#d0b0ff'; c.lineWidth = 2; for (let k = 0; k < 6; k++) { const a = t * .05 + k; c.beginPath(); c.arc(cx, by - 40, 34 + Math.sin(a) * 4, a, a + .5); c.stroke(); } c.restore(); }
}
function vimana(c, v, t, gemsOn) {
  const cx = v.x + v.w / 2, cy = v.y + v.h / 2; c.save(); c.translate(cx, cy + Math.sin(t * .05) * 4); if (v.flash > 0 && (v.flash >> 1) % 2) c.globalAlpha = .55;
  for (const k of [-1, 1]) { c.fillStyle = '#ffe6a8'; c.beginPath(); c.moveTo(k * 40, -4); c.quadraticCurveTo(k * 90, -40 + Math.sin(t * .2) * 6, k * 110, -6); c.quadraticCurveTo(k * 80, -10, k * 40, 10); c.fill(); }
  const g2 = c.createLinearGradient(0, -20, 0, 26); g2.addColorStop(0, '#ffe07a'); g2.addColorStop(1, '#c88a10'); c.fillStyle = g2; c.beginPath(); c.moveTo(-70, -6); c.lineTo(70, -6); c.quadraticCurveTo(60, 28, 0, 30); c.quadraticCurveTo(-60, 28, -70, -6); c.fill();
  c.fillStyle = '#d0302a'; c.fillRect(-60, -10, 120, 6); for (let k = -3; k <= 3; k++) circ(c, k * 16, 12, 3, '#fff2b0');
  c.fillStyle = '#e8b830'; c.beginPath(); c.moveTo(-26, -10); c.lineTo(-22, -50); c.lineTo(22, -50); c.lineTo(26, -10); c.fill(); c.beginPath(); c.moveTo(-30, -50); c.quadraticCurveTo(0, -96, 30, -50); c.fill(); c.fillRect(-1.5, -96, 3, 14); circ(c, 0, -98, 4, '#ff5a3c');
  if (v.rider) { for (let k = -4; k <= 5; k++) { const hx = k * 7.5 - 4; circ(c, hx, -60 + Math.abs(k - .5) * 1.6, 6, '#a06a4a'); crown(c, hx, -66 + Math.abs(k - .5) * 1.6, .45); } }
  c.fillStyle = '#a07a2a'; c.beginPath(); c.moveTo(70, -6); c.quadraticCurveTo(92, -12, 96, -30); c.quadraticCurveTo(84, -20, 70, -14); c.fill(); circ(c, 96, -32, 6, '#ffe07a'); c.fillStyle = '#e88a1a'; c.beginPath(); c.moveTo(101, -32); c.lineTo(110, -30); c.lineTo(101, -28); c.fill();
  for (const gx of [-40, 40]) if (gemsOn) { const pulse = .7 + Math.sin(t * .2) * .3; const g3 = c.createRadialGradient(gx, 10, 1, gx, 10, 16); g3.addColorStop(0, `rgba(120,255,255,${pulse})`); g3.addColorStop(1, 'rgba(60,200,255,0)'); c.fillStyle = g3; c.fillRect(gx - 16, -6, 32, 32); circ(c, gx, 10, 6, '#3ae0ff'); }
  c.restore();
}
function ravana(c, b, t) {
  const cx = b.x + b.w / 2, by = b.y + b.h; c.save(); c.translate(cx, by); c.scale(b.face || -1, 1); if (b.flash > 0 && (b.flash >> 1) % 2) c.globalAlpha = .55;
  const step = b.vx ? Math.sin(t * .25) * 5 : 0, sk = '#a0684a';
  for (const k of [-1, 1]) { line(c, [k * 9, -30, k * 11 + step * k, 0], '#6a2a4a', 9); ell(c, k * 11 + step * k + 3, -1, 7, 3.5, '#ffcf3f'); }
  c.fillStyle = '#a01a3a'; c.beginPath(); c.moveTo(-16, -66); c.quadraticCurveTo(-40, -30, -30, 0); c.lineTo(-8, -40); c.fill();
  c.fillStyle = '#5a1a5a'; c.beginPath(); c.moveTo(-17, -40); c.lineTo(17, -40); c.lineTo(20, -22); c.lineTo(-20, -22); c.fill(); c.fillStyle = '#ffcf3f'; c.fillRect(-20, -25, 40, 3);
  const g2 = c.createLinearGradient(0, -74, 0, -38); g2.addColorStop(0, '#ffe07a'); g2.addColorStop(1, '#b07a10'); c.fillStyle = g2; rr(c, -17, -74, 34, 36, 10); c.fill(); circ(c, 0, -58, 5, '#e8243c');
  for (const k of [-1, 1]) ell(c, k * 19, -70, 8, 6, '#ffcf3f');
  // ten heads: the main one in the middle, four on the left, five on the right
  const heads = b.heads == null ? 10 : b.heads;
  for (let i = 0; i < 10; i++) { const k = i - 4, hx = k * 11, hy = -88 + Math.abs(k) * 2.4, out = i >= heads;
    const main = i === 4, r = main ? 11 : 8;
    circ(c, hx, hy, r, out ? '#8a7a7a' : sk);
    if (!out) { const g = main ? 1 : .7; c.fillStyle = '#1b1b1b'; circ(c, hx + 2 * g, hy - 1, 1.5 * g + .3, '#1b1b1b'); circ(c, hx + 5.5 * g, hy - 1, 1.5 * g + .3, '#1b1b1b');
      c.strokeStyle = '#2a1a1a'; c.lineWidth = 1.4 * g; c.beginPath(); c.moveTo(hx - 1, hy + 3.5 * g); c.quadraticCurveTo(hx + 3.5 * g, hy + 1.5 * g, hx + 8 * g, hy + 3.5 * g); c.stroke(); c.beginPath(); c.moveTo(hx - .5, hy - 4 * g); c.lineTo(hx + 4 * g, hy - 2.6 * g); c.stroke(); }
    else { c.strokeStyle = '#3a2a2a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(hx, hy - 1); c.lineTo(hx + 4, hy - 1); c.moveTo(hx + 5, hy - 1); c.lineTo(hx + 8, hy - 1); c.stroke(); circ(c, hx + 2, hy - r - 4 + Math.sin(t * .2 + i) * 2, 1.6, '#ffe45a'); }
    crown(c, hx, hy - r + 1, main ? 1.05 : .72, main ? '#e8243c' : '#3ab0ff'); }
  const sw = b.atk > 0 ? -1.8 + (1 - b.atk / 30) * 3 : -.4; c.save(); c.translate(17, -66); c.rotate(sw); line(c, [0, 0, 4, 18], sk, 7); c.fillStyle = '#ffcf3f'; c.fillRect(-2, 18, 12, 4); c.fillStyle = '#d8dde8'; c.beginPath(); c.moveTo(1, 22); c.lineTo(7, 22); c.lineTo(5, 64); c.lineTo(2, 58); c.fill(); c.restore();
  c.restore();
}

// ---------- items ----------
function laddoo(c, x, y, t, ph) { const b = Math.sin(t * .07 + ph) * 2; const g2 = c.createRadialGradient(x - 3, y - 3 + b, 1, x, y + b, 8); g2.addColorStop(0, '#ffe08a'); g2.addColorStop(1, '#f0a020'); c.fillStyle = g2; circ(c, x, y + b, 7.5); c.fill(); for (let k = 0; k < 9; k++) circ(c, x - 5 + hsh(k * 3.7 + ph) * 10, y + b - 5 + hsh(k * 5.3 + 2) * 10, .6, '#d88a20'); }
function lotus(c, x, y, t) { const b = Math.sin(t * .06) * 2; for (let k = 0; k < 5; k++) { const a = -PI + (k + .5) * PI / 5; ell(c, x + Math.cos(a) * 5, y + b + Math.sin(a) * 4, 3.5, 8, k % 2 ? '#ffa8c8' : '#ff7aa8', a + PI / 2); } circ(c, x, y + b, 2.6, '#ffd23b'); ell(c, x, y + 6 + b, 9, 2.5, '#3aa860'); }
function scroll(c, x, y, t) { const b = Math.sin(t * .06) * 2.5; const g2 = c.createRadialGradient(x, y + b, 2, x, y + b, 20); g2.addColorStop(0, 'rgba(255,240,160,.8)'); g2.addColorStop(1, 'rgba(255,240,160,0)'); c.fillStyle = g2; c.fillRect(x - 20, y - 20 + b, 40, 40); c.fillStyle = '#f7e2b0'; c.fillRect(x - 8, y - 6 + b, 16, 12); c.fillStyle = '#c0302a'; rr(c, x - 10, y - 8 + b, 3.5, 16, 1.5); c.fill(); rr(c, x + 6.5, y - 8 + b, 3.5, 16, 1.5); c.fill(); c.fillStyle = '#a07a40'; c.fillRect(x - 5, y - 3 + b, 10, 1.2); c.fillRect(x - 5, y + b, 8, 1.2); c.fillRect(x - 5, y + 3 + b, 9, 1.2); }
function herb(c, x, y, t, ch) { const b = Math.sin(t * .08) * 2.5, g2 = c.createRadialGradient(x, y + b, 2, x, y + b, 22); g2.addColorStop(0, ch === 2 ? 'rgba(255,220,120,.9)' : 'rgba(140,255,160,.9)'); g2.addColorStop(1, 'rgba(140,255,160,0)'); c.fillStyle = g2; c.fillRect(x - 22, y - 22 + b, 44, 44);
  if (ch === 2) { circ(c, x, y + b, 8, '#ffd23b'); for (let k = 0; k < 8; k++) { const a = k * PI / 4 + t * .03; line(c, [x + Math.cos(a) * 10, y + b + Math.sin(a) * 10, x + Math.cos(a) * 14, y + b + Math.sin(a) * 14], '#ffb703', 2); } return; }
  line(c, [x, y + 9 + b, x, y - 4 + b], '#2a8a3a', 2); for (const k of [-1, 1]) ell(c, x + k * 5, y + b, 6, 3, '#3ac05a', k * .5); ell(c, x, y - 6 + b, 3, 6, '#5ae07a'); circ(c, x, y - 9 + b, 2.2, '#fff6a0'); }
function flag(c, x, y, on, t) { line(c, [x, y + 32, x, y - 10], '#8a5a2a', 3); c.fillStyle = on ? '#ff8c1a' : '#b8b0a0'; c.beginPath(); const w = Math.sin(t * .15) * 3; c.moveTo(x + 1, y - 10); c.lineTo(x + 24, y - 4 + w); c.lineTo(x + 1, y + 4); c.fill(); if (on) { c.fillStyle = '#fff3c0'; circ(c, x + 9, y - 3, 2.4, '#fff3c0'); } }
function gate(c, x, y, t, open) { // temple gate: x,y = bottom centre
  const g2 = c.createRadialGradient(x, y - 40, 4, x, y - 40, 60); g2.addColorStop(0, `rgba(255,230,140,${open ? .9 : .4})`); g2.addColorStop(1, 'rgba(255,200,100,0)'); c.fillStyle = g2; c.fillRect(x - 60, y - 100, 120, 110);
  c.fillStyle = '#c0302a'; c.fillRect(x - 30, y - 70, 8, 70); c.fillRect(x + 22, y - 70, 8, 70); c.fillStyle = '#e8b830'; c.beginPath(); c.moveTo(x - 38, y - 70); c.lineTo(x + 38, y - 70); c.lineTo(x + 30, y - 82); c.lineTo(x - 30, y - 82); c.fill();
  c.beginPath(); c.moveTo(x - 22, y - 82); c.quadraticCurveTo(x, y - 116, x + 22, y - 82); c.fill(); circ(c, x, y - 112, 4, '#ff8c1a');
  for (let k = -1; k <= 1; k += 2) { line(c, [x + k * 16, y - 70, x + k * 16, y - 60], '#8a5a1a', 1.2); circ(c, x + k * 16, y - 57 + Math.sin(t * .1 + k) * 1, 3, '#ffcf3f'); }
  c.fillStyle = 'rgba(255,236,170,.55)'; c.fillRect(x - 22, y - 70, 44, 70);
  c.strokeStyle = '#ff8fb8'; c.lineWidth = 3; c.beginPath(); for (let k = 0; k <= 10; k++) { const px = x - 30 + k * 6, py = y - 72 + Math.sin(k / 10 * PI) * 8; k ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
}
function ashoka(c, x, y, t) { c.fillStyle = '#6a4424'; c.beginPath(); c.moveTo(x - 10, y); c.quadraticCurveTo(x - 4, y - 60, x - 8, y - 110); c.lineTo(x + 8, y - 110); c.quadraticCurveTo(x + 4, y - 60, x + 12, y); c.fill();
  for (let k = 0; k < 9; k++) ell(c, x - 50 + hsh(k) * 100, y - 120 - hsh(k + 4) * 50, 30, 22, k % 2 ? '#3f8a3c' : '#4f9e4c'); for (let k = 0; k < 22; k++) circ(c, x - 60 + hsh(k + 20) * 120, y - 150 + hsh(k + 40) * 70, 3.2, k % 3 ? '#ff4f3f' : '#ff9a2a'); }
function mountain(c, x, y, t) { c.fillStyle = '#6a8a5a'; c.beginPath(); c.moveTo(x - 60, y); c.lineTo(x - 18, y - 90); c.lineTo(x + 6, y - 70); c.lineTo(x + 26, y - 100); c.lineTo(x + 64, y); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x + 16, y - 86); c.lineTo(x + 26, y - 100); c.lineTo(x + 36, y - 82); c.fill();
  for (let k = 0; k < 10; k++) { const px = x - 40 + hsh(k) * 90, py = y - 10 - hsh(k + 3) * 60, a = .5 + .5 * Math.sin(t * .1 + k); c.globalAlpha = a; circ(c, px, py, 3.4, '#9affb0'); c.globalAlpha = 1; } }

window.ART = { TH, ramText, scenery, weather, tile, HERO, demon, simhika, surasa, brute, kumbha, meghnad, vimana, ravana, hpBar, laddoo, lotus, scroll, herb, flag, gate, ashoka, mountain, cloud, rr, circ, ell, line, shade, hsh };
})();
