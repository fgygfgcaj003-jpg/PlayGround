import * as THREE from 'three';
import { clamp, fbmValue, mulberry32 } from './math.js';

function canvasTexture(canvas, { srgb = true, repeat = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  }
  tex.anisotropy = 4;
  return tex;
}

export function makeGravelTexture(size = 256, dark = false) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const rng = mulberry32(dark ? 0x71f12 : 0x5ea11);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const n = fbmValue(x / size * 19, y / size * 19, 4, 2.01, 0.52) * 0.5 + 0.5;
      const grain = rng();
      let v = (dark ? 0.29 : 0.48) + n * 0.18 + (grain - 0.5) * 0.16;
      if (grain > 0.93) v += 0.12;
      v = clamp(v, 0.1, 0.85);
      img.data[i] = Math.round(v * 255);
      img.data[i + 1] = Math.round(v * 0.96 * 255);
      img.data[i + 2] = Math.round(v * 0.87 * 255);
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvasTexture(canvas);
}

export function makeAsphaltTexture(size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const rng = mulberry32(0xa5fa17);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const n = fbmValue(x / size * 28, y / size * 28, 3, 2.0, 0.55) * 0.5 + 0.5;
      const grain = rng();
      let v = 0.25 + n * 0.08 + (grain - 0.5) * 0.08;
      if (grain > 0.96) v += 0.11;
      v = clamp(v, 0.1, 0.48);
      img.data[i] = Math.round(v * 255);
      img.data[i + 1] = Math.round(v * 255);
      img.data[i + 2] = Math.round(v * 255);
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvasTexture(canvas);
}

export function makeNoiseTexture(size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const v = fbmValue(x / size * 17, y / size * 17, 4, 2.01, 0.5) * 0.5 + 0.5;
      img.data[i] = Math.round((0.65 + v * 0.35) * 255);
      img.data[i + 1] = Math.round((0.65 + v * 0.35) * 255);
      img.data[i + 2] = Math.round((0.65 + v * 0.35) * 255);
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvasTexture(canvas);
}

export function makeSignTexture(text, {
  width = 1024,
  height = 256,
  background = '#10252b',
  color = '#f4f2e8',
  accent = '#d8202a',
  fontSize = 120,
  subtext = '',
  border = true
} = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, width, height);
  if (border) {
    ctx.strokeStyle = 'rgba(255,255,255,.75)';
    ctx.lineWidth = Math.max(4, height * 0.025);
    ctx.strokeRect(height * 0.06, height * 0.06, width - height * 0.12, height - height * 0.12);
  }
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, width, height * 0.035);
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${fontSize}px "Russo One", "Arial Narrow", sans-serif`;
  const labelY = subtext ? height * 0.47 : height * 0.53;
  ctx.fillText(text.toUpperCase(), width / 2, labelY);
  if (subtext) {
    ctx.fillStyle = 'rgba(255,255,255,.72)';
    ctx.font = `600 ${Math.round(fontSize * 0.28)}px "Manrope", sans-serif`;
    ctx.fillText(subtext.toUpperCase(), width / 2, height * 0.76);
  }
  return canvasTexture(canvas, { repeat: false });
}

export function makeCrossingSignTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 512, 512);
  ctx.save();
  ctx.translate(256, 256);
  ctx.strokeStyle = '#f1eee2';
  ctx.lineWidth = 38;
  ctx.beginPath();
  ctx.moveTo(-190, -190);
  ctx.lineTo(190, 190);
  ctx.moveTo(190, -190);
  ctx.lineTo(-190, 190);
  ctx.stroke();
  ctx.restore();
  return canvasTexture(canvas, { repeat: false });
}

export function makeFacadeTexture(base = '#b6ada0', lit = 0.1, seed = 3) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(seed * 1009 + 17);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 512);
  // Concrete panel seams.
  ctx.strokeStyle = 'rgba(40,42,40,.18)';
  ctx.lineWidth = 3;
  for (let y = 40; y < 512; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  const cols = 5;
  const rows = 10;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = 16 + c * 47;
      const y = 17 + r * 48;
      const isLit = rng() < lit;
      ctx.fillStyle = isLit ? 'rgba(255,214,142,.9)' : 'rgba(34,48,50,.85)';
      ctx.fillRect(x, y, 25, 24);
      ctx.fillStyle = 'rgba(255,255,255,.2)';
      ctx.fillRect(x + 2, y + 2, 7, 20);
    }
  }
  const tex = canvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function makeRoofTexture(color = '#5c5750') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(0,0,0,.22)';
  ctx.lineWidth = 2;
  for (let x = 0; x < 256; x += 16) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,255,255,.06)';
  for (let y = 0; y < 256; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  return canvasTexture(canvas);
}
