import * as THREE from 'three';
import { PartBuilder, MAT, makePantograph, makeBogie, WHEEL_GEO, addHeadlight, makeRzdLogo, makeTextDecal } from './parts.js';

const _c = new THREE.Color();
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3(1, 1, 1);

function makeWheels(data, radius = 0.46) {
  const mesh = new THREE.InstancedMesh(WHEEL_GEO, MAT.wheel, Math.max(1, data.length));
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.userData.data = data;
  mesh.userData.radius = radius;
  mesh.castShadow = false;
  for (let i = 0; i < data.length; i++) {
    const d = data[i];
    _m.makeTranslation(d.x, d.y, d.z);
    mesh.setMatrixAt(i, _m);
  }
  mesh.count = data.length;
  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}

function addWheels(data, z, axles, gauge = 0.76, radius = 0.46) {
  for (const ax of axles) {
    data.push({ x: -gauge, y: radius, z: z + ax, radius });
    data.push({ x: gauge, y: radius, z: z + ax, radius });
  }
}

function makeLamps(group, positions, color = 0xfff2c4) {
  const mats = [];
  for (const p of positions) {
    const mat = new THREE.MeshStandardMaterial({ color: 0xfff9e6, emissive: color, emissiveIntensity: 2.0, roughness: 0.3 });
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(p.r || 0.15, p.r || 0.15, 0.09, 12), mat);
    lamp.rotation.x = Math.PI / 2;
    lamp.position.set(p.x, p.y, p.z);
    group.add(lamp);
    mats.push(mat);
    // housing
  }
  return mats;
}

function makeTaillights(group, positions) {
  for (const p of positions) {
    const mat = new THREE.MeshStandardMaterial({ color: 0x330505, emissive: 0xff1010, emissiveIntensity: 0.35 });
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.07, 10), mat);
    lamp.rotation.x = Math.PI / 2;
    lamp.position.set(p.x, p.y, p.z);
    group.add(lamp);
  }
}

function addBuffers(b, z, width = 3.1, y = 1.12) {
  b.cyl(0.24, 0.24, 0.34, 12, -0.86, y, z, 0x30343a, Math.PI / 2, 0, 0);
  b.cyl(0.24, 0.24, 0.34, 12, 0.86, y, z, 0x30343a, Math.PI / 2, 0, 0);
  b.box(0.3, 0.28, 0.6, 0, 0.92, z + Math.sign(z) * 0.1, 0x1e2226);
  b.box(width * 0.82, 0.14, 0.2, 0, 0.62, z, 0x1a1e22);
}

function sideGrille(b, x, y, z, len, h, color = 0x2b3137) {
  b.box(0.035, h, len, x, y, z, color);
  const slats = Math.floor(len / 0.16);
  for (let i = 0; i < slats; i++) {
    const zz = z - len / 2 + 0.08 + i * 0.16;
    b.box(0.045, h * 0.82, 0.045, x + Math.sign(x) * 0.012, y, zz, 0x4a525a);
  }
}

function addCabWindows(b, glass, frontZ, y0 = 3.55, width = 3.1, rake = 0) {
  // two front panes
  const paneW = width * 0.37;
  for (const sx of [-1, 1]) {
    glass.box(paneW, 0.82, 0.05, sx * (paneW * 0.56), y0, frontZ, 0x0b1822, rake, 0, 0);
  }
  // wipers
  for (const sx of [-1, 1]) {
    b.box(0.035, 0.035, 0.8, sx * (paneW * 0.5), y0 - 0.36, frontZ + 0.03, 0x14181c, 0, sx * 0.5, 0);
  }
}

// ---------------------------------------------------------------------------
// Shared palette + helpers for the modern RZD look
// ---------------------------------------------------------------------------
const RZD = {
  grey: 0xaeb5bc, light: 0xc6ccd2, red: 0xd61f2a, redDark: 0xa5141d,
  roof: 0x5e656c, roofDark: 0x40464d, dark: 0x1f2328, steel: 0x8d949b,
};

function detailBogie(b, z, axles, dark = 0x1d2126, gauge = 0.76, r = 0.46, bolsterY = 0.84) {
  // Side frames, axle boxes, springs and traction motors — reads far better than the old slab.
  const span = axles[axles.length - 1] - axles[0];
  for (const sx of [-1, 1]) {
    b.box(0.2, 0.3, span + 1.9, sx * 1.02, bolsterY + 0.06, z, dark);
    b.box(0.12, 0.14, span + 1.6, sx * 1.1, bolsterY - 0.12, z, 0x34393f);
    for (const ax of axles) {
      b.box(0.3, 0.44, 0.5, sx * 1.02, r + 0.18, z + ax, 0x262b31);
      b.cyl(0.11, 0.11, 0.36, 8, sx * 1.02, r + 0.52, z + ax, 0x515860, 0, 0, 0);
    }
    b.box(0.08, 0.5, 0.44, sx * 1.14, bolsterY + 0.18, z, 0x353a40);
  }
  b.box(1.42, 0.25, 1.7, 0, 0.58, z, 0x181c20); // traction motor / gearbox mass
  b.box(1.9, 0.14, 0.6, 0, bolsterY + 0.24, z, dark); // bolster
}

function sideDecal(group, mesh, side, x, y, z) {
  mesh.position.set(side * x, y, z);
  mesh.rotation.y = side * Math.PI / 2;
  group.add(mesh);
  return mesh;
}

