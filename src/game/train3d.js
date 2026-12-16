import * as THREE from 'three';
import { TRAIN } from './config.js';

// Low-poly Russian-style passenger consist: mainline locomotive, passenger
// wagons and a push-pull control car. Local +X is the direction of travel so
// the same convention as road vehicles applies (mesh.rotation.y = -yaw).

const matCache = new Map();
function mat(key, color, opts = {}) {
  if (!matCache.has(key)) {
    matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.18, ...opts }));
  }
  return matCache.get(key);
}

const M = {
  loco: () => mat('train:loco', 0x1f5c50, { roughness: 0.46, metalness: 0.28 }),
  locoLower: () => mat('train:locoLower', 0x263137, { roughness: 0.6, metalness: 0.25 }),
  stripe: () => mat('train:stripe', 0xe8d9a8, { roughness: 0.6 }),
  red: () => mat('train:red', 0xb5322b, { roughness: 0.55 }),
  wagon: () => mat('train:wagon', 0xd8d9d1, { roughness: 0.6, metalness: 0.08 }),
  wagonLower: () => mat('train:wagonLower', 0x9fa8ac, { roughness: 0.6, metalness: 0.18 }),
  blue: () => mat('train:blue', 0x2b5d8a, { roughness: 0.52, metalness: 0.14 }),
  blueDark: () => mat('train:blueDark', 0x1f3f5e, { roughness: 0.55 }),
  roof: () => mat('train:roof', 0x5e666c, { roughness: 0.68, metalness: 0.28 }),
  dark: () => mat('train:dark', 0x22282d, { roughness: 0.78, metalness: 0.2 }),
  glass: () => mat('train:glass', 0x2c4658, { roughness: 0.12, metalness: 0.42, emissive: 0x152b3a, emissiveIntensity: 0.4 }),
  head: () => mat('train:head', 0xfff1c4, { roughness: 0.3, emissive: 0xffe7a0, emissiveIntensity: 0.85 }),
  tail: () => mat('train:tail', 0xd63d31, { roughness: 0.4, emissive: 0x6e140e, emissiveIntensity: 0.5 }),
  steel: () => mat('train:steel', 0x8f989e, { roughness: 0.35, metalness: 0.72 }),
};

const boxGeo = new THREE.BoxGeometry(1, 1, 1);
function box(g, w, h, d, material, x, y, z, opts = {}) {
  const m = new THREE.Mesh(boxGeo, material);
  m.scale.set(w, h, d);
  m.position.set(x, y, z);
  if (opts.rx) m.rotation.x = opts.rx;
  if (opts.ry) m.rotation.y = opts.ry;
  if (opts.rz) m.rotation.z = opts.rz;
  m.castShadow = opts.cast !== false;
  m.receiveShadow = true;
  g.add(m);
  return m;
}

const wheelGeoCache = new Map();
function wheelGeo(r, w) {
  const k = `${r.toFixed(2)}:${w.toFixed(2)}`;
  if (!wheelGeoCache.has(k)) {
    const geo = new THREE.CylinderGeometry(r, r, w, 14);
    geo.rotateX(Math.PI / 2);
    wheelGeoCache.set(k, geo);
  }
  return wheelGeoCache.get(k);
}

const wheels = [];
function addWheels(g, axles, wid, y = 0.46) {
  const r = 0.46, w = 0.26;
  const geo = wheelGeo(r, w);
  for (const ax of axles) {
    for (const sz of [-1, 1]) {
      const m = new THREE.Mesh(geo, M.dark());
      m.position.set(ax, y, sz * (wid / 2 - 0.22));
      m.castShadow = true;
      g.add(m);
      wheels.push(m);
    }
  }
}

function addBogie(g, x, wid) {
  box(g, 2.7, 0.42, wid * 0.72, M.dark(), x, 0.72, 0);
  for (const dx of [-0.85, 0.85]) {
    for (const sz of [-1, 1]) {
      const m = new THREE.Mesh(wheelGeo(0.46, 0.26), M.dark());
      m.position.set(x + dx, 0.46, sz * (wid / 2 - 0.22));
      m.castShadow = true;
      g.add(m);
    }
  }
}

