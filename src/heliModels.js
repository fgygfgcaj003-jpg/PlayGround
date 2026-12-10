import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// ---------------------------------------------------------------------------
// Rotary-wing airframes.  The Mi-35M and AH-64D are real GLB models with no
// animation tracks, so the rotors are split out of the baked mesh at load
// time and re-parented under spinning pivots.  Everything is normalised to
// the game's convention: +Y up, nose toward -Z, one unit = one metre.
// ---------------------------------------------------------------------------

const BASE = (import.meta.env && import.meta.env.BASE_URL) || '/';

export const HELI_SPECS = {
  blue: {
    team: 'blue',
    url: `${BASE}models/mi35.glb`,
    orient: 0,
    targetLength: 18.8,
    // The baked main rotor and tail rotor are one mesh.  Components behind
    // the main disc (z > 8 m in model space) belong to the tail rotor.
    mainMaterials: ['static_rotor'],
    tailFromMain: { split: 8 },
    tailRotor: 'baked',
    tailAxis: 'x',
    name: 'Mi-35M HIND-E', role: 'ATTACK',
    hp: 430, speed: 50, accel: 10, seats: 6,
    markerY: 6.4, camOffset: [0, 8.2, 27], cockpit: [0, 2.5, -3.4], exit: [3.7, 1.4, 1.2],
    dims: { w: 17.2, h: 5.4, l: 21.5 },
    turret: [0, 0.12, -4.5],
    atgmPoints: [[-2.85, 0.55, -0.2], [2.85, 0.55, -0.2]],
    rocketPoints: [[-2.72, 0.45, -0.2], [2.72, 0.45, -0.2]],
    weapon: { name: 'GSh-23V 23MM', dmg: 23, splash: 0, cooldown: .075, ammo: 460, cal: 'cannon' },
    rockets: { name: 'S-8 80MM', count: 40, dmg: 64, splash: 7.5, cooldown: 1.35 },
    missiles: { name: '9M120 ATAKA', count: 8, dmg: 250, splash: 4.5, cooldown: 5.5, range: 820 }
  },
  red: {
    team: 'red',
    url: `${BASE}models/apache.glb`,
    orient: Math.PI / 2, // model nose points +X; rotate it onto -Z
    targetLength: 16.5,
    mainMaterials: ['Main_Body_1', 'Main_Body_2'],
    tailRotor: 'baked',
    tailAxis: 'x',
    name: 'AH-64D APACHE', role: 'ATTACK',
    hp: 400, speed: 51, accel: 10.5, seats: 2,
    markerY: 5.3, camOffset: [0, 6.6, 22], cockpit: [0, 2.1, -2.9], exit: [2.9, 1.3, 1.1],
    dims: { w: 14.0, h: 4.8, l: 17.6 },
    turret: [0, -0.15, -2.75],
    atgmPoints: [[-2.65, 0.45, -2.0], [2.65, 0.45, -2.0]],
    rocketPoints: [[-2.65, 0.35, -1.8], [2.65, 0.35, -1.8]],
    weapon: { name: 'M230 30MM', dmg: 34, splash: .8, cooldown: .11, ammo: 380, cal: 'cannon' },
    rockets: { name: 'HYDRA 70', count: 38, dmg: 60, splash: 7, cooldown: 1.2 },
    missiles: { name: 'AGM-114 HELLFIRE', count: 8, dmg: 285, splash: 4, cooldown: 5.2, range: 980 }
  }
};

let templates = null;
let loading = null;

export function preloadHelicopterModels() {
  if (templates) return Promise.resolve(templates);
  if (loading) return loading;
  const loader = new GLTFLoader();
  loading = Promise.all(Object.entries(HELI_SPECS).map(async ([team, spec]) => {
    const gltf = await loader.loadAsync(spec.url);
    return [team, prepare(team, spec, gltf)];
  })).then(pairs => {
    templates = Object.fromEntries(pairs);
    return templates;
  }).catch(err => {
    loading = null;
    throw err;
  });
  return loading;
}

export function helicopterTemplate(team) {
  if (!templates) return null;
  return templates[team] || templates.blue || null;
}

