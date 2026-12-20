import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeSafe } from '../world/merge.js';
import { makeSignTexture } from '../world/textures.js';

const PI = Math.PI;

export const TRAIN_TYPES = {
  vl80: {
    id: 'vl80',
    name: 'ВЛ80С',
    subtitle: 'Электровоз переменного тока · 2 секции',
    description: 'Рабочая лошадка Октябрьской железной дороги. Две секции, восемь осей, зелёная ливрея и пассажирский состав из восьми вагонов.',
    specs: ['8 вагонов', 'до 110 км/ч', '25 кВ · 50 Гц'],
    cars: 8,
    color: '#3d6a4f',
    leadLength: 19.0,
    maxSpeed: 110,
    mass: 184,
    power: 6520
  },
  ep20: {
    id: 'ep20',
    name: 'ЭП20',
    subtitle: 'Пассажирский электровоз · 1 секция',
    description: 'Современный скоростной электровоз с асинхронным приводом. Белый корпус, красная полоса и восемь пассажирских вагонов.',
    specs: ['8 вагонов', 'до 160 км/ч', '25 кВ · 50 Гц'],
    cars: 8,
    color: '#d9d7d1',
    leadLength: 22.0,
    maxSpeed: 160,
    mass: 135,
    power: 7200
  },
  lastochka: {
    id: 'lastochka',
    name: 'Ласточка',
    subtitle: 'Электропоезд ЭС2Г · 5 вагонов',
    description: 'Скоростной электропоезд «Ласточка». Аэродинамичный нос, просторный салон и плавный ход — идеален для северного экспресса.',
    specs: ['5 вагонов', 'до 160 км/ч', '25 кВ · 50 Гц'],
    cars: 5,
    color: '#e8e5df',
    leadLength: 24.5,
    maxSpeed: 160,
    mass: 270,
    power: 6800
  }
};

function mat(color, roughness = 0.5, metalness = 0.05, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

function makeMaterials(type) {
  const common = {
    dark: mat('#202628', 0.75, 0.15),
    darkSoft: mat('#32393b', 0.9, 0.05),
    steel: mat('#767b78', 0.35, 0.75),
    wheel: mat('#2b2e2e', 0.65, 0.35),
    glass: mat('#2f4d55', 0.14, 0.3, { transparent: true, opacity: 0.34 }),
    cabGlass: mat('#b7d2d8', 0.08, 0.1, { transparent: true, opacity: 0.08 }),
    glassLight: mat('#20383f', 0.12, 0.35, { transparent: true, opacity: 0.55 }),
    red: mat('#b92a32', 0.48, 0.08),
    redDark: mat('#7e1c23', 0.6, 0.08),
    cream: mat('#e8dfc7', 0.62, 0.02),
    white: mat('#e9e7e1', 0.4, 0.04),
    roof: mat('#777b78', 0.75, 0.08),
    roofDark: mat('#3e4443', 0.8, 0.1),
    headlight: new THREE.MeshStandardMaterial({ color: '#fff4d5', emissive: '#ffd794', emissiveIntensity: 3.2, roughness: 0.2 }),
    taillight: new THREE.MeshStandardMaterial({ color: '#ff4438', emissive: '#ff180d', emissiveIntensity: 2.4, roughness: 0.2 }),
    interiorWall: mat('#c9bda7', 0.9, 0),
    interiorWallLight: mat('#ded5c2', 0.9, 0),
    floor: mat('#5c4f43', 0.95, 0),
    seat: mat('#30485a', 0.92, 0),
    seatHead: mat('#e6e1d7', 0.92, 0),
    wood: mat('#7d5d40', 0.8, 0),
    screen: new THREE.MeshStandardMaterial({ color: '#0d262b', emissive: '#3b9aa4', emissiveIntensity: 1.3, roughness: 0.3 }),
    warm: new THREE.MeshStandardMaterial({ color: '#fff0c7', emissive: '#ffd18a', emissiveIntensity: 1.4, roughness: 0.4 }),
    cab: mat('#aeb3ad', 0.65, 0.04)
  };
  if (type === 'vl80') {
    common.body = mat('#37654d', 0.45, 0.08);
    common.bodyDark = mat('#274b39', 0.6, 0.06);
    common.stripe = mat('#e3d9bc', 0.58, 0.02);
    common.accent = mat('#b12d2e', 0.5, 0.05);
    common.skirt = mat('#2a2e2c', 0.8, 0.1);
  } else if (type === 'ep20') {
    common.body = mat('#e4e3df', 0.32, 0.06);
    common.bodyDark = mat('#bfc0bb', 0.55, 0.06);
    common.stripe = mat('#bd2932', 0.4, 0.04);
    common.accent = mat('#31383a', 0.55, 0.15);
    common.skirt = mat('#4a4f50', 0.7, 0.15);
  } else {
    common.body = mat('#e8e6e0', 0.28, 0.05);
    common.bodyDark = mat('#c5c7c3', 0.55, 0.05);
    common.stripe = mat('#d21f2b', 0.35, 0.03);
    common.accent = mat('#282f31', 0.5, 0.2);
    common.skirt = mat('#5a5f5e', 0.7, 0.15);
  }
  return common;
}

function addBox(geos, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rx) g.rotateX(rx);
  if (ry) g.rotateY(ry);
  if (rz) g.rotateZ(rz);
  g.translate(x, y, z);
  geos.push(g);
  return g;
}

function addCylinder(geos, rt, rb, h, x, y, z, axis = 'y', segments = 10, colorMat = null) {
  const g = new THREE.CylinderGeometry(rt, rb, h, segments);
  if (axis === 'x') g.rotateZ(PI / 2);
  if (axis === 'z') g.rotateX(PI / 2);
  g.translate(x, y, z);
  geos.push(g);
  return g;
}

function addRounded(geos, w, h, d, radius, x, y, z, seg = 2) {
  const g = new RoundedBoxGeometry(w, h, d, seg, radius);
  g.translate(x, y, z);
  geos.push(g);
  return g;
}

function addBeam(geos, a, b, thickness) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  if (len < 0.001) return;
  const g = new THREE.BoxGeometry(thickness, thickness, len);
  const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.normalize());
  g.applyQuaternion(q);
  g.translate(mid.x, mid.y, mid.z);
  geos.push(g);
}

function meshFrom(geos, material, cast = true, receive = true) {
  if (!geos.length) return null;
  const merged = mergeSafe(geos, false);
  if (!merged) return null;
  const mesh = new THREE.Mesh(merged, material);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  return mesh;
}

