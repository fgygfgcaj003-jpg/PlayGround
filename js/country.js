// Countryside: villages, dachas, a church, pond, forests and grass.
import * as THREE from 'three';
import { signTexture, makeSignMesh, makeSprite, glowTexture } from './assets.js';
import { addLocalBox, localToWorld, mulberry32 } from './geo.js';
import { STATIONS, ROAD_LAT } from './route.js';

function std(color, roughness = 0.9, metalness = 0.03, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

function addSign(world, tex, s, lat, y, w, h, face = 'track') {
  const p = world.route.pointAt(s, lat, 0);
  const mesh = makeSignMesh(tex, w, h, { emissive: 0.25 });
  mesh.position.set(p.x, y, p.z);
  const n = world.route.normalAt(s);
  if (face === 'track') mesh.rotation.y = Math.atan2(-n.x, -n.z) + (lat < 0 ? Math.PI : 0);
  else if (face === 'driver') mesh.rotation.y = world.route.yawAt(s);
  else mesh.rotation.y = Math.atan2(n.x, n.z);
  world.scene.add(mesh);
  world.signs.push(mesh);
}

export function buildCountry(world) {
  buildVillage(world);
  buildChurch(world);
  buildPond(world);
  buildHalt(world);
  buildShop(world);
  buildTractor(world);
  buildTrees(world);
  buildGrass(world);
  buildBushes(world);
  buildVillageRoads(world);
}

// ------------------------------------------------------------------ village
function buildVillage(world) {
  const rnd = mulberry32(8811);
  const houses = [
    { s: 2360, lat: 46, w: 8, d: 7, wall: 'plaster', roof: 'roofRust' },
    { s: 2410, lat: 66, w: 7, d: 6, wall: 'wood', roof: 'roofRust' },
    { s: 2450, lat: 92, w: 9, d: 7, wall: 'brick', roof: 'roof' },
    { s: 2505, lat: 48, w: 8, d: 6, wall: 'plasterYellow', roof: 'roofRust' },
    { s: 2560, lat: 74, w: 7, d: 6, wall: 'wood', roof: 'roofRust' },
    { s: 2610, lat: 102, w: 9, d: 8, wall: 'plaster', roof: 'roof' },
    { s: 2680, lat: 55, w: 8, d: 7, wall: 'brick', roof: 'roofRust' },
    { s: 2740, lat: 88, w: 7, d: 6, wall: 'plasterYellow', roof: 'roof' },
    { s: 2820, lat: 62, w: 9, d: 7, wall: 'wood', roof: 'roofRust' },
    { s: 2900, lat: 96, w: 8, d: 7, wall: 'plaster', roof: 'roof' },
    { s: 2960, lat: 58, w: 7, d: 6, wall: 'brick', roof: 'roofRust' },
  ];
  for (let i = 0; i < houses.length; i++) {
    buildHouse(world, houses[i], rnd, i);
  }
  // dachas on the left side of the line
  for (let i = 0; i < 5; i++) {
    buildHouse(world, {
      s: 2380 + i * 55, lat: -52 - (i % 2) * 26, w: 6, d: 5,
      wall: 'wood', roof: 'roofRust', dacha: true,
    }, rnd, i + 20);
  }
  // water tower at the village
  const wp = world.route.pointAt(2720, 122, 0);
  const wt = new THREE.Group();
  const b = new MeshBuilderLocal();
  b.cyl(0.18, 0.25, 8, 8, world.M.metalDark, -1.1, 4, 0);
  b.cyl(0.18, 0.25, 8, 8, world.M.metalDark, 1.1, 4, 0);
  b.cyl(0.18, 0.25, 8, 8, world.M.metalDark, 0, 4, -1.1);
  b.cyl(2.2, 2.2, 3.6, 14, world.M.wood, 0, 9.2, 0);
  b.cyl(0.1, 2.3, 1.8, 14, world.M.roofRust, 0, 11.8, 0);
  b.build(wt, { castShadow: true });
  wt.position.copy(wp);
  world.scene.add(wt);
  // village sign
  const tex = signTexture('ДАЧНАЯ', {
    w: 1024, h: 256, bg: '#24405c', fg: '#f2e8d0', border: '#e8d8ae',
    font: 'bold 110px "Arial Narrow", Arial, sans-serif', sub: 'САДОВОДЧЕСКОЕ ТОВАРИЩЕСТВО «БЕРЁЗКА»',
    subFont: '500 30px "Arial Narrow", Arial, sans-serif', borderWidth: 10,
  });
  addSign(world, tex, 2350, 42, 2.9, 5.2, 1.3, 'track');
  for (const lx of [-2.2, 2.2]) addPost(world, 2350, 42, 3.6, lx);
}

function buildHouse(world, def, rnd, seed) {
  const { route, M, sb } = world;
  const { s, lat, w, d } = def;
  const p = route.pointAt(s, lat, 0);
  const n = route.normalAt(s);
  const yaw = Math.atan2(-n.x, -n.z) + (lat < 0 ? Math.PI : 0);
  const base = { x: p.x, z: p.z };
  const h = def.dacha ? 2.8 : 3.3;
  const wallMat = M[def.wall] || M.plaster;
  const roofMat = M[def.roof] || M.roofRust;
  addLocalBox(sb, base, yaw, 0, h / 2, 0, w, h, d, wallMat);
  // gable roof
  addLocalBox(sb, base, yaw, 0, h + 0.85, d * 0.26, w + 0.8, 0.18, d * 0.62, roofMat, 0.48, 0, 0);
  addLocalBox(sb, base, yaw, 0, h + 0.85, -d * 0.26, w + 0.8, 0.18, d * 0.62, roofMat, -0.48, 0, 0);
  addLocalBox(sb, base, yaw, 0, h + 1.7, 0, 0.22, 0.22, d + 0.5, M.woodDark);
  // chimney
  addLocalBox(sb, base, yaw, w * 0.28, h + 1.9, -d * 0.18, 0.55, 2.2, 0.55, M.brickPlain);
  addLocalBox(sb, base, yaw, w * 0.28, h + 3.05, -d * 0.18, 0.7, 0.2, 0.7, M.concreteDark);
  // windows and door
  const cols = def.dacha ? 2 : 3;
  for (let i = 0; i < cols; i++) {
    const lx = (i - (cols - 1) / 2) * (w / (cols + 0.4));
    addLocalBox(sb, base, yaw, lx, h * 0.55, d / 2 + 0.03, 1.2, 1.25, 0.08, M.plate);
    addLocalBox(sb, base, yaw, lx, h * 0.55, d / 2 + 0.06, 0.95, 1.0, 0.1, M.glassLit);
    addLocalBox(sb, base, yaw, lx, h * 0.55, d / 2 + 0.08, 0.06, 1.0, 0.05, M.plate);
  }
  addLocalBox(sb, base, yaw, w * 0.34, h * 0.36, d / 2 + 0.04, 1.0, 1.9, 0.12, M.woodDark);
  addLocalBox(sb, base, yaw, w * 0.34, 0.12, d / 2 + 0.9, 1.6, 0.24, 1.2, M.concretePlain);
  // porch
  addLocalBox(sb, base, yaw, w * 0.34, h * 0.72, d / 2 + 0.8, 2.2, 0.12, 1.8, M.roof);
  for (const lx of [w * 0.34 - 0.9, w * 0.34 + 0.9]) {
    addLocalBox(sb, base, yaw, lx, h * 0.36, d / 2 + 1.55, 0.12, h * 0.72, 0.12, M.woodDark);
  }
  // garden plot and fence
  const fw = w + 8;
  const fd = d + 10;
  for (let i = 0; i <= 6; i++) {
    const lx = -fw / 2 + (fw * i) / 6;
    for (const lz of [-fd / 2, fd / 2]) {
      if (lz > 0 && Math.abs(lx) < 1.4) continue;
      addLocalBox(sb, base, yaw, lx, 0.65, lz, 0.09, 1.3, 0.09, M.woodDark);
    }
  }
  for (const lz of [-fd / 2, fd / 2]) {
    addLocalBox(sb, base, yaw, 0, 0.85, lz, fw, 0.08, 0.06, M.woodDark);
    addLocalBox(sb, base, yaw, 0, 0.45, lz, fw, 0.08, 0.06, M.woodDark);
  }
  for (let i = 0; i <= 6; i++) {
    const lz = -fd / 2 + (fd * i) / 6;
    for (const lx of [-fw / 2, fw / 2]) {
      addLocalBox(sb, base, yaw, lx, 0.65, lz, 0.09, 1.3, 0.09, M.woodDark);
    }
  }
  for (const lx of [-fw / 2, fw / 2]) {
    addLocalBox(sb, base, yaw, lx, 0.85, 0, 0.06, 0.08, fd, M.woodDark);
    addLocalBox(sb, base, yaw, lx, 0.45, 0, 0.06, 0.08, fd, M.woodDark);
  }
  // vegetable rows
  for (let i = 0; i < 4; i++) {
    addLocalBox(sb, base, yaw, -w * 0.5 - 2.5 + i * 1.1, 0.08, d * 0.5 + 2.4, 0.7, 0.16, 4.5, M.greenDark);
  }
  // greenhouse
  addLocalBox(sb, base, yaw, w * 0.5 + 3.2, 1.0, d * 0.5 + 2.2, 3.6, 2.0, 3.0, M.glassLit);
  addLocalBox(sb, base, yaw, w * 0.5 + 3.2, 2.15, d * 0.5 + 2.2, 3.9, 0.15, 3.3, M.roof);
  // shed
  addLocalBox(sb, base, yaw, -w * 0.5 - 4.2, 1.2, -d * 0.5 - 1.5, 3.2, 2.4, 2.6, M.wood);
  addLocalBox(sb, base, yaw, -w * 0.5 - 4.2, 2.5, -d * 0.5 - 1.5, 3.6, 0.18, 3.0, M.roofRust, 0.12, 0, 0);
  // laundry line
  if (!def.dacha) {
    const lw = localToWorld(base, yaw, w * 0.5 + 1.0, -d * 0.5 - 3.0);
    const line = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 5.5, 4), M.metalDark);
    line.position.set(lw.x, 2.3, lw.z);
    line.rotation.z = Math.PI / 2;
    line.rotation.y = yaw;
    world.scene.add(line);
    const cloth = std(seed % 2 ? 0xd8d0bb : 0x8d4a3c, 0.95, 0);
    for (let i = 0; i < 4; i++) {
      const cp = localToWorld(base, yaw, w * 0.5 + 1.0 - 2.2 + i * 1.3, -d * 0.5 - 3.0);
      const cl = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.8), cloth);
      cl.position.set(cp.x, 1.9, cp.z);
      cl.rotation.y = yaw + 0.1;
      world.scene.add(cl);
    }
  }
  // dacha well
  if (def.dacha) {
    addLocalBox(sb, base, yaw, w * 0.5 + 2.8, 0.5, -d * 0.5 - 2.0, 1.5, 1.0, 1.5, M.concretePlain);
    addLocalBox(sb, base, yaw, w * 0.5 + 2.8, 1.6, -d * 0.5 - 2.0, 0.14, 1.3, 0.14, M.woodDark);
    addLocalBox(sb, base, yaw, w * 0.5 + 2.8, 2.3, -d * 0.5 - 2.0, 2.0, 0.12, 1.8, M.roofRust);
  }
}