// --------------------------------------------------------------- utilities
function flatten(scene) {
  scene.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(scene.matrixWorld).invert();
  const flat = new THREE.Group();
  flat.name = 'AIRFRAME';
  const meshes = [];
  scene.traverse(o => { if (o.isMesh) meshes.push(o); });
  for (const mesh of meshes) {
    const geo = mesh.geometry.clone();
    geo.applyMatrix4(mesh.matrixWorld.clone().premultiply(inv));
    const m = new THREE.Mesh(geo, mesh.material);
    m.name = mesh.name || '';
    flat.add(m);
  }
  return flat;
}

function triangleList(geo) {
  const idx = geo.index;
  const count = idx ? idx.count : geo.attributes.position.count;
  const tris = new Array(Math.floor(count / 3));
  for (let t = 0; t < tris.length; t++) {
    tris[t] = idx ? [idx.getX(t * 3), idx.getX(t * 3 + 1), idx.getX(t * 3 + 2)]
      : [t * 3, t * 3 + 1, t * 3 + 2];
  }
  return tris;
}

function subGeometry(geo, tris) {
  const out = new THREE.BufferGeometry();
  for (const [name, attr] of Object.entries(geo.attributes)) {
    const item = attr.itemSize;
    const arr = new Float32Array(tris.length * 3 * item);
    let o = 0;
    for (const tri of tris) {
      for (const vi of tri) {
        for (let k = 0; k < item; k++) arr[o++] = attr.array[vi * item + k];
      }
    }
    out.setAttribute(name, new THREE.BufferAttribute(arr, item, attr.normalized));
  }
  return out;
}

// Split a geometry into connected islands.  GLB meshes are often index-split
// at UV seams, so vertices are welded by position before the union-find pass.
function components(geo) {
  const pos = geo.attributes.position;
  const tris = triangleList(geo);
  const weld = new Map();
  const parent = [];
  const find = a => { while (parent[a] !== a) { parent[a] = parent[parent[a]]; a = parent[a]; } return a; };
  const union = (a, b) => { a = find(a); b = find(b); if (a !== b) parent[a] = b; };
  const nodeOf = i => {
    const key = `${pos.getX(i).toFixed(3)},${pos.getY(i).toFixed(3)},${pos.getZ(i).toFixed(3)}`;
    let n = weld.get(key);
    if (n == null) { n = parent.length; weld.set(key, n); parent.push(n); }
    return n;
  };
  const triNode = new Uint32Array(tris.length);
  for (let t = 0; t < tris.length; t++) {
    const a = nodeOf(tris[t][0]), b = nodeOf(tris[t][1]), c = nodeOf(tris[t][2]);
    union(a, b); union(b, c); triNode[t] = a;
  }
  const map = new Map();
  for (let t = 0; t < tris.length; t++) {
    const root = find(triNode[t]);
    let c = map.get(root);
    if (!c) {
      c = { tris: [], min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] };
      map.set(root, c);
    }
    c.tris.push(tris[t]);
    for (const vi of tris[t]) {
      const v = [pos.getX(vi), pos.getY(vi), pos.getZ(vi)];
      for (let k = 0; k < 3; k++) {
        if (v[k] < c.min[k]) c.min[k] = v[k];
        if (v[k] > c.max[k]) c.max[k] = v[k];
      }
    }
  }
  return [...map.values()].map(c => ({
    tris: c.tris,
    center: new THREE.Vector3((c.min[0] + c.max[0]) / 2, (c.min[1] + c.max[1]) / 2, (c.min[2] + c.max[2]) / 2),
    size: new THREE.Vector3(c.max[0] - c.min[0], c.max[1] - c.min[1], c.max[2] - c.min[2])
  }));
}

function rotorBlur(radius, normal, name) {
  const geo = new THREE.CircleGeometry(radius, 32);
  if (normal === 'x') geo.rotateY(Math.PI / 2);
  else if (normal === 'y') geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({
    color: 0x141817, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide
  });
  const disc = new THREE.Mesh(geo, mat);
  disc.name = name;
  disc.renderOrder = 2;
  return disc;
}

function expandBox(box, geo, tris) {
  const pos = geo.attributes.position;
  for (const tri of tris) {
    for (const vi of tri) box.expandByPoint(new THREE.Vector3(pos.getX(vi), pos.getY(vi), pos.getZ(vi)));
  }
}

// Rotor blades are authored as thin single-sided surfaces on some GLBs; force
// double-sided rendering so they never vanish when viewed from above.
function rotorMaterial(mat) {
  const m = mat.clone();
  m.side = THREE.DoubleSide;
  return m;
}

