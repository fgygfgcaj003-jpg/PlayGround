import * as THREE from 'three';

const matCache = new Map();
const G = (key, make) => { if (!matCache.has(key)) matCache.set(key, make()); return matCache.get(key); };
export const std = (color, rough = 0.7, metal = 0.05) => G(`s:${color}:${rough}:${metal}`, () => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal }));
const basic = (color) => G(`b:${color}`, () => new THREE.MeshBasicMaterial({ color }));
const glassMat = () => G('glass', () => new THREE.MeshStandardMaterial({ color: 0x102634, roughness: 0.08, metalness: 0.85, transparent: true, opacity: 0.78 }));
const chromeMat = () => G('chrome', () => new THREE.MeshStandardMaterial({ color: 0xd0d6da, roughness: 0.15, metalness: 0.95 }));
const darkMat = () => std(0x14181c, 0.62, 0.22);

function addBox(parent, w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0, shadow = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
}
function addCyl(parent, rt, rb, h, mat, x, y, z, rx = 0, ry = 0, rz = 0, seg = 16, shadow = true) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
}
function addSphere(parent, r, mat, x, y, z, sx = 1, sy = 1, sz = 1, seg = 16) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(8, Math.floor(seg * 0.7))), mat);
  m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; parent.add(m); return m;
}
function addCapsule(parent, r, len, mat, x, y, z, sx = 1, sy = 1, sz = 1, seg = 12) {
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 5, seg), mat);
  m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; parent.add(m); return m;
}
const box = (w, h, d, mat, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); g.add(addBox(g, w, h, d, mat, 0, 0, 0)); return g; };
// note: helper above kept simple; actual groups are composed inline.

// ============================================================================
// STATIC BATCHING — merges meshes that share a material inside one rigid group
// (hugely reduces draw calls without changing the look of the models)
// ============================================================================
// Concatenate non-indexed geometries (position/normal/uv) into a single BufferGeometry.
export function mergeNonIndexed(geos) {
  let total = 0;
  for (const g of geos) total += g.attributes.position.count;
  const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), uv = new Float32Array(total * 2);
  let vo = 0;
  for (const g of geos) {
    const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv;
    pos.set(p.array, vo * 3);
    if (n) nor.set(n.array, vo * 3);
    if (u) uv.set(u.array, vo * 2);
    vo += p.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.computeBoundingSphere();
  return out;
}

// Merge direct Mesh children of `group` by material, keeping nested Groups (rig joints, wheels, rotors) intact.
export function batchGroupMeshes(group, skip = null) {
  const buckets = new Map();
  for (const child of [...group.children]) {
    if (!child.isMesh || child.isInstancedMesh || child.children.length > 0) continue;
    if (skip && skip(child)) continue;
    const mat = child.material;
    if (!mat || Array.isArray(mat) || mat.isShaderMaterial) continue;
    const key = mat.uuid + '|' + (child.castShadow ? 1 : 0) + '|' + (child.receiveShadow ? 1 : 0);
    let b = buckets.get(key);
    if (!b) { b = { mat, castShadow: child.castShadow, receiveShadow: child.receiveShadow, children: [] }; buckets.set(key, b); }
    b.children.push(child);
  }
  for (const b of buckets.values()) {
    if (b.children.length < 2) continue; // nothing to gain
    const geos = [];
    for (const child of b.children) {
      child.updateMatrix();
      let g = child.geometry.clone();
      g.applyMatrix4(child.matrix);
      for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
      if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
      if (!g.attributes.normal) g.computeVertexNormals();
      if (g.index) { const ni = g.toNonIndexed(); g.dispose(); g = ni; }
      geos.push(g);
      group.remove(child);
    }
    const merged = mergeNonIndexed(geos);
    for (const g of geos) g.dispose();
    const mesh = new THREE.Mesh(merged, b.mat);
    mesh.castShadow = b.castShadow; mesh.receiveShadow = b.receiveShadow;
    group.add(mesh);
  }
  return group;
}

// Merge all direct mesh children of a rigid body part into ONE vertex-coloured mesh.
// Keeps every original colour while cutting a human from ~31 draw calls to 11.
const humanVC = () => G('humanVC', () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0.04 }));
function mergeRigidColored(group) {
  const meshes = group.children.filter(c => c.isMesh && c.children.length === 0 && !c.isInstancedMesh &&
    c.material && !Array.isArray(c.material) && !c.material.isShaderMaterial && c.material.color && !c.material.map);
  if (meshes.length < 2) return;
  let total = 0; const prepared = [];
  for (const m of meshes) {
    m.updateMatrix();
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    g.applyMatrix4(m.matrix);
    const count = g.attributes.position.count;
    const col = m.material.color;
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { colors[i * 3] = col.r; colors[i * 3 + 1] = col.g; colors[i * 3 + 2] = col.b; }
    prepared.push({ g, colors, count });
    total += count;
  }
  const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), col = new Float32Array(total * 3);
  let off = 0;
  for (const p of prepared) {
    pos.set(p.g.attributes.position.array, off * 3);
    if (p.g.attributes.normal) { nor.set(p.g.attributes.normal.array, off * 3); }
    else { p.g.computeVertexNormals(); nor.set(p.g.attributes.normal.array, off * 3); }
    col.set(p.colors, off * 3);
    p.g.dispose();
    off += p.count;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.computeBoundingSphere();
  const castShadow = meshes.some(m => m.castShadow);
  for (const m of meshes) { group.remove(m); m.geometry.dispose(); }
  const mesh = new THREE.Mesh(geo, humanVC());
  mesh.castShadow = castShadow; mesh.receiveShadow = true;
  group.add(mesh);
}

// ============================================================================
// HUMANS
// ============================================================================
export function createHuman(opts = {}) {
  const jacketColor = opts.jacket ?? 0x2a4f6e;
  const pantsColor = opts.pants ?? 0x1d2a3a;
  const skinColor = opts.skin ?? 0xb98262;
  const hairColor = opts.hair ?? 0x241912;
  const shoeColor = opts.shoes ?? 0x2a2320;
  const jacket = std(jacketColor, 0.88, 0.02);
  const pants = std(pantsColor, 0.9, 0.02);
  const skin = std(skinColor, 0.76, 0.02);
  const hair = std(hairColor, 0.95, 0.0);
  const shoe = std(shoeColor, 0.7, 0.08);
  const shirt = std(0xd6d2c7, 0.9, 0.0);
  const belt = std(0x1a1613, 0.55, 0.2);

  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);

  // pelvis / belt
  const hips = new THREE.Mesh(new THREE.CapsuleGeometry(0.175, 0.12, 4, 10), pants);
  hips.position.set(0, 0.93, 0); hips.scale.set(1.22, 1, 0.82); hips.castShadow = true; root.add(hips);
  addBox(root, 0.39, 0.055, 0.27, belt, 0, 1.015, 0);
  addBox(root, 0.07, 0.055, 0.03, chromeMat(), 0, 1.015, 0.145);

  // torso: padded jacket with shoulders, zip, collar and shirt
  const torso = addCapsule(body, 0.235, 0.4, jacket, 0, 1.3, 0, 1.2, 1.0, 0.76, 14);
  addCapsule(body, 0.18, 0.06, jacket, -0.29, 1.52, 0, 1.0, 0.9, 0.95, 10);
  addCapsule(body, 0.18, 0.06, jacket, 0.29, 1.52, 0, 1.0, 0.9, 0.95, 10);
  addBox(body, 0.075, 0.5, 0.018, std(0x18222b, 0.6, 0.2), 0, 1.3, 0.178); // zipper
  addBox(body, 0.12, 0.24, 0.022, shirt, -0.075, 1.5, 0.172, 0.12, 0, 0.25); // shirt V
  addBox(body, 0.12, 0.24, 0.022, shirt, 0.075, 1.5, 0.172, 0.12, 0, -0.25);
  addBox(body, 0.19, 0.07, 0.13, std(jacketColor, 0.85), -0.09, 1.63, 0.02, 0.25, 0, -0.35); // collar
  addBox(body, 0.19, 0.07, 0.13, std(jacketColor, 0.85), 0.09, 1.63, 0.02, 0.25, 0, 0.35);
  addBox(body, 0.14, 0.035, 0.01, std(0x9ea7ad, 0.5, 0.5), -0.17, 1.33, 0.181); // chest pocket zip
  addBox(body, 0.14, 0.035, 0.01, std(0x9ea7ad, 0.5, 0.5), 0.17, 1.33, 0.181);
  addBox(body, 0.4, 0.06, 0.02, std(0x10161c, 0.8), 0, 1.08, 0.166); // hem

  // neck & head
  addCyl(body, 0.075, 0.085, 0.14, skin, 0, 1.68, 0, 0, 0, 0, 12);
  const head = new THREE.Group(); head.position.set(0, 1.84, 0); body.add(head);
  addSphere(head, 0.15, skin, 0, 0, 0, 0.88, 1.08, 0.95, 20);
  addSphere(head, 0.03, skin, 0, -0.035, 0.145, 0.8, 1.25, 1.1, 8); // nose
  addBox(head, 0.05, 0.018, 0.02, hair, -0.052, 0.028, 0.134, 0, 0, 0.08, false); // brows
  addBox(head, 0.05, 0.018, 0.02, hair, 0.052, 0.028, 0.134, 0, 0, -0.08, false);
  addSphere(head, 0.014, basic(0x111820), -0.052, 0.005, 0.137, 1, 1, 0.5, 6); // eyes
  addSphere(head, 0.014, basic(0x111820), 0.052, 0.005, 0.137, 1, 1, 0.5, 6);
  addBox(head, 0.065, 0.012, 0.012, std(0x7c3f3c, 0.8), 0, -0.072, 0.139, 0, 0, 0, false); // mouth
  addSphere(head, 0.035, skin, -0.132, 0, 0, 0.55, 1.0, 0.8, 8); // ears
  addSphere(head, 0.035, skin, 0.132, 0, 0, 0.55, 1.0, 0.8, 8);
  // hair: cap + sideburns + back
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.158, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.41), hair);
  hairCap.position.set(0, 0.018, -0.006); hairCap.scale.set(0.9, 1.06, 0.97); hairCap.castShadow = true; head.add(hairCap);
  addSphere(head, 0.13, hair, 0, -0.012, -0.065, 0.92, 0.9, 0.75, 12);
  addBox(head, 0.04, 0.085, 0.04, hair, -0.118, 0.02, 0.04, 0, 0, 0.05, false);
  addBox(head, 0.04, 0.085, 0.04, hair, 0.118, 0.02, 0.04, 0, 0, -0.05, false);

  function makeArm(side) {
    const shoulder = new THREE.Group(); shoulder.position.set(side * 0.335, 1.5, 0); body.add(shoulder);
    shoulder.rotation.z = side * 0.075;
    addCapsule(shoulder, 0.082, 0.25, jacket, 0, -0.19, 0, 1, 1, 1, 10);
    const elbow = new THREE.Group(); elbow.position.set(0, -0.36, 0); shoulder.add(elbow);
    addCapsule(elbow, 0.074, 0.24, jacket, 0, -0.18, 0, 1, 1, 1, 10);
    addCyl(elbow, 0.078, 0.082, 0.05, std(0x1b262f, 0.85), 0, -0.33, 0, 0, 0, 0, 10);
    addSphere(elbow, 0.072, skin, 0, -0.41, 0, 0.86, 1.05, 0.78, 10);
    return { shoulder, elbow };
  }
  const armL = makeArm(-1), armR = makeArm(1);

  function makeLeg(side) {
    const hip = new THREE.Group(); hip.position.set(side * 0.115, 0.94, 0); root.add(hip);
    addCapsule(hip, 0.105, 0.24, pants, 0, -0.24, 0, 1, 1, 1, 10);
    const knee = new THREE.Group(); knee.position.set(0, -0.46, 0); hip.add(knee);
    addCapsule(knee, 0.085, 0.26, pants, 0, -0.21, 0, 1, 1, 1, 10);
    addBox(knee, 0.18, 0.1, 0.34, shoe, 0, -0.39, 0.065);
    addBox(knee, 0.185, 0.035, 0.36, std(0xd8d4cb, 0.8), 0, -0.448, 0.065); // sole
    return { hip, knee };
  }
  const legL = makeLeg(-1), legR = makeLeg(1);

  root.userData.rig = { body, torso: body, head, armL, armR, legL, legR };
  root.userData.phase = Math.random() * Math.PI * 2;
  root.scale.setScalar(opts.scale ?? 1);
  if (opts.shadow === false) root.traverse(o => { if (o.isMesh) o.castShadow = false; });
  // one vertex-coloured mesh per rigid body part (huge draw-call win, identical colours)
  for (const g of [root, body, head, armL.shoulder, armL.elbow, armR.shoulder, armR.elbow, legL.hip, legL.knee, legR.hip, legR.knee]) mergeRigidColored(g);
  return root;
}

// Natural humanoid gait. Character forward is +Z:
//   negative rotation.x on a hanging limb swings it forward (+Z);
//   positive rotation.x on knee bends the shin backwards (heel to the rear);
//   negative rotation.x on elbow bends the forearm forwards (+Z).
export function animateHuman(root, dt, moving, running = false, speedFactor = 1, extra = null) {
  const rig = root.userData.rig; if (!rig) return;
  const st = root.userData.anim || (root.userData.anim = { phase: root.userData.phase || 0, move: 0, run: 0, air: 0, idle: Math.random() * 10 });
  const sf = Math.max(0.55, Math.min(1.8, speedFactor || 1));
  const airTarget = extra && extra.air ? 1 : 0;
  const k = Math.min(1, dt * 11);
  st.move += ((moving ? 1 : 0) - st.move) * k;
  st.run += ((moving && running ? 1 : 0) - st.run) * Math.min(1, dt * 8);
  st.air += (airTarget - st.air) * Math.min(1, dt * 9);
  st.idle += dt;
  const mv = st.move, run = st.run, air = st.air;
  if (mv > 0.02) {
    const stride = Math.sin(0.55 + run * 0.35);
    // when actual ground speed is known, derive cadence from stride length so feet don't slide
    const cadence = (extra && extra.speed != null)
      ? Math.PI * Math.max(0.35, extra.speed) / (2 * 0.92 * stride)
      : (9.4 + run * 4.8) * sf;
    st.phase += dt * cadence * (1 - 0.45 * air);
  }
  root.userData.phase = st.phase;
  const phase = st.phase, s = Math.sin(phase), c = Math.cos(phase);

  // amplitudes blend between idle / walk / run
  const hipSwing = (0.55 + run * 0.35) * mv * Math.min(1.12, 0.72 + sf * 0.28);
  const kneeLift = (0.85 + run * 0.80) * mv;
  const kneeBase = 0.04 + 0.08 * mv;
  const armSwing = (0.45 + run * 0.35) * mv;
  const elbowBase = 0.16 + mv * (0.30 + run * 0.42);

  // legs: left leg forward at s > 0, right leg opposite
  const hipL = -s * hipSwing, hipR = s * hipSwing;
  // knee flexes while that leg travels forward through the swing phase
  const swingL = Math.pow(Math.max(0, c), 1.35), swingR = Math.pow(Math.max(0, -c), 1.35);
  const kneeL = kneeBase + swingL * kneeLift, kneeR = kneeBase + swingR * kneeLift;

  // arms hang opposite to the same-side leg; elbows bend forward
  const shoulderL = s * armSwing, shoulderR = -s * armSwing;
  const elbowL = -(elbowBase + (0.08 + run * 0.30) * Math.max(0, -s) * mv);
  const elbowR = -(elbowBase + (0.08 + run * 0.30) * Math.max(0, s) * mv);

  // airborne pose (jump / fall): knees tucked, arms slightly raised and spread
  const legAirL = -0.32, legAirR = -0.16, kneeAir = 0.78, armAirL = -0.55, armAirR = -0.38;
  rig.legL.hip.rotation.x = hipL + (legAirL - hipL) * air;
  rig.legR.hip.rotation.x = hipR + (legAirR - hipR) * air;
  rig.legL.knee.rotation.x = kneeL + (kneeAir - kneeL) * air;
  rig.legR.knee.rotation.x = kneeR + (kneeAir - 0.12 - kneeR) * air;

  rig.armL.shoulder.rotation.x = shoulderL + (armAirL - shoulderL) * air;
  rig.armR.shoulder.rotation.x = shoulderR + (armAirR - shoulderR) * air;
  const spread = 0.075 + 0.26 * air + 0.05 * run * mv;
  rig.armL.shoulder.rotation.z = -spread;
  rig.armR.shoulder.rotation.z = spread;
  rig.armL.elbow.rotation.x = elbowL + (-0.55 - elbowL) * air;
  rig.armR.elbow.rotation.x = elbowR + (-0.48 - elbowR) * air;

  // torso: lean into the stride, counter-twist, gentle side sway and step bounce
  const lean = mv * (0.045 + run * 0.12) + air * 0.06;
  rig.body.rotation.x += (lean - rig.body.rotation.x) * Math.min(1, dt * 9);
  rig.body.rotation.y = s * mv * (0.055 + run * 0.05);
  rig.body.rotation.z = -s * mv * 0.022;
  const breath = Math.sin(st.idle * 1.55) * 0.0055 * (1 - mv * 0.7);
  const bob = -Math.cos(phase * 2) * mv * (0.016 + run * 0.022) * Math.min(1.2, sf);
  rig.body.position.y = bob + breath;
  // head stays level and glances around slightly while idle
  rig.head.rotation.x = -rig.body.rotation.x * 0.72 + Math.sin(st.idle * 0.7) * 0.025 * (1 - mv);
  rig.head.rotation.y = Math.sin(st.idle * 0.43) * 0.10 * (1 - mv);
  rig.head.rotation.z = -rig.body.rotation.z * 0.5;
}