// ------------------------------------------------------------------ church
function buildChurch(world) {
  const { route, M } = world;
  const s = 2840, lat = 104;
  const p = route.pointAt(s, lat, 0);
  const n = route.normalAt(s);
  const yaw = Math.atan2(-n.x, -n.z);
  const g = new THREE.Group();
  const b = new MeshBuilderLocal();
  const white = std(0xe4ddcb, 0.92, 0.02);
  const gold = new THREE.MeshStandardMaterial({ color: 0xc9a13c, roughness: 0.28, metalness: 0.75 });
  b.box(11, 10, 14, white, 0, 5, 0);
  b.box(11.6, 0.6, 14.6, M.roof, 0, 10.2, 0);
  b.box(8.4, 3.4, 10.4, white, 0, 12.0, 0);
  b.box(8.9, 0.5, 10.9, M.roof, 0, 13.8, 0);
  // drum and dome
  b.cyl(3.4, 3.6, 2.2, 16, white, 0, 15.1, 0);
  b.sphere(3.6, gold, 0, 17.6, 0, 16, 12, 1, 1.15, 1);
  b.box(0.16, 2.2, 0.16, gold, 0, 20.3, 0);
  b.box(1.0, 0.16, 0.16, gold, 0, 20.8, 0);
  // bell tower
  b.box(4.4, 14, 4.4, white, -8.0, 7, 0);
  b.box(4.9, 0.5, 4.9, M.roof, -8.0, 14.2, 0);
  b.cyl(2.0, 2.2, 1.6, 12, white, -8.0, 15.2, 0);
  b.sphere(2.2, gold, -8.0, 16.6, 0, 12, 10, 1, 1.1, 1);
  b.box(0.12, 1.8, 0.12, gold, -8.0, 18.4, 0);
  b.box(0.8, 0.12, 0.12, gold, -8.0, 18.9, 0);
  // windows and doors
  for (const z of [-4.5, 0, 4.5]) {
    b.box(1.4, 3.0, 0.12, M.glassLit, -5.53, 6.0, z);
    b.box(1.4, 3.0, 0.12, M.glassLit, 5.53, 6.0, z);
  }
  b.box(2.2, 4.0, 0.2, M.woodDark, 0, 2.0, 7.05);
  b.box(2.8, 0.3, 1.6, M.concretePlain, 0, 0.15, 7.9);
  b.build(g, { castShadow: true, receiveShadow: true });
  g.position.set(p.x, 0, p.z);
  g.rotation.y = yaw;
  world.scene.add(g);
  // fence
  const base = { x: p.x, z: p.z };
  for (let i = -7; i <= 7; i++) {
    for (const lz of [-10, 10]) {
      addLocalBox(world.sb, base, yaw, i * 1.8, 0.8, lz, 0.08, 1.6, 0.08, M.fence);
    }
  }
}

