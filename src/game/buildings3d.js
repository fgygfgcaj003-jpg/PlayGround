import * as THREE from 'three';
import {
  mats, addBox, addCyl, addSphere, addCone, addTree, facadeBox, windowFront,
  fenceLine, bench, UNIT_BOX,
} from './b3d_common.js';
import {
  shingleTexture, woodPlankTexture, brickTexture, signTexture, concreteTexture,
  makeCanvasTexture,
} from './textures.js';
import { BUILDINGS } from './config.js';
import { slotLayout } from './layouts.js';

const geoCache = new Map();

// Triangular prism roof. Ridge runs along X, eaves sit at z = ±d/2, y = 0.
function gableGeometry(w, h, d) {
  const key = `g:${w.toFixed(2)}:${h.toFixed(2)}:${d.toFixed(2)}`;
  if (geoCache.has(key)) return geoCache.get(key);
  const hw = w / 2, hd = d / 2;
  const A = [-hw, 0, -hd], B = [hw, 0, -hd], C = [hw, 0, hd], D = [-hw, 0, hd];
  const R0 = [-hw, h, 0], R1 = [hw, h, 0];
  const pos = [], uv = [];
  const quad = (p1, p2, p3, p4, uvs) => {
    pos.push(...p1, ...p2, ...p3, ...p1, ...p3, ...p4);
    uv.push(...uvs[0], ...uvs[1], ...uvs[2], ...uvs[0], ...uvs[2], ...uvs[3]);
  };
  // front slope (+z)
  quad(D, C, R1, R0, [[0, 0], [1, 0], [1, 0.62], [0, 0.62]]);
  // back slope (-z)
  quad(B, A, R0, R1, [[0, 0], [1, 0], [1, 0.62], [0, 0.62]]);
  // gable ends
  pos.push(...B, ...A, ...R0, ...B, ...R0, ...R1);
  uv.push(0, 0, 1, 0, 0.5, 0.7, 0, 0, 0.5, 0.7, 1, 0);
  // soffit
  quad(A, B, C, D, [[0, 0], [1, 0], [1, 1], [0, 1]]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  geoCache.set(key, g);
  return g;
}

function pyramidGeometry(w, h, d) {
  const key = `p:${w.toFixed(2)}:${h.toFixed(2)}:${d.toFixed(2)}`;
  if (geoCache.has(key)) return geoCache.get(key);
  const hw = w / 2, hd = d / 2;
  const A = [-hw, 0, -hd], B = [hw, 0, -hd], C = [hw, 0, hd], D = [-hw, 0, hd], T = [0, h, 0];
  const pos = [], uv = [];
  const tri = (a, b, c) => {
    pos.push(...a, ...b, ...c);
    uv.push(0, 0, 1, 0, 0.5, 1);
  };
  tri(D, C, T); tri(B, A, T); tri(C, B, T); tri(A, D, T); // outer
  tri(A, B, C); tri(A, C, D); // underside
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  geoCache.set(key, g);
  return g;
}

const mcache = new Map();
function textured(key, texFn, opts = {}) {
  if (mcache.has(key)) return mcache.get(key);
  const m = new THREE.MeshStandardMaterial({ map: texFn(), roughness: 0.86, metalness: 0.02, ...opts });
  mcache.set(key, m);
  return m;
}

function M() { return mats(); }
function roofMat(color = 'red') {
  const bases = { red: '#8f4334', brown: '#6a4634', green: '#446b58', dark: '#3d4146', metal: '#69737a' };
  return textured(`roof:${color}`, () => shingleTexture(bases[color] || bases.red), { roughness: 0.88 });
}
function woodMat(base = '#a9774b') {
  return textured(`wood:${base}`, () => woodPlankTexture(base), { roughness: 0.9 });
}
function barnRedMat() { return woodMat('#9f3d30'); }
function brickMat(base = '#9c4f3a') {
  return textured(`brick:${base}`, () => brickTexture(base), { roughness: 0.92 });
}
function concreteMat(base = '#c2beb3') {
  return textured(`conc:${base}`, () => concreteTexture(base), { roughness: 0.92 });
}

const signMatCache = new Map();
function signPlane(text, opts, w, h) {
  const key = `${text}:${JSON.stringify(opts)}:${w}:${h}`;
  let mat = signMatCache.get(key);
  if (!mat) {
    const tex = signTexture(text, opts);
    mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.05, side: THREE.DoubleSide, transparent: !!opts?.transparent });
    signMatCache.set(key, mat);
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.castShadow = false;
  return m;
}

function addRoofMat(group, mat, geometry, x, y, z, ry = 0) {
  const m = new THREE.Mesh(geometry, mat);
  m.position.set(x, y, z); m.rotation.y = ry;
  m.castShadow = true; m.receiveShadow = true;
  group.add(m);
  return m;
}

function addGable(group, w, h, d, mat, x, y, z, ry = 0) {
  return addRoofMat(group, mat, gableGeometry(w, h, d), x, y, z, ry);
}

// Asphalt pad with painted stall lines matching the simulation slot layout.
function addParkingLot(group, type, { pad = '#3b4147', lines = true, curb = true } = {}) {
  const cfg = BUILDINGS[type];
  const { slots } = slotLayout(type);
  if (!slots.length) return;
  const lz = slots[0].lz;
  const minLx = slots[0].lx, maxLx = slots[slots.length - 1].lx;
  const spacing = slots.length > 1 ? (maxLx - minLx) / (slots.length - 1) : 2.6;
  const lotW = cfg.w * 8;
  const w = Math.min(lotW - 1.0, (maxLx - minLx) + spacing + 0.5);
  const d = 4.45;
  const lotMat = textured(`lot:${pad}`, () => makeCanvasTexture(256, 256, (ctx, W, H) => {
    ctx.fillStyle = pad; ctx.fillRect(0, 0, W, H);
    let a = 991;
    const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = `rgba(${rnd() > 0.5 ? '255,255,255' : '0,0,0'},${0.02 + rnd() * 0.035})`;
      ctx.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 4, 1 + rnd() * 4);
    }
  }), { roughness: 0.95 });
  addBox(group, w, 0.09, d, lotMat, 0, 0.045, lz, { cast: false });
  if (curb) {
    addBox(group, w + 0.24, 0.13, 0.18, M().sidewalk, 0, 0.065, lz - d / 2 - 0.06, { cast: false });
    addBox(group, w + 0.24, 0.13, 0.18, M().sidewalk, 0, 0.065, lz + d / 2 + 0.06, { cast: false });
    addBox(group, 0.18, 0.13, d, M().sidewalk, -w / 2 - 0.06, 0.065, lz, { cast: false });
    addBox(group, 0.18, 0.13, d, M().sidewalk, w / 2 + 0.06, 0.065, lz, { cast: false });
  }
  if (lines) {
    const paint = new THREE.MeshStandardMaterial({ color: 0xf3efe5, roughness: 0.8 });
    const lineLen = 4.0;
    for (let i = 0; i <= slots.length; i++) {
      const lx = (minLx - spacing / 2) + i * spacing;
      if (Math.abs(lx) > w / 2 - 0.1) continue;
      addBox(group, 0.11, 0.025, lineLen, paint, lx, 0.105, lz, { cast: false });
    }
    // front stop ticks
    addBox(group, w - 0.9, 0.025, 0.1, paint, 0, 0.105, lz - 2.02, { cast: false });
  }
}

function addDriveway(group, x, z0, z1, width = 2.8, mat = null) {
  const d = Math.abs(z1 - z0);
  addBox(group, width, 0.07, d, mat || concreteMat('#c9c5ba'), x, 0.05, (z0 + z1) / 2, { cast: false });
}

function addShrub(group, x, z, s = 1) {
  addSphere(group, 0.42 * s, M().leaf, x, 0.42 * s + 0.1, z, { cast: false });
  addSphere(group, 0.32 * s, M().leafLight, x + 0.25 * s, 0.58 * s + 0.1, z - 0.1, { cast: false });
}

function addFlowerBed(group, x, z, w = 1.2, d = 0.7) {
  addBox(group, w, 0.14, d, M().soil, x, 0.09, z, { cast: false });
  const cols = [0xe2575a, 0xf0bf4a, 0xe58db8, 0xf4efe3];
  for (let i = 0; i < 6; i++) {
    const pm = new THREE.MeshStandardMaterial({ color: cols[i % cols.length], roughness: 0.7 });
    addSphere(group, 0.09, pm, x + (i / 5 - 0.5) * (w - 0.25), 0.2, z + ((i % 2) - 0.5) * d * 0.35, { cast: false });
  }
}

function addLampPost(group, x, z, h = 3.2) {
  addCyl(group, 0.06, 0.09, h, M().metalDark, x, h / 2, z, { seg: 6, cast: false });
  addBox(group, 0.5, 0.08, 0.18, M().metalDark, x + 0.2, h, z, { cast: false });
  addSphere(group, 0.13, M().glassWarm, x + 0.4, h - 0.06, z, { cast: false });
}

