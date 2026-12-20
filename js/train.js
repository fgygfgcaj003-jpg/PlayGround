// Detailed ER2-style electric multiple unit: body, cab interior, doors, pantograph, physics.
import * as THREE from 'three';
import { MeshBuilder, PALETTE, clamp, damp, makeSprite, glowTexture, plateTexture, signTexture, lerp } from './assets.js';
import { RAIL_TOP } from './route.js';

const CAR_LEN = 19.6;
const CAR_GAP = 0.62;
const CAR_PITCH = CAR_LEN + CAR_GAP;
const WHEEL_R = 0.5;
const HALF = CAR_LEN / 2;

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function gaugeTexture({ label, unit, min, max, major, minor, color = '#e8dfc8' }) {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#171a1a'; g.beginPath(); g.arc(128, 128, 124, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#8f8a7c'; g.lineWidth = 6; g.beginPath(); g.arc(128, 128, 120, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = '#0a0b0b'; g.lineWidth = 12; g.beginPath(); g.arc(128, 128, 112, 0, Math.PI * 2); g.stroke();
    const a0 = (120 * Math.PI) / 180;
    const a1 = (-120 * Math.PI) / 180;
    for (let v = min; v <= max + 1e-6; v += minor) {
      const t = (v - min) / (max - min);
      const a = a0 + (a1 - a0) * t;
      const isMajor = Math.abs(v / major - Math.round(v / major)) < 1e-6;
      const r1 = isMajor ? 92 : 102;
      g.strokeStyle = isMajor ? color : 'rgba(220,210,190,0.6)';
      g.lineWidth = isMajor ? 5 : 2.5;
      g.beginPath();
      g.moveTo(128 + Math.cos(a) * r1, 128 + Math.sin(a) * r1);
      g.lineTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112);
      g.stroke();
      if (isMajor) {
        g.fillStyle = color;
        g.font = 'bold 23px "Arial Narrow", Arial, sans-serif';
        g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(String(Math.round(v)), 128 + Math.cos(a) * 74, 128 + Math.sin(a) * 74);
      }
    }
    g.fillStyle = color;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = 'bold 22px "Arial Narrow", Arial, sans-serif';
    g.fillText(label, 128, 168);
    g.font = '600 15px "Arial Narrow", Arial, sans-serif';
    g.fillStyle = 'rgba(220,210,190,0.72)';
    g.fillText(unit, 128, 190);
    g.fillStyle = '#c8342a';
    g.beginPath(); g.arc(128, 128, 5, 0, Math.PI * 2); g.fill();
  });
}

function routeBoardTexture(num, dest) {
  return canvasTex(512, 96, (g, w, h) => {
    g.fillStyle = '#121313'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#3a3a36'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
    g.fillStyle = '#ffcf7a';
    g.font = 'bold 54px "Arial Narrow", Arial, sans-serif';
    g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText(num, 22, h / 2 + 2);
    g.fillStyle = '#efe6cf';
    g.font = 'bold 42px "Arial Narrow", Arial, sans-serif';
    g.textAlign = 'right';
    g.fillText(dest, w - 20, h / 2 + 2);
  });
}

export function createTrainMaterials() {
  const std = (color, roughness = 0.8, metalness = 0.05, extra = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  return {
    body: std(0xe4d8bd, 0.62, 0.12),
    bodyShade: std(0xcabda0, 0.7, 0.1),
    red: std(0xa4281e, 0.62, 0.12),
    redDark: std(0x771c15, 0.7, 0.1),
    roof: std(0x8d908d, 0.72, 0.25),
    roofDark: std(0x6a6d6b, 0.8, 0.2),
    under: std(0x2c2e2e, 0.85, 0.2),
    bogie: std(0x35383a, 0.8, 0.25),
    bogieLight: std(0x565a5c, 0.7, 0.35),
    steel: std(0x9fa2a2, 0.42, 0.75),
    chrome: std(0xc6c8c4, 0.28, 0.85),
    rubber: std(0x191a1a, 0.95, 0),
    glassDark: std(0x1d2a33, 0.16, 0.6, { emissive: 0x0b1418, emissiveIntensity: 0.5 }),
    glassClear: new THREE.MeshPhysicalMaterial({
      color: 0xbcd2da, roughness: 0.06, metalness: 0.05, transparent: true,
      opacity: 0.22, side: THREE.DoubleSide, depthWrite: false,
    }),
    interior: std(0xcfc4aa, 0.9, 0.02),
    interiorDark: std(0x6e6656, 0.9, 0.03),
    dash: std(0x232625, 0.8, 0.1),
    seat: std(0x5b3f2e, 0.9, 0.03),
    seatDark: std(0x3d2b20, 0.9, 0.03),
    headlight: new THREE.MeshBasicMaterial({ color: 0xfff3cd }),
    taillight: new THREE.MeshBasicMaterial({ color: 0xff2c1e }),
    marker: new THREE.MeshBasicMaterial({ color: 0xffd9a0 }),
    insulator: std(0x9b5a3a, 0.55, 0.05),
    plate: std(0xe7e1cf, 0.7, 0.05),
    numberPlate: new THREE.MeshStandardMaterial({ map: plateTexture('ЭР2-1234'), roughness: 0.7 }),
    gaugeSpeed: new THREE.MeshBasicMaterial({ map: gaugeTexture({ label: 'СКОРОСТЬ', unit: 'км/ч', min: 0, max: 120, major: 20, minor: 10 }) }),
    gaugeBrake: new THREE.MeshBasicMaterial({ map: gaugeTexture({ label: 'ТОРМОЗ', unit: 'кгс/см²', min: 0, max: 6, major: 1, minor: 0.5 }) }),
    gaugeVolt: new THREE.MeshBasicMaterial({ map: gaugeTexture({ label: 'СЕТЬ', unit: 'В', min: 0, max: 4000, major: 1000, minor: 500 }) }),
    gaugeAmp: new THREE.MeshBasicMaterial({ map: gaugeTexture({ label: 'ТОК', unit: 'А', min: 0, max: 600, major: 100, minor: 50 }) }),
    needle: new THREE.MeshBasicMaterial({ color: 0xff6a3a }),
    cabLight: new THREE.MeshBasicMaterial({ color: 0xffe0a8 }),
  };
}

function addRoundedRoof(b, mat, y, len) {
  const g = new THREE.CylinderGeometry(1.52, 1.52, len, 20, 1, false);
  g.rotateX(Math.PI / 2);
  g.scale(1, 0.3, 1);
  const m = new THREE.Matrix4().compose(new THREE.Vector3(0, y, 0), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1));
  b.add(g, mat, m);
}

