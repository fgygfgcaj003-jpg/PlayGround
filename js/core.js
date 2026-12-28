import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
export { THREE };

export const $ = s => document.querySelector(s);
export const clamp = THREE.MathUtils.clamp;
export const lerp = THREE.MathUtils.lerp;
export const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
export const pick = arr => arr[(Math.random() * arr.length) | 0];

/* ---------------------------------------------------------------- save / economy */
const SAVE_KEY = 'granit_fpv_v2';
const defaults = { credits: 450, levels: { battery: 0, motors: 0, blast: 0, kit: 0 }, kitCount: 5, sound: true };
let loaded = {};
try { loaded = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}') || {}; } catch (e) { loaded = {}; }
export const save = {
  ...defaults, ...loaded,
  levels: { ...defaults.levels, ...(loaded.levels || {}) },
};
export function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* ignore */ } }
export function droneSpec() {
  const L = save.levels;
  return {
    accel: 23.5 * (1 + 0.10 * L.motors),
    rates: 1 + 0.08 * L.motors,
    battSec: 55 * (1 + 0.25 * L.battery),
    mah: 1500 + 500 * L.battery,
    blast: 4.6 + 1.1 * L.blast,
    maxDrones: 5 + L.kit,
  };
}
save.kitCount = clamp(Math.round(save.kitCount || 5), 1, droneSpec().maxDrones);

export const UPGRADES = [
  { id: 'battery', name: 'АКБ 6S', tag: 'ПИТАНИЕ', desc: 'Ёмкость и время полёта. Напряжение всё так же проседает под нагрузкой.', costs: [350, 700, 1100], stat: l => `${1500 + 500 * l} мАч · ~${Math.round(55 * (1 + 0.25 * l))} с` },
  { id: 'motors', name: 'МОТОРЫ 2207', tag: 'СИЛОВАЯ', desc: 'Тяга и скорость отклика. Дрон резче набирает высоту и злее в вираже.', costs: [400, 800, 1300], stat: l => `тяга ×${(1 + 0.10 * l).toFixed(2)} · отклик +${l * 8}%` },
  { id: 'blast', name: 'БОЕВАЯ ЧАСТЬ', tag: 'БЧ', desc: 'Больше осколков и фугасного действия. Задевает соседние машины и цистерны.', costs: [450, 900, 1400], stat: l => `радиус ${(4.6 + 1.1 * l).toFixed(1)} м` },
  { id: 'kit', name: 'КОМПЛЕКТ ДРОНОВ', tag: 'СНАБЖЕНИЕ', desc: 'Сколько FPV можно взять в рейд. Каждый дрон — одна попытка.', costs: [600, 1200, 1800], stat: l => `${5 + l} шт. в рейде` },
];

/* ---------------------------------------------------------------- renderer / scene */
export const canvas = $('#world');
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

export const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9aa093);
scene.fog = new THREE.FogExp2(0x9ea497, 0.0021);
export const camera = new THREE.PerspectiveCamera(64, 1, 0.08, 900);
camera.position.set(10, 3.6, 104);
scene.add(camera);

export const view = { renderer, scene, camera };
export const fxState = { shake: 0 };
export const resizeHooks = [];
export function resizeView() {
  const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  for (const pool of [firePool, smokePool]) if (pool) pool.mat.uniforms.uScale.value = renderer.domElement.height * 0.56;
  for (const fn of resizeHooks) fn(w, h);
}
window.addEventListener('resize', resizeView);

/* ---------------------------------------------------------------- canvas textures + materials */
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); draw(x, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const skyTex = canvasTex(8, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#2b3540'); g.addColorStop(0.34, '#56646b'); g.addColorStop(0.5, '#8d968f');
  g.addColorStop(0.58, '#c6ad90'); g.addColorStop(0.66, '#a08569'); g.addColorStop(0.82, '#5a5146'); g.addColorStop(1, '#39352f');
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
skyTex.magFilter = THREE.LinearFilter;
const sky = new THREE.Mesh(new THREE.SphereGeometry(620, 28, 18), new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false }));
scene.add(sky);

const glowTex = canvasTex(128, 128, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, 'rgba(255,244,214,1)'); g.addColorStop(0.22, 'rgba(255,214,156,.85)');
  g.addColorStop(0.55, 'rgba(255,170,100,.25)'); g.addColorStop(1, 'rgba(255,150,80,0)');
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
const sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffe0b4, transparent: true, opacity: 0.92, depthWrite: false, depthTest: false, fog: false, blending: THREE.AdditiveBlending }));
sunSprite.position.set(-260, 150, -430); sunSprite.scale.set(170, 170, 1); scene.add(sunSprite);

