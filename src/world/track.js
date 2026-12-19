import * as THREE from 'three';
import { PartBuilder, MAT } from '../trains/parts.js';
import { clamp } from '../core/utils.js';

const CHUNK = 500;

function addQuad(pos, a, b, c, d) {
  pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  pos.push(a.x, a.y, a.z, c.x, c.y, c.z, d.x, d.y, d.z);
}

function samplePoints(line, s0, s1, step = 10) {
  const pts = [];
  for (let s = s0; s <= s1 + 0.01; s += step) {
    const p = line.sample(Math.min(s, line.totalLength), {});
    pts.push({ x: p.x, y: p.y, z: p.z, rx: -p.tz, rz: p.tx, tx: p.tx, tz: p.tz, s: Math.min(s, line.totalLength) });
  }
  return pts;
}

function buildRailChunk(line, s0, s1, bridges) {
  const pts = samplePoints(line, s0, s1, 8);
  const ballPos = [], railPos = [];
  const offsets = [-5.4, -4.4, -2.45, 2.45, 4.4, 5.4];
  const ys = [-0.95, -0.42, -0.22, -0.22, -0.42, -0.95];

  const inBridge = (s) => bridges.some(b => Math.abs(s - b.s) < b.width * 0.5 + 2);

  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    // ballast cross-section
    for (let k = 0; k < offsets.length - 1; k++) {
      const o1 = offsets[k], o2 = offsets[k + 1], y1 = ys[k], y2 = ys[k + 1];
      const pa = { x: a.x + a.rx * o1, y: a.y + y1, z: a.z + a.rz * o1 };
      const pb = { x: a.x + a.rx * o2, y: a.y + y2, z: a.z + a.rz * o2 };
      const pc = { x: b.x + b.rx * o2, y: b.y + y2, z: b.z + b.rz * o2 };
      const pd = { x: b.x + b.rx * o1, y: b.y + y1, z: b.z + b.rz * o1 };
      addQuad(ballPos, pa, pb, pc, pd);
    }
  }

  // rails: four rails (two tracks)
  const railOffsets = [-2.05 - 0.76, -2.05 + 0.76, 2.05 - 0.76, 2.05 + 0.76];
  const rw = 0.045, rh = 0.16;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    if (inBridge((a.s + b.s) / 2)) continue;
    for (const ro of railOffsets) {
      const corners = (p) => [
        { x: p.x + p.rx * (ro - rw), y: p.y, z: p.z + p.rz * (ro - rw) },
        { x: p.x + p.rx * (ro + rw), y: p.y, z: p.z + p.rz * (ro + rw) },
        { x: p.x + p.rx * (ro + rw), y: p.y - rh, z: p.z + p.rz * (ro + rw) },
        { x: p.x + p.rx * (ro - rw), y: p.y - rh, z: p.z + p.rz * (ro - rw) },
      ];
      const ca = corners(a), cb = corners(b);
      // top
      addQuad(railPos, ca[0], ca[1], cb[1], cb[0]);
      // left
      addQuad(railPos, ca[0], cb[0], cb[3], ca[3]);
      // right
      addQuad(railPos, ca[1], ca[2], cb[2], cb[1]);
    }
  }

  const group = new THREE.Group();
  if (ballPos.length) {
    const bg = new THREE.BufferGeometry();
    bg.setAttribute('position', new THREE.Float32BufferAttribute(ballPos, 3));
    bg.computeVertexNormals();
    const bm = new THREE.Mesh(bg, MAT.matte.clone());
    bm.material.color.setHex(0xb8b0a2);
    bm.material.vertexColors = false;
    bm.receiveShadow = true;
    group.add(bm);
  }
  if (railPos.length) {
    const rg = new THREE.BufferGeometry();
    rg.setAttribute('position', new THREE.Float32BufferAttribute(railPos, 3));
    rg.computeVertexNormals();
    const rm = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ color: 0xaab3bd, roughness: 0.25, metalness: 0.95 }));
    group.add(rm);
  }

  // catenary wires
  const wirePos = [];
  const contactY = 6.0, messengerY = 7.15;
  const wireOffsets = [-2.05, 2.05];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    for (const wo of wireOffsets) {
      const a1 = a.x + a.rx * wo, a2 = a.z + a.rz * wo;
      const b1 = b.x + b.rx * wo, b2 = b.z + b.rz * wo;
      wirePos.push(a1, a.y + contactY, a2, b1, b.y + contactY, b2);
      wirePos.push(a1, a.y + messengerY, a2, b1, b.y + messengerY, b2);
      // droppers
      if (i % 2 === 0) wirePos.push(a1, a.y + contactY, a2, a1, a.y + messengerY, a2);
    }
  }
  const wg = new THREE.BufferGeometry();
  wg.setAttribute('position', new THREE.Float32BufferAttribute(wirePos, 3));
  const wires = new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: 0x2b323a, transparent: true, opacity: 0.85 }));
  group.add(wires);

  return group;
}

