import * as THREE from 'three';
import { mulberry32, canvasTexture, roundedRect, speckle, TAU } from './util.js';

const C = (hex) => new THREE.Color(hex);

/* ------------------------------------------------------------------ */
/*  Procedural texture helpers                                         */
/* ------------------------------------------------------------------ */

function drawHammerSickle(g, cx, cy, s, color = '#f2c84b') {
  g.save();
  g.translate(cx, cy);
  g.scale(s, s);
  g.strokeStyle = color; g.fillStyle = color;
  // sickle
  g.lineWidth = 0.16;
  g.beginPath();
  g.arc(-0.05, -0.02, 0.56, Math.PI * 0.62, Math.PI * 1.98);
  g.stroke();
  g.beginPath();
  g.arc(-0.05, -0.02, 0.56, Math.PI * 1.98, Math.PI * 2.1);
  g.lineWidth = 0.05; g.stroke();
  // handle
  g.save(); g.translate(-0.5, 0.36); g.rotate(-0.6); roundedRect(g, -0.2, -0.1, 0.52, 0.2, 0.08); g.fill(); g.restore();
  // hammer
  g.save(); g.translate(0.12, 0.1); g.rotate(0.72);
  roundedRect(g, -0.42, -0.07, 0.86, 0.14, 0.05); g.fill();
  roundedRect(g, 0.28, -0.28, 0.3, 0.52, 0.07); g.fill();
  g.restore();
  // star
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 0.11 : 0.25, a = -Math.PI / 2 + i * Math.PI / 5;
    g.lineTo(0.42 + Math.cos(a) * r, -0.52 + Math.sin(a) * r);
  }
  g.closePath(); g.fill();
  g.restore();
}

function drawStar(g, cx, cy, r, color = '#e3b341', rot = -Math.PI / 2) {
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.42 : r;
    const a = rot + i * Math.PI / 5;
    g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
  }
  g.closePath(); g.fillStyle = color; g.fill();
}

function grunge(g, w, h, rng, n = 280, alpha = 0.1) {
  for (let i = 0; i < n; i++) {
    const x = rng() * w, y = rng() * h, len = 10 + rng() * 90;
    g.globalAlpha = alpha * rng();
    g.strokeStyle = rng() > 0.5 ? '#000' : '#fff';
    g.lineWidth = 0.5 + rng() * 1.4;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (rng() - 0.5) * 14, y + len);
    g.stroke();
  }
  g.globalAlpha = 1;
}

function cracks(g, w, h, rng, count = 4, color = 'rgba(20,20,18,0.55)') {
  for (let c = 0; c < count; c++) {
    let x = rng() * w, y = rng() * h;
    g.strokeStyle = color; g.lineWidth = 0.8 + rng() * 1.2;
    g.beginPath(); g.moveTo(x, y);
    for (let i = 0; i < 9; i++) {
      x += (rng() - 0.5) * 34; y += (rng() - 0.3) * 30;
      g.lineTo(x, y);
      if (rng() > 0.6) { g.moveTo(x, y); x += (rng() - 0.5) * 26; y += 10 + rng() * 18; g.lineTo(x, y); g.moveTo(x, y); }
    }
    g.stroke();
  }
}

function concreteTex(seed = 1) {
  const rng = mulberry32(seed);
  return canvasTexture(512, 512, (g, w, h) => {
    g.fillStyle = '#817f77'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) {
      const x = rng() * w, y = rng() * h, r = 20 + rng() * 80;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      const c = rng() > 0.5 ? '255,255,245' : '35,35,30';
      gr.addColorStop(0, `rgba(${c},${0.05 + rng() * 0.08})`);
      gr.addColorStop(1, `rgba(${c},0)`);
      g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    speckle(g, w, h, rng, 1600, ['#4e4d47', '#a6a49b', '#6a6962', '#363530'], 0.4, 2.2, 0.25);
    // formwork seams
    g.strokeStyle = 'rgba(30,30,27,0.35)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(0, 256); g.lineTo(w, 256); g.moveTo(256, 0); g.lineTo(256, h); g.stroke();
    g.strokeStyle = 'rgba(255,255,250,0.09)';
    g.beginPath(); g.moveTo(0, 259); g.lineTo(w, 259); g.moveTo(259, 0); g.lineTo(259, h); g.stroke();
    // tie holes
    for (const [x, y] of [[90, 90], [420, 110], [120, 400], [400, 390]]) {
      const gr = g.createRadialGradient(x, y, 1, x, y, 9);
      gr.addColorStop(0, 'rgba(20,20,18,0.8)'); gr.addColorStop(0.6, 'rgba(40,40,36,0.45)'); gr.addColorStop(1, 'rgba(40,40,36,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fill();
    }
    grunge(g, w, h, rng, 220, 0.13);
    cracks(g, w, h, rng, 4);
  }, { repeat: [1, 1] });
}

function asphaltTex(seed = 2) {
  const rng = mulberry32(seed);
  return canvasTexture(512, 512, (g, w, h) => {
    g.fillStyle = '#3b3c39'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      const x = rng() * w, y = rng() * h, r = 25 + rng() * 95;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      const col = rng() > 0.5 ? '120,118,110' : '12,12,12';
      gr.addColorStop(0, `rgba(${col},${0.07 + rng() * 0.08})`); gr.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    speckle(g, w, h, rng, 5000, ['#7d7c75', '#1c1d1b', '#595850', '#939089', '#2a2a27'], 0.5, 1.8, 0.55);
    cracks(g, w, h, rng, 6, 'rgba(10,10,10,0.7)');
    // patch repairs
    g.fillStyle = 'rgba(20,20,19,0.28)'; g.fillRect(310, 40, 170, 120);
    g.strokeStyle = 'rgba(15,15,14,0.5)'; g.lineWidth = 3; g.strokeRect(310, 40, 170, 120);
    g.fillStyle = 'rgba(130,126,118,0.08)'; g.fillRect(20, 300, 150, 80);
  }, { repeat: [1, 1] });
}

function grassTex(seed = 3) {
  const rng = mulberry32(seed);
  return canvasTexture(512, 512, (g, w, h) => {
    g.fillStyle = '#4f5638'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 120; i++) {
      const x = rng() * w, y = rng() * h, r = 25 + rng() * 80;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      const cols = ['91,96,58', '112,99,58', '58,72,42', '104,88,52'];
      const col = cols[Math.floor(rng() * cols.length)];
      gr.addColorStop(0, `rgba(${col},${0.18 + rng() * 0.2})`); gr.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    speckle(g, w, h, rng, 5200, ['#737c4a', '#364327', '#8a7f4a', '#2f3b22', '#606b3f', '#9c8d58'], 0.6, 3.2, 0.45);
    for (let i = 0; i < 1600; i++) {
      const x = rng() * w, y = rng() * h;
      g.strokeStyle = `rgba(${rng() > 0.5 ? '125,134,82' : '45,58,32'},${0.25 + rng() * 0.35})`;
      g.lineWidth = 1;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rng() - 0.5) * 5, y - 3 - rng() * 6); g.stroke();
    }
  }, { repeat: [1, 1] });
}

function dirtTex(seed = 4) {
  const rng = mulberry32(seed);
  return canvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = '#5d5242'; g.fillRect(0, 0, w, h);
    speckle(g, w, h, rng, 2000, ['#40372c', '#7b6c56', '#8e806b', '#332b22'], 0.5, 4, 0.5);
    for (let i = 0; i < 60; i++) {
      g.strokeStyle = 'rgba(30,24,18,0.25)'; g.lineWidth = 1 + rng() * 3;
      const x = rng() * w, y = rng() * h;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rng() - 0.5) * 50, y + (rng() - 0.5) * 20); g.stroke();
    }
  });
}

function brickTex(seed = 5) {
  const rng = mulberry32(seed);
  return canvasTexture(512, 512, (g, w, h) => {
    g.fillStyle = '#b3a898'; g.fillRect(0, 0, w, h);
    const bh = 26, bw = 64;
    for (let row = 0; row < 20; row++) {
      for (let col = -1; col < 9; col++) {
        const off = row % 2 ? bw / 2 : 0;
        const x = col * bw + off, y = row * bh;
        const v = rng();
        const r = 118 + v * 36, gg = 62 + v * 22, b = 48 + v * 16;
        g.fillStyle = `rgb(${r | 0},${gg | 0},${b | 0})`;
        g.fillRect(x + 2, y + 2, bw - 4, bh - 4);
        g.fillStyle = `rgba(255,230,200,${0.05 + rng() * 0.08})`;
        g.fillRect(x + 2, y + 2, bw - 4, 3);
        g.fillStyle = 'rgba(0,0,0,0.13)';
        g.fillRect(x + 2, y + bh - 6, bw - 4, 4);
        if (rng() > 0.8) { g.fillStyle = 'rgba(30,20,15,0.2)'; g.fillRect(x + 2, y + 2, bw - 4, bh - 4); }
      }
    }
    speckle(g, w, h, rng, 900, ['#2a1d17', '#d2bda9', '#6e4032'], 0.5, 2.2, 0.22);
    grunge(g, w, h, rng, 120, 0.11);
  }, { repeat: [1, 1] });
}

