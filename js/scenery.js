// Scenery: stations, depot, factory and the panel-block town.
import * as THREE from 'three';
import { MeshBuilder, signTexture, billboardTexture, makeSignMesh, speedSignTexture, glowTexture, makeSprite, clamp } from './assets.js';
import { ribbonGeometry, verticalRibbon, addLocalBox, localToWorld, mulberry32 } from './geo.js';
import { STATIONS, RAIL_TOP, ROAD_LAT } from './route.js';

function std(color, roughness = 0.9, metalness = 0.03, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

function addSign(world, tex, s, lat, y, w, h, opts = {}) {
  const { face = 'track', emissive = 0.25, x = 0 } = opts;
  const p = world.route.pointAt(s, lat, 0);
  const mesh = makeSignMesh(tex, w, h, { emissive });
  mesh.position.set(p.x + x, y, p.z);
  const n = world.route.normalAt(s);
  if (face === 'track') {
    mesh.rotation.y = Math.atan2(-n.x, -n.z) + (lat < 0 ? Math.PI : 0);
  } else if (face === 'driver') {
    mesh.rotation.y = world.route.yawAt(s);
  } else {
    mesh.rotation.y = Math.atan2(n.x, n.z);
  }
  world.scene.add(mesh);
  world.signs.push(mesh);
  return mesh;
}

function addPost(world, s, lat, height = 2.6, mat = world.M.metal, x = 0) {
  const p = world.route.pointAt(s, lat, 0);
  const yaw = world.route.yawAt(s);
  addLocalBox(world.sb, p, yaw, x, height / 2, 0, 0.1, height, 0.1, mat);
}

export function buildScenery(world) {
  for (const st of STATIONS) buildStation(world, st);
  buildDepot(world);
  buildFactory(world);
  buildTown(world);
  buildBillboards(world);
  buildRailFences(world);
  buildFarmFields(world);
}

// ------------------------------------------------------------------ stations
function buildStation(world, st) {
  const { route, M, sb } = world;
  const s = st.s;
  const p = route.pointAt(s, 7.2, 0);
  const yaw = route.yawAt(s);
  const n = route.normalAt(s);
  const faceYaw = Math.atan2(-n.x, -n.z);
  const base = { x: p.x, z: p.z };

  // platform
  sb.add(ribbonGeometry(route, s - 58, s + 56, 7.2, 4.2, 0.38, 2, 2.2, 0.08), M.concrete);
  sb.add(verticalRibbon(route, s - 58, s + 56, 5.1, 0.02, 0.38, -1, 2, 0.1), M.concreteDark);
  sb.add(ribbonGeometry(route, s - 58, s + 56, 5.35, 0.28, 0.395, 2, 1, 0.1), M.platformLine);
  sb.add(ribbonGeometry(route, s - 58, s + 56, 9.2, 0.16, 0.392, 2, 1, 0.1), M.concreteDark);
  // platform end ramps
  for (const es of [s - 58, s + 56]) {
    const ep = route.pointAt(es, 7.2, 0);
    addLocalBox(sb, ep, yaw, 0, 0.2, 0, 4.2, 0.4, 4, M.concretePlain);
  }

  // station building
  buildStationBuilding(world, st, s - 8, 16.5, faceYaw);

  // canopy for larger stops
  if (st.kind !== 'forest') buildCanopy(world, st);

  // name board
  const nameTex = signTexture(st.name, {
    w: 1024, h: 256, bg: '#14365e', fg: '#f5edd9', border: '#f5edd9',
    font: 'bold 104px "Arial Narrow", Arial, sans-serif',
    sub: st.terminal ? 'КОНЕЧНАЯ · СЕВЕРНАЯ ЛИНИЯ' : 'СЕВЕРНАЯ ПРИГОРОДНАЯ ЛИНИЯ',
    subFont: '500 32px "Arial Narrow", Arial, sans-serif', borderWidth: 10,
  });
  addSign(world, nameTex, s + 29, 9.1, 2.75, 4.8, 1.2, { face: 'track', emissive: 0.35 });
  addPost(world, s + 29, 9.1, 3.4, M.metal, -1.9);
  addPost(world, s + 29, 9.1, 3.4, M.metal, 1.9);

  // building facade sign
  const smallTex = signTexture(st.name, {
    w: 768, h: 160, bg: '#2a4d3c', fg: '#f1e7cd', border: '#c9b98f',
    font: 'bold 78px "Arial Narrow", Arial, sans-serif', borderWidth: 8,
  });
  addSign(world, smallTex, s - 8, 12.55, 4.35, 4.6, 0.95, { face: 'track', emissive: 0.3, x: 0 });

  // stop marker at the platform edge
  const stopTex = signTexture('1', {
    w: 256, h: 320, bg: '#f1ead8', fg: '#1b1b1b', border: '#b52c22',
    font: 'bold 150px "Arial Narrow", Arial, sans-serif', sub: 'ОСТАНОВКА',
    subFont: 'bold 34px "Arial Narrow", Arial, sans-serif', borderWidth: 12,
  });
  addSign(world, stopTex, s, 4.72, 1.35, 0.95, 1.2, { face: 'driver', emissive: 0.2 });
  addPost(world, s, 4.72, 1.9, M.metal);

  // timetable
  const ttTex = signTexture('РАСПИСАНИЕ', {
    w: 768, h: 384, bg: '#e9e1cc', fg: '#1b1b1b', border: '#3a3a36',
    font: 'bold 64px "Arial Narrow", Arial, sans-serif',
    sub: '17:50  ЗАВОДСКАЯ    18:06  БЕРЁЗКИ', subFont: '500 27px "Courier New", monospace', borderWidth: 8,
  });
  addSign(world, ttTex, s - 20, 9.4, 2.1, 2.2, 1.1, { face: 'track', emissive: 0.15 });

  // benches
  for (const bs of [s - 34, s - 2, s + 26]) buildBench(world, bs, 8.7, yaw);
  // bins
  for (const bs of [s - 24, s + 14]) {
    const bp = route.pointAt(bs, 9.0, 0);
    addLocalBox(sb, bp, yaw, 0, 0.55, 0, 0.4, 0.7, 0.4, M.greenDark);
    addLocalBox(sb, bp, yaw, 0, 0.94, 0, 0.46, 0.08, 0.46, M.metalDark);
  }
  // lamps
  for (const ls of [s - 44, s - 18, s + 8, s + 36]) {
    const lp = route.pointAt(ls, 9.6, 0);
    addLocalBox(sb, lp, yaw, 0, 2.4, 0, 0.12, 4.8, 0.12, M.metalDark);
    addLocalBox(sb, lp, yaw, 0.35, 4.7, 0, 0.9, 0.09, 0.09, M.metalDark);
    addLocalBox(sb, lp, yaw, 0.75, 4.58, 0, 0.34, 0.22, 0.34, M.lamp);
    const lw = localToWorld(lp, yaw, 0.75, 0);
    world.lampPositions.push({ x: lw.x, y: 4.55, z: lw.z });
  }
  // kiosk
  if (st.kind === 'town' || st.kind === 'village' || st.kind === 'depot') buildKiosk(world, s + 20, 11.8, faceYaw);
  // path to the station building
  const pathP = route.pointAt(s - 8, 12.7, 0);
  addLocalBox(sb, pathP, faceYaw, 0, 0.045, 0, 3.4, 0.04, 7.2, M.dirt);
  // low hedge along the back of the platform
  for (let hs = s - 52; hs < s + 52; hs += 3.2) {
    if (Math.abs(hs - (s - 8)) < 5) continue;
    const hp = route.pointAt(hs, 11.4, 0);
    addLocalBox(sb, hp, yaw, 0, 0.55, 0, 3.0, 0.8, 0.7, M.greenDark);
  }
}

function buildStationBuilding(world, st, s, lat, faceYaw) {
  const { route, M, sb } = world;
  const p = route.pointAt(s, lat, 0);
  const base = { x: p.x, z: p.z };
  const big = st.kind === 'town' || st.kind === 'industrial' || st.kind === 'depot';
  const w = big ? 15 : 9;
  const h = big ? 6.4 : 4.4;
  const d = big ? 8.5 : 6.5;
  const wallMat = st.kind === 'industrial' || st.kind === 'depot' ? M.brick : M.plasterYellow;
  addLocalBox(sb, base, faceYaw, 0, h / 2, 0, w, h, d, wallMat);
  addLocalBox(sb, base, faceYaw, 0, h + 0.2, 0, w + 0.9, 0.4, d + 0.9, M.roof);
  addLocalBox(sb, base, faceYaw, 0, h + 0.55, 0, w * 0.7, 0.5, d * 0.55, M.roofDark);
  // sloped roof
  addLocalBox(sb, base, faceYaw, 0, h + 0.5, d * 0.24, w + 0.9, 0.18, d * 0.55, M.roofRust, 0.18, 0, 0);
  addLocalBox(sb, base, faceYaw, 0, h + 0.5, -d * 0.24, w + 0.9, 0.18, d * 0.55, M.roofRust, -0.18, 0, 0);
  // chimney
  addLocalBox(sb, base, faceYaw, w * 0.28, h + 1.3, -d * 0.2, 0.8, 2.4, 0.8, M.brickPlain);
  // windows + door on the track-facing side
  const cols = big ? 4 : 2;
  for (let i = 0; i < cols; i++) {
    const lx = (i - (cols - 1) / 2) * (w / (cols + 0.3));
    for (const wy of big ? [2.4, 4.6] : [2.6]) {
      addLocalBox(sb, base, faceYaw, lx, wy, d / 2 + 0.02, 1.5, 1.7, 0.08, M.plate);
      addLocalBox(sb, base, faceYaw, lx, wy, d / 2 + 0.05, 1.2, 1.4, 0.1, M.glass);
      addLocalBox(sb, base, faceYaw, lx, wy, d / 2 + 0.07, 0.06, 1.4, 0.05, M.plate);
    }
  }
  addLocalBox(sb, base, faceYaw, 0, 1.3, d / 2 + 0.05, 1.7, 2.6, 0.12, M.woodDark);
  addLocalBox(sb, base, faceYaw, 0, 0.15, d / 2 + 0.9, 2.6, 0.3, 1.6, M.concretePlain);
  addLocalBox(sb, base, faceYaw, 0, 3.4, d / 2 + 1.1, 4.0, 0.16, 2.2, M.roof);
  // clock over the entrance
  const clock = new THREE.Group();
  const cp = localToWorld(base, faceYaw, 0, d / 2 + 0.12);
  clock.position.set(cp.x, 4.15, cp.z);
  clock.rotation.y = faceYaw;
  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.45, 28), new THREE.MeshBasicMaterial({ color: 0xece5d0 }));
  clock.add(dial);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.04, 6, 28), M.metalDark);
  clock.add(ring);
  const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.3, 0.01), M.black);
  h1.position.set(0, 0.1, 0.02); h1.rotation.z = -0.5; clock.add(h1);
  const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.01), M.black);
  h2.position.set(0.06, 0.05, 0.02); h2.rotation.z = 1.2; clock.add(h2);
  world.scene.add(clock);
}