function makeBogie(mats, L, wheelRadius = 0.46, axles = 2) {
  const group = new THREE.Group();
  const dark = [];
  const steel = [];
  const wheels = [];
  const bogieZ = [-(L / 2 - 3.1), L / 2 - 3.1];
  for (const bz of bogieZ) {
    addBox(dark, 2.55, 0.35, 3.1, 0, 0.78, bz);
    addBox(dark, 2.15, 0.45, 0.5, 0, 0.92, bz - 1.0);
    addBox(dark, 2.15, 0.45, 0.5, 0, 0.92, bz + 1.0);
    for (const side of [-1, 1]) {
      addBox(steel, 0.12, 0.65, 2.9, side * 1.18, 0.7, bz);
      for (let a = 0; a < axles; a++) {
        const az = bz + (a - (axles - 1) / 2) * 2.05;
        addCylinder(wheels, wheelRadius, wheelRadius, 0.16, side * 0.8, wheelRadius, az, 'x', 14);
        addCylinder(steel, wheelRadius * 0.56, wheelRadius * 0.56, 0.17, side * 0.8, wheelRadius, az, 'x', 12);
        addCylinder(steel, 0.1, 0.1, 2.0, 0, wheelRadius, az, 'x', 8);
      }
    }
  }
  const darkMesh = meshFrom(dark, mats.darkSoft, true, true);
  const steelMesh = meshFrom(steel, mats.steel, true, true);
  const wheelMesh = meshFrom(wheels, mats.wheel, true, true);
  if (darkMesh) group.add(darkMesh);
  if (steelMesh) group.add(steelMesh);
  if (wheelMesh) group.add(wheelMesh);
  return group;
}

function makePantograph(mats, x, y, z, direction = 1) {
  const group = new THREE.Group();
  const dark = [];
  const steel = [];
  addBox(dark, 1.5, 0.1, 0.9, x, y + 0.05, z);
  for (const side of [-1, 1]) {
    addBox(dark, 0.1, 0.45, 0.35, x + side * 0.55, y + 0.28, z - 0.2 * direction);
    addBeam(steel, new THREE.Vector3(x + side * 0.48, y + 0.32, z - 0.15 * direction), new THREE.Vector3(x + side * 0.28, y + 1.55, z + 0.25 * direction), 0.065);
    addBeam(steel, new THREE.Vector3(x + side * 0.28, y + 1.55, z + 0.25 * direction), new THREE.Vector3(x + side * 0.42, y + 2.75, z - 0.1 * direction), 0.055);
  }
  addBox(steel, 1.45, 0.055, 0.12, x, y + 2.78, z - 0.1 * direction);
  addBox(steel, 1.9, 0.04, 0.08, x, y + 2.9, z - 0.1 * direction);
  const a = meshFrom(dark, mats.dark, true, false);
  const b = meshFrom(steel, mats.steel, true, false);
  if (a) group.add(a);
  if (b) group.add(b);
  return group;
}

function addSideWindows(geos, mats, length, y, x, height = 1.05, spacing = 2.0, start = 3.2) {
  const count = Math.max(2, Math.floor((length - start * 2) / spacing));
  const span = spacing * 0.68;
  for (let i = 0; i < count; i++) {
    const z = -length / 2 + start + (i + 0.5) * spacing;
    addBox(geos, 0.035, height, span, x, y, z);
  }
}

function makeDestinationTexture(text, sub = '') {
  return makeSignTexture(text, {
    width: 768, height: 180, fontSize: 92,
    subtext: sub,
    background: '#142b31', accent: '#c8a24c', color: '#f3f0e6'
  });
}

function addDestinationSign(group, mats, text, sub, x, y, z, ry = 0, width = 2.4, height = 0.55) {
  const tex = makeDestinationTexture(text, sub);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false }));
  m.position.set(x, y, z);
  m.rotation.y = ry;
  group.add(m);
  return m;
}

function addHeadlights(geos, mats, frontZ, y = 1.65, spread = 1.0, count = 3) {
  for (let i = 0; i < count; i++) {
    const x = count === 3 ? (i - 1) * spread : (i - 0.5) * spread;
    addCylinder(geos, 0.13, 0.13, 0.07, x, y + (i === 1 && count === 3 ? 0.5 : 0), frontZ, 'z', 12);
  }
}

function makeCabDisplayTexture({ caption, value, unit, sub = '', accent = '#6fe6dd' }) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const bg = ctx.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0, '#0d2228');
  bg.addColorStop(1, '#061116');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = 'rgba(111,230,221,.28)';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 492, 236);
  ctx.fillStyle = 'rgba(111,230,221,.75)';
  ctx.font = '600 25px "Manrope", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(caption.toUpperCase(), 30, 42);
  ctx.fillStyle = accent;
  ctx.font = '700 112px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(value, unit ? 232 : 256, 128);
  if (unit) {
    ctx.font = '600 34px "Manrope", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(217,245,242,.8)';
    ctx.fillText(unit, 362, 150);
  }
  ctx.strokeStyle = 'rgba(111,230,221,.22)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(28, 196);
  ctx.lineTo(484, 196);
  ctx.stroke();
  ctx.fillStyle = 'rgba(217,245,242,.72)';
  ctx.font = '600 24px "Manrope", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(sub.toUpperCase(), 30, 224);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function addInteriorLighting(group, mats, length, ceilingY) {
  for (let z = -length / 2 + 4; z <= length / 2 - 4; z += 4.2) {
    const light = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.03, 1.6), mats.warm);
    light.position.set(0, ceilingY - 0.06, z);
    group.add(light);
  }
}