function buildBridge(br, line) {
  const group = new THREE.Group();
  const b = new PartBuilder();
  const half = br.width / 2;
  const type = br.type || 'truss';
  const steel = type === 'truss' ? 0x54636b : type === 'arch' ? 0x6a747c : 0x8f9498;
  const deckW = 11.2;
  // deck
  b.box(deckW, 0.55, br.width + 6, 0, -0.42, 0, 0x4a4f55);
  b.box(deckW - 0.6, 0.18, br.width + 4, 0, -0.08, 0, 0x5d646b);
  // piers
  for (const z of [-half, 0, half]) {
    b.box(deckW - 1.6, 26, 2.4, 0, -13.5, z, 0x7b7c78);
    b.box(deckW - 0.4, 0.8, 3.2, 0, 0.2, z, 0x6b6c68);
  }

  if (type === 'beam') {
    b.box(deckW + 0.2, 1.1, br.width + 4, 0, 0.2, 0, 0x8a8f94);
    for (const sx of [-1, 1]) {
      b.box(0.16, 1.0, br.width + 4, sx * (deckW / 2), 1.2, 0, 0x6a7077);
      for (let i = 0; i < 8; i++) b.box(0.12, 0.9, 0.12, sx * (deckW / 2), 0.75, -br.width / 2 + i * (br.width / 7), 0x6a7077);
    }
  } else if (type === 'arch') {
    for (const sx of [-1, 1]) {
      const arch = new THREE.TorusGeometry(br.width * 0.52, 0.34, 6, 22, Math.PI);
      const m = new THREE.Mesh(arch, new THREE.MeshStandardMaterial({ color: steel, roughness: 0.55, metalness: 0.55 }));
      m.position.set(sx * (deckW / 2 - 0.2), 0.4, 0);
      m.rotation.y = Math.PI / 2;
      group.add(m);
      for (let i = 0; i <= 6; i++) {
        const z = -br.width * 0.42 + i * (br.width * 0.14);
        const t = Math.abs(z) / (br.width * 0.52);
        const yh = Math.sqrt(Math.max(0, 1 - t * t)) * br.width * 0.52;
        b.box(0.14, yh + 0.3, 0.14, sx * (deckW / 2 - 0.2), 0.4 + yh / 2, z, steel);
      }
      b.box(0.2, 0.95, br.width + 4, sx * (deckW / 2), 1.15, 0, 0x6a7077);
    }
    for (let i = 0; i < 7; i++) {
      const z = -br.width * 0.42 + i * (br.width * 0.14);
      const t = Math.abs(z) / (br.width * 0.52);
      const yh = Math.sqrt(Math.max(0, 1 - t * t)) * br.width * 0.52 + 0.7;
      b.box(deckW - 0.4, 0.18, 0.22, 0, yh, z, steel);
    }
  } else {
    // truss
    const H = 8.6;
    for (const sx of [-1, 1]) {
      const x = sx * (deckW / 2 + 0.1);
      b.box(0.35, 0.4, br.width + 4, x, 0.35, 0, steel); // lower chord
      b.box(0.35, 0.4, br.width + 4, x, H, 0, steel); // upper chord
      const panels = Math.max(6, Math.round(br.width / 8));
      for (let i = 0; i <= panels; i++) {
        const z = -br.width / 2 + i * (br.width / panels);
        b.box(0.22, H, 0.22, x, H / 2 + 0.3, z, steel);
        if (i < panels) {
          const z2 = -br.width / 2 + (i + 1) * (br.width / panels);
          const len = Math.hypot(H, z2 - z);
          const ang = Math.atan2(H, z2 - z) * (i % 2 === 0 ? 1 : -1);
          b.box(0.16, 0.16, len, x, H / 2 + 0.3, (z + z2) / 2, steel, ang, 0, 0);
        }
      }
      // railing
      b.box(0.08, 0.08, br.width + 4, sx * (deckW / 2 - 0.25), 1.3, 0, 0x8a9299);
    }
    // top cross bracing
    const panels = Math.max(6, Math.round(br.width / 8));
    for (let i = 0; i <= panels; i += 2) {
      const z = -br.width / 2 + i * (br.width / panels);
      b.box(deckW + 0.6, 0.22, 0.22, 0, H + 0.2, z, steel);
      if (i + 2 <= panels) {
        const z2 = -br.width / 2 + Math.min(panels, i + 2) * (br.width / panels);
        const len = Math.hypot(deckW, z2 - z);
        b.box(len, 0.14, 0.14, 0, H + 0.2, (z + z2) / 2, steel, 0, Math.atan2(deckW, z2 - z), 0);
        b.box(len, 0.14, 0.14, 0, H + 0.2, (z + z2) / 2, steel, 0, -Math.atan2(deckW, z2 - z), 0);
      }
    }
  }
  const bm = b.build(MAT.matte.clone());
  bm.material.vertexColors = true;
  bm.material.color.setHex(0xffffff);
  bm.material.metalness = 0.35;
  bm.material.roughness = 0.6;
  group.add(bm);
  return group;
}

