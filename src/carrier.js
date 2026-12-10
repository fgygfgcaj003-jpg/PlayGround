import * as THREE from 'three';
import { PartBuilder, vertexMat, glassMat, taperBox, baseById } from './util.js';
import { buildJet, buildHelicopter } from './models.js';
import { buildSoldierModel } from './soldier.js';

export function buildCarrier(world, centerX, centerZ) {
  const f = baseById('F');
  const cx = centerX ?? f?.x ?? 0;
  const cz = centerZ ?? f?.z ?? 2100;
  const group = new THREE.Group();
  group.position.set(cx, 0, cz);
  const b = new PartBuilder();
  const HULL = 0x4a535a, HULL2 = 0x3c444b, DECK = 0x30363a, DECK2 = 0x272c30, WHITE = 0xd9d8c8, ISLAND = 0x545e63, DARK = 0x22272a;

  // hull
  b.add(taperBox(58, 13, 245, .95, .78, 0), HULL, [0, 6.5, 12]);
  b.add(taperBox(30, 12, 62, .72, .18, 0), HULL, [0, 6.2, -145], [0, 0, 0]);
  b.add(taperBox(26, 9, 34, .58, .15, 0), HULL, [0, 5.2, -180]);
  b.box(58, 2.2, 280, HULL2, [0, 12.4, 0]);
  b.box(8, 8, 4, HULL, [0, 8.5, 138]); // stern housing inside the deck footprint
  b.box(4, 4, 10, DARK, [0, 9, 143]);
  // fantail / stern deck extension
  b.box(44, 1.2, 16, HULL2, [0, 12.9, 143]);
  b.box(40, .35, 14, DECK2, [0, 13.7, 143]);
  // hull band + waterline
  b.box(58.2, 1.0, 250, 0x2a3034, [0, 1.2, 10]);
  b.box(58.2, 1.3, 246, 0x5a6266, [0, 3.4, 10]);
  b.box(58.2, .5, 246, 0x8b3b32, [0, .85, 10]);
  // deck
  b.box(64, 1.7, 292, DECK, [0, 13.7, -2]);
  b.box(58, .5, 60, DECK, [0, 14.3, -150]);
  // angled deck
  b.box(30, 1.4, 130, DECK, [-13, 13.9, -55], [0, .13, 0]);
  // deck edges / catwalks
  for (const s of [-1, 1]) {
    b.box(2.4, 1.2, 280, HULL2, [s * 32.5, 13.2, 0]);
    b.box(.22, 1.0, 280, 0x5c6468, [s * 33.6, 14.6, 0]);
    for (let i = 0; i < 24; i++) b.box(.12, 1.4, .12, 0x5c6468, [s * 33.4, 15.2, -133 + i * 11.5]);
    b.box(2.6, .3, 280, 0x616a6e, [s * 33.4, 15.9, 0]);
  }
  // elevators
  for (const z of [-110, -20, 70]) {
    b.box(17, .4, 20, DECK2, [-10, 14.75, z]);
    b.box(17, .1, .2, 0x8a8a78, [-10, 14.98, z - 9.8]);
    b.box(17, .1, .2, 0x8a8a78, [-10, 14.98, z + 9.8]);
  }
  // deck markings via texture plane added separately
  // island superstructure
  b.box(17, 9, 44, ISLAND, [23, 18.7, -18]);
  b.box(15, 4.5, 34, ISLAND, [22, 25.5, -12]);
  b.box(10, 4, 16, ISLAND, [20, 29.5, -6]);
  b.box(8, 9, 8, ISLAND, [20, 36.5, -4]);
  b.box(12, .5, 20, 0x6a7378, [22, 30.3, -22]);
  b.box(10, .5, 14, 0x6a7378, [21, 24.5, 2]);
  // windows
  for (let i = 0; i < 7; i++) b.box(.3, .9, 2.0, 0x1a2c36, [14.55, 21.5, -34 + i * 4.2]);
  for (let i = 0; i < 5; i++) b.box(.3, .8, 1.8, 0x1a2c36, [14.55, 25.8, -24 + i * 4.2]);
  // bridge glass
  b.box(.4, 1.6, 12, 0x15262f, [15.05, 29.7, 4]);
  b.box(.4, 1.4, 6, 0x15262f, [15.05, 33.5, -4]);
  // radar mast
  b.cyl(.25, .35, 17, 8, 0x6d7477, [20, 42, -4]);
  b.cyl(.15, .2, 8, 6, 0x5a6265, [20, 50, -4]);
  b.box(3.4, .2, .2, 0x8a9092, [20, 46, -4]);
  b.box(.2, .2, 4.0, 0x8a9092, [20, 44, -4]);
  // CIWS / missile launchers
  b.cyl(.9, 1.1, 1.0, 10, 0x6c7376, [-24, 15.4, -78]);
  b.cyl(.16, .2, 2.4, 6, 0x2a2e2f, [-24, 16.6, -79.2], [Math.PI / 2, 0, 0]);
  b.box(2.4, 2.0, 4.0, 0x4f585c, [24, 15.6, 82]);
  for (let i = 0; i < 6; i++) b.cyl(.24, .24, .1, 6, 0x1f2425, [23.2 + (i % 3) * .8, 16.4, 80.6 + Math.floor(i / 3) * 1.4], [Math.PI / 2, 0, 0]);
  // railings around deck
  for (const s of [-1, 1]) {
    for (let i = 0; i < 30; i++) b.box(.08, 1.0, .08, 0x656d71, [s * 31.6, 15.2, -140 + i * 9.6]);
    b.box(.1, .1, 286, 0x656d71, [s * 31.6, 15.7, -2]);
  }
  // aircraft elevator platform side
  b.box(2, 5, 18, 0x3c444b, [-33, 10.5, 40]);
  // stern ramp
  b.box(26, 1.2, 12, DECK2, [0, 13.8, 145], [-.12, 0, 0]);
  // hull number panel
  b.box(10, 4, .2, 0x3f474c, [0, 9.5, -196]);
  // bow catapult tracks
  for (const x of [-6, 6]) b.box(1.2, .12, 52, 0x23282b, [x, 14.65, -120]);
  // arresting wires
  for (let i = 0; i < 3; i++) b.box(42, .08, .08, 0x15191a, [0, 14.7, 80 + i * 12]);
  // jet blast deflector
  b.box(13, 2.6, .5, 0x4f585c, [16, 16.0, -65], [-.38, 0, 0]);
  // deck tractors / tow tug
  b.box(3.2, 1.5, 2.2, 0xb49a42, [-24, 15.55, 18]);
  b.box(2.2, .8, 1.6, 0x2b3032, [-24, 16.6, 18]);
  b.box(.7, .7, .7, 0x1d2224, [-25.1, 15.1, 18]);
  b.box(.7, .7, .7, 0x1d2224, [-23.2, 15.1, 18]);
  // deck crane / boom
  b.box(1.2, 5.5, 1.2, 0x5b6366, [-27, 17.1, 96]);
  b.box(.9, .9, 11, 0x6d7477, [-27, 19.6, 91], [.18, 0, 0]);
  b.cyl(.12, .12, 6, 6, 0x2b3032, [-27, 20.4, 85.6]);
  b.box(1.4, 2.6, 1.4, 0x343b3e, [-27, 15.8, 96]);
  // anchor chains and hawse pipes
  for (const s of [-1, 1]) {
    b.cyl(.34, .42, .8, 8, 0x202527, [s * 21, 5.2, -132], [Math.PI / 2, 0, 0]);
    b.box(.7, 2.2, .7, 0x2e3437, [s * 21, 3.6, -128]);
    b.cyl(.28, .28, 1.4, 7, 0x22282a, [s * 25, 13.4, 112], [Math.PI / 2, 0, 0]);
  }
  // life-raft canisters along the island
  for (let i = 0; i < 6; i++) b.cyl(.38, .38, 1.3, 8, 0xd8d5c2, [15.6, 17.1, 8 + i * 3.1], [0, 0, Math.PI / 2]);
  // hangar bay openings under the island
  for (let i = 0; i < 3; i++) b.box(1.0, 4.2, 7.5, 0x141a1c, [14.0, 16.4, 8 + i * 9]);
  for (let i = 0; i < 3; i++) b.box(.4, .5, 8.2, 0x5b6366, [13.6, 18.6, 8 + i * 9]);
  // bow hull number
  b.box(7, 2.6, .22, 0x3d4549, [0, 10.5, -178]);
  // span-wire supports
  for (let i = 0; i < 4; i++) b.box(.16, 3.2, .16, 0x4e5659, [i % 2 ? 18 : -18, 16.6, 116 + i * 7]);
  const hull = b.mesh(vertexMat()); group.add(hull);

  // deck markings texture
  const c = document.createElement('canvas'); c.width = 256; c.height = 1024;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(0,0,0,0)'; ctx.fillRect(0, 0, 256, 1024);
  ctx.strokeStyle = 'rgba(220,218,200,.85)'; ctx.lineWidth = 3;
  ctx.setLineDash([26, 22]); ctx.beginPath(); ctx.moveTo(128, 40); ctx.lineTo(128, 930); ctx.stroke(); ctx.setLineDash([]);
  // landing zone stripes
  ctx.strokeStyle = 'rgba(220,218,200,.7)'; ctx.lineWidth = 2;
  for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.moveTo(62 + i * 14, 20); ctx.lineTo(62 + i * 14, 80); ctx.stroke(); }
  ctx.font = 'bold 74px Arial'; ctx.fillStyle = 'rgba(225,223,205,.85)'; ctx.textAlign = 'center';
  ctx.fillText('27', 128, 120);
  ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(225,223,205,.75)';
  ctx.strokeRect(84, 700, 88, 240);
  ctx.beginPath(); ctx.moveTo(44, 430); ctx.lineTo(212, 430); ctx.stroke();
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const mark = new THREE.Mesh(new THREE.PlaneGeometry(52, 270), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  mark.rotation.x = -Math.PI / 2; mark.position.set(0, 14.58, -12); group.add(mark);

  // runway / deck lights
  const lightGeo = new THREE.SphereGeometry(.18, 5, 4);
  const lightMat = new THREE.MeshBasicMaterial({ color: 0xffd27a });
  const lights = new THREE.InstancedMesh(lightGeo, lightMat, 90);
  const m = new THREE.Matrix4();
  let li = 0;
  for (const s of [-1, 1]) for (let i = 0; i < 34; i++) { m.makeTranslation(s * 26, 14.9, -140 + i * 8.3); lights.setMatrixAt(li++, m); }
  for (let i = 0; i < 22; i++) { m.makeTranslation(-24 + (i % 2) * 48, 14.9, 120 - i * 3.4); lights.setMatrixAt(li++, m); }
  lights.count = li; lights.instanceMatrix.needsUpdate = true; lights.visible = false; group.add(lights);
  world.carrierLights = lights;

  // island radar rotating
  const radar = new THREE.Group();
  const rb = new PartBuilder();
  rb.box(3.6, .18, .18, 0xa0a6a8, [0, 0, 0]);
  rb.box(.18, .18, 3.2, 0xa0a6a8, [0, 0, 0]);
  rb.box(1.0, .5, 1.0, 0x6b7377, [0, -.3, 0]);
  radar.add(rb.mesh(vertexMat())); radar.position.set(20, 43.5, -4); group.add(radar);
  // dish
  const dish = new THREE.Mesh(new THREE.SphereGeometry(2.1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 3), new THREE.MeshStandardMaterial({ color: 0xbfc5c0, side: THREE.DoubleSide, roughness: .6 }));
  dish.rotation.x = -1.2; dish.position.set(18, 30.6, -26); group.add(dish);

  // static aircraft
  try {
    const jet1 = buildJet('blue'); jet1.group.position.set(18, 15.95, 52); jet1.group.rotation.y = .35; jet1.group.scale.setScalar(1.0); group.add(jet1.group);
    const jet2 = buildJet('blue', 'attack'); jet2.group.position.set(-8, 15.95, 28); jet2.group.rotation.y = .35; group.add(jet2.group);
    const bomber = buildJet('blue', 'bomber'); bomber.group.position.set(-12, 16.2, 8); bomber.group.rotation.y = .16; group.add(bomber.group);
    const heli = buildHelicopter('blue'); heli.group.position.set(18, 15.75, -40); heli.group.rotation.y = 1.2; heli.group.scale.setScalar(.9); group.add(heli.group);
    world.carrierRotors = [heli.rotor];
  } catch (e) { console.warn('carrier aircraft', e); }

  // crew
  const crewSpots = [[10, 14.56, 6], [-6, 14.56, 90], [24, 14.56, 4], [-20, 14.56, 110]];
  const crewModels = [];
  crewSpots.forEach((p, i) => {
    const s = buildSoldierModel('blue', i === 0 ? 'naval' : 'crew');
    s.group.position.set(p[0], p[1], p[2]); s.group.rotation.y = i * 1.7;
    s.group.scale.setScalar(1.08); group.add(s.group);
    crewModels.push(s);
  });

  // island number label
  const lc = document.createElement('canvas'); lc.width = 256; lc.height = 64;
  const lctx = lc.getContext('2d'); lctx.fillStyle = 'rgba(30,36,40,1)'; lctx.fillRect(0, 0, 256, 64);
  lctx.font = 'bold 46px Arial'; lctx.fillStyle = '#d8d8c8'; lctx.textAlign = 'center'; lctx.textBaseline = 'middle'; lctx.fillText('CVN-71', 128, 34);
  const lt = new THREE.CanvasTexture(lc); lt.colorSpace = THREE.SRGBColorSpace;
  for (const s of [-1, 1]) {
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.75), new THREE.MeshBasicMaterial({ map: lt }));
    pl.position.set(23 + s * 8.52, 19.2, -18); pl.rotation.y = s * Math.PI / 2; group.add(pl);
  }

  world.scene.add(group);

  // walkable deck + island block
  world.addSurface(cx, cz, 31, 142, 14.56);
  world.addSurface(cx - 13, cz - 55, 14, 65, 14.56, .13);
  world.addSurface(cx, cz + 143, 21, 7, 13.88);
  world.addCollider(cx + 23, cz - 18, 8.5, 22, 0);
  world.addCollider(cx + 22, cz - 12, 8, 17, 0);
  world.addCollider(cx + 20, cz - 4, 5, 4, 0);

  return {
    group, radar, dish, crewModels,
    x: cx, z: cz,
    center: { x: cx, z: cz }, deckY: 14.56,
    spawns: {
      jets: [
        { x: cx + 12, z: cz + 110, yaw: 0, y: 14.56 },
        { x: cx - 12, z: cz + 95, yaw: 0, y: 14.56 },
        { x: cx + 4, z: cz + 72, yaw: 0, y: 14.56, variant: 'bomber' },
      ],
      helis: [{ x: cx + 16, z: cz + 130, yaw: 1.57, y: 14.56 }],
      infantry: [
        { x: cx + 22, z: cz + 100 }, { x: cx + 26, z: cz + 92 }, { x: cx + 18, z: cz + 88 },
        { x: cx - 20, z: cz + 110 }, { x: cx - 26, z: cz + 100 }, { x: cx + 4, z: cz + 120 },
        { x: cx + 8, z: cz + 80 }, { x: cx - 8, z: cz + 118 },
      ],
    }
  };
}