function buildNose(M, { tail = false, lead = false } = {}) {
  const group = new THREE.Group();
  const b = new MeshBuilder();
  const glassMat = tail ? M.glassDark : M.glassClear;
  // front wall — the lead car gets a real windshield opening so the cab view is clear
  if (tail) {
    b.box(2.92, 2.6, 0.14, M.body, 0, 2.72, -9.72);
  } else {
    // apron below the windshield
    b.box(2.92, 1.42, 0.14, M.body, 0, 2.11, -9.72);
    // corner pillars
    b.box(0.36, 1.2, 0.14, M.body, -1.28, 3.24, -9.72);
    b.box(0.36, 1.2, 0.14, M.body, 1.28, 3.24, -9.72);
    // header above the windshield
    b.box(2.92, 0.3, 0.14, M.body, 0, 3.85, -9.72);
  }
  // lower sloped panel
  b.box(2.92, 1.0, 0.12, M.body, 0, 1.72, -9.79, 0.16, 0, 0);
  // upper band above the windshield
  b.box(2.92, 0.34, 0.12, M.body, 0, 3.93, -9.74);
  // windshield panes
  b.box(1.18, 0.98, 0.035, glassMat, -0.65, 3.24, -9.83, -0.07, 0, 0);
  b.box(1.18, 0.98, 0.035, glassMat, 0.65, 3.24, -9.83, -0.07, 0, 0);
  // windshield seals + center pillar
  b.box(2.62, 0.08, 0.09, M.rubber, 0, 3.78, -9.84);
  b.box(2.62, 0.08, 0.09, M.rubber, 0, 2.72, -9.84);
  b.box(0.1, 1.1, 0.09, M.rubber, 0, 3.24, -9.84);
  b.box(0.08, 1.1, 0.09, M.rubber, -1.28, 3.24, -9.84);
  b.box(0.08, 1.1, 0.09, M.rubber, 1.28, 3.24, -9.84);
  // red livery band around nose
  b.box(2.95, 0.34, 0.1, M.red, 0, 1.55, -9.86);
  // buffer beam
  b.box(3.0, 0.28, 0.24, M.redDark, 0, 1.02, -9.88);
  b.box(2.5, 0.1, 0.3, M.black, 0, 1.18, -9.9);
  // buffers
  b.cyl(0.14, 0.14, 0.32, 12, M.steel, -0.86, 1.16, -10.02, Math.PI / 2, 0, 0);
  b.cyl(0.14, 0.14, 0.32, 12, M.steel, 0.86, 1.16, -10.02, Math.PI / 2, 0, 0);
  // coupler
  b.box(0.34, 0.28, 0.5, M.under, 0, 1.02, -10.06);
  b.cyl(0.1, 0.1, 0.5, 8, M.steel, 0, 1.02, -10.2, Math.PI / 2, 0, 0);
  // headlights
  const lightMat = tail ? M.taillight : M.headlight;
  b.cyl(0.17, 0.17, 0.1, 16, lightMat, -0.98, 2.18, -9.92, Math.PI / 2, 0, 0);
  b.cyl(0.17, 0.17, 0.1, 16, lightMat, 0.98, 2.18, -9.92, Math.PI / 2, 0, 0);
  b.cyl(0.12, 0.12, 0.08, 14, lightMat, 0, 3.9, -9.83, Math.PI / 2, 0, 0);
  b.cyl(0.22, 0.22, 0.06, 16, M.rubber, -0.98, 2.18, -9.9, Math.PI / 2, 0, 0);
  b.cyl(0.22, 0.22, 0.06, 16, M.rubber, 0.98, 2.18, -9.9, Math.PI / 2, 0, 0);
  // marker lights
  if (!tail) {
    b.cyl(0.06, 0.06, 0.06, 10, M.marker, -1.3, 1.95, -9.91, Math.PI / 2, 0, 0);
    b.cyl(0.06, 0.06, 0.06, 10, M.marker, 1.3, 1.95, -9.91, Math.PI / 2, 0, 0);
  }
  // destination board recess (above the windshield glass)
  b.box(1.85, 0.3, 0.08, M.black, 0, 3.94, -9.8);
  // handrails
  b.box(0.04, 1.2, 0.04, M.chrome, -1.34, 2.1, -9.82);
  b.box(0.04, 1.2, 0.04, M.chrome, 1.34, 2.1, -9.82);
  // wipers
  b.box(0.035, 0.72, 0.035, M.rubber, -0.72, 3.05, -9.86, 0, 0, -0.55);
  b.box(0.035, 0.72, 0.035, M.rubber, 0.6, 3.02, -9.86, 0, 0, -0.62);
  // steps
  b.box(0.5, 0.08, 0.42, M.steel, -1.15, 1.05, -9.55);
  b.box(0.5, 0.08, 0.42, M.steel, 1.15, 1.05, -9.55);
  // number plate
  b.box(0.6, 0.16, 0.03, M.plate, 0, 1.85, -9.86);
  b.build(group, { castShadow: true, receiveShadow: true });

  // destination sign
  if (!tail) {
    const boardMat = new THREE.MeshBasicMaterial({ map: routeBoardTexture('6302', 'СОЛНЕЧНАЯ'), toneMapped: false });
    const board = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.34), boardMat);
    board.position.set(0, 3.94, -9.845);
    board.rotation.y = Math.PI;
    group.add(board);
  }
  // number decal
  const numMat = new THREE.MeshStandardMaterial({ map: plateTexture('ЭР2-1234', { w: 512, h: 96 }), roughness: 0.7 });
  const decal = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.16), numMat);
  decal.position.set(0, 1.85, -9.878);
  decal.rotation.y = Math.PI;
  group.add(decal);

  // glow sprites at head/tail lights
  const glow = glowTexture(tail ? '#ff3a26' : '#ffe6b0');
  const sprites = [];
  for (const x of [-0.98, 0.98]) {
    const sp = makeSprite(glow, tail ? 0xff2c1e : 0xffe2a8, 1.25, 0.75);
    sp.position.set(x, 2.18, -9.98);
    group.add(sp);
    sprites.push(sp);
  }
  group.userData.glowSprites = sprites;
  return group;
}

