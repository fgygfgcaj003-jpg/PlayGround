import * as THREE from 'three';
import { PartBuilder, vertexMat, glassMat, taperBox, makeCanvasTexture, clamp } from './util.js';

const C = {
  concrete: 0x9b9a8c, concrete2: 0x7f7f74, darkCon: 0x5f615b,
  metal: 0x59636a, metal2: 0x424b51, green: 0x4b5a49, green2: 0x39463a,
  olive: 0x566044, tan: 0x91835f, sand: 0x9d8e66, rust: 0x7a4b36,
  white: 0xd7d4c4, red: 0xb64a3b, yellow: 0xb79b45, black: 0x202322,
  wood: 0x6d5335, glass: 0x1a2d36
};

function glass(w, h, d, pos, rot = [0, 0, 0]) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), glassMat({ opacity: .55 }));
  m.position.set(pos[0], pos[1], pos[2]); m.rotation.set(rot[0], rot[1], rot[2]);
  m.castShadow = false; m.receiveShadow = true; return m;
}
function trimBox(b, w, h, d, color, pos, rot) { b.box(w, h, d, color, pos, rot); }

// ============================================ HANGAR
export function buildHangar(world, x, z, rot = 0, team = 'blue') {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const w = 24, d = 30, h = 8;
  const b = new PartBuilder();
  b.box(w + 3, .35, d + 3, C.concrete2, [0, .18, 0]);
  b.box(w, .22, d, C.darkCon, [0, .36, 0]);
  b.box(.7, h, d, C.green2, [-w / 2, h / 2, 0]);
  b.box(.7, h, d, C.green2, [w / 2, h / 2, 0]);
  b.box(w, h, .7, C.green, [0, h / 2, -d / 2]);
  b.box(w, h, .7, C.green, [0, h / 2, d / 2]);
  // arch roof
  const R = w / 2 + .5;
  for (let i = 0; i < 9; i++) {
    const a0 = -Math.PI / 2 + (i / 9) * Math.PI, a1 = -Math.PI / 2 + ((i + 1) / 9) * Math.PI;
    const am = (a0 + a1) / 2, len = R * (a1 - a0) * 1.05;
    b.box(len, .34, d + 1.6, i % 2 ? 0x47524a : 0x4f5a50, [Math.sin(am) * R, h + Math.cos(am) * R, 0], [0, 0, -am]);
  }
  // ribs
  for (const zz of [-d / 2 + 2, 0, d / 2 - 2]) {
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI / 2 + (i / 8) * Math.PI;
      b.box(.25, 1, .35, C.metal2, [Math.sin(a) * R, h + Math.cos(a) * R, zz], [0, 0, -a]);
    }
  }
  // front door frame + open interior
  b.box(w + 1, .6, .8, C.metal2, [0, h + .2, d / 2]);
  b.box(.8, h, .8, C.yellow, [-w / 2 + 1, h / 2, d / 2 + .1]);
  b.box(.8, h, .8, C.yellow, [w / 2 - 1, h / 2, d / 2 + .1]);
  b.box(w - 3, h - 1, .1, 0x151a18, [0, h / 2, d / 2 - .2]);
  b.box(2.2, h - 1.4, .2, 0x232a25, [w / 2 - 6, (h - 1.4) / 2 + .3, d / 2 + .2]);
  // hazard stripes
  for (let i = 0; i < 8; i++) b.box(1.1, .35, .12, i % 2 ? C.black : C.yellow, [-w / 2 + 2 + i * 2.2, h + .2, d / 2 + .35]);
  // interior light
  b.box(3, .15, 8, 0xf0e3b0, [0, h - .6, -2]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  g.add(glass(6, 1.6, .2, [-w / 2 + 6.5, h - 1.4, d / 2 - .3]));
  world.addBuilding(g, { x, z, rot, hw: w / 2 + 1, hd: d / 2 + 1, hp: 850, radius: 20, name: 'AIRCRAFT HANGAR' });
  return g;
}

