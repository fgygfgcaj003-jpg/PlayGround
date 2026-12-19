import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function mergeAll(parts) {
  return mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)), false);
}

export const SCHEMES = {
  ally: {
    hull: 0x5c663c, hullDark: 0x3d4629, accent: 0xb8912f, track: 0x24241f,
    metal: 0x7d8177, glass: 0x86b8c9, rubber: 0x1c1c18, marking: 0x8fd4ff,
  },
  enemy: {
    hull: 0x8b7a52, hullDark: 0x5e5236, accent: 0xa23c2e, track: 0x2a2720,
    metal: 0x8d897c, glass: 0x6f9aa8, rubber: 0x1f1d18, marking: 0xff5a4a,
  },
};

function mat(color, opts = {}) {
  return new THREE.MeshLambertMaterial({ color, ...opts });
}

function palette(scheme) {
  const s = SCHEMES[scheme] || SCHEMES.ally;
  return {
    hull: mat(s.hull),
    hullDark: mat(s.hullDark),
    accent: mat(s.accent),
    track: mat(s.track),
    metal: mat(s.metal),
    glass: mat(s.glass, { transparent: true, opacity: 0.62, emissive: 0x0d2530 }),
    rubber: mat(s.rubber),
    marking: mat(s.marking),
  };
}

function box(w, h, d, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rx || ry || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)));
  g.translate(x, y, z);
  return g;
}

function cyl(rt, rb, h, seg, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg);
  if (rx || ry || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)));
  g.translate(x, y, z);
  return g;
}

function meshOf(parts, material) {
  if (!parts.length) return null;
  const geo = mergeAll(parts, false);
  const m = new THREE.Mesh(geo, material);
  m.matrixAutoUpdate = false;
  return m;
}

function addMerged(group, parts, material) {
  const m = meshOf(parts, material);
  if (m) group.add(m);
  return m;
}