// ============================================================================
// GROUND VEHICLES
// ============================================================================
export const VEHICLE_SPECS = {
  sedan: { name: 'Dinka Marbelle', shape: 'sedan', w: 2.05, l: 4.62, h: 1.46, color: 0x8d98a2, maxSpeed: 38, accel: 13.5, mass: 1.0, wheelR: 0.36 },
  taxi: { name: 'Такси Liberty Cab', shape: 'sedan', w: 2.05, l: 4.62, h: 1.52, color: 0xf0b51d, maxSpeed: 36, accel: 12.5, mass: 1.0, wheelR: 0.36 },
  compact: { name: 'Karin Dilettante', shape: 'hatch', w: 1.9, l: 4.15, h: 1.42, color: 0x6b8f71, maxSpeed: 34, accel: 12, mass: 0.9, wheelR: 0.34 },
  muscle: { name: 'Bravado Gauntlet', shape: 'muscle', w: 2.12, l: 4.86, h: 1.36, color: 0x2f4f7a, maxSpeed: 44, accel: 17.5, mass: 1.12, wheelR: 0.37 },
  wagon: { name: 'Obey Stratum', shape: 'wagon', w: 2.02, l: 4.92, h: 1.5, color: 0x3f5a48, maxSpeed: 36, accel: 12.8, mass: 1.15, wheelR: 0.36 },
  jeep: { name: 'Canis Mesa', shape: 'jeep', w: 2.08, l: 4.42, h: 1.88, color: 0x6b6a52, maxSpeed: 32, accel: 11.5, mass: 1.38, wheelR: 0.44 },
  sports: { name: 'Banshee GT', shape: 'sports', w: 2.12, l: 4.45, h: 1.22, color: 0xb3212a, maxSpeed: 47, accel: 18.5, mass: 0.9, wheelR: 0.35 },
  van: { name: 'Speedo Cargo', shape: 'van', w: 2.25, l: 5.3, h: 2.2, color: 0xdde1e2, maxSpeed: 31, accel: 10.5, mass: 1.5, wheelR: 0.42 },
  suv: { name: 'Gallivanter Baller', shape: 'suv', w: 2.2, l: 5.0, h: 1.88, color: 0x2c3e50, maxSpeed: 39, accel: 14, mass: 1.5, wheelR: 0.42 },
  pickup: { name: 'Vapid Sadler', shape: 'pickup', w: 2.18, l: 5.35, h: 1.78, color: 0x7a1f24, maxSpeed: 36, accel: 12.8, mass: 1.35, wheelR: 0.42 },
  bus: { name: 'Городской автобус', shape: 'bus', w: 2.75, l: 10.8, h: 3.1, color: 0xe8ecee, maxSpeed: 25, accel: 7.2, mass: 3.2, wheelR: 0.5 },
  police: { name: 'LCPD Cruiser', shape: 'sedan', w: 2.1, l: 4.72, h: 1.5, color: 0xf2f4f6, maxSpeed: 41, accel: 16, mass: 1.18, wheelR: 0.37, lightbar: 'police', stripe: 0x1c4f8f, police: true },
  sheriff: { name: 'Sheriff Cruiser', shape: 'sedan', w: 2.1, l: 4.72, h: 1.5, color: 0x5c4a37, maxSpeed: 39, accel: 15, mass: 1.18, wheelR: 0.37, lightbar: 'police', stripe: 0xe0d6bb, police: true },
  swat: { name: 'СБР · Броневик', shape: 'van', w: 2.5, l: 6.3, h: 2.58, color: 0x263540, maxSpeed: 30, accel: 8.5, mass: 2.3, wheelR: 0.46, lightbar: 'police', stripe: 0x0f151b, armored: true, police: true },
  fbi: { name: 'ФБР · Tahoe', shape: 'suv', w: 2.2, l: 5.0, h: 1.84, color: 0x11151a, maxSpeed: 44, accel: 16.5, mass: 1.55, wheelR: 0.42, lightbar: 'police', stripe: 0xcfd5da, police: true },
  humvee: { name: 'Нацгвардия · Humvee', shape: 'suv', w: 2.35, l: 5.2, h: 1.98, color: 0x55613f, maxSpeed: 36, accel: 12.5, mass: 2.2, wheelR: 0.46, lightbar: 'police', stripe: 0x2f3624, armored: true, military: true },
  gazTiger: { name: 'ГАЗ Тигр', shape: 'jeep', w: 2.3, l: 5.05, h: 1.95, color: 0x59613e, maxSpeed: 37, accel: 13.5, mass: 2.1, wheelR: 0.45, stripe: 0x2f3624, armored: true, military: true },
  army: { name: 'M1A2 Abrams', shape: 'tank', w: 3.4, l: 7.2, h: 2.55, color: 0x6c6a4f, maxSpeed: 19, accel: 6.2, mass: 5.4, wheelR: 0.54, tankStyle: 'abrams' },
  t90: { name: 'Т-90М «Прорыв»', shape: 'tank', w: 3.3, l: 6.9, h: 2.45, color: 0x4d5a3a, maxSpeed: 20, accel: 6.5, mass: 5.0, wheelR: 0.52, tankStyle: 't90' },
  bmd2: { name: 'БМД-2', shape: 'bmd', w: 2.9, l: 5.9, h: 2.15, color: 0x59613e, maxSpeed: 24, accel: 8.5, mass: 3.2, wheelR: 0.42, tankStyle: 'bmd' },
  btr: { name: 'БТР-82А', shape: 'btr', w: 2.98, l: 7.7, h: 2.62, color: 0x56603f, maxSpeed: 27, accel: 9.5, mass: 3.5, wheelR: 0.5 }
};

// One-draw-call wheel: tyre tread + alloy rim are painted into a single texture and
// mapped onto one cylinder (tread on the side band, rim face on both caps).
const wheelTexture = () => G('wheelTex', () => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#131619'; x.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 32; i++) { x.fillStyle = i % 2 ? '#1b1f24' : '#080a0c'; x.fillRect(i * 4, 0, 2.2, 12); }
  x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(0, 10, 128, 2);
  const cx = 64, cy = 64;
  let g = x.createRadialGradient(cx, cy, 48, cx, cy, 63);
  g.addColorStop(0, '#1c2024'); g.addColorStop(0.45, '#15181b'); g.addColorStop(1, '#080a0c');
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 63, 0, Math.PI * 2); x.fill();
  g = x.createRadialGradient(cx - 10, cy - 12, 4, cx, cy, 51);
  g.addColorStop(0, '#eef2f5'); g.addColorStop(0.45, '#bcc5cc'); g.addColorStop(0.82, '#87919a'); g.addColorStop(1, '#59636c');
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 49, 0, Math.PI * 2); x.fill();
  x.strokeStyle = '#e3e8ec'; x.lineWidth = 2.4; x.beginPath(); x.arc(cx, cy, 46.5, 0, Math.PI * 2); x.stroke();
  x.fillStyle = '#1d2328';
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 2 / 5 - Math.PI / 2;
    x.beginPath();
    x.moveTo(cx + Math.cos(a - 0.30) * 15, cy + Math.sin(a - 0.30) * 15);
    x.lineTo(cx + Math.cos(a - 0.20) * 39, cy + Math.sin(a - 0.20) * 39);
    x.lineTo(cx + Math.cos(a + 0.20) * 39, cy + Math.sin(a + 0.20) * 39);
    x.lineTo(cx + Math.cos(a + 0.30) * 15, cy + Math.sin(a + 0.30) * 15);
    x.closePath(); x.fill();
  }
  x.strokeStyle = 'rgba(255,255,255,0.34)'; x.lineWidth = 2; x.beginPath(); x.arc(cx, cy, 34, 0, Math.PI * 2); x.stroke();
  g = x.createRadialGradient(cx - 3, cy - 4, 1, cx, cy, 14);
  g.addColorStop(0, '#d9dfe3'); g.addColorStop(1, '#626d76');
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 13, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#23292e';
  for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5; x.beginPath(); x.arc(cx + Math.cos(a) * 17, cy + Math.sin(a) * 17, 1.7, 0, Math.PI * 2); x.fill(); }
  x.fillStyle = '#c9a23a'; x.beginPath(); x.arc(cx, cy, 4.6, 0, Math.PI * 2); x.fill();
  const t = new THREE.CanvasTexture(c);
  t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true;
  return t;
});
const wheelMat = () => G('wheelMat', () => new THREE.MeshStandardMaterial({ map: wheelTexture(), roughness: 0.58, metalness: 0.36 }));
const wheelGeoCache = new Map();
function makeWheelGeometry(r, width) {
  const key = `${r.toFixed(3)}:${width.toFixed(3)}`;
  let g = wheelGeoCache.get(key);
  if (g) return g;
  g = new THREE.CylinderGeometry(r, r, width, 20, 1, false);
  g.rotateZ(Math.PI / 2);
  const pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    if (Math.abs(nor.getX(i)) > 0.6) {
      uv.setXY(i, 0.5 + (pos.getZ(i) / (2 * r)) * 0.98, 0.5 + (pos.getY(i) / (2 * r)) * 0.98);
    } else {
      uv.setXY(i, uv.getX(i), 0.008 + uv.getY(i) * 0.085);
    }
  }
  g.computeBoundingSphere();
  wheelGeoCache.set(key, g);
  return g;
}
function makeWheel(parent, x, y, z, r, width = 0.25) {
  const pivot = new THREE.Group(); pivot.position.set(x, y, z); pivot.rotation.order = 'YXZ'; parent.add(pivot);
  const tire = new THREE.Mesh(makeWheelGeometry(r, width), wheelMat());
  tire.castShadow = true; tire.receiveShadow = true; pivot.add(tire);
  // brake disc hint, visible through the rim in motion
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.34, r * 0.34, width + 0.01, 10), darkMat());
  hub.rotation.z = Math.PI / 2; hub.castShadow = false; pivot.add(hub);
  return { pivot, tire, radius: r };
}

// Extrude a side-view profile across the car width. The result is a rounded,
// automotive silhouette instead of a stack of boxes.
function sideProfileMesh(pts, width, mat, bevel = 0.06, cast = true) {
  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel,
    bevelSegments: 2, curveSegments: 6, steps: 1
  });
  geo.rotateY(-Math.PI / 2);
  geo.translate(width / 2, 0, 0);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = cast; mesh.receiveShadow = true;
  return mesh;
}

