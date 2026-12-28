import { THREE, M, lam, box, cyl, grp, netMat, hazardMat, rand, mergeStatic } from './core.js';

/* ================================================================ soldier / operator */
export function makeSoldier(o = {}) {
  const { camo = 0x4e563f, camoDark = 0x333a2b, vest = 0x383c30, helmetColor = 0x3f4634, operator = false, brendli = false, rifle = true } = o;
  const g = new THREE.Group();
  const mC = lam(camo), mD = lam(camoDark), mV = lam(vest), mS = lam(0xb08a6a), mH = lam(helmetColor);
  // torso
  const torso = grp(g, 0, 0, 0);
  box(torso, mC, 0, 1.2, 0, 0.5, 0.62, 0.3);
  box(torso, mV, 0, 1.26, 0, 0.56, 0.42, 0.37);
  box(torso, mD, 0, 0.9, 0, 0.54, 0.12, 0.34);
  // pouches
  for (const px of [-0.18, 0, 0.18]) box(torso, mD, px, 1.15, -0.2, 0.14, 0.2, 0.09);
  if (operator) {
    box(torso, mD, 0, 1.32, 0.24, 0.46, 0.5, 0.24);
    box(torso, mV, 0, 1.42, 0.38, 0.34, 0.2, 0.08);
    cyl(torso, mD, 0.2, 1.55, 0.26, 0.035, 0.035, 0.5, 5);
  }
  // head
  const head = grp(torso, 0, 1.75, 0);
  const hm = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), mS); hm.position.y = 0.0; head.add(hm);
  const helm = new THREE.Mesh(new THREE.SphereGeometry(0.205, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.62), mH); helm.position.y = 0.05; helm.scale.y = 0.92; head.add(helm);
  box(head, mH, 0, 0.02, 0.16, 0.3, 0.14, 0.08);
  if (operator) {
    box(head, M.metalDark, 0, 0.03, -0.15, 0.32, 0.13, 0.1);
    box(head, lam(0x5f7a4a, { emissive: 0x243018 }), 0, 0.03, -0.205, 0.25, 0.075, 0.02);
    box(head, M.metalDark, -0.17, 0.02, 0.0, 0.05, 0.13, 0.14); box(head, M.metalDark, 0.17, 0.02, 0.0, 0.05, 0.13, 0.14);
  }
  // legs (pivot at hip)
  const mkLeg = side => {
    const p = grp(g, side * 0.14, 0.88, 0);
    box(p, mC, 0, -0.22, 0, 0.21, 0.46, 0.24);
    box(p, mD, 0, -0.6, 0.01, 0.19, 0.38, 0.22);
    box(p, M.charred, 0, -0.82, -0.05, 0.22, 0.16, 0.34);
    return p;
  };
  const legL = mkLeg(-1), legR = mkLeg(1);
  // arms (pivot at shoulder)
  const mkArm = side => {
    const p = grp(g, side * 0.36, 1.44, 0);
    box(p, mC, 0, -0.2, 0, 0.17, 0.42, 0.2);
    box(p, mV, 0, -0.45, 0, 0.16, 0.1, 0.19);
    box(p, mD, 0, -0.68, -0.06, 0.14, 0.4, 0.16);
    box(p, mS, 0, -0.9, -0.06, 0.11, 0.12, 0.12);
    return p;
  };
  const armL = mkArm(-1), armR = mkArm(1);
  // shoulder patch (Russian tricolour) for operator / Russian defenders
  if (!brendli) {
    const cols = [0xe8e6dc, 0x35548f, 0xa8362c];
    cols.forEach((c, i) => box(armL, lam(c), -0.09, -0.12, 0, 0.02, 0.05, 0.11).position.set(-0.09, -0.14 + i * 0.055, -0.02));
  } else {
    // yellow-blue identification tape for BRENDLI
    box(armR, lam(0xd9c13b), 0, -0.05, 0, 0.19, 0.11, 0.22);
    box(armR, lam(0x3f6fa8), 0, -0.15, 0, 0.185, 0.045, 0.215);
    box(torso, lam(0xd9c13b), 0, 1.05, 0, 0.56, 0.06, 0.38);
  }
  let rifleG = null;
  if (rifle) {
    rifleG = grp(torso, 0.28, 1.22, -0.16);
    box(rifleG, M.metalDark, 0, 0, -0.35, 0.07, 0.14, 0.62);
    box(rifleG, M.woodDark, 0, -0.01, -0.74, 0.055, 0.07, 0.5);
    box(rifleG, M.metalDark, 0, 0.03, 0.12, 0.065, 0.17, 0.3);
    box(rifleG, M.metalDark, 0, -0.14, -0.2, 0.06, 0.2, 0.12).rotation.x = 0.25;
    box(rifleG, M.metalDark, 0, 0.1, -0.6, 0.04, 0.05, 0.1);
  }
  g.userData.parts = { torso, head, legL, legR, armL, armR, rifle: rifleG };
  legL.userData.dynamic = legR.userData.dynamic = armL.userData.dynamic = armR.userData.dynamic = true;
  if (rifleG) rifleG.userData.dynamic = true;
  mergeStatic(g);
  return g;
}

