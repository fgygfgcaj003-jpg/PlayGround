// Procedural textures, materials and geometry helpers for the CIS train sim.
import * as THREE from 'three';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';

export const PALETTE = {
  cream: 0xe6dcc4,
  creamDark: 0xcfc3a8,
  red: 0xa82a20,
  redDark: 0x7d1f18,
  roof: 0x8d8f8c,
  roofDark: 0x5c5f5e,
  black: 0x18191a,
  metal: 0x8c8f92,
  darkMetal: 0x3c4044,
  rust: 0x8a4d2b,
  wood: 0x8a6a43,
  concrete: 0xa9a49a,
  brick: 0x9c6a4f,
  green: 0x5f6d45,
  grass: 0x6e7a44,
  sky: 0x86a7c9,
  amber: 0xffb03a,
  glass: 0x1d2a35,
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function toTexture(canvas, { repeat = [1, 1], srgb = true, aniso = 4 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

function speckle(g, w, h, rnd, count, colors, minR = 1, maxR = 3, alpha = 0.35) {
  for (let i = 0; i < count; i++) {
    g.globalAlpha = alpha * (0.35 + rnd() * 0.65);
    g.fillStyle = colors[(rnd() * colors.length) | 0];
    const r = minR + rnd() * (maxR - minR);
    g.beginPath();
    g.arc(rnd() * w, rnd() * h, r, 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;
}

// ---------------------------------------------------------------- ground
export function groundTexture() {
  const W = 512, H = 512;
  const c = makeCanvas(W, H), g = c.getContext('2d');
  const rnd = mulberry32(7);
  g.fillStyle = '#6d7844'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 140; i++) {
    const x = rnd() * W, y = rnd() * H, r = 12 + rnd() * 55;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    const cols = ['#77824a', '#626d3d', '#7f8a51', '#8a7c52', '#5b6739'];
    grd.addColorStop(0, cols[(rnd() * cols.length) | 0]);
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  speckle(g, W, H, rnd, 2600, ['#87915a', '#586336', '#9a8b5c', '#48532c'], 0.6, 2.2, 0.5);
  // faint dry grass streaks
  g.globalAlpha = 0.15;
  for (let i = 0; i < 300; i++) {
    g.strokeStyle = rnd() > 0.5 ? '#a99a63' : '#4d5a2d';
    g.lineWidth = 1;
    const x = rnd() * W, y = rnd() * H;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 6, y - 3 - rnd() * 7); g.stroke();
  }
  g.globalAlpha = 1;
  return toTexture(c, { repeat: [70, 70] });
}

export function ballastTexture() {
  const W = 256, H = 256;
  const c = makeCanvas(W, H), g = c.getContext('2d');
  const rnd = mulberry32(19);
  g.fillStyle = '#6f6b63'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 2200; i++) {
    const r = 0.8 + rnd() * 2.6;
    g.fillStyle = ['#8a857b', '#5a564f', '#9a958a', '#4a4741', '#7c766b'][(rnd() * 5) | 0];
    g.beginPath(); g.ellipse(rnd() * W, rnd() * H, r, r * 0.7, rnd() * 3, 0, Math.PI * 2); g.fill();
  }
  speckle(g, W, H, rnd, 500, ['#3f3c37', '#a09a8e'], 0.5, 1.4, 0.4);
  return toTexture(c, { repeat: [3, 90] });
}

export function asphaltTexture() {
  const W = 256, H = 256;
  const c = makeCanvas(W, H), g = c.getContext('2d');
  const rnd = mulberry32(33);
  g.fillStyle = '#4b4b4c'; g.fillRect(0, 0, W, H);
  speckle(g, W, H, rnd, 2800, ['#575757', '#3d3d3e', '#626262', '#454546'], 0.5, 1.8, 0.5);
  g.strokeStyle = 'rgba(30,30,30,0.5)'; g.lineWidth = 1;
  for (let i = 0; i < 8; i++) {
    g.beginPath();
    let x = rnd() * W, y = rnd() * H;
    g.moveTo(x, y);
    for (let j = 0; j < 6; j++) { x += (rnd() - 0.5) * 30; y += (rnd() - 0.5) * 30; g.lineTo(x, y); }
    g.stroke();
  }
  return toTexture(c, { repeat: [2, 60] });
}

export function concreteTexture() {
  const W = 256, H = 256;
  const c = makeCanvas(W, H), g = c.getContext('2d');
  const rnd = mulberry32(51);
  g.fillStyle = '#a5a199'; g.fillRect(0, 0, W, H);
  speckle(g, W, H, rnd, 1400, ['#b5b1a8', '#949087', '#8b877e', '#c0bcb3'], 0.5, 2, 0.35);
  g.strokeStyle = 'rgba(90,88,84,0.55)'; g.lineWidth = 2;
  for (let i = 0; i <= 4; i++) {
    g.beginPath(); g.moveTo(0, i * 64); g.lineTo(W, i * 64); g.stroke();
    g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, H); g.stroke();
  }
  g.strokeStyle = 'rgba(120,116,110,0.35)'; g.lineWidth = 1;
  for (let i = 0; i < 20; i++) {
    g.beginPath(); g.moveTo(rnd() * W, rnd() * H); g.lineTo(rnd() * W, rnd() * H); g.stroke();
  }
  return toTexture(c, { repeat: [1, 1] });
}

export function woodTexture() {
  const W = 256, H = 256;
  const c = makeCanvas(W, H), g = c.getContext('2d');
  const rnd = mulberry32(77);
  g.fillStyle = '#8b6b44'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 18; i++) {
    g.strokeStyle = `rgba(${50 + rnd() * 40},${35 + rnd() * 30},${20 + rnd() * 20},0.35)`;
    g.lineWidth = 1 + rnd() * 2;
    g.beginPath();
    for (let x = 0; x <= W; x += 8) g.lineTo(x, (i / 18) * H + Math.sin(x * 0.05 + i) * 2);
    g.stroke();
  }
  g.strokeStyle = 'rgba(50,36,24,0.6)'; g.lineWidth = 2;
  for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(W, i * 64); g.stroke(); }
  return toTexture(c, { repeat: [1, 1] });
}