// ------------------------------------------------------------------ pond
function buildPond(world) {
  const { route, M, sb } = world;
  const s = 2450, lat = -110;
  const p = route.pointAt(s, lat, 0);
  const water = new THREE.Mesh(new THREE.CircleGeometry(34, 36), M.water);
  water.rotation.x = -Math.PI / 2;
  water.scale.set(1, 0.62, 1);
  water.position.set(p.x, 0.03, p.z);
  world.scene.add(water);
  // reeds
  const rnd = mulberry32(661);
  for (let i = 0; i < 90; i++) {
    const a = rnd() * Math.PI * 2;
    const r = 29 + rnd() * 8;
    const x = p.x + Math.cos(a) * r;
    const z = p.z + Math.sin(a) * r * 0.62;
    const h = 0.8 + rnd() * 1.2;
    addLocalBox(sb, { x, z }, 0, 0, h / 2, 0, 0.04, h, 0.04, M.greenDark);
  }
  // dock
  const dockP = route.pointAt(s - 25, -88, 0);
  addLocalBox(sb, dockP, route.yawAt(s - 25) + Math.PI / 2, 0, 0.35, 0, 2.2, 0.12, 14, M.wood);
  for (let i = 0; i < 4; i++) {
    addLocalBox(sb, dockP, route.yawAt(s - 25) + Math.PI / 2, 0, 0.1, -5.5 + i * 3.6, 2.2, 0.5, 0.2, M.woodDark);
  }
  // rowboat
  const boat = new THREE.Group();
  const bb = new MeshBuilderLocal();
  bb.box(1.4, 0.4, 3.2, M.wood, 0, 0.25, 0);
  bb.box(1.1, 0.3, 2.6, M.woodDark, 0, 0.5, 0);
  bb.build(boat, { castShadow: true });
  boat.position.set(p.x + 12, 0.05, p.z + 6);
  boat.rotation.y = 0.6;
  world.scene.add(boat);
}

