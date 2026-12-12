import * as THREE from 'three';
import { PartBuilder, vertexMat, glassMat, taperBox } from './util.js';
import { helicopterTemplate, modelHelicopterDef } from './heliModels.js';

const teamPaint = (team) => team === 'blue'
  ? { base: 0x425562, base2: 0x35434d, dark: 0x222b30, accent: 0x4b9fe8, camo: 0x2f3d42, metal: 0x4a4f51 }
  : { base: 0x68443d, base2: 0x53352f, dark: 0x2c2220, accent: 0xe8614f, camo: 0x41312d, metal: 0x4c4a47 };

const TIRE = 0x1b1c1a, METAL = 0x3a3f41, GLASS = 0x162a34, LIGHT = 0xfff2c4, REDL = 0xff4433;

function wheel(b, x, y, z, r, w, color = TIRE) {
  b.cyl(r, r, w, 12, color, [x, y, z], [0, 0, Math.PI / 2]);
  b.cyl(r * .52, r * .52, w + .06, 8, 0x6a6d68, [x, y, z], [0, 0, Math.PI / 2]);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    b.box(r * .5, .06, w + .04, 0x2c2d2a, [x, y + Math.sin(a) * r * .5, z + Math.cos(a) * r * .5]);
  }
}

function trackTexture() {
  const c = document.createElement('canvas'); c.width = 32; c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#242522'; ctx.fillRect(0, 0, 32, 64);
  ctx.fillStyle = '#3a3b36';
  for (let y = 0; y < 64; y += 16) ctx.fillRect(2, y, 28, 9);
  ctx.fillStyle = '#151614';
  for (let y = 8; y < 64; y += 16) { ctx.fillRect(5, y, 5, 3); ctx.fillRect(22, y, 5, 3); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 2);
  return t;
}
const TRACK_TEX = trackTexture();

// ============================================================ TANK
export function buildTank(team) {
  const p = teamPaint(team);
  const group = new THREE.Group();
  const hull = new PartBuilder();
  // lower hull + belly
  hull.add(taperBox(3.3, .85, 6.5, .96, .92, 0), p.base, [0, 1.0, 0]);
  hull.box(2.2, .42, 5.2, p.dark, [0, .58, 0]);
  // upper hull glacis
  hull.add(taperBox(3.05, .6, 3.1, .82, .7, 0, .06), p.base2, [0, 1.55, -1.55], [-.13, 0, 0]);
  hull.box(3.15, .55, 2.4, p.base, [0, 1.58, 1.35]);
  hull.box(2.7, .18, 2.1, p.base2, [0, 1.9, 1.3]); // engine deck
  for (let i = 0; i < 5; i++) hull.box(2.2, .035, .08, p.dark, [0, 2.0, .55 + i * .32]);
  // fenders / skirts
  hull.box(3.95, .16, 6.6, p.base2, [0, 1.42, 0]);
  hull.box(3.95, .5, .28, p.base2, [0, 1.18, -3.2]);
  // side skirt armor
  for (const s of [-1, 1]) {
    hull.box(.12, .55, 4.6, p.base2, [s * 1.85, 1.15, .4]);
    hull.box(.2, .9, 1.5, p.dark, [s * 1.62, 1.85, 1.95]); // stowage
    hull.box(.5, .25, .8, p.camo, [s * 1.6, 2.15, 1.2]);
  }
  // tracks: textured slab + road wheels
  for (const s of [-1, 1]) {
    hull.box(.68, .92, 6.8, p.dark, [s * 1.65, .7, 0]);
    for (let i = 0; i < 6; i++) wheel(hull, s * 1.65, .62, -2.4 + i * .96, .38, .78);
    hull.cyl(.42, .42, .5, 10, p.dark, [s * 1.65, 1.15, -2.9], [0, 0, Math.PI / 2]);
    hull.cyl(.42, .42, .5, 10, p.dark, [s * 1.65, 1.15, 2.9], [0, 0, Math.PI / 2]);
  }
  // headlights, sensors, tow hooks
  for (const s of [-1, 1]) {
    hull.box(.28, .18, .1, 0xfff4d2, [s * .95, 1.28, -3.24]);
    hull.box(.2, .2, .3, p.dark, [s * 1.1, 1.02, -3.28]);
    hull.box(.1, .5, .1, p.metal, [s * 1.35, 1.15, 3.3]);
  }
  hull.box(.16, .9, .16, 0x252a29, [0.9, 2.4, 2.2]); // antenna
  const hullMesh = hull.mesh(vertexMat());
  group.add(hullMesh);

  // track meshes (separate for scrolling texture)
  const tracks = [];
  for (const s of [-1, 1]) {
    const tm = new THREE.Mesh(new THREE.BoxGeometry(.62, .78, 6.55), new THREE.MeshStandardMaterial({ map: TRACK_TEX, color: 0x9a9a92, roughness: .95, metalness: .05 }));
    tm.position.set(s * 1.65, .55, 0); tm.castShadow = true;
    group.add(tm); tracks.push(tm);
  }

  // turret
  const turret = new THREE.Group(); turret.position.set(0, 1.92, .1);
  const tb = new PartBuilder();
  tb.add(taperBox(2.55, .72, 2.9, .78, .74, .05, .05), p.base, [0, .42, 0]);
  tb.box(2.3, .45, 1.6, p.base2, [0, .28, -1.42]);
  tb.box(2.0, .3, .9, p.base, [0, .3, 1.5]); // bustle
  tb.box(1.9, .28, .55, p.base2, [0, .45, 1.85]);
  // wedge front
  tb.add(taperBox(2.2, .5, 1.0, .75, .25, 0), p.base2, [0, .4, -1.8], [.08, 0, 0]);
  // commander cupola + hatch
  tb.cyl(.5, .55, .28, 10, p.base2, [-.45, .88, .35]);
  tb.cyl(.46, .46, .08, 10, p.dark, [-.45, 1.03, .35]);
  tb.box(.5, .06, .3, p.dark, [-.45, 1.09, .35]);
  // loader hatch
  tb.cyl(.34, .34, .06, 8, p.dark, [.55, .79, .2]);
  // MG on cupola
  tb.box(.07, .07, .95, METAL, [-.45, 1.2, -.3]);
  tb.box(.16, .16, .3, p.dark, [-.45, 1.22, .1]);
  tb.cyl(.05, .05, .5, 6, METAL, [-.45, 1.26, -.9], [Math.PI / 2, 0, 0]);
  // smoke launchers
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    tb.cyl(.075, .075, .34, 6, p.dark, [s * .9, .62, -.9 - i * .16], [.6, 0, 0]);
  }
  // antennas
  tb.box(.035, 1.1, .035, 0x1f2422, [.95, 1.15, .9]);
  tb.box(.035, .8, .035, 0x1f2422, [-.9, 1.1, 1.0]);
  // accent stripe + number panel
  tb.box(1.25, .1, .06, p.accent, [0, .68, -1.85]);
  tb.box(.55, .38, .05, p.dark, [.62, .34, 1.76]);
  tb.box(.35, .08, .06, 0xd9d6c4, [.62, .42, 1.79]);
  tb.box(.35, .08, .06, 0xd9d6c4, [.62, .3, 1.79]);
  const turretMesh = tb.mesh(vertexMat());
  turret.add(turretMesh);

  // barrel pivot
  const barrelPivot = new THREE.Group(); barrelPivot.position.set(0, .42, -1.9);
  const bb = new PartBuilder();
  bb.cyl(.105, .13, 3.7, 10, p.metal, [0, 0, -1.8], [Math.PI / 2, 0, 0]);
  bb.cyl(.16, .16, .55, 10, p.dark, [0, 0, -3.55], [Math.PI / 2, 0, 0]);
  bb.box(.22, .22, .5, p.base2, [0, 0, -.4]);
  bb.box(.12, .12, .4, 0x1e2322, [0, .16, -2.3]);
  const barrelMesh = bb.mesh(vertexMat());
  barrelPivot.add(barrelMesh);
  turret.add(barrelPivot);
  group.add(turret);

  group.userData.dims = { w: 3.9, h: 2.9, l: 7.2 };
  return {
    group, turret, barrel: barrelPivot, tracks, muzzle: null, name: 'M1A3 ABRAMS', type: 'tank', role: 'MBT',
    hp: 900, speed: 9.5, reverse: 4.2, accel: 3.0, seats: 2, markerY: 3.4,
    camOffset: [0, 3.4, 10], cockpit: [0, 2.62, .5], exit: [0, 1.2, 3.8],
    weapon: { name: '120MM SMOOTHBORE', dmg: 260, splash: 8, cooldown: 3.2, ammo: 20, cal: 'cannon' }
  };
}