// ------------------------------------------------------------ preparation
function prepare(team, spec, gltf) {
  const flat = flatten(gltf.scene);

  // Put every airframe into game orientation before measuring it.
  if (spec.orient) {
    const rot = new THREE.Matrix4().makeRotationY(spec.orient);
    for (const m of flat.children) m.geometry.applyMatrix4(rot);
  }

  const wanted = (spec.mainMaterials || []).map(s => s.toLowerCase());
  const hits = new Map(); // mesh -> { main: triangles, tail: triangles, body: triangles }
  const mainBox = new THREE.Box3();
  const tailBox = new THREE.Box3();

  for (const mesh of flat.children) {
    const matName = String(mesh.material?.name || '').toLowerCase();
    if (!wanted.some(w => matName.includes(w))) continue;
    const comps = components(mesh.geometry);
    const buckets = { main: [], tail: [], body: [] };
    for (const c of comps) {
      let part = null;
      if (team === 'blue') {
        part = c.center.z > (spec.tailFromMain?.split ?? 8) ? 'tail' : 'main';
      } else {
        // AH-64D: the four main blades are long flat islands above the
        // fuselage; the tail rotor is the thin vertical disc at the fin.
        const span = Math.max(c.size.x, c.size.z);
        if (c.center.y > .13 && span > .5 && c.size.y < .15) part = 'main';
        else if (c.center.z > .85 && c.size.x < .1 && Math.max(c.size.y, c.size.z) > .25) part = 'tail';
      }
      if (part === 'main') {
        buckets.main.push(...c.tris);
        expandBox(mainBox, mesh.geometry, c.tris);
      } else if (part === 'tail') {
        buckets.tail.push(...c.tris);
        expandBox(tailBox, mesh.geometry, c.tris);
      } else {
        buckets.body.push(...c.tris);
      }
    }
    hits.set(mesh, buckets);
  }

  const rotors = { main: null, tail: null, mainDisc: null, tailDisc: null };

  if (!mainBox.isEmpty()) {
    const pivot = mainBox.getCenter(new THREE.Vector3());
    const pivotGroup = new THREE.Group();
    pivotGroup.name = 'ROTOR_MAIN';
    pivotGroup.position.copy(pivot);
    for (const [mesh, buckets] of hits) {
      if (!buckets.main.length) continue;
      const geo = subGeometry(mesh.geometry, buckets.main);
      geo.translate(-pivot.x, -pivot.y, -pivot.z);
      pivotGroup.add(new THREE.Mesh(geo, rotorMaterial(mesh.material)));
    }
    const radius = Math.max(mainBox.max.x - mainBox.min.x, mainBox.max.z - mainBox.min.z) * .5;
    const disc = rotorBlur(radius * 1.01, 'y', 'ROTOR_MAIN_DISC');
    pivotGroup.add(disc);
    rotors.main = pivotGroup;
    rotors.mainDisc = disc;
    flat.add(pivotGroup);
  }

  if (!tailBox.isEmpty()) {
    const pivot = tailBox.getCenter(new THREE.Vector3());
    const pivotGroup = new THREE.Group();
    pivotGroup.name = 'ROTOR_TAIL';
    pivotGroup.position.copy(pivot);
    for (const [mesh, buckets] of hits) {
      if (!buckets.tail.length) continue;
      const geo = subGeometry(mesh.geometry, buckets.tail);
      geo.translate(-pivot.x, -pivot.y, -pivot.z);
      pivotGroup.add(new THREE.Mesh(geo, rotorMaterial(mesh.material)));
    }
    const tailAxis = spec.tailAxis || 'x';
    const radius = tailAxis === 'z'
      ? Math.max(tailBox.max.x - tailBox.min.x, tailBox.max.y - tailBox.min.y) * .5
      : Math.max(tailBox.max.y - tailBox.min.y, tailBox.max.z - tailBox.min.z) * .5;
    const disc = rotorBlur(radius * 1.05, tailAxis, 'ROTOR_TAIL_DISC');
    pivotGroup.add(disc);
    rotors.tail = pivotGroup;
    rotors.tailDisc = disc;
    flat.add(pivotGroup);
  } else if (spec.tailRotor === 'procedural') {
    // The Sketchfab Apache has no modelled tail rotor; add a compact four
    // bladed unit in the same place as the real aircraft's.
    const pivot = new THREE.Group();
    pivot.name = 'ROTOR_TAIL';
    // Tail sits at +Z after orientation; the rotor is mounted on the left.
    pivot.position.set(-0.055, 0.16, 1.04);
    const mat = new THREE.MeshStandardMaterial({ color: 0x1a1d1c, roughness: .7, metalness: .35 });
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(.018, .36, .045), mat);
      blade.position.set(0, Math.cos(a) * .18, Math.sin(a) * .18);
      blade.rotation.x = a;
      pivot.add(blade);
    }
    const hubGeo = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .11, 8), mat);
    hubGeo.rotation.z = Math.PI / 2;
    pivot.add(hubGeo);
    const disc = rotorBlur(.22, 'x', 'ROTOR_TAIL_DISC');
    pivot.add(disc);
    rotors.tail = pivot;
    rotors.tailDisc = disc;
    flat.add(pivot);
  }

  // Remove the rotor triangles from the fixed airframe.
  for (const [mesh, buckets] of hits) {
    if (buckets.body.length) mesh.geometry = subGeometry(mesh.geometry, buckets.body);
    else mesh.removeFromParent();
  }

  // Normalise scale and pivot: bottom of the gear at -1.4 (the ride height the
  // Vehicle class uses for helicopters), airframe centred over its origin.
  const box = new THREE.Box3().setFromObject(flat);
  const size = box.getSize(new THREE.Vector3());
  const scale = spec.targetLength / Math.max(.001, size.z);
  const holder = new THREE.Group();
  holder.name = 'HELI';
  holder.scale.setScalar(scale);
  flat.position.set(
    -(box.min.x + box.max.x) * .5,
    -box.min.y - 1.4 / scale,
    -(box.min.z + box.max.z) * .5
  );
  holder.add(flat);

  // Chin gun aiming pivot (invisible; the baked gun supplies the visuals).
  const turret = new THREE.Group();
  turret.name = 'GUN_TURRET';
  turret.position.set(spec.turret[0], spec.turret[1], spec.turret[2]);
  holder.add(turret);
  const barrel = new THREE.Group();
  barrel.name = 'GUN_BARREL';
  turret.add(barrel);

  // Anti-collision beacon on the fin.
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(.09, 6, 4), new THREE.MeshBasicMaterial({ color: 0xff4422 }));
  beacon.name = 'BEACON';
  beacon.position.set(0, 3.05, 4.6);
  holder.add(beacon);

  holder.userData.dims = spec.dims;
  holder.userData.metrics = { scale, rawLength: size.z, length: size.z * scale };

  return { holder, rotors, turret, barrel, beacon, spec, scale };
}

