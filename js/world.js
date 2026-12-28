import { THREE, scene, M, lam, box, cyl, grp, rand, addEmitter, netMat } from './core.js';
import { makeWreckCar, makeWreckTruck, makeWreckBus, makeWreckAPC } from './models.js';

/* deterministic rng for repeatable set dressing */
function seeded(s) { let a = s >>> 0; return () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; }

export function roadCenter(z) { return Math.sin(z * 0.016) * 8 + Math.sin(z * 0.006 + 1.3) * 3; }
export const LAUNCH = { x: roadCenter(88) - 9, z: 88 };
export const RU_LINE_Z = -98;
export const RU_POSITIONS = [-27, -19, -11, 11, 19, 27].map(o => ({ x: roadCenter(RU_LINE_Z) + o, z: RU_LINE_Z + 1.1, o }));

export function terrainHeight(x, z) {
  const edge = THREE.MathUtils.smoothstep(Math.abs(x), 48, 145) + THREE.MathUtils.smoothstep(z, -190, -275) + THREE.MathUtils.smoothstep(z, 112, 180);
  const e = Math.min(1, edge);
  return (Math.sin(x * 0.028 + 0.4) * Math.cos(z * 0.023) * 2.7 + Math.sin(x * 0.061 + z * 0.048) * 0.8 + 0.5) * e;
}

export const RUIN_BOXES = [];
const coniferGeo = new THREE.ConeGeometry(1, 1, 6);

/* ------------------------------------------------------------------ terrain + road */
function buildTerrain() {
  const geo = new THREE.PlaneGeometry(800, 800, 112, 112);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, colors = [];
  const cA = new THREE.Color(0x55503d), cB = new THREE.Color(0x6d634b), cC = new THREE.Color(0x414435), cD = new THREE.Color(0x5a5545);
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    pos.setY(i, terrainHeight(x, z));
    const n = Math.sin(x * 0.07 + Math.cos(z * 0.05) * 2) * 0.5 + Math.sin(z * 0.09 + x * 0.03) * 0.5;
    const n2 = Math.sin(x * 0.31 + z * 0.23) * 0.5 + 0.5;
    tmp.copy(cA).lerp(cB, Math.max(0, n) * 0.75 + n2 * 0.2).lerp(cC, Math.max(0, -n) * 0.6);
    const rd = Math.abs(x - roadCenter(z));
    if (rd < 14) tmp.lerp(cD, (1 - rd / 14) * 0.55);
    colors.push(tmp.r, tmp.g, tmp.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true }));
  scene.add(mesh);

  // Road: shoulder + asphalt ribbon following roadCenter
  const ribbon = (z0, z1, w, mat, y, step) => {
    const positions = [], indices = []; let row = 0;
    for (let z = z0; z >= z1 - 0.001; z -= step, row++) {
      const cx = roadCenter(z);
      positions.push(cx - w / 2, y, z, cx + w / 2, y, z);
      if (row > 0) { const a = (row - 1) * 2, b = row * 2; indices.push(a, a + 1, b, a + 1, b + 1, b); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setIndex(indices); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); scene.add(m); return m;
  };
  ribbon(122, -298, 18, M.roadEdge, 0.012, 3);
  ribbon(122, -298, 9.2, M.road, 0.03, 3);
  // worn edge lines + dashed center
  const lineMat = lam(0xb9b199), paintMat = lam(0xa8a28e);
  ribbon(122, -298, 0.22, paintMat, 0.042, 4).material = paintMat;
  // shift the edge strips manually: skip, use center dashes only
  for (let z = 112; z > -292; z -= 13) box(scene, lineMat, roadCenter(z), 0.05, z, 0.16, 0.012, 4.6, 0, Math.atan2(roadCenter(z - 0.5) - roadCenter(z + 0.5), 1), 0);
  // dirt track ruts beside the asphalt
  for (const side of [-1, 1]) {
    for (let z = 110; z > -280; z -= 7) {
      const cx = roadCenter(z) + side * (5.8 + Math.sin(z * 0.17 + side) * 0.9);
      box(scene, M.mud, cx, 0.024, z, 0.9, 0.012, 6.4, 0, Math.sin(z * 0.05) * 0.08, 0);
    }
  }
}