/* ============================ TANK ============================ */
export function buildTank(scheme = 'ally') {
  const P = palette(scheme);
  const group = new THREE.Group();
  const hull = [];
  const dark = [];
  const tracks = [];
  const metal = [];

  hull.push(box(3.8, 1.0, 7.4, 0, 1.15, 0));
  hull.push(box(4.2, 0.7, 6.0, 0, 1.9, 0.15));
  hull.push(box(4.15, 2.2, 0.38, 0, 1.7, -2.95, 0.5));
  hull.push(box(3.7, 0.4, 1.5, 0, 2.35, 2.9));
  hull.push(box(0.5, 0.35, 2.2, 0, 2.45, -2.2));
  // side skirts / fenders
  for (const s of [-1, 1]) {
    hull.push(box(0.16, 1.0, 5.6, s * 2.28, 1.25, 0.3));
    hull.push(box(0.8, 0.14, 7.6, s * 2.05, 2.36, 0));
    // tracks
    tracks.push(box(0.9, 1.15, 7.9, s * 2.15, 0.72, 0));
    for (let i = 0; i < 6; i++) {
      tracks.push(cyl(0.58, 0.58, 0.82, 12, s * 2.15, 0.72, -3.05 + i * 1.22, 0, 0, Math.PI / 2));
    }
    tracks.push(cyl(0.78, 0.78, 0.86, 12, s * 2.15, 0.78, -3.55, 0, 0, Math.PI / 2));
    tracks.push(cyl(0.78, 0.78, 0.86, 12, s * 2.15, 0.78, 3.55, 0, 0, Math.PI / 2));
    // tow hooks
    metal.push(box(0.25, 0.25, 0.8, s * 1.2, 1.0, -3.8));
  }
  // rear engine grille + exhaust
  dark.push(box(2.8, 0.12, 1.2, 0, 2.56, 2.55));
  metal.push(cyl(0.28, 0.28, 0.9, 8, -1.55, 1.6, 3.75, Math.PI / 2, 0, 0));
  metal.push(cyl(0.28, 0.28, 0.9, 8, 1.55, 1.6, 3.75, Math.PI / 2, 0, 0));

  addMerged(group, hull, P.hull);
  addMerged(group, dark, P.hullDark);
  addMerged(group, tracks, P.track);
  addMerged(group, metal, P.metal);

  // Turret
  const turret = new THREE.Group();
  turret.position.set(0, 2.55, 0.15);
  const tHull = [];
  const tDark = [];
  tHull.push(box(2.95, 0.85, 3.3, 0, 0.42, 0.05));
  tHull.push(box(2.6, 0.72, 1.1, 0, 0.4, -1.75, -0.1));
  tHull.push(box(2.4, 0.55, 1.1, 0, 0.45, 1.6));
  tHull.push(box(2.1, 0.32, 0.55, 0, 0.92, -1.35));
  // ERA blocks
  for (let i = 0; i < 4; i++) {
    tHull.push(box(0.6, 0.28, 0.5, -1.0 + i * 0.66, 0.42, -2.15, 0, 0, 0));
    tHull.push(box(0.55, 0.28, 0.5, -1.0 + i * 0.66, 0.72, -1.95, 0.25, 0, 0));
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) tHull.push(box(0.18, 0.45, 0.7, s * 1.52, 0.5, -0.6 + i * 0.72));
    // smoke launchers
    for (let i = 0; i < 3; i++) tDark.push(cyl(0.11, 0.11, 0.5, 6, s * 1.35, 0.75, -0.6 + i * 0.3, 0.4, 0, s * 0.4));
  }
  // cupola
  tHull.push(cyl(0.6, 0.68, 0.38, 12, 0.82, 0.98, 0.55));
  tDark.push(cyl(0.42, 0.42, 0.1, 10, 0.82, 1.2, 0.55));
  // commander MG
  metal.push(cyl(0.07, 0.09, 1.5, 6, 0.82, 1.35, 0.0, Math.PI / 2, 0, 0));
  // antenna
  metal.push(cyl(0.025, 0.025, 2.0, 4, 1.2, 1.7, 1.5));
  // stowage
  tDark.push(box(0.5, 0.5, 1.4, -1.25, 0.55, 1.0));
  tDark.push(box(0.5, 0.5, 1.4, 1.25, 0.55, 1.0));

  addMerged(turret, tHull, P.hull);
  addMerged(turret, tDark, P.hullDark);
  addMerged(turret, metal, P.metal);
  addMerged(turret, [box(2.6, 0.25, 0.6, 0, 0.95, 1.2)], P.accent);

  const gunPivot = new THREE.Group();
  gunPivot.position.set(0, 0.46, -1.55);
  const barrelGeo = mergeAll([
    cyl(0.13, 0.19, 5.2, 10, 0, 0, -2.5),
    cyl(0.22, 0.22, 0.55, 10, 0, 0, -4.9),
    box(0.5, 0.16, 0.55, 0, 0, -5.2),
    cyl(0.09, 0.09, 0.8, 8, 0, 0, -5.6),
  ]);
  const barrel = new THREE.Mesh(barrelGeo, P.metal);
  gunPivot.add(barrel);
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0, -6.0);
  gunPivot.add(muzzle);
  turret.add(gunPivot);
  group.add(turret);

  return { group, turret, gunPivot, barrel, muzzle, recoil: 0, kind: 'tank', materials: P };
}

/* ============================ SPAA ============================ */
export function buildSpaa(scheme = 'ally') {
  const P = palette(scheme);
  const group = new THREE.Group();
  const hull = [];
  const dark = [];
  const tracks = [];
  const metal = [];

  hull.push(box(3.6, 0.9, 6.8, 0, 1.05, 0));
  hull.push(box(4.0, 0.6, 5.6, 0, 1.7, 0.1));
  hull.push(box(3.9, 1.8, 0.35, 0, 1.55, -2.65, 0.42));
  for (const s of [-1, 1]) {
    hull.push(box(0.14, 0.9, 5.2, s * 2.16, 1.15, 0.3));
    tracks.push(box(0.85, 1.1, 7.2, s * 2.05, 0.65, 0));
    for (let i = 0; i < 5; i++) tracks.push(cyl(0.55, 0.55, 0.78, 10, s * 2.05, 0.65, -2.7 + i * 1.35, 0, 0, Math.PI / 2));
  }
  addMerged(group, hull, P.hull);
  addMerged(group, tracks, P.track);
  addMerged(group, dark, P.hullDark);

  const turret = new THREE.Group();
  turret.position.set(0, 2.25, 0.25);
  const tHull = [];
  const tDark = [];
  tHull.push(box(2.7, 0.75, 2.6, 0, 0.35, 0));
  tHull.push(box(2.2, 0.4, 1.0, 0, 0.72, -1.3));
  tHull.push(box(2.4, 0.3, 0.8, 0, 0.65, 1.2));
  // radar
  tDark.push(box(0.2, 1.9, 1.6, 0, 1.35, 1.1));
  tHull.push(box(1.9, 1.25, 0.16, 0, 1.5, 1.18, 0.12));
  tDark.push(cyl(0.5, 0.5, 0.22, 12, 0, 1.5, 1.32, Math.PI / 2, 0, 0));
  // mount
  tHull.push(cyl(0.75, 0.85, 0.5, 12, 0, 0.9, -0.9));
  addMerged(turret, tHull, P.hull);
  addMerged(turret, tDark, P.hullDark);

  const gunPivot = new THREE.Group();
  gunPivot.position.set(0, 0.95, -1.0);
  const barrels = [];
  for (const s of [-1, 1]) {
    barrels.push(cyl(0.075, 0.1, 3.1, 8, s * 0.42, 0, -1.5));
    barrels.push(cyl(0.12, 0.12, 0.4, 8, s * 0.42, 0, -3.0));
  }
  const barrelMesh = new THREE.Mesh(mergeAll(barrels), P.metal);
  gunPivot.add(barrelMesh);
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0, -3.2);
  gunPivot.add(muzzle);
  turret.add(gunPivot);
  group.add(turret);

  return { group, turret, gunPivot, barrel: barrelMesh, muzzle, recoil: 0, kind: 'spaa', materials: P };
}

