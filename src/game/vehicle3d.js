import * as THREE from 'three';

const geoCache = new Map();
const matCache = new Map();

function carBodyMat(color) {
  const k = `car:${color}`;
  if (!matCache.has(k)) {
    matCache.set(k, new THREE.MeshStandardMaterial({ color, roughness: 0.36, metalness: 0.45 }));
  }
  return matCache.get(k);
}

function glassMat() {
  if (!matCache.has('glass')) {
    matCache.set('glass', new THREE.MeshStandardMaterial({
      color: 0x1b2a36, roughness: 0.12, metalness: 0.55, emissive: 0x0e1a24, emissiveIntensity: 0.35,
    }));
  }
  return matCache.get('glass');
}

function darkMat() {
  if (!matCache.has('dark')) {
    matCache.set('dark', new THREE.MeshStandardMaterial({ color: 0x1c2024, roughness: 0.72, metalness: 0.35 }));
  }
  return matCache.get('dark');
}

function lightMat(color, emissive) {
  const k = `light:${color}:${emissive}`;
  if (!matCache.has(k)) {
    matCache.set(k, new THREE.MeshStandardMaterial({ color, roughness: 0.3, metalness: 0.1, emissive, emissiveIntensity: 1.1 }));
  }
  return matCache.get(k);
}

function boxGeo(w, h, d) {
  const k = `box:${w.toFixed(3)}:${h.toFixed(3)}:${d.toFixed(3)}`;
  if (!geoCache.has(k)) geoCache.set(k, new THREE.BoxGeometry(w, h, d));
  return geoCache.get(k);
}

function addPart(group, geo, mat, x, y, z, cast = true, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = cast; m.receiveShadow = false;
  group.add(m);
  return m;
}

function wheelSetGeo(model, len, wid, radius, wheelW) {
  const key = `wheels:${model}:${radius.toFixed(2)}:${wheelW.toFixed(2)}`;
  if (geoCache.has(key)) return geoCache.get(key);
  const positions = [];
  const ax = len * (model === 'van' ? 0.32 : 0.315);
  const spread = model === 'bus' ? [len * 0.3, -len * 0.26] : [ax, -ax];
  const zOff = wid / 2 - wheelW * 0.35;
  for (const x of spread) for (const z of [-zOff, zOff]) {
    // Cylinder axis along Y by default; rotate to Z so wheels roll along X.
    positions.push({ x, y: radius, z });
  }
  // Merge manually into a single BufferGeometry via InstancedMesh-like transform.
  let merged = null;
  for (const p of positions) {
    const cy = new THREE.CylinderGeometry(radius, radius, wheelW, 12, 1);
    cy.rotateX(Math.PI / 2);
    cy.translate(p.x, p.y, p.z);
    if (!merged) merged = cy;
    else {
      const a = merged, b = cy;
      const pos = new Float32Array(a.attributes.position.count * 3 + b.attributes.position.count * 3);
      pos.set(a.attributes.position.array, 0); pos.set(b.attributes.position.array, a.attributes.position.array.length);
      const nor = new Float32Array(pos.length);
      nor.set(a.attributes.normal.array, 0); nor.set(b.attributes.normal.array, a.attributes.normal.array.length);
      const idx = [];
      const off = a.attributes.position.count;
      for (let i = 0; i < a.index.count; i++) idx.push(a.index.getX(i));
      for (let i = 0; i < b.index.count; i++) idx.push(b.index.getX(i) + off);
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
      g.setIndex(idx);
      merged = g;
      a.dispose(); b.dispose();
    }
  }
  geoCache.set(key, merged);
  return merged;
}

