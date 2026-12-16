import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// ---------------------------------------------------------------------------
// Materials are shared between every car: only the body paint is per colour.
// ---------------------------------------------------------------------------
const matCache = new Map();

function cachedMat(key, make) {
  if (!matCache.has(key)) matCache.set(key, make());
  return matCache.get(key);
}

function carBodyMat(color) {
  return cachedMat(`car:${color}`, () => new THREE.MeshStandardMaterial({
    color, roughness: 0.38, metalness: 0.16,
  }));
}

function glassMat() {
  return cachedMat('glass', () => new THREE.MeshStandardMaterial({
    color: 0x31454f, roughness: 0.1, metalness: 0.08,
    emissive: 0x152630, emissiveIntensity: 0.55,
  }));
}

function darkMat() {
  return cachedMat('dark', () => new THREE.MeshStandardMaterial({
    color: 0x171a1e, roughness: 0.82, metalness: 0.2,
  }));
}

function chromeMat() {
  return cachedMat('chrome', () => new THREE.MeshStandardMaterial({
    color: 0xcdd5dc, roughness: 0.3, metalness: 0.55,
  }));
}

function rimMat() {
  return cachedMat('rim', () => new THREE.MeshStandardMaterial({
    color: 0xc8ccd1, roughness: 0.45, metalness: 0.15,
  }));
}

function tireMat() {
  return cachedMat('tire', () => new THREE.MeshStandardMaterial({
    color: 0x111317, roughness: 0.96, metalness: 0.02,
  }));
}

function headMat() {
  return cachedMat('head', () => new THREE.MeshStandardMaterial({
    color: 0xfff6df, roughness: 0.18, metalness: 0.1,
    emissive: 0xffd88a, emissiveIntensity: 1.25,
  }));
}

function tailMat() {
  return cachedMat('tail', () => new THREE.MeshStandardMaterial({
    color: 0x8e1712, roughness: 0.25, metalness: 0.15,
    emissive: 0xff2a1c, emissiveIntensity: 1.15,
  }));
}

function plateMat() {
  return cachedMat('plate', () => new THREE.MeshStandardMaterial({
    color: 0xf1f2ec, roughness: 0.62, metalness: 0.05,
  }));
}

function taxiMat() {
  return cachedMat('taxi', () => new THREE.MeshStandardMaterial({
    color: 0x3a2c05, roughness: 0.4, metalness: 0.1,
    emissive: 0xffc21a, emissiveIntensity: 1.2,
  }));
}

// ---------------------------------------------------------------------------
// Geometry helpers
// ---------------------------------------------------------------------------
const geoCache = new Map();
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3(1, 1, 1);

function toNI(geo) {
  return geo.index ? geo.toNonIndexed() : geo;
}

function rbox(w, h, d, r = 0.05, seg = 1) {
  const rr = Math.max(0.004, Math.min(r, Math.min(w, h, d) * 0.44));
  const key = `rb:${w.toFixed(3)}:${h.toFixed(3)}:${d.toFixed(3)}:${rr.toFixed(3)}:${seg}`;
  if (!geoCache.has(key)) {
    geoCache.set(key, new RoundedBoxGeometry(w, h, d, seg, rr));
  }
  return geoCache.get(key).clone();
}

function part(list, geo, x, y, z, rx = 0, ry = 0, rz = 0) {
  _e.set(rx, ry, rz);
  _q.setFromEuler(_e);
  _p.set(x, y, z);
  _m.compose(_p, _q, _s);
  geo.applyMatrix4(_m);
  list.push(toNI(geo));
}

function mergeParts(list) {
  if (!list.length) return null;
  const merged = mergeGeometries(list, false);
  merged.computeBoundingSphere();
  return merged;
}

