// Deterministic procedural terrain shared by rendering, physics and the minimap.
export const MAP_SIZE = 6000;
export const PLAY_RADIUS = 2550;
export const WATER_LEVEL = -3;
export const BASE = { x: 0, z: 0 };

export const CAPS = [
  { id: 'A', x: -1500, z: -520, name: 'ХРЕБЕТ' },
  { id: 'B', x: 1150, z: -1450, name: 'ЗАВОД' },
  { id: 'C', x: 180, z: 1650, name: 'ДОЛИНА' },
];

const LAKE = { x: 1380, z: 780, r: 400 };
const SEED = 20260419;

const fract = (x) => x - Math.floor(x);

function hash2(x, y) {
  return fract(Math.sin(x * 127.1 + y * 311.7 + SEED * 0.017) * 43758.5453123);
}

const smooth = (t) => t * t * (3 - 2 * t);

export function valueNoise(x, y) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = smooth(xf);
  const v = smooth(yf);
  const a = hash2(xi, yi);
  const b = hash2(xi + 1, yi);
  const c = hash2(xi, yi + 1);
  const d = hash2(xi + 1, yi + 1);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

export function fbm(x, y, octaves = 4) {
  let amp = 0.5;
  let freq = 1;
  let sum = 0;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise(x * freq, y * freq);
    norm += amp;
    amp *= 0.5;
    freq *= 2.03;
  }
  return sum / norm;
}

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

function rawHeight(x, z) {
  const d = Math.hypot(x, z);
  let h = (fbm(x * 0.0019 + 7, z * 0.0019 - 3, 4) - 0.5) * 96;
  h += (fbm(x * 0.0075 + 2, z * 0.0075 + 8, 3) - 0.5) * 18;
  h += (fbm(x * 0.022 + 1, z * 0.022 + 4, 2) - 0.5) * 3.5;

  // Mountain ring that frames the battlefield.
  const rim = smoothstep(1720, 2950, d);
  if (rim > 0) {
    const ridge = fbm(x * 0.0016 + 11, z * 0.0016 + 3, 4);
    const ridged = 1 - Math.abs(ridge * 2 - 1);
    h += rim * (150 + 300 * ridged * ridged);
  }

  // Carve the lake basin.
  const dl = Math.hypot(x - LAKE.x, z - LAKE.z) / LAKE.r;
  if (dl < 1.4) h = lerp(h, -18, 1 - smoothstep(0.45, 1.4, dl));

  return h;
}

const CAP_PADS = CAPS.map((c) => ({
  ...c,
  h: rawHeight(c.x, c.z),
  r: 78,
  blend: 150,
}));

// Flattened airfield ellipse.
const BASE_TARGET = 3.2;

function flattenBase(x, z, h) {
  const nx = Math.abs(x) / 640;
  const nz = Math.abs(z) / 480;
  const d = Math.max(nx, nz);
  const t = 1 - smoothstep(0.72, 1.25, d);
  return lerp(h, BASE_TARGET, t * t * (3 - 2 * t));
}

export function heightAt(x, z) {
  let h = rawHeight(x, z);
  h = flattenBase(x, z, h);
  for (let i = 0; i < CAP_PADS.length; i++) {
    const p = CAP_PADS[i];
    const dist = Math.hypot(x - p.x, z - p.z);
    if (dist < p.blend) {
      const t = 1 - smoothstep(p.r, p.blend, dist);
      h = lerp(h, p.h, t * t * (3 - 2 * t));
    }
  }
  return h;
}

export function slopeAt(x, z, e = 8) {
  const hx = heightAt(x + e, z) - heightAt(x - e, z);
  const hz = heightAt(x, z + e) - heightAt(x, z - e);
  return Math.hypot(hx, hz) / (2 * e);
}

export function inLake(x, z) {
  return Math.hypot(x - LAKE.x, z - LAKE.z) < LAKE.r * 0.92;
}

export function isInsideMap(x, z) {
  return Math.hypot(x, z) < PLAY_RADIUS;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function terrainNormal(x, z, e = 6) {
  const hL = heightAt(x - e, z);
  const hR = heightAt(x + e, z);
  const hD = heightAt(x, z - e);
  const hU = heightAt(x, z + e);
  const n = { x: hL - hR, y: 2 * e, z: hD - hU };
  const len = Math.hypot(n.x, n.y, n.z) || 1;
  return { x: n.x / len, y: n.y / len, z: n.z / len };
}

export const LAKE_INFO = LAKE;
