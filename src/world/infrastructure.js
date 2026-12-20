import * as THREE from 'three';
import { mergeSafe } from './merge.js';
import { CHUNK_LENGTH, GAUGE, ROAD_D, SECOND_TRACK_D } from './terrain.js';
import { clamp, gaussian, smoothstep } from './math.js';
import {
  makeAsphaltTexture,
  makeCrossingSignTexture,
  makeFacadeTexture,
  makeGravelTexture,
  makeRoofTexture,
  makeSignTexture
} from './textures.js';

const UP = new THREE.Vector3(0, 1, 0);

function localPoint(route, anchorS, s, d) {
  const anchor = route.pointAt(anchorS);
  const p = route.lateralAt(s, d);
  const dx = p.x - anchor.x;
  const dz = p.z - anchor.z;
  const c = Math.cos(anchor.heading);
  const sn = Math.sin(anchor.heading);
  return { x: dx * c - dz * sn, z: dx * sn + dz * c, heading: p.heading - anchor.heading };
}

function addBox(geos, w, h, d, x, y, z, ry = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (ry) g.rotateY(ry);
  g.translate(x, y, z);
  geos.push(g);
  return g;
}

function addCylinder(geos, rTop, rBottom, h, x, y, z, segments = 8, rz = 0, rx = 0) {
  const g = new THREE.CylinderGeometry(rTop, rBottom, h, segments);
  if (rz) g.rotateZ(rz);
  if (rx) g.rotateX(rx);
  g.translate(x, y, z);
  geos.push(g);
  return g;
}

function mergedMesh(geos, material, castShadow = true, receiveShadow = true) {
  if (!geos.length) return null;
  const merged = mergeSafe(geos, false);
  if (!merged) return null;
  const mesh = new THREE.Mesh(merged, material);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  return mesh;
}

function buildStrip(route, centerS, s0, s1, step, columns, material, uvScale = 0.2) {
  const rows = Math.max(2, Math.ceil((s1 - s0) / step) + 1);
  const cols = columns.length;
  const positions = new Float32Array(rows * cols * 3);
  const uvs = new Float32Array(rows * cols * 2);
  const indices = [];
  for (let r = 0; r < rows; r++) {
    const s = s0 + (s1 - s0) * (r / (rows - 1));
    const trackY = route ? 0 : 0;
    for (let c = 0; c < cols; c++) {
      const col = columns[c];
      const p = localPoint(route, centerS, s, col.d);
      const i = (r * cols + c) * 3;
      positions[i] = p.x;
      positions[i + 1] = col.y;
      positions[i + 2] = p.z;
      uvs[(r * cols + c) * 2] = s * uvScale;
      uvs[(r * cols + c) * 2 + 1] = c / Math.max(1, cols - 1);
    }
  }
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const a = r * cols + c;
      const b = a + 1;
      const cc = a + cols;
      const dd = cc + 1;
      indices.push(a, cc, b, b, cc, dd);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, material);
}

function makeBeam(geos, a, b, thickness, material = null) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  if (len < 0.001) return;
  const g = new THREE.BoxGeometry(thickness, thickness, len);
  const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.normalize());
  g.applyQuaternion(q);
  g.translate(mid.x, mid.y, mid.z);
  geos.push(g);
}

export class Infrastructure {
  constructor(route, terrain) {
    this.route = route;
    this.terrain = terrain;
    this.materials = this._materials();
    this.staticGroups = [];
    this.waterMeshes = [];
    this._buildStatic();
  }