export function brickTexture() {
  const W = 256, H = 256;
  const c = makeCanvas(W, H), g = c.getContext('2d');
  const rnd = mulberry32(91);
  g.fillStyle = '#8f5f47'; g.fillRect(0, 0, W, H);
  const bh = 21, bw = 52;
  for (let row = 0; row < H / bh; row++) {
    for (let col = -1; col < W / bw + 1; col++) {
      const off = row % 2 ? bw / 2 : 0;
      const shade = 0.82 + rnd() * 0.35;
      g.fillStyle = `rgb(${(150 * shade) | 0},${(97 * shade) | 0},${(72 * shade) | 0})`;
      g.fillRect(col * bw + off + 1, row * bh + 1, bw - 2, bh - 2);
    }
  }
  speckle(g, W, H, rnd, 700, ['#6f4632', '#a57354', '#c19a7a'], 0.5, 2, 0.25);
  return toTexture(c, { repeat: [1, 1] });
}

// ---------------------------------------------------------------- facades
export function facadeSet(opts = {}) {
  const {
    seed = 1, floors = 9, cols = 8, base = '#b7b0a1', brick = false,
    balcony = true, litChance = 0.3, ground = 'doors', roofBand = '#7c7a74',
  } = opts;
  const W = 512, H = 512;
  const c = makeCanvas(W, H), g = c.getContext('2d');
  const e = makeCanvas(W, H), ge = e.getContext('2d');
  const rnd = mulberry32(seed * 131 + 7);
  ge.fillStyle = '#000'; ge.fillRect(0, 0, W, H);

  if (brick) {
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    const bh = 8, bw = 20;
    for (let row = 0; row < H / bh; row++) {
      for (let col = -1; col < W / bw + 1; col++) {
        const off = row % 2 ? bw / 2 : 0;
        const s = 0.86 + rnd() * 0.28;
        g.fillStyle = `rgba(${(150 * s) | 0},${(110 * s) | 0},${(88 * s) | 0},0.55)`;
        g.fillRect(col * bw + off, row * bh, bw - 1, bh - 1);
      }
    }
  } else {
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    speckle(g, W, H, rnd, 900, ['#c4beb0', '#a49d8f', '#8f897c'], 0.5, 2, 0.2);
  }

  const fh = H / floors;
  const cw = W / cols;
  const topBand = H * 0.055;
  g.fillStyle = roofBand; g.fillRect(0, 0, W, topBand);
  g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(0, topBand, W, 3);

  for (let f = 0; f < floors; f++) {
    const y = topBand + f * ((H - topBand) / floors);
    const floorH = (H - topBand) / floors;
    if (!brick) {
      g.fillStyle = 'rgba(255,255,255,0.055)';
      g.fillRect(0, y + floorH - 2, W, 2);
    }
    for (let col = 0; col < cols; col++) {
      const wx = col * cw + cw * 0.2;
      const wy = y + floorH * 0.18;
      const ww = cw * 0.6;
      const wh = floorH * 0.56;
      const lit = rnd() < litChance;
      // window frame
      g.fillStyle = '#d8d4c8';
      g.fillRect(wx - 2, wy - 2, ww + 4, wh + 4);
      const grd = g.createLinearGradient(wx, wy, wx + ww, wy + wh);
      if (lit) {
        grd.addColorStop(0, '#ffd79a'); grd.addColorStop(0.6, '#e8a95e'); grd.addColorStop(1, '#b9773c');
      } else {
        grd.addColorStop(0, '#46545e'); grd.addColorStop(0.55, '#26323b'); grd.addColorStop(1, '#38454f');
      }
      g.fillStyle = grd; g.fillRect(wx, wy, ww, wh);
      // mullions
      g.strokeStyle = lit ? 'rgba(140,90,40,0.65)' : 'rgba(210,210,205,0.5)';
      g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.stroke();
      g.beginPath(); g.moveTo(wx, wy + wh * 0.52); g.lineTo(wx + ww, wy + wh * 0.52); g.stroke();
      if (lit) {
        ge.fillStyle = rnd() > 0.55 ? '#ffcf87' : '#ffb866';
        ge.fillRect(wx, wy, ww, wh);
        ge.fillStyle = 'rgba(255,225,170,0.55)';
        ge.fillRect(wx + ww * 0.15, wy + wh * 0.2, ww * 0.3, wh * 0.35);
      }
      // balcony
      if (balcony && col % 2 === 1 && f > 0) {
        g.fillStyle = brick ? 'rgba(70,50,40,0.5)' : 'rgba(80,82,80,0.55)';
        g.fillRect(wx - cw * 0.14, wy + wh + 2, ww + cw * 0.28, 4);
        g.strokeStyle = brick ? '#5c4638' : '#6e716e';
        g.lineWidth = 2;
        g.strokeRect(wx - cw * 0.12, wy + wh * 0.55, ww + cw * 0.24, wh * 0.55);
        for (let b = 0; b < 6; b++) {
          const bx = wx - cw * 0.12 + (ww + cw * 0.24) * (b / 5);
          g.beginPath(); g.moveTo(bx, wy + wh * 0.6); g.lineTo(bx, wy + wh + 4); g.stroke();
        }
      }
    }
  }

  // ground floor
  const gy = H - (H - topBand) / floors;
  g.fillStyle = 'rgba(40,40,40,0.35)'; g.fillRect(0, gy, W, H - gy);
  if (ground === 'doors') {
    for (let d = 0; d < 3; d++) {
      const dx = W * (0.14 + d * 0.3);
      g.fillStyle = '#3a3733'; g.fillRect(dx, gy + 14, 44, H - gy - 14);
      g.fillStyle = '#4c4842'; g.fillRect(dx + 4, gy + 18, 36, H - gy - 22);
      g.fillStyle = 'rgba(255,190,120,0.55)'; g.fillRect(dx + 34, gy + 30, 6, 6);
    }
  }
  ge.fillStyle = 'rgba(255,190,110,0.5)'; ge.fillRect(0, gy, W, 4);

  const map = toTexture(c, { repeat: [1, 1], aniso: 8 });
  const emissiveMap = toTexture(e, { repeat: [1, 1], aniso: 4 });
  return { map, emissiveMap };
}