function buildDoorLeaf(M, side) {
  const group = new THREE.Group();
  const b = new MeshBuilder();
  b.box(0.09, 2.15, 1.08, M.body, 0, 0, 0);
  b.box(0.1, 0.12, 1.08, M.bodyShade, 0, 1.02, 0);
  b.box(0.11, 0.12, 1.08, M.bodyShade, 0, -1.02, 0);
  b.box(0.03, 0.78, 0.82, M.glassDark, side * 0.06, 0.42, 0);
  b.box(0.05, 0.06, 0.2, M.chrome, side * 0.08, -0.15, 0.32);
  b.box(0.03, 0.5, 0.04, M.rubber, side * 0.06, -0.55, -0.48);
  b.build(group, { castShadow: true, receiveShadow: true });
  return group;
}

function buildCabInterior(M, carGroup) {
  const g = new THREE.Group();
  const b = new MeshBuilder();
  const zc = -7.45;
  // floor, ceiling, walls
  b.box(2.7, 0.1, 4.6, M.interiorDark, 0, 1.34, zc);
  b.box(2.7, 0.07, 4.6, M.interior, 0, 3.94, zc);
  // Side walls with real window openings (sill, header, pillars).
  for (const side of [-1, 1]) {
    b.box(0.07, 1.14, 4.6, M.interior, side * 1.38, 1.955, zc);
    b.box(0.07, 0.32, 4.6, M.interior, side * 1.38, 3.775, zc);
    for (const z of [-9.55, -7.95, -6.35, -5.2]) {
      b.box(0.07, 1.1, 0.16, M.interiorDark, side * 1.38, 3.07, z);
    }
  }
  // rear partition with doorway
  b.box(1.0, 2.55, 0.08, M.interior, -0.85, 2.66, -5.15);
  b.box(1.0, 2.55, 0.08, M.interior, 0.85, 2.66, -5.15);
  b.box(0.7, 0.65, 0.08, M.interior, 0, 3.6, -5.15);
  b.box(0.7, 2.0, 0.06, M.interiorDark, 0, 2.35, -5.1);
  // dashboard
  b.box(2.66, 0.42, 0.72, M.dash, 0, 2.35, -8.75);
  b.box(2.66, 0.06, 0.9, M.dash, 0, 2.58, -8.7, 0.13, 0, 0);
  b.box(2.6, 0.12, 0.1, M.interiorDark, 0, 2.12, -8.4);
  // gauge pod (kept low on the dash so the driver can see the line ahead)
  b.box(1.62, 0.58, 0.1, M.dash, -0.2, 2.66, -8.4, -0.12, 0, 0);
  b.box(1.7, 0.05, 0.16, M.interiorDark, -0.2, 2.96, -8.35);
  // small side sun visors (kept clear of the central sightline)
  b.box(0.95, 0.07, 0.26, M.interiorDark, -0.72, 3.9, -9.5, -0.14, 0, 0);
  b.box(0.95, 0.07, 0.26, M.interiorDark, 0.72, 3.9, -9.5, -0.14, 0, 0);
  // seat
  b.box(0.62, 0.14, 0.62, M.seat, 0.78, 1.92, -6.95);
  b.box(0.62, 0.8, 0.14, M.seat, 0.78, 2.32, -6.64, -0.1, 0, 0);
  b.box(0.1, 0.35, 0.5, M.seatDark, 0.46, 2.02, -6.95);
  b.box(0.1, 0.35, 0.5, M.seatDark, 1.1, 2.02, -6.95);
  // controller pedestal
  b.box(0.34, 0.72, 0.4, M.dash, -0.35, 2.0, -7.7);
  b.box(0.28, 0.08, 0.32, M.interiorDark, -0.35, 2.38, -7.7);
  // brake valve base
  b.box(0.26, 0.6, 0.3, M.dash, 0.85, 2.0, -7.55);
  // radio
  b.box(0.52, 0.34, 0.22, M.interiorDark, -0.95, 2.94, -6.35);
  b.box(0.1, 0.1, 0.03, M.black, -1.05, 2.99, -6.24);
  b.box(0.1, 0.1, 0.03, M.black, -0.85, 2.99, -6.24);
  b.box(0.03, 0.02, 0.4, M.chrome, -0.7, 3.2, -6.35, 0, 0, 0.2);
  // fire extinguisher
  b.cyl(0.1, 0.1, 0.55, 12, M.redDark, -1.25, 2.0, -5.75);
  b.cyl(0.04, 0.04, 0.12, 8, M.black, -1.25, 2.32, -5.75);
  // first aid box
  b.box(0.36, 0.26, 0.1, M.plate, 1.25, 3.0, -5.8);
  // thermos and cup on dash
  b.cyl(0.055, 0.055, 0.26, 12, M.chrome, 1.05, 2.74, -8.45);
  b.cyl(0.045, 0.04, 0.08, 10, M.plate, 0.86, 2.66, -8.4);
  // papers
  b.box(0.34, 0.012, 0.24, M.plate, 0.2, 2.62, -8.55, 0, 0.2, 0);
  // mirror
  b.box(0.22, 0.16, 0.03, M.glassDark, -1.1, 3.4, -8.95);
  // ceiling lamp
  b.box(0.5, 0.04, 0.16, M.cabLight, 0, 3.9, -7.2);
  b.build(g, { castShadow: false, receiveShadow: true });

  // gauge faces + needles
  const gaugeDefs = [
    { x: -0.72, y: 2.68, mat: M.gaugeVolt, key: 'volt' },
    { x: -0.2, y: 2.68, mat: M.gaugeSpeed, key: 'speed' },
    { x: 0.34, y: 2.68, mat: M.gaugeBrake, key: 'brake' },
    { x: 0.84, y: 2.68, mat: M.gaugeAmp, key: 'amp' },
  ];
  const needles = {};
  for (const d of gaugeDefs) {
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.135, 28), d.mat);
    face.position.set(d.x, d.y, -8.345);
    g.add(face);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.014, 6, 28), M.chrome);
    ring.position.set(d.x, d.y, -8.34);
    g.add(ring);
    const pivot = new THREE.Group();
    pivot.position.set(d.x, d.y, -8.33);
    const needle = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.11, 0.008), M.needle);
    needle.position.y = 0.048;
    pivot.add(needle);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.012, 10), M.chrome);
    cap.rotation.x = Math.PI / 2;
    pivot.add(cap);
    g.add(pivot);
    needles[d.key] = pivot;
  }

  // controller lever
  const throttlePivot = new THREE.Group();
  throttlePivot.position.set(-0.35, 2.44, -7.7);
  const throttleArm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.06), M.chrome);
  throttleArm.position.y = 0.18;
  throttlePivot.add(throttleArm);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 8), M.black);
  knob.position.y = 0.37;
  throttlePivot.add(knob);
  g.add(throttlePivot);

  // brake handle
  const brakePivot = new THREE.Group();
  brakePivot.position.set(0.85, 2.42, -7.55);
  const brakeArm = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.34, 0.05), M.red);
  brakeArm.position.y = 0.17;
  brakePivot.add(brakeArm);
  const brakeKnob = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 8), M.redDark);
  brakeKnob.position.y = 0.35;
  brakePivot.add(brakeKnob);
  g.add(brakePivot);

  // side windows (transparent) inside cab
  for (const side of [-1, 1]) {
    for (const z of [-8.75, -7.15, -5.72]) {
      const w = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 1.02), M.glassClear);
      w.position.set(side * 1.43, 3.07, z);
      w.rotation.y = side * Math.PI / 2;
      g.add(w);
    }
  }

  const lamp = new THREE.PointLight(0xffc98a, 0.85, 5.5, 2);
  lamp.position.set(0, 3.55, -7.2);
  g.add(lamp);

  carGroup.add(g);
  return { group: g, needles, throttlePivot, brakePivot, lamp };
}