function buildCanopy(world, st) {
  const { route, M, sb } = world;
  const s = st.s;
  const yaw = route.yawAt(s);
  for (let ds = -26; ds <= 26; ds += 13) {
    const p = route.pointAt(s + ds, 9.3, 0);
    addLocalBox(sb, p, yaw, 0, 1.85, 0, 0.18, 3.7, 0.18, M.metalDark);
  }
  for (let ds = -30; ds < 30; ds += 10) {
    const p = route.pointAt(s + ds + 5, 7.9, 0);
    addLocalBox(sb, p, yaw, 0, 3.78, 0, 4.6, 0.16, 10.2, M.roof);
    addLocalBox(sb, p, yaw, 0, 3.9, 0, 4.9, 0.08, 10.3, M.metalDark);
  }
  for (let ds = -24; ds <= 24; ds += 12) {
    const p = route.pointAt(s + ds, 7.9, 0);
    addLocalBox(sb, p, yaw, 0, 3.55, 0, 0.5, 0.12, 0.22, M.lamp);
    const lw = localToWorld(p, yaw, 0, 0);
    world.lampPositions.push({ x: lw.x, y: 3.5, z: lw.z });
  }
}

function buildBench(world, s, lat, yaw) {
  const { route, M, sb } = world;
  const p = route.pointAt(s, lat, 0);
  addLocalBox(sb, p, yaw, 0, 0.78, 0, 2.0, 0.12, 0.5, M.wood);
  addLocalBox(sb, p, yaw, 0, 1.12, -0.22, 2.0, 0.5, 0.09, M.wood);
  for (const lx of [-0.8, 0.8]) {
    addLocalBox(sb, p, yaw, lx, 0.4, 0, 0.08, 0.72, 0.42, M.metalDark);
  }
}