export function poseSoldier(s, phase = 0, walk = 0, aim = 0) {
  const p = s.userData.parts; if (!p) return;
  p.legL.rotation.x = Math.sin(phase) * walk; p.legR.rotation.x = -Math.sin(phase) * walk;
  p.armL.rotation.x = -Math.sin(phase) * walk * 0.45;
  p.armR.rotation.x = (aim ? -1.15 : Math.sin(phase) * walk * 0.45);
  if (aim) { p.armL.rotation.x = -0.95; p.armL.rotation.z = -0.32; p.armR.rotation.z = 0.12; }
  else { p.armL.rotation.z = 0; p.armR.rotation.z = 0; }
  if (p.rifle) { p.rifle.rotation.x = aim ? 0.1 : 0.55; p.rifle.position.set(aim ? 0.18 : 0.28, aim ? 1.32 : 1.16, aim ? -0.22 : -0.12); }
}

/* ================================================================ wrecks (burnt husks) */
function wheelRow(g, xs, zs, r, w, y) {
  for (const z of zs) for (const x of xs) {
    cyl(g, M.tire, x, y, z, r, r, w, 12, 0, 0, Math.PI / 2);
    cyl(g, M.rustDark, x + Math.sign(x) * 0.01, y, z, r * 0.45, r * 0.45, w + 0.02, 8, 0, 0, Math.PI / 2);
  }
}
export function makeWreckCar() {
  const g = new THREE.Group();
  box(g, M.charred, 0, 0.58, 0, 1.8, 0.55, 4.1); box(g, M.burnt, 0, 1.02, 0.25, 1.62, 0.5, 2.0);
  box(g, M.charred, 0, 1.3, 0.25, 1.5, 0.08, 1.85); box(g, M.burnt, 0, 0.86, -1.95, 1.6, 0.22, 0.7).rotation.x = -0.28;
  box(g, M.glass, 0, 1.05, -0.76, 1.46, 0.36, 0.04, -0.35, 0, 0);
  box(g, M.rust, 0.4, 0.62, 1.4, 0.9, 0.4, 1.1);
  wheelRow(g, [-0.92, 0.92], [-1.25, 1.3], 0.34, 0.22, 0.34);
  return g;
}
export function makeWreckTruck() {
  const g = new THREE.Group();
  box(g, M.charred, 0, 0.85, 0.6, 1.1, 0.28, 6.8); box(g, M.burnt, 0, 1.55, -2.35, 2.25, 1.85, 1.95);
  box(g, M.charred, 0, 2.2, -3.33, 2.05, 0.42, 0.05, -0.15, 0, 0); box(g, M.glass, 0.54, 2.2, -3.32, 0.85, 0.5, 0.05, -0.15, 0, 0); box(g, M.glass, -0.54, 2.2, -3.32, 0.85, 0.5, 0.05, -0.15, 0, 0);
  box(g, M.rust, 0, 2.0, 0.3, 0.6, 0.05, 5.2, 0.06, 0.04, 0.08);
  for (const x of [-1.02, 1.02]) { cyl(g, M.charred, x, 1.8, -1.5, 0.06, 0.06, 1.3, 5); }
  box(g, M.burnt, 0, 1.35, -2.5, 2.3, 0.25, 0.22);
  wheelRow(g, [-1.08, 1.08], [-2.1, 1.3, 2.55], 0.52, 0.36, 0.52);
  return g;
}
export function makeWreckBus() {
  const g = new THREE.Group();
  box(g, M.charred, 0, 1.25, 0, 2.5, 1.9, 9.2); box(g, M.burnt, 0, 2.2, 0.3, 2.35, 0.22, 8.4);
  box(g, M.glass, 0, 1.9, 2.21, 2.1, 0.66, 0.05); box(g, M.glass, 0, 1.9, -2.2, 2.1, 0.66, 0.05);
  box(g, M.rust, 1.26, 1.2, -1.2, 0.05, 0.9, 4.2);
  box(g, M.charred, 0, 2.55, 0.2, 1.1, 0.16, 1.6, 0.1, 0.1, 0.06);
  wheelRow(g, [-1.28, 1.28], [-3.0, 2.8], 0.5, 0.32, 0.5);
  g.rotation.z = 0.055;
  return g;
}
export function makeWreckAPC() {
  const g = new THREE.Group();
  box(g, M.charred, 0, 0.9, 0, 2.5, 0.95, 5.8); box(g, M.burnt, 0, 1.35, -2.6, 2.15, 0.42, 1.3, -0.5, 0, 0);
  box(g, M.rust, 0, 1.55, 0.4, 2.3, 0.4, 4.2);
  cyl(g, M.charred, 0, 1.95, -0.3, 0.36, 0.72, 0.62, 8);
  box(g, M.charred, 0, 2.2, -1.75, 0.11, 0.11, 2.5);
  box(g, M.mud, 0, 1.55, 2.9, 2.2, 1.2, 0.14);
  wheelRow(g, [-1.22, 1.22], [-2.1, -0.7, 0.7, 2.1], 0.5, 0.34, 0.5);
  return g;
}