function buildLoco() {
  const g = new THREE.Group();
  const len = TRAIN.locoLen, wid = TRAIN.locoWid;
  const wheelR = 0.46;
  // Underframe sits above the wheel centres; wheels touch y = 0.
  box(g, len * 0.96, 0.42, wid * 0.88, M.dark(), 0, 1.02, 0);
  box(g, len * 0.99, 0.34, wid, M.locoLower(), 0, 1.28, 0);
  // Main hood / body.
  const bodyH = 2.35;
  box(g, len * 0.94, bodyH, wid, M.loco(), 0, 1.45 + bodyH / 2, 0);
  box(g, len * 0.25, bodyH * 0.82, wid * 0.92, M.loco(), len * 0.38, 1.45 + bodyH * 0.41, 0);
  box(g, len * 0.25, bodyH * 0.82, wid * 0.92, M.loco(), -len * 0.38, 1.45 + bodyH * 0.41, 0);
  // Cream stripe and red buffer beams.
  for (const sz of [-1, 1]) {
    box(g, len * 0.92, 0.16, 0.06, M.stripe(), 0, 2.15, sz * (wid / 2 + 0.03), { cast: false });
    box(g, len * 0.6, 0.1, 0.065, M.red(), 0, 3.0, sz * (wid / 2 + 0.032), { cast: false });
  }
  for (const sx of [-1, 1]) {
    box(g, 0.2, 0.44, wid * 0.98, M.red(), sx * (len / 2 - 0.02), 1.42, 0);
    box(g, 0.2, 0.26, wid * 0.9, M.dark(), sx * (len / 2 + 0.03), 1.05, 0);
    // Cab windscreens + headlights at both ends (bidirectional service).
    box(g, 0.08, 0.92, wid * 0.74, M.glass(), sx * (len / 2 + 0.01), 3.08, 0, { cast: false });
    for (const sz of [-1, 1]) {
      box(g, 0.1, 0.2, 0.24, M.head(), sx * (len / 2 + 0.06), 1.86, sz * wid * 0.32, { cast: false });
      box(g, 0.1, 0.14, 0.18, M.tail(), sx * (len / 2 + 0.06), 1.64, sz * wid * 0.36, { cast: false });
    }
    // Cab side windows.
    for (const sz of [-1, 1]) {
      box(g, 1.15, 0.72, 0.07, M.glass(), sx * (len * 0.36), 3.0, sz * (wid / 2 + 0.04), { cast: false });
    }
  }
  // Roof equipment and pantograph.
  box(g, len * 0.86, 0.22, wid * 0.88, M.roof(), 0, 3.92, 0);
  box(g, len * 0.24, 0.3, wid * 0.6, M.dark(), -len * 0.18, 4.15, 0);
  box(g, len * 0.2, 0.24, wid * 0.56, M.dark(), len * 0.22, 4.12, 0);
  // Pantograph on the rear roof.
  for (const sz of [-1, 1]) {
    box(g, 1.5, 0.07, 0.07, M.steel(), -len * 0.05, 4.62, sz * 0.42, { rz: 0.72 });
    box(g, 1.5, 0.07, 0.07, M.steel(), -len * 0.05 + 1.05, 4.78, sz * 0.42, { rz: -0.66 });
  }
  box(g, 0.12, 0.08, 1.65, M.steel(), -len * 0.05 + 1.55, 5.36, 0);
  // Roof vents.
  for (const dx of [-len * 0.36, len * 0.38]) box(g, 0.7, 0.16, 1.3, M.roof(), dx, 4.06, 0);
  // Bogies and wheels.
  addBogie(g, len * 0.29, wid);
  addBogie(g, -len * 0.29, wid);
  g.userData.kind = 'loco';
  return g;
}

function buildWagon() {
  const g = new THREE.Group();
  const len = TRAIN.wagonLen, wid = TRAIN.wagonWid;
  box(g, len * 0.96, 0.42, wid * 0.88, M.dark(), 0, 1.02, 0);
  box(g, len * 0.99, 0.32, wid, M.wagonLower(), 0, 1.28, 0);
  const bodyH = 2.5;
  box(g, len * 0.94, bodyH, wid, M.wagon(), 0, 1.44 + bodyH / 2, 0);
  // Blue waist stripe and roof.
  for (const sz of [-1, 1]) {
    box(g, len * 0.95, 0.34, 0.06, M.blue(), 0, 2.02, sz * (wid / 2 + 0.03), { cast: false });
    box(g, len * 0.95, 0.12, 0.065, M.wagonLower(), 0, 2.32, sz * (wid / 2 + 0.032), { cast: false });
    // Row of passenger windows.
    for (let i = 0; i < 9; i++) {
      const x = -len * 0.36 + i * (len * 0.72 / 8);
      box(g, 0.86, 0.74, 0.06, M.glass(), x, 3.03, sz * (wid / 2 + 0.034), { cast: false });
      box(g, 0.94, 0.86, 0.045, M.wagonLower(), x, 3.03, sz * (wid / 2 + 0.016), { cast: false });
    }
    // End doors.
    for (const sx of [-1, 1]) {
      box(g, 0.72, 2.0, 0.07, M.blueDark(), sx * len * 0.435, 2.44, sz * (wid / 2 + 0.036), { cast: false });
      box(g, 0.46, 0.64, 0.075, M.glass(), sx * len * 0.435, 2.92, sz * (wid / 2 + 0.04), { cast: false });
    }
  }
  box(g, len * 0.9, 0.28, wid * 0.9, M.roof(), 0, 4.06, 0);
  for (const dx of [-len * 0.3, 0, len * 0.3]) box(g, 0.9, 0.14, wid * 0.58, M.wagonLower(), dx, 4.26, 0);
  // End gangways.
  for (const sx of [-1, 1]) {
    box(g, 0.34, 2.1, 1.35, M.dark(), sx * (len / 2 - 0.05), 2.6, 0);
  }
  addBogie(g, len * 0.3, wid);
  addBogie(g, -len * 0.3, wid);
  g.userData.kind = 'wagon';
  return g;
}