function buildKiosk(world, s, lat, faceYaw) {
  const { route, M, sb } = world;
  const p = route.pointAt(s, lat, 0);
  const base = { x: p.x, z: p.z };
  addLocalBox(sb, base, faceYaw, 0, 1.5, 0, 3.2, 3.0, 2.6, M.plasterBlue);
  addLocalBox(sb, base, faceYaw, 0, 3.1, 0, 3.6, 0.18, 3.0, M.roof);
  addLocalBox(sb, base, faceYaw, 0, 1.55, 1.36, 2.0, 1.1, 0.1, M.glass);
  addLocalBox(sb, base, faceYaw, 0, 2.35, 1.45, 2.8, 0.18, 1.4, M.roofRust, 0.25, 0, 0);
  addLocalBox(sb, base, faceYaw, 1.35, 0.9, 1.4, 0.5, 0.08, 0.6, M.wood);
  const tex = signTexture('ПРОДУКТЫ', {
    w: 512, h: 128, bg: '#8d2c22', fg: '#f4e9cd', border: '#e3cf9f',
    font: 'bold 64px "Arial Narrow", Arial, sans-serif', borderWidth: 6,
  });
  addSign(world, tex, s, lat, 3.55, 2.6, 0.65, { face: 'track', emissive: 0.3, x: 0 });
}