/* ================================================================ helpers for armour */
function hatchPivot(parent, x, y, z, w, d, mat, axis = 'x', open = 1.85) {
  const p = grp(parent, x, y, z);
  if (axis === 'x') box(p, mat, 0, 0.04, -d / 2, w, 0.07, d);
  else box(p, mat, -w / 2, 0, 0, d, 0.07, w);
  return { pivot: p, axis, open };
}
function addNetPanel(parent, w, h, x, y, z, rx = 0, ry = 0, rz = 0) {
  const geo = new THREE.PlaneGeometry(w, h);
  const m = new THREE.Mesh(geo, netMat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); parent.add(m);
  return m;
}

/* ================================================================ BTR-82A style APC with anti-drone cage */
export function makeBTR() {
  const g = new THREE.Group();
  const paint = lam(0x5b6147), dark = lam(0x373d2d), light = lam(0x70755a);
  const paintMats = [paint, dark, light];
  // hull
  box(g, dark, 0, 0.95, 0, 2.2, 0.7, 6.0);
  box(g, paint, 0, 1.5, 0.05, 2.65, 0.85, 6.5);
  box(g, paint, 0, 1.45, -3.25, 2.35, 0.62, 1.0, -0.25, 0, 0);
  box(g, paint, 0, 1.95, -2.95, 2.3, 0.14, 1.5, -0.62, 0, 0);
  box(g, dark, 0, 1.2, 3.25, 2.2, 0.7, 0.5, 0.3, 0, 0);
  box(g, light, 0, 1.98, 2.3, 1.8, 0.08, 1.7);
  // side plates & handrails
  for (const s of [-1, 1]) {
    box(g, paint, s * 1.33, 1.25, 0, 0.1, 0.5, 6.2, 0, 0, s * -0.22);
    box(g, dark, s * 1.42, 0.85, 0, 0.12, 0.14, 6.4);
    box(g, dark, s * 0.9, 2.05, 1.4, 0.05, 0.05, 1.8);
  }
  // 8 wheels
  for (const s of [-1, 1]) for (const z of [-2.45, -0.85, 0.85, 2.45]) {
    cyl(g, M.tire, s * 1.36, 0.62, z, 0.62, 0.62, 0.42, 14, 0, 0, Math.PI / 2);
    cyl(g, dark, s * 1.59, 0.62, z, 0.27, 0.27, 0.05, 8, 0, 0, Math.PI / 2);
    cyl(g, M.metalDark, s * 1.6, 0.62, z, 0.12, 0.12, 0.06, 6, 0, 0, Math.PI / 2);
  }
  // turret
  const turret = grp(g, 0, 2.08, -0.35);
  cyl(turret, paint, 0, 0.2, 0, 0.52, 0.74, 0.42, 8);
  cyl(turret, dark, 0, 0.5, 0, 0.34, 0.52, 0.28, 8);
  box(turret, paint, 0, 0.42, -0.55, 0.62, 0.42, 0.75, -0.2, 0, 0);
  const gun = grp(turret, 0, 0.42, -0.75);
  cyl(gun, M.metalDark, 0, 0, -1.25, 0.055, 0.075, 2.5, 8, Math.PI / 2, 0, 0);
  cyl(gun, M.metalDark, 0, 0, -2.4, 0.085, 0.085, 0.4, 8, Math.PI / 2, 0, 0);
  box(turret, M.metalDark, 0.26, 0.76, -0.1, 0.2, 0.16, 0.24);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) cyl(turret, M.metalDark, s * (0.58 + i * 0.06), 0.48, -0.1 + i * 0.12, 0.05, 0.05, 0.32, 6, 0, 0, s * -0.6);
  // commander hatch + roof hatch
  const hatches = [];
  hatches.push(hatchPivot(turret, -0.18, 0.64, 0.3, 0.46, 0.46, light, 'x', 1.95));
  hatches.push(hatchPivot(g, 1.0, 2.06, 1.15, 0.56, 0.56, light, 'x', 1.9));
  // side dismount door (local +X)
  const doorPivot = grp(g, 1.35, 1.55, -0.75);
  box(doorPivot, dark, 0.02, 0, 0.46, 0.08, 1.28, 0.86);
  box(doorPivot, paint, 0.075, 0.38, 0.46, 0.03, 0.34, 0.6);
  box(doorPivot, M.glass, 0.085, 0.4, 0.46, 0.02, 0.18, 0.32);
  box(doorPivot, M.metalDark, 0.1, -0.1, 0.72, 0.05, 0.2, 0.06);

  // anti-drone cage ("мангал")
  const netGroup = grp(g, 0, 0, 0);
  const frame = M.metalDark;
  for (const x of [-1.62, 1.62]) for (const z of [-1.65, 2.55]) box(netGroup, frame, x, 2.72, z, 0.07, 1.5, 0.07);
  for (const z of [-1.65, 2.55]) box(netGroup, frame, 0, 3.45, z, 3.3, 0.07, 0.07);
  for (const x of [-1.62, 1.62]) box(netGroup, frame, x, 3.45, 0.45, 0.07, 0.07, 4.3);
  addNetPanel(netGroup, 3.25, 4.25, 0, 3.46, 0.45, -Math.PI / 2, 0, 0);
  addNetPanel(netGroup, 4.25, 1.36, -1.63, 2.78, 0.45, 0, Math.PI / 2, 0);
  addNetPanel(netGroup, 4.25, 1.36, 1.63, 2.78, 0.45, 0, Math.PI / 2, 0);
  addNetPanel(netGroup, 3.25, 1.36, 0, 2.78, 2.56, 0, 0, 0);
  addNetPanel(netGroup, 3.25, 1.3, 0, 2.75, -1.66, 0, 0, 0);
  // frame ribs on roof
  for (let z = -1.2; z <= 2.2; z += 0.85) box(netGroup, frame, 0, 3.44, z, 3.2, 0.05, 0.05);

  turret.userData.dynamic = true; doorPivot.userData.dynamic = true; netGroup.userData.dynamic = true;
  for (const h of hatches) h.pivot.userData.dynamic = true;
  mergeStatic(g);

  return {
    group: g, kind: 'btr', name: 'БТР-82А', crew: 3, crewMax: 3, troopCount: 5, turret, gun, netGroup, hatches, doorPivot,
    paintMats, paint, dark,
    netBox: { min: [-1.72, 2.02, -1.78], max: [1.72, 3.55, 2.68] },
    bodyBox: { min: [-1.45, 0.08, -3.85], max: [1.45, 2.85, 3.5] },
    center: new THREE.Vector3(0, 1.5, 0), blastR: 1.7, muzzle: new THREE.Vector3(0, 2.5, -3.9),
    doorWorld: new THREE.Vector3(1.8, 1.5, -0.3), hatchWorld: [new THREE.Vector3(-0.18, 2.75, 0.0), new THREE.Vector3(1.0, 2.1, 1.15)],
  };
}