// ============================================================ APC
export function buildAPC(team) {
  const p = teamPaint(team);
  const group = new THREE.Group();
  const b = new PartBuilder();
  b.add(taperBox(2.6, 1.35, 6.2, .9, .82, 0, .05), p.base, [0, 1.5, 0]);
  b.add(taperBox(2.4, .5, 1.7, .85, .5, 0), p.base2, [0, 2.1, -2.35], [-.1, 0, 0]); // glacis
  b.box(2.65, .5, 4.4, p.base2, [0, .9, 0]);
  b.box(2.5, .16, 5.9, p.dark, [0, 2.18, 0]); // roof
  // windows
  b.box(1.55, .42, .05, GLASS, [0, 1.85, -3.0], [-.13, 0, 0]);
  for (const s of [-1, 1]) {
    b.box(.05, .36, 1.2, GLASS, [s * 1.3, 1.8, -1.75]);
    b.box(.06, .5, 2.2, GLASS, [s * 1.32, 1.62, .7]);
    b.box(.4, .3, .1, 0xfff0c0, [s * .8, 1.45, -3.12]);
    b.box(.07, .05, 1.4, p.metal, [s * 1.32, 1.98, .7]); // rails
    b.box(.4, .1, .7, p.camo, [s * 1.05, 2.3, 1.6]);
  }
  // rear doors + ramp
  b.box(1.7, 1.15, .12, p.base2, [0, 1.5, 3.15]);
  b.box(.05, 1.0, .05, p.dark, [0, 1.5, 3.22]);
  b.box(2.1, .12, 1.3, p.dark, [0, .55, 3.55], [.35, 0, 0]);
  // roof hatches
  b.cyl(.38, .38, .06, 8, p.dark, [0, 2.3, -1.3]);
  b.cyl(.32, .32, .06, 8, p.dark, [.7, 2.3, .5]);
  b.box(.06, .5, .06, 0x202525, [-.8, 2.7, -.8]);
  // wheels
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) wheel(b, s * 1.32, .62, -1.9 + i * 1.9, .58, .4);
  // armor panels
  b.box(.12, .6, 3.9, p.camo, [1.33, 1.2, .2]);
  b.box(.12, .6, 3.9, p.camo, [-1.33, 1.2, .2]);
  const mesh = b.mesh(vertexMat()); group.add(mesh);

  // remote weapon station
  const turret = new THREE.Group(); turret.position.set(0, 2.3, -.8);
  const tb = new PartBuilder();
  tb.cyl(.42, .46, .24, 8, p.base2, [0, .05, 0]);
  tb.box(.42, .34, .55, p.dark, [0, .3, -.1]);
  tb.cyl(.055, .07, 1.35, 7, METAL, [0, .3, -1.0], [Math.PI / 2, 0, 0]);
  tb.box(.15, .12, .4, p.dark, [0, .3, .2]);
  tb.sphere(.06, 0x6cc5ff, [.12, .38, -.55], 5);
  turret.add(tb.mesh(vertexMat())); group.add(turret);

  group.userData.dims = { w: 2.9, h: 2.6, l: 6.7 };
  return {
    group, turret, name: 'M1126 STRYKER', type: 'apc', role: 'APC', hp: 460, speed: 11.5, reverse: 5.5, accel: 4.2, seats: 8,
    amphibious: true, waterSpeed: 1.7,
    markerY: 3.2, camOffset: [0, 3.0, 9], cockpit: [0, 2.35, -1.6], exit: [0, 1.2, 3.8],
    wheels: [], weapon: { name: 'M2 .50 CAL', dmg: 26, splash: 0, cooldown: .11, ammo: 400, cal: 'mg' }
  };
}