scene.add(new THREE.HemisphereLight(0xc3ccd0, 0x4c4438, 1.4));
const sun = new THREE.DirectionalLight(0xffd6ad, 2.0); sun.position.set(-80, 110, 50); scene.add(sun);
const fill = new THREE.DirectionalLight(0x9fb2c4, 0.5); fill.position.set(60, 40, -120); scene.add(fill);

export const netTex = canvasTex(128, 128, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  c.strokeStyle = 'rgba(30,35,26,.95)'; c.lineWidth = 3;
  for (let i = 0; i <= w; i += 16) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); }
  c.strokeStyle = 'rgba(88,98,72,.95)'; c.lineWidth = 5;
  for (let i = -h; i < w + h; i += 64) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.stroke(); }
});
netTex.wrapS = netTex.wrapT = THREE.RepeatWrapping; netTex.repeat.set(2, 2);
export const netMat = new THREE.MeshLambertMaterial({ map: netTex, transparent: true, alphaTest: 0.12, side: THREE.DoubleSide, depthWrite: false });

const stripeTex = canvasTex(128, 32, (c, w, h) => {
  c.fillStyle = '#c79a24'; c.fillRect(0, 0, w, h); c.fillStyle = '#181816';
  for (let i = -h; i < w + h; i += 26) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.lineTo(i + h + 10, h); c.lineTo(i + 10, 0); c.fill(); }
});
stripeTex.wrapS = stripeTex.wrapT = THREE.RepeatWrapping; stripeTex.repeat.set(5, 1);
export const hazardMat = new THREE.MeshLambertMaterial({ map: stripeTex });

export const lam = (color, extra = {}) => new THREE.MeshLambertMaterial({ color, ...extra });
export const basic = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, ...extra });

export const M = {
  dirt: lam(0x5d5543), dirt2: lam(0x6c6350), mud: lam(0x3f3a31), road: lam(0x45463f), roadEdge: lam(0x6b6350),
  concrete: lam(0x8c897d), concreteDark: lam(0x5f5d55), brick: lam(0x7a6151), brickDark: lam(0x5b493e), plaster: lam(0x9a9486),
  charred: lam(0x1d1b18), burnt: lam(0x2b2825), rust: lam(0x6a4a33), rustDark: lam(0x493527),
  olive: lam(0x4d543c), oliveDark: lam(0x333a2b), khaki: lam(0x8a7d5b), tan: lam(0x9b8865), sand: lam(0xa89976),
  metal: lam(0x4a4f49), metalDark: lam(0x2a2d2a), glass: lam(0x1c262a, { emissive: 0x0b1215 }), tire: lam(0x181818),
  wood: lam(0x6a5339), woodDark: lam(0x483829), green: lam(0x3f4e37), green2: lam(0x506047), leaf: lam(0x3c4a37),
  skin: lam(0xb08a6a), white: lam(0xd9d7c9), red: lam(0xa43825), yellow: lam(0xc9a02a), blue: lam(0x3c5c7a),
};
export const BOX = new THREE.BoxGeometry(1, 1, 1);
export function box(parent, material, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(BOX, material); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.rotation.set(rx, ry, rz); parent.add(m); return m;
}
const cylCache = new Map();
export function cyl(parent, material, x, y, z, rt, rb, h, seg = 10, rx = 0, ry = 0, rz = 0) {
  const key = `${rt}|${rb}|${h}|${seg}`; let g = cylCache.get(key);
  if (!g) { g = new THREE.CylinderGeometry(rt, rb, h, seg); cylCache.set(key, g); }
  const m = new THREE.Mesh(g, material); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); parent.add(m); return m;
}
export function grp(parent, x = 0, y = 0, z = 0) { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; }

/* ---------------------------------------------------------------- static mesh batching
   Collapses all plain Lambert meshes under `root` into one mesh per material signature.
   Subtrees flagged `userData.dynamic = true` (turrets, hatches, doors, limbs, cages) are
   kept separate and batched within their own local scope. */