// Tapered aerofoil-ish surface built from a top-view trapezoid. Produces a much
// cleaner wing, stabiliser or rotor blade than stacking boxes, while staying cheap.
function wingMesh(span, rootChord, tipChord, sweep, thickness, mat, dihedral = 0) {
  const t = thickness / 2, yt = dihedral;
  const p = [
    0, -t, 0, 0, -t, rootChord, 0, t, rootChord, 0, t, 0,
    span, -t + yt, sweep, span, -t + yt, sweep + tipChord,
    span, t + yt, sweep + tipChord, span, t + yt, sweep
  ];
  const idx = [
    0, 2, 1, 0, 3, 2,        // root cap
    4, 5, 6, 4, 6, 7,        // tip cap
    3, 6, 2, 3, 7, 6,        // upper surface
    0, 1, 5, 0, 5, 4,        // lower surface
    0, 4, 7, 0, 7, 3,        // leading edge
    1, 2, 6, 1, 6, 5         // trailing edge
  ];
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

function buildTank(root, spec, type, color) {
  const { w, l } = spec;
  const L = l / 2, W = w / 2;
  const style = spec.tankStyle || 'abrams';
  const bmd = style === 'bmd', t90 = style === 't90';
  const base = new THREE.Color(color);
  const paint = std(color, 0.58, 0.3);
  const paintDark = std(base.clone().multiplyScalar(0.68).getHex(), 0.66, 0.3);
  const paintLight = std(base.clone().multiplyScalar(1.22).getHex(), 0.52, 0.32);
  const steel = std(0x343d33, 0.52, 0.48);
  const dark = std(0x151a16, 0.8, 0.26);
  const black = std(0x0c0e0d, 0.92, 0.08);
  const trackMat = std(0x272c26, 0.86, 0.34);
  const rubber = std(0x101211, 0.96, 0.04);
  const glass = glassMat();
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfff4d0, emissive: 0xffe6a8, emissiveIntensity: 0.95, roughness: 0.25 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x701216, emissive: 0xd41d28, emissiveIntensity: 0.85, roughness: 0.32 });
  const wheels = [];

  const roadR = bmd ? 0.3 : 0.35;
  const trackW = bmd ? 0.6 : 0.72;
  const trackX = W - trackW * 0.52;
  const axleY = roadR + 0.03;
  const topTrackY = bmd ? 1.18 : 1.38;
  const trackLen = l * 0.98;

  // ------------------------------------------------------------------ running gear
  for (const sx of [-1, 1]) {
    // lower and upper runs of the track
    addBox(root, trackW, 0.1, trackLen, trackMat, sx * trackX, 0.12, 0);
    addBox(root, trackW, 0.09, trackLen * 0.96, trackMat, sx * trackX, topTrackY, 0);
    // sloped front and rear joins
    addBox(root, trackW, 0.18, l * 0.36, trackMat, sx * trackX, 0.43, -L * 0.83, 0.62, 0, 0);
    addBox(root, trackW, 0.18, l * 0.36, trackMat, sx * trackX, 0.43, L * 0.83, -0.62, 0, 0);
    // road wheels with visible sidewall + suspension arms
    const n = bmd ? 5 : 7;
    for (let i = 0; i < n; i++) {
      const wz = -L * 0.68 + i * (l * 0.68 / (n - 1));
      wheels.push(makeWheel(root, sx * trackX, axleY, wz, roadR, trackW * 0.92));
      addBox(root, trackW * 0.9, 0.12, 0.16, dark, sx * trackX, axleY - roadR * 0.72, wz + (i < n - 1 ? l * 0.1 : 0));
    }
    // drive sprocket, idler and track tensioner
    wheels.push(makeWheel(root, sx * trackX, axleY + 0.08, -L * 0.84, roadR * 1.22, trackW * 0.94));
    wheels.push(makeWheel(root, sx * trackX, axleY + 0.08, L * 0.86, roadR * 1.08, trackW * 0.94));
    // segmented track links: subtle but catches the light
    for (let i = 0; i < (bmd ? 12 : 15); i++) {
      const z = -L * 0.9 + i * (l * 0.9 / ((bmd ? 12 : 15) - 1));
      addBox(root, trackW * 1.015, 0.055, 0.2, rubber, sx * trackX, 0.185, z, 0, 0, 0, false);
    }
    // fender / side skirt
    addBox(root, trackW + 0.12, 0.12, l * 0.94, paintDark, sx * trackX, topTrackY + 0.08, 0);
    addBox(root, trackW + 0.2, 0.08, l * 0.42, dark, sx * trackX, 0.2, 0);
  }

  // ------------------------------------------------------------------ hull
  const lower = sideProfileMesh([
    [-L * 0.97, 0.38], [-L * 0.99, 0.7], [-L * 0.9, 1.02], [-L * 0.64, 1.12],
    [L * 0.66, 1.12], [L * 0.94, 0.95], [L * 0.98, 0.6], [L * 0.84, 0.36],
    [L * 0.55, 0.28], [-L * 0.58, 0.28]
  ], w * 0.76, paint, 0.055);
  root.add(lower);
  // upper hull deck, sloped glacis and rear engine deck
  addBox(root, w * 0.7, 0.3, l * 0.7, paint, 0, 1.2, 0.05);
  addBox(root, w * 0.68, 0.26, l * 0.32, paintLight, 0, 1.08, -L * 0.38, -0.46, 0, 0);
  addBox(root, w * 0.74, 0.16, 0.55, paint, 0, 0.9, -L * 0.88, -0.35, 0, 0);
  addBox(root, w * 0.64, 0.18, l * 0.28, paintDark, 0, 1.34, L * 0.3);
  // engine grilles and access panels
  for (let i = 0; i < 5; i++) addBox(root, w * 0.48, 0.035, 0.05, steel, 0, 1.44, L * 0.25 + i * 0.13, 0, 0, 0, false);
  for (let i = 0; i < 4; i++) addBox(root, w * 0.46, 0.02, 0.28, paintDark, 0, 1.42, L * 0.12 + i * 0.3, 0, 0, 0, false);
  // side armour / ERA tiles
  for (const sx of [-1, 1]) {
    for (let i = 0; i < (bmd ? 3 : 5); i++) {
      addBox(root, 0.16, 0.44, l * 0.14, steel, sx * (w * 0.38), 1.02, -L * 0.28 + i * l * 0.15, 0, 0.06 * sx, 0.04 * sx);
    }
    addBox(root, 0.12, 0.32, l * 0.72, paintDark, sx * (W - 0.05), 0.92, 0.02);
    // side stowage boxes
    addBox(root, 0.45, 0.34, 0.85, paintDark, sx * (W + 0.16), 1.14, L * 0.16);
  }
  // front and rear lamps
  for (const sx of [-1, 1]) {
    addBox(root, 0.3, 0.16, 0.07, headMat, sx * w * 0.25, 0.88, -L * 0.97, 0, 0, 0, false);
    addBox(root, 0.17, 0.11, 0.06, tailMat, sx * w * 0.26, 0.96, L * 0.96, 0, 0, 0, false);
  }
  // tow hooks, driver periscopes and splash guard
  for (const sx of [-1, 1]) addBox(root, 0.1, 0.13, 0.26, steel, sx * w * 0.22, 0.72, -L * 0.99);
  for (const sx of [-1, 1]) addBox(root, 0.2, 0.08, 0.16, glass, sx * w * 0.18, 1.38, -L * 0.62, 0, 0, 0, false);
  addBox(root, w * 0.76, 0.18, 0.1, dark, 0, 0.62, -L * 0.99, 0, 0, 0, false);
  // rear fuel drums and unditching log
  if (!bmd) {
    for (const sx of [-1, 1]) addCyl(root, 0.2, 0.2, 1.05, paintDark, sx * w * 0.19, 1.2, L * 0.83, 0, 0, Math.PI / 2, 12);
    addCyl(root, 0.12, 0.12, w * 0.82, std(0x5b4430, 0.9), 0, 0.58, L * 0.92, 0, 0, Math.PI / 2, 8);
  }

  // ------------------------------------------------------------------ turret
  const turret = new THREE.Group();
  turret.position.set(0, bmd ? 1.42 : 1.58, bmd ? 0.06 : -0.08);
  root.add(turret);
  const barrelY = bmd ? 0.26 : 0.34;
  let barrelZ = -1.9;
  if (bmd) {
    // low, compact BMD-2 turret with 30 mm autocannon and ATGM rail
    addCyl(turret, 0.62, 0.76, 0.3, paint, 0, 0.12, 0, 0, 0, 0, 18);
    addSphere(turret, 0.58, paint, 0, 0.32, 0.02, 1, 0.58, 1.0, 18);
    addBox(turret, 0.42, 0.24, 0.34, steel, 0, 0.29, -0.5);
    addCyl(turret, 0.055, 0.065, 2.5, dark, 0.05, 0.35, -1.65, Math.PI / 2, 0, 0, 10);
    addCyl(turret, 0.085, 0.085, 0.36, steel, 0.05, 0.35, -2.88, Math.PI / 2, 0, 0, 10);
    addBox(turret, 0.32, 0.3, 0.62, steel, 0.42, 0.34, 0.02);
    addCyl(turret, 0.045, 0.045, 1.9, dark, -0.36, 0.55, -0.15, Math.PI / 2, 0, 0, 8);
    addCyl(turret, 0.09, 0.09, 0.7, std(0xd4d2c4, 0.45, 0.3), -0.36, 0.55, -0.95, Math.PI / 2, 0, 0, 8);
    addBox(turret, 0.3, 0.2, 0.48, dark, -0.38, 0.55, 0.3);
    for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) addCyl(turret, 0.05, 0.05, 0.26, dark, sx * 0.28, 0.48, -0.36 + i * 0.12, Math.PI / 2, 0, 0, 6);
  } else if (t90) {
    // rounded cast T-90M turret with wedge-shaped Relikt ERA cheeks
    addCyl(turret, 1.02, 1.15, 0.24, paint, 0, 0.08, 0.02, 0, 0, 0, 22);
    addSphere(turret, 0.92, paint, 0, 0.33, 0.0, 1, 0.62, 1.02, 22);
    addCyl(turret, 0.78, 0.88, 0.2, paintLight, 0, 0.42, 0.03, 0, 0, 0, 20);
    // front armour wedges
    for (const sx of [-1, 1]) {
      addBox(turret, 0.62, 0.34, 0.58, steel, sx * 0.44, 0.3, -0.55, 0, sx * 0.42, sx * 0.06);
      addBox(turret, 0.42, 0.22, 0.36, paintDark, sx * 0.62, 0.35, -0.72, 0, sx * 0.3, 0);
      for (let i = 0; i < 3; i++) addBox(turret, 0.2, 0.16, 0.24, steel, sx * (0.34 + i * 0.16), 0.51, -0.55 + i * 0.05, 0, sx * 0.3, 0);
    }
    // mantlet and 125 mm smoothbore with thermal sleeve, bore evacuator and muzzle brake
    addBox(turret, 0.58, 0.42, 0.42, steel, 0, 0.34, -0.74, -0.03, 0, 0);
    addCyl(turret, 0.13, 0.15, 2.4, steel, 0, 0.36, -1.85, Math.PI / 2, 0, 0, 14);
    addCyl(turret, 0.2, 0.2, 1.1, paintDark, 0, 0.36, -1.45, Math.PI / 2, 0, 0, 14);
    addCyl(turret, 0.18, 0.18, 0.75, steel, 0, 0.36, -2.55, Math.PI / 2, 0, 0, 14);
    addCyl(turret, 0.12, 0.12, 1.25, dark, 0, 0.36, -3.4, Math.PI / 2, 0, 0, 12);
    addCyl(turret, 0.19, 0.15, 0.42, dark, 0, 0.36, -4.1, Math.PI / 2, 0, 0, 12);
    // commander cupola, periscopes and NSVT machine gun
    addCyl(turret, 0.34, 0.38, 0.22, paintLight, 0.38, 0.7, 0.22, 0, 0, 0, 16);
    addCyl(turret, 0.27, 0.29, 0.12, dark, 0.38, 0.87, 0.22, 0, 0, 0, 14);
    addBox(turret, 0.28, 0.18, 0.22, glass, 0.38, 0.73, -0.04, 0, 0, 0, false);
    addCyl(turret, 0.035, 0.045, 1.05, dark, 0.38, 0.96, -0.26, Math.PI / 2, 0, 0, 8);
    addBox(turret, 0.22, 0.16, 0.5, dark, 0.38, 0.94, 0.12);
    // gunner sight and Shtora dazzlers
    addBox(turret, 0.34, 0.26, 0.36, steel, -0.42, 0.66, -0.22);
    addBox(turret, 0.22, 0.18, 0.1, basic(0x8a1420), -0.42, 0.66, -0.42, 0, 0, 0, false);
    for (const sx of [-1, 1]) {
      addBox(turret, 0.2, 0.16, 0.12, basic(0xa01822), sx * 0.5, 0.48, -0.62, 0, 0, 0, false);
      for (let i = 0; i < 3; i++) addCyl(turret, 0.055, 0.055, 0.28, dark, sx * 0.66, 0.38, 0.16 + i * 0.13, Math.PI / 2, 0, 0, 6);
      addBox(turret, 0.3, 0.18, 0.4, paintDark, sx * 0.72, 0.4, 0.42);
    }
    // rear stowage basket, antennas and snorkel
    addBox(turret, 0.9, 0.26, 0.34, dark, 0, 0.38, 0.8);
    addBox(turret, 0.7, 0.16, 0.26, paintDark, 0, 0.55, 0.8);
    for (const sx of [-1, 1]) addCyl(turret, 0.022, 0.022, 1.0, dark, sx * 0.55, 0.72, 0.75, 0, 0, sx * 0.1, 5);
    addCyl(turret, 0.06, 0.06, 0.95, paintDark, 0.72, 0.42, 0.52, 0, 0, 0.12, 8);
  } else {
    // Abrams: broad angular turret with composite cheeks, bustle rack and TUSK tiles
    addBox(turret, w * 0.58, 0.22, l * 0.32, paint, 0, 0.08, 0.05);
    addBox(turret, w * 0.62, 0.38, l * 0.27, paint, 0, 0.28, 0.0);
    addBox(turret, w * 0.52, 0.34, l * 0.22, paintLight, 0, 0.34, -l * 0.1, -0.1, 0, 0);
    for (const sx of [-1, 1]) {
      addBox(turret, 0.5, 0.4, 1.35, paint, sx * w * 0.28, 0.3, -0.12, 0, sx * 0.08, 0);
      addBox(turret, 0.42, 0.26, 1.22, steel, sx * w * 0.36, 0.3, -0.1, 0, sx * 0.04, 0);
      for (let i = 0; i < 3; i++) addBox(turret, 0.15, 0.18, 0.28, steel, sx * (w * 0.4), 0.37, -0.54 + i * 0.35);
    }
    // mantlet, 120 mm gun and thermal sleeve
    addBox(turret, 0.62, 0.4, 0.4, steel, 0, 0.34, -0.62, -0.02, 0, 0);
    addCyl(turret, 0.12, 0.14, 2.0, steel, 0, 0.36, -1.58, Math.PI / 2, 0, 0, 14);
    addCyl(turret, 0.18, 0.18, 1.25, paintDark, 0, 0.36, -1.2, Math.PI / 2, 0, 0, 14);
    addCyl(turret, 0.11, 0.11, 1.4, dark, 0, 0.36, -2.78, Math.PI / 2, 0, 0, 12);
    addCyl(turret, 0.17, 0.14, 0.36, dark, 0, 0.36, -3.47, Math.PI / 2, 0, 0, 12);
    // commander cupola, loader hatch and optics
    addCyl(turret, 0.32, 0.36, 0.22, paintLight, 0.34, 0.67, 0.2, 0, 0, 0, 16);
    addCyl(turret, 0.28, 0.3, 0.1, dark, 0.34, 0.83, 0.2, 0, 0, 0, 14);
    addCyl(turret, 0.24, 0.27, 0.12, dark, -0.34, 0.68, 0.18, 0, 0, 0, 14);
    addCyl(turret, 0.16, 0.18, 0.28, steel, 0.58, 0.52, -0.1, 0, 0, 0, 12);
    addBox(turret, 0.22, 0.16, 0.3, glass, 0.58, 0.67, -0.16, 0, 0, 0, false);
    // M2 heavy machine gun
    addCyl(turret, 0.03, 0.04, 1.05, dark, 0.34, 0.96, -0.22, Math.PI / 2, 0, 0, 8);
    addBox(turret, 0.22, 0.18, 0.5, dark, 0.34, 0.92, 0.15);
    // bustle rack with stowage
    addBox(turret, w * 0.5, 0.1, 0.9, dark, 0, 0.22, l * 0.23);
    addBox(turret, w * 0.42, 0.34, 0.62, paintDark, 0, 0.44, l * 0.22);
    for (const sx of [-1, 1]) addBox(turret, 0.1, 0.6, 0.75, dark, sx * w * 0.25, 0.3, l * 0.22);
    // smoke launchers, antennas and rear grille
    for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) addCyl(turret, 0.05, 0.05, 0.26, dark, sx * 0.58, 0.42, 0.24 + i * 0.12, Math.PI / 2, 0, 0, 6);
    for (const sx of [-1, 1]) addCyl(turret, 0.02, 0.02, 0.9, dark, sx * 0.6, 0.7, 0.55, 0, 0, sx * 0.08, 5);
  }

  // shared turret details: hatches, stowage and a rear bustle
  if (bmd) {
    for (const sx of [-1, 1]) addBox(turret, 0.24, 0.1, 0.36, paintDark, sx * 0.2, 0.63, 0.18);
  }

  batchGroupMeshes(turret);
  batchGroupMeshes(root);
  root.userData.turret = turret;
  root.userData.wheels = wheels; root.userData.frontWheels = [];
  root.userData.spec = spec; root.userData.lightbar = null;
}

