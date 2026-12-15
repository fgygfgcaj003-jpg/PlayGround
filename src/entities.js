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
  sedan: { name: 'Dinka Marbelle', shape: 'sedan', w: 2.05, l: 4.6, h: 1.45, color: 0x8d98a2, maxSpeed: 36, accel: 13, mass: 1.0, wheelR: 0.37 },
  taxi: { name: 'Такси Liberty', shape: 'sedan', w: 2.05, l: 4.6, h: 1.5, color: 0xf0b51d, maxSpeed: 35, accel: 12.5, mass: 1.0, wheelR: 0.37 },
  sports: { name: 'Banshee GT', shape: 'sports', w: 2.12, l: 4.45, h: 1.24, color: 0xb3212a, maxSpeed: 46, accel: 18, mass: 0.9, wheelR: 0.37 },
  van: { name: 'Speedo', shape: 'van', w: 2.25, l: 5.3, h: 2.15, color: 0xdde1e2, maxSpeed: 30, accel: 10, mass: 1.5, wheelR: 0.43 },
  police: { name: 'LCPD Cruiser', shape: 'sedan', w: 2.1, l: 4.7, h: 1.48, color: 0xf2f4f6, maxSpeed: 40, accel: 15.5, mass: 1.15, wheelR: 0.38, lightbar: 'police', stripe: 0x1c4f8f },
  sheriff: { name: 'Sheriff Cruiser', shape: 'sedan', w: 2.1, l: 4.7, h: 1.48, color: 0x5c4a37, maxSpeed: 38, accel: 14.5, mass: 1.15, wheelR: 0.38, lightbar: 'police', stripe: 0xe0d6bb },
  swat: { name: 'СБР · Броневик', shape: 'van', w: 2.5, l: 6.3, h: 2.55, color: 0x263540, maxSpeed: 29, accel: 8.5, mass: 2.2, wheelR: 0.47, lightbar: 'police', stripe: 0x0f151b, armored: true },
  fbi: { name: 'ФБР · Tahoe', shape: 'suv', w: 2.2, l: 5.0, h: 1.8, color: 0x11151a, maxSpeed: 43, accel: 16, mass: 1.5, wheelR: 0.42, lightbar: 'police', stripe: 0xcfd5da },
  humvee: { name: 'Нацгвардия · Humvee', shape: 'suv', w: 2.35, l: 5.2, h: 1.95, color: 0x55613f, maxSpeed: 36, accel: 12.5, mass: 2.2, wheelR: 0.46, lightbar: 'police', stripe: 0x2f3624, armored: true },
  army: { name: 'Армейский танк', shape: 'tank', w: 3.2, l: 6.5, h: 2.5, color: 0x596642, maxSpeed: 18, accel: 6, mass: 4.5, wheelR: 0.52 },
  bus: { name: 'Городской автобус', shape: 'bus', w: 2.75, l: 10.8, h: 3.1, color: 0xe8ecee, maxSpeed: 24, accel: 7, mass: 3.2, wheelR: 0.52 }
};

// One-draw-call wheel: tyre tread + alloy rim are painted into a single texture and
// mapped onto one cylinder (tread on the side band, rim face on both caps).
const wheelTexture = () => G('wheelTex', () => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  // rubber base
  x.fillStyle = '#131619'; x.fillRect(0, 0, 128, 128);
  // tread strip (top 12 px, sampled by the cylindrical side wall)
  for (let i = 0; i < 32; i++) { x.fillStyle = i % 2 ? '#1b1f24' : '#080a0c'; x.fillRect(i * 4, 0, 2.2, 12); }
  x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(0, 10, 128, 2);
  // tyre sidewall ring
  const cx = 64, cy = 64;
  let g = x.createRadialGradient(cx, cy, 48, cx, cy, 63);
  g.addColorStop(0, '#1c2024'); g.addColorStop(0.45, '#15181b'); g.addColorStop(1, '#080a0c');
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 63, 0, Math.PI * 2); x.fill();
  // alloy rim disc
  g = x.createRadialGradient(cx - 10, cy - 12, 4, cx, cy, 51);
  g.addColorStop(0, '#eef2f5'); g.addColorStop(0.45, '#bcc5cc'); g.addColorStop(0.82, '#87919a'); g.addColorStop(1, '#59636c');
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 49, 0, Math.PI * 2); x.fill();
  // rim lip
  x.strokeStyle = '#e3e8ec'; x.lineWidth = 2.4; x.beginPath(); x.arc(cx, cy, 46.5, 0, Math.PI * 2); x.stroke();
  // five dark spoke windows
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
  // brake disc hint behind spokes + hub + bolts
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
  g = new THREE.CylinderGeometry(r, r, width, 18, 1, false);
  g.rotateZ(Math.PI / 2);
  const pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    if (Math.abs(nor.getX(i)) > 0.6) {
      // cap -> circular rim face
      uv.setXY(i, 0.5 + (pos.getZ(i) / (2 * r)) * 0.98, 0.5 + (pos.getY(i) / (2 * r)) * 0.98);
    } else {
      // cylindrical side -> tread strip at the top of the texture
      uv.setXY(i, uv.getX(i), 0.008 + uv.getY(i) * 0.085);
    }
  }
  g.computeBoundingSphere();
  wheelGeoCache.set(key, g);
  return g;
}
function makeWheel(parent, x, y, z, r, width = 0.24) {
  const pivot = new THREE.Group(); pivot.position.set(x, y, z); pivot.rotation.order = 'YXZ'; parent.add(pivot);
  const tire = new THREE.Mesh(makeWheelGeometry(r, width), wheelMat());
  tire.castShadow = true; tire.receiveShadow = true; pivot.add(tire);
  return { pivot, tire, radius: r };
}