export function makeFacadeMaterial(set, emissiveIntensity = 1.0) {
  return new THREE.MeshStandardMaterial({
    map: set.map,
    emissiveMap: set.emissiveMap,
    emissive: new THREE.Color(0xffb060),
    emissiveIntensity,
    roughness: 0.92,
    metalness: 0.02,
  });
}

// ---------------------------------------------------------------- signs
export function signTexture(text, opts = {}) {
  const {
    w = 512, h = 128, bg = '#12355f', fg = '#f3ead6', border = '#f3ead6',
    font = 'bold 64px "Arial Narrow", Arial, sans-serif', sub = '', subFont = '500 26px Arial, sans-serif',
    borderWidth = 8, stars = 0, stripe = '',
  } = opts;
  const c = makeCanvas(w, h), g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  if (stripe) { g.fillStyle = stripe; g.fillRect(0, h * 0.08, w, h * 0.07); }
  if (border) {
    g.strokeStyle = border; g.lineWidth = borderWidth;
    g.strokeRect(borderWidth / 2, borderWidth / 2, w - borderWidth, h - borderWidth);
  }
  g.fillStyle = fg;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const mainY = sub ? h * 0.42 : h * 0.52;
  g.font = font;
  let size = parseFloat((font.match(/(\d+)px/) || [0, 48])[1]);
  g.fillText(text, w / 2, mainY);
  while (g.measureText(text).width > w * 0.86 && size > 10) {
    size -= 2; g.font = font.replace(/\d+px/, size + 'px');
    g.fillText(text, w / 2, mainY);
  }
  if (sub) {
    g.font = subFont;
    g.fillStyle = 'rgba(243,234,214,0.82)';
    g.fillText(sub, w / 2, h * 0.8);
  }
  for (let i = 0; i < stars; i++) {
    const sx = w * 0.5 + (i - (stars - 1) / 2) * 34;
    drawStar(g, sx, h * 0.9, 9, '#c8342a');
  }
  return toTexture(c, { repeat: [1, 1], aniso: 8 });
}