// =====================================================================
// ЭП20 — modern passenger electric locomotive (RZD grey / red livery)
// =====================================================================
function buildEP1M(livery) {
  const group = new THREE.Group();
  const b = new PartBuilder();
  const glass = new PartBuilder();
  const decals = new THREE.Group();
  const isRzd = true; // the EP20 always keeps RZD-style grey/red bodywork; livery only re-tints accents
  const body = livery && livery.body && livery.body !== RZD.red && livery.body !== 0xb01a22 ? livery.body : RZD.grey;
  const accent = (livery && livery.accent && livery.accent !== 0xffffff) ? livery.accent : RZD.red;
  const L = 20.0, half = L / 2, w = 3.16, hw = w / 2;
  const baseY = 1.12;

  // --- lofted monocoque shell with rounded roof + tapered cab noses ---
  const section = PartBuilder.bodySection(w, baseY, 3.42, 4.2);
  const stations = [
    { z: -half, sx: 0.82, sy: 0.87, dy: -0.02 },
    { z: -half + 0.22, sx: 0.92, sy: 0.95 },
    { z: -half + 0.62, sx: 0.98, sy: 0.995 },
    { z: -half + 1.35, sx: 1, sy: 1 },
    { z: -6.4, sx: 1, sy: 1 },
    { z: -3.2, sx: 1, sy: 1 },
    { z: 0, sx: 1, sy: 1 },
    { z: 3.2, sx: 1, sy: 1 },
    { z: 6.4, sx: 1, sy: 1 },
    { z: half - 1.35, sx: 1, sy: 1 },
    { z: half - 0.62, sx: 0.98, sy: 0.995 },
    { z: half - 0.22, sx: 0.92, sy: 0.95 },
    { z: half, sx: 0.82, sy: 0.87, dy: -0.02 },
  ];
  const paint = (x, y, z) => {
    const az = Math.abs(z);
    if (y > 3.94 && az < half - 1.4) return RZD.roof;
    if (az > half - 0.75 && y > 1.9) return accent;          // red cab end mask
    if (y > 2.2 && y < 2.7) return accent;                  // bold waist stripe
    if (y > 3.6 && y < 3.74 && az > half - 7.6 && az < half - 1.1) return accent;
    if (y < 1.45) return RZD.dark;
    return body;
  };
  b.loft(section, stations, paint, baseY);

  // --- underframe & equipment ---
  b.box(w - 0.24, 0.4, L - 1.6, 0, 0.94, 0, 0x202429);
  b.box(2.2, 0.52, 3.6, 0, 0.78, -1.6, 0x2a2f35);
  b.box(1.9, 0.42, 2.2, 0, 0.76, 2.2, 0x2a2f35);
  for (const sx of [-1, 1]) {
    b.box(0.42, 0.5, 2.6, sx * 1.02, 0.74, -3.9, 0x262b30);
    b.box(0.34, 0.34, 1.5, sx * 0.98, 0.72, 0.4, 0x30363c);
  }
  b.cyl(0.3, 0.3, 1.5, 10, 0, 0.68, 4.4, 0x3a4046, 0, 0, Math.PI / 2);
  b.cyl(0.28, 0.28, 1.4, 10, 0, 0.68, -4.6, 0x3a4046, 0, 0, Math.PI / 2);

  // --- corrugated side skin, louvers, doors ---
  for (const sx of [-1, 1]) {
    for (const yy of [1.62, 1.84, 2.94, 3.2]) {
      b.box(0.028, 0.1, L - 3.6, sx * (hw + 0.006), yy, 0, 0x8a9198);
    }
    sideGrille(b, sx * (hw + 0.012), 3.06, -3.7, 2.9, 0.56, 0x4d545b);
    sideGrille(b, sx * (hw + 0.012), 3.06, 3.7, 2.9, 0.56, 0x4d545b);
    sideGrille(b, sx * (hw + 0.012), 1.9, 0, 1.6, 0.34, 0x4d545b);
    // cab side windows with dark frames
    for (const zz of [half - 2.35, -half + 2.35]) {
      b.box(0.05, 0.86, 1.12, sx * (hw - 0.01), 3.26, zz, 0x1c2126);
      glass.box(0.05, 0.7, 0.96, sx * (hw + 0.012), 3.26, zz, 0x0b1a24);
    }
    // cab door seams + handles + boarding steps near both ends
    for (const end of [-1, 1]) {
      const zDoor = end * (half - 3.6);
      b.box(0.035, 2.25, 0.07, sx * (hw + 0.008), 2.48, zDoor - 0.55, 0x4c535a);
      b.box(0.035, 2.25, 0.07, sx * (hw + 0.008), 2.48, zDoor + 0.55, 0x4c535a);
      b.box(0.035, 0.07, 1.1, sx * (hw + 0.008), 3.6, zDoor, 0x4c535a);
      b.box(0.05, 0.07, 0.28, sx * (hw + 0.03), 2.5, zDoor + end * 0.32, 0xc8cdd2);
      b.box(0.5, 0.07, 0.95, sx * (hw - 0.28), 1.0, zDoor, 0x2b3036);
      // grab rails
      for (const dz of [-0.62, 0.62]) {
        b.cyl(0.025, 0.025, 1.9, 6, sx * (hw + 0.07), 2.5, zDoor + dz, 0xb7bdc4);
      }
    }
    // RZD branding
    sideDecal(decals, makeRzdLogo(2.3), sx, hw + 0.02, 2.78, 2.7);
    sideDecal(decals, makeTextDecal('ЭП20-002', { color: '#e9edf0', font: 'italic 900 96px Arial', size: 1.5 }), sx, hw + 0.02, 3.3, -4.2);
  }

  // --- front / rear ends ---
  for (const end of [-1, 1]) {
    const zf = end * half;
    // dark windshield mask
    b.box(2.36, 0.86, 0.07, 0, 3.18, zf + end * 0.035, 0x161b20);
    // split windscreen
    for (const wx of [-0.58, 0.58]) {
      glass.box(1.08, 0.72, 0.05, wx, 3.2, zf + end * 0.075, 0x0a1822, -0.12 * end, 0, 0);
    }
    b.box(0.075, 0.82, 0.09, 0, 3.2, zf + end * 0.08, 0x161b20);
    // wipers
    for (const wx of [-0.7, 0.7]) {
      b.box(0.035, 0.72, 0.035, wx, 2.95, zf + end * 0.12, 0x101418, 0, 0, wx > 0 ? 0.5 : -0.5);
    }
    // lower light cluster mask
    b.box(2.28, 0.56, 0.08, 0, 1.98, zf + end * 0.035, 0x1a1f24);
    b.box(2.0, 0.06, 0.1, 0, 2.3, zf + end * 0.05, 0x33393f);
    // cab roof marker
    b.box(0.7, 0.14, 0.12, 0, 3.82, zf - end * 0.14, 0x1a1f24);
    // anticlimber / buffer beam
    b.box(w * 0.86, 0.28, 0.26, 0, 0.98, zf + end * 0.04, 0x22262b);
    addBuffers(b, zf + end * 0.13, w * 0.86, 1.08);
    // coupler + hoses
    b.box(0.34, 0.32, 0.72, 0, 0.82, zf + end * 0.26, 0x1b1f23);
    b.box(0.5, 0.16, 0.2, 0, 0.82, zf + end * 0.56, 0x22262b);
    for (const hx of [-0.38, 0.38]) {
      b.cyl(0.05, 0.05, 0.55, 6, hx, 0.98, zf + end * 0.24, 0x111417, 0.5, 0, 0);
    }
    // number plate
    b.box(0.72, 0.16, 0.03, 0, 2.46, zf + end * 0.085, 0xe4e8ec);
  }

  // --- roof equipment ---
  b.box(1.5, 0.14, L - 4.4, 0, 4.22, 0, RZD.roofDark);
  b.box(1.15, 0.3, 2.0, 0, 4.38, 0, 0x40464d);
  b.box(1.05, 0.26, 1.6, 0, 4.36, 1.75, 0x40464d);
  b.box(1.05, 0.24, 1.5, 0, 4.35, -1.7, 0x40464d);
  for (const zz of [-4.3, -2.6, 2.5, 4.2]) {
    for (const sx of [-1, 1]) {
      b.cyl(0.075, 0.1, 0.3, 8, sx * 1.02, 4.32, zz, 0x6b5b4b);
    }
  }
  // horns
  for (const sx of [-1, 1]) {
    b.cyl(0.08, 0.12, 0.42, 8, sx * 0.62, 4.24, 6.7, 0x363c42, Math.PI / 2, 0, 0);
    b.cyl(0.08, 0.12, 0.42, 8, sx * 0.62, 4.24, -6.7, 0x363c42, Math.PI / 2, 0, 0);
  }

  // --- bogies + wheels ---
  for (const bz of [6.15, -6.15]) detailBogie(b, bz, [-1.9, 0, 1.9]);
  const wheelData = [];
  addWheels(wheelData, 6.15, [-1.9, 0, 1.9]);
  addWheels(wheelData, -6.15, [-1.9, 0, 1.9]);

  const bodyMesh = b.build(MAT.body);
  const glassMesh = glass.build(MAT.glass);
  group.add(bodyMesh, glassMesh, decals);

  const wheels = makeWheels(wheelData);
  group.add(wheels);

  // two pantographs
  const pantoA = makePantograph(0x2f353b, 1.12);
  pantoA.position.set(0, 4.28, -3.4);
  const pantoB = makePantograph(0x2f353b, 1.12);
  pantoB.position.set(0, 4.28, 3.4);
  group.add(pantoA, pantoB);

  // lamps: head (front +z), tail (rear -z)
  const head = makeLamps(group, [
    { x: -0.86, y: 1.98, z: half + 0.085, r: 0.145 },
    { x: 0.86, y: 1.98, z: half + 0.085, r: 0.145 },
    { x: 0, y: 3.82, z: half - 0.07, r: 0.09 },
  ], 0xfff2d0);
  makeTaillights(group, [
    { x: -0.86, y: 1.98, z: -half - 0.085 },
    { x: 0.86, y: 1.98, z: -half - 0.085 },
  ]);
  // LED daytime running strips around the headlights (bloom picks these up)
  for (const sx of [-1, 1]) {
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.035, 0.05),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xf4f8ff, emissiveIntensity: 1.4, roughness: 0.3 })
    );
    strip.position.set(sx * 0.86, 2.17, half + 0.085);
    group.add(strip);
  }
  const spot = new THREE.SpotLight(0xfff1cf, 0, 460, 0.42, 0.55, 1.2);
  spot.position.set(0, 3.4, half - 0.5);
  spot.target.position.set(0, 0.4, half + 90);
  group.add(spot, spot.target);

  group.userData = {
    length: L, wheels, pantographs: [pantoA, pantoB], headLights: head, tailLights: [],
    spotLights: [spot], cabZ: half - 2.2, cabType: 'ep1m', axles: 6,
    mass: 129000, power: 7200, maxSpeed: 160,
    bodyMesh, glassMesh, decals,
  };
  return group;
}