export function createVehicleMesh(type, opts = {}) {
  const spec = VEHICLE_SPECS[type] || VEHICLE_SPECS.sedan;
  const color = opts.color ?? spec.color;
  const { shape, w, l, h } = spec;
  const root = new THREE.Group();
  const paint = std(color, shape === 'sports' ? 0.26 : 0.36, 0.42);
  const trim = darkMat();
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfff6dd, emissive: 0xfff0c0, emissiveIntensity: 1.1, roughness: 0.25 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xc91c27, emissive: 0xff1d2c, emissiveIntensity: 0.9, roughness: 0.3 });
  const wheels = [], frontWheels = [];
  let lightbar = null;

  if (shape === 'tank') {
    // hull & tracks
    addBox(root, w * 0.72, 0.8, l * 0.94, paint, 0, 1.12, 0);
    addBox(root, w * 0.8, 0.28, l * 0.86, std(0x445033, 0.8, 0.2), 0, 1.62, 0);
    addBox(root, w * 0.9, 0.12, l * 0.92, paint, 0, 0.62, 0); // side skirts
    for (const side of [-1, 1]) {
      addBox(root, 0.72, 0.62, l * 0.98, std(0x1b1f1b, 0.92, 0.15), side * w * 0.37, 0.42, 0);
      addBox(root, 0.78, 0.14, l * 0.86, paint, side * w * 0.37, 0.78, 0);
      for (let i = 0; i < 6; i++) addCyl(root, 0.28, 0.28, 0.78, std(0x343a32, 0.7, 0.4), side * w * 0.37, 0.38, -l * 0.36 + i * l * 0.145, 0, 0, Math.PI / 2, 12);
    }
    const turret = new THREE.Group(); turret.position.set(0, 1.98, -0.25); root.add(turret);
    addCyl(turret, 0.98, 1.1, 0.5, paint, 0, 0.25, 0, 0, 0, 0, 18);
    addCyl(turret, 0.72, 0.86, 0.28, std(0x4c5938, 0.8, 0.2), 0, 0.6, 0.12, 0, 0, 0, 16);
    addCyl(turret, 0.12, 0.16, 4.3, std(0x3e4932, 0.7, 0.35), 0, 0.32, -2.85, Math.PI / 2, 0, 0, 12);
    addCyl(turret, 0.2, 0.2, 0.45, std(0x39422e, 0.7, 0.35), 0, 0.32, -4.95, Math.PI / 2, 0, 0, 12);
    addBox(turret, 0.5, 0.22, 0.5, darkMat(), 0.52, 0.86, 0.2);
    addCyl(turret, 0.03, 0.03, 2.4, darkMat(), -0.55, 1.4, 0.45, 0, 0, 0, 6);
    addBox(root, 0.85, 0.1, 0.15, headMat, -0.75, 1.34, -l / 2 - 0.04, 0, 0, 0, false);
    addBox(root, 0.85, 0.1, 0.15, headMat, 0.75, 1.34, -l / 2 - 0.04, 0, 0, 0, false);
    batchGroupMeshes(root); batchGroupMeshes(turret);
    root.userData.turret = turret;
    root.userData.wheels = wheels; root.userData.frontWheels = frontWheels; root.userData.spec = spec; root.userData.lightbar = null;
    return root;
  }

  let bodyTop = 1.0;
  if (shape === 'bus') {
    const r = spec.wheelR;
    // chassis + body
    addBox(root, w, 0.34, l, trim, 0, 0.55, 0);
    addBox(root, w, 2.5, l, paint, 0, 1.75, 0, 0, 0, 0, true);
    addBox(root, w + 0.02, 0.22, l * 0.98, std(0x2b6ea0, 0.5, 0.25), 0, 0.78, 0); // blue skirt stripe
    addBox(root, w - 0.08, 0.16, l - 0.3, std(0xe8ecee, 0.6), 0, 3.08, 0); // roof
    addBox(root, w * 0.8, 0.3, l * 0.35, std(0x8f979d, 0.55, 0.25), 0, 3.28, -l * 0.1); // roof AC
    // side window band and doors
    for (const side of [-1, 1]) {
      addBox(root, 0.06, 0.95, l * 0.82, glassMat(), side * (w / 2 + 0.012), 2.2, -l * 0.02, 0, 0, 0, false);
      for (let i = 0; i < 8; i++) addBox(root, 0.075, 1.03, 0.11, paint, side * (w / 2 + 0.025), 2.2, -l * 0.39 + i * l * 0.115);
      addBox(root, 0.08, 1.9, 1.05, glassMat(), side * (w / 2 + 0.03), 1.9, l * 0.36, 0, 0, 0, false); // door glass
      addBox(root, 0.09, 0.08, 1.08, trim, side * (w / 2 + 0.035), 2.87, l * 0.36);
      addBox(root, 0.09, 0.1, 1.08, trim, side * (w / 2 + 0.035), 0.93, l * 0.36);
    }
    // windshield, destination board, bumper, lights
    addBox(root, w * 0.9, 1.35, 0.08, glassMat(), 0, 2.05, -l / 2 - 0.025, 0, 0, 0, false);
    addBox(root, w * 0.86, 0.34, 0.1, std(0x0b0e11, 0.5), 0, 2.92, -l / 2 - 0.03);
    addBox(root, w * 0.55, 0.15, 0.04, new THREE.MeshBasicMaterial({ color: 0xffc23a }), 0, 2.93, -l / 2 - 0.09, 0, 0, 0, false);
    addBox(root, w * 0.98, 0.3, 0.3, trim, 0, 0.58, -l / 2 - 0.1);
    addBox(root, w * 0.98, 0.3, 0.3, trim, 0, 0.58, l / 2 + 0.1);
    for (const side of [-1, 1]) {
      addBox(root, 0.42, 0.24, 0.06, headMat, side * w * 0.35, 0.96, -l / 2 - 0.04, 0, 0, 0, false);
      addBox(root, 0.42, 0.28, 0.06, tailMat, side * w * 0.35, 1.0, l / 2 + 0.045, 0, 0, 0, false);
    }
    // big wheels
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const wh = makeWheel(root, sx * (w / 2 - 0.09), r, sz * l * 0.31, r, 0.34); wheels.push(wh); if (sz < 0) frontWheels.push(wh);
    }
    addBox(root, 0.5, 0.35, 0.04, std(0xd8d8d0, 0.6), 0, 0.85, -l / 2 - 0.27);
    addBox(root, 0.5, 0.35, 0.04, std(0xd8d8d0, 0.6), 0, 0.72, l / 2 + 0.28);
  } else {
    // cars / SUVs / vans share a flexible body generator
    const isVan = shape === 'van', isSuv = shape === 'suv', isSports = shape === 'sports';
    const r = spec.wheelR;
    const bodyH = isVan ? 0.95 : isSuv ? 0.78 : isSports ? 0.55 : 0.62;
    const bodyY = isVan ? 0.98 : isSuv ? 0.84 : 0.72;
    // lower body
    addBox(root, w, bodyH, l, paint, 0, bodyY, 0);
    // rocker / bumpers
    addBox(root, w * 0.96, 0.22, l * 0.99, trim, 0, 0.5, 0);
    addBox(root, w * 0.96, 0.24, 0.28, trim, 0, 0.56, -l / 2 - 0.06);
    addBox(root, w * 0.96, 0.24, 0.28, trim, 0, 0.56, l / 2 + 0.06);
    // hood & trunk surfaces (sedan / sports)
    if (!isVan) {
      addBox(root, w * 0.94, 0.1, l * (isSuv ? 0.24 : 0.27), paint, 0, bodyY + bodyH / 2 + 0.02, -l * (isSuv ? 0.34 : 0.33));
      addBox(root, w * 0.94, 0.09, l * (isSuv ? 0.12 : 0.2), paint, 0, bodyY + bodyH / 2 + 0.02, l * (isSuv ? 0.4 : 0.35));
      // hood crease lines + sports stripe
      if (isSports) {
        addBox(root, 0.28, 0.02, l * 0.27, std(0xf0ede4, 0.4, 0.3), 0, bodyY + bodyH / 2 + 0.08, -l * 0.33);
        addBox(root, 0.28, 0.02, l * 0.19, std(0xf0ede4, 0.4, 0.3), 0, bodyY + bodyH / 2 + 0.065, l * 0.35);
        addBox(root, w * 0.96, 0.06, 0.36, trim, 0, bodyY + 0.1, l / 2 + 0.02); // spoiler
        for (const sx of [-1, 1]) addBox(root, 0.08, 0.2, 0.3, trim, sx * w * 0.32, bodyY + 0.2, l / 2 - 0.05);
      }
      // cabin glass
      const cabLen = isSuv ? l * 0.42 : l * 0.46, cabH = isSuv ? 0.58 : isSports ? 0.42 : 0.5;
      const cabY = bodyY + bodyH / 2 + cabH / 2 - 0.02, cabZ = l * (isSuv ? 0.06 : 0.02);
      addBox(root, w * 0.86, cabH, cabLen, glassMat(), 0, cabY, cabZ, 0, 0, 0, false);
      // roof
      addBox(root, w * 0.81, 0.09, cabLen * (isSuv ? 0.92 : 0.8), paint, 0, cabY + cabH / 2 + 0.035, cabZ + l * 0.01);
      // pillars
      for (const sx of [-1, 1]) {
        for (const pz of [-0.45, 0.02, 0.45]) addBox(root, 0.075, cabH, 0.085, paint, sx * w * 0.43, cabY, cabZ + cabLen * pz, 0.12 * Math.sign(pz), 0, 0);
        addBox(root, 0.045, cabH * 0.92, 0.03, darkMat(), sx * (w * 0.43 + 0.05), cabY, cabZ, 0, 0, 0, false);
      }
      // windshield / rear glass tint overlays
      addBox(root, w * 0.78, cabH * 0.8, 0.04, glassMat(), 0, cabY, cabZ - cabLen / 2 - 0.01, -0.25, 0, 0, false);
      addBox(root, w * 0.78, cabH * 0.75, 0.04, glassMat(), 0, cabY, cabZ + cabLen / 2 + 0.01, 0.3, 0, 0, false);
      // door handles
      for (const sx of [-1, 1]) for (const dz of [-0.06, 0.32]) addBox(root, 0.035, 0.035, 0.16, chromeMat(), sx * (w / 2 + 0.02), bodyY + 0.12, l * dz, 0, 0, 0, false);
    } else {
      // van: tall cargo box + short sloped nose
      addBox(root, w, 1.5, l * 0.78, paint, 0, 1.82, l * 0.09);
      addBox(root, w * 0.93, 0.2, l * 0.2, paint, 0, 1.2, -l * 0.37);
      addBox(root, w * 0.9, 0.68, 0.06, glassMat(), 0, 1.62, -l * 0.48 + 0.01, -0.25, 0, 0, false);
      addBox(root, w + 0.01, 0.72, l * 0.22, glassMat(), 0, 1.8, -l * 0.36, 0, 0, 0, false);
      addBox(root, w + 0.03, 0.86, l * 0.55, std(0x3f4a53, 0.8), 0, 1.95, l * 0.18, 0, 0, 0, false); // cargo panel contrast
      addBox(root, w + 0.04, 0.05, 0.05, darkMat(), 0, 2.02, l * 0.05);
      for (const sx of [-1, 1]) for (const pz of [-0.38, -0.08, 0.28]) addBox(root, 0.07, 1.55, 0.1, paint, sx * (w / 2 + 0.01), 1.82, l * pz * 0.9);
    }
    if (isSuv) {
      for (const sx of [-1, 1]) addBox(root, 0.06, 0.06, l * 0.42, chromeMat(), sx * w * 0.36, 1.63, l * 0.06);
    }
    // side mirrors
    const mirrorY = isVan ? 1.55 : bodyY + bodyH / 2 + 0.1;
    for (const sx of [-1, 1]) addBox(root, 0.17, 0.11, 0.2, paint, sx * (w / 2 + 0.08), mirrorY, isVan ? -l * 0.41 : -l * 0.17);
    // grille + headlights + tail lights
    addBox(root, w * 0.42, 0.2, 0.06, trim, 0, isVan ? 1.05 : bodyY + 0.02, -l / 2 - 0.03, 0, 0, 0, false);
    for (const sx of [-1, 1]) {
      addBox(root, w * 0.24, 0.15, 0.06, headMat, sx * w * 0.32, isVan ? 1.2 : bodyY + 0.07, -l / 2 - 0.04, 0, 0, 0, false);
      addBox(root, w * 0.24, 0.17, 0.06, tailMat, sx * w * 0.32, isVan ? 1.22 : bodyY + 0.1, l / 2 + 0.035, 0, 0, 0, false);
      addBox(root, 0.045, 0.055, l * 0.82, chromeMat(), sx * (w / 2 + 0.006), bodyY + bodyH * 0.32, 0, 0, 0, 0, false);
    }
    addBox(root, 0.52, 0.13, 0.035, std(0xe8e8e0, 0.6), 0, 0.55, -l / 2 - 0.215);
    addBox(root, 0.52, 0.13, 0.035, std(0xe8e8e0, 0.6), 0, 0.68, l / 2 + 0.2);
    // wheels
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const wh = makeWheel(root, sx * (w / 2 - 0.065), r, sz * l * 0.31, r, 0.25); wheels.push(wh); if (sz < 0) frontWheels.push(wh);
      addBox(root, 0.05, r * 1.2, r * 2.2, trim, sx * (w / 2 + 0.005), r * 1.2, sz * l * 0.31, 0, 0, 0, false);
    }
  }

  // paint stripe / livery
  if (spec.stripe !== undefined) {
    const stripeMat = new THREE.MeshStandardMaterial({ color: spec.stripe, roughness: 0.42, metalness: 0.3 });
    for (const sx of [-1, 1]) addBox(root, 0.035, 0.34, l * 0.74, stripeMat, sx * (w / 2 + 0.025), 0.88, 0, 0, 0, 0, false);
    if (spec.armored) {
      for (const sx of [-1, 1]) { addBox(root, 0.09, 0.6, l * 0.62, stripeMat, sx * (w / 2 + 0.045), 1.55, 0, 0, 0, 0, false); addBox(root, 0.07, 0.16, l * 0.2, trim, sx * (w / 2 + 0.055), 1.66, -l * 0.2, 0, 0, 0, false); }
      addBox(root, w * 0.92, 0.55, 0.35, stripeMat, 0, 0.7, -l / 2 - 0.17, -0.3, 0, 0); // ram plow
    }
  }
  const roofLocal = shape === 'bus' ? 3.36 : shape === 'van' ? 2.64 : shape === 'suv' ? 1.64 : shape === 'sports' ? 1.35 : 1.41;
  if (type === 'taxi') {
    addBox(root, 0.62, 0.17, 0.3, new THREE.MeshStandardMaterial({ color: 0xfbf3cc, emissive: 0xffd76a, emissiveIntensity: 0.7, roughness: 0.4 }), 0, roofLocal + 0.09, l * 0.02, 0, 0, 0, false);
    addBox(root, 0.63, 0.06, 0.31, trim, 0, roofLocal + 0.03, l * 0.02, 0, 0, 0, false);
  }
  if (spec.lightbar) {
    const lb = new THREE.Group(); lb.position.set(0, roofLocal + 0.1, shape === 'van' ? -l * 0.12 : -l * 0.02); root.add(lb);
    const red = new THREE.MeshStandardMaterial({ color: 0x48070b, emissive: 0xff1b2b, emissiveIntensity: 1.2, roughness: 0.3 });
    const blue = new THREE.MeshStandardMaterial({ color: 0x071c48, emissive: 0x2a6cff, emissiveIntensity: 1.2, roughness: 0.3 });
    addBox(lb, 0.56, 0.13, 0.32, red, -0.31, 0.08, 0, 0, 0, 0, false);
    addBox(lb, 0.56, 0.13, 0.32, blue, 0.31, 0.08, 0, 0, 0, 0, false);
    addBox(lb, 1.32, 0.055, 0.36, trim, 0, -0.02, 0, 0, 0, 0, false);
    lightbar = { red, blue };
  }

  batchGroupMeshes(root);
  root.userData.spec = spec; root.userData.wheels = wheels; root.userData.frontWheels = frontWheels; root.userData.lightbar = lightbar;
  root.userData.headMat = headMat; root.userData.tailMat = tailMat;
  return root;
}