function _matKey(m) {
  return [m.color ? m.color.getHexString() : '', m.map ? m.map.uuid : '', m.transparent ? 1 : 0, m.opacity, m.alphaTest,
    m.side, m.depthWrite ? 1 : 0, m.blending, m.emissive ? m.emissive.getHexString() : '', m.emissiveIntensity || 0].join('|');
}
function _mergeScope(group) {
  group.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(group.matrixWorld).invert();
  const buckets = new Map(), collected = [];
  const walk = node => {
    for (const ch of node.children.slice()) {
      if (ch.userData.dynamic) { _mergeScope(ch); continue; }
      if (ch.isMesh && !ch.isInstancedMesh && ch.material && ch.material.isMeshLambertMaterial &&
        !Array.isArray(ch.material) && !ch.material.vertexColors && ch.geometry && ch.geometry.attributes.position) {
        const key = _matKey(ch.material);
        let b = buckets.get(key);
        if (!b) { b = { mat: ch.material, pos: [], nor: [], uv: [] }; buckets.set(key, b); }
        const g = ch.geometry.index ? ch.geometry.toNonIndexed() : ch.geometry.clone();
        g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, ch.matrixWorld));
        const p = g.attributes.position.array, n = g.attributes.normal ? g.attributes.normal.array : null;
        const u = g.attributes.uv ? g.attributes.uv.array : null, vc = g.attributes.position.count;
        for (let i = 0; i < p.length; i++) b.pos.push(p[i]);
        for (let i = 0; i < p.length; i++) b.nor.push(n ? n[i] : 0);
        for (let i = 0; i < vc * 2; i++) b.uv.push(u ? u[i] : 0);
        g.dispose();
        collected.push(ch);
        continue;
      }
      if (ch.isMesh || ch.isPoints || ch.isLine || ch.isSprite) continue;
      walk(ch);
    }
  };
  walk(group);
  if (!collected.length) return;
  for (const ch of collected) if (ch.parent) ch.parent.remove(ch);
  for (const b of buckets.values()) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(b.nor, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
    group.add(new THREE.Mesh(geo, b.mat));
  }
}
export function mergeStatic(root) { _mergeScope(root); return root; }

/* ---------------------------------------------------------------- particle pools */
const puffTex = canvasTex(64, 64, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,.62)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
class ParticlePool {
  constructor(max, blending, order) {
    this.max = max; this.i = 0;
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3);
    this.size = new Float32Array(max); this.alpha = new Float32Array(max);
    this.p = Array.from({ length: max }, () => ({ life: 0, max: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s0: 1, s1: 1, c0: [1, 1, 1], c1: [1, 1, 1], a: 1, drag: 0, buoy: 0 }));
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1));
    this.geo = g;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: puffTex }, uScale: { value: 600 } },
      vertexShader: `attribute vec3 aColor; attribute float aSize; attribute float aAlpha; varying vec3 vC; varying float vA; uniform float uScale;
        void main(){ vC=aColor; vA=aAlpha; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=min(280.0, aSize*uScale/max(0.6,-mv.z)); }`,
      fragmentShader: `uniform sampler2D map; varying vec3 vC; varying float vA;
        void main(){ vec4 t=texture2D(map, gl_PointCoord); float a=t.a*vA; if(a<0.012) discard; gl_FragColor=vec4(vC,a); }`,
      transparent: true, depthWrite: false, blending,
    });
    this.points = new THREE.Points(g, this.mat); this.points.frustumCulled = false; this.points.renderOrder = order;
    scene.add(this.points);
  }
  spawn(x, y, z, vx, vy, vz, life, s0, s1, c0, c1, a = 1, drag = 0, buoy = 0) {
    const p = this.p[this.i]; this.i = (this.i + 1) % this.max;
    p.life = p.max = life; p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz;
    p.s0 = s0; p.s1 = s1; p.c0 = c0; p.c1 = c1; p.a = a; p.drag = drag; p.buoy = buoy;
  }
  update(dt) {
    const { p, pos, col, size, alpha } = this;
    for (let i = 0; i < this.max; i++) {
      const q = p[i];
      if (q.life <= 0) { alpha[i] = 0; continue; }
      q.life -= dt; const k = clamp(1 - q.life / q.max, 0, 1);
      q.vy += q.buoy * dt;
      if (q.drag) { const f = Math.exp(-q.drag * dt); q.vx *= f; q.vy *= f; q.vz *= f; }
      q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt;
      const j = i * 3; pos[j] = q.x; pos[j + 1] = q.y; pos[j + 2] = q.z;
      size[i] = q.s0 + (q.s1 - q.s0) * k;
      col[j] = q.c0[0] + (q.c1[0] - q.c0[0]) * k; col[j + 1] = q.c0[1] + (q.c1[1] - q.c0[1]) * k; col[j + 2] = q.c0[2] + (q.c1[2] - q.c0[2]) * k;
      alpha[i] = q.life > 0 ? q.a * Math.min(1, k / 0.1) * Math.min(1, (1 - k) / 0.32) : 0;
    }
    const at = this.geo.attributes;
    at.position.needsUpdate = at.aColor.needsUpdate = at.aSize.needsUpdate = at.aAlpha.needsUpdate = true;
  }
}
export const firePool = new ParticlePool(700, THREE.AdditiveBlending, 7);
export const smokePool = new ParticlePool(1000, THREE.NormalBlending, 6);
const SMOKE_DARK = [0.085, 0.08, 0.075], SMOKE_LIGHT = [0.37, 0.35, 0.32];
const FIRE_A = [1.0, 0.78, 0.32], FIRE_B = [0.85, 0.16, 0.02];