function buildPassengerInterior(group, mats, L, type, player) {
  if (!player) return;
  const width = 2.85;
  const floorY = 1.1;
  const ceilingY = 3.75;
  const floor = new THREE.Mesh(new THREE.BoxGeometry(width, 0.08, L - 0.6), mats.floor);
  floor.position.y = floorY;
  floor.receiveShadow = true;
  group.add(floor);
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(width, 0.08, L - 0.6), mats.interiorWallLight);
  ceiling.position.y = ceilingY;
  group.add(ceiling);
  const lowerWalls = [];
  const upperWalls = [];
  for (const side of [-1, 1]) {
    addBox(lowerWalls, 0.08, 1.0, L - 0.8, side * width / 2, floorY + 0.55, 0);
    addBox(upperWalls, 0.08, 0.45, L - 0.8, side * width / 2, ceilingY - 0.3, 0);
  }
  const lower = meshFrom(lowerWalls, mats.interiorWall, false, true);
  const upper = meshFrom(upperWalls, mats.interiorWallLight, false, true);
  if (lower) group.add(lower);
  if (upper) group.add(upper);

  // Window band, tinted from the inside.
  for (const side of [-1, 1]) {
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.05, L - 5.2), mats.glassLight);
    glass.position.set(side * (width / 2 - 0.02), 2.75, 0);
    group.add(glass);
    for (let z = -L / 2 + 3.3; z <= L / 2 - 3.3; z += 2.1) {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.12, 0.07), mats.dark);
      frame.position.set(side * (width / 2 - 0.01), 2.75, z);
      group.add(frame);
    }
  }

  // Seats, arranged 2 + 2 around a central aisle.
  const seatGeos = [];
  const headGeos = [];
  const rows = Math.floor((L - 6) / 1.45);
  for (let r = 0; r < rows; r++) {
    const z = -L / 2 + 3.2 + r * 1.45;
    for (const side of [-1, 1]) {
      const x = side * 1.02;
      addBox(seatGeos, 0.72, 0.15, 0.62, x, 1.52, z);
      addBox(seatGeos, 0.72, 0.75, 0.16, x, 1.88, z - 0.24, -0.1);
      addBox(seatGeos, 0.12, 0.45, 0.12, x - side * 0.25, 1.32, z + 0.22);
      addBox(headGeos, 0.5, 0.34, 0.1, x, 2.22, z - 0.27, -0.1);
    }
  }
  const seats = meshFrom(seatGeos, mats.seat, true, true);
  const heads = meshFrom(headGeos, mats.seatHead, false, true);
  if (seats) group.add(seats);
  if (heads) group.add(heads);

  // Luggage racks and partitions at the vestibules.
  const rackGeos = [];
  for (const side of [-1, 1]) {
    addBox(rackGeos, 0.45, 0.05, L - 7.5, side * 1.15, 3.35, 0);
    addBox(rackGeos, 0.04, 0.45, 0.04, side * 1.3, 3.12, -L / 2 + 4);
    addBox(rackGeos, 0.04, 0.45, 0.04, side * 1.3, 3.12, L / 2 - 4);
  }
  const racks = meshFrom(rackGeos, mats.darkSoft, false, true);
  if (racks) group.add(racks);

  const partitionGeos = [];
  for (const end of [-1, 1]) {
    addBox(partitionGeos, 2.1, 2.65, 0.08, 0.36, 2.42, end * (L / 2 - 2.8));
    addBox(partitionGeos, 0.08, 2.65, 0.08, -0.7, 2.42, end * (L / 2 - 2.8));
    addBox(partitionGeos, 0.75, 2.1, 0.06, 0.85, 2.1, end * (L / 2 - 2.75));
  }
  const partitions = meshFrom(partitionGeos, mats.interiorWall, false, true);
  if (partitions) group.add(partitions);

  // Toilet / service cubicle.
  const cubicle = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.4, 1.6), mats.interiorWall);
  cubicle.position.set(-1.0, 2.3, -L / 2 + 2.2);
  group.add(cubicle);
  const cubicleDoor = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.9, 0.7), mats.wood);
  cubicleDoor.position.set(-0.48, 2.1, -L / 2 + 2.2);
  group.add(cubicleDoor);

  addInteriorLighting(group, mats, L, ceilingY);

  // Aisle carpet.
  const aisle = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.02, L - 6), mats.redDark);
  aisle.position.set(0, floorY + 0.05, 0);
  group.add(aisle);
}

