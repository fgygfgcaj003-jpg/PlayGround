import * as THREE from 'three';

const cache = new Map();

function rng(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeCanvas(w = 256, h = 256) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function finish(canvas, { repeat = [1, 1], srgb = true } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

function speckle(ctx, w, h, colors, count, rand, size = 2) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[Math.floor(rand() * colors.length)];
    const s = 1 + rand() * size;
    ctx.fillRect(rand() * w, rand() * h, s, s);
  }
}

export function grassTexture() {
  if (cache.has('grass')) return cache.get('grass');
  const w = 512, h = 512, c = makeCanvas(w, h), ctx = c.getContext('2d'), rand = rng(7);
  ctx.fillStyle = '#66744a';
  ctx.fillRect(0, 0, w, h);
  // soft patches
  for (let i = 0; i < 90; i++) {
    const x = rand() * w, y = rand() * h, r = 20 + rand() * 90;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const tone = rand() > 0.5 ? 'rgba(92,106,65,.25)' : 'rgba(119,120,78,.2)';
    g.addColorStop(0, tone); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  // blades
  for (let i = 0; i < 7000; i++) {
    const x = rand() * w, y = rand() * h;
    const shades = ['#57663f', '#738154', '#84905c', '#4d5c39', '#6b7850'];
    ctx.strokeStyle = shades[Math.floor(rand() * shades.length)];
    ctx.globalAlpha = 0.35 + rand() * 0.4;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rand() - .5) * 3, y - 2 - rand() * 5); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // dirt scuffs
  speckle(ctx, w, h, ['rgba(87,76,52,.35)', 'rgba(110,94,63,.25)', 'rgba(50,59,38,.25)'], 700, rand, 4);
  const t = finish(c, { repeat: [40, 40] });
  cache.set('grass', t); return t;
}