export function createCarMesh(v) {
  const g = new THREE.Group();
  const len = v.len, wid = v.wid, hgt = v.hgt || 1.45;
  const model = v.model || 'sedan';
  const body = carBodyMat(v.color);
  const glass = glassMat();
  const dark = darkMat();
  const wheelR = model === 'van' ? 0.36 : 0.32;
  const groundClear = wheelR * 0.72;

  if (model === 'van') {
    const bodyH = hgt * 0.58;
    addPart(g, boxGeo(len * 0.96, bodyH, wid * 0.96), body, 0, groundClear + bodyH / 2, 0);
    // cab / greenhouse
    const cabLen = len * 0.7, cabH = hgt * 0.34;
    addPart(g, boxGeo(cabLen, cabH, wid * 0.9), glass, -len * 0.05, groundClear + bodyH + cabH * 0.38, 0);
    addPart(g, boxGeo(cabLen * 0.94, 0.09, wid * 0.92), body, -len * 0.05, groundClear + bodyH + cabH * 0.78, 0);
    // windshield band (front)
    addPart(g, boxGeo(0.08, cabH * 0.72, wid * 0.74), dark, len * 0.29, groundClear + bodyH + cabH * 0.42, 0, false);
  } else {
    const bodyH = hgt * 0.4;
    const bodyLen = len * 0.96;
    addPart(g, boxGeo(bodyLen, bodyH, wid * 0.96), body, 0, groundClear + bodyH / 2, 0);
    // hood / trunk taper impression using slim lighter trim
    addPart(g, boxGeo(bodyLen * 0.2, 0.06, wid * 0.86), body, len * 0.3, groundClear + bodyH + 0.02, 0, false);
    const cabLen = model === 'hatch' ? len * 0.52 : len * 0.48;
    const cabH = hgt * 0.36;
    const cabX = model === 'hatch' ? -len * 0.09 : -len * 0.04;
    addPart(g, boxGeo(cabLen, cabH, wid * 0.84), glass, cabX, groundClear + bodyH + cabH * 0.42, 0);
    addPart(g, boxGeo(cabLen * 0.84, 0.08, wid * 0.8), body, cabX, groundClear + bodyH + cabH * 0.86, 0);
    // pillars
    addPart(g, boxGeo(0.09, cabH, wid * 0.86), body, cabX + cabLen * 0.36, groundClear + bodyH + cabH * 0.42, 0, false);
    addPart(g, boxGeo(0.11, cabH, wid * 0.86), body, cabX - cabLen * 0.36, groundClear + bodyH + cabH * 0.42, 0, false);
  }
  // bumpers
  addPart(g, boxGeo(0.12, 0.2, wid * 0.9), dark, len * 0.485, groundClear + 0.15, 0, false);
  addPart(g, boxGeo(0.12, 0.2, wid * 0.9), dark, -len * 0.485, groundClear + 0.15, 0, false);
  // headlights / taillights
  const headGeo = boxGeo(0.06, 0.14, wid * 0.26);
  addPart(g, headGeo, lightMat(0xfff2c8, 0xffd98a), len * 0.49, groundClear + 0.32, wid * 0.28, false);
  addPart(g, headGeo, lightMat(0xfff2c8, 0xffd98a), len * 0.49, groundClear + 0.32, -wid * 0.28, false);
  const tailGeo = boxGeo(0.06, 0.13, wid * 0.24);
  addPart(g, tailGeo, lightMat(0xd62d2d, 0xff2a2a), -len * 0.49, groundClear + 0.33, wid * 0.28, false);
  addPart(g, tailGeo, lightMat(0xd62d2d, 0xff2a2a), -len * 0.49, groundClear + 0.33, -wid * 0.28, false);
  // wheels
  const wheels = wheelSetGeo(model, len, wid, wheelR, 0.24);
  addPart(g, wheels, dark, 0, 0, 0, true);
  g.userData.kind = 'car';
  return g;
}