export function modelHelicopterDef(team, template) {
  const spec = template.spec;
  const group = template.holder.clone(true);
  group.traverse(o => {
    if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; }
  });
  const rotor = group.getObjectByName('ROTOR_MAIN');
  const tailRotor = group.getObjectByName('ROTOR_TAIL');
  const mainDisc = group.getObjectByName('ROTOR_MAIN_DISC');
  const tailDisc = group.getObjectByName('ROTOR_TAIL_DISC');
  const turret = group.getObjectByName('GUN_TURRET');
  const beacon = group.getObjectByName('BEACON');

  const detachables = [];
  if (rotor) detachables.push({ name: 'rotor', obj: rotor, threshold: .16 });
  if (tailRotor) detachables.push({ name: 'tailRotor', obj: tailRotor, threshold: .42 });

  return {
    group, rotor, tailRotor, rotorDisc: mainDisc, tailDisc,
    tailAxis: spec.tailAxis || 'x',
    glass: null, beacon, turret, barrel: null,
    parts: {}, detachables,
    name: spec.name, type: 'heli', role: spec.role,
    hp: spec.hp, speed: spec.speed, accel: spec.accel, seats: spec.seats,
    markerY: spec.markerY, camOffset: spec.camOffset, cockpit: spec.cockpit, exit: spec.exit,
    dims: spec.dims, atgmPoints: spec.atgmPoints, rocketPoints: spec.rocketPoints,
    weapon: spec.weapon, rockets: spec.rockets, missiles: spec.missiles
  };
}