// ============================================================ TRUCK
export function buildTruck(team) {
  const p = teamPaint(team);
  const group = new THREE.Group();
  const b = new PartBuilder();
  b.box(1.05, .35, 5.6, p.dark, [0, .62, 0]);
  b.box(2.35, 1.25, 2.1, p.base, [0, 1.5, -1.85]); // cab
  b.add(taperBox(2.2, .35, .8, .9, .7, 0), p.base2, [0, 2.16, -2.55], [-.1, 0, 0]);
  b.box(1.95, .52, .05, GLASS, [0, 1.92, -2.92], [-.1, 0, 0]);
  for (const s of [-1, 1]) {
    b.box(.05, .48, .95, GLASS, [s * 1.18, 1.85, -1.9]);
    b.box(.18, .22, .1, 0xfff0c0, [s * .78, 1.2, -2.93]);
    b.box(.08, .9, .08, METAL, [s * 1.18, 1.35, -2.55]); // mirrors
    b.box(.26, .14, .1, p.dark, [s * 1.18, 1.85, -2.55]);
    b.box(.5, .5, .5, p.camo, [s * 1.22, .98, -1.2]);
  }
  b.box(2.05, .12, 2.0, p.dark, [0, 2.12, -1.75]);
  // cargo bed with canvas
  b.box(2.4, .5, 3.7, p.base2, [0, 1.22, 1.35]);
  b.box(2.3, .12, 3.6, p.dark, [0, .95, 1.35]);
  b.add(taperBox(2.35, 1.35, 3.55, .92, .92, 0), 0x4d5546, [0, 2.0, 1.35]);
  for (let i = 0; i < 4; i++) b.box(2.38, .04, .06, 0x39402f, [0, 1.5 + i * .25, 1.35]);
  for (const s of [-1, 1]) {
    b.box(.1, .9, .1, p.metal, [s * 1.13, 1.45, -.2]);
    b.box(.1, .9, .1, p.metal, [s * 1.13, 1.45, 2.9]);
    b.box(.06, 1.2, .06, 0x252a28, [s * 1.16, 2.7, 2.9]);
  }
  b.box(2.42, .08, .1, p.accent, [0, 1.45, 1.35]);
  b.box(.5, .3, .06, 0xd8d5c5, [.7, 1.3, 2.98]);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) wheel(b, s * 1.12, .6, -2.2 + i * 1.85, .6, .38);
  b.cyl(.36, .36, .8, 8, p.dark, [0, 1.05, 3.1]);
  const mesh = b.mesh(vertexMat()); group.add(mesh);
  group.userData.dims = { w: 2.6, h: 3.0, l: 6.3 };
  return {
    group, turret: null, name: 'M1083 MTV', type: 'truck', role: 'TRANSPORT', hp: 260, speed: 14, reverse: 6, accel: 5, seats: 8,
    markerY: 3.4, camOffset: [0, 3.4, 10], cockpit: [0, 2.0, -1.8], exit: [1.8, 1.2, 0],
    weapon: { name: 'M240B LMG', dmg: 18, splash: 0, cooldown: .1, ammo: 300, cal: 'mg' }
  };
}

// ============================================================ LIGHT VEHICLE
export function buildBuggy(team) {
  const p = teamPaint(team);
  const group = new THREE.Group();
  const b = new PartBuilder();
  b.box(2.0, .35, 3.4, p.base, [0, .88, 0]);
  b.add(taperBox(1.9, .35, 1.2, .85, .9, 0), p.base2, [0, 1.15, -1.3]);
  b.box(1.4, .55, 1.2, p.dark, [0, 1.3, .2]);
  b.box(1.25, .5, .05, GLASS, [0, 1.42, -1.75], [-.18, 0, 0]);
  b.box(.55, .1, .55, p.dark, [0, 1.05, -.1]);
  for (const s of [-1, 1]) {
    b.box(.1, .5, .1, p.metal, [s * .9, 1.35, -.6]);
    b.box(.08, 1.2, .08, METAL, [s * .92, 1.9, -.05]);
    b.box(.4, .15, .1, 0xfff0c0, [s * .72, 1.0, -1.9]);
  }
  b.box(1.5, .08, .1, p.accent, [0, .98, 1.65]);
  // mounted MG
  const turret = new THREE.Group(); turret.position.set(-.2, 1.4, .55);
  const tb = new PartBuilder();
  tb.cyl(.08, .09, .05, 6, p.dark, [0, 0, 0]);
  tb.cyl(.04, .05, 1.15, 6, METAL, [0, .12, -.55], [Math.PI / 2, 0, 0]);
  tb.box(.16, .14, .3, p.dark, [0, .12, -.05]);
  turret.add(tb.mesh(vertexMat())); group.add(turret);
  for (const s of [-1, 1]) for (const z of [-1.25, 1.25]) wheel(b, s * 1.02, .62, z, .5, .36);
  group.add(b.mesh(vertexMat()));
  group.userData.dims = { w: 2.4, h: 2.1, l: 4.4 };
  return { group, turret, name: 'M-GATOR RECON', type: 'buggy', role: 'RECON', hp: 170, speed: 16, reverse: 7, accel: 7, seats: 3, markerY: 2.5, camOffset: [0, 2.6, 7], cockpit: [0, 1.7, -.4], exit: [1.4, .8, 0], weapon: { name: 'M2 .50 CAL', dmg: 24, splash: 0, cooldown: .12, ammo: 250, cal: 'mg' } };
}