// Legacy EP1M body retained temporarily for reference; not exported.
function _legacyEP1M(livery) {
  const group = new THREE.Group();
  const b = new PartBuilder();
  const glass = new PartBuilder();
  const body = livery.body, accent = livery.accent, dark = 0x1b1f24;
  const L = 18.6;
  const half = L / 2;
  const w = 3.08;

  const profile = [
    [-half, 1.08], [-half, 3.42], [-half + 0.35, 3.9], [-half + 0.95, 4.24],
    [half - 0.95, 4.24], [half - 0.35, 3.9], [half, 3.42], [half, 1.08],
  ];
  b.profile(profile, w, body);

  // lower skirt & underframe
  b.box(w - 0.06, 0.5, L - 1.4, 0, 0.95, 0, 0x23272c);
  b.box(w * 0.82, 0.34, L - 2.4, 0, 0.62, 0, 0x171b1f);

  // livery stripe (white/cream band with a thin red line)
  for (const sx of [-1, 1]) {
    b.box(0.03, 0.19, L - 0.6, sx * (w / 2 + 0.012), 2.72, 0, accent);
    b.box(0.028, 0.05, L - 0.6, sx * (w / 2 + 0.014), 2.55, 0, 0x2b2f34);
  }

  // roof details
  b.box(2.2, 0.1, L - 2.2, 0, 4.27, 0, 0x6b7077);
  b.box(1.2, 0.24, 2.2, 0, 4.36, -3.4, 0x3a4047);
  b.box(1.0, 0.2, 1.6, 0, 4.34, 1.2, 0x3a4047);
  b.box(0.3, 0.5, 0.3, -1.1, 4.4, 2.9, 0x2a2f34);
  b.box(0.3, 0.5, 0.3, 1.1, 4.4, 2.9, 0x2a2f34);
  // horns
  b.cyl(0.09, 0.13, 0.4, 8, -0.55, 4.5, -6.9, 0x3a3f45, Math.PI / 2, 0, 0);
  b.cyl(0.09, 0.13, 0.4, 8, 0.55, 4.5, -6.9, 0x3a3f45, Math.PI / 2, 0, 0);

  // side grilles
  for (const sx of [-1, 1]) {
    sideGrille(b, sx * (w / 2 + 0.01), 3.3, -3.4, 3.6, 0.75);
    sideGrille(b, sx * (w / 2 + 0.01), 2.05, -3.2, 2.6, 0.5);
    b.box(0.04, 0.9, 0.9, sx * (w / 2 + 0.02), 3.4, 1.7, 0x252a30);
    // cab side window
    glass.box(0.03, 0.66, 1.05, sx * (w / 2 + 0.012), 3.5, 6.55, 0x0b1822);
    b.box(0.05, 0.9, 1.3, sx * (w / 2 + 0.005), 3.5, 6.55, 0x1b1f24);
    glass.box(0.03, 0.66, 1.05, sx * (w / 2 + 0.012), 3.5, -6.55, 0x0b1822);
    b.box(0.05, 0.9, 1.3, sx * (w / 2 + 0.005), 3.5, -6.55, 0x1b1f24);
    // handrails at cabs
    for (const zz of [7.9, 8.6]) {
      b.cyl(0.022, 0.022, 1.7, 5, sx * (w / 2 + 0.07), 2.5, zz, 0xb9c0c7, 0, 0, 0);
    }
    b.box(0.5, 0.06, 0.9, sx * (w / 2 - 0.18), 1.05, 7.7, 0x2a2f34);
    b.box(0.5, 0.06, 0.9, sx * (w / 2 - 0.18), 1.05, -7.7, 0x2a2f34);
  }

  // front windshields + wipers (both ends)
  addCabWindows(b, glass, half + 0.015, 3.55, w, -0.05);
  addCabWindows(b, glass, -half - 0.015, 3.55, w, 0.05);
  // headlight masks
  for (const zz of [half + 0.02, -half - 0.02]) {
    b.box(2.2, 0.55, 0.06, 0, 1.95, zz, 0x1a1e22);
    b.box(0.7, 0.16, 0.1, 0, 4.06, zz, 0x1a1e22);
  }
  addBuffers(b, half + 0.12, w);
  addBuffers(b, -half - 0.12, w);

  // bogies
  makeBogie(b, 5.7, 0.46, [-1.85, 0, 1.85], 0x1f2429);
  makeBogie(b, -5.7, 0.46, [-1.85, 0, 1.85], 0x1f2429);

  const bodyMesh = b.build(MAT.body);
  const glassMesh = glass.build(MAT.glass);
  group.add(bodyMesh);
  group.add(glassMesh);

  const wheelData = [];
  addWheels(wheelData, 5.7, [-1.85, 0, 1.85]);
  addWheels(wheelData, -5.7, [-1.85, 0, 1.85]);
  const wheels = makeWheels(wheelData);
  group.add(wheels);

  // pantograph
  const panto = makePantograph(0x30363c, 1.15);
  panto.position.set(0, 4.32, -3.4);
  group.add(panto);

  // lights
  const head = makeLamps(group, [
    { x: -0.92, y: 1.95, z: half + 0.06, r: 0.16 },
    { x: 0.92, y: 1.95, z: half + 0.06, r: 0.16 },
    { x: 0, y: 4.06, z: half + 0.06, r: 0.13 },
  ]);
  const tail = makeLamps(group, [
    { x: -0.92, y: 1.95, z: -half - 0.06, r: 0.1 },
    { x: 0.92, y: 1.95, z: -half - 0.06, r: 0.1 },
  ], 0xff1a1a);
  const spot = new THREE.SpotLight(0xfff1cf, 0, 420, 0.42, 0.55, 1.2);
  spot.position.set(0, 3.9, half - 0.3);
  spot.target.position.set(0, 0.4, half + 60);
  group.add(spot); group.add(spot.target);

  group.userData = {
    length: L, wheels, pantographs: [panto], headLights: head, tailLights: tail,
    spotLights: [spot], cabZ: half - 1.95, cabType: 'ep1m', axles: 6,
    mass: 100000, power: 4700, maxSpeed: 140,
    bodyMesh, glassMesh,
  };
  return group;
}

