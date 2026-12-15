import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { TILE, tileToWorld, GRID } from './config.js';
import { R_RING } from './sim.js';
import { makeCanvasTexture, signTexture } from './textures.js';
import { addTree, bench, addCyl, addSphere, mats } from './b3d_common.js';

const Y_ROAD = 0.12;
const Y_MARK = 0.139;
const Y_PATCH = 0.126;

const Y_AXIS = new THREE.Vector3(0, 1, 0);

function quatY(ux, uz) {
  return new THREE.Quaternion().setFromAxisAngle(Y_AXIS, -Math.atan2(uz, ux));
}

function boxGeo(w, h, d, x, y, z, ry = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rz) g.rotateZ(rz);
  if (ry) g.rotateY(ry);
  g.translate(x, y, z);
  return g;
}

function flatRect(cx, y, cz, sx, sz, uvScale = 6) {
  const hx = sx / 2, hz = sz / 2;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([
    cx - hx, y, cz - hz, cx + hx, y, cz - hz, cx + hx, y, cz + hz, cx - hx, y, cz + hz,
  ], 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute([
    (cx - hx) / uvScale, (cz - hz) / uvScale, (cx + hx) / uvScale, (cz - hz) / uvScale,
    (cx + hx) / uvScale, (cz + hz) / uvScale, (cx - hx) / uvScale, (cz + hz) / uvScale,
  ], 2));
  g.setIndex([0, 2, 1, 0, 3, 2]);
  return g;
}

// Ribbon along a road edge between arc positions s0..s1, laterally offset by `off`.
function strip(game, edge, s0, s1, off, width, yAdd, opts = {}) {
  const from = game.nodes.get(edge.from), to = game.nodes.get(edge.to);
  if (!from || !to) return null;
  const L = edge.length;
  const ux = edge.dx / L, uz = edge.dz / L;
  const rx = -uz, rz = ux;
  const e0 = from.elev || 0, e1 = to.elev || 0;
  const segs = Math.abs(e1 - e0) > 0.01 ? 4 : 1;
  const yBase = opts.yBase ?? Y_ROAD;
  const uvScale = opts.uvScale ?? 4;
  const hw = width / 2;
  const pos = [], nor = [], uv = [], idx = [];
  for (let i = 0; i <= segs; i++) {
    const f = i / segs;
    const s = s0 + (s1 - s0) * f;
    const t = Math.max(0, Math.min(1, s / L));
    const sm = t * t * (3 - 2 * t);
    const cx = from.x + edge.dx * t, cz = from.z + edge.dz * t;
    const cy = yBase + e0 + (e1 - e0) * sm + (yAdd - Y_ROAD);
    const o = off || 0;
    pos.push(
      cx + rx * (o + hw), cy, cz + rz * (o + hw),
      cx + rx * (o - hw), cy, cz + rz * (o - hw),
    );
    nor.push(0, 1, 0, 0, 1, 0);
    uv.push(0, s / uvScale, 1, s / uvScale);
    if (i < segs) {
      const k = i * 2;
      idx.push(k, k + 2, k + 1, k + 2, k + 3, k + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

function makeAsphaltTexture() {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#363c42'; ctx.fillRect(0, 0, w, h);
    let a = 1337;
    const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
    for (let i = 0; i < 900; i++) {
      const v = rnd() > 0.5 ? 255 : 0;
      ctx.fillStyle = `rgba(${v},${v},${v},${0.02 + rnd() * 0.05})`;
      ctx.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3);
    }
    for (let i = 0; i < 12; i++) {
      ctx.strokeStyle = `rgba(15,18,22,${0.08 + rnd() * 0.1})`;
      ctx.lineWidth = 1 + rnd() * 2;
      const x = rnd() * w, y = rnd() * h;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 20 + rnd() * 60, y + (rnd() - 0.5) * 18); ctx.stroke();
    }
  }, { repeatX: 1, repeatY: 1, aniso: 4 });
}

function addMerged(group, geos, mat, { cast = false, receive = true } = {}) {
  if (!geos.length) return null;
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();
  const mesh = new THREE.Mesh(merged, mat);
  mesh.castShadow = cast; mesh.receiveShadow = receive;
  group.add(mesh);
  return mesh;
}