/* ============================ HELICOPTER ============================ */
export function buildHeli(scheme = 'ally') {
  const P = palette(scheme);
  const group = new THREE.Group();
  const body = [];
  const dark = [];
  const metal = [];
  const glass = [];

  body.push(box(2.5, 2.1, 7.2, 0, 0, 0));
  body.push(cyl(0.7, 1.25, 2.4, 12, 0, -0.05, -4.4, Math.PI / 2, 0, 0));
  body.push(box(2.1, 1.5, 1.6, 0, 0.5, -3.6, 0.12));
  glass.push(box(1.85, 1.0, 2.4, 0, 0.62, -2.35));
  glass.push(box(1.5, 0.75, 1.0, 0, 0.5, -3.7, 0.25));
  // tail boom
  body.push(cyl(0.3, 0.55, 7.6, 8, 0, 0.35, 6.4, Math.PI / 2, 0, 0));
  body.push(box(0.22, 2.3, 1.5, 0, 0.9, 10.1, 0.08));
  body.push(box(3.2, 0.16, 1.1, 0, 0.45, 9.3));
  body.push(box(1.4, 0.14, 0.9, 0, 0.2, 10.2, 0, 0, 0.2));
  // stub wings
  body.push(box(5.4, 0.24, 1.7, 0, -0.35, -0.4));
  // engine deck
  body.push(box(1.7, 0.7, 2.4, 0, 1.05, 0.9));
  dark.push(box(1.2, 0.16, 1.0, 0, 1.42, 0.6));
  // exhaust
  metal.push(cyl(0.32, 0.42, 0.9, 8, 0.8, 0.55, 2.4, Math.PI / 2, 0, 0.3));
  // rotor mast
  metal.push(cyl(0.18, 0.24, 1.2, 8, 0, 1.85, 0.35));
  // gun turret
  const gunPivot = new THREE.Group();
  gunPivot.position.set(0, -1.15, -4.2);
  const gunParts = [
    cyl(0.3, 0.36, 0.55, 10, 0, 0, 0, Math.PI / 2, 0, 0),
    cyl(0.07, 0.09, 1.7, 8, 0, 0, -0.9),
  ];
  gunPivot.add(new THREE.Mesh(mergeAll(gunParts), P.metal));
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0, -1.75);
  gunPivot.add(muzzle);
  group.add(gunPivot);

  // rocket pods
  for (const s of [-1, 1]) {
    const pod = cyl(0.45, 0.45, 2.2, 10, s * 2.4, -0.55, -0.7, Math.PI / 2, 0, 0);
    dark.push(pod);
    for (let i = 0; i < 3; i++) {
      dark.push(cyl(0.11, 0.11, 0.3, 6, s * 2.4 - 0.22 + i * 0.22, -0.55, -1.85, Math.PI / 2, 0, 0));
    }
    // missile rail
    metal.push(box(0.18, 0.18, 2.2, s * 1.55, -0.75, -1.1));
    metal.push(cyl(0.09, 0.09, 1.8, 6, s * 1.55, -0.75, -1.2, Math.PI / 2, 0, 0));
  }

  // skids
  for (const s of [-1, 1]) {
    metal.push(cyl(0.08, 0.08, 5.2, 6, s * 1.3, -1.65, -0.4, Math.PI / 2, 0, 0));
    metal.push(cyl(0.07, 0.07, 1.3, 6, s * 1.3, -1.0, -1.6, 0, 0, s * 0.28));
    metal.push(cyl(0.07, 0.07, 1.3, 6, s * 1.3, -1.0, 1.0, 0, 0, s * 0.28));
  }
  // marking stripe
  body.push(box(2.52, 0.2, 1.4, 0, -0.55, 0.4));

  addMerged(group, body, P.hull);
  addMerged(group, dark, P.hullDark);
  addMerged(group, metal, P.metal);
  addMerged(group, glass, P.glass);
  addMerged(group, [box(2.53, 0.22, 1.3, 0, -0.35, 0.2)], P.accent);

  // main rotor
  const rotor = new THREE.Group();
  rotor.position.set(0, 2.45, 0.35);
  const hub = new THREE.Mesh(cyl(0.28, 0.34, 0.4, 8), P.metal);
  rotor.add(hub);
  const bladeParts = [];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const blade = box(0.42, 0.07, 10.5, Math.sin(a) * 5.25, 0.05, Math.cos(a) * 5.25, 0, a, 0);
    bladeParts.push(blade);
  }
  const blades = new THREE.Mesh(mergeAll(bladeParts), mat(0x22251f));
  rotor.add(blades);
  group.add(rotor);

  // tail rotor
  const tailRotor = new THREE.Group();
  tailRotor.position.set(0.55, 0.9, 10.1);
  const trParts = [];
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    trParts.push(box(0.06, 2.4, 0.18, 0, Math.cos(a) * 1.2, Math.sin(a) * 1.2, a, 0, 0));
  }
  tailRotor.add(new THREE.Mesh(mergeAll(trParts), mat(0x22251f)));
  group.add(tailRotor);

  return { group, rotor, tailRotor, gunPivot, muzzle, kind: 'heli', materials: P };
}