function drawStar(g, cx, cy, r, color) {
  g.fillStyle = color;
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
  }
  g.closePath(); g.fill();
}

export function speedSignTexture(num, limit = false) {
  const S = 256;
  const c = makeCanvas(S, S), g = c.getContext('2d');
  g.clearRect(0, 0, S, S);
  g.fillStyle = '#f2ecdc';
  g.beginPath(); g.arc(S / 2, S / 2, S * 0.46, 0, Math.PI * 2); g.fill();
  g.strokeStyle = limit ? '#b52c22' : '#1c1c1c';
  g.lineWidth = S * 0.085;
  g.beginPath(); g.arc(S / 2, S / 2, S * 0.42, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#151515';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = 'bold 116px "Arial Narrow", Arial, sans-serif';
  g.fillText(String(num), S / 2, S * 0.54);
  return toTexture(c, { repeat: [1, 1], aniso: 8 });
}

export function billboardTexture(title, sub, opts = {}) {
  const { bg = '#1c4c3a', fg = '#f5edd8', accent = '#d23b2c', w = 1024, h = 512 } = opts;
  const c = makeCanvas(w, h), g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = accent; g.fillRect(0, 0, w, 26);
  g.fillRect(0, h - 20, w, 20);
  g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 2;
  for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, 60 + i * 50); g.lineTo(w, 60 + i * 50); g.stroke(); }
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = 'bold 118px "Arial Narrow", Arial, sans-serif';
  g.fillText(title, w / 2, h * 0.42);
  if (sub) {
    g.font = '600 44px "Arial Narrow", Arial, sans-serif';
    g.fillStyle = 'rgba(245,237,216,0.82)';
    g.fillText(sub, w / 2, h * 0.72);
  }
  return toTexture(c, { repeat: [1, 1], aniso: 8 });
}