export function buildRoads(game, parent) {
  const group = new THREE.Group();
  group.name = 'roads';
  const asphalt = [], ring = [], white = [], yellow = [], curbs = [], concrete = [], metal = [], green = [], water = [];
  const nodeDirs = (node) => ({
    E: !!game.nodeIdAt(node.gx + 1, node.gz), W: !!game.nodeIdAt(node.gx - 1, node.gz),
    N: !!game.nodeIdAt(node.gx, node.gz - 1), S: !!game.nodeIdAt(node.gx, node.gz + 1),
  });

  // ---------------- road ribbons & markings
  const undirected = new Map();
  for (const e of game.edges.values()) {
    if (e.type !== 'road') continue;
    const k = e.from < e.to ? `${e.from}|${e.to}` : `${e.to}|${e.from}`;
    if (!undirected.has(k)) undirected.set(k, e);
  }
  for (const edge of undirected.values()) {
    const from = game.nodes.get(edge.from), to = game.nodes.get(edge.to);
    if (!from || !to) continue;
    const L = edge.length, W = edge.width;
    const ribbon = strip(game, edge, 0, L, 0, W, Y_ROAD);
    if (ribbon) asphalt.push(ribbon);
    const e0 = from.elev || 0, e1 = to.elev || 0;
    const lift = (y) => y - Y_ROAD;
    const start = 2.15, end = Math.max(start + 0.2, L - 2.15);
    const solid = (off, width, arr) => { const g = strip(game, edge, start, end, off, width, lift(Y_MARK)); if (g) arr.push(g); };
    const dashed = (off, width, arr, dash = 1.25, gap = 1.1) => {
      for (let s = 2.35; s + dash <= L - 2.3 + 1e-6; s += dash + gap) {
        const g = strip(game, edge, s, s + dash, off, width, lift(Y_MARK));
        if (g) arr.push(g);
      }
    };
    const lanes = edge.lanes;
    if (lanes === 2) {
      dashed(0, 0.13, white);
      solid(W / 2 - 0.3, 0.1, white); solid(-W / 2 + 0.3, 0.1, white);
    } else if (lanes === 3) {
      solid(0.14, 0.09, yellow); solid(-0.14, 0.09, yellow);
      dashed(W / 6, 0.11, white); dashed(-W / 6, 0.11, white);
      solid(W / 2 - 0.3, 0.1, white); solid(-W / 2 + 0.3, 0.1, white);
    } else {
      solid(0.14, 0.09, yellow); solid(-0.14, 0.09, yellow);
      dashed(W / 4, 0.11, white); dashed(-W / 4, 0.11, white);
      solid(W / 2 - 0.3, 0.1, white); solid(-W / 2 + 0.3, 0.1, white);
    }
    // raised kerbs between junctions (kept off bridge ramps)
    if (!e0 && !e1) {
      const kLen = Math.max(0.4, L - 5.6);
      if (kLen > 0.5) {
        const q = quatY(edge.dx / L, edge.dz / L);
        const mx = from.x + edge.dx / 2, mz = from.z + edge.dz / 2;
        for (const side of [-1, 1]) {
          const off = side * (W / 2 + 0.14);
          const cx = mx + (-edge.dz / L) * off, cz = mz + (edge.dx / L) * off;
          const g = new THREE.BoxGeometry(kLen, 0.24, 0.3);
          g.applyQuaternion(q); g.translate(cx, 0.105, cz);
          curbs.push(g);
        }
      }
    }
  }

  // ---------------- node patches, bridge decks & crosswalks
  for (const node of game.nodes.values()) {
    if (node.kind !== 'tile') continue;
    const d = nodeDirs(node);
    let maxW = edgeWidthForLanesSafe(node.lanes || 2);
    for (const eid of game.out.get(node.id) || []) {
      const e = game.edges.get(eid);
      if (e && e.type === 'road') maxW = Math.max(maxW, e.width);
    }
    const spanX = (d.E || d.W) ? 8 : maxW;
    const spanZ = (d.N || d.S) ? 8 : maxW;
    const sx = (d.E || d.W) ? 8 : ((d.N || d.S) ? maxW : maxW);
    const sz = (d.N || d.S) ? 8 : ((d.E || d.W) ? maxW : maxW);
    const elev = node.elev || 0;
    asphalt.push(flatRect(node.x, Y_PATCH + elev, node.z, sx, sz, 6));
    const isBridge = !!node.bridge;
    if (isBridge) {
      const axisX = (d.E || d.W) || !(d.N || d.S);
      // deck slab + longitudinal girders + railings
      concrete.push(boxGeo(sx + 0.5, 0.5, sz + 0.5, node.x, elev - 0.2, node.z));
      if (axisX) {
        for (const side of [-1, 1]) {
          const zoff = side * (maxW / 2 - 0.35);
          concrete.push(boxGeo(8.0, 0.95, 0.62, node.x, elev - 0.62, node.z + zoff));
          metal.push(boxGeo(8.0, 0.14, 0.16, node.x, elev + 0.86, node.z + zoff * 1.2));
          metal.push(boxGeo(8.0, 0.1, 0.1, node.x, elev + 0.5, node.z + zoff * 1.2));
          for (let k = -3; k <= 3; k++) metal.push(boxGeo(0.13, 0.92, 0.13, node.x + k * 1.15, elev + 0.42, node.z + zoff * 1.2));
        }
      } else {
        for (const side of [-1, 1]) {
          const xoff = side * (maxW / 2 + 0.02);
          metal.push(boxGeo(0.16, 0.14, 8.0, node.x + xoff, elev + 0.86, node.z));
          metal.push(boxGeo(0.1, 0.1, 8.0, node.x + xoff, elev + 0.5, node.z));
          for (let k = -3; k <= 3; k++) metal.push(boxGeo(0.13, 0.92, 0.13, node.x + xoff, elev + 0.42, node.z + k * 1.15));
        }
      }
      // stone piers down to the river bed
      for (const ox of [-2.7, 2.7]) concrete.push(boxGeo(1.1, 1.7, maxW - 0.4, node.x + ox, 0.82, node.z));
      // sloped approach walls where the raised deck meets an ordinary road:
      // the carriageway itself is already interpolated by strip(), these walls
      // make the connection read as a proper ramp instead of a floating slab.
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nid = game.nodeIdAt(node.gx + dx, node.gz + dz);
        const nb = nid ? game.nodes.get(nid) : null;
        if (!nb || nb.elev) continue;
        const L = Math.hypot(nb.x - node.x, nb.z - node.z) || 8;
        const slope = Math.atan2(elev, L);
        const ry = -Math.atan2(dz, dx);
        const mx = (node.x + nb.x) / 2, mz = (node.z + nb.z) / 2;
        const nx = -dz, nz = dx;
        for (const side of [-1, 1]) {
          const off = side * (maxW / 2 + 0.18);
          const ox = nx * off, oz = nz * off;
          concrete.push(boxGeo(L + 0.3, 0.62, 0.24, mx + ox, elev / 2 + 0.3, mz + oz, ry, slope));
          metal.push(boxGeo(L + 0.3, 0.11, 0.14, mx + ox, elev / 2 + 0.76, mz + oz, ry, slope));
        }
      }
      continue;
    }
    // zebra crossings on junction approaches
    const roadDirs = [];
    if (d.E) roadDirs.push([1, 0]);
    if (d.W) roadDirs.push([-1, 0]);
    if (d.N) roadDirs.push([0, -1]);
    if (d.S) roadDirs.push([0, 1]);
    if (roadDirs.length >= 3) {
      for (const [dx, dz] of roadDirs) {
        const alongX = dx !== 0;
        const count = 5;
        for (let i = 0; i < count; i++) {
          const lateral = (i - (count - 1) / 2) * 0.72;
          const px = node.x + dx * 2.85 + (alongX ? 0 : lateral);
          const pz = node.z + dz * 2.85 + (alongX ? lateral : 0);
          white.push(flatRect(px, Y_PATCH + 0.014, pz, alongX ? 1.75 : 0.34, alongX ? 0.34 : 1.75, 4));
        }
      }
    }
  }

  // ---------------- interchanges (roundabouts)
  const icDetails = [];
  for (const ic of game.interchanges) {
    const c = tileToWorld(ic.ix, ic.iz);
    const ringG = new THREE.RingGeometry(R_RING - 1.75, R_RING + 1.75, 48);
    ringG.rotateX(-Math.PI / 2); ringG.translate(c.x, Y_PATCH + 0.004, c.z);
    ring.push(ringG);
    const outerWalk = new THREE.RingGeometry(R_RING + 1.75, R_RING + 2.1, 48);
    outerWalk.rotateX(-Math.PI / 2); outerWalk.translate(c.x, 0.075, c.z);
    curbs.push(outerWalk);
    const kerb = new THREE.RingGeometry(R_RING - 1.95, R_RING - 1.72, 48);
    kerb.rotateX(-Math.PI / 2); kerb.translate(c.x, 0.14, c.z);
    concrete.push(kerb);
    const island = new THREE.CircleGeometry(R_RING - 1.9, 40);
    island.rotateX(-Math.PI / 2); island.translate(c.x, 0.1, c.z);
    green.push(island);
    // radial lane connectors toward the four ports
    for (const [dx, dz] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
      const cg = flatRect(c.x + dx * 7.9, Y_PATCH + 0.003, c.z + dz * 7.9, dx ? 2.4 : 4.6, dz ? 2.4 : 4.6, 6);
      ring.push(cg);
      // yield triangle marking
      const tri = new THREE.CircleGeometry(0.62, 3);
      tri.rotateZ(Math.PI);
      tri.rotateX(-Math.PI / 2);
      tri.rotateY(Math.atan2(dx, dz));
      tri.translate(c.x + dx * 7.3, Y_PATCH + 0.02, c.z + dz * 7.3);
      white.push(tri);
    }
    icDetails.push({ x: c.x, z: c.z });
  }

  // ---------------- materials & merged meshes
  const asphaltMat = new THREE.MeshStandardMaterial({ map: makeAsphaltTexture(), roughness: 0.94, metalness: 0.02 });
  const ringMat = new THREE.MeshStandardMaterial({ color: 0x363d43, roughness: 0.94, metalness: 0.02 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf4f1e6, roughness: 0.72, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xf1c13b, roughness: 0.72, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const curbMat = new THREE.MeshStandardMaterial({ color: 0xcfc9bb, roughness: 0.92 });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0xbfb9aa, roughness: 0.93 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x97a3ab, roughness: 0.42, metalness: 0.65 });
  const greenMat = new THREE.MeshStandardMaterial({ color: 0x6f9a55, roughness: 1 });

  addMerged(group, asphalt, asphaltMat, { receive: true });
  addMerged(group, ring, ringMat, { receive: true });
  addMerged(group, white, whiteMat);
  addMerged(group, yellow, yellowMat);
  addMerged(group, curbs, curbMat, { cast: true, receive: true });
  addMerged(group, concrete, concreteMat, { cast: true, receive: true });
  addMerged(group, metal, metalMat, { cast: true, receive: true });
  addMerged(group, green, greenMat);

  // ---------------- roundabout fountains and trees
  for (const ic of icDetails) {
    const g = new THREE.Group();
    g.position.set(ic.x, 0, ic.z);
    addCyl(g, 1.65, 1.8, 0.55, concreteMat, 0, 0.36, 0, { seg: 24 });
    addCyl(g, 1.4, 1.4, 0.12, new THREE.MeshStandardMaterial({ color: 0x5aa6c8, roughness: 0.15, metalness: 0.2 }), 0, 0.6, 0, { seg: 24, cast: false });
    addCyl(g, 0.28, 0.4, 1.3, concreteMat, 0, 1.0, 0, { seg: 12 });
    addCyl(g, 0.95, 0.3, 0.28, concreteMat, 0, 1.72, 0, { seg: 18 });
    const sprayMat = new THREE.MeshStandardMaterial({ color: 0xd8f0fa, transparent: true, opacity: 0.55, roughness: 0.2, depthWrite: false });
    addSphere(g, 0.55, sprayMat, 0, 2.1, 0, { cast: false });
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + Math.PI / 4;
      const tx = Math.cos(a) * 3.45, tz = Math.sin(a) * 3.45;
      addTree(g, tx, tz, 0.72, i, 0.06);
      bench(g, Math.cos(a + 0.6) * 4.15, Math.sin(a + 0.6) * 4.15, -(a + 0.6) + Math.PI / 2);
    }
    group.add(g);
  }

  // ---------------- signs
  const signals = [];
  for (const node of game.nodes.values()) {
    if (node.kind !== 'tile' || !node.sign) continue;
    const g = new THREE.Group();
    g.position.set(node.x, 0, node.z);
    let axis = 'x';
    for (const eid of game.out.get(node.id) || []) {
      const e = game.edges.get(eid);
      if (e && e.type === 'road') { axis = e.axis; break; }
    }
    const px = axis === 'x' ? 3.05 : 3.62;
    const pz = axis === 'x' ? 3.62 : 3.05;
    const metal = metalMat;
    if (node.sign === 'signal') {
      addCyl(g, 0.085, 0.11, 4.4, metal, px, 2.2, pz, { seg: 8 });
      addBoxLocal(g, 1.9, 0.11, 0.11, metal, px - 0.85, 4.35, pz - 0.1);
      addBoxLocal(g, 0.46, 1.32, 0.46, metal, px - 1.7, 4.0, pz - 0.1);
      const matsR = new THREE.MeshBasicMaterial({ color: 0x451414 });
      const matsY = new THREE.MeshBasicMaterial({ color: 0x453a14 });
      const matsG = new THREE.MeshBasicMaterial({ color: 0x143d22 });
      const ys = [4.42, 4.0, 3.58];
      for (let i = 0; i < 3; i++) {
        const m = [matsR, matsY, matsG][i];
        const s1 = new THREE.Mesh(sphereGeo(0.14), m); s1.position.set(px - 1.7, ys[i], pz + 0.14); g.add(s1);
        const s2 = new THREE.Mesh(sphereGeo(0.14), m); s2.position.set(px - 1.7, ys[i], pz - 0.34); g.add(s2);
      }
      signals.push({ mats: [matsR, matsY, matsG], axis, node });
    } else if (node.sign === 'speed40') {
      addCyl(g, 0.065, 0.085, 2.55, metal, px, 1.27, pz, { seg: 7 });
      const tex = signTexture('40', { bg: '#f7f4ec', fg: '#c22828', border: '#c22828', round: true, width: 256, height: 256 });
      const sm = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, side: THREE.DoubleSide });
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.56, 24), sm);
      disc.position.set(px, 2.55, pz); disc.rotation.y = -0.5; disc.castShadow = true; g.add(disc);
    } else if (node.sign === 'main') {
      addCyl(g, 0.07, 0.09, 2.8, metal, px, 1.4, pz, { seg: 7 });
      const tex = signTexture('ГЛАВНАЯ', { bg: '#1c6eb5', fg: '#ffffff', border: '#ffd463', sub: 'ДОРОГА', width: 384, height: 256 });
      const sm = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, side: THREE.DoubleSide });
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 1.05), sm);
      pl.position.set(px, 2.72, pz); pl.rotation.y = -0.5; pl.castShadow = true; g.add(pl);
    }
    group.add(g);
  }

  parent.add(group);
  return { group, signals };
}