// ------------------------------------------------------------------ halt / shop / tractor
function buildHalt(world) {
  const { route, M, sb } = world;
  const s = 1980;
  const p = route.pointAt(s + 14, 10.4, 0);
  const yaw = route.yawAt(s);
  addLocalBox(sb, p, yaw, 0, 1.5, 0, 0.16, 3.0, 0.16, M.woodDark);
  addLocalBox(sb, p, yaw, 3.2, 1.5, 0, 0.16, 3.0, 0.16, M.woodDark);
  addLocalBox(sb, p, yaw, 1.6, 3.0, 0, 3.8, 0.16, 2.4, M.roofRust);
  addLocalBox(sb, p, yaw, 1.6, 0.85, 0.6, 3.0, 0.12, 0.5, M.wood);
  addLocalBox(sb, p, yaw, 1.6, 0.4, 0.6, 3.0, 0.7, 0.5, M.metalDark);
  const tex = signTexture('БЕРЁЗКИ', {
    w: 768, h: 192, bg: '#2b4d3e', fg: '#efe6cd', border: '#d8c9a2',
    font: 'bold 90px "Arial Narrow", Arial, sans-serif', borderWidth: 8,
  });
  addSign(world, tex, s + 14, 10.4, 2.55, 2.8, 0.7, 'track');
}

