import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { WATER_LEVEL, ROADS, VILLAGE, LAKE, PADDOCK, RANGE, RADAR, QUARRY, HALF, POIS } from './config.js';
import {
  mulberry32, lerp, clamp, sstep, bilinear, heightAtGrid, forestMaskAt, terrainFeatures, smoothSamples, hash2,
} from './terrain.js';
import { CELL, N, GN } from './terrain.js';

function paint(geom, hex) {
  if (geom.index) geom = geom.toNonIndexed();
  const c = new THREE.Color(hex);
  const count = geom.attributes.position.count;
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  geom.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geom;
}

function makeSpruceGeometry() {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.3, 0.55, 5.5, 6); trunk.translate(0, 2.75, 0); parts.push(paint(trunk, '#5a4332'));
  const tiers = [[4.1, 6.6, 6.9, '#284431'], [3.35, 6.0, 10.2, '#2d4b35'], [2.45, 5.6, 13.1, '#34543b'], [1.45, 4.8, 15.9, '#3c5d40']];
  for (const [r, h, y, col] of tiers) {
    const c = new THREE.ConeGeometry(r, h, 7, 1, true);
    c.translate(0, y, 0);
    parts.push(paint(c, col));
  }
  return mergeGeometries(parts, false);
}
function makePineGeometry() {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.32, 0.6, 10, 6); trunk.translate(0, 5, 0); parts.push(paint(trunk, '#6b4b34'));
  const tiers = [[3.7, 5.2, 10.0, '#3c5a32'], [3.0, 5.0, 13.1, '#456438'], [2.1, 4.8, 16.0, '#4f6c3d'], [1.25, 3.8, 18.3, '#587441']];
  for (const [r, h, y, col] of tiers) {
    const c = new THREE.ConeGeometry(r, h, 7, 1, true);
    c.rotateY(y * 1.7);
    c.translate(Math.sin(y) * 0.25, y, Math.cos(y * 1.3) * 0.2);
    parts.push(paint(c, col));
  }
  return mergeGeometries(parts, false);
}
function makeBroadleafGeometry() {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.42, 0.72, 7, 6); trunk.translate(0, 3.5, 0); parts.push(paint(trunk, '#8a7a63'));
  const blobs = [
    [0, 9.0, 0, 4.3, 3.9, 4.1, '#45682f'],
    [2.7, 8.0, 1.0, 3.1, 2.8, 3.0, '#4f7335'],
    [-2.4, 8.2, -1.2, 3.2, 2.9, 3.2, '#3d5f2c'],
    [0.3, 11.7, -0.3, 2.8, 2.6, 2.7, '#587c3a'],
    [-0.6, 8.4, 2.4, 2.5, 2.4, 2.5, '#4b6f33'],
  ];
  for (const [x, y, z, rx, ry, rz, col] of blobs) {
    const g = new THREE.IcosahedronGeometry(1, 1);
    // слегка «взъерошим» вершины
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const k = 1 + 0.11 * Math.sin(pos.getX(i) * 5.1 + pos.getY(i) * 3.3 + x) + 0.08 * Math.cos(pos.getZ(i) * 4.2 + y);
      pos.setXYZ(i, pos.getX(i) * k * rx, pos.getY(i) * k * ry, pos.getZ(i) * k * rz);
    }
    g.computeVertexNormals();
    g.translate(x, y, z);
    parts.push(paint(g, col));
  }
  return mergeGeometries(parts, false);
}

function makeRockGeometry() {
  const g = new THREE.DodecahedronGeometry(1, 1);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const k = 1 + 0.24 * Math.sin(pos.getX(i) * 7.3 + pos.getY(i) * 5.1) + 0.16 * Math.cos(pos.getZ(i) * 6.4 + pos.getX(i) * 2.2);
    pos.setXYZ(i, pos.getX(i) * k, pos.getY(i) * 0.68 * k, pos.getZ(i) * k);
  }
  g.computeVertexNormals();
  return g;
}