// ============================================================================
// PLANE
// ============================================================================
export function createPlaneMesh(livery = 0xf0f2f1) {
  const root = new THREE.Group();
  const paint = std(livery, 0.32, 0.38);
  const accent = std(0x1b5d91, 0.35, 0.35);
  const dark = std(0x2c3338, 0.5, 0.5);
  const bodyY = 2.0;
  // fuselage (cyl along Z)
  addCyl(root, 0.78, 0.78, 9.6, paint, 0, bodyY, 0, Math.PI / 2, 0, 0, 22);
  addSphere(root, 0.78, paint, 0, bodyY, -4.8, 1, 1, 1.7, 20); // nose fairing
  addCyl(root, 0.78, 0.32, 3.2, paint, 0, bodyY + 0.1, 6.2, Math.PI / 2, 0, 0, 20); // tapered tail
  addCyl(root, 0.8, 0.8, 0.55, accent, 0, bodyY, -2.2, Math.PI / 2, 0, 0, 22);
  addCyl(root, 0.8, 0.8, 0.45, accent, 0, bodyY, 1.4, Math.PI / 2, 0, 0, 22);
  // cockpit windows
  addBox(root, 1.05, 0.42, 1.1, glassMat(), 0, bodyY + 0.45, -4.15, 0.22, 0, 0, false);
  for (const sx of [-1, 1]) for (let i = 0; i < 9; i++) addBox(root, 0.04, 0.18, 0.34, glassMat(), sx * 0.72, bodyY + 0.18, -3.2 + i * 0.78, 0, 0, 0, false);
  // wings
  const wing = addBox(root, 13.4, 0.16, 2.5, paint, 0, bodyY - 0.15, 0.4);
  wing.geometry.translate(0, 0, 0);
  addBox(root, 13.3, 0.035, 0.28, accent, 0, bodyY - 0.055, -0.62, 0, 0, 0, false);
  for (const sx of [-1, 1]) {
    addBox(root, 0.9, 0.1, 2.0, accent, sx * 6.9, bodyY + 0.02, 0.4, 0, 0, sx * 0.58);
    // engines
    addCyl(root, 0.38, 0.33, 1.8, dark, sx * 3.4, bodyY - 0.55, 0.55, Math.PI / 2, 0, 0, 14);
    addCyl(root, 0.29, 0.29, 0.08, std(0x12181c, 0.4, 0.5), sx * 3.4, bodyY - 0.55, -0.38, Math.PI / 2, 0, 0, 14);
    addBox(root, 0.14, 0.6, 1.1, dark, sx * 5.0, bodyY + 0.42, 0.3, 0, 0, sx * 0.25); // winglets
  }
  // tail fin and stabilizer
  addBox(root, 0.18, 2.7, 1.9, paint, 0, bodyY + 1.55, 6.5, -0.32, 0, 0);
  addBox(root, 0.2, 0.75, 1.0, accent, 0, bodyY + 2.3, 6.85, -0.32, 0, 0, false);
  addBox(root, 4.9, 0.12, 1.15, paint, 0, bodyY + 0.45, 6.7);
  // landing gear
  const wheels = [];
  const makeGear = (x, z, len) => {
    addCyl(root, 0.06, 0.06, len, dark, x, len / 2 + 0.45, z, 0, 0, 0, 8);
    const wh = makeWheel(root, x, 0.42, z, 0.34, 0.2); wheels.push(wh); return wh;
  };
  makeGear(0, -4.0, 1.1); makeGear(-1.55, 0.5, 1.0); makeGear(1.55, 0.5, 1.0);
  // nav lights
  addSphere(root, 0.1, basic(0xff3b3b), -6.75, bodyY + 0.12, 0.4, 1, 1, 1, 6);
  addSphere(root, 0.1, basic(0x39ff78), 6.75, bodyY + 0.12, 0.4, 1, 1, 1, 6);
  addBox(root, 0.6, 0.14, 0.04, new THREE.MeshBasicMaterial({ color: 0xfff3c9 }), 0, 1.1, -5.1, 0, 0, 0, false);

  batchGroupMeshes(root);
  root.userData.spec = { name: 'Самолёт Shamal', w: 13.4, l: 11.8, h: 4.2, type: 'plane' };
  root.userData.wheels = wheels;
  return root;
}