/* ================================================================ Leopard 2 style MBT with cage / slat armour */
export function makeLeopard() {
  const g = new THREE.Group();
  const paint = lam(0x5d6249), dark = lam(0x3b4032), tan = lam(0x837b5f), light = lam(0x6e7358);
  const paintMats = [paint, dark, tan, light];
  // running gear
  box(g, M.metalDark, 0, 0.72, 0, 2.5, 0.6, 7.2);
  for (const s of [-1, 1]) {
    box(g, M.charred, s * 1.72, 0.3, 0, 0.58, 0.5, 7.8);
    for (let i = 0; i < 7; i++) {
      const z = -2.9 + i * 0.97;
      cyl(g, M.tire, s * 1.74, 0.48, z, 0.43, 0.43, 0.42, 12, 0, 0, Math.PI / 2);
      cyl(g, dark, s * 1.96, 0.48, z, 0.22, 0.22, 0.04, 8, 0, 0, Math.PI / 2);
    }
  }
  // hull
  box(g, paint, 0, 1.35, 0.15, 3.25, 0.85, 6.6);
  box(g, dark, 0, 1.0, -3.55, 3.05, 0.5, 1.2);
  box(g, paint, 0, 1.62, -3.25, 3.25, 0.16, 1.95, -0.62, 0, 0); // glacis
  box(g, tan, 0, 1.56, -3.72, 1.6, 0.2, 1.1, -0.62, 0, 0); // camo patch
  box(g, light, 0, 1.95, 2.6, 3.05, 0.24, 1.75); // engine deck
  box(g, dark, 0, 2.1, 3.05, 1.8, 0.1, 0.6);
  // side skirts + slat armour
  for (const s of [-1, 1]) {
    box(g, paint, s * 1.9, 1.28, 0.1, 0.12, 0.88, 6.9);
    box(g, tan, s * 1.94, 1.3, 0.8, 0.07, 0.72, 2.2);
    box(g, dark, s * 1.99, 1.0, 0.1, 0.08, 0.1, 6.9);
    for (let y = 1.1; y <= 1.85; y += 0.25) box(g, dark, s * 2.06, y, 0.1, 0.05, 0.07, 7.0);
    for (let z = -3.2; z <= 3.4; z += 1.1) box(g, dark, s * 2.06, 1.48, z, 0.06, 0.86, 0.07);
  }
  // rear plate + tow hooks + exhaust
  box(g, dark, 0, 1.25, 3.6, 3.0, 0.8, 0.25);
  for (const s of [-1, 1]) { box(g, M.rust, s * 1.2, 1.0, 3.78, 0.3, 0.3, 0.2); cyl(g, M.metalDark, s * 0.9, 2.15, 3.3, 0.13, 0.13, 0.7, 8, Math.PI / 2, 0, 0); }
  // turret
  const turret = grp(g, 0, 2.25, 0.25);
  box(turret, paint, 0, 0.38, 0.35, 2.75, 0.74, 3.1);
  box(turret, dark, 0, 0.4, 1.9, 2.45, 0.62, 1.0);
  // wedge cheeks
  box(turret, paint, -0.86, 0.4, -1.28, 1.02, 0.66, 1.5, 0, 0.24, 0);
  box(turret, paint, 0.86, 0.4, -1.28, 1.02, 0.66, 1.5, 0, -0.24, 0);
  box(turret, tan, -0.96, 0.42, -1.5, 0.55, 0.55, 0.85, 0, 0.24, 0);
  box(turret, light, 0.55, 0.72, -0.2, 1.3, 0.07, 1.6, 0, 0.08, 0);
  box(turret, dark, 0, 0.39, -1.92, 1.05, 0.6, 0.52);
  // gun
  const gun = grp(turret, 0, 0.4, -2.15);
  cyl(gun, M.metalDark, 0, 0, -2.65, 0.085, 0.105, 5.3, 10, Math.PI / 2, 0, 0);
  cyl(gun, dark, 0, 0, -1.3, 0.14, 0.14, 1.9, 10, Math.PI / 2, 0, 0);
  cyl(gun, M.metalDark, 0, 0, -5.1, 0.14, 0.12, 0.36, 10, Math.PI / 2, 0, 0);
  // commander cupola + hatches + optics + smoke
  const cup = grp(turret, 0.62, 0.76, 0.4);
  cyl(cup, paint, 0, 0.17, 0, 0.4, 0.44, 0.34, 10);
  box(cup, M.metalDark, 0.1, 0.42, -0.18, 0.24, 0.16, 0.3);
  box(turret, M.metalDark, -0.5, 0.82, -0.45, 0.36, 0.2, 0.4);
  cyl(turret, dark, -0.75, 0.86, 0.5, 0.13, 0.13, 0.14, 8);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) cyl(turret, M.metalDark, s * (1.05 + (i % 2) * 0.12), 0.58, -0.7 + i * 0.18, 0.055, 0.055, 0.36, 6, Math.PI / 2 - 0.5, 0, 0);
  for (const s of [-1, 1]) cyl(turret, M.metalDark, s * 1.05, 1.35, 1.6, 0.015, 0.025, 1.7, 5);
  // hatches (pivot at rear edge, lid extends -Z)
  const hatches = [];
  hatches.push(hatchPivot(cup, 0, 0.36, 0.12, 0.5, 0.5, light, 'x', 2.0));
  hatches.push(hatchPivot(turret, -0.62, 0.77, 0.55, 0.52, 0.52, light, 'x', 2.0));
  // driver hatch on glacis
  hatches.push(hatchPivot(g, 0, 1.98, -2.4, 0.48, 0.42, light, 'x', 2.0));

  // anti-drone cage around turret
  const netGroup = grp(g, 0, 0, 0);
  const frame = M.metalDark;
  for (const x of [-1.88, 1.88]) for (const z of [-1.72, 1.95]) box(netGroup, frame, x, 3.3, z, 0.075, 2.0, 0.075);
  for (const z of [-1.72, 1.95]) box(netGroup, frame, 0, 4.28, z, 3.84, 0.075, 0.075);
  for (const x of [-1.88, 1.88]) box(netGroup, frame, x, 4.28, 0.12, 0.075, 0.075, 3.75);
  for (let z = -1.3; z < 1.9; z += 0.8) box(netGroup, frame, 0, 4.27, z, 3.75, 0.055, 0.055);
  addNetPanel(netGroup, 3.72, 3.62, 0, 4.28, 0.12, -Math.PI / 2, 0, 0);
  addNetPanel(netGroup, 3.62, 1.86, -1.89, 3.3, 0.12, 0, Math.PI / 2, 0);
  addNetPanel(netGroup, 3.62, 1.86, 1.89, 3.3, 0.12, 0, Math.PI / 2, 0);
  addNetPanel(netGroup, 3.72, 1.84, 0, 3.3, 1.96, 0, 0, 0);
  addNetPanel(netGroup, 3.72, 1.5, 0, 3.5, -1.73, 0, 0, 0);

  turret.userData.dynamic = true; netGroup.userData.dynamic = true;
  for (const h of hatches) h.pivot.userData.dynamic = true;
  mergeStatic(g);

  return {
    group: g, kind: 'leopard', name: 'LEOPARD 2A6', crew: 4, crewMax: 4, turret, gun, netGroup, hatches,
    paintMats, paint, dark,
    netBox: { min: [-1.98, 2.75, -1.82], max: [1.98, 4.38, 2.05] },
    bodyBox: { min: [-1.85, 0.08, -3.95], max: [1.85, 2.95, 3.95] },
    center: new THREE.Vector3(0, 1.85, 0), blastR: 2.1, muzzle: new THREE.Vector3(0, 2.68, -7.1),
    hatchWorld: [new THREE.Vector3(0.62, 3.4, 0.65), new THREE.Vector3(-0.62, 3.05, 0.8), new THREE.Vector3(0, 2.0, -2.45)],
  };
}