function buildCabInterior(group, mats, L, style, end = 1) {
  const frontZ = end * (L / 2 - 0.35);
  const sign = end;
  const cabGroup = new THREE.Group();
  const floorY = 1.12;
  const ceilingY = 3.86;
  const width = 2.8;
  const zAt = offset => frontZ - sign * offset;
  const eye = new THREE.Vector3(0.3, 2.99, zAt(2.3));

  // Floor, ceiling and side walls built around a real side-window opening.
  const floor = new THREE.Mesh(new THREE.BoxGeometry(width, 0.08, 4.1), mats.floor);
  floor.position.set(0, floorY, zAt(2.05));
  floor.receiveShadow = true;
  cabGroup.add(floor);
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(width, 0.07, 4.1), mats.interiorWallLight);
  ceiling.position.set(0, ceilingY, zAt(2.05));
  cabGroup.add(ceiling);

  const wallParts = [];
  const trimParts = [];
  for (const side of [-1, 1]) {
    const x = side * (width / 2);
    // Lower panelled wall and upper header leave a clear opening for the window.
    addBox(wallParts, 0.08, 1.38, 4.1, x, 1.81, zAt(2.05));
    addBox(wallParts, 0.08, 0.3, 4.1, x, 3.71, zAt(2.05));
    addBox(wallParts, 0.08, 2.74, 0.42, x, 2.51, zAt(0.21));
    addBox(wallParts, 0.08, 2.74, 0.2, x, 2.51, zAt(2.52));
    addBox(wallParts, 0.08, 2.74, 1.18, x, 2.51, zAt(3.21));
    addBox(wallParts, 0.08, 2.74, 0.3, x, 2.51, zAt(3.95));
    // Window sill and header trim.
    addBox(trimParts, 0.12, 0.07, 2.02, side * (width / 2 - 0.02), 2.48, zAt(1.42));
    addBox(trimParts, 0.12, 0.07, 2.02, side * (width / 2 - 0.02), 3.58, zAt(1.42));
    addBox(trimParts, 0.12, 1.1, 0.07, side * (width / 2 - 0.02), 3.03, zAt(0.42));
    addBox(trimParts, 0.12, 1.1, 0.07, side * (width / 2 - 0.02), 3.03, zAt(2.42));
    // Recessed door handle on the rear cab wall.
    addBox(trimParts, 0.06, 0.22, 0.1, side * (width / 2 - 0.07), 2.4, zAt(3.2));
    addBox(trimParts, 0.045, 0.04, 0.4, side * (width / 2 - 0.08), 2.34, zAt(3.24));
  }
  for (const side of [-1, 1]) {
    const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(0.025, 1.04, 1.94), mats.cabGlass);
    sideGlass.position.set(side * (width / 2 - 0.01), 3.03, zAt(1.42));
    cabGroup.add(sideGlass);
  }
  const wallMesh = meshFrom(wallParts, mats.cab, false, true);
  if (wallMesh) cabGroup.add(wallMesh);
  const trimMesh = meshFrom(trimParts, mats.darkSoft, false, true);
  if (trimMesh) cabGroup.add(trimMesh);

  // Front bulkhead frame around the windscreen.
  const frameParts = [];
  addBox(frameParts, width, 0.24, 0.14, 0, 3.72, zAt(0.04));
  addBox(frameParts, width, 0.2, 0.14, 0, 2.44, zAt(0.04));
  addBox(frameParts, 0.2, 2.72, 0.14, -1.3, 2.51, zAt(0.04));
  addBox(frameParts, 0.2, 2.72, 0.14, 1.3, 2.51, zAt(0.04));
  addBox(frameParts, 0.055, 1.12, 0.1, 0, 3.12, zAt(0.015));
  const frameMesh = meshFrom(frameParts, mats.cab, false, true);
  if (frameMesh) cabGroup.add(frameMesh);

  // Solar visor over the windscreen.
  const visor = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.11, 0.34), mats.darkSoft);
  visor.position.set(0, 3.58, zAt(0.24));
  visor.rotation.x = -sign * 0.16;
  cabGroup.add(visor);

  // Windshield glass, split by the slim centre post.
  const glass = new THREE.Mesh(new THREE.BoxGeometry(2.36, 1.08, 0.025), mats.cabGlass);
  glass.position.set(0, 3.08, zAt(0.0));
  cabGroup.add(glass);

  // Dashboard body, top pad and binnacles.
  const desk = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.46, 0.78), mats.darkSoft);
  desk.position.set(0, 2.17, zAt(0.56));
  desk.rotation.x = sign * 0.06;
  cabGroup.add(desk);
  const dashTop = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.075, 0.55), mats.dark);
  dashTop.position.set(0, 2.385, zAt(0.68));
  cabGroup.add(dashTop);
  const lowerConsole = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.78, 0.34), mats.cab);
  lowerConsole.position.set(0, 1.66, zAt(0.18));
  cabGroup.add(lowerConsole);
  for (const side of [-1, 1]) {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.04), mats.dark);
    vent.position.set(side * 0.94, 2.26, zAt(0.93));
    cabGroup.add(vent);
  }

  // Instrument binnacles angled toward the driver.
  const housingParts = [];
  addBox(housingParts, 0.9, 0.44, 0.26, 0.3, 2.59, zAt(0.9), 0, 0, 0);
  addBox(housingParts, 0.62, 0.36, 0.24, -0.56, 2.57, zAt(0.92));
  const housing = meshFrom(housingParts, mats.dark, false, true);
  if (housing) cabGroup.add(housing);

  const mainTex = makeCabDisplayTexture({
    caption: 'КЛУБ-У · СКОРОСТЬ',
    value: '0',
    unit: 'КМ/Ч',
    sub: '25 КВ · 50 ГЦ · ПИТАНИЕ НОРМА',
    accent: '#7af2e4'
  });
  const mainScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.72, 0.36),
    new THREE.MeshBasicMaterial({ map: mainTex, toneMapped: false, side: THREE.DoubleSide })
  );
  mainScreen.position.set(0.3, 2.66, zAt(0.75));
  mainScreen.lookAt(eye);
  cabGroup.add(mainScreen);

  const auxTex = makeCabDisplayTexture({
    caption: 'СИГНАЛЫ · МАРШРУТ',
    value: '0',
    unit: 'КМ/Ч',
    sub: 'ВПЕРЁД · ХОЛОСТОЙ ХОД',
    accent: '#ffd07c'
  });
  const auxScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.5, 0.27),
    new THREE.MeshBasicMaterial({ map: auxTex, toneMapped: false, side: THREE.DoubleSide })
  );
  auxScreen.position.set(-0.56, 2.64, zAt(0.79));
  auxScreen.lookAt(eye);
  cabGroup.add(auxScreen);

  // Small telltales and warning lamps on the dashboard.
  const lamps = [];
  for (let i = 0; i < 6; i++) {
    addCylinder(lamps, 0.022, 0.022, 0.025, 0.72 + i * 0.075, 2.43, zAt(0.95), 'z', 8);
  }
  const lampMesh = meshFrom(lamps, mats.headlight, false, false);
  if (lampMesh) cabGroup.add(lampMesh);

  // Traction controller, brake valve and reverser.
  const levers = [];
  const knobs = [];
  addCylinder(levers, 0.03, 0.045, 0.52, -0.93, 2.54, zAt(1.02), 'y', 8);
  addCylinder(levers, 0.022, 0.035, 0.42, -0.72, 2.5, zAt(1.05), 'y', 8);
  addCylinder(levers, 0.024, 0.036, 0.36, 0.99, 2.48, zAt(1.04), 'y', 8);
  addBox(knobs, 0.085, 0.085, 0.3, -0.93, 2.8, zAt(1.2));
  addBox(knobs, 0.075, 0.075, 0.26, -0.72, 2.72, zAt(1.19));
  addBox(knobs, 0.08, 0.08, 0.22, 0.99, 2.66, zAt(1.17));
  const leverMesh = meshFrom(levers, mats.steel, false, false);
  if (leverMesh) cabGroup.add(leverMesh);
  const knobMesh = meshFrom(knobs, mats.dark, false, false);
  if (knobMesh) cabGroup.add(knobMesh);

  // Driver and assistant seats, set back so the view over the desk stays clear.
  for (const x of [0.3, -0.72]) {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.13, 0.62), mats.seat);
    seat.position.set(x, 1.64, zAt(3.05));
    cabGroup.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.86, 0.14), mats.seat);
    back.position.set(x, 2.02, zAt(3.36));
    back.rotation.x = -0.12 * sign;
    cabGroup.add(back);
    const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.26, 0.12), mats.seat);
    headrest.position.set(x, 2.52, zAt(3.45));
    cabGroup.add(headrest);
  }

  // Cab ceiling lamp and subtle warm glow strip.
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.035, 0.34), mats.warm);
  lamp.position.set(0.1, ceilingY - 0.055, zAt(1.75));
  cabGroup.add(lamp);
  const lamp2 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.03, 0.44), mats.warm);
  lamp2.position.set(0, ceilingY - 0.055, zAt(0.55));
  cabGroup.add(lamp2);

  cabGroup.userData.cabPosition = eye.clone();
  cabGroup.userData.frontZ = frontZ;
  cabGroup.userData.interiorRoot = true;
  group.add(cabGroup);
  return cabGroup;
}