// -------------------------------------------------------------------- homes
function buildCottage(variant = 0) {
  const g = new THREE.Group();
  const wallM = woodMat('#a9774b');
  const roofColors = ['red', 'brown', 'green'];
  const rMat = roofMat(roofColors[variant % 3]);
  const bodyW = 4.2, bodyD = 2.7, bodyH = 2.5;
  const cz = -2.35;
  const frontZ = cz + bodyD / 2;
  addBox(g, bodyW + 0.25, 0.34, bodyD + 0.25, M().foundation, 0, 0.17, cz);
  addBox(g, bodyW, bodyH, bodyD, wallM, 0, 0.34 + bodyH / 2, cz);
  // white corner boards + eave trim
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addBox(g, 0.16, bodyH, 0.16, M().trim, sx * (bodyW / 2 - 0.02), 0.34 + bodyH / 2, cz + sz * (bodyD / 2 - 0.02));
  }
  addBox(g, 0.3, 1.95, 0.12, M().trim, -1.25, 0.34 + 0.98, frontZ + 0.01, { cast: false });
  // roof
  addGable(g, bodyW + 1.1, 1.75, bodyD + 0.85, rMat, 0, 0.34 + bodyH, cz);
  // chimney
  addBox(g, 0.55, 1.9, 0.55, brickMat('#9c4f3a'), 1.25, 0.34 + bodyH + 0.75, cz - 0.35);
  addBox(g, 0.7, 0.16, 0.7, M().concreteDark, 1.25, 0.34 + bodyH + 1.75, cz - 0.35);
  // porch
  addBox(g, 2.1, 0.18, 1.15, M().porchWood, 0, 0.36, frontZ + 0.52);
  addBox(g, 1.3, 0.12, 0.36, M().porchWood, 0, 0.22, frontZ + 1.24);
  for (const sx of [-0.92, 0.92]) addBox(g, 0.12, 2.15, 0.12, M().trim, sx, 1.42, frontZ + 0.92);
  addGable(g, 2.5, 0.55, 1.55, rMat, 0, 2.48, frontZ + 0.45);
  // door + windows
  addBox(g, 0.98, 1.85, 0.1, M().doorWood, 0, 0.36 + 0.95, frontZ + 0.04, { cast: false });
  addBox(g, 1.14, 0.12, 0.16, M().trim, 0, 0.36 + 1.93, frontZ + 0.05, { cast: false });
  addSphere(g, 0.05, M().gold, 0.33, 1.28, frontZ + 0.1, { cast: false });
  windowFront(g, -1.45, 1.78, frontZ + 0.01, 0.82, 1.02, variant % 2 === 0, { shutters: true });
  windowFront(g, 1.45, 1.78, frontZ + 0.01, 0.82, 1.02, variant % 2 === 1, { shutters: true });
  windowFront(g, 0, 3.55, frontZ + 0.01, 0.55, 0.65, false, { sill: false });
  // side windows
  for (const sx of [-1, 1]) {
    addBox(g, 0.1, 1.05, 0.8, M().glass, sx * (bodyW / 2 + 0.02), 1.7, cz, { cast: false });
    addBox(g, 0.14, 1.22, 0.98, M().frame, sx * (bodyW / 2 + 0.005), 1.7, cz, { cast: false });
  }
  // parking pad + path
  addParkingLot(g, 'cottage', { pad: '#6e6a62' });
  addDriveway(g, 0, 0.25, 0.75, 1.4, concreteMat('#c9c5ba'));
  // fence, garden
  fenceLine(g, -3.75, -3.75, -3.75, 3.65, { h: 0.62 });
  fenceLine(g, 3.75, -3.75, 3.75, 3.65, { h: 0.62 });
  fenceLine(g, -3.75, -3.75, 3.75, -3.75, { h: 0.62 });
  fenceLine(g, -3.75, 3.65, -1.55, 3.65, { h: 0.62 });
  fenceLine(g, 1.55, 3.65, 3.75, 3.65, { h: 0.62 });
  addShrub(g, -2.95, -0.25, 1.0);
  addShrub(g, 2.95, -0.4, 0.85);
  addTree(g, -2.9, -2.9, 0.72, variant, 0.05);
  addFlowerBed(g, -2.7, 1.5, 1.1, 0.7);
  addFlowerBed(g, 2.8, 1.4, 0.9, 0.65);
  return g;
}