function buildShop(world) {
  const { route, M, sb } = world;
  const s = 2600, lat = 44;
  const p = route.pointAt(s, lat, 0);
  const n = route.normalAt(s);
  const yaw = Math.atan2(-n.x, -n.z);
  const base = { x: p.x, z: p.z };
  addLocalBox(sb, base, yaw, 0, 2.0, 0, 9, 4, 7, M.plasterBlue);
  addLocalBox(sb, base, yaw, 0, 4.2, 0, 9.6, 0.3, 7.6, M.roof);
  addLocalBox(sb, base, yaw, -2.2, 1.6, 3.55, 2.4, 1.6, 0.1, M.glass);
  addLocalBox(sb, base, yaw, 1.6, 1.1, 3.55, 1.6, 2.2, 0.12, M.woodDark);
  addLocalBox(sb, base, yaw, 0, 3.1, 3.8, 5.5, 0.7, 0.15, M.white);
  const tex = signTexture('СЕЛЬМАГ', {
    w: 768, h: 192, bg: '#7d2b21', fg: '#f3e8cd', border: '#e0c99a',
    font: 'bold 94px "Arial Narrow", Arial, sans-serif', borderWidth: 8,
  });
  addSign(world, tex, s, lat, 3.5, 4.2, 0.9, 'track');
  addLocalBox(sb, base, yaw, 0, 0.12, 4.4, 3.2, 0.24, 1.6, M.concretePlain);
}

function buildTractor(world) {
  const { route, M } = world;
  const g = new THREE.Group();
  const b = new MeshBuilderLocal();
  const red = std(0x8e3226, 0.7, 0.15);
  const dark = std(0x2a2c2c, 0.85, 0.2);
  const yellow = std(0xc9a83f, 0.8, 0.1);
  b.box(1.8, 1.2, 3.4, red, 0, 1.0, 0);
  b.box(1.3, 1.1, 1.4, red, 0, 1.8, -0.9);
  b.box(1.1, 0.7, 1.1, M.glass, 0, 2.0, -0.85);
  b.box(0.5, 1.0, 0.5, dark, 0, 1.6, 0.9);
  b.cyl(0.8, 0.8, 0.4, 14, dark, -1.0, 0.8, 0.9, 0, 0, Math.PI / 2);
  b.cyl(0.8, 0.8, 0.4, 14, dark, 1.0, 0.8, 0.9, 0, 0, Math.PI / 2);
  b.cyl(0.4, 0.4, 0.3, 12, dark, -0.8, 0.4, -1.2, 0, 0, Math.PI / 2);
  b.cyl(0.4, 0.4, 0.3, 12, dark, 0.8, 0.4, -1.2, 0, 0, Math.PI / 2);
  b.cyl(0.08, 0.08, 1.2, 8, dark, 0.6, 2.1, -0.6);
  b.box(0.6, 0.2, 0.6, yellow, 0, 1.5, 1.6);
  b.build(g, { castShadow: true });
  const p = route.pointAt(940, -62, 0);
  g.position.copy(p);
  g.rotation.y = route.yawAt(940) + 1.1;
  world.scene.add(g);
}