// =====================================================================
// ВЛ80 — two-section freight locomotive
// =====================================================================
function buildVL80Section(livery, mirrored = false) {
  const group = new THREE.Group();
  const b = new PartBuilder();
  const glass = new PartBuilder();
  const body = livery.body, accent = livery.accent;
  const w = 3.12, L = 16.2, half = L / 2;
  const section = PartBuilder.bodySection(w, 1.05, 3.5, 4.3);
  const stations = [
    { z: -half, sx: 0.9, sy: 0.94 }, { z: -half + 0.3, sx: 0.97, sy: 0.985 },
    { z: -half + 0.85, sx: 1, sy: 1 }, { z: half - 0.85, sx: 1, sy: 1 },
    { z: half - 0.3, sx: 0.97, sy: 0.985 }, { z: half, sx: 0.9, sy: 0.94 },
  ];
  b.loft(section, stations, (x, y, z) => {
    if (y > 4.06) return 0x4e555c;
    if (Math.abs(z) > half - 0.42 && y > 2.45) return accent;
    if (y < 1.36) return 0x1f2428;
    return body;
  }, 1.05);
  b.box(w - 0.1, 0.55, L - 1.2, 0, 0.9, 0, 0x20252a);
  // cream stripe
  for (const sx of [-1, 1]) {
    b.box(0.035, 0.34, L - 0.4, sx * (w / 2 + 0.012), 2.62, 0, accent);
    b.box(0.03, 0.08, L - 0.4, sx * (w / 2 + 0.014), 2.4, 0, 0x2a2f34);
  }
  // roof walkway + equipment
  b.box(2.3, 0.09, L - 1.4, 0, 4.31, 0, 0x5f666d);
  b.box(1.0, 0.36, 2.6, 0, 4.5, -3.2, 0x363c42);
  b.box(1.0, 0.3, 2.0, 0, 4.47, 2.9, 0x363c42);
  for (const zz of [-5.2, -2.0, 1.2, 4.2]) {
    b.box(0.14, 0.5, 0.14, -1.2, 4.45, zz, 0x6b5b4b);
    b.box(0.14, 0.5, 0.14, 1.2, 4.45, zz, 0x6b5b4b);
  }
  // side grilles
  for (const sx of [-1, 1]) {
    sideGrille(b, sx * (w / 2 + 0.01), 3.25, -2.2, 4.2, 0.8);
    sideGrille(b, sx * (w / 2 + 0.01), 2.0, -1.0, 3.2, 0.5);
    glass.box(0.03, 0.7, 1.1, sx * (w / 2 + 0.012), 3.42, half - 2.1, 0x0b1822);
    b.box(0.05, 0.95, 1.35, sx * (w / 2 + 0.005), 3.42, half - 2.1, 0x1c2126);
    b.box(0.5, 0.06, 0.9, sx * (w / 2 - 0.18), 1.05, half - 1.4, 0x2a2f34);
  }
  // cab front windows (front at +Z)
  addCabWindows(b, glass, half + 0.01, 3.5, w, -0.04);
  b.box(2.1, 0.5, 0.06, 0, 1.9, half + 0.02, 0x1a1e22);
  addBuffers(b, half + 0.12, w);
  // rear coupling end (no buffers, coupling gear)
  b.box(0.5, 0.35, 0.6, 0, 1.05, -half - 0.15, 0x2a2f34);
  b.box(0.9, 0.16, 0.3, 0, 0.7, -half - 0.2, 0x1a1e22);

  // bogies 2 x 3 axles
  makeBogie(b, 5.0, 0.46, [-1.9, 0, 1.9], 0x1f2429);
  makeBogie(b, -5.0, 0.46, [-1.9, 0, 1.9], 0x1f2429);

  const bodyMesh = b.build(MAT.body);
  const glassMesh = glass.build(MAT.glass);
  group.add(bodyMesh); group.add(glassMesh);

  const wheelData = [];
  addWheels(wheelData, 5.0, [-1.9, 0, 1.9]);
  addWheels(wheelData, -5.0, [-1.9, 0, 1.9]);
  const wheels = makeWheels(wheelData);
  group.add(wheels);

  const panto = makePantograph(0x2b3036, 1.05);
  panto.position.set(0, 4.35, 1.2);
  group.add(panto);

  const head = makeLamps(group, [
    { x: -0.9, y: 1.92, z: half + 0.05, r: 0.15 },
    { x: 0.9, y: 1.92, z: half + 0.05, r: 0.15 },
    { x: 0, y: 4.02, z: half + 0.05, r: 0.12 },
  ]);
  group.userData = { length: L, wheels, pantographs: [panto], headLights: head, cabZ: half - 1.85, bodyMesh, glassMesh };
  return group;
}

function buildVL80(livery) {
  const group = new THREE.Group();
  const a = buildVL80Section(livery, false);
  a.position.set(0, 0, 8.55);
  const b = buildVL80Section(livery, true);
  b.position.set(0, 0, -8.55);
  b.rotation.y = Math.PI;
  group.add(a, b);
  // coupling between sections
  const coupler = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.3, 1.2), MAT.steel);
  coupler.position.set(0, 1.0, 0);
  group.add(coupler);

  const spot = new THREE.SpotLight(0xfff1cf, 0, 380, 0.45, 0.55, 1.2);
  spot.position.set(0, 3.9, 16.3);
  spot.target.position.set(0, 0.4, 80);
  group.add(spot); group.add(spot.target);

  group.userData = {
    length: 33.8, wheels: [a.userData.wheels, b.userData.wheels],
    pantographs: [...a.userData.pantographs, ...b.userData.pantographs],
    headLights: [...a.userData.headLights],
    spotLights: [spot], cabZ: 8.55 + a.userData.cabZ, cabType: 'vl80',
    axles: 12, mass: 184000, power: 6520, maxSpeed: 110,
    bodyMesh: a.userData.bodyMesh, glassMesh: a.userData.glassMesh,
  };
  return group;
}

// =====================================================================
// 2ЭС5К «Ермак» — modern two-section freight locomotive
// =====================================================================
function buildES5KSection(livery, mirrored = false) {
  const group = new THREE.Group();
  const b = new PartBuilder();
  const glass = new PartBuilder();
  const body = livery.body, accent = livery.accent;
  const w = 3.14, L = 17.0, half = L / 2;
  const section = PartBuilder.bodySection(w, 1.05, 3.55, 4.34);
  const stations = [
    { z: -half, sx: 0.82, sy: 0.9 }, { z: -half + 0.3, sx: 0.92, sy: 0.965 },
    { z: -half + 0.95, sx: 1, sy: 1 }, { z: half - 1.15, sx: 1, sy: 1 },
    { z: half - 0.4, sx: 0.92, sy: 0.955 }, { z: half, sx: 0.8, sy: 0.88 },
  ];
  b.loft(section, stations, (x, y, z) => {
    const az = Math.abs(z);
    if (y > 4.08) return 0x3c4249;
    if (az > half - 0.62 && y > 2.0) return accent;
    if (y > 2.36 && y < 2.64) return accent;
    if (y < 1.36) return 0x1f2428;
    return body;
  }, 1.05);
  b.box(w - 0.08, 0.55, L - 1.2, 0, 0.9, 0, 0x20252a);
  for (const sx of [-1, 1]) {
    b.box(0.04, 0.26, L - 0.5, sx * (w / 2 + 0.014), 2.6, 0, accent);
    b.box(0.035, 0.06, L - 0.5, sx * (w / 2 + 0.016), 2.42, 0, 0x1e2328);
    // black windscreen band wrapping the cab
    glass.box(0.05, 0.9, 2.4, sx * (w / 2 + 0.016), 3.5, half - 2.0, 0x07121a);
    sideGrille(b, sx * (w / 2 + 0.01), 3.28, -2.0, 4.0, 0.78, 0x333940);
    sideGrille(b, sx * (w / 2 + 0.01), 2.0, -1.0, 3.0, 0.48, 0x333940);
    b.box(0.5, 0.06, 0.9, sx * (w / 2 - 0.18), 1.05, half - 1.6, 0x2a2f34);
  }
  // raked front windshield
  glass.box(2.72, 0.98, 0.06, 0, 3.56, half + 0.01, 0x07121a, -0.14, 0, 0);
  b.box(2.9, 0.1, 0.2, 0, 4.1, half - 0.28, 0x20252a);
  b.box(2.5, 0.35, 0.1, 0, 2.55, half + 0.02, 0x20252a);
  b.box(2.9, 0.14, 0.12, 0, 3.02, half + 0.02, 0x20252a);
  // LED headlights
  for (const sx of [-1, 1]) {
    b.box(0.7, 0.12, 0.06, sx * 0.75, 2.05, half + 0.02, 0x2a2f34);
    b.box(0.7, 0.1, 0.06, sx * 0.75, 3.86, half - 0.2, 0x2a2f34);
  }
  addBuffers(b, half + 0.12, w);
  b.box(0.5, 0.35, 0.6, 0, 1.05, -half - 0.15, 0x2a2f34);

  makeBogie(b, 5.4, 0.48, [-1.95, 0, 1.95], 0x1f2429);
  makeBogie(b, -5.4, 0.48, [-1.95, 0, 1.95], 0x1f2429);

  const bodyMesh = b.build(MAT.body);
  const glassMesh = glass.build(MAT.glass);
  group.add(bodyMesh, glassMesh);

  const wheelData = [];
  addWheels(wheelData, 5.4, [-1.95, 0, 1.95], 0.76, 0.48);
  addWheels(wheelData, -5.4, [-1.95, 0, 1.95], 0.76, 0.48);
  const wheels = makeWheels(wheelData, 0.48);
  group.add(wheels);

  const panto = makePantograph(0x343a40, 1.1);
  panto.position.set(0, 4.34, 2.0);
  group.add(panto);

  const head = makeLamps(group, [
    { x: -0.75, y: 2.05, z: half + 0.06, r: 0.1 },
    { x: 0.75, y: 2.05, z: half + 0.06, r: 0.1 },
  ], 0xf2f6ff);
  group.userData = { length: L, wheels, pantographs: [panto], headLights: head, cabZ: half - 2.2, bodyMesh, glassMesh };
  return group;
}

