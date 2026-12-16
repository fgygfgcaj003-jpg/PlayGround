import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { TILE, tileToWorld, worldToTile, GRID, BUILDINGS } from './config.js';
import { railDockLocal, buildingLocalToWorld } from './layouts.js';
import { R_RING } from './sim.js';
import { makeCanvasTexture, signTexture } from './textures.js';
import { addTree, bench, addCyl, addSphere, mats } from './b3d_common.js';
import { hasSignModel, createSignInstance } from './signs3d.js';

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

// Junction surface: directional half-strips (matching the road ribbons) with
// rounded kerb fillets at the corners, instead of an 8×8 square slab.
function junctionPatch(node, d, W, y) {
  const h = W / 2;
  const pos = [], uv = [], idx = [], uvScale = 6;
  const flipUV = (v) => v / uvScale;
  const crossY = (ax, az, bx, bz, cx2, cz2) =>
    (bz - az) * (cx2 - ax) - (bx - ax) * (cz2 - az);
  const tri = (ax, az, bx, bz, cx2, cz2) => {
    if (crossY(ax, az, bx, bz, cx2, cz2) < 0) { const tx = bx, tz = bz; bx = cx2; bz = cz2; cx2 = tx; cz2 = tz; }
    const base = pos.length / 3;
    pos.push(ax + node.x, y, az + node.z, bx + node.x, y, bz + node.z, cx2 + node.x, y, cz2 + node.z);
    uv.push(flipUV(ax + node.x), flipUV(az + node.z), flipUV(bx + node.x), flipUV(bz + node.z), flipUV(cx2 + node.x), flipUV(cz2 + node.z));
    idx.push(base, base + 1, base + 2);
  };
  const rect = (x0, z0, x1, z1) => {
    tri(x0, z0, x1, z1, x1, z0);
    tri(x0, z0, x0, z1, x1, z1);
  };
  // Quarter disc in quadrant (sx, sz) around (cxx, czz).
  const quarter = (cxx, czz, r, sx, sz, segs = 12) => {
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI / 2, a1 = ((i + 1) / segs) * Math.PI / 2;
      const x0 = cxx + sx * r * Math.cos(a0), z0 = czz + sz * r * Math.sin(a0);
      const x1 = cxx + sx * r * Math.cos(a1), z1 = czz + sz * r * Math.sin(a1);
      tri(cxx, czz, x0, z0, x1, z1);
    }
  };
  // Directional strips from the tile centre to the connected edges.
  if (d.E) rect(0, -h, 4, h);
  if (d.W) rect(-4, -h, 0, h);
  if (d.N) rect(-h, -4, h, 0);
  if (d.S) rect(-h, 0, h, 4);
  const hDirs = (d.E ? 1 : 0) + (d.W ? 1 : 0);
  const vDirs = (d.N ? 1 : 0) + (d.S ? 1 : 0);
  // L-turn: the missing outer corner gets a full-width round kerb.
  if (hDirs === 1 && vDirs === 1) {
    const sx = d.E ? 1 : -1;
    const sz = d.S ? 1 : -1;
    quarter(0, 0, h, -sx, -sz, 14);
  }
  // Rounded inner corners where two perpendicular arms meet.
  const r = Math.max(0.8, Math.min(1.35, 4 - h));
  for (const [hx, sz, hasH, hasV] of [
    [1, 1, d.E, d.S], [1, -1, d.E, d.N], [-1, 1, d.W, d.S], [-1, -1, d.W, d.N],
  ]) {
    if (hasH && hasV) quarter(hx * h, sz * h, r, hx, sz, 10);
  }
  return { pos, uv, idx };
}