// ------------------------------------------------------------------ forests
function isExcluded(s, lat) {
  for (const st of STATIONS) {
    if (Math.abs(s - st.s) < 68 && lat > 8 && lat < 30) return true;
  }
  if (s > 1225 && s < 1605 && lat > 38 && lat < 120) return true;
  if (s > 645 && s < 890 && lat > 38 && lat < 145) return true;
  if (s > 2325 && s < 3025 && lat > 30 && lat < 135) return true;
  if (s > 15 && s < 245 && lat < -5 && lat > -58) return true;
  if (Math.abs(lat) > 22 && Math.abs(lat) < 32) return true;
  return false;
}

function buildTrees(world) {
  const { route, M } = world;
  const rnd = mulberry32(424242);
  const birchCount = 430;
  const pineCount = 300;
  const birchTrunkGeo = new THREE.CylinderGeometry(0.11, 0.17, 4.6, 6);
  birchTrunkGeo.translate(0, 2.3, 0);
  const birchCrownGeo = new THREE.IcosahedronGeometry(1, 0);
  const pineTrunkGeo = new THREE.CylinderGeometry(0.15, 0.24, 5.2, 6);
  pineTrunkGeo.translate(0, 2.6, 0);
  const pineCrownGeo = new THREE.ConeGeometry(2.1, 5.0, 7);
  pineCrownGeo.translate(0, 5.5, 0);
  const birchTrunks = new THREE.InstancedMesh(birchTrunkGeo, std(0xc9c5b6, 0.92, 0), birchCount);
  const birchCrowns = new THREE.InstancedMesh(birchCrownGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 }), birchCount * 2);
  const pineTrunks = new THREE.InstancedMesh(pineTrunkGeo, std(0x5f4630, 0.95, 0), pineCount);
  const pineCrowns = new THREE.InstancedMesh(pineCrownGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 }), pineCount * 2);
  for (const m of [birchTrunks, birchCrowns, pineTrunks, pineCrowns]) {
    m.castShadow = true;
    m.receiveShadow = true;
    world.scene.add(m);
  }
  const mtx = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const pos = new THREE.Vector3();
  const sc = new THREE.Vector3();
  let bi = 0, pi = 0, bc = 0, pc = 0;
  const birchColors = [0x7d9448, 0x8fa554, 0x6d8440, 0x94a45c];
  const pineColors = [0x3d5538, 0x324a30, 0x476040, 0x2c422a];
  for (let attempt = 0; attempt < 4000 && (bi < birchCount || pi < pineCount); attempt++) {
    const s = 20 + rnd() * (route.length - 40);
    const side = rnd() < 0.52 ? 1 : -1;
    const lat = side * (16 + Math.pow(rnd(), 0.7) * 125);
    if (isExcluded(s, lat)) continue;
    const p = route.pointAt(s, lat, 0);
    const isBirch = rnd() < 0.58;
    if (isBirch && bi < birchCount) {
      const scale = 0.7 + rnd() * 0.7;
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * Math.PI * 2);
      pos.set(p.x, 0, p.z);
      sc.set(scale, scale, scale);
      mtx.compose(pos, q, sc);
      birchTrunks.setMatrixAt(bi, mtx);
      // two crown blobs
      for (let k = 0; k < 2; k++) {
        const ox = (rnd() - 0.5) * 1.2 * scale;
        const oz = (rnd() - 0.5) * 1.2 * scale;
        pos.set(p.x + ox, (4.7 + k * 0.9 + rnd() * 0.5) * scale, p.z + oz);
        sc.set(1.5 * scale * (1 - k * 0.2), 1.2 * scale * (1 - k * 0.15), 1.5 * scale * (1 - k * 0.2));
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * Math.PI * 2);
        mtx.compose(pos, q, sc);
        birchCrowns.setMatrixAt(bc, mtx);
        birchCrowns.setColorAt(bc, new THREE.Color(birchColors[(rnd() * birchColors.length) | 0]));
        bc++;
      }
      bi++;
    } else if (pi < pineCount) {
      const scale = 0.8 + rnd() * 1.0;
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * Math.PI * 2);
      pos.set(p.x, 0, p.z);
      sc.set(scale, scale, scale);
      mtx.compose(pos, q, sc);
      pineTrunks.setMatrixAt(pi, mtx);
      for (let k = 0; k < 2; k++) {
        pos.set(p.x, (k * 2.4) * scale, p.z);
        sc.set(scale * (1 - k * 0.22), scale * (1 - k * 0.1), scale * (1 - k * 0.22));
        mtx.compose(pos, q, sc);
        pineCrowns.setMatrixAt(pc, mtx);
        pineCrowns.setColorAt(pc, new THREE.Color(pineColors[(rnd() * pineColors.length) | 0]));
        pc++;
      }
      pi++;
    }
  }
  birchTrunks.count = bi;
  birchCrowns.count = bc;
  pineTrunks.count = pi;
  pineCrowns.count = pc;
  birchTrunks.instanceMatrix.needsUpdate = true;
  birchCrowns.instanceMatrix.needsUpdate = true;
  pineTrunks.instanceMatrix.needsUpdate = true;
  pineCrowns.instanceMatrix.needsUpdate = true;
  if (birchCrowns.instanceColor) birchCrowns.instanceColor.needsUpdate = true;
  if (pineCrowns.instanceColor) pineCrowns.instanceColor.needsUpdate = true;
  // street trees along the town road
  const street = new THREE.InstancedMesh(birchCrownGeo, new THREE.MeshStandardMaterial({ color: 0x7d9448, roughness: 0.95 }), 24);
  const st2 = new THREE.InstancedMesh(birchTrunkGeo, std(0xc9c5b6, 0.92, 0), 24);
  for (let i = 0; i < 24; i++) {
    const s = 1235 + i * 13.5;
    const p = route.pointAt(s, 34.5, 0);
    const scale = 0.7 + (i % 3) * 0.12;
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6.28);
    mtx.compose(new THREE.Vector3(p.x, 0, p.z), q, new THREE.Vector3(scale, scale, scale));
    st2.setMatrixAt(i, mtx);
    mtx.compose(new THREE.Vector3(p.x, 4.9 * scale, p.z), q, new THREE.Vector3(1.5 * scale, 1.2 * scale, 1.5 * scale));
    street.setMatrixAt(i, mtx);
  }
  street.castShadow = true;
  st2.castShadow = true;
  world.scene.add(street, st2);
}

