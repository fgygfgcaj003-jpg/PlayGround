import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CHUNK_LENGTH, ROAD_D, SECOND_TRACK_D } from './terrain.js';
import { clamp, fbm, mulberry32, smoothstep } from './math.js';
import { makeSignTexture } from './textures.js';

function paintGeometry(geo, color) {
  const count = geo.getAttribute('position').count;
  const colors = new Float32Array(count * 3);
  const c = new THREE.Color(color);
  for (let i = 0; i < count; i++) {
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

function buildSpruceGeometry() {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.16, 0.34, 3.0, 5);
  trunk.translate(0, 1.5, 0);
  parts.push(paintGeometry(trunk, '#4a3a29'));
  const tiers = [
    [2.9, 5.4, 4.3, '#263f2f'],
    [2.25, 4.6, 5.7, '#2c4934'],
    [1.55, 3.6, 7.0, '#315039']
  ];
  for (const [r, h, y, color] of tiers) {
    const cone = new THREE.ConeGeometry(r, h, 7, 1);
    cone.translate(0, y, 0);
    parts.push(paintGeometry(cone, color));
  }
  return mergeGeometries(parts, false);
}

function buildPineGeometry() {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.14, 0.32, 5.2, 5);
  trunk.translate(0, 2.6, 0);
  parts.push(paintGeometry(trunk, '#513d2a'));
  const tiers = [
    [2.6, 4.2, 6.1, '#2f4b31'],
    [2.0, 3.7, 7.7, '#365435'],
    [1.35, 3.0, 9.2, '#3c5b38']
  ];
  for (const [r, h, y, color] of tiers) {
    const cone = new THREE.ConeGeometry(r, h, 6, 1);
    cone.translate(0, y, 0);
    parts.push(paintGeometry(cone, color));
  }
  return mergeGeometries(parts, false);
}

function buildBirchGeometry() {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.12, 0.26, 6.2, 5);
  trunk.translate(0, 3.1, 0);
  parts.push(paintGeometry(trunk, '#cfc7b0'));
  const blobs = [
    [0, 6.6, 0, 2.3, 2.0, 2.1, '#5b6d3b'],
    [-1.1, 5.7, 0.4, 1.6, 1.5, 1.6, '#65783e'],
    [0.9, 5.9, -0.4, 1.5, 1.4, 1.4, '#536632'],
    [0.1, 7.7, 0.1, 1.5, 1.3, 1.5, '#6e7d45']
  ];
  for (const [x, y, z, sx, sy, sz, color] of blobs) {
    const ico = new THREE.IcosahedronGeometry(1, 0);
    ico.scale(sx, sy, sz);
    ico.translate(x, y, z);
    parts.push(paintGeometry(ico, color));
  }
  return mergeGeometries(parts, false);
}

function buildShrubGeometry() {
  const parts = [];
  for (let i = 0; i < 3; i++) {
    const ico = new THREE.IcosahedronGeometry(0.8, 0);
    ico.scale(1.1, 0.7, 1.1);
    ico.translate((i - 1) * 0.6, 0.45 + (i % 2) * 0.2, (i % 2) * 0.35);
    parts.push(paintGeometry(ico, i % 2 ? '#4b5b37' : '#59633d'));
  }
  return mergeGeometries(parts, false);
}

function buildRoofGeometry(w, d, h) {
  const hw = w / 2;
  const hd = d / 2;
  const verts = new Float32Array([
    -hw, 0, -hd, hw, 0, -hd, 0, h, -hd,
    -hw, 0, hd, hw, 0, hd, 0, h, hd,
    -hw, 0, -hd, 0, h, -hd, 0, h, hd,
    -hw, 0, -hd, 0, h, hd, -hw, 0, hd,
    hw, 0, -hd, hw, 0, hd, 0, h, hd,
    hw, 0, -hd, 0, h, hd, 0, h, -hd
  ]);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  geo.computeVertexNormals();
  return geo;
}

function localPoint(route, anchorS, s, d) {
  const anchor = route.pointAt(anchorS);
  const p = route.lateralAt(s, d);
  const dx = p.x - anchor.x;
  const dz = p.z - anchor.z;
  const c = Math.cos(anchor.heading);
  const sn = Math.sin(anchor.heading);
  return { x: dx * c - dz * sn, z: dx * sn + dz * c, heading: p.heading - anchor.heading };
}