// ============================================ CONTROL TOWER
export function buildControlTower(world, x, z, rot = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const b = new PartBuilder();
  b.box(9, .5, 9, C.concrete2, [0, .25, 0]);
  b.box(7, 12, 7, C.concrete, [0, 6.2, 0]);
  b.box(7.4, .4, 7.4, C.concrete2, [0, 12.3, 0]);
  b.box(5.5, 4, 5.5, C.concrete, [0, 14.4, 0]);
  b.box(9.5, 4, 9.5, C.metal2, [0, 18.5, 0]);
  b.box(9.9, .4, 9.9, C.concrete2, [0, 20.6, 0]);
  // railing
  for (const s of [-1, 1]) {
    b.box(.12, 1.0, 9.5, C.metal, [s * 4.8, 21.1, 0]);
    b.box(9.5, 1.0, .12, C.metal, [0, 21.1, s * 4.8]);
  }
  b.cyl(.22, .3, 13, 6, C.metal, [0, 27, 0]);
  b.cyl(.1, .12, 8, 5, C.metal2, [0, 36, 0]);
  b.box(3.2, .25, .25, C.metal, [0, 33, 0]);
  b.box(.15, .15, 3.2, C.metal, [0, 30.5, 0]);
  b.box(2.4, 1.4, 2.4, C.metal2, [0, 22.2, -2.2]);
  b.box(.55, .4, 2.4, C.metal, [0, 23.4, -2.2]);
  // access stairs
  for (let i = 0; i < 12; i++) b.box(2.6, .18, 1.1, C.metal, [3.9, .8 + i * .9, 3.2 - i * .12]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  for (const [sx, sz, ry] of [[1, 0, 0], [-1, 0, 0], [0, 1, Math.PI / 2], [0, -1, Math.PI / 2]]) {
    const gm = glass(9.0, 2.4, .25, [sx * 4.5, 18.6, sz * 4.5], [0, ry, 0]);
    g.add(gm);
  }
  // radar dish
  const dish = new THREE.Mesh(new THREE.SphereGeometry(1.6, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2.7), new THREE.MeshStandardMaterial({ color: 0xc9c8b8, side: THREE.DoubleSide, roughness: .6 }));
  dish.rotation.x = -1.1; dish.position.set(2.4, 21.8, 0); g.add(dish);
  world.addBuilding(g, { x, z, rot, hw: 5, hd: 5, hp: 700, radius: 12, name: 'CONTROL TOWER' });
  return g;
}

// ============================================ WAREHOUSE
export function buildWarehouse(world, x, z, rot = 0, scale = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(scale);
  const b = new PartBuilder();
  const w = 22, d = 14, h = 7;
  b.box(w + 2, .5, d + 2, C.concrete2, [0, .25, 0]);
  b.box(w, h, d, 0x6a6e64, [0, h / 2, 0]);
  // gable roof
  b.box(w + 1, .4, d * .62, C.metal2, [0, h + 1.45, -d * .25], [.28, 0, 0]);
  b.box(w + 1, .4, d * .62, C.metal2, [0, h + 1.45, d * .25], [-.28, 0, 0]);
  b.box(w + 1.2, .2, .5, C.metal, [0, h + 2.8, 0]);
  // corrugation
  for (let i = 0; i < 10; i++) b.box(.2, h - .5, .15, 0x5a5f55, [-w / 2 + 1 + i * 2.2, h / 2, d / 2 + .05]);
  // roller doors
  for (let i = 0; i < 2; i++) {
    b.box(4.4, 4.4, .18, 0x3e4545, [-5.5 + i * 11, 2.4, d / 2 + .1]);
    for (let j = 0; j < 7; j++) b.box(4.2, .1, .22, 0x596060, [-5.5 + i * 11, .7 + j * .55, d / 2 + .2]);
    b.box(4.8, .5, .3, C.yellow, [-5.5 + i * 11, 4.9, d / 2 + .12]);
  }
  b.box(w - 2, .8, .2, C.metal2, [0, 5.8, d / 2 + .1]);
  for (let i = 0; i < 4; i++) b.box(1.2, .7, .1, 0x2c3335, [-6 + i * 4, 6.2, d / 2 + .2]);
  b.box(2.8, 3.1, .2, 0x3d4444, [w / 2 - 4, 1.8, d / 2 + .15]);
  // side vents / pipes
  b.cyl(.3, .3, 5, 6, C.metal, [w / 2 + .2, 4, -3]);
  b.box(1.4, 1.2, 1.0, C.concrete, [-w / 2 + 3, h - .5, 2]);
  // sign
  b.box(5.2, 1.4, .12, 0x2e3a3a, [0, h + .2, d / 2 + .1]);
  b.box(4.6, .12, .14, C.white, [0, h + .5, d / 2 + .18]);
  b.box(3.4, .12, .14, C.white, [0, h + .2, d / 2 + .18]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  g.add(glass(3, 1.1, .2, [-w / 2 - .05, 4.2, 0], [0, Math.PI / 2, 0]));
  world.addBuilding(g, { x, z, rot, hw: (w / 2 + 1) * scale, hd: (d / 2 + 1) * scale, hp: 600, radius: 18, name: 'HARBOR WAREHOUSE' });
  return g;
}

// ============================================ BARRACKS
export function buildBarracks(world, x, z, rot = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const b = new PartBuilder();
  const w = 17, d = 9, h = 4.4;
  b.box(w + 2, .45, d + 2, C.concrete2, [0, .22, 0]);
  b.box(w, h, d, 0x7a7868, [0, h / 2, 0]);
  b.box(w + 1, .4, d * .65, 0x5b5a50, [0, h + 1.1, -1.9], [.32, 0, 0]);
  b.box(w + 1, .4, d * .65, 0x5b5a50, [0, h + 1.1, 1.9], [-.32, 0, 0]);
  b.box(w, .2, d, 0x3f3e36, [0, h + .05, 0]);
  for (let i = 0; i < 5; i++) {
    b.box(1.5, 1.2, .18, 0x233234, [-6 + i * 3, 2.4, d / 2 + .05]);
    b.box(1.7, .12, .3, C.white, [-6 + i * 3, 1.7, d / 2 + .12]);
    b.box(.12, 1.35, .25, 0x2c3335, [-6 + i * 3, 2.4, d / 2 + .13]);
  }
  b.box(1.5, 3.0, .18, 0x3a403e, [0, 1.5, d / 2 + .07]);
  b.box(2.0, .2, .8, C.concrete, [0, .3, d / 2 + .5]);
  b.box(1.2, .7, .7, 0x8a8b7c, [w / 2 - 2, h + .8, 0]);
  b.cyl(.16, .16, 4, 5, C.metal, [w / 2 - .6, h + 1.6, -3]);
  b.box(2.2, .5, .7, 0x4a4f47, [-w / 2 + 2, h + .8, 1.5]);
  // door steps
  b.box(2.2, .16, .6, C.concrete2, [0, .1, d / 2 + .8]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.addBuilding(g, { x, z, rot, hw: w / 2 + 1, hd: d / 2 + 1, hp: 450, radius: 13, name: 'BARRACKS' });
  return g;
}

// ============================================ TENT
export function buildTent(world, x, z, rot = 0, scale = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(scale);
  const b = new PartBuilder();
  b.box(4.8, .12, 7.8, C.darkCon, [0, .06, 0]);
  b.box(4.2, 1.2, 7.2, 0x6b6a51, [0, .6, 0]);
  b.box(4.8, .18, 4.1, 0x555a45, [0, 2.0, -1.9], [0, 0, 0]);
  b.box(4.8, .18, 4.1, 0x555a45, [0, 2.0, 1.9], [0, 0, 0]);
  // roof panels pitched
  b.box(4.9, .14, 4.5, 0x6a7054, [0, 2.55, -1.75], [.55, 0, 0]);
  b.box(4.9, .14, 4.5, 0x6a7054, [0, 2.55, 1.75], [-.55, 0, 0]);
  b.box(4.9, .14, .16, 0x4a4f3c, [0, 3.55, 0]);
  b.box(1.4, 1.9, .15, 0x2b2f27, [0, 1.05, 3.58]);
  b.box(2.2, .13, .15, C.white, [0, 1.65, 3.66]);
  b.box(.12, .55, .15, C.red, [-.35, 1.75, 3.67]);
  b.box(.45, .13, .15, C.red, [-.35, 1.75, 3.67]);
  b.box(.35, .55, .2, C.metal, [2.1, 1.4, 3.4]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.addBuilding(g, { x, z, rot, hw: 2.6 * scale, hd: 4.1 * scale, hp: 120, radius: 7, name: 'FIELD TENT' });
  return g;
}

// ============================================ WATCHTOWER
export function buildWatchtower(world, x, z, rot = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const b = new PartBuilder();
  b.box(5, .4, 5, C.concrete2, [0, .2, 0]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.box(.32, 8, .32, C.wood, [sx * 1.7, 4, sz * 1.7]);
    b.box(.12, .12, 4.2, C.wood, [sx * 1.7, 5.2, 0], [0, 0, .5]);
  }
  b.box(4.2, .3, 4.2, C.wood, [0, 8, 0]);
  b.box(4.0, .14, 4.0, C.metal2, [0, 8.2, 0]);
  b.box(3.5, 2.5, 3.5, 0x5c604f, [0, 9.6, 0]);
  b.box(4.0, .25, 4.0, 0x3f443c, [0, 10.95, 0]);
  b.box(4.2, .12, 4.2, 0x4c5147, [0, 11.4, 0], [.12, 0, 0]);
  b.box(.2, .5, 3.6, C.sand, [0, 8.5, 1.7]);
  b.box(3.6, .5, .2, C.sand, [1.7, 8.5, 0]);
  b.box(.15, 8, .15, C.metal, [2.6, 4, 1.5]);
  for (let i = 0; i < 10; i++) b.box(1.3, .12, .25, C.metal, [2.6, 1 + i * .72, 1.5]);
  b.box(.1, 2.4, .1, C.metal, [1.8, 11, 1.8]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  g.add(glass(2.8, .8, .15, [0, 9.9, 1.78]));
  g.add(glass(.15, .8, 2.8, [1.78, 9.9, 0]));
  g.add(glass(2.8, .8, .15, [0, 9.9, -1.78]));
  world.addBuilding(g, { x, z, rot, hw: 2.8, hd: 2.8, hp: 240, radius: 6, name: 'WATCHTOWER' });
  return g;
}

// ============================================ RADAR
export function buildRadar(world, x, z, rot = 0, scale = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(scale);
  const b = new PartBuilder();
  b.box(5, .6, 5, C.concrete2, [0, .3, 0]);
  b.box(2.2, 2.8, 2.2, C.metal2, [0, 1.9, 0]);
  b.box(1.0, 1.6, 1.0, 0x5c6468, [0, 3.9, 0]);
  b.cyl(.16, .22, 6.5, 7, C.metal, [0, 7.5, 0]);
  b.box(2.2, 2.6, .5, 0x4b5458, [0, 4.1, 1.1]);
  b.box(.6, .5, .7, C.darkCon, [0, 9.2, 0]);
  b.box(5.5, .12, .18, C.metal, [0, 10.2, 0]);
  b.box(.18, .12, 3.2, C.metal, [0, 10.2, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  const dish = new THREE.Group();
  const db = new PartBuilder();
  db.add(new THREE.SphereGeometry(2.5, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2.8), 0xb9bdb2, [0, 0, 0]);
  db.cyl(.08, .12, 2.3, 6, C.metal, [0, -.6, 0]);
  dish.add(db.mesh(vertexMat()));
  dish.position.set(0, 10.5, 0); dish.rotation.x = -1.05; g.add(dish);
  world.radars = world.radars || []; world.radars.push(dish);
  b.box(2.4, .5, .1, C.yellow, [0, 1.5, 1.2]);
  b.box(2.4, .5, .1, C.red, [0, 1.5, -1.2]);
  world.addBuilding(g, { x, z, rot, hw: 3, hd: 3, hp: 300, radius: 8, name: 'RADAR STATION' });
  return g;
}

// ============================================ FUEL TANK
export function buildFuelTank(world, x, z, scale = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(scale);
  const b = new PartBuilder();
  const R = 4.2, H = 7;
  b.cyl(R + .6, R + .6, .4, 18, C.concrete2, [0, .2, 0]);
  b.cyl(R, R, H, 20, 0xa3a294, [0, H / 2 + .4, 0]);
  b.sphere(R, 0xa8a798, [0, H + .3, 0], 20, [1, .32, 1]);
  b.cyl(R + .12, R + .12, .18, 20, 0x6a6c62, [0, H * .28, 0]);
  b.cyl(R + .12, R + .12, .18, 20, 0x6a6c62, [0, H * .72, 0]);
  // hazard stripe
  for (let i = 0; i < 18; i++) {
    b.box(1.0, .6, .1, i % 2 ? C.yellow : C.black, [Math.cos(i / 18 * 6.28) * R, 5.5, Math.sin(i / 18 * 6.28) * R], [0, -i / 18 * 6.28, 0]);
  }
  // ladder
  for (let i = 0; i < 12; i++) b.box(.7, .1, .12, 0x6a6c62, [-R - .02, .8 + i * .58, 0], [0, 0, 0]);
  b.box(.1, 7.2, .12, 0x6a6c62, [-R - .28, 4, 0]);
  b.box(.1, 7.2, .12, 0x6a6c62, [-R + .28, 4, 0]);
  // pipes
  b.cyl(.28, .28, 10, 8, 0x7a7c70, [0, .8, -R - 2.5], [Math.PI / 2, 0, 0]);
  b.cyl(.28, .28, 5, 8, 0x7a7c70, [0, .8, -R - 7.4]);
  b.box(1.2, 1.2, 1.2, C.metal, [0, .9, -R - 7.6]);
  b.box(2.4, .5, .1, C.white, [0, 6.4, -R - .15]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.addBuilding(g, { x, z, hw: R + 1, hd: R + 1, hp: 380, radius: 10, name: 'FUEL DEPOT' });
  return g;
}

// ============================================ CRANE
export function buildCrane(world, x, z, rot = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const b = new PartBuilder();
  b.box(6, 1, 6, C.concrete2, [0, .5, 0]);
  const H = 20;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(.28, H, .28, C.yellow, [sx * 1.2, H / 2 + .5, sz * 1.2]);
  for (let i = 0; i < 8; i++) {
    b.box(2.4, .16, .16, C.yellow, [0, 2 + i * 2.4, 1.2], [0, 0, .5]);
    b.box(2.4, .16, .16, C.yellow, [0, 2 + i * 2.4, -1.2], [0, 0, -.5]);
    b.box(.16, .16, 2.4, C.yellow, [1.2, 2 + i * 2.4, 0], [.5, 0, 0]);
    b.box(.16, .16, 2.4, C.yellow, [-1.2, 2 + i * 2.4, 0], [-.5, 0, 0]);
  }
  b.box(4.2, 3.0, 3.4, 0x4f5a5e, [0, H + 1.8, 0]);
  b.box(3.0, 1.3, 2.4, 0x2c383c, [0, H + 2.2, 1.5]);
  // boom
  b.box(1.4, .8, 24, C.yellow, [0, H + 4.2, 9], [-.13, 0, 0]);
  b.box(1.0, .5, 22, 0x3a3f3b, [0, H + 4.55, 9], [-.13, 0, 0]);
  b.box(4, 2.2, 3, 0x4b4f49, [0, H + 3.5, -3.5]);
  b.cyl(.06, .06, 12, 4, 0x222826, [0, H + 1.0, 15], [0, 0, 0]);
  b.box(1.0, .8, 1.0, 0x2c3335, [0, H - 4.2, 18]);
  b.box(1.6, .2, .2, C.yellow, [0, H + 4.0, 21]);
  b.box(.2, 2.0, .2, C.metal, [0, H + 5.2, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.addBuilding(g, { x, z, rot, hw: 4, hd: 4, hp: 550, radius: 12, name: 'HARBOR CRANE' });
  return g;
}

// ============================================ SANDBAGS
export function buildSandbagWall(world, x1, z1, x2, z2, height = 3, collide = true) {
  const g = new THREE.Group();
  const b = new PartBuilder();
  const dx = x2 - x1, dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  const ang = Math.atan2(dx, dz);
  const n = Math.max(2, Math.round(len / .8));
  for (let row = 0; row < height; row++) {
    for (let i = 0; i < n; i++) {
      const t = (i + .5) / n;
      const x = x1 + dx * t, z = z1 + dz * t;
      const y = world.groundAt(x, z) + .25 + row * .38;
      const off = (row % 2) * .3;
      b.box(.8, .4, .42, row % 2 ? 0x92845f : 0x877a58, [x + Math.sin(ang) * off, y, z + Math.cos(ang) * off], [0.05, ang + (i % 3 - 1) * .08, .04]);
    }
  }
  const mesh = b.mesh(vertexMat()); mesh.receiveShadow = true; g.add(mesh);
  world.scene.add(g);
  if (collide) world.addCollider((x1 + x2) / 2, (z1 + z2) / 2, .55, len / 2, ang);
  return g;
}

export function buildSandbagRing(world, x, z, r, segments = 14, gap = 2.4) {
  for (let i = 0; i < segments; i++) {
    if (i < gap || i > segments - gap) continue;
    const a1 = i / segments * Math.PI * 2, a2 = (i + 1) / segments * Math.PI * 2;
    buildSandbagWall(world, x + Math.cos(a1) * r, z + Math.sin(a1) * r, x + Math.cos(a2) * r, z + Math.sin(a2) * r, 2, false);
  }
}

// ============================================ PIER
export function buildPier(world, x, z, len, width = 20, rot = 0, deckY = 5.5) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const b = new PartBuilder();
  b.box(width, .5, len, C.concrete, [0, deckY, 0]);
  b.box(width + .6, .6, .5, C.concrete2, [0, deckY - .1, -len / 2]);
  b.box(width + .6, .6, .5, C.concrete2, [0, deckY - .1, len / 2]);
  for (let i = 0; i < Math.ceil(len / 10); i++) for (const sx of [-1, 1]) {
    b.cyl(.55, .65, deckY + 4, 8, 0x6b6b60, [sx * width / 2 - sx * 1.5, (deckY - 3) / 2, -len / 2 + 5 + i * 10]);
  }
  for (let i = 0; i < Math.ceil(len / 5); i++) {
    b.box(width, .08, .1, 0x7d7c6f, [0, deckY + .3, -len / 2 + 2.5 + i * 5]);
  }
  // bollards & crates
  for (let i = 0; i < 4; i++) {
    b.cyl(.35, .4, .9, 8, C.black, [-width / 2 + 2, deckY + .7, -len / 2 + 10 + i * (len - 20) / 3]);
    b.cyl(.35, .4, .9, 8, C.black, [width / 2 - 2, deckY + .7, -len / 2 + 10 + i * (len - 20) / 3]);
  }
  for (let i = 0; i < 3; i++) b.box(2.2, 1.6, 1.4, i % 2 ? C.rust : C.green2, [-width / 2 + 3, deckY + 1.1, 2 + i * 3], [0, .2 * i, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.scene.add(g);
  world.addSurface(x, z, width / 2, len / 2, deckY + .28, rot);
  return g;
}

// ============================================ BRIDGE
export function buildBridge(world, x1, z1, x2, z2, deckY = 5.2) {
  const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
  const len = Math.hypot(x2 - x1, z2 - z1);
  const ang = Math.atan2(x2 - x1, z2 - z1);
  const g = new THREE.Group(); g.position.set(cx, 0, cz); g.rotation.y = ang;
  const b = new PartBuilder();
  b.box(10, .7, len, C.concrete2, [0, deckY, 0]);
  b.box(8, .2, len, 0x4b4d45, [0, deckY + .45, 0]);
  for (let i = 0; i < Math.floor(len / 6); i++) {
    // side trusses
    b.box(.16, 1.1, 5.8, C.metal, [-4.7, deckY + .95, -len / 2 + 3 + i * 6]);
    b.box(.16, 1.1, 5.8, C.metal, [4.7, deckY + .95, -len / 2 + 3 + i * 6]);
  }
  for (const s of [-1, 1]) {
    b.box(.12, .12, len, C.metal, [s * 4.7, deckY + 1.55, 0]);
    b.box(.12, .12, len, C.metal, [s * 4.7, deckY + .4, 0]);
  }
  for (let i = 0; i < Math.floor(len / 22) + 1; i++) {
    const zz = -len / 2 + 8 + i * 22;
    for (const s of [-1, 1]) b.cyl(.7, .9, deckY + 5, 8, 0x6a6a5e, [s * 3.2, (deckY - 3) / 2, zz]);
    b.box(9, .8, 1.0, C.concrete, [0, deckY - .2, zz]);
  }
  b.box(10.4, .3, len, 0x54574e, [0, deckY - .42, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.scene.add(g);
  world.addSurface(cx, cz, 4.7, len / 2 + 1, deckY + .55, ang);
  world.addCollider(cx, cz, 5.4, len / 2, ang);
  return g;
}

// ============================================ HELIPAD
export function buildHelipad(world, x, z) {
  const g = new THREE.Group(); g.position.set(x, world.groundAt(x, z), z);
  const b = new PartBuilder();
  b.cyl(8, 8.2, .25, 24, C.concrete2, [0, .16, 0]);
  b.cyl(7.2, 7.2, .06, 24, 0x6f7065, [0, .31, 0]);
  b.box(.6, .06, 3.6, C.white, [-1.6, .35, 0]);
  b.box(.6, .06, 3.6, C.white, [1.6, .35, 0]);
  b.box(3.8, .06, .6, C.white, [0, .35, 0]);
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    b.cyl(.16, .16, .2, 5, C.yellow, [Math.cos(a) * 7.4, .3, Math.sin(a) * 7.4]);
  }
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.scene.add(g);
  return g;
}

// ============================================ FLAG
export function buildFlag(world, point) {
  const g = new THREE.Group(); g.position.set(point.x, 0, point.z);
  const y = world.groundAt(point.x, point.z);
  const b = new PartBuilder();
  b.cyl(.14, .18, 11, 8, 0x8a8d82, [0, y + 5.5, 0]);
  b.sphere(.24, 0xc9c7b6, [0, y + 11.1, 0], 6);
  b.box(.9, .5, .9, C.concrete2, [0, y + .25, 0]);
  b.box(.1, .1, 2.2, 0x242a28, [0, y + 8.6, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  const clothMat = new THREE.MeshStandardMaterial({ color: 0x4b9fe8, side: THREE.DoubleSide, roughness: .8 });
  const clothGeo = new THREE.PlaneGeometry(3.2, 1.9, 8, 4);
  const cloth = new THREE.Mesh(clothGeo, clothMat);
  cloth.position.set(1.65, y + 9.6, 0);
  g.add(cloth);
  world.scene.add(g);
  world.flags = world.flags || {};
  world.flags[point.id] = { group: g, cloth, clothMat, y };
  return g;
}

// ============================================ CRATES / BARRIERS
export function buildCrateStack(world, x, z, rot = 0) {
  const g = new THREE.Group(); g.position.set(x, world.groundAt(x, z), z); g.rotation.y = rot;
  const b = new PartBuilder();
  let y = 0;
  for (let i = 0; i < 3; i++) {
    const s = 1.0 + (i % 2) * .2;
    b.box(1.3 * s, 1.0, 1.3 * s, i % 2 ? 0x6e5a3a : 0x55603f, [0, y + .5, 0]);
    b.box(1.34 * s, .08, 1.34 * s, 0x3c3222, [0, y + .55, 0]);
    b.box(1.36 * s, .1, .1, 0x2a2419, [0, y + .7, .62 * s]);
    for (let j = 0; j < 2; j++) b.box(.1, .5, .05, 0xb9b09a, [-.35 + j * .7, y + .8, .66 * s]);
    y += 1.02;
  }
  b.box(1.2, 1.0, 1.2, 0x55603f, [1.7, .5, .2]);
  b.box(1.2, 1.0, 1.2, 0x6e5a3a, [-1.7, .5, -.1], [0, .3, 0]);
  const mesh = b.mesh(vertexMat()); mesh.castShadow = true; g.add(mesh);
  world.scene.add(g);
  return g;
}

export function buildHedgehog(world, x, z, rot = 0) {
  const g = new THREE.Group();
  const b = new PartBuilder();
  const y = world.groundAt(x, z);
  for (let i = 0; i < 3; i++) {
    b.box(.18, 2.4, .18, 0x4a4b44, [x, y + .85, z], [Math.PI / 4, rot + i * Math.PI / 3, 0]);
  }
  const mesh = b.mesh(vertexMat()); g.add(mesh); world.scene.add(g);
  return g;
}

export function buildTankTrap(world, x, z, rot = 0) {
  const b = new PartBuilder();
  const y = world.groundAt(x, z);
  b.box(2.6, .5, .5, 0x5a5b52, [x, y + .35, z]);
  b.box(.35, 1.5, .35, 0x5a5b52, [x - .8, y + .8, z], [0, 0, .7]);
  b.box(.35, 1.5, .35, 0x5a5b52, [x + .8, y + .8, z], [0, 0, -.7]);
  b.box(.35, 1.6, .35, 0x64655a, [x, y + .75, z + .2]);
  const mesh = b.mesh(vertexMat()); world.scene.add(mesh);
  return mesh;
}

// ============================================ HUT / VILLAGE
export function buildHut(world, x, z, rot = 0, scale = 1) {
  const g = new THREE.Group(); g.position.set(x, world.groundAt(x, z), z); g.rotation.y = rot; g.scale.setScalar(scale);
  const b = new PartBuilder();
  const y = world.groundAt(x, z);
  b.cyl(3.2, 3.4, 3.4, 10, 0xa59a7c, [0, y + 1.8, 0]);
  b.cyl(3.6, 3.7, .4, 10, 0x8c826a, [0, y + 3.6, 0]);
  b.cone(4.3, 3.0, 10, 0x8a7444, [0, y + 5.2, 0]);
  b.cone(4.4, 1.2, 10, 0x7b673c, [0, y + 6.2, 0]);
  b.box(1.4, 2.2, .2, 0x3d3223, [0, y + 1.3, 3.35]);
  b.box(.9, .8, .2, 0x1d2420, [1.8, y + 2.3, 2.8]);
  b.cyl(.12, .16, 4, 5, 0x5a4a32, [-2.3, y + 4.8, 0]);
  b.box(2.8, .4, 2.8, 0x6a604a, [0, y + .2, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.scene.add(g);
  world.addCollider(x, z, 3.2 * scale, 3.2 * scale, rot);
  return g;
}

// ============================================ OBSERVATION POST
export function buildObservationPost(world, x, z, rot = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const y = world.groundAt(x, z);
  const b = new PartBuilder();
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.cyl(.2, .25, 4.5, 6, 0x5a5545, [sx * 1.8, y + 2.2, sz * 1.8]);
  b.box(4.4, .3, 4.4, 0x6b644f, [0, y + 4.5, 0]);
  b.box(3.6, 2.2, 3.6, 0x7a7057, [0, y + 5.8, 0]);
  b.box(4.2, .2, 4.2, 0x4b5144, [0, y + 7.1, 0]);
  b.box(4.4, .12, 4.4, 0x52584a, [0, y + 7.5, 0], [.1, 0, 0]);
  b.box(.12, .2, 3.2, C.metal, [0, y + 4.9, 1.9]);
  b.cyl(.08, .1, 4, 5, C.metal, [1.4, y + 9, 1.4]);
  b.box(1.8, .3, 1.8, 0x3a4038, [0, y + 8.2, 0]);
  b.box(.2, .1, .2, C.red, [1.4, y + 11, 1.4]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  g.add(glass(3.0, .8, .12, [0, y + 6.1, 1.83]));
  world.addBuilding(g, { x, z, rot, hw: 3, hd: 3, hp: 280, radius: 8, name: 'OBSERVATION POST', collide: false, ground: false });
  world.addCollider(x, z, 2, 2, rot);
  return g;
}

// ============================================ SHIPWRECK
export function buildShipwreck(world, x, z, rot = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.set(.12, rot, .16);
  const b = new PartBuilder();
  b.add(taperBox(5.5, 2.4, 22, .7, .4, 0), 0x5d4a3a, [0, 1.2, 0]);
  b.box(4.4, 1.8, 8, 0x554437, [0, 2.6, 3]);
  b.box(4.0, 1.4, 4, 0x4a3c32, [0, 3.2, 3.6]);
  b.box(.3, 3.2, .3, 0x3f332a, [0, 4.9, 3.6]);
  b.box(3.2, 2.2, .3, 0x3a3029, [0, 2.3, -1]);
  for (let i = 0; i < 6; i++) b.box(.14, 1.4, .14, 0x6a3f2c, [Math.sin(i) * 2, 2.6, -4 + i * 2], [0, 0, .4]);
  b.box(4.0, .2, 2.0, 0x6d3926, [1, 1.4, -5], [.4, .2, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.scene.add(g);
  world.addCollider(x, z, 3, 9, rot);
  return g;
}

// ============================================ RUNWAY
export function buildRunway(world, cx, cz, len = 350, width = 44, rot = 0) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#31332f'; ctx.fillRect(0, 0, 1024, 128);
  for (let i = 0; i < 2000; i++) { const v = 40 + Math.random() * 18; ctx.fillStyle = `rgb(${v},${v},${v - 2})`; ctx.fillRect(Math.random() * 1024, Math.random() * 128, 2, 2); }
  ctx.strokeStyle = 'rgba(226,222,198,.85)'; ctx.lineWidth = 3; ctx.setLineDash([34, 30]);
  ctx.beginPath(); ctx.moveTo(30, 64); ctx.lineTo(994, 64); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(226,222,198,.75)'; ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath(); ctx.moveTo(34 + i * 10, 16); ctx.lineTo(34 + i * 10, 52); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(34 + i * 10, 112); ctx.lineTo(34 + i * 10, 76); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(990 - i * 10, 16); ctx.lineTo(990 - i * 10, 52); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(990 - i * 10, 112); ctx.lineTo(990 - i * 10, 76); ctx.stroke();
  }
  ctx.font = 'bold 58px Arial'; ctx.fillStyle = 'rgba(230,226,204,.9)'; ctx.textAlign = 'center';
  ctx.fillText('09', 110, 84); ctx.save(); ctx.translate(914, 64); ctx.rotate(Math.PI); ctx.fillText('27', 0, 20); ctx.restore();
  ctx.strokeStyle = 'rgba(226,222,198,.8)'; ctx.lineWidth = 5;
  ctx.strokeRect(5, 5, 1014, 118);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const geo = new THREE.PlaneGeometry(len, width);
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: .85, metalness: .05 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2; mesh.rotation.z = rot; mesh.position.set(cx, 24.32, cz);
  mesh.receiveShadow = true; world.scene.add(mesh);
  // taxiway
  const tg = new THREE.Mesh(new THREE.PlaneGeometry(len * .75, 16), new THREE.MeshStandardMaterial({ color: 0x373931, roughness: .9 }));
  tg.rotation.x = -Math.PI / 2; tg.rotation.z = rot; tg.position.set(cx + 22, 24.28, cz - 52); tg.receiveShadow = true; world.scene.add(tg);
  // apron
  const ap = new THREE.Mesh(new THREE.PlaneGeometry(120, 34), new THREE.MeshStandardMaterial({ color: 0x3a3c34, roughness: .9 }));
  ap.rotation.x = -Math.PI / 2; ap.position.set(cx + 40, 24.27, cz - 62); ap.receiveShadow = true; world.scene.add(ap);
  // edge lights
  const lg = new THREE.SphereGeometry(.18, 5, 4);
  const lm = new THREE.MeshBasicMaterial({ color: 0xffe2a0 });
  const lights = new THREE.InstancedMesh(lg, lm, 80);
  const m = new THREE.Matrix4(); let n = 0;
  for (let i = 0; i < 18; i++) {
    for (const s of [-1, 1]) { m.makeTranslation(cx - len / 2 + 10 + i * (len - 20) / 17, 24.55, cz + s * (width / 2 + 1)); lights.setMatrixAt(n++, m); }
  }
  lights.count = n; lights.instanceMatrix.needsUpdate = true; lights.visible = false; world.scene.add(lights);
  world.runwayLights = lights;
  return mesh;
}

export function buildVillage(world, cx, cz) {
  const huts = [[-14, -8, .3], [16, -2, -.5], [4, 18, -.1], [-20, 14, .8], [26, 20, .2]];
  for (const [x, z, r] of huts) buildHut(world, cx + x, cz + z, r, .85 + Math.random() * .3);
  buildSandbagWall(world, cx - 4, cz + 30, cx + 12, cz + 30, 1, false);
}