function buildEngineRoomInterior(group, mats, L) {
  const floorY = 1.08;
  const ceilingY = 3.78;
  const floor = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.07, L - 4.5), mats.darkSoft);
  floor.position.set(0, floorY, 0);
  group.add(floor);
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.06, L - 4.5), mats.darkSoft);
  ceiling.position.set(0, ceilingY, 0);
  group.add(ceiling);
  const cabinets = [];
  for (const side of [-1, 1]) {
    addBox(cabinets, 0.42, 2.2, L - 6.5, side * 1.12, 2.2, 0);
    addBox(cabinets, 0.46, 0.12, L - 6.5, side * 1.12, 3.25, 0);
    for (let z = -L / 2 + 4; z < L / 2 - 3; z += 1.5) {
      addBox(cabinets, 0.03, 0.55, 0.5, side * 0.9, 2.8, z);
    }
  }
  const cab = meshFrom(cabinets, mats.cab, false, true);
  if (cab) group.add(cab);
  for (let z = -L / 2 + 5; z <= L / 2 - 4; z += 4.5) {
    const light = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.03, 1.2), mats.warm);
    light.position.set(0, ceilingY - 0.05, z);
    group.add(light);
  }
}

function buildVL80Section(mats, L, player, sectionIndex, cabAtFront = true) {
  const group = new THREE.Group();
  const body = [];
  const bodyDark = [];
  const stripe = [];
  const skirt = [];
  const glass = [];
  const steel = [];
  const dark = [];
  const roof = [];
  const red = [];
  const lights = [];
  const tails = [];
  const front = L / 2;

  addRounded(body, 3.04, 2.72, L - 0.7, 0.16, 0, 2.55, 0);
  addBox(bodyDark, 3.02, 0.55, L - 0.9, 0, 1.2, 0);
  addBox(stripe, 3.06, 0.52, L - 1.1, 0, 3.45, 0);
  addBox(roof, 2.86, 0.22, L - 1.1, 0, 3.98, 0);
  addBox(skirt, 2.8, 0.42, L - 1.0, 0, 1.05, 0);
  addBox(dark, 2.6, 0.16, L - 1.0, 0, 0.9, 0);

  // Cab front and rear faces.
  addBox(body, 3.0, 2.7, 0.25, 0, 2.55, front - 0.22);
  addBox(body, 3.0, 2.7, 0.25, 0, 2.55, -front + 0.22);
  addBox(stripe, 3.02, 0.5, 0.28, 0, 3.45, front - 0.22);
  addBox(stripe, 3.02, 0.5, 0.28, 0, 3.45, -front + 0.22);
  addBox(dark, 2.4, 0.3, 0.4, 0, 1.05, front + 0.04);
  addBox(dark, 2.4, 0.3, 0.4, 0, 1.05, -front - 0.04);

  // Windscreens: two panes at each cab end.
  for (const end of [-1, 1]) {
    for (const x of [-0.66, 0.66]) {
      addBox(glass, 0.95, 0.88, 0.04, x, 3.24, end * (front + 0.015), 0, 0, 0);
    }
    addBox(glass, 0.03, 0.7, 0.9, -1.5, 3.0, end * (front - 0.85));
    addBox(glass, 0.03, 0.7, 0.9, 1.5, 3.0, end * (front - 0.85));
  }

  // Side windows and louvres.
  addSideWindows(glass, mats, L, 3.28, 1.535, 0.72, 2.3, 3.0);
  for (const side of [-1, 1]) {
    for (let z = -L / 2 + 4; z < L / 2 - 4; z += 2.1) {
      addBox(dark, 0.035, 0.58, 1.15, side * 1.536, 2.45, z);
    }
  }

  // Side number plate and grille details.
  for (const side of [-1, 1]) {
    addBox(steel, 0.02, 0.3, 1.6, side * 1.55, 2.92, -1.0);
    addBox(steel, 0.02, 0.3, 1.6, side * 1.55, 2.92, 3.8);
  }

  // Buffer beams, couplers and buffers.
  for (const end of [-1, 1]) {
    addBox(red, 2.9, 0.3, 0.2, 0, 0.92, end * (front + 0.12));
    for (const x of [-0.85, 0.85]) {
      addCylinder(steel, 0.18, 0.18, 0.3, x, 0.98, end * (front + 0.32), 'z', 10);
      addCylinder(dark, 0.24, 0.24, 0.12, x, 0.98, end * (front + 0.43), 'z', 10);
    }
    addBox(steel, 0.18, 0.18, 0.7, 0, 0.8, end * (front + 0.35));
  }

  // Head and tail lights.
  addHeadlights(lights, mats, front + 0.3, 1.7, 1.0, 3);
  addHeadlights(tails, mats, -front - 0.3, 1.7, 1.0, 3);
  for (const x of [-1.02, 1.02]) {
    addCylinder(dark, 0.18, 0.18, 0.1, x, 3.28, front + 0.1, 'z', 10);
  }

  // Roof equipment and insulators.
  for (let z = -L / 2 + 4; z <= L / 2 - 4; z += 3.1) {
    addBox(dark, 0.8, 0.16, 1.1, 0, 4.14, z);
  }
  for (const x of [-0.7, 0.7]) {
    addCylinder(steel, 0.1, 0.13, 0.55, x, 4.38, -L / 2 + 4.2, 'y', 8);
  }

  const bodyMesh = meshFrom(body, mats.body);
  const bodyDarkMesh = meshFrom(bodyDark, mats.bodyDark);
  const stripeMesh = meshFrom(stripe, mats.stripe);
  const skirtMesh = meshFrom(skirt, mats.skirt);
  const glassMesh = meshFrom(glass, mats.glass, false, false);
  const steelMesh = meshFrom(steel, mats.steel);
  const darkMesh = meshFrom(dark, mats.dark);
  const roofMesh = meshFrom(roof, mats.roof);
  const redMesh = meshFrom(red, mats.accent);
  const headMesh = meshFrom(lights, mats.headlight, false, false);
  const tailMesh = meshFrom(tails, mats.taillight, false, false);
  [bodyMesh, bodyDarkMesh, stripeMesh, skirtMesh, glassMesh, steelMesh, darkMesh, roofMesh, redMesh, headMesh, tailMesh]
    .forEach(m => m && group.add(m));

  group.add(makeBogie(mats, L, 0.625, 2));
  group.add(makePantograph(mats, 0, 4.22, 3.8, 1));

  if (player) {
    buildCabInterior(group, mats, L, 'vl80', 1);
    buildCabInterior(group, mats, L, 'vl80', -1);
    buildEngineRoomInterior(group, mats, L);
  }

  // Number plate on the side.
  const plateTex = makeDestinationTexture('ВЛ80С-1247', 'ОКТЯБРЬСКАЯ ЖЕЛЕЗНАЯ ДОРОГА');
  const plateMat = new THREE.MeshBasicMaterial({ map: plateTex, side: THREE.DoubleSide, toneMapped: false });
  for (const side of [-1, 1]) {
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.5), plateMat);
    plate.position.set(side * 1.56, 2.3, -L / 2 + 2.4);
    plate.rotation.y = side > 0 ? PI / 2 : -PI / 2;
    group.add(plate);
  }
  return group;
}