export class TrackManager {
  constructor(scene, line, terrain, quality = 'medium') {
    this.scene = scene;
    this.line = line;
    this.terrain = terrain;
    this.quality = quality;
    this.chunks = new Map();
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.chunkBack = 1300;
    this.chunkAhead = 2600;
    this.maxChunkBuilds = quality === 'low' ? 1 : 2;

    // ---- sleepers instanced ----
    this.sleeperGeo = new THREE.BoxGeometry(2.65, 0.16, 0.26);
    this.sleeperMat = new THREE.MeshStandardMaterial({ color: 0x8b897f, roughness: 0.95 });
    this.sleepers = new THREE.InstancedMesh(this.sleeperGeo, this.sleeperMat, 3600);
    this.sleepers.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.sleepers.count = 0; this.sleepers.frustumCulled = false;
    this.scene.add(this.sleepers);

    // ---- catenary poles instanced ----
    const pb = new PartBuilder();
    pb.cyl(0.12, 0.19, 8.2, 7, 5.8, 4.1, 0, 0x6b7178);
    pb.box(0.16, 0.16, 4.2, 3.75, 6.7, 0, 0x6b7178);
    pb.box(0.1, 0.1, 3.2, 4.7, 6.0, 0, 0x6b7178, 0, 0, 0.55);
    pb.box(0.3, 0.5, 0.3, 5.8, 0.25, 0, 0x7e8388);
    pb.box(0.09, 0.09, 1.6, 4.9, 6.7, 0, 0x7e8388);
    this.poleGeo = pb.build(MAT.matte).geometry;
    this.poles = new THREE.InstancedMesh(this.poleGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0.4 }), 120);
    this.poles.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.poles.count = 0; this.poles.frustumCulled = false;
    this.scene.add(this.poles);

    // ---- bridges ----
    this.bridgeGroup = new THREE.Group();
    this.scene.add(this.bridgeGroup);
    for (const br of line.bridges) {
      const g = buildBridge(br, line);
      const p = line.sample(br.s, {});
      g.position.set(p.x, p.y, p.z);
      g.rotation.y = Math.atan2(p.tx, p.tz);
      this.bridgeGroup.add(g);
    }

    // ---- signals ----
    this.signalSpacing = 2000;
    this.signalList = [];
    for (let s = 600; s < line.totalLength - 300; s += this.signalSpacing) this.signalList.push(s);
    for (const st of line.stations) {
      if (st.def.tier <= 3) {
        const sa = st.s - 550;
        if (sa > 300) this.signalList.push(sa);
        if (st.index < line.stations.length - 1) this.signalList.push(st.s + 350);
      }
    }
    this.signalList = [...new Set(this.signalList.map(s => Math.round(s / 50) * 50))].sort((a, b) => a - b);
    this.signalPool = [];
    this.signalActive = new Map();
    this.signalGroup = new THREE.Group();
    this.scene.add(this.signalGroup);
    for (let i = 0; i < 10; i++) this.signalPool.push(this._makeSignal());

    this._lastSleeperS = 1e9;
    this.getAspect = () => 'green';
    this.templates = { rail: buildRailChunk(line, 0, 0, line.bridges) };
  }

  _makeSignal() {
    const g = new THREE.Group();
    const b = new PartBuilder();
    b.box(0.28, 0.28, 0.28, 0, 0.4, 0, 0x4c5258);
    b.cyl(0.09, 0.12, 4.6, 7, 0, 2.5, 0, 0x7b8288);
    b.box(0.52, 1.35, 0.32, 0, 5.3, 0, 0x171b1f);
    b.box(0.7, 0.08, 0.5, 0, 6.0, 0, 0x20252a);
    // ladder
    b.box(0.03, 4.4, 0.03, -0.2, 2.5, 0.06, 0x555c63);
    b.box(0.03, 4.4, 0.03, -0.2, 2.5, -0.06, 0x555c63);
    // white backing board
    b.box(0.9, 1.75, 0.05, 0, 5.3, -0.18, 0xd8d8d0);
    const mesh = b.build(MAT.matte.clone());
    mesh.material.vertexColors = true; mesh.material.color.setHex(0xffffff);
    g.add(mesh);
    const lights = [];
    const colors = [0xff2a2a, 0xffb42a, 0x2aff7a];
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.MeshStandardMaterial({ color: 0x15181b, emissive: colors[i], emissiveIntensity: 0.05, roughness: 0.4 });
      const m = new THREE.Mesh(new THREE.CircleGeometry(0.15, 14), mat);
      m.position.set(0, 5.72 - i * 0.42, 0.165);
      g.add(m);
      lights.push(mat);
    }
    // Signal lamps are emissive; a real point light per signal is too expensive for mobile GPUs.
    const glow = new THREE.PointLight(0x2aff7a, 0, 16, 2);
    glow.position.set(0, 5.4, 0.5);
    glow.visible = false;
    g.add(glow);
    g.userData = { lights, glow };
    this.signalGroup.add(g);
    g.visible = false;
    return g;
  }

  _setSignalAspect(group, aspect) {
    const { lights, glow } = group.userData;
    const state = { red: [1, 0, 0], yellow: [0, 1, 0], green: [0, 0, 1] }[aspect] || [0, 0, 1];
    for (let i = 0; i < 3; i++) {
      lights[i].emissiveIntensity = state[i] ? 4.5 : 0.03;
      lights[i].color.setHex(state[i] ? [0xff2a2a, 0xffb42a, 0x2aff7a][i] : 0x15181b);
    }
    glow.color.setHex(aspect === 'red' ? 0xff2a2a : aspect === 'yellow' ? 0xffb42a : 0x2aff7a);
    glow.intensity = 0;
    glow.visible = false;
  }

  _buildChunk(ci) {
    const s0 = ci * CHUNK, s1 = Math.min(this.line.totalLength, s0 + CHUNK);
    const g = buildRailChunk(this.line, s0, s1, this.line.bridges);
    this.group.add(g);
    return g;
  }

  rebuildFurniture(playerS) {
    const line = this.line;
    const tmp = new THREE.Object3D();
    // sleepers within ±550 m
    const range = 560;
    let n = 0;
    const step = 0.58;
    const start = Math.max(0, Math.floor((playerS - range) / step) * step);
    const end = Math.min(line.totalLength, playerS + range);
    for (let s = start; s <= end && n < 3590; s += step) {
      const p = line.sample(s, {});
      const h = Math.atan2(p.tx, p.tz);
      for (const lat of [-2.05, 2.05]) {
        tmp.position.set(p.x + (-p.tz) * lat, p.y - 0.2, p.z + p.tx * lat);
        tmp.rotation.set(0, h, 0);
        tmp.scale.set(1, 1, 1);
        tmp.updateMatrix();
        this.sleepers.setMatrixAt(n++, tmp.matrix);
      }
    }
    this.sleepers.count = n;
    this.sleepers.instanceMatrix.needsUpdate = true;

    // catenary poles every 55 m on both outer sides
    let np = 0;
    const pstep = 55;
    const pstart = Math.floor((playerS - 700) / pstep) * pstep;
    for (let s = Math.max(0, pstart); s <= Math.min(line.totalLength, playerS + 800) && np < 118; s += pstep) {
      const p = line.sample(s, {});
      const h = Math.atan2(p.tx, p.tz);
      for (const side of [0, Math.PI]) {
        tmp.position.set(p.x, p.y - 0.2, p.z);
        tmp.rotation.set(0, h + side, 0);
        tmp.scale.set(1, 1, 1);
        tmp.updateMatrix();
        this.poles.setMatrixAt(np++, tmp.matrix);
      }
    }
    this.poles.count = np;
    this.poles.instanceMatrix.needsUpdate = true;
    this._lastSleeperS = playerS;
  }

  update(playerS, dt) {
    // track chunks
    for (const [ci, g] of this.chunks) {
      const cs = ci * CHUNK;
      if (cs + CHUNK < playerS - this.chunkBack || cs > playerS + this.chunkAhead) {
        this.group.remove(g);
        for (const c of g.children) {
          c.geometry?.dispose();
          if (c.material) { c.material.map?.dispose?.(); c.material.dispose?.(); }
        }
        this.chunks.delete(ci);
      }
    }
    const c0 = Math.max(0, Math.floor((playerS - this.chunkBack) / CHUNK));
    const c1 = Math.floor(Math.min(this.line.totalLength - 1, playerS + this.chunkAhead) / CHUNK);
    let built = 0;
    // prioritise nearest chunk ahead first
    const order = [];
    for (let ci = c0; ci <= c1; ci++) if (!this.chunks.has(ci)) order.push(ci);
    order.sort((a, b) => Math.abs(a * CHUNK + CHUNK / 2 - playerS) - Math.abs(b * CHUNK + CHUNK / 2 - playerS));
    for (const ci of order) {
      if (built >= this.maxChunkBuilds) break;
      this.chunks.set(ci, this._buildChunk(ci));
      built++;
    }

    if (Math.abs(playerS - this._lastSleeperS) > 70) this.rebuildFurniture(playerS);

    // signals
    const near = this.signalList.filter(s => Math.abs(s - playerS) < 2400);
    const key = near.join(',');
    if (key !== this._signalKey) {
      this._signalKey = key;
      for (const [, g] of this.signalActive) g.visible = false;
      this.signalActive.clear();
      let idx = 0;
      for (const s of near) {
        if (idx >= this.signalPool.length) break;
        const p = this.line.sample(s, {});
        const g = this.signalPool[idx++];
        // signal on right side for player's direction (dir +1)
        g.position.set(p.x + (-p.tz) * 4.3, p.y, p.z + p.tx * 4.3);
        g.rotation.y = Math.atan2(p.tx, p.tz);
        g.visible = true;
        this.signalActive.set(s, g);
      }
    }
    for (const [s, g] of this.signalActive) {
      const aspect = this.getAspect(s);
      if (g.userData.aspect !== aspect) {
        g.userData.aspect = aspect;
        this._setSignalAspect(g, aspect);
      }
    }
  }
}
