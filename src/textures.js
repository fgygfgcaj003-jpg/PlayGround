import * as THREE from 'three';
import { mulberry32, hash2, clamp, lerp } from './terrain.js';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}
function finish(c, { repeatY = false, srgb = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.ClampToEdgeWrapping;
  t.wrapT = repeatY ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

function noiseFill(g, w, h, rnd, base, amp = 16, step = 2) {
  const img = g.getImageData(0, 0, w, h);
  const d = img.data;
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const i = (y * w + x) * 4;
      const n = (hash2(x >> 1, y >> 1, 5) - 0.5) * 2;
      const n2 = (hash2(x >> 3, y >> 3, 11) - 0.5) * 2;
      const v = (n * amp + n2 * amp * 0.6) * (1 - 0);
      d[i] = clamp(base[0] + v, 0, 255);
      d[i + 1] = clamp(base[1] + v, 0, 255);
      d[i + 2] = clamp(base[2] + v, 0, 255);
      d[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  void rnd; void step;
}

function roadAsphaltBase(g, w, h, color, rnd, cracks = 0) {
  noiseFill(g, w, h, rnd, color, 13);
  // Продольные полосы износа
  g.save();
  for (let i = 0; i < 5; i++) {
    const x = (0.15 + i * 0.17) * w;
    const grd = g.createLinearGradient(x - 14, 0, x + 14, 0);
    grd.addColorStop(0, 'rgba(255,255,255,0)'); grd.addColorStop(0.5, 'rgba(255,255,255,0.035)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.fillRect(x - 14, 0, 28, h);
  }
  // Заплатки
  for (let i = 0; i < 3; i++) {
    g.fillStyle = `rgba(20,20,20,${0.05 + rnd() * 0.06})`;
    const pw = 30 + rnd() * 50, ph = 40 + rnd() * 100;
    g.fillRect(rnd() * (w - pw), rnd() * (h - ph), pw, ph);
  }
  // Трещины
  g.strokeStyle = 'rgba(15,15,15,0.28)'; g.lineWidth = 1.2;
  for (let i = 0; i < cracks; i++) {
    let x = rnd() * w, y = rnd() * h;
    g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 7; k++) { x += (rnd() - 0.5) * 30; y += 8 + rnd() * 22; g.lineTo(x, y); }
    g.stroke();
  }
  g.restore();
}
function edgeLines(g, w, h, inset, width, alpha = 0.85) {
  g.fillStyle = `rgba(232,230,220,${alpha})`;
  g.fillRect(inset, 0, width, h);
  g.fillRect(w - inset - width, 0, width, h);
}
function centerDash(g, w, h, width, alpha = 0.8) {
  g.fillStyle = `rgba(236,218,140,${alpha})`;
  for (let y = -40; y < h; y += 170) {
    g.fillRect(w / 2 - width / 2, y, width, 92);
  }
}

export function makeRoadTextures() {
  const out = {};
  // Шоссе
  {
    const w = 256, h = 512, c = canvas(w, h), g = c.getContext('2d'), rnd = mulberry32(12);
    roadAsphaltBase(g, w, h, [62, 64, 68], rnd, 8);
    edgeLines(g, w, h, 15, 6, 0.82);
    centerDash(g, w, h, 6, 0.8);
    out.highway = finish(c, { repeatY: true, aniso: 12 });
  }
  // Асфальтовая дорога
  {
    const w = 256, h = 512, c = canvas(w, h), g = c.getContext('2d'), rnd = mulberry32(22);
    roadAsphaltBase(g, w, h, [70, 71, 73], rnd, 5);
    // обочины
    g.fillStyle = 'rgba(128,117,98,0.55)'; g.fillRect(0, 0, 8, h); g.fillRect(w - 8, 0, 8, h);
    edgeLines(g, w, h, 18, 5, 0.6);
    centerDash(g, w, h, 5, 0.62);
    out.asphalt = finish(c, { repeatY: true, aniso: 12 });
  }
  // Кольцо испытаний
  {
    const w = 256, h = 512, c = canvas(w, h), g = c.getContext('2d'), rnd = mulberry32(33);
    roadAsphaltBase(g, w, h, [52, 54, 58], rnd, 12);
    edgeLines(g, w, h, 10, 7, 0.9);
    g.fillStyle = 'rgba(236,196,86,0.72)';
    for (let y = 0; y < h; y += 64) g.fillRect(w / 2 - 3, y, 6, 30);
    out.circuit = finish(c, { repeatY: true, aniso: 12 });
  }
  // Грунтовка
  {
    const w = 256, h = 512, c = canvas(w, h), g = c.getContext('2d'), rnd = mulberry32(44);
    noiseFill(g, w, h, rnd, [137, 116, 86], 22);
    // колеи
    for (const cx of [0.26, 0.74]) {
      const grd = g.createLinearGradient((cx - 0.13) * w, 0, (cx + 0.13) * w, 0);
      grd.addColorStop(0, 'rgba(70,54,38,0)'); grd.addColorStop(0.5, 'rgba(70,54,38,0.42)'); grd.addColorStop(1, 'rgba(70,54,38,0)');
      g.fillStyle = grd; g.fillRect((cx - 0.13) * w, 0, 0.26 * w, h);
    }
    g.fillStyle = 'rgba(90,105,60,0.22)'; g.fillRect(w * 0.45, 0, w * 0.1, h);
    g.fillStyle = 'rgba(176,156,122,0.35)'; g.fillRect(0, 0, 12, h); g.fillRect(w - 12, 0, 12, h);
    // камешки
    for (let i = 0; i < 600; i++) {
      g.fillStyle = `rgba(${rnd() > 0.5 ? '190,178,155' : '70,58,45'},${0.14 + rnd() * 0.25})`;
      const r = 1 + rnd() * 2.4; g.beginPath(); g.arc(rnd() * w, rnd() * h, r, 0, 6.283); g.fill();
    }
    out.dirt = finish(c, { repeatY: true, aniso: 8 });
  }
  // Гравий
  {
    const w = 256, h = 512, c = canvas(w, h), g = c.getContext('2d'), rnd = mulberry32(55);
    noiseFill(g, w, h, rnd, [146, 138, 122], 20);
    for (const cx of [0.28, 0.72]) {
      g.fillStyle = 'rgba(92,84,72,0.22)'; g.fillRect((cx - 0.09) * w, 0, 0.18 * w, h);
    }
    for (let i = 0; i < 1100; i++) {
      const v = 110 + Math.floor(rnd() * 100);
      g.fillStyle = `rgba(${v},${v - 4},${v - 12},${0.22 + rnd() * 0.3})`;
      g.beginPath(); g.arc(rnd() * w, rnd() * h, 1 + rnd() * 2.6, 0, 6.283); g.fill();
    }
    out.gravel = finish(c, { repeatY: true, aniso: 8 });
  }
  return out;
}

export function makeConcreteTexture() {
  const w = 1024, h = 448, c = canvas(w, h), g = c.getContext('2d'), rnd = mulberry32(101);
  // основа
  noiseFill(g, w, h, rnd, [136, 137, 132], 15);
  // крупные пятна и подтёки
  for (let i = 0; i < 40; i++) {
    const grd = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    const dark = rnd() > 0.45;
    grd.addColorStop(0, dark ? 'rgba(55,55,52,0.14)' : 'rgba(225,225,215,0.10)');
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.save(); g.translate(rnd() * w, rnd() * h); g.scale(20 + rnd() * 90, 14 + rnd() * 55);
    g.fillStyle = grd; g.beginPath(); g.arc(0, 0, 1, 0, 6.283); g.fill(); g.restore();
  }
  // швы плит 56×56 px
  g.strokeStyle = 'rgba(46,46,44,0.62)'; g.lineWidth = 2;
  for (let x = 0; x <= w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y <= h; y += 56) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = 'rgba(220,220,210,0.16)'; g.lineWidth = 1;
  for (let x = 2; x <= w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  // разметка: жёлтая рамка
  g.strokeStyle = 'rgba(233,187,64,0.86)'; g.lineWidth = 7; g.strokeRect(16, 16, w - 32, h - 32);
  g.lineWidth = 3; g.strokeRect(27, 27, w - 54, h - 54);
  // стартовая зона / парковка слева
  g.strokeStyle = 'rgba(232,232,224,0.6)'; g.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    const x = 54 + i * 32; g.beginPath(); g.moveTo(x, 56); g.lineTo(x, 132); g.stroke();
  }
  // большие стоп-линии и стрелки
  g.fillStyle = 'rgba(236,236,226,0.82)';
  g.fillRect(64, 214, 120, 8); g.fillRect(64, 238, 120, 8);
  // стрелка
  g.save(); g.translate(704, 224); g.fillStyle = 'rgba(233,187,64,0.86)';
  g.beginPath(); g.moveTo(-70, -9); g.lineTo(20, -9); g.lineTo(20, -28); g.lineTo(74, 0); g.lineTo(20, 28); g.lineTo(20, 9); g.lineTo(-70, 9); g.closePath(); g.fill(); g.restore();
  // круг разворота
  g.strokeStyle = 'rgba(233,187,64,0.8)'; g.lineWidth = 6;
  g.beginPath(); g.arc(840, 224, 72, 0, 6.283); g.stroke();
  g.strokeStyle = 'rgba(232,232,224,0.55)'; g.lineWidth = 3;
  g.beginPath(); g.arc(840, 224, 52, 0, 6.283); g.stroke();
  // трафарет 470
  g.save(); g.translate(470, 242); g.rotate(-0.03);
  g.font = '900 154px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 9; g.strokeStyle = 'rgba(236,236,226,0.56)'; g.strokeText('470', 0, 0);
  g.fillStyle = 'rgba(236,236,226,0.13)'; g.fillText('470', 0, 0);
  g.restore();
  // мелкие потёртости
  for (let i = 0; i < 90; i++) {
    g.strokeStyle = `rgba(25,25,25,${0.05 + rnd() * 0.08})`; g.lineWidth = 0.8 + rnd() * 1.2;
    let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 5; k++) { x += (rnd() - 0.5) * 26; y += (rnd() - 0.5) * 26; g.lineTo(x, y); }
    g.stroke();
  }
  const t = finish(c, { aniso: 16 });
  return t;
}

export function makePadRoughnessNormal() {
  // Небольшая карта неровностей для бетона
  const s = 256, c = canvas(s, s), g = c.getContext('2d');
  noiseFill(g, s, s, mulberry32(3), [128, 128, 255], 45);
  return finish(c, { srgb: false });
}

export function makeStartLineTexture() {
  const w = 512, h = 96, c = canvas(w, h), g = c.getContext('2d');
  const cols = 16, rows = 3, cw = w / cols, ch = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    g.fillStyle = (x + y) % 2 ? '#e9e7df' : '#151617';
    g.fillRect(x * cw, y * ch, cw, ch);
  }
  return finish(c, { aniso: 8 });
}

export function makeTargetTexture() {
  const s = 256, c = canvas(s, s), g = c.getContext('2d');
  g.fillStyle = '#e9e5d8'; g.fillRect(0, 0, s, s);
  // силуэт-мишень
  g.fillStyle = '#d33a2c';
  g.beginPath(); g.arc(128, 112, 82, 0, 6.283); g.fill();
  g.fillStyle = '#ece8dc'; g.beginPath(); g.arc(128, 112, 62, 0, 6.283); g.fill();
  g.fillStyle = '#d33a2c'; g.beginPath(); g.arc(128, 112, 42, 0, 6.283); g.fill();
  g.fillStyle = '#ece8dc'; g.beginPath(); g.arc(128, 112, 22, 0, 6.283); g.fill();
  g.fillStyle = '#22262a'; g.beginPath(); g.arc(128, 112, 10, 0, 6.283); g.fill();
  // плечи силуэта
  g.fillStyle = '#2a2f33';
  g.beginPath(); g.moveTo(78, 186); g.lineTo(128, 160); g.lineTo(178, 186); g.lineTo(166, 240); g.lineTo(90, 240); g.closePath(); g.fill();
  g.strokeStyle = '#33373a'; g.lineWidth = 6; g.strokeRect(3, 3, s - 6, s - 6);
  g.fillStyle = 'rgba(25,28,30,0.8)'; g.font = 'bold 24px Arial, sans-serif'; g.textAlign = 'center';
  g.fillText('№ 470', 128, 232);
  // потёртости
  const rnd = mulberry32(8);
  for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(60,55,48,${rnd() * 0.16})`; g.fillRect(rnd() * s, rnd() * s, 1 + rnd() * 3, 1 + rnd() * 3); }
  return finish(c, { aniso: 8 });
}

export function makeBannerTexture(text = 'ПОЛИГОН 470 · СТАРТ', w = 1024, h = 128) {
  const c = canvas(w, h), g = c.getContext('2d');
  g.fillStyle = '#181c1b'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#f0a52c'; g.fillRect(0, 0, 26, h); g.fillRect(w - 26, 0, 26, h);
  g.fillStyle = '#f2ede0'; g.font = `700 ${Math.floor(h * 0.5)}px "Russo One", Arial, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, w / 2, h / 2 + 4);
  g.fillStyle = '#f0a52c';
  for (let i = 0; i < 9; i++) { g.save(); g.translate(46 + i * 14, h / 2 - 22); g.rotate(0.6); g.fillRect(-12, -4, 24, 8); g.restore(); }
  return finish(c, { aniso: 8 });
}