export function plateTexture(text, opts = {}) {
  const { bg = '#e9e2cf', fg = '#1a1a1a', w = 256, h = 64 } = opts;
  const c = makeCanvas(w, h), g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#222'; g.lineWidth = 3; g.strokeRect(2, 2, w - 4, h - 4);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = 'bold 38px "Courier New", monospace';
  g.fillText(text, w / 2, h / 2 + 1);
  return toTexture(c, { repeat: [1, 1], aniso: 8 });
}

export function glowTexture(color = '#ffffff') {
  const S = 128;
  const c = makeCanvas(S, S), g = c.getContext('2d');
  const grd = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  grd.addColorStop(0, color);
  grd.addColorStop(0.25, color);
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd; g.fillRect(0, 0, S, S);
  return toTexture(c, { repeat: [1, 1], aniso: 1 });
}

export function cloudTexture(seed = 1) {
  const W = 512, H = 256;
  const c = makeCanvas(W, H), g = c.getContext('2d');
  const rnd = mulberry32(seed * 41 + 3);
  g.clearRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) {
    const x = 60 + rnd() * (W - 120);
    const y = 90 + rnd() * (H - 150);
    const r = 25 + rnd() * 60;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, 'rgba(255,255,255,0.55)');
    grd.addColorStop(0.5, 'rgba(255,250,240,0.22)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  return toTexture(c, { repeat: [1, 1], aniso: 1 });
}

export function smokeTexture() {
  const S = 64;
  const c = makeCanvas(S, S), g = c.getContext('2d');
  const grd = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  grd.addColorStop(0, 'rgba(220,220,215,0.5)');
  grd.addColorStop(0.5, 'rgba(190,190,185,0.22)');
  grd.addColorStop(1, 'rgba(180,180,175,0)');
  g.fillStyle = grd; g.fillRect(0, 0, S, S);
  return toTexture(c, { repeat: [1, 1], aniso: 1 });
}

