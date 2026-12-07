import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const WORLD = 3400;
export const SEA_LEVEL = 0;
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
export const randInt = (a, b) => Math.floor(rand(a, b + 1));
export const pick = arr => arr[Math.floor(Math.random() * arr.length)];
export const dist2 = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);
export const TAU = Math.PI * 2;

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function hash2(x, y, seed = 0) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(seed | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
export function noise2(x, y, seed = 0) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, seed), b = hash2(xi + 1, yi, seed);
  const c = hash2(xi, yi + 1, seed), d = hash2(xi + 1, yi + 1, seed);
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}
export function fbm2(x, y, oct = 4, seed = 0) {
  let v = 0, amp = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { v += noise2(x * f, y * f, seed + i * 17) * amp; f *= 2.03; amp *= 0.5; }
  return v;
}

// ---------------------------------------------------------------- ISLANDS
export const ISLANDS = [
  { x: 0, z: 20, rx: 720, rz: 620, peak: 84, seed: 11, ridge: 1 },
  { x: 30, z: -350, rx: 430, rz: 330, peak: 44, seed: 12, ridge: .5 },
  { x: -880, z: 140, rx: 265, rz: 215, peak: 34, seed: 21 },
  { x: -60, z: -1080, rx: 340, rz: 285, peak: 58, seed: 31 },
  { x: 430, z: 820, rx: 195, rz: 165, peak: 17, seed: 41 },
  { x: 590, z: 760, rx: 105, rz: 90, peak: 10, seed: 42 },
  { x: 290, z: 930, rx: 85, rz: 75, peak: 8, seed: 43 },
  { x: 790, z: 210, rx: 120, rz: 95, peak: 15, seed: 51 },
  { x: -440, z: -760, rx: 85, rz: 70, peak: 9, seed: 61 },
];

export const CAPTURE_POINTS = [
  { id: 'A', key: 'airstrip', name: 'AIRSTRIP', x: 0, z: -430, r: 62, start: 'red', alt: 22, type: 'air' },
  { id: 'B', key: 'landing', name: 'LANDING', x: -880, z: 150, r: 55, start: 'blue', alt: 12, type: 'beach' },
  { id: 'C', key: 'harbor', name: 'HARBOR', x: 250, z: 430, r: 60, start: 'neutral', alt: 7, type: 'port' },
  { id: 'D', key: 'outpost', name: 'OUTPOST', x: 450, z: 70, r: 56, start: 'red', alt: 26, type: 'fort' },
  { id: 'E', key: 'reef', name: 'REEF', x: 430, z: 820, r: 58, start: 'neutral', alt: 6, type: 'reef' },
  { id: 'F', key: 'carrier', name: 'CARRIER', x: -1120, z: -220, r: 70, start: 'blue', alt: 13, type: 'carrier' },
];

export function baseById(id) { return CAPTURE_POINTS.find(b => b.id === id || b.key === id); }

// flattened areas: airfield, harbor apron, outpost, landing camp, reef post
const FLATS = [
  { x: 0, z: -430, rx: 245, rz: 105, y: 24, feather: .2 },
  { x: 250, z: 400, rx: 120, rz: 95, y: 7, feather: .25 },
  { x: 450, z: 70, rx: 105, rz: 92, y: 26, feather: .3 },
  { x: -880, z: 150, rx: 115, rz: 88, y: 11, feather: .3 },
  { x: 430, z: 820, rx: 74, rz: 60, y: 5, feather: .35 },
];

function flatWeight(x, z, f) {
  const dx = Math.abs(x - f.x) / f.rx, dz = Math.abs(z - f.z) / f.rz;
  const m = Math.max(dx, dz);
  return 1 - smoothstep(1 - f.feather, 1 + f.feather, m);
}

const heightCache = new Map();
export function terrainHeight(x, z) {
  const key = (x | 0) + ':' + (z | 0);
  const cached = heightCache.get(key);
  if (cached !== undefined) return cached;
  let h = -20;
  for (const isle of ISLANDS) {
    let dx = (x - isle.x) / isle.rx, dz = (z - isle.z) / isle.rz;
    let d = Math.sqrt(dx * dx + dz * dz);
    const ang = Math.atan2(dz, dx);
    d += 0.075 * Math.sin(ang * 3 + isle.seed) + 0.05 * Math.sin(ang * 7 + isle.seed * 2);
    const fall = clamp(1 - d, 0, 1);
    if (fall > 0) h += isle.peak * Math.pow(fall, 1.35);
  }
  if (h > -8) {
    const mask = smoothstep(-4, 14, h);
    const detail = (fbm2(x * 0.0075, z * 0.0075, 4, 7) - .48) * 22 + (fbm2(x * 0.024, z * 0.024, 3, 3) - .5) * 5;
    h += detail * mask;
    // ridge line on main island
    const ridge = Math.exp(-Math.pow((x - 40 + Math.sin(z * .008) * 120) / 95, 2)) * smoothstep(120, 420, Math.abs(z)) * 0;
    h += ridge;
  }
  for (const f of FLATS) {
    const w = flatWeight(x, z, f);
    if (w > 0) h = lerp(h, f.y, w);
  }
  // outer ocean floor
  heightCache.set(key, h);
  return h;
}
export function terrainNormal(x, z, out = new THREE.Vector3()) {
  const e = 2.5;
  const hl = terrainHeight(x - e, z), hr = terrainHeight(x + e, z);
  const hd = terrainHeight(x, z - e), hu = terrainHeight(x, z + e);
  return out.set(hl - hr, 2 * e, hd - hu).normalize();
}
export function waterDepth(x, z) { return -terrainHeight(x, z); }