// ------------------------------------------------------------------ depot
function buildDepot(world) {
  const { route, M, sb } = world;
  // shed
  const g = new THREE.Group();
  const b = new MeshBuilder();
  const wall = std(0x9d8f78, 0.95, 0.02);
  const roof = std(0x5c5f5c, 0.85, 0.2);
  b.box(46, 9.5, 22, wall, 0, 4.75, 0);
  // arched roof
  const roofGeo = new THREE.CylinderGeometry(11.2, 11.2, 46, 18, 1, false, 0, Math.PI);
  roofGeo.rotateZ(Math.PI / 2);
  roofGeo.rotateY(Math.PI / 2);
  roofGeo.scale(1, 0.55, 1);
  b.add(roofGeo, roof, new THREE.Matrix4().makeTranslation(0, 9.4, 0));
  b.box(40, 6.5, 0.5, M.black, 0, 3.4, 11.0);
  b.box(2.2, 7.5, 0.6, M.metalDark, -18, 3.9, 11.1);
  b.box(2.2, 7.5, 0.6, M.metalDark, 18, 3.9, 11.1);
  b.box(46.4, 0.5, 22.4, M.concreteDark, 0, 0.25, 0);
  b.build(g, { castShadow: true, receiveShadow: true });
  const p = route.pointAt(120, -32, 0);
  const n = route.normalAt(120);
  const yaw = Math.atan2(n.x, n.z);
  g.position.set(p.x, 0, p.z);
  g.rotation.y = yaw;
  world.scene.add(g);
  const signTex = signTexture('ДЕПО №3', {
    w: 768, h: 192, bg: '#243c33', fg: '#efe5cb', border: '#c9b98f',
    font: 'bold 88px "Arial Narrow", Arial, sans-serif', borderWidth: 10,
  });
  const sign = makeSignMesh(signTex, 6.5, 1.6, { emissive: 0.3 });
  const sp = localToWorld(p, yaw, 0, 11.3);
  sign.position.set(sp.x, 8.2, sp.z);
  sign.rotation.y = yaw;
  world.scene.add(sign);
  world.signs.push(sign);

  // water tower
  const wt = new THREE.Group();
  const wb = new MeshBuilder();
  wb.cyl(0.22, 0.3, 9, 8, M.metalDark, -1.2, 4.5, 0);
  wb.cyl(0.22, 0.3, 9, 8, M.metalDark, 1.2, 4.5, 0);
  wb.cyl(0.22, 0.3, 9, 8, M.metalDark, 0, 4.5, -1.2);
  wb.cyl(2.6, 2.6, 4.2, 16, M.wood, 0, 10.5, 0);
  wb.cyl(0.1, 2.7, 2.0, 16, M.roofRust, 0, 13.6, 0);
  wb.cyl(0.15, 0.15, 1.2, 8, M.metalDark, 0, 15.2, 0);
  wb.build(wt, { castShadow: true });
  const wp = route.pointAt(175, -30, 0);
  wt.position.copy(wp);
  world.scene.add(wt);

  // fuel tank
  const tank = new THREE.Group();
  const tb = new MeshBuilder();
  tb.cyl(3.4, 3.4, 10, 18, M.metalLight, 0, 3.6, 0, 0, 0, Math.PI / 2);
  tb.cyl(0.2, 0.2, 4, 8, M.metalDark, 0, 7.0, 0);
  tb.build(tank, { castShadow: true });
  const tp = route.pointAt(60, -38, 0);
  tank.position.copy(tp);
  tank.rotation.y = route.yawAt(60) + 0.4;
  world.scene.add(tank);

  // stacks of sleepers, spare wheels, crates
  for (let i = 0; i < 4; i++) {
    const sp2 = route.pointAt(205 + i * 3, -22, 0);
    addLocalBox(sb, sp2, route.yawAt(205), 0, 0.25 + i * 0.14, 0, 2.6, 0.14, 0.24, M.woodDark);
  }
  for (let i = 0; i < 3; i++) {
    const cp = route.pointAt(45 + i * 4, -24, 0);
    addLocalBox(sb, cp, route.yawAt(45), 0, 0.55, 0, 1.2, 1.1, 1.2, M.wood);
  }
  // fence around depot
  for (let s = 20; s < 240; s += 3) {
    if (s > 100 && s < 140) continue;
    const fp = route.pointAt(s, -45, 0);
    addLocalBox(sb, fp, route.yawAt(s), 0, 1.0, 0, 2.8, 1.9, 0.12, M.fence);
    addLocalBox(sb, fp, route.yawAt(s), -1.4, 1.0, 0, 0.14, 2.1, 0.18, M.concreteDark);
  }
}

