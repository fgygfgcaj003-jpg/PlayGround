import * as THREE from 'three';
import { CHUNK_LENGTH } from './terrain.js';

function sceneTransform(dx, dz, yaw) {
  const c = Math.cos(yaw);
  const s = Math.sin(yaw);
  return { x: dx * c - dz * s, z: dx * s + dz * c };
}

export class World {
  constructor(scene, route, terrain, infrastructure, nature) {
    this.scene = scene;
    this.route = route;
    this.terrain = terrain;
    this.infrastructure = infrastructure;
    this.nature = nature;
    this.chunks = new Map();
    this.staticGroups = [...infrastructure.staticGroups, ...nature.staticGroups];
    this.waterMeshes = infrastructure.waterMeshes;
    this.range = 8;
    this.maxChunks = 16;
    this.trainS = 0;
    this.trainYaw = 0;
    this.trackY = 0;
    this.trainPoint = null;

    this.root = new THREE.Group();
    this.root.name = 'world';
    scene.add(this.root);
    this.staticRoot = new THREE.Group();
    this.staticRoot.name = 'static-world';
    this.root.add(this.staticRoot);
    this.chunkRoot = new THREE.Group();
    this.chunkRoot.name = 'route-chunks';
    this.root.add(this.chunkRoot);

    for (const group of this.staticGroups) this.staticRoot.add(group);
    for (const water of this.waterMeshes) this.staticRoot.add(water);
  }

  _chunkRange(s) {
    const center = Math.floor(s / CHUNK_LENGTH);
    return { min: center - this.range, max: center + this.range };
  }

  async preload(s, yaw, trackY, onProgress = null) {
    const p = this.route.pointAt(s);
    this.trainPoint = p;
    this.trainYaw = yaw;
    this.trackY = trackY;
    const center = Math.floor(s / CHUNK_LENGTH);
    const indices = [];
    for (let i = center - 2; i <= center + 2; i++) {
      if (i >= 0 && i * CHUNK_LENGTH < this.route.length) indices.push(i);
    }
    let done = 0;
    for (const index of indices) {
      if (!this.chunks.has(index)) this._createChunk(index);
      done++;
      if (onProgress) onProgress(done / indices.length);
      await new Promise(resolve => requestAnimationFrame(resolve));
    }
    this.update(s, yaw, trackY);
  }

  _createChunk(index) {
    if (this.chunks.has(index)) return;
    const group = new THREE.Group();
    group.name = `chunk-${index}`;
    group.userData.chunkIndex = index;

    const terrain = this.terrain.buildChunk(index);
    group.add(terrain);
    const track = this.infrastructure.buildTrackChunk(index);
    group.add(track);
    const road = this.infrastructure.buildRoadChunk(index);
    group.add(road);
    const nature = this.nature.buildChunk(index);
    group.add(nature);

    const centerS = index * CHUNK_LENGTH + CHUNK_LENGTH / 2;
    const center = this.route.pointAt(centerS);
    group.userData.centerS = centerS;
    group.userData.anchor = center;
    group.userData.terrain = terrain;
    group.userData.track = track;
    this.chunkRoot.add(group);
    this.chunks.set(index, group);
  }

  _disposeChunk(group) {
    group.traverse(obj => {
      if (obj.geometry) obj.geometry.dispose();
    });
    this.chunkRoot.remove(group);
  }

  update(s, yaw, trackY, warm = true) {
    const p = this.route.pointAt(s);
    this.trainS = s;
    this.trainYaw = yaw;
    this.trackY = trackY;
    this.trainPoint = p;
    const { min, max } = this._chunkRange(s);
    const center = Math.floor(s / CHUNK_LENGTH);

    for (const [index, group] of this.chunks) {
      if (index < min - 1 || index > max + 1) {
        this._disposeChunk(group);
        this.chunks.delete(index);
      }
    }

    // The two adjacent chunks are always present; the rest of the corridor
    // warms up one chunk per frame to avoid long hitches at speed.
    for (let i = center - 1; i <= center + 1; i++) {
      if (i < 0 || i * CHUNK_LENGTH >= this.route.length) continue;
      if (!this.chunks.has(i)) this._createChunk(i);
    }
    if (warm) {
      let built = false;
      for (let radius = 2; radius <= this.range && !built; radius++) {
        for (const i of [center - radius, center + radius]) {
          if (i < 0 || i * CHUNK_LENGTH >= this.route.length) continue;
          if (!this.chunks.has(i)) {
            this._createChunk(i);
            built = true;
            break;
          }
        }
      }
    }

    for (const group of this.chunks.values()) {
      const centerAnchor = group.userData.anchor;
      const t = sceneTransform(centerAnchor.x - p.x, centerAnchor.z - p.z, yaw);
      group.position.set(t.x, -trackY, t.z);
      group.rotation.y = centerAnchor.heading - yaw;
      group.visible = true;
    }

    for (const group of this.staticGroups) {
      const anchor = group.userData.anchor;
      if (!anchor) continue;
      const dx = anchor.x - p.x;
      const dz = anchor.z - p.z;
      const distSq = dx * dx + dz * dz;
      const visible = distSq < 6500 * 6500;
      group.visible = visible;
      if (!visible) continue;
      const t = sceneTransform(dx, dz, yaw);
      group.position.set(t.x, anchor.y - trackY, t.z);
      group.rotation.y = anchor.heading - yaw;
    }

    for (const water of this.waterMeshes) {
      const anchor = water.userData.anchor;
      if (!anchor) continue;
      const dx = anchor.x - p.x;
      const dz = anchor.z - p.z;
      const distSq = dx * dx + dz * dz;
      const visible = distSq < 7000 * 7000;
      water.visible = visible;
      if (!visible) continue;
      const t = sceneTransform(dx, dz, yaw);
      water.position.set(t.x, anchor.y - trackY, t.z);
      water.rotation.y = anchor.heading - yaw;
    }
  }

  setAtmosphere(time, sunDir, sunColor, skyColor, fogColor, fogDensity) {
    this.infrastructure.updateWater(time, sunDir, sunColor, skyColor, fogColor, fogDensity);
  }

  stationGroup(st) {
    return this.infrastructure.stations.find(g => g.userData.station === st);
  }

  crossingGroup(crossing) {
    return this.infrastructure.crossings.find(g => g.userData.crossing === crossing);
  }

  setCrossingState(group, closed, blinkOn) {
    if (!group) return;
    for (const { side, pivot } of group.userData.pivots || []) {
      pivot.rotation.z = closed ? 0 : side * 1.28;
    }
    for (const m of group.userData.lampMaterials || []) {
      m.emissiveIntensity = closed && blinkOn ? 3.2 : 0.25;
    }
    group.userData.barrierOpen = !closed;
  }
}
