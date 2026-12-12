import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const WORLD = 9000;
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
// Four distinct landmasses: one large central island (city, airstrip and
// ridge) plus three separate outlying islands. The ellipses are deliberately
// spaced so deep-water channels remain between every pair; there are no
// land bridges or fused lobes.
export const ISLANDS = [
  // central crown island
  { x: 0,     z: 0,     rx: 1350, rz: 980,  peak: 54, seed: 11, ridge: 1 },
  // north-west industrial island
  { x: -2150, z: -950,  rx: 820,  rz: 720,  peak: 36, seed: 21, ridge: .4 },
  // north-east military island
  { x: 2150,  z: -900,  rx: 850,  rz: 740,  peak: 38, seed: 31, ridge: .3 },
  // southern resort / harbour island
  { x: 450,   z: 2050,  rx: 1450, rz: 760,  peak: 34, seed: 41, ridge: .2 },
];

export const CAPTURE_POINTS = [
  // central island
  { id: 'A', key: 'airstrip', name: 'AIRSTRIP', x: -800, z: -250, r: 62, start: 'red', alt: 9, type: 'air' },
  { id: 'G', key: 'city', name: 'CITY', x: 200, z: 100, r: 110, start: 'neutral', alt: 35, type: 'city' },
  { id: 'I', key: 'ridge', name: 'RIDGE', x: -300, z: -600, r: 62, start: 'neutral', alt: 11, type: 'fort' },
  // north-west island
  { id: 'B', key: 'landing', name: 'LANDING', x: -2500, z: -1050, r: 58, start: 'blue', alt: 15, type: 'beach' },
  { id: 'H', key: 'industry', name: 'INDUSTRY', x: -2150, z: -700, r: 66, start: 'red', alt: 16, type: 'industry' },
  { id: 'L', key: 'quarry', name: 'QUARRY', x: -1950, z: -1200, r: 68, start: 'red', alt: 19, type: 'industry' },
  // north-east island
  { id: 'D', key: 'outpost', name: 'OUTPOST', x: 2150, z: -750, r: 56, start: 'red', alt: 32, type: 'fort' },
  { id: 'E', key: 'reef', name: 'REEF', x: 1850, z: -1250, r: 58, start: 'neutral', alt: 10, type: 'reef' },
  { id: 'J', key: 'docks', name: 'DOCKS', x: 2250, z: -1050, r: 66, start: 'blue', alt: 26, type: 'port' },
  // southern island
  { id: 'C', key: 'harbor', name: 'HARBOR', x: -100, z: 1750, r: 60, start: 'neutral', alt: 8, type: 'port' },
  { id: 'K', key: 'resort', name: 'RESORT', x: 1250, z: 2200, r: 70, start: 'neutral', alt: 10, type: 'city' },
  { id: 'M', key: 'station', name: 'STATION', x: 600, z: 2000, r: 68, start: 'neutral', alt: 23, type: 'city' },
  // amphibious assault group, far south of the island chain
  { id: 'F', key: 'carrier', name: 'CARRIER', x: 0, z: 3850, r: 42, start: 'blue', alt: 26, type: 'carrier' },
];

export function baseById(id) { return CAPTURE_POINTS.find(b => b.id === id || b.key === id); }

// Flattened building platforms. Level town squares so structures and spawns
// sit flush with the ground instead of hanging off a hillside. Heights track
// the natural island relief so bases sit on the terrain instead of on raised
// rectangular pads.
const FLATS = [
  { x: -800, z: -250, rx: 260, rz: 120, y: 9, feather: .2 },    // airstrip
  { x: -2500, z: -1050, rx: 120, rz: 92, y: 15, feather: .3 },  // landing beach
  { x: -100, z: 1750, rx: 120, rz: 96, y: 8, feather: .28 },    // harbor
  { x: 2150, z: -750, rx: 110, rz: 96, y: 32, feather: .3 },    // outpost
  { x: 1850, z: -1250, rx: 86, rz: 68, y: 10, feather: .35 },   // reef post
  { x: 200, z: 100, rx: 175, rz: 180, y: 35, feather: .24 },    // city (large)
  { x: -2150, z: -700, rx: 118, rz: 100, y: 16, feather: .3 },  // industry
  { x: -300, z: -600, rx: 108, rz: 96, y: 11, feather: .32 },   // ridge fort
  { x: 2250, z: -1050, rx: 116, rz: 100, y: 26, feather: .3 },  // docks
  { x: 1250, z: 2200, rx: 120, rz: 100, y: 10, feather: .3 },   // resort
  { x: -1950, z: -1200, rx: 116, rz: 100, y: 19, feather: .3 }, // quarry
  { x: 600, z: 2000, rx: 116, rz: 98, y: 23, feather: .3 },     // station
];