// ------------------------------------------------------------------ factory
function buildFactory(world) {
  const { route, M, sb } = world;
  const s = 770;
  const p = route.pointAt(s, 108, 0);
  const n = route.normalAt(s);
  const yaw = Math.atan2(-n.x, -n.z);
  const g = new THREE.Group();
  const b = new MeshBuilder();
  const wall = std(0x8e9583, 0.95, 0.03);
  const wall2 = std(0x7c8373, 0.95, 0.03);
  const glass = std(0x27343b, 0.25, 0.5);
  const roof = std(0x5a5e5a, 0.9, 0.15);
  const red = std(0x8f3b2c, 0.9, 0.05);
  const white = std(0xd8d3c4, 0.9, 0.02);
  // hall
  b.box(82, 17, 36, wall, 0, 8.5, 0);
  b.box(82.6, 0.6, 36.6, roof, 0, 17.1, 0);
  // sawtooth roof
  for (let i = 0; i < 5; i++) {
    b.box(82, 0.35, 7.6, roof, 0, 18.1, -14 + i * 7, i % 2 ? 0.45 : -0.45, 0, 0);
    b.box(82, 2.4, 0.3, glass, 0, 17.4, -10.2 + i * 7);
  }
  // windows and doors on the track side
  for (let i = 0; i < 7; i++) {
    b.box(8.2, 3.4, 0.15, glass, -32 + i * 10.6, 9.4, 18.05);
    b.box(8.4, 0.25, 0.3, white, -32 + i * 10.6, 11.2, 18.1);
    b.box(8.4, 0.25, 0.3, white, -32 + i * 10.6, 7.6, 18.1);
  }
  b.box(6.4, 5.6, 0.4, M.metalDark, -20, 2.8, 18.2);
  b.box(6.4, 0.4, 2.2, M.roof, -20, 5.8, 19.0);
  // chimneys
  for (const cx of [-24, 14]) {
    for (let i = 0; i < 7; i++) {
      const mat = i % 2 ? white : red;
      b.cyl(2.4, 2.6, 6.2, 14, mat, cx, 20 + i * 6.2, -10);
    }
    b.cyl(2.9, 2.4, 1.6, 14, M.concreteDark, cx, 61.0, -10);
  }
  // silos
  for (let i = 0; i < 4; i++) {
    const sx = 26 + i * 7.2;
    b.cyl(3.1, 3.1, 18, 16, M.metalLight, sx, 9, 11);
    b.cyl(0.1, 3.2, 2.2, 16, M.roof, sx, 19.1, 11);
    b.box(0.4, 14, 0.4, M.metalDark, sx + 2.4, 7, 11);
  }
  // pipes
  b.cyl(0.45, 0.45, 26, 10, M.rust, -2, 7.5, 10, 0, 0, Math.PI / 2);
  b.box(3, 2, 3, M.metalDark, 11, 5, 10);
  b.build(g, { castShadow: true, receiveShadow: true });
  g.position.set(p.x, 0, p.z);
  g.rotation.y = yaw;
  world.scene.add(g);
  // smoke emitters (world positions)
  for (const cx of [-24, 14]) {
    const lw = localToWorld(p, yaw, cx, -10);
    world.smokeEmitters.push({ x: lw.x, y: 62, z: lw.z });
  }
  // factory sign
  const signTex = signTexture('ЗАВОД «ПРОГРЕСС»', {
    w: 1024, h: 192, bg: '#5b1f1a', fg: '#f0e4c6', border: '#d2b98a',
    font: 'bold 86px "Arial Narrow", Arial, sans-serif', borderWidth: 10,
  });
  const sign = makeSignMesh(signTex, 15, 2.8, { emissive: 0.3 });
  const sp = localToWorld(p, yaw, 0, 18.4);
  sign.position.set(sp.x, 13.4, sp.z);
  sign.rotation.y = yaw;
  world.scene.add(sign);
  world.signs.push(sign);

  // factory siding and static wagons
  const fLat = -12.5;
  sb.add(ribbonGeometry(route, 840, 1020, fLat, 3.6, 0.24, 2, 1, 0.1), M.ballast);
  for (const off of [-0.7175, 0.7175]) {
    sb.add(ribbonGeometry(route, 840, 1020, fLat + off, 0.11, 0.58, 2, 1, 0.2), M.metal);
  }
  buildStaticWagon(world, 880, fLat, 'box');
  buildStaticWagon(world, 896, fLat, 'tank');
  buildStaticWagon(world, 912, fLat, 'box');
  // gantry crane
  const cp = route.pointAt(950, fLat, 0);
  const cyaw = route.yawAt(950);
  for (const lx of [-8.5, 8.5]) {
    addLocalBox(sb, cp, cyaw, lx, 5.5, 0, 0.5, 11, 0.5, M.yellow);
  }
  addLocalBox(sb, cp, cyaw, 0, 11.2, 0, 17.5, 0.5, 0.6, M.yellow);
  addLocalBox(sb, cp, cyaw, 0, 10.2, 0, 2.2, 1.6, 2.2, M.metalDark);
  // containers
  const contColors = [std(0x7d3b2c, 0.9, 0.1), std(0x355a63, 0.9, 0.1), std(0x6e6a3d, 0.9, 0.1)];
  for (let i = 0; i < 6; i++) {
    const cp2 = route.pointAt(870 + (i % 3) * 12, -22, 0);
    addLocalBox(sb, cp2, route.yawAt(700), 0, 1.3 + Math.floor(i / 3) * 2.6, 0, 6, 2.5, 2.4, contColors[i % 3]);
  }
}