// BTR-82A: eight-wheeled amphibious APC with a faceted welded hull, a small
// 30 mm turret, firing ports, roof hatches and a proper eight-wheel chassis.
function buildBTR(root, spec, type, color) {
  const { w, l } = spec;
  const L = l / 2, W = w / 2;
  const base = new THREE.Color(color);
  const paint = std(color, 0.58, 0.26);
  const paintDark = std(base.clone().multiplyScalar(0.68).getHex(), 0.66, 0.26);
  const paintLight = std(base.clone().multiplyScalar(1.18).getHex(), 0.5, 0.3);
  const steel = std(0x38402f, 0.55, 0.42);
  const dark = std(0x161b17, 0.82, 0.22);
  const rubber = std(0x0f1110, 0.96, 0.04);
  const glass = glassMat();
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfff2cc, emissive: 0xffe4a2, emissiveIntensity: 0.9, roughness: 0.3 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x651015, emissive: 0xd41d28, emissiveIntensity: 0.85, roughness: 0.35 });
  const wheels = [], frontWheels = [];

  // ------------------------------------------------------------------ chassis
  const wheelZ = [-L * 0.64, -L * 0.22, L * 0.19, L * 0.6];
  const wheelR = 0.5;
  for (const sx of [-1, 1]) {
    for (let wi = 0; wi < wheelZ.length; wi++) {
      const z = wheelZ[wi];
      const wh = makeWheel(root, sx * (W - 0.24), 0.52, z, wheelR, 0.32);
      wheels.push(wh);
      // the two forward axles steer, matching the real BTR-82A layout
      if (wi < 2) frontWheels.push(wh);
      // arched fender above each wheel and a mud flap behind it
      addBox(root, 0.28, 0.16, 1.02, paintDark, sx * (W - 0.06), 1.14, z);
      addBox(root, 0.17, 0.34, 0.92, dark, sx * (W - 0.2), 0.52, z, 0, 0, 0, false);
      addBox(root, 0.18, 0.28, 0.06, rubber, sx * (W - 0.18), 0.48, z + 0.62, 0, 0, 0, false);
    }
    // side skirts between the axles and a full-length lower rub rail
    addBox(root, 0.12, 0.22, l * 0.84, dark, sx * (W - 0.13), 0.42, 0);
    addBox(root, 0.09, 0.12, l * 0.7, steel, sx * (W - 0.16), 0.86, 0);
    // firing ports and vision blocks along the troop compartment
    for (let i = 0; i < 3; i++) {
      addBox(root, 0.08, 0.14, 0.22, steel, sx * (W - 0.02), 1.22, L * 0.08 + i * 0.55);
      addBox(root, 0.035, 0.1, 0.14, dark, sx * (W + 0.01), 1.22, L * 0.08 + i * 0.55, 0, 0, 0, false);
    }
  }

  // ------------------------------------------------------------------ hull
  const hull = sideProfileMesh([
    [-L * 0.99, 0.52], [-L * 0.92, 0.43], [-L * 0.62, 0.4], [L * 0.86, 0.4],
    [L * 0.99, 0.54], [L * 0.99, 1.28], [L * 0.82, 1.4], [L * 0.3, 1.42],
    [-L * 0.3, 1.42], [-L * 0.64, 1.26], [-L * 0.88, 0.94]
  ], w * 0.86, paint, 0.055);
  root.add(hull);
  // faceted upper hull with a sloped glacis and a vertical rear troop wall
  addBox(root, w * 0.84, 0.34, l * 0.6, paint, 0, 1.3, L * 0.08);
  addBox(root, w * 0.78, 0.26, l * 0.26, paintLight, 0, 1.01, -L * 0.66, -0.5, 0, 0);
  addBox(root, w * 0.82, 0.2, 0.26, paintDark, 0, 1.38, L * 0.82);
  addBox(root, w * 0.72, 0.16, l * 0.14, paintDark, 0, 1.5, L * 0.2);
  // lower nose and wave deflector
  addBox(root, w * 0.8, 0.16, l * 0.12, paintDark, 0, 0.62, -L * 0.92, -0.3, 0, 0);
  addBox(root, w * 0.88, 0.1, 0.14, dark, 0, 0.5, -L * 0.98);
  // nose lights with brush guards
  for (const sx of [-1, 1]) {
    addBox(root, 0.28, 0.16, 0.08, headMat, sx * w * 0.24, 0.88, -L * 0.95, 0, 0, 0, false);
    addBox(root, 0.34, 0.22, 0.03, dark, sx * w * 0.24, 0.88, -L * 0.96, 0, 0, 0, false);
    addBox(root, 0.1, 0.22, 0.12, headMat, sx * w * 0.36, 0.98, -L * 0.84, 0, 0, 0, false);
    addBox(root, 0.2, 0.12, 0.06, tailMat, sx * w * 0.3, 1.02, L * 0.96, 0, 0, 0, false);
    // roof periscopes for the driver and commander
    addBox(root, 0.24, 0.1, 0.18, glass, sx * w * 0.16, 1.55, -L * 0.5, 0, 0, 0, false);
  }
  // tow hooks, splash guard and rear doors
  for (const sx of [-1, 1]) addBox(root, 0.12, 0.16, 0.3, steel, sx * w * 0.22, 0.6, -L * 0.99);
  addBox(root, w * 0.8, 0.16, 0.1, dark, 0, 0.42, -L * 0.99);
  addBox(root, w * 0.16, 0.62, 0.08, paintDark, -w * 0.18, 1.02, L * 0.995);
  addBox(root, w * 0.16, 0.62, 0.08, paintDark, w * 0.18, 1.02, L * 0.995);
  addBox(root, w * 0.09, 0.1, 0.1, steel, 0, 1.25, L * 1.0);
  for (const sx of [-1, 1]) addBox(root, 0.22, 0.18, 0.06, glass, sx * w * 0.18, 1.25, L * 0.99, 0, 0, 0, false);
  // roof hatches and rear stowage
  addCyl(root, 0.34, 0.34, 0.08, paintDark, -w * 0.18, 1.6, L * 0.24, 0, 0, 0, 14);
  addCyl(root, 0.34, 0.34, 0.08, paintDark, w * 0.18, 1.6, L * 0.24, 0, 0, 0, 14);
  addBox(root, 0.4, 0.18, 0.75, paintDark, -w * 0.3, 1.58, L * 0.56);
  addBox(root, 0.4, 0.18, 0.75, paintDark, w * 0.3, 1.58, L * 0.56);
  // rear water-jet housing
  addCyl(root, 0.26, 0.26, 0.5, dark, 0, 0.8, L * 1.0, Math.PI / 2, 0, 0, 12);
  // side stowage and antennas
  for (const sx of [-1, 1]) {
    addBox(root, 0.3, 0.3, 0.85, paintDark, sx * (W + 0.14), 1.16, L * 0.28);
    addCyl(root, 0.018, 0.018, 1.05, dark, sx * (W - 0.12), 1.7, L * 0.46, 0, 0, sx * 0.12, 5);
  }

  // ------------------------------------------------------------------ turret
  const turret = new THREE.Group();
  turret.position.set(0, 1.54, -L * 0.28);
  root.add(turret);
  // faceted low-profile turret
  addCyl(turret, 0.62, 0.78, 0.22, paint, 0, 0.1, 0.04, 0, 0, 0, 14);
  addSphere(turret, 0.6, paint, 0, 0.28, 0.04, 1.0, 0.55, 0.9, 14);
  addBox(turret, 0.86, 0.3, 0.7, paint, 0, 0.3, -0.08, -0.06, 0, 0);
  addBox(turret, 0.5, 0.24, 0.34, steel, 0, 0.32, -0.5);
  // 30 mm 2A72 autocannon with a long thin barrel and muzzle brake
  addCyl(turret, 0.045, 0.055, 2.35, dark, 0.06, 0.33, -1.55, Math.PI / 2, 0, 0, 9);
  addCyl(turret, 0.085, 0.085, 0.36, steel, 0.06, 0.33, -2.72, Math.PI / 2, 0, 0, 9);
  addCyl(turret, 0.06, 0.06, 0.2, dark, 0.06, 0.33, -2.95, Math.PI / 2, 0, 0, 8);
  // coaxial PKTM
  addCyl(turret, 0.025, 0.03, 0.95, dark, -0.2, 0.28, -0.95, Math.PI / 2, 0, 0, 7);
  // ATGM launcher on the left cheek
  addBox(turret, 0.32, 0.3, 0.55, steel, -0.44, 0.34, -0.12);
  for (let i = 0; i < 2; i++) addCyl(turret, 0.075, 0.075, 0.75, dark, -0.44, 0.3 + i * 0.14, -0.42, Math.PI / 2, 0, 0, 7);
  // gunner sight, commander panorama and smoke launchers
  addBox(turret, 0.28, 0.2, 0.3, steel, 0.34, 0.5, -0.08);
  addBox(turret, 0.2, 0.14, 0.1, glass, 0.34, 0.5, -0.25, 0, 0, 0, false);
  addCyl(turret, 0.12, 0.14, 0.18, dark, -0.28, 0.5, 0.08, 0, 0, 0, 10);
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) {
    addCyl(turret, 0.045, 0.045, 0.24, dark, sx * 0.45, 0.4, 0.3 + i * 0.1, Math.PI / 2, 0, 0, 5);
  }
  addCyl(turret, 0.02, 0.02, 0.8, dark, 0.36, 0.66, 0.28, 0, 0, 0.08, 5);

  batchGroupMeshes(turret);
  batchGroupMeshes(root);
  root.userData.turret = turret;
  root.userData.wheels = wheels; root.userData.frontWheels = frontWheels;
  root.userData.spec = spec; root.userData.lightbar = null;
}

function buildBus(root, spec, color) {
  const { w, l } = spec, L = l / 2;
  const paint = std(color, 0.4, 0.28);
  const trim = darkMat();
  const glass = glassMat();
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfff6dd, emissive: 0xfff0c0, emissiveIntensity: 1.0, roughness: 0.25 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xc91c27, emissive: 0xff1d2c, emissiveIntensity: 0.8, roughness: 0.3 });
  const wheels = [], frontWheels = [];
  const r = spec.wheelR;
  // lower body, rounded skirt
  addBox(root, w, 0.38, l, trim, 0, 0.58, 0);
  const lower = sideProfileMesh([
    [-L, 0.5], [-L + 0.08, 0.78], [-L * 0.92, 1.06], [L * 0.94, 1.06], [L - 0.05, 0.9], [L - 0.12, 0.52], [L * 0.7, 0.42], [-L * 0.7, 0.42]
  ], w, paint, 0.07);
  root.add(lower);
  // glass band, slightly wider than the body, then pillars and roof
  addBox(root, w + 0.03, 1.5, l * 0.9, glass, 0, 1.98, 0, 0, 0, 0, false);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 9; i++) addBox(root, 0.08, 1.58, 0.13, paint, sx * (w / 2 + 0.035), 1.98, -l * 0.42 + i * l * 0.105);
    addBox(root, 0.07, 0.14, l * 0.9, std(0x2b6ea0, 0.5, 0.3), sx * (w / 2 + 0.045), 1.25, 0);
    // doors
    addBox(root, 0.09, 2.15, 1.08, std(0x26313a, 0.55, 0.2), sx * (w / 2 + 0.045), 1.9, l * 0.36, 0, 0, 0, false);
    addBox(root, 0.08, 1.1, 0.92, glass, sx * (w / 2 + 0.05), 2.2, l * 0.36, 0, 0, 0, false);
    addBox(root, 0.11, 0.08, 1.12, trim, sx * (w / 2 + 0.05), 2.78, l * 0.36);
  }
  // roof (rounded edge) + AC unit
  addBox(root, w - 0.04, 0.18, l - 0.1, paint, 0, 2.83, 0);
  addBox(root, w * 0.78, 0.3, l * 0.3, std(0x8f979d, 0.55, 0.25), 0, 3.02, -l * 0.12);
  addBox(root, w * 0.9, 0.09, l * 0.98, std(0xd8dde0, 0.5), 0, 2.93, 0);
  // windshield, destination board, bumpers
  addBox(root, w * 0.9, 1.4, 0.09, glass, 0, 2.02, -L - 0.02, 0, 0, 0, false);
  addBox(root, w * 0.86, 0.32, 0.11, std(0x0b0e11, 0.5), 0, 2.86, -L - 0.04);
  addBox(root, w * 0.55, 0.14, 0.04, new THREE.MeshBasicMaterial({ color: 0xffc23a }), 0, 2.87, -L - 0.1, 0, 0, 0, false);
  addBox(root, w * 0.98, 0.3, 0.3, trim, 0, 0.58, -L - 0.1);
  addBox(root, w * 0.98, 0.3, 0.3, trim, 0, 0.58, L + 0.1);
  for (const sx of [-1, 1]) {
    addBox(root, 0.42, 0.24, 0.06, headMat, sx * w * 0.35, 0.96, -L - 0.04, 0, 0, 0, false);
    addBox(root, 0.42, 0.28, 0.06, tailMat, sx * w * 0.35, 1.0, L + 0.045, 0, 0, 0, false);
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const wh = makeWheel(root, sx * (w / 2 - 0.07), r, sz * l * 0.31, r, 0.34); wheels.push(wh); if (sz < 0) frontWheels.push(wh);
  }
  root.userData.wheels = wheels; root.userData.frontWheels = frontWheels;
}

