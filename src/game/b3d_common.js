import * as THREE from 'three';
import {
  facadeTexture, woodPlankTexture, shingleTexture, concreteTexture, brickTexture, signTexture, makeCanvasTexture,
} from './textures.js';

export const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);

let _mats = null;
export function mats() {
  if (_mats) return _mats;
  const std = (color, roughness = 0.8, metalness = 0.02, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  _mats = {
    white: std(0xf0ede5, 0.7),
    cream: std(0xe7dcc3, 0.8),
    trim: std(0xf4efe3, 0.65),
    darkWood: std(0x4a2e1d, 0.8),
    doorWood: std(0x6a3f25, 0.65),
    porchWood: std(0x9a6b43, 0.8),
    stone: std(0x8e8a80, 0.9),
    concrete: std(0xb8b4a9, 0.9),
    concreteDark: std(0x77736b, 0.92),
    sidewalk: std(0xbcb6a8, 0.92),
    asphalt: std(0x353b40, 0.95),
    asphaltDark: std(0x262b2f, 0.96),
    foundation: std(0x6e6a62, 0.9),
    glass: std(0x34506a, 0.12, 0.55, { emissive: 0x1a2c40, emissiveIntensity: 0.35 }),
    glassWarm: std(0xffc777, 0.3, 0.1, { emissive: 0xffb04d, emissiveIntensity: 0.85 }),
    frame: std(0xf2eee4, 0.55, 0.05),
    roofRed: std(0x8b3f33, 0.85),
    roofBrown: std(0x5b3a2b, 0.88),
    roofGreen: std(0x3f6655, 0.8),
    roofDark: std(0x3a3d42, 0.85),
    metal: std(0x9aa3aa, 0.4, 0.75),
    metalDark: std(0x4c535a, 0.45, 0.7),
    gold: std(0xd7a94a, 0.3, 0.8, { emissive: 0x5a3e0a, emissiveIntensity: 0.2 }),
    red: std(0xb7342a, 0.55),
    brick: std(0x9f523d, 0.9),
    green: std(0x3f7a4a, 0.85),
    grass: std(0x6f9a52, 0.95),
    leaf: std(0x477a3d, 0.95),
    leafLight: std(0x6c9b4a, 0.95),
    leafDark: std(0x345f37, 0.95),
    trunk: std(0x6b4a32, 0.95),
    skin: std(0xe0b08b, 0.8),
    yellow: std(0xf0b62e, 0.6),
    blue: std(0x2e6b9e, 0.55),
    awning: std(0xd8492f, 0.75),
    field: std(0xd9b65a, 0.98),
    fieldGreen: std(0x86a847, 0.98),
    soil: std(0x7b5a3a, 0.98),
    skip: new THREE.MeshStandardMaterial({ color: 0x2d6a9f, roughness: 0.6 }),
  };
  return _mats;
}

const texCache = new Map();
export function cachedTexture(key, fn) {
  if (!texCache.has(key)) texCache.set(key, fn());
  return texCache.get(key);
}

const matCache = new Map();
export function facadeMaterial(style, bays, floors, { front = false, seed = 1, doorBay = null } = {}) {
  const key = `facade:${style}:${bays}:${floors}:${front ? 1 : 0}:${seed}:${doorBay ?? 'x'}`;
  if (matCache.has(key)) return matCache.get(key);
  const tex = cachedTexture(key, () => facadeTexture(style, bays, floors, { front, seed, doorBay }));
  const m = new THREE.MeshStandardMaterial({ map: tex, roughness: style === 'glass' ? 0.25 : 0.84, metalness: style === 'glass' ? 0.35 : 0.02, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: style === 'glass' ? 0.22 : 0.12 });
  matCache.set(key, m);
  return m;
}

// A textured box building: separate facade textures for front, back and both sides.
export function facadeBox(w, h, d, opts) {
  const { style, baysX, floors, baysZ = Math.max(1, Math.round(baysX * d / w)), seed = 1, doorBay = null, front = true } = opts;
  const top = mats().roofDark;
  const fx = facadeMaterial(style, baysX, floors, { front, seed, doorBay });
  const bx = facadeMaterial(style, baysX, floors, { front: false, seed: seed + 11 });
  const sx1 = facadeMaterial(style, baysZ, floors, { front: false, seed: seed + 23 });
  const sx2 = facadeMaterial(style, baysZ, floors, { front: false, seed: seed + 37 });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [sx1, sx2, top, top, fx, bx]);
  mesh.castShadow = true; mesh.receiveShadow = true;
  return mesh;
}

export function addBox(parent, w, h, d, mat, x, y, z, { cast = true, receive = true, rx = 0, ry = 0, rz = 0 } = {}) {
  const m = new THREE.Mesh(UNIT_BOX, mat);
  m.scale.set(w, h, d); m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = cast; m.receiveShadow = receive;
  parent.add(m);
  return m;
}

const cylCache = new Map();
export function addCyl(parent, rTop, rBot, h, mat, x, y, z, { seg = 10, cast = true, rx = 0, ry = 0, rz = 0, open = false } = {}) {
  const key = `${rTop.toFixed(2)}|${rBot.toFixed(2)}|${h.toFixed(2)}|${seg}|${open ? 1 : 0}`;
  let geo = cylCache.get(key);
  if (!geo) { geo = new THREE.CylinderGeometry(rTop, rBot, h, seg, 1, open); cylCache.set(key, geo); }
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = cast; m.receiveShadow = true;
  parent.add(m);
  return m;
}