function buildES5K(livery) {
  const group = new THREE.Group();
  const a = buildES5KSection(livery, false);
  a.position.set(0, 0, 8.9);
  const b = buildES5KSection(livery, true);
  b.position.set(0, 0, -8.9);
  b.rotation.y = Math.PI;
  group.add(a, b);
  const coupler = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.32, 1.4), MAT.steel);
  coupler.position.set(0, 1.0, 0);
  group.add(coupler);

  const spot = new THREE.SpotLight(0xe8f2ff, 0, 420, 0.42, 0.5, 1.2);
  spot.position.set(0, 3.5, 17.0);
  spot.target.position.set(0, 0.4, 85);
  group.add(spot, spot.target);

  group.userData = {
    length: 35.0, wheels: [a.userData.wheels, b.userData.wheels],
    pantographs: [...a.userData.pantographs, ...b.userData.pantographs],
    headLights: [...a.userData.headLights], spotLights: [spot],
    cabZ: 8.9 + a.userData.cabZ, cabType: 'es5k',
    axles: 12, mass: 192000, power: 6560, maxSpeed: 120,
    bodyMesh: a.userData.bodyMesh, glassMesh: a.userData.glassMesh,
  };
  return group;
}

// =====================================================================
// Passenger cars
// =====================================================================
function addPassengerDoors(b, glass, w, zs, livery) {
  for (const sx of [-1, 1]) {
    for (const z of zs) {
      b.box(0.05, 2.2, 1.15, sx * (w / 2 + 0.01), 2.22, z, 0x2a2f34);
      glass.box(0.035, 0.55, 0.7, sx * (w / 2 + 0.02), 3.35, z, 0x0a141c);
      b.box(0.06, 0.08, 0.22, sx * (w / 2 + 0.03), 2.25, z + 0.35, 0xb9c0c7);
      b.box(0.6, 0.06, 1.0, sx * (w / 2 - 0.2), 1.02, z, 0x2a2f34);
    }
  }
}

// =====================================================================
// Passenger cars — RZD grey body, red "firm" stripe, rounded roof, RZD logo
// =====================================================================
function buildPassengerCar(type, _livery) {
  const group = new THREE.Group();
  const b = new PartBuilder();
  const glass = new PartBuilder();
  const decals = new THREE.Group();
  const cfg = {
    plackart: { L: 24.5, win: 9, doors: [-10.3, 10.3], kind: 'std' },
    coupe: { L: 24.5, win: 9, doors: [-10.3, 10.3], kind: 'std' },
    sv: { L: 24.5, win: 8, doors: [-10.3, 10.3], kind: 'std' },
    double: { L: 26.0, win: 10, doors: [-10.7, 10.7], kind: 'double' },
    restaurant: { L: 24.5, win: 6, doors: [-10.3, 10.3], kind: 'restaurant' },
    baggage: { L: 24.5, win: 3, doors: [-10.3, 10.3], kind: 'baggage' },
  }[type] || { L: 24.5, win: 9, doors: [-10.3, 10.3], kind: 'std' };
  const L = cfg.L, half = L / 2, w = 3.1, hw = w / 2, baseY = 1.05;
  // Every passenger car wears the national RZD livery: grey body, red stripe and logo.
  const body = 0xa9b0b7, accent = RZD.red;

  // --- rounded lofted shell with chamfered ends ---
  const section = PartBuilder.bodySection(w, baseY, 3.56, 4.3);
  const stations = [
    { z: -half, sx: 0.92, sy: 0.95 },
    { z: -half + 0.28, sx: 0.98, sy: 0.988 },
    { z: -half + 0.72, sx: 1, sy: 1 },
    { z: half - 0.72, sx: 1, sy: 1 },
    { z: half - 0.28, sx: 0.98, sy: 0.988 },
    { z: half, sx: 0.92, sy: 0.95 },
  ];
  const paint = (x, y, z) => {
    const az = Math.abs(z);
    if (y > 4.1) return 0x5a6067;                        // silver-grey roof
    if (az > half - 0.62 && y > 1.5) return accent;       // red end walls
    if (cfg.kind === 'double') {
      if ((y > 2.78 && y < 3.02) || (y > 4.02 && y < 4.12)) return accent;
    } else if (y > 2.88 && y < 3.22) return accent;       // main waist stripe
    if (y > 3.98 && y < 4.07 && az < half - 0.72) return accent; // thin upper line
    if (y < 1.42) return 0x262b30;                        // underframe shadow
    return body;
  };
  b.loft(section, stations, paint, baseY);

  // underframe
  b.box(w - 0.3, 0.44, L - 1.4, 0, 0.9, 0, 0x202429);
  b.box(2.1, 0.55, 3.4, 0, 0.72, -2.2, 0x2b3035);
  b.box(1.8, 0.45, 2.2, 0, 0.7, 1.9, 0x2b3035);
  b.cyl(0.28, 0.28, 1.6, 10, 1.05, 0.64, 4.2, 0x343a40, 0, 0, 0);
  b.box(0.9, 0.42, 1.8, -0.9, 0.68, 4.3, 0x30363c);

  // --- side windows, frames, doors ---
  for (const sx of [-1, 1]) {
    // subtle corrugation lines on the lower body
    for (const yy of [1.58, 1.78, 2.58]) {
      b.box(0.024, 0.09, L - 2.0, sx * (hw + 0.004), yy, 0, 0x848b92);
    }
    const zMin = -half + 2.1, zMax = half - 2.1;
    if (cfg.kind === 'double') {
      for (let i = 0; i < cfg.win; i++) {
        const z = zMin + 0.5 + i * ((zMax - zMin - 1.0) / (cfg.win - 1));
        for (const yy of [3.66, 2.24]) {
          b.box(0.05, 0.7, 0.98, sx * (hw - 0.012), yy, z, 0x2e343a);
          glass.box(0.045, 0.58, 0.86, sx * (hw + 0.014), yy, z, 0x0a1620);
        }
      }
    } else if (cfg.kind === 'restaurant') {
      for (let i = 0; i < cfg.win; i++) {
        const z = -half + 3.3 + i * ((L - 6.6) / (cfg.win - 1));
        b.box(0.05, 1.04, 1.72, sx * (hw - 0.012), 3.4, z, 0x2e343a);
        glass.box(0.045, 0.9, 1.58, sx * (hw + 0.014), 3.4, z, 0x0a1620);
      }
    } else if (cfg.kind === 'baggage') {
      for (let i = 0; i < cfg.win; i++) {
        const z = -3.2 + i * 3.2;
        b.box(0.05, 0.72, 1.1, sx * (hw - 0.012), 3.62, z, 0x2e343a);
        glass.box(0.045, 0.58, 0.96, sx * (hw + 0.014), 3.62, z, 0x0a1620);
      }
    } else {
      for (let i = 0; i < cfg.win; i++) {
        const z = -half + 3.0 + i * ((L - 6.0) / Math.max(1, cfg.win - 1));
        b.box(0.05, 0.78, 1.14, sx * (hw - 0.012), 3.62, z, 0x2e343a);
        glass.box(0.045, 0.64, 1.0, sx * (hw + 0.014), 3.62, z, 0x0a1620);
      }
    }
    // doors
    for (const z of cfg.doors) {
      b.box(0.06, 2.3, 1.2, sx * (hw + 0.004), 2.42, z, 0x848b92);
      b.box(0.075, 2.36, 0.07, sx * (hw + 0.008), 2.42, z - 0.63, 0x4a5158);
      b.box(0.075, 2.36, 0.07, sx * (hw + 0.008), 2.42, z + 0.63, 0x4a5158);
      b.box(0.075, 0.07, 1.33, sx * (hw + 0.008), 3.6, z, 0x4a5158);
      b.box(0.085, 0.7, 0.78, sx * (hw + 0.01), 3.24, z, 0x2e343a);
      glass.box(0.08, 0.56, 0.64, sx * (hw + 0.016), 3.24, z, 0x0a1620);
      b.box(0.08, 0.07, 0.26, sx * (hw + 0.03), 2.45, z + (z > 0 ? -0.42 : 0.42), 0xc8cdd2);
      b.box(0.55, 0.08, 1.16, sx * (hw - 0.34), 1.0, z, 0x272c31);
      // red accent panel on the door sill
      b.box(0.03, 0.24, 1.16, sx * (hw + 0.045), 1.66, z, accent);
    }
    // RZD logo on the grey lower body
    sideDecal(decals, makeRzdLogo(1.55), sx, hw + 0.018, 2.24, -5.8);
    sideDecal(decals, makeTextDecal('001', { color: '#f0f2f4', font: 'bold 150px Arial', size: 0.8, italic: 0 }), sx, hw + 0.018, 1.72, half - 3.4);
  }

  // --- gangway bellows + buffers at both ends ---
  for (const end of [-1, 1]) {
    const ze = end * half;
    b.box(1.55, 2.45, 0.5, 0, 2.5, ze + end * 0.16, 0x1b1f23);
    for (let i = 0; i < 4; i++) {
      b.box(1.62, 2.5, 0.08, 0, 2.5, ze + end * (0.02 + i * 0.12), 0x2a3035);
    }
    b.box(1.9, 0.34, 0.3, 0, 0.94, ze - end * 0.04, 0x202429);
    addBuffers(b, ze + end * 0.1, w * 0.84, 1.06);
    b.box(0.32, 0.3, 0.55, 0, 0.78, ze + end * 0.22, 0x1a1e22);
    // red end stripe continues across the end wall
    b.box(2.2, 0.34, 0.05, 0, 3.05, ze + end * 0.014, accent);
  }

  // --- roof equipment ---
  b.box(1.6, 0.16, L - 3.4, 0, 4.3, 0, 0x4c535a);
  b.box(1.15, 0.34, 2.4, 0, 4.46, -3.6, 0x6a7178);
  b.box(1.05, 0.3, 1.8, 0, 4.44, 3.1, 0x6a7178);
  b.cyl(0.16, 0.16, 0.22, 10, 0, 4.46, 0, 0x4a5158);
  for (const zz of [-6.2, 6.2]) b.box(0.8, 0.12, 0.8, 0, 4.32, zz, 0x434a51);

  // --- bogies + wheels ---
  for (const bz of [half - 3.5, -half + 3.5]) detailBogie(b, bz, [-1.25, 1.25], 0x22262b, 0.76, 0.46, 0.82);
  const wheelData = [];
  addWheels(wheelData, half - 3.5, [-1.25, 1.25]);
  addWheels(wheelData, -half + 3.5, [-1.25, 1.25]);

  const bodyMesh = b.build(MAT.body);
  const glassMesh = glass.build(MAT.glass);
  group.add(bodyMesh, glassMesh, decals);
  const wheels = makeWheels(wheelData);
  group.add(wheels);

  group.userData = { length: L, wheels, pantographs: [], doors: [], type, bodyMesh, glassMesh, decals };
  return group;
}