function buildCar(root, spec, color, type) {
  const { w, l } = spec, L = l / 2, shape = spec.shape;
  const isSports = shape === 'sports', isMuscle = shape === 'muscle';
  const isHatch = shape === 'hatch', isSuv = shape === 'suv', isVan = shape === 'van';
  const isPickup = shape === 'pickup', isWagon = shape === 'wagon', isJeep = shape === 'jeep';
  const r = spec.wheelR;
  const paint = std(color, isSports || isMuscle ? 0.23 : 0.32, 0.46);
  const trim = darkMat();
  const glass = glassMat();
  const chrome = chromeMat();
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfff6dd, emissive: 0xfff0c0, emissiveIntensity: 1.15, roughness: 0.22 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xc91c27, emissive: 0xff1d2c, emissiveIntensity: 0.95, roughness: 0.28 });
  const wheels = [], frontWheels = [];
  const P = {
    sedan:  { belt: 0.94, roof: 1.43, nose: 0.58, tail: 0.84, bottom: 0.31, wsB: -0.42, wsT: -0.17, rr: 0.2,  rwB: 0.4 },
    hatch:  { belt: 0.9,  roof: 1.42, nose: 0.56, tail: 0.92, bottom: 0.3,  wsB: -0.4,  wsT: -0.14, rr: 0.32, rwB: 0.44 },
    sports: { belt: 0.78, roof: 1.2,  nose: 0.36, tail: 0.7,  bottom: 0.27, wsB: -0.36, wsT: -0.1,  rr: 0.16, rwB: 0.37 },
    muscle: { belt: 0.86, roof: 1.27, nose: 0.6,  tail: 0.84, bottom: 0.29, wsB: -0.3,  wsT: -0.03, rr: 0.17, rwB: 0.35 },
    suv:    { belt: 1.12, roof: 1.88, nose: 0.72, tail: 1.02, bottom: 0.36, wsB: -0.4,  wsT: -0.14, rr: 0.36, rwB: 0.47 },
    wagon:  { belt: 0.96, roof: 1.5,  nose: 0.62, tail: 0.94, bottom: 0.32, wsB: -0.4,  wsT: -0.13, rr: 0.44, rwB: 0.48 },
    pickup: { belt: 1.03, roof: 1.72, nose: 0.66, tail: 1.0,  bottom: 0.36, wsB: -0.34, wsT: -0.11, rr: 0.02, rwB: 0.13 },
    van:    { belt: 1.22, roof: 2.18, nose: 0.82, tail: 1.12, bottom: 0.36, wsB: -0.44, wsT: -0.2,  rr: 0.1,  rwB: 0.2 },
    jeep:   { belt: 1.06, roof: 1.86, nose: 0.7,  tail: 0.98, bottom: 0.46, wsB: -0.34, wsT: -0.27, rr: 0.34, rwB: 0.38 }
  }[shape] || { belt: 0.94, roof: 1.43, nose: 0.58, tail: 0.84, bottom: 0.31, wsB: -0.42, wsT: -0.17, rr: 0.2, rwB: 0.4 };

  const lowerPts = isJeep ? [
    [-L, P.bottom + 0.05], [-L + 0.04, P.nose], [-L * 0.9, P.nose + 0.06], [-L * 0.8, P.belt - 0.03],
    [L * 0.96, P.belt - 0.02], [L - 0.02, P.tail], [L - 0.05, P.bottom],
    [L * 0.82, P.bottom - 0.03], [-L * 0.82, P.bottom - 0.03], [-L + 0.05, P.bottom + 0.02]
  ] : [
    [-L, P.bottom + 0.1], [-L + 0.05, P.nose], [-L * 0.78, P.nose + (P.belt - P.nose) * 0.42],
    [-L * 0.4, P.belt - 0.025], [L * 0.36, P.belt + 0.01], [L * 0.76, P.tail],
    [L - 0.03, P.tail - 0.06], [L - 0.1, P.bottom], [L * 0.62, P.bottom - 0.04],
    [-L * 0.62, P.bottom - 0.04], [-L + 0.1, P.bottom + 0.02]
  ];
  root.add(sideProfileMesh(lowerPts, w, paint, isJeep ? 0.045 : 0.065));

  // greenhouse / cabin
  if (!isPickup) {
    const wsB = L * P.wsB, wsT = L * P.wsT, rr = L * P.rr, rwB = L * P.rwB;
    const ghPts = [[wsB, P.belt - 0.03], [wsT, P.roof], [rr, P.roof], [rwB, P.belt - 0.03]];
    root.add(sideProfileMesh(ghPts, w * 0.88, glass, isJeep ? 0.02 : 0.035, false));
    // roof panel
    const roofLen = Math.max(0.6, rr - wsT);
    addBox(root, w * 0.82, 0.07, roofLen + 0.12, paint, 0, P.roof + 0.015, (wsT + rr) / 2);
    // A/B/C pillars (estates, SUVs, off-roaders and vans get an extra D pillar)
    const dPillar = isWagon || isSuv || isJeep || isVan;
    for (const sx of [-1, 1]) {
      addBox(root, 0.075, P.roof - P.belt + 0.1, 0.09, paint, sx * w * 0.435, (P.belt + P.roof) / 2, wsT - 0.03);
      addBox(root, 0.07, P.roof - P.belt + 0.1, 0.08, paint, sx * w * 0.435, (P.belt + P.roof) / 2, (wsT + rr) * 0.5);
      addBox(root, 0.075, P.roof - P.belt + 0.1, 0.09, paint, sx * w * 0.435, (P.belt + P.roof) / 2, rr - 0.02);
      if (dPillar) addBox(root, 0.075, P.roof - P.belt + 0.1, 0.09, paint, sx * w * 0.435, (P.belt + P.roof) / 2, rwB - 0.04);
      // window trim
      addBox(root, 0.025, 0.035, Math.max(0.4, rwB - wsB), chrome, sx * (w * 0.442), P.belt + 0.005, (wsB + rwB) / 2, 0, 0, 0, false);
      // door seam + handle
      addBox(root, 0.02, P.belt - P.bottom - 0.1, 0.02, trim, sx * (w / 2 + 0.005), (P.bottom + P.belt) / 2 + 0.04, -L * 0.06, 0, 0, 0, false);
      addBox(root, 0.035, 0.035, 0.17, chrome, sx * (w / 2 + 0.025), P.belt - 0.12, -L * 0.02, 0, 0, 0, false);
      addBox(root, 0.035, 0.035, 0.17, chrome, sx * (w / 2 + 0.025), P.belt - 0.12, L * 0.23, 0, 0, 0, false);
    }
    // windshield / rear glass frames
    addBox(root, w * 0.8, 0.035, 0.06, trim, 0, P.belt + 0.01, wsB - 0.02, 0, 0, 0, false);
    addBox(root, w * 0.8, 0.035, 0.06, trim, 0, P.roof - 0.02, rr + 0.02, 0, 0, 0, false);
    // hatchback / estate rear wiper and roof lip
    if (isHatch) {
      addBox(root, w * 0.78, 0.07, 0.28, paint, 0, P.roof - 0.01, rr + 0.12);
      addBox(root, 0.025, 0.05, 0.3, trim, 0.18, P.roof - 0.15, rr + 0.15, -0.35, 0, 0, false);
    }
    if (isWagon) {
      addBox(root, w * 0.8, 0.055, 0.2, paint, 0, P.roof + 0.035, rr + 0.05);
      for (const sx of [-1, 1]) addBox(root, 0.055, 0.06, l * 0.62, chrome, sx * w * 0.36, P.roof + 0.1, L * 0.04);
      for (const zz of [-0.16, 0.08, 0.3]) addBox(root, w * 0.72, 0.04, 0.05, trim, 0, P.roof + 0.14, L * zz);
    }
  } else {
    // pickup cab: front half glasshouse, open bed behind
    const wsB = -L * 0.34, wsT = -L * 0.11, rr = L * 0.04, rwB = L * 0.16;
    root.add(sideProfileMesh([[wsB, P.belt - 0.03], [wsT, P.roof], [rr, P.roof], [rwB, P.belt - 0.03]], w * 0.9, glass, 0.03, false));
    addBox(root, w * 0.84, 0.08, (rr - wsT) + 0.16, paint, 0, P.roof + 0.02, (wsT + rr) / 2);
    for (const sx of [-1, 1]) {
      addBox(root, 0.08, P.roof - P.belt + 0.1, 0.09, paint, sx * w * 0.44, (P.belt + P.roof) / 2, wsT - 0.02);
      addBox(root, 0.07, P.roof - P.belt + 0.1, 0.08, paint, sx * w * 0.44, (P.belt + P.roof) / 2, (wsT + rr) * 0.5);
      addBox(root, 0.08, P.roof - P.belt + 0.1, 0.09, paint, sx * w * 0.44, (P.belt + P.roof) / 2, rr + 0.02);
    }
    // rear cab glass
    addBox(root, w * 0.72, P.roof - P.belt - 0.18, 0.04, glass, 0, (P.belt + P.roof) / 2, rwB + 0.02, 0, 0, 0, false);
    // bed walls, tailgate and floor
    addBox(root, w * 0.94, 0.12, l * 0.46, std(0x1b2024, 0.8), 0, P.belt - 0.02, L * 0.28);
    for (const sx of [-1, 1]) addBox(root, 0.08, 0.5, l * 0.46, paint, sx * w * 0.47, P.belt + 0.2, L * 0.28);
    addBox(root, w * 0.94, 0.5, 0.08, paint, 0, P.belt + 0.2, L * 0.5);
    addBox(root, 0.12, 0.5, l * 0.46, paint, -L * 0.06, P.belt + 0.2, L * 0.28);
    // roll bar, bed toolbox and tailgate handle
    const rbZ = L * 0.17;
    for (const sx of [-1, 1]) addBox(root, 0.08, 0.62, 0.1, trim, sx * w * 0.4, P.belt + 0.26, rbZ);
    addBox(root, w * 0.86, 0.08, 0.12, trim, 0, P.belt + 0.58, rbZ);
    addBox(root, w * 0.72, 0.2, l * 0.11, std(0x2b3034, 0.72, 0.25), 0, P.belt + 0.17, L * 0.27);
    addBox(root, 0.26, 0.04, 0.05, chrome, 0, P.belt + 0.22, L * 0.545, 0, 0, 0, false);
    for (const sx of [-1, 1]) addBox(root, 0.16, 0.07, l * 0.36, trim, sx * (w / 2 + 0.07), P.bottom + 0.03, 0);
  }

  // van cargo box: tall panel van with sliding door, roof vent and rear barn doors
  if (isVan) {
    const boxPts = [[-L * 0.18, P.belt - 0.04], [-L * 0.1, P.roof], [L * 0.94, P.roof], [L * 0.97, P.belt - 0.04]];
    root.add(sideProfileMesh(boxPts, w, paint, 0.055));
    addBox(root, w * 0.9, 0.07, l * 0.82, std(0xd8dde0, 0.5, 0.25), 0, P.roof + 0.02, L * 0.36);
    addBox(root, 0.72, 0.18, 0.9, std(0x8f979d, 0.55, 0.25), 0, P.roof + 0.13, -L * 0.12);
    addBox(root, w * 0.72, 0.1, 0.5, std(0x2e353a, 0.6, 0.2), 0, P.roof + 0.1, L * 0.38);
    for (const sx of [-1, 1]) {
      // sliding door seam and panel crease
      addBox(root, 0.03, P.roof - P.belt - 0.12, 0.05, trim, sx * (w / 2 + 0.02), (P.belt + P.roof) / 2, L * 0.08, 0, 0, 0, false);
      addBox(root, 0.03, P.roof - P.belt - 0.12, 0.05, trim, sx * (w / 2 + 0.02), (P.belt + P.roof) / 2, L * 0.46, 0, 0, 0, false);
      addBox(root, 0.04, 0.1, 0.26, trim, sx * (w / 2 + 0.03), P.belt + 0.22, L * 0.1, 0, 0, 0, false);
      for (const pz of [-0.12, 0.2, 0.48]) addBox(root, 0.07, P.roof - P.belt - 0.1, 0.09, paint, sx * (w / 2 + 0.015), (P.belt + P.roof) / 2, l * pz);
      // cargo rub strip
      addBox(root, 0.06, 0.08, l * 0.72, std(0x2f363c, 0.72, 0.2), sx * (w / 2 + 0.025), P.belt + 0.02, L * 0.28, 0, 0, 0, false);
    }
    // rear barn door seam and handle
    addBox(root, 0.04, P.roof - P.belt - 0.07, 0.04, trim, 0, (P.belt + P.roof) / 2, L * 0.955, 0, 0, 0, false);
    addBox(root, 0.16, 0.05, 0.04, chrome, 0.28, P.belt + 0.36, L * 0.965, 0, 0, 0, false);
  }

  // hood/trunk crease lines
  if (!isVan && !isJeep) {
    addBox(root, w * 0.55, 0.02, 0.025, std(0xe9ecec, 0.4, 0.5), 0, P.nose + 0.015, -L * 0.62, 0, 0, 0, false);
    if (!isMuscle) addBox(root, w * 0.55, 0.02, 0.025, std(0xe9ecec, 0.4, 0.5), 0, P.tail - 0.01, L * 0.62, 0, 0, 0, false);
  }
  if (isSports) {
    // low wedge supercar: splitter, hood vents, side intakes, rear wing and centre exhaust
    addBox(root, 0.3, 0.025, l * 0.24, std(0xf0ede4, 0.35, 0.35), 0, P.nose + 0.07, -L * 0.6);
    addBox(root, w * 0.96, 0.06, 0.3, trim, 0, P.bottom - 0.04, -L - 0.08);
    addBox(root, w * 0.86, 0.055, 0.36, paint, 0, P.belt + 0.25, L * 0.47);
    for (const sx of [-1, 1]) {
      addBox(root, 0.07, 0.22, 0.16, trim, sx * w * 0.34, P.belt + 0.12, L * 0.44);
      addBox(root, 0.035, 0.22, 0.44, trim, sx * (w / 2 + 0.012), P.belt - 0.24, L * 0.2, 0, 0, 0, false);
    }
    addCyl(root, 0.06, 0.06, 0.22, chrome, 0, P.bottom + 0.06, L + 0.12, Math.PI / 2, 0, 0, 8);
  }
  if (isMuscle) {
    // muscle car: scoop, twin stripes, side vents, ducktail lip and twin exhausts
    addBox(root, w * 0.34, 0.13, l * 0.24, trim, 0, P.nose + 0.12, -L * 0.52, -0.04, 0, 0);
    addBox(root, w * 0.22, 0.025, 0.06, std(0x111418, 0.5), 0, P.nose + 0.19, -L * 0.72, 0, 0, 0, false);
    const stripe = std(0xf1eee4, 0.38, 0.25);
    for (const sx of [-0.115, 0.115]) {
      addBox(root, 0.13, 0.016, l * 0.34, stripe, sx * w, P.nose + 0.105, -L * 0.5, 0, 0, 0, false);
      addBox(root, 0.13, 0.016, Math.max(0.5, (P.rr - P.wsT) * L), stripe, sx * w, P.roof + 0.045, (P.wsT + P.rr) * L * 0.5, 0, 0, 0, false);
    }
    addBox(root, w * 0.9, 0.055, 0.2, trim, 0, P.tail + 0.04, L * 0.92);
    for (const sx of [-1, 1]) {
      for (let i = 0; i < 3; i++) addBox(root, 0.035, 0.065, 0.28, trim, sx * (w / 2 + 0.012), P.belt - 0.28, -L * 0.28 + i * 0.1, 0, 0, 0, false);
      addCyl(root, 0.06, 0.065, 0.26, chrome, sx * w * 0.26, P.bottom + 0.04, L + 0.13, Math.PI / 2, 0, 0, 8);
    }
  }
  if (isSuv) {
    addBox(root, w * 0.84, 0.06, 0.24, paint, 0, P.roof + 0.06, L * P.rwB + 0.13);
    for (const sx of [-1, 1]) addBox(root, 0.16, 0.08, l * 0.42, trim, sx * (w / 2 + 0.035), P.bottom + 0.04, 0);
  }
  if (isJeep) {
    // off-roader: round lamps, grille slats, bull bar, wide flares, side steps,
    // roof rack, rear spare wheel and a snorkel up the windscreen pillar
    for (const sx of [-1, 1]) {
      addBox(root, 0.34, 0.07, l * 0.5, trim, sx * (w / 2 + 0.09), P.bottom - 0.04, 0);
      addBox(root, 0.06, 0.58, 0.08, trim, sx * w * 0.3, P.nose + 0.08, -L - 0.16);
    }
    addBox(root, w * 0.7, 0.08, 0.09, trim, 0, P.nose + 0.2, -L - 0.16);
    addBox(root, w * 0.7, 0.08, 0.09, trim, 0, P.nose - 0.08, -L - 0.16);
    for (let i = -2; i <= 2; i++) addBox(root, 0.045, 0.25, 0.06, trim, i * w * 0.07, P.nose - 0.1, -L - 0.055, 0, 0, 0, false);
    // roof rack basket
    for (const sx of [-1, 1]) addBox(root, 0.06, 0.09, l * 0.5, trim, sx * w * 0.37, P.roof + 0.16, L * 0.03);
    for (const zz of [-0.18, 0.02, 0.22]) addBox(root, w * 0.78, 0.05, 0.05, trim, 0, P.roof + 0.2, L * zz);
    // snorkel
    addBox(root, 0.1, P.roof - P.belt, 0.1, trim, w * 0.43, (P.belt + P.roof) / 2 + 0.1, L * P.wsT - 0.08);
    addBox(root, 0.16, 0.14, 0.24, trim, w * 0.43, P.roof + 0.13, L * P.wsT - 0.05);
    // spare wheel on tailgate
    const spare = new THREE.Mesh(makeWheelGeometry(r * 0.96, 0.24), wheelMat());
    spare.castShadow = true; spare.rotation.y = Math.PI / 2;
    spare.position.set(0, P.belt + 0.2, L + 0.2); root.add(spare);
  }
  if (isSuv || isPickup) {
    for (const sx of [-1, 1]) addBox(root, 0.06, 0.06, l * 0.44, chrome, sx * w * 0.36, P.roof + 0.08, 0);
    addBox(root, w * 0.7, 0.1, l * 0.2, std(0x1b2024, 0.8), 0, P.roof + 0.08, L * 0.05);
  }

  // bumpers, grille, lights
  addBox(root, w * 0.96, 0.2, 0.25, trim, 0, P.bottom + 0.12, -L - 0.05);
  addBox(root, w * 0.96, 0.2, 0.25, trim, 0, P.bottom + 0.12, L + 0.05);
  addBox(root, w * 0.42, 0.17, 0.07, trim, 0, P.nose - 0.05, -L - 0.06, 0, 0, 0, false);
  for (const sx of [-1, 1]) {
    if (isJeep) {
      addCyl(root, 0.16, 0.16, 0.09, headMat, sx * w * 0.3, P.nose - 0.02, -L - 0.085, Math.PI / 2, 0, 0, 14, false);
    } else {
      addBox(root, w * 0.24, 0.14, 0.07, headMat, sx * w * 0.32, P.nose - 0.02, -L - 0.055, 0, 0, 0, false);
    }
    addBox(root, w * 0.23, 0.16, 0.07, tailMat, sx * w * 0.32, P.tail - 0.02, L + 0.05, 0, 0, 0, false);
    addBox(root, 0.045, 0.055, l * 0.8, chrome, sx * (w / 2 + 0.008), P.belt - 0.2, 0, 0, 0, 0, false);
    addBox(root, 0.18, 0.1, 0.2, paint, sx * (w / 2 + 0.09), P.belt - 0.03, isVan ? -L * 0.42 : isPickup ? -L * 0.3 : -L * 0.19); // mirror
  }
  addBox(root, 0.5, 0.12, 0.035, std(0xe8e8e0, 0.6), 0, P.bottom + 0.12, -L - 0.19);
  addBox(root, 0.5, 0.12, 0.035, std(0xe8e8e0, 0.6), 0, P.bottom + 0.22, L + 0.19);

  // wheels and fender lips
  const axle = isPickup ? 0.3 : isJeep ? 0.325 : isWagon ? 0.32 : 0.31;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const wz = sz * l * axle;
    const wh = makeWheel(root, sx * (w / 2 - 0.045), r, wz, r, (isSports || isMuscle) ? 0.28 : isJeep ? 0.29 : 0.25);
    wheels.push(wh); if (sz < 0) frontWheels.push(wh);
    const flareW = isJeep ? 0.13 : 0.055;
    addBox(root, flareW, r * (isJeep ? 1.5 : 1.35), r * (isJeep ? 2.5 : 2.25), trim, sx * (w / 2 + 0.005 + (isJeep ? 0.03 : 0)), r * (isJeep ? 1.08 : 1.15), wz, 0, 0, 0, false);
  }
  root.userData.wheels = wheels; root.userData.frontWheels = frontWheels;
  return { paint, trim, headMat, tailMat };
}
export function createVehicleMesh(type, opts = {}) {
  const spec = VEHICLE_SPECS[type] || VEHICLE_SPECS.sedan;
  const color = opts.color ?? spec.color;
  const { shape, w, l } = spec;
  const root = new THREE.Group();
  let mats = null;
  let roofLocal = 1.45;

  if (shape === 'tank' || shape === 'bmd') {
    buildTank(root, spec, type, color);
    roofLocal = shape === 'bmd' ? 2.05 : 2.5;
    batchGroupMeshes(root);
    root.userData.spec = spec; root.userData.wheels = root.userData.wheels || []; root.userData.frontWheels = [];
    root.userData.lightbar = null;
    return root;
  }

  if (shape === 'btr') {
    buildBTR(root, spec, type, color);
    roofLocal = 2.2;
    batchGroupMeshes(root);
    root.userData.spec = spec;
    root.userData.wheels = root.userData.wheels || [];
    root.userData.frontWheels = root.userData.frontWheels || [];
    root.userData.lightbar = null;
    return root;
  }

  if (shape === 'bus') {
    buildBus(root, spec, color);
    roofLocal = 3.05;
    batchGroupMeshes(root);
    root.userData.spec = spec; root.userData.lightbar = null;
    root.userData.headMat = null; root.userData.tailMat = null;
    return root;
  }

  mats = buildCar(root, spec, color, type);
  const P = { sedan: 1.43, hatch: 1.42, sports: 1.2, muscle: 1.27, suv: 1.88, wagon: 1.5, pickup: 1.72, van: 2.18, jeep: 1.86 }[shape] || 1.43;
  roofLocal = P;

  // paint stripe / livery
  if (spec.stripe !== undefined) {
    const stripeMat = new THREE.MeshStandardMaterial({ color: spec.stripe, roughness: 0.42, metalness: 0.3 });
    for (const sx of [-1, 1]) {
      addBox(root, 0.035, 0.34, l * 0.7, stripeMat, sx * (w / 2 + 0.025), 0.9, 0, 0, 0, 0, false);
      addBox(root, 0.035, 0.08, l * 0.7, std(0xf0c341, 0.5, 0.2), sx * (w / 2 + 0.03), 1.08, 0, 0, 0, 0, false);
    }
    if (spec.armored) {
      for (const sx of [-1, 1]) {
        addBox(root, 0.09, 0.6, l * 0.62, stripeMat, sx * (w / 2 + 0.045), 1.55, 0, 0, 0, 0, false);
        addBox(root, 0.07, 0.16, l * 0.2, darkMat(), sx * (w / 2 + 0.055), 1.66, -l * 0.2, 0, 0, 0, false);
      }
      addBox(root, w * 0.92, 0.55, 0.35, stripeMat, 0, 0.7, -l / 2 - 0.17, -0.3, 0, 0);
    }
  }
  if (type === 'taxi') {
    addBox(root, 0.62, 0.17, 0.3, new THREE.MeshStandardMaterial({ color: 0xfbf3cc, emissive: 0xffd76a, emissiveIntensity: 0.7, roughness: 0.4 }), 0, roofLocal + 0.09, l * 0.02, 0, 0, 0, false);
    addBox(root, 0.63, 0.06, 0.31, darkMat(), 0, roofLocal + 0.03, l * 0.02, 0, 0, 0, false);
  }
  if (spec.military) {
    // roof-mounted machine gun and armored glass tint
    addCyl(root, 0.045, 0.05, 1.1, darkMat(), 0.2, roofLocal + 0.28, -0.1, Math.PI / 2, 0, 0, 8);
    addBox(root, 0.5, 0.18, 0.5, darkMat(), 0.2, roofLocal + 0.12, 0.1);
  }
  if (spec.lightbar) {
    const lb = new THREE.Group(); lb.position.set(0, roofLocal + 0.12, shape === 'van' ? -l * 0.12 : -l * 0.02); root.add(lb);
    const red = new THREE.MeshStandardMaterial({ color: 0x48070b, emissive: 0xff1b2b, emissiveIntensity: 1.2, roughness: 0.3 });
    const blue = new THREE.MeshStandardMaterial({ color: 0x071c48, emissive: 0x2a6cff, emissiveIntensity: 1.2, roughness: 0.3 });
    addBox(lb, 0.56, 0.13, 0.32, red, -0.31, 0.08, 0, 0, 0, 0, false);
    addBox(lb, 0.56, 0.13, 0.32, blue, 0.31, 0.08, 0, 0, 0, 0, false);
    addBox(lb, 1.32, 0.055, 0.36, darkMat(), 0, -0.02, 0, 0, 0, 0, false);
    root.userData.lightbar = { red, blue };
  }

  batchGroupMeshes(root);
  root.userData.spec = spec; root.userData.wheels = root.userData.wheels || [];
  root.userData.frontWheels = root.userData.frontWheels || [];
  root.userData.headMat = mats ? mats.headMat : null; root.userData.tailMat = mats ? mats.tailMat : null;
  return root;
}