  _materials() {
    const ballastTex = makeGravelTexture(256, false);
    ballastTex.repeat.set(5, 1);
    const asphaltTex = makeAsphaltTexture(256);
    asphaltTex.repeat.set(9, 1);
    const roofTex = makeRoofTexture('#5c5147');
    roofTex.repeat.set(4, 2);
    const facadeA = makeFacadeTexture('#a8a093', 0.1, 2);
    const facadeB = makeFacadeTexture('#8e918d', 0.08, 5);
    const facadeC = makeFacadeTexture('#b6aa99', 0.12, 8);
    return {
      ballast: new THREE.MeshStandardMaterial({ map: ballastTex, color: '#8c8577', roughness: 1 }),
      rail: new THREE.MeshStandardMaterial({ color: '#8d8a7d', roughness: 0.34, metalness: 0.85 }),
      sleeper: new THREE.MeshStandardMaterial({ color: '#49443b', roughness: 1 }),
      steel: new THREE.MeshStandardMaterial({ color: '#364a3e', roughness: 0.75, metalness: 0.22 }),
      steelLight: new THREE.MeshStandardMaterial({ color: '#5e6d63', roughness: 0.6, metalness: 0.3 }),
      concrete: new THREE.MeshStandardMaterial({ color: '#8b897f', roughness: 0.95 }),
      concreteDark: new THREE.MeshStandardMaterial({ color: '#64655f', roughness: 0.95 }),
      asphalt: new THREE.MeshStandardMaterial({ map: asphaltTex, color: '#5b5d5a', roughness: 0.96 }),
      white: new THREE.MeshStandardMaterial({ color: '#e8e6dc', roughness: 0.8 }),
      red: new THREE.MeshStandardMaterial({ color: '#b72d2c', roughness: 0.7 }),
      yellow: new THREE.MeshStandardMaterial({ color: '#d7ad3e', roughness: 0.72 }),
      dark: new THREE.MeshStandardMaterial({ color: '#20282a', roughness: 0.9 }),
      glass: new THREE.MeshStandardMaterial({ color: '#1b3038', roughness: 0.18, metalness: 0.5, transparent: true, opacity: 0.78 }),
      warmGlass: new THREE.MeshStandardMaterial({ color: '#5d4a31', emissive: '#e0a85e', emissiveIntensity: 0.4, roughness: 0.35 }),
      lamp: new THREE.MeshStandardMaterial({ color: '#fff2ce', emissive: '#ffd18a', emissiveIntensity: 2.6, roughness: 0.3 }),
      lampRed: new THREE.MeshStandardMaterial({ color: '#ff5b4d', emissive: '#ff2518', emissiveIntensity: 2.2, roughness: 0.3 }),
      lampGreen: new THREE.MeshStandardMaterial({ color: '#68ff96', emissive: '#21ff72', emissiveIntensity: 2.1, roughness: 0.3 }),
      wallA: new THREE.MeshStandardMaterial({ color: '#d8d1c1', roughness: 0.94 }),
      wallB: new THREE.MeshStandardMaterial({ color: '#b7b3a8', roughness: 0.94 }),
      wallWood: new THREE.MeshStandardMaterial({ color: '#8b6e4f', roughness: 0.98 }),
      roof: new THREE.MeshStandardMaterial({ map: roofTex, color: '#675a4d', roughness: 0.95 }),
      canopy: new THREE.MeshStandardMaterial({ color: '#a9a294', roughness: 0.82, metalness: 0.12 }),
      facadeA: new THREE.MeshStandardMaterial({ map: facadeA, roughness: 0.9 }),
      facadeB: new THREE.MeshStandardMaterial({ map: facadeB, roughness: 0.9 }),
      facadeC: new THREE.MeshStandardMaterial({ map: facadeC, roughness: 0.9 }),
      fence: new THREE.MeshStandardMaterial({ color: '#6c675b', roughness: 1 }),
      people: [
        new THREE.MeshStandardMaterial({ color: '#30465d', roughness: 0.9 }),
        new THREE.MeshStandardMaterial({ color: '#6d3f3c', roughness: 0.9 }),
        new THREE.MeshStandardMaterial({ color: '#3f5141', roughness: 0.9 }),
        new THREE.MeshStandardMaterial({ color: '#a39b8a', roughness: 0.9 }),
        new THREE.MeshStandardMaterial({ color: '#2f2f34', roughness: 0.9 })
      ],
      crossingSign: new THREE.MeshBasicMaterial({ map: makeCrossingSignTexture(), transparent: true, side: THREE.DoubleSide }),
      barrier: new THREE.MeshStandardMaterial({ color: '#d9d5c8', roughness: 0.7 }),
      barrierRed: new THREE.MeshStandardMaterial({ color: '#c3292d', roughness: 0.7 })
    };
  }

  _buildStatic() {
    this.stations = this.route.stations.map(st => this.buildStation(st));
    this.bridges = this.route.bridges.map(b => this.buildBridge(b));
    this.crossings = this.route.crossings.map(c => this.buildCrossing(c));
    this.staticGroups.push(...this.stations, ...this.bridges, ...this.crossings);
    this.buildWater();
  }