// Legacy flat-sided passenger car retained for reference; not exported.
function _legacyPassengerCar(type, livery) {
  const group = new THREE.Group();
  const b = new PartBuilder();
  const glass = new PartBuilder();
  const cfg = {
    plackart: { L: 24.5, win: 9, doors: [-9.9, 9.9] },
    coupe: { L: 24.5, win: 9, doors: [-9.9, 9.9] },
    sv: { L: 24.5, win: 8, doors: [-9.9, 9.9] },
    double: { L: 26.0, win: 10, doors: [-10.6, 10.6] },
    restaurant: { L: 24.5, win: 6, doors: [-9.9, 9.9] },
    baggage: { L: 24.5, win: 3, doors: [-9.9, 9.9] },
  }[type] || { L: 24.5, win: 9, doors: [-9.9, 9.9] };
  const L = cfg.L, half = L / 2, w = 3.1;
  const body = livery.body, accent = livery.accent;

  const section = PartBuilder.bodySection(w, 1.0, 3.56, 4.3);
  const headStations = [
    { z: -half, sx: 0.94, sy: 0.97 }, { z: -half + 0.35, sx: 0.99, sy: 0.995 },
    { z: -half + 0.9, sx: 1, sy: 1 }, { z: half - 2.0, sx: 1, sy: 1 },
    { z: half - 1.1, sx: 0.98, sy: 0.97 }, { z: half - 0.5, sx: 0.89, sy: 0.88 },
    { z: half, sx: 0.7, sy: 0.7 },
  ];
  const trailerStations = [
    { z: -half, sx: 0.94, sy: 0.97 }, { z: -half + 0.35, sx: 0.99, sy: 0.995 },
    { z: -half + 0.9, sx: 1, sy: 1 }, { z: half - 0.9, sx: 1, sy: 1 },
    { z: half - 0.35, sx: 0.99, sy: 0.995 }, { z: half, sx: 0.94, sy: 0.97 },
  ];
  b.loft(section, isHead ? headStations : trailerStations, (x, y, z) => {
    const az = Math.abs(z);
    if (y > 4.08) return 0x565c63;
    if (isHead && az > half - 0.55 && y > 1.7) return accent;
    if (y > 2.32 && y < 2.58) return accent;
    if (y < 1.34) return 0x20252a;
    return body;
  }, 1.0);
  b.box(w - 0.1, 0.52, L - 0.9, 0, 0.88, 0, 0x22272c);
  b.box(w * 0.8, 0.32, L - 1.6, 0, 0.6, 0, 0x161a1e);

  // stripes
  for (const sx of [-1, 1]) {
    b.box(0.035, 0.2, L - 0.35, sx * (w / 2 + 0.012), 2.42, 0, accent);
    b.box(0.03, 0.06, L - 0.35, sx * (w / 2 + 0.014), 2.26, 0, 0x30353a);
  }

  // window band
  const winTop = type === 'double' ? 4.0 : 3.55;
  if (type === 'double') {
    // two decks of windows
    for (const sx of [-1, 1]) {
      for (let i = 0; i < cfg.win; i++) {
        const z = -half + 2.2 + i * ((L - 4.4) / (cfg.win - 1));
        for (const yy of [3.4, 2.15]) {
          glass.box(0.035, 0.62, 0.85, sx * (w / 2 + 0.016), yy, z, 0x0b1721);
          b.box(0.05, 0.78, 1.0, sx * (w / 2 + 0.004), yy, z, 0x252a30);
        }
      }
    }
  } else if (type === 'restaurant') {
    for (const sx of [-1, 1]) {
      for (let i = 0; i < cfg.win; i++) {
        const z = -half + 3.0 + i * ((L - 6) / (cfg.win - 1));
        glass.box(0.04, 1.0, 1.55, sx * (w / 2 + 0.016), 3.15, z, 0x0c1a24);
        b.box(0.05, 1.16, 1.7, sx * (w / 2 + 0.004), 3.15, z, 0x24292f);
      }
    }
  } else if (type === 'baggage') {
    for (const sx of [-1, 1]) {
      for (let i = 0; i < cfg.win; i++) {
        const z = -half + 4.5 + i * ((L - 9) / Math.max(1, cfg.win - 1));
        glass.box(0.035, 0.5, 0.8, sx * (w / 2 + 0.016), 3.55, z, 0x0b1721);
        b.box(0.05, 0.65, 0.95, sx * (w / 2 + 0.004), 3.55, z, 0x252a30);
      }
    }
  } else {
    for (const sx of [-1, 1]) {
      for (let i = 0; i < cfg.win; i++) {
        const z = -half + 2.4 + i * ((L - 4.8) / Math.max(1, cfg.win - 1));
        glass.box(0.035, 0.68, 0.95, sx * (w / 2 + 0.016), 3.5, z, 0x0b1721);
        b.box(0.05, 0.84, 1.1, sx * (w / 2 + 0.004), 3.5, z, 0x252a30);
      }
    }
  }
  addPassengerDoors(b, glass, w, cfg.doors, livery);

  // roof equipment
  b.box(1.7, 0.12, L - 3, 0, 4.2, 0, 0x767c83);
  b.box(0.8, 0.3, 1.4, 0, 4.32, -2.0, 0x5c6268);
  b.box(0.7, 0.24, 1.0, 0, 4.3, 2.5, 0x5c6268);
  // underframe boxes
  b.box(1.8, 0.5, 3.2, 0, 0.66, 0, 0x1b1f23);
  b.box(0.8, 0.4, 1.2, 0, 0.7, -3.4, 0x252a2f);

  // bogies
  makeBogie(b, half - 3.4, 0.46, [-1.25, 1.25], 0x22272c);
  makeBogie(b, -half + 3.4, 0.46, [-1.25, 1.25], 0x22272c);

  const bodyMesh = b.build(MAT.body);
  group.add(bodyMesh, glass.build(MAT.glass));

  const wheelData = [];
  addWheels(wheelData, half - 3.4, [-1.25, 1.25]);
  addWheels(wheelData, -half + 3.4, [-1.25, 1.25]);
  const wheels = makeWheels(wheelData);
  group.add(wheels);

  group.userData = { length: L, wheels, pantographs: [], doors: [], type };
  return group;
}