// ============================================================================
// PLANE
// ============================================================================
export function createPlaneMesh(livery = 0xf0f2f1, opts = {}) {
  if (opts.jet || opts.style === 'su24') return createJetMesh(opts);
  const root = new THREE.Group();
  const paint = std(livery, 0.3, 0.42);
  const accent = std(0x1b5d91, 0.32, 0.38);
  const dark = std(0x2c3338, 0.5, 0.5);
  const bodyY = 2.05;
  // smooth fuselage with a rounded nose and tapered tail
  addCapsule(root, 0.82, 8.4, paint, 0, bodyY, 0.4, 1, 1, 1, 20);
  addSphere(root, 0.82, paint, 0, bodyY, -4.55, 1, 1, 1.45, 20);
  addCyl(root, 0.8, 0.34, 3.5, paint, 0, bodyY + 0.18, 6.15, Math.PI / 2, 0, 0, 20);
  addCyl(root, 0.83, 0.83, 0.42, accent, 0, bodyY, -2.1, Math.PI / 2, 0, 0, 22);
  addCyl(root, 0.82, 0.82, 0.38, accent, 0, bodyY, 1.65, Math.PI / 2, 0, 0, 22);
  // cockpit glazing
  addSphere(root, 0.72, glassMat(), 0, bodyY + 0.28, -4.05, 1.0, 0.78, 1.15, 18);
  addBox(root, 1.15, 0.06, 1.3, dark, 0, bodyY + 0.72, -4.1, 0.1, 0, 0, false);
  for (const sx of [-1, 1]) for (let i = 0; i < 9; i++) addBox(root, 0.035, 0.19, 0.36, glassMat(), sx * 0.79, bodyY + 0.2, -3.2 + i * 0.76, 0, 0, 0, false);
  // wings with root fairing
  addBox(root, 13.6, 0.18, 2.55, paint, 0, bodyY - 0.16, 0.45);
  addBox(root, 13.5, 0.04, 0.3, accent, 0, bodyY - 0.055, -0.58, 0, 0, 0, false);
  addBox(root, 2.8, 0.3, 2.2, paint, 0, bodyY - 0.25, 0.35);
  for (const sx of [-1, 1]) {
    addBox(root, 0.95, 0.1, 2.05, accent, sx * 6.95, bodyY + 0.01, 0.45, 0, 0, sx * 0.56);
    addCyl(root, 0.4, 0.35, 1.9, dark, sx * 3.45, bodyY - 0.55, 0.5, Math.PI / 2, 0, 0, 16);
    addCyl(root, 0.31, 0.31, 0.09, std(0x12181c, 0.4, 0.5), sx * 3.45, bodyY - 0.55, -0.46, Math.PI / 2, 0, 0, 16);
    addBox(root, 0.14, 0.62, 1.15, dark, sx * 5.05, bodyY + 0.4, 0.35, 0, 0, sx * 0.24);
    // flap track fairings
    for (const z of [-0.5, 0.1, 0.8]) addBox(root, 0.1, 0.22, 0.8, paint, sx * 4.0, bodyY - 0.35, z);
  }
  // tail
  addBox(root, 0.18, 2.75, 2.0, paint, 0, bodyY + 1.55, 6.45, -0.32, 0, 0);
  addBox(root, 0.2, 0.75, 1.05, accent, 0, bodyY + 2.3, 6.82, -0.32, 0, 0, false);
  addBox(root, 5.0, 0.13, 1.2, paint, 0, bodyY + 0.45, 6.7);
  for (const sx of [-1, 1]) addBox(root, 1.8, 0.1, 0.8, accent, sx * 2.4, bodyY + 0.48, 6.7, 0, 0, sx * 0.08);
  // landing gear
  const wheels = [];
  const makeGear = (x, z, len) => {
    addCyl(root, 0.065, 0.065, len, dark, x, len / 2 + 0.45, z, 0, 0, 0, 8);
    const wh = makeWheel(root, x, 0.42, z, 0.34, 0.2); wheels.push(wh); return wh;
  };
  makeGear(0, -4.0, 1.1); makeGear(-1.55, 0.5, 1.0); makeGear(1.55, 0.5, 1.0);
  // nav lights
  addSphere(root, 0.1, basic(0xff3b3b), -6.85, bodyY + 0.12, 0.4, 1, 1, 1, 6);
  addSphere(root, 0.1, basic(0x39ff78), 6.85, bodyY + 0.12, 0.4, 1, 1, 1, 6);
  addBox(root, 0.6, 0.14, 0.04, new THREE.MeshBasicMaterial({ color: 0xfff3c9 }), 0, 1.1, -5.1, 0, 0, 0, false);

  batchGroupMeshes(root);
  root.userData.spec = { name: 'Самолёт Shamal', w: 13.6, l: 11.9, h: 4.3, type: 'plane' };
  root.userData.wheels = wheels;
  return root;
}

// Su-24M style strike fighter. Built around a welded side-profile fuselage so the
// nose, cockpit hump, spine and tail boom read as one aerodynamic shape, with
// tapered swept wings, twin afterburners, canted fins and underwing stores.
export function createJetMesh(opts = {}) {
  const root = new THREE.Group();
  const base = new THREE.Color(opts.color ?? 0x5d6549);
  const camo = std(base.getHex(), 0.52, 0.32);
  const camo2 = std(base.clone().multiplyScalar(0.66).getHex(), 0.58, 0.28);
  const camo3 = std(base.clone().multiplyScalar(1.22).getHex(), 0.48, 0.34);
  const metal = std(0x737a6a, 0.4, 0.55);
  const dark = std(0x171b1c, 0.55, 0.45);
  const rubber = std(0x0f1110, 0.96, 0.04);
  const glass = glassMat();
  const wingMat = camo.clone(); wingMat.side = THREE.DoubleSide;
  const finMat = camo.clone(); finMat.side = THREE.DoubleSide;
  const wheels = [];

  // ------------------------------------------------------------------ fuselage
  const fuselage = sideProfileMesh([
    [-5.15, 1.38], [-4.7, 1.3], [-3.7, 1.25], [-2.4, 1.27], [-1.1, 1.31],
    [1.2, 1.37], [3.2, 1.53], [4.5, 1.78], [5.02, 2.06],
    [5.06, 2.34], [4.6, 2.46], [3.5, 2.38], [2.1, 2.18], [0.8, 2.14],
    [-0.35, 2.26], [-1.35, 2.5], [-2.15, 2.62], [-2.9, 2.56],
    [-3.5, 2.3], [-3.95, 1.99], [-4.6, 1.66]
  ], 1.46, camo, 0.05);
  root.add(fuselage);
  // pointed radome and pitot boom
  addCyl(root, 0.6, 0.16, 0.95, camo, 0, 1.76, -5.32, Math.PI / 2, 0, 0, 16);
  addCyl(root, 0.045, 0.02, 1.15, metal, 0, 1.86, -6.15, Math.PI / 2, 0, 0, 8);
  addCyl(root, 0.03, 0.03, 0.24, dark, 0, 1.86, -6.72, Math.PI / 2, 0, 0, 6);
  // canopy: two framed bubbles, side-by-side crew
  for (const sx of [-1, 1]) {
    addSphere(root, 0.4, glass, sx * 0.37, 2.5, -2.7, 0.78, 0.46, 0.92, 14);
    addBox(root, 0.05, 0.34, 0.7, camo2, sx * 0.72, 2.48, -2.7, 0.06, sx * 0.08, 0, false);
  }
  addBox(root, 1.0, 0.07, 0.1, camo2, 0, 2.75, -2.25, 0.06, 0, 0, false);
  addBox(root, 0.07, 0.4, 0.08, camo2, 0, 2.5, -2.05, 0, 0, 0, false);
  addBox(root, 0.86, 0.12, 0.6, camo2, 0, 2.62, -3.05, 0.2, 0, 0, false);
  // nose avionics bay and refuelling probe
  addBox(root, 0.56, 0.22, 0.9, camo2, 0, 1.6, -4.15);
  addCyl(root, 0.035, 0.035, 0.72, metal, -0.2, 2.12, -3.6, 0.55, 0, -0.7, 6);
  // dorsal spine, airbrakes and panel lines
  addBox(root, 0.62, 0.18, 3.0, camo2, 0, 2.55, 1.5);
  addBox(root, 0.9, 0.06, 1.25, camo3, -0.25, 2.5, 2.35, 0, 0, 0, false);
  addBox(root, 0.9, 0.06, 1.25, camo3, 0.25, 2.5, 2.35, 0, 0, 0, false);
  // side intakes with dark trunks
  for (const sx of [-1, 1]) {
    addBox(root, 0.46, 0.55, 2.35, camo, sx * 0.86, 1.5, 0.75);
    addBox(root, 0.34, 0.36, 0.1, dark, sx * 0.88, 1.52, -0.45, 0, 0, 0, false);
    addBox(root, 0.06, 0.32, 1.9, camo2, sx * 1.1, 1.5, 0.85, 0, 0, 0, false);
  }
  // twin engines, afterburner cans and exhaust nozzles
  for (const sx of [-1, 1]) {
    addCyl(root, 0.37, 0.32, 2.7, dark, sx * 0.5, 1.5, 3.3, Math.PI / 2, 0, 0, 14);
    addCyl(root, 0.44, 0.4, 0.5, metal, sx * 0.5, 1.5, 4.7, Math.PI / 2, 0, 0, 16);
    addCyl(root, 0.35, 0.35, 0.1, basic(0xff9a4a), sx * 0.5, 1.5, 4.96, Math.PI / 2, 0, 0, 12, false);
    addBox(root, 0.16, 0.12, 0.9, metal, sx * 0.5, 1.9, 4.3);
  }

  // ------------------------------------------------------------------ wings
  for (const sx of [-1, 1]) {
    // pivoting glove and the swept outer panel
    addBox(root, 0.72, 0.3, 2.3, camo2, sx * 0.92, 1.72, -0.15);
    const wing = wingMesh(3.75, 2.85, 1.15, 2.25, 0.15, wingMat, -0.07);
    wing.position.set(sx * 1.02, 1.78, -0.5); wing.scale.x = sx;
    root.add(wing);
    // wing fences and flap-track fairings
    addBox(root, 0.08, 0.2, 1.6, camo3, sx * 2.15, 1.83, 0.55, 0, 0, 0, false);
    for (const z of [0.1, 0.8]) addBox(root, 0.16, 0.2, 0.55, camo2, sx * 3.05, 1.7, z);
    // wingtip rail and R-73
    addBox(root, 0.14, 0.14, 1.0, dark, sx * 4.72, 1.79, 0.9);
    addCyl(root, 0.08, 0.08, 1.25, std(0xd9d9cf, 0.45, 0.3), sx * 4.72, 1.76, 0.1, Math.PI / 2, 0, 0, 8);
    // pylons: two heavy stores inboard and rocket pods outboard
    for (const [px, pz] of [[2.1, 0.15], [3.25, 0.45]]) {
      addBox(root, 0.16, 0.3, 0.85, dark, sx * px, 1.62, pz);
      if (px < 2.5) {
        addCyl(root, 0.14, 0.14, 2.5, std(0xd8d8ce, 0.45, 0.32), sx * px, 1.45, pz - 0.55, Math.PI / 2, 0, 0, 9);
        addCyl(root, 0.14, 0.035, 0.45, std(0x9a9a90, 0.5, 0.3), sx * px, 1.45, pz - 2.0, Math.PI / 2, 0, 0, 9);
        addBox(root, 0.05, 0.3, 0.5, metal, sx * px, 1.48, pz + 0.75, 0, 0, 0, false);
      } else {
        addCyl(root, 0.27, 0.27, 1.35, camo2, sx * px, 1.45, pz - 0.15, Math.PI / 2, 0, 0, 12);
        addCyl(root, 0.2, 0.2, 0.08, dark, sx * px, 1.45, pz - 0.86, Math.PI / 2, 0, 0, 10, false);
      }
    }
    // underwing drop tank on the inner station, offset behind the missile
    addCapsule(root, 0.24, 1.7, camo3, sx * 1.55, 1.5, 0.95, 1, 1, 1, 12);
  }

  // ------------------------------------------------------------------ tail
  for (const sx of [-1, 1]) {
    const tail = wingMesh(1.95, 1.3, 0.62, 0.55, 0.12, wingMat);
    tail.position.set(sx * 0.62, 2.02, 4.05); tail.scale.x = sx;
    root.add(tail);
    // canted twin fins with separate rudders
    addBox(root, 0.14, 1.85, 1.3, finMat, sx * 0.98, 3.02, 3.95, -0.3, 0, sx * 0.15);
    addBox(root, 0.16, 0.8, 1.05, camo2, sx * 1.03, 3.6, 4.22, -0.3, 0, sx * 0.15);
    addBox(root, 0.18, 0.18, 0.45, metal, sx * 1.18, 3.96, 4.4, -0.3, 0, sx * 0.15, false);
  }
  addBox(root, 1.25, 0.2, 0.5, camo2, 0, 2.42, 4.25);
  addCyl(root, 0.1, 0.05, 1.3, metal, 0, 2.24, 4.95, Math.PI / 2, 0, 0, 8);
  addBox(root, 0.7, 0.1, 0.08, dark, 0, 2.1, 4.85, 0, 0, 0, false);

  // ------------------------------------------------------------------ landing gear
  const gear = (x, z, len, r) => {
    addCyl(root, 0.07, 0.07, len, metal, x, len / 2 + 0.35, z, 0, 0, 0, 8);
    addBox(root, 0.12, 0.1, 0.2, dark, x, 0.4, z);
    wheels.push(makeWheel(root, x, 0.34, z, r, 0.2));
  };
  gear(0, -3.75, 0.95, 0.3);
  for (const sx of [-1, 1]) gear(sx * 1.3, 0.85, 0.8, 0.34);

  // nav lights, anti-collision beacon and formation strips
  addSphere(root, 0.1, basic(0xff3b3b), -4.75, 1.85, 1.0, 1, 1, 1, 6);
  addSphere(root, 0.1, basic(0x39ff78), 4.75, 1.85, 1.0, 1, 1, 1, 6);
  addSphere(root, 0.09, basic(0xffd36a), 0, 2.7, 2.9, 1, 1, 1, 6);
  addBox(root, 0.05, 0.04, 0.55, basic(0x9fe7ff), 0, 2.75, -1.4, 0, 0, 0, false);

  batchGroupMeshes(root);
  root.userData.spec = { name: 'Су-24М', w: 10.5, l: 10.9, h: 3.6, type: 'jet' };
  root.userData.wheels = wheels;
  return root;
}