// ============================================================ JET
export function buildJet(team, variant = 'fighter') {
  const p = teamPaint(team);
  const group = new THREE.Group();
  const b = new PartBuilder();
  const bomber = variant === 'bomber';
  const heavy = variant === 'attack' || bomber;
  // fuselage
  b.add(taperBox(1.55, 1.25, 7.4, .7, .68, 0, .12), p.base, [0, 0, .4]);
  b.add(taperBox(1.2, .9, 3.0, .5, .35, 0), p.base2, [0, -.02, -4.4]);
  b.add(taperBox(.75, .55, 1.6, .3, .2, 0), p.base2, [0, -.02, -6.0]);
  b.cone(.28, 1.1, 8, p.dark, [0, -.02, -7.2], [-Math.PI / 2, 0, 0]);
  // canopy
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(.62, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), glassMat({ color: 0x2b4350, opacity: .55 }));
  canopy.scale.set(.8, .85, 1.9); canopy.position.set(0, .62, -2.1); group.add(canopy);
  b.box(.95, .12, 1.2, p.dark, [0, .52, -1.2]);
  // pilot
  b.sphere(.18, 0xa98260, [0, .45, -2.3], 6, [1, 1.1, 1]);
  b.sphere(.21, 0x303630, [0, .52, -2.28], 6, [1, .9, 1.05]);
  // wings (swept planforms) — separate meshes so battle damage can tear them off
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 2.6); wingShape.lineTo(bomber ? 7.2 : heavy ? 5.6 : 4.9, .4); wingShape.lineTo(bomber ? 7.2 : heavy ? 5.6 : 4.9, -.6);
  wingShape.lineTo(0, -1.9); wingShape.closePath();
  const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: .16, bevelEnabled: false });
  wingGeo.rotateX(-Math.PI / 2); wingGeo.translate(0, .05, 0);
  const wr = new PartBuilder();
  wr.add(wingGeo, p.base, [0, 0, .8]);
  wr.box(4.0, .02, .12, p.accent, [2.4, .09, -0.45], [0, -.18, 0]);
  // Flap/aileron separation, wingtip rail and a loaded wingtip missile.
  wr.box(2.7, .05, .14, p.dark, [2.15, .02, 1.42], [0, -.12, 0]);
  wr.box(.1, .17, .82, p.metal, [4.32, -.02, .12]);
  wr.cyl(.075, .075, 1.75, 6, 0xd8d8cf, [4.32, -.18, .1], [Math.PI / 2, 0, 0]);
  wr.cone(.075, .34, 6, 0xb4453a, [4.32, -.18, -.94], [-Math.PI / 2, 0, 0]);
  wr.box(.3, .03, .3, 0x9a9d92, [4.32, -.18, .78]);
  const wingR = wr.mesh(vertexMat()); wingR.name = 'wingR'; wingR.userData.detach = 'wingR';
  const wl = new PartBuilder();
  const wingLGeo = wingGeo.clone(); wingLGeo.scale(-1, 1, 1);
  wl.add(wingLGeo, p.base, [0, 0, .8]);
  wl.box(4.0, .02, .12, p.accent, [-2.4, .09, -0.45], [0, .18, 0]);
  wl.box(2.7, .05, .14, p.dark, [-2.15, .02, 1.42], [0, .12, 0]);
  wl.box(.1, .17, .82, p.metal, [-4.32, -.02, .12]);
  wl.cyl(.075, .075, 1.75, 6, 0xd8d8cf, [-4.32, -.18, .1], [Math.PI / 2, 0, 0]);
  wl.cone(.075, .34, 6, 0xb4453a, [-4.32, -.18, -.94], [-Math.PI / 2, 0, 0]);
  wl.box(.3, .03, .3, 0x9a9d92, [-4.32, -.18, .78]);
  const wingL = wl.mesh(vertexMat()); wingL.name = 'wingL'; wingL.userData.detach = 'wingL';
  group.add(wingR, wingL);
  // LERX
  b.box(.8, .16, 2.4, p.base2, [.65, .1, -2.0], [0, 0, .1]);
  b.box(.8, .16, 2.4, p.base2, [-.65, .1, -2.0], [0, 0, -.1]);
  // tails — one detachable stabilizer assembly
  const tailB = new PartBuilder();
  for (const s of [-1, 1]) {
    tailB.add(taperBox(.12, 1.5, 1.7, .3, .4, 0), p.base2, [s * .62, .9, 2.4], [-.25, 0, s * .35]);
    tailB.add(taperBox(.1, .55, 1.35, .6, .5, 0), p.base2, [s * 1.5, .1, 2.9], [0, 0, s * .1]);
  }
  tailB.box(1.3, .1, 1.6, p.base2, [0, .68, 2.2]);
  // rudder hinge lines and tail antenna
  for (const s of [-1, 1]) tailB.box(.035, .95, .05, p.dark, [s * .62, .95, 2.72], [-.25, 0, s * .35]);
  tailB.cyl(.02, .02, .55, 4, 0x2a2e2c, [0, 1.25, 2.55]);
  const tail = tailB.mesh(vertexMat()); tail.name = 'tail'; tail.userData.detach = 'tail';
  group.add(tail);
  // intakes
  for (const s of [-1, 1]) {
    b.add(taperBox(.55, .65, 2.2, .8, .7, 0), p.base2, [s * .9, -.1, -1.0]);
    b.box(.5, .45, .15, 0x111616, [s * .9, -.1, -2.1]);
  }
  // engines
  for (const s of [-1, 1]) {
    b.cyl(.42, .48, 1.1, 10, p.metal, [s * .48, -.05, 4.4], [Math.PI / 2, 0, 0]);
    b.cyl(.34, .34, .2, 10, 0x121514, [s * .48, -.05, 4.98], [Math.PI / 2, 0, 0]);
  }
  // Afterburner plumes: two additive cones toggled from the flight model.
  const abMat = new THREE.MeshBasicMaterial({
    color: 0xffb15c, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending
  });
  const afterburner = new THREE.Group();
  for (const s of [-1, 1]) {
    const flame = new THREE.Mesh(new THREE.ConeGeometry(.3, 3.0, 8, 1, true), abMat);
    flame.rotation.x = Math.PI / 2;
    flame.position.set(s * .48, -.05, 6.1);
    afterburner.add(flame);
  }
  group.add(afterburner);
  // four-engine bomber nacelles
  if (bomber) for (const s of [-1, 1]) {
    b.cyl(.5, .56, 2.4, 10, p.metal, [s * 2.1, -.12, 2.2], [Math.PI / 2, 0, 0]);
    b.cyl(.4, .4, .25, 10, 0x121514, [s * 2.1, -.12, 3.5], [Math.PI / 2, 0, 0]);
    b.box(.2, .5, 1.2, p.dark, [s * 2.1, .15, 2.2]);
  }
  // bomb bay / heavy ordnance
  if (bomber) {
    b.box(1.5, .45, 3.2, 0x1b201e, [0, -.62, .7]);
    for (let i = 0; i < 4; i++) {
      b.cyl(.14, .14, .85, 6, 0x9c9a8c, [-.5 + i * .33, -.78, .4], [Math.PI / 2, 0, 0]);
      b.cone(.14, .3, 6, 0x8a3a30, [-.5 + i * .33, -.78, -.05], [-Math.PI / 2, 0, 0]);
    }
  }
  // pylons & missiles
  for (const s of [-1, 1]) {
    for (let i = 0; i < 2; i++) {
      const z = .2 + i * 1.2;
      b.box(.12, .25, 1.0, p.dark, [s * 2.3, -.18, z]);
      b.cyl(.11, .11, 1.9, 7, 0xd8d8cf, [s * 2.3, -.34, z - .2], [Math.PI / 2, 0, 0]);
      b.cone(.11, .4, 7, 0xb4453a, [s * 2.3, -.34, z - 1.35], [-Math.PI / 2, 0, 0]);
      b.box(.4, .04, .4, 0x9a9d92, [s * 2.3, -.34, z + .4]);
    }
  }
  // fuel tanks
  if (heavy) for (const s of [-1, 1]) b.cyl(.24, .24, 2.2, 8, p.base2, [s * 1.5, -.4, .2], [Math.PI / 2, 0, 0]);
  // ---------------------------------------------------------- AIRFRAME DETAIL
  // Dorsal spine, cross-fuselage panel lines and access hatches.
  b.box(.26, .07, 4.0, p.base2, [0, .705, .35]);
  b.box(.04, .018, 2.6, p.dark, [0, .755, .65]);
  for (let i = 0; i < 4; i++) {
    b.box(.74, .015, .05, p.dark, [0, .72, -.35 - i * 1.28]);
    for (const s of [-1, 1]) b.box(.015, .42, .05, p.dark, [s * .765, .04, -.2 - i * 1.35]);
  }
  // Nose pitot and refuelling probe.
  b.cyl(.022, .022, 1.15, 5, 0x2a2e2c, [0, -.02, -7.9], [Math.PI / 2, 0, 0]);
  if (!bomber) b.cyl(.045, .045, 1.5, 6, p.metal, [.58, .42, -3.3], [Math.PI / 2, 0, -.32]);
  // Canopy frame + HUD coaming.
  b.box(1.05, .06, .07, p.dark, [0, .5, -1.0]);
  for (const s of [-1, 1]) b.box(.05, .34, .06, p.dark, [s * .55, .7, -1.55], [0, 0, s * .4]);
  b.box(.7, .08, .35, p.base2, [0, .42, -1.05]);
  // Intake trunking, vents and wing-root strakes.
  for (const s of [-1, 1]) {
    b.box(.06, .5, 1.4, p.dark, [s * 1.18, -.08, -1.0]);
    b.box(.5, .04, .5, p.dark, [s * .95, .22, -.2]);
  }
  b.box(1.1, .04, 2.0, p.base2, [.8, .17, -1.5], [0, .08, 0]);
  b.box(1.1, .04, 2.0, p.base2, [-.8, .17, -1.5], [0, -.08, 0]);
  // Cannon blast panel and muzzle.
  b.box(.3, .18, .55, p.dark, [.45, -.22, -4.3]);
  b.cyl(.06, .06, .8, 6, 0x1b1f1e, [.45, -.22, -4.9], [Math.PI / 2, 0, 0]);
  // Ventral strakes / tailhook housing.
  if (!bomber) for (const s of [-1, 1]) b.add(taperBox(.08, .55, .7, .4, .5, 0), p.base2, [s * .5, -.45, 3.2], [0, 0, s * .25]);
  // Squadron band across the spine.
  b.box(.36, .03, .5, p.accent, [0, .725, 1.7]);
  // nav lights
  const navL = new THREE.Mesh(new THREE.SphereGeometry(.09, 6, 4), new THREE.MeshBasicMaterial({ color: 0xff3322 }));
  navL.position.set(-4.85, .12, .2); wingL.add(navL);
  const navR = new THREE.Mesh(new THREE.SphereGeometry(.09, 6, 4), new THREE.MeshBasicMaterial({ color: 0x33ff66 }));
  navR.position.set(4.85, .12, .2); wingR.add(navR);
  // Anti-collision beacon and a hot nose landing light make the airframe
  // readable against the dark deck and in the distance.
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(.13, 7, 5), new THREE.MeshBasicMaterial({ color: 0xff3a26 }));
  beacon.position.set(0, .82, 2.1); group.add(beacon);
  const landingLight = new THREE.Mesh(new THREE.SphereGeometry(.1, 7, 5), new THREE.MeshBasicMaterial({ color: 0xfff4d2 }));
  landingLight.position.set(0, -.18, -7.35); group.add(landingLight);
  // gear
  const gear = new THREE.Group();
  const gb = new PartBuilder();
  gb.box(.09, .75, .09, METAL, [0, -.75, -4.2]);
  gb.cyl(.26, .26, .18, 8, TIRE, [0, -1.15, -4.2], [0, 0, Math.PI / 2]);
  for (const s of [-1, 1]) {
    gb.box(.08, .65, .08, METAL, [s * .8, -.7, 1.2]);
    gb.cyl(.3, .3, .2, 8, TIRE, [s * .8, -1.05, 1.2], [0, 0, Math.PI / 2]);
  }
  gear.add(gb.mesh(vertexMat())); group.add(gear);
  b.box(1.15, .08, .35, 0xd9d8cc, [0, .3, 1.25]);
  b.box(.55, .22, .05, p.dark, [0, -.35, -1.0]);
  group.add(b.mesh(vertexMat()));

  if (bomber) group.scale.setScalar(1.35);
  group.userData.dims = { w: bomber ? 19.4 : heavy ? 11.4 : 10, h: bomber ? 3.5 : 2.6, l: bomber ? 20 : 15 };
  return {
    group, gear, canopy, navL, navR, afterburner, afterburnerMat: abMat, beacon, parts: { wingL, wingR, tail },
    name: bomber ? 'B-52 STRATOFORTRESS' : heavy ? 'A-9 WARDEN' : 'F/A-27 VECTOR', type: 'jet',
    role: bomber ? 'BOMBER' : heavy ? 'ATTACK' : 'FIGHTER',
    hp: bomber ? 620 : 320, speed: bomber ? 82 : 95, maxSpeed: bomber ? 74 : heavy ? 82 : 115, stall: bomber ? 30 : 34, accel: bomber ? 10 : 16,
    rotateSpeed: bomber ? 46 : heavy ? 49 : 52, seats: 1, markerY: bomber ? 4.2 : 3.0,
    camOffset: bomber ? [0, 9, 24] : [0, 5, 15], cockpit: [0, .75, -2.15], exit: [0, 1.3, 0],
    detachables: [
      { name: 'wingL', obj: wingL, threshold: .56 },
      { name: 'wingR', obj: wingR, threshold: .56 },
      { name: 'tail', obj: tail, threshold: .3 }
    ],
    weapon: { name: bomber ? 'TAIL 20MM' : '20MM CANNON', dmg: bomber ? 22 : 32, splash: 1.4, cooldown: .085, ammo: 500, cal: 'cannon' },
    bombs: bomber ? { name: 'MK-82', count: 8, dmg: 150, splash: 17, cooldown: 6 } : null
  };
}