function buildTownhouse() {
  const g = new THREE.Group();
  const bodyW = 4.9, bodyD = 2.85, floorH = 2.72, floors = 2;
  const cz = -2.05;
  const frontZ = cz + bodyD / 2;
  const wallM = textured('plaster:cream', () => makeCanvasTexture(128, 128, (ctx, W, H) => {
    ctx.fillStyle = '#e9dfc9'; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(120,100,70,${0.02 + (i % 3) * 0.012})`; ctx.fillRect((i * 37) % W, (i * 53) % H, 8, 5); }
  }), { roughness: 0.86 });
  addBox(g, bodyW + 0.3, 0.36, bodyD + 0.3, M().foundation, 0, 0.18, cz);
  addBox(g, bodyW, floorH * floors, bodyD, wallM, 0, 0.36 + floorH, cz);
  // string courses and quoins
  addBox(g, bodyW + 0.16, 0.16, bodyD + 0.16, M().trim, 0, 0.4 + floorH, cz);
  addBox(g, bodyW + 0.28, 0.24, bodyD + 0.28, M().trim, 0, 0.44 + floorH * floors, cz);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(g, 0.22, floorH * floors, 0.24, M().trim, sx * (bodyW / 2 - 0.02), 0.36 + floorH, cz + sz * (bodyD / 2 - 0.02));
  // hip roof
  addRoofMat(g, roofMat('red'), pyramidGeometry(bodyW + 1.0, 1.65, bodyD + 0.95), 0, 0.44 + floorH * floors + 0.12, cz);
  addBox(g, bodyW + 1.02, 0.16, bodyD + 0.97, M().trim, 0, 0.44 + floorH * floors + 0.14, cz, { cast: false });
  // dormer
  addBox(g, 1.05, 0.85, 0.8, M().trim, 0, 0.44 + floorH * floors + 0.85, cz + 0.55);
  windowFront(g, 0, 0.44 + floorH * floors + 0.84, cz + 0.97, 0.5, 0.55, false, { sill: false });
  addGable(g, 1.35, 0.48, 1.0, roofMat('red'), 0, 0.44 + floorH * floors + 1.28, cz + 0.55);
  // chimney
  addBox(g, 0.5, 1.6, 0.5, brickMat('#9c4f3a'), -1.55, 0.44 + floorH * floors + 1.15, cz - 0.55);
  addBox(g, 0.66, 0.14, 0.66, M().concreteDark, -1.55, 0.44 + floorH * floors + 1.95, cz - 0.55);
  // entrance
  addBox(g, 2.6, 0.18, 1.25, M().porchWood, 0, 0.4, frontZ + 0.55);
  addBox(g, 1.6, 0.12, 0.4, M().porchWood, 0, 0.22, frontZ + 1.36);
  addBox(g, 1.05, 2.05, 0.12, M().doorWood, 0, 0.4 + 1.04, frontZ + 0.04, { cast: false });
  addBox(g, 1.24, 0.13, 0.2, M().trim, 0, 0.4 + 2.12, frontZ + 0.05, { cast: false });
  for (const sx of [-1.05, 1.05]) addBox(g, 0.16, 2.35, 0.16, M().trim, sx, 0.4 + 1.18, frontZ + 0.82);
  addBox(g, 2.7, 0.2, 1.2, M().trim, 0, 0.4 + 2.42, frontZ + 0.5);
  // balcony at 2nd floor
  addBox(g, 2.25, 0.15, 0.8, M().trim, 0, 0.4 + floorH + 0.02, frontZ + 0.36);
  for (let i = 0; i <= 7; i++) addBox(g, 0.055, 0.72, 0.055, M().metalDark, -1.05 + i * 0.3, 0.4 + floorH + 0.44, frontZ + 0.72, { cast: false });
  addBox(g, 2.35, 0.07, 0.09, M().metalDark, 0, 0.4 + floorH + 0.82, frontZ + 0.72, { cast: false });
  addBox(g, 2.1, 0.9, 0.08, M().doorWood, 0, 0.4 + floorH + 0.63, frontZ + 0.04, { cast: false });
  addBox(g, 1.0, 1.72, 0.1, M().glass, 0, 0.4 + floorH + 0.85, frontZ + 0.075, { cast: false });
  // windows
  windowFront(g, -1.55, 1.75, frontZ + 0.01, 0.9, 1.15, true, { shutters: true });
  windowFront(g, 1.55, 1.75, frontZ + 0.01, 0.9, 1.15, false, { shutters: true });
  windowFront(g, -1.55, 0.4 + floorH + 1.35, frontZ + 0.01, 0.85, 1.05, false, { shutters: true });
  windowFront(g, 1.55, 0.4 + floorH + 1.35, frontZ + 0.01, 0.85, 1.05, true, { shutters: true });
  // parking, fence, landscaping
  addParkingLot(g, 'townhouse', { pad: '#3f454b' });
  addDriveway(g, 0, 0.05, 0.85, 1.5);
  fenceLine(g, -3.78, -3.78, -3.78, 3.72, { h: 0.75, color: 'darkWood' });
  fenceLine(g, 3.78, -3.78, 3.78, 3.72, { h: 0.75, color: 'darkWood' });
  fenceLine(g, -3.78, -3.78, 3.78, -3.78, { h: 0.75, color: 'darkWood' });
  addShrub(g, -3.35, -0.4, 0.95);
  addShrub(g, 3.35, -0.5, 0.95);
  addTree(g, 3.15, -2.95, 0.62, 2, 0.05);
  addFlowerBed(g, -3.2, 1.15, 0.9, 0.65);
  addFlowerBed(g, 3.2, 1.15, 0.9, 0.65);
  addLampPost(g, -2.6, 3.55, 2.4);
  return g;
}

function buildThree(variant = 0) {
  const g = new THREE.Group();
  const bodyW = 9.6, bodyD = 3.4, floors = 3, floorH = 2.95;
  const bodyH = floors * floorH;
  const cz = -2.35, frontZ = cz + bodyD / 2;
  addBox(g, bodyW + 0.5, 0.42, bodyD + 0.5, M().foundation, 0, 0.21, cz);
  const body = facadeBox(bodyW, bodyH, bodyD, { style: 'three', baysX: 3, floors, seed: 11 + variant * 7, doorBay: 1 });
  body.position.set(0, 0.42 + bodyH / 2, cz); g.add(body);
  // bay window (эркер) on left bay
  const bayX = -3.05;
  addBox(g, 1.75, 3.25, 0.7, textured('plaster:tan', () => makeCanvasTexture(64, 64, (ctx, W, H) => { ctx.fillStyle = '#cda875'; ctx.fillRect(0, 0, W, H); })), bayX, 0.42 + floorH + 1.9, frontZ + 0.33);
  for (let f = 1; f <= 2; f++) {
    for (let k = -1; k <= 1; k++) {
      const x = bayX + k * 0.52;
      addBox(g, 0.36, 1.25, 0.07, M().frame, x, 0.42 + f * floorH + 0.98, frontZ + 0.72, { cast: false });
      addBox(g, 0.27, 1.08, 0.08, (f + k) % 2 === 0 ? M().glass : M().glassWarm, x, 0.42 + f * floorH + 0.98, frontZ + 0.76, { cast: false });
    }
  }
  addBox(g, 2.0, 0.16, 0.95, M().trim, bayX, 0.42 + floorH * 2 + 0.5, frontZ + 0.4, { cast: false });
  addGable(g, 0.95, 0.72, 2.05, roofMat('brown'), bayX, 0.42 + floorH * 2 + 0.55, frontZ + 0.42, Math.PI / 2);
  // roof
  addGable(g, bodyW + 0.95, 1.9, bodyD + 0.9, roofMat('brown'), 0, 0.42 + bodyH, cz);
  addBox(g, bodyW + 1.05, 0.15, bodyD + 1.0, M().trim, 0, 0.42 + bodyH + 0.02, cz, { cast: false });
  // mansard dormers
  for (const dx of [-2.8, 2.8]) {
    addBox(g, 1.25, 0.9, 1.0, M().trim, dx, 0.42 + bodyH + 0.72, cz + 0.45);
    windowFront(g, dx, 0.42 + bodyH + 0.7, cz + 0.96, 0.55, 0.6, dx > 0, { sill: false });
    addGable(g, 1.55, 0.5, 1.15, roofMat('brown'), dx, 0.42 + bodyH + 1.15, cz + 0.45);
  }
  // entrance steps & canopy
  addBox(g, 3.0, 0.2, 1.35, M().porchWood, 0, 0.36, frontZ + 0.68);
  addBox(g, 2.0, 0.14, 0.45, M().porchWood, 0, 0.2, frontZ + 1.52);
  addBox(g, 3.4, 0.2, 1.6, M().trim, 0, 0.42 + floorH - 0.15, frontZ + 0.62);
  for (const sx of [-1.45, 1.45]) addBox(g, 0.2, floorH - 0.3, 0.2, M().trim, sx, 0.42 + (floorH - 0.3) / 2, frontZ + 1.25);
  // balconies on side bays, floors 2 and 3
  for (const bx of [-3.05, 3.05]) for (const f of [2, 3]) {
    const y = 0.42 + (f - 1) * floorH + 0.08;
    if (f === 2 && bx < 0) continue; // bay window occupies that spot
    addBox(g, 2.0, 0.14, 0.75, M().trim, bx, y, frontZ + 0.36);
    for (let i = 0; i <= 6; i++) addBox(g, 0.05, 0.68, 0.05, M().metalDark, bx - 0.9 + i * 0.3, y + 0.4, frontZ + 0.69, { cast: false });
    addBox(g, 2.05, 0.06, 0.08, M().metalDark, bx, y + 0.76, frontZ + 0.69, { cast: false });
    addBox(g, 0.95, 1.85, 0.08, M().doorWood, bx - 0.35, y + 0.95, frontZ + 0.03, { cast: false });
    addBox(g, 0.85, 1.45, 0.09, M().glass, bx + 0.42, y + 0.95, frontZ + 0.04, { cast: false });
  }
  // parking & grounds
  addParkingLot(g, 'three', { pad: '#3f454b' });
  addDriveway(g, 0, -0.2, 0.05, 1.8);
  addShrub(g, -6.85, 0.7, 1.15); addShrub(g, 6.85, 1.0, 1.1);
  addTree(g, -7.1, -2.5, 0.85, variant + 1, 0.05);
  addTree(g, 7.1, -2.6, 0.8, variant + 2, 0.05);
  addTree(g, 6.9, 2.7, 0.55, 0, 0.05);
  bench(g, -6.75, 2.5, Math.PI / 2);
  fenceLine(g, -7.75, -3.8, -7.75, 0.4, { h: 0.55, color: 'darkWood' });
  fenceLine(g, 7.75, -3.8, 7.75, 0.4, { h: 0.55, color: 'darkWood' });
  return g;
}

function addFlatRoofDetails(g, w, d, y, z, variant = 0) {
  addBox(g, w + 0.3, 0.28, d + 0.3, M().roofDark, 0, y + 0.14, z);
  // parapet
  for (const sz of [-1, 1]) addBox(g, w + 0.4, 0.55, 0.24, M().trim, 0, y + 0.38, z + sz * (d / 2 + 0.05));
  for (const sx of [-1, 1]) addBox(g, 0.24, 0.55, d + 0.4, M().trim, sx * (w / 2 + 0.05), y + 0.38, z);
  // lift machine room + vents
  addBox(g, 2.8, 1.7, 2.6, M().concrete, -w * 0.22, y + 1.1, z - d * 0.18);
  addBox(g, 3.1, 0.18, 2.9, M().concreteDark, -w * 0.22, y + 1.98, z - d * 0.18);
  addBox(g, 1.25, 0.85, 1.1, M().metal, w * 0.2, y + 0.7, z - d * 0.1);
  addCyl(g, 0.16, 0.16, 2.6, M().metalDark, w * 0.34, y + 1.5, z - d * 0.24, { seg: 6 });
  addCyl(g, 0.05, 0.05, 1.8, M().metalDark, w * 0.3, y + 2.4, z - d * 0.24, { seg: 5 });
  // roof antenna
  addBox(g, 0.08, 2.4, 0.08, M().metalDark, -w * 0.42, y + 1.4, z + d * 0.2, { cast: false });
  for (let i = 0; i < 3; i++) addBox(g, 0.9, 0.05, 0.05, M().metalDark, -w * 0.42, y + 2.0 + i * 0.2, z + d * 0.2, { cast: false });
}

function buildPanel(variant = 0) {
  const g = new THREE.Group();
  const bodyW = 11.4, bodyD = 8.6, floors = 5, floorH = 2.85;
  const bodyH = floors * floorH;
  const cz = -2.75, frontZ = cz + bodyD / 2;
  addBox(g, bodyW + 0.35, 0.55, bodyD + 0.35, M().foundation, 0, 0.275, cz);
  const body = facadeBox(bodyW, bodyH, bodyD, { style: 'panel', baysX: 6, floors, seed: 23 + variant * 5, doorBay: 2 });
  body.position.set(0, 0.45 + bodyH / 2, cz); g.add(body);
  addBox(g, bodyW + 0.45, 0.28, bodyD + 0.45, concreteMat('#bebbaf'), 0, 0.45 + bodyH + 0.1, cz);
  addFlatRoofDetails(g, bodyW, bodyD, 0.45 + bodyH + 0.2, cz, variant);
  // entrance porch aligned with bay 2
  const doorX = (2 - 2.5) / 6 * bodyW;
  addBox(g, 2.9, 0.22, 1.9, concreteMat('#b5b2a8'), doorX, 0.42, frontZ + 0.95);
  addBox(g, 2.0, 0.14, 0.5, concreteMat('#a9a69c'), doorX, 0.24, frontZ + 2.05);
  addBox(g, 2.55, 0.16, 1.35, M().trim, doorX, 0.45 + 2.35, frontZ + 0.65);
  for (const sx of [-1.15, 1.15]) addBox(g, 0.16, 2.35, 0.16, M().trim, doorX + sx, 0.45 + 1.18, frontZ + 1.22);
  addBox(g, 1.15, 2.05, 0.1, M().doorWood, doorX, 0.45 + 1.05, frontZ + 0.04, { cast: false });
  // concrete balconies on outer bays
  for (const bx of [-4.25, 0.95, 3.9]) for (let f = 1; f < floors; f++) {
    if (f === 0) continue;
    const y = 0.45 + f * floorH + 0.12;
    addBox(g, 1.55, 0.13, 0.72, concreteMat('#c3c0b5'), bx, y, frontZ + 0.36);
    addBox(g, 1.55, 0.72, 0.07, concreteMat('#b0ada2'), bx, y + 0.36, frontZ + 0.7);
  }
  // grounds: parking, paths, benches, trees
  addParkingLot(g, 'panel', { pad: '#3c4248' });
  addDriveway(g, doorX, 1.35, 2.15, 1.6, concreteMat('#c4c1b6'));
  bench(g, -6.75, 1.7, 0.35);
  bench(g, 5.15, 1.7, -0.35);
  addTree(g, -6.9, -6.2, 0.95, variant, 0.05);
  addTree(g, 6.85, -6.1, 0.9, variant + 1, 0.05);
  addTree(g, -6.9, -3.8, 0.55, 2, 0.05);
  addTree(g, 6.9, -3.9, 0.6, 0, 0.05);
  addShrub(g, 3.0, 1.35, 1.1); addShrub(g, -4.6, 1.35, 1.0);
  for (const x of [-7.0, 7.0]) addLampPost(g, x * 0.55, 7.1, 3.6);
  return g;
}

function buildDorm(variant = 0) {
  const g = new THREE.Group();
  const bodyW = 11.6, bodyD = 8.2, floors = 5, floorH = 2.78;
  const bodyH = floors * floorH;
  const cz = -3.0, frontZ = cz + bodyD / 2;
  addBox(g, bodyW + 0.35, 0.42, bodyD + 0.35, M().foundation, 0, 0.21, cz);
  // brick ground floor / communal entrance
  addBox(g, bodyW + 0.22, 1.15, bodyD + 0.22, brickMat('#9d5542'), 0, 0.55, cz);
  const body = facadeBox(bodyW, bodyH - 1.15, bodyD, { style: 'panel', baysX: 7, floors: 4, seed: 83 + variant * 3, doorBay: 3 });
  body.position.set(0, 1.15 + (bodyH - 1.15) / 2, cz); g.add(body);
  addBox(g, bodyW + 0.5, 0.28, bodyD + 0.5, concreteMat('#b9b5a9'), 0, bodyH + 0.14, cz);
  addFlatRoofDetails(g, bodyW, bodyD, bodyH + 0.3, cz, variant);
  // long shared balconies with washing lines
  const wash = new THREE.MeshStandardMaterial({ color: 0xf4efe2, roughness: 0.9, side: THREE.DoubleSide });
  const washRed = new THREE.MeshStandardMaterial({ color: 0xc45a4a, roughness: 0.85, side: THREE.DoubleSide });
  for (let f = 1; f < floors; f++) {
    const y = 1.15 + f * floorH - 0.55;
    addBox(g, bodyW - 1.5, 0.13, 1.05, concreteMat('#c3c0b5'), 0, y, frontZ + 0.48);
    addBox(g, bodyW - 1.5, 0.72, 0.06, M().metalDark, 0, y + 0.4, frontZ + 0.96, { cast: false });
    for (let k = 0; k < 4; k++) {
      const wx = -bodyW / 2 + 1.6 + k * 2.5 + (f % 2) * 0.4;
      addBox(g, 1.35, 0.5, 0.03, k % 3 === 0 ? washRed : wash, wx, y + 0.55, frontZ + 1.0, { cast: false });
    }
  }
  // entrance porch and community notice board
  const doorX = 0.2;
  addBox(g, 3.2, 0.2, 2.1, concreteMat('#b5b2a8'), doorX, 0.55, frontZ + 1.1);
  addBox(g, 2.2, 2.3, 0.12, M().doorWood, doorX, 1.6, frontZ + 0.08, { cast: false });
  addBox(g, 3.0, 0.18, 1.2, M().trim, doorX, 2.9, frontZ + 0.7);
  const sign = signPlane('ОБЩЕЖИТИЕ', { bg: '#2f5f8f', fg: '#fff7e8', border: '#d8e6f2', width: 384, height: 110 }, 3.2, 0.92);
  sign.position.set(doorX, 3.35, frontZ + 0.16); g.add(sign);
  addBox(g, 0.1, 1.5, 0.1, M().metalDark, -6.4, 0.9, 2.9);
  addBox(g, 1.6, 1.0, 0.08, M().trim, -6.4, 1.75, 2.9);
  // yard: parking, bikes, bins, trees
  addParkingLot(g, 'dorm', { pad: '#4b4e50' });
  addDriveway(g, doorX, 1.25, 2.25, 1.7, concreteMat('#c4c1b6'));
  for (const bx of [-5.4, -3.6]) {
    addCyl(g, 0.04, 0.04, 1.5, M().metalDark, bx, 0.75, 6.2, { seg: 5, rz: Math.PI / 2, cast: false });
    addCyl(g, 0.5, 0.5, 0.07, M().metalDark, bx + 0.45, 0.5, 6.2, { seg: 10, cast: false });
  }
  for (const bx of [4.6, 5.3]) addBox(g, 0.8, 1.2, 0.8, M().green, bx, 0.6, 6.4);
  addTree(g, -7.0, -6.2, 0.8, variant, 0.05);
  addTree(g, 7.0, -6.0, 0.72, variant + 1, 0.05);
  addLampPost(g, 6.8, 6.9, 3.2);
  return g;
}

function buildBrezhnevka(variant = 0) {
  const g = new THREE.Group();
  const bodyW = 11.0, bodyD = 8.5, floors = 9, floorH = 2.82;
  const bodyH = floors * floorH;
  const cz = -2.85, frontZ = cz + bodyD / 2;
  addBox(g, bodyW + 0.4, 0.5, bodyD + 0.4, M().foundation, 0, 0.25, cz);
  const body = facadeBox(bodyW, bodyH, bodyD, { style: 'panel', baysX: 6, floors, seed: 97 + variant * 7, doorBay: 2 });
  body.position.set(0, 0.45 + bodyH / 2, cz); g.add(body);
  addBox(g, bodyW + 0.55, 0.32, bodyD + 0.55, concreteMat('#b7b4a9'), 0, 0.45 + bodyH + 0.14, cz);
  addFlatRoofDetails(g, bodyW, bodyD, 0.45 + bodyH + 0.32, cz, variant);
  // lift/stair tower on the left, protruding past the facade
  const liftW = 2.5, liftD = 3.0;
  addBox(g, liftW, bodyH + 1.2, liftD, concreteMat('#c2beb1'), -bodyW / 2 - 0.7, (bodyH + 1.2) / 2, cz - 0.8);
  addBox(g, liftW + 0.4, 0.3, liftD + 0.4, M().roofDark, -bodyW / 2 - 0.7, bodyH + 1.32, cz - 0.8);
  for (let f = 0; f < floors; f++) {
    addBox(g, 0.9, 1.0, 0.08, M().glass, -bodyW / 2 - 0.7, 1.4 + f * floorH, cz - 0.8 + liftD / 2 + 0.02, { cast: false });
  }
  // loggia stacks on the right side
  for (let f = 1; f < floors; f++) {
    const y = 0.45 + f * floorH + 0.1;
    for (const bx of [1.8, 4.05]) {
      addBox(g, 1.75, 0.13, 0.9, concreteMat('#c6c2b6'), bx, y, frontZ + 0.42);
      addBox(g, 1.75, 0.82, 0.06, concreteMat('#9aa0a0'), bx, y + 0.47, frontZ + 0.9, { cast: false });
    }
  }
  // ground-floor shop with awning
  addBox(g, 4.2, 2.4, 0.12, M().glassWarm, 3.05, 1.65, frontZ + 0.05, { cast: false });
  addBox(g, 4.4, 0.16, 1.0, M().awning, 3.05, 3.0, frontZ + 0.55);
  const sign = signPlane('ПРОДУКТЫ', { bg: '#1f6f8f', fg: '#fff6df', sub: '24 ЧАСА', border: '#ccecf4', width: 512, height: 180 }, 4.6, 1.55);
  sign.position.set(3.05, 3.85, frontZ + 0.08); g.add(sign);
  // entrance
  addBox(g, 2.5, 0.2, 1.7, concreteMat('#b9b6aa'), -0.4, 0.4, frontZ + 0.9);
  addBox(g, 1.45, 2.2, 0.1, M().doorWood, -0.4, 1.45, frontZ + 0.06, { cast: false });
  addBox(g, 2.4, 0.18, 1.0, M().trim, -0.4, 2.75, frontZ + 0.45);
  // grounds
  addParkingLot(g, 'brezhnevka', { pad: '#3c4248' });
  addDriveway(g, -0.4, 1.3, 2.2, 1.8, concreteMat('#c4c1b6'));
  bench(g, -6.2, 1.6, 0.3); bench(g, 6.2, 1.6, -0.3);
  for (const x of [-7.0, 7.0]) addTree(g, x, -6.1, 0.9, variant + (x > 0 ? 1 : 0), 0.05);
  addShrub(g, 0.6, 1.25, 1.0); addShrub(g, 5.4, 1.25, 0.9);
  for (const x of [-6.6, 6.6]) addLampPost(g, x, 6.9, 3.6);
  return g;
}

function buildKiosk(variant = 0) {
  const g = new THREE.Group();
  const bodyW = 4.4, bodyD = 2.9, bodyH = 2.75;
  const cz = -1.0, frontZ = cz + bodyD / 2;
  addBox(g, bodyW + 0.3, 0.18, bodyD + 0.3, concreteMat('#b9b5aa'), 0, 0.09, cz);
  addBox(g, bodyW, bodyH, bodyD, woodMat('#8f6b45'), 0, 0.18 + bodyH / 2, cz);
  addBox(g, bodyW + 0.35, 0.24, bodyD + 0.35, M().roofDark, 0, 0.18 + bodyH + 0.12, cz);
  // serving window and counter
  addBox(g, 2.6, 1.15, 0.12, M().glassWarm, -0.3, 1.85, frontZ + 0.06, { cast: false });
  addBox(g, 2.9, 0.16, 0.45, M().trim, -0.3, 1.25, frontZ + 0.25);
  addBox(g, 2.7, 0.72, 0.05, M().metalDark, -0.3, 1.85, frontZ + 0.13, { cast: false });
  // striped awning
  for (let i = 0; i < 5; i++) {
    addBox(g, 1.02, 0.12, 1.25, i % 2 ? M().trim : M().awning, -2.06 + i * 1.03, 2.7, frontZ + 0.5, { rx: 0.28 });
  }
  addBox(g, 5.2, 0.1, 0.1, M().metalDark, 0, 2.55, frontZ + 1.1, { cast: false });
  // signs
  const sign = signPlane('ПРОДУКТЫ', { bg: '#c53a2f', fg: '#fff7e8', sub: 'ЛАРЁК · 24 ЧАСА', border: '#ffe2b0', width: 512, height: 170 }, 3.4, 1.15);
  sign.position.set(0, 3.35, frontZ + 0.02); g.add(sign);
  addBox(g, 3.55, 1.22, 0.12, M().metalDark, 0, 3.35, frontZ - 0.1);
  // crates, fridge and bin
  addBox(g, 0.75, 0.6, 0.75, M().blue, 2.55, 0.48, frontZ + 0.55);
  for (let i = 0; i < 3; i++) addBox(g, 0.62, 0.34, 0.44, woodMat('#b08a5c'), -2.7 + i * 0.7, 0.35, 3.1);
  addCyl(g, 0.28, 0.24, 0.85, M().metalDark, 3.2, 0.6, 3.0, { seg: 10 });
  addTree(g, -3.1, -2.9, 0.55, variant, 0.05);
  addParkingLot(g, 'kiosk', { pad: '#3b4147' });
  return g;
}

function buildBath(variant = 0) {
  const g = new THREE.Group();
  const bodyW = 10.2, bodyD = 7.2, floorH = 3.15, floors = 2;
  const bodyH = floorH * floors;
  const cz = -2.55, frontZ = cz + bodyD / 2;
  addBox(g, bodyW + 0.4, 0.45, bodyD + 0.4, M().foundation, 0, 0.225, cz);
  addBox(g, bodyW, bodyH, bodyD, brickMat('#98513d'), 0, 0.45 + bodyH / 2, cz);
  addBox(g, bodyW + 0.5, 0.3, bodyD + 0.5, concreteMat('#b6b1a4'), 0, 0.45 + bodyH + 0.15, cz);
  // roof with raised vent lantern
  addBox(g, bodyW + 0.9, 0.22, bodyD + 0.9, M().roofDark, 0, 0.45 + bodyH + 0.36, cz);
  addBox(g, 3.4, 1.0, 2.2, concreteMat('#c0bbae'), 0, 0.45 + bodyH + 0.9, cz - 0.4);
  addBox(g, 3.7, 0.2, 2.5, M().roofDark, 0, 0.45 + bodyH + 1.45, cz - 0.4);
  for (let i = 0; i < 3; i++) addBox(g, 0.55, 0.8, 0.1, M().metalDark, -1.0 + i * 1.0, 0.45 + bodyH + 0.85, cz - 0.4 + 1.15, { cast: false });
  // windows with white frames (two rows)
  for (let f = 0; f < floors; f++) {
    for (let i = 0; i < 4; i++) {
      const wx = -3.8 + i * 2.5, wy = 1.75 + f * floorH;
      addBox(g, 1.05, 1.25, 0.08, M().frame, wx, wy, frontZ + 0.03, { cast: false });
      addBox(g, 0.88, 1.08, 0.1, M().glassWarm, wx, wy, frontZ + 0.07, { cast: false });
      addBox(g, 0.06, 1.08, 0.12, M().frame, wx, wy, frontZ + 0.1, { cast: false });
    }
  }
  // entrance portico + sign
  addBox(g, 3.0, 0.22, 2.2, concreteMat('#c5c0b3'), 0, 0.46, frontZ + 1.0);
  addBox(g, 1.7, 2.45, 0.12, M().doorWood, 0, 1.65, frontZ + 0.06, { cast: false });
  addBox(g, 3.2, 0.2, 1.2, M().trim, 0, 3.0, frontZ + 0.55);
  const sign = signPlane('БАНЯ', { bg: '#8a3f2d', fg: '#fff2da', sub: 'ПАРНАЯ · САУНА', border: '#f0d6a8', width: 512, height: 170 }, 4.0, 1.35);
  sign.position.set(0, 3.75, frontZ + 0.08); g.add(sign);
  addBox(g, 4.15, 1.42, 0.12, M().metalDark, 0, 3.75, frontZ - 0.02);
  // tall brick chimney
  addCyl(g, 0.62, 0.82, 7.4, brickMat('#8d4837'), -bodyW / 2 - 0.35, 3.9, cz - 1.1, { seg: 12 });
  addCyl(g, 0.9, 0.78, 0.4, M().trim, -bodyW / 2 - 0.35, 7.7, cz - 1.1, { seg: 12 });
  // wooden sauna annex
  addBox(g, 3.2, 3.2, 4.4, woodMat('#8a623d'), bodyW / 2 + 1.2, 1.6, cz + 0.4);
  addGable(g, 3.8, 1.1, 4.9, roofMat('dark'), bodyW / 2 + 1.2, 3.2, cz + 0.4);
  // steam puffs
  const steam = new THREE.MeshStandardMaterial({ color: 0xf2f7f8, transparent: true, opacity: 0.4, roughness: 1, depthWrite: false });
  for (let i = 0; i < 4; i++) addSphere(g, 0.7 - i * 0.11, steam, -bodyW / 2 - 0.35 + i * 0.4, 8.2 + i * 0.75, cz - 1.1 - i * 0.2, { cast: false });
  // grounds, fence and parking
  addParkingLot(g, 'bath', { pad: '#4a4a48' });
  addDriveway(g, 0, 1.35, 2.4, 2.0, concreteMat('#c6bfae'));
  addTree(g, -7.0, -6.3, 0.85, variant, 0.05);
  addTree(g, 7.0, -6.1, 0.8, variant + 1, 0.05);
  addTree(g, 7.2, 1.2, 0.6, 2, 0.05);
  bench(g, -5.8, 2.1, 0.3);
  addLampPost(g, 5.2, 6.8, 3.4);
  return g;
}

function buildStalin(variant = 0) {
  const g = new THREE.Group();
  const baseH = 0.45;
  const floorH = 2.95;
  // side wings first (6 floors), then central tower (7 floors)
  const wingW = 5.2, wingD = 7.9, wingFloors = 6;
  const wingH = wingFloors * floorH;
  const wingZ = -3.05;
  for (const sx of [-1, 1]) {
    const wing = facadeBox(wingW, wingH, wingD, { style: 'stalin', baysX: 2, floors: wingFloors, seed: 51 + sx * 3, front: false });
    wing.position.set(sx * 6.45, baseH + wingH / 2, wingZ); g.add(wing);
    addBox(g, wingW + 0.5, 0.35, wingD + 0.5, concreteMat('#cbbd9e'), sx * 6.45, baseH + wingH + 0.05, wingZ);
    addBox(g, wingW + 0.7, 0.55, wingD + 0.7, M().trim, sx * 6.45, baseH + wingH + 0.38, wingZ);
    // balconies along wings
    for (let f = 2; f <= 5; f++) for (const k of [-1, 1]) {
      const bx = sx * 6.45 + (k === -1 ? -1.15 : 1.15);
      const y = baseH + (f - 1) * floorH + 0.3;
      addBox(g, 1.35, 0.13, 0.7, M().trim, bx, y, wingZ + wingD / 2 + 0.34);
      addBox(g, 1.35, 0.62, 0.06, M().metalDark, bx, y + 0.34, wingZ + wingD / 2 + 0.67, { cast: false });
    }
  }
  // central block
  const cW = 7.6, cD = 8.7, cFloors = 7, cH = cFloors * floorH;
  const cZ = -2.65, frontZ = cZ + cD / 2;
  const block = facadeBox(cW, cH, cD, { style: 'stalin', baysX: 3, floors: cFloors, seed: 59, doorBay: 1 });
  block.position.set(0, baseH + cH / 2, cZ); g.add(block);
  addBox(g, cW + 0.55, 0.38, cD + 0.55, concreteMat('#cbbd9e'), 0, baseH + cH + 0.05, cZ);
  addBox(g, cW + 0.85, 0.58, cD + 0.85, M().trim, 0, baseH + cH + 0.42, cZ);
  // middle section cornice / upper tier
  const tierH = 2.55;
  const tier = facadeBox(4.7, tierH, 4.6, { style: 'stalin', baysX: 2, floors: 1, seed: 67, front: false });
  tier.position.set(0, baseH + cH + 0.75 + tierH / 2, cZ - 0.35); g.add(tier);
  addBox(g, 5.2, 0.3, 5.1, M().trim, 0, baseH + cH + 0.75 + tierH + 0.1, cZ - 0.35);
  // golden spire
  addRoofMat(g, roofMat('green'), pyramidGeometry(4.9, 2.3, 4.8), 0, baseH + cH + 0.75 + tierH + 0.25, cZ - 0.35);
  addCyl(g, 0.12, 0.2, 4.4, M().gold, 0, baseH + cH + 0.75 + tierH + 0.25 + 2.3 + 2.0, cZ - 0.35, { seg: 6 });
  const starMat = new THREE.MeshStandardMaterial({ color: 0xe8b23a, metalness: 0.75, roughness: 0.25, emissive: 0x8a5a10, emissiveIntensity: 0.6 });
  addSphere(g, 0.32, starMat, 0, baseH + cH + 0.75 + tierH + 0.25 + 2.3 + 4.2, cZ - 0.35, { cast: false });
  // grand portico
  const portY = baseH;
  addBox(g, 6.9, 0.65, 2.7, concreteMat('#d3c7aa'), 0, portY + 0.25, frontZ + 0.95);
  addBox(g, 2.8, 0.22, 0.7, concreteMat('#c2b79d'), 0, 0.22, frontZ + 2.55);
  for (let i = 0; i < 4; i++) {
    const x = -2.55 + i * 1.7;
    addCyl(g, 0.3, 0.36, 8.1, M().trim, x, portY + 0.55 + 4.05, frontZ + 1.25, { seg: 12 });
    addBox(g, 0.85, 0.28, 0.85, M().trim, x, portY + 0.55 + 8.1, frontZ + 1.25);
    addBox(g, 0.9, 0.26, 0.9, M().trim, x, portY + 0.62, frontZ + 1.25);
  }
  addBox(g, 7.0, 0.85, 2.1, M().trim, 0, portY + 0.55 + 8.35, frontZ + 0.95);
  const ped = addGable(g, 2.2, 1.75, 7.2, M().trim, 0, portY + 0.55 + 8.78, frontZ + 0.95);
  ped.rotation.y = Math.PI / 2;
  // arch pediment relief + huge door
  addBox(g, 1.95, 2.85, 0.14, M().doorWood, 0, baseH + 1.45, frontZ + 0.05, { cast: false });
  addSphere(g, 0.5, M().glassWarm, 0, baseH + 2.25, frontZ + 0.14, { cast: false });
  addBox(g, 2.55, 0.2, 0.25, M().trim, 0, baseH + 2.92, frontZ + 0.06, { cast: false });
  // parking & plaza
  addParkingLot(g, 'stalin', { pad: '#3c4248' });
  addDriveway(g, 0, 1.55, 2.55, 2.2, concreteMat('#c9c5b9'));
  for (const x of [-10.4, -5.2, 5.2, 10.4]) {
    addTree(g, x, -6.2, 0.85, variant + (x > 0 ? 1 : 0), 0.05);
    addLampPost(g, x * 0.92, 7.15, 3.4);
  }
  bench(g, -8.2, 2.25, 0.25); bench(g, 8.2, 2.25, -0.25);
  addFlowerBed(g, -7.2, 2.2, 1.6, 0.75);
  addFlowerBed(g, 7.2, 2.2, 1.6, 0.75);
  return g;
}

function buildMetropolis(variant = 0) {
  const g = new THREE.Group();
  const podiumW = 16.8, podiumD = 10.4, podiumH = 5.8;
  const pz = -3.45, pFront = pz + podiumD / 2;
  addBox(g, podiumW + 0.4, 0.35, podiumD + 0.4, M().foundation, 0, 0.175, pz);
  const podium = facadeBox(podiumW, podiumH, podiumD, { style: 'podium', baysX: 7, floors: 1, seed: 41, front: true });
  podium.position.set(0, 0.3 + podiumH / 2, pz); g.add(podium);
  addBox(g, podiumW + 0.55, 0.35, podiumD + 0.55, M().roofDark, 0, 0.3 + podiumH + 0.15, pz);
  // podium parapet + glass canopy
  addBox(g, podiumW + 0.7, 0.5, 0.28, M().trim, 0, 0.3 + podiumH + 0.5, pz + podiumD / 2 + 0.06);
  addBox(g, podiumW + 0.7, 0.5, 0.28, M().trim, 0, 0.3 + podiumH + 0.5, pz - podiumD / 2 - 0.06);
  addBox(g, 0.28, 0.5, podiumD + 0.7, M().trim, podiumW / 2 + 0.06, 0.3 + podiumH + 0.5, pz);
  addBox(g, 0.28, 0.5, podiumD + 0.7, M().trim, -podiumW / 2 - 0.06, 0.3 + podiumH + 0.5, pz);
  addBox(g, 6.4, 0.22, 1.55, M().metalDark, 0, 0.3 + 3.7, pFront + 0.55);
  addBox(g, 6.0, 0.1, 1.4, M().glass, 0, 0.3 + 3.57, pFront + 0.55, { cast: false });
  for (const sx of [-3.0, 3.0]) addBox(g, 0.22, 3.55, 0.22, M().metal, sx, 0.3 + 1.78, pFront + 1.08);
  // revolving / glass entrance
  addBox(g, 2.7, 3.3, 0.2, M().metalDark, 0, 0.3 + 1.65, pFront + 0.05, { cast: false });
  addBox(g, 2.3, 2.95, 0.22, M().glass, 0, 0.3 + 1.62, pFront + 0.12, { cast: false });
  addBox(g, 0.08, 2.95, 0.25, M().frame, 0, 0.3 + 1.62, pFront + 0.16, { cast: false });
  // tower
  const towerW = 12.0, towerD = 9.2, towerFloors = 18, floorH = 2.95;
  const towerH = towerFloors * floorH;
  const tz = -4.3;
  const towerBaseY = 0.3 + podiumH + 0.25;
  const tower = facadeBox(towerW, towerH, towerD, { style: 'glass', baysX: 5, floors: towerFloors, seed: 43, front: false });
  tower.position.set(0, towerBaseY + towerH / 2, tz); g.add(tower);
  // corner fins and mechanical bands
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addBox(g, 0.42, towerH + 0.3, 0.42, M().metalDark, sx * (towerW / 2 - 0.1), towerBaseY + towerH / 2, tz + sz * (towerD / 2 - 0.1));
  }
  for (let f = 6; f < towerFloors; f += 6) {
    const y = towerBaseY + f * floorH;
    addBox(g, towerW + 0.35, 0.32, towerD + 0.35, textured('glassband', () => makeCanvasTexture(64, 16, (ctx, W, H) => { ctx.fillStyle = '#9fb2c0'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#41566a'; ctx.fillRect(0, 5, W, 6); })), 0, y, tz);
  }
  // crown / setback
  const crownH = 7.4;
  const crown = facadeBox(8.6, crownH, 6.6, { style: 'glass', baysX: 4, floors: 3, seed: 47, front: false });
  crown.position.set(0, towerBaseY + towerH + crownH / 2, tz); g.add(crown);
  addBox(g, 9.3, 0.42, 7.3, M().metalDark, 0, towerBaseY + towerH + crownH + 0.2, tz);
  // roof fins + spire + beacon
  for (let i = -1; i <= 1; i++) addBox(g, 0.22, 1.9 + (i === 0 ? 1.1 : 0), 0.5, M().metal, i * 2.2, towerBaseY + towerH + crownH + 0.9 + (i === 0 ? 0.5 : 0), tz);
  addCyl(g, 0.08, 0.22, 8.8, M().metal, 0, towerBaseY + towerH + crownH + 0.4 + 4.4, tz, { seg: 8 });
  addCyl(g, 0.03, 0.06, 2.8, M().metalDark, 0, towerBaseY + towerH + crownH + 0.4 + 8.8 + 1.4, tz, { seg: 6 });
  const beaconMat = new THREE.MeshStandardMaterial({ color: 0xff4d4d, emissive: 0xff3030, emissiveIntensity: 1.8, roughness: 0.4 });
  addSphere(g, 0.22, beaconMat, 0, towerBaseY + towerH + crownH + 0.4 + 11.4, tz, { cast: false });
  // podium roof terrace details
  addBox(g, 2.4, 0.55, 1.6, M().metal, -6.8, 0.3 + podiumH + 0.55, pz - 2.8);
  addBox(g, 2.0, 0.35, 1.2, M().concreteDark, 6.6, 0.3 + podiumH + 0.5, pz - 3.0);
  // parking & plaza
  addParkingLot(g, 'metropolis', { pad: '#353b41' });
  addDriveway(g, 0, 1.8, 2.7, 3.6, concreteMat('#bdb9ae'));
  // paving strip in front of podium
  addBox(g, 15.4, 0.08, 1.25, concreteMat('#c6c2b7'), 0, 0.05, pFront + 0.75, { cast: false });
  for (const sx of [-10.5, 10.5]) {
    addTree(g, sx, -8.8, 0.95, variant + (sx > 0 ? 1 : 0), 0.05);
    addTree(g, sx, -4.2, 0.7, 2, 0.05);
    addTree(g, sx, 0.3, 0.7, 0, 0.05);
    addLampPost(g, sx * 0.95, 3.0, 3.5);
    bench(g, sx * 0.72, 1.55, sx > 0 ? -0.4 : 0.4);
  }
  addTree(g, -9.8, -11.0, 0.8, 1, 0.05);
  addTree(g, 9.8, -11.0, 0.8, 2, 0.05);
  addFlowerBed(g, -7.3, pFront + 0.72, 1.3, 0.65);
  addFlowerBed(g, 7.3, pFront + 0.72, 1.3, 0.65);
  return g;
}

// -------------------------------------------------------------------- services
function buildShop(variant = 0) {
  const g = new THREE.Group();
  const bodyW = 11.7, bodyD = 8.2, bodyH = 4.6;
  const cz = -2.95, frontZ = cz + bodyD / 2;
  addBox(g, bodyW + 0.35, 0.3, bodyD + 0.35, M().foundation, 0, 0.15, cz);
  const body = facadeBox(bodyW, bodyH, bodyD, { style: 'podium', baysX: 6, floors: 1, seed: 73, front: true });
  body.position.set(0, 0.28 + bodyH / 2, cz); g.add(body);
  addBox(g, bodyW + 0.5, 0.32, bodyD + 0.5, M().roofDark, 0, 0.28 + bodyH + 0.16, cz);
  addBox(g, bodyW + 0.62, 0.42, 0.26, M().trim, 0, 0.28 + bodyH + 0.38, frontZ + 0.05);
  // roof sign
  const sign = signPlane('ПРОДУКТЫ', { bg: '#c53a2f', fg: '#fff7e8', sub: 'МАГАЗИН У ДОМА', border: '#ffe2b0', width: 640, height: 190 }, 8.4, 2.4);
  sign.position.set(0, 0.28 + bodyH + 1.55, frontZ - 0.35); g.add(sign);
  addBox(g, 8.55, 2.48, 0.16, M().metalDark, 0, 0.28 + bodyH + 1.55, frontZ - 0.48);
  for (const sx of [-3.6, 3.6]) addBox(g, 0.14, 2.2, 0.14, M().metalDark, sx, 0.28 + bodyH + 0.65, frontZ - 0.86, { cast: false });
  // striped awning
  const stripeMats = [M().awning, M().trim];
  for (let i = 0; i < 9; i++) {
    const aw = new THREE.Mesh(UNIT_BOX, stripeMats[i % 2]);
    aw.scale.set(1.22, 0.13, 1.35); aw.position.set(-4.9 + i * 1.225, 3.05, frontZ + 0.55); aw.rotation.x = 0.32;
    aw.castShadow = true; g.add(aw);
  }
  addBox(g, 11.2, 0.14, 0.14, M().metalDark, 0, 2.86, frontZ + 1.13, { cast: false });
  // entrance
  addBox(g, 2.9, 3.0, 0.16, M().metalDark, 0, 1.62, frontZ + 0.06, { cast: false });
  addBox(g, 2.5, 2.68, 0.18, M().glassWarm, 0, 1.55, frontZ + 0.12, { cast: false });
  addBox(g, 0.09, 2.68, 0.2, M().frame, 0, 1.55, frontZ + 0.16, { cast: false });
  addBox(g, 3.4, 0.16, 1.1, M().trim, 0, 3.2, frontZ + 0.62);
  // roof HVAC + skylights
  for (const [x, z] of [[-4.2, -4.4], [-2.6, -4.4], [4.2, -3.5]]) {
    addBox(g, 1.3, 0.75, 1.0, M().metal, x, 0.28 + bodyH + 0.7, z);
    addBox(g, 1.05, 0.08, 0.85, M().metalDark, x, 0.28 + bodyH + 1.11, z, { cast: false });
  }
  addBox(g, 1.7, 0.22, 1.2, M().glass, 1.2, 0.28 + bodyH + 0.44, -4.8);
  // cart corral + bollards
  addBox(g, 2.2, 0.09, 1.0, concreteMat('#c5c1b6'), -5.5, 0.16, 2.5);
  for (const x of [-6.4, -4.6]) addBox(g, 0.12, 1.5, 0.12, M().metal, x, 0.85, 2.5);
  const carts = new THREE.MeshStandardMaterial({ color: 0x9aa3aa, metalness: 0.6, roughness: 0.4 });
  for (let i = 0; i < 4; i++) addBox(g, 0.55, 0.5, 0.85, carts, -6.2 + i * 0.14, 0.55, 2.6, { cast: false });
  for (const x of [-3.4, 3.4, 5.2]) addBox(g, 0.22, 0.75, 0.22, M().yellow, x, 0.38, frontZ + 1.75, { cast: false });
  // parking & grounds
  addParkingLot(g, 'shop', { pad: '#373d43' });
  addDriveway(g, 0, 1.55, 2.7, 2.8, concreteMat('#c7c3b8'));
  addTree(g, -7.0, -6.5, 0.8, variant, 0.05);
  addTree(g, 7.05, -6.5, 0.82, variant + 1, 0.05);
  addTree(g, -6.95, 0.1, 0.55, 2, 0.05);
  addLampPost(g, -7.0, 7.2, 3.4); addLampPost(g, 7.0, 7.2, 3.4);
  bench(g, 6.9, 1.3, -0.4);
  addShrub(g, 5.9, 1.15, 0.85); addShrub(g, -3.95, 1.15, 0.85);
  return g;
}

function cropField(group, x, z, w, d, kind = 'wheat') {
  const soil = M().soil;
  addBox(group, w, 0.12, d, soil, x, 0.08, z, { cast: false });
  const rows = Math.floor(d / 0.72);
  const cropCol = kind === 'wheat' ? 0xd9b24c : 0x6f9d3e;
  const cropMat = new THREE.MeshStandardMaterial({ color: cropCol, roughness: 0.95 });
  for (let r = 0; r < rows; r++) {
    addBox(group, w - 0.35, 0.22, 0.28, cropMat, x, 0.27, z - d / 2 + 0.42 + r * 0.72, { cast: false });
  }
}

function buildFarm(variant = 0) {
  const g = new THREE.Group();
  const red = barnRedMat();
  // barn
  const bx = -5.6, barnW = 6.6, barnD = 6.8, barnH = 4.6, barnZ = -2.75;
  addBox(g, barnW + 0.35, 0.4, barnD + 0.35, M().foundation, bx, 0.2, barnZ);
  addBox(g, barnW, barnH, barnD, red, bx, 0.4 + barnH / 2, barnZ);
  // barn corner trims + door
  const bFront = barnZ + barnD / 2;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(g, 0.2, barnH, 0.2, M().trim, bx + sx * (barnW / 2 - 0.03), 0.4 + barnH / 2, barnZ + sz * (barnD / 2 - 0.03));
  addBox(g, 2.9, 3.15, 0.12, M().trim, bx, 0.4 + 1.58, bFront + 0.02, { cast: false });
  addBox(g, 2.6, 2.9, 0.14, M().darkWood, bx, 0.4 + 1.5, bFront + 0.08, { cast: false });
  // X braces on doors
  for (const ang of [Math.PI / 4, -Math.PI / 4]) {
    for (const sx of [-1, 1]) addBox(g, 0.14, 2.7, 0.08, M().trim, bx + sx * 0.68, 0.4 + 1.5, bFront + 0.18, { rz: ang, cast: false });
  }
  addBox(g, 0.14, 2.9, 0.1, M().trim, bx, 0.4 + 1.5, bFront + 0.2, { cast: false });
  addGable(g, barnW + 0.9, 2.9, barnD + 0.9, roofMat('dark'), bx, 0.4 + barnH, barnZ);
  addBox(g, 0.55, 1.5, 0.55, M().trim, bx, 0.4 + barnH + 2.55, barnZ);
  addGable(g, 0.95, 0.65, 0.95, roofMat('dark'), bx, 0.4 + barnH + 3.25, barnZ);
  // hayloft door
  addBox(g, 1.05, 1.15, 0.1, M().darkWood, bx, 0.4 + barnH + 0.78, barnZ + 0.0, { cast: false });
  addBox(g, 1.25, 0.12, 0.16, M().trim, bx, 0.4 + barnH + 1.38, barnZ, { cast: false });
  // silo
  const sx = -10.35, sz = -3.2;
  addCyl(g, 1.35, 1.45, 0.5, concreteMat('#a9a59b'), sx, 0.25, sz, { seg: 16 });
  addCyl(g, 1.25, 1.25, 9.6, concreteMat('#d6d2c6'), sx, 0.5 + 4.8, sz, { seg: 16 });
  for (const y of [3.2, 6.2, 9.1]) addCyl(g, 1.29, 1.29, 0.18, M().metalDark, sx, y, sz, { seg: 16, cast: false });
  addSphere(g, 1.25, M().metal, sx, 10.1, sz, { cast: false }).scale.y = 0.62;
  addCyl(g, 0.25, 0.32, 0.55, M().metalDark, sx, 11.0, sz, { seg: 8 });
  // farmhouse
  const fx = 7.6, fz = -2.95, fw = 5.2, fd = 3.6, fh = 3.0, ffront = fz + fd / 2;
  addBox(g, fw + 0.3, 0.35, fd + 0.3, M().foundation, fx, 0.175, fz);
  addBox(g, fw, fh, fd, textured('plaster:white', () => makeCanvasTexture(64, 64, (ctx, W, H) => { ctx.fillStyle = '#eee7d8'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 25; i++) { ctx.fillStyle = 'rgba(120,110,90,0.04)'; ctx.fillRect((i * 19) % W, (i * 31) % H, 9, 3); } })), fx, 0.35 + fh / 2, fz);
  addGable(g, fw + 0.95, 1.65, fd + 0.85, roofMat('green'), fx, 0.35 + fh, fz);
  addBox(g, 0.5, 1.5, 0.5, brickMat(), fx - fw * 0.3, 0.35 + fh + 0.85, fz - 0.4);
  // house windows (offset from local group origin: manually add)
  const win = new THREE.MeshStandardMaterial({ color: 0x38536a, roughness: 0.25, metalness: 0.3 });
  const frameM = M().frame;
  for (const wx of [-1.45, 1.35]) {
    addBox(g, 0.98, 1.18, 0.1, frameM, fx + wx, 1.95, ffront + 0.02, { cast: false });
    addBox(g, 0.82, 1.0, 0.12, win, fx + wx, 1.95, ffront + 0.06, { cast: false });
    addBox(g, 0.05, 1.0, 0.14, frameM, fx + wx, 1.95, ffront + 0.09, { cast: false });
  }
  addBox(g, 1.0, 1.95, 0.12, M().doorWood, fx, 0.35 + 0.99, ffront + 0.04, { cast: false });
  addBox(g, 2.1, 0.16, 1.0, M().porchWood, fx, 0.4, ffront + 0.55);
  addGable(g, 2.5, 0.5, 1.4, roofMat('green'), fx, 2.55, ffront + 0.42);
  for (const px of [fx - 0.9, fx + 0.9]) addBox(g, 0.12, 2.15, 0.12, M().trim, px, 1.35, ffront + 0.95);
  // fields
  cropField(g, -8.85, 4.15, 5.3, 5.9, 'wheat');
  cropField(g, 8.85, 4.15, 5.3, 5.9, 'corn');
  // fences around fields
  fenceLine(g, -11.75, 1.0, -6.0, 1.0, { h: 0.8, color: 'darkWood' });
  fenceLine(g, 6.0, 1.0, 11.75, 1.0, { h: 0.8, color: 'darkWood' });
  fenceLine(g, 11.75, 1.0, 11.75, 7.55, { h: 0.8, color: 'darkWood' });
  fenceLine(g, 6.0, 1.0, 6.0, 7.55, { h: 0.8, color: 'darkWood' });
  fenceLine(g, -11.75, 7.55, -11.75, 1.0, { h: 0.8, color: 'darkWood' });
  fenceLine(g, -6.0, 1.0, -6.0, 7.55, { h: 0.8, color: 'darkWood' });
  // hay bales
  const hayMat = new THREE.MeshStandardMaterial({ color: 0xd8b65a, roughness: 0.95 });
  addCyl(g, 0.55, 0.55, 1.0, hayMat, 5.6, 0.65, -0.8, { seg: 12, rz: Math.PI / 2, cast: false });
  addCyl(g, 0.5, 0.5, 0.9, hayMat, 5.6, 0.58, 0.6, { seg: 12, rx: Math.PI / 2, cast: false });
  // sign board at entrance
  const sign = signPlane('ФЕРМА', { bg: '#3f6d43', fg: '#fff6df', sub: 'ЭКО-ХОЗЯЙСТВО', border: '#e6d3a4', width: 384, height: 150 }, 3.3, 1.3);
  addBox(g, 3.4, 1.4, 0.12, M().darkWood, 5.5, 2.45, 1.9); sign.position.set(5.5, 2.45, 1.97); g.add(sign);
  addBox(g, 0.16, 2.7, 0.16, M().darkWood, 3.95, 1.35, 1.86); addBox(g, 0.16, 2.7, 0.16, M().darkWood, 7.05, 1.35, 1.86);
  // trees
  addTree(g, 11.0, -6.3, 0.85, variant, 0.05); addTree(g, 3.6, -6.6, 0.7, variant + 1, 0.05); addTree(g, -2.0, -6.5, 0.65, 2, 0.05);
  addParkingLot(g, 'farm', { pad: '#5e5a50' });
  addDriveway(g, 1.2, 1.45, 2.6, 1.6, concreteMat('#c6bfa9'));
  return g;
}

function buildFactory(variant = 0) {
  const g = new THREE.Group();
  const hallW = 14.6, hallD = 8.0, hallH = 6.5, hx = -2.6, hz = -2.9;
  const hFront = hz + hallD / 2;
  const conc = concreteMat('#b9b5aa');
  addBox(g, hallW + 0.4, 0.45, hallD + 0.4, M().foundation, hx, 0.22, hz);
  addBox(g, hallW, hallH, hallD, conc, hx, 0.45 + hallH / 2, hz);
  // brick pilasters + high industrial windows
  for (let i = 0; i < 6; i++) {
    const px = hx - hallW / 2 + 0.35 + i * (hallW - 0.7) / 5;
    addBox(g, 0.45, hallH, 0.22, brickMat(), px, 0.45 + hallH / 2, hFront + 0.08);
    if (i < 5) {
      const wx = hx - hallW / 2 + (i + 0.5) * (hallW / 5);
      addBox(g, 1.85, 1.25, 0.12, M().frame, wx, 0.45 + hallH - 1.65, hFront + 0.05, { cast: false });
      for (let k = -1; k <= 1; k++) addBox(g, 0.52, 1.1, 0.14, M().glass, wx + k * 0.6, 0.45 + hallH - 1.65, hFront + 0.09, { cast: false });
    }
  }
  // industrial band
  addBox(g, hallW + 0.3, 0.45, hallD + 0.3, M().metalDark, hx, 0.45 + hallH - 0.5, hz);
  // sawtooth style roof (three gables)
  for (let i = 0; i < 3; i++) {
    const rx = hx - hallW / 2 + hallW / 6 + i * hallW / 3;
    addGable(g, hallW / 3 + 0.25, 1.45, hallD + 0.7, roofMat('metal'), rx, 0.45 + hallH + 0.22, hz);
  }
  // sliding gate + loading dock
  addBox(g, 4.2, 3.9, 0.16, M().metalDark, hx - 2.4, 0.45 + 1.95, hFront + 0.1, { cast: false });
  for (let i = 0; i < 6; i++) addBox(g, 3.9, 0.08, 0.18, M().metal, hx - 2.4, 0.85 + i * 0.6, hFront + 0.14, { cast: false });
  addBox(g, 5.4, 0.5, 1.7, concreteMat('#a5a196'), hx - 2.4, 0.25, hFront + 0.85);
  // sign
  const sign = signPlane('ЗАВОД', { bg: '#2d4d68', fg: '#f6f2e8', sub: 'ПРОИЗВОДСТВО', border: '#d7b56b', width: 512, height: 170 }, 6.0, 1.95);
  sign.position.set(hx + 2.6, 0.45 + hallH + 1.25, hFront + 0.25); g.add(sign);
  addBox(g, 6.2, 2.05, 0.2, brickMat(), hx + 2.6, 0.45 + hallH + 1.25, hFront + 0.1);
  // chimney
  const cx = 8.9, cz = -4.6;
  addBox(g, 2.6, 2.4, 2.6, concreteMat('#9f9b91'), cx, 1.2, cz);
  addCyl(g, 1.0, 1.35, 12.5, brickMat('#9c4f3a'), cx, 2.4 + 6.25, cz, { seg: 14 });
  for (let i = 0; i < 4; i++) {
    const y = 2.4 + 10.6 + i * 1.08;
    addCyl(g, 0.96 - i * 0.03, 0.99 - i * 0.03, 0.55, i % 2 === 0 ? M().trim : M().red, cx, y, cz, { seg: 14, cast: false });
  }
  addCyl(g, 1.25, 1.05, 0.45, M().metalDark, cx, 17.5, cz, { seg: 14 });
  // smoke puffs
  const smokeMat = new THREE.MeshStandardMaterial({ color: 0xf1f1ee, transparent: true, opacity: 0.42, roughness: 1, depthWrite: false });
  for (let i = 0; i < 4; i++) {
    const s = addSphere(g, 0.9 + i * 0.35, smokeMat, cx + i * 0.85 + Math.sin(i * 2) * 0.4, 18.4 + i * 1.15, cz - 0.2 - i * 0.45, { cast: false });
    s.renderOrder = 2;
  }
  // storage tanks + pipes
  for (const [tx, tz, r, h] of [[7.6, 0.4, 1.35, 5.0], [10.25, 1.45, 1.15, 4.4]]) {
    addCyl(g, r, r, h, textured('tank', () => makeCanvasTexture(64, 64, (ctx, W, H) => { ctx.fillStyle = '#c7ccd0'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgba(70,80,90,0.18)'; ctx.fillRect(0, 22, W, 4); }), { metalness: 0.45, roughness: 0.45 }), tx, 0.3 + h / 2, tz, { seg: 18 });
    addCyl(g, r + 0.08, r + 0.08, 0.22, M().metalDark, tx, 0.5 + h, tz, { seg: 18 });
    addCyl(g, 0.12, 0.12, 2.6, M().metal, tx, 0.55 + h + 1.3, tz - 0.4, { seg: 6 });
  }
  addCyl(g, 0.22, 0.22, 3.6, M().metal, 6.4, 3.5, 1.1, { seg: 8, rz: Math.PI / 2 });
  addCyl(g, 0.22, 0.22, 2.3, M().metal, 4.8, 3.5, 1.1, { seg: 8, rz: Math.PI / 2 });
  // control gatehouse
  addBox(g, 2.2, 2.6, 2.0, concreteMat('#c6c2b7'), 5.9, 1.3, 2.0);
  addBox(g, 2.5, 0.2, 2.3, M().roofDark, 5.9, 2.7, 2.0);
  addBox(g, 1.5, 1.0, 0.1, M().glass, 5.9, 1.7, 3.02, { cast: false });
  // perimeter fence
  fenceLine(g, -11.7, -7.55, 11.7, -7.55, { h: 1.15, color: 'darkWood' });
  fenceLine(g, -11.7, -7.55, -11.7, 7.55, { h: 1.15, color: 'darkWood' });
  fenceLine(g, 11.7, -7.55, 11.7, 1.0, { h: 1.15, color: 'darkWood' });
  // barrier at entrance
  for (const x of [-12.8 + 2.2, 5.3]) addBox(g, 0.22, 1.15, 0.22, M().yellow, x, 0.58, 7.2, { cast: false });
  addBox(g, 2.5, 0.16, 0.16, M().red, 4.1, 1.05, 7.2, { cast: false });
  addParkingLot(g, 'factory', { pad: '#41474d' });
  addDriveway(g, -2.5, 1.35, 2.7, 2.6, concreteMat('#aca89e'));
  addTree(g, 11.0, -6.6, 0.65, variant, 0.05); addTree(g, -11.0, -6.6, 0.6, variant + 1, 0.05);
  return g;
}

function buildBusStop() {
  const g = new THREE.Group();
  // concrete platform
  addBox(g, 6.9, 0.14, 4.4, concreteMat('#c6c2b7'), 0, 0.07, -1.25, { cast: false });
  addBox(g, 7.2, 0.11, 0.26, M().yellow, 0, 0.055, 0.98, { cast: false });
  // shelter posts
  for (const x of [-2.85, 2.85]) for (const z of [-2.9, -0.7]) addBox(g, 0.14, 2.7, 0.14, M().metalDark, x, 1.35, z);
  // roof with yellow fascia
  addBox(g, 6.5, 0.17, 2.75, M().metalDark, 0, 2.76, -1.8);
  addBox(g, 6.56, 0.26, 0.16, M().yellow, 0, 2.72, -0.42);
  addBox(g, 6.2, 0.1, 2.5, M().glass, 0, 2.67, -1.8, { cast: false });
  // back glass wall + side panels + ad lightbox
  const shelterGlass = new THREE.MeshStandardMaterial({ color: 0xaed9e6, transparent: true, opacity: 0.34, roughness: 0.12, metalness: 0.25, depthWrite: false });
  addBox(g, 5.6, 2.25, 0.08, shelterGlass, 0, 1.45, -2.92, { cast: false });
  addBox(g, 5.75, 0.12, 0.14, M().metalDark, 0, 2.56, -2.92, { cast: false });
  addBox(g, 5.75, 0.12, 0.14, M().metalDark, 0, 0.38, -2.92, { cast: false });
  for (const sx of [-1, 1]) {
    addBox(g, 0.08, 2.25, 2.1, shelterGlass, sx * 2.85, 1.45, -1.8, { cast: false });
    addBox(g, 0.12, 0.12, 2.2, M().metalDark, sx * 2.85, 2.56, -1.8, { cast: false });
  }
  // ad lightbox on left side
  const ad = signPlane('ГОРОД', { bg: '#2f6f8f', fg: '#ffffff', sub: 'ЖИВИ УДОБНО', border: '#ffd27a', width: 256, height: 384 }, 1.25, 1.9);
  ad.position.set(-1.45, 1.45, -2.86); g.add(ad);
  // bench
  bench(g, 1.35, -2.2, 0);
  // stop pole with sign
  addCyl(g, 0.07, 0.08, 3.2, M().metalDark, 3.35, 1.6, -0.25, { seg: 8 });
  const busSign = signPlane('А', { bg: '#f2b632', fg: '#1d2126', sub: 'АВТОБУС', border: '#1d2126', width: 256, height: 256 }, 1.15, 1.15);
  busSign.position.set(3.35, 2.75, -0.19); g.add(busSign);
  const busSign2 = busSign.clone(); busSign2.rotation.y = Math.PI; busSign2.position.z = -0.31; g.add(busSign2);
  // timetable board
  addBox(g, 0.75, 1.0, 0.07, M().trim, 2.35, 1.65, -2.55);
  addBox(g, 0.62, 0.82, 0.08, M().frame, 2.35, 1.65, -2.52, { cast: false });
  // small bin + planter
  addCyl(g, 0.24, 0.2, 0.75, M().metalDark, -2.55, 0.5, 0.3, { seg: 10 });
  addTree(g, 3.1, 0.25, 0.56, 1, 0.05);
  // bay asphalt near the road edge
  addBox(g, 7.4, 0.07, 2.9, textured('lot:#343a40', () => makeCanvasTexture(128, 128, (ctx, W, H) => { ctx.fillStyle = '#343a40'; ctx.fillRect(0, 0, W, H); }), { roughness: 0.95 }), 0, 0.035, 2.5, { cast: false });
  addBox(g, 2.3, 0.04, 0.22, M().yellow, 0, 0.09, 1.45, { cast: false });
  return g;
}

export function createBuildingMesh(type, variant = 0) {
  let g;
  switch (type) {
    case 'cottage': g = buildCottage(variant); break;
    case 'townhouse': g = buildTownhouse(); break;
    case 'three': g = buildThree(variant); break;
    case 'panel': g = buildPanel(variant); break;
    case 'dorm': g = buildDorm(variant); break;
    case 'stalin': g = buildStalin(variant); break;
    case 'brezhnevka': g = buildBrezhnevka(variant); break;
    case 'metropolis': g = buildMetropolis(variant); break;
    case 'shop': g = buildShop(variant); break;
    case 'kiosk': g = buildKiosk(variant); break;
    case 'farm': g = buildFarm(variant); break;
    case 'bath': g = buildBath(variant); break;
    case 'factory': g = buildFactory(variant); break;
    case 'busstop': g = buildBusStop(); break;
    default: g = new THREE.Group();
  }
  g.traverse(o => {
    if (o.isMesh) { o.castShadow = o.castShadow !== false; o.receiveShadow = true; }
  });
  g.userData.type = type;
  return g;
}

export function buildingVariant(id) {
  let h = 0;
  const s = String(id ?? 'x');
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h) % 3;
}