// ============================================================================
// HELICOPTER
// ============================================================================
export function createHeliMesh(police = false, opts = {}) {
  if (opts.attack || opts.style === 'ka52') return createAttackHeliMesh(opts);
  const root = new THREE.Group();
  const paint = std(police ? 0x182430 : 0x33565f, 0.28, 0.48);
  const accent = std(police ? 0xe8edf0 : 0xe6c34a, 0.35, 0.38);
  // smooth cabin
  addCapsule(root, 0.82, 1.5, paint, 0, 1.64, -0.3, 1.08, 0.96, 1.2, 20);
  addSphere(root, 0.68, glassMat(), 0, 1.66, -1.22, 1.0, 0.9, 1.08, 18);
  addBox(root, 1.28, 0.08, 0.12, paint, 0, 2.2, -1.08, 0, 0, 0);
  addBox(root, 1.08, 0.32, 1.25, accent, 0, 1.16, 0.28);
  addBox(root, 1.55, 0.28, 1.1, paint, 0, 1.9, 0.55);
  // tail boom with taper
  addCyl(root, 0.16, 0.28, 4.5, paint, 0, 1.74, 3.5, Math.PI / 2, 0, 0, 14);
  addBox(root, 0.13, 1.28, 0.98, paint, 0, 2.24, 5.4, -0.35, 0, 0);
  addBox(root, 0.11, 0.36, 0.62, accent, 0, 2.05, 5.55, -0.35, 0, 0, false);
  addBox(root, 2.15, 0.09, 0.58, paint, 0, 1.8, 4.75);
  // skids
  for (const sx of [-1, 1]) {
    addBox(root, 0.12, 0.1, 3.15, darkMat(), sx * 0.76, 0.28, 0.12);
    for (const sz of [-0.78, 0.78]) addBox(root, 0.08, 0.48, 0.08, darkMat(), sx * 0.71, 0.55, sz);
    addCyl(root, 0.1, 0.1, 0.1, darkMat(), sx * 0.76, 0.28, -1.48, Math.PI / 2, 0, 0, 8);
  }
  // mast & main rotor
  addCyl(root, 0.13, 0.17, 0.58, darkMat(), 0, 2.58, -0.2, 0, 0, 0, 10);
  const rotor = new THREE.Group(); rotor.position.set(0, 2.92, -0.2); root.add(rotor);
  for (let i = 0; i < 4; i++) {
    const blade = addBox(rotor, 5.2, 0.045, 0.26, darkMat(), 0, 0, 0, 0, i * Math.PI / 2, 0);
    blade.geometry.translate(2.6, 0, 0);
  }
  addBox(rotor, 0.46, 0.1, 0.46, chromeMat(), 0, 0, 0, 0, 0, 0, false);
  // tail rotor (shrouded look)
  const tailRotor = new THREE.Group(); tailRotor.position.set(0.3, 2.02, 5.15); root.add(tailRotor);
  addCyl(tailRotor, 0.42, 0.42, 0.08, darkMat(), 0, 0, 0, 0, 0, Math.PI / 2, 14, false);
  for (let i = 0; i < 3; i++) addBox(tailRotor, 0.05, 0.74, 0.12, darkMat(), 0, 0, 0, 0, 0, i * Math.PI / 3);
  // lights / searchlight
  addSphere(root, 0.1, basic(0xff3b3b), -0.74, 1.4, 0.18, 1, 1, 1, 6);
  addSphere(root, 0.1, basic(0x3cff7a), 0.74, 1.4, 0.18, 1, 1, 1, 6);
  addCyl(root, 0.17, 0.2, 0.28, new THREE.MeshBasicMaterial({ color: 0xfff5cf }), 0, 1.3, -1.38, Math.PI / 2, 0, 0, 10, false);
  let lightbar = null;
  if (police) {
    const red = new THREE.MeshStandardMaterial({ color: 0x45060a, emissive: 0xff1b2b, emissiveIntensity: 1.3, roughness: 0.3 });
    const blue = new THREE.MeshStandardMaterial({ color: 0x061a44, emissive: 0x2a6cff, emissiveIntensity: 1.3, roughness: 0.3 });
    addBox(root, 0.5, 0.12, 0.3, red, -0.27, 2.34, -0.25, 0, 0, 0, false);
    addBox(root, 0.5, 0.12, 0.3, blue, 0.27, 2.34, -0.25, 0, 0, 0, false);
    lightbar = { red, blue };
  }
  batchGroupMeshes(root); batchGroupMeshes(rotor); batchGroupMeshes(tailRotor);
  root.userData.spec = { name: police ? 'Полицейский Maverick' : 'Вертолёт Maverick', w: 2.1, l: 8.2, h: 3.4, type: 'heli' };
  root.userData.rotor = rotor; root.userData.tailRotor = tailRotor; root.userData.lightbar = lightbar;
  root.userData.rotorRadius = 5.2; root.userData.rotorY = 2.92;
  return root;
}

// Ka-52 "Alligator": side-by-side cockpit, angular fuselage, coaxial
// three-blade rotors, stub wings with six Vikhr tubes and a 30 mm cannon.
export function createAttackHeliMesh(opts = {}) {
  const root = new THREE.Group();
  const base = new THREE.Color(opts.color ?? 0x424b35);
  const camo = std(base.getHex(), 0.54, 0.3);
  const camo2 = std(base.clone().multiplyScalar(0.66).getHex(), 0.62, 0.26);
  const camo3 = std(base.clone().multiplyScalar(1.2).getHex(), 0.48, 0.34);
  const dark = std(0x151916, 0.7, 0.32);
  const metal = std(0x656d5b, 0.4, 0.56);
  const glass = glassMat();
  const wingMat = camo.clone(); wingMat.side = THREE.DoubleSide;
  const bladeMat = dark.clone(); bladeMat.side = THREE.DoubleSide;
  const wheels = [];

  // ------------------------------------------------------------------ fuselage
  const fuselage = sideProfileMesh([
    [-3.55, 1.5], [-3.4, 1.18], [-2.8, 1.02], [-1.8, 1.0], [-0.6, 1.05],
    [1.2, 1.12], [2.4, 1.28], [3.45, 1.5], [3.76, 1.8], [3.7, 2.05],
    [3.2, 2.18], [1.8, 2.16], [0.6, 2.25], [-0.8, 2.45], [-1.9, 2.55],
    [-2.7, 2.42], [-3.22, 2.1], [-3.45, 1.8]
  ], 1.5, camo, 0.05);
  root.add(fuselage);
  // stepped side armour and camo panels
  for (const sx of [-1, 1]) {
    addBox(root, 0.18, 0.72, 3.3, camo2, sx * 0.82, 1.5, 0.35);
    addBox(root, 0.12, 0.3, 1.0, camo3, sx * 0.86, 1.72, 1.35, 0, 0, 0, false);
    addBox(root, 0.12, 0.22, 0.7, camo3, sx * 0.87, 1.18, -0.8, 0, 0, 0, false);
  }
  // side-by-side cockpit: two glazed bubbles, a forward windshield and frames
  for (const sx of [-1, 1]) {
    addSphere(root, 0.48, glass, sx * 0.37, 2.45, -2.28, 0.82, 0.52, 0.98, 14);
    addBox(root, 0.06, 0.42, 0.95, camo2, sx * 0.76, 2.38, -2.2, 0.1, sx * 0.08, 0, false);
    // slanted forward panes, so the nose reads as a cockpit from the front
    addBox(root, 0.5, 0.46, 0.1, glass, sx * 0.34, 2.47, -2.86, 0.34, 0, sx * 0.05, false);
    addBox(root, 0.035, 0.46, 0.09, camo2, sx * 0.62, 2.46, -2.86, 0.34, 0, sx * 0.05, false);
  }
  addBox(root, 1.12, 0.08, 0.12, camo2, 0, 2.69, -2.84, 0.3, 0, 0, false);
  addBox(root, 0.06, 0.5, 0.09, camo2, 0, 2.44, -2.84, 0.32, 0, 0, false);
  addBox(root, 0.05, 0.34, 0.06, camo2, 0, 2.43, -1.72, 0, 0, 0, false);
  addBox(root, 1.12, 0.1, 0.12, camo2, 0, 2.79, -1.62, 0.04, 0, 0, false);
  // nose sensor turret, FLIR and cannon
  addSphere(root, 0.34, dark, 0, 1.55, -3.35, 1, 0.9, 1, 12);
  addBox(root, 0.34, 0.24, 0.3, glass, 0, 1.55, -3.64, 0, 0, 0, false);
  addBox(root, 0.42, 0.2, 0.5, camo2, 0, 1.3, -3.2);
  addBox(root, 0.34, 0.32, 0.7, metal, 0.82, 1.32, -1.45);
  addCyl(root, 0.07, 0.08, 1.65, dark, 0.82, 1.32, -2.55, Math.PI / 2, 0, 0, 8);
  addCyl(root, 0.1, 0.1, 0.3, metal, 0.82, 1.32, -3.45, Math.PI / 2, 0, 0, 8);
  // exhausts with IR-suppressor boxes
  for (const sx of [-1, 1]) {
    addCyl(root, 0.26, 0.3, 0.55, dark, sx * 0.58, 1.68, 2.55, Math.PI / 2, 0, 0, 12);
    addBox(root, 0.42, 0.38, 0.5, camo2, sx * 0.58, 1.72, 2.2);
  }
  // dorsal spine and service panels
  addBox(root, 0.5, 0.16, 2.1, camo2, 0, 2.42, 1.15);
  addBox(root, 0.34, 0.1, 1.1, camo3, 0, 2.32, 1.25, 0, 0, 0, false);

  // ------------------------------------------------------------------ stub wings
  for (const sx of [-1, 1]) {
    const wing = wingMesh(1.95, 1.4, 0.85, 0.18, 0.16, wingMat, 0.05);
    wing.position.set(sx * 0.72, 1.96, 0.22); wing.scale.x = sx;
    root.add(wing);
    addBox(root, 0.5, 0.22, 1.5, camo2, sx * 1.2, 1.92, 0.3);
    // inner pylon: six Vikhr tubes in two rows
    addBox(root, 0.18, 0.2, 0.95, dark, sx * 1.62, 1.8, 0.28);
    for (let i = 0; i < 3; i++) {
      addCyl(root, 0.07, 0.07, 1.55, metal, sx * 1.62, 1.62 + i * 0.12, 0.0, Math.PI / 2, 0, 0, 7);
      addCyl(root, 0.09, 0.03, 0.22, camo3, sx * 1.62, 1.62 + i * 0.12, -0.85, Math.PI / 2, 0, 0, 7);
    }
    // outer pylon: B-8 rocket pod
    addBox(root, 0.2, 0.2, 0.85, dark, sx * 2.38, 1.8, 0.32);
    addCyl(root, 0.28, 0.28, 1.25, camo2, sx * 2.38, 1.58, 0.1, Math.PI / 2, 0, 0, 12);
    addCyl(root, 0.21, 0.21, 0.06, dark, sx * 2.38, 1.58, -0.56, Math.PI / 2, 0, 0, 10, false);
    // wingtip chaff/flare pod
    addCyl(root, 0.14, 0.16, 0.65, dark, sx * 2.92, 1.96, 0.34, Math.PI / 2, 0, 0, 10);
  }

  // ------------------------------------------------------------------ tail
  for (const sx of [-1, 1]) {
    addBox(root, 0.13, 1.35, 0.95, camo, sx * 0.58, 2.32, 3.35, -0.28, 0, sx * 0.2);
    addBox(root, 0.15, 0.55, 0.72, camo2, sx * 0.62, 2.82, 3.57, -0.28, 0, sx * 0.2);
  }
  addBox(root, 2.05, 0.1, 0.55, camo, 0, 2.1, 3.22);
  addBox(root, 0.4, 0.18, 0.7, camo2, 0, 2.04, 3.62);
  addCyl(root, 0.05, 0.05, 1.0, metal, 0, 2.12, 3.9, Math.PI / 2, 0, 0, 6);
  // antennas
  for (const sx of [-1, 1]) addCyl(root, 0.016, 0.016, 1.0, dark, sx * 0.6, 2.5, 0.55, 0, 0, sx * 0.16, 4);
  addCyl(root, 0.02, 0.02, 0.8, dark, 0, 2.1, -2.9, 0.5, 0, 0, 4);

  // ------------------------------------------------------------------ rotors
  addCyl(root, 0.2, 0.28, 1.0, dark, 0, 2.72, 0.08, 0, 0, 0, 12);
  addCyl(root, 0.36, 0.36, 0.16, metal, 0, 3.02, 0.08, 0, 0, 0, 14);
  const rotor = new THREE.Group(); rotor.position.set(0, 3.14, 0.08); root.add(rotor);
  const rotor2 = new THREE.Group(); rotor2.position.set(0, 3.36, 0.08); root.add(rotor2);
  for (const [r, dir] of [[rotor, 1], [rotor2, -1]]) {
    for (let i = 0; i < 3; i++) {
      const blade = wingMesh(5.9, 0.56, 0.36, 0.04, 0.07, bladeMat);
      blade.rotation.y = i * Math.PI * 2 / 3;
      r.add(blade);
      // blade grip and pitch horn
      addCyl(r, 0.13, 0.13, 0.26, metal, Math.cos(i * Math.PI * 2 / 3) * 0.55, 0, -Math.sin(i * Math.PI * 2 / 3) * 0.55, 0, 0, 0, 8);
    }
    addCyl(r, 0.3, 0.3, 0.2, dark, 0, 0, 0, 0, 0, 0, 12);
    addCyl(r, 0.1, 0.1, 0.34, metal, 0, 0.14, 0, 0, 0, 0, 8);
  }

  // ------------------------------------------------------------------ landing gear
  const strut = (x, z, len) => {
    addCyl(root, 0.055, 0.055, len, metal, x, len / 2 + 0.3, z, 0, 0, 0, 8);
    addBox(root, 0.1, 0.09, 0.18, dark, x, 0.34, z);
  };
  strut(0, -2.45, 0.8); wheels.push(makeWheel(root, 0, 0.3, -2.45, 0.29, 0.18));
  for (const sx of [-1, 1]) { strut(sx * 0.82, 0.95, 0.7); wheels.push(makeWheel(root, sx * 0.82, 0.3, 0.95, 0.31, 0.2)); }

  // lights and formation strips
  addSphere(root, 0.08, basic(0xff3b3b), -0.78, 1.9, 0.5, 1, 1, 1, 6);
  addSphere(root, 0.08, basic(0x39ff78), 0.78, 1.9, 0.5, 1, 1, 1, 6);
  addBox(root, 0.05, 0.04, 0.5, basic(0x9fe7ff), 0, 2.5, 2.4, 0, 0, 0, false);

  batchGroupMeshes(root); batchGroupMeshes(rotor); batchGroupMeshes(rotor2);
  root.userData.spec = { name: 'Ка-52 «Аллигатор»', w: 4.6, l: 8.2, h: 3.5, type: 'heli' };
  root.userData.rotor = rotor; root.userData.rotor2 = rotor2; root.userData.tailRotor = null;
  root.userData.lightbar = null; root.userData.rotorRadius = 5.9; root.userData.rotorY = 3.14;
  root.userData.wheels = wheels;
  return root;
}
function wheelsPush(root, x, y, z) { root.userData.wheels = root.userData.wheels || []; root.userData.wheels.push(makeWheel(root, x, y, z, 0.3, 0.18)); }