/* ================================================================ fuel tanker (KamAZ / Ural style) */
export function makeTanker() {
  const g = new THREE.Group();
  const cab = lam(0x6c6a4d), cabDark = lam(0x4c4c39), tank = lam(0x888778), tankDark = lam(0x5f5f56);
  const paintMats = [cab, cabDark, tank, tankDark];
  const tankMat = new THREE.MeshLambertMaterial({ color: 0x8a897a });
  // chassis
  box(g, M.metalDark, 0, 0.82, 0.2, 1.1, 0.28, 8.0);
  box(g, M.metalDark, 0, 0.72, -3.65, 2.45, 0.32, 0.3);
  // cab
  box(g, cab, 0, 1.72, -2.9, 2.4, 1.95, 1.95);
  box(g, cabDark, 0, 2.68, -2.95, 2.2, 0.22, 1.7);
  box(g, M.glass, 0, 2.12, -3.885, 2.12, 0.66, 0.05, -0.08, 0, 0);
  box(g, M.metalDark, 0, 2.12, -3.9, 0.08, 0.7, 0.06);
  for (const s of [-1, 1]) {
    box(g, M.glass, s * 1.205, 2.1, -2.98, 0.04, 0.6, 0.86);
    box(g, M.metalDark, s * 1.24, 1.82, -2.86, 0.05, 0.5, 0.9);
    box(g, M.metalDark, s * 1.36, 2.42, -3.55, 0.16, 0.34, 0.1);
    box(g, M.yellow, s * 0.86, 1.12, -3.88, 0.34, 0.18, 0.06);
    box(g, M.metalDark, s * 1.1, 0.68, -2.6, 0.36, 0.1, 0.7);
  }
  box(g, M.metalDark, 0, 1.28, -3.9, 1.7, 0.42, 0.08);
  for (let i = 0; i < 4; i++) box(g, M.metal, -0.55 + i * 0.37, 1.28, -3.95, 0.08, 0.36, 0.05);
  // yellow-blue id patch on cab
  box(g, lam(0xd9c13b), -0.75, 1.72, -3.89, 0.4, 0.16, 0.04).rotation.z = 0;
  box(g, lam(0x3f6fa8), -0.25, 1.72, -3.89, 0.4, 0.16, 0.04);
  // fuel tank
  const tankMesh = cyl(g, tankMat, 0, 2.35, 1.05, 1.02, 1.02, 4.6, 16, Math.PI / 2, 0, 0);
  const capGeo = new THREE.SphereGeometry(1.02, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2);
  const capF = new THREE.Mesh(capGeo, tankMat); capF.position.set(0, 2.35, -1.25); capF.rotation.x = -Math.PI / 2; capF.scale.z = 0.35; g.add(capF);
  const capB = new THREE.Mesh(capGeo, tankMat); capB.position.set(0, 2.35, 3.35); capB.rotation.x = Math.PI / 2; capB.scale.z = 0.35; g.add(capB);
  for (const z of [-0.7, 0.8, 2.3]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(1.04, 0.045, 5, 20), tankDark); hoop.position.set(0, 2.35, z); g.add(hoop);
  }
  // hazard stripe band + walkway + hatches + ladder
  cyl(g, hazardMat, 0, 2.35, -0.15, 1.035, 1.035, 0.38, 16, Math.PI / 2, 0, 0);
  box(g, M.metalDark, 0, 3.38, 0.9, 0.62, 0.06, 3.4);
  for (const z of [-0.2, 1.0, 2.2]) cyl(g, M.metal, 0.3, 3.42, z, 0.2, 0.2, 0.12, 8);
  for (const y of [1.4, 1.9, 2.4, 2.9]) box(g, M.metalDark, 1.14, y, -0.35, 0.06, 0.05, 0.8);
  box(g, M.metalDark, 1.14, 2.25, -0.73, 0.06, 1.75, 0.06); box(g, M.metalDark, 1.14, 2.25, 0.03, 0.06, 1.75, 0.06);
  // fenders, exhaust, wheels
  cyl(g, M.rustDark, -1.0, 2.6, -1.75, 0.08, 0.09, 1.9, 7);
  wheelRow(g, [-1.1, 1.1], [-2.85, 1.55, 2.7], 0.54, 0.36, 0.54);
  for (const s of [-1, 1]) { box(g, M.charred, s * 1.1, 1.16, -2.85, 0.5, 0.12, 1.25); }
  mergeStatic(g);

  return {
    group: g, kind: 'tanker', name: 'ТОПЛИВОЗАПРАВЩИК', crew: 2, crewMax: 2, turret: null, netGroup: null, hatches: [], paintMats,
    tankMat, tankMesh,
    netBox: null,
    bodyBox: { min: [-1.35, 0.1, -4.05], max: [1.35, 3.65, 4.15] },
    center: new THREE.Vector3(0, 1.8, 0.2), blastR: 2.2,
  };
}