/* ============================ JET ============================ */
export function buildJet(scheme = 'ally') {
  const P = palette(scheme);
  const group = new THREE.Group();
  const body = [];
  const dark = [];
  const metal = [];
  const glass = [];

  body.push(cyl(0.9, 0.7, 7.4, 12, 0, 0, 0.4, Math.PI / 2, 0, 0));
  body.push(cyl(0.62, 0.68, 2.4, 12, 0, 0, 3.0, Math.PI / 2, 0, 0));
  const nose = new THREE.ConeGeometry(0.66, 3.2, 12);
  nose.rotateX(-Math.PI / 2);
  nose.translate(0, 0.05, -5.0);
  body.push(nose);
  // intake boxes
  for (const s of [-1, 1]) {
    body.push(box(0.5, 0.6, 2.6, s * 0.82, -0.35, -1.4, 0.05));
    body.push(box(0.38, 0.4, 0.9, s * 0.82, -0.35, -2.9));
  }
  // canopy
  glass.push(box(0.9, 0.55, 2.2, 0, 0.55, -2.6, 0.12));
  glass.push(box(0.55, 0.32, 0.9, 0, 0.82, -1.5));

  // delta wings (custom extruded shapes)
  for (const s of [1, -1]) {
    const wshape = new THREE.Shape();
    if (s > 0) {
      wshape.moveTo(0.55, -1.8);
      wshape.lineTo(5.6, 1.5);
      wshape.lineTo(5.6, 2.5);
      wshape.lineTo(0.55, 3.0);
    } else {
      wshape.moveTo(-0.55, -1.8);
      wshape.lineTo(-0.55, 3.0);
      wshape.lineTo(-5.6, 2.5);
      wshape.lineTo(-5.6, 1.5);
    }
    wshape.closePath();
    const wingGeo = new THREE.ExtrudeGeometry(wshape, { depth: 0.24, bevelEnabled: false });
    wingGeo.rotateX(Math.PI / 2);
    wingGeo.translate(0, 0.08, 0);
    body.push(wingGeo);
  }

  // tail fins
  for (const s of [-1, 1]) {
    body.push(box(0.2, 2.4, 2.6, s * 1.15, 1.1, 3.1, 0, 0, s * 0.18));
    body.push(box(2.2, 0.14, 1.4, s * 1.7, 0.05, 3.6));
  }
  // ventral fins
  for (const s of [-1, 1]) body.push(box(0.14, 0.7, 1.2, s * 0.9, -0.5, 3.2, 0, 0, s * 0.3));
  // engines
  for (const s of [-1, 1]) {
    metal.push(cyl(0.42, 0.5, 1.4, 12, s * 0.55, -0.12, 4.0, Math.PI / 2, 0, 0));
    dark.push(cyl(0.36, 0.36, 0.1, 12, s * 0.55, -0.12, 4.68, Math.PI / 2, 0, 0));
  }
  // missiles
  for (const s of [-1, 1]) {
    metal.push(box(0.18, 0.18, 1.4, s * 3.0, -0.25, 0.4));
    metal.push(cyl(0.09, 0.09, 2.4, 6, s * 3.0, -0.25, 0.3, Math.PI / 2, 0, 0));
    dark.push(cyl(0.1, 0.1, 0.5, 6, s * 3.0, -0.25, -0.95, Math.PI / 2, 0, 0));
  }
  // pitot
  metal.push(cyl(0.03, 0.03, 1.2, 4, 0, 0.05, -6.4, Math.PI / 2, 0, 0));

  addMerged(group, body, P.hull);
  addMerged(group, dark, P.hullDark);
  addMerged(group, metal, P.metal);
  addMerged(group, glass, P.glass);
  // markings
  addMerged(group, [
    box(0.24, 0.6, 1.2, -1.1, 1.1, 2.7, 0, 0, -0.18),
    box(0.24, 0.6, 1.2, 1.1, 1.1, 2.7, 0, 0, 0.18),
  ], P.marking);

  // afterburners
  const afterburners = [];
  for (const s of [-1, 1]) {
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.34, 1.7, 8, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x66c8ff, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    flame.rotation.x = Math.PI / 2;
    flame.position.set(s * 0.55, -0.12, 5.4);
    flame.visible = false;
    group.add(flame);
    afterburners.push(flame);
  }

  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.0, -5.2);
  group.add(muzzle);

  return { group, muzzle, afterburners, kind: 'jet', materials: P };
}