export function buildVegetation(scene, H, forestGrid, heightAt, houses = []) {
  const cachedHouses = houses;
  const rng = mulberry32(20260470);
  const species = [
    { geo: makeSpruceGeometry(), buckets: [], cast: true },
    { geo: makePineGeometry(), buckets: [], cast: true },
    { geo: makeBroadleafGeometry(), buckets: [], cast: true },
  ];
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1.0, metalness: 0, flatShading: true });

  function addTree(x, z, kind, scale, tint, ry) {
    const y = heightAt(x, z) - 0.35;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry);
    const v = new THREE.Vector3(x, y, z);
    const s = new THREE.Vector3(scale, scale * (0.92 + tint * 0.16), scale);
    m.compose(v, q, s);
    species[kind].buckets.push({ m, r: 0.82 + tint * 0.24, g: 0.86 + tint * 0.2, b: 0.82 + tint * 0.16 });
  }

  function blockedByRoads(x, z, pad = 1.8) {
    const X = x / 1000, Z = z / 1000;
    for (const key in ROADS) {
      const r = ROADS[key];
      const minD = (r.width / 1000) * pad + 0.006;
      if (distToRoad(X, Z, r.pts) < minD) return true;
    }
    return false;
  }
  // лёгкая версия distToPolyline
  function distToRoad(x, z, pts) {
    let best = Infinity;
    for (let i = 0; i < pts.length - 1; i++) {
      const ax = pts[i][0], az = pts[i][1], bx = pts[i + 1][0], bz = pts[i + 1][1];
      const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1e-9;
      const t = clamp(((x - ax) * dx + (z - az) * dz) / l2, 0, 1);
      const d = Math.hypot(x - (ax + dx * t), z - (az + dz * t));
      if (d < best) best = d;
    }
    return best;
  }

  // Основные лесные массивы
  const TARGET = 7600;
  let placed = 0, tries = 0;
  while (placed < TARGET && tries < 120000) {
    tries++;
    const x = (rng() * 2 - 1) * 5880, z = (rng() * 2 - 1) * 5880;
    const fx = clamp((x + HALF) / CELL, 0, N - 1e-4), fz = clamp((z + HALF) / CELL, 0, N - 1e-4);
    const forest = bilinear(forestGrid, fx, fz);
    if (forest < 0.14 || rng() > forest * 1.35 + 0.08) continue;
    const h = heightAt(x, z);
    if (h < WATER_LEVEL + 2.5 || h > 770) continue;
    if (terrainFeatures(x, z)) continue;
    if (blockedByRoads(x, z)) continue;
    // поля без деревьев
    const X = x / 1000, Z = z / 1000;
    if (X > -5.4 && X < -0.8 && Z > 3.2 && Z < 6.2) continue;
    // крутые склоны
    const e = 20;
    const sl = Math.hypot(heightAt(x + e, z) - heightAt(x - e, z), heightAt(x, z + e) - heightAt(x, z - e)) / (2 * e);
    if (sl > 0.82) continue;
    // вид
    let kind;
    const r = rng();
    const alpine = sstep(300, 620, h);
    const northness = sstep(0.5, -3.2, Z);
    if (r < 0.34 + alpine * 0.22 + northness * 0.16) kind = 0;      // ель
    else if (r < 0.55 + alpine * 0.25 + northness * 0.2) kind = 1; // сосна
    else kind = 2;                                                  // берёза/дуб
    const scale = 0.78 + rng() * 0.62 + alpine * 0.12;
    addTree(x, z, kind, scale, rng(), rng() * Math.PI * 2);
    placed++;
  }

  // Дополнительные деревья у деревни, на берегу озера и у ферм
  function scatterExtra(cx, cz, rx, rz, count, seed, kinds, scaleMin = 0.75, scaleMax = 1.25) {
    const rr = mulberry32(seed);
    let done = 0, t = 0;
    while (done < count && t < count * 40) {
      t++;
      const a = rr() * Math.PI * 2, rad = Math.sqrt(rr());
      const x = cx + Math.cos(a) * rad * rx, z = cz + Math.sin(a) * rad * rz;
      const X = x / 1000, Z = z / 1000;
      if (heightAt(x, z) < WATER_LEVEL + 2.2) continue;
      if (Math.hypot((X - PADDOCK.x) / 0.19, (Z - PADDOCK.z) / 0.095) < 1.0) continue;
      if (Math.hypot((X - RANGE.x) / 0.95, (Z - RANGE.z) / 0.64) < 1.0) continue;
      if (Math.hypot(X - RADAR.x, Z - RADAR.z) < 0.12) continue;
      if (blockedByRoads(x, z, 2.2)) continue;
      // не сажаем вплотную к домам (приблизительно)
      if (cx === VILLAGE.x * 1000) {
        if (Math.abs(X - VILLAGE.x) < 0.018) continue;
        // проверим близость к хатам
        let near = false;
        for (const hs of cachedHouses) if (Math.hypot(hs.x * 1000 - x, hs.z * 1000 - z) < 17) { near = true; break; }
        if (near) continue;
      }
      const kind = kinds[Math.floor(rr() * kinds.length)];
      addTree(x, z, kind, lerp(scaleMin, scaleMax, rr()), rr(), rr() * Math.PI * 2);
      done++;
    }
  }
  scatterExtra(VILLAGE.x * 1000, VILLAGE.z * 1000, 330, 500, 46, 501, [2, 2, 2, 0, 1], 0.78, 1.25);
  scatterExtra(-1750, 950, 1450, 1150, 110, 502, [2, 2, 0, 1], 0.8, 1.35);
  scatterExtra(-3300, 5000, 750, 520, 24, 503, [2, 2, 0], 0.85, 1.3);
  scatterExtra(4700, 5600, 550, 430, 20, 504, [2, 0, 1], 0.85, 1.3);
  scatterExtra(1050, -1200, 1200, 800, 36, 505, [0, 1, 1], 0.8, 1.25);

  const group = new THREE.Group(); group.name = 'vegetation';
  for (const sp of species) {
    const count = sp.buckets.length;
    if (!count) continue;
    const mesh = new THREE.InstancedMesh(sp.geo, mat, count);
    sp.buckets.forEach((b, i) => {
      mesh.setMatrixAt(i, b.m);
      mesh.setColorAt(i, new THREE.Color(b.r, b.g, b.b));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.castShadow = true; mesh.receiveShadow = true;
    mesh.computeBoundingSphere();
    group.add(mesh);
  }
  scene.add(group);

  // --- Камни ---
  {
    const rockMat = new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0, flatShading: true, vertexColors: false });
    const rockGeo = makeRockGeometry();
    const rocks = [];
    const rr = mulberry32(31337);
    // у карьера
    for (let i = 0; i < 80; i++) {
      const a = rr() * Math.PI * 2, rad = 0.59 + rr() * 0.12;
      const x = (QUARRY.x + Math.cos(a) * rad) * 1000, z = (QUARRY.z + Math.sin(a) * rad) * 1000;
      rocks.push([x, heightAt(x, z) + 0.1, z, 1.4 + rr() * 4.5]);
    }
    // горные осыпи и берега
    let n = 0, guard = 0;
    while (n < 240 && guard < 3000) {
      guard++;
      const x = (rr() * 2 - 1) * 5600, z = (rr() * 2 - 1) * 5600;
      const h = heightAt(x, z);
      const X = x / 1000, Z = z / 1000;
      const e = 22;
      const sl = Math.hypot(heightAt(x + e, z) - heightAt(x - e, z), heightAt(x, z + e) - heightAt(x, z - e)) / (2 * e);
      const mont = h > 420 && sl > 0.35 && sl < 1.5;
      const shore = h > WATER_LEVEL - 1.5 && h < WATER_LEVEL + 3 && Math.hypot((X - LAKE.x) / LAKE.rx, (Z - LAKE.z) / LAKE.rz) < 1.3;
      if (!mont && !shore) continue;
      if (Math.abs(X - PADDOCK.x) < 1.8 && Math.abs(Z - PADDOCK.z) < 1.6) continue;
      rocks.push([x, h + 0.1, z, (mont ? 1.8 + rr() * 4.2 : 0.6 + rr() * 1.8)]);
      n++;
    }
    const mesh = new THREE.InstancedMesh(rockGeo, rockMat, rocks.length);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), v = new THREE.Vector3();
    const col = new THREE.Color();
    rocks.forEach((r, i) => {
      e.set(rr() * 0.6, rr() * 6.28, rr() * 0.6);
      q.setFromEuler(e);
      s.set(r[3], r[3] * (0.65 + rr() * 0.5), r[3] * (0.8 + rr() * 0.4));
      v.set(r[0], r[1], r[2]);
      m.compose(v, q, s);
      mesh.setMatrixAt(i, m);
      const g = 0.44 + rr() * 0.2;
      col.setRGB(g * 1.06, g * 1.0, g * 0.9);
      mesh.setColorAt(i, col);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.castShadow = true; mesh.receiveShadow = true;
    mesh.computeBoundingSphere();
    group.add(mesh);
  }

  return { group, count: placed };
}
