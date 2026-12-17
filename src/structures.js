import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  PADDOCK, RADAR, RANGE, VILLAGE, QUARRY, WIND_TURBINES, WATER_LEVEL, ROADS, RIVER_MAIN, LAKE,
  distToPolyline, poiCameraHeight,
} from './config.js';
import { mulberry32, clamp, lerp, hash2, sstep, smoothSamples } from './terrain.js';
import {
  makeConcreteTexture, makePadRoughnessNormal, makeStartLineTexture, makeTargetTexture,
  makeBannerTexture, makeWoodTexture, makeHelipadTexture,
} from './textures.js';

const _c = new THREE.Color();
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3();

function paint(geom, hex) {
  if (geom.index) geom = geom.toNonIndexed();
  _c.set(hex);
  const count = geom.attributes.position.count;
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) { arr[i * 3] = _c.r; arr[i * 3 + 1] = _c.g; arr[i * 3 + 2] = _c.b; }
  geom.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geom;
}
function box(list, w, h, d, x, y, z, hex, ry = 0, rx = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); if (ry) g.rotateY(ry);
  g.translate(x, y, z);
  list.push(paint(g, hex));
}
function cyl(list, rt, rb, h, seg, x, y, z, hex, { rx = 0, rz = 0, ry = 0, open = false, t0 = 0, tl = Math.PI * 2 } = {}) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg, 1, open, t0, tl);
  if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); if (ry) g.rotateY(ry);
  g.translate(x, y, z);
  list.push(paint(g, hex));
}
function cone(list, r, h, seg, x, y, z, hex, ry = 0) {
  const g = new THREE.ConeGeometry(r, h, seg);
  if (ry) g.rotateY(ry); g.translate(x, y, z);
  list.push(paint(g, hex));
}
function sphere(list, r, x, y, z, hex, ws = 10, hs = 7) {
  const g = new THREE.SphereGeometry(r, ws, hs);
  g.translate(x, y, z);
  list.push(paint(g, hex));
}
function gableGeometry(w, d, h, hex) {
  const hw = w / 2, hd = d / 2;
  const A = [-hw, 0, hd], B = [hw, 0, hd], C = [hw, h, 0], D = [-hw, h, 0];
  const E = [hw, 0, -hd], F = [-hw, 0, -hd], G = [-hw, h, 0], H = [hw, h, 0];
  const tris = [
    A, B, C, A, C, D,      // скат +z
    E, F, G, E, G, H,      // скат -z
    B, E, H,               // торец +x
    F, A, D,               // торец -x
  ];
  const pos = new Float32Array(tris.length * 3);
  const uv = new Float32Array(tris.length * 2);
  tris.forEach((p, i) => { pos[i * 3] = p[0]; pos[i * 3 + 1] = p[1]; pos[i * 3 + 2] = p[2]; });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return paint(g, hex);
}
function rampGeometry(w, h, d) {
  const hw = w / 2, hd = d / 2;
  const A = [-hw, 0, -hd], B = [hw, 0, -hd], C = [hw, 0, hd], D = [-hw, 0, hd];
  const E = [-hw, h, hd], F = [hw, h, hd];
  const tris = [
    A, B, F, A, F, E,   // наклонная плоскость
    D, E, F, D, F, C,   // задняя стенка
    A, E, D,            // левый борт
    B, C, F,            // правый борт
    A, D, C, A, C, B,   // низ
  ];
  const pos = new Float32Array(tris.length * 9);
  const uv = new Float32Array(tris.length * 6);
  tris.forEach((p, i) => pos.set(p, i * 3));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}

function finalize(geoms, material, { cast = true, receive = true } = {}) {
  if (!geoms.length) return null;
  const merged = mergeGeometries(geoms, false);
  merged.computeBoundingSphere();
  const mesh = new THREE.Mesh(merged, material);
  mesh.castShadow = cast; mesh.receiveShadow = receive;
  return mesh;
}

// ---------------------------------------------------------------------------
// Деревня
// ---------------------------------------------------------------------------
const WALL_COLORS = ['#d8cfbc', '#cbb99f', '#b7a78f', '#d8c6a4', '#aeb3a5', '#c9a98a', '#e0d5c2', '#a4917c', '#d2c4b2', '#c2b193'];
const ROOF_COLORS = ['#7a4033', '#6b4438', '#515b5d', '#4b5d52', '#7b4b36', '#5f4136', '#784638', '#5b5650'];

