import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { registerVehicleFactory } from './models.js';

const modelBase = () => `${import.meta.env?.BASE_URL || '/'}models/`.replace(/\/{2,}/g, '/');

const prepared = {
  police: null,
  tank: null,
  tankLow: null,
  train: null,
};

function loadGLB(name) {
  return new Promise((resolve, reject) => {
    new GLTFLoader().load(`${modelBase()}${name}`, resolve, undefined, reject);
  });
}

/**
 * Bake every triangle of a mesh into world space. The optional `predicate`
 * receives a triangle centroid so callers can split a mesh without needing a
 * second index buffer or any topology assumptions.
 */
function bakeTriangles(mesh, predicate = null) {
  const geo = mesh.geometry;
  const pos = geo.attributes.position;
  const normal = geo.attributes.normal;
  const index = geo.index?.array || null;
  const count = index ? index.length : pos.count;
  const triCount = count / 3;
  const positions = [];
  const normals = [];
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const na = new THREE.Vector3();
  const nb = new THREE.Vector3();
  const nc = new THREE.Vector3();
  const centroid = new THREE.Vector3();
  const normalMatrix = new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld);

  for (let t = 0; t < triCount; t++) {
    const ia = index ? index[t * 3] : t * 3;
    const ib = index ? index[t * 3 + 1] : t * 3 + 1;
    const ic = index ? index[t * 3 + 2] : t * 3 + 2;
    a.fromBufferAttribute(pos, ia).applyMatrix4(mesh.matrixWorld);
    b.fromBufferAttribute(pos, ib).applyMatrix4(mesh.matrixWorld);
    c.fromBufferAttribute(pos, ic).applyMatrix4(mesh.matrixWorld);
    centroid.copy(a).add(b).add(c).multiplyScalar(1 / 3);
    if (predicate && !predicate(centroid)) continue;
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    if (normal) {
      na.fromBufferAttribute(normal, ia).applyMatrix3(normalMatrix).normalize();
      nb.fromBufferAttribute(normal, ib).applyMatrix3(normalMatrix).normalize();
      nc.fromBufferAttribute(normal, ic).applyMatrix3(normalMatrix).normalize();
      normals.push(na.x, na.y, na.z, nb.x, nb.y, nb.z, nc.x, nc.y, nc.z);
    }
  }
  if (!positions.length) return null;
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  if (normals.length) out.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  else out.computeVertexNormals();
  out.computeBoundingBox();
  out.computeBoundingSphere();
  return out;
}

function componentTriangles(mesh) {
  const geo = mesh.geometry;
  const pos = geo.attributes.position;
  const index = geo.index?.array || null;
  const count = index ? index.length : pos.count;
  const triCount = count / 3;
  const vertCount = pos.count;
  const parent = new Int32Array(vertCount);
  for (let i = 0; i < vertCount; i++) parent[i] = i;
  const find = (x) => {
    let r = x;
    while (parent[r] !== r) r = parent[r];
    while (parent[x] !== r) { const p = parent[x]; parent[x] = r; x = p; }
    return r;
  };
  const union = (x, y) => {
    const rx = find(x), ry = find(y);
    if (rx !== ry) parent[ry] = rx;
  };
  const triangles = new Array(triCount);
  for (let t = 0; t < triCount; t++) {
    const a = index ? index[t * 3] : t * 3;
    const b = index ? index[t * 3 + 1] : t * 3 + 1;
    const c = index ? index[t * 3 + 2] : t * 3 + 2;
    union(a, b); union(b, c);
    triangles[t] = [a, b, c];
  }
  const groups = new Map();
  const v = new THREE.Vector3();
  for (let t = 0; t < triCount; t++) {
    const [a, b, c] = triangles[t];
    const root = find(a);
    let g = groups.get(root);
    if (!g) { g = { tris: [], min: new THREE.Vector3(1e9, 1e9, 1e9), max: new THREE.Vector3(-1e9, -1e9, -1e9) }; groups.set(root, g); }
    g.tris.push(t);
    for (const vi of [a, b, c]) {
      v.fromBufferAttribute(pos, vi).applyMatrix4(mesh.matrixWorld);
      g.min.min(v); g.max.max(v);
    }
  }
  return [...groups.values()].map(g => ({
    tris: g.tris,
    center: g.min.clone().add(g.max).multiplyScalar(.5),
    min: g.min,
    max: g.max,
  }));
}