export function asphaltTexture() {
  if (cache.has('asphalt')) return cache.get('asphalt');
  const w = 256, h = 256, c = makeCanvas(w, h), ctx = c.getContext('2d'), rand = rng(19);
  ctx.fillStyle = '#3d4345'; ctx.fillRect(0, 0, w, h);
  speckle(ctx, w, h, ['#34393b', '#484e50', '#2e3335', '#53595b', '#41474a'], 4800, rand, 2);
  // cracks
  ctx.strokeStyle = 'rgba(20,23,24,.45)'; ctx.lineWidth = 1;
  for (let i = 0; i < 9; i++) {
    let x = rand() * w, y = rand() * h;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let j = 0; j < 6; j++) { x += (rand() - .5) * 26; y += (rand() - .5) * 26; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  const t = finish(c, { repeat: [2, 2] });
  cache.set('asphalt', t); return t;
}

export function concreteTexture() {
  if (cache.has('concrete')) return cache.get('concrete');
  const w = 256, h = 256, c = makeCanvas(w, h), ctx = c.getContext('2d'), rand = rng(33);
  ctx.fillStyle = '#a6a397'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) {
    ctx.fillStyle = rand() > .5 ? 'rgba(255,255,255,.05)' : 'rgba(50,50,45,.06)';
    ctx.fillRect(rand() * w, rand() * h, 1 + rand() * 3, 1 + rand() * 3);
  }
  // panel seams — horizontal + vertical
  ctx.strokeStyle = 'rgba(67,66,60,.45)'; ctx.lineWidth = 2;
  for (let y = 0; y < h; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  for (let x = 0; x < w; x += 128) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  // stains
  for (let i = 0; i < 20; i++) {
    const x = rand() * w, y = rand() * h, r = 8 + rand() * 35;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(73,70,60,.13)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  const t = finish(c, { repeat: [1, 1] });
  cache.set('concrete', t); return t;
}

export function brickTexture() {
  if (cache.has('brick')) return cache.get('brick');
  const w = 256, h = 256, c = makeCanvas(w, h), ctx = c.getContext('2d'), rand = rng(51);
  ctx.fillStyle = '#8b5a44'; ctx.fillRect(0, 0, w, h);
  const bw = 32, bh = 14;
  for (let row = 0; row < h / bh; row++) {
    const off = row % 2 ? bw / 2 : 0;
    for (let col = -1; col < w / bw + 1; col++) {
      const shades = ['#96624a', '#8a5842', '#a06a50', '#7e503c', '#94634c', '#ad7458'];
      ctx.fillStyle = shades[Math.floor(rand() * shades.length)];
      ctx.fillRect(col * bw + off + 1, row * bh + 1, bw - 2, bh - 2);
    }
  }
  ctx.globalAlpha = .15;
  speckle(ctx, w, h, ['#2f211a', '#d8a184', '#543a2e'], 1600, rand, 3);
  ctx.globalAlpha = 1;
  const t = finish(c, { repeat: [1, 1] });
  cache.set('brick', t); return t;
}

export function roofTexture() {
  if (cache.has('roof')) return cache.get('roof');
  const w = 256, h = 256, c = makeCanvas(w, h), ctx = c.getContext('2d'), rand = rng(63);
  ctx.fillStyle = '#4b4d4c'; ctx.fillRect(0, 0, w, h);
  speckle(ctx, w, h, ['#404241', '#575958', '#383a39', '#5e605f'], 4200, rand, 2);
  // roofing felt strips
  ctx.strokeStyle = 'rgba(25,27,26,.4)'; ctx.lineWidth = 1;
  for (let y = 0; y < h; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  const t = finish(c, { repeat: [1, 1] });
  cache.set('roof', t); return t;
}

export function metalTexture() {
  if (cache.has('metal')) return cache.get('metal');
  const w = 256, h = 256, c = makeCanvas(w, h), ctx = c.getContext('2d'), rand = rng(71);
  ctx.fillStyle = '#8b9293'; ctx.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 16) {
    ctx.fillStyle = x % 32 ? 'rgba(255,255,255,.06)' : 'rgba(30,36,37,.12)';
    ctx.fillRect(x, 0, 8, h);
  }
  speckle(ctx, w, h, ['rgba(110,80,55,.12)', 'rgba(40,43,43,.14)', 'rgba(210,215,212,.12)'], 700, rand, 4);
  const t = finish(c, { repeat: [1, 1] });
  cache.set('metal', t); return t;
}

export function dirtTexture() {
  if (cache.has('dirt')) return cache.get('dirt');
  const w = 256, h = 256, c = makeCanvas(w, h), ctx = c.getContext('2d'), rand = rng(83);
  ctx.fillStyle = '#6f6047'; ctx.fillRect(0, 0, w, h);
  speckle(ctx, w, h, ['#7d6c50', '#5e513c', '#8a775a', '#544834', '#92805f'], 6500, rand, 3);
  for (let i = 0; i < 28; i++) {
    ctx.fillStyle = 'rgba(55,48,35,.25)';
    ctx.beginPath(); ctx.ellipse(rand() * w, rand() * h, 4 + rand() * 15, 2 + rand() * 6, rand() * 3, 0, Math.PI * 2); ctx.fill();
  }
  const t = finish(c, { repeat: [1, 1] });
  cache.set('dirt', t); return t;
}

export function snowTexture() {
  if (cache.has('snow')) return cache.get('snow');
  const w = 256, h = 256, c = makeCanvas(w, h), ctx = c.getContext('2d'), rand = rng(97);
  ctx.fillStyle = '#dce4e6'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 3000; i++) {
    ctx.fillStyle = rand() > .5 ? 'rgba(255,255,255,.5)' : 'rgba(168,184,190,.28)';
    ctx.fillRect(rand() * w, rand() * h, 1 + rand() * 2.5, 1 + rand() * 2.5);
  }
  const t = finish(c, { repeat: [26, 26] });
  cache.set('snow', t); return t;
}

export function coalTexture() {
  if (cache.has('coal')) return cache.get('coal');
  const w = 128, h = 128, c = makeCanvas(w, h), ctx = c.getContext('2d'), rand = rng(101);
  ctx.fillStyle = '#24262a'; ctx.fillRect(0, 0, w, h);
  speckle(ctx, w, h, ['#3c4046', '#181a1d', '#4b4f55', '#101112'], 1600, rand, 3);
  const t = finish(c); cache.set('coal', t); return t;
}

export function woodTexture() {
  if (cache.has('wood')) return cache.get('wood');
  const w = 128, h = 128, c = makeCanvas(w, h), ctx = c.getContext('2d'), rand = rng(113);
  ctx.fillStyle = '#7d5c3c'; ctx.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 8) {
    ctx.fillStyle = `rgba(${50 + rand() * 40},${34 + rand() * 26},${18 + rand() * 18},.2)`;
    ctx.fillRect(0, y, w, 1 + rand() * 2);
  }
  for (let i = 0; i < 150; i++) {
    ctx.fillStyle = 'rgba(50,34,20,.18)';
    ctx.fillRect(rand() * w, rand() * h, 4 + rand() * 12, 1);
  }
  const t = finish(c, { repeat: [1, 1] });
  cache.set('wood', t); return t;
}