function addHouse(all, wins, x, y, z, ry, p) {
  const local = [], lw = [];
  const { w, d, wallH, roofH, wall, roof } = p;
  box(local, w + 0.8, 0.45, d + 0.8, 0, 0.22, 0, '#716c62');
  // дворовая площадка
  box(local, w + 9, 0.1, d + 11, 0, 0.04, 0, p.yard || '#706149');
  box(local, w, wallH, d, 0, 0.45 + wallH / 2, 0, wall);
  const pr = gableGeometry(w + 1.1, d + 1.5, roofH, roof);
  pr.translate(0, 0.45 + wallH, 0);
  local.push(pr);
  // цоколь и дымоход
  box(local, 0.85, 2.5, 0.85, w * 0.24, 0.45 + wallH + roofH * 0.55, d * 0.14, '#896856');
  // дверь и крыльцо
  box(local, 1.35, 2.25, 0.16, 0, 0.45 + 1.14, d / 2 + 0.03, '#463225');
  box(local, 2.6, 0.28, 1.5, 0, 0.45 + 2.45, d / 2 + 0.7, roof);
  box(local, 0.18, 2.4, 0.18, -1.1, 0.45 + 1.25, d / 2 + 1.3, '#8b7a64');
  box(local, 0.18, 2.4, 0.18, 1.1, 0.45 + 1.25, d / 2 + 1.3, '#8b7a64');

  const floors = wallH > 5.2 ? 2 : 1;
  const winW = 1.12, winH = 1.5;
  function addWin(geom) { lw.push(geom); }
  for (let f = 0; f < floors; f++) {
    const wy = 0.45 + (f === 0 ? 1.85 : 1.95) + f * 2.85;
    // фасад и тыл
    const nx = Math.max(1, Math.floor(w / 4.0));
    for (let i = 0; i < nx; i++) {
      const wx = lerp(-w / 2 + 2.1, w / 2 - 2.1, nx === 1 ? 0.5 : i / (nx - 1));
      if (!(f === 0 && Math.abs(wx) < 1.7)) {
        let g = new THREE.PlaneGeometry(winW, winH); g.translate(wx, wy, d / 2 + 0.04); addWin(g);
        g = new THREE.PlaneGeometry(winW, winH); g.rotateY(Math.PI); g.translate(wx, wy, -d / 2 - 0.04); addWin(g);
      } else {
        let g = new THREE.PlaneGeometry(winW, winH); g.translate(w / 2 - 1.9, wy, d / 2 + 0.04); addWin(g);
        g = new THREE.PlaneGeometry(winW, winH); g.rotateY(Math.PI); g.translate(0, wy, -d / 2 - 0.04); addWin(g);
      }
      // подоконники / наличники
      box(local, winW + 0.34, 0.16, 0.16, wx, wy - winH / 2 - 0.06, d / 2 + 0.08, '#efe9db');
      box(local, winW + 0.34, 0.16, 0.16, wx, wy - winH / 2 - 0.06, -d / 2 - 0.08, '#efe9db');
    }
    if (f === 0) {
      let g = new THREE.PlaneGeometry(winW, winH); g.translate(w / 2 - 3.4, wy, d / 2 + 0.04); addWin(g);
    }
    // боковые окна
    const nz = Math.max(1, Math.floor(d / 4.2));
    for (let i = 0; i < nz; i++) {
      const wz = lerp(-d / 2 + 1.9, d / 2 - 1.9, nz === 1 ? 0.5 : i / (nz - 1));
      let g = new THREE.PlaneGeometry(winW, winH); g.rotateY(Math.PI / 2); g.translate(w / 2 + 0.04, wy, wz); addWin(g);
      g = new THREE.PlaneGeometry(winW, winH); g.rotateY(-Math.PI / 2); g.translate(-w / 2 - 0.04, wy, wz); addWin(g);
    }
  }
  for (const g of local) { g.rotateY(ry); g.translate(x, y, z); all.push(g); }
  for (const g of lw) { g.rotateY(ry); g.translate(x, y, z); wins.push(g); }
}

function addChapel(all, wins, x, y, z, ry) {
  const local = [], lw = [];
  // неф
  box(local, 15.5, 0.5, 10, 0, 0.25, 0, '#7c786e');
  box(local, 15, 7.5, 9.5, 0, 0.5 + 3.75, 0, '#e4dccb');
  let pr = gableGeometry(15.8, 10.6, 4.3, '#48604f'); pr.translate(0, 8.0, 0); local.push(pr);
  // апсида
  cyl(local, 4.4, 4.4, 7.4, 12, 8.2, 4.2, 0, '#ddd5c3');
  const ap = new THREE.ConeGeometry(4.9, 2.8, 12); ap.translate(8.2, 9.5, 0); local.push(paint(ap, '#48604f'));
  // колокольня
  box(local, 5.2, 0.5, 5.2, -8.6, 0.25, 0, '#7c786e');
  box(local, 4.8, 17, 4.8, -8.6, 0.5 + 8.5, 0, '#e6dfcf');
  box(local, 5.6, 0.6, 5.6, -8.6, 18, 0, '#d4cbbb');
  box(local, 5.2, 1.0, 5.2, -8.6, 18.7, 0, '#48604f');
  // звонница (тёмные проёмы)
  for (const side of [1, -1]) {
    let g = new THREE.PlaneGeometry(1.8, 2.6); if (side < 0) g.rotateY(Math.PI); g.translate(-8.6, 16.2, side * 2.43); lw.push(g);
    g = new THREE.PlaneGeometry(1.8, 2.6); g.rotateY(side * Math.PI / 2); g.translate(-8.6 + side * 2.43, 16.2, 0); lw.push(g);
  }
  const spire = new THREE.ConeGeometry(3.6, 10.5, 8); spire.translate(-8.6, 19.2 + 5.25, 0); local.push(paint(spire, '#3f5849'));
  cyl(local, 0.16, 0.16, 3.2, 6, -8.6, 31.5, 0, '#c9a13b');
  sphere(local, 0.55, -8.6, 30.2, 0, '#d8b04a', 8, 6);
  box(local, 1.6, 0.25, 0.25, -8.9, 32.4, 0, '#d8b04a');
  // окна нефа
  for (let i = -2; i <= 2; i++) {
    const wx = -3.2 + i * 2.9;
    let g = new THREE.PlaneGeometry(1.25, 3.3); g.translate(wx, 4.7, 4.79); lw.push(g);
    g = new THREE.PlaneGeometry(1.25, 3.3); g.rotateY(Math.PI); g.translate(wx, 4.7, -4.79); lw.push(g);
  }
  // дверь
  box(local, 2.2, 3.4, 0.2, -8.6, 2.2, 2.43, '#3f2c1f');
  let g = new THREE.PlaneGeometry(1.4, 1.4); g.translate(-8.6, 9.5, 2.43); lw.push(g);
  for (const gg of local) { gg.rotateY(ry); gg.translate(x, y, z); all.push(gg); }
  for (const gg of lw) { gg.rotateY(ry); gg.translate(x, y, z); wins.push(gg); }
}

function layoutVillageHouses() {
  const rnd = mulberry32(4701);
  const houses = [];
  const hw = ROADS.highway.pts;
  let tries = 0;
  while (houses.length < 27 && tries < 5000) {
    tries++;
    const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd());
    const x = VILLAGE.x + Math.cos(a) * r * 0.235;
    const z = VILLAGE.z + Math.sin(a) * r * 0.395;
    if (Math.abs(x - VILLAGE.x) < 0.028) continue;
    if (distToPolyline(x, z, hw) < 0.030) continue;
    if (distToPolyline(x, z, ROADS.lakeRoad.pts) < 0.022) continue;
    if (distToPolyline(x, z, ROADS.quarryRoad.pts) < 0.022) continue;
    // часовня
    if (Math.hypot(x - (-1.03), z - 3.3) < 0.034) continue;
    // не ставим на берег реки
    if (x > -0.63 && z < 3.2) continue;
    const w = 9.5 + rnd() * 5.5, d = 7.8 + rnd() * 2.6;
    let ok = true;
    for (const h of houses) {
      const minDist = (h.w + w) * 0.5 * 0.72 + 0.014;
      if (Math.abs(h.x - x) < minDist && Math.abs(h.z - z) < (h.d + d) * 0.5 * 0.72 + 0.012) { ok = false; break; }
      if (Math.hypot(h.x - x, h.z - z) < 0.029) { ok = false; break; }
    }
    if (!ok) continue;
    const side = x > (VILLAGE.x + 0.0) ? 1 : -1;
    const bi = Math.floor(rnd() * WALL_COLORS.length), ri = Math.floor(rnd() * ROOF_COLORS.length);
    houses.push({
      x, z, w, d, ry: (side > 0 ? -Math.PI / 2 : Math.PI / 2) + (rnd() - 0.5) * 0.2,
      wallH: rnd() < 0.42 ? 6.2 : 4.2, roofH: 2.9 + rnd() * 1.2,
      wall: WALL_COLORS[bi], roof: ROOF_COLORS[ri],
      yard: rnd() < 0.5 ? '#6c6347' : '#75654c',
    });
  }
  return houses;
}

