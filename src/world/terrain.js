import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, fbm2, hash2i, lerp, smoothstep, valueNoise2 } from '../core/utils.js';

const TILE = 1000;
const srgbToLinear = v => v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
const SEG = 24;

function makeNoiseTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(128, 128);
  for (let i = 0; i < 128 * 128; i++) {
    const v = 200 + Math.random() * 55;
    img.data[i * 4] = v; img.data[i * 4 + 1] = v; img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(90, 90);
  return tex;
}

function makeWaterTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#16323f';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * 256, y = Math.random() * 256;
    const a = 0.02 + Math.random() * 0.08;
    ctx.strokeStyle = `rgba(150,200,220,${a})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, 4 + Math.random() * 22, 0.2, 1.4);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(30, 30);
  return tex;
}

function treeGeometry(kind) {
  const parts = [];
  if (kind === 'spruce') {
    const trunk = new THREE.CylinderGeometry(0.22, 0.34, 4, 6);
    trunk.translate(0, 2, 0);
    parts.push(trunk);
    for (let i = 0; i < 3; i++) {
      const r = 2.6 - i * 0.6;
      const cone = new THREE.ConeGeometry(r, 5.2 - i * 0.7, 7);
      cone.translate(0, 4.2 + i * 2.6, 0);
      parts.push(cone);
    }
  } else if (kind === 'pine') {
    const trunk = new THREE.CylinderGeometry(0.18, 0.3, 6, 5);
    trunk.translate(0, 3, 0);
    parts.push(trunk);
    for (let i = 0; i < 2; i++) {
      const cone = new THREE.ConeGeometry(2.2 - i * 0.5, 3.2, 6);
      cone.translate(0, 7 + i * 2.2, 0);
      parts.push(cone);
    }
  } else {
    const trunk = new THREE.CylinderGeometry(0.16, 0.28, 5, 5);
    trunk.translate(0, 2.5, 0);
    parts.push(trunk);
    for (let i = 0; i < 3; i++) {
      const s = new THREE.IcosahedronGeometry(2.1 - i * 0.25, 0);
      s.scale(1, 0.8, 1);
      s.translate((i - 1) * 0.9, 5.4 + i * 0.8, (i % 2) * 0.7);
      parts.push(s);
    }
  }
  const g = mergeGeometries(parts.map(p => p.toNonIndexed()), false);
  for (const p of parts) p.dispose();
  return g;
}

export class Terrain {
  constructor(scene, line, quality = 'medium', season = 'summer') {
    this.scene = scene;
    this.line = line;
    this.season = season;
    this.tiles = new Map();
    this.quality = quality;
    this.viewDist = { low: 1900, medium: 2700, high: 3400, ultra: 4200 }[quality] || 2700;
    this.maxBuilds = { low: 1, medium: 2, high: 2, ultra: 3 }[quality] || 2;
    this.noiseTex = makeNoiseTexture();
    this.waterTex = makeWaterTexture();
    this.tileGroup = new THREE.Group();
    this.scene.add(this.tileGroup);

    // route samples for fast proximity queries
    const stride = 4; // ~40 m
    this.routeSamples = [];
    for (let i = 0; i < line.n; i += stride) {
      this.routeSamples.push({ x: line.px[i], z: line.pz[i], y: line.py[i], tx: line.tx[i], tz: line.tz[i], s: line.ps[i] });
    }
    this.sampleGrid = new Map();
    this.gridCell = 250;
    this.routeSamples.forEach((p, i) => {
      const key = Math.floor(p.x / this.gridCell) + ',' + Math.floor(p.z / this.gridCell);
      let arr = this.sampleGrid.get(key);
      if (!arr) this.sampleGrid.set(key, arr = []);
      arr.push(i);
    });

    // water plane (lakes) - follows player
    this.water = new THREE.Mesh(
      new THREE.PlaneGeometry(16000, 16000, 1, 1),
      new THREE.MeshStandardMaterial({
        color: 0x17313d, roughness: 0.08, metalness: 0.55, transparent: true, opacity: 0.94,
        map: this.waterTex,
      })
    );
    this.water.rotation.x = -Math.PI / 2;
    this.water.position.y = 0.0;
    this.water.receiveShadow = false;
    this.scene.add(this.water);

    // river surfaces at bridges
    this.riverGroup = new THREE.Group();
    this.scene.add(this.riverGroup);
    for (const br of line.bridges) {
      const y = br.y - 11.5;
      const g = new THREE.PlaneGeometry(br.width + 140, 1100);
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({
        color: 0x1b3b47, roughness: 0.1, metalness: 0.5, transparent: true, opacity: 0.95, map: this.waterTex,
      }));
      m.rotation.x = -Math.PI / 2;
      m.rotation.z = Math.atan2(-line.sample(br.s, {}).tx, line.sample(br.s, {}).tz) + Math.PI / 2;
      m.position.set(br.x, y, br.z);
      this.riverGroup.add(m);
    }

    // forest instancing
    this.forestGroup = new THREE.Group();
    this.scene.add(this.forestGroup);
    const spruceMat = new THREE.MeshStandardMaterial({ color: 0x2f4a33, roughness: 0.92, metalness: 0 });
    const birchMat = new THREE.MeshStandardMaterial({ color: 0x4d6b3e, roughness: 0.9, metalness: 0 });
    const pineMat = new THREE.MeshStandardMaterial({ color: 0x37543a, roughness: 0.92 });
    this.spruceGeo = treeGeometry('spruce');
    this.birchGeo = treeGeometry('birch');
    this.pineGeo = treeGeometry('pine');
    this.treeMeshes = {
      spruce: new THREE.InstancedMesh(this.spruceGeo, spruceMat, 3400),
      birch: new THREE.InstancedMesh(this.birchGeo, birchMat, 2200),
      pine: new THREE.InstancedMesh(this.pineGeo, pineMat, 2200),
    };
    for (const m of Object.values(this.treeMeshes)) {
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      m.count = 0;
      m.frustumCulled = false;
      m.castShadow = false;
      this.forestGroup.add(m);
    }
    this.lastForestX = 1e9; this.lastForestZ = 1e9;

    // snow color tint applied to tree materials when winter
    if (season === 'winter') {
      spruceMat.color.setHex(0xdfe8e8); birchMat.color.setHex(0xd9e2e2); pineMat.color.setHex(0xd6e2e4);
    }
  }

  regionAt(x, z) {
    const near = this.line.nearest(x, z, 14);
    const s = near.s;
    if (s < 250000) return 'kola';
    if (s < 900000) return 'karelia';
    if (s < 1400000) return 'northwest';
    return 'central';
  }

  baseHeight(x, z, region = 'karelia') {
    const amp = region === 'kola' ? 1.3 : region === 'karelia' ? 0.9 : region === 'northwest' ? 0.5 : 0.72;
    const n1 = fbm2(x * 0.00033, z * 0.00033, 4, 11);
    const n2 = fbm2(x * 0.0013, z * 0.0013, 3, 23);
    const ridgeN = fbm2(x * 0.0007 + 40, z * 0.0007, 3, 37);
    const ridge = 1 - Math.abs(ridgeN * 2 - 1);
    let h = 10 + n1 * 78 * amp + n2 * 15 * amp + ridge * 26 * amp;
    // rocky highlands in Kola
    if (region === 'kola') h += Math.max(0, fbm2(x * 0.0005, z * 0.0005, 3, 91) - 0.52) * 210;
    // lakes
    const lake = fbm2(x * 0.00075 + 120, z * 0.00075 - 60, 4, 51);
    const lakeMask = smoothstep(0.58, 0.7, lake);
    h = lerp(h, -4.5, lakeMask * 0.98);
    // narrow river channels
    const rv = Math.abs(fbm2(x * 0.0011 + 50, z * 0.0011, 3, 71) - 0.5);
    const riverMask = 1 - smoothstep(0.004, 0.02, rv);
    h = lerp(h, -3, riverMask * 0.85);
    // central fields are flatter
    if (region === 'central') h = lerp(h, 120 + n1 * 40, 0.18);
    return h;
  }

  samplesNear(x, z, radius) {
    const cs = this.gridCell;
    const r = Math.ceil(radius / cs);
    const cx = Math.floor(x / cs), cz = Math.floor(z / cs);
    const out = [];
    for (let i = -r; i <= r; i++) {
      for (let j = -r; j <= r; j++) {
        const arr = this.sampleGrid.get((cx + i) + ',' + (cz + j));
        if (arr) for (const k of arr) out.push(this.routeSamples[k]);
      }
    }
    return out;
  }

  // Full terrain height used by tiles and object placement.
  heightAt(x, z, near = null) {
    const region = this.regionAt(x, z);
    let h = this.baseHeight(x, z, region);
    const samples = near || this.samplesNear(x, z, 420);
    let bestD2 = Infinity, bestY = 0, bestS = 0;
    for (const p of samples) {
      const d2 = (p.x - x) ** 2 + (p.z - z) ** 2;
      if (d2 < bestD2) { bestD2 = d2; bestY = p.y; bestS = p.s; }
    }
    let flatWidth = 30, blendWidth = 330;
    if (bestS) {
      const st = this.line.stationAtS(bestS, 900);
      if (st) { flatWidth = 95; blendWidth = 420; }
    }
    if (bestD2 < blendWidth * blendWidth) {
      const d = Math.sqrt(bestD2);
      const w = 1 - smoothstep(flatWidth, blendWidth, d);
      h = lerp(h, bestY - 0.95, w * 0.99);
    }
    // bridge river valleys
    for (const br of this.line.bridges) {
      const dx = x - br.x, dz = z - br.z;
      const along = dx * (br.tx || 0) + dz * (br.tz || 1);
      const across = dx * (-(br.tz || 1)) + dz * (br.tx || 0);
      const m = (1 - smoothstep(br.width * 0.42, br.width * 0.72, Math.abs(along))) * (1 - smoothstep(160, 520, Math.abs(across)));
      if (m > 0.001) h = lerp(h, Math.min(h, br.y - 16), m);
    }
    return h;
  }

  isWater(x, z) { return this.heightAt(x, z) < 1.2; }

  colorAt(x, z, h, region) {
    const n = valueNoise2(x * 0.004, z * 0.004, 3);
    const n2 = valueNoise2(x * 0.02, z * 0.02, 5);
    let r, g, b;
    if (this.season === 'winter') {
      const snow = smoothstep(0.35, 0.7, n) * 0.85 + 0.15;
      r = lerp(0.32, 0.92, snow); g = lerp(0.34, 0.95, snow); b = lerp(0.34, 0.98, snow);
      if (n2 > 0.72) { r *= 0.78; g *= 0.8; b *= 0.82; }
    } else if (this.season === 'autumn') {
      const base = [[0.33, 0.34, 0.19], [0.42, 0.32, 0.16], [0.38, 0.36, 0.2], [0.3, 0.3, 0.18]][Math.floor(n * 4) % 4];
      r = base[0]; g = base[1]; b = base[2];
      if (n2 > 0.7) { r *= 0.82; g *= 0.85; b *= 0.9; }
    } else {
      const green = region === 'kola' ? 0.32 : 0.29;
      r = 0.17 + n * 0.1; g = green + n * 0.11; b = 0.13 + n * 0.07;
      if (n2 > 0.68) { r *= 0.72; g *= 0.78; b *= 0.72; }
      if (region === 'kola' && n2 < 0.28) { r = 0.38; g = 0.37; b = 0.34; }
      if (h < 2.2) { r = 0.24; g = 0.26; b = 0.18; }
    }
    if (h < 1.0) { r = 0.15; g = 0.2; b = 0.17; }
    return [r, g, b];
  }

  buildTile(tx, tz) {
    const cx = tx * TILE + TILE / 2;
    const cz = tz * TILE + TILE / 2;
    const region = this.regionAt(cx, cz);
    const samples = this.samplesNear(cx, cz, 1000);
    const geo = new THREE.PlaneGeometry(TILE, TILE, SEG, SEG);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) + cx;
      const z = pos.getZ(i) + cz;
      const h = this.heightAt(x, z, samples);
      pos.setY(i, h);
      const c = this.colorAt(x, z, h, region);
      colors[i * 3] = srgbToLinear(c[0]); colors[i * 3 + 1] = srgbToLinear(c[1]); colors[i * 3 + 2] = srgbToLinear(c[2]);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.97, metalness: 0,
      map: this.noiseTex,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(cx, 0, cz);
    mesh.receiveShadow = true;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    this.tileGroup.add(mesh);
    return mesh;
  }

  update(playerX, playerZ, force = false) {
    const radius = this.viewDist;
    const rTiles = Math.ceil(radius / TILE) + 1;
    const ptx = Math.floor(playerX / TILE), ptz = Math.floor(playerZ / TILE);
    let built = 0;

    // unload far tiles
    for (const [key, mesh] of this.tiles) {
      const [tx, tz] = key.split(',').map(Number);
      if (Math.hypot((tx - ptx) * TILE, (tz - ptz) * TILE) > radius + TILE * 2.2) {
        this.tileGroup.remove(mesh);
        mesh.geometry.dispose(); mesh.material.dispose();
        this.tiles.delete(key);
      }
    }

    // build closest missing tiles
    const wanted = [];
    for (let i = -rTiles; i <= rTiles; i++) {
      for (let j = -rTiles; j <= rTiles; j++) {
        const tx = ptx + i, tz = ptz + j;
        const d = Math.hypot(i * TILE, j * TILE);
        if (d > radius) continue;
        const key = tx + ',' + tz;
        if (this.tiles.has(key)) continue;
        wanted.push({ tx, tz, d });
      }
    }
    wanted.sort((a, b) => a.d - b.d);
    for (const w of wanted) {
      if (built >= (force ? 6 : this.maxBuilds)) break;
      const key = w.tx + ',' + w.tz;
      this.tiles.set(key, this.buildTile(w.tx, w.tz));
      built++;
    }

    // water follows player
    this.water.position.x = Math.round(playerX / 500) * 500;
    this.water.position.z = Math.round(playerZ / 500) * 500;
    this.waterTex.offset.x += 0.00012;
    this.waterTex.offset.y += 0.00007;

    // forest rebuild
    if (force || Math.hypot(playerX - this.lastForestX, playerZ - this.lastForestZ) > 170) {
      this.rebuildForest(playerX, playerZ);
      this.lastForestX = playerX; this.lastForestZ = playerZ;
    }
    return built;
  }

  rebuildForest(px, pz) {
    const counts = { spruce: 0, birch: 0, pine: 0 };
    const caps = { spruce: 3400, birch: 2200, pine: 2200 };
    const R = 1450;
    const cell = 26;
    const region = this.regionAt(px, pz);
    const winter = this.season === 'winter';
    const tmp = new THREE.Object3D();
    const rnd = (ix, iz, k) => hash2i(ix, iz, k);
    const startX = Math.floor((px - R) / cell), endX = Math.ceil((px + R) / cell);
    const startZ = Math.floor((pz - R) / cell), endZ = Math.ceil((pz + R) / cell);

    for (let ix = startX; ix <= endX; ix++) {
      for (let iz = startZ; iz <= endZ; iz++) {
        const x = ix * cell + rnd(ix, iz, 1) * cell;
        const z = iz * cell + rnd(ix, iz, 2) * cell;
        const dx = x - px, dz = z - pz;
        if (dx * dx + dz * dz > R * R) continue;
        const forest = fbm2(x * 0.0016, z * 0.0016, 3, 401);
        const density = forest * (region === 'kola' ? 0.7 : 0.95);
        if (rnd(ix, iz, 3) > density * 0.85) continue;
        // avoid track corridor
        const near = this.line.nearest(x, z, 2);
        if (near.dist < 24) continue;
        const h = this.heightAt(x, z);
        if (h < 1.6) continue;
        const st = this.line.stationAtS(near.s, 300);
        if (st && near.dist < 120) continue;
        const type = rnd(ix, iz, 4);
        const kind = type < 0.5 ? 'spruce' : type < 0.78 ? 'pine' : 'birch';
        if (counts[kind] >= caps[kind]) continue;
        const scale = 0.65 + rnd(ix, iz, 5) * 0.9;
        tmp.position.set(x, h - 0.15, z);
        tmp.rotation.set(0, rnd(ix, iz, 6) * Math.PI * 2, 0);
        tmp.scale.set(scale * (winter ? 0.9 : 1), scale, scale * (winter ? 0.9 : 1));
        tmp.updateMatrix();
        this.treeMeshes[kind].setMatrixAt(counts[kind]++, tmp.matrix);
      }
    }
    for (const [kind, mesh] of Object.entries(this.treeMeshes)) {
      mesh.count = counts[kind];
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
    }
  }

  setSeason(season) {
    this.season = season;
    // rebuild all visible tiles so colours update
    for (const [key, mesh] of this.tiles) {
      this.tileGroup.remove(mesh);
      mesh.geometry.dispose(); mesh.material.dispose();
      this.tiles.delete(key);
    }
    const winter = season === 'winter';
    this.treeMeshes.spruce.material.color.setHex(winter ? 0xdfe8e8 : 0x2f4a33);
    this.treeMeshes.pine.material.color.setHex(winter ? 0xd6e2e4 : 0x37543a);
    this.treeMeshes.birch.material.color.setHex(winter ? 0xd9e2e2 : 0x4d6b3e);
    this.lastForestX = 1e9;
  }
}
