import * as THREE from 'three';
import { clamp, fbm, fbmValue, gaussian, lerp, ridged, smoothstep } from './math.js';

export const CHUNK_LENGTH = 600;
export const TRACK_D = 0;
export const SECOND_TRACK_D = -4.6;
export const ROAD_D = 74;
export const GAUGE = 1.52;

const LATERAL = [
  -4000, -3250, -2650, -2150, -1750, -1420, -1140, -900, -710, -560,
  -440, -345, -268, -205, -152, -110, -78, -54, -36, -23,
  -13, -6, 0, 6, 13, 23, 36, 54, 78, 110,
  152, 205, 268, 345, 440, 560, 710, 900, 1140, 1420,
  1750, 2150, 2650, 3250, 4000
];

const PALETTE = {
  tundra: new THREE.Color('#77765a'),
  tundraMoss: new THREE.Color('#5e6848'),
  tundraDry: new THREE.Color('#8d8765'),
  taiga: new THREE.Color('#4d6448'),
  taigaDark: new THREE.Color('#334936'),
  lakes: new THREE.Color('#526a4d'),
  ladoga: new THREE.Color('#5f7053'),
  valdai: new THREE.Color('#747a57'),
  plains: new THREE.Color('#81825d'),
  fieldA: new THREE.Color('#8b8757'),
  fieldB: new THREE.Color('#6f794b'),
  fieldC: new THREE.Color('#9a8d63'),
  rock: new THREE.Color('#76766d'),
  rockDark: new THREE.Color('#545750'),
  snow: new THREE.Color('#eef1ed'),
  sand: new THREE.Color('#a49b7f'),
  mud: new THREE.Color('#5f5a4a')
};

function makeDetailMaps() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const height = new Float32Array(size * size);
  const noise = (x, y, oct, scale) => fbmValue(x * scale, y * scale, oct, 2.02, 0.52);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const u = x / size;
      const v = y / size;
      // Tileable-ish mix using wrapped coordinates.
      const n1 = noise(u, v, 5, 13.0);
      const n2 = noise(u + 0.37, v + 0.71, 3, 41.0);
      const grain = noise(u + 0.11, v + 0.29, 2, 127.0);
      const value = 0.78 + n1 * 0.13 + n2 * 0.055 + grain * 0.035;
      const r = clamp(value + n2 * 0.02, 0.45, 1);
      const g = clamp(value + n1 * 0.015, 0.45, 1);
      const b = clamp(value - n2 * 0.02, 0.45, 1);
      img.data[i] = Math.round(r * 255);
      img.data[i + 1] = Math.round(g * 255);
      img.data[i + 2] = Math.round(b * 255);
      img.data[i + 3] = 255;
      height[y * size + x] = n1 * 0.65 + n2 * 0.25 + grain * 0.1;
    }
  }
  ctx.putImageData(img, 0, 0);
  const color = new THREE.CanvasTexture(colorCanvas);
  color.colorSpace = THREE.SRGBColorSpace;
  color.wrapS = color.wrapT = THREE.RepeatWrapping;
  color.anisotropy = 4;

  const normalCanvas = document.createElement('canvas');
  normalCanvas.width = size;
  normalCanvas.height = size;
  const nctx = normalCanvas.getContext('2d');
  const normalImg = nctx.createImageData(size, size);
  const strength = 2.7;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const xl = (x - 1 + size) % size;
      const xr = (x + 1) % size;
      const yu = (y - 1 + size) % size;
      const yd = (y + 1) % size;
      const dx = (height[y * size + xr] - height[y * size + xl]) * strength;
      const dy = (height[yd * size + x] - height[yu * size + x]) * strength;
      const nx = -dx;
      const ny = dy;
      const nz = 1;
      const len = Math.hypot(nx, ny, nz);
      const i = (y * size + x) * 4;
      normalImg.data[i] = Math.round((nx / len * 0.5 + 0.5) * 255);
      normalImg.data[i + 1] = Math.round((ny / len * 0.5 + 0.5) * 255);
      normalImg.data[i + 2] = Math.round((nz / len * 0.5 + 0.5) * 255);
      normalImg.data[i + 3] = 255;
    }
  }
  nctx.putImageData(normalImg, 0, 0);
  const normal = new THREE.CanvasTexture(normalCanvas);
  normal.wrapS = normal.wrapT = THREE.RepeatWrapping;
  normal.anisotropy = 4;
  return { color, normal };
}