function buildControl() {
  const g = new THREE.Group();
  const len = TRAIN.controlLen, wid = TRAIN.wagonWid;
  box(g, len * 0.96, 0.42, wid * 0.88, M.dark(), 0, 1.02, 0);
  box(g, len * 0.99, 0.32, wid, M.wagonLower(), 0, 1.28, 0);
  const bodyH = 2.5;
  // Main saloon, slightly shorter to leave room for the driving cab at +X.
  const saloonLen = len * 0.8;
  box(g, saloonLen, bodyH, wid, M.wagon(), -len * 0.085, 1.44 + bodyH / 2, 0);
  // Cab section at the +X end.
  box(g, len * 0.24, bodyH * 0.94, wid, M.blue(), len * 0.36, 1.44 + bodyH * 0.47, 0);
  box(g, 0.22, bodyH * 0.98, wid * 0.98, M.blueDark(), len / 2 - 0.08, 1.44 + bodyH * 0.49, 0);
  for (const sz of [-1, 1]) {
    box(g, saloonLen * 1.005, 0.34, 0.06, M.blue(), -len * 0.085, 2.02, sz * (wid / 2 + 0.03), { cast: false });
    box(g, len * 0.94, 0.12, 0.065, M.wagonLower(), 0, 2.32, sz * (wid / 2 + 0.032), { cast: false });
    for (let i = 0; i < 7; i++) {
      const x = -len * 0.43 + i * (saloonLen * 0.78 / 6);
      box(g, 0.84, 0.74, 0.06, M.glass(), x, 3.03, sz * (wid / 2 + 0.034), { cast: false });
      box(g, 0.92, 0.86, 0.045, M.wagonLower(), x, 3.03, sz * (wid / 2 + 0.016), { cast: false });
    }
    // Cab door + side window.
    box(g, 0.72, 2.0, 0.07, M.blueDark(), -len * 0.44, 2.44, sz * (wid / 2 + 0.036), { cast: false });
    box(g, 0.78, 0.68, 0.07, M.glass(), len * 0.37, 3.02, sz * (wid / 2 + 0.04), { cast: false });
  }
  box(g, saloonLen * 0.98, 0.28, wid * 0.9, M.roof(), -len * 0.085, 4.06, 0);
  box(g, len * 0.22, 0.24, wid * 0.86, M.roof(), len * 0.35, 4.0, 0);
  // Cab windscreen, lights, red stripe.
  box(g, 0.1, 0.94, wid * 0.78, M.glass(), len / 2 + 0.02, 3.06, 0, { cast: false });
  box(g, 0.2, 0.5, wid * 0.98, M.red(), len / 2 - 0.02, 1.5, 0);
  for (const sz of [-1, 1]) {
    box(g, 0.12, 0.2, 0.26, M.head(), len / 2 + 0.08, 1.92, sz * wid * 0.32, { cast: false });
    box(g, 0.12, 0.14, 0.18, M.tail(), len / 2 + 0.08, 1.7, sz * wid * 0.36, { cast: false });
  }
  // Gangway on the rear end.
  box(g, 0.34, 2.1, 1.35, M.dark(), -len / 2 + 0.04, 2.6, 0);
  addBogie(g, len * 0.28, wid);
  addBogie(g, -len * 0.28, wid);
  g.userData.kind = 'control';
  return g;
}

export function createTrainCarMesh(kind) {
  let g;
  if (kind === 'loco') g = buildLoco();
  else if (kind === 'control') g = buildControl();
  else g = buildWagon();
  g.traverse(o => { if (o.isMesh) o.receiveShadow = true; });
  return g;
}