function buildStaticWagon(world, s, lat, type) {
  const { route, M } = world;
  const g = new THREE.Group();
  const b = new MeshBuilder();
  const dark = M.metalDark;
  b.box(2.9, 0.25, 14, dark, 0, 1.0, 0);
  for (const z of [-4.8, 4.8]) {
    b.box(2.5, 0.5, 2.8, dark, 0, 0.72, z);
    for (const sx of [-1, 1]) for (const dz of [-0.9, 0.9]) b.cyl(0.46, 0.46, 0.16, 10, dark, sx * 1.05, 0.46, z + dz, 0, 0, Math.PI / 2);
  }
  if (type === 'box') {
    b.box(2.9, 2.9, 14, std(0x7d4a34, 0.95, 0.05), 0, 2.6, 0);
    b.box(3.0, 0.2, 14, M.roof, 0, 4.1, 0);
    b.box(0.06, 2.4, 2.6, M.wood, 1.47, 2.5, 0);
  } else {
    b.cyl(1.35, 1.35, 12.4, 18, M.metalLight, 0, 2.6, 0, Math.PI / 2, 0, 0);
    b.box(0.8, 0.4, 0.8, M.steel, 0, 3.95, 0);
  }
  b.build(g, { castShadow: true });
  const p = route.pointAt(s, lat, RAIL_TOP);
  g.position.copy(p);
  g.rotation.y = route.yawAt(s);
  world.scene.add(g);
}

// ------------------------------------------------------------------ town
function buildTown(world) {
  const { route, M, sb } = world;
  const defs = [
    { s: 1262, lat: 52, w: 30, h: 32, d: 14, mat: 'facadeA', balconies: true },
    { s: 1312, lat: 80, w: 26, h: 26, d: 13, mat: 'facadeC', balconies: true },
    { s: 1372, lat: 48, w: 34, h: 34, d: 15, mat: 'facadeA', balconies: true },
    { s: 1432, lat: 84, w: 28, h: 29, d: 14, mat: 'facadeC', balconies: false },
    { s: 1492, lat: 55, w: 26, h: 26, d: 13, mat: 'facadeA', balconies: false },
    { s: 1534, lat: 90, w: 24, h: 23, d: 12, mat: 'facadeA', balconies: false },
    { s: 1348, lat: 108, w: 30, h: 29, d: 14, mat: 'facadeC', balconies: false },
    { s: 1406, lat: 70, w: 24, h: 16, d: 12, mat: 'facadeB', balconies: true, floors: 5 },
  ];
  for (const def of defs) buildPanelHouse(world, def);
  // garages
  for (let i = 0; i < 9; i++) {
    const s = 1452 + i * 4.2;
    const p = route.pointAt(s, 34, 0);
    const yaw = route.yawAt(s);
    addLocalBox(sb, p, yaw, 0, 1.35, 0, 4.0, 2.7, 6.0, M.fence);
    addLocalBox(sb, p, yaw, 0, 1.25, 3.02, 3.6, 2.3, 0.1, i % 3 === 0 ? M.rust : M.metalDark);
    addLocalBox(sb, p, yaw, 0, 2.75, 0, 4.2, 0.15, 6.2, M.roof);
  }
  // playground
  const pg = route.pointAt(1410, 55, 0);
  addLocalBox(sb, pg, route.yawAt(1410), 0, 0.2, 0, 8, 0.4, 6, M.dirt);
  addLocalBox(sb, pg, route.yawAt(1410), -2.5, 1.5, 0, 0.12, 3, 0.12, M.red);
  addLocalBox(sb, pg, route.yawAt(1410), 2.5, 1.5, 0, 0.12, 3, 0.12, M.red);
  addLocalBox(sb, pg, route.yawAt(1410), 0, 3.0, 0, 5.2, 0.14, 0.14, M.red);
  // slide
  addLocalBox(sb, pg, route.yawAt(1410), -5.5, 0.9, -1.8, 1.4, 0.12, 3.2, M.yellow, 0.45, 0, 0);
  addLocalBox(sb, pg, route.yawAt(1410), -5.5, 1.8, -3.2, 0.12, 3.4, 0.12, M.metal);
  // swings (animated)
  const swing = new THREE.Group();
  const sp = localToWorld(pg, route.yawAt(1410), 1.0, 0);
  swing.position.set(sp.x, 3.0, sp.z);
  swing.rotation.y = route.yawAt(1410);
  const rope1 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.8, 5), M.metalDark);
  rope1.position.set(-0.45, -0.9, 0);
  swing.add(rope1);
  const rope2 = rope1.clone();
  rope2.position.x = 0.45;
  swing.add(rope2);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.1, 0.4), M.wood);
  seat.position.y = -1.8;
  swing.add(seat);
  world.scene.add(swing);
  world.extraUpdaters.push((dt, time) => { swing.rotation.x = Math.sin(time * 1.1) * 0.32; });
  // bus stop
  buildBusStop(world, 1430, 23.5, 1);
  buildBusStop(world, 2470, 23.5, 1);
  // boiler house
  const bp = route.pointAt(1290, 120, 0);
  addLocalBox(sb, bp, route.yawAt(1290), 0, 5, 0, 18, 10, 14, M.brick);
  addLocalBox(sb, bp, route.yawAt(1290), 0, 10.3, 0, 18.6, 0.5, 14.6, M.roof);
  addLocalBox(sb, bp, route.yawAt(1290), 6, 17, 0, 1.6, 26, 1.6, M.brickPlain);
  addLocalBox(sb, bp, route.yawAt(1290), 6, 30.2, 0, 1.8, 1.6, 1.8, M.concreteDark);
  const chim = localToWorld(bp, route.yawAt(1290), 6, 0);
  world.smokeEmitters.push({ x: chim.x, y: 31, z: chim.z });
}

