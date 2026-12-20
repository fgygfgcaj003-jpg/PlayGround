import * as THREE from 'three';
import { mergeSafe } from '../world/merge.js';

const PI = Math.PI;

function std(color, roughness = 0.7, metalness = 0.05, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

function addBox(list, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rx) g.rotateX(rx);
  if (ry) g.rotateY(ry);
  if (rz) g.rotateZ(rz);
  g.translate(x, y, z);
  list.push(g);
  return g;
}

function addCylinder(list, rt, rb, h, x, y, z, axis = 'y', seg = 12) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg);
  if (axis === 'x') g.rotateZ(PI / 2);
  if (axis === 'z') g.rotateX(PI / 2);
  g.translate(x, y, z);
  list.push(g);
  return g;
}

function merged(list, material, cast = true, receive = true) {
  if (!list.length) return null;
  const geo = mergeSafe(list, false);
  if (!geo) return null;
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  return mesh;
}

function makeWheel(radius, width, tireMat, rimMat, spokes = 5) {
  const group = new THREE.Group();
  const tire = [];
  addCylinder(tire, radius, radius, width, 0, 0, 0, 'z', 18);
  const tireMesh = merged(tire, tireMat);
  if (tireMesh) group.add(tireMesh);
  const rim = [];
  addCylinder(rim, radius * 0.58, radius * 0.58, width + 0.015, 0, 0, 0, 'z', 14);
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * PI * 2;
    addBox(rim, radius * 0.11, radius * 0.92, width + 0.03, 0, 0, 0, 0, 0, a);
  }
  const rimMesh = merged(rim, rimMat);
  if (rimMesh) group.add(rimMesh);
  return group;
}