// ============================================================ HELICOPTER
// Rotary airframes: the Mi-35M flies for BLUE and the AH-64D for RED.  If the
// GLB airframes could not be loaded the old procedural UH-60 is used so the
// game stays playable offline.
export function buildHelicopter(team, variant = 'transport') {
  const template = helicopterTemplate(team);
  if (template) return modelHelicopterDef(team, template);
  return buildProceduralHelicopter(team, variant);
}

function buildProceduralHelicopter(team, variant = 'transport') {
  const p = teamPaint(team);
  const group = new THREE.Group();
  const b = new PartBuilder();
  // cabin
  b.add(taperBox(2.15, 1.7, 4.1, .82, .72, 0, .08), p.base, [0, .35, -.4]);
  b.add(taperBox(1.85, .8, 1.9, .7, .4, 0), p.base2, [0, .55, -2.5], [-.12, 0, 0]);
  b.sphere(.85, p.base2, [0, .5, -2.55], 10, [.95, .8, .8]);
  // glass cockpit
  const glass = new THREE.Mesh(new THREE.SphereGeometry(.92, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2.2), glassMat({ opacity: .5 }));
  glass.scale.set(1.02, 1, 1.15); glass.position.set(0, .58, -2.7); group.add(glass);
  b.box(1.75, .1, .8, p.dark, [0, 1.18, -1.8]);
  // tail boom
  b.cyl(.22, .34, 4.8, 8, p.base, [0, .55, 3.9], [Math.PI / 2, 0, 0]);
  b.add(taperBox(.28, 1.45, .9, .5, .8, 0), p.base2, [0, .95, 6.3], [-.2, 0, 0]);
  b.box(1.5, .12, .7, p.base2, [0, .45, 6.2]);
  b.cyl(.05, .05, 1.2, 6, 0x1c1f1e, [0, 2.05, 6.4], [Math.PI / 2, 0, 0]);
  // skids
  for (const s of [-1, 1]) {
    b.box(.1, .1, 3.7, METAL, [s * .95, -1.0, -.2]);
    b.box(.09, .55, .09, METAL, [s * .72, -.72, -1.3]);
    b.box(.09, .55, .09, METAL, [s * .72, -.72, .9]);
    b.box(.14, .14, 1.0, p.dark, [s * .95, -.98, -.9]);
  }
  // engine housing
  b.box(1.5, .62, 2.1, p.base2, [0, 1.35, .6]);
  b.cyl(.24, .28, .9, 8, p.dark, [-.5, 1.6, 1.5], [Math.PI / 2, 0, 0]);
  b.cyl(.24, .28, .9, 8, p.dark, [.5, 1.6, 1.5], [Math.PI / 2, 0, 0]);
  // doors / windows
  for (const s of [-1, 1]) {
    b.box(.05, .8, 1.5, 0x26333a, [s * 1.06, .55, .1]);
    b.box(.06, .75, 1.1, glassMat({ opacity: .5 }).name || 0x1a2a33, [s * 1.08, .62, -1.2]);
    b.box(.12, .8, 1.1, p.metal, [s * 1.08, .18, -1.9]);
  }
  // weapon pods / rockets
  for (const s of [-1, 1]) {
    b.box(.12, .18, 1.0, p.dark, [s * 1.15, -.1, .2]);
    b.cyl(.22, .22, 1.2, 8, p.dark, [s * 1.35, -.3, .2], [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 4; i++) b.cyl(.045, .045, .15, 5, 0x1c1c1a, [s * 1.35 + Math.cos(i) * .1, -.3 + Math.sin(i) * .1, -.42], [Math.PI / 2, 0, 0]);
  }
  // chin gun turret (independent aim)
  const turret = new THREE.Group(); turret.position.set(0, -.6, -2.45);
  const tg = new PartBuilder();
  tg.cyl(.19, .21, .2, 8, p.dark, [0, 0, 0]);
  tg.box(.28, .24, .34, p.base2, [0, -.03, .04]);
  turret.add(tg.mesh(vertexMat()));
  const barrel = new THREE.Group(); barrel.position.set(0, -.02, -.12);
  const gb = new PartBuilder();
  gb.cyl(.045, .055, 1.05, 6, 0x1b1f1e, [0, 0, -.55], [Math.PI / 2, 0, 0]);
  gb.cyl(.075, .075, .16, 6, 0x2a2f2d, [0, 0, -1.08], [Math.PI / 2, 0, 0]);
  gb.box(.1, .08, .18, 0x202524, [0, .08, -.2]);
  barrel.add(gb.mesh(vertexMat()));
  turret.add(barrel);
  group.add(turret);
  // rotor
  const rotor = new THREE.Group(); rotor.position.set(0, 1.9, .4);
  const rb = new PartBuilder();
  rb.cyl(.16, .2, .35, 8, p.dark, [0, 0, 0]);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    rb.box(.16, .045, 6.4, 0x262a29, [Math.sin(a) * 3.2, 0, Math.cos(a) * 3.2], [0, a, 0]);
    rb.box(.2, .06, .5, p.accent, [Math.sin(a) * 5.7, .02, Math.cos(a) * 5.7], [0, a, 0]);
  }
  rotor.add(rb.mesh(vertexMat())); group.add(rotor);
  // tail rotor
  const tailRotor = new THREE.Group(); tailRotor.position.set(.22, .95, 6.55);
  const trb = new PartBuilder();
  for (let i = 0; i < 3; i++) trb.box(.05, 1.5, .16, 0x252928, [0, 0, 0], [i * Math.PI / 3, 0, 0]);
  tailRotor.add(trb.mesh(vertexMat())); group.add(tailRotor);
  // nav / anti-collision
  const nav = new THREE.Mesh(new THREE.SphereGeometry(.09, 6, 4), new THREE.MeshBasicMaterial({ color: 0xff3322 })); nav.position.set(1.1, .25, -1.0); group.add(nav);
  const nav2 = new THREE.Mesh(new THREE.SphereGeometry(.09, 6, 4), new THREE.MeshBasicMaterial({ color: 0x33ff66 })); nav2.position.set(-1.1, .25, -1.0); group.add(nav2);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(.07, 6, 4), new THREE.MeshBasicMaterial({ color: 0xff5533 })); beacon.position.set(0, 1.72, 1.0); group.add(beacon);
  group.add(b.mesh(vertexMat()));
  group.userData.dims = { w: 3, h: 3.4, l: 12 };
  return {
    group, rotor, tailRotor, glass, beacon, turret, barrel, parts: { rotor, tailRotor, glass }, name: 'UH-60 BLACKHAWK', type: 'heli', role: 'TRANSPORT', hp: 380, speed: 48, accel: 9, seats: 6,
    markerY: 3.8, camOffset: [0, 4.2, 15], cockpit: [0, 1.0, -2.4], exit: [2, 1, 0],
    detachables: [
      { name: 'tailRotor', obj: tailRotor, threshold: .42 },
      { name: 'rotor', obj: rotor, threshold: .16 }
    ],
    weapon: { name: 'M134 MINIGUN', dmg: 20, splash: 0, cooldown: .07, ammo: 600, cal: 'mg' },
    rockets: { name: 'HYDRA 70', count: 12, dmg: 62, splash: 7, cooldown: 1.1 }
  };
}