export function landColor(h, slope, x, z) {
  const c = new THREE.Color();
  const n = fbm2(x * .045, z * .045, 2, 5);
  if (h < -2) c.setHex(0x3b4a44);
  else if (h < 1.4) c.setHex(0xbfae83);
  else if (h < 2.6) c.setHex(0xd6c79a);
  else if (h > 58) c.setHex(0x5c5a4b);
  else if (h > 42) c.setHex(0x565f42);
  else c.setHex(0x56683f);
  if (h > 3 && h < 45 && slope > .42) c.setHex(0x6b6a56);
  if (h > 20 && slope > .55) c.setHex(0x5d5c50);
  c.offsetHSL((n - .5) * .035, (n - .5) * .1, (n - .5) * .09);
  return c;
}

// ---------------------------------------------------------------- GEOMETRY BUILDER
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
export class PartBuilder {
  constructor() { this.geos = []; this.c = new THREE.Color(); }
  add(geo, color, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
    let g = geo.clone();
    _e.set(rot[0], rot[1], rot[2]); _q.setFromEuler(_e); _v.set(pos[0], pos[1], pos[2]); _s.set(scale[0], scale[1], scale[2]);
    _m.compose(_v, _q, _s); g.applyMatrix4(_m);
    if (g.index) { const flat = g.toNonIndexed(); g.dispose(); g = flat; }
    const n = g.attributes.position.count;
    this.c.set(color);
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { col[i * 3] = this.c.r; col[i * 3 + 1] = this.c.g; col[i * 3 + 2] = this.c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    if (!g.attributes.uv) {
      const uv = new Float32Array(n * 2); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    }
    this.geos.push(g); return this;
  }
  box(w, h, d, color, pos, rot, scale = [1, 1, 1]) { return this.add(new THREE.BoxGeometry(w, h, d), color, pos, rot, scale); }
  cyl(rt, rb, h, seg, color, pos, rot) { return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), color, pos, rot); }
  sphere(r, color, pos, seg = 8, scale = [1, 1, 1]) { return this.add(new THREE.SphereGeometry(r, seg, Math.max(4, seg >> 1)), color, pos, [0, 0, 0], scale); }
  cone(r, h, seg, color, pos, rot) { return this.add(new THREE.ConeGeometry(r, h, seg), color, pos, rot); }
  torus(r, tube, color, pos, rot) { return this.add(new THREE.TorusGeometry(r, tube, 5, 10), color, pos, rot); }
  merge() {
    if (!this.geos.length) return null;
    const g = mergeGeometries(this.geos, false);
    this.geos.forEach(x => x.dispose());
    this.geos = [];
    g.computeBoundingSphere();
    return g;
  }
  mesh(material, castShadow = true, receiveShadow = true) {
    const g = this.merge();
    if (!g) return null;
    const m = new THREE.Mesh(g, material);
    m.castShadow = castShadow; m.receiveShadow = receiveShadow;
    return m;
  }
}

export function vertexMat(opts = {}) {
  return new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .72, metalness: .18, ...opts });
}
export function glassMat(opts = {}) {
  return new THREE.MeshStandardMaterial({ color: 0x152833, roughness: .12, metalness: .85, transparent: true, opacity: .62, ...opts });
}

// tapered box (still a box topology, but hull-like silhouette)
export function taperBox(w, h, d, taperTopX = 1, taperTopZ = 1, shiftFront = 0, bevel = 0) {
  const g = new THREE.BoxGeometry(w, h, d, 2, 2, 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const ty = (y + h / 2) / h;
    x *= lerp(1, taperTopX, ty);
    z *= lerp(1, taperTopZ, ty);
    if (z < 0) x += shiftFront * ty;
    if (bevel > 0) {
      const bx = clamp(1 - Math.abs(x) / (w / 2), 0, 1);
      const bz = clamp(1 - Math.abs(z) / (d / 2), 0, 1);
      y += (bx * bz) * bevel;
    }
    p.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals();
  return g;
}

export function makeCanvasTexture(w, h, fn, repeat = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  fn(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat);
  t.anisotropy = 4;
  return t;
}

export function labelTexture(text, color = '#7fd0ff', bg = 'rgba(4,12,16,.7)') {
  const c = document.createElement('canvas'); c.width = 256; c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 256, 64);
  ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.strokeRect(3, 3, 250, 58);
  ctx.font = '600 30px "Arial Narrow", Arial, sans-serif';
  ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 34);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function detectDevice(renderer) {
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const touch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
  const mobile = isAndroid || isIOS || (coarse && touch) || /Mobile|Tablet/i.test(ua);
  let gpu = 'Unknown GPU';
  try {
    const gl = renderer.getContext();
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) gpu = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || gpu;
  } catch { }
  const weak = /Mali-4|Mali-T|Adreno 3|Adreno 4|PowerVR|SwiftShader|llvmpipe|Software/i.test(gpu);
  let preset = mobile ? (weak ? 'low' : 'medium') : (weak ? 'low' : 'high');
  if (navigator.hardwareConcurrency >= 8 && !mobile && !weak) preset = 'high';
  if (navigator.hardwareConcurrency <= 4 && mobile) preset = 'low';
  if (renderer.capabilities && renderer.capabilities.maxTextureSize <= 4096 && mobile) preset = 'low';
  let platform = 'DESKTOP / PC';
  if (isAndroid) platform = 'ANDROID MOBILE';
  else if (isIOS) platform = 'APPLE MOBILE';
  else if (mobile) platform = 'MOBILE BROWSER';
  return { mobile, touch, isAndroid, isIOS, coarse, gpu, preset, platform, cores: navigator.hardwareConcurrency || 4, ram: navigator.deviceMemory || '—', dpr: window.devicePixelRatio, ua };
}

export function formatTime(sec) {
  sec = Math.max(0, sec | 0);
  return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
}