function plasterTex(base, seed = 6, heavy = 0.5) {
  const rng = mulberry32(seed);
  return canvasTexture(512, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      const x = rng() * w, y = rng() * h, r = 30 + rng() * 100;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      const col = rng() > 0.5 ? '255,250,235' : '40,38,32';
      gr.addColorStop(0, `rgba(${col},${0.04 + rng() * 0.09})`); gr.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // stains running down from top
    for (let i = 0; i < 9; i++) {
      const x = rng() * w, len = 60 + rng() * 220;
      const gr = g.createLinearGradient(0, 0, 0, len);
      gr.addColorStop(0, `rgba(45,42,34,${0.16 * heavy})`); gr.addColorStop(1, 'rgba(45,42,34,0)');
      g.fillStyle = gr; g.fillRect(x, 0, 5 + rng() * 18, len);
    }
    speckle(g, w, h, rng, 600, ['#2f2d28', '#f5ecd9', '#6c6658'], 0.4, 2, 0.15 * heavy + 0.05);
    grunge(g, w, h, rng, 160, 0.1 * heavy + 0.03);
    cracks(g, w, h, rng, 2, `rgba(35,32,26,${0.3 * heavy})`);
  }, { repeat: [1, 1] });
}

function woodTex(seed = 7, base = [92, 60, 34], plankRows = 6) {
  const rng = mulberry32(seed);
  return canvasTexture(512, 512, (g, w, h) => {
    g.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`; g.fillRect(0, 0, w, h);
    const ph = h / plankRows;
    for (let r = 0; r < plankRows; r++) {
      const y0 = r * ph;
      g.fillStyle = `rgba(${base[0] + (rng() - 0.5) * 34},${base[1] + (rng() - 0.5) * 22},${base[2] + (rng() - 0.5) * 14},1)`;
      g.fillRect(0, y0, w, ph);
      // grain
      for (let i = 0; i < 28; i++) {
        g.strokeStyle = `rgba(${rng() > 0.5 ? '25,14,6' : '190,140,88'},${0.08 + rng() * 0.16})`;
        g.lineWidth = 0.6 + rng() * 1.6;
        const yy = y0 + rng() * ph;
        g.beginPath(); g.moveTo(0, yy);
        for (let x = 0; x <= w; x += 32) g.lineTo(x, yy + Math.sin(x * 0.03 + r) * 2 + (rng() - 0.5) * 2);
        g.stroke();
      }
      // knots
      if (rng() > 0.55) {
        const kx = rng() * w, ky = y0 + ph * (0.3 + rng() * 0.4);
        for (let k = 0; k < 4; k++) { g.strokeStyle = 'rgba(28,15,7,0.3)'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(kx, ky, 4 + k * 4, 2 + k * 2, 0, 0, TAU); g.stroke(); }
      }
      // plank seam
      g.fillStyle = 'rgba(12,7,3,0.55)'; g.fillRect(0, y0, w, 2);
      g.fillStyle = 'rgba(255,220,170,0.08)'; g.fillRect(0, y0 + 2, w, 2);
      // board ends
      for (let s = 0; s < 2; s++) { const xx = rng() * w; g.fillStyle = 'rgba(12,7,3,0.45)'; g.fillRect(xx, y0, 2, ph); }
    }
    grunge(g, w, h, rng, 100, 0.1);
  }, { repeat: [1, 1] });
}

function parquetTex(seed = 8) {
  const rng = mulberry32(seed);
  return canvasTexture(512, 512, (g, w, h) => {
    g.fillStyle = '#6d4b2b'; g.fillRect(0, 0, w, h);
    const s = 64;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const horiz = (x + y) % 2 === 0;
      const px = x * s, py = y * s;
      const tone = 86 + rng() * 52;
      g.fillStyle = `rgb(${tone + 26},${tone - 8},${tone * 0.5})`;
      if (horiz) g.fillRect(px + 1, py + 1, s - 2, s - 2); else g.fillRect(px + 1, py + 1, s - 2, s - 2);
      for (let k = 0; k < 7; k++) {
        g.strokeStyle = `rgba(40,22,8,${0.1 + rng() * 0.12})`; g.lineWidth = 1;
        g.beginPath();
        if (horiz) { const yy = py + 4 + rng() * (s - 8); g.moveTo(px + 2, yy); g.lineTo(px + s - 2, yy + (rng() - 0.5) * 3); }
        else { const xx = px + 4 + rng() * (s - 8); g.moveTo(xx, py + 2); g.lineTo(xx + (rng() - 0.5) * 3, py + s - 2); }
        g.stroke();
      }
    }
    g.fillStyle = 'rgba(20,10,4,0.22)';
    for (let i = 0; i <= 8; i++) { g.fillRect(i * s - 1, 0, 2, h); g.fillRect(0, i * s - 1, w, 2); }
    grunge(g, w, h, rng, 80, 0.1);
  }, { repeat: [1, 1] });
}

function corrugatedTex(seed = 9) {
  const rng = mulberry32(seed);
  return canvasTexture(256, 256, (g, w, h) => {
    for (let x = 0; x < w; x++) {
      const v = 0.5 + 0.5 * Math.sin((x / w) * Math.PI * 16);
      const c = 92 + v * 62;
      g.fillStyle = `rgb(${c * 0.86},${c * 0.98},${c * 0.86})`;
      g.fillRect(x, 0, 1, h);
    }
    // horizontal panel seams
    for (let y = 0; y < h; y += 64) { g.fillStyle = 'rgba(15,20,14,0.28)'; g.fillRect(0, y, w, 3); }
    speckle(g, w, h, rng, 100, ['#7c5a3a', '#3c4a38', '#2f2c26'], 1, 6, 0.22);
    grunge(g, w, h, rng, 80, 0.12);
  }, { repeat: [1, 1] });
}

function roofTex(seed = 10) {
  const rng = mulberry32(seed);
  return canvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = '#4a4038'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 22) {
      for (let x = (Math.floor(y / 22) % 2) * 16 - 16; x < w; x += 32) {
        const v = rng() * 22;
        g.fillStyle = `rgb(${72 + v},${62 + v},${54 + v})`;
        g.fillRect(x + 1, y + 1, 30, 20);
        g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(x + 1, y + 18, 30, 3);
      }
    }
    speckle(g, w, h, rng, 300, ['#6d7a55', '#28221e', '#8b6a4a'], 0.5, 2.5, 0.25);
  }, { repeat: [1, 1] });
}

function rugTex() {
  return canvasTexture(512, 768, (g, w, h) => {
    g.fillStyle = '#6f1d1b'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#8f2b25'; g.fillRect(26, 26, w - 52, h - 52);
    g.strokeStyle = '#d0a64a'; g.lineWidth = 7; g.strokeRect(40, 40, w - 80, h - 80);
    g.strokeStyle = '#2b1a16'; g.lineWidth = 4; g.strokeRect(56, 56, w - 112, h - 112);
    // ornamental border
    for (let x = 78; x < w - 78; x += 38) {
      for (const y of [78, h - 78]) {
        g.fillStyle = '#d0a64a'; g.beginPath(); g.moveTo(x, y - 15); g.lineTo(x + 15, y); g.lineTo(x, y + 15); g.lineTo(x - 15, y); g.closePath(); g.fill();
        g.fillStyle = '#2b1a16'; g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill();
      }
    }
    for (let y = 116; y < h - 116; y += 38) {
      for (const x of [78, w - 78]) {
        g.fillStyle = '#d0a64a'; g.beginPath(); g.moveTo(x, y - 15); g.lineTo(x + 15, y); g.lineTo(x, y + 15); g.lineTo(x - 15, y); g.closePath(); g.fill();
        g.fillStyle = '#2b1a16'; g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill();
      }
    }
    // central medallion
    const cx = w / 2, cy = h / 2;
    const drawMed = (rx, ry, col) => { g.fillStyle = col; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.fill(); };
    drawMed(160, 250, '#d0a64a'); drawMed(146, 236, '#7a1f1d'); drawMed(118, 200, '#24201b'); drawMed(100, 178, '#a23a2a');
    drawMed(64, 112, '#d0a64a'); drawMed(48, 92, '#6f1d1b');
    g.strokeStyle = '#d0a64a'; g.lineWidth = 8;
    for (let k = 0; k < 12; k++) {
      const a = k * TAU / 12;
      g.beginPath(); g.moveTo(cx + Math.cos(a) * 70, cy + Math.sin(a) * 122); g.lineTo(cx + Math.cos(a + 0.2) * 110, cy + Math.sin(a + 0.2) * 186); g.stroke();
    }
    drawStarBig(g, cx, cy, '#d0a64a', 46);
    // fringe
    g.fillStyle = '#d8c08a';
    for (let x = 0; x < w; x += 5) { g.fillRect(x, 0, 2, 14); g.fillRect(x, h - 14, 2, 14); }
  });
}
function drawStarBig(g, cx, cy, color, r) {
  g.fillStyle = color; g.beginPath();
  for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.42 : r; const a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
  g.closePath(); g.fill();
}

function impactTextures() {
  const mk = (draw, w = 256, h = 256) => canvasTexture(w, h, draw, { aniso: 4 });

  const penetration = mk((g, w, h) => {
    g.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, rng = mulberry32(31);
    // scorch / chipped paint halo
    let gr = g.createRadialGradient(cx, cy, 10, cx, cy, 118);
    gr.addColorStop(0, 'rgba(18,16,14,0.95)'); gr.addColorStop(0.35, 'rgba(25,22,18,0.8)');
    gr.addColorStop(0.52, 'rgba(58,50,42,0.72)'); gr.addColorStop(0.72, 'rgba(35,32,28,0.38)'); gr.addColorStop(1, 'rgba(20,18,15,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, 120, 0, TAU); g.fill();
    // chipped paint shards
    for (let i = 0; i < 26; i++) {
      const a = rng() * TAU, r0 = 35 + rng() * 25, r1 = r0 + 12 + rng() * 35;
      g.fillStyle = rng() > 0.45 ? 'rgba(178,176,166,0.8)' : 'rgba(75,72,64,0.85)';
      g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      g.lineTo(cx + Math.cos(a + 0.14) * r1, cy + Math.sin(a + 0.14) * r1);
      g.lineTo(cx + Math.cos(a - 0.1) * (r0 + 8), cy + Math.sin(a - 0.1) * (r0 + 8));
      g.closePath(); g.fill();
    }
    // torn metal rim (bright)
    g.strokeStyle = 'rgba(196,190,172,0.95)'; g.lineWidth = 7; g.beginPath();
    for (let i = 0; i <= 18; i++) { const a = i / 18 * TAU, r = 32 + (i % 2 ? 8 : -4) + rng() * 6; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.closePath(); g.stroke();
    g.strokeStyle = 'rgba(245,200,120,0.55)'; g.lineWidth = 2.5; g.stroke();
    // hole
    g.fillStyle = '#050505'; g.beginPath();
    for (let i = 0; i <= 18; i++) { const a = i / 18 * TAU, r = 25 + (i % 2 ? 5 : -3) + rng() * 5; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.closePath(); g.fill();
    gr = g.createRadialGradient(cx - 4, cy - 4, 0, cx, cy, 28);
    gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.65, 'rgba(8,6,5,1)'); gr.addColorStop(1, 'rgba(22,18,14,0.9)');
    g.fillStyle = gr; g.fill();
    // radial cracks
    for (let i = 0; i < 9; i++) {
      const a = rng() * TAU; g.strokeStyle = 'rgba(12,10,8,0.85)'; g.lineWidth = 2 + rng() * 2;
      g.beginPath(); g.moveTo(cx + Math.cos(a) * 28, cy + Math.sin(a) * 28);
      g.lineTo(cx + Math.cos(a + 0.08) * 62, cy + Math.sin(a + 0.08) * 62 + (rng() - 0.5) * 10);
      g.lineTo(cx + Math.cos(a - 0.04) * 96, cy + Math.sin(a - 0.04) * 96 + (rng() - 0.5) * 16); g.stroke();
    }
  });

  const dent = mk((g, w, h) => {
    g.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, rng = mulberry32(47);
    let gr = g.createRadialGradient(cx, cy, 4, cx, cy, 110);
    gr.addColorStop(0, 'rgba(210,208,198,0.92)'); gr.addColorStop(0.18, 'rgba(150,148,138,0.85)');
    gr.addColorStop(0.42, 'rgba(78,76,68,0.7)'); gr.addColorStop(0.68, 'rgba(30,29,26,0.5)'); gr.addColorStop(1, 'rgba(12,12,10,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, 112, 0, TAU); g.fill();
    // scraped star / splash
    for (let i = 0; i < 12; i++) {
      const a = rng() * TAU, len = 36 + rng() * 58;
      g.strokeStyle = `rgba(225,222,208,${0.5 + rng() * 0.4})`; g.lineWidth = 2 + rng() * 4;
      g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len); g.stroke();
    }
    // dark dent center
    gr = g.createRadialGradient(cx - 6, cy - 6, 2, cx, cy, 24);
    gr.addColorStop(0, 'rgba(20,20,18,0.95)'); gr.addColorStop(1, 'rgba(50,48,42,0.3)');
    g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, 24, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(230,225,210,0.45)'; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, 30, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
    speckle(g, w, h, rng, 160, ['#ddd8c8', '#191816', '#8a8678'], 0.6, 2.4, 0.45);
  });

  const graze = mk((g, w, h) => {
    g.clearRect(0, 0, w, h);
    const rng = mulberry32(59);
    // horizontal scratch band across the full width (will be stretched in geometry)
    for (let i = 0; i < 40; i++) {
      const y = h / 2 + (rng() - 0.5) * 84 * (0.4 + rng() * 0.6);
      const x0 = 20 + rng() * 100, x1 = w - 20 - rng() * 80;
      g.strokeStyle = `rgba(${rng() > 0.35 ? '205,200,184' : '45,42,38'},${0.25 + rng() * 0.55})`;
      g.lineWidth = 1 + rng() * 5;
      g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y + (rng() - 0.5) * 6); g.stroke();
    }
    const gr = g.createLinearGradient(0, 0, w, 0);
    gr.addColorStop(0, 'rgba(20,18,15,0)'); gr.addColorStop(0.15, 'rgba(20,18,15,0.5)'); gr.addColorStop(0.7, 'rgba(30,27,22,0.3)'); gr.addColorStop(1, 'rgba(20,18,15,0)');
    g.fillStyle = gr; g.fillRect(0, h / 2 - 32, w, 64);
    // bright exposed metal core
    const gr2 = g.createLinearGradient(0, h / 2 - 8, 0, h / 2 + 8);
    gr2.addColorStop(0, 'rgba(235,225,200,0)'); gr2.addColorStop(0.5, 'rgba(235,225,200,0.75)'); gr2.addColorStop(1, 'rgba(235,225,200,0)');
    g.fillStyle = gr2; g.fillRect(40, h / 2 - 8, w - 80, 16);
  }, 512, 128);

  const crater = mk((g, w, h) => {
    g.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, rng = mulberry32(71);
    let gr = g.createRadialGradient(cx, cy, 10, cx, cy, 124);
    gr.addColorStop(0, 'rgba(8,7,6,0.98)'); gr.addColorStop(0.46, 'rgba(18,15,12,0.96)');
    gr.addColorStop(0.58, 'rgba(88,76,62,0.9)'); gr.addColorStop(0.72, 'rgba(52,44,36,0.6)'); gr.addColorStop(1, 'rgba(28,24,20,0)');
    g.fillStyle = gr; g.beginPath();
    for (let i = 0; i <= 28; i++) { const a = i / 28 * TAU, r = 104 + (i % 2 ? 12 : -8) + rng() * 10; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.closePath(); g.fill();
    // radial ejecta streaks
    for (let i = 0; i < 46; i++) {
      const a = rng() * TAU, r0 = 40 + rng() * 30, r1 = r0 + 30 + rng() * 65;
      g.strokeStyle = `rgba(${rng() > 0.5 ? '25,21,17' : '110,94,75'},${0.25 + rng() * 0.4})`; g.lineWidth = 1 + rng() * 5;
      g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); g.stroke();
    }
    g.fillStyle = 'rgba(4,4,3,0.9)'; g.beginPath();
    for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU, r = 44 + (i % 2 ? 7 : -5) + rng() * 8; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.closePath(); g.fill();
  }, 512, 512);

  const bullet = mk((g, w, h) => {
    g.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    let gr = g.createRadialGradient(cx, cy, 2, cx, cy, 100);
    gr.addColorStop(0, 'rgba(5,5,5,1)'); gr.addColorStop(0.22, 'rgba(10,10,9,0.95)'); gr.addColorStop(0.4, 'rgba(170,166,150,0.7)');
    gr.addColorStop(0.66, 'rgba(40,38,34,0.4)'); gr.addColorStop(1, 'rgba(20,18,16,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, 100, 0, TAU); g.fill();
    g.fillStyle = '#060606'; g.beginPath(); g.arc(cx, cy, 19, 0, TAU); g.fill();
    const rng = mulberry32(83);
    for (let i = 0; i < 8; i++) { const a = rng() * TAU; g.strokeStyle = 'rgba(15,14,12,0.8)'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * 20, cy + Math.sin(a) * 20); g.lineTo(cx + Math.cos(a) * (50 + rng() * 30), cy + Math.sin(a) * (50 + rng() * 30)); g.stroke(); }
  }, 128, 128);
  return { penetration, dent, graze, crater, bullet };
}

function particleTex(kind) {
  return canvasTexture(128, 128, (g, w, h) => {
    const cx = w / 2, cy = h / 2;
    const gr = g.createRadialGradient(cx, cy, 0, cx, cy, 62);
    if (kind === 'fire') {
      gr.addColorStop(0, 'rgba(255,255,235,1)'); gr.addColorStop(0.22, 'rgba(255,220,130,0.95)');
      gr.addColorStop(0.5, 'rgba(255,135,40,0.55)'); gr.addColorStop(1, 'rgba(120,30,0,0)');
    } else if (kind === 'spark') {
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,220,120,0.9)');
      gr.addColorStop(0.65, 'rgba(255,140,40,0.5)'); gr.addColorStop(1, 'rgba(255,80,0,0)');
    } else if (kind === 'glow') {
      gr.addColorStop(0, 'rgba(255,240,200,1)'); gr.addColorStop(0.25, 'rgba(255,180,80,0.6)'); gr.addColorStop(1, 'rgba(255,120,30,0)');
    } else {
      // smoke puff with irregular edges
      const rng = mulberry32(kind === 'dust' ? 5 : 7);
      g.clearRect(0, 0, w, h);
      g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 16; i++) {
        const a = rng() * TAU, r = rng() * 22, rr = 22 + rng() * 18;
        const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
        const gg = g.createRadialGradient(x, y, 0, x, y, rr);
        gg.addColorStop(0, 'rgba(255,255,255,0.35)'); gg.addColorStop(0.6, 'rgba(255,255,255,0.16)'); gg.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gg; g.beginPath(); g.arc(x, y, rr, 0, TAU); g.fill();
      }
      return;
    }
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }, { srgb: true, aniso: 2 });
}

/* ------------------------------------------------------------------ */
/*  Text / sign / poster textures                                      */
/* ------------------------------------------------------------------ */

export function textPlate(text, {
  w = 1024, h = 256, bg = '#7b1e1a', fg = '#f1d58a', border = '#d8b25a', font = 'Russo One', size = 110,
  sub = null, subSize = 34, subColor = null, grain = 0.06, align = 'center', pad = 26, repeat = null, letter = 0,
} = {}) {
  return canvasTexture(w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    const rng = mulberry32(text.length * 131 + w);
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, 'rgba(255,255,255,0.1)'); gr.addColorStop(0.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.2)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    if (border) {
      g.strokeStyle = border; g.lineWidth = Math.max(4, h * 0.022);
      g.strokeRect(pad * 0.45, pad * 0.45, w - pad * 0.9, h - pad * 0.9);
      g.lineWidth = Math.max(2, h * 0.008); g.globalAlpha = 0.55;
      g.strokeRect(pad * 0.9, pad * 0.9, w - pad * 1.8, h - pad * 1.8); g.globalAlpha = 1;
    }
    g.fillStyle = fg; g.textAlign = align; g.textBaseline = 'middle';
    const fs = size;
    g.font = `${fs}px "${font}", "Arial Black", sans-serif`;
    if ('letterSpacing' in g) g.letterSpacing = `${letter}px`;
    const tx = align === 'center' ? w / 2 : pad * 1.5;
    if (sub) {
      g.fillText(text, tx, h * 0.43, w - pad * 2.4);
      g.font = `700 ${subSize}px "Roboto Condensed", sans-serif`;
      g.fillStyle = subColor || fg; g.globalAlpha = 0.85;
      g.fillText(sub, tx, h * 0.77, w - pad * 2.4); g.globalAlpha = 1;
    } else {
      g.fillText(text, tx, h * 0.53, w - pad * 2.4);
    }
    if (grain > 0) { speckle(g, w, h, rng, Math.floor(w * h / 1700), ['#000', '#fff', '#3a2a1a'], 0.5, 2.6, grain); grunge(g, w, h, rng, 40, grain); }
  }, { repeat });
}

function posterTex(kind) {
  const W = 512, H = 720;
  return canvasTexture(W, H, (g, w, h) => {
    const rng = mulberry32(kind * 97 + 5);
    if (kind === 0) {
      // "СЛАВА СОВЕТСКОЙ АРМИИ!" constructivist
      g.fillStyle = '#a1281f'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#e6c574';
      g.beginPath(); g.moveTo(0, 520); g.lineTo(w, 360); g.lineTo(w, 560); g.lineTo(0, 690); g.fill();
      g.fillStyle = '#7c1c17'; g.beginPath(); g.moveTo(0, 620); g.lineTo(w, 470); g.lineTo(w, 720); g.lineTo(0, 720); g.fill();
      drawStarBig(g, 386, 148, '#f0cf79', 84);
      g.fillStyle = '#f4e7c8'; g.textAlign = 'center'; g.font = '76px "Russo One", sans-serif';
      g.fillText('СЛАВА!', w / 2, 322);
      g.font = '700 34px "Roboto Condensed", sans-serif'; g.fillStyle = '#f4e7c8';
      g.fillText('СОВЕТСКОЙ АРМИИ', w / 2, 378);
      g.fillStyle = '#2a2320'; g.font = '700 25px "Roboto Condensed", sans-serif';
      g.fillText('НА СТРАЖЕ МИРА И СОЦИАЛИЗМА', w / 2, 660);
    } else if (kind === 1) {
      // "МИР НАРОДАМ!" dove / globe
      g.fillStyle = '#e4d8b8'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#2f5e70'; g.fillRect(0, 0, w, 260);
      g.fillStyle = '#bf3a2b'; g.beginPath(); g.moveTo(0, 260); g.lineTo(w, 190); g.lineTo(w, 290); g.lineTo(0, 340); g.fill();
      g.fillStyle = '#e4d8b8'; g.beginPath(); g.arc(256, 430, 128, 0, TAU); g.fill();
      g.strokeStyle = '#2f5e70'; g.lineWidth = 6; g.beginPath(); g.arc(256, 430, 128, 0, TAU); g.stroke();
      g.beginPath(); g.ellipse(256, 430, 52, 128, 0, 0, TAU); g.stroke();
      g.beginPath(); g.moveTo(128, 430); g.lineTo(384, 430); g.moveTo(150, 372); g.lineTo(362, 372); g.moveTo(150, 488); g.lineTo(362, 488); g.stroke();
      g.fillStyle = '#bf3a2b'; g.font = '80px "Russo One", sans-serif'; g.textAlign = 'center';
      g.fillText('МИР', w / 2, 110);
      g.fillStyle = '#e4d8b8'; g.font = '600 30px "Roboto Condensed", sans-serif'; g.fillText('НАРОДАМ ЕВРОПЫ', w / 2, 158);
      g.fillStyle = '#2f3a3d'; g.font = '800 44px "Roboto Condensed", sans-serif';
      g.fillText('НЕТ ЯДЕРНОЙ УГРОЗЕ!', w / 2, 640);
      g.font = '600 25px "Roboto Condensed", sans-serif'; g.fillStyle = '#6d3a32';
      g.fillText('ГРУППА СОВЕТСКИХ ВОЙСК В ГЕРМАНИИ', w / 2, 686);
    } else if (kind === 2) {
      // "БОЕВАЯ ТРЕВОГА" instructional
      g.fillStyle = '#27352d'; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#c9b273'; g.lineWidth = 8; g.strokeRect(18, 18, w - 36, h - 36);
      g.fillStyle = '#e3c36f'; g.font = '58px "Russo One", sans-serif'; g.textAlign = 'center';
      g.fillText('БОЕВАЯ ТРЕВОГА', w / 2, 96);
      g.fillStyle = '#d9d2ba'; g.font = '700 30px "Roboto Condensed", sans-serif';
      g.fillText('ПОРЯДОК ДЕЙСТВИЙ ЭКИПАЖА:', w / 2, 156);
      g.textAlign = 'left'; g.font = '600 27px "Roboto Condensed", sans-serif'; g.fillStyle = '#d9d2ba';
      const steps = ['1. Занять места согласно боевому расчёту', '2. Проверить связь и боекомплект', '3. Запустить двигатель, снять с тормоза', '4. Выезд из парка по сигналу', '5. Следовать на рубеж развёртывания'];
      steps.forEach((s, i) => g.fillText(s, 58, 240 + i * 58));
      // tank silhouette
      g.fillStyle = '#101a15'; g.fillRect(150, 594, 240, 44); g.fillRect(194, 556, 144, 42);
      g.fillRect(324, 566, 170, 12); g.beginPath(); g.arc(186, 640, 26, 0, TAU); g.arc(254, 640, 26, 0, TAU); g.arc(326, 640, 26, 0, TAU); g.fill();
      g.fillStyle = '#d9d2ba'; g.font = '700 22px "Roboto Condensed", sans-serif'; g.textAlign = 'center';
      g.fillText('ЭКИПАЖ: КОМАНДИР · НАВОДЧИК · ЗАРЯЖАЮЩИЙ · МЕХАНИК-ВОДИТЕЛЬ', w / 2, 692);
    } else {
      // "ЗА РОДИНУ!" with helmet
      g.fillStyle = '#7a2a1e'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#e3c36f'; g.beginPath(); g.arc(256, 300, 130, 0, TAU); g.fill();
      g.fillStyle = '#7a2a1e'; g.beginPath(); g.arc(256, 300, 106, 0, TAU); g.fill();
      drawStarBig(g, 256, 300, '#e3c36f', 70);
      g.fillStyle = '#f1e6c8'; g.textAlign = 'center'; g.font = '74px "Russo One", sans-serif';
      g.fillText('ЗА РОДИНУ!', w / 2, 510);
      g.font = '700 28px "Roboto Condensed", sans-serif'; g.fillText('ДОЛГ · ЧЕСТЬ · МУЖЕСТВО', w / 2, 562);
      g.font = '600 22px "Roboto Condensed", sans-serif'; g.fillStyle = '#e0c891';
      g.fillText('ВОИНСКАЯ ПРИСЯГА — ЗАКОН ЖИЗНИ', w / 2, 646);
    }
    speckle(g, w, h, rng, 500, ['#000', '#fff', '#2f1b10'], 0.5, 2.2, 0.08);
  });
}

export function mapGermanyTexture() {
  const W = 1024, H = 680;
  return canvasTexture(W, H, (g, w, h) => {
    const rng = mulberry32(1975);
    g.fillStyle = '#d8cda8'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(120,100,60,0.1)'; for (let i = 0; i < 40; i++) g.fillRect(rng() * w, rng() * h, 80 + rng() * 150, 30 + rng() * 60);
    // sea
    g.fillStyle = '#91a9ad'; g.fillRect(0, 0, w, 92);
    g.fillStyle = '#7d9ba9'; g.fillRect(0, 92, 130, 140);
    // GDR (east) and FRG (west) stylised polygons
    g.fillStyle = '#c7a08d'; g.strokeStyle = '#5b3a2d'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(300, 110); g.lineTo(520, 98); g.lineTo(620, 160); g.lineTo(660, 260); g.lineTo(610, 330); g.lineTo(650, 430); g.lineTo(560, 560); g.lineTo(430, 610); g.lineTo(360, 520); g.lineTo(310, 420); g.lineTo(340, 300); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#b8c1a0';
    g.beginPath(); g.moveTo(305, 112); g.lineTo(505, 104); g.lineTo(560, 150); g.lineTo(540, 215); g.lineTo(500, 300); g.lineTo(540, 380); g.lineTo(520, 480); g.lineTo(470, 540); g.lineTo(440, 610); g.lineTo(360, 520); g.lineTo(310, 420); g.lineTo(245, 320); g.lineTo(270, 200); g.closePath(); g.fill(); g.stroke();
    // border highlight
    g.strokeStyle = '#8c1f1a'; g.lineWidth = 9; g.setLineDash([16, 9]);
    g.beginPath(); g.moveTo(305, 112); g.lineTo(500, 104); g.lineTo(560, 150); g.lineTo(540, 215); g.lineTo(500, 300); g.lineTo(540, 380); g.lineTo(520, 480); g.lineTo(470, 540); g.lineTo(440, 610); g.stroke(); g.setLineDash([]);
    // rivers
    g.strokeStyle = 'rgba(50,95,130,0.65)'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(430, 105); g.bezierCurveTo(360, 240, 520, 320, 420, 420); g.bezierCurveTo(370, 470, 480, 540, 450, 610); g.stroke();
    g.beginPath(); g.moveTo(300, 270); g.bezierCurveTo(220, 300, 190, 380, 100, 400); g.stroke();
    // labels
    g.fillStyle = '#2c2d28'; g.textAlign = 'center';
    g.font = '700 22px "Roboto Condensed", sans-serif';
    const cities = [['БЕРЛИН', 438, 220, 1], ['МАГДЕБУРГ', 362, 232, 1], ['ДРЕЗДЕН', 470, 370, 1], ['ЛЕЙПЦИГ', 378, 330, 1], ['РОСТОК', 390, 130, 1], ['ЭРФУРТ', 332, 300, 1], ['ГАМБУРГ', 250, 170, 0], ['ГАННОВЕР', 182, 240, 0], ['ФРАНКФУРТ', 190, 390, 0], ['КАССЕЛЬ', 262, 330, 0], ['НЮРНБЕРГ', 300, 480, 0], ['МЮНХЕН', 340, 580, 0]];
    for (const [name, x, y, east] of cities) {
      g.fillStyle = east ? '#28352a' : '#5b2b25';
      g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill();
      g.fillStyle = '#252620'; g.fillText(name, x, y - 14);
    }
    // big faction labels
    g.save(); g.translate(380, 450); g.rotate(-0.08); g.fillStyle = 'rgba(60,75,50,0.55)'; g.font = '700 46px "Russo One", sans-serif'; g.fillText('ГДР', 0, 0); g.restore();
    g.save(); g.translate(170, 470); g.rotate(-0.08); g.fillStyle = 'rgba(110,55,45,0.55)'; g.font = '700 40px "Russo One", sans-serif'; g.fillText('ФРГ', 0, 0); g.restore();
    // NATO arrows from west
    g.strokeStyle = '#9b2420'; g.fillStyle = '#9b2420'; g.lineWidth = 9;
    const arrow = (x0, y0, x1, y1) => { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); const a = Math.atan2(y1 - y0, x1 - x0); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - 26 * Math.cos(a - 0.5), y1 - 26 * Math.sin(a - 0.5)); g.lineTo(x1 - 26 * Math.cos(a + 0.5), y1 - 26 * Math.sin(a + 0.5)); g.closePath(); g.fill(); };
    arrow(100, 250, 300, 195); arrow(110, 360, 330, 292); arrow(140, 480, 352, 402); arrow(220, 590, 410, 520);
    // Soviet counter arrows
    g.strokeStyle = '#2d4c68'; g.fillStyle = '#2d4c68';
    arrow(610, 480, 455, 520); arrow(560, 580, 470, 450);
    // header
    g.fillStyle = 'rgba(224,214,184,0.95)'; g.fillRect(24, 14, 470, 62);
    g.strokeStyle = '#4a3c26'; g.lineWidth = 3; g.strokeRect(24, 14, 470, 62);
    g.fillStyle = '#3a2c1e'; g.textAlign = 'left'; g.font = '34px "Russo One", sans-serif'; g.fillText('ЗАПАДНЫЙ ТВД · 1985', 42, 56);
    // legend
    g.fillStyle = 'rgba(224,214,184,0.95)'; g.fillRect(744, 560, 256, 100); g.strokeRect(744, 560, 256, 100);
    g.fillStyle = '#9b2420'; g.fillRect(760, 578, 34, 8); g.fillStyle = '#2d4c68'; g.fillRect(760, 602, 34, 8);
    g.fillStyle = '#2c2a24'; g.font = '600 19px "Roboto Condensed", sans-serif'; g.textAlign = 'left';
    g.fillText('НАТО · наступление', 806, 589); g.fillText('СГВ · контрудар', 806, 613); g.fillText('Линия соприкосновения', 760, 644);
    // stains + folds
    g.strokeStyle = 'rgba(40,30,18,0.2)'; g.lineWidth = 2;
    for (const x of [256, 512, 768]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    g.beginPath(); g.moveTo(0, 340); g.lineTo(w, 340); g.stroke();
    speckle(g, w, h, rng, 700, ['#3a2f20', '#f4ead0', '#6f5b3d'], 0.5, 2.6, 0.08);
  });
}

function portraitTex(kind) {
  const W = 256, H = 320;
  return canvasTexture(W, H, (g, w, h) => {
    const rng = mulberry32(kind + 13);
    const bg = ['#3b4037', '#2f343a', '#423a30'][kind % 3];
    const gr = g.createRadialGradient(w / 2, h * 0.35, 10, w / 2, h * 0.4, 220);
    gr.addColorStop(0, 'rgba(255,240,210,0.22)'); gr.addColorStop(1, 'rgba(0,0,0,0.3)');
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // shoulders / uniform
    g.fillStyle = '#4c5138';
    g.beginPath(); g.moveTo(20, h); g.quadraticCurveTo(30, 215, 100, 200); g.lineTo(156, 200); g.quadraticCurveTo(226, 215, 236, h); g.closePath(); g.fill();
    // shoulder boards
    g.fillStyle = '#c8a94c'; g.fillRect(58, 224, 48, 12); g.fillRect(150, 224, 48, 12);
    // collar + tie
    g.fillStyle = '#3b402c'; g.beginPath(); g.moveTo(100, 200); g.lineTo(128, 250); g.lineTo(156, 200); g.lineTo(140, 192); g.lineTo(128, 220); g.lineTo(116, 192); g.closePath(); g.fill();
    // medals
    for (let i = 0; i < 3 + (kind % 2); i++) { g.fillStyle = ['#b83a2e', '#d1a33c', '#b83a2e'][i % 3]; g.beginPath(); g.arc(86 + i * 26, 280 - (i % 2) * 4, 8, 0, TAU); g.fill(); g.fillStyle = '#e8d9a8'; g.beginPath(); g.arc(86 + i * 26, 280 - (i % 2) * 4, 4, 0, TAU); g.fill(); }
    // neck + head
    g.fillStyle = '#c19a7b'; g.fillRect(112, 172, 32, 36);
    g.fillStyle = '#d3ab8a'; g.beginPath(); g.ellipse(128, 135, 45, 56, 0, 0, TAU); g.fill();
    // hair
    g.fillStyle = ['#9a9890', '#5d5a55', '#77736a'][kind % 3];
    g.beginPath(); g.ellipse(128, 104, 46, 30, 0, Math.PI, TAU); g.fill();
    g.fillStyle = 'rgba(0,0,0,0.14)'; g.beginPath(); g.ellipse(104, 150, 9, 16, 0, 0, TAU); g.ellipse(152, 150, 9, 16, 0, 0, TAU); g.fill();
    // facial hints
    g.strokeStyle = 'rgba(60,40,30,0.55)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(102, 124); g.lineTo(118, 121); g.moveTo(138, 121); g.lineTo(154, 124); g.stroke();
    g.fillStyle = 'rgba(40,28,22,0.75)'; g.beginPath(); g.arc(112, 132, 3.5, 0, TAU); g.arc(144, 132, 3.5, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(90,55,40,0.5)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(128, 136); g.lineTo(125, 154); g.lineTo(132, 156); g.stroke();
    g.strokeStyle = 'rgba(90,50,40,0.65)'; g.beginPath(); g.moveTo(114, 168); g.quadraticCurveTo(128, 172, 142, 168); g.stroke();
    // frame vignette
    const vg = g.createRadialGradient(w / 2, h / 2, 80, w / 2, h / 2, 220);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.6)'); g.fillStyle = vg; g.fillRect(0, 0, w, h);
    speckle(g, w, h, rng, 500, ['#000', '#fff'], 0.5, 2, 0.07);
  });
}

function emblemTex() {
  return canvasTexture(512, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    g.fillStyle = '#7d1b17'; g.beginPath(); g.arc(cx, cy, 240, 0, TAU); g.fill();
    g.strokeStyle = '#dab55c'; g.lineWidth = 18; g.beginPath(); g.arc(cx, cy, 228, 0, TAU); g.stroke();
    g.strokeStyle = '#9a742e'; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, 205, 0, TAU); g.stroke();
    // wheat wreath
    g.strokeStyle = '#dab55c'; g.lineWidth = 7;
    for (let s = -1; s <= 1; s += 2) {
      for (let i = 0; i < 12; i++) {
        const a = Math.PI / 2 + s * (0.22 + i * 0.16);
        const x = cx + Math.cos(a) * 172, y = cy + Math.sin(a) * 172;
        g.save(); g.translate(x, y); g.rotate(a + s * 1.1);
        g.fillStyle = '#dab55c'; g.beginPath(); g.ellipse(0, 0, 17, 6, 0, 0, TAU); g.fill();
        g.restore();
      }
    }
    drawHammerSickle(g, cx, cy - 6, 158, '#e8c363');
    g.fillStyle = '#e8c363'; g.font = '34px "Russo One", sans-serif'; g.textAlign = 'center';
    g.fillText('СГВ', cx, cy + 166);
  });
}

function clockTex() {
  return canvasTexture(256, 256, (g, w, h) => {
    const cx = 128, cy = 128;
    g.fillStyle = '#d8cfb6'; g.beginPath(); g.arc(cx, cy, 124, 0, TAU); g.fill();
    g.strokeStyle = '#3c352a'; g.lineWidth = 9; g.beginPath(); g.arc(cx, cy, 119, 0, TAU); g.stroke();
    g.fillStyle = '#2c2822'; g.font = '700 28px "Roboto Condensed", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6 - Math.PI / 2; g.fillText(String(i), cx + Math.cos(a) * 92, cy + Math.sin(a) * 92); }
    g.strokeStyle = '#1e1a16'; g.lineWidth = 8; g.lineCap = 'round';
    g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + 32, cy - 42); g.stroke();
    g.lineWidth = 5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx - 48, cy - 48); g.stroke();
    g.fillStyle = '#8f2b25'; g.beginPath(); g.arc(cx, cy, 8, 0, TAU); g.fill();
  });
}

function radioDialTex(seed = 1) {
  return canvasTexture(256, 128, (g, w, h) => {
    g.fillStyle = '#d9d2a8'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#22261f'; g.fillRect(8, 8, w - 16, h - 16);
    const rng = mulberry32(seed);
    g.fillStyle = '#d9d2a8';
    for (let i = 0; i < 28; i++) { g.fillRect(20 + i * 8, 20, 2, i % 5 === 0 ? 18 : 10); g.font = '10px sans-serif'; }
    g.fillStyle = '#b7382b'; g.fillRect(20 + rng() * 190, 16, 3, 46);
    g.strokeStyle = '#d98b35'; g.lineWidth = 2; g.beginPath();
    for (let x = 20; x < w - 20; x += 6) g.lineTo(x, 88 + Math.sin(x * 0.2 + seed) * 10 * rng());
    g.stroke();
    g.fillStyle = '#8fb278'; g.beginPath(); g.arc(40, 104, 5, 0, TAU); g.fill();
    g.fillStyle = '#d9d2a8'; g.font = '600 14px monospace'; g.fillText('ЧМ  ' + (120 + seed * 7) + '.5', 58, 110);
  });
}

function windowTex(warm = true) {
  return canvasTexture(256, 384, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    if (warm) { gr.addColorStop(0, '#e7c987'); gr.addColorStop(0.6, '#c7924f'); gr.addColorStop(1, '#7a5530'); }
    else { gr.addColorStop(0, '#6d7d88'); gr.addColorStop(0.5, '#3e4d58'); gr.addColorStop(1, '#242d34'); }
    g.fillStyle = warm ? '#3c2b1d' : '#2c3437'; g.fillRect(0, 0, w, h);
    g.fillStyle = gr; g.fillRect(14, 14, w - 28, h - 28);
    if (warm) {
      // curtains + interior shapes
      g.fillStyle = 'rgba(70,45,25,0.55)'; g.fillRect(14, 14, 44, h - 28); g.fillRect(w - 58, 14, 44, h - 28);
      g.fillStyle = 'rgba(50,35,20,0.45)'; g.fillRect(w * 0.28, h * 0.55, 46, h * 0.4); g.fillRect(w * 0.72, h * 0.48, 30, h * 0.5);
      const rg = g.createRadialGradient(w / 2, 70, 4, w / 2, 70, 160); rg.addColorStop(0, 'rgba(255,240,190,0.85)'); rg.addColorStop(1, 'rgba(255,220,150,0)');
      g.fillStyle = rg; g.fillRect(0, 0, w, h);
    } else {
      const rg = g.createLinearGradient(0, 0, w, h); rg.addColorStop(0, 'rgba(190,210,225,0.3)'); rg.addColorStop(0.5, 'rgba(255,255,255,0)');
      g.fillStyle = rg; g.fillRect(14, 14, w - 28, h - 28);
    }
    // glazing bars
    g.fillStyle = warm ? '#c9b48a' : '#cfd3ce';
    g.fillRect(w / 2 - 5, 14, 10, h - 28); g.fillRect(14, h * 0.42, w - 28, 9);
    g.strokeStyle = warm ? '#b59f76' : '#aeb3af'; g.lineWidth = 11; g.strokeRect(8, 8, w - 16, h - 16);
  });
}

function concretePanelTex(seed = 1) {
  const rng = mulberry32(seed);
  return canvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = '#8f8d83'; g.fillRect(0, 0, w, h);
    speckle(g, w, h, rng, 600, ['#6b6a62', '#b3b0a5', '#54534d'], 0.5, 3, 0.25);
    g.strokeStyle = 'rgba(30,30,28,0.5)'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
    for (const x of [70, 186]) for (let y = 40; y < h; y += 62) { g.fillStyle = 'rgba(30,30,28,0.45)'; g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill(); }
    grunge(g, w, h, rng, 90, 0.12);
  });
}

function camoNetTex() {
  const rng = mulberry32(88);
  return canvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = '#4d5135'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      g.fillStyle = ['#3b412b', '#66633f', '#5a5238', '#2f3322', '#756b45'][Math.floor(rng() * 5)];
      g.beginPath(); g.ellipse(rng() * w, rng() * h, 6 + rng() * 18, 3 + rng() * 9, rng() * 3, 0, TAU); g.fill();
    }
    g.strokeStyle = 'rgba(20,20,14,0.35)'; g.lineWidth = 1;
    for (let i = 0; i < 40; i++) { g.beginPath(); g.moveTo(rng() * w, 0); g.lineTo(rng() * w, h); g.stroke(); g.beginPath(); g.moveTo(0, rng() * h); g.lineTo(w, rng() * h); g.stroke(); }
  }, { repeat: [2, 2] });
}

export function makeFacadeTexture({ w = 12, h = 16, floors = 5, cols = 4, baseColor = '#b7a487', seed = 1, shop = null, damage = 0, modern = false }) {
  const rng = mulberry32(seed);
  const W = 512, H = Math.max(512, Math.round(512 * h / w));
  return canvasTexture(W, H, (g) => {
    g.fillStyle = baseColor; g.fillRect(0, 0, W, H);
    // plaster mottling
    for (let i = 0; i < 50; i++) {
      const x = rng() * W, y = rng() * H, r = 30 + rng() * 90;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      const c = rng() > 0.5 ? '255,248,230' : '35,32,28';
      gr.addColorStop(0, `rgba(${c},${0.04 + rng() * 0.07})`); gr.addColorStop(1, `rgba(${c},0)`);
      g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    const groundH = Math.round(H * (0.95 / h) * 1.15);
    const bodyTop = 20, bodyBottom = H - groundH;
    const fh = (bodyBottom - bodyTop) / floors;
    const cw = (W - 40) / cols;
    const winW = cw * (modern ? 0.58 : 0.44), winH = fh * (modern ? 0.5 : 0.62);
    // cornice
    g.fillStyle = 'rgba(255,250,235,0.35)'; g.fillRect(0, bodyTop - 12, W, 12);
    g.fillStyle = 'rgba(30,26,20,0.35)'; g.fillRect(0, bodyTop, W, 5);
    for (let f = 0; f < floors; f++) {
      const cy = bodyTop + f * fh + fh * (modern ? 0.44 : 0.48);
      if (!modern && f > 0) { g.fillStyle = 'rgba(255,250,240,0.18)'; g.fillRect(0, bodyTop + f * fh - 2, W, 4); }
      for (let c = 0; c < cols; c++) {
        const cx = 20 + cw * (c + 0.5);
        const wx = cx - winW / 2, wy = cy - winH / 2;
        // sill & lintel
        if (!modern) {
          g.fillStyle = 'rgba(250,244,228,0.55)'; g.fillRect(wx - 9, wy - 10, winW + 18, 8);
          g.fillRect(wx - 7, wy + winH + 2, winW + 14, 8);
          g.fillStyle = 'rgba(20,16,12,0.3)'; g.fillRect(wx - 7, wy + winH + 10, winW + 14, 5);
        }
        // window recess
        g.fillStyle = '#2b302f'; g.fillRect(wx - 4, wy - 4, winW + 8, winH + 8);
        const lit = rng() < 0.12;
        const gr = g.createLinearGradient(wx, wy, wx + winW, wy + winH);
        if (lit) { gr.addColorStop(0, '#e2b56a'); gr.addColorStop(1, '#8d5d2e'); }
        else { gr.addColorStop(0, rng() > 0.5 ? '#64747b' : '#3a464b'); gr.addColorStop(0.5, '#27343a'); gr.addColorStop(1, '#182328'); }
        g.fillStyle = gr; g.fillRect(wx, wy, winW, winH);
        // fake interior shapes / curtains
        if (rng() > 0.6) { g.fillStyle = 'rgba(220,210,190,0.22)'; g.fillRect(wx, wy, winW * 0.24, winH); g.fillRect(wx + winW * 0.76, wy, winW * 0.24, winH); }
        if (rng() > 0.7) { g.fillStyle = 'rgba(10,12,12,0.35)'; g.fillRect(wx + winW * (0.2 + rng() * 0.3), wy + winH * 0.55, winW * 0.3, winH * 0.45); }
        // reflection
        g.fillStyle = 'rgba(200,220,230,0.12)'; g.beginPath(); g.moveTo(wx, wy); g.lineTo(wx + winW, wy); g.lineTo(wx, wy + winH * 0.7); g.closePath(); g.fill();
        // glazing bars
        g.fillStyle = modern ? '#c8c6bd' : '#d8cfbc';
        if (modern) { g.fillRect(cx - 3, wy, 6, winH); if (rng() > 0.5) g.fillRect(wx, wy + winH * 0.35, winW, 5); }
        else { g.fillRect(cx - 3, wy, 6, winH); g.fillRect(wx, wy + winH * 0.45, winW, 5); g.strokeStyle = '#b7ab95'; g.lineWidth = 7; g.strokeRect(wx + 2, wy + 2, winW - 4, winH - 4); }
        // random broken window
        if (rng() < 0.06) { g.fillStyle = '#070a0b'; g.beginPath(); g.moveTo(wx + 4, wy + 4); g.lineTo(wx + winW * 0.6, wy + 8); g.lineTo(wx + winW * 0.45, wy + winH * 0.55); g.lineTo(wx + winW * 0.7, wy + winH - 4); g.lineTo(wx + 4, wy + winH - 4); g.closePath(); g.fill(); }
        // balconies on some altbau
        if (!modern && rng() < 0.3 && f > 0) {
          g.fillStyle = 'rgba(25,22,18,0.75)'; g.fillRect(wx - 12, wy + winH - 8, winW + 24, 9);
          g.strokeStyle = 'rgba(25,22,18,0.7)'; g.lineWidth = 3;
          for (let x = wx - 8; x <= wx + winW + 8; x += 11) { g.beginPath(); g.moveTo(x, wy + winH - 26); g.lineTo(x, wy + winH - 8); g.stroke(); }
          g.beginPath(); g.moveTo(wx - 12, wy + winH - 26); g.lineTo(wx + winW + 12, wy + winH - 26); g.stroke();
        }
      }
    }
    if (modern) {
      // prefab panel seams
      g.strokeStyle = 'rgba(35,32,28,0.3)'; g.lineWidth = 3;
      for (let c = 1; c < cols; c++) { const x = 20 + cw * c; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
      for (let f = 1; f < floors; f++) { const y = bodyTop + f * fh; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    }
    // ground floor: plinth + shop fronts / doors
    const gy = H - groundH;
    g.fillStyle = '#6e685d'; g.fillRect(0, gy - 8, W, 8);
    g.fillStyle = '#5e5950'; g.fillRect(0, gy, W, groundH);
    speckle(g, W, groundH, rng, 180, ['#3c3833', '#7d766a'], 0, 0, 0);
    const bays = Math.max(2, Math.round(w / 4.2));
    const bw = W / bays;
    for (let b = 0; b < bays; b++) {
      const x0 = b * bw + 14, ww = bw - 28;
      if (shop && b === Math.floor(bays / 2)) {
        // door
        g.fillStyle = '#3a2a1e'; g.fillRect(x0 + ww * 0.2, gy + 16, ww * 0.6, groundH - 16);
        g.fillStyle = '#263238'; g.fillRect(x0 + ww * 0.28, gy + 28, ww * 0.44, groundH * 0.42);
        g.fillStyle = '#c9b88c'; g.beginPath(); g.arc(x0 + ww * 0.7, gy + groundH * 0.6, 4, 0, TAU); g.fill();
      } else {
        // shop window
        g.fillStyle = '#2c3031'; g.fillRect(x0, gy + 26, ww, groundH - 50);
        const gr = g.createLinearGradient(x0, gy + 26, x0 + ww, gy + groundH - 24);
        gr.addColorStop(0, 'rgba(120,145,150,0.8)'); gr.addColorStop(0.5, 'rgba(55,72,78,0.9)'); gr.addColorStop(1, 'rgba(30,40,44,0.95)');
        g.fillStyle = gr; g.fillRect(x0 + 6, gy + 32, ww - 12, groundH - 62);
        // display hints
        g.fillStyle = 'rgba(230,200,140,0.45)'; g.fillRect(x0 + ww * 0.14, gy + groundH * 0.55, ww * 0.2, groundH * 0.22);
        g.fillStyle = 'rgba(180,60,45,0.5)'; g.fillRect(x0 + ww * 0.55, gy + groundH * 0.6, ww * 0.25, groundH * 0.18);
        g.fillStyle = 'rgba(235,240,240,0.22)'; g.beginPath(); g.moveTo(x0 + 8, gy + 34); g.lineTo(x0 + ww * 0.5, gy + 34); g.lineTo(x0 + 8, gy + groundH * 0.7); g.closePath(); g.fill();
      }
    }
    if (shop) {
      g.fillStyle = '#26332d'; g.fillRect(0, gy + 2, W, 24);
      g.fillStyle = '#e2c98a'; g.font = '700 19px "Russo One", sans-serif'; g.textAlign = 'center';
      g.fillText(shop, W / 2, gy + 20);
    }
    // weather streaks and damage
    for (let i = 0; i < 18; i++) {
      const x = rng() * W, len = 40 + rng() * 220;
      const gr = g.createLinearGradient(0, bodyTop, 0, bodyTop + len);
      gr.addColorStop(0, `rgba(40,36,30,${0.18 + rng() * 0.12})`); gr.addColorStop(1, 'rgba(40,36,30,0)');
      g.fillStyle = gr; g.fillRect(x, bodyTop, 4 + rng() * 12, len);
    }
    // shell damage: large dark holes / exposed brick
    for (let i = 0; i < damage; i++) {
      const x = 40 + rng() * (W - 80), y = 50 + rng() * (H - groundH - 160), r = 24 + rng() * 34;
      g.fillStyle = '#2a211b'; g.beginPath();
      for (let k = 0; k < 14; k++) { const a = k / 14 * TAU, rr = r * (0.65 + rng() * 0.6); g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
      g.closePath(); g.fill();
      g.fillStyle = '#7a3f30'; g.beginPath(); g.arc(x + 5, y + 4, r * 0.55, 0, TAU); g.fill();
      g.fillStyle = 'rgba(15,10,8,0.85)'; g.beginPath(); g.arc(x - 2, y + 1, r * 0.33, 0, TAU); g.fill();
      for (let k = 0; k < 10; k++) { g.strokeStyle = 'rgba(25,20,16,0.55)'; g.lineWidth = 2 + rng() * 3; const a = rng() * TAU; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * r * (1 + rng() * 1.1), y + Math.sin(a) * r * (1 + rng() * 1.1)); g.stroke(); }
      const sg = g.createLinearGradient(0, y - r, 0, y - r - 100); sg.addColorStop(0, 'rgba(15,12,10,0.75)'); sg.addColorStop(1, 'rgba(15,12,10,0)');
      g.fillStyle = sg; g.fillRect(x - r * 0.6, y - r - 100, r * 1.2, 100);
    }
    speckle(g, W, H, rng, 1100, ['#1e1b17', '#f0e5d0', '#5f584c'], 0.4, 2.2, 0.14);
    grunge(g, W, H, rng, 130, 0.1);
  });
}

/* ------------------------------------------------------------------ */
/*  Build materials                                                    */
/* ------------------------------------------------------------------ */

export function createMaterials(renderer) {
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const T = {};
  T.concrete = concreteTex(1);
  T.concrete2 = concreteTex(17);
  T.asphalt = asphaltTex(2);
  T.grass = grassTex(3);
  T.dirt = dirtTex(4);
  T.brick = brickTex(5);
  T.plasterCream = plasterTex('#c2b394', 6, 0.55);
  T.plasterGreen = plasterTex('#7d8a6f', 7, 0.55);
  T.plasterBlue = plasterTex('#879499', 8, 0.6);
  T.plasterOchre = plasterTex('#bba06e', 9, 0.6);
  T.wood = woodTex(7, [104, 68, 38], 6);
  T.woodDark = woodTex(11, [62, 38, 22], 5);
  T.woodLight = woodTex(12, [158, 120, 76], 6);
  T.parquet = parquetTex(8);
  T.corrugated = corrugatedTex(9);
  T.roof = roofTex(10);
  T.rug = rugTex();
  T.impacts = impactTextures();
  T.ptex = { fire: particleTex('fire'), spark: particleTex('spark'), smoke: particleTex('smoke'), dust: particleTex('dust'), glow: particleTex('glow') };
  T.poster = [posterTex(0), posterTex(1), posterTex(2), posterTex(3)];
  T.mapGermany = mapGermanyTexture();
  T.portraits = [portraitTex(0), portraitTex(1), portraitTex(2)];
  T.emblem = emblemTex();
  T.clock = clockTex();
  T.windowWarm = windowTex(true);
  T.windowCold = windowTex(false);
  T.panel = concretePanelTex(4);
  T.camoNet = camoNetTex();
  T.radio = [radioDialTex(1), radioDialTex(2), radioDialTex(3)];

  // flags
  T.flagUSSR = canvasTexture(384, 256, (g, w, h) => {
    g.fillStyle = '#a61c1a'; g.fillRect(0, 0, w, h);
    drawHammerSickle(g, w * 0.22, h * 0.3, w * 0.13, '#edc64d');
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, 'rgba(255,255,255,0.08)'); gr.addColorStop(0.5, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.22)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    const rng = mulberry32(3); speckle(g, w, h, rng, 200, ['#000', '#fff'], 0.5, 2.5, 0.06);
  });
  T.flagGDR = canvasTexture(384, 256, (g, w, h) => {
    g.fillStyle = '#1b1b1b'; g.fillRect(0, 0, w, h / 3);
    g.fillStyle = '#b32726'; g.fillRect(0, h / 3, w, h / 3);
    g.fillStyle = '#e0b13d'; g.fillRect(0, h * 2 / 3, w, h / 3);
    drawHammerSickle(g, w / 2, h / 2, w * 0.11, '#e0b13d');
    const rng = mulberry32(4); speckle(g, w, h, rng, 200, ['#000', '#fff'], 0.5, 2.5, 0.06);
  });

  // environment: procedural equirect sky
  const envEquirect = canvasTexture(512, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#5f7489'); gr.addColorStop(0.42, '#aab6be'); gr.addColorStop(0.5, '#d8d2bf'); gr.addColorStop(0.56, '#7b7c68'); gr.addColorStop(1, '#35382c');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    const rng = mulberry32(21);
    for (let i = 0; i < 40; i++) { const x = rng() * w, y = 20 + rng() * 85, r = 20 + rng() * 60; const cg = g.createRadialGradient(x, y, 0, x, y, r); cg.addColorStop(0, 'rgba(245,240,230,0.34)'); cg.addColorStop(1, 'rgba(245,240,230,0)'); g.fillStyle = cg; g.fillRect(x - r, y - r, r * 2, r * 2); }
    const sg = g.createRadialGradient(380, 84, 0, 380, 84, 70); sg.addColorStop(0, 'rgba(255,245,220,0.95)'); sg.addColorStop(0.25, 'rgba(255,230,180,0.6)'); sg.addColorStop(1, 'rgba(255,220,160,0)');
    g.fillStyle = sg; g.fillRect(300, 10, 170, 150);
  });
  envEquirect.mapping = THREE.EquirectangularReflectionMapping;
  T.envEquirect = envEquirect;

  const std = (o) => new THREE.MeshStandardMaterial(o);
  const M = {};
  M.concrete = std({ map: T.concrete, color: 0xc8c6be, roughness: 0.94, metalness: 0.02 });
  M.concreteDark = std({ map: T.concrete2, color: 0x85847c, roughness: 0.95, metalness: 0.02 });
  M.asphalt = std({ map: T.asphalt, color: 0xb9b9b4, roughness: 0.93, metalness: 0.02 });
  M.grass = std({ map: T.grass, color: 0xa4a288, roughness: 1, metalness: 0 });
  M.dirt = std({ map: T.dirt, color: 0xb0a590, roughness: 1, metalness: 0 });
  M.brick = std({ map: T.brick, color: 0xd2c6b8, roughness: 0.92, metalness: 0 });
  M.plasterCream = std({ map: T.plasterCream, color: 0xe4dac6, roughness: 0.93 });
  M.plasterGreen = std({ map: T.plasterGreen, color: 0xc3c8b6, roughness: 0.93 });
  M.plasterBlue = std({ map: T.plasterBlue, color: 0xc7d0d2, roughness: 0.93 });
  M.plasterOchre = std({ map: T.plasterOchre, color: 0xdccba9, roughness: 0.93 });
  M.wood = std({ map: T.wood, color: 0xd8b48a, roughness: 0.66, metalness: 0.02 });
  M.woodDark = std({ map: T.woodDark, color: 0xc9a47c, roughness: 0.58, metalness: 0.02 });
  M.woodLight = std({ map: T.woodLight, color: 0xe2c9a4, roughness: 0.62 });
  M.parquet = std({ map: T.parquet, color: 0xd9be9a, roughness: 0.55, metalness: 0.02 });
  M.corrugated = std({ map: T.corrugated, color: 0xa9b09f, roughness: 0.68, metalness: 0.35, side: THREE.DoubleSide });
  M.roof = std({ map: T.roof, color: 0xb4aba0, roughness: 0.9 });
  M.rug = std({ map: T.rug, roughness: 0.96 });
  M.panel = std({ map: T.panel, color: 0xc2c0b6, roughness: 0.94 });
  M.white = std({ color: 0xd8d5c9, roughness: 0.82 });
  M.ceiling = std({ color: 0xcfc9b8, roughness: 0.95 });
  M.black = std({ color: 0x141514, roughness: 0.7 });
  M.rubber = std({ color: 0x151615, roughness: 0.9, metalness: 0.05 });
  M.steel = std({ color: 0x6d706d, roughness: 0.48, metalness: 0.82 });
  M.steelDark = std({ color: 0x33383a, roughness: 0.5, metalness: 0.82 });
  M.gunMetal = std({ color: 0x2c2f2b, roughness: 0.42, metalness: 0.86 });
  M.chrome = std({ color: 0xb9bcbc, roughness: 0.16, metalness: 1 });
  M.steelGalv = std({ color: 0x9aa0a0, roughness: 0.4, metalness: 0.85 });
  M.rust = std({ color: 0x6a4129, roughness: 0.9, metalness: 0.25 });
  M.brass = std({ color: 0xb28f45, roughness: 0.32, metalness: 0.9 });
  M.gold = std({ color: 0xd7b056, roughness: 0.34, metalness: 0.86 });
  M.copper = std({ color: 0xa5633c, roughness: 0.34, metalness: 0.88 });
  // Soviet paints
  M.armorGreen = std({ color: 0x48523a, roughness: 0.62, metalness: 0.34 });
  M.armorGreenDark = std({ color: 0x333c2c, roughness: 0.68, metalness: 0.32 });
  M.armorGreenLight = std({ color: 0x5a6548, roughness: 0.6, metalness: 0.34 });
  M.armorGreenOlive = std({ color: 0x4d5339, roughness: 0.66, metalness: 0.3 });
  M.armorTan = std({ color: 0x7a7352, roughness: 0.7, metalness: 0.26 });
  M.fabricGreen = std({ color: 0x454b33, roughness: 0.92 });
  M.fabricOlive = std({ color: 0x5a5c3c, roughness: 0.94 });
  M.fabricDark = std({ color: 0x2c3229, roughness: 0.95 });
  M.fabricNavy = std({ color: 0x2c3c55, roughness: 0.92 });
  M.fabricRed = std({ color: 0x7c1f1c, roughness: 0.93 });
  M.leather = std({ color: 0x5d3821, roughness: 0.58, metalness: 0.06 });
  M.leatherDark = std({ color: 0x2e1c12, roughness: 0.55, metalness: 0.05 });
  M.leatherBlack = std({ color: 0x18181a, roughness: 0.5, metalness: 0.08 });
  M.skin = std({ color: 0xc79777, roughness: 0.72 });
  M.skinDark = std({ color: 0xa97c5f, roughness: 0.72 });
  M.hair = std({ color: 0x3a2e24, roughness: 0.9 });
  M.hairGray = std({ color: 0x9a978e, roughness: 0.9 });
  M.eye = std({ color: 0x1a1512, roughness: 0.4 });
  M.canvas = std({ color: 0x77754f, roughness: 0.96 });
  M.canvasTan = std({ color: 0x94835e, roughness: 0.96 });
  M.sandbag = std({ color: 0x8f8566, roughness: 1 });
  M.paper = std({ color: 0xe1d7b8, roughness: 0.9 });
  M.paperAge = std({ color: 0xc6b78f, roughness: 0.94 });
  M.cardboard = std({ color: 0x9a7e56, roughness: 0.95 });
  M.redPaint = std({ color: 0x9a201b, roughness: 0.58, metalness: 0.15 });
  M.bluePaint = std({ color: 0x3b5977, roughness: 0.62, metalness: 0.2 });
  M.yellowPaint = std({ color: 0xc49a2c, roughness: 0.62, metalness: 0.2 });
  M.plantGreen = std({ color: 0x3f5e32, roughness: 0.82 });
  M.plantGreenDark = std({ color: 0x2c4527, roughness: 0.86 });
  M.plantGreenLight = std({ color: 0x607a43, roughness: 0.82 });
  M.terracotta = std({ color: 0x9a5a3d, roughness: 0.88 });
  M.soil = std({ color: 0x2f2419, roughness: 1 });
  M.flowerRed = std({ color: 0xb4362c, roughness: 0.75 });
  M.flowerYellow = std({ color: 0xd4ae3e, roughness: 0.75 });
  M.flowerWhite = std({ color: 0xe3dcc8, roughness: 0.75 });
  M.glass = std({ color: 0x9abbd0, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.32, depthWrite: false });
  M.glassDark = std({ color: 0x1f2b31, roughness: 0.14, metalness: 0.55 });
  M.glassLit = std({ map: T.windowWarm, emissiveMap: T.windowWarm, emissive: 0xffd9a0, emissiveIntensity: 0.55, roughness: 0.4 });
  M.glassCold = std({ map: T.windowCold, roughness: 0.2, metalness: 0.3 });
  M.lampShade = std({ color: 0xd8cfb2, emissive: 0xffd58a, emissiveIntensity: 1.4, roughness: 0.8 });
  M.lampBulb = new THREE.MeshBasicMaterial({ color: 0xffe6b0 });
  M.emerald = std({ color: 0x2f5c4a, roughness: 0.2, metalness: 0.1, emissive: 0x143328, emissiveIntensity: 0.2 });
  M.glowGreen = new THREE.MeshBasicMaterial({ color: 0x8cff9a });
  M.glowRed = new THREE.MeshBasicMaterial({ color: 0xff5538 });
  M.glowAmber = new THREE.MeshBasicMaterial({ color: 0xffb14a });
  M.emblem = std({ map: T.emblem, transparent: true, roughness: 0.45, metalness: 0.5, side: THREE.DoubleSide });
  M.flagUSSR = std({ map: T.flagUSSR, side: THREE.DoubleSide, roughness: 0.9 });
  M.flagGDR = std({ map: T.flagGDR, side: THREE.DoubleSide, roughness: 0.9 });
  M.mapGermany = std({ map: T.mapGermany, roughness: 0.88 });
  M.clock = std({ map: T.clock, roughness: 0.6 });
  M.camoNet = std({ map: T.camoNet, roughness: 0.96, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide });
  M.camoNet.userData.noShadow = false;
  M.water = std({ color: 0x233940, roughness: 0.08, metalness: 0.6 });
  M.tarp = std({ color: 0x4a5238, roughness: 0.95 });

  // impact decal materials (textures created above)
  M.impact = {};
  for (const key of Object.keys(T.impacts)) {
    M.impact[key] = new THREE.MeshBasicMaterial({
      map: T.impacts[key], transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6,
      toneMapped: false, opacity: key === 'bullet' ? 0.95 : 1,
    });
  }
  M.impact.graze.side = THREE.DoubleSide;

  M.makeTrackMaterial = () => {
    const t = T.panel.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(8, 1.3);
    const m = std({ map: t, color: 0x4a4c47, roughness: 0.72, metalness: 0.62 });
    m.userData.trackTex = t;
    return m;
  };

  return { T, M };
}

export function makeSignMaterial(text, opts = {}) {
  const tex = textPlate(text, opts);
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.72, metalness: 0.08 });
}