function bakeTriangleList(mesh, triangles) {
  const geo = mesh.geometry;
  const pos = geo.attributes.position;
  const normal = geo.attributes.normal;
  const index = geo.index?.array || null;
  const normalMatrix = new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld);
  const positions = [];
  const normals = [];
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const na = new THREE.Vector3();
  const nb = new THREE.Vector3();
  const nc = new THREE.Vector3();
  for (const t of triangles) {
    const ia = index ? index[t * 3] : t * 3;
    const ib = index ? index[t * 3 + 1] : t * 3 + 1;
    const ic = index ? index[t * 3 + 2] : t * 3 + 2;
    a.fromBufferAttribute(pos, ia).applyMatrix4(mesh.matrixWorld);
    b.fromBufferAttribute(pos, ib).applyMatrix4(mesh.matrixWorld);
    c.fromBufferAttribute(pos, ic).applyMatrix4(mesh.matrixWorld);
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    if (normal) {
      na.fromBufferAttribute(normal, ia).applyMatrix3(normalMatrix).normalize();
      nb.fromBufferAttribute(normal, ib).applyMatrix3(normalMatrix).normalize();
      nc.fromBufferAttribute(normal, ic).applyMatrix3(normalMatrix).normalize();
      normals.push(na.x, na.y, na.z, nb.x, nb.y, nb.z, nc.x, nc.y, nc.z);
    }
  }
  if (!positions.length) return null;
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  if (normals.length) out.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  else out.computeVertexNormals();
  out.computeBoundingBox();
  out.computeBoundingSphere();
  return out;
}

function mergeByMaterial(entries) {
  const buckets = new Map();
  for (const { geometry, material, shadow } of entries) {
    if (!geometry) continue;
    let bucket = buckets.get(material);
    if (!bucket) { bucket = { material, geos: [], shadow: false }; buckets.set(material, bucket); }
    bucket.geos.push(geometry);
    bucket.shadow = bucket.shadow || shadow;
  }
  const out = [];
  for (const bucket of buckets.values()) {
    const merged = bucket.geos.length === 1 ? bucket.geos[0] : mergeGeometries(bucket.geos, false);
    if (!merged) {
      for (const g of bucket.geos) g.dispose();
      continue;
    }
    if (bucket.geos.length > 1) for (const g of bucket.geos) g.dispose();
    const mesh = new THREE.Mesh(merged, bucket.material);
    mesh.castShadow = bucket.shadow;
    out.push(mesh);
  }
  return out;
}

/* The supplied models use one flat material per painted panel, so an imported
   mesh can cost a draw call for every colour. Bake each material colour into a
   vertex-colour attribute and merge those parts into one mesh. Shadows and
   silhouette do not change; the draw-call count collapses. */
function paintWithMaterialColor(geometry, material) {
  const color = material?.color || new THREE.Color(0xffffff);
  const count = geometry.attributes.position.count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geometry;
}

function mergeColored(entries, material) {
  const geos = [];
  let shadow = false;
  for (const entry of entries) {
    if (!entry.geometry) continue;
    paintWithMaterialColor(entry.geometry, entry.material);
    geos.push(entry.geometry);
    shadow = shadow || entry.shadow;
  }
  if (!geos.length) return null;
  const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
  if (geos.length > 1) for (const g of geos) g.dispose();
  if (!merged) return null;
  const mesh = new THREE.Mesh(merged, material);
  mesh.castShadow = shadow;
  return mesh;
}

/* Build a final-space transform. All supplied models are authored at very
   different scales, so everything is baked into metres once at load time. */