export function makeWoodTexture() {
  const w = 128, h = 256, c = canvas(w, h), g = c.getContext('2d');
  g.fillStyle = '#7b5b3d'; g.fillRect(0, 0, w, h);
  const rnd = mulberry32(5);
  for (let y = 0; y < h; y += 21) {
    g.fillStyle = `rgba(30,18,10,0.42)`; g.fillRect(0, y, w, 2);
    g.fillStyle = `rgba(${150 + rnd() * 30},${110 + rnd() * 20},${70 + rnd() * 15},0.18)`; g.fillRect(0, y + 2, w, 19);
    for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(50,32,18,0.22)'; g.fillRect(rnd() * w, y + 3 + rnd() * 15, 8 + rnd() * 30, 1); }
  }
  const t = finish(c, { repeatY: true, aniso: 8 }); t.wrapS = THREE.RepeatWrapping;
  return t;
}

export function makeBeachSignTexture() {
  const w = 256, h = 128, c = canvas(w, h), g = c.getContext('2d');
  g.fillStyle = '#1c2a25'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#d8b25a'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12);
  g.fillStyle = '#e8e2d2'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 44px "Russo One", Arial'; g.fillText('СЕВЕРНЫЙ', w / 2, 44);
  g.fillStyle = '#f0b648'; g.font = '700 32px "Russo One", Arial'; g.fillText('РУБЕЖ · 470', w / 2, 88);
  return finish(c);
}

export function makeHelipadTexture() {
  const s = 256, c = canvas(s, s), g = c.getContext('2d');
  g.clearRect(0, 0, s, s);
  g.strokeStyle = 'rgba(238,199,82,0.95)'; g.lineWidth = 12;
  g.beginPath(); g.arc(s / 2, s / 2, 106, 0, 6.283); g.stroke();
  g.fillStyle = 'rgba(238,230,214,0.92)';
  g.font = '900 120px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('H', s / 2, s / 2 + 8);
  const t = finish(c, { aniso: 8 });
  return t;
}