/* ---------------------------------------------------------------- emitters */
const emitters = [];
export function addEmitter(o) {
  const e = { x: 0, y: 0, z: 0, type: 'smoke', rate: 6, size: 1, spread: 0.6, rise: 1.8, life: 4, acc: Math.random(), t: 0, ...o };
  emitters.push(e); return e;
}
export function removeEmitter(e) { const i = emitters.indexOf(e); if (i >= 0) emitters.splice(i, 1); }
export function updateEmitters(dt) {
  for (const e of emitters) {
    e.t += dt; e.acc += e.rate * dt;
    let guard = 0;
    while (e.acc >= 1 && guard++ < 12) {
      e.acc -= 1;
      const px = e.x + rand(-1, 1) * e.spread, pz = e.z + rand(-1, 1) * e.spread, py = e.y + rand(0, 0.4) * e.spread;
      if (e.type === 'fire') {
        firePool.spawn(px, py, pz, rand(-0.5, 0.5), e.rise * rand(0.65, 1.35), rand(-0.5, 0.5), rand(0.45, 0.85), 0.7 * e.size, 1.9 * e.size, FIRE_A, FIRE_B, 0.8, 0.6, 2.4);
        if (Math.random() < 0.3) smokePool.spawn(px, py + 0.5, pz, rand(-0.3, 0.4), e.rise * rand(0.8, 1.2), rand(-0.3, 0.3), rand(2.4, 4), 0.7 * e.size, 3.2 * e.size, SMOKE_DARK, SMOKE_LIGHT, 0.5, 0.12, 0.22);
      } else if (e.type === 'bigsmoke') {
        smokePool.spawn(px, py, pz, rand(-0.4, 0.65), e.rise * rand(0.7, 1.25), rand(-0.35, 0.35), rand(5.5, 9), 2.2 * e.size, 9.5 * e.size, [0.07, 0.068, 0.065], [0.43, 0.41, 0.38], 0.62, 0.1, 0.28);
      } else {
        smokePool.spawn(px, py, pz, rand(-0.45, 0.55), e.rise * rand(0.6, 1.3), rand(-0.4, 0.4), e.life * rand(0.75, 1.25), 0.8 * e.size, 3.9 * e.size, SMOKE_DARK, SMOKE_LIGHT, 0.55, 0.12, 0.22);
      }
    }
  }
}