function makeTransform(root, axis, targetLen, rotateY = 0) {
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const rawLen = axis === 'x' ? size.x : size.z;
  const scale = targetLen / Math.max(rawLen, 0.001);
  const rotation = new THREE.Matrix4().makeRotationY(rotateY);
  const scaling = new THREE.Matrix4().makeScale(scale, scale, scale);
  const oriented = new THREE.Box3();
  const v = new THREE.Vector3();
  for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
    v.set(x, y, z).applyMatrix4(rotation).applyMatrix4(scaling);
    oriented.expandByPoint(v);
  }
  const center = oriented.getCenter(new THREE.Vector3());
  const translation = new THREE.Matrix4().makeTranslation(-center.x, -oriented.min.y, -center.z);
  const matrix = new THREE.Matrix4().multiplyMatrices(translation, scaling).multiply(rotation);
  return { matrix, scale, center, oriented };
}

function attachToHolder(src, matrix) {
  const holder = new THREE.Group();
  holder.add(src);
  holder.applyMatrix4(matrix);
  holder.updateMatrixWorld(true);
  return holder;
}

function collectBogieMeshes(node) {
  const meshes = [];
  node.traverse(o => { if (o.isMesh) meshes.push(o); });
  return meshes;
}

function installTrackShader(material) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTrackTime = { value: 0 };
    shader.vertexShader = `varying float vTrackZ;\n${shader.vertexShader.replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\nvTrackZ = position.z;'
    )}`;
    shader.fragmentShader = `varying float vTrackZ;\nuniform float uTrackTime;\n${shader.fragmentShader.replace(
      '#include <color_fragment>',
      `#include <color_fragment>
       float link = step(0.5, fract(vTrackZ * 1.75 - uTrackTime));
       diffuseColor.rgb *= (0.76 + 0.48 * link);`
    )}`;
    material.userData.shader = shader;
  };
  material.customProgramCacheKey = () => 'nova-tank-track';
  material.needsUpdate = true;
}

function preparePolice(gltf) {
  const src = gltf.scene;
  const { matrix, scale } = makeTransform(src, 'z', 4.7, 0);
  const holder = attachToHolder(src, matrix);
  const wheelNodes = [];
  holder.traverse(o => { if (/^Wheel_[LR]_[FB]$/.test(o.name)) wheelNodes.push(o); });
  const wheelMeshes = new Set();
  const wheelGroups = [];
  for (const node of wheelNodes) {
    const meshes = collectBogieMeshes(node);
    if (!meshes.length) continue;
    for (const mesh of meshes) wheelMeshes.add(mesh);
    const pivot = node.getWorldPosition(new THREE.Vector3());
    const entries = meshes.map(mesh => ({ geometry: bakeTriangles(mesh), material: mesh.material }));
    const group = new THREE.Group();
    group.position.copy(pivot);
    group.userData.wheel = { front: node.name.includes('_F'), side: Math.sign(pivot.x) || 1 };
    for (const mesh of mergeByMaterial(entries)) {
      mesh.geometry.translate(-pivot.x, -pivot.y, -pivot.z);
      mesh.castShadow = false;
      group.add(mesh);
    }
    wheelGroups.push(group);
  }
  const bodyEntries = [];
  holder.traverse(mesh => {
    if (!mesh.isMesh || wheelMeshes.has(mesh)) return;
    bodyEntries.push({ geometry: bakeTriangles(mesh), material: mesh.material, shadow: true });
  });
  const body = new THREE.Group();
  const lightNames = new Set(['Base_Color', 'Siren_Red', 'Siren_Blue', 'Lights', 'Lights_red', 'Lights_Yellow']);
  const lightEntries = [];
  const detailEntries = [];
  for (const entry of bodyEntries) {
    if (lightNames.has(entry.material?.name)) lightEntries.push(entry);
    else detailEntries.push(entry);
  }
  for (const mesh of mergeByMaterial(lightEntries)) {
    const name = mesh.material.name;
    if (name === 'Base_Color') mesh.userData.bodyMaterial = true;
    if (name === 'Siren_Red') mesh.userData.sirenRed = true;
    if (name === 'Siren_Blue') mesh.userData.sirenBlue = true;
    if (name === 'Lights') mesh.userData.headLight = true;
    if (name === 'Lights_red') mesh.userData.brakeLight = true;
    if (name === 'Lights_Yellow') mesh.userData.turnLight = true;
    body.add(mesh);
  }
  const policeDetailMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: .4 });
  const policeDetail = mergeColored(detailEntries, policeDetailMat);
  if (policeDetail) { policeDetail.userData.policeDetail = true; body.add(policeDetail); }
  const group = new THREE.Group();
  group.add(body);
  for (const wheel of wheelGroups) group.add(wheel);
  group.userData.modelAxisZ = true;
  group.userData.suppliedModel = 'police';
  prepared.police = group;

  registerVehicleFactory('police', (color = 0xe8edf0) => {
    const instance = group.clone(true);
    const find = (flag) => {
      let found = null;
      instance.traverse(o => { if (!found && o.isMesh && o.userData[flag]) found = o; });
      return found;
    };
    const bodyMesh = find('bodyMaterial');
    const bodyMat = bodyMesh ? bodyMesh.material.clone() : new THREE.MeshStandardMaterial({ color });
    if (bodyMesh) bodyMesh.material = bodyMat;
    bodyMat.color.setHex(color);
    const sirenRed = find('sirenRed');
    const sirenBlue = find('sirenBlue');
    if (sirenRed) sirenRed.material = sirenRed.material.clone();
    if (sirenBlue) sirenBlue.material = sirenBlue.material.clone();
    const head = find('headLight');
    const brake = find('brakeLight');
    const turn = find('turnLight');
    if (head) head.material = head.material.clone();
    if (brake) brake.material = brake.material.clone();
    if (turn) turn.material = turn.material.clone();
    const wheels = instance.children
      .filter(o => o.userData.wheel)
      .map(o => ({ mesh: o, front: !!o.userData.wheel.front, side: o.userData.wheel.side }));
    return {
      group: instance,
      wheels,
      bodyMat,
      headMats: head ? [head.material] : [],
      brakeMats: brake ? [brake.material] : [],
      turnMats: turn ? [turn.material] : [],
      sirenMats: {
        red: sirenRed?.material || null,
        blue: sirenBlue?.material || null,
      },
      type: 'police',
    };
  });
}