// =====================================================================
// Freight cars
// =====================================================================
function buildFreightCar(type) {
  const group = new THREE.Group();
  const b = new PartBuilder();
  const glass = new PartBuilder();
  const w = 3.0;
  let L = 13.9;
  const bogieZ = 4.6;

  const underframe = (len) => {
    b.box(w - 0.2, 0.35, len - 0.6, 0, 0.95, 0, 0x24282c);
    makeBogie(b, bogieZ, 0.46, [-0.95, 0.95], 0x1e2327);
    makeBogie(b, -bogieZ, 0.46, [-0.95, 0.95], 0x1e2327);
  };

  if (type === 'gondola') {
    L = 13.9;
    underframe(L);
    const col = 0x5c4a3a;
    b.box(w, 2.4, L - 0.5, 0, 2.2, 0, col);
    b.box(w - 0.1, 0.12, L - 0.6, 0, 1.02, 0, 0x3a2f25);
    // ribs
    for (let i = 0; i < 12; i++) {
      const z = -L / 2 + 0.6 + i * ((L - 1.2) / 11);
      for (const sx of [-1, 1]) b.box(0.08, 2.2, 0.16, sx * (w / 2 + 0.02), 2.2, z, 0x4a3a2c);
    }
    b.box(w - 0.2, 0.16, L - 0.7, 0, 3.35, 0, 0x2a2a28);
  } else if (type === 'tank') {
    L = 12.0;
    underframe(L);
    const col = 0x8b9096;
    b.cyl(1.45, 1.45, L - 0.6, 16, 0, 2.45, 0, col, Math.PI / 2, 0, 0);
    b.cyl(0.55, 0.55, 0.4, 10, 0, 3.85, 0, 0x6f757b);
    b.cyl(0.22, 0.22, 0.5, 8, 0, 4.15, 0, 0x555a60);
    for (const z of [-3.6, 3.6]) b.box(2.4, 0.5, 0.5, 0, 1.15, z, 0x2a2e33);
    b.box(0.6, 0.14, L - 1.2, 0, 3.0, 0, 0x6d7379);
    // ladders
    for (const sx of [-1, 1]) b.cyl(0.03, 0.03, 2.0, 5, sx * 1.1, 2.2, L / 2 - 0.5, 0x4a5056);
  } else if (type === 'platform' || type === 'container') {
    L = 13.9;
    underframe(L);
    b.box(w, 0.28, L - 0.4, 0, 1.28, 0, 0x4a4038);
    b.box(w - 0.2, 0.1, L - 0.6, 0, 1.16, 0, 0x3a322b);
    if (type === 'container') {
      const colors = [0xb04a3a, 0x2f6b8f, 0x3f7a4a, 0xc08a2e];
      for (let i = 0; i < 3; i++) {
        const z = -4.4 + i * 4.4;
        b.box(2.5, 2.5, 4.1, 0, 2.6, z, colors[i % colors.length]);
        b.box(2.54, 0.08, 4.14, 0, 3.85, z, 0x2a2f34);
        for (let k = 0; k < 5; k++) b.box(2.56, 2.4, 0.04, 0, 2.6, z - 2 + k * 1.0, 0x000000);
      }
    } else {
      b.box(2.6, 0.3, 8.0, 0, 1.55, 0, 0x5a4a3a);
    }
  } else if (type === 'timber') {
    L = 13.9;
    underframe(L);
    b.box(w, 0.3, L - 0.4, 0, 1.3, 0, 0x4a4038);
    for (const sx of [-1, 1]) b.box(0.12, 1.6, L - 0.6, sx * (w / 2 - 0.1), 2.2, 0, 0x3a3028);
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 5; i++) {
        const z = -L / 2 + 1.2 + i * ((L - 2.4) / 4);
        b.cyl(0.22, 0.22, 12.0, 7, -0.75 + row * 0.5, 1.65 + row * 0.42, z, 0x8a6a48, Math.PI / 2, 0, 0);
      }
    }
  } else if (type === 'boxcar') {
    L = 14.2;
    underframe(L);
    b.box(w, 2.8, L - 0.5, 0, 2.4, 0, 0x6a4a3a);
    b.box(w - 0.05, 0.12, L - 0.6, 0, 3.82, 0, 0x3a3028);
    for (const sx of [-1, 1]) {
      b.box(0.06, 2.5, 3.2, sx * (w / 2 + 0.02), 2.35, 0, 0x5a3f32);
      b.box(0.06, 0.08, 3.0, sx * (w / 2 + 0.03), 2.35, 0, 0x8a6a55);
    }
  }

  const bodyMesh = b.build(MAT.body);
  group.add(bodyMesh);
  if (glass.geos.length) group.add(glass.build(MAT.glass));

  const wheelData = [];
  addWheels(wheelData, bogieZ, [-0.95, 0.95]);
  addWheels(wheelData, -bogieZ, [-0.95, 0.95]);
  const wheels = makeWheels(wheelData);
  group.add(wheels);

  group.userData = { length: L, wheels, pantographs: [], type };
  return group;
}