function makeJunctionGeometry(node, d, W, y) {
  const { pos, uv, idx } = junctionPatch(node, d, W, y);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const n = new Float32Array(pos.length);
  for (let i = 1; i < n.length; i += 3) n[i] = 1;
  g.setAttribute('normal', new THREE.BufferAttribute(n, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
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
    const sm = t; // linear ramp: matches the solid embankment underneath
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

// Solid embankment under the sloped road ribbon that climbs onto a bridge.
// Without it the ramp surface hangs in the air over the bank.
function rampEmbankment(from, to, width, e0, e1) {
  const dx = to.x - from.x, dz = to.z - from.z;
  const L = Math.hypot(dx, dz) || 1;
  const rx = -dz / L, rz = dx / L;
  const hw = width / 2;
  const top0 = Y_ROAD + e0 - 0.055;
  const top1 = Y_ROAD + e1 - 0.055;
  const bot = -0.4;
  const v = [
    from.x + rx * hw, bot, from.z + rz * hw,
    from.x - rx * hw, bot, from.z - rz * hw,
    from.x - rx * hw, top0, from.z - rz * hw,
    from.x + rx * hw, top0, from.z + rz * hw,
    to.x + rx * hw, bot, to.z + rz * hw,
    to.x - rx * hw, bot, to.z - rz * hw,
    to.x - rx * hw, top1, to.z - rz * hw,
    to.x + rx * hw, top1, to.z + rz * hw,
  ];
  const idx = [
    0, 1, 5, 0, 5, 4, // bottom
    3, 7, 6, 3, 6, 2, // top
    0, 3, 7, 0, 7, 4, // lateral +
    1, 5, 6, 1, 6, 2, // lateral -
    0, 2, 1, 0, 3, 2, // from cap
    4, 5, 6, 4, 6, 7, // to cap
  ];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(16), 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function makeAsphaltTexture() {  return makeCanvasTexture(256, 256, (ctx, w, h) => {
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
  const railBed = [], railTies = [], railSteel = [];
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
    // Ramp segments get a solid concrete embankment so the road never floats.
    if (Math.abs(e1 - e0) > 0.01) {
      const wedge = rampEmbankment(from, to, W, e0, e1);
      if (wedge) concrete.push(wedge);
    }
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
    // Raised kerbs: continuous along straight stretches and terminal tiles,
    // trimmed only around real junctions/turns (no per-tile floating blocks).
    if (!e0 && !e1) {
      const endMargin = (node) => {
        const dd = nodeDirs(node);
        const cnt = (dd.E ? 1 : 0) + (dd.W ? 1 : 0) + (dd.N ? 1 : 0) + (dd.S ? 1 : 0);
        if (cnt >= 2 && ((dd.E && dd.W && !dd.N && !dd.S) || (dd.N && dd.S && !dd.E && !dd.W))) return 0;
        if (cnt <= 1) return -4; // cover the outer half of the dead-end tile
        return 2.8;
      };
      const s0 = endMargin(from);
      const s1 = L - endMargin(to);
      const kLen = s1 - s0;
      if (kLen > 0.5) {
        const q = quatY(edge.dx / L, edge.dz / L);
        const ux = edge.dx / L, uz = edge.dz / L;
        const sm = (s0 + s1) / 2;
        const mx = from.x + ux * sm, mz = from.z + uz * sm;
        for (const side of [-1, 1]) {
          const off = side * (W / 2 + 0.14);
          const cx = mx + (-uz) * off, cz = mz + ux * off;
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
    const dirs = ['E', 'W', 'N', 'S'].filter(k => d[k]);
    const hasH = !!(d.E || d.W), hasV = !!(d.N || d.S);
    const isBridge = !!node.bridge;
    const isTurn = !isBridge && dirs.length >= 2 && hasH && hasV;
    const elev = node.elev || 0;
    const neighborAt = (dx, dz) => {
      const nid = game.nodeIdAt(node.gx + dx, node.gz + dz);
      return nid ? game.nodes.get(nid) : null;
    };
    const rampToward = (dx, dz) => {
      const nn = neighborAt(dx, dz);
      return !!nn && Math.abs((nn.elev || 0) - elev) > 0.01;
    };
    const hasRampNeighbor = isBridge && (
      rampToward(1, 0) || rampToward(-1, 0) || rampToward(0, 1) || rampToward(0, -1));
    // A bridge tile next to an approach ramp is covered entirely by the sloped
    // edge ribbon coming from the lower neighbour — a flat 8×8 patch here would
    // cut across that ramp and create a floating shelf / step.
    if (!hasRampNeighbor) {
      asphalt.push(isTurn
        ? makeJunctionGeometry(node, d, Math.max(maxW, 4.8), Y_PATCH + elev)
        : flatRect(node.x, Y_PATCH + elev, node.z, sx, sz, 6));
    }
    if (isBridge) {
      const axisX = (d.E || d.W) || !(d.N || d.S);
      const pierTop = Math.max(0.35, elev - 0.42);
      const pierBot = -0.35;
      const pierH = Math.max(0.5, pierTop - pierBot);
      const pierY = (pierTop + pierBot) / 2;
      // Slabs, girders, railings and piers stop at the node centre on ramp
      // sides; the ramp ribbon itself then joins the deck flush.
      const endsAtRamp = axisX
        ? [rampToward(-1, 0) ? 0 : 4, rampToward(1, 0) ? 0 : 4]
        : [rampToward(0, -1) ? 0 : 4, rampToward(0, 1) ? 0 : 4];
      const extA = endsAtRamp[0], extB = endsAtRamp[1];
      const span = extA + extB;
      if (span > 0.2) {
        const a0 = -extA, a1 = extB;
        const ovA = extA > 0 ? 0.04 : 0, ovB = extB > 0 ? 0.04 : 0;
        const slen = span + ovA + ovB;
        const sCenter = (a0 - ovA + a1 + ovB) / 2;
        const slabY = Y_ROAD + elev - 0.265;
        if (axisX) {
          const cx = node.x + sCenter;
          concrete.push(boxGeo(slen, 0.5, maxW + 0.5, cx, slabY, node.z));
          for (const side of [-1, 1]) {
            const zoff = side * (maxW / 2 - 0.35);
            const railOff = zoff * 1.2;
            concrete.push(boxGeo(slen, 0.95, 0.62, cx, elev - 0.62, node.z + zoff));
            metal.push(boxGeo(span, 0.14, 0.16, node.x + (a0 + a1) / 2, elev + 0.86, node.z + railOff));
            metal.push(boxGeo(span, 0.1, 0.1, node.x + (a0 + a1) / 2, elev + 0.5, node.z + railOff));
            const nPosts = Math.max(2, Math.round(span / 1.15));
            for (let k = 0; k <= nPosts; k++) {
              const px = node.x + a0 + (span * k) / nPosts;
              metal.push(boxGeo(0.13, 0.92, 0.13, px, elev + 0.42, node.z + railOff));
            }
          }
          for (const sgn of [-1, 1]) {
            if ((sgn < 0 ? extA : extB) > 3.1) {
              concrete.push(boxGeo(1.05, pierH, maxW - 0.5, node.x + sgn * 2.7, pierY, node.z));
            }
          }
        } else {
          const cz = node.z + sCenter;
          concrete.push(boxGeo(maxW + 0.5, 0.5, slen, node.x, slabY, cz));
          for (const side of [-1, 1]) {
            const xoff = side * (maxW / 2 - 0.35);
            const railOff = xoff * 1.2;
            concrete.push(boxGeo(0.62, 0.95, slen, node.x + xoff, elev - 0.62, cz));
            metal.push(boxGeo(0.16, 0.14, span, node.x + railOff, elev + 0.86, node.z + (a0 + a1) / 2));
            metal.push(boxGeo(0.1, 0.1, span, node.x + railOff, elev + 0.5, node.z + (a0 + a1) / 2));
            const nPosts = Math.max(2, Math.round(span / 1.15));
            for (let k = 0; k <= nPosts; k++) {
              const pz = node.z + a0 + (span * k) / nPosts;
              metal.push(boxGeo(0.13, 0.92, 0.13, node.x + railOff, elev + 0.42, pz));
            }
          }
          for (const sgn of [-1, 1]) {
            if ((sgn < 0 ? extA : extB) > 3.1) {
              concrete.push(boxGeo(maxW - 0.5, pierH, 1.05, node.x, pierY, node.z + sgn * 2.7));
            }
          }
        }
      }
      // sloped approach walls where the raised deck meets an ordinary road:
      // the carriageway itself is already interpolated by strip(), these walls
      // make the connection read as a proper ramp instead of a floating slab.
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nid = game.nodeIdAt(node.gx + dx, node.gz + dz);
        const nb = nid ? game.nodes.get(nid) : null;
        if (!nb || nb.elev) continue;
        const L = Math.hypot(nb.x - node.x, nb.z - node.z) || 8;
        // Local +X points from the bridge node toward the lower neighbour, so
        // the wall must tilt downward in that direction.
        const slope = -Math.atan2(elev, L);
        const ry = -Math.atan2(dz, dx);
        const mx = (node.x + nb.x) / 2, mz = (node.z + nb.z) / 2;
        const nx = -dz, nz = dx;
        for (const side of [-1, 1]) {
          const off = side * (maxW / 2 + 0.18);
          const ox = nx * off, oz = nz * off;
          concrete.push(boxGeo(L + 0.3, 0.62, 0.24, mx + ox, elev / 2 + 0.3, mz + oz, ry, slope));
          metal.push(boxGeo(L + 0.3, 0.11, 0.14, mx + ox, elev / 2 + 0.66, mz + oz, ry, slope));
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

  // ---------------- railway tracks
  const dockDirs = new Map();
  for (const b of game.buildingOrder) {
    if (b.type !== 'station' && b.type !== 'depot') continue;
    const cfg = BUILDINGS[b.type];
    const dock = railDockLocal(b.type, cfg.w, cfg.d);
    if (!dock) continue;
    const anchor = buildingLocalToWorld(b, dock.lx, dock.tileZ);
    const pt = buildingLocalToWorld(b, dock.lx, dock.dockZ);
    const cell = worldToTile(anchor.x, anchor.z);
    const dx = pt.x - anchor.x, dz = pt.z - anchor.z;
    const l = Math.hypot(dx, dz) || 1;
    dockDirs.set(`${cell.gx},${cell.gz}`, { x: dx / l, z: dz / l });
  }
  const railAt = (gx, gz) => game.tileAt(gx, gz)?.k === 'rail';
  for (let z = 0; z < GRID; z++) for (let x = 0; x < GRID; x++) {
    const t = game.tiles[z][x];
    if (!t || t.k !== 'rail') continue;
    const c = tileToWorld(x, z);
    const e = railAt(x + 1, z), w = railAt(x - 1, z), n = railAt(x, z - 1), s = railAt(x, z + 1);
    const dock = dockDirs.get(`${x},${z}`);
    let needX = e || w || (dock && Math.abs(dock.x) > Math.abs(dock.z));
    let needZ = n || s || (dock && Math.abs(dock.z) >= Math.abs(dock.x));
    if (!needX && !needZ) needX = true;
    const buildAxis = (alongX) => {
      const len = 8.12;
      if (alongX) {
        railBed.push(boxGeo(len, 0.12, 4.0, c.x, 0.06, c.z));
        for (let i = -5; i <= 5; i++) railTies.push(boxGeo(0.28, 0.11, 2.75, c.x + i * 0.74, 0.17, c.z));
        railSteel.push(boxGeo(len, 0.16, 0.15, c.x, 0.285, c.z - 0.76));
        railSteel.push(boxGeo(len, 0.16, 0.15, c.x, 0.285, c.z + 0.76));
      } else {
        railBed.push(boxGeo(4.0, 0.12, len, c.x, 0.06, c.z));
        for (let i = -5; i <= 5; i++) railTies.push(boxGeo(2.75, 0.11, 0.28, c.x, 0.17, c.z + i * 0.74));
        railSteel.push(boxGeo(0.15, 0.16, len, c.x - 0.76, 0.285, c.z));
        railSteel.push(boxGeo(0.15, 0.16, len, c.x + 0.76, 0.285, c.z));
      }
    };
    if (needX) buildAxis(true);
    if (needZ) buildAxis(false);
  }

  // ---------------- materials & merged meshes
  const asphaltMat = new THREE.MeshStandardMaterial({ map: makeAsphaltTexture(), roughness: 0.94, metalness: 0.02 });
  const ringMat = new THREE.MeshStandardMaterial({ color: 0x363d43, roughness: 0.94, metalness: 0.02 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf4f1e6, roughness: 0.72, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xf1c13b, roughness: 0.72, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const curbMat = new THREE.MeshStandardMaterial({ color: 0xcfc9bb, roughness: 0.92 });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0xbfb9aa, roughness: 0.93, side: THREE.DoubleSide });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x97a3ab, roughness: 0.42, metalness: 0.65 });
  const greenMat = new THREE.MeshStandardMaterial({ color: 0x6f9a55, roughness: 1 });
  const railBedMat = new THREE.MeshStandardMaterial({ color: 0x6e665c, roughness: 1 });
  const railTieMat = new THREE.MeshStandardMaterial({ color: 0x5b4332, roughness: 0.94 });
  const railSteelMat = new THREE.MeshStandardMaterial({ color: 0xa8b0b6, roughness: 0.34, metalness: 0.72 });

  addMerged(group, railBed, railBedMat, { receive: true });
  addMerged(group, railTies, railTieMat);
  addMerged(group, railSteel, railSteelMat, { cast: true, receive: true });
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
  const signTexCache = new Map();
  const signTex = (key, build) => {
    if (!signTexCache.has(key)) signTexCache.set(key, build());
    return signTexCache.get(key);
  };
  const makePoster = (tex, size, round = false) => {
    const sm = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, metalness: 0.05, side: THREE.DoubleSide });
    const geo = round ? new THREE.CircleGeometry(size / 2, 26) : new THREE.PlaneGeometry(size, size);
    const m = new THREE.Mesh(geo, sm);
    m.castShadow = true;
    return m;
  };
  const speedSigns = { speed20: '20', speed40: '40', speed60: '60', speedend: '60' };
  for (const node of game.nodes.values()) {
    if (node.kind !== 'tile' || !node.sign) continue;
    const g = new THREE.Group();
    // Signs on a bridge stand on the deck, not on the river bed.
    g.position.set(node.x, node.elev || 0, node.z);
    let axis = 'x';
    for (const eid of game.out.get(node.id) || []) {
      const e = game.edges.get(eid);
      if (e && e.type === 'road') { axis = e.axis; break; }
    }
    const px = axis === 'x' ? 3.05 : 3.62;
    const pz = axis === 'x' ? 3.62 : 3.05;
    // Default face looks along oncoming traffic on the right-hand shoulder
    // (same rule as CityGame._signYaw); signRot adds the player's 90° twist
    // from the inspector / R key.
    const faceYaw = ((((axis === 'x' ? 3 : 0) + (node.signRot || 0)) % 4 + 4) % 4) * Math.PI / 2;
    const metal = metalMat;
    const pole = (h) => addCyl(g, 0.062, 0.082, h, metal, px, h / 2, pz, { seg: 7 });
    // GLTF pack signs replace the procedural poster whenever the pack has a
    // matching node. Traffic lights, speed limits and STOP remain procedural.
    if (node.sign !== 'signal' && hasSignModel(node.sign)) {
      const inst = createSignInstance(node.sign);
      if (inst) {
        const h = inst.userData.height || 1;
        const base = 2.35;
        pole(base + h * 0.45);
        inst.position.set(px, base, pz + 0.05);
        inst.rotation.y = faceYaw;
        g.add(inst);
        group.add(g);
        continue;
      }
    }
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
    } else if (speedSigns[node.sign]) {
      pole(2.55);
      const num = speedSigns[node.sign];
      const tex = node.sign === 'speedend'
        ? signTex('speedend', () => signTexture(num, {
            round: true, bg: '#f7f4ec', fg: '#4a4f55', border: '#8e959c', width: 256, height: 256,
            decor: (ctx, w, h) => {
              ctx.strokeStyle = '#6f767d'; ctx.lineWidth = w * 0.055;
              ctx.beginPath(); ctx.moveTo(w * 0.2, h * 0.8); ctx.lineTo(w * 0.8, h * 0.2); ctx.stroke();
            },
          }))
        : signTex(`speed${num}`, () => signTexture(num, {
            round: true, bg: '#f7f4ec', fg: '#1c2024', border: '#c22828', width: 256, height: 256,
          }));
      const poster = makePoster(tex, 1.12, true);
      poster.position.set(px, 2.55, pz); poster.rotation.y = faceYaw; g.add(poster);
    } else if (node.sign === 'main') {
      pole(2.8);
      const tex = signTex('main', () => signTexture('ГЛАВНАЯ', { bg: '#1c6eb5', fg: '#ffffff', border: '#ffd463', sub: 'ДОРОГА', width: 384, height: 256 }));
      const pl = makePoster(tex, 1.55);
      pl.scale.y = 0.72;
      pl.position.set(px, 2.72, pz); pl.rotation.y = faceYaw; g.add(pl);
    } else if (node.sign === 'yield') {
      pole(2.6);
      const tri = (size, color, z) => {
        const s = new THREE.Shape();
        s.moveTo(-size * 0.62, size * 0.5); s.lineTo(size * 0.62, size * 0.5); s.lineTo(0, -size * 0.62); s.closePath();
        const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshStandardMaterial({ color, roughness: 0.55, side: THREE.DoubleSide }));
        m.position.set(px, 2.7, pz + z); m.rotation.y = faceYaw; m.castShadow = true; return m;
      };
      g.add(tri(1.25, 0xc22828, 0));
      g.add(tri(0.92, 0xf7f4ec, 0.012));
    } else if (node.sign === 'stop') {
      pole(2.55);
      const tex = signTex('stop', () => signTexture('STOP', { bg: '#be1f23', fg: '#ffffff', border: '#f7f4ec', width: 256, height: 256 }));
      const disc = makePoster(tex, 1.24, true);
      disc.geometry = new THREE.CircleGeometry(0.62, 8);
      disc.position.set(px, 2.6, pz); disc.rotation.y = faceYaw; g.add(disc);
    } else if (node.sign === 'noparking') {
      pole(2.5);
      const tex = signTex('noparking', () => signTexture('P', {
        round: true, bg: '#1c6eb5', fg: '#ffffff', border: '#c22828', width: 256, height: 256,
        decor: (ctx, w, h) => {
          ctx.strokeStyle = '#c22828'; ctx.lineWidth = w * 0.09;
          ctx.beginPath(); ctx.moveTo(w * 0.18, h * 0.82); ctx.lineTo(w * 0.82, h * 0.18); ctx.stroke();
        },
      }));
      const disc = makePoster(tex, 1.14, true);
      disc.position.set(px, 2.5, pz); disc.rotation.y = faceYaw; g.add(disc);
    } else {
      // Informational plates: crosswalk, children, roadworks.
      const info = {
        crosswalk: { text: 'ПЕРЕХОД', bg: '#1c6eb5', fg: '#ffffff', border: '#f7f4ec', sub: '' },
        children: { text: 'ДЕТИ', bg: '#f2c536', fg: '#20242a', border: '#20242a', sub: '' },
        roadworks: { text: 'РЕМОНТ', bg: '#e8871e', fg: '#20242a', border: '#20242a', sub: '' },
      }[node.sign];
      if (!info) continue;
      pole(2.6);
      const tex = signTex(node.sign, () => signTexture(info.text, { ...info, width: 320, height: 240 }));
      const pl = makePoster(tex, 1.2);
      pl.position.set(px, 2.62, pz); pl.rotation.y = faceYaw; g.add(pl);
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