// ============================================================================
// BOATS
// ============================================================================
export function createBoatMesh(kind = 'speedboat') {
  const root = new THREE.Group();
  if (kind === 'ship') {
    // Container ship, bow toward -Z. Large and readable from shore.
    const hullMat = std(0x7a1f24, 0.55, 0.25), deckMat = std(0x39424a, 0.8, 0.2), white = std(0xe8ecee, 0.5, 0.2);
    const shape = new THREE.Shape();
    const pts = [[-6, -34], [-7.2, -22], [-7.2, 24], [-5.5, 30], [5.5, 30], [7.2, 24], [7.2, -22], [6, -34], [0, -39]];
    shape.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]); shape.closePath();
    const hg = new THREE.ExtrudeGeometry(shape, { depth: 7.5, bevelEnabled: false }); hg.rotateX(-Math.PI / 2); hg.translate(0, 0.1, 0);
    const hull = new THREE.Mesh(hg, hullMat); hull.castShadow = true; hull.receiveShadow = true; root.add(hull);
    addBox(root, 14.2, 0.25, 67, std(0x22282d, 0.85), 0, 7.65, -2.0); // deck top
    addBox(root, 13.8, 0.35, 1.0, white, 0, 7.8, -34);
    // containers
    const cols = [0x2d6e9a, 0xc0562d, 0x3d875c, 0xc9a53a, 0x8a4c8f, 0xb03a3a];
    for (let row = 0; row < 7; row++) for (let cx = 0; cx < 4; cx++) {
      const stack = 1 + Math.floor(Math.random() * 3);
      for (let s = 0; s < stack; s++) addBox(root, 2.9, 2.5, 5.9, std(cols[(row + cx + s) % cols.length], 0.72, 0.22), -4.55 + cx * 3.03, 9.05 + s * 2.55, -26 + row * 6.3);
    }
    // bridge tower at stern
    addBox(root, 11.2, 11, 8.5, white, 0, 13.0, 21);
    addBox(root, 14.2, 2.2, 9.5, white, 0, 19.6, 21); // bridge wings
    addBox(root, 14.3, 0.8, 9.6, std(0x1c2e3a, 0.1, 0.8), 0, 20.1, 21, 0, 0, 0, false); // windows strip
    addBox(root, 10.9, 0.9, 9.0, std(0x1c2e3a, 0.15, 0.75), 0, 18.3, 20.5, 0, 0, 0, false);
    addCyl(root, 1.2, 1.45, 4.8, std(0x1a1e24, 0.7), 0, 24.0, 24.2, 0, 0, 0, 14);
    addCyl(root, 1.2, 1.45, 2.2, std(0xd8a326, 0.7), 0, 26.2, 24.2, 0, 0, 0, 14);
    addBox(root, 3.5, 3.2, 5.5, std(0xd8dde0, 0.5), 0, 9.4, 11.0);
    addSphere(root, 0.35, basic(0xffe9b5), 0, 21.2, 15.8, 1, 1, 1, 8);
    addSphere(root, 0.3, basic(0x55ff88), -7.2, 20.8, 20, 1, 1, 1, 8);
    addSphere(root, 0.3, basic(0xff4d4d), 7.2, 20.8, 20, 1, 1, 1, 8);
    batchGroupMeshes(root);
    root.userData.spec = { name: 'Лайнер Liberty Star', w: 14.4, l: 68, h: 28, type: 'ship' };
    return root;
  }
  // speedboat
  const hullColor = kind === 'police' ? 0x1d3c5a : kind === 'yacht' ? 0xf0f2f1 : 0xb52b2f;
  const hullMat = std(hullColor, 0.32, 0.35), white = std(0xf0f2f0, 0.42, 0.2), dark = std(0x202a31, 0.6, 0.3);
  const shape = new THREE.Shape();
  const pts = [[0, -3.8], [0.95, -2.5], [1.32, -0.8], [1.3, 2.7], [1.1, 3.6], [-1.1, 3.6], [-1.3, 2.7], [-1.32, -0.8], [-0.95, -2.5]];
  shape.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]); shape.closePath();
  const hg = new THREE.ExtrudeGeometry(shape, { depth: 0.95, bevelEnabled: true, bevelSize: 0.14, bevelThickness: 0.14, bevelSegments: 2 });
  hg.rotateX(-Math.PI / 2); hg.translate(0, 0.35, 0);
  const hull = new THREE.Mesh(hg, hullMat); hull.castShadow = true; hull.receiveShadow = true; root.add(hull);
  addBox(root, 2.25, 0.12, 6.2, white, 0, 1.32, 0.2);
  addBox(root, 2.32, 0.14, 0.4, dark, 0, 1.16, 2.85);
  // windshield + cabin arch
  addBox(root, 2.0, 0.62, 0.06, glassMat(), 0, 1.72, -0.55, 0.28, 0, 0, false);
  addBox(root, 2.25, 0.09, 0.1, white, 0, 2.02, -0.65, 0.28, 0, 0);
  for (const sx of [-1, 1]) addBox(root, 0.08, 0.65, 0.08, white, sx * 1.03, 1.7, -0.62, 0.28, 0, 0);
  // seats and console
  addBox(root, 0.45, 0.55, 0.5, dark, -0.42, 1.58, 0.35);
  addBox(root, 0.45, 0.55, 0.5, dark, 0.42, 1.58, 0.35);
  addBox(root, 0.5, 0.48, 0.5, white, -0.44, 1.56, 1.15);
  addBox(root, 0.5, 0.48, 0.5, white, 0.44, 1.56, 1.15);
  addBox(root, 1.55, 0.55, 0.45, white, 0, 1.58, 2.15);
  // outboard motors & rails
  for (const sx of [-0.55, 0.55]) {
    addBox(root, 0.42, 0.95, 0.55, dark, sx, 0.95, 3.92);
    addBox(root, 0.28, 0.42, 0.38, std(0x9ca6ac, 0.3, 0.6), sx, 1.55, 3.9);
    addBox(root, 0.1, 0.6, 0.65, dark, sx, 0.3, 4.05);
  }
  addSphere(root, 0.09, basic(0xff3838), -1.18, 1.42, -1.9, 1, 1, 1, 6);
  addSphere(root, 0.09, basic(0x40ff80), 1.18, 1.42, -1.9, 1, 1, 1, 6);
  let lightbar = null;
  if (kind === 'police') {
    const red = new THREE.MeshStandardMaterial({ color: 0x45060a, emissive: 0xff1b2b, emissiveIntensity: 1.2 }); const blue = new THREE.MeshStandardMaterial({ color: 0x061a44, emissive: 0x2a6cff, emissiveIntensity: 1.2 });
    addBox(root, 0.3, 0.1, 0.2, red, -0.2, 2.12, -0.55, 0, 0, 0, false); addBox(root, 0.3, 0.1, 0.2, blue, 0.2, 2.12, -0.55, 0, 0, 0, false); lightbar = { red, blue };
  }
  batchGroupMeshes(root);
  root.userData.spec = { name: kind === 'police' ? 'Полицейский катер' : 'Катер Squalo', w: 2.8, l: 7.6, h: 2.2, type: 'boat' };
  root.userData.lightbar = lightbar;
  return root;
}

// ============================================================================
// TRAIN
// ============================================================================
// ============================================================================
// TRAIN
// ============================================================================
export function createTrainLocoMesh() {
  const root = new THREE.Group();
  const red = std(0xa92f25, 0.36, 0.4), dark = std(0x1b2024, 0.62, 0.4);
  const yellow = std(0xe8ad24, 0.42, 0.28), silver = std(0xc5ccd0, 0.3, 0.62);
  const black = std(0x111416, 0.7, 0.2);
  const glass = glassMat();
  // frame / deck
  addBox(root, 3.15, 0.42, 16.6, dark, 0, 1.02, 0);
  addBox(root, 2.95, 0.16, 16.4, yellow, 0, 1.3, 0);
  addBox(root, 2.85, 0.25, 4.2, silver, 0, 1.0, 3.0); // fuel tank
  addCyl(root, 0.34, 0.34, 3.2, silver, 0, 0.92, 2.8, 0, 0, Math.PI / 2, 12);
  // long hood with a rounded top
  const hood = sideProfileMesh([
    [-8.25, 1.22], [-8.15, 2.25], [-7.75, 3.35], [-7.2, 3.58], [0.5, 3.58],
    [0.85, 3.2], [0.85, 1.22], [0.2, 1.12], [-7.8, 1.12]
  ], 2.55, red, 0.07);
  root.add(hood);
  // hood doors, vents and handrails
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 6; i++) addBox(root, 0.035, 0.82, 1.02, std(0x7c241d, 0.55, 0.3), sx * 1.29, 2.35, -6.6 + i * 1.18, 0, 0, 0, false);
    for (let i = 0; i < 4; i++) addBox(root, 0.025, 0.5, 0.08, black, sx * 1.31, 2.95, -6.2 + i * 1.6, 0, 0, 0, false);
    addBox(root, 0.07, 0.12, 7.9, yellow, sx * 1.31, 1.7, -3.5, 0, 0, 0, false);
    addCyl(root, 0.035, 0.035, 7.6, silver, sx * 1.38, 3.38, -3.5, Math.PI / 2, 0, 0, 6);
    for (const z of [-7.4, -3.5, 0.3]) addCyl(root, 0.035, 0.035, 1.8, silver, sx * 1.38, 2.5, z, 0, 0, 0, 6);
    // steps
    for (const z of [-7.6, 1.0]) addBox(root, 0.35, 0.08, 0.7, silver, sx * 1.55, 1.35, z);
  }
  // rounded roof cap on hood
  addCyl(root, 1.28, 1.28, 8.1, red, 0, 3.56, -3.35, 0, 0, Math.PI / 2, 18);
  addBox(root, 2.62, 0.06, 8.2, std(0x7c241d, 0.5, 0.3), 0, 3.63, -3.35);
  // cab at the rear
  const cab = sideProfileMesh([
    [0.85, 1.2], [0.85, 4.3], [1.25, 4.55], [4.7, 4.55], [5.15, 4.15], [5.15, 1.2], [4.2, 1.1], [1.4, 1.1]
  ], 2.95, red, 0.06);
  root.add(cab);
  addBox(root, 3.05, 0.16, 4.55, dark, 0, 4.56, 3.0);
  // windshield and side windows
  addBox(root, 2.45, 1.0, 0.07, glass, 0, 3.78, 1.15, -0.16, 0, 0, false);
  for (const sx of [-1, 1]) {
    addBox(root, 0.06, 0.92, 1.65, glass, sx * 1.49, 3.78, 2.55, 0, 0, 0, false);
    addBox(root, 0.06, 0.92, 1.55, glass, sx * 1.49, 3.78, 4.65, 0, 0, 0, false);
    addBox(root, 0.08, 0.1, 4.0, silver, sx * 1.52, 2.5, 3.0);
    addBox(root, 0.12, 0.12, 0.7, silver, sx * 1.52, 4.8, 2.1);
  }
  addBox(root, 1.95, 0.82, 0.07, glass, 0, 3.7, 5.17, 0.1, 0, 0, false);
  // number boards, headlight, horn
  addBox(root, 1.55, 0.2, 0.09, dark, 0, 4.28, 1.1);
  addBox(root, 1.25, 0.13, 0.1, new THREE.MeshBasicMaterial({ color: 0xffc23a }), 0, 4.28, 1.05, 0, 0, 0, false);
  addBox(root, 0.5, 0.32, 0.09, new THREE.MeshBasicMaterial({ color: 0xfff1c4 }), 0, 3.45, 1.08, 0, 0, 0, false);
  for (const sx of [-1, 1]) addBox(root, 0.38, 0.24, 0.08, new THREE.MeshBasicMaterial({ color: 0xfff1c4 }), sx * 0.92, 2.1, -8.28, 0, 0, 0, false);
  for (const sx of [-1, 1]) addCyl(root, 0.1, 0.1, 0.7, silver, sx * 0.55, 4.86, 3.0, 0, 0, 0, 8);
  // snowplow / cowcatcher
  addBox(root, 2.98, 0.5, 0.5, yellow, 0, 0.88, -8.3, 0.32, 0, 0);
  addBox(root, 2.4, 0.1, 0.3, dark, 0, 0.64, -8.4, 0.32, 0, 0);
  // bogies
  const wheels = [];
  for (const bz of [-5.0, 4.2]) {
    addBox(root, 2.72, 0.4, 3.4, dark, 0, 0.74, bz);
    addBox(root, 2.4, 0.18, 2.8, black, 0, 0.56, bz);
    for (const sx of [-1, 1]) for (const dz of [-1.0, 0, 1.0]) {
      const wh = makeWheel(root, sx * 1.25, 0.6, bz + dz, 0.6, 0.24); wheels.push(wh);
    }
    for (const sx of [-1, 1]) addBox(root, 0.14, 0.3, 3.1, silver, sx * 1.38, 0.9, bz);
  }
  batchGroupMeshes(root);
  root.userData.spec = { name: 'Локомотив LS-7', w: 3.2, l: 17, h: 4.8, type: 'train' };
  root.userData.wheels = wheels;
  return root;
}

export function createTrainWagonMesh(idx = 0) {
  const root = new THREE.Group();
  const palettes = [[0xd9dde0, 0x2e6697], [0xe3e4e0, 0x9b3d3d], [0xc9d3d9, 0x2f7d65], [0xe2ddd2, 0x8a6a2f]];
  const [bodyCol, stripeCol] = palettes[idx % palettes.length];
  const body = std(bodyCol, 0.38, 0.4), stripe = std(stripeCol, 0.38, 0.32);
  const dark = std(0x1b2024, 0.62, 0.4), silver = std(0xb8c1c6, 0.3, 0.65);
  const glass = glassMat();
  // frame and rounded body shell
  addBox(root, 3.0, 0.4, 16.5, dark, 0, 1.0, 0);
  const shell = sideProfileMesh([
    [-8.15, 1.2], [-8.15, 3.85], [-7.85, 4.4], [-7.2, 4.55], [7.2, 4.55],
    [7.85, 4.4], [8.15, 3.85], [8.15, 1.2], [7.4, 1.08], [-7.4, 1.08]
  ], 3.0, body, 0.06);
  root.add(shell);
  addBox(root, 3.04, 0.5, 15.9, stripe, 0, 1.95, 0, 0, 0, 0, false);
  addBox(root, 3.06, 0.08, 15.95, silver, 0, 2.22, 0);
  // window band with pillars and doors
  for (const sx of [-1, 1]) {
    addBox(root, 0.035, 0.92, 12.8, glass, sx * 1.515, 3.42, 0, 0, 0, 0, false);
    for (let i = 0; i < 8; i++) addBox(root, 0.07, 1.02, 0.12, body, sx * 1.53, 3.42, -6.45 + i * 1.84);
    addBox(root, 0.075, 1.5, 1.55, stripe, sx * 1.535, 2.95, -7.0, 0, 0, 0, false);
    addBox(root, 0.08, 0.8, 1.15, glass, sx * 1.55, 3.55, -7.0, 0, 0, 0, false);
    addBox(root, 0.09, 0.12, 16.0, silver, sx * 1.54, 1.58, 0);
    addBox(root, 0.08, 0.1, 15.7, dark, sx * 1.52, 4.5, 0);
  }
  // end doors, diaphragms, marker lights
  for (const sz of [-1, 1]) {
    addBox(root, 2.45, 1.55, 0.08, std(0x30383d, 0.55, 0.25), 0, 2.65, sz * 8.15, 0, 0, 0, false);
    addBox(root, 2.5, 0.8, 0.07, glass, 0, 3.45, sz * 8.18, 0, 0, 0, false);
    addBox(root, 1.8, 0.1, 0.1, new THREE.MeshBasicMaterial({ color: 0xff5a4a }), 0, 2.1, sz * 8.2, 0, 0, 0, false);
  }
  // roof ribs and vents
  for (let i = -6; i <= 6; i += 2) addBox(root, 2.9, 0.035, 0.12, silver, 0, 4.56, i * 1.05);
  addBox(root, 1.4, 0.16, 1.2, dark, 0, 4.64, 0);
  // bogies
  const wheels = [];
  for (const bz of [-5.3, 5.3]) {
    addBox(root, 2.65, 0.38, 3.1, dark, 0, 0.72, bz);
    addBox(root, 2.3, 0.16, 2.5, dark, 0, 0.55, bz);
    for (const sx of [-1, 1]) for (const dz of [-0.9, 0.9]) wheels.push(makeWheel(root, sx * 1.22, 0.58, bz + dz, 0.58, 0.24));
  }
  batchGroupMeshes(root);
  root.userData.spec = { name: `Вагон №${idx + 1}`, w: 3.1, l: 16.6, h: 4.7, type: 'wagon' };
  root.userData.wheels = wheels;
  return root;
}