// ============================================================ PATROL BOAT
export function buildBoat(team, variant = 'patrol') {
  const p = teamPaint(team);
  const group = new THREE.Group();
  const b = new PartBuilder();
  const landing = variant === 'landing';
  let ramp = null;
  if (landing) {
    // --- LCU: broad cargo deck, stern bridge and a bow ramp that can carry
    // a tank, an APC or a full infantry squad straight onto the beach.
    b.add(taperBox(7.2, 2.0, 19.6, .92, .72, 0, .2), p.base, [0, 1.0, 0]);
    b.box(6.8, .55, 17.8, p.base2, [0, 1.62, .2]);
    b.box(6.1, .22, 13.2, p.dark, [0, 1.95, 1.6]); // vehicle deck
    b.box(6.3, .55, .8, p.base2, [0, 2.0, -5.4]);
    // bow ramp (lowered)
    ramp = new THREE.Group(); ramp.position.set(0, 1.45, -9.5);
    const rb = new PartBuilder();
    rb.box(5.9, .26, 4.8, p.dark, [0, -.22, -2.15], [-.34, 0, 0]);
    rb.box(6.0, .07, .32, p.accent, [0, -.62, -4.28], [-.34, 0, 0]);
    for (const s of [-1, 1]) {
      rb.box(.16, .55, .16, p.metal, [s * 2.75, .25, -.4]);
      rb.box(.1, .1, 4.1, p.metal, [s * 2.75, .5, -2.2], [-.34, 0, 0]);
    }
    ramp.add(rb.mesh(vertexMat())); group.add(ramp);
    // stern superstructure / bridge
    b.box(5.6, 2.5, 4.4, p.base, [0, 3.15, 7.0]);
    b.box(5.0, 1.05, .18, GLASS, [0, 3.65, 4.75]);
    for (const s of [-1, 1]) b.box(.16, .9, 1.6, GLASS, [s * 2.72, 3.55, 6.2]);
    b.box(5.9, .2, 4.8, p.base2, [0, 4.48, 7.0]);
    b.cyl(.06, .07, 3.4, 5, METAL, [1.8, 6.1, 7.4]);
    b.box(.22, .18, .22, p.dark, [1.8, 7.9, 7.4]);
    // bulwarks and railings
    for (const s of [-1, 1]) {
      b.box(.34, 1.0, 15.4, p.base2, [s * 3.45, 2.22, .6]);
      b.box(.12, .12, 15.4, p.metal, [s * 3.45, 2.85, .6]);
      for (let i = 0; i < 8; i++) b.box(.1, .75, .1, p.metal, [s * 3.45, 2.5, -6.8 + i * 2.1]);
      b.box(.6, .35, 2.0, p.base2, [s * 2.9, 2.45, -4.9]);
    }
    // deck cargo lashings / tie-downs
    for (let i = 0; i < 7; i++) b.box(5.9, .05, .09, 0x6b7068, [0, 2.08, -4.6 + i * 2.0]);
    // stern ramp lip + props
    b.box(5.0, .3, 1.0, p.base2, [0, 2.0, 11.2], [.12, 0, 0]);
    for (const s of [-1, 1]) {
      b.cyl(.45, .45, 1.0, 8, METAL, [s * 2.2, .45, 10.4], [Math.PI / 2, 0, 0]);
      b.box(.7, .7, .5, p.dark, [s * 2.2, .45, 11.1]);
    }
    // MG mount on the bridge roof
    b.cyl(.3, .35, .24, 8, p.base2, [0, 4.7, 5.7]);
    b.cyl(.05, .06, 1.2, 6, METAL, [0, 4.95, 4.9], [Math.PI / 2, 0, 0]);
  } else {
    b.add(taperBox(2.6, .9, 8.2, .78, .5, 0), p.base, [0, .45, .6]);
    b.add(taperBox(1.8, .8, 3.0, .7, .55, 0), p.base2, [0, .78, -3.3]);
    b.box(2.2, .5, 2.8, p.base, [0, 1.2, .3]);
    b.box(1.65, .68, 1.55, p.base2, [0, 1.72, .2]);
    b.box(1.35, .42, .06, GLASS, [0, 1.85, -.58], [-.1, 0, 0]);
    for (const s of [-1, 1]) b.box(.06, .4, .9, GLASS, [s * .85, 1.8, .25]);
    b.box(1.9, .1, 1.9, p.base2, [0, 2.12, .3]);
    b.cyl(.05, .05, 2.2, 5, METAL, [.5, 2.7, .4]);
    b.cyl(.14, .14, .16, 8, p.dark, [.5, 3.6, .4]);
    b.box(2.4, .12, .3, p.accent, [0, .75, 3.5]);
    b.box(.9, .55, .9, p.dark, [0, 1.02, 3.3]);
    b.box(.25, .5, .6, 0x222a2c, [0, 1.45, 3.3]);
    for (const s of [-1, 1]) b.box(.12, 1.0, .12, METAL, [s * 1.05, 1.15, 3.0]);
    // gun turret
    b.cyl(.38, .42, .28, 8, p.base2, [0, 1.35, -1.9]);
    b.cyl(.05, .06, 1.5, 6, METAL, [0, 1.5, -2.7], [Math.PI / 2, 0, 0]);
    b.box(.18, .18, .3, p.dark, [0, 1.45, -2.05]);
    for (let i = 0; i < 5; i++) b.box(1.2, .04, .6, 0xe4e1d2, [0, .95 + i * .01, -1.0 - i * .15]);
    b.box(2.3, .05, .8, 0x2a3a3a, [0, 1.05, -2.25]);
    const nav = new THREE.Mesh(new THREE.SphereGeometry(.07, 6, 4), new THREE.MeshBasicMaterial({ color: 0xff3322 })); nav.position.set(1.2, 1.1, -.4); group.add(nav);
    const nav2 = new THREE.Mesh(new THREE.SphereGeometry(.07, 6, 4), new THREE.MeshBasicMaterial({ color: 0x33ff66 })); nav2.position.set(-1.2, 1.1, -.4); group.add(nav2);
  }
  group.add(b.mesh(vertexMat()));
  group.userData.dims = { w: landing ? 7.4 : 2.8, h: landing ? 5 : 2.6, l: landing ? 21 : 8.8 };
  return {
    group, ramp, landing, variant: landing ? 'landing' : 'patrol',
    name: landing ? 'LCU-9 LANDING CRAFT' : 'CB-90 PATROL BOAT', type: 'boat', role: landing ? 'LANDING' : 'NAVAL', hp: landing ? 650 : 300,
    speed: landing ? 7 : 16, accel: landing ? 2.2 : 3.0, seats: landing ? 14 : 4,
    cargoMax: landing ? 3 : 0, markerY: landing ? 4.6 : 3.0,
    camOffset: landing ? [0, 8, 22] : [0, 4.5, 13], cockpit: landing ? [0, 4.2, 6.4] : [0, 2.2, .5], exit: landing ? [0, 2.2, 4.2] : [0, 1.3, 1.5],
    weapon: { name: landing ? '12.7MM DECK MG' : '12.7MM NAVAL MG', dmg: 24, splash: 0, cooldown: .11, ammo: 400, cal: 'mg' }
  };
}