export function waterTexture() {
  if (cache.has('water')) return cache.get('water');
  const w = 256, h = 256, c = makeCanvas(w, h), ctx = c.getContext('2d'), rand = rng(127);
  ctx.fillStyle = '#415b60'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) {
    ctx.strokeStyle = `rgba(${150 + rand() * 60},${180 + rand() * 50},${185 + rand() * 40},${.06 + rand() * .12})`;
    ctx.lineWidth = 1 + rand() * 2;
    const y = rand() * h;
    ctx.beginPath(); ctx.moveTo(rand() * w, y); ctx.bezierCurveTo(rand() * w, y + 6, rand() * w, y - 6, w, y); ctx.stroke();
  }
  const t = finish(c, { repeat: [8, 8] });
  cache.set('water', t); return t;
}

export function signTexture(text, opts = {}) {
  const {
    bg = '#8f2e20', fg = '#f4ead2', sub = '', w = 512, h = 128,
    font = '800', subColor = '#e4cda4', border = '#d8c9a8', star = false,
  } = opts;
  const key = 'sign:' + [text, bg, fg, sub, w, h, font, subColor, border, star].join('|');
  if (cache.has(key)) return cache.get(key);
  const c = makeCanvas(w, h), ctx = c.getContext('2d');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  if (border) { ctx.strokeStyle = border; ctx.lineWidth = 5; ctx.strokeRect(6, 6, w - 12, h - 12); }
  // subtle weathering
  for (let i = 0; i < 300; i++) {
    ctx.fillStyle = 'rgba(255,255,255,.025)';
    ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
  }
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = fg;
  const fs = sub ? h * 0.36 : h * 0.5;
  ctx.font = `${font} ${fs}px "Arial Narrow", "Segoe UI", Arial, sans-serif`;
  ctx.fillText(text, w / 2, sub ? h * 0.4 : h * 0.52);
  if (sub) {
    ctx.fillStyle = subColor;
    ctx.font = `600 ${h * 0.17}px "Segoe UI", Arial, sans-serif`;
    ctx.fillText(sub, w / 2, h * 0.74);
  }
  if (star) {
    ctx.save(); ctx.translate(w - 42, 36); ctx.fillStyle = border;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5;
      const r = i % 2 ? 5 : 12;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  cache.set(key, t); return t;
}

export function smokeSprite() {
  if (cache.has('smoke')) return cache.get('smoke');
  const s = 64, c = makeCanvas(s, s), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 1, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,.9)');
  g.addColorStop(.45, 'rgba(230,230,230,.4)');
  g.addColorStop(1, 'rgba(200,200,200,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  const t = new THREE.CanvasTexture(c);
  cache.set('smoke', t); return t;
}

export function glowSprite() {
  if (cache.has('glow')) return cache.get('glow');
  const s = 64, c = makeCanvas(s, s), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,220,150,1)');
  g.addColorStop(.25, 'rgba(255,200,110,.55)');
  g.addColorStop(1, 'rgba(255,170,70,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  const t = new THREE.CanvasTexture(c);
  cache.set('glow', t); return t;
}

export function statusIconTexture(kind) {
  const key = 'status:' + kind;
  if (cache.has(key)) return cache.get(key);
  const s = 96, c = makeCanvas(s, s), ctx = c.getContext('2d');
  const colors = { power: '#f0c14b', heat: '#e2725b', water: '#6fa8c9', road: '#d8c9a8', work: '#9ebd7b', food: '#c9a46f', goods: '#b9a4c9' };
  const glyph = { power: '⚡', heat: '❄', water: '◈', road: '⌁', work: '⚒', food: '✚', goods: '▣' };
  ctx.beginPath(); ctx.arc(s / 2, s / 2, s / 2 - 5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(10,15,18,.88)'; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = colors[kind] || '#eee'; ctx.stroke();
  ctx.fillStyle = colors[kind] || '#eee';
  ctx.font = '700 44px "Segoe UI", Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(glyph[kind] || '!', s / 2, s / 2 + 2);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, t); return t;
}