/* ============================ STATIC AA ============================ */
export function buildStaticAA(scheme = 'enemy') {
  const P = palette(scheme);
  const group = new THREE.Group();
  const base = [];
  const dark = [];
  const metal = [];
  const sand = mat(0x8d7c58);
  const sandParts = [];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    for (let lvl = 0; lvl < 2; lvl++) {
      sandParts.push(box(3.2, 1.1, 1.5, Math.cos(a) * 10, 0.55 + lvl * 1.05, Math.sin(a) * 10, 0, -a, 0));
    }
  }
  group.add(new THREE.Mesh(mergeAll(sandParts), sand));
  base.push(box(4.6, 0.9, 4.6, 0, 0.45, 0));
  base.push(cyl(1.5, 1.7, 0.8, 10, 0, 1.1, 0));
  dark.push(box(3.4, 0.18, 3.4, 0, 0.92, 0));
  addMerged(group, base, P.hullDark);
  addMerged(group, dark, P.track);

  const turret = new THREE.Group();
  turret.position.set(0, 1.55, 0);
  turret.add(new THREE.Mesh(mergeAll([
    box(2.2, 0.9, 2.2, 0, 0.35, 0),
    box(1.8, 1.3, 0.16, 0, 0.95, 0.9, -0.2),
    box(0.5, 0.5, 0.5, 0.85, 0.9, 0.1),
  ]), P.hull));
  turret.add(new THREE.Mesh(mergeAll([
    cyl(0.5, 0.55, 0.2, 10, -0.7, 0.35, -1.15, Math.PI / 2, 0, 0),
    cyl(0.5, 0.55, 0.2, 10, 0.7, 0.35, -1.15, Math.PI / 2, 0, 0),
  ]), P.hullDark));
  const gunPivot = new THREE.Group();
  gunPivot.position.set(0, 0.55, -0.8);
  const barrels = [];
  for (const s of [-1, 1]) {
    barrels.push(cyl(0.09, 0.12, 3.2, 8, s * 0.45, 0, -1.5));
    barrels.push(cyl(0.14, 0.14, 0.5, 8, s * 0.45, 0, -3.0));
  }
  gunPivot.add(new THREE.Mesh(mergeAll(barrels), P.metal));
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0, -3.2);
  gunPivot.add(muzzle);
  turret.add(gunPivot);
  group.add(turret);

  return { group, turret, gunPivot, muzzle, kind: 'aa', materials: P };
}

export function buildVehicle(kind, scheme) {
  if (kind === 'tank') return buildTank(scheme);
  if (kind === 'spaa') return buildSpaa(scheme);
  if (kind === 'heli') return buildHeli(scheme);
  if (kind === 'jet') return buildJet(scheme);
  if (kind === 'aa') return buildStaticAA(scheme);
  throw new Error('unknown vehicle ' + kind);
}