/* ================================================================ field ammo depot */
export function makeAmmoDepot() {
  const g = new THREE.Group();
  const olive = lam(0x4c533a), olive2 = lam(0x3d432f), tarp = lam(0x4f5a3f), wood = lam(0x7a6848);
  const crates = [];
  const crateStack = (x, z, nx, ny, nz, ry = 0) => {
    const s = grp(g, x, 0, z); s.rotation.y = ry;
    box(s, wood, 0, 0.08, 0, nx * 1.16, 0.16, nz * 0.86);
    for (let iy = 0; iy < ny; iy++) for (let ix = 0; ix < nx; ix++) for (let iz = 0; iz < nz; iz++) {
      if (iy === ny - 1 && ix % 2 && iz % 2) continue;
      const m = box(s, (ix + iz + iy) % 3 ? olive : olive2, (ix - (nx - 1) / 2) * 1.16, 0.48 + iy * 0.76, (iz - (nz - 1) / 2) * 0.84, 1.08, 0.72, 0.78);
      box(s, M.khaki, (ix - (nx - 1) / 2) * 1.16, 0.48 + iy * 0.76, (iz - (nz - 1) / 2) * 0.84 - 0.397, 0.56, 0.1, 0.02);
      crates.push(m);
    }
  };
  crateStack(-3.2, 0.4, 2, 2, 2, 0.06);
  crateStack(0.2, 0.2, 3, 3, 2, 0);
  crateStack(-1.4, 2.3, 2, 2, 1, 1.5);
  crateStack(3.4, -1.2, 2, 1, 2, 0.2);
  // tarp over one stack
  box(g, tarp, 0.2, 2.35, 0.2, 3.7, 0.1, 2.0, 0.08, 0, 0.03);
  // camo net on poles
  for (const [px, pz] of [[-4.6, -2.8], [4.6, -2.8], [-4.6, 3.4], [4.6, 3.4]]) cyl(g, M.metalDark, px, 1.75, pz, 0.055, 0.065, 3.5, 5);
  addNetPanel(g, 9.4, 6.4, 0, 3.5, 0.3, -Math.PI / 2, 0, 0);
  box(g, tarp, 0.5, 3.45, 0.2, 4.4, 0.05, 3.2, 0, 0.2, 0.04);
  // ammo truck (canvas-covered) beside the stacks
  const tr = grp(g, -5.3, 0, -2.6); tr.rotation.y = 0.18;
  box(tr, olive2, 0, 0.85, 0, 1.05, 0.26, 5.6);
  box(tr, olive, 0, 1.55, 2.0, 2.2, 1.85, 1.6);
  box(tr, M.glass, 0, 2.15, 2.81, 1.9, 0.52, 0.05);
  box(tr, tarp, 0, 2.05, -0.9, 2.25, 1.45, 3.9);
  box(tr, olive2, 0, 1.4, -0.9, 2.28, 0.5, 3.95);
  wheelRow(tr, [-1.02, 1.02], [1.95, -1.5], 0.5, 0.34, 0.5);
  // fuel drums + loose shells
  for (const [dx, dz] of [[4.6, 1.7], [5.3, 1.9], [4.8, 2.5]]) cyl(g, dz > 2 ? M.rustDark : olive, dx, 0.5, dz, 0.3, 0.3, 0.86, 10);
  for (let i = 0; i < 4; i++) box(g, M.khaki, 1.0 + i * 0.55, 0.14, -2.0, 0.75, 0.28, 0.4, 0, i * 0.2, 0);
  // sandbag ring on two sides
  for (const s of [-1, 1]) box(g, M.tan, s * 5.2, 0.3, 0.3, 0.5, 0.6, 3.0);
  mergeStatic(g);

  return {
    group: g, kind: 'ammo', name: 'СКЛАД БК', crew: 2, crewMax: 2, turret: null, netGroup: null, hatches: [], paintMats: [olive, olive2, tarp], crates,
    netBox: null,
    bodyBox: { min: [-4.9, 0.05, -3.3], max: [4.9, 2.9, 3.4] },
    center: new THREE.Vector3(0, 1.2, 0), blastR: 2.7,
  };
}