function prepareTank(gltf, type, low = false) {
  const src = gltf.scene;
  const { matrix, scale } = makeTransform(src, 'x', 8.8, -Math.PI / 2);
  const holder = attachToHolder(src, matrix);
  const turretWorldY = scale * 6.4 + matrix.elements[13];
  const wheelMesh = [];
  holder.traverse(o => {
    if (o.isMesh && /lambert14/i.test(o.material?.name || o.name)) wheelMesh.push(o);
  });
  const wheelSet = new Set(wheelMesh);
  const wheelGroups = [];
  for (const mesh of wheelMesh) {
    const comps = componentTriangles(mesh);
    const bins = new Map();
    for (const comp of comps) {
      const key = `${Math.round(comp.center.z * 2) / 2}|${Math.sign(comp.center.x)}`;
      let bin = bins.get(key);
      if (!bin) { bin = { tris: [], center: new THREE.Vector3(), weight: 0 }; bins.set(key, bin); }
      bin.tris.push(...comp.tris);
      bin.center.addScaledVector(comp.center, comp.tris.length);
      bin.weight += comp.tris.length;
    }
    for (const bin of bins.values()) {
      if (bin.weight < 24) continue;
      bin.center.multiplyScalar(1 / bin.weight);
      const geo = bakeTriangleList(mesh, bin.tris);
      if (!geo) continue;
      geo.translate(-bin.center.x, -bin.center.y, -bin.center.z);
      const group = new THREE.Group();
      group.position.copy(bin.center);
      group.userData.wheel = { front: false, side: Math.sign(bin.center.x) || 1 };
      const wheel = new THREE.Mesh(geo, mesh.material);
      wheel.castShadow = false;
      group.add(wheel);
      wheelGroups.push(group);
    }
  }

  const hullEntries = [];
  const turretEntries = [];
  const turretCenter = new THREE.Vector3();
  let turretWeight = 0;
  holder.traverse(mesh => {
    if (!mesh.isMesh || wheelSet.has(mesh)) return;
    const isTurret = (centroid) => centroid.y > turretWorldY;
    const hull = bakeTriangles(mesh, c => !isTurret(c));
    const turret = bakeTriangles(mesh, isTurret);
    if (hull) hullEntries.push({ geometry: hull, material: mesh.material, shadow: true });
    if (turret) {
      turretEntries.push({ geometry: turret, material: mesh.material, shadow: true });
      const count = turret.attributes.position.count;
      const pos = turret.attributes.position;
      for (let i = 0; i < count; i += 3) {
        turretCenter.x += (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
        turretCenter.z += (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
        turretWeight++;
      }
    }
  });
  if (turretWeight) turretCenter.multiplyScalar(1 / turretWeight);
  const body = new THREE.Group();
  const bodyTintEntries = hullEntries.filter(e => /lambert3/i.test(e.material?.name || ''));
  const trackEntries = hullEntries.filter(e => /lambert4/i.test(e.material?.name || ''));
  const hullDetailEntries = hullEntries.filter(e => !/lambert3|lambert4/i.test(e.material?.name || ''));
  for (const mesh of mergeByMaterial(bodyTintEntries)) {
    mesh.userData.bodyMaterial = true;
    body.add(mesh);
  }
  for (const mesh of mergeByMaterial(trackEntries)) {
    mesh.userData.trackMaterial = true;
    body.add(mesh);
  }
  const tankDetailMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .68, metalness: .32 });
  const hullDetail = mergeColored(hullDetailEntries, tankDetailMat);
  if (hullDetail) body.add(hullDetail);
  const turretGroup = new THREE.Group();
  turretGroup.name = 'turret';
  turretGroup.position.set(turretCenter.x, 0, turretCenter.z);
  const turretMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62, metalness: .38 });
  const turretMesh = mergeColored(turretEntries, turretMat);
  if (turretMesh) {
    turretMesh.geometry.translate(-turretCenter.x, 0, -turretCenter.z);
    turretGroup.add(turretMesh);
  }
  body.add(turretGroup);
  const group = new THREE.Group();
  group.add(body);
  for (const wheel of wheelGroups) group.add(wheel);
  group.userData.modelAxisZ = true;
  group.userData.suppliedModel = low ? 't90-low' : 't90';
  if (low) prepared.tankLow = group;
  else prepared.tank = group;

  const factory = (color = 0x4b5638) => {
    const instance = group.clone(true);
    const findMesh = (flag) => {
      let found = null;
      instance.traverse(o => { if (!found && o.isMesh && o.userData[flag]) found = o; });
      return found;
    };
    const bodyMesh = findMesh('bodyMaterial');
    const bodyMat = bodyMesh ? bodyMesh.material.clone() : new THREE.MeshStandardMaterial({ color });
    if (bodyMesh) bodyMesh.material = bodyMat;
    const trackMesh = findMesh('trackMaterial');
    let trackMat = null;
    if (trackMesh) {
      trackMat = trackMesh.material.clone();
      trackMat.color.setHex(0x3b3b34);
      installTrackShader(trackMat);
      trackMesh.material = trackMat;
    }
    const turret = instance.getObjectByName('turret');
    const wheels = instance.children
      .filter(o => o.userData.wheel)
      .map(o => ({ mesh: o, front: false, side: o.userData.wheel.side }));
    return {
      group: instance,
      wheels,
      bodyMat,
      turret,
      trackMat,
      headMats: [],
      brakeMats: [],
      turnMats: [],
      type,
    };
  };
  if (low) registerVehicleFactory('tankLow', factory);
  else {
    registerVehicleFactory('tank', factory);
    registerVehicleFactory('fastTank', factory);
  }
}