export class Nature {
  constructor(route, terrain) {
    this.route = route;
    this.terrain = terrain;
    this.materials = {
      tree: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, flatShading: true }),
      rock: new THREE.MeshStandardMaterial({ color: '#777870', roughness: 1, flatShading: true }),
      rockDark: new THREE.MeshStandardMaterial({ color: '#555950', roughness: 1, flatShading: true }),
      wall: new THREE.MeshStandardMaterial({ color: '#b7aa96', roughness: 0.96 }),
      wallWood: new THREE.MeshStandardMaterial({ color: '#876a4d', roughness: 1 }),
      wallPale: new THREE.MeshStandardMaterial({ color: '#d2c8b5', roughness: 0.96 }),
      roof: new THREE.MeshStandardMaterial({ color: '#5b5148', roughness: 0.95 }),
      roofRed: new THREE.MeshStandardMaterial({ color: '#7a4036', roughness: 0.95 }),
      roofGreen: new THREE.MeshStandardMaterial({ color: '#465749', roughness: 0.95 }),
      dark: new THREE.MeshStandardMaterial({ color: '#2a302f', roughness: 0.9 }),
      window: new THREE.MeshStandardMaterial({ color: '#24363a', emissive: '#d1a15e', emissiveIntensity: 0.08, roughness: 0.3 }),
      fence: new THREE.MeshStandardMaterial({ color: '#6d6556', roughness: 1 }),
      asphalt: new THREE.MeshStandardMaterial({ color: '#555954', roughness: 0.98 }),
      dirt: new THREE.MeshStandardMaterial({ color: '#736b56', roughness: 1 }),
      steel: new THREE.MeshStandardMaterial({ color: '#5c635d', roughness: 0.7, metalness: 0.2 }),
      lamp: new THREE.MeshStandardMaterial({ color: '#fff0c7', emissive: '#ffc978', emissiveIntensity: 1.4 })
    };
    this.spruce = buildSpruceGeometry();
    this.pine = buildPineGeometry();
    this.birch = buildBirchGeometry();
    this.shrub = buildShrubGeometry();
    this.rockGeo = new THREE.DodecahedronGeometry(1, 0);
    this.staticGroups = this._buildVillages();
  }

  _buildVillages() {
    const groups = [];
    for (const v of this.route.villages) {
      groups.push(this.buildVillage(v));
    }
    return groups;
  }

  _seeded(s, salt = 0) {
    return mulberry32(Math.floor(s / 1000) * 7919 + salt * 3313 + 17);
  }

  buildChunk(index) {
    const centerS = index * CHUNK_LENGTH + CHUNK_LENGTH / 2;
    const group = new THREE.Group();
    const rng = this._seeded(centerS, 5);
    const region = this.route.region(centerS * 1000);
    const isTundra = region.key === 'tundra';
    const treeCount = Math.round((isTundra ? 50 : 180) + region.tree * (isTundra ? 100 : 330));
    const placements = [];
    for (let i = 0; i < treeCount * 2 && placements.length < treeCount; i++) {
      const s = centerS + (rng() - 0.5) * CHUNK_LENGTH;
      const d = (rng() * 2 - 1) * 1750;
      if (Math.abs(d) < 13) continue;
      if (Math.abs(d - ROAD_D) < 10) continue;
      if (Math.abs(d - SECOND_TRACK_D) < 7) continue;
      if (this.route.stationAt(s, 240) && d > 0 && d < 32) continue;
      const water = this.terrain.nearestWater(s, d);
      if (water) continue;
      const h = this.terrain.heightAt(s, d);
      if (h < 4) continue;
      const density = fbm(s * 0.0016 + 13, d * 0.0016 - 7, 3);
      if (density < (isTundra ? -0.42 : -0.2) && rng() > 0.2) continue;
      const slopeSample = this.terrain.heightAt(s, d + 7) - h;
      if (Math.abs(slopeSample) > 4.5 && rng() > 0.2) continue;
      placements.push({ s, d, h, rng: rng() });
    }

    const spruces = [];
    const pines = [];
    const birches = [];
    for (const p of placements) {
      const pnt = localPoint(this.route, centerS, p.s, p.d);
      const birchChance = isTundra ? 0.1 : 0.28;
      const type = p.rng < birchChance ? 'birch' : p.rng < 0.68 ? 'spruce' : 'pine';
      const scale = (isTundra ? 0.55 : 0.72) + p.rng * (isTundra ? 0.55 : 0.78);
      const item = { x: pnt.x, z: pnt.z, y: p.h, scale, rot: p.rng * Math.PI * 2, tint: 0.82 + p.rng * 0.25 };
      if (type === 'birch') birches.push(item);
      else if (type === 'pine') pines.push(item);
      else spruces.push(item);
    }

    const addTrees = (geo, items, cast = false) => {
      if (!items.length) return;
      const mesh = new THREE.InstancedMesh(geo, this.materials.tree, items.length);
      const dummy = new THREE.Object3D();
      const color = new THREE.Color();
      items.forEach((item, i) => {
        dummy.position.set(item.x, item.y, item.z);
        dummy.rotation.set(0, item.rot, 0);
        dummy.scale.setScalar(item.scale);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        color.setRGB(item.tint, item.tint, item.tint);
        mesh.setColorAt(i, color);
      });
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.castShadow = cast;
      mesh.receiveShadow = false;
      group.add(mesh);
    };
    addTrees(this.spruce, spruces);
    addTrees(this.pine, pines);
    addTrees(this.birch, birches);

    // Tundra shrubs and glacial boulders.
    if (isTundra || rng() > 0.62) {
      const shrubCount = isTundra ? 80 : 22;
      const shrubs = new THREE.InstancedMesh(this.shrub, this.materials.tree, shrubCount);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < shrubCount; i++) {
        const s = centerS + (rng() - 0.5) * CHUNK_LENGTH;
        const d = (rng() * 2 - 1) * 1700;
        if (Math.abs(d) < 12) continue;
        const h = this.terrain.heightAt(s, d);
        const p = localPoint(this.route, centerS, s, d);
        dummy.position.set(p.x, h, p.z);
        dummy.rotation.set(0, rng() * 6.28, 0);
        dummy.scale.setScalar(0.5 + rng() * 1.3);
        dummy.updateMatrix();
        shrubs.setMatrixAt(i, dummy.matrix);
      }
      shrubs.count = shrubCount;
      shrubs.instanceMatrix.needsUpdate = true;
      group.add(shrubs);
    }

    const rockCount = isTundra ? 45 : 16;
    const rocks = new THREE.InstancedMesh(this.rockGeo, this.materials.rock, rockCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < rockCount; i++) {
      const s = centerS + (rng() - 0.5) * CHUNK_LENGTH;
      const d = (rng() * 2 - 1) * 1850;
      const h = this.terrain.heightAt(s, d);
      const p = localPoint(this.route, centerS, s, d);
      const sc = 0.35 + rng() * (isTundra ? 2.4 : 1.1);
      dummy.position.set(p.x, h + sc * 0.25, p.z);
      dummy.rotation.set(rng() * 0.4, rng() * 6.28, rng() * 0.3);
      dummy.scale.set(sc * (0.8 + rng() * 0.6), sc, sc * (0.8 + rng() * 0.6));
      dummy.updateMatrix();
      rocks.setMatrixAt(i, dummy.matrix);
    }
    rocks.instanceMatrix.needsUpdate = true;
    group.add(rocks);
    return group;
  }

  buildVillage(v) {
    const group = new THREE.Group();
    const anchor = this.route.pointAt(v.s);
    const anchorY = this.terrain.heightAt(v.s, v.d);
    group.userData.kind = 'village';
    group.userData.village = v;
    group.userData.anchor = { x: anchor.x, z: anchor.z, y: anchorY, heading: anchor.heading };
    const rng = mulberry32(Math.floor(v.s) * 17 + v.name.length * 977 + 3);
    const isCity = v.kind === 'city';
    const isTown = v.kind === 'town';
    const count = Math.round(v.size * (isCity ? 1.4 : 1));
    const wallA = [];
    const wallB = [];
    const wood = [];
    const roofs = [];
    const roofsRed = [];
    const roofsGreen = [];
    const darks = [];
    const windows = [];
    const fences = [];
    const streetLen = Math.min(480, 120 + count * 12);
    const spread = streetLen / 2;

    // Village street.
    const street = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.08, streetLen + 80), this.materials.dirt);
    street.position.set(0, 0.02, 0);
    street.receiveShadow = true;
    group.add(street);

    for (let i = 0; i < count; i++) {
      const side = i % 2 ? 1 : -1;
      const lz = -spread + (i / Math.max(1, count - 1)) * spread * 2 + (rng() - 0.5) * 22;
      const lx = side * (13 + rng() * (isTown ? 55 : 34));
      const s = v.s + lz;
      const d = v.d + lx;
      const p = localPoint(this.route, v.s, s, d);
      const y = this.terrain.heightAt(s, d) - anchorY;
      const rot = (rng() - 0.5) * 0.35 + (rng() > 0.8 ? Math.PI / 2 : 0);
      const w = 5.4 + rng() * (isCity ? 5 : 3.8);
      const depth = 5.8 + rng() * (isCity ? 7 : 4.2);
      const h = isCity ? 8 + rng() * 18 : 2.7 + rng() * 2.2;
      const wallMat = isCity || rng() < 0.42 ? 'brick' : rng() < 0.55 ? 'wood' : 'pale';
      const wallGeo = new THREE.BoxGeometry(w, h, depth);
      wallGeo.rotateY(rot);
      wallGeo.translate(p.x, y + h / 2, p.z);
      if (wallMat === 'brick') wallA.push(wallGeo);
      else if (wallMat === 'wood') wood.push(wallGeo);
      else wallB.push(wallGeo);

      if (isCity && h > 12) {
        // A second, smaller block for a more urban silhouette.
        const towerGeo = new THREE.BoxGeometry(w * 0.72, h * 0.5, depth * 0.7);
        towerGeo.rotateY(rot);
        towerGeo.translate(p.x, y + h + h * 0.25, p.z);
        wallA.push(towerGeo);
      } else {
        const roofGeo = buildRoofGeometry(w + 1.1, depth + 1.0, 1.8 + rng() * 1.4);
        roofGeo.rotateY(rot);
        roofGeo.translate(p.x, y + h, p.z);
        const rr = rng();
        if (rr < 0.35) roofsRed.push(roofGeo);
        else if (rr < 0.7) roofsGreen.push(roofGeo);
        else roofs.push(roofGeo);
        const chimney = new THREE.BoxGeometry(0.55, 1.4, 0.55);
        chimney.translate(p.x + w * 0.22, y + h + 1.6, p.z + depth * 0.16);
        darks.push(chimney);
      }

      // Windows and doors facing the street.
      const faceX = p.x + Math.cos(rot) * (w / 2 + 0.03);
      for (let k = 0; k < (isCity ? 4 : 2); k++) {
        const win = new THREE.BoxGeometry(0.06, 1.05, 0.85);
        win.translate(faceX, y + 1.65 + k * 1.7, p.z + (k - 1) * depth * 0.25);
        windows.push(win);
      }
      const door = new THREE.BoxGeometry(0.08, 2.0, 0.95);
      door.translate(faceX, y + 1.0, p.z + depth * 0.27);
      darks.push(door);

      if (rng() > 0.35) {
        const fenceLen = w + 4 + rng() * 5;
        for (let f = 0; f < 4; f++) {
          const fence = new THREE.BoxGeometry(0.09, 0.9, 0.09);
          fence.translate(faceX + 1.5, y + 0.45, p.z - fenceLen / 2 + f * fenceLen / 3);
          fences.push(fence);
        }
      }
    }

    const addMerged = (geos, mat, cast = true) => {
      if (!geos.length) return;
      const mesh = new THREE.Mesh(mergeGeometries(geos, false), mat);
      mesh.castShadow = cast;
      mesh.receiveShadow = true;
      group.add(mesh);
    };
    addMerged(wallA, this.materials.wall);
    addMerged(wallB, this.materials.wallPale);
    addMerged(wood, this.materials.wallWood);
    addMerged(roofs, this.materials.roof);
    addMerged(roofsRed, this.materials.roofRed);
    addMerged(roofsGreen, this.materials.roofGreen);
    addMerged(darks, this.materials.dark);
    addMerged(windows, this.materials.window, false);
    addMerged(fences, this.materials.fence, false);

    // Village name sign.
    const tex = makeSignTexture(v.name, {
      width: 640, height: 200, fontSize: 96,
      background: '#23302e', accent: '#b49a58'
    });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.3), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false }));
    sign.position.set(0, 3.0, spread + 20);
    group.add(sign);
    const posts = [];
    for (const x of [-1.8, 1.8]) {
      const p = new THREE.BoxGeometry(0.12, 2.5, 0.12);
      p.translate(x, 1.25, spread + 20);
      posts.push(p);
    }
    addMerged(posts, this.materials.dark, false);

    // Street lamps and a bus shelter.
    const lamps = [];
    for (let z = -spread; z <= spread; z += 48) {
      for (const side of [-1, 1]) {
        const pole = new THREE.CylinderGeometry(0.08, 0.12, 4.2, 6);
        pole.translate(side * 4.0, 2.1, z);
        lamps.push(pole);
      }
    }
    addMerged(lamps, this.materials.steel, false);
    const shelter = new THREE.BoxGeometry(4.5, 2.6, 2.2);
    shelter.translate(-5.2, 1.3, spread - 12);
    const shelterMesh = new THREE.Mesh(shelter, this.materials.window);
    shelterMesh.castShadow = true;
    group.add(shelterMesh);

    return group;
  }
}