/* ------------------------------------------------------------------ craters */
function buildCraters() {
  const circle = new THREE.CircleGeometry(1, 14);
  const ring = new THREE.RingGeometry(0.82, 1.12, 14);
  const rng = seeded(1337);
  for (let i = 0; i < 46; i++) {
    const onRoad = i < 9;
    const z = -270 + rng() * 360;
    const cx = roadCenter(z) + (onRoad ? (rng() - 0.5) * 4 : (rng() < 0.5 ? -1 : 1) * (7 + rng() * 24));
    const r = 1.1 + rng() * 2.2 + (onRoad ? 0.5 : 0);
    const c = new THREE.Mesh(circle, M.mud); c.rotation.x = -Math.PI / 2; c.position.set(cx, 0.052, z); c.scale.setScalar(r); scene.add(c);
    const rim = new THREE.Mesh(ring, M.dirt2); rim.rotation.x = -Math.PI / 2; rim.position.set(cx, 0.045, z); rim.scale.setScalar(r); scene.add(rim);
  }
}

/* ------------------------------------------------------------------ ruins */
function makeRuin(x, z, w, d, h, seed, ry = 0) {
  const rng = seeded(seed * 97 + 3), g = grp(scene, x, 0, z); g.rotation.y = ry;
  const mats = [M.brick, M.brickDark, M.plaster];
  const wallMat = mats[seed % mats.length], inner = M.concreteDark;
  box(g, inner, 0, 0.1, 0, w + 0.7, 0.2, d + 0.7);
  const sides = [
    { len: w, x: 0, z: d / 2, alongX: true }, { len: w, x: 0, z: -d / 2, alongX: true },
    { len: d, x: w / 2, z: 0, alongX: false }, { len: d, x: -w / 2, z: 0, alongX: false },
  ];
  for (const s of sides) {
    const segs = 3;
    for (let k = 0; k < segs; k++) {
      if (rng() < 0.1) continue;
      const sl = s.len / segs, off = -s.len / 2 + sl * (k + 0.5);
      const hSeg = h * (0.24 + rng() * 0.76);
      const put = (yy, hh) => {
        if (s.alongX) box(g, wallMat, s.x + off, yy, s.z, sl - 0.06, hh, 0.38);
        else box(g, wallMat, s.x, yy, s.z + off, 0.38, hh, sl - 0.06);
      };
      if (hSeg > 3.1 && rng() < 0.45) {
        // window opening: sill + lintel
        put(0.65, 1.3);
        const top = hSeg - 2.2;
        if (top > 0.25) put(2.2 + top / 2, top);
      } else put(hSeg / 2 + 0.1, hSeg);
    }
  }
  // surviving roof slab / collapsed slab
  if (rng() < 0.6) {
    const slab = box(g, inner, (rng() - 0.5) * w * 0.4, h * (0.52 + rng() * 0.2), (rng() - 0.5) * d * 0.35, w * (0.42 + rng() * 0.3), 0.2, d * (0.35 + rng() * 0.25), (rng() - 0.5) * 0.5, rng() * 0.5, (rng() - 0.5) * 0.45);
    slab.material = M.concrete;
  }
  // charred beams
  for (let i = 0; i < 3; i++) {
    box(g, M.charred, (rng() - 0.5) * w * 0.8, 0.9 + rng() * 2.5, (rng() - 0.5) * d * 0.8, 0.16, 0.16, 3 + rng() * 2.5, rng() - 0.5, rng() * 3, rng() - 0.5);
  }
  // rubble
  for (let i = 0; i < 9; i++) {
    const a = rng() * Math.PI * 2, rr = rng() * (w * 0.55 + 2);
    box(g, rng() < 0.5 ? wallMat : inner, Math.cos(a) * rr, 0.18 + rng() * 0.2, Math.sin(a) * rr * 0.8, 0.4 + rng() * 0.9, 0.3 + rng() * 0.35, 0.4 + rng() * 0.8, rng() * 0.5, rng() * 3, rng() * 0.5);
  }
  // scorch
  const sc = new THREE.Mesh(new THREE.CircleGeometry(1, 12), M.charred); sc.rotation.x = -Math.PI / 2; sc.position.set(0, 0.205, 0); sc.scale.set(w * 0.45, d * 0.45, 1); g.add(sc);
  RUIN_BOXES.push({ x, z, hw: w / 2 + 0.5, hd: d / 2 + 0.5, maxY: h + 0.6 });
}