function buildEP20(mats, L, player) {
  const group = new THREE.Group();
  const body = [];
  const bodyDark = [];
  const stripe = [];
  const skirt = [];
  const glass = [];
  const steel = [];
  const dark = [];
  const roof = [];
  const red = [];
  const lights = [];
  const tails = [];
  const front = L / 2;

  addRounded(body, 3.06, 2.8, L - 0.8, 0.28, 0, 2.55, 0);
  addBox(bodyDark, 3.02, 0.5, L - 1.0, 0, 1.2, 0);
  addBox(stripe, 3.08, 0.28, L - 1.1, 0, 2.1, 0);
  addBox(stripe, 3.08, 0.16, L - 1.1, 0, 3.4, 0);
  addBox(roof, 2.9, 0.22, L - 1.2, 0, 4.02, 0);
  addBox(skirt, 2.85, 0.4, L - 1.0, 0, 1.05, 0);

  // Sloped cab noses.
  for (const end of [-1, 1]) {
    addBox(body, 2.98, 2.4, 0.2, 0, 2.35, end * (front - 0.22));
    addBox(body, 2.92, 1.0, 0.3, 0, 3.0, end * (front + 0.02));
    addBox(dark, 2.55, 0.34, 0.35, 0, 1.0, end * (front + 0.12));
    for (const x of [-0.68, 0.68]) {
      addBox(glass, 0.98, 0.82, 0.035, x, 3.28, end * (front + 0.17), 0, 0, 0);
    }
    addBox(glass, 0.03, 0.6, 0.8, -1.5, 3.0, end * (front - 0.95));
    addBox(glass, 0.03, 0.6, 0.8, 1.5, 3.0, end * (front - 0.95));
    addBox(red, 2.9, 0.3, 0.2, 0, 0.9, end * (front + 0.18));
    for (const x of [-0.86, 0.86]) {
      addCylinder(steel, 0.17, 0.17, 0.28, x, 0.95, end * (front + 0.35), 'z', 10);
      addCylinder(dark, 0.22, 0.22, 0.1, x, 0.95, end * (front + 0.46), 'z', 10);
    }
    addBox(steel, 0.17, 0.17, 0.65, 0, 0.78, end * (front + 0.38));
  }
  addSideWindows(glass, mats, L, 3.3, 1.54, 0.7, 2.4, 3.6);
  addHeadlights(lights, mats, front + 0.38, 1.7, 1.0, 3);
  addHeadlights(tails, mats, -front - 0.38, 1.7, 1.0, 3);

  // Side grilles and number.
  for (const side of [-1, 1]) {
    for (let z = -L / 2 + 5; z < L / 2 - 4; z += 2.8) {
      addBox(dark, 0.03, 0.36, 1.5, side * 1.545, 2.55, z);
    }
  }
  for (let z = -L / 2 + 5; z <= L / 2 - 5; z += 3.0) {
    addBox(dark, 0.7, 0.13, 0.9, 0, 4.15, z);
  }
  group.add(makeBogie(mats, L, 0.625, 2));
  group.add(makePantograph(mats, 0, 4.24, 1.5, 1));
  group.add(makePantograph(mats, 0, 4.24, -3.5, -1));

  const bodyMesh = meshFrom(body, mats.body);
  const bodyDarkMesh = meshFrom(bodyDark, mats.bodyDark);
  const stripeMesh = meshFrom(stripe, mats.stripe);
  const skirtMesh = meshFrom(skirt, mats.skirt);
  const glassMesh = meshFrom(glass, mats.glass, false, false);
  const steelMesh = meshFrom(steel, mats.steel);
  const darkMesh = meshFrom(dark, mats.dark);
  const roofMesh = meshFrom(roof, mats.roof);
  const redMesh = meshFrom(red, mats.accent);
  const headMesh = meshFrom(lights, mats.headlight, false, false);
  const tailMesh = meshFrom(tails, mats.taillight, false, false);
  [bodyMesh, bodyDarkMesh, stripeMesh, skirtMesh, glassMesh, steelMesh, darkMesh, roofMesh, redMesh, headMesh, tailMesh]
    .forEach(m => m && group.add(m));

  if (player) {
    buildCabInterior(group, mats, L, 'ep20', 1);
    buildCabInterior(group, mats, L, 'ep20', -1);
    buildEngineRoomInterior(group, mats, L);
  }
  return group;
}