function flatWeight(x, z, f) {
  const dx = Math.abs(x - f.x) / f.rx, dz = Math.abs(z - f.z) / f.rz;
  const m = Math.max(dx, dz);
  return 1 - smoothstep(1 - f.feather, 1 + f.feather, m);
}

const heightCache = new Map();
// Coarse numeric key: avoids allocating a string on every terrain probe.
// Bots, LOS checks and bullet impacts all hammer this function every frame.
const HEIGHT_KEY_OFF = 10000, HEIGHT_KEY_STRIDE = 20000, HEIGHT_CACHE_MAX = 500000;
export function terrainHeight(x, z) {
  const key = ((x | 0) + HEIGHT_KEY_OFF) * HEIGHT_KEY_STRIDE + ((z | 0) + HEIGHT_KEY_OFF);
  const cached = heightCache.get(key);
  if (cached !== undefined) return cached;
  let h = -20;
  for (const isle of ISLANDS) {
    let dx = (x - isle.x) / isle.rx, dz = (z - isle.z) / isle.rz;
    let d = Math.sqrt(dx * dx + dz * dz);
    const ang = Math.atan2(dz, dx);
    d += 0.075 * Math.sin(ang * 3 + isle.seed) + 0.05 * Math.sin(ang * 7 + isle.seed * 2);
    const fall = clamp(1 - d, 0, 1);
    if (fall > 0) {
      // A narrow coastal shelf lifts the sea floor to the shoreline, then the
      // dome rises to the island peak. Without the shelf the steep exponent
      // shrank every island to a small blob in the middle of its footprint.
      h += 20 * smoothstep(0.02, 0.24, fall) + isle.peak * Math.pow(fall, 1.6);
    }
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
  if (heightCache.size > HEIGHT_CACHE_MAX) heightCache.clear();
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
  const macro = fbm2(x * .006 + 13.7, z * .006 - 4.2, 3, 4);
  const strata = fbm2(x * .017 - 6.1, z * .052 + 2.7, 3, 13);
  if (h < -2) c.setHex(0x35514c);
  else if (h < 1.4) c.setHex(0xc4b389);
  else if (h < 2.6) c.setHex(0xd9cb9f);
  else if (h > 60) c.setHex(0x7b7466);
  else if (h > 46) c.setHex(0x6d6757);
  else {
    // Dry, rocky island interior: olive scrub broken by exposed stone benches.
    c.setHex(0x5d6641);
    if (macro > .58) c.lerp(new THREE.Color(0x737a4c), .5);
    else if (macro < .4) c.lerp(new THREE.Color(0x4b5734), .55);
    if (macro > .7 && n > .45) c.lerp(new THREE.Color(0x8d8161), .45);
    // Layered rock shelves show through the grass on the island spine.
    if (strata > .63) c.lerp(new THREE.Color(0x776f5e), .55);
    if (strata > .76) c.lerp(new THREE.Color(0x8c8270), .35);
  }
  // Steep faces are bare, fractured stone rather than green hillside.
  if (h > 2.5) {
    const rock = smoothstep(.28, .78, slope);
    if (rock > 0) {
      const tone = strata > .58 ? 0x877d68 : strata < .38 ? 0x5b574c : 0x716a59;
      c.lerp(new THREE.Color(tone), rock * .88);
    }
    if (slope > .62) c.lerp(new THREE.Color(0x847b67), .25);
  }
  c.offsetHSL((n - .5) * .04, (n - .5) * .1, (n - .5) * .1);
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
  return new THREE.MeshStandardMaterial({
    color: 0x2d5063, roughness: .18, metalness: .55, transparent: true, opacity: .58,
    emissive: 0x0b1d26, emissiveIntensity: .8, ...opts
  });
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