function buildPanelHouse(world, def) {
  const { route, M, sb } = world;
  const p = route.pointAt(def.s, def.lat, 0);
  const n = route.normalAt(def.s);
  const yaw = Math.atan2(-n.x, -n.z) + (def.lat < 0 ? Math.PI : 0);
  const base = { x: p.x, z: p.z };
  const mat = M[def.mat];
  const { w, h, d } = def;
  addLocalBox(sb, base, yaw, 0, h / 2, 0, w, h, d, mat);
  addLocalBox(sb, base, yaw, 0, h + 0.2, 0, w + 1.0, 0.4, d + 1.0, M.roof);
  addLocalBox(sb, base, yaw, 0, h + 0.5, 0, w * 0.4, 0.4, d * 0.5, M.roofDark);
  addLocalBox(sb, base, yaw, w * 0.28, h + 1.0, -d * 0.2, 2.2, 1.6, 2.2, M.roofDark);
  addLocalBox(sb, base, yaw, -w * 0.3, h + 0.7, 0, 0.08, 1.4, 0.08, M.metalDark);
  // satellite dishes
  for (const lx of [-w * 0.18, w * 0.22]) {
    const dp = localToWorld(base, yaw, lx, d / 2 + 0.4);
    const dish = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.plate);
    dish.position.set(dp.x, h - 3.0, dp.z);
    dish.rotation.x = -1.0;
    dish.rotation.y = yaw + 0.5;
    world.scene.add(dish);
  }
  // balconies on the front
  if (def.balconies) {
    const floors = def.floors || 9;
    for (let f = 1; f < floors; f++) {
      for (const bx of [-w * 0.28, 0, w * 0.28]) {
        const y = 2.6 + f * 3.0;
        addLocalBox(sb, base, yaw, bx, y, d / 2 + 0.5, 2.6, 0.12, 1.0, M.concretePlain);
        addLocalBox(sb, base, yaw, bx, y + 0.45, d / 2 + 0.95, 2.6, 0.9, 0.06, M.metal);
        addLocalBox(sb, base, yaw, bx - 1.3, y + 0.45, d / 2 + 0.5, 0.06, 0.9, 0.95, M.metal);
        addLocalBox(sb, base, yaw, bx + 1.3, y + 0.45, d / 2 + 0.5, 0.06, 0.9, 0.95, M.metal);
      }
    }
  }
  // entrances
  for (let i = 0; i < 3; i++) {
    const lx = (i - 1) * w * 0.28;
    addLocalBox(sb, base, yaw, lx, 1.2, d / 2 + 0.7, 2.6, 2.4, 1.6, M.concreteDark);
    addLocalBox(sb, base, yaw, lx, 2.55, d / 2 + 0.8, 3.0, 0.18, 2.0, M.roof);
    addLocalBox(sb, base, yaw, lx, 0.9, d / 2 + 1.55, 1.2, 1.8, 0.1, M.woodDark);
    addLocalBox(sb, base, yaw, lx, 0.12, d / 2 + 1.9, 2.4, 0.24, 1.4, M.concretePlain);
  }
}