/* ---------------------------------------------------------------- transient effects (flash, ring) */
const flashes = [], rings = [];
const ringGeo = new THREE.RingGeometry(0.72, 1, 28);
export function flashFx(pos, color = 0xffd08a, scale = 3, life = 0.22) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.position.copy(pos); s.scale.setScalar(scale * 2); scene.add(s);
  flashes.push({ s, life, max: life, scale });
}
export function ringFx(pos, color = 0xffd7a0, scale = 4, life = 0.5) {
  const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
  m.position.copy(pos); m.rotation.x = -Math.PI / 2; m.scale.setScalar(0.5); scene.add(m);
  rings.push({ m, life, max: life, scale });
}
export function explosionFx(pos, scale = 1, huge = false) {
  const p = pos;
  fxState.shake = Math.min(1.4, fxState.shake + (huge ? 0.9 : 0.38));
  flashFx(p, 0xffcf8a, (huge ? 9 : 4.2) * scale, huge ? 0.34 : 0.2);
  ringFx(p, 0xffd3a0, (huge ? 13 : 6) * scale, huge ? 0.65 : 0.42);
  const nFire = Math.round((huge ? 55 : 22) * Math.min(2, scale + 0.3));
  for (let i = 0; i < nFire; i++) {
    const a = Math.random() * Math.PI * 2, sp = rand(2, 9) * scale * (huge ? 1.5 : 1);
    firePool.spawn(p.x + rand(-0.4, 0.4), p.y + rand(0, 0.5), p.z + rand(-0.4, 0.4), Math.cos(a) * sp, rand(1.5, 8.5) * scale, Math.sin(a) * sp, rand(0.4, 1.0), 1.1 * scale, 3.2 * scale, FIRE_A, FIRE_B, 0.85, 1.4, 1.2);
  }
  for (let i = 0; i < Math.round((huge ? 38 : 15) * scale); i++) {
    const a = Math.random() * Math.PI * 2, sp = rand(0.5, 3.2);
    smokePool.spawn(p.x + rand(-0.5, 0.5), p.y + rand(0, 1), p.z + rand(-0.5, 0.5), Math.cos(a) * sp, rand(1.2, 4.2) * scale, Math.sin(a) * sp, rand(2.6, 6.5), 1.3 * scale, (huge ? 9 : 5) * scale, [0.06, 0.055, 0.05], [0.35, 0.33, 0.3], 0.68, 0.5, 0.42);
  }
  for (let i = 0; i < Math.round(14 * scale); i++) {
    const a = Math.random() * Math.PI * 2, sp = rand(3, 9);
    smokePool.spawn(p.x, p.y + 0.2, p.z, Math.cos(a) * sp, rand(2, 6), Math.sin(a) * sp, rand(1.0, 1.8), 0.25, 0.6, [0.25, 0.2, 0.14], [0.2, 0.17, 0.13], 0.9, 0.8, -9);
  }
  for (let i = 0; i < 12; i++) {
    const a = Math.random() * Math.PI * 2, sp = rand(8, 20) * scale;
    firePool.spawn(p.x, p.y + 0.2, p.z, Math.cos(a) * sp, rand(2, 11), Math.sin(a) * sp, rand(0.35, 0.7), 0.22, 0.08, [1, 0.92, 0.6], [1, 0.4, 0.1], 1, 0.9, 0);
  }
}

