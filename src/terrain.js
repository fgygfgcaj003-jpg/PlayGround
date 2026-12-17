import * as THREE from 'three';
import {
  WORLD_SIZE, HALF, SEGMENTS, WATER_LEVEL, QUARRY_WATER, MAX_HEIGHT,
  RIVER_MAIN, RIVER_INFLOW, LAKE, QUARRY, PADDOCK, RADAR, RANGE, VILLAGE, ROADS, POIS,
} from './config.js';

// ---------------------------------------------------------------------------
// Шум и математика
// ---------------------------------------------------------------------------
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export function sstep(a, b, x) {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function hash2(ix, iz, seed = 0) {
  let h = Math.imul(ix | 0, 374761393) ^ Math.imul(iz | 0, 668265263) ^ Math.imul(seed | 0, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

const perm = new Uint8Array(512);
{
  const rnd = mulberry32(470);
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const t = p[i]; p[i] = p[j]; p[j] = t;
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
}
function grad2(hash, x, y) {
  switch (hash & 7) {
    case 0: return x + y;
    case 1: return -x + y;
    case 2: return x - y;
    case 3: return -x - y;
    case 4: return x * 1.41;
    case 5: return -x * 1.41;
    case 6: return y * 1.41;
    default: return -y * 1.41;
  }
}
export function noise2(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const X = xi & 255, Y = yi & 255;
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
  const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
  const aa = perm[perm[X] + Y], ab = perm[perm[X] + Y + 1];
  const ba = perm[perm[X + 1] + Y], bb = perm[perm[X + 1] + Y + 1];
  const x1 = lerp(grad2(aa, xf, yf), grad2(ba, xf - 1, yf), u);
  const x2 = lerp(grad2(ab, xf, yf - 1), grad2(bb, xf - 1, yf - 1), u);
  return lerp(x1, x2, v); // примерно [-0.9, 0.9]
}
export function fbm(x, y, oct = 4, lac = 2.03, gain = 0.5) {
  let amp = 1, sum = 0, norm = 0;
  for (let i = 0; i < oct; i++) {
    sum += amp * noise2(x, y);
    norm += amp; amp *= gain; x = x * lac + 17.13; y = y * lac - 9.71;
  }
  return sum / norm;
}
export function ridged(x, y, oct = 4, lac = 2.07, gain = 0.5) {
  let amp = 1, sum = 0, norm = 0, weight = 1;
  for (let i = 0; i < oct; i++) {
    let n = 1 - Math.abs(noise2(x, y));
    n *= n;
    n *= weight;
    weight = clamp(n * 1.8, 0, 1);
    sum += amp * n; norm += amp; amp *= gain; x = x * lac + 5.37; y = y * lac + 11.29;
  }
  return sum / norm;
}

// ---------------------------------------------------------------------------
// Рельеф
// ---------------------------------------------------------------------------
const ridgeSpine = (X) => -3.95 + 0.42 * Math.sin(X * 0.9 + 0.6) + 0.22 * Math.sin(X * 1.9 - 0.8) + 0.28 * fbm(X * 0.33 + 4.1, 2.7, 2);
const gauss = (x, z, cx, cz, sx, sz) => Math.exp(-(((x - cx) / sx) ** 2 + ((z - cz) / sz) ** 2));

function riverCarve(h, X, Z, pts, halfW, bank, depth, widthVar = 0) {
  let dmin = Infinity;
  let bestT = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const ax = pts[i][0], az = pts[i][1], bx = pts[i + 1][0], bz = pts[i + 1][1];
    const dx = bx - ax, dz = bz - az;
    const l2 = dx * dx + dz * dz || 1e-9;
    const t = clamp(((X - ax) * dx + (Z - az) * dz) / l2, 0, 1);
    const px = ax + dx * t, pz = az + dz * t;
    const d = Math.hypot(X - px, Z - pz);
    if (d < dmin) { dmin = d; bestT = (i + t) / (pts.length - 1); }
  }
  const w = halfW * (widthVar ? 1 + widthVar * Math.sin(bestT * 23.0) : 1);
  const inner = w;
  const outer = w + bank;
  if (dmin > outer + 0.085) return h;
  const t = clamp((dmin - inner) / (outer - inner), 0, 1);
  const target = lerp(WATER_LEVEL - depth, WATER_LEVEL + 1.9, sstep(0, 1, t));
  const mask = sstep(outer + 0.075, outer, dmin);
  return lerp(h, target, mask);
}

export function rawHeightMeters(x, z) {
  const X = x / 1000, Z = z / 1000;
  const wx = X + 0.24 * fbm(X * 0.42 + 11.3, Z * 0.42 - 4.2, 3);
  const wz = Z + 0.24 * fbm(X * 0.42 - 6.1, Z * 0.42 + 9.8, 3);
  const dx = X + 0.05 * fbm(X * 1.7 + 2.3, Z * 1.7 + 7.1, 2);
  const dz = Z + 0.05 * fbm(X * 1.7 - 8.2, Z * 1.7 + 1.4, 2);

  // Базовая равнина с общим уклоном к югу
  let h = 152 + 32 * fbm(wx * 0.36 + 3.1, wz * 0.36 - 2.7, 4) + 11 * fbm(dx * 1.25, dz * 1.25 + 4.2, 3) - 3.3 * (Z + 6.0);

  // Главный хребет на севере
  const spine = ridgeSpine(X);
  const d = wz - spine;
  const band = Math.exp(-Math.pow(Math.abs(d) / 1.32, 2.2));
  const rid = ridged(dx * 1.18 + 2.2, dz * 1.18 - 1.8, 5);
  const rid2 = ridged(dx * 2.65 - 3.1, dz * 2.65 + 5.4, 4);
  const bigMod = 0.86 + 0.26 * fbm(wx * 0.7 + 3, wz * 0.7 - 2, 2);
  h += band * (250 + 1000 * Math.pow(rid, 1.35) + 135 * rid2) * bigMod;
  // Отдельные вершины
  h += 330 * gauss(X, Z, -2.7, ridgeSpine(-2.7), 0.44, 0.36);
  h += 220 * gauss(X, Z, -4.6, ridgeSpine(-4.6), 0.38, 0.30);
  h += 250 * gauss(X, Z, 3.95, ridgeSpine(3.95), 0.46, 0.36);
  h += 190 * gauss(X, Z, -0.55, ridgeSpine(-0.55), 0.34, 0.30);
  h += 170 * gauss(X, Z, 1.35, ridgeSpine(1.35), 0.34, 0.28);

  // Западный горный массив
  const wd = Math.hypot((X + 4.75) / 1.55, (Z + 0.9) / 1.25);
  h += Math.exp(-wd * wd * 1.25) * (220 + 210 * Math.pow(ridged(dx * 1.2 + 5.1, dz * 1.2 - 2.2, 4), 1.2));

  // Восточные холмы
  const e = sstep(2.1, 4.8, wx + 0.32 * wz);
  h += e * (80 + 170 * (fbm(dx * 0.72 + 1.1, dz * 0.72 + 8.2, 4) * 0.5 + 0.5) + 70 * ridged(dx * 1.35 - 3, dz * 1.35 + 1.2, 3));

  // Радарный холм и ветряная гряда
  h += 150 * gauss(X, Z, RADAR.x, RADAR.z, 0.55, 0.55);
  h += 95 * gauss(X, Z, 5.0, 1.9, 0.5, 1.15);

  // --- Площадка паддока (выровнена почти в ноль) ---
  {
    const pdx = (X - PADDOCK.x) / PADDOCK.hx, pdz = (Z - PADDOCK.z) / PADDOCK.hz;
    const pm = sstep(1.38, 0.94, Math.max(Math.abs(pdx), Math.abs(pdz)));
    h = lerp(h, PADDOCK.y, pm);
  }

  // --- Южный испытательный полигон: общая чаша ---
  {
    const ed = Math.hypot((X - 2.9) / 1.72, (Z - 3.5) / 1.55);
    const mask = sstep(1.18, 0.9, ed);
    if (mask > 0) {
      const target = 134 + 2.4 * fbm(X * 1.3 + 7.2, Z * 1.3 + 1.7, 2) + 0.7 * fbm(X * 4.2, Z * 4.2, 2);
      h = lerp(h, target, mask);
      // Волновая полоса на западной прямой кольца
      const lineMask = Math.exp(-(((X - 1.885) / 0.026) ** 2));
      const along = sstep(2.9, 3.02, Z) * sstep(4.02, 3.9, Z);
      const wave = 0.62 * Math.sin((Z - 2.9) * 2 * Math.PI / 0.062);
      const surge = 0.9 * Math.sin((Z - 2.9) * Math.PI / 0.28);
      h += (wave + surge) * lineMask * along * mask;
      // Трамплины и кочки внедорожной петли
      h += 2.5 * gauss(X, Z, 2.09, 4.42, 0.035, 0.05) * mask;
      h += 2.0 * gauss(X, Z, 3.02, 4.56, 0.045, 0.04) * mask;
      h += 1.7 * gauss(X, Z, 3.78, 4.28, 0.04, 0.05) * mask;
      h += 1.2 * gauss(X, Z, 3.68, 4.62, 0.03, 0.035) * mask;
      // Брод (понижение с бетонными плитами)
      h -= 0.8 * gauss(X, Z, 2.86, 3.72, 0.085, 0.03) * mask;
    }
  }

  // --- Северный стрелковый сектор ---
  {
    const rd = Math.hypot((X - RANGE.x) / 0.95, (Z - RANGE.z) / 0.62);
    const mask = sstep(1.1, 0.74, rd);
    if (mask > 0) {
      const target = 178 + 1.6 * fbm(X * 2.1 + 1.7, Z * 2.1 + 4.2, 2);
      h = lerp(h, target, mask);
      // Валы за мишенными полями
      const line = z => Math.exp(-(((Z - z) / 0.028) ** 2));
      const strip = x0 => Math.exp(-(((X - x0) / 0.4) ** 2));
      h += 5.5 * gauss(X, Z, 0.58, -1.86, 0.34, 0.05) * mask;
      h += 6.5 * gauss(X, Z, 1.08, -1.92, 0.42, 0.055) * mask;
      h += 5.5 * gauss(X, Z, 1.58, -1.86, 0.34, 0.05) * mask;
      h += 1.3 * gauss(X, Z, 0.62, -1.06, 0.09, 0.035) * mask;
      h += 1.3 * gauss(X, Z, 1.05, -1.06, 0.09, 0.035) * mask;
      h += 1.3 * gauss(X, Z, 1.48, -1.06, 0.09, 0.035) * mask;
      void line; void strip;
    }
  }

  // --- Радарная площадка ---
  {
    const rd = Math.hypot(X - RADAR.x, Z - RADAR.z);
    const m = sstep(0.105, 0.066, rd);
    if (m > 0) h = lerp(h, RADAR.y, m);
  }

  // --- Площадка деревни ---
  {
    const vx = (X - VILLAGE.x) / 0.30, vz = (Z - VILLAGE.z) / 0.44;
    const ed = Math.hypot(vx, vz);
    const m = sstep(1.08, 0.72, ed);
    if (m > 0) h = lerp(h, 112 + 1.2 * fbm(X * 3.1 + 2, Z * 3.1 + 9, 2), m);
  }

  // --- Карьер с террасами ---
  {
    const qd = Math.hypot(X - QUARRY.x, Z - QUARRY.z);
    if (qd < 0.72) {
      const t = clamp((0.60 - qd) / 0.46, 0, 1);
      const steps = 5;
      const st = t * steps;
      const fl = Math.floor(st);
      const fr = st - fl;
      const terr = Math.min(steps, fl + sstep(0.3, 0.82, fr) * 0.7) / steps;
      const target = 344 - 132 * terr;
      const m = sstep(0.74, 0.58, qd);
      h = lerp(h, target, m);
    }
  }

  // --- Озеро ---
  {
    const ldx = (wx - LAKE.x) / LAKE.rx, ldz = (wz - LAKE.z) / LAKE.rz;
    const d = Math.hypot(ldx, ldz) + 0.035 * fbm(dx * 2.2 + 5, dz * 2.2 - 3, 2);
    const m = sstep(1.36, 1.0, d);
    if (m > 0) {
      const depth = 1.7 + 9.2 * sstep(1.01, 0.22, d);
      h = lerp(h, WATER_LEVEL - depth, m);
    }
    // Остров
    const ix = X + 1.98, iz = Z - 0.74;
    const id = Math.hypot(ix / 0.10, iz / 0.075);
    if (id < 1.7) h += 11.5 * Math.exp(-id * id * 1.5);
  }

  // --- Реки ---
  h = riverCarve(h, X, Z, RIVER_MAIN, 0.023, 0.034, 3.1, 0.16);
  h = riverCarve(h, X, Z, RIVER_INFLOW, 0.013, 0.028, 2.2, 0.12);

  return h;
}

// ---------------------------------------------------------------------------
// Сетка высот и сэмплирование
// ---------------------------------------------------------------------------
export const N = SEGMENTS;
export const GN = SEGMENTS + 1;
export const CELL = WORLD_SIZE / SEGMENTS;

export function buildHeightGrid() {
  const H = new Float32Array(GN * GN);
  let max = -Infinity, min = Infinity;
  for (let j = 0; j < GN; j++) {
    const z = -HALF + j * CELL;
    for (let i = 0; i < GN; i++) {
      const x = -HALF + i * CELL;
      const h = rawHeightMeters(x, z);
      H[j * GN + i] = h;
      if (h > max) max = h;
      if (h < min) min = h;
    }
  }
  return { H, max, min };
}

export function bilinear(arr, fx, fz) {
  const i = clamp(Math.floor(fx), 0, N - 1);
  const j = clamp(Math.floor(fz), 0, N - 1);
  const tx = clamp(fx - i, 0, 1), tz = clamp(fz - j, 0, 1);
  const a = arr[j * GN + i], b = arr[j * GN + i + 1];
  const c = arr[(j + 1) * GN + i], d = arr[(j + 1) * GN + i + 1];
  return lerp(lerp(a, b, tx), lerp(c, d, tx), tz);
}

export function heightAtGrid(H, x, z) {
  const fx = clamp((x + HALF) / CELL, 0, N - 1e-4);
  const fz = clamp((z + HALF) / CELL, 0, N - 1e-4);
  return bilinear(H, fx, fz);
}

let ctx = null;
export function initTerrainContext(H) {
  ctx = { H };
  return ctx;
}
export function heightAt(x, z) {
  return heightAtGrid(ctx.H, x, z);
}
export function normalAt(x, z, out = { x: 0, y: 1, z: 0 }) {
  const e = 18;
  const hl = heightAt(x - e, z), hr = heightAt(x + e, z);
  const hd = heightAt(x, z - e), hu = heightAt(x, z + e);
  const nx = hl - hr, nz = hd - hu, ny = 2 * e;
  const l = Math.hypot(nx, ny, nz) || 1;
  out.x = nx / l; out.y = ny / l; out.z = nz / l;
  return out;
}

// ---------------------------------------------------------------------------
// Вспомогательные маски (для текстур, леса и исключений)
// ---------------------------------------------------------------------------
export function forestMaskAt(H, x, z) {
  const X = x / 1000, Z = z / 1000;
  const h = heightAtGrid(H, x, z);
  if (h < WATER_LEVEL + 2.2 || h > 790) return 0;
  const slope = slopeAtGrid(H, x, z);
  if (slope > 0.95) return 0;
  const eastBias = sstep(0.6, 4.0, X + 0.3 * Z) * 0.22;
  const northBias = sstep(-0.5, -3.0, Z) * 0.18;
  const lakeBias = Math.exp(-(((X + 1.9) / 1.8) ** 2 + ((Z - 0.4) / 1.5) ** 2)) * 0.28;
  const n = fbm(X * 1.05 + 21.3, Z * 1.05 - 7.8, 3) * 0.5 + 0.5;
  let f = sstep(0.44, 0.78, n + eastBias + northBias + lakeBias - 0.07);
  // Поля на юго-западе и юго-востоке без леса
  if (X > -5.6 && X < -0.75 && Z > 3.15 && Z < 6.4) f *= 0.05;
  if (X > 3.9 && X < 6.4 && Z > 4.9 && Z < 6.4) f *= 0.08;
  // Альпийские луга выше 560 м
  f *= sstep(790, 560, h);
  // Склоны круче 0.75
  f *= sstep(0.95, 0.55, slope);
  return clamp(f, 0, 0.96);
}

export function slopeAtGrid(H, x, z) {
  const e = CELL;
  const hl = heightAtGrid(H, x - e, z), hr = heightAtGrid(H, x + e, z);
  const hd = heightAtGrid(H, x, z - e), hu = heightAtGrid(H, x, z + e);
  return Math.hypot((hr - hl) / (2 * e), (hu - hd) / (2 * e));
}

export function inFieldZone(X, Z) {
  // X,Z в км
  const sw = sstep(-5.55, -5.35, X) * sstep(-0.78, -1.0, X) * sstep(3.08, 3.26, Z) * sstep(6.3, 6.02, Z);
  const se = sstep(3.95, 4.25, X) * sstep(6.3, 6.05, X) * sstep(4.95, 5.12, Z) * sstep(6.3, 6.02, Z);
  // вырез под деревню, озеро и дороги
  const dv = Math.hypot((X - VILLAGE.x) / 0.38, (Z - VILLAGE.z) / 0.5);
  const villageCut = sstep(0.9, 1.25, dv);
  const riverCut = sstep(0.085, 0.17, distToPolyline(X, Z, RIVER_MAIN));
  return Math.max(sw, se) * villageCut * riverCut;
}

// Параметры поля для пикселя текстуры (X,Z в км)
const CROP_COLORS = [
  [172, 148, 84], [112, 88, 62], [98, 122, 62], [184, 166, 74], [138, 130, 98], [124, 142, 76],
];
export function fieldColorAt(X, Z) {
  const ang = -0.17;
  const ca = Math.cos(ang), sa = Math.sin(ang);
  const u = X * ca - Z * sa, v = X * sa + Z * ca;
  const cu = 0.315, cv = 0.185;
  const uu = u + 0.07 * Math.sin(v * 2.2), vv = v + 0.05 * Math.sin(u * 1.7);
  const ci = Math.floor(uu / cu), cj = Math.floor(vv / cv);
  const fu = uu / cu - ci, fv = vv / cv - cj;
  const pick = hash2(ci, cj, 7);
  const col = CROP_COLORS[Math.floor(pick * CROP_COLORS.length) % CROP_COLORS.length];
  // строчки посевов
  const rows = Math.sin((fu * cu + fv * cv) * 2 * Math.PI / 0.021) * 0.5 + 0.5;
  const rowAmt = (pick < 0.35 || pick > 0.72) ? 0.12 : 0.05;
  let m = 1 + (rows - 0.5) * rowAmt + (hash2(ci, cj, 13) - 0.5) * 0.14;
  // межи
  const edge = Math.min(fu, 1 - fu, fv * (cv / cu), (1 - fv) * (cv / cu));
  const hedge = sstep(0.026, 0.008, edge);
  const r = lerp(col[0] * m, 62, hedge * 0.85);
  const g = lerp(col[1] * m, 82, hedge * 0.85);
  const b = lerp(col[2] * m, 44, hedge * 0.85);
  return [r, g, b];
}

export function terrainFeatures(x, z) {
  // Быстрые проверки для расстановки объектов (координаты в метрах)
  const X = x / 1000, Z = z / 1000;
  // Паддок / кольцо
  if (Math.hypot((X - 2.9) / 1.95, (Z - 3.5) / 1.82) < 1.0) return true;
  // Северный сектор
  if (Math.hypot((X - RANGE.x) / 1.15, (Z - RANGE.z) / 0.82) < 1.0) return true;
  // Деревня
  if (Math.hypot((X - VILLAGE.x) / 0.4, (Z - VILLAGE.z) / 0.54) < 1.0) return true;
  // Радар
  if (Math.hypot(X - RADAR.x, Z - RADAR.z) < 0.16) return true;
  // Карьер
  if (Math.hypot(X - QUARRY.x, Z - QUARRY.z) < 0.78) return true;
  // Дороги
  for (const key in ROADS) {
    const r = ROADS[key];
    if (distToPolyline(X, Z, r.pts) < (r.width / 1000) * 1.6) return true;
  }
  return false;
}

export function lakeDist(X, Z) {
  return Math.hypot((X - LAKE.x) / LAKE.rx, (Z - LAKE.z) / LAKE.rz);
}

// ---------------------------------------------------------------------------
// Текстуры рельефа: albedo (2048), normal (1024), детальный тайл
// ---------------------------------------------------------------------------
export function generateTerrainAlbedo(H, forestGrid, size = 2048) {
  const canvas = document.createElement('canvas');
  canvas.width = size; canvas.height = size;
  const g = canvas.getContext('2d');
  const img = g.createImageData(size, size);
  const data = img.data;

  // дополнительная сетка: крутизна и кривизна
  const slopeG = new Float32Array(GN * GN);
  const curvG = new Float32Array(GN * GN);
  for (let j = 0; j < GN; j++) {
    for (let i = 0; i < GN; i++) {
      const i0 = Math.max(0, i - 1), i1 = Math.min(GN - 1, i + 1);
      const j0 = Math.max(0, j - 1), j1 = Math.min(GN - 1, j + 1);
      const sx = (H[j * GN + i1] - H[j * GN + i0]) / ((i1 - i0) * CELL);
      const sz = (H[j1 * GN + i] - H[j0 * GN + i]) / ((j1 - j0) * CELL);
      slopeG[j * GN + i] = Math.hypot(sx, sz);
      const i2 = Math.max(0, i - 3), i3 = Math.min(GN - 1, i + 3);
      const j2 = Math.max(0, j - 3), j3 = Math.min(GN - 1, j + 3);
      const avg = (H[j * GN + i2] + H[j * GN + i3] + H[j2 * GN + i] + H[j3 * GN + i]) * 0.25;
      curvG[j * GN + i] = H[j * GN + i] - avg;
    }
  }

  const inv = size / GN;
  const W = WATER_LEVEL;
  let p = 0;
  for (let py = 0; py < size; py++) {
    const fz = (py + 0.5) / inv - 0.5;
    const zM = -HALF + ((py + 0.5) / size) * WORLD_SIZE;
    const Z = zM / 1000;
    for (let px = 0; px < size; px++, p += 4) {
      const fx = (px + 0.5) / inv - 0.5;
      const xM = -HALF + ((px + 0.5) / size) * WORLD_SIZE;
      const X = xM / 1000;
      const h = bilinear(H, fx, fz);
      const slope = bilinear(slopeG, fx, fz);
      const curv = bilinear(curvG, fx, fz);
      const forest = bilinear(forestGrid, fx, fz);

      // Крупные и мелкие вариации
      const n1 = fbm(X * 0.75 + 7.1, Z * 0.75 - 2.3, 3); // ~1.3 км
      const n2 = noise2(X * 5.3 + 1.7, Z * 5.3 + 8.9);   // ~190 м
      const n3 = noise2(X * 31.0 - 4.2, Z * 31.0 + 2.1); // ~32 м
      const moist = clamp(0.5 + 0.55 * fbm(X * 0.42 + 12.1, Z * 0.42 + 5.2, 3) + (X > 0.8 ? 0.12 : -0.05) - (Z > 3 ? 0.02 : 0), 0, 1);

      // Трава / степь
      let r = lerp(142, 70, moist), gg = lerp(136, 98, moist), b = lerp(82, 47, moist);
      // пятна сухой травы и разнотравья
      const dry = sstep(0.1, 0.6, n2 + n1 * 0.6);
      r = lerp(r, 158, dry * 0.24); gg = lerp(gg, 140, dry * 0.2); b = lerp(b, 86, dry * 0.18);
      r *= 1 + n1 * 0.16; gg *= 1 + n1 * 0.12; b *= 1 + n1 * 0.1;

      // Лесная подстилка
      const fm = sstep(0.12, 0.62, forest);
      if (fm > 0) {
        const fr = 44 + 10 * n2, fg = 64 + 12 * n2, fb = 34 + 6 * n2;
        r = lerp(r, fr, fm * 0.88); gg = lerp(gg, fg, fm * 0.88); b = lerp(b, fb, fm * 0.88);
      }

      // Поля
      const fzMask = inFieldZone(X, Z) * sstep(0.3, 0.14, slope);
      if (fzMask > 0.01) {
        const fc = fieldColorAt(X, Z);
        r = lerp(r, fc[0], fzMask); gg = lerp(gg, fc[1], fzMask); b = lerp(b, fc[2], fzMask);
      }

      // Скалы на крутых склонах и высотах
      const altRock = sstep(880 + 90 * n1, 1120 + 80 * n1, h);
      const rockMix = clamp(sstep(0.58, 0.98, slope + 0.12 * n2) + altRock * 0.75 - 0.18, 0, 1);
      if (rockMix > 0.01) {
        const band = 0.5 + 0.5 * Math.sin(h * 0.052 + n1 * 5.0 + n2 * 1.6);
        const rr = lerp(96, 152, band * 0.7 + n2 * 0.16 + 0.12);
        const rg = lerp(91, 143, band * 0.7 + n2 * 0.16 + 0.12);
        const rb = lerp(84, 131, band * 0.7 + n2 * 0.16 + 0.12);
        r = lerp(r, rr, rockMix); gg = lerp(gg, rg, rockMix); b = lerp(b, rb, rockMix);
      }

      // Снег
      const snowLine = 835 + 85 * n1 + 35 * n2;
      let snow = sstep(snowLine, snowLine + 125, h + 40 * n2) * sstep(1.75, 0.72, slope);
      snow = clamp(snow + sstep(snowLine + 150, snowLine + 230, h) * 0.55, 0, 1);
      if (snow > 0.01) {
        const sc = 236 - 12 * (1 - snow) + 8 * n3;
        r = lerp(r, sc, snow * 0.94); gg = lerp(gg, sc + 3, snow * 0.94); b = lerp(b, sc + 10, snow * 0.94);
      }

      // Берега и отмели
      const shore = sstep(W + 7.5, W + 1.2, h) * sstep(1.1, 0.35, slope) * (h > W - 1.6 ? 1 : 0.4);
      if (shore > 0.01) {
        const sand = 152 + 16 * n3 + 10 * n2;
        r = lerp(r, sand, shore * 0.8); gg = lerp(gg, sand - 6, shore * 0.8); b = lerp(b, sand - 24, shore * 0.8);
      }
      if (h < W - 0.2) {
        const dp = clamp((W - h) / 9, 0, 1);
        r = lerp(72, 26, dp); gg = lerp(96, 54, dp); b = lerp(86, 62, dp);
      }

      // Карьер
      const qd = Math.hypot(X - QUARRY.x, Z - QUARRY.z);
      if (qd < 0.68) {
        const qm = sstep(0.68, 0.58, qd);
        const band = 0.5 + 0.5 * Math.sin(h * 0.16 + n2 * 2.2);
        const qr = 126 + band * 24 + n3 * 12, qg = 121 + band * 22 + n3 * 12, qb = 112 + band * 20 + n3 * 10;
        r = lerp(r, qr, qm); gg = lerp(gg, qg, qm); b = lerp(b, qb, qm);
        if (h < QUARRY_WATER + 1.2) { r = lerp(r, 62, qm * 0.8); gg = lerp(gg, 92, qm * 0.8); b = lerp(b, 88, qm * 0.8); }
      }

      // Затенение в складках рельефа + мелкая фактура
      const ao = clamp(1 + curv * 0.012, 0.86, 1.08);
      const micro = 1 + 0.055 * n3 + 0.035 * n2;
      const gain = ao * micro;
      data[p] = clamp(r * gain, 0, 255);
      data[p + 1] = clamp(gg * gain, 0, 255);
      data[p + 2] = clamp(b * gain, 0, 255);
      data[p + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  return { canvas, slopeG, curvG };
}

// Наложение рукотворных покрытий на альфу-карту (canvas 2D)
export function paintTerrainFeatures(canvas, H, helpers) {
  const g = canvas.getContext('2d');
  const S = canvas.width;
  const px = (xKm) => ((xKm * 1000 + HALF) / WORLD_SIZE) * S;
  const py = (zKm) => ((zKm * 1000 + HALF) / WORLD_SIZE) * S;
  const scale = S / WORLD_SIZE; // px на метр
  const { smoothSamples } = helpers;

  function strokeCurve(pts, closed, widthM, color, opts = {}) {
    const samples = smoothSamples(pts.map(([x, z]) => [x * 1000, z * 1000]), closed, opts.step || 30);
    g.save();
    g.lineJoin = 'round'; g.lineCap = opts.cap || 'round';
    g.strokeStyle = color; g.lineWidth = widthM * scale;
    if (opts.dash) g.setLineDash(opts.dash.map(d => d * scale));
    g.beginPath();
    samples.forEach(([x, z], i) => { const X = (x + HALF) * scale, Y = (z + HALF) * scale; if (i === 0) g.moveTo(X, Y); else g.lineTo(X, Y); });
    if (closed) g.closePath();
    g.stroke();
    g.restore();
  }

  // Поля: лёгкие линии-борозды не нужны, они уже в пикселях.

  // --- Паддок: бетонная плита ---
  {
    const P = PADDOCK;
    const cx = (P.x * 1000 + HALF) * scale, cy = (P.z * 1000 + HALF) * scale;
    g.save();
    g.translate(cx, cy);
    g.fillStyle = 'rgba(122,121,116,0.96)';
    g.fillRect(-P.hx * 1000 * scale, -P.hz * 1000 * scale, P.hx * 2000 * scale, P.hz * 2000 * scale);
    g.strokeStyle = 'rgba(70,70,68,0.55)'; g.lineWidth = Math.max(1, 1.2);
    // швы плит
    for (let x = -P.hx * 1000 + 40; x < P.hx * 1000; x += 42) {
      g.beginPath(); g.moveTo(x * scale, -P.hz * 1000 * scale); g.lineTo(x * scale, P.hz * 1000 * scale); g.stroke();
    }
    for (let z = -P.hz * 1000 + 30; z < P.hz * 1000; z += 36) {
      g.beginPath(); g.moveTo(-P.hx * 1000 * scale, z * scale); g.lineTo(P.hx * 1000 * scale, z * scale); g.stroke();
    }
    g.restore();
  }

  // --- Северный сектор ---
  {
    const R = RANGE;
    g.save();
    g.translate(px(R.x), py(R.z));
    const grd = g.createRadialGradient(0, 0, 20, 0, 0, 520 * scale);
    grd.addColorStop(0, 'rgba(133,115,88,0.86)'); grd.addColorStop(0.6, 'rgba(133,116,90,0.62)'); grd.addColorStop(1, 'rgba(133,116,90,0)');
    g.fillStyle = grd; g.fillRect(-800 * scale, -800 * scale, 1600 * scale, 1600 * scale);
    // линия огня
    g.fillStyle = 'rgba(118,118,113,0.95)';
    g.fillRect(-92 * scale, 415 * scale, 184 * scale, 16 * scale);
    // дорожки к рубежам
    g.strokeStyle = 'rgba(168,151,120,0.55)'; g.lineWidth = 2.2 * scale;
    for (const ox of [-470, 0, 470]) {
      g.beginPath(); g.moveTo(ox * scale, -410 * scale); g.lineTo(ox * scale, 415 * scale); g.stroke();
    }
    g.restore();
  }

  // --- Подъездные площадки и грунтовые обочины ---
  strokeCurve(ROADS.circuit.pts, true, 26, 'rgba(118,104,84,0.55)');
  strokeCurve(ROADS.circuit.pts, true, 15.5, '#43464a');
  strokeCurve(ROADS.circuit.pts, true, 1.3, 'rgba(214,210,198,0.55)', { step: 12 });
  strokeCurve(ROADS.offroad.pts, true, 15, 'rgba(105,88,67,0.65)');
  strokeCurve(ROADS.offroad.pts, true, 8.5, '#8a7457');
  // Брод — бетонные плиты поперёк грунтовой петли
  {
    g.save();
    g.translate(px(2.86), py(3.72));
    g.rotate(0.06);
    g.fillStyle = '#898b88';
    g.fillRect(-95 * scale, -15 * scale, 190 * scale, 30 * scale);
    g.strokeStyle = 'rgba(60,62,63,0.7)'; g.lineWidth = 1;
    for (let i = -85; i <= 85; i += 17) { g.beginPath(); g.moveTo(i * scale, -15 * scale); g.lineTo(i * scale, 15 * scale); g.stroke(); }
    g.fillStyle = 'rgba(70,102,108,0.35)';
    g.fillRect(-55 * scale, 3 * scale, 110 * scale, 10 * scale);
    g.restore();
  }
  // Разметка старт-финиша на кольце (доп. плоскость и гентри строятся в 3D)

  // Вертолётная площадка / разворот у паддока
  g.save();
  g.translate(px(3.24), py(3.165));
  g.strokeStyle = 'rgba(226,190,96,0.8)'; g.lineWidth = 2.2;
  g.beginPath(); g.arc(0, 0, 28 * scale, 0, Math.PI * 2); g.stroke();
  g.restore();

  // Песчаный пляж у озера (юго-западный берег)
  {
    g.save();
    g.translate(px(LAKE.x), py(LAKE.z));
    g.fillStyle = 'rgba(190,174,142,0.42)';
    for (let i = 0; i < 9; i++) {
      const a = 2.1 + i * 0.09;
      g.beginPath();
      g.ellipse(Math.cos(a) * LAKE.rx * 1000 * scale * 0.93, Math.sin(a) * LAKE.rz * 1000 * scale * 0.93, 34 * scale, 14 * scale, a, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }
}

export function generateTerrainNormal(H, size = 1024) {
  const canvas = document.createElement('canvas');
  canvas.width = size; canvas.height = size;
  const g = canvas.getContext('2d');
  const img = g.createImageData(size, size);
  const data = img.data;
  const inv = size / GN;
  const strength = 6.5;
  for (let py = 0; py < size; py++) {
    const fz = (py + 0.5) / inv - 0.5;
    const Z = (-HALF + ((py + 0.5) / size) * WORLD_SIZE) / 1000;
    for (let px = 0; px < size; px++) {
      const fx = (px + 0.5) / inv - 0.5;
      const X = (-HALF + ((px + 0.5) / size) * WORLD_SIZE) / 1000;
      const e = 0.75;
      const hL = bilinear(H, fx - e, fz), hR = bilinear(H, fx + e, fz);
      const hD = bilinear(H, fx, fz - e), hU = bilinear(H, fx, fz + e);
      // микрорельеф для скал
      const micro = (noise2(X * 21.0 + 3.1, Z * 21.0 - 7.2) + 0.5 * noise2(X * 51.0, Z * 51.0 + 4.4)) * 5.0;
      const nx = -(hR - hL + (micro * 0.35)) * (strength / 2);
      const nz = (hU - hD + (micro * 0.35)) * (strength / 2);
      const len = Math.hypot(nx, 1, nz);
      const p = (py * size + px) * 4;
      data[p] = clamp((nx / len) * 0.5 + 0.5, 0, 1) * 255;
      data[p + 1] = clamp((nz / len) * 0.5 + 0.5, 0, 1) * 255;
      data[p + 2] = clamp((1 / len) * 0.5 + 0.5, 0, 1) * 255;
      data[p + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  return canvas;
}

// Бесшовная детальная текстура (умножение альбедо и микро-нормаль)
export function generateDetailTextures(size = 512) {
  const rnd = mulberry32(991);
  const grid = new Float32Array(8 * 8);
  for (let i = 0; i < grid.length; i++) grid[i] = rnd();
  const tileNoise = (x, y) => {
    // периодический value-noise 8x8
    const x0 = Math.floor(x), y0 = Math.floor(y);
    const fx = x - x0, fy = y - y0;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const at = (i, j) => grid[((j & 7) * 8) + (i & 7)];
    return lerp(lerp(at(x0, y0), at(x0 + 1, y0), u), lerp(at(x0, y0 + 1), at(x0 + 1, y0 + 1), u), v);
  };
  const tileFbm = (x, y) => {
    let s = 0, a = 0.5, f = 1, n = 0;
    for (let o = 0; o < 4; o++) { s += a * tileNoise(x * f, y * f); n += a; a *= 0.5; f *= 2; }
    return s / n;
  };
  const c = document.createElement('canvas'); c.width = size; c.height = size;
  const g = c.getContext('2d');
  const img = g.createImageData(size, size);
  const heights = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = tileFbm(x / size * 8, y / size * 8);
      const n2 = tileFbm(x / size * 8 + 3.3, y / size * 8 - 1.7);
      const dot = hash2(x >> 1, y >> 1, 55);
      heights[y * size + x] = n;
      const v = clamp(0.74 + n * 0.34 + (n2 - 0.5) * 0.15 + (dot - 0.5) * 0.09, 0, 1) * 255;
      const p = (y * size + x) * 4;
      img.data[p] = v; img.data[p + 1] = v; img.data[p + 2] = v * 0.97; img.data[p + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  // нормаль
  const nc = document.createElement('canvas'); nc.width = size; nc.height = size;
  const ng = nc.getContext('2d');
  const nimg = ng.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const l = heights[y * size + ((x - 1 + size) & (size - 1))];
      const r = heights[y * size + ((x + 1) & (size - 1))];
      const d = heights[((y - 1 + size) & (size - 1)) * size + x];
      const u = heights[((y + 1) & (size - 1)) * size + x];
      const nx = (l - r) * 2.6, ny = (u - d) * 2.6, len = Math.hypot(nx, 1, ny);
      const p = (y * size + x) * 4;
      nimg.data[p] = (nx / len * 0.5 + 0.5) * 255;
      nimg.data[p + 1] = (ny / len * 0.5 + 0.5) * 255;
      nimg.data[p + 2] = (1 / len * 0.5 + 0.5) * 255;
      nimg.data[p + 3] = 255;
    }
  }
  ng.putImageData(nimg, 0, 0);
  return { detail: c, normal: nc };
}

// Одноканальная текстура высот для шейдера воды (0..400 м)
export function singleHeightTexture(H, maxH = 400) {
  const data = new Uint8Array(GN * GN);
  for (let i = 0; i < H.length; i++) data[i] = Math.round(clamp(H[i] / maxH, 0, 1) * 255);
  const tex = new THREE.DataTexture(data, GN, GN, THREE.RedFormat, THREE.UnsignedByteType);
  tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.flipY = false; tex.needsUpdate = true;
  return tex;
}

export function generateCloudTexture(size = 1024) {
  const c = document.createElement('canvas'); c.width = size; c.height = size;
  const g = c.getContext('2d');
  const img = g.createImageData(size, size);
  const rnd = mulberry32(777);
  const G = 12;
  const grid = new Float32Array(G * G);
  for (let i = 0; i < grid.length; i++) grid[i] = rnd();
  const tn = (x, y) => {
    const x0 = Math.floor(x), y0 = Math.floor(y);
    const fx = x - x0, fy = y - y0;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const at = (i, j) => grid[((j % G + G) % G) * G + ((i % G + G) % G)];
    return lerp(lerp(at(x0, y0), at(x0 + 1, y0), u), lerp(at(x0, y0 + 1), at(x0 + 1, y0 + 1), u), v);
  };
  const tf = (x, y) => {
    let s = 0, a = 0.55, f = 1, n = 0;
    for (let o = 0; o < 5; o++) { s += a * tn(x * f, y * f); n += a; a *= 0.5; f *= 2; }
    return s / n;
  };
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size * G, v = y / size * G;
      // domain warp
      const wx = u + (tf(u + 2.1, v + 7.7) - 0.5) * 1.7;
      const wy = v + (tf(u - 5.3, v + 1.2) - 0.5) * 1.7;
      let n = tf(wx, wy);
      let a = sstep(0.50, 0.72, n);
      // подрыхление краёв
      a *= 0.75 + 0.25 * tf(u * 2, v * 2);
      const p = (y * size + x) * 4;
      const shade = 0.62 + 0.38 * sstep(0.5, 0.8, tf(wx + 0.35, wy + 0.28));
      img.data[p] = shade * 255; img.data[p + 1] = shade * 255; img.data[p + 2] = shade * 255; img.data[p + 3] = a * 255;
    }
  }
  g.putImageData(img, 0, 0);
  return c;
}

// ---------------------------------------------------------------------------
// Атлас-карта (миникарта): использует альбедо + изолинии + сетка
// ---------------------------------------------------------------------------
export function buildMinimapTexture(albedoCanvas, H, size = 720) {
  const c = document.createElement('canvas'); c.width = size; c.height = size;
  const g = c.getContext('2d');
  // лёгкая цветокоррекция под топографическую карту
  g.drawImage(albedoCanvas, 0, 0, size, size);
  g.fillStyle = 'rgba(16,26,22,0.10)'; g.fillRect(0, 0, size, size);
  const img = g.getImageData(0, 0, size, size);
  const d = img.data;
  const inv = size / GN;
  // изолинии по сетке высот
  const step = 50;
  for (let py = 1; py < size - 1; py++) {
    for (let px = 1; px < size - 1; px++) {
      const fx = (px + 0.5) / inv - 0.5, fz = (py + 0.5) / inv - 0.5;
      const h = bilinear(H, fx, fz);
      if (h < WATER_LEVEL + 0.5) continue;
      const hx = bilinear(H, fx + 0.8, fz), hz = bilinear(H, fx, fz + 0.8);
      const c0 = Math.floor(h / step), cx = Math.floor(hx / step), cz = Math.floor(hz / step);
      if (c0 !== cx || c0 !== cz) {
        const p = (py * size + px) * 4;
        const major = c0 % 5 === 0;
        const a = major ? 0.36 : 0.19;
        d[p] = lerp(d[p], 20, a); d[p + 1] = lerp(d[p + 1], 26, a); d[p + 2] = lerp(d[p + 2], 22, a);
      }
    }
  }
  g.putImageData(img, 0, 0);
  // сетка 2 км
  g.strokeStyle = 'rgba(240,238,220,0.16)'; g.lineWidth = 1;
  for (let k = 0; k <= 6; k++) {
    const p = k / 6 * size;
    g.beginPath(); g.moveTo(p, 0); g.lineTo(p, size); g.stroke();
    g.beginPath(); g.moveTo(0, p); g.lineTo(size, p); g.stroke();
  }
  // лёгкая рамка
  g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 2; g.strokeRect(1, 1, size - 2, size - 2);
  return c;
}

// ---------------------------------------------------------------------------
// Catmull-Rom для дорог и трасс
// ---------------------------------------------------------------------------
export function smoothSamples(pts, closed, step = 14) {
  // pts: [[x,z], ...] в метрах; возвращает сэмплы [x,z] с равномерным шагом
  const out = [];
  const n = pts.length;
  const get = (i) => {
    if (closed) return pts[((i % n) + n) % n];
    if (i < 0) return [pts[0][0] + (pts[0][0] - pts[1][0]), pts[0][1] + (pts[0][1] - pts[1][1])];
    if (i >= n) return [pts[n - 1][0] + (pts[n - 1][0] - pts[n - 2][0]), pts[n - 1][1] + (pts[n - 1][1] - pts[n - 2][1])];
    return pts[i];
  };
  const segs = closed ? n : n - 1;
  const dense = [];
  for (let s = 0; s < segs; s++) {
    const p0 = get(s - 1), p1 = get(s), p2 = get(s + 1), p3 = get(s + 2);
    for (let k = 0; k < 24; k++) {
      const t = k / 24, t2 = t * t, t3 = t2 * t;
      const x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
      const z = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
      dense.push([x, z]);
    }
  }
  // конец
  if (!closed) dense.push([pts[n - 1][0], pts[n - 1][1]]);
  else dense.push(dense[0]);
  // ресемплинг по длине
  let total = 0;
  for (let i = 1; i < dense.length; i++) total += Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]);
  const count = Math.max(2, Math.round(total / step));
  let acc = 0, next = 0, prev = dense[0];
  out.push(prev);
  const ds = total / count;
  next = ds;
  for (let i = 1; i < dense.length && out.length <= count; i++) {
    const cur = dense[i];
    let seg = Math.hypot(cur[0] - prev[0], cur[1] - prev[1]);
    while (acc + seg >= next && out.length <= count) {
      const t = (next - acc) / seg;
      out.push([lerp(prev[0], cur[0], t), lerp(prev[1], cur[1], t)]);
      next += ds;
    }
    acc += seg; prev = cur;
  }
  return out;
}

export function poiCameraHeight(poi) {
  return heightAt(poi.x, poi.z);
}