function buildBusStop(world, s, lat, dir) {
  const { route, M, sb } = world;
  const p = route.pointAt(s, lat, 0);
  const yaw = route.yawAt(s) + (dir < 0 ? Math.PI : 0);
  addLocalBox(sb, p, yaw, 0, 2.35, 0, 4.2, 0.16, 2.0, M.roof);
  for (const lx of [-1.8, 1.8]) addLocalBox(sb, p, yaw, lx, 1.1, -0.6, 0.12, 2.3, 0.12, M.metalDark);
  addLocalBox(sb, p, yaw, 0, 0.65, -0.55, 3.4, 0.12, 0.5, M.wood);
  addLocalBox(sb, p, yaw, 0, 1.3, -0.85, 3.8, 1.3, 0.08, M.glass);
  const tex = signTexture('АВТОБУС 12', {
    w: 512, h: 128, bg: '#e6dfcc', fg: '#1b1b1b', border: '#3a3a36',
    font: 'bold 54px "Arial Narrow", Arial, sans-serif', borderWidth: 6,
  });
  addSign(world, tex, s, lat, 2.9, 2.2, 0.55, { face: 'driver', emissive: 0.15 });
}

// ------------------------------------------------------------------ billboards / fences
function buildBillboards(world) {
  const items = [
    { s: 420, lat: 40, title: 'СЛАВА ТРУДУ!', sub: 'СЕВЕРНАЯ ДОРОГА · 1987', bg: '#1e4a3b' },
    { s: 1320, lat: 31, title: 'БЕРЕГИ ЛЕС', sub: 'ОТ ОГНЯ', bg: '#5c3322' },
    { s: 2420, lat: 40, title: 'ДОБРО ПОЖАЛОВАТЬ', sub: 'В ДАЧНУЮ', bg: '#244a5c' },
  ];
  for (const it of items) {
    const p = world.route.pointAt(it.s, it.lat, 0);
    const n = world.route.normalAt(it.s);
    const yaw = Math.atan2(-n.x, -n.z);
    const tex = billboardTexture(it.title, it.sub, { bg: it.bg });
    const mesh = makeSignMesh(tex, 9, 4.5, { emissive: 0.25 });
    mesh.position.set(p.x, 6.2, p.z);
    mesh.rotation.y = yaw;
    world.scene.add(mesh);
    world.signs.push(mesh);
    const base = { x: p.x, z: p.z };
    for (const lx of [-3.4, 3.4]) {
      addLocalBox(world.sb, base, yaw, lx, 2.0, -0.2, 0.22, 4.0, 0.22, world.M.metalDark);
    }
    addLocalBox(world.sb, base, yaw, 0, 3.6, -0.2, 9.2, 0.2, 0.2, world.M.metalDark);
  }
}

function buildRailFences(world) {
  const { route, M, sb } = world;
  const sections = [
    [1200, 1600, 12.8],
    [2320, 3020, 13.2],
    [300, 620, -12.5],
  ];
  for (const [s0, s1, lat] of sections) {
    for (let s = s0; s < s1; s += 2.8) {
      let skip = false;
      for (const st of STATIONS) if (Math.abs(s - st.s) < 22) skip = true;
      if (skip) continue;
      const p = route.pointAt(s, lat, 0);
      const yaw = route.yawAt(s);
      addLocalBox(sb, p, yaw, 0, 1.0, 0, 2.65, 1.85, 0.12, M.fence);
      addLocalBox(sb, p, yaw, -1.35, 1.0, 0, 0.16, 2.1, 0.2, M.concreteDark);
    }
  }
}

function buildFarmFields(world) {
  const { route, M, sb } = world;
  // ploughed strips in the country sections
  const rnd = mulberry32(5150);
  for (const [s0, s1, lat] of [[300, 640, -55], [840, 1180, -70], [2100, 2320, 62], [2600, 2980, -60]]) {
    for (let s = s0; s < s1; s += 8) {
      const p = route.pointAt(s, lat + (rnd() - 0.5) * 12, 0);
      addLocalBox(sb, p, route.yawAt(s), 0, 0.02, 0, 14, 0.03, 1.2, M.dirt);
    }
  }
  // haystacks
  for (let i = 0; i < 8; i++) {
    const s = 400 + rnd() * 700;
    const p = route.pointAt(s, -50 - rnd() * 30, 0);
    addLocalBox(sb, p, route.yawAt(s), 0, 1.1, 0, 2.2, 2.2, 2.2, M.yellow);
  }
}