let sphereGeo = null, coneGeoSmall = null, dodecaGeo = null;
export function addSphere(parent, r, mat, x, y, z, { cast = true, detail = 1 } = {}) {
  if (!sphereGeo) sphereGeo = new THREE.IcosahedronGeometry(1, 1);
  const m = new THREE.Mesh(sphereGeo, mat);
  m.scale.setScalar(r); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true;
  parent.add(m); return m;
}
export function addCone(parent, r, h, mat, x, y, z, { seg = 8, cast = true } = {}) {
  const geo = new THREE.ConeGeometry(r, h, seg);
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true;
  parent.add(m); return m;
}

export function addTree(parent, x, z, scale = 1, kind = 0, baseY = 0) {
  const M = mats();
  addCyl(parent, 0.12 * scale, 0.17 * scale, 1.6 * scale, M.trunk, x, baseY + 0.8 * scale, z, { seg: 6 });
  if (kind % 3 === 0) {
    addSphere(parent, 1.15 * scale, M.leaf, x, baseY + 2.5 * scale, z, { cast: false });
    addSphere(parent, 0.85 * scale, M.leafLight, x + 0.55 * scale, baseY + 2.95 * scale, z - 0.2 * scale, { cast: false });
    addSphere(parent, 0.75 * scale, M.leafDark, x - 0.5 * scale, baseY + 2.2 * scale, z + 0.25 * scale, { cast: false });
  } else if (kind % 3 === 1) {
    addCone(parent, 1.15 * scale, 2.7 * scale, M.leafDark, x, baseY + 2.9 * scale, z, { cast: false });
    addCone(parent, 0.85 * scale, 2.0 * scale, M.leaf, x, baseY + 4.0 * scale, z, { cast: false });
  } else {
    addSphere(parent, 1.0 * scale, M.leaf, x, baseY + 2.35 * scale, z, { cast: false });
    addSphere(parent, 1.25 * scale, M.leafDark, x + 0.2 * scale, baseY + 2.9 * scale, z + 0.15 * scale, { cast: false });
  }
}

// Front-facing window (on a wall facing +z). Returns nothing.
export function windowFront(parent, x, y, z, w = 0.85, h = 1.1, warm = false, { frame = null, sill = true, shutters = false } = {}) {
  const M = mats();
  const fm = frame || M.frame;
  addBox(parent, w + 0.2, h + 0.2, 0.1, fm, x, y, z, { cast: false });
  addBox(parent, w, h, 0.12, warm ? M.glassWarm : M.glass, x, y, z + 0.035, { cast: false });
  addBox(parent, 0.055, h, 0.14, fm, x, y, z + 0.04, { cast: false });
  addBox(parent, w, 0.05, 0.14, fm, x, y + 0.08, z + 0.04, { cast: false });
  if (sill) addBox(parent, w + 0.34, 0.09, 0.22, fm, x, y - h / 2 - 0.13, z + 0.04, { cast: false });
  if (shutters) {
    addBox(parent, 0.26, h + 0.12, 0.08, M.roofGreen, x - w / 2 - 0.25, y, z + 0.02, { cast: false });
    addBox(parent, 0.26, h + 0.12, 0.08, M.roofGreen, x + w / 2 + 0.25, y, z + 0.02, { cast: false });
  }
}

// Window on a side wall (normal along x). `face` is +1 for +x, -1 for -x.
export function windowSide(parent, x, y, z, w = 0.85, h = 1.1, face = 1, warm = false) {
  const M = mats();
  addBox(parent, 0.1, h + 0.2, w + 0.2, M.frame, x, y, z, { cast: false });
  addBox(parent, 0.12, h, w, warm ? M.glassWarm : M.glass, x + face * 0.035, y, z, { cast: false });
  addBox(parent, 0.14, h, 0.055, M.frame, x + face * 0.04, y, z, { cast: false });
  addBox(parent, 0.2, 0.09, w + 0.3, M.frame, x + face * 0.04, y - h / 2 - 0.12, z, { cast: false });
}

export function fenceLine(parent, x1, z1, x2, z2, { h = 0.62, color = 'white', posts = true } = {}) {
  const M = mats();
  const mat = color === 'white' ? M.frame : M.darkWood;
  const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz);
  const angle = Math.atan2(dx, dz);
  const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
  addBox(parent, 0.08, 0.07, len, mat, cx, h, cz, { ry: angle, cast: false });
  addBox(parent, 0.08, 0.07, len, mat, cx, h * 0.55, cz, { ry: angle, cast: false });
  if (posts) {
    const n = Math.max(1, Math.round(len / 1.6));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      addBox(parent, 0.11, h + 0.1, 0.11, mat, x1 + dx * t, (h + 0.1) / 2, z1 + dz * t, { cast: false });
    }
  }
}

export function bench(parent, x, z, ry = 0) {
  const M = mats();
  addBox(parent, 1.5, 0.08, 0.45, M.porchWood, x, 0.42, z, { ry, cast: false });
  addBox(parent, 1.5, 0.42, 0.07, M.porchWood, x, 0.68, z - 0.2, { ry, cast: false });
  addBox(parent, 0.08, 0.42, 0.4, M.metalDark, x - 0.6, 0.21, z, { ry, cast: false });
  addBox(parent, 0.08, 0.42, 0.4, M.metalDark, x + 0.6, 0.21, z, { ry, cast: false });
}

export function roundTreeGeo() { return makeCanvasTexture; }