  buildTrackChunk(index) {
    const centerS = index * CHUNK_LENGTH + CHUNK_LENGTH / 2;
    const s0 = centerS - CHUNK_LENGTH / 2 - 8;
    const s1 = centerS + CHUNK_LENGTH / 2 + 8;
    const group = new THREE.Group();
    group.userData.centerS = centerS;

    // Two ballast beds with sloped shoulders.
    const ballastParts = [];
    for (const centerD of [0, SECOND_TRACK_D]) {
      const columns = [
        { d: centerD - 3.15, y: this.terrain.trackHeightAt(centerS) - 0.75 },
        { d: centerD - 2.35, y: this.terrain.trackHeightAt(centerS) - 0.24 },
        { d: centerD + 2.35, y: this.terrain.trackHeightAt(centerS) - 0.24 },
        { d: centerD + 3.15, y: this.terrain.trackHeightAt(centerS) - 0.75 }
      ];
      // y varies with s, so build a custom strip row by row.
      const rows = Math.ceil((s1 - s0) / 7) + 1;
      const positions = [];
      const uvs = [];
      const indices = [];
      for (let r = 0; r < rows; r++) {
        const s = s0 + (s1 - s0) * (r / (rows - 1));
        const ty = this.terrain.trackHeightAt(s);
        for (let c = 0; c < columns.length; c++) {
          const p = localPoint(this.route, centerS, s, centerD + [-3.15, -2.35, 2.35, 3.15][c]);
          positions.push(p.x, ty + [-0.75, -0.24, -0.24, -0.75][c], p.z);
          uvs.push(s * 0.15, c / 3);
        }
      }
      for (let r = 0; r < rows - 1; r++) {
        for (let c = 0; c < 3; c++) {
          const a = r * 4 + c;
          indices.push(a, a + 4, a + 1, a + 1, a + 4, a + 5);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      ballastParts.push(geo);
    }
    const ballastGeo = mergeSafe(ballastParts, false);
    if (ballastGeo) {
      const ballast = new THREE.Mesh(ballastGeo, this.materials.ballast);
      ballast.receiveShadow = true;
      group.add(ballast);
    }

    // Rails: two continuous, glinting strips per track.
    for (const centerD of [0, SECOND_TRACK_D]) {
      for (const side of [-1, 1]) {
        const d = centerD + side * GAUGE / 2;
        const rail = this._railStrip(centerS, s0, s1, d);
        group.add(rail);
      }
    }

    // Sleepers.
    const sleeperGeo = new THREE.BoxGeometry(2.65, 0.15, 0.25);
    const sleeperCount = Math.floor((s1 - s0) / 0.72) * 2;
    const sleepers = new THREE.InstancedMesh(sleeperGeo, this.materials.sleeper, sleeperCount);
    sleepers.receiveShadow = true;
    const dummy = new THREE.Object3D();
    let n = 0;
    for (const centerD of [0, SECOND_TRACK_D]) {
      for (let s = s0 + 0.4; s < s1; s += 0.72) {
        const p = localPoint(this.route, centerS, s, centerD);
        dummy.position.set(p.x, this.terrain.trackHeightAt(s) - 0.21, p.z);
        dummy.rotation.set(0, p.heading, 0);
        dummy.updateMatrix();
        sleepers.setMatrixAt(n++, dummy.matrix);
      }
    }
    sleepers.count = n;
    group.add(sleepers);

    // Catenary, signals and the occasional kilometre marker.
    group.add(this._catenary(centerS, s0, s1));
    group.add(this._signals(centerS, s0, s1));
    return group;
  }

  buildRoadChunk(index) {
    const centerS = index * CHUNK_LENGTH + CHUNK_LENGTH / 2;
    const s0 = centerS - CHUNK_LENGTH / 2 - 8;
    const s1 = centerS + CHUNK_LENGTH / 2 + 8;
    const group = new THREE.Group();
    const rows = Math.ceil((s1 - s0) / 9) + 1;
    const positions = [];
    const uvs = [];
    const indices = [];
    const widths = [-3.7, -3.25, 3.25, 3.7];
    for (let r = 0; r < rows; r++) {
      const s = s0 + (s1 - s0) * (r / (rows - 1));
      const ry = this.terrain.roadHeightAt(s) + 0.06;
      for (let c = 0; c < widths.length; c++) {
        const p = localPoint(this.route, centerS, s, ROAD_D + widths[c]);
        positions.push(p.x, ry, p.z);
        uvs.push((c === 1 || c === 2) ? 0 : 1, s * 0.13);
      }
    }
    for (let r = 0; r < rows - 1; r++) {
      for (let c = 0; c < 3; c++) {
        const a = r * 4 + c;
        indices.push(a, a + 4, a + 1, a + 1, a + 4, a + 5);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const road = new THREE.Mesh(geo, this.materials.asphalt);
    road.receiveShadow = true;
    group.add(road);

    // Markings and roadside posts.
    const markings = [];
    const posts = [];
    for (let s = s0; s < s1; s += 9) {
      const ty = this.terrain.roadHeightAt(s) + 0.085;
      const p = localPoint(this.route, centerS, s + 1.5, ROAD_D);
      addBox(markings, 0.13, 0.015, 3.2, p.x, ty, p.z, p.heading);
    }
    for (let s = s0; s < s1; s += 24) {
      for (const side of [-1, 1]) {
        const p = localPoint(this.route, centerS, s, ROAD_D + side * 4.35);
        addBox(posts, 0.09, 0.75, 0.09, p.x, this.terrain.roadHeightAt(s) + 0.38, p.z, p.heading);
      }
    }
    const markMesh = mergedMesh(markings, this.materials.white, false, false);
    if (markMesh) group.add(markMesh);
    const postMesh = mergedMesh(posts, this.materials.white, false, false);
    if (postMesh) group.add(postMesh);
    return group;
  }

  _railStrip(centerS, s0, s1, d) {
    const rows = Math.ceil((s1 - s0) / 5) + 1;
    const positions = [];
    const uvs = [];
    const indices = [];
    for (let r = 0; r < rows; r++) {
      const s = s0 + (s1 - s0) * (r / (rows - 1));
      const ty = this.terrain.trackHeightAt(s);
      for (const off of [-0.045, 0.045]) {
        const p = localPoint(this.route, centerS, s, d + off);
        positions.push(p.x, ty + 0.01, p.z);
        uvs.push(s * 0.8, off > 0 ? 1 : 0);
      }
    }
    for (let r = 0; r < rows - 1; r++) {
      const a = r * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, this.materials.rail);
    mesh.receiveShadow = true;
    return mesh;
  }

  _catenary(centerS, s0, s1) {
    const group = new THREE.Group();
    const steel = [];
    for (const side of [-1, 1]) {
      const poleD = side > 0 ? 3.55 : -8.15;
      const trackD = side > 0 ? 0 : SECOND_TRACK_D;
      for (let s = s0 + 18; s < s1; s += 54) {
        const p = localPoint(this.route, centerS, s, poleD);
        const ty = this.terrain.trackHeightAt(s);
        addBox(steel, 0.22, 7.2, 0.22, p.x, ty + 3.3, p.z, p.heading);
        const arm = localPoint(this.route, centerS, s, (poleD + trackD) / 2);
        addBox(steel, Math.abs(poleD - trackD), 0.13, 0.13, arm.x, ty + 6.45, arm.z, p.heading);
        addCylinder(steel, 0.16, 0.22, 0.28, arm.x, ty + 6.24, arm.z, 6);
      }
    }
    const poleMesh = mergedMesh(steel, this.materials.steel, true, true);
    if (poleMesh) group.add(poleMesh);

    const linePositions = [];
    for (const trackD of [0, SECOND_TRACK_D]) {
      let prevContact = null;
      let prevMessenger = null;
      for (let s = s0; s <= s1; s += 12) {
        const p = localPoint(this.route, centerS, s, trackD);
        const ty = this.terrain.trackHeightAt(s);
        const contact = new THREE.Vector3(p.x, ty + 5.8, p.z);
        const messenger = new THREE.Vector3(p.x, ty + 6.55 + Math.sin(s * 0.02) * 0.06, p.z);
        if (prevContact) {
          linePositions.push(prevContact.x, prevContact.y, prevContact.z, contact.x, contact.y, contact.z);
          linePositions.push(prevMessenger.x, prevMessenger.y, prevMessenger.z, messenger.x, messenger.y, messenger.z);
          linePositions.push(contact.x, contact.y, contact.z, messenger.x, messenger.y, messenger.z);
        }
        prevContact = contact;
        prevMessenger = messenger;
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const wires = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: '#303633', transparent: true, opacity: 0.72 }));
    group.add(wires);
    return group;
  }

  _signals(centerS, s0, s1) {
    const group = new THREE.Group();
    const start = Math.ceil(s0 / 1400) * 1400;
    for (let s = start; s < s1; s += 1400) {
      if (s < 20) continue;
      const p = localPoint(this.route, centerS, s, 3.35);
      const ty = this.terrain.trackHeightAt(s);
      const dark = [];
      addCylinder(dark, 0.08, 0.11, 3.5, p.x, ty + 1.75, p.z, 6);
      addBox(dark, 0.42, 1.15, 0.28, p.x, ty + 3.6, p.z, p.heading);
      const head = mergedMesh(dark, this.materials.dark, true, true);
      if (head) group.add(head);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), this.materials.lampGreen);
      lamp.position.set(p.x, ty + 3.9, p.z);
      group.add(lamp);
      const red = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), this.materials.lampRed);
      red.position.set(p.x, ty + 3.55, p.z);
      red.visible = false;
      group.add(red);
    }
    return group;
  }

  buildStation(st) {
    const anchorS = st.s;
    const anchor = this.route.pointAt(anchorS);
    const trackY = this.terrain.trackHeightAt(anchorS);
    const side = st.platformSide || 1;
    const group = new THREE.Group();
    group.userData.anchorS = anchorS;
    group.userData.kind = 'station';
    group.userData.station = st;
    const isMajor = st.type === 'major' || st.type === 'terminal';
    const platformLen = isMajor ? 330 : 170;
    const platformWidth = isMajor ? 9.2 : 7.4;
    const platformCenterX = side * (2.6 + platformWidth / 2);

    // Platform slab and tactile edge.
    const slab = new THREE.Mesh(new THREE.BoxGeometry(platformWidth, 1.25, platformLen), this.materials.concrete);
    slab.position.set(platformCenterX, 0.62, 0);
    slab.receiveShadow = true;
    slab.castShadow = true;
    group.add(slab);
    const tactile = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.035, platformLen), this.materials.yellow);
    tactile.position.set(side * 2.8, 1.26, 0);
    group.add(tactile);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.12, platformLen), this.materials.white);
    edge.position.set(side * 2.55, 1.23, 0);
    group.add(edge);

    // Canopy columns and roof.
    const canopyLen = isMajor ? 190 : 80;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(platformWidth + 1.1, 0.22, canopyLen), this.materials.canopy);
    roof.position.set(platformCenterX + side * 0.35, 4.95, 0);
    roof.castShadow = true;
    roof.receiveShadow = true;
    group.add(roof);
    // Slim fascia and warm downlights under the canopy.
    const fascia = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.42, canopyLen), this.materials.steel);
    fascia.position.set(platformCenterX + side * (platformWidth / 2 - 0.05), 4.72, 0);
    group.add(fascia);
    const downlights = [];
    for (let z = -canopyLen / 2 + 10; z <= canopyLen / 2 - 10; z += 20) {
      addBox(downlights, 0.38, 0.05, 3.2, platformCenterX + side * 0.9, 4.79, z);
    }
    const downMesh = mergedMesh(downlights, this.materials.lamp, false, false);
    if (downMesh) group.add(downMesh);
    const cols = [];
    for (let z = -canopyLen / 2 + 8; z <= canopyLen / 2 - 8; z += 22) {
      for (const x of [platformCenterX - side * 1.4, platformCenterX + side * 1.4]) {
        addBox(cols, 0.22, 3.62, 0.22, x, 3.0, z);
        addBox(cols, 0.36, 0.12, 0.36, x, 1.32, z);
      }
    }
    const colMesh = mergedMesh(cols, this.materials.steelLight, true, true);
    if (colMesh) group.add(colMesh);

    // Station building.
    const bw = isMajor ? 21 : 12;
    const bd = isMajor ? 13 : 8;
    const bh = isMajor ? 8.8 : 6.2;
    const buildingX = side * (2.6 + platformWidth + 2.6 + bw / 2);
    const building = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), this.materials.wallA);
    building.position.set(buildingX, bh / 2 + 0.2, 0);
    building.castShadow = true;
    building.receiveShadow = true;
    group.add(building);
    const roofGeo = new THREE.ConeGeometry(bw * 0.74, 3.2, 4);
    roofGeo.rotateY(Math.PI / 4);
    const roofB = new THREE.Mesh(roofGeo, this.materials.roof);
    roofB.position.set(buildingX, bh + 1.8, 0);
    roofB.scale.z = bd / bw * 0.98;
    roofB.castShadow = true;
    group.add(roofB);

    // Windows and entrance on the platform facade.
    const windowMat = this.materials.warmGlass;
    for (let z = -bd * 0.32; z <= bd * 0.32; z += 2.1) {
      for (let y = 2.6; y < bh - 1; y += 2.0) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.25, 1.15), windowMat);
        win.position.set(buildingX - side * bw / 2 - side * 0.01, y, z);
        group.add(win);
      }
    }
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.7, 2.1), this.materials.dark);
    door.position.set(buildingX - side * bw / 2 - side * 0.02, 1.55, 0);
    group.add(door);

    // Main station sign over the platform.
    const signTex = makeSignTexture(st.name, {
      width: 1024, height: 220, fontSize: 108,
      subtext: st.subtitle || 'ОКТЯБРЬСКАЯ ЖЕЛЕЗНАЯ ДОРОГА',
      background: '#153037'
    });
    const signMat = new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide, toneMapped: false });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 2.1), signMat);
    sign.position.set(side * 3.3, 3.0, -platformLen * 0.27);
    sign.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
    group.add(sign);
    const sign2 = sign.clone();
    sign2.position.z = platformLen * 0.27;
    group.add(sign2);
    const signPosts = [];
    for (const z of [-platformLen * 0.27, platformLen * 0.27]) {
      addBox(signPosts, 0.14, 2.7, 0.14, side * 3.3, 1.35, z);
    }
    const postMesh = mergedMesh(signPosts, this.materials.dark, true, true);
    if (postMesh) group.add(postMesh);

    // Lamps, benches and passengers.
    const lampGeos = [];
    const bulbGeos = [];
    const benchGeos = [];
    for (let z = -platformLen / 2 + 18; z <= platformLen / 2 - 12; z += 32) {
      addCylinder(lampGeos, 0.08, 0.13, 4.6, platformCenterX + side * 2.8, 2.4, z, 6);
      addBox(lampGeos, 0.65, 0.08, 0.08, platformCenterX + side * 1.8, 4.6, z);
      addCylinder(bulbGeos, 0.22, 0.22, 0.22, platformCenterX + side * 1.35, 4.45, z, 8);
      addBox(benchGeos, 0.55, 0.1, 2.4, platformCenterX - side * 2.2, 1.85, z + 8);
      addBox(benchGeos, 0.1, 0.6, 2.4, platformCenterX - side * 2.48, 1.55, z + 8);
      addBox(benchGeos, 0.1, 0.6, 0.1, platformCenterX - side * 2.2, 1.55, z + 6.9);
      addBox(benchGeos, 0.1, 0.6, 0.1, platformCenterX - side * 2.2, 1.55, z + 9.1);
    }
    const lamps = mergedMesh(lampGeos, this.materials.steelLight, true, true);
    if (lamps) group.add(lamps);
    const bulbs = mergedMesh(bulbGeos, this.materials.lamp, false, false);
    if (bulbs) group.add(bulbs);
    const benches = mergedMesh(benchGeos, this.materials.wallWood, true, true);
    if (benches) group.add(benches);

    const people = this._people(platformCenterX, platformLen, side, st.name.length);
    group.add(people);

    // City backdrop for larger stations.
    if (st.city) {
      const city = this._city(anchorS, side, isMajor ? 9 : 4, st);
      group.add(city);
    }

    // A low retaining wall and fence at the back of the platform.
    const fenceGeos = [];
    for (let z = -platformLen / 2; z <= platformLen / 2; z += 2.4) {
      addBox(fenceGeos, 0.08, 1.1, 0.08, platformCenterX + side * (platformWidth / 2 + 1.2), 1.8, z);
    }
    addBox(fenceGeos, 0.06, 0.06, platformLen, platformCenterX + side * (platformWidth / 2 + 1.2), 2.25, 0);
    const fence = mergedMesh(fenceGeos, this.materials.fence, false, true);
    if (fence) group.add(fence);

    group.userData.anchor = { x: anchor.x, z: anchor.z, y: trackY, heading: anchor.heading };
    return group;
  }

  _people(x, len, side, seed) {
    const group = new THREE.Group();
    const count = 6 + (seed % 9);
    let rngState = seed * 9301 + 49297;
    const rnd = () => {
      rngState = (rngState * 9301 + 49297) % 233280;
      return rngState / 233280;
    };
    for (let i = 0; i < count; i++) {
      const z = -len / 2 + 15 + rnd() * (len - 30);
      const px = x - side * (1.3 + rnd() * 3.4);
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.72, 3, 6), this.materials.people[i % this.materials.people.length]);
      body.position.set(px, 1.83, z);
      body.castShadow = true;
      group.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), new THREE.MeshStandardMaterial({ color: '#b99478', roughness: 1 }));
      head.position.set(px, 2.55, z);
      group.add(head);
    }
    return group;
  }

  _city(anchorS, side, count, st) {
    const group = new THREE.Group();
    let state = Math.floor(anchorS / 1000) * 31337 + 71;
    const rnd = () => {
      state = (state * 16807) % 2147483647;
      return (state - 1) / 2147483646;
    };
    const mats = [this.materials.facadeA, this.materials.facadeB, this.materials.facadeC];
    for (let i = 0; i < count; i++) {
      const z = (i - count / 2) * (26 + rnd() * 24) + (rnd() - 0.5) * 20;
      const x = side * (42 + rnd() * 80);
      const w = 15 + rnd() * 22;
      const h = (st.type === 'terminal' ? 18 : 13) + rnd() * 26;
      const d = 13 + rnd() * 18;
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats[Math.floor(rnd() * mats.length)]);
      b.position.set(x, h / 2 + 0.2, z);
      b.castShadow = true;
      b.receiveShadow = true;
      group.add(b);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.4, d + 0.4), this.materials.dark);
      roof.position.set(x, h + 0.4, z);
      group.add(roof);
    }
    return group;
  }

  buildBridge(bridge) {
    const anchorS = bridge.s;
    const anchor = this.route.pointAt(anchorS);
    const trackY = this.terrain.trackHeightAt(anchorS);
    const group = new THREE.Group();
    group.userData.kind = 'bridge';
    group.userData.bridge = bridge;
    const len = bridge.length;
    const srcBridge = this.terrain.bridges.find(b => b.km === bridge.km || Math.abs(b.s - bridge.s) < 0.5);
    const waterY = bridge.waterY ?? srcBridge?.waterY ?? trackY - 9.5;
    const steel = [];
    const concrete = [];
    const deck = [];

    // Deck and underframe.
    addBox(deck, 13.0, 0.75, len, 0, -0.72, 0);
    addBox(steel, 0.55, 2.0, len, -6.0, 0.45, 0);
    addBox(steel, 0.55, 2.0, len, 6.0, 0.45, 0);

    // Railings and safety walkways.
    for (const x of [-6.4, 6.4]) {
      addBox(concrete, 0.55, 0.18, len, x, 1.5, 0);
      for (let z = -len / 2; z <= len / 2; z += 2.6) {
        addBox(steel, 0.08, 1.15, 0.08, x, 2.1, z);
      }
      addBox(steel, 0.07, 0.07, len, x, 2.66, 0);
      addBox(steel, 0.07, 0.07, len, x, 2.2, 0);
    }

    // Piers.
    const pierCount = Math.max(2, Math.round(len / 40));
    for (let i = 1; i < pierCount; i++) {
      const z = -len / 2 + (len / pierCount) * i;
      const top = -1.0;
      const bottom = waterY - trackY - 4.5;
      const h = top - bottom;
      addBox(concrete, 2.3, h, 2.5, -4.8, bottom + h / 2, z);
      addBox(concrete, 2.3, h, 2.5, 4.8, bottom + h / 2, z);
      addBox(concrete, 12.0, 0.7, 3.4, 0, top - 0.4, z);
    }

    if (bridge.type === 'truss' || bridge.type === 'arch') {
      const trussHeight = bridge.type === 'arch' ? 7.0 : 8.2;
      for (const x of [-6.15, 6.15]) {
        for (let z = -len / 2 + 8; z <= len / 2 - 8; z += 20) {
          addBox(steel, 0.32, trussHeight, 0.32, x, 1.4 + trussHeight / 2, z);
          const z2 = Math.min(len / 2 - 8, z + 20);
          makeBeam(steel,
            new THREE.Vector3(x, 1.4, z),
            new THREE.Vector3(x, 1.4 + trussHeight, z2),
            0.18);
          makeBeam(steel,
            new THREE.Vector3(x, 1.4 + trussHeight, z),
            new THREE.Vector3(x, 1.4, z2),
            0.18);
        }
        addBox(steel, 0.34, 0.34, len, x, 1.4 + trussHeight, 0);
      }
      for (let z = -len / 2 + 8; z <= len / 2 - 8; z += 20) {
        addBox(steel, 12.6, 0.22, 0.22, 0, 1.4 + trussHeight, z);
      }
    }

    const deckMesh = mergedMesh(deck, this.materials.concreteDark, true, true);
    if (deckMesh) group.add(deckMesh);
    const steelMesh = mergedMesh(steel, this.materials.steel, true, true);
    if (steelMesh) group.add(steelMesh);
    const concMesh = mergedMesh(concrete, this.materials.concrete, true, true);
    if (concMesh) group.add(concMesh);

    // Bridge name plate on the nearest portal.
    const plateTex = makeSignTexture(bridge.name, {
      width: 768, height: 180, fontSize: 82,
      subtext: `РЕКА ${bridge.river.toUpperCase()} · ${bridge.km.toLocaleString('ru-RU')} КМ`,
      background: '#20332f', accent: '#b5a35f'
    });
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 1.65), new THREE.MeshBasicMaterial({ map: plateTex, side: THREE.DoubleSide, toneMapped: false }));
    plate.position.set(0, 4.3, -len / 2 - 0.15);
    group.add(plate);

    group.userData.anchor = { x: anchor.x, z: anchor.z, y: trackY, heading: anchor.heading };
    return group;
  }

  buildCrossing(crossing) {
    const anchorS = crossing.s;
    const anchor = this.route.pointAt(anchorS);
    const trackY = this.terrain.trackHeightAt(anchorS);
    const group = new THREE.Group();
    group.userData.kind = 'crossing';
    group.userData.crossing = crossing;
    const asphalt = new THREE.Mesh(new THREE.BoxGeometry(78, 0.1, 7.2), this.materials.asphalt);
    asphalt.position.set(0, 0.02, 0);
    asphalt.receiveShadow = true;
    group.add(asphalt);
    const stopLineGeos = [];
    for (const x of [-27, 27]) {
      addBox(stopLineGeos, 0.35, 0.02, 6.2, x, 0.09, 0);
    }
    const stopLines = mergedMesh(stopLineGeos, this.materials.white, false, false);
    if (stopLines) group.add(stopLines);

    // Rubber panels between and outside rails.
    const panelGeos = [];
    for (const z of [-2.0, 0, 2.0]) {
      addBox(panelGeos, 12, 0.04, 1.4, 0, 0.08, z);
    }
    const panels = mergedMesh(panelGeos, this.materials.dark, false, true);
    if (panels) group.add(panels);

    // Crossing signals and barriers.
    const pivots = [];
    const lampMaterials = [];
    for (const side of [-1, 1]) {
      const pole = new THREE.Group();
      pole.position.set(side * 8.2, 0, 0);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 3.2, 8), this.materials.steelLight);
      mast.position.y = 1.6;
      pole.add(mast);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.2, 0.28), this.materials.dark);
      head.position.set(0, 3.1, 0);
      pole.add(head);
      const redMat = new THREE.MeshStandardMaterial({ color: '#ff5544', emissive: '#ff2010', emissiveIntensity: 0.4, roughness: 0.35 });
      lampMaterials.push(redMat);
      for (const y of [3.4, 2.8]) {
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), redMat);
        lamp.position.set(0, y, 0.16);
        pole.add(lamp);
      }
      const crossSign = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), this.materials.crossingSign);
      crossSign.position.set(0, 4.4, 0.1);
      crossSign.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      pole.add(crossSign);
      group.add(pole);

      const pivot = new THREE.Group();
      pivot.position.set(side * 7.2, 1.25, 0);
      const arm = new THREE.Group();
      const bar = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.13, 0.13), this.materials.barrier);
      bar.position.x = -side * 2.4;
      arm.add(bar);
      for (let i = 0; i < 4; i++) {
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.145, 0.145), this.materials.barrierRed);
        stripe.position.x = -side * (0.6 + i * 1.1);
        arm.add(stripe);
      }
      pivot.add(arm);
      pivot.rotation.z = side * 1.28;
      group.add(pivot);
      pivots.push({ side, pivot });
    }
    group.userData.pivots = pivots;
    group.userData.lampMaterials = lampMaterials;
    group.userData.barrierOpen = true;

    group.userData.anchor = { x: anchor.x, z: anchor.z, y: trackY, heading: anchor.heading };
    return group;
  }

  buildWater() {
    const material = this._waterMaterial();
    for (const lake of this.terrain.lakes) {
      const geo = new THREE.CircleGeometry(1, 64);
      geo.rotateX(-Math.PI / 2);
      const mesh = new THREE.Mesh(geo, material);
      mesh.scale.set(lake.rx, 1, lake.rz);
      mesh.userData.waterType = 'lake';
      mesh.userData.lake = lake;
      mesh.userData.anchor = { x: lake.cx, z: lake.cz, y: lake.waterY, heading: 0 };
      mesh.renderOrder = 2;
      this.waterMeshes.push(mesh);
    }
    for (const bridge of this.terrain.bridges) {
      const geo = new THREE.PlaneGeometry(160, bridge.width * 0.9, 1, 1);
      geo.rotateX(-Math.PI / 2);
      const mesh = new THREE.Mesh(geo, material);
      mesh.position.y = 0;
      mesh.userData.waterType = 'river';
      mesh.userData.anchor = { x: this.route.pointAt(bridge.s).x, z: this.route.pointAt(bridge.s).z, y: bridge.waterY, heading: this.route.pointAt(bridge.s).heading };
      mesh.renderOrder = 2;
      this.waterMeshes.push(mesh);
    }
  }

  _waterMaterial() {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uSunDir: { value: new THREE.Vector3(0.4, 0.6, 0.2) },
        uSunColor: { value: new THREE.Color('#ffe6b0') },
        uSkyColor: { value: new THREE.Color('#9bb3bf') },
        uDeepColor: { value: new THREE.Color('#1d3940') },
        uShallowColor: { value: new THREE.Color('#567a76') },
        uFogColor: { value: new THREE.Color('#aebdc4') },
        uFogDensity: { value: 0.00016 }
      },
      vertexShader: `
        varying vec3 vWorld;
        varying vec3 vView;
        void main() {
          vec4 world = modelMatrix * vec4(position, 1.0);
          vWorld = world.xyz;
          vView = cameraPosition - world.xyz;
          gl_Position = projectionMatrix * viewMatrix * world;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform vec3 uSkyColor;
        uniform vec3 uDeepColor;
        uniform vec3 uShallowColor;
        uniform vec3 uFogColor;
        uniform float uFogDensity;
        varying vec3 vWorld;
        varying vec3 vView;
        #include <common>
        void main() {
          vec3 view = normalize(vView);
          float wave = sin(vWorld.x * 0.09 + uTime * 0.55) * 0.026
                     + sin(vWorld.z * 0.13 - uTime * 0.38) * 0.022
                     + sin((vWorld.x + vWorld.z) * 0.031 + uTime * 0.22) * 0.02;
          vec3 n = normalize(vec3(wave, 1.0, wave * 0.8));
          float fres = pow(1.0 - max(dot(view, n), 0.0), 3.0);
          vec3 col = mix(uDeepColor, uShallowColor, 0.28 + 0.22 * sin(vWorld.z * 0.002 + uTime * 0.03));
          vec3 reflected = mix(uSkyColor, uSunColor, pow(max(dot(reflect(-uSunDir, n), view), 0.0), 22.0));
          col = mix(col, reflected, clamp(fres * 0.72, 0.0, 0.6));
          float spec = pow(max(dot(reflect(-uSunDir, n), view), 0.0), 190.0);
          col += uSunColor * spec * 0.7;
          float depth = length(vView);
          float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * depth * depth);
          col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));
          gl_FragColor = vec4(col, 0.94);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
      transparent: true,
      depthWrite: true,
      fog: false
    });
  }

  updateWater(time, sunDir, sunColor, skyColor, fogColor, fogDensity) {
    for (const mesh of this.waterMeshes) {
      const m = mesh.material;
      if (!m.uniforms) continue;
      m.uniforms.uTime.value = time;
      m.uniforms.uSunDir.value.copy(sunDir);
      m.uniforms.uSunColor.value.copy(sunColor);
      m.uniforms.uSkyColor.value.copy(skyColor);
      m.uniforms.uFogColor.value.copy(fogColor);
      m.uniforms.uFogDensity.value = fogDensity;
    }
  }
}