function buildGrass(world) {
  const { route } = world;
  const N = 1500;
  const geo = new THREE.BufferGeometry();
  const pos = [];
  const nor = [];
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * Math.PI * 2;
    const dx = Math.cos(a) * 0.08, dz = Math.sin(a) * 0.08;
    pos.push(-dx, 0, -dz, dx, 0, dz, 0, 0.34 + (k % 2) * 0.08, 0);
    nor.push(0, 1, 0, 0, 1, 0, 0, 1, 0);
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, side: THREE.DoubleSide });
  const grass = new THREE.InstancedMesh(geo, mat, N);
  grass.receiveShadow = true;
  const rnd = mulberry32(1717);
  const mtx = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  let idx = 0;
  const colors = [0x718047, 0x7f8d4f, 0x65743e, 0x89945a];
  for (let i = 0; i < N * 2 && idx < N; i++) {
    const s = 10 + rnd() * (route.length - 20);
    const side = rnd() < 0.5 ? 1 : -1;
    const lat = side * (3.8 + rnd() * 17);
    if (Math.abs(lat) < 3.4) continue;
    let skip = false;
    for (const st of STATIONS) if (Math.abs(s - st.s) < 58 && lat > 4 && lat < 10.2) skip = true;
    if (skip) continue;
    const p = route.pointAt(s, lat, 0.02);
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * Math.PI * 2);
    const sc = 0.7 + rnd() * 0.9;
    mtx.compose(p, q, new THREE.Vector3(sc, sc, sc));
    grass.setMatrixAt(idx, mtx);
    grass.setColorAt(idx, new THREE.Color(colors[(rnd() * colors.length) | 0]));
    idx++;
  }
  grass.count = idx;
  grass.instanceMatrix.needsUpdate = true;
  if (grass.instanceColor) grass.instanceColor.needsUpdate = true;
  world.scene.add(grass);
}