export function getVillageHouses() { return layoutVillageHouses(); }

// ---------------------------------------------------------------------------
// Основная сборка
// ---------------------------------------------------------------------------
export function buildStructures(scene, heightAt) {
  const all = [];     // статичная геометрия (vertex colors)
  const wins = [];    // окна (объединённая геометрия, отдельный материал)
  const extraGroups = [];
  const animated = { rotors: [], radarDish: null, beacon: null };

  const yVil = heightAt(VILLAGE.x * 1000, VILLAGE.z * 1000);

  // --- Деревня ---
  const houses = layoutVillageHouses();
  for (const h of houses) addHouse(all, wins, h.x * 1000, yVil, h.z * 1000, h.ry, h);
  addChapel(all, wins, -1.03 * 1000, yVil, 3.3 * 1000, Math.PI / 2);
  // колодец и навес у дороги
  {
    const wx = -0.99 * 1000, wz = 2.79 * 1000;
    cyl(all, 1.5, 1.6, 1.2, 10, wx, yVil + 0.6, wz, '#8b877d');
    cyl(all, 0.12, 0.12, 3.2, 5, wx - 1.3, yVil + 1.7, wz, '#5a4632');
    cyl(all, 0.12, 0.12, 3.2, 5, wx + 1.3, yVil + 1.7, wz, '#5a4632');
    box(all, 3.4, 0.2, 2.2, wx, yVil + 3.35, wz, '#6a4d37', 0, 0.12, 0);
  }

  // --- Паддок ---
  const P = PADDOCK;
  const px = P.x * 1000, pz = P.z * 1000, py = P.y;
  // Бетонная плита
  const padMat = new THREE.MeshStandardMaterial({
    map: makeConcreteTexture(), normalMap: makePadRoughnessNormal(), normalScale: new THREE.Vector2(0.35, 0.35),
    roughness: 0.9, metalness: 0.02,
  });
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(P.hx * 2000, P.hz * 2000), padMat);
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(px, py + 0.11, pz);
  pad.receiveShadow = true;
  scene.add(pad);

  // Гелипэд
  const heliMat = new THREE.MeshStandardMaterial({ map: makeHelipadTexture(), transparent: true, roughness: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const heli = new THREE.Mesh(new THREE.PlaneGeometry(44, 44), heliMat);
  heli.rotation.x = -Math.PI / 2;
  heli.position.set(3.245 * 1000, py + 0.145, pz - 0.005 * 1000);
  scene.add(heli);

  // Ангары
  const hangarY = py + 0.12;
  const hangarXs = [2.79, 2.92, 3.05];
  for (const hx of hangarXs) {
    const R = 23, L = 56, base = 4.6;
    const cz = 3.062 * 1000;
    const x = hx * 1000;
    // боковые стены
    box(all, 1.0, base, L, x - R + 0.5, hangarY + base / 2, cz, '#7e8983');
    box(all, 1.0, base, L, x + R - 0.5, hangarY + base / 2, cz, '#7e8983');
    // арочная оболочка
    const shell = new THREE.CylinderGeometry(R, R, L, 22, 1, true, -Math.PI / 2, Math.PI);
    shell.rotateX(-Math.PI / 2);
    shell.translate(x, hangarY + base, cz);
    all.push(paint(shell, '#98a29a'));
    // задняя стенка и тёмный проём
    const back = new THREE.CircleGeometry(R, 22, 0, Math.PI);
    back.translate(x, hangarY + base, cz - L / 2 + 0.3);
    all.push(paint(back, '#5f6a65'));
    box(all, R * 2 - 3, R * 0.84, 1.0, x, hangarY + base + R * 0.4, cz - L / 2 + 1.2, '#14191b');
    // тёмный пол внутри
    box(all, R * 2 - 2, 0.14, L - 2, x, hangarY + 0.09, cz, '#2e3335');
    // рама портала
    box(all, 1.2, base + 1.0, 1.4, x - R - 0.1, hangarY + (base + 1.0) / 2, cz + L / 2, '#d1a23c');
    box(all, 1.2, base + 1.0, 1.4, x + R + 0.1, hangarY + (base + 1.0) / 2, cz + L / 2, '#d1a23c');
    // поперечные рёбра
    for (let k = -2; k <= 2; k++) {
      const rib = new THREE.TorusGeometry(R + 0.12, 0.3, 4, 18, Math.PI);
      rib.translate(x, hangarY + base, cz + k * 11.5); // плоскость арки — XY, ось ангара — Z
      all.push(paint(rib, '#7c8781'));
    }
    // номер ангара
    box(all, 6, 1.6, 0.16, x, hangarY + base + R + 0.5, cz + L / 2 - 0.5, '#d1a23c');
  }

  // Диспетчерская башня
  {
    const tx = 3.075 * 1000, tz = 3.176 * 1000;
    box(all, 12, 0.5, 12, tx, py + 0.35, tz, '#8d8a82');
    box(all, 8, 19, 8, tx, py + 9.8, tz, '#c8c5bb');
    box(all, 9, 0.6, 9, tx, py + 19.5, tz, '#8f8d86');
    box(all, 12.5, 4.6, 12.5, tx, py + 22.1, tz, '#2a3d47');
    // рамы остекления
    for (const s of [-1, 1]) {
      box(all, 12.9, 0.35, 0.35, tx, py + 22.1, tz + s * 6.25, '#d6d3c8');
      box(all, 0.35, 0.35, 12.9, tx + s * 6.25, py + 22.1, tz, '#d6d3c8');
      for (let k = -2; k <= 2; k++) {
        box(all, 0.22, 4.7, 0.4, tx + k * 3.05, py + 22.1, tz + s * 6.28, '#d6d3c8');
        box(all, 0.4, 4.7, 0.22, tx + s * 6.28, py + 22.1, tz + k * 3.05, '#d6d3c8');
      }
    }
    box(all, 14.5, 0.8, 14.5, tx, py + 24.8, tz, '#4b5453');
    box(all, 3.4, 2.0, 3.4, tx - 2, py + 26.2, tz, '#b8bcc0');
    cyl(all, 0.18, 0.24, 9, 6, tx + 2.6, py + 29.5, tz, '#d5d6d6');
    cyl(all, 0.1, 0.1, 5, 5, tx - 2, py + 29.5, tz, '#d5d6d6');
    // окна башни
    for (let f = 0; f < 3; f++) for (const s of [-1, 1]) {
      let g = new THREE.PlaneGeometry(1.4, 1.7); g.rotateY(s > 0 ? Math.PI / 2 : -Math.PI / 2); g.translate(tx + s * 4.03, py + 5 + f * 5.0, tz); wins.push(g);
      g = new THREE.PlaneGeometry(1.4, 1.7); if (s < 0) g.rotateY(Math.PI); g.translate(tx, py + 5 + f * 5.0, tz + s * 4.03); wins.push(g);
    }
  }

  // Мастерская и склады у южного края паддока
  {
    const bx = 2.80 * 1000, bz = 3.178 * 1000, bw = 44, bd = 13, bh = 7;
    box(all, bw + 1, 0.5, bd + 1, bx, py + 0.35, bz, '#87857f');
    box(all, bw, bh, bd, bx, py + 0.5 + bh / 2, bz, '#b7b3a6');
    const r = gableGeometry(bw + 1.2, bd + 1.4, 2.6, '#5d6466'); r.translate(bx, py + 0.5 + bh, bz); all.push(r);
    // ворота
    for (let k = -1; k <= 1; k++) box(all, 8.5, 5.2, 0.22, bx + k * 12.5, py + 3.1, bz - bd / 2 - 0.05, '#39464c');
    for (let k = -1; k <= 1; k++) {
      let g = new THREE.PlaneGeometry(8.0, 4.7); g.rotateY(Math.PI); g.translate(bx + k * 12.5, py + 3.1, bz - bd / 2 - 0.18); wins.push(g);
    }
    // цистерны
    for (let k = 0; k < 2; k++) {
      cyl(all, 4.6, 4.6, 11, 14, 3.035 * 1000, py + 5.6, (3.168 + k * 0.022) * 1000, '#d4d1c5');
      sphere(all, 4.6, 3.035 * 1000, py + 11.1, (3.168 + k * 0.022) * 1000, '#d4d1c5', 14, 6);
    }
    // мелкий склад
    box(all, 16, 5, 10, 2.99 * 1000, py + 2.6, 3.178 * 1000, '#8e9891');
    box(all, 16.8, 0.5, 10.8, 2.99 * 1000, py + 5.3, 3.178 * 1000, '#596361');
  }

  // Бетонные блоки и ограждение паддока
  {
    const blocks = [[2.78, 3.045, 0.2], [2.86, 3.045, 0.1], [2.98, 3.045, -0.1], [3.06, 3.045, -0.2], [2.76, 3.13, 1.57], [2.765, 3.175, 1.57], [3.075, 3.14, 1.57], [2.84, 3.195, 0.02], [2.9, 3.195, 0], [2.96, 3.195, 0]];
    for (const [bx, bz, ry] of blocks) {
      box(all, 3.4, 1.1, 0.9, bx * 1000, py + 0.66, bz * 1000, '#aeaca5', ry);
      box(all, 3.42, 0.18, 0.92, bx * 1000, py + 1.18, bz * 1000, '#d8a538', ry);
    }
    // мачты освещения вокруг кольца
    const lamps = [[2.15, 2.24], [3.3, 2.22], [4.2, 2.82], [4.26, 3.98], [3.72, 4.82], [2.45, 4.8], [1.68, 4.02], [1.66, 2.96]];
    for (const [lx, lz] of lamps) {
      const gy = heightAt(lx * 1000, lz * 1000);
      cyl(all, 0.22, 0.34, 21, 6, lx * 1000, gy + 10.5, lz * 1000, '#8c9293');
      box(all, 2.6, 0.55, 1.2, lx * 1000, gy + 21.1, lz * 1000, '#404649', 0.6);
      box(all, 2.2, 0.16, 0.9, lx * 1000, gy + 20.8, lz * 1000, '#f4e4b2', 0.6);
    }
    // П-образная рама старта
    const sx = 1.89 * 1000, sz = 3.06 * 1000, sy = heightAt(sx, sz);
    box(all, 0.7, 8.6, 0.7, sx - 8.6, sy + 4.3, sz, '#2e3538');
    box(all, 0.7, 8.6, 0.7, sx + 8.6, sy + 4.3, sz, '#2e3538');
    box(all, 19.2, 1.3, 0.8, sx, sy + 9.0, sz, '#252b2d');
    box(all, 2.2, 0.5, 0.5, sx - 8.6, sy + 0.3, sz, '#d9a637');
    box(all, 2.2, 0.5, 0.5, sx + 8.6, sy + 0.3, sz, '#d9a637');
    for (let k = 0; k < 3; k++) {
      box(all, 0.7, 0.7, 0.9, sx - 1.2 + k * 1.2, sy + 9.0, sz + 0.55, k === 1 ? '#d94b36' : '#3f4a3e');
    }
    const banMat = new THREE.MeshStandardMaterial({ map: makeBannerTexture('ПОЛИГОН 470 · СТАРТ'), roughness: 0.7 });
    const ban = new THREE.Mesh(new THREE.PlaneGeometry(15.6, 1.5), banMat);
    ban.position.set(sx, sy + 7.6, sz + 0.46);
    scene.add(ban);
    const banBack = new THREE.Mesh(new THREE.PlaneGeometry(15.6, 1.5), banMat.clone());
    banBack.material.map = makeBannerTexture('ИСПЫТАНИЯ · 470');
    banBack.rotation.y = Math.PI; banBack.position.set(sx, sy + 7.6, sz - 0.46);
    scene.add(banBack);

    // Стартовая линия
    const slMat = new THREE.MeshStandardMaterial({ map: makeStartLineTexture(), roughness: 0.85, polygonOffset: true, polygonOffsetFactor: -3 });
    const sl = new THREE.Mesh(new THREE.PlaneGeometry(15, 2.2), slMat);
    sl.rotation.x = -Math.PI / 2;
    const slY = heightAt(sx, sz) + 0.68;
    sl.position.set(sx, slY, sz + 2);
    sl.receiveShadow = true;
    scene.add(sl);
  }

  // Трамплины внедорожной петли
  {
    const ramps = [[2.09, 4.4, 7.5, 2.2, 14, 0.2, '#7b6a54'], [3.03, 4.54, 8, 2.6, 15, -0.05, '#6f6454'], [3.79, 4.27, 7, 2.0, 13, 2.7, '#7b6a54']];
    for (const [rx, rz, rw, rh, rd, ry, col] of ramps) {
      const g = rampGeometry(rw, rh, rd);
      g.rotateY(ry);
      g.translate(rx * 1000, heightAt(rx * 1000, rz * 1000) - 0.15, rz * 1000);
      all.push(paint(g, col));
      // бетонные кромки
      box(all, rw + 0.3, 0.25, 0.5, rx * 1000, heightAt(rx * 1000, rz * 1000) + rh - 0.4, rz * 1000, '#c5b88c', ry);
    }
    // Брод: перила и указатель
    const by = heightAt(2.86 * 1000, 3.72 * 1000);
    for (const s of [-1, 1]) {
      box(all, 0.22, 1.1, 0.22, 2.86 * 1000 + s * 4.6, by + 0.5, 3.72 * 1000 - 14, '#d8d8d2');
      box(all, 0.22, 1.1, 0.22, 2.86 * 1000 + s * 4.6, by + 0.5, 3.72 * 1000 + 14, '#d8d8d2');
      box(all, 0.14, 0.14, 28.4, 2.86 * 1000 + s * 4.6, by + 0.95, 3.72 * 1000, '#d8a538');
    }
  }

  // --- Северный стрелковый сектор ---
  const R = RANGE;
  const ry0 = heightAt(R.x * 1000, R.z * 1000);
  {
    // линия огня
    box(all, 150, 0.35, 16, R.x * 1000, ry0 + 0.1, -665, '#8a8983');
    box(all, 154, 0.25, 1.2, R.x * 1000, ry0 + 0.35, -735, '#d2a13b');
    // навес над линией огня
    for (let k = -3; k <= 3; k++) {
      box(all, 0.35, 3.4, 0.35, R.x * 1000 + k * 16, ry0 + 1.9, -742, '#4e5a58');
    }
    box(all, 108, 0.28, 9, R.x * 1000, ry0 + 3.75, -700, '#5c6864', 0, 0.04, 0);
    // укрытия / блиндажи
    for (const bx of [0.62, 1.05, 1.48]) {
      const gy = heightAt(bx * 1000, -545);
      box(all, 11, 3.3, 6, bx * 1000, gy + 1.65, -545, '#8f8c82');
      box(all, 12, 0.65, 7, bx * 1000, gy + 3.55, -545, '#736f65');
      box(all, 4.2, 2.5, 0.3, bx * 1000, gy + 1.3, -545 + 3.02, '#1a1e20');
    }
    // вышка наблюдения
    {
      const tx = 0.38 * 1000, tz = -560, ty = heightAt(tx, tz);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        box(all, 0.28, 12, 0.28, tx + sx * 2.2, ty + 6, tz + sz * 2.2, '#5a5145', 0, 0, sx * 0.035);
      }
      for (const hy of [3.6, 7.2, 11.2]) {
        box(all, 4.8, 0.18, 0.18, tx, ty + hy, tz + 2.25, '#5a5145');
        box(all, 4.8, 0.18, 0.18, tx, ty + hy, tz - 2.25, '#5a5145');
        box(all, 0.18, 0.18, 4.8, tx + 2.25, ty + hy, tz, '#5a5145');
        box(all, 0.18, 0.18, 4.8, tx - 2.25, ty + hy, tz, '#5a5145');
      }
      box(all, 5.6, 0.3, 5.6, tx, ty + 12.2, tz, '#6e6555');
      box(all, 4.4, 0.25, 4.4, tx, ty + 14.3, tz, '#4a443a');
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(all, 0.16, 2.2, 0.16, tx + sx * 2.1, ty + 13.2, tz + sz * 2.1, '#5a5145');
      for (const s of [-1, 1]) {
        box(all, 4.5, 1.1, 0.14, tx, ty + 13.15, tz + s * 2.15, '#75705f');
        box(all, 0.14, 1.1, 4.5, tx + s * 2.15, ty + 13.15, tz, '#75705f');
      }
      const roof = new THREE.ConeGeometry(4.6, 1.7, 4); roof.rotateY(Math.PI / 4); roof.translate(tx, ty + 15.3, tz); all.push(paint(roof, '#4d5a4b'));
    }
    // флаги оцепления
    for (const [fx, fz] of [[0.24, -0.9], [0.22, -1.5], [1.86, -0.86], [1.9, -1.62], [0.25, -1.9], [1.88, -1.92]]) {
      const gy = heightAt(fx * 1000, fz * 1000);
      cyl(all, 0.08, 0.1, 7.5, 5, fx * 1000, gy + 3.75, fz * 1000, '#d7d4c9');
      const flag = new THREE.PlaneGeometry(1.9, 1.1);
      flag.translate(0.95, 0, 0);
      flag.rotateY(0.2);
      flag.translate(fx * 1000, gy + 6.8, fz * 1000);
      all.push(paint(flag, '#c93b2c'));
    }
    // мишени
    const targetTex = makeTargetTexture();
    const targetMat = new THREE.MeshStandardMaterial({ map: targetTex, roughness: 0.8, side: THREE.DoubleSide });
    const targetPos = [];
    const rowsZ = [-985, -1145, -1305, -1470, -1640];
    const colsX = [0.58, 1.05, 1.52];
    const rnd = mulberry32(818);
    for (let r = 0; r < rowsZ.length; r++) {
      for (let c = 0; c < colsX.length; c++) {
        const x = colsX[c] * 1000 + (rnd() - 0.5) * 70 + (r % 2 ? 0 : 0);
        const z = rowsZ[r] + (rnd() - 0.5) * 25;
        const size = 2.3 + rnd() * 0.8 + r * 0.1;
        const gy = heightAt(x, z);
        targetPos.push({ x, y: gy, z, size, yaw: (rnd() - 0.5) * 0.14 });
        // бетонное основание
        box(all, 5.2, 0.45, 4.2, x, gy + 0.14, z - 0.2, '#817d72');
        // рама
        box(all, 0.22, size * 1.15 + 1.0, 0.22, x - size * 0.38, gy + (size * 1.15 + 1.0) / 2, z - 0.06, '#5c4a37');
        box(all, 0.22, size * 1.15 + 1.0, 0.22, x + size * 0.38, gy + (size * 1.15 + 1.0) / 2, z - 0.06, '#5c4a37');
        box(all, size * 1.2, 0.2, 0.24, x, gy + size * 1.24, z - 0.06, '#5c4a37');
      }
    }
    const tMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1.15), targetMat, targetPos.length);
    tMesh.castShadow = true; tMesh.receiveShadow = true;
    targetPos.forEach((t, i) => {
      _v.set(t.x, t.y + 0.75 + t.size * 0.72, t.z + 0.14);
      _q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), t.yaw);
      _s.set(t.size, t.size, 1);
      _m.compose(_v, _q, _s);
      tMesh.setMatrixAt(i, _m);
    });
    tMesh.instanceMatrix.needsUpdate = true;
    scene.add(tMesh);
  }

  // --- Радарный комплекс ---
  {
    const rx = RADAR.x * 1000, rz = RADAR.z * 1000, ry = RADAR.y;
    // бетонная площадка
    box(all, 100, 0.7, 82, rx, ry + 0.15, rz, '#858783');
    // здание узла
    box(all, 26, 7.5, 14, rx - 18, ry + 4.35, rz + 23, '#b9b5a8');
    box(all, 27, 0.6, 15, rx - 18, ry + 8.4, rz + 23, '#59615f');
    for (let k = -2; k <= 2; k++) {
      let g = new THREE.PlaneGeometry(2.0, 1.7); g.translate(rx - 18 + k * 4.4, ry + 5.0, rz + 23 + 7.03); wins.push(g);
    }
    // дизельная подстанция
    box(all, 12, 4.2, 8, rx + 27, ry + 2.7, rz + 22, '#8f9893');
    box(all, 13, 0.4, 9, rx + 27, ry + 5.0, rz + 22, '#56605d');
    // опоры купола
    cyl(all, 12.5, 15, 10, 16, rx + 2, ry + 5.6, rz - 8, '#b3b1a8');
    // геодезический купол
    const radomeMat = new THREE.MeshStandardMaterial({ color: '#dfe1dd', roughness: 0.5, metalness: 0.08, flatShading: true });
    const domeGeo = new THREE.IcosahedronGeometry(15.6, 2);
    const dome = new THREE.Mesh(domeGeo, radomeMat);
    dome.position.set(rx + 2, ry + 62.2 - 15.6 + 15.6, rz - 8); // центр купола
    dome.position.y = ry + 10.6 + 13.8;
    dome.castShadow = true; dome.receiveShadow = true;
    scene.add(dome);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(domeGeo, 1), new THREE.LineBasicMaterial({ color: 0x6c767b, transparent: true, opacity: 0.38 }));
    edges.position.copy(dome.position);
    scene.add(edges);
    // антенная башня с вращающейся параболой
    const ax = rx + 30, az = rz - 14;
    box(all, 9, 0.5, 9, ax, ry + 0.5, az, '#83837e');
    cyl(all, 2.5, 4.6, 23, 8, ax, ry + 12, az, '#c7c7c0');
    box(all, 8, 0.7, 8, ax, ry + 23.7, az, '#6e7577');
    // мачты связи
    for (const [mx, mz, mh] of [[rx - 6, rz - 28, 34], [rx + 44, rz + 8, 26], [rx - 40, rz + 2, 22]]) {
      cyl(all, 0.25, 0.55, mh, 6, mx, ry + mh / 2, mz, '#d3d2cb');
      for (let k = 0; k < 4; k++) {
        const yy = ry + mh - 1.5 - k * 3.0;
        box(all, 3.2, 0.16, 0.16, mx, yy, mz, '#c5c4bd');
        box(all, 0.16, 0.16, 3.2, mx, yy, mz, '#c5c4bd');
      }
      sphere(all, 0.35, mx, ry + mh + 0.2, mz, '#e04a35', 6, 4);
    }
    // вращающаяся антенна
    const dishGroup = new THREE.Group();
    dishGroup.position.set(ax, ry + 24.3, az);
    const ped = new THREE.Mesh(paint(new THREE.BoxGeometry(3.4, 2.6, 3.4).toNonIndexed(), '#7d8689'), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.3 }));
    ped.position.y = 1.2; ped.castShadow = true; dishGroup.add(ped);
    const pts = [];
    for (let i = 0; i <= 12; i++) { const r = i / 12 * 7.2; pts.push(new THREE.Vector2(r, r * r * 0.115)); }
    const dishGeo = new THREE.LatheGeometry(pts, 22);
    dishGeo.rotateZ(Math.PI / 2); // раскрыв в +X
    const dishMat = new THREE.MeshStandardMaterial({ color: '#e3e5e1', roughness: 0.55, metalness: 0.15, side: THREE.DoubleSide });
    const dish = new THREE.Mesh(dishGeo, dishMat);
    dish.position.set(1.5, 3.0, 0);
    dish.castShadow = true;
    dishGroup.add(dish);
    const feed = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.55, 3.4, 8), new THREE.MeshStandardMaterial({ color: '#5a6367', roughness: 0.5, metalness: 0.4 }));
    feed.rotation.z = Math.PI / 2; feed.position.set(7.6, 4.9, 0);
    dishGroup.add(feed);
    for (let k = 0; k < 3; k++) {
      const a = k / 3 * Math.PI * 2;
      const strut = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.14, 0.14), new THREE.MeshStandardMaterial({ color: '#6a7376', roughness: 0.5, metalness: 0.4 }));
      strut.position.set(5.2, 4.0 + Math.sin(a) * 1.5, Math.cos(a) * 1.4);
      strut.rotation.x = Math.cos(a) * 0.5; strut.rotation.z = -0.18;
      dishGroup.add(strut);
    }
    scene.add(dishGroup);
    animated.radarDish = dishGroup;
    // ограждение
    for (let k = 0; k < 14; k++) {
      const a = k / 14 * Math.PI * 2;
      const gx = rx + 2 + Math.cos(a) * 56, gz = rz - 4 + Math.sin(a) * 46;
      cyl(all, 0.12, 0.12, 3.2, 5, gx, ry + 1.6, gz, '#9da3a3');
    }
  }

  // --- Карьер ---
  {
    const cxm = QUARRY.x, czm = QUARRY.z;
    // промплощадка на восточном борту
    const qy = heightAt(-2.57 * 1000, -1.06 * 1000);
    box(all, 28, 8, 14, -2.56 * 1000, qy + 4.2, -1.03 * 1000, '#8f9892');
    const qr = gableGeometry(29, 15.5, 3.4, '#6b5546'); qr.translate(-2.56 * 1000, qy + 8.2, -1.03 * 1000); all.push(qr);
    // силосы
    for (const [sx, sz] of [[-2.635, -1.17], [-2.63, -1.205]]) {
      const gy = heightAt(sx * 1000, sz * 1000);
      cyl(all, 3.6, 3.6, 17, 12, sx * 1000, gy + 8.5, sz * 1000, '#9da09b');
      cyl(all, 3.9, 3.6, 2.5, 12, sx * 1000, gy + 18.3, sz * 1000, '#767b78');
      cone(all, 3.9, 2.2, 12, sx * 1000, gy + 20.6, sz * 1000, '#767b78');
    }
    // конвейер к затопленному горизонту
    {
      const x1 = -2.74 * 1000, z1 = -1.15 * 1000, y1 = heightAt(x1, z1) + 1.5;
      const x2 = -3.03 * 1000, z2 = -1.27 * 1000, y2 = 238;
      const dx = x2 - x1, dz = z2 - z1, dy = y2 - y1;
      const len = Math.hypot(dx, dy, dz);
      const g = new THREE.BoxGeometry(2.2, 0.9, len);
      g.rotateX(Math.atan2(dy, Math.hypot(dx, dz)) * -1);
      g.rotateY(Math.atan2(dx, dz) + Math.PI);
      g.translate((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2);
      all.push(paint(g, '#7c6e5d'));
    }
    // отвалы и штабели щебня
    for (const [hx, hz, hr, hh, col] of [[-2.52, -1.34, 8, 7, '#918e86'], [-2.58, -1.38, 5.5, 5, '#a09c92'], [-2.69, -0.98, 7, 6, '#8b8275'], [-2.86, -1.76, 6.5, 5, '#96928a']]) {
      const gy = heightAt(hx * 1000, hz * 1000);
      cone(all, hr, hh, 10, hx * 1000, gy + hh / 2 - 0.3, hz * 1000, col, hx * 3.3);
    }
    // бетонные блоки у дороги
    for (let k = 0; k < 4; k++) {
      const gy = heightAt(-2.92 * 1000, (-0.72 - k * 0.035) * 1000);
      box(all, 3, 1.2, 1.0, (-3.02 + (k % 2) * 0.1) * 1000, gy + 0.65, (-0.72 - k * 0.035) * 1000, '#a9a69e', k * 0.12);
    }
  }

  // --- Ветряные турбины ---
  {
    const white = new THREE.MeshStandardMaterial({ color: '#e6e8e6', roughness: 0.55, metalness: 0.08 });
    const redMat = new THREE.MeshStandardMaterial({ color: '#c84a37', roughness: 0.6 });
    const towerGeo = new THREE.CylinderGeometry(1.5, 2.7, 82, 12);
    towerGeo.translate(0, 41, 0);
    const nacGeo = new THREE.BoxGeometry(5.2, 2.5, 3.2);
    const bladeGeo = new THREE.BoxGeometry(2.2, 36, 0.6);
    bladeGeo.translate(0, 18, 0);
    WIND_TURBINES.forEach(([wx, wz], idx) => {
      const gy = heightAt(wx * 1000, wz * 1000);
      const grp = new THREE.Group();
      grp.position.set(wx * 1000, gy - 0.5, wz * 1000);
      grp.rotation.y = -0.55 + idx * 0.08;
      const tower = new THREE.Mesh(towerGeo, white); tower.castShadow = true; grp.add(tower);
      const nac = new THREE.Mesh(nacGeo, white); nac.position.set(0, 83, 0.2); nac.castShadow = true; grp.add(nac);
      const rotor = new THREE.Group();
      rotor.position.set(0, 83, 2.2);
      const hub = new THREE.Mesh(new THREE.SphereGeometry(1.7, 10, 8), white); hub.position.z = 0.6; rotor.add(hub);
      for (let k = 0; k < 3; k++) {
        const b = new THREE.Mesh(bladeGeo, white);
        b.rotation.z = k * Math.PI * 2 / 3;
        b.castShadow = true;
        const tip = new THREE.Mesh(new THREE.BoxGeometry(2.25, 2.0, 0.65), redMat);
        tip.position.y = 35.5; b.add(tip);
        rotor.add(b);
      }
      rotor.rotation.z = idx * 0.7;
      grp.add(rotor);
      // огонь на гондоле
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.45, 6, 5), new THREE.MeshBasicMaterial({ color: '#ff5b43' }));
      beacon.position.set(0, 84.7, 0.2); grp.add(beacon);
      scene.add(grp);
      animated.rotors.push({ rotor, speed: 0.55 + idx * 0.035, beacon });
    });
  }

  // --- Причал на озере ---
  {
    // ищем линию берега от юго-западного берега к центру озера
    const sx = -2.34, sz = 1.36, ex = LAKE.x + 0.1, ez = LAKE.z - 0.05;
    let shoreT = 0;
    for (let i = 0; i <= 200; i++) {
      const t = i / 200;
      const x = lerp(sx, ex, t), z = lerp(sz, ez, t);
      if (heightAt(x * 1000, z * 1000) < WATER_LEVEL - 0.1) { shoreT = t; break; }
    }
    const bx = lerp(sx, ex, shoreT - 0.02), bz = lerp(sz, ez, shoreT - 0.02);
    const dirx = ex - sx, dirz = ez - sz, dl = Math.hypot(dirx, dirz);
    const ux = dirx / dl, uz = dirz / dl;
    const ry = WATER_LEVEL + 1.35;
    const ryaw = Math.atan2(ux, uz);
    const len = 62, width = 3.4;
    // настил из досок
    for (let i = 0; i < 16; i++) {
      const t = (i + 0.5) / 16 * len;
      box(all, width, 0.18, 3.6, bx * 1000 + ux * t, ry + 0.1 + Math.sin(i * 0.3) * 0.04, bz * 1000 + uz * t, i % 3 === 0 ? '#8a6a49' : '#74583d', ryaw + (hash2(i, 4, 9) - 0.5) * 0.04);
    }
    for (let i = 0; i < 6; i++) {
      const t = 4 + i * 11;
      for (const s of [-1, 1]) {
        cyl(all, 0.22, 0.26, 6.5, 6, bx * 1000 + ux * t + Math.cos(ryaw) * s * 1.9, ry - 2.2, bz * 1000 + uz * t - Math.sin(ryaw) * s * 1.9, '#56412e');
      }
    }
    // лодочный сарай на берегу
    const qx = bx * 1000 - ux * 22 + uz * 10, qz = bz * 1000 - uz * 22 - ux * 10;
    const qy = heightAt(qx, qz);
    box(all, 9, 4.2, 6.5, qx, qy + 2.2, qz, '#8b6a4a', ryaw + 0.2);
    const rb = gableGeometry(10.2, 7.6, 2.6, '#5c4535'); rb.rotateY(ryaw + 0.2); rb.translate(qx, qy + 4.3, qz); all.push(rb);
    // пара лодок у причала (не военная техника — просто реквизит)
    for (const [bxk, bzk, col] of [[-0.006, 0.004, '#cfc6ae'], [0.007, -0.005, '#6d8d91']]) {
      const lx = bx * 1000 + ux * 38 + bxk * 1000, lz = bz * 1000 + uz * 38 + bzk * 1000;
      const hull = gableGeometry(2.2, 5.0, 1.0, col); hull.rotateY(ryaw + 0.25); hull.translate(lx, WATER_LEVEL - 0.2, lz); all.push(hull);
    }
  }

  // --- Фермы на юго-западе ---
  {
    const farms = [
      { x: -3.62, z: 4.98, ry: 0.35, w: 28, d: 13, wallH: 7, roofH: 5.2, wall: '#8f5140', roof: '#5d4e47' },
      { x: -2.92, z: 5.12, ry: -0.15, w: 12, d: 9, wallH: 4.4, roofH: 3.2, wall: '#d5c9b3', roof: '#6b4438' },
      { x: 4.82, z: 5.58, ry: 0.42, w: 24, d: 11, wallH: 6, roofH: 4.6, wall: '#7f5a44', roof: '#4f5657' },
    ];
    for (const f of farms) {
      const fy = heightAt(f.x * 1000, f.z * 1000);
      addHouse(all, wins, f.x * 1000, fy, f.z * 1000, f.ry, {
        w: f.w, d: f.d, wallH: f.wallH, roofH: f.roofH, wall: f.wall, roof: f.roof, yard: '#77674d',
      });
      if (f.w > 20) {
        const sx = f.x * 1000 + Math.cos(f.ry) * (f.w * 0.5 + 5), sz = f.z * 1000 - Math.sin(f.ry) * (f.w * 0.5 + 5);
        const sy = heightAt(sx, sz);
        cyl(all, 2.6, 2.8, 15, 10, sx, sy + 7.5, sz, '#b4b6b0');
        const cap = new THREE.SphereGeometry(2.75, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2); cap.translate(sx, sy + 15, sz); all.push(paint(cap, '#8b9291'));
      }
    }
  }

  // --- Смотровая площадка в горах (конец серпантина) ---
  {
    const vx = -1.62 * 1000, vz = -3.2 * 1000;
    const vy = heightAt(vx, vz);
    box(all, 16, 0.5, 12, vx, vy + 0.15, vz, '#8f8d85', 0.4);
    for (let k = -1; k <= 1; k++) {
      box(all, 1.4, 0.9, 0.45, vx - 5 + k * 4.4, vy + 0.75, vz + 5.6 + k * 0.5, '#a8a59c', 0.3);
    }
    cyl(all, 0.1, 0.12, 9, 6, vx + 5, vy + 4.5, vz - 3, '#d9d7cf');
    const flag = new THREE.PlaneGeometry(3.0, 1.8); flag.translate(1.5, 0, 0); flag.translate(vx + 5, vy + 7.8, vz - 3); all.push(paint(flag, '#d2472f'));
  }

  // --- Сводим статику ---
  const structMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.84, metalness: 0.04 });
  const staticMesh = finalize(all, structMat, { cast: true, receive: true });
  if (staticMesh) { staticMesh.name = 'structures'; scene.add(staticMesh); }

  const windowMat = new THREE.MeshBasicMaterial({ color: 0x1b2830, toneMapped: false, side: THREE.DoubleSide });
  const windowMesh = finalize(wins, windowMat, { cast: false, receive: false });
  if (windowMesh) { windowMesh.name = 'windows'; scene.add(windowMesh); }

  function update(dt, time, atmo) {
    for (const r of animated.rotors) {
      r.rotor.rotation.z -= dt * r.speed;
      // маячок: пульсация ночью
      const blink = 0.45 + 0.55 * Math.pow(Math.max(0, Math.sin(time * 2.2 + r.speed * 10)), 3);
      r.beacon.material.color.setRGB(1.0 * blink, 0.25 * blink, 0.16 * blink);
    }
    if (animated.radarDish) animated.radarDish.rotation.y += dt * 0.22;
    // цвет окон
    const glow = atmo.windowGlow;
    windowMat.color.setRGB(lerp(0.055, 1.0, glow), lerp(0.085, 0.74, glow), lerp(0.105, 0.38, glow));
  }

  return {
    update, houses, animated,
    staticMesh, windowMesh, pad,
  };
}