function buildLastochkaCar(mats, L, player, lead, tail) {
  const group = new THREE.Group();
  const body = [];
  const bodyDark = [];
  const stripe = [];
  const skirt = [];
  const glass = [];
  const steel = [];
  const dark = [];
  const roof = [];
  const lights = [];
  const tails = [];
  const front = L / 2;

  addRounded(body, 3.1, 2.9, L - 0.7, 0.36, 0, 2.58, 0);
  addBox(bodyDark, 3.06, 0.52, L - 0.9, 0, 1.22, 0);
  addBox(skirt, 2.9, 0.42, L - 1.0, 0, 1.02, 0);
  addBox(roof, 2.85, 0.2, L - 1.1, 0, 4.08, 0);
  addBox(stripe, 3.12, 0.14, L - 1.1, 0, 2.26, 0);
  for (const side of [-1, 1]) {
    addBox(dark, 0.04, 0.78, L - 5.4, side * 1.555, 3.18, 0);
    addBox(glass, 0.03, 0.62, L - 6.2, side * 1.57, 3.2, 0);
  }
  addSideWindows(glass, mats, L, 3.2, 1.555, 0.62, 2.0, 3.0);
  addSideWindows(stripe, mats, L, 1.62, 1.556, 0.2, 2.0, 3.0);

  // Door outlines.
  for (const end of [-1, 1]) {
    for (const side of [-1, 1]) {
      addBox(dark, 0.03, 1.9, 0.95, side * 1.56, 2.2, end * (front - 2.4));
      addBox(glass, 0.02, 0.7, 0.62, side * 1.575, 2.75, end * (front - 2.4));
    }
  }

  // Lead/tail nose.
  if (lead || tail) {
    const end = lead ? 1 : -1;
    const nose = new THREE.SphereGeometry(1, 20, 10);
    nose.scale(1.52, 1.38, 2.8);
    nose.translate(0, 2.65, end * (front - 0.55));
    body.push(nose);
    addBox(dark, 2.75, 0.72, 0.3, 0, 3.18, end * (front + 1.2));
    addBox(glass, 2.4, 0.78, 0.06, 0, 3.2, end * (front + 1.48));
    addBox(stripe, 2.4, 0.16, 0.12, 0, 2.25, end * (front + 1.5));
    addBox(red, 2.6, 0.26, 0.2, 0, 0.9, end * (front + 1.45));
    for (const x of [-0.78, 0.78]) {
      addCylinder(steel, 0.16, 0.16, 0.3, x, 0.95, end * (front + 1.62), 'z', 10);
      addCylinder(dark, 0.22, 0.22, 0.1, x, 0.95, end * (front + 1.73), 'z', 10);
    }
    addBox(steel, 0.16, 0.16, 0.6, 0, 0.78, end * (front + 1.65));
    addHeadlights(lights, mats, end * (front + 1.73), 1.7, 0.9, 2);
    addHeadlights(tails, mats, end * (front + 1.73), 1.2, 0.9, 2);
    if (lead) addDestinationSign(group, mats, 'МОСКВА', 'ЛАСТОЧКА · 816', 0, 2.65, front + 1.51, 0, 2.6, 0.52);
  }

  group.add(makeBogie(mats, L, 0.43, 2));
  if (!lead && !tail) {
    group.add(makePantograph(mats, 0, 4.27, 0.5, 1));
  } else if (!lead && tail) {
    group.add(makePantograph(mats, 0, 4.27, -2.5, -1));
  }

  const bodyMesh = meshFrom(body, mats.body);
  const bodyDarkMesh = meshFrom(bodyDark, mats.bodyDark);
  const stripeMesh = meshFrom(stripe, mats.stripe);
  const skirtMesh = meshFrom(skirt, mats.skirt);
  const glassMesh = meshFrom(glass, mats.glass, false, false);
  const steelMesh = meshFrom(steel, mats.steel);
  const darkMesh = meshFrom(dark, mats.dark);
  const roofMesh = meshFrom(roof, mats.roof);
  const redMesh = meshFrom(red, mats.accent);
  const headMesh = meshFrom(lights, mats.headlight, false, false);
  const tailMesh = meshFrom(tails, mats.taillight, false, false);
  [bodyMesh, bodyDarkMesh, stripeMesh, skirtMesh, glassMesh, steelMesh, darkMesh, roofMesh, redMesh, headMesh, tailMesh]
    .forEach(m => m && group.add(m));

  if (player) {
    buildPassengerInterior(group, mats, L, 'lastochka', true);
    if (lead) buildCabInterior(group, mats, L, 'lastochka', 1);
    if (tail) buildCabInterior(group, mats, L, 'lastochka', -1);
  }
  return group;
}

function buildPassengerCar(mats, L, player, type, index) {
  const group = new THREE.Group();
  const body = [];
  const bodyDark = [];
  const stripe = [];
  const skirt = [];
  const glass = [];
  const steel = [];
  const dark = [];
  const roof = [];
  const lights = [];
  const tails = [];
  const front = L / 2;

  addRounded(body, 3.05, 2.8, L - 0.55, 0.2, 0, 2.58, 0);
  addBox(bodyDark, 3.02, 0.55, L - 0.9, 0, 1.2, 0);
  addBox(stripe, 3.08, 0.2, L - 1.0, 0, 2.28, 0);
  addBox(stripe, 3.08, 0.08, L - 1.0, 0, 3.48, 0);
  addBox(roof, 2.85, 0.23, L - 1.2, 0, 4.03, 0);
  addBox(skirt, 2.9, 0.42, L - 1.0, 0, 1.04, 0);
  addBox(dark, 2.75, 0.12, L - 1.0, 0, 0.88, 0);

  // Continuous dark window band, on both sides only.
  for (const side of [-1, 1]) {
    addBox(glass, 0.03, 1.0, L - 6.4, side * 1.545, 3.0, 0);
    for (let z = -L / 2 + 4; z <= L / 2 - 4; z += 2.0) {
      addBox(dark, 0.035, 1.1, 0.07, side * 1.55, 3.0, z);
    }
  }

  // End doors and gangways.
  for (const end of [-1, 1]) {
    for (const side of [-1, 1]) {
      addBox(bodyDark, 0.04, 2.0, 1.05, side * 1.55, 2.22, end * (front - 2.35));
      addBox(glass, 0.02, 0.72, 0.68, side * 1.57, 2.72, end * (front - 2.35));
      addBox(steel, 0.05, 0.9, 0.05, side * 1.58, 1.75, end * (front - 2.9));
    }
    addBox(dark, 1.6, 2.4, 0.55, 0, 2.2, end * (front + 0.18));
    addBox(dark, 0.65, 0.7, 0.12, 0, 1.2, end * (front + 0.5));
    addBox(steel, 0.16, 0.16, 0.6, 0, 0.8, end * (front + 0.5));
    addCylinder(steel, 0.17, 0.17, 0.26, -0.82, 0.96, end * (front + 0.4), 'z', 8);
    addCylinder(steel, 0.17, 0.17, 0.26, 0.82, 0.96, end * (front + 0.4), 'z', 8);
  }
  for (let z = -L / 2 + 4; z <= L / 2 - 4; z += 3.0) {
    addBox(dark, 0.75, 0.12, 0.9, 0, 4.18, z);
  }

  const bodyMesh = meshFrom(body, mats.body);
  const bodyDarkMesh = meshFrom(bodyDark, mats.bodyDark);
  const stripeMesh = meshFrom(stripe, mats.stripe);
  const skirtMesh = meshFrom(skirt, mats.skirt);
  const glassMesh = meshFrom(glass, mats.glass, false, false);
  const steelMesh = meshFrom(steel, mats.steel);
  const darkMesh = meshFrom(dark, mats.dark);
  const roofMesh = meshFrom(roof, mats.roof);
  [bodyMesh, bodyDarkMesh, stripeMesh, skirtMesh, glassMesh, steelMesh, darkMesh, roofMesh]
    .forEach(m => m && group.add(m));

  group.add(makeBogie(mats, L, 0.46, 2));
  if (player) buildPassengerInterior(group, mats, L, type, true);

  // Coach number.
  if (index != null) {
    const plateTex = makeDestinationTexture(`ВАГОН ${String(index + 1).padStart(2, '0')}`, 'МУРМАНСК — МОСКВА');
    const plateMat = new THREE.MeshBasicMaterial({ map: plateTex, side: THREE.DoubleSide, toneMapped: false });
    for (const side of [-1, 1]) {
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.4), plateMat);
      plate.position.set(side * 1.56, 2.05, -L / 2 + 4.0);
      plate.rotation.y = side > 0 ? PI / 2 : -PI / 2;
      group.add(plate);
    }
  }
  return group;
}