export function buildCarModel(M, { lead = false, tail = false, number = '1234', livery = 'cream' } = {}) {
  const group = new THREE.Group();
  const b = new MeshBuilder();

  // underframe
  b.box(2.7, 0.55, 18.4, M.under, 0, 0.82, 0);
  b.box(2.4, 0.24, 17.6, M.bogie, 0, 0.56, 0);
  // body
  if (lead) {
    // Passenger saloon behind the cab partition.
    b.box(2.96, 2.9, 14.75, M.body, 0, 2.55, 2.225);
    // Cab shell: solid lower apron under the windows, roof header, and pillars.
    b.box(2.96, 1.55, 4.45, M.body, 0, 1.875, -7.375);
    b.box(2.96, 0.28, 4.45, M.body, 0, 3.86, -7.375);
    for (const side of [-1, 1]) {
      for (const z of [-9.42, -7.42, -5.28]) {
        b.box(0.2, 1.1, 0.2, M.body, side * 1.39, 3.17, z);
      }
      b.box(0.12, 0.07, 4.3, M.body, side * 1.42, 2.64, -7.4);
      b.box(0.12, 0.07, 4.3, M.body, side * 1.42, 3.72, -7.4);
    }
  } else {
    b.box(2.96, 2.9, 19.2, M.body, 0, 2.55, 0);
  }
  b.box(3.0, 0.34, 19.24, M.red, 0, 1.56, 0);
  b.box(3.0, 0.12, 19.24, M.redDark, 0, 1.32, 0);
  b.box(2.98, 0.16, 19.2, M.bodyShade, 0, 1.16, 0);
  // roof
  addRoundedRoof(b, M.roof, 4.02, 19.2);
  // roof ribs and equipment
  for (let z = -8.4; z <= 8.4; z += 2.4) {
    b.box(2.9, 0.06, 0.12, M.roofDark, 0, 4.42, z);
  }
  b.box(1.1, 0.22, 2.2, M.roofDark, 0, 4.52, 2.2);
  b.box(0.9, 0.16, 1.5, M.roofDark, 0, 4.5, 6.3);
  b.box(0.5, 0.12, 0.7, M.roofDark, 0, 4.5, -6.6);
  // roof insulators
  for (const z of [-3.4, 0.4, 4.8]) {
    b.cyl(0.09, 0.11, 0.24, 10, M.insulator, 0.55, 4.5, z);
    b.cyl(0.09, 0.11, 0.24, 10, M.insulator, -0.55, 4.5, z);
  }
  // windows
  for (const side of [-1, 1]) {
    for (let z = -8.7; z <= 8.71; z += 1.55) {
      if (Math.abs(z) > 4.55 && Math.abs(z) < 6.55) continue;
      // The lead car's cab has its own glazed openings built in buildCabInterior.
      if (lead && z < -5.2) continue;
      b.box(0.045, 1.16, 1.32, M.rubber, side * 1.485, 2.95, z);
      b.box(0.06, 0.98, 1.14, M.glassDark, side * 1.5, 2.95, z);
      b.box(0.07, 0.05, 1.14, M.chrome, side * 1.5, 3.45, z);
      b.box(0.07, 0.05, 1.14, M.chrome, side * 1.5, 2.46, z);
    }
    // door recesses
    for (const z of [-5.5, 5.5]) {
      b.box(0.07, 2.25, 1.2, M.interiorDark, side * 1.47, 2.28, z);
      b.box(0.34, 0.1, 1.15, M.steel, side * 1.64, 1.12, z);
      b.box(0.08, 0.5, 1.2, M.bodyShade, side * 1.5, 1.34, z);
    }
  }
  // end walls / gangways (the cab ends with the nose have no gangway)
  for (const z of [-HALF + 0.1, HALF - 0.1]) {
    if (lead && z < 0) continue;
    if (tail && z > 0) continue;
    b.box(2.4, 2.4, 0.16, M.rubber, 0, 2.4, z);
    b.box(2.1, 1.9, 0.1, M.under, 0, 2.35, z + Math.sign(z) * 0.06);
  }
  // side number plates
  for (const side of [-1, 1]) {
    b.box(0.9, 0.2, 0.03, M.plate, side * 1.51, 2.0, -7.8);
    b.box(0.9, 0.2, 0.03, M.plate, side * 1.51, 2.0, 7.8);
  }
  // bogies
  for (const bz of [-6.5, 6.5]) {
    b.box(2.35, 0.42, 3.1, M.bogie, 0, 0.74, bz);
    b.box(2.5, 0.16, 0.5, M.bogieLight, 0, 0.9, bz - 1.25);
    b.box(2.5, 0.16, 0.5, M.bogieLight, 0, 0.9, bz + 1.25);
    for (const sx of [-1, 1]) {
      b.box(0.28, 0.3, 0.42, M.bogieLight, sx * 1.12, 0.66, bz - 1.05);
      b.box(0.28, 0.3, 0.42, M.bogieLight, sx * 1.12, 0.66, bz + 1.05);
      b.cyl(0.1, 0.1, 0.55, 10, M.steel, sx * 1.2, 0.68, bz - 0.3, 0, 0, Math.PI / 2);
      b.cyl(0.1, 0.1, 0.55, 10, M.steel, sx * 1.2, 0.68, bz + 0.3, 0, 0, Math.PI / 2);
    }
    b.box(0.3, 0.26, 0.5, M.under, 0, 0.8, bz + 1.6);
    b.box(0.6, 0.12, 0.8, M.bogieLight, 0, 0.62, bz);
    // brake cylinders
    b.cyl(0.16, 0.16, 0.5, 10, M.steel, -0.9, 0.78, bz, 0, 0, Math.PI / 2);
    b.cyl(0.16, 0.16, 0.5, 10, M.steel, 0.9, 0.78, bz, 0, 0, Math.PI / 2);
  }
  // couplers
  for (const z of [-HALF, HALF]) {
    b.box(0.32, 0.26, 0.42, M.under, 0, 1.02, z + Math.sign(z) * 0.22);
    b.cyl(0.09, 0.09, 0.45, 8, M.steel, 0, 1.02, z + Math.sign(z) * 0.45, Math.PI / 2, 0, 0);
  }
  // antenna
  b.box(0.02, 0.7, 0.02, M.chrome, 0.4, 4.8, 7.2);
  // horn
  b.cyl(0.08, 0.11, 0.5, 10, M.chrome, 0, 4.72, -8.4, Math.PI / 2, 0, 0);
  b.build(group, { castShadow: true, receiveShadow: true });

  // side number decals
  const numMat = new THREE.MeshStandardMaterial({ map: plateTexture(`ЭР2-${number}`, { w: 512, h: 96 }), roughness: 0.7 });
  for (const side of [-1, 1]) {
    for (const z of [-7.8, 7.8]) {
      const decal = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.18), numMat);
      decal.position.set(side * 1.525, 2.0, z);
      decal.rotation.y = side * Math.PI / 2;
      group.add(decal);
    }
  }

  // nose(s)
  const noses = [];
  if (lead) {
    const nose = buildNose(M, { lead: true });
    group.add(nose);
    noses.push(nose);
  }
  if (tail) {
    const nose = buildNose(M, { tail: true });
    nose.rotation.y = Math.PI;
    group.add(nose);
    noses.push(nose);
  }

  // doors
  const doors = [];
  for (const side of [-1, 1]) {
    for (const z of [-5.5, 5.5]) {
      const leaf = buildDoorLeaf(M, side);
      leaf.position.set(side * 1.52, 2.28, z);
      group.add(leaf);
      doors.push({ group: leaf, side, baseZ: z, open: false });
    }
  }

  // pantograph
  let pantograph = null;
  if (lead) {
    pantograph = new THREE.Group();
    pantograph.position.set(0, 4.45, -2.2);
    const pb = new MeshBuilder();
    pb.box(1.5, 0.12, 0.5, M.roofDark, 0, 0.05, 0);
    pb.cyl(0.1, 0.12, 0.3, 10, M.insulator, -0.55, 0.18, 0);
    pb.cyl(0.1, 0.12, 0.3, 10, M.insulator, 0.55, 0.18, 0);
    pb.build(pantograph, { castShadow: true });
    const armGroup = new THREE.Group();
    armGroup.position.y = 0.3;
    const ab = new MeshBuilder();
    // lower arm
    ab.box(0.07, 1.15, 0.07, M.steel, -0.35, 0.57, 0.28, -0.55, 0, 0);
    ab.box(0.07, 1.15, 0.07, M.steel, 0.35, 0.57, 0.28, -0.55, 0, 0);
    // upper arm
    ab.box(0.06, 1.15, 0.06, M.steel, -0.35, 1.33, 0.02, 0.62, 0, 0);
    ab.box(0.06, 1.15, 0.06, M.steel, 0.35, 1.33, 0.02, 0.62, 0, 0);
    // contact bar
    ab.box(1.75, 0.05, 0.1, M.chrome, 0, 1.92, -0.26);
    ab.box(0.06, 0.18, 0.06, M.steel, 0, 1.84, -0.26);
    ab.build(armGroup, { castShadow: true });
    pantograph.add(armGroup);
    pantograph.userData.armGroup = armGroup;
    const sparkTex = glowTexture('#cfe6ff');
    const spark = makeSprite(sparkTex, 0xbfe0ff, 1.2, 0.0);
    spark.position.set(0, 2.0, -0.26);
    pantograph.add(spark);
    pantograph.userData.spark = spark;
    group.add(pantograph);
  }

  let cab = null;
  if (lead) cab = buildCabInterior(M, group);

  return { group, doors, pantograph, cab, noses };
}