// ============================================================================
// HELICOPTER
// ============================================================================
export function createHeliMesh(police = false) {
  const root = new THREE.Group();
  const paint = std(police ? 0x182430 : 0x33565f, 0.3, 0.45);
  const accent = std(police ? 0xe8edf0 : 0xe6c34a, 0.35, 0.35);
  // cabin
  addCapsule(root, 0.8, 1.45, paint, 0, 1.62, -0.35, 1.05, 0.95, 1.18, 18);
  addSphere(root, 0.67, glassMat(), 0, 1.64, -1.2, 1.0, 0.88, 1.05, 18);
  addBox(root, 1.25, 0.08, 0.12, paint, 0, 2.16, -1.05, 0, 0, 0);
  addBox(root, 1.05, 0.3, 1.2, accent, 0, 1.18, 0.25);
  // tail boom
  addCyl(root, 0.16, 0.26, 4.4, paint, 0, 1.72, 3.45, Math.PI / 2, 0, 0, 12);
  addBox(root, 0.12, 1.25, 0.95, paint, 0, 2.22, 5.35, -0.35, 0, 0);
  addBox(root, 0.1, 0.34, 0.6, accent, 0, 2.05, 5.5, -0.35, 0, 0, false);
  addBox(root, 2.1, 0.08, 0.55, paint, 0, 1.78, 4.7);
  // skids
  for (const sx of [-1, 1]) {
    addBox(root, 0.12, 0.1, 3.1, darkMat(), sx * 0.75, 0.28, 0.1);
    for (const sz of [-0.75, 0.75]) addBox(root, 0.08, 0.46, 0.08, darkMat(), sx * 0.7, 0.54, sz);
    addCyl(root, 0.1, 0.1, 0.1, darkMat(), sx * 0.75, 0.28, -1.45, Math.PI / 2, 0, 0, 8);
  }
  // mast & main rotor
  addCyl(root, 0.12, 0.16, 0.55, darkMat(), 0, 2.55, -0.2, 0, 0, 0, 10);
  const rotor = new THREE.Group(); rotor.position.set(0, 2.88, -0.2); root.add(rotor);
  addBox(rotor, 10.4, 0.045, 0.28, darkMat(), 0, 0, 0);
  addBox(rotor, 10.4, 0.045, 0.28, darkMat(), 0, 0, 0, 0, Math.PI / 2, 0);
  addBox(rotor, 10.45, 0.05, 0.1, chromeMat(), 0, 0.015, 0, 0, 0, 0, false);
  // tail rotor
  const tailRotor = new THREE.Group(); tailRotor.position.set(0.27, 2.0, 5.1); root.add(tailRotor);
  addBox(tailRotor, 0.05, 1.5, 0.16, darkMat(), 0, 0, 0);
  addBox(tailRotor, 0.07, 0.16, 1.5, darkMat(), 0, 0, 0);
  // lights / searchlight
  addSphere(root, 0.1, basic(0xff3b3b), -0.72, 1.38, 0.15, 1, 1, 1, 6);
  addSphere(root, 0.1, basic(0x3cff7a), 0.72, 1.38, 0.15, 1, 1, 1, 6);
  const lamp = addCyl(root, 0.17, 0.2, 0.28, new THREE.MeshBasicMaterial({ color: 0xfff5cf }), 0, 1.28, -1.35, Math.PI / 2, 0, 0, 10, false);
  let lightbar = null;
  if (police) {
    const red = new THREE.MeshStandardMaterial({ color: 0x45060a, emissive: 0xff1b2b, emissiveIntensity: 1.3, roughness: 0.3 });
    const blue = new THREE.MeshStandardMaterial({ color: 0x061a44, emissive: 0x2a6cff, emissiveIntensity: 1.3, roughness: 0.3 });
    addBox(root, 0.5, 0.12, 0.3, red, -0.27, 2.32, -0.25, 0, 0, 0, false);
    addBox(root, 0.5, 0.12, 0.3, blue, 0.27, 2.32, -0.25, 0, 0, 0, false);
    lightbar = { red, blue };
  }
  batchGroupMeshes(root); batchGroupMeshes(rotor); batchGroupMeshes(tailRotor);
  root.userData.spec = { name: police ? 'Полицейский Maverick' : 'Вертолёт Maverick', w: 2.0, l: 8.0, h: 3.3, type: 'heli' };
  root.userData.rotor = rotor; root.userData.tailRotor = tailRotor; root.userData.lightbar = lightbar;
  return root;
}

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
export function createTrainLocoMesh() {
  const root = new THREE.Group();
  const red = std(0xb33a2c, 0.4, 0.35), dark = std(0x20262b, 0.6, 0.4), yellow = std(0xf0b429, 0.45, 0.25), silver = std(0xc5ccd0, 0.35, 0.55);
  addBox(root, 3.1, 0.55, 16.4, dark, 0, 1.05, 0);
  addBox(root, 2.85, 0.25, 16.2, yellow, 0, 1.38, 0);
  // long hood
  addBox(root, 2.55, 2.25, 8.6, red, 0, 2.6, -2.6);
  addBox(root, 2.35, 0.18, 8.2, dark, 0, 3.78, -2.6);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 5; i++) addBox(root, 0.05, 0.65, 1.0, dark, sx * 1.295, 2.7, -5.7 + i * 1.45, 0, 0, 0, false);
    addBox(root, 0.06, 0.28, 7.6, yellow, sx * 1.3, 1.82, -2.6, 0, 0, 0, false);
    addBox(root, 0.12, 0.12, 7.9, silver, sx * 1.36, 3.25, -2.6);
    addBox(root, 0.1, 0.1, 0.7, silver, sx * 1.36, 3.25, -6.55);
  }
  // cab
  addBox(root, 2.95, 2.95, 4.9, red, 0, 2.95, 4.35);
  addBox(root, 3.05, 0.22, 5.05, dark, 0, 4.52, 4.35);
  addBox(root, 2.55, 1.02, 0.08, glassMat(), 0, 3.62, 1.87, 0, 0, 0, false);
  for (const sx of [-1, 1]) {
    addBox(root, 0.07, 0.95, 1.8, glassMat(), sx * 1.485, 3.62, 3.15, 0, 0, 0, false);
    addBox(root, 0.08, 0.95, 1.8, glassMat(), sx * 1.485, 3.62, 5.55, 0, 0, 0, false);
    addBox(root, 0.09, 0.12, 4.7, silver, sx * 1.52, 2.25, 4.35);
  }
  addBox(root, 2.0, 0.9, 0.07, glassMat(), 0, 3.55, 6.82, 0, 0, 0, false);
  // headlight, number board, horn
  addBox(root, 0.44, 0.3, 0.08, new THREE.MeshBasicMaterial({ color: 0xfff1c4 }), 0, 3.88, 1.84, 0, 0, 0, false);
  addBox(root, 1.7, 0.2, 0.08, dark, 0, 4.3, 1.84);
  addBox(root, 1.25, 0.12, 0.1, new THREE.MeshBasicMaterial({ color: 0xffc23a }), 0, 4.3, 1.8, 0, 0, 0, false);
  for (const sx of [-1, 1]) addBox(root, 0.42, 0.26, 0.08, new THREE.MeshBasicMaterial({ color: 0xfff1c4 }), sx * 0.92, 2.2, -6.94, 0, 0, 0, false);
  // cowcatcher/front plow
  addBox(root, 2.95, 0.55, 0.5, yellow, 0, 0.9, -8.25, 0.35, 0, 0);
  addCyl(root, 0.08, 0.08, 0.8, silver, 0.6, 4.95, 3.7, 0, 0, 0, 8);
  // bogies
  const wheels = [];
  for (const bz of [-5.1, 4.3]) {
    addBox(root, 2.7, 0.42, 3.3, dark, 0, 0.72, bz);
    for (const sx of [-1, 1]) for (const dz of [-0.95, 0.95]) {
      const wh = makeWheel(root, sx * 1.25, 0.62, bz + dz, 0.62, 0.24); wheels.push(wh);
    }
  }
  batchGroupMeshes(root);
  root.userData.spec = { name: 'Локомотив LS-7', w: 3.2, l: 17, h: 4.8, type: 'train' };
  root.userData.wheels = wheels;
  return root;
}