function edgeWidthForLanesSafe(lanes) {
  return lanes <= 2 ? 4.8 : lanes === 3 ? 6.3 : 7.4;
}

const _sphereCache = new Map();
function sphereGeo(r) {
  if (!_sphereCache.has(r)) _sphereCache.set(r, new THREE.IcosahedronGeometry(r, 1));
  return _sphereCache.get(r);
}

function addBoxLocal(parent, w, h, d, mat, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  parent.add(m); return m;
}

export function updateSignals(signals, game) {
  if (!signals || !signals.length) return;
  const phase = game.signalPhase(game.time);
  const on = {
    red: new THREE.Color(0xff4638), yellow: new THREE.Color(0xffcb3d), green: new THREE.Color(0x3fe36b),
  };
  const off = { red: 0x451414, yellow: 0x453a14, green: 0x143d22 };
  const state = { red: 0, yellow: 1, green: 2 };
  for (const s of signals) {
    let color;
    if (s.axis === phase.axis) color = phase.color; else color = 'red';
    if (phase.axis === 'x' && s.axis === 'z' && phase.color !== 'yellow') color = 'red';
    if (phase.axis === 'z' && s.axis === 'x' && phase.color === 'green') color = 'red';
    if (phase.axis === 'z' && s.axis === 'x' && phase.color === 'yellow') color = 'yellow';
    if (phase.axis === 'x' && s.axis === 'z' && phase.color === 'green') color = 'red';
    const names = ['red', 'yellow', 'green'];
    for (let i = 0; i < 3; i++) {
      const active = names[i] === color;
      s.mats[i].color.copy(active ? on[names[i]] : new THREE.Color(off[names[i]]));
    }
  }
}