/* ---------------------------------------------------------------- tracers */
export const TRACER_MAX = 48;
const tracerPos = new Float32Array(TRACER_MAX * 6);
const tracerGeo = new THREE.BufferGeometry();
tracerGeo.setAttribute('position', new THREE.BufferAttribute(tracerPos, 3));
const tracers = Array.from({ length: TRACER_MAX }, () => ({ on: false, x: 0, y: 0, z: 0, dx: 0, dy: 0, dz: 0, rem: 0, len: 2.5 }));
let tracerCursor = 0;
const tracerLines = new THREE.LineSegments(tracerGeo, new THREE.LineBasicMaterial({ color: 0xffc978, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
tracerLines.frustumCulled = false; tracerLines.renderOrder = 8; scene.add(tracerLines);
export function addTracer(from, to, speed = 150, colorFlash = true) {
  const dx = to.x - from.x, dy = to.y - from.y, dz = to.z - from.z, d = Math.hypot(dx, dy, dz) || 1;
  const t = tracers[tracerCursor]; tracerCursor = (tracerCursor + 1) % TRACER_MAX;
  t.on = true; t.x = from.x; t.y = from.y; t.z = from.z; t.dx = dx / d; t.dy = dy / d; t.dz = dz / d; t.rem = d; t.len = Math.min(3.2, d * 0.35 + 1.2);
  if (colorFlash) flashFx(from, 0xffcf7a, 0.75, 0.07);
}
export function updateTracers(dt) {
  for (let i = 0; i < TRACER_MAX; i++) {
    const t = tracers[i], j = i * 6;
    if (!t.on) { for (let k = 0; k < 6; k++) tracerPos[j + k] = 0; continue; }
    const step = Math.min(t.rem, 150 * dt);
    t.x += t.dx * step; t.y += t.dy * step; t.z += t.dz * step; t.rem -= step;
    if (t.rem <= 0) { t.on = false; for (let k = 0; k < 6; k++) tracerPos[j + k] = 0; continue; }
    const back = Math.min(t.len, step + 0.1);
    tracerPos[j] = t.x; tracerPos[j + 1] = t.y; tracerPos[j + 2] = t.z;
    tracerPos[j + 3] = t.x - t.dx * back; tracerPos[j + 4] = t.y - t.dy * back; tracerPos[j + 5] = t.z - t.dz * back;
  }
  tracerGeo.attributes.position.needsUpdate = true;
}

export function updateFx(dt) {
  updateEmitters(dt);
  firePool.update(dt); smokePool.update(dt);
  updateTracers(dt);
  for (let i = flashes.length - 1; i >= 0; i--) {
    const f = flashes[i]; f.life -= dt; const k = clamp(f.life / f.max, 0, 1);
    f.s.material.opacity = k; f.s.scale.setScalar(f.scale * (1.2 + (1 - k) * 2.2));
    if (f.life <= 0) { scene.remove(f.s); f.s.material.dispose(); flashes.splice(i, 1); }
  }
  for (let i = rings.length - 1; i >= 0; i--) {
    const r = rings[i]; r.life -= dt; const k = clamp(1 - r.life / r.max, 0, 1);
    r.m.scale.setScalar(0.4 + r.scale * k); r.m.material.opacity = (1 - k) * 0.7;
    if (r.life <= 0) { scene.remove(r.m); r.m.material.dispose(); rings.splice(i, 1); }
  }
  fxState.shake = Math.max(0, fxState.shake - dt * 1.6);
}

/* ---------------------------------------------------------------- synthesized audio */
export const audio = {
  ctx: null, master: null, engGain: null, engOsc: null, engOsc2: null, engFilter: null, propGain: null, propFilter: null,
  enabled: save.sound !== false,
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const ctx = this.ctx = new AC();
      this.master = ctx.createGain(); this.master.gain.value = this.enabled ? 0.5 : 0; this.master.connect(ctx.destination);
      this.engGain = ctx.createGain(); this.engGain.gain.value = 0; this.engGain.connect(this.master);
      this.engFilter = ctx.createBiquadFilter(); this.engFilter.type = 'lowpass'; this.engFilter.frequency.value = 900; this.engFilter.Q.value = 2; this.engFilter.connect(this.engGain);
      this.engOsc = ctx.createOscillator(); this.engOsc.type = 'sawtooth'; this.engOsc.frequency.value = 95; this.engOsc.connect(this.engFilter); this.engOsc.start();
      this.engOsc2 = ctx.createOscillator(); this.engOsc2.type = 'square'; this.engOsc2.frequency.value = 48; const g2 = ctx.createGain(); g2.gain.value = 0.35; this.engOsc2.connect(g2); g2.connect(this.engFilter); this.engOsc2.start();
      const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      this.propFilter = ctx.createBiquadFilter(); this.propFilter.type = 'bandpass'; this.propFilter.frequency.value = 1600; this.propFilter.Q.value = 0.7;
      this.propGain = ctx.createGain(); this.propGain.gain.value = 0; src.connect(this.propFilter); this.propFilter.connect(this.propGain); this.propGain.connect(this.master); src.start();
    } catch (e) { this.ctx = null; }
  },
  setEngine(throttle, speed, on) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, f = 78 + throttle * 190 + speed * 1.9;
    this.engOsc.frequency.setTargetAtTime(f, t, 0.05); this.engOsc2.frequency.setTargetAtTime(f * 0.5, t, 0.05);
    this.engFilter.frequency.setTargetAtTime(700 + throttle * 1600, t, 0.06);
    this.engGain.gain.setTargetAtTime(on ? 0.035 + throttle * 0.075 : 0, t, 0.07);
    this.propFilter.frequency.setTargetAtTime(1300 + throttle * 2400 + speed * 25, t, 0.06);
    this.propGain.gain.setTargetAtTime(on ? 0.015 + throttle * 0.06 : 0, t, 0.07);
  },
  explosion(size = 1) {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(1200 + 600 * size, t); f.frequency.exponentialRampToValueAtTime(90, t + 0.9 + size * 0.5);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.55 * Math.min(1.6, 0.55 + size * 0.35), t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1 + size * 0.7);
    src.connect(f); f.connect(g); g.connect(this.master); src.start(t); src.stop(t + 2.2 + size);
    const o = ctx.createOscillator(); o.type = 'sine'; const og = ctx.createGain();
    o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(34, t + 0.5);
    og.gain.setValueAtTime(0.45, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);
    o.connect(og); og.connect(this.master); o.start(t); o.stop(t + 0.85);
  },
  beep(freq = 880, dur = 0.07, vol = 0.07) {
    if (!this.ctx || !this.enabled) return;
    const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = 'square'; o.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.02);
  },
  toggle() {
    this.enabled = !this.enabled; save.sound = this.enabled; persist();
    if (this.master) this.master.gain.value = this.enabled ? 0.5 : 0;
    return this.enabled;
  },
};
window.addEventListener('pointerdown', () => audio.init(), { once: true });
window.addEventListener('keydown', () => audio.init(), { once: true });

resizeView();