export function createTrainWagonMesh(idx = 0) {
  const root = new THREE.Group();
  const palettes = [[0xd9dde0, 0x2e6697], [0xd9dde0, 0x9b3d3d], [0xc9d3d9, 0x2f7d65], [0xe2ddd2, 0x8a6a2f]];
  const [bodyCol, stripeCol] = palettes[idx % palettes.length];
  const body = std(bodyCol, 0.42, 0.35), stripe = std(stripeCol, 0.4, 0.3), dark = std(0x20262b, 0.6, 0.4), silver = std(0xb8c1c6, 0.3, 0.65);
  addBox(root, 3.0, 0.5, 16.6, dark, 0, 1.02, 0);
  addBox(root, 3.0, 3.2, 16.0, body, 0, 2.92, 0);
  addBox(root, 3.04, 0.52, 15.9, stripe, 0, 1.92, 0, 0, 0, 0, false);
  addBox(root, 3.08, 0.16, 16.2, dark, 0, 4.56, 0);
  for (const sx of [-1, 1]) {
    addBox(root, 0.07, 0.95, 12.9, glassMat(), sx * 1.515, 3.45, 0, 0, 0, 0, false);
    for (let i = 0; i < 8; i++) addBox(root, 0.08, 1.04, 0.14, body, sx * 1.53, 3.45, -6.45 + i * 1.84);
    addBox(root, 0.09, 1.3, 1.6, stripe, sx * 1.53, 3.01, -7.25, 0, 0, 0, false); // doors
    addBox(root, 0.1, 0.12, 16.0, silver, sx * 1.54, 1.55, 0);
  }
  addBox(root, 2.5, 0.88, 0.08, glassMat(), 0, 3.4, -8.03, 0, 0, 0, false);
  addBox(root, 2.5, 0.88, 0.08, glassMat(), 0, 3.4, 8.03, 0, 0, 0, false);
  addBox(root, 2.4, 0.12, 0.1, new THREE.MeshBasicMaterial({ color: 0xff5a4a }), 0, 2.15, 8.06, 0, 0, 0, false);
  const wheels = [];
  for (const bz of [-5.3, 5.3]) {
    addBox(root, 2.65, 0.4, 3.1, dark, 0, 0.72, bz);
    for (const sx of [-1, 1]) for (const dz of [-0.9, 0.9]) wheels.push(makeWheel(root, sx * 1.22, 0.58, bz + dz, 0.58, 0.24));
  }
  batchGroupMeshes(root);
  root.userData.spec = { name: `Вагон №${idx + 1}`, w: 3.1, l: 16.6, h: 4.6, type: 'wagon' };
  root.userData.wheels = wheels;
  return root;
}