function prepareTrain(gltf) {
  const src = gltf.scene;
  const { matrix } = makeTransform(src, 'x', 58, Math.PI / 2);
  const holder = attachToHolder(src, matrix);
  const bogieNames = ['tel_p', 'tel_z', 'tel_z001', 'tel_z002'];
  const bogieNodes = [];
  for (const name of bogieNames) {
    const node = holder.getObjectByName(name);
    if (node) bogieNodes.push({ node, name });
  }
  const bogieMeshes = new Set();
  for (const { node } of bogieNodes) for (const mesh of collectBogieMeshes(node)) bogieMeshes.add(mesh);

  const bodyEntries = [];
  holder.traverse(mesh => {
    if (!mesh.isMesh || bogieMeshes.has(mesh)) return;
    bodyEntries.push({ geometry: bakeTriangles(mesh), material: mesh.material, shadow: false });
  });
  const body = new THREE.Group();
  body.name = 'trainBody';
  const trainBodyMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .45, metalness: .45 });
  const bodyMesh = mergeColored(bodyEntries.map(e => ({ ...e, shadow: true })), trainBodyMat);
  if (bodyMesh) body.add(bodyMesh);

  const group = new THREE.Group();
  group.add(body);

  const trainBogieMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6, metalness: .55 });
  const makeBogie = (entries, name) => {
    const box = new THREE.Box3();
    for (const e of entries) {
      e.geometry.computeBoundingBox();
      box.union(e.geometry.boundingBox);
    }
    const pivot = box.getCenter(new THREE.Vector3());
    const bogie = new THREE.Group();
    bogie.name = name;
    bogie.position.copy(pivot);
    bogie.userData.bogie = true;
    const mesh = mergeColored(entries.map(e => ({ ...e, shadow: true })), trainBogieMat);
    if (mesh) {
      mesh.geometry.translate(-pivot.x, -pivot.y, -pivot.z);
      bogie.add(mesh);
    }
    group.add(bogie);
  };

  let bogieIndex = 0;
  for (const { node, name } of bogieNodes) {
    const meshes = collectBogieMeshes(node);
    if (!meshes.length) continue;
    if (name === 'tel_p' || name === 'tel_z') {
      const entries = [];
      for (const mesh of meshes) entries.push({ geometry: bakeTriangles(mesh), material: mesh.material, shadow: false });
      makeBogie(entries, `bogie_${bogieIndex++}`);
      continue;
    }
    const box = new THREE.Box3().setFromObject(node);
    const splitX = box.getCenter(new THREE.Vector3()).x;
    const leftEntries = [];
    const rightEntries = [];
    for (const mesh of meshes) {
      const left = bakeTriangles(mesh, c => c.x < splitX);
      const right = bakeTriangles(mesh, c => c.x >= splitX);
      if (left) leftEntries.push({ geometry: left, material: mesh.material, shadow: false });
      if (right) rightEntries.push({ geometry: right, material: mesh.material, shadow: false });
    }
    if (leftEntries.length) makeBogie(leftEntries, `bogie_${bogieIndex++}`);
    if (rightEntries.length) makeBogie(rightEntries, `bogie_${bogieIndex++}`);
  }
  group.userData.modelAxisZ = true;
  group.userData.lastochka = true;
  group.userData.trainLength = 58;
  group.userData.suppliedModel = 'lastochka';
  prepared.train = group;
}

export function createTrainModel() {
  if (!prepared.train) return null;
  const group = prepared.train.clone(true);
  group.userData.bogies = group.children.filter(o => o.userData?.bogie);
  group.userData.lastochka = true;
  group.userData.modelAxisZ = true;
  group.userData.trainLength = 58;
  return group;
}

export async function preloadVehicleModels(onProgress) {
  const jobs = [
    { key: 'police', file: 'police_car.glb', prepare: preparePolice },
    { key: 'tank', file: 't90.glb', prepare: (g) => prepareTank(g, 'tank', false) },
    { key: 'train', file: 'lastochka.glb', prepare: prepareTrain },
  ];
  let done = 0;
  const results = await Promise.allSettled(jobs.map(async (job) => {
    const gltf = await loadGLB(job.file);
    job.prepare(gltf);
    done++;
    onProgress?.(done, jobs.length);
  }));
  for (let i = 0; i < results.length; i++) {
    if (results[i].status === 'rejected') {
      console.warn(`Supplied vehicle ${jobs[i].key} could not be loaded; using the procedural model.`, results[i].reason);
    }
  }
  return {
    police: !!prepared.police,
    tank: !!prepared.tank,
    tankLow: !!prepared.tankLow,
    train: !!prepared.train,
  };
}