export function createBusMesh(v) {
  const g = new THREE.Group();
  const len = v.len || 9.4, wid = v.wid || 2.5, hgt = 3.05;
  const body = carBodyMat(v.color);
  const glass = glassMat();
  const dark = darkMat();
  const white = carBodyMat(0xf2efe6);
  const wheelR = 0.48;
  const floor = 0.48;

  addPart(g, boxGeo(len, hgt * 0.82, wid), body, 0, floor + hgt * 0.41, 0);
  addPart(g, boxGeo(len * 0.985, 0.16, wid * 1.005), white, 0, floor + hgt * 0.82 + 0.04, 0);
  // window bands along sides
  const bandLen = len * 0.86, bandH = hgt * 0.34;
  for (const sz of [-1, 1]) {
    addPart(g, boxGeo(bandLen, bandH, 0.07), glass, -len * 0.01, floor + hgt * 0.6, sz * (wid / 2 + 0.005), false);
    // window pillars
    for (let i = 0; i <= 6; i++) {
      addPart(g, boxGeo(0.1, bandH + 0.08, 0.1), body, -len * 0.01 - bandLen / 2 + i * bandLen / 6, floor + hgt * 0.6, sz * (wid / 2 + 0.01), false);
    }
    // lower white stripe
    addPart(g, boxGeo(len * 0.96, 0.16, 0.06), white, 0, floor + hgt * 0.3, sz * (wid / 2 + 0.01), false);
  }
  // front windshield + destination board
  addPart(g, boxGeo(0.08, bandH * 0.95, wid * 0.82), glass, len / 2 + 0.02, floor + hgt * 0.6, 0, false);
  addPart(g, boxGeo(0.06, 0.32, wid * 0.5), lightMat(0x1a232b, 0x2a3a45), len / 2 + 0.05, floor + hgt * 0.84, 0, false);
  // doors (right side = +z)
  for (const dx of [len * 0.33, -len * 0.02]) {
    addPart(g, boxGeo(1.05, hgt * 0.62, 0.08), glass, dx, floor + hgt * 0.48, wid / 2 + 0.02, false);
    addPart(g, boxGeo(0.08, hgt * 0.62, 0.1), body, dx + 0.52, floor + hgt * 0.48, wid / 2 + 0.03, false);
  }
  // rear window
  addPart(g, boxGeo(0.08, bandH * 0.85, wid * 0.76), glass, -len / 2 - 0.02, floor + hgt * 0.62, 0, false);
  // bumpers & lights
  addPart(g, boxGeo(0.14, 0.26, wid * 0.92), dark, len / 2 + 0.02, floor + 0.16, 0, false);
  addPart(g, boxGeo(0.14, 0.26, wid * 0.92), dark, -len / 2 - 0.02, floor + 0.16, 0, false);
  const headGeo = boxGeo(0.06, 0.16, wid * 0.22);
  addPart(g, headGeo, lightMat(0xfff2c8, 0xffd98a), len / 2 + 0.06, floor + 0.25, wid * 0.32, false);
  addPart(g, headGeo, lightMat(0xfff2c8, 0xffd98a), len / 2 + 0.06, floor + 0.25, -wid * 0.32, false);
  const tailGeo = boxGeo(0.06, 0.16, wid * 0.22);
  addPart(g, tailGeo, lightMat(0xd62d2d, 0xff2a2a), -len / 2 - 0.06, floor + 0.28, wid * 0.32, false);
  addPart(g, tailGeo, lightMat(0xd62d2d, 0xff2a2a), -len / 2 - 0.06, floor + 0.28, -wid * 0.32, false);
  // roof AC unit
  addPart(g, boxGeo(2.4, 0.28, wid * 0.55), white, -len * 0.1, floor + hgt * 0.9 + 0.12, 0);
  // wheels
  const wheels = wheelSetGeo('bus', len, wid, wheelR, 0.32);
  addPart(g, wheels, dark, 0, 0, 0, true);
  g.userData.kind = 'bus';
  return g;
}

export function createVehicleMesh(v) {
  return v.kind === 'bus' ? createBusMesh(v) : createCarMesh(v);
}