/** A small Russian hatchback that stalls on the crossing. Forward is +X. */
export function createHazardCar() {
  const mats = {
    body: std('#c9d1d4', 0.34, 0.42),
    bodyDark: std('#8f9a9f', 0.5, 0.3),
    trim: std('#22292c', 0.72, 0.15),
    glass: std('#13242d', 0.12, 0.35, { transparent: true, opacity: 0.86 }),
    tire: std('#1c1f21', 0.92, 0.02),
    rim: std('#9aa2a6', 0.32, 0.75),
    chrome: std('#c4c9cb', 0.22, 0.85),
    head: new THREE.MeshStandardMaterial({ color: '#fff6dd', emissive: '#ffd99b', emissiveIntensity: 1.6, roughness: 0.25 }),
    tail: new THREE.MeshStandardMaterial({ color: '#b7231f', emissive: '#e2221a', emissiveIntensity: 0.5, roughness: 0.3 }),
    hazard: new THREE.MeshStandardMaterial({ color: '#ffb03a', emissive: '#ff8a12', emissiveIntensity: 0.4, roughness: 0.3 }),
    plate: new THREE.MeshStandardMaterial({ color: '#e9e8e2', roughness: 0.5 })
  };

  const root = new THREE.Group();
  root.name = 'stalled-car';
  const shell = new THREE.Group();
  root.add(shell);

  // Lower body shell.
  const bodyParts = [];
  addBox(bodyParts, 4.0, 0.56, 1.72, 0, 0.68, 0);
  addBox(bodyParts, 3.9, 0.2, 1.78, 0, 0.46, 0);
  // Bonnet shoulders and boot shoulders.
  addBox(bodyParts, 1.15, 0.16, 1.62, 1.42, 0.99, 0);
  addBox(bodyParts, 1.35, 0.16, 1.62, -1.3, 0.99, 0);
  // Wheel arches.
  for (const x of [1.28, -1.28]) {
    for (const z of [-0.86, 0.86]) {
      addBox(bodyParts, 0.92, 0.34, 0.12, x, 0.62, z * 0.97);
    }
  }
  // Cabin pillars and roof.
  addBox(bodyParts, 1.95, 0.08, 1.5, -0.18, 1.58, 0);
  for (const z of [-0.77, 0.77]) {
    addBox(bodyParts, 0.11, 0.62, 0.09, 0.82, 1.28, z, 0, 0, 0.32);
    addBox(bodyParts, 0.13, 0.6, 0.1, -0.42, 1.27, z);
    addBox(bodyParts, 0.09, 0.58, 0.1, -1.14, 1.27, z, 0, 0, -0.3);
  }
  addBox(bodyParts, 0.09, 0.58, 0.1, 0.2, 1.27, -0.78);
  addBox(bodyParts, 0.09, 0.58, 0.1, 0.2, 1.27, 0.78);
  // Mirrors.
  for (const z of [-0.96, 0.96]) {
    addBox(bodyParts, 0.2, 0.12, 0.14, 0.62, 1.05, z);
  }
  // Door handles and sill.
  for (const z of [-0.875, 0.875]) {
    addBox(bodyParts, 0.16, 0.045, 0.05, 0.15, 0.86, z);
    addBox(bodyParts, 0.16, 0.045, 0.05, -0.62, 0.86, z);
    addBox(bodyParts, 3.4, 0.09, 0.06, 0, 0.4, z);
  }
  const bodyMesh = merged(bodyParts, mats.body);
  if (bodyMesh) shell.add(bodyMesh);

  // Boot lid + cabin rear shoulder are part of the body; bonnet is a separate pivot.
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.1, 1.6), mats.body);
  hood.geometry.translate(0.53, 0, 0);
  hood.position.set(0.86, 1.01, 0);
  hood.castShadow = true;
  hood.receiveShadow = true;
  shell.add(hood);

  const trimParts = [];
  addBox(trimParts, 0.16, 0.2, 1.76, 2.03, 0.52, 0);
  addBox(trimParts, 0.16, 0.2, 1.76, -2.03, 0.52, 0);
  addBox(trimParts, 0.06, 0.16, 1.0, 2.06, 0.74, 0);
  for (const z of [-0.86, 0.86]) {
    addBox(trimParts, 1.0, 0.1, 0.08, 0.02, 0.34, z);
  }
  addBox(trimParts, 0.06, 0.06, 1.5, -1.94, 0.62, 0);
  const trimMesh = merged(trimParts, mats.trim);
  if (trimMesh) shell.add(trimMesh);

  // Glasshouse.
  const glassParts = [];
  addBox(glassParts, 0.04, 0.56, 1.38, 0.87, 1.29, 0, 0, 0, 0.3);
  addBox(glassParts, 0.04, 0.54, 1.36, -1.07, 1.28, 0, 0, 0, -0.3);
  for (const z of [-0.795, 0.795]) {
    addBox(glassParts, 0.62, 0.5, 0.03, 0.38, 1.28, z);
    addBox(glassParts, 0.56, 0.5, 0.03, -0.24, 1.28, z);
    addBox(glassParts, 0.52, 0.5, 0.03, -0.86, 1.28, z);
  }
  const glassMesh = merged(glassParts, mats.glass, false, false);
  if (glassMesh) shell.add(glassMesh);

  // Grille, plates, lights.
  const chromeParts = [];
  addBox(chromeParts, 0.05, 0.14, 0.68, 2.055, 0.82, 0);
  addBox(chromeParts, 0.05, 0.05, 0.72, 2.06, 0.9, 0);
  addBox(chromeParts, 0.05, 0.05, 0.72, 2.06, 0.76, 0);
  addBox(chromeParts, 0.04, 0.14, 0.5, 0.2, 1.02, 0.79);
  const chromeMesh = merged(chromeParts, mats.chrome);
  if (chromeMesh) shell.add(chromeMesh);

  const headParts = [];
  for (const z of [-0.62, 0.62]) {
    addBox(headParts, 0.07, 0.18, 0.34, 2.03, 0.84, z);
  }
  const headMesh = merged(headParts, mats.head, false, false);
  if (headMesh) shell.add(headMesh);

  const tailParts = [];
  for (const z of [-0.7, 0.7]) {
    addBox(tailParts, 0.07, 0.24, 0.26, -2.03, 0.86, z);
  }
  const tailMesh = merged(tailParts, mats.tail, false, false);
  if (tailMesh) shell.add(tailMesh);

  // Hazard flashers on all four corners.
  const hazardParts = [];
  for (const x of [2.01, -2.01]) {
    for (const z of [-0.84, 0.84]) {
      addBox(hazardParts, 0.1, 0.1, 0.14, x, 0.68, z);
    }
  }
  addBox(hazardParts, 0.05, 0.08, 0.85, 0.0, 1.63, 0);
  const hazardMesh = merged(hazardParts, mats.hazard, false, false);
  if (hazardMesh) shell.add(hazardMesh);

  const plateParts = [];
  addBox(plateParts, 0.02, 0.13, 0.46, 2.09, 0.54, 0);
  addBox(plateParts, 0.02, 0.13, 0.46, -2.09, 0.62, 0);
  const plateMesh = merged(plateParts, mats.plate, false, false);
  if (plateMesh) shell.add(plateMesh);

  // Roof rack and antenna give the car a recognisable silhouette.
  const rackParts = [];
  for (const z of [-0.62, 0.62]) addBox(rackParts, 1.5, 0.04, 0.04, -0.2, 1.69, z);
  for (const x of [-0.85, -0.2, 0.45]) addBox(rackParts, 0.04, 0.1, 1.28, x, 1.64, 0);
  addCylinder(rackParts, 0.012, 0.02, 0.7, -1.35, 1.98, -0.55, 'y', 6);
  const rackMesh = merged(rackParts, mats.trim);
  if (rackMesh) shell.add(rackMesh);

  const wheels = [];
  for (const x of [1.28, -1.28]) {
    for (const z of [-0.82, 0.82]) {
      const w = makeWheel(0.32, 0.22, mats.tire, mats.rim, 5);
      w.position.set(x, 0.32, z);
      root.add(w);
      wheels.push(w);
    }
  }

  // Hidden crumpled parts that appear after a collision.
  const crashParts = [];
  addBox(crashParts, 0.55, 0.3, 1.45, 1.85, 0.84, 0, 0, 0, -0.35);
  addBox(crashParts, 0.4, 0.24, 1.1, 2.05, 0.66, 0.05, 0.2, 0.15, -0.5);
  addBox(crashParts, 0.5, 0.2, 1.3, 1.35, 1.12, 0, 0, 0, 0.55);
  const crashMesh = merged(crashParts, mats.bodyDark);
  crashMesh.visible = false;
  shell.add(crashMesh);

  const state = { damaged: false };

  return {
    group: root,
    mats,
    wheels,
    deform(amount = 1) {
      state.damaged = true;
      const a = Math.min(1, Math.max(0, amount));
      crashMesh.visible = a > 0.15;
      hood.rotation.z = 0.36 * a;
      hood.position.y = 1.01 + 0.06 * a;
      hood.position.x = 0.86 - 0.12 * a;
      hood.scale.set(1 - 0.22 * a, 1, 1 - 0.06 * a);
      trimMesh.position.x = -0.18 * a;
      trimMesh.rotation.z = 0.025 * a;
      glassMesh.position.x = -0.04 * a;
      glassMesh.rotation.y = 0.03 * a;
      shell.rotation.z = -0.035 * a;
      shell.position.y = -0.05 * a;
      wheels[0].rotation.y = 0.34 * a;
      wheels[1].rotation.y = -0.28 * a;
    },
    setHazard(on) {
      mats.hazard.emissiveIntensity = on ? 3.4 : 0.4;
      mats.head.emissiveIntensity = on ? 1.6 : 0.9;
      mats.tail.emissiveIntensity = on ? 2.2 : 0.4;
    },
    setBrakeLights(on) {
      mats.tail.emissiveIntensity = on ? 2.6 : 0.4;
    }
  };
}