export class Train {
  constructor(scene, route, opts = {}) {
    this.scene = scene;
    this.route = route;
    this.frontS = opts.frontS ?? 120;
    this.speed = 0; // m/s, signed
    this.throttle = 0;
    this.brake = 0;
    this.emergency = false;
    this.direction = 1;
    this.doorsOpen = true;
    this.doorAnim = 1; // 0 closed, 1 open
    this.pantographUp = true;
    this.pantographAnim = 1;
    this.lightsOn = true;
    this.mass = 132000;
    this.wheelSpin = 0;
    this.M = createTrainMaterials();
    this.cars = [];
    this.wheels = null;
    this.group = new THREE.Group();
    this.group.name = 'player-train';
    scene.add(this.group);
    this._build();
    this._wheelMatrices = [];
  }

  _build() {
    const M = this.M;
    const defs = [
      { lead: true, tail: false, number: '1234' },
      { lead: false, tail: false, number: '1235' },
      { lead: false, tail: true, number: '1236' },
    ];
    for (const def of defs) {
      const car = buildCarModel(M, def);
      car.group.position.y = RAIL_TOP;
      this.group.add(car.group);
      this.cars.push(car);
    }
    // instanced wheels for the whole train
    const wheelGeo = new THREE.CylinderGeometry(WHEEL_R, WHEEL_R, 0.2, 20);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x2f3234, roughness: 0.55, metalness: 0.55 });
    const count = this.cars.length * 8;
    this.wheels = new THREE.InstancedMesh(wheelGeo, wheelMat, count);
    this.wheels.castShadow = true;
    this.wheels.receiveShadow = true;
    this.wheels.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.group.add(this.wheels);

    // headlight spotlight on lead car
    const lead = this.cars[0];
    this.headlight = new THREE.SpotLight(0xffe2b0, 0, 110, 0.38, 0.55, 1.4);
    this.headlight.position.set(0, 2.2, -9.9);
    this.headlight.target.position.set(0, 0.8, -55);
    lead.group.add(this.headlight);
    lead.group.add(this.headlight.target);
    this.headlight.visible = false;

    // tail lights on tail car
    const tailCar = this.cars[this.cars.length - 1];
    this.tailGlow = [];
    const tex = glowTexture('#ff3a26');
    for (const x of [-0.98, 0.98]) {
      const sp = makeSprite(tex, 0xff2c1e, 1.4, 0.9);
      sp.position.set(x, 2.18, 9.98);
      tailCar.group.add(sp);
      this.tailGlow.push(sp);
    }
  }

  get length() { return this.cars.length * CAR_PITCH - CAR_GAP; }

  carCenterS(i) { return this.frontS - HALF - i * CAR_PITCH; }

  setFrontS(s) {
    this.frontS = clamp(s, 2, this.route.length - 2);
  }

  update(dt, time) {
    // doors
    const doorTarget = this.doorsOpen ? 1 : 0;
    this.doorAnim = damp(this.doorAnim, doorTarget, 4.2, dt);
    for (const car of this.cars) {
      for (const d of car.doors) {
        const slide = 1.02 * this.doorAnim;
        d.group.position.z = d.baseZ + (d.baseZ > 0 ? -slide : slide);
        d.group.position.x = d.side * (1.52 + 0.02 * this.doorAnim);
      }
    }
    // pantograph
    const panTarget = this.pantographUp ? 1 : 0;
    this.pantographAnim = damp(this.pantographAnim, panTarget, 2.6, dt);
    const lead = this.cars[0];
    if (lead.pantograph) {
      const p = lead.pantograph;
      p.scale.y = 0.28 + 0.72 * this.pantographAnim;
      p.position.y = 4.45 - 0.06 * (1 - this.pantographAnim);
      const spark = p.userData.spark;
      if (spark) {
        const moving = Math.abs(this.speed) > 0.6 && this.pantographAnim > 0.9 && this.throttle > 0.05;
        const flicker = Math.sin(time * 31) > 0.92 ? 1 : 0;
        spark.material.opacity = moving ? 0.5 * flicker : 0;
        spark.scale.setScalar(0.8 + Math.random() * 0.9);
      }
    }
    // lights
    this.headlight.visible = this.lightsOn;
    this.headlight.intensity = this.lightsOn ? 55 : 0;
    for (const sp of this.tailGlow) sp.visible = this.lightsOn;
    for (const car of this.cars) {
      for (const nose of car.noses) {
        for (const sp of nose.userData.glowSprites) sp.visible = this.lightsOn;
      }
    }
    // position cars
    const carMats = [];
    for (let i = 0; i < this.cars.length; i++) {
      const car = this.cars[i];
      const s = this.carCenterS(i);
      const p = this.route.pointAt(s, 0, RAIL_TOP);
      car.group.position.set(p.x, RAIL_TOP, p.z);
      car.group.rotation.y = this.route.yawAt(s) + (this.direction < 0 ? Math.PI : 0);
      car.group.updateMatrixWorld(true);
      carMats.push(car.group.matrixWorld.clone());
    }
    // wheels
    this.wheelSpin += (this.speed * dt) / WHEEL_R;
    const m = new THREE.Matrix4();
    const local = new THREE.Matrix4();
    const rot = new THREE.Matrix4();
    let idx = 0;
    for (let i = 0; i < this.cars.length; i++) {
      const carMat = carMats[i];
      for (const bz of [-6.5, 6.5]) {
        for (const sz of [-1.05, 1.05]) {
          for (const sx of [-1.05, 1.05]) {
            local.makeTranslation(sx, 0.5, bz + sz);
            rot.makeRotationX(this.wheelSpin);
            m.copy(carMat).multiply(local).multiply(rot);
            this.wheels.setMatrixAt(idx++, m);
          }
        }
      }
    }
    this.wheels.instanceMatrix.needsUpdate = true;
    // cab needles
    if (lead.cab) {
      const { needles, throttlePivot, brakePivot } = lead.cab;
      const speedKmh = Math.abs(this.speed) * 3.6;
      const mapAngle = (v, max) => ((120 - 240 * clamp(v / max, 0, 1)) * Math.PI) / 180;
      if (needles.speed) needles.speed.rotation.z = mapAngle(speedKmh, 120);
      if (needles.brake) needles.brake.rotation.z = mapAngle(0.4 + this.brake * 5.4, 6);
      if (needles.volt) needles.volt.rotation.z = mapAngle(this.pantographAnim > 0.8 ? 3000 : 0, 4000);
      if (needles.amp) needles.amp.rotation.z = mapAngle(this.throttle * 520, 600);
      throttlePivot.rotation.x = -0.55 + this.throttle * 0.9;
      brakePivot.rotation.x = -0.5 + this.brake * 0.95;
    }
  }

  // Cab camera world transform
  cabCamera(outPos, outQuat) {
    const car = this.cars[0];
    car.group.updateMatrixWorld(true);
    const local = new THREE.Vector3(0.35, 3.16, -7.15);
    outPos.copy(local).applyMatrix4(car.group.matrixWorld);
    const q = new THREE.Quaternion().setFromRotationMatrix(car.group.matrixWorld);
    if (outQuat) outQuat.copy(q);
    return outPos;
  }

  physics(dt) {
    const v = this.speed;
    const absV = Math.abs(v);
    let dir = this.direction;
    // door / panto interlocks
    let traction = this.throttle;
    if (this.doorsOpen || !this.pantographUp || this.emergency) traction = 0;
    const resist = 0.028 + 0.00028 * absV * absV;
    let accel = 0;
    if (traction > 0.001) {
      const fade = Math.max(0, 1 - absV / 34);
      accel += dir * traction * 0.92 * fade;
    }
    // Snap negligible brake pressure to zero so floating-point residue cannot hold the train.
    if (this.brake < 0.004 && !this.emergency) this.brake = 0;
    const brakeForce = this.brake * 1.05 + (this.emergency ? 0.65 : 0);
    if (brakeForce > 0.001) {
      if (absV > 0.02) accel -= Math.sign(v) * brakeForce;
      else accel = 0;
    }
    if (absV > 0.02 && brakeForce <= 0.001) accel -= Math.sign(v) * resist;
    this.speed += accel * dt;
    if (brakeForce > 0.001 && Math.sign(this.speed) !== Math.sign(v) && v !== 0) this.speed = 0;
    if (brakeForce > 0.001 && absV < 0.08) this.speed = 0;
    if (traction < 0.001 && brakeForce <= 0.001 && absV < 0.05) this.speed = 0;
    // speed limit
    const maxSpeed = this.direction < 0 ? 4.2 : 34;
    this.speed = clamp(this.speed, -maxSpeed, maxSpeed);
    // move
    this.frontS += this.speed * dt;
    const maxS = this.route.length - 3;
    if (this.frontS > maxS) { this.frontS = maxS; this.speed = 0; }
    if (this.frontS < 3) { this.frontS = 3; this.speed = 0; }
    return this.speed;
  }

  horn() { /* audio handled in main */ }
}

export { CAR_LEN, CAR_PITCH, WHEEL_R, HALF };