// =====================================================================
// ЭД9М EMU cars
// =====================================================================
function buildEMUCar(kind, livery) {
  const group = new THREE.Group();
  const b = new PartBuilder();
  const glass = new PartBuilder();
  const body = livery.body, accent = livery.accent;
  const L = 24.5, half = L / 2, w = 3.08;
  const isHead = kind === 'head';
  const isMotor = kind === 'motor';

  const profile = isHead ? [
    [-half, 1.0], [-half, 3.6], [-half + 0.25, 4.0], [-half + 0.9, 4.2],
    [half - 2.2, 4.2], [half - 1.0, 4.1], [half - 0.25, 3.75], [half, 2.75], [half, 1.0],
  ] : [
    [-half, 1.0], [-half, 3.6], [-half + 0.25, 4.0], [-half + 0.9, 4.2],
    [half - 0.9, 4.2], [half - 0.25, 4.0], [half, 3.6], [half, 1.0],
  ];
  b.profile(profile, w, body);
  b.box(w - 0.1, 0.5, L - 1.0, 0, 0.86, 0, 0x23282d);
  for (const sx of [-1, 1]) {
    b.box(0.04, 0.22, L - 0.4, sx * (w / 2 + 0.014), 2.38, 0, accent);
    b.box(0.035, 0.07, L - 0.4, sx * (w / 2 + 0.016), 2.2, 0, 0x2e3338);
  }

  // windows
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const z = -half + 3.0 + i * ((L - 6.2) / 7);
      glass.box(0.035, 0.78, 1.2, sx * (w / 2 + 0.016), 3.42, z, 0x0a1620);
      b.box(0.05, 0.94, 1.36, sx * (w / 2 + 0.004), 3.42, z, 0x272c32);
    }
    // doors
    for (const z of [-half + 2.0, half - 2.0]) {
      b.box(0.06, 2.3, 1.4, sx * (w / 2 + 0.01), 2.2, z, 0x2c3137);
      glass.box(0.04, 0.62, 1.0, sx * (w / 2 + 0.02), 3.25, z, 0x0a1620);
      b.box(0.07, 0.1, 0.3, sx * (w / 2 + 0.03), 2.2, z + 0.45, 0xb9c0c7);
    }
  }

  if (isHead) {
    // cab windshield
    glass.box(2.5, 0.95, 0.06, 0, 3.5, half - 0.2, 0x08141d, -0.28, 0, 0);
    b.box(2.7, 0.1, 0.3, 0, 4.06, half - 0.55, 0x22272c);
    b.box(2.4, 0.32, 0.1, 0, 2.78, half + 0.01, 0x22272c);
    // destination board
    b.box(1.5, 0.26, 0.08, 0, 3.98, half - 0.64, 0x101418);
    // headlights
    for (const sx of [-1, 1]) b.box(0.55, 0.12, 0.08, sx * 0.75, 2.05, half + 0.02, 0x1a1e22);
    addBuffers(b, half + 0.1, w);
  }
  // inter-car gangway
  b.box(1.1, 2.1, 0.4, 0, 2.4, -half - 0.1, 0x1a1e22);

  // roof
  b.box(1.9, 0.12, L - 3.0, 0, 4.22, 0, 0x6f757b);
  b.box(0.9, 0.3, 2.0, 0, 4.32, -3.0, 0x545a60);
  if (isMotor) {
    b.box(1.0, 0.28, 2.0, 0, 4.31, 3.0, 0x545a60);
  }

  makeBogie(b, half - 4.2, 0.46, [-1.3, 1.3], 0x22272c);
  makeBogie(b, -half + 4.2, 0.46, [-1.3, 1.3], 0x22272c);

  const bodyMesh = b.build(MAT.body);
  const glassMesh = glass.build(MAT.glass);
  group.add(bodyMesh, glassMesh);

  // sliding doors (animated)
  const doors = [];
  for (const sx of [-1, 1]) {
    for (const z of [-half + 2.0, half - 2.0]) {
      const db = new PartBuilder();
      db.box(0.07, 2.24, 1.34, 0, 0, 0, 0x2c3137);
      db.box(0.02, 0.6, 0.95, sx * 0.045, 0.92, 0, 0x08141d);
      db.box(0.03, 0.05, 0.26, sx * 0.05, -0.02, 0.38, 0xb9c0c7);
      const dm = db.build(MAT.body);
      dm.position.set(sx * (w / 2 + 0.035), 2.18, z);
      group.add(dm);
      doors.push({ mesh: dm, baseZ: z, dir: z > 0 ? 1 : -1 });
    }
  }

  const wheelData = [];
  addWheels(wheelData, half - 4.2, [-1.3, 1.3]);
  addWheels(wheelData, -half + 4.2, [-1.3, 1.3]);
  const wheels = makeWheels(wheelData);
  group.add(wheels);

  let panto = null;
  if (isMotor) {
    panto = makePantograph(0x30363c, 1.0);
    panto.position.set(0, 4.25, 3.0);
    group.add(panto);
  }
  if (isHead) {
    const spot = new THREE.SpotLight(0xfff1cf, 0, 360, 0.44, 0.55, 1.2);
    spot.position.set(0, 3.6, half - 0.2);
    spot.target.position.set(0, 0.4, half + 70);
    group.add(spot, spot.target);
    group.userData.spotLights = [spot];
  }

  let headLights = [];
  if (isHead) {
    headLights = makeLamps(group, [
      { x: -0.8, y: 2.05, z: half + 0.06, r: 0.12 },
      { x: 0.8, y: 2.05, z: half + 0.06, r: 0.12 },
    ]);
  }

  group.userData = {
    length: L, wheels, pantographs: panto ? [panto] : [], cabZ: half - 2.2,
    cabType: isHead ? 'ed9m' : null, axles: 4, type: kind,
    doors, headLights, bodyMesh, glassMesh,
  };
  return group;
}

// =====================================================================
// Public API
// =====================================================================
export function buildLocomotive(kind, livery) {
  switch (kind) {
    case 'ep1m': return buildEP1M(livery);
    case 'vl80': return buildVL80(livery);
    case 'es5k': return buildES5K(livery);
    case 'ed9m': return buildEMUCar('head', livery);
    default: return buildEP1M(livery);
  }
}

export function buildCar(kind, livery) {
  if (kind === 'head') return buildEMUCar('head', livery);
  if (kind === 'motor') return buildEMUCar('motor', livery);
  if (kind === 'trailer') return buildEMUCar('trailer', livery);
  if (['plackart', 'coupe', 'sv', 'double', 'restaurant', 'baggage'].includes(kind)) {
    return buildPassengerCar(kind, livery);
  }
  return buildFreightCar(kind);
}

export function setPantograph(group, t) {
  for (const p of group.userData.pantographs || []) p.userData.setRaise(t);
}

export function setDoors(group, openT) {
  for (const d of group.userData.doors || []) {
    d.mesh.position.z = d.baseZ + d.dir * openT * 1.15;
  }
}

export function setTrainLights(group, on, night = false) {
  const ud = group.userData;
  for (const m of ud.headLights || []) m.emissiveIntensity = on ? (night ? 3.2 : 1.7) : 0.0;
  for (const s of ud.spotLights || []) {
    // Only add real dynamic spotlights to the shader at night; emissive lamps carry the look by day.
    const active = !!(on && night);
    s.visible = active;
    s.intensity = active ? 2.2 : 0;
  }
}

function spinWheelMesh(mesh, angle) {
  const data = mesh.userData.data;
  if (!data || !data.length) return;
  _e.set(angle, 0, 0);
  _q.setFromEuler(_e);
  for (let i = 0; i < data.length; i++) {
    const d = data[i];
    _v.set(d.x, d.y, d.z);
    _m.compose(_v, _q, _s);
    mesh.setMatrixAt(i, _m);
  }
  mesh.instanceMatrix.needsUpdate = true;
}

export function rotateWheels(group, angle) {
  const w = group.userData.wheels;
  if (!w) return;
  if (w.isInstancedMesh) spinWheelMesh(w, angle);
  else if (Array.isArray(w)) {
    for (const x of w) {
      if (x.isInstancedMesh) spinWheelMesh(x, angle);
      else if (x && x.userData) rotateWheels(x, angle);
    }
  }
}