/** Flatbed tow truck with a crane and amber beacon. Forward is +X. */
export function createTowTruck() {
  const mats = {
    white: std('#e6e4dc', 0.42, 0.15),
    orange: std('#d97a1f', 0.5, 0.12),
    orangeBright: std('#f09a2a', 0.42, 0.15),
    dark: std('#242b2e', 0.78, 0.2),
    steel: std('#6f7779', 0.42, 0.62),
    glass: std('#14262e', 0.12, 0.4, { transparent: true, opacity: 0.86 }),
    tire: std('#1b1e20', 0.92, 0.02),
    rim: std('#8f979a', 0.36, 0.7),
    head: new THREE.MeshStandardMaterial({ color: '#fff5da', emissive: '#ffe0a4', emissiveIntensity: 1.5, roughness: 0.3 }),
    beacon: new THREE.MeshStandardMaterial({ color: '#ffc247', emissive: '#ff9412', emissiveIntensity: 0.5, roughness: 0.3 })
  };

  const root = new THREE.Group();
  root.name = 'tow-truck';

  const darkParts = [];
  addBox(darkParts, 6.1, 0.32, 1.7, 0, 0.78, 0);
  addBox(darkParts, 0.16, 0.3, 2.0, 3.06, 0.62, 0);
  addBox(darkParts, 0.1, 0.35, 1.4, 3.1, 0.86, 0);
  // Deck.
  addBox(darkParts, 4.15, 0.16, 2.2, -1.05, 1.26, 0);
  // Deck sideboards.
  for (const z of [-1.08, 1.08]) {
    addBox(darkParts, 4.0, 0.34, 0.08, -1.08, 1.5, z);
  }
  addBox(darkParts, 0.08, 0.34, 2.2, -3.1, 1.5, 0);
  const darkMesh = merged(darkParts, mats.dark);

  const whiteParts = [];
  // Cab body and roof.
  addBox(whiteParts, 2.05, 1.42, 2.12, 1.92, 1.72, 0);
  addBox(whiteParts, 1.72, 0.56, 2.06, 1.72, 2.6, 0);
  addBox(whiteParts, 1.2, 0.2, 2.1, 1.48, 2.94, 0);
  // Front nose.
  addBox(whiteParts, 0.34, 0.92, 2.06, 3.0, 1.36, 0);
  // Door frames.
  for (const z of [-1.07, 1.07]) {
    addBox(whiteParts, 1.25, 0.94, 0.05, 1.78, 1.9, z);
    addBox(whiteParts, 0.95, 0.42, 0.06, 1.66, 2.72, z);
  }
  const whiteMesh = merged(whiteParts, mats.white);

  const orangeParts = [];
  for (const z of [-1.075, 1.075]) {
    addBox(orangeParts, 2.3, 0.34, 0.06, 1.74, 1.18, z);
    addBox(orangeParts, 1.1, 0.1, 0.07, 1.72, 2.4, z);
  }
  addBox(orangeParts, 0.08, 0.3, 2.1, 3.18, 1.05, 0);
  // Hazard boards along the deck.
  for (const z of [-1.14, 1.14]) {
    for (let i = 0; i < 6; i++) {
      addBox(orangeParts, 0.3, 0.3, 0.04, -2.85 + i * 0.68, 1.5, z + (z > 0 ? 0.02 : -0.02), 0, 0, i % 2 ? 0.5 : -0.5);
    }
  }
  const orangeMesh = merged(orangeParts, mats.orangeBright);

  const glassParts = [];
  addBox(glassParts, 0.05, 0.68, 1.82, 2.96, 2.28, 0, 0, 0, -0.16);
  for (const z of [-1.085, 1.085]) {
    addBox(glassParts, 0.86, 0.54, 0.03, 1.95, 2.3, z);
  }
  addBox(glassParts, 0.05, 0.5, 1.8, 0.86, 2.3, 0);
  const glassMesh = merged(glassParts, mats.glass, false, false);

  const steelParts = [];
  // Crane mast and boom behind the cab.
  addBox(steelParts, 0.34, 1.55, 0.34, -0.35, 2.0, 0);
  addBox(steelParts, 0.22, 0.22, 0.22, -0.35, 2.8, 0);
  addBox(steelParts, 2.6, 0.2, 0.26, -1.35, 2.72, 0, 0, 0, 0.22);
  addBox(steelParts, 0.2, 0.5, 0.7, -2.64, 2.44, 0);
  // Stabiliser legs.
  for (const z of [-1.12, 1.12]) {
    addBox(steelParts, 0.16, 0.75, 0.16, -2.55, 0.72, z);
    addBox(steelParts, 0.5, 0.08, 0.5, -2.55, 0.36, z);
  }
  for (const x of [2.35, -2.05]) {
    addBox(steelParts, 1.1, 0.2, 0.18, x, 1.0, 1.02);
    addBox(steelParts, 1.1, 0.2, 0.18, x, 1.0, -1.02);
  }
  const steelMesh = merged(steelParts, mats.steel);

  const headParts = [];
  for (const z of [-0.72, 0.72]) addBox(headParts, 0.06, 0.26, 0.38, 3.19, 1.12, z);
  const headMesh = merged(headParts, mats.head, false, false);

  const beaconParts = [];
  addBox(beaconParts, 1.1, 0.17, 0.3, 1.5, 3.12, 0);
  const beaconMesh = merged(beaconParts, mats.beacon, false, false);

  if (darkMesh) root.add(darkMesh);
  if (whiteMesh) root.add(whiteMesh);
  if (orangeMesh) root.add(orangeMesh);
  if (glassMesh) root.add(glassMesh);
  if (steelMesh) root.add(steelMesh);
  if (headMesh) root.add(headMesh);
  if (beaconMesh) root.add(beaconMesh);

  const wheels = [];
  for (const x of [2.25, -1.9]) {
    for (const z of [-0.98, 0.98]) {
      const w = makeWheel(0.45, 0.3, mats.tire, mats.rim, 6);
      w.position.set(x, 0.45, z);
      root.add(w);
      wheels.push(w);
    }
  }
  return {
    group: root,
    mats,
    wheels,
    setBeacon(on) {
      mats.beacon.emissiveIntensity = on ? 4.2 : 0.5;
    }
  };
}