export class Terrain {
  constructor(route) {
    this.route = route;
    this.step = route.step;
    this.count = route.count;
    this.trackY = new Float32Array(this.count);
    this.roadY = new Float32Array(this.count);
    this.lakes = route.lakes.map(l => ({ ...l }));
    this.bridges = route.bridges.map(b => ({ ...b }));
    this.crossings = route.crossings.map(c => ({ ...c }));
    this.detail = makeDetailMaps();
    this.material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: this.detail.color,
      normalMap: this.detail.normal,
      normalScale: new THREE.Vector2(0.42, 0.42),
      roughness: 0.98,
      metalness: 0,
      dithering: true
    });
    this.prefault = 0;
    this._buildProfiles();
    this._waterLevels();
  }

  _rawBase(s, d) {
    const p = this.route.lateralAt(s, d);
    const km = s / 1000;
    const x = p.x;
    const z = p.z;
    let h = 32 + fbm(x * 0.00011, z * 0.00011, 4) * 25 + fbm(x * 0.00043, z * 0.00043, 3) * 7;
    const ad = Math.abs(d);

    if (km < 330) {
      h += 22 + fbm(x * 0.00032, z * 0.00032, 4) * 42 + ridged(x * 0.00055, z * 0.00055, 3) * 34;
      h += smoothstep(250, 2100, ad) * (40 + fbm(x * 0.00026, z * 0.00026, 3) * 55);
      // Khibiny and Lovozero massifs; the railway passes through their valleys.
      const khib = Math.exp(-Math.pow((km - 228) / 105, 2));
      const east = smoothstep(800, 3700, d);
      const west = smoothstep(-900, -3500, d);
      h += khib * east * (330 + 560 * ridged(x * 0.0007 + 4, z * 0.0007 - 2, 4));
      h += khib * west * (170 + 250 * ridged(x * 0.0008 - 1, z * 0.0008 + 5, 3));
      h += gaussian(km, d, 45, 1600, 75, 1100) * 120;
    } else if (km < 600) {
      h += 10 + fbm(x * 0.00026, z * 0.00026, 4) * 32 + ridged(x * 0.0008, z * 0.0008, 3) * 12;
      h += smoothstep(500, 2300, ad) * fbm(x * 0.0002 + 2, z * 0.0002, 3) * 38;
    } else if (km < 1180) {
      h += 8 + fbm(x * 0.00022, z * 0.00022, 4) * 27 + ridged(x * 0.00075, z * 0.00075, 3) * 15;
      h += smoothstep(800, 2800, ad) * 22;
    } else if (km < 1480) {
      h += 3 + fbm(x * 0.00025, z * 0.00025, 4) * 20;
    } else if (km < 1780) {
      h += 25 + fbm(x * 0.00024, z * 0.00024, 4) * 35 + smoothstep(1000, 3000, ad) * 18;
    } else {
      h += 30 + fbm(x * 0.0002, z * 0.0002, 4) * 27;
    }
    return h;
  }

  _buildProfiles() {
    const raw = new Float32Array(this.count);
    const rawRoad = new Float32Array(this.count);
    for (let i = 0; i < this.count; i++) {
      const s = i * this.step;
      raw[i] = this._rawBase(s, 0);
      rawRoad[i] = this._rawBase(s, ROAD_D);
    }
    // Track formation: broad smoothing plus a conservative grade limiter.
    let a = raw;
    for (let pass = 0; pass < 4; pass++) {
      const b = new Float32Array(this.count);
      const radius = pass === 0 ? 18 : 8;
      for (let i = 0; i < this.count; i++) {
        let sum = 0;
        let n = 0;
        for (let k = -radius; k <= radius; k++) {
          const j = clamp(i + k, 0, this.count - 1);
          sum += a[j];
          n++;
        }
        b[i] = sum / n;
      }
      a = b;
    }
    const gradeLimit = 0.0115;
    for (let i = 1; i < this.count; i++) {
      const maxRise = this.step * gradeLimit;
      a[i] = clamp(a[i], a[i - 1] - maxRise, a[i - 1] + maxRise);
    }
    for (let i = this.count - 2; i >= 0; i--) {
      const maxRise = this.step * gradeLimit;
      a[i] = clamp(a[i], a[i + 1] - maxRise, a[i + 1] + maxRise);
    }
    for (let i = 0; i < this.count; i++) {
      this.trackY[i] = a[i] + 1.4;
      // Road profile follows the ground but avoids short bumps.
      this.roadY[i] = rawRoad[i];
    }
    for (let pass = 0; pass < 3; pass++) {
      const b = new Float32Array(this.count);
      for (let i = 0; i < this.count; i++) {
        let sum = 0;
        let n = 0;
        for (let k = -8; k <= 8; k++) {
          const j = clamp(i + k, 0, this.count - 1);
          sum += this.roadY[j];
          n++;
        }
        b[i] = sum / n;
      }
      this.roadY.set(b);
    }
  }

  _waterLevels() {
    for (const lake of this.lakes) {
      lake.waterY = this._rawBase(lake.s, lake.d) - 2.2;
      lake.cx = this.route.lateralAt(lake.s, lake.d).x;
      lake.cz = this.route.lateralAt(lake.s, lake.d).z;
    }
    for (const bridge of this.bridges) {
      bridge.waterY = this._rawBase(bridge.s, 0) - 9.5;
    }
  }

  _lakeMask(s, d, lake) {
    // Lakes are modelled as soft, irregular ellipses in route coordinates.
    const p = this.route.lateralAt(s, d);
    const wobble = 1 + 0.12 * fbm(p.x * 0.0009 + 8, p.z * 0.0009 - 3, 3);
    const dx = (p.x - lake.cx) / (lake.rx * wobble);
    const dz = (p.z - lake.cz) / (lake.rz * wobble);
    return Math.sqrt(dx * dx + dz * dz);
  }

  _applyWater(s, d, h) {
    let result = h;
    for (const lake of this.lakes) {
      if (Math.abs(s - lake.s) > lake.rx + 2400) continue;
      if (Math.abs(d - lake.d) > lake.rz + 2400) continue;
      const dist = this._lakeMask(s, d, lake);
      if (dist < 1.3) {
        const mask = smoothstep(1.28, 0.56, dist);
        const bed = lake.waterY - lake.depth * smoothstep(0.85, 0.12, dist);
        result = lerp(result, Math.min(result, bed), mask * 0.97);
      }
    }
    for (const bridge of this.bridges) {
      const ds = Math.abs(s - bridge.s);
      if (ds < bridge.width * 0.8) {
        const mask = smoothstep(bridge.width * 0.78, bridge.width * 0.18, ds);
        const bed = bridge.waterY - 3.2;
        result = lerp(result, Math.min(result, bed), mask);
      }
    }
    return result;
  }

  trackHeightAt(s) {
    const f = clamp(s / this.step, 0, this.count - 1.000001);
    const i = Math.floor(f);
    const t = f - i;
    const j = Math.min(this.count - 1, i + 1);
    return lerp(this.trackY[i], this.trackY[j], t);
  }

  roadHeightAt(s) {
    const f = clamp(s / this.step, 0, this.count - 1.000001);
    const i = Math.floor(f);
    const t = f - i;
    const j = Math.min(this.count - 1, i + 1);
    return lerp(this.roadY[i], this.roadY[j], t);
  }

  heightAt(s, d) {
    let h = this._rawBase(s, d);
    h = this._applyWater(s, d, h);
    const ad = Math.abs(d);
    const bridge = this.route.bridgeAt(s, 8);
    if (!bridge) {
      const railTop = this.trackHeightAt(s);
      if (ad < 5.2) {
        h = railTop - 0.72;
      } else if (ad < 28) {
        const shoulder = railTop - 0.72 - (ad - 5.2) * 0.62;
        const t = smoothstep(13, 31, ad);
        h = lerp(shoulder, h, t);
        // A shallow drainage ditch beside the formation.
        h -= 0.6 * Math.exp(-Math.pow((ad - 12.5) / 3.2, 2)) * (1 - t);
      }
    }
    const roadDist = Math.abs(d - ROAD_D);
    if (roadDist < 16) {
      const roadTarget = this.roadHeightAt(s) - 0.1;
      h = lerp(h, roadTarget, smoothstep(16, 5, roadDist) * 0.94);
    }
    return h;
  }

  colorAt(s, d, h, normalY, out = new THREE.Color()) {
    const km = s / 1000;
    const region = this.route.region(s);
    const p = this.route.lateralAt(s, d);
    const x = p.x;
    const z = p.z;
    const slope = Math.sqrt(Math.max(0, 1 - normalY * normalY)) / Math.max(0.08, normalY);
    const n = fbm(x * 0.0011 + 12, z * 0.0011 - 8, 4);
    const n2 = fbm(x * 0.0042, z * 0.0042, 3);
    const n3 = fbm(x * 0.00031, z * 0.00031, 3);

    if (region.key === 'tundra') {
      out.copy(PALETTE.tundra).lerp(PALETTE.tundraMoss, 0.45 + n * 0.3);
      out.lerp(PALETTE.tundraDry, smoothstep(0.1, 0.8, n2) * 0.32);
    } else if (region.key === 'karelia' || region.key === 'lakes') {
      out.copy(region.key === 'lakes' ? PALETTE.lakes : PALETTE.taiga);
      out.lerp(PALETTE.taigaDark, 0.18 + smoothstep(-0.1, 0.7, n) * 0.35);
    } else if (region.key === 'ladoga') {
      out.copy(PALETTE.ladoga);
      out.lerp(PALETTE.taigaDark, 0.18 + n * 0.2);
    } else if (region.key === 'valdai') {
      out.copy(PALETTE.valdai);
      out.lerp(PALETTE.taiga, 0.2 + n * 0.18);
    } else {
      out.copy(PALETTE.plains);
      out.lerp(PALETTE.fieldB, smoothstep(-0.3, 0.7, n) * 0.26);
      // Patchwork fields around the Moscow approach.
      const cell = Math.sin(x * 0.0045 + z * 0.0021) * Math.sin(z * 0.0052 - x * 0.0018);
      if (cell > 0.18) {
        out.lerp(PALETTE.fieldA, 0.24);
      } else if (cell < -0.22) {
        out.lerp(PALETTE.fieldC, 0.2);
      }
    }

    // Forest floor is darker; clearings remain lighter.
    const forest = fbm(x * 0.0018 + 7, z * 0.0018 - 4, 3);
    if (forest > 0.02) out.multiplyScalar(1 - smoothstep(0.02, 0.6, forest) * 0.12 * region.tree);

    // Shorelines and river banks.
    let nearWater = false;
    for (const lake of this.lakes) {
      if (Math.abs(s - lake.s) > lake.rx + 1800) continue;
      if (Math.abs(d - lake.d) > lake.rz + 1800) continue;
      const dist = this._lakeMask(s, d, lake);
      if (dist < 1.14 && h < lake.waterY + 5.5) { nearWater = true; break; }
    }
    if (nearWater) out.lerp(PALETTE.sand, 0.52 * smoothstep(1.16, 0.98, 0.99));

    // Rock and scree on steep faces.
    const rockT = smoothstep(0.46, 1.15, slope) * (0.6 + 0.4 * smoothstep(0.25, 0.8, n2));
    if (rockT > 0.02) {
      const rockColor = new THREE.Color().copy(PALETTE.rock).lerp(PALETTE.rockDark, smoothstep(-0.3, 0.8, n2) * 0.6);
      out.lerp(rockColor, rockT);
    }

    // Snow: high ground in the north, plus wind-blown tundra patches.
    const snowLine = 330 + 90 * n3 + (km < 330 ? 40 : 160);
    let snowT = smoothstep(snowLine, snowLine + 210, h) * smoothstep(1.35, 0.6, slope);
    if (km < 330) {
      snowT += smoothstep(0.18, 0.65, n2) * 0.28 * smoothstep(0.9, 0.2, slope);
    }
    if (snowT > 0.02) out.lerp(PALETTE.snow, clamp(snowT, 0, 0.92));

    // Small-scale mottling to break up vertex colour bands.
    const shade = 0.9 + n2 * 0.06 + n3 * 0.04;
    out.multiplyScalar(shade);
    return out;
  }

  buildChunkGeometry(index) {
    const startS = index * CHUNK_LENGTH;
    const centerS = startS + CHUNK_LENGTH / 2;
    const center = this.route.pointAt(centerS);
    const cy = Math.cos(center.heading);
    const sy = Math.sin(center.heading);
    const rows = 35;
    const cols = LATERAL.length;
    const positions = new Float32Array(rows * cols * 3);
    const uvs = new Float32Array(rows * cols * 2);
    const indices = [];
    const heights = new Float32Array(rows * cols);
    let vi = 0;
    for (let r = 0; r < rows; r++) {
      const s = startS - 20 + (CHUNK_LENGTH + 40) * (r / (rows - 1));
      const p = this.route.pointAt(s);
      for (let c = 0; c < cols; c++) {
        const d = LATERAL[c];
        const world = this.route.lateralAt(s, d);
        const dx = world.x - center.x;
        const dz = world.z - center.z;
        const lx = dx * cy - dz * sy;
        const lz = dx * sy + dz * cy;
        const h = this.heightAt(s, d);
        heights[vi / 3] = h;
        positions[vi] = lx;
        positions[vi + 1] = h;
        positions[vi + 2] = lz;
        uvs[(vi / 3) * 2] = world.x / 46;
        uvs[(vi / 3) * 2 + 1] = world.z / 46;
        vi += 3;
      }
    }
    for (let r = 0; r < rows - 1; r++) {
      for (let c = 0; c < cols - 1; c++) {
        const a = r * cols + c;
        const b = a + 1;
        const cc = a + cols;
        const d = cc + 1;
        indices.push(a, cc, b, b, cc, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const normals = geo.getAttribute('normal');
    const colors = new Float32Array(rows * cols * 3);
    const color = new THREE.Color();
    for (let r = 0; r < rows; r++) {
      const s = startS - 20 + (CHUNK_LENGTH + 40) * (r / (rows - 1));
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const d = LATERAL[c];
        this.colorAt(s, d, heights[i], normals.getY(i), color);
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
      }
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeBoundingSphere();
    return { geometry: geo, centerS, center };
  }

  buildChunk(index) {
    const { geometry, centerS, center } = this.buildChunkGeometry(index);
    const mesh = new THREE.Mesh(geometry, this.material);
    mesh.receiveShadow = true;
    mesh.castShadow = false;
    mesh.userData.chunk = index;
    const group = new THREE.Group();
    group.add(mesh);
    group.userData.chunkIndex = index;
    group.userData.centerS = centerS;
    group.userData.anchor = center;
    return group;
  }

  groundHeightWorld(s, d) {
    return this.heightAt(s, d);
  }

  nearestWater(s, d) {
    for (const lake of this.lakes) {
      if (Math.abs(s - lake.s) > lake.rx + 2200) continue;
      if (Math.abs(d - lake.d) > lake.rz + 2200) continue;
      const dist = this._lakeMask(s, d, lake);
      if (dist < 1.12) return { lake, dist };
    }
    return null;
  }
}

export { LATERAL, PALETTE };