function buildBushes(world) {
  const { route, M } = world;
  const N = 380;
  const geo = new THREE.IcosahedronGeometry(0.75, 0);
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.98, flatShading: true });
  const bushes = new THREE.InstancedMesh(geo, mat, N);
  bushes.castShadow = true;
  bushes.receiveShadow = true;
  const rnd = mulberry32(818);
  const mtx = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const colors = [0x4f6a38, 0x5f7742, 0x435c30, 0x6d8248];
  let idx = 0;
  for (let i = 0; i < N * 2 && idx < N; i++) {
    const s = 10 + rnd() * (route.length - 20);
    const side = rnd() < 0.5 ? 1 : -1;
    const lat = side * (8 + rnd() * 55);
    if (isExcluded(s, lat)) continue;
    const p = route.pointAt(s, lat, 0.35);
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * Math.PI * 2);
    const sc = 0.6 + rnd() * 1.1;
    mtx.compose(p, q, new THREE.Vector3(sc, sc * 0.8, sc));
    bushes.setMatrixAt(idx, mtx);
    bushes.setColorAt(idx, new THREE.Color(colors[(rnd() * colors.length) | 0]));
    idx++;
  }
  bushes.count = idx;
  bushes.instanceMatrix.needsUpdate = true;
  if (bushes.instanceColor) bushes.instanceColor.needsUpdate = true;
  world.scene.add(bushes);
}

function buildVillageRoads(world) {
  const { route, M, sb } = world;
  for (const s of [2380, 2640, 2820, 2960]) {
    const p = route.pointAt(s, 0, 0);
    const n = route.normalAt(s);
    const yaw = Math.atan2(n.x, n.z);
    const base = { x: p.x, z: p.z };
    addLocalBox(sb, base, yaw, 0, 0.04, 54, 5.2, 0.03, 56, M.dirt);
    // white kerb stones
    for (let lz = 30; lz < 82; lz += 6) {
      addLocalBox(sb, base, yaw, -2.7, 0.06, lz, 0.2, 0.08, 0.5, M.platformLine);
      addLocalBox(sb, base, yaw, 2.7, 0.06, lz, 0.2, 0.08, 0.5, M.platformLine);
    }
  }
}

function addPost(world, s, lat, height, x = 0) {
  const p = world.route.pointAt(s, lat, 0);
  addLocalBox(world.sb, p, world.route.yawAt(s), x, height / 2, 0, 0.1, height, 0.1, world.M.metalDark);
}

// small local builder that returns a group and merges by material
class MeshBuilderLocal {
  constructor() {
    this.geos = [];
    this.mat = null;
  }
  add(geo, mat, matrix) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    if (matrix) g.applyMatrix4(matrix);
    if (!this.mat) this.mat = mat;
    if (mat !== this.mat) { /* fallback: keep first material */ }
    this.geos.push({ g, mat });
    return this;
  }
  box(w, h, d, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
      new THREE.Vector3(1, 1, 1)
    );
    return this.add(new THREE.BoxGeometry(w, h, d), mat, m);
  }
  cyl(rt, rb, h, seg, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
      new THREE.Vector3(1, 1, 1)
    );
    return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), mat, m);
  }
  sphere(r, mat, x = 0, y = 0, z = 0, ws = 12, hs = 10, sx = 1, sy = 1, sz = 1) {
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion(),
      new THREE.Vector3(sx, sy, sz)
    );
    return this.add(new THREE.SphereGeometry(r, ws, hs), mat, m);
  }
  build(parent, opts = {}) {
    // group by material
    const groups = new Map();
    for (const { g, mat } of this.geos) {
      if (!groups.has(mat)) groups.set(mat, []);
      groups.get(mat).push(g);
    }
    for (const [mat, list] of groups) {
      // manual merge without extra import
      let total = 0;
      for (const g of list) total += g.attributes.position.count;
      const pos = new Float32Array(total * 3);
      const nor = new Float32Array(total * 3);
      const uv = new Float32Array(total * 2);
      let o = 0;
      for (const g of list) {
        const p = g.attributes.position.array;
        const n = g.attributes.normal ? g.attributes.normal.array : null;
        const u = g.attributes.uv ? g.attributes.uv.array : null;
        pos.set(p, o * 3);
        if (n) nor.set(n, o * 3);
        if (u) uv.set(u, o * 2);
        o += g.attributes.position.count;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = opts.castShadow !== false;
      mesh.receiveShadow = opts.receiveShadow !== false;
      parent.add(mesh);
    }
    this.geos = [];
  }
}