function buildRuins() {
  const defs = [
    [-1, 66, 10, 9, 7, 1], [1, 47, 9, 8, 5.5, 2], [-1, 30, 11, 9, 8.5, 3], [1, 13, 9, 10, 6, 4],
    [-1, -6, 10, 8, 7.5, 5], [1, -27, 11, 9, 6.5, 6], [-1, -48, 9, 10, 8, 7], [1, -70, 10, 9, 6, 8],
    [-1, -88, 8, 8, 5, 9],
  ];
  for (const [side, z, w, d, h, seed] of defs) {
    const x = roadCenter(z) + side * (15.5 + (seed % 3) * 2.2);
    makeRuin(x, z, w, d, h, seed, (seed % 2 ? 1 : -1) * 0.06 + (seed - 5) * 0.015);
  }
  // one more blown-out shell on the far side of no-man's land
  makeRuin(roadCenter(-150) + 28, -128, 11, 9, 7, 12, -0.2);
  makeRuin(roadCenter(-150) - 30, -122, 9, 8, 6, 14, 0.3);
}

/* ------------------------------------------------------------------ trees, poles, obstacles */
function burntTree(x, z, s = 1, rng = Math.random) {
  const g = grp(scene, x, 0, z);
  cyl(g, M.charred, 0, 1.9 * s, 0, 0.16 * s, 0.27 * s, 3.8 * s, 6);
  for (let i = 0; i < 4; i++) {
    const a = rng() * Math.PI * 2, tilt = 0.5 + rng() * 0.5;
    const b = box(g, M.charred, Math.cos(a) * 0.5 * s, (2.6 + i * 0.35) * s, Math.sin(a) * 0.5 * s, 0.09 * s, 1.2 * s + rng() * 0.8, 0.09 * s);
    b.rotation.set(Math.sin(a) * tilt, rng() * 3, -Math.cos(a) * tilt + 0.4);
  }
  box(g, M.mud, 0, 0.08, 0, 1.6 * s, 0.16, 1.6 * s);
}
function conifer(x, z, s, y = 0) {
  cyl(scene, M.charred, x, y + 1.2 * s, z, 0.14 * s, 0.2 * s, 2.4 * s, 5);
  const c = new THREE.Mesh(coniferGeo, M.green); c.position.set(x, y + 3.4 * s, z); c.scale.set(1.5 * s, 4.6 * s, 1.5 * s); scene.add(c);
}
function buildVegetation() {
  const rng = seeded(4242);
  for (let i = 0; i < 34; i++) {
    const z = 84 - rng() * 300, side = rng() < 0.5 ? -1 : 1;
    const x = roadCenter(z) + side * (12 + rng() * 38);
    if (Math.abs(x - LAUNCH.x) < 16 && z > 66) continue;
    burntTree(x, z, 0.7 + rng() * 0.65, rng);
  }
  for (let i = 0; i < 46; i++) {
    const z = 130 - rng() * 420, side = rng() < 0.5 ? -1 : 1;
    const x = side * (58 + rng() * 150);
    conifer(x, z, 0.9 + rng() * 1.1, terrainHeight(x, z) - 0.1);
  }
  for (let i = 0; i < 22; i++) {
    const z = -200 - rng() * 80, x = (rng() - 0.5) * 260;
    conifer(x, z, 1.1 + rng() * 1.0, terrainHeight(x, z) - 0.1);
  }
}
function buildPoles() {
  const wireMat = new THREE.LineBasicMaterial({ color: 0x1a1a17, transparent: true, opacity: 0.7 });
  const tops = [];
  for (let z = 104; z > -200; z -= 27) {
    const x = roadCenter(z) + 7.6, lean = (Math.sin(z * 0.11) * 0.06);
    const g = grp(scene, x, 0, z); g.rotation.z = lean; g.rotation.x = Math.sin(z * 0.07) * 0.03;
    cyl(g, M.woodDark, 0, 3.9, 0, 0.11, 0.16, 7.8, 6);
    box(g, M.woodDark, 0, 7.1, 0, 2.2, 0.11, 0.11);
    box(g, M.woodDark, 0, 6.5, 0, 1.5, 0.09, 0.09);
    tops.push(new THREE.Vector3(x + lean * 7.1, 7.1, z));
  }
  for (let i = 1; i < tops.length; i++) {
    for (const off of [-0.9, 0, 0.9]) {
      const pts = [];
      for (let k = 0; k <= 6; k++) {
        const u = k / 6, p = new THREE.Vector3().lerpVectors(tops[i - 1], tops[i], u);
        p.x += off; p.y -= Math.sin(u * Math.PI) * 0.9; pts.push(p);
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts); scene.add(new THREE.Line(geo, wireMat));
    }
  }
}
function sandbagWall(parent, x, z, len, rows = 3, ry = 0) {
  const g = grp(parent, x, 0, z); g.rotation.y = ry;
  const n = Math.round(len / 0.62);
  for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) {
    const off = (i - (n - 1) / 2) * 0.62 + (r % 2 ? 0.2 : 0);
    box(g, r === rows - 1 ? M.khaki : M.tan, off, 0.14 + r * 0.25, (i % 2 ? 0.04 : -0.04), 0.56, 0.26, 0.38, 0, (Math.sin(i * 9 + r) * 0.16), 0);
  }
  return g;
}
function buildObstacles() {
  // dragon's teeth (instanced)
  const geo = new THREE.ConeGeometry(0.72, 1.45, 4);
  const inst = new THREE.InstancedMesh(geo, M.concrete, 66);
  const rng = seeded(777), m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
  let idx = 0;
  for (const lineZ of [-112, -120, -150]) {
    for (let i = 0; i < 22; i++) {
      if (idx >= 66) break;
      const side = i < 11 ? -1 : 1, k = i % 11;
      const off = side * (7.5 + k * 1.7 + (lineZ === -150 ? 6 : 0));
      p.set(roadCenter(lineZ) + off + (rng() - 0.5) * 0.4, 0.72, lineZ + (rng() - 0.5) * 1.2);
      q.setFromEuler(new THREE.Euler(0, rng() * 1.5, (rng() - 0.5) * 0.12));
      s.setScalar(0.85 + rng() * 0.3);
      m.compose(p, q, s); inst.setMatrixAt(idx++, m);
    }
  }
  inst.count = idx; inst.instanceMatrix.needsUpdate = true; scene.add(inst);

  // steel hedgehogs
  for (const [ox, oz] of [[-8, 0], [8, 3], [-13, 9], [12, 11], [-10, -5]]) {
    const g = grp(scene, LAUNCH.x + ox, 0, LAUNCH.z + oz * 2 + 4);
    for (let k = 0; k < 3; k++) box(g, M.rustDark, 0, 0.7, 0, 0.14, 2.0, 0.14, k === 0 ? 0.7 : -0.7, k * 1.05, k === 2 ? 0.7 : 0);
  }

  // Russian forward trench line berm + sandbags
  const cx = roadCenter(RU_LINE_Z);
  for (const side of [-1, 1]) {
    const segX = cx + side * 19;
    box(scene, M.dirt, segX, 0.42, RU_LINE_Z - 1.4, 32, 0.85, 1.5, 0, 0.02, 0);
    box(scene, M.mud, segX, 0.05, RU_LINE_Z - 1.9, 33, 0.1, 2.6, 0, 0.02, 0);
    for (let k = 0; k < 4; k++) {
      sandbagWall(scene, cx + side * (7 + k * 8.5), RU_LINE_Z + 0.05, 4.4, 3, 0);
    }
  }
  // a few mortar craters and broken trees already handled in buildCraters
}