/** Road worker / driver standing next to the car and waving. */
export function createPerson() {
  const group = new THREE.Group();
  const vest = new THREE.MeshStandardMaterial({ color: '#ef8a22', roughness: 0.85, emissive: '#6b3207', emissiveIntensity: 0.25 });
  const stripe = new THREE.MeshStandardMaterial({ color: '#e9e7df', roughness: 0.6, emissive: '#83817a', emissiveIntensity: 0.35 });
  const cloth = new THREE.MeshStandardMaterial({ color: '#2e3a45', roughness: 0.95 });
  const skin = new THREE.MeshStandardMaterial({ color: '#d6a487', roughness: 0.9 });
  const hat = new THREE.MeshStandardMaterial({ color: '#f2f0e8', roughness: 0.6 });

  const legsParts = [];
  addBox(legsParts, 0.2, 0.8, 0.24, -0.13, 0.42, 0);
  addBox(legsParts, 0.2, 0.8, 0.24, 0.13, 0.42, 0);
  addBox(legsParts, 0.22, 0.16, 0.34, -0.13, 0.08, 0.04);
  addBox(legsParts, 0.22, 0.16, 0.34, 0.13, 0.08, 0.04);
  const legs = merged(legsParts, cloth);
  if (legs) group.add(legs);

  const torsoParts = [];
  addBox(torsoParts, 0.52, 0.62, 0.3, 0, 1.16, 0);
  addBox(torsoParts, 0.12, 0.88, 0.33, 0.24, 1.16, 0);
  addBox(torsoParts, 0.12, 0.88, 0.33, -0.24, 1.16, 0);
  const torso = merged(torsoParts, vest);
  if (torso) group.add(torso);

  const stripeParts = [];
  addBox(stripeParts, 0.54, 0.07, 0.025, 0, 1.02, 0.16);
  addBox(stripeParts, 0.54, 0.07, 0.025, 0, 1.3, 0.16);
  addBox(stripeParts, 0.54, 0.07, 0.025, 0, 1.02, -0.16);
  addBox(stripeParts, 0.54, 0.07, 0.025, 0, 1.3, -0.16);
  const stripes = merged(stripeParts, stripe, false, false);
  if (stripes) group.add(stripes);

  const headParts = [];
  addCylinder(headParts, 0.135, 0.15, 0.3, 0, 1.68, 0, 'y', 10);
  const head = merged(headParts, skin);
  if (head) group.add(head);

  const hatParts = [];
  addCylinder(hatParts, 0.15, 0.16, 0.13, 0, 1.86, 0, 'y', 10);
  addBox(hatParts, 0.34, 0.03, 0.38, 0, 1.8, 0.06);
  const hatMesh = merged(hatParts, hat);
  if (hatMesh) group.add(hatMesh);

  // Static arm.
  const armParts = [];
  addBox(armParts, 0.15, 0.62, 0.17, -0.34, 1.2, 0, 0, 0, 0.12);
  const armLeft = merged(armParts, cloth);
  if (armLeft) group.add(armLeft);

  // Waving arm pivots at the shoulder.
  const arm = new THREE.Group();
  arm.position.set(0.3, 1.42, 0);
  const armGeos = [];
  addBox(armGeos, 0.14, 0.62, 0.16, 0.06, 0.3, 0, 0, 0, -0.25);
  addBox(armGeos, 0.12, 0.16, 0.13, 0.16, 0.66, 0);
  const armMesh = merged(armGeos, cloth);
  if (armMesh) arm.add(armMesh);
  const handGeos = [];
  addBox(handGeos, 0.11, 0.16, 0.12, 0.2, 0.78, 0);
  const hand = merged(handGeos, skin);
  if (hand) arm.add(hand);
  arm.rotation.z = -0.4;
  group.add(arm);

  return { group, arm, setVisible(v) { group.visible = v; } };
}