function makeDoors(carGroup, mats, L, carIndex) {
  const doors = [];
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) {
      const z = end * (L / 2 - 2.35);
      const door = new THREE.Group();
      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.1, 1.05), mats.bodyDark);
      panel.position.y = 2.2;
      door.add(panel);
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.7, 0.68), mats.glass);
      win.position.set(side * 0.04, 2.7, 0);
      door.add(win);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 1.2), mats.steel);
      rail.position.set(side * 0.06, 3.3, 0);
      door.add(rail);
      door.position.set(side * 1.56, 0, z);
      carGroup.add(door);
      // Dark recess behind the sliding panel: reads as an open doorway when the door moves.
      const opening = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 2.06), new THREE.MeshBasicMaterial({ color: '#080d0e', side: THREE.DoubleSide }));
      opening.position.set(side * 1.545, 2.2, z);
      opening.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
      carGroup.add(opening);
      doors.push({
        group: door,
        side,
        end,
        z,
        carIndex,
        closedX: side * 1.56,
        closedZ: z,
        openZ: z - end * 1.04,
        open: false
      });
    }
  }
  return doors;
}

export function createTrain(typeId, { player = true } = {}) {
  const type = TRAIN_TYPES[typeId];
  const mats = makeMaterials(typeId);
  const root = new THREE.Group();
  const cars = [];
  const doors = [];
  let offset = 0;
  let leadCar = null;
  let tailCar = null;

  const addCar = (group, length, kind, extra = {}) => {
    const car = {
      group,
      length,
      kind,
      index: cars.length,
      offset: offset + length / 2,
      interior: Boolean(extra.interior),
      cab: extra.cab || null,
      ...extra
    };
    group.userData.car = car;
    group.position.z = -car.offset;
    group.position.y = 0;
    root.add(group);
    cars.push(car);
    offset += length + 0.55;
    return car;
  };

  if (typeId === 'vl80') {
    const L = 19.0;
    const front = buildVL80Section(mats, L, player, 0, true);
    const lead = addCar(front, L, 'loco', { interior: player, cab: front.children.find(c => c.userData.cabPosition)?.userData.cabPosition || new THREE.Vector3(0.3, 2.99, L / 2 - 2.65) });
    leadCar = lead;
    const rear = buildVL80Section(mats, L, player, 1, false);
    const rearCar = addCar(rear, L, 'loco', { interior: player, cab: rear.children.find(c => c.userData.cabPosition)?.userData.cabPosition || new THREE.Vector3(0.3, 2.99, L / 2 - 2.65) });
    tailCar = rearCar;
    for (let i = 0; i < type.cars; i++) {
      const g = buildPassengerCar(mats, 24.5, player, typeId, i);
      if (player) {
        const d = makeDoors(g, mats, 24.5, cars.length);
        doors.push(...d);
      }
      addCar(g, 24.5, 'coach', { interior: player });
    }
  } else if (typeId === 'ep20') {
    const L = 22.0;
    const g = buildEP20(mats, L, player);
    const cab = g.children.find(c => c.userData.cabPosition)?.userData.cabPosition || new THREE.Vector3(0.3, 2.99, L / 2 - 2.65);
    const lead = addCar(g, L, 'loco', { interior: player, cab });
    leadCar = lead;
    tailCar = lead;
    for (let i = 0; i < type.cars; i++) {
      const car = buildPassengerCar(mats, 24.5, player, typeId, i);
      if (player) doors.push(...makeDoors(car, mats, 24.5, cars.length));
      addCar(car, 24.5, 'coach', { interior: player });
    }
  } else {
    const L = 24.5;
    for (let i = 0; i < type.cars; i++) {
      const lead = i === 0;
      const tail = i === type.cars - 1;
      const g = buildLastochkaCar(mats, L, player, lead, tail);
      if (player) doors.push(...makeDoors(g, mats, L, cars.length));
      const cab = lead ? new THREE.Vector3(0.3, 2.99, L / 2 - 2.65) : null;
      const car = addCar(g, L, lead || tail ? 'emuCab' : 'emu', { interior: player, cab });
      if (lead) leadCar = car;
      if (tail) tailCar = car;
    }
  }

  const totalLength = offset;
  root.userData.train = {
    typeId,
    type,
    cars,
    doors,
    leadCar,
    tailCar,
    totalLength,
    maxSpeed: type.maxSpeed,
    mass: type.mass,
    power: type.power
  };
  root.userData.materials = mats;
  return {
    root,
    cars,
    doors,
    leadCar,
    tailCar,
    totalLength,
    type,
    materials: mats
  };
}

export function createAITrain(typeId, options = {}) {
  const train = createTrain(typeId, { player: false });
  // AI trains do not need cab or saloon detail; strip expensive invisible items if desired.
  return train;
}

export function createFreightWagon(color = '#7e4a38') {
  const group = new THREE.Group();
  const bodyMat = mat(color, 0.9, 0.1);
  const dark = mat('#333a39', 0.8, 0.2);
  const rust = mat('#6d4c3c', 0.9, 0.05);
  const parts = [];
  addBox(parts, 3.0, 2.3, 14.0, 0, 2.1, 0);
  addBox(parts, 3.05, 0.15, 14.2, 0, 0.95, 0);
  addBox(parts, 3.05, 0.15, 14.2, 0, 3.25, 0);
  const body = meshFrom(parts, bodyMat);
  if (body) group.add(body);
  const under = [];
  addBox(under, 2.8, 0.4, 13.0, 0, 0.78, 0);
  const underMesh = meshFrom(under, dark);
  if (underMesh) group.add(underMesh);
  const load = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.6, 13.2), rust);
  load.position.y = 3.3;
  group.add(load);
  group.add(makeBogie({ darkSoft: dark, steel: mat('#737878', 0.35, 0.7), wheel: mat('#2d3030', 0.65, 0.3) }, 14.0, 0.46, 2));
  return group;
}