/* ------------------------------------------------------------------ rear base / launch pad */
function buildRearBase() {
  const lx = LAUNCH.x, lz = LAUNCH.z;
  // shelter / bunker
  {
    const g = grp(scene, lx - 10.5, 0, lz + 9.5);
    box(g, M.concreteDark, 0, 0.1, 0, 8.2, 0.2, 5.6);
    box(g, M.concrete, -3.9, 1.6, 0, 0.4, 3.2, 5.4); box(g, M.concrete, 3.9, 1.6, 0, 0.4, 3.2, 5.4);
    box(g, M.concrete, 0, 1.6, 2.6, 3.4, 3.2, 0.4); box(g, M.concrete, 3.05, 1.6, 2.6, 1.3, 3.2, 0.4);
    box(g, M.concreteDark, 0, 3.3, 0, 8.6, 0.35, 5.9); box(g, M.charred, 0.2, 1.55, -2.4, 6.8, 2.9, 0.2);
    box(g, M.charred, 1.2, 2.4, 0.4, 2.4, 0.16, 0.8); box(g, M.charred, 1.2, 1.0, 0.4, 2.4, 0.16, 0.8);
    // radio table + green crates
    box(g, M.wood, 1.2, 2.5, 1.0, 1.6, 0.1, 0.8); box(g, M.metalDark, 1.0, 2.75, 1.0, 0.5, 0.4, 0.35);
    box(g, M.olive, 2.6, 0.45, 1.6, 0.9, 0.6, 0.6); box(g, M.olive, 2.55, 1.0, 1.6, 0.7, 0.45, 0.5);
    box(g, M.khaki, -2.6, 0.4, 1.7, 0.8, 0.5, 0.65);
    // camo net over roof corner
    box(g, M.green2, 3.4, 3.7, -1.4, 2.8, 0.05, 3.0, 0.12, 0.2, 0.16);
  }
  // camo net canopy near launch point
  {
    const g = grp(scene, lx + 4.2, 0, lz + 2.6);
    for (const [px, pz] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) cyl(g, M.metalDark, px, 1.45, pz, 0.05, 0.06, 2.9, 5);
    const n1 = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 4.8), netMat); n1.rotation.x = -Math.PI / 2; n1.position.set(0, 2.82, 0); g.add(n1);
    box(g, M.green2, 0, 2.84, 0, 4.2, 0.03, 3.6, 0, 0.12, 0.04);
    box(g, M.wood, 0, 0.75, 0, 2.2, 0.08, 0.8);
    box(g, M.olive, -0.5, 0.45, 0, 0.7, 0.5, 0.5); box(g, M.metalDark, 0.4, 0.95, 0, 0.5, 0.3, 0.4);
    box(g, M.rust, 1.4, 0.35, 0.8, 0.5, 0.7, 0.5);
  }
  // sandbag perimeter facing the road / north
  sandbagWall(scene, lx + 4.5, lz + 6.2, 5.6, 3, 0.15);
  sandbagWall(scene, lx - 4.0, lz + 4.5, 3.6, 2, -0.4);
  // crates & barrels by launch
  for (const [ox, oz, s] of [[-3.4, 1.6, 0.8], [-4.2, 2.4, 0.6], [3.6, -1.6, 0.7]]) {
    box(scene, M.oliveDark, lx + ox, s * 0.45, lz + oz, s, s * 0.9, s, 0, ox * 0.3, 0);
  }
  cyl(scene, M.rustDark, lx - 2.6, 0.55, lz - 1.9, 0.34, 0.34, 0.9, 10);
  cyl(scene, M.oliveDark, lx - 3.4, 0.55, lz - 1.6, 0.34, 0.34, 0.9, 10);

  // launch mat
  const mat = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), lam(0x1d2420)); mat.rotation.x = -Math.PI / 2; mat.position.set(lx, 0.07, lz); scene.add(mat);
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.05, 1.14, 32), new THREE.MeshBasicMaterial({ color: 0xd8ff6e, transparent: true, opacity: 0.65, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.set(lx, 0.085, lz); scene.add(ring);
  for (const [cx, cz] of [[-1.25, -1.25], [1.25, -1.25], [-1.25, 1.25], [1.25, 1.25]]) box(scene, new THREE.MeshBasicMaterial({ color: 0xd8ff6e }), lx + cx, 0.09, lz + cz, 0.22, 0.02, 0.08);
  // signpost
  const sign = grp(scene, lx - 2.3, 0, lz + 2.2); sign.rotation.y = 0.25;
  cyl(sign, M.metal, 0, 0.9, 0, 0.04, 0.04, 1.8, 5); box(sign, M.yellow, 0, 1.65, 0, 0.9, 0.42, 0.05); box(sign, M.metalDark, 0, 1.65, -0.035, 0.72, 0.08, 0.02);
}

/* ------------------------------------------------------------------ static wrecks + permanent smoke */
function buildWrecksAndSmoke() {
  const lx = LAUNCH.x, lz = LAUNCH.z;
  const burning = (kind, x, z, ry, fire = true, scale = 1) => {
    const g = kind === 'car' ? makeWreckCar() : kind === 'truck' ? makeWreckTruck() : kind === 'bus' ? makeWreckBus() : makeWreckAPC();
    g.position.set(x, terrainHeight(x, z), z); g.rotation.y = ry; if (scale !== 1) g.scale.setScalar(scale); scene.add(g);
    if (fire) {
      addEmitter({ x, y: 1.0, z, type: 'fire', rate: 11, size: 0.95, spread: 0.85, rise: 1.7 });
      addEmitter({ x, y: 1.7, z, type: 'smoke', rate: 5.5, size: 1.15, spread: 0.7, rise: 2.1, life: 5 });
    }
    return g;
  };
  // rear / menu foreground wrecks
  burning('car', lx - 11.5, lz - 2, 0.6, true);
  burning('apc', lx + 10.5, lz - 8, -0.5, true);
  burning('bus', lx + 14.5, lz + 7, 0.18, true);
  burning('car', lx + 5.5, lz + 11.5, -0.3, false);
  // along the route
  burning('car', roadCenter(60) - 8.2, 60, 0.4, true);
  burning('truck', roadCenter(30) + 9.2, 30, -0.25, true);
  burning('car', roadCenter(6) - 7.6, 6, -0.5, false);
  burning('apc', roadCenter(-22) + 8.4, -22, 0.9, true);
  burning('truck', roadCenter(-50) - 9.5, -50, 1.3, true);
  burning('bus', roadCenter(-74) + 8.6, -74, 0.1, true);
  burning('car', roadCenter(-116) + 10.5, -116, 2.2, false);
  burning('truck', roadCenter(-182) - 16, -182, 0.4, true);
  burning('apc', roadCenter(-212) + 12, -212, -0.7, true);
  burning('bus', roadCenter(-238) + 5, -238, 0.5, true, 1.1);

  // distant smoke columns (atmosphere over the horizon)
  for (const [x, z, size, rate] of [
    [-70, -140, 2.0, 3.2], [46, -220, 2.4, 3.0], [-120, -200, 2.6, 2.6], [96, -160, 2.1, 2.8],
    [-35, -262, 3.0, 2.4], [130, -70, 2.2, 2.4], [-140, -90, 2.2, 2.4], [20, -285, 3.2, 2.4],
  ]) addEmitter({ x, y: 0.5, z, type: 'bigsmoke', rate, size, spread: 2.2, rise: 3.6 });
  // a couple of ambient fires in the distance
  for (const [x, z] of [[-70, -140], [96, -160], [46, -220]]) addEmitter({ x, y: 0.4, z, type: 'fire', rate: 5, size: 2.2, spread: 1.2, rise: 2.4 });
}

export function buildWorld() {
  buildTerrain();
  buildCraters();
  buildRuins();
  buildVegetation();
  buildPoles();
  buildObstacles();
  buildRearBase();
  buildWrecksAndSmoke();
}