// ============================================================ WRECK LOOK
export function charWreck(group) {
  group.traverse(o => {
    if (o.isMesh && o.material && o.material.color && !o.material.transparent) {
      o.material = o.material.clone();
      o.material.color.multiplyScalar(.22);
      o.material.roughness = .95;
      o.material.metalness = .05;
    }
  });
}

// ============================================================ STATIC PROPS
export function buildPalmGeometry() {
  const b = new PartBuilder();
  b.cyl(.15, .26, 6.6, 7, 0x6a5237, [0, 3.3, 0]);
  for (let i = 0; i < 5; i++) b.cyl(.24 - i * .03, .27 - i * .03, .42, 7, 0x5d4932, [0, .4 + i * 1.25, 0]);
  const trunk = b.merge();
  const lb = new PartBuilder();
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    const len = 2.8 + (i % 3) * .4;
    lb.box(.5, .06, len, i % 2 ? 0x3f6b32 : 0x4c7a3b, [Math.sin(a) * len * .42, -.18 - (i % 2) * .18, Math.cos(a) * len * .42], [.28 * Math.cos(a), a, -0.28 * Math.sin(a)]);
    lb.box(.18, .04, len * .7, 0x5b8a3f, [Math.sin(a) * len * .3, .1, Math.cos(a) * len * .3], [.5 * Math.cos(a), a, -.5 * Math.sin(a)]);
  }
  for (let i = 0; i < 3; i++) lb.sphere(.16, 0x8a6b32, [Math.sin(i * 2) * .25, -.2, Math.cos(i * 2) * .25], 5);
  return { trunk, leaves: lb.merge() };
}

export function buildRockGeometry() {
  const g = new THREE.DodecahedronGeometry(1, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const s = 0.72 + Math.random() * .6;
    p.setXYZ(i, p.getX(i) * s, p.getY(i) * s * .7, p.getZ(i) * s);
  }
  g.computeVertexNormals();
  return g;
}

export function buildContainer(team) {
  const b = new PartBuilder();
  const cols = [0x8a5a3c, 0x3f5d68, 0x6b6f52, 0x8c6b3f];
  const c = cols[Math.floor(Math.random() * cols.length)];
  b.box(2.4, 2.5, 6.0, c, [0, 1.25, 0]);
  for (let i = 0; i < 12; i++) b.box(.06, 2.3, .08, 0x2f2f2a, [-1.18, 1.25, -2.7 + i * .48]);
  b.box(2.42, .12, 6.02, 0x3a3a33, [0, 2.46, 0]);
  b.box(.5, .4, .08, 0xdad6c2, [0, 1.4, -3.02]);
  return b.mesh(vertexMat());
}