// ---------------------------------------------------------------- materials
export function createMaterials() {
  const ground = groundTexture();
  const ballast = ballastTexture();
  const asphalt = asphaltTexture();
  const concrete = concreteTexture();
  const wood = woodTexture();
  const brick = brickTexture();

  const facadeA = facadeSet({ seed: 2, floors: 9, cols: 8, base: '#b5afa2', litChance: 0.28 });
  const facadeB = facadeSet({ seed: 5, floors: 5, cols: 6, base: '#a9a08f', brick: true, litChance: 0.32, balcony: true });
  const facadeC = facadeSet({ seed: 9, floors: 12, cols: 9, base: '#b9b3a4', litChance: 0.24 });
  const facadeD = facadeSet({ seed: 13, floors: 3, cols: 4, base: '#b7ab94', litChance: 0.4, balcony: false });

  const std = (color, roughness = 0.9, metalness = 0.02, extra = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });

  const M = {
    ground: std(0xffffff, 1, 0, { map: ground }),
    ballast: std(0xffffff, 0.98, 0, { map: ballast }),
    asphalt: std(0xffffff, 0.92, 0, { map: asphalt }),
    concrete: std(0xffffff, 0.92, 0.02, { map: concrete }),
    concretePlain: std(0xa8a49a, 0.95, 0.02),
    concreteDark: std(0x7b776f, 0.95, 0.02),
    wood: std(0xffffff, 0.9, 0, { map: wood }),
    woodDark: std(0x5f4630, 0.9, 0),
    brick: std(0xffffff, 0.95, 0, { map: brick }),
    brickPlain: std(0x8d5f49, 0.95, 0),
    plaster: std(0xcfc6b3, 0.95, 0),
    plasterBlue: std(0x9fb3b8, 0.95, 0),
    plasterYellow: std(0xcbbd8e, 0.95, 0),
    roof: std(0x5c5e5b, 0.85, 0.15),
    roofRust: std(0x7a5138, 0.9, 0.1),
    metal: std(0x8b8f92, 0.55, 0.6),
    metalDark: std(0x3f4347, 0.6, 0.5),
    metalLight: std(0xb6b8b5, 0.5, 0.55),
    rust: std(0x85502f, 0.92, 0.15),
    black: std(0x171819, 0.8, 0.2),
    rubber: std(0x141414, 0.95, 0),
    red: std(0xa92b21, 0.75, 0.1),
    redBright: std(0xc8342a, 0.7, 0.1),
    cream: std(0xe6dcc4, 0.72, 0.05),
    creamDark: std(0xc9bda2, 0.8, 0.05),
    green: std(0x4f6340, 0.9, 0),
    greenDark: std(0x35482e, 0.95, 0),
    greenBright: std(0x6e8a4b, 0.9, 0),
    blue: std(0x3b5a74, 0.8, 0.1),
    yellow: std(0xc9a83f, 0.85, 0.05),
    orange: std(0xc46a24, 0.85, 0.05),
    white: std(0xe9e4d6, 0.85, 0.02),
    glass: new THREE.MeshStandardMaterial({ color: 0x22313c, roughness: 0.18, metalness: 0.55, emissive: 0x0a1218, emissiveIntensity: 0.4 }),
    glassLit: new THREE.MeshStandardMaterial({ color: 0x5b4a32, roughness: 0.3, metalness: 0.2, emissive: 0xffb45e, emissiveIntensity: 0.55 }),
    lamp: new THREE.MeshStandardMaterial({ color: 0xfff3d0, emissive: 0xffc46a, emissiveIntensity: 2.2, roughness: 0.4 }),
    lampCool: new THREE.MeshStandardMaterial({ color: 0xe8f4ff, emissive: 0xbfe2ff, emissiveIntensity: 1.8, roughness: 0.4 }),
    headlight: new THREE.MeshBasicMaterial({ color: 0xfff4cf }),
    taillight: new THREE.MeshBasicMaterial({ color: 0xff2a1c }),
    facadeA: makeFacadeMaterial(facadeA, 1.0),
    facadeB: makeFacadeMaterial(facadeB, 1.0),
    facadeC: makeFacadeMaterial(facadeC, 1.0),
    facadeD: makeFacadeMaterial(facadeD, 1.0),
    treeBirch: std(0xcfcabb, 0.9, 0),
    treeBirchDark: std(0x6b6a5c, 0.9, 0),
    treePine: std(0x3c5236, 0.95, 0),
    treePineDark: std(0x2c4029, 0.95, 0),
    treeLeaf: std(0x6d8443, 0.95, 0),
    treeLeafDark: std(0x506b36, 0.95, 0),
    grass: std(0x718047, 0.98, 0),
    dirt: std(0x8b7752, 0.98, 0),
    water: new THREE.MeshStandardMaterial({ color: 0x3d5a63, roughness: 0.15, metalness: 0.5, transparent: true, opacity: 0.92 }),
    fence: std(0x8d8a80, 0.92, 0.02),
    fenceGreen: std(0x53624a, 0.9, 0.05),
    fenceRed: std(0x8d4a3c, 0.9, 0.05),
    graffiti: std(0x7d8a70, 0.95, 0),
    platformLine: std(0xe4ddc8, 0.85, 0.02),
    cable: new THREE.LineBasicMaterial({ color: 0x2c2e2f, transparent: true, opacity: 0.9 }),
    wire: new THREE.LineBasicMaterial({ color: 0x3a3c3c, transparent: true, opacity: 0.85 }),
    skin: std(0xc9a483, 0.9, 0),
    cloth: std(0x7a6a5a, 0.95, 0),
    dog: std(0x6b5236, 0.95, 0),
    cat: std(0x8a6b48, 0.95, 0),
  };
  return M;
}