// Sloped greenhouse: a trapezoid extruded across the car width, slightly
// tapered towards the roof so it reads as real glass rather than a box.
function cabinGeo(len, h, wid, frontSlope, rearSlope) {
  const shape = new THREE.Shape();
  shape.moveTo(-len / 2, 0);
  shape.lineTo(len / 2, 0);
  shape.lineTo(len / 2 - frontSlope, h);
  shape.lineTo(-len / 2 + rearSlope, h);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: wid, steps: 1, bevelEnabled: true,
    bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2,
  });
  geo.translate(0, 0, -wid / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const t = Math.max(0, Math.min(1, pos.getY(i) / h));
    pos.setZ(i, pos.getZ(i) * (1 - 0.12 * t));
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

// ---------------------------------------------------------------------------
// Model silhouettes. Fractions are relative to the vehicle bounding box.
// ---------------------------------------------------------------------------
const SPEC = {
  sedan: {
    wheelR: 0.33, clear: 0.22, belt: 0.52, cabLen: 0.46, cabX: -0.05,
    frontSlope: 0.28, rearSlope: 0.34, axleF: 0.315, axleR: -0.315,
  },
  hatch: {
    wheelR: 0.32, clear: 0.21, belt: 0.54, cabLen: 0.56, cabX: -0.1,
    frontSlope: 0.3, rearSlope: 0.12, axleF: 0.31, axleR: -0.31,
  },
  wagon: {
    wheelR: 0.33, clear: 0.22, belt: 0.52, cabLen: 0.62, cabX: -0.13,
    frontSlope: 0.28, rearSlope: 0.07, axleF: 0.31, axleR: -0.32, roofRails: true,
  },
  crossover: {
    wheelR: 0.35, clear: 0.3, belt: 0.55, cabLen: 0.56, cabX: -0.08,
    frontSlope: 0.3, rearSlope: 0.16, axleF: 0.31, axleR: -0.31,
    roofRails: true, cladding: true,
  },
  suv: {
    wheelR: 0.38, clear: 0.34, belt: 0.55, cabLen: 0.6, cabX: -0.1,
    frontSlope: 0.26, rearSlope: 0.1, axleF: 0.31, axleR: -0.31,
    roofRails: true, cladding: true,
  },
  pickup: {
    wheelR: 0.38, clear: 0.34, belt: 0.54, cabLen: 0.32, cabX: 0.18,
    frontSlope: 0.34, rearSlope: 0.07, axleF: 0.33, axleR: -0.3,
    bed: true, roofRails: false, cladding: true,
  },
  van: {
    wheelR: 0.35, clear: 0.26, belt: 0.42, box: true,
    axleF: 0.33, axleR: -0.3,
  },
  coupe: {
    wheelR: 0.33, clear: 0.2, belt: 0.5, cabLen: 0.42, cabX: -0.07,
    frontSlope: 0.34, rearSlope: 0.42, axleF: 0.315, axleR: -0.315,
  },
  classic: {
    wheelR: 0.31, clear: 0.24, belt: 0.52, cabLen: 0.48, cabX: -0.04,
    frontSlope: 0.16, rearSlope: 0.18, axleF: 0.31, axleR: -0.31,
    roundLights: true, chromeBumpers: true,
  },
  compact: {
    wheelR: 0.31, clear: 0.22, belt: 0.54, cabLen: 0.54, cabX: -0.08,
    frontSlope: 0.3, rearSlope: 0.18, axleF: 0.3, axleR: -0.3,
  },
  taxi: {
    wheelR: 0.33, clear: 0.22, belt: 0.52, cabLen: 0.46, cabX: -0.05,
    frontSlope: 0.28, rearSlope: 0.34, axleF: 0.315, axleR: -0.315, taxi: true,
  },
  // ---- CIS legends -------------------------------------------------------
  lada: { // ВАЗ-классика: угловатый седан с хромом и круглыми фарами
    wheelR: 0.31, clear: 0.25, belt: 0.54, cabLen: 0.5, cabX: -0.04,
    frontSlope: 0.15, rearSlope: 0.17, axleF: 0.31, axleR: -0.31,
    roundLights: true, chromeBumpers: true, boxy: true,
  },
  niva: { // Нива: короткий высокий внедорожник
    wheelR: 0.36, clear: 0.35, belt: 0.55, cabLen: 0.66, cabX: -0.14,
    frontSlope: 0.2, rearSlope: 0.08, axleF: 0.32, axleR: -0.32,
    roofRails: true, cladding: true, boxy: true, roundLights: true,
  },
  volga: { // ГАЗ-24 «Волга»: длинный низкий седан, много хрома
    wheelR: 0.33, clear: 0.22, belt: 0.51, cabLen: 0.5, cabX: -0.07,
    frontSlope: 0.25, rearSlope: 0.3, axleF: 0.31, axleR: -0.31,
    roundLights: true, chromeBumpers: true, chromeGrille: true,
  },
  moskvich: { // Москвич: компактный угловатый седан
    wheelR: 0.3, clear: 0.23, belt: 0.53, cabLen: 0.48, cabX: -0.05,
    frontSlope: 0.2, rearSlope: 0.22, axleF: 0.31, axleR: -0.31,
    chromeBumpers: true, boxy: true,
  },
  gazelle: { // ГАЗель: кабover-фургон для развозки
    wheelR: 0.36, clear: 0.3, belt: 0.44, box: true, boxy: true,
    axleF: 0.33, axleR: -0.3,
  },
  uaz: { // УАЗ (старый стиль): брутальный рамный вездеход с запаской
    wheelR: 0.4, clear: 0.39, belt: 0.56, cabLen: 0.62, cabX: -0.08,
    frontSlope: 0.1, rearSlope: 0.04, axleF: 0.32, axleR: -0.32,
    cladding: true, roofRails: true, boxy: true, roundLights: true, spare: true,
  },
  uaz469: { // УАЗ-469: короткий открытый вездеход с брезентовым тентом
    wheelR: 0.41, clear: 0.42, belt: 0.57, cabLen: 0.6, cabX: -0.07,
    frontSlope: 0.08, rearSlope: 0.04, axleF: 0.325, axleR: -0.325,
    boxy: true, roundLights: true, spare: true, canvas: true, cladding: true,
  },
  bukhanka: { // УАЗ-452 «Буханка»: высокий узкий фургон с коротким капотом
    wheelR: 0.37, clear: 0.36, belt: 0.46, box: true, loaf: true,
    boxy: true, roundLights: true, axleF: 0.335, axleR: -0.315,
  },
  // ---- Chinese brands ----------------------------------------------------
  chery: { // Chery: городской кроссовер
    wheelR: 0.35, clear: 0.3, belt: 0.55, cabLen: 0.58, cabX: -0.08,
    frontSlope: 0.32, rearSlope: 0.17, axleF: 0.31, axleR: -0.31,
    roofRails: true, cladding: true,
  },
  geely: { // Geely: длинный стремительный седан
    wheelR: 0.33, clear: 0.21, belt: 0.52, cabLen: 0.5, cabX: -0.05,
    frontSlope: 0.36, rearSlope: 0.4, axleF: 0.315, axleR: -0.315,
  },
  haval: { // Haval: крупный семейный SUV
    wheelR: 0.39, clear: 0.35, belt: 0.56, cabLen: 0.62, cabX: -0.1,
    frontSlope: 0.27, rearSlope: 0.11, axleF: 0.31, axleR: -0.31,
    roofRails: true, cladding: true,
  },
  byd: { // BYD: электроседан с гладкой «мордой» без решётки
    wheelR: 0.34, clear: 0.2, belt: 0.52, cabLen: 0.5, cabX: -0.05,
    frontSlope: 0.3, rearSlope: 0.36, axleF: 0.315, axleR: -0.315, ev: true,
  },
  changan: { // Changan: кросс-купе
    wheelR: 0.36, clear: 0.31, belt: 0.55, cabLen: 0.6, cabX: -0.11,
    frontSlope: 0.34, rearSlope: 0.24, axleF: 0.31, axleR: -0.31,
    roofRails: true, cladding: true,
  },
};

const wheelCache = new Map();

function wheelGeo(radius, width) {
  const key = `w:${radius.toFixed(3)}:${width.toFixed(3)}`;
  if (wheelCache.has(key)) return wheelCache.get(key);
  const tire = new THREE.CylinderGeometry(radius, radius, width, 14, 1);
  tire.rotateX(Math.PI / 2);
  const rimParts = [];
  const rim = new THREE.CylinderGeometry(radius * 0.6, radius * 0.6, width * 1.03, 12, 1);
  rim.rotateX(Math.PI / 2);
  rimParts.push(toNI(rim));
  for (let i = 0; i < 5; i++) {
    const spoke = new THREE.BoxGeometry(radius * 1.08, radius * 0.12, width * 0.52);
    spoke.rotateZ((i * Math.PI * 2) / 5);
    rimParts.push(toNI(spoke));
  }
  const hub = new THREE.CylinderGeometry(radius * 0.17, radius * 0.17, width * 1.06, 8);
  hub.rotateX(Math.PI / 2);
  rimParts.push(toNI(hub));
  const rimMerged = mergeGeometries(rimParts, false);
  const merged = mergeGeometries([toNI(tire), rimMerged], true);
  merged.computeBoundingSphere();
  wheelCache.set(key, merged);
  return merged;
}

const carGeoCache = new Map();

function buildCarGeos(model, len, wid, hgt) {
  const s = SPEC[model] || SPEC.sedan;
  const body = [], glass = [], dark = [], chrome = [], head = [], tail = [], plate = [], taxi = [];
  const wheelR = s.wheelR ?? 0.33;
  const wheelW = Math.min(0.27, Math.max(0.2, wid * 0.14));
  const clear = Math.max(0.18, s.clear ?? wheelR * 0.68);
  const belt = Math.max(clear + 0.3, hgt * (s.belt ?? 0.52));
  const bodyH = belt - clear;
  const cabW = wid * 0.88;
  const roofY = hgt - 0.035;
  const cabH = Math.max(0.3, roofY - belt);
  const bodyR = s.boxy ? Math.min(0.075, bodyH * 0.3) : Math.min(0.22, bodyH * 0.45, wid * 0.15);

  // Lower body with a softly rounded top cap (beltline).
  part(body, rbox(len, bodyH, wid, bodyR, 2), 0, clear + bodyH / 2, 0);
  part(body, rbox(len * 0.985, 0.05, wid * 0.965, 0.02), 0, belt, 0);

  let mirrorX = len * s.cabX + len * s.cabLen / 2 - 0.1;

  if (s.box) {
    // Van / minibus: tall cargo box with a raked windscreen. The «Буханка»
    // variant (s.loaf) gets a short raised hood in front of the windscreen.
    const loaf = !!s.loaf;
    const boxLen = len * (loaf ? 0.82 : 0.99);
    const boxCx = loaf ? -len * 0.09 : 0;
    const boxWid = wid * 0.985;
    const boxH = Math.max(0.5, roofY - belt);
    const fs = Math.min(len * 0.22, boxH * 0.62);
    const bx = (x) => x + boxCx;
    part(body, cabinGeo(boxLen, boxH, boxWid, fs, 0.06), boxCx, belt, 0);

    if (loaf) {
      // Short rounded hood sitting ahead of the cabin, plus fender shoulders.
      const hoodLen = len - boxLen + boxCx - 0.02;
      part(body, rbox(hoodLen, Math.max(0.2, boxH * 0.3), boxWid * 0.9, 0.11, 2),
        len / 2 - hoodLen / 2 - 0.02, belt + boxH * 0.16, 0);
      for (const sz of [-1, 1]) {
        part(body, rbox(hoodLen * 0.86, Math.max(0.16, boxH * 0.22), 0.12, 0.05),
          len / 2 - hoodLen / 2 - 0.06, belt + boxH * 0.1, sz * (boxWid * 0.46));
      }
      // Ribbed roof panel across the cargo box.
      const capLen0 = Math.max(0.4, boxLen - fs - 0.06);
      for (const dz of [-0.28, 0, 0.28]) {
        part(body, rbox(capLen0 * 0.84, 0.045, boxWid * 0.07, 0.015),
          bx(-(fs - 0.06) / 2), roofY + 0.05, dz * boxWid);
      }
    }

    // Windscreen lying flat on the raked nose.
    const wsLen = Math.hypot(fs, boxH);
    const wsAng = Math.atan2(fs, boxH);
    part(glass, rbox(0.05, wsLen * 0.94, boxWid * 0.86, 0.02),
      bx(boxLen / 2 - fs / 2), belt + boxH * 0.505, 0, 0, 0, wsAng);
    // A-pillars follow the screen.
    for (const sz of [-1, 1]) {
      part(body, rbox(0.07, wsLen * 0.98, 0.075, 0.022),
        bx(boxLen / 2 - fs / 2), belt + boxH * 0.505, sz * (boxWid * 0.445), 0, 0, wsAng);
    }

    const cabWinX = bx(boxLen / 2 - fs - len * 0.21);
    for (const sz of [-1, 1]) {
      // Cab door window, seam and handle.
      part(glass, rbox(len * 0.2, boxH * 0.4, 0.05, 0.02),
        cabWinX, belt + boxH * 0.64, sz * (boxWid / 2 - 0.004));
      part(dark, rbox(0.03, boxH * 0.74, 0.024, 0.008),
        cabWinX - len * 0.14, belt + boxH * 0.42, sz * (boxWid / 2 + 0.004));
      part(chrome, rbox(0.15, 0.032, 0.03, 0.012),
        cabWinX - len * 0.06, belt + 0.1, sz * (boxWid / 2 + 0.014));
      // Sliding cargo door seams.
      for (const dx of [-boxLen * 0.02, -boxLen * 0.34]) {
        part(dark, rbox(0.028, boxH * 0.84, 0.024, 0.008),
          bx(dx), belt + boxH * 0.45, sz * (boxWid / 2 + 0.004));
      }
      // Rear cargo door outer seams.
      part(dark, rbox(0.03, boxH * 0.86, 0.028, 0.01),
        bx(-boxLen / 2 - 0.005), belt + boxH * 0.45, sz * boxWid * 0.44);
      // Waist trim strip.
      part(chrome, rbox(boxLen * 0.94, 0.035, 0.026, 0.01),
        boxCx, belt + 0.05, sz * (boxWid / 2 + 0.004));
    }
    // Rear window pair, centre door split and a low rear step.
    for (const sz of [-1, 1]) {
      part(glass, rbox(0.05, boxH * 0.26, boxWid * 0.36, 0.02),
        bx(-boxLen / 2 - 0.008), belt + boxH * 0.7, sz * boxWid * 0.21);
    }
    part(dark, rbox(0.03, boxH * 0.86, 0.028, 0.01), bx(-boxLen / 2 - 0.005), belt + boxH * 0.45, 0);
    part(body, rbox(0.05, 0.06, boxWid * 0.88, 0.02), bx(-boxLen / 2 - 0.01), belt + boxH * 0.32, 0);
    // Roof cap sits only over the part that actually has a roof.
    const capLen = Math.max(0.4, boxLen - fs - 0.06);
    part(body, rbox(capLen, 0.07, boxWid * 0.985, 0.03), bx(-(fs - 0.06) / 2), roofY, 0);

    mirrorX = bx(boxLen / 2 - fs - 0.16);
  } else {
    const cabLen = len * s.cabLen;
    const cabX = len * s.cabX;
    const fSlope = Math.max(0.12, cabLen * s.frontSlope);
    const rSlope = Math.max(0.1, cabLen * s.rearSlope);
    part(glass, cabinGeo(cabLen, cabH, cabW, fSlope, rSlope), cabX, belt, 0);

    const roofLen = Math.max(0.2, cabLen - fSlope - rSlope);
    const roofX = cabX + (fSlope - rSlope) / 2;
    part(s.canvas ? dark : body, rbox(roofLen, 0.07, cabW * 1.01, s.boxy ? 0.02 : 0.03), roofX, roofY, 0);
    if (s.canvas) {
      // Soft-top frame ribs over the canvas roof.
      for (const dx of [-roofLen * 0.26, 0, roofLen * 0.26]) {
        part(dark, rbox(0.045, 0.05, cabW * 0.96, 0.04), roofX + dx, roofY + 0.045, 0);
      }
    }

    const aAng = Math.atan2(cabH, fSlope);
    const cAng = Math.atan2(cabH, rSlope);
    for (const sz of [-1, 1]) {
      // A- and C-pillars follow the windshield/rear-window slopes.
      part(body, rbox(Math.hypot(fSlope, cabH) * 0.92, 0.08, 0.055, 0.02),
        cabX + cabLen / 2 - fSlope / 2, belt + cabH / 2, sz * (cabW / 2), 0, 0, -aAng);
      part(body, rbox(Math.hypot(rSlope, cabH) * 0.92, 0.09, 0.055, 0.02),
        cabX - cabLen / 2 + rSlope / 2, belt + cabH / 2, sz * (cabW / 2), 0, 0, cAng);
      // B-pillar.
      part(body, rbox(0.075, cabH * 0.98, 0.05, 0.02),
        cabX + cabLen * 0.04, belt + cabH / 2, sz * (cabW / 2));
      // Chrome beltline.
      part(chrome, rbox(cabLen * 0.96, 0.028, 0.024, 0.008),
        cabX, belt + 0.03, sz * (cabW / 2 + 0.006));
    }

    // Door handles.
    for (const sz of [-1, 1]) {
      for (const dx of [-cabLen * 0.22, cabLen * 0.2]) {
        part(chrome, rbox(0.16, 0.032, 0.03, 0.012),
          cabX + dx, belt - 0.08, sz * (wid / 2 + 0.012));
      }
      // Door shut lines.
      for (const dx of [-cabLen * 0.32, cabLen * 0.3]) {
        part(dark, rbox(0.024, bodyH * 0.62, 0.018, 0.007),
          cabX + dx, clear + bodyH * 0.46, sz * (wid / 2 + 0.008));
      }
    }

    if (s.bed) {
      const bedFront = cabX - cabLen / 2 - 0.06;
      const bedRear = -len / 2 + 0.08;
      const bedLen = Math.max(0.4, bedFront - bedRear);
      const bedX = (bedFront + bedRear) / 2;
      const wallH = Math.max(0.22, bodyH * 0.55);
      part(dark, rbox(bedLen, 0.04, wid * 0.86, 0.01), bedX, belt + 0.02, 0);
      for (const sz of [-1, 1]) {
        part(body, rbox(bedLen, wallH, 0.08, 0.025), bedX, belt + wallH / 2, sz * (wid / 2 - 0.04));
      }
      part(body, rbox(0.09, wallH, wid * 0.94, 0.025), -len / 2 + 0.06, belt + wallH / 2, 0);
      part(body, rbox(0.09, wallH * 0.9, wid * 0.94, 0.025), bedFront, belt + wallH * 0.45, 0);
    }

    if (s.roofRails) {
      for (const sz of [-1, 1]) {
        part(chrome, rbox(roofLen * 0.86, 0.045, 0.05, 0.018),
          roofX, roofY + 0.055, sz * (cabW * 0.36));
      }
    }

    if (s.taxi) {
      part(taxi, rbox(0.52, 0.16, 0.28, 0.03), roofX, roofY + 0.14, 0);
    }
  }

  // ---- bumpers, grille, lights, plates
  const bumpMat = s.chromeBumpers ? chrome : body;
  for (const front of [1, -1]) {
    part(bumpMat, rbox(0.2, bodyH * 0.36, wid * 0.99, 0.05),
      front * (len / 2 - 0.03), clear + bodyH * 0.22, 0);
    part(dark, rbox(0.23, 0.1, wid * 0.94, 0.025),
      front * (len / 2 - 0.03), clear + 0.07, 0);
  }
  // Grille: classic chrome bars, EV smooth nose, or a dark intake.
  if (s.ev) {
    part(body, rbox(0.05, bodyH * 0.3, wid * 0.5, 0.03), len / 2 + 0.035, clear + bodyH * 0.58, 0);
    part(chrome, rbox(0.025, 0.035, wid * 0.46, 0.012), len / 2 + 0.07, clear + bodyH * 0.68, 0);
  } else if (s.chromeGrille) {
    part(chrome, rbox(0.06, bodyH * 0.3, wid * 0.44, 0.02), len / 2 + 0.035, clear + bodyH * 0.6, 0);
    for (let i = -2; i <= 2; i++) {
      part(chrome, rbox(0.03, 0.025, wid * 0.42, 0.01), len / 2 + 0.075, clear + bodyH * 0.6 + i * bodyH * 0.06, 0);
    }
  } else {
    part(dark, rbox(0.06, bodyH * 0.26, wid * 0.42, 0.025), len / 2 + 0.035, clear + bodyH * 0.6, 0);
    part(chrome, rbox(0.02, bodyH * 0.3, wid * 0.46, 0.012), len / 2 + 0.005, clear + bodyH * 0.6, 0);
  }

  const lightH = Math.max(0.1, bodyH * 0.16);
  if (s.roundLights) {
    for (const sz of [-1, 1]) {
      const ring = new THREE.CylinderGeometry(0.135, 0.135, 0.05, 16);
      ring.rotateZ(Math.PI / 2);
      part(chrome, ring, len / 2 + 0.045, clear + bodyH * 0.66, sz * wid * 0.3);
      const lens = new THREE.CylinderGeometry(0.1, 0.1, 0.06, 16);
      lens.rotateZ(Math.PI / 2);
      part(head, lens, len / 2 + 0.06, clear + bodyH * 0.66, sz * wid * 0.3);
    }
  } else {
    for (const sz of [-1, 1]) {
      part(head, rbox(0.07, lightH, wid * 0.22, 0.03),
        len / 2 + 0.045, clear + bodyH * 0.66, sz * wid * 0.31);
    }
  }
  for (const sz of [-1, 1]) {
    part(tail, rbox(0.07, lightH * 1.05, wid * 0.22, 0.03),
      -len / 2 - 0.045, clear + bodyH * 0.66, sz * wid * 0.31);
  }
  // Number plates.
  part(plate, rbox(0.02, 0.1, 0.28, 0.012), len / 2 + 0.075, clear + bodyH * 0.3, 0);
  part(plate, rbox(0.02, 0.1, 0.28, 0.012), -len / 2 - 0.075, clear + bodyH * 0.3, 0);

  // ---- mirrors
  for (const sz of [-1, 1]) {
    part(body, rbox(0.16, 0.09, 0.13, 0.03), mirrorX, belt + 0.13, sz * (wid / 2 + 0.1));
    part(dark, rbox(0.07, 0.035, 0.09, 0.01), mirrorX - 0.05, belt + 0.1, sz * (wid / 2 + 0.05));
  }

  // ---- SUV / crossover plastic cladding and arches
  if (s.cladding) {
    for (const sz of [-1, 1]) {
      part(dark, rbox(len * 0.82, 0.1, 0.045, 0.02), 0, clear + 0.055, sz * (wid / 2 + 0.005));
      for (const ax of [len * (s.axleF ?? 0.31), len * (s.axleR ?? -0.31)]) {
        part(dark, rbox(wheelR * 1.7, 0.07, 0.06, 0.025), ax, wheelR + 0.02, sz * (wid / 2 + 0.01));
      }
    }
  }

  // ---- wheels (positions are returned separately so they can spin)
  const axleF = len * (s.axleF ?? 0.31);
  const axleR = len * (s.axleR ?? -0.31);
  const zWheel = wid / 2 - wheelW * 0.42;
  const wheels = [
    { x: axleF, z: zWheel }, { x: axleF, z: -zWheel },
    { x: axleR, z: zWheel }, { x: axleR, z: -zWheel },
  ];

  // Fender lips and a lower rocker line make the silhouette read as a car
  // instead of a slab, even at the default camera distance.
  for (const sz of [-1, 1]) {
    for (const ax of [axleF, axleR]) {
      // A dark inner arch shadow under a body-coloured fender lip.
      const well = new THREE.TorusGeometry(wheelR * 1.12, wheelR * 0.1, 3, 10, Math.PI);
      part(dark, well, ax, wheelR, sz * (wid / 2 + 0.006));
      const lip = new THREE.TorusGeometry(wheelR * 1.16, 0.042, 5, 12, Math.PI);
      part(body, lip, ax, wheelR, sz * (wid / 2 + 0.016));
    }
    if (!s.cladding) {
      part(dark, rbox(len * 0.42, 0.09, 0.035, 0.012),
        0, clear + 0.055, sz * (wid / 2 + 0.006));
    }
  }

  // Rear-mounted spare wheel for the UAZ-style off-roader.
  if (s.spare) {
    const spareGeo = new THREE.CylinderGeometry(wheelR * 0.92, wheelR * 0.92, wheelW * 0.9, 14);
    spareGeo.rotateX(Math.PI / 2);
    part(dark, spareGeo, -len / 2 - 0.13, clear + bodyH * 0.55, 0);
    const hubGeo = new THREE.CylinderGeometry(wheelR * 0.42, wheelR * 0.42, wheelW * 0.95, 12);
    hubGeo.rotateX(Math.PI / 2);
    part(chrome, hubGeo, -len / 2 - 0.14, clear + bodyH * 0.55, 0);
  }

  return {
    body: mergeParts(body),
    glass: mergeParts(glass),
    dark: mergeParts(dark),
    chrome: mergeParts(chrome),
    head: mergeParts(head),
    tail: mergeParts(tail),
    plate: mergeParts(plate),
    taxi: mergeParts(taxi),
    wheels,
    wheelR,
    wheelW,
  };
}

function carGeos(model, len, wid, hgt) {
  const key = `${model}:${len.toFixed(2)}:${wid.toFixed(2)}:${hgt.toFixed(2)}`;
  if (!carGeoCache.has(key)) {
    carGeoCache.set(key, buildCarGeos(model, len, wid, hgt));
  }
  return carGeoCache.get(key);
}

function addMesh(group, geo, mat, cast = false) {
  if (!geo) return null;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = cast;
  mesh.receiveShadow = false;
  group.add(mesh);
  return mesh;
}

export function createCarMesh(v) {
  const g = new THREE.Group();
  const model = v.model || 'sedan';
  const len = v.len || 4.5;
  const wid = v.wid || 1.8;
  const hgt = v.hgt || (model === 'van' ? 2.05 : 1.44);
  const geo = carGeos(model, len, wid, hgt);

  addMesh(g, geo.body, carBodyMat(v.color), true);
  addMesh(g, geo.glass, glassMat(), false);
  addMesh(g, geo.dark, darkMat());
  addMesh(g, geo.chrome, chromeMat());
  addMesh(g, geo.head, headMat());
  addMesh(g, geo.tail, tailMat());
  addMesh(g, geo.plate, plateMat());
  if (geo.taxi) addMesh(g, geo.taxi, taxiMat());

  const wg = wheelGeo(geo.wheelR, geo.wheelW);
  const wheels = [];
  for (const p of geo.wheels) {
    const w = new THREE.Mesh(wg, [tireMat(), rimMat()]);
    w.position.set(p.x, geo.wheelR, p.z);
    w.castShadow = true;
    g.add(w);
    wheels.push(w);
  }
  g.userData.kind = 'car';
  g.userData.wheels = wheels;
  g.userData.wheelRadius = geo.wheelR;
  return g;
}

// ---------------------------------------------------------------------------
// Bus
// ---------------------------------------------------------------------------
let busGeoCache = null;

function buildBusGeos(len, wid, hgt) {
  const body = [], glass = [], dark = [], chrome = [], head = [], tail = [], white = [];
  const wheelR = 0.48;
  const floor = 0.5;
  const bodyH = hgt - floor;
  const bodyR = 0.22;

  part(body, rbox(len, bodyH, wid, bodyR), 0, floor + bodyH / 2, 0);
  // Roof cap.
  part(white, rbox(len * 0.985, 0.16, wid * 1.005, 0.06), 0, hgt + 0.03, 0);

  // Window bands along both sides.
  const bandLen = len * 0.82;
  const bandH = bodyH * 0.36;
  for (const sz of [-1, 1]) {
    part(glass, rbox(bandLen, bandH, 0.06, 0.02), 0, floor + bodyH * 0.64, sz * (wid / 2 + 0.01));
    for (let i = 0; i <= 6; i++) {
      part(body, rbox(0.09, bandH + 0.06, 0.06, 0.02),
        -bandLen / 2 + (i * bandLen) / 6, floor + bodyH * 0.64, sz * (wid / 2 + 0.015));
    }
    part(white, rbox(len * 0.95, 0.14, 0.05, 0.02), 0, floor + bodyH * 0.32, sz * (wid / 2 + 0.012));
  }

  // Windshield, rear window and destination board.
  part(glass, rbox(0.07, bandH * 1.02, wid * 0.84, 0.03), len / 2 + 0.02, floor + bodyH * 0.64, 0);
  part(glass, rbox(0.07, bandH * 0.9, wid * 0.78, 0.03), -len / 2 - 0.02, floor + bodyH * 0.66, 0);
  part(head, rbox(0.05, 0.28, wid * 0.48, 0.02), len / 2 + 0.06, floor + bodyH * 0.86, 0);

  // Doors on the right side (+z).
  for (const dx of [len * 0.32, -len * 0.03]) {
    part(glass, rbox(1.0, bodyH * 0.6, 0.07, 0.02), dx, floor + bodyH * 0.5, wid / 2 + 0.02);
    part(body, rbox(0.07, bodyH * 0.62, 0.08, 0.02), dx + 0.52, floor + bodyH * 0.5, wid / 2 + 0.03);
    part(dark, rbox(0.03, bodyH * 0.58, 0.04, 0.01), dx - 0.5, floor + bodyH * 0.5, wid / 2 + 0.03);
  }

  // Bumpers and lights.
  for (const front of [1, -1]) {
    part(dark, rbox(0.16, 0.26, wid * 0.94, 0.05), front * (len / 2 + 0.02), floor + 0.16, 0);
  }
  const lh = 0.18;
  for (const sz of [-1, 1]) {
    part(head, rbox(0.07, lh, wid * 0.2, 0.03), len / 2 + 0.07, floor + 0.3, sz * wid * 0.32);
    part(tail, rbox(0.07, lh, wid * 0.2, 0.03), -len / 2 - 0.07, floor + 0.32, sz * wid * 0.32);
  }

  // Roof AC unit.
  part(white, rbox(2.3, 0.26, wid * 0.5, 0.08), -len * 0.1, hgt + 0.2, 0);

  const axleF = len * 0.31;
  const axleR = -len * 0.29;
  const wheelW = 0.34;
  const zWheel = wid / 2 - wheelW * 0.35;

  return {
    body: mergeParts(body), glass: mergeParts(glass), dark: mergeParts(dark),
    chrome: mergeParts(chrome), head: mergeParts(head), tail: mergeParts(tail),
    white: mergeParts(white),
    wheels: [
      { x: axleF, z: zWheel }, { x: axleF, z: -zWheel },
      { x: axleR, z: zWheel }, { x: axleR, z: -zWheel },
    ],
    wheelR, wheelW,
  };
}

export function createBusMesh(v) {
  const g = new THREE.Group();
  const len = v.len || 9.4;
  const wid = v.wid || 2.5;
  const hgt = v.hgt || 3.05;
  if (!busGeoCache) busGeoCache = buildBusGeos(len, wid, hgt);
  const geo = busGeoCache;

  addMesh(g, geo.body, carBodyMat(v.color), true);
  addMesh(g, geo.glass, glassMat(), false);
  addMesh(g, geo.dark, darkMat());
  addMesh(g, geo.chrome, chromeMat());
  addMesh(g, geo.head, headMat());
  addMesh(g, geo.tail, tailMat());
  addMesh(g, geo.white, carBodyMat(0xf2efe6), true);

  const wg = wheelGeo(geo.wheelR, geo.wheelW);
  const wheels = [];
  for (const p of geo.wheels) {
    const w = new THREE.Mesh(wg, [tireMat(), rimMat()]);
    w.position.set(p.x, geo.wheelR, p.z);
    w.castShadow = true;
    g.add(w);
    wheels.push(w);
  }
  g.userData.kind = 'bus';
  g.userData.wheels = wheels;
  g.userData.wheelRadius = geo.wheelR;
  return g;
}

export function createVehicleMesh(v) {
  return v.kind === 'bus' ? createBusMesh(v) : createCarMesh(v);
}