// ---------------------------------------------------------------- builder
export class MeshBuilder {
  constructor() {
    this.buckets = new Map();
  }

  add(geometry, material, matrix = null) {
    let g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    if (matrix) g.applyMatrix4(matrix);
    if (!this.buckets.has(material)) this.buckets.set(material, []);
    this.buckets.get(material).push(g);
    return this;
  }

  box(w, h, d, material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Matrix4();
    m.compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
      new THREE.Vector3(1, 1, 1)
    );
    return this.add(new THREE.BoxGeometry(w, h, d), material, m);
  }

  cyl(rt, rb, h, seg, material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, open = false) {
    const m = new THREE.Matrix4();
    m.compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
      new THREE.Vector3(1, 1, 1)
    );
    return this.add(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), material, m);
  }

  sphere(r, material, x = 0, y = 0, z = 0, ws = 10, hs = 8, sx = 1, sy = 1, sz = 1) {
    const m = new THREE.Matrix4();
    m.compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion(),
      new THREE.Vector3(sx, sy, sz)
    );
    return this.add(new THREE.SphereGeometry(r, ws, hs), material, m);
  }

  plane(w, h, material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Matrix4();
    m.compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
      new THREE.Vector3(1, 1, 1)
    );
    return this.add(new THREE.PlaneGeometry(w, h), material, m);
  }

  build(parent, { castShadow = true, receiveShadow = true, name = '' } = {}) {
    const meshes = [];
    for (const [material, geometries] of this.buckets) {
      if (!geometries.length) continue;
      const merged = mergeGeometries(geometries, false);
      for (const g of geometries) g.dispose();
      const mesh = new THREE.Mesh(merged, material);
      mesh.castShadow = castShadow;
      mesh.receiveShadow = receiveShadow;
      if (name) mesh.name = name;
      parent.add(mesh);
      meshes.push(mesh);
    }
    this.buckets.clear();
    return meshes;
  }
}

// ---------------------------------------------------------------- misc helpers
export function makeSprite(texture, color = 0xffffff, size = 2, opacity = 1) {
  const material = new THREE.SpriteMaterial({
    map: texture,
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(size, size, 1);
  return sprite;
}

export function makeSignMesh(texture, width, height, { emissive = 0.35, doubleSide = true } = {}) {
  const material = new THREE.MeshStandardMaterial({
    map: texture,
    roughness: 0.75,
    metalness: 0.05,
    emissiveMap: texture,
    emissive: 0xffffff,
    emissiveIntensity: emissive,
    side: doubleSide ? THREE.DoubleSide : THREE.FrontSide,
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
}

export function roundedBoxGeometry(w, h, d, r = 0.15, seg = 2) {
  // simple beveled box built from a box + chamfer is overkill; use scaled sphere-ish box
  const g = new THREE.BoxGeometry(w, h, d, seg, seg, seg);
  const pos = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const ex = Math.max(0, Math.abs(v.x) - (w / 2 - r));
    const ey = Math.max(0, Math.abs(v.y) - (h / 2 - r));
    const ez = Math.max(0, Math.abs(v.z) - (d / 2 - r));
    const len = Math.hypot(ex, ey, ez);
    if (len > 0) {
      const k = r / len;
      v.x -= Math.sign(v.x) * ex * (1 - 0);
      // pull corners inward for a chamfered silhouette
      v.x += -Math.sign(v.x) * (ex - Math.min(ex, r)) * 0.35;
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

export function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
export function lerp(a, b, t) { return a + (b - a) * t; }
export function damp(a, b, lambda, dt) { return lerp(a, b, 1 - Math.exp(-lambda * dt)); }
export function randRange(rnd, a, b) { return a + rnd() * (b - a); }
