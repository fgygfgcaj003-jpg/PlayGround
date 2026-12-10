import * as THREE from 'three';
import { PartBuilder, vertexMat, glassMat, taperBox, makeCanvasTexture, clamp, mulberry32 } from './util.js';

const C = {
  concrete: 0x9b9a8c, concrete2: 0x7f7f74, darkCon: 0x5f615b,
  metal: 0x59636a, metal2: 0x424b51, green: 0x4b5a49, green2: 0x39463a,
  olive: 0x566044, tan: 0x91835f, sand: 0x9d8e66, rust: 0x7a4b36,
  white: 0xd7d4c4, red: 0xb64a3b, yellow: 0xb79b45, black: 0x202322,
  wood: 0x6d5335, glass: 0x1a2d36
};

function glass(w, h, d, pos, rot = [0, 0, 0]) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), glassMat({ opacity: .55 }));
  m.position.set(pos[0], pos[1], pos[2]); m.rotation.set(rot[0], rot[1], rot[2]);
  m.castShadow = false; m.receiveShadow = true; return m;
}
function trimBox(b, w, h, d, color, pos, rot) { b.box(w, h, d, color, pos, rot); }

// Solid gable roof. The two slopes meet exactly at the ridge, the triangular
// gable ends are filled in, and there is a proper overhang + fascia, so the
// building never reads as a hollow shell with floating panels.
// width/depth = building footprint, rise = ridge height above the eaves.
function addGableRoof(b, width, depth, rise, eaveY, color, opts = {}) {
  const t = opts.thickness ?? .32;
  const ov = opts.overhang ?? .7;
  const gov = opts.gableOverhang ?? Math.min(ov, .22);
  const alongZ = !!opts.ridgeAlongZ;
  const span = alongZ ? width : depth;       // horizontal distance eave -> ridge
  const len = alongZ ? depth : width;        // ridge length
  const half = span / 2;
  const ang = Math.atan2(rise, half);
  const slope = Math.hypot(half, rise) + ov;
  const floorY = eaveY;
  const capColor = opts.gableColor ?? color;

  if (!alongZ) {
    // ridge runs along X, slopes face +/-Z
    const cy = rise - Math.sin(ang) * slope / 2 + Math.cos(ang) * t / 2;
    const cz = Math.cos(ang) * slope / 2 + Math.sin(ang) * t / 2;
    b.box(len + gov * 2, t, slope, color, [0, floorY + cy, cz], [ang, 0, 0]);
    b.box(len + gov * 2, t, slope, color, [0, floorY + cy, -cz], [-ang, 0, 0]);
    b.box(len + gov * 2, t * .9, .8, opts.ridgeColor ?? color, [0, floorY + rise + t * .35, 0]);
    if (opts.fascia !== false) {
      const fz = half + Math.cos(ang) * ov;
      const fy = floorY - Math.sin(ang) * ov + t * .25;
      b.box(len + gov * 2, t * 1.5, .18, opts.fasciaColor ?? color, [0, fy, fz]);
      b.box(len + gov * 2, t * 1.5, .18, opts.fasciaColor ?? color, [0, fy, -fz]);
    }
    const shape = new THREE.Shape();
    shape.moveTo(-half, 0); shape.lineTo(half, 0); shape.lineTo(0, rise); shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: .34, bevelEnabled: false });
    geo.translate(0, 0, -.17);
    b.add(geo, capColor, [width / 2 - .17, floorY, 0], [0, Math.PI / 2, 0]);
    b.add(geo, capColor, [-width / 2 + .17, floorY, 0], [0, Math.PI / 2, 0]);
    if (opts.bargeboard !== false) {
      const bl = slope - .1, by = rise - Math.sin(ang) * slope / 2, bz = Math.cos(ang) * slope / 2;
      const bc = opts.bargeColor ?? opts.fasciaColor ?? color;
      for (const sx of [-1, 1]) {
        b.box(.14, .24, bl, bc, [sx * (width / 2 + gov), floorY + by, bz], [ang, 0, 0]);
        b.box(.14, .24, bl, bc, [sx * (width / 2 + gov), floorY + by, -bz], [-ang, 0, 0]);
      }
    }
  } else {
    // ridge runs along Z, slopes face +/-X
    const cx = Math.cos(ang) * slope / 2 + Math.sin(ang) * t / 2;
    const cy = rise - Math.sin(ang) * slope / 2 + Math.cos(ang) * t / 2;
    b.box(slope, t, len + gov * 2, color, [cx, floorY + cy, 0], [0, 0, -ang]);
    b.box(slope, t, len + gov * 2, color, [-cx, floorY + cy, 0], [0, 0, ang]);
    b.box(.8, t * .9, len + gov * 2, opts.ridgeColor ?? color, [0, floorY + rise + t * .35, 0]);
    if (opts.fascia !== false) {
      const fx = half + Math.cos(ang) * ov;
      const fy = floorY - Math.sin(ang) * ov + t * .25;
      b.box(.18, t * 1.5, len + gov * 2, opts.fasciaColor ?? color, [fx, fy, 0]);
      b.box(.18, t * 1.5, len + gov * 2, opts.fasciaColor ?? color, [-fx, fy, 0]);
    }
    const shape = new THREE.Shape();
    shape.moveTo(-half, 0); shape.lineTo(half, 0); shape.lineTo(0, rise); shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: .34, bevelEnabled: false });
    geo.translate(0, 0, -.17);
    b.add(geo, capColor, [0, floorY, depth / 2 - .17], [0, 0, 0]);
    b.add(geo, capColor, [0, floorY, -depth / 2 + .17], [0, 0, 0]);
    if (opts.bargeboard !== false) {
      const bl = slope - .1, by = rise - Math.sin(ang) * slope / 2, bx = Math.cos(ang) * slope / 2;
      const bc = opts.bargeColor ?? opts.fasciaColor ?? color;
      for (const sz of [-1, 1]) {
        b.box(bl, .24, .14, bc, [bx, floorY + by, sz * (depth / 2 + gov)], [0, 0, -ang]);
        b.box(bl, .24, .14, bc, [-bx, floorY + by, sz * (depth / 2 + gov)], [0, 0, ang]);
      }
    }
  }
}

// ============================================ HANGAR
export function buildHangar(world, x, z, rot = 0, team = 'blue') {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const w = 24, d = 30, h = 8;
  const b = new PartBuilder();
  b.box(w + 3, .35, d + 3, C.concrete2, [0, .18, 0]);
  b.box(w, .22, d, C.darkCon, [0, .36, 0]);
  b.box(w - 3, .1, d - 2, 0x4a504b, [0, .5, 0]);       // interior floor
  b.box(.7, h, d, C.green2, [-w / 2, h / 2, 0]);
  b.box(.7, h, d, C.green2, [w / 2, h / 2, 0]);
  b.box(w, h, .7, C.green, [0, h / 2, -d / 2]);
  // front wall with a real door opening
  b.box(4.2, h, .7, C.green, [-w / 2 + 2.1, h / 2, d / 2]);
  b.box(4.2, h, .7, C.green, [w / 2 - 2.1, h / 2, d / 2]);
  b.box(w - 8.4, 1.1, .7, C.green, [0, h - .55, d / 2]);
  // arch roof
  const R = w / 2 + .5;
  for (let i = 0; i < 9; i++) {
    const a0 = -Math.PI / 2 + (i / 9) * Math.PI, a1 = -Math.PI / 2 + ((i + 1) / 9) * Math.PI;
    const am = (a0 + a1) / 2, len = R * (a1 - a0) * 1.05;
    b.box(len, .34, d + 1.6, i % 2 ? 0x47524a : 0x4f5a50, [Math.sin(am) * R, h + Math.cos(am) * R, 0], [0, 0, -am]);
  }
  // ribs
  for (const zz of [-d / 2 + 2, 0, d / 2 - 2]) {
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI / 2 + (i / 8) * Math.PI;
      b.box(.25, 1, .35, C.metal2, [Math.sin(a) * R, h + Math.cos(a) * R, zz], [0, 0, -a]);
    }
  }
  // front door frame + open interior
  b.box(w + 1, .6, .8, C.metal2, [0, h + .2, d / 2]);
  b.box(.8, h, .8, C.yellow, [-w / 2 + 1, h / 2, d / 2 + .1]);
  b.box(.8, h, .8, C.yellow, [w / 2 - 1, h / 2, d / 2 + .1]);
  b.box(2.2, h - 1.4, .2, 0x232a25, [w / 2 - 6, (h - 1.4) / 2 + .3, d / 2 + .2]);
  // hazard stripes
  for (let i = 0; i < 8; i++) b.box(1.1, .35, .12, i % 2 ? C.black : C.yellow, [-w / 2 + 2 + i * 2.2, h + .2, d / 2 + .35]);
  // interior light
  b.box(3, .15, 8, 0xf0e3b0, [0, h - .6, -2]);
  const mesh = b.mesh(vertexMat({ side: THREE.DoubleSide })); g.add(mesh);
  g.add(glass(6, 1.6, .2, [-w / 2 + 6.5, h - 1.4, d / 2 - .3]));
  world.addBuilding(g, { x, z, rot, hw: w / 2 + 1, hd: d / 2 + 1, hp: 850, radius: 20, name: 'AIRCRAFT HANGAR' });
  return g;
}

// ============================================ CONTROL TOWER
export function buildControlTower(world, x, z, rot = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const b = new PartBuilder();
  b.box(9, .5, 9, C.concrete2, [0, .25, 0]);
  b.box(7, 12, 7, C.concrete, [0, 6.2, 0]);
  b.box(7.4, .4, 7.4, C.concrete2, [0, 12.3, 0]);
  b.box(5.5, 4, 5.5, C.concrete, [0, 14.4, 0]);
  // shaft detailing: pilasters, floor bands, windows, entrance
  for (const sx of [-1, 1]) for (const sz of [-1, 1])
    b.box(.24, 12, .24, C.concrete2, [sx * 3.42, 6.2, sz * 3.42]);
  for (const yy of [3.4, 7.0, 9.6]) b.box(7.1, .16, 7.1, C.concrete2, [0, yy, 0]);
  for (const yy of [8.4, 10.6]) {
    b.box(2.6, .9, .12, 0x2b3a3c, [0, yy, 3.52]);
    b.box(2.76, .1, .18, 0x8f9084, [0, yy + .52, 3.54]);
    b.box(2.76, .1, .18, 0x8f9084, [0, yy - .52, 3.54]);
    b.box(.12, .9, .12, 0x2b3a3c, [1.4, yy, 3.52]);
    b.box(.12, .9, .12, 0x2b3a3c, [-1.4, yy, 3.52]);
    b.box(.12, .12, .12, 0x2b3a3c, [3.52, yy, 0]);
    b.box(.12, .12, .12, 0x2b3a3c, [-3.52, yy, 0]);
  }
  b.box(1.8, 2.8, .16, 0x3a403e, [0, 1.4, 3.54]);
  b.box(2.2, .16, .5, C.concrete2, [0, 2.9, 3.62]);
  b.box(2.4, .55, .12, 0x2e3a3a, [0, 3.9, 3.6]);
  b.box(2.0, .1, .14, C.white, [0, 3.98, 3.66]);
  // hollow glass control cab (not a solid block, so the windows actually show)
  b.box(9.6, .4, 9.6, C.metal2, [0, 16.7, 0]);        // cab floor
  b.box(9.4, .7, 9.4, C.concrete, [0, 17.25, 0]);      // sill band
  b.box(9.4, .7, 9.4, C.metal2, [0, 20.15, 0]);        // header band
  b.box(9.2, .1, 9.2, 0x2b3230, [0, 17.0, 0]);         // dark interior floor
  for (const sx of [-1, 1]) for (const sz of [-1, 1])
    b.box(.55, 3.6, .55, C.metal2, [sx * 4.42, 18.7, sz * 4.42]);
  // window mullions
  for (let i = -2; i <= 2; i++) {
    const p = i * 1.72;
    b.box(.14, 2.2, .2, C.metal, [p, 18.7, 4.5]);
    b.box(.14, 2.2, .2, C.metal, [p, 18.7, -4.5]);
    b.box(.2, 2.2, .14, C.metal, [4.5, 18.7, p]);
    b.box(.2, 2.2, .14, C.metal, [-4.5, 18.7, p]);
  }
  // console + ceiling light inside the cab
  b.box(2.4, .75, .8, 0x3f4847, [0, 17.6, 2.9]);
  b.box(1.2, .08, .5, 0x7fd0ff, [0, 17.98, 2.9]);
  b.box(1.5, .08, 1.5, 0xf0e3b0, [0, 20.0, 0]);
  b.box(9.9, .4, 9.9, C.concrete2, [0, 20.6, 0]);
  // railing
  for (const s of [-1, 1]) {
    b.box(.12, 1.0, 9.5, C.metal, [s * 4.8, 21.1, 0]);
    b.box(9.5, 1.0, .12, C.metal, [0, 21.1, s * 4.8]);
  }
  b.cyl(.22, .3, 13, 6, C.metal, [0, 27, 0]);
  b.cyl(.1, .12, 8, 5, C.metal2, [0, 36, 0]);
  b.box(3.2, .25, .25, C.metal, [0, 33, 0]);
  b.box(.15, .15, 3.2, C.metal, [0, 30.5, 0]);
  b.box(2.4, 1.4, 2.4, C.metal2, [0, 22.2, -2.2]);
  b.box(.55, .4, 2.4, C.metal, [0, 23.4, -2.2]);
  // access stairs with stringers and handrail (ground -> mid landing)
  const stepN = 14, stepRise = 11.6 / stepN, stepRun = .78, stairAng = Math.atan2(11.6, stepRun * stepN);
  for (let i = 0; i < stepN; i++) {
    const y = .4 + stepRise * (i + .5), z = 12.4 - i * stepRun;
    b.box(2.2, .16, .84, C.metal, [4.7, y, z]);
    b.box(.07, .95, .07, C.metal, [5.72, y + .5, z]);
  }
  b.box(.22, .38, 16.1, C.metal2, [3.66, 6.2, 7.1], [stairAng, 0, 0]);
  b.box(.22, .38, 16.1, C.metal2, [5.74, 6.2, 7.1], [stairAng, 0, 0]);
  b.box(.08, .08, 16.1, C.metal, [5.74, 7.2, 7.1], [stairAng, 0, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  for (const [sx, sz, ry] of [[1, 0, 0], [-1, 0, 0], [0, 1, Math.PI / 2], [0, -1, Math.PI / 2]]) {
    const gm = glass(8.8, 2.2, .18, [sx * 4.5, 18.7, sz * 4.5], [0, ry, 0]);
    g.add(gm);
  }
  // radar dish
  const dish = new THREE.Mesh(new THREE.SphereGeometry(1.6, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2.7), new THREE.MeshStandardMaterial({ color: 0xc9c8b8, side: THREE.DoubleSide, roughness: .6 }));
  dish.rotation.x = -1.1; dish.position.set(2.6, 22.4, 0); g.add(dish);
  world.addBuilding(g, { x, z, rot, hw: 5, hd: 5, hp: 700, radius: 12, name: 'CONTROL TOWER' });
  return g;
}

// ============================================ WAREHOUSE
export function buildWarehouse(world, x, z, rot = 0, scale = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(scale);
  const b = new PartBuilder();
  const w = 22, d = 14, h = 7;
  b.box(w + 2, .5, d + 2, C.concrete2, [0, .25, 0]);
  b.box(w, h, d, 0x6a6e64, [0, h / 2, 0]);
  // solid gable roof with filled gable ends
  addGableRoof(b, w, d, 2.7, h, 0x646b60, {
    thickness: .3, overhang: .7, gableColor: 0x6a6e64,
    ridgeColor: 0x51584f, fasciaColor: 0x9a9a8c, bargeColor: 0x8f9388
  });
  // roof panel seams
  for (let i = 0; i < 8; i++) {
    const x = -w / 2 + 1.6 + i * 2.7;
    b.box(.1, .05, Math.hypot(d / 2, 2.7) + .5, 0x474e46, [x, h + 1.62, d * .27], [Math.atan2(2.7, d / 2), 0, 0]);
    b.box(.1, .05, Math.hypot(d / 2, 2.7) + .5, 0x474e46, [x, h + 1.62, -d * .27], [-Math.atan2(2.7, d / 2), 0, 0]);
  }
  // corrugation
  for (let i = 0; i < 10; i++) b.box(.2, h - .5, .15, 0x5a5f55, [-w / 2 + 1 + i * 2.2, h / 2, d / 2 + .05]);
  // roller doors
  for (let i = 0; i < 2; i++) {
    b.box(4.4, 4.4, .18, 0x3e4545, [-5.5 + i * 11, 2.4, d / 2 + .1]);
    for (let j = 0; j < 7; j++) b.box(4.2, .1, .22, 0x596060, [-5.5 + i * 11, .7 + j * .55, d / 2 + .2]);
    b.box(4.8, .5, .3, C.yellow, [-5.5 + i * 11, 4.9, d / 2 + .12]);
  }
  b.box(w - 2, .8, .2, C.metal2, [0, 5.8, d / 2 + .1]);
  for (let i = 0; i < 4; i++) b.box(1.2, .7, .1, 0x2c3335, [-6 + i * 4, 6.2, d / 2 + .2]);
  b.box(2.8, 3.1, .2, 0x3d4444, [w / 2 - 4, 1.8, d / 2 + .15]);
  // side vents / pipes
  b.cyl(.3, .3, 5, 6, C.metal, [w / 2 + .2, 4, -3]);
  b.box(1.4, 1.2, 1.0, C.concrete, [-w / 2 + 3, h - .5, 2]);
  // sign on the gable end
  b.box(.14, 1.3, 5.2, 0x2e3a3a, [w / 2 + .06, h + 1.15, 0]);
  b.box(.16, .14, 4.4, C.white, [w / 2 + .15, h + 1.45, 0]);
  b.box(.16, .14, 3.2, C.white, [w / 2 + .15, h + 1.1, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  g.add(glass(3, 1.1, .2, [-w / 2 - .05, 4.2, 0], [0, Math.PI / 2, 0]));
  world.addBuilding(g, { x, z, rot, hw: (w / 2 + 1) * scale, hd: (d / 2 + 1) * scale, hp: 600, radius: 18, name: 'HARBOR WAREHOUSE' });
  return g;
}

// ============================================ BARRACKS
export function buildBarracks(world, x, z, rot = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const b = new PartBuilder();
  const w = 17, d = 9, h = 4.4;
  b.box(w + 2, .45, d + 2, C.concrete2, [0, .22, 0]);
  b.box(w, h, d, 0x7a7868, [0, h / 2, 0]);
  // solid roof + filled gable ends
  addGableRoof(b, w, d, 3.0, h, 0x6d6b58, {
    thickness: .32, overhang: .5, gableColor: 0x7a7868,
    ridgeColor: 0x55584b, fasciaColor: 0x9a9785, bargeColor: 0x9a9785
  });
  // roof seams
  for (let i = 0; i < 6; i++) {
    const x = -w / 2 + 2 + i * 2.9;
    b.box(.09, .05, Math.hypot(d / 2, 3.0) + .3, 0x4a4b42, [x, h + 1.65, d * .25], [Math.atan2(3.0, d / 2), 0, 0]);
    b.box(.09, .05, Math.hypot(d / 2, 3.0) + .3, 0x4a4b42, [x, h + 1.65, -d * .25], [-Math.atan2(3.0, d / 2), 0, 0]);
  }
  for (let i = 0; i < 5; i++) {
    b.box(1.5, 1.2, .18, 0x233234, [-6 + i * 3, 2.4, d / 2 + .05]);
    b.box(1.7, .12, .3, C.white, [-6 + i * 3, 1.7, d / 2 + .12]);
    b.box(.12, 1.35, .25, 0x2c3335, [-6 + i * 3, 2.4, d / 2 + .13]);
  }
  b.box(1.5, 3.0, .18, 0x3a403e, [0, 1.5, d / 2 + .07]);
  b.box(2.0, .2, .8, C.concrete, [0, .3, d / 2 + .5]);
  b.box(1.2, .7, .7, 0x8a8b7c, [w / 2 - 2, h + .8, 0]);
  b.cyl(.16, .16, 4, 5, C.metal, [w / 2 - .6, h + 1.6, -3]);
  b.box(2.2, .5, .7, 0x4a4f47, [-w / 2 + 2, h + .8, 1.5]);
  // door steps
  b.box(2.2, .16, .6, C.concrete2, [0, .1, d / 2 + .8]);
  // gable-end windows
  for (const sx of [-1, 1]) for (const dz of [-2.2, 2.2]) {
    b.box(.14, 1.1, 1.3, 0x233234, [sx * (w / 2 + .02), 2.55, dz]);
    b.box(.2, .1, 1.55, 0x9d9d8d, [sx * (w / 2 + .03), 2.05, dz]);
    b.box(.2, .1, 1.55, 0x9d9d8d, [sx * (w / 2 + .03), 3.05, dz]);
    b.box(.2, 1.2, .1, 0x9d9d8d, [sx * (w / 2 + .03), 2.55, dz - .7]);
    b.box(.2, 1.2, .1, 0x9d9d8d, [sx * (w / 2 + .03), 2.55, dz + .7]);
  }
  // side door + small canopy
  b.box(.16, 2.7, 1.3, 0x3a403e, [w / 2 + .03, 1.35, 0]);
  b.box(.9, .12, 1.8, 0x4b4d44, [w / 2 + .45, 3.0, 0]);
  // corner drainpipes
  for (const sx of [-1, 1]) for (const sz of [-1, 1])
    b.cyl(.11, .11, 4.2, 6, 0x4d5148, [sx * (w / 2 - .35), 2.1, sz * (d / 2 - .2)]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.addBuilding(g, { x, z, rot, hw: w / 2 + 1, hd: d / 2 + 1, hp: 450, radius: 13, name: 'BARRACKS' });
  return g;
}

// ============================================ TENT
export function buildTent(world, x, z, rot = 0, scale = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(scale);
  const b = new PartBuilder();
  b.box(4.9, .14, 7.9, C.darkCon, [0, .07, 0]);
  b.box(4.2, 2.15, 7.2, 0x6b6a51, [0, 1.08, 0]);
  // canvas seams / frame ribs
  for (let i = 0; i < 6; i++) b.box(.07, 2.05, .07, 0x565b42, [0, 1.1, -3.3 + i * 1.32]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1])
    b.box(.12, 2.2, .12, 0x4f553e, [sx * 2.05, 1.1, sz * 3.55]);
  b.box(4.35, .2, 7.35, 0x555a45, [0, 2.15, 0]);
  // solid pitched roof with closed gable ends
  addGableRoof(b, 4.2, 7.2, 1.35, 2.24, 0x68704f, {
    ridgeAlongZ: true, thickness: .16, overhang: .55, gableColor: 0x6b6a51,
    ridgeColor: 0x4a4f3c, fascia: false
  });
  // door on the gable end
  b.box(1.5, 1.9, .16, 0x2b2f27, [0, 1.0, 3.62]);
  b.box(1.66, .12, .22, 0x565b42, [0, 2.0, 3.64]);
  b.box(.12, 2.0, .22, 0x565b42, [-.83, 1.0, 3.64]);
  b.box(.12, 2.0, .22, 0x565b42, [.83, 1.0, 3.64]);
  b.box(2.2, .13, .15, C.white, [0, 1.55, 3.73]);
  b.box(.12, .55, .15, C.red, [-.35, 1.65, 3.74]);
  b.box(.45, .13, .15, C.red, [-.35, 1.65, 3.74]);
  b.box(.35, .55, .2, C.metal, [2.1, 1.4, 3.4]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.addBuilding(g, { x, z, rot, hw: 2.6 * scale, hd: 4.1 * scale, hp: 120, radius: 7, name: 'FIELD TENT' });
  return g;
}

// ============================================ WATCHTOWER
export function buildWatchtower(world, x, z, rot = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const b = new PartBuilder();
  b.box(5, .4, 5, C.concrete2, [0, .2, 0]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.box(.32, 8, .32, C.wood, [sx * 1.7, 4, sz * 1.7]);
    b.box(.12, .12, 4.2, C.wood, [sx * 1.7, 5.2, 0], [0, 0, .5]);
  }
  b.box(4.2, .3, 4.2, C.wood, [0, 8, 0]);
  b.box(4.0, .14, 4.0, C.metal2, [0, 8.2, 0]);
  b.box(4.0, .2, 4.0, C.wood, [0, 8.25, 0]);
  b.box(3.6, .5, 3.6, 0x5c604f, [0, 8.6, 0]);          // sill
  b.box(3.6, .5, 3.6, 0x5c604f, [0, 10.6, 0]);         // header
  for (const sx of [-1, 1]) for (const sz of [-1, 1])
    b.box(.22, 2.5, .22, 0x4d5243, [sx * 1.68, 9.6, sz * 1.68]);
  // solid pitched roof
  addGableRoof(b, 4.2, 4.2, .95, 10.85, 0x5a5f52, {
    thickness: .18, overhang: .28, gableOverhang: .12, gableColor: 0x5c604f,
    ridgeColor: 0x3f443c, fasciaColor: 0x6b6f61, bargeColor: 0x6b6f61
  });
  // sandbag parapet around the platform
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) {
    b.box(.62, .3, .4, C.sand, [-1.55 + i * .78, 8.4, s * 1.95]);
    b.box(.4, .3, .62, C.sand, [s * 1.95, 8.4, -1.55 + i * .78]);
    b.box(.62, .28, .4, C.sand, [-1.55 + i * .78, 8.68, s * 1.95]);
    b.box(.4, .28, .62, C.sand, [s * 1.95, 8.68, -1.55 + i * .78]);
  }
  b.box(.15, 8, .15, C.metal, [2.6, 4, 1.5]);
  for (let i = 0; i < 10; i++) b.box(1.3, .12, .25, C.metal, [2.6, 1 + i * .72, 1.5]);
  b.box(.1, 2.4, .1, C.metal, [1.8, 11, 1.8]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  g.add(glass(2.9, 1.3, .15, [0, 9.6, 1.78]));
  g.add(glass(.15, 1.3, 2.9, [1.78, 9.6, 0]));
  g.add(glass(2.9, 1.3, .15, [0, 9.6, -1.78]));
  g.add(glass(.15, 1.3, 2.9, [-1.78, 9.6, 0]));
  world.addBuilding(g, { x, z, rot, hw: 2.8, hd: 2.8, hp: 240, radius: 6, name: 'WATCHTOWER' });
  return g;
}

// ============================================ RADAR
export function buildRadar(world, x, z, rot = 0, scale = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(scale);
  const b = new PartBuilder();
  b.box(5, .6, 5, C.concrete2, [0, .3, 0]);
  b.box(2.2, 2.8, 2.2, C.metal2, [0, 1.9, 0]);
  b.box(1.0, 1.6, 1.0, 0x5c6468, [0, 3.9, 0]);
  b.cyl(.16, .22, 6.5, 7, C.metal, [0, 7.5, 0]);
  b.box(2.2, 2.6, .5, 0x4b5458, [0, 4.1, 1.1]);
  b.box(.6, .5, .7, C.darkCon, [0, 9.2, 0]);
  b.box(5.5, .12, .18, C.metal, [0, 10.2, 0]);
  b.box(.18, .12, 3.2, C.metal, [0, 10.2, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  const dish = new THREE.Group();
  const db = new PartBuilder();
  db.add(new THREE.SphereGeometry(2.5, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2.8), 0xb9bdb2, [0, 0, 0]);
  db.cyl(.08, .12, 2.3, 6, C.metal, [0, -.6, 0]);
  dish.add(db.mesh(vertexMat()));
  dish.position.set(0, 10.5, 0); dish.rotation.x = -1.05; g.add(dish);
  world.radars = world.radars || []; world.radars.push(dish);
  b.box(2.4, .5, .1, C.yellow, [0, 1.5, 1.2]);
  b.box(2.4, .5, .1, C.red, [0, 1.5, -1.2]);
  world.addBuilding(g, { x, z, rot, hw: 3, hd: 3, hp: 300, radius: 8, name: 'RADAR STATION' });
  return g;
}

// ============================================ FUEL TANK
export function buildFuelTank(world, x, z, scale = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(scale);
  const b = new PartBuilder();
  const R = 4.2, H = 7;
  b.cyl(R + .6, R + .6, .4, 18, C.concrete2, [0, .2, 0]);
  b.cyl(R, R, H, 20, 0xa3a294, [0, H / 2 + .4, 0]);
  b.sphere(R, 0xa8a798, [0, H + .3, 0], 20, [1, .32, 1]);
  b.cyl(R + .12, R + .12, .18, 20, 0x6a6c62, [0, H * .28, 0]);
  b.cyl(R + .12, R + .12, .18, 20, 0x6a6c62, [0, H * .72, 0]);
  // hazard stripe
  for (let i = 0; i < 18; i++) {
    b.box(1.0, .6, .1, i % 2 ? C.yellow : C.black, [Math.cos(i / 18 * 6.28) * R, 5.5, Math.sin(i / 18 * 6.28) * R], [0, -i / 18 * 6.28, 0]);
  }
  // ladder
  for (let i = 0; i < 12; i++) b.box(.7, .1, .12, 0x6a6c62, [-R - .02, .8 + i * .58, 0], [0, 0, 0]);
  b.box(.1, 7.2, .12, 0x6a6c62, [-R - .28, 4, 0]);
  b.box(.1, 7.2, .12, 0x6a6c62, [-R + .28, 4, 0]);
  // pipes
  b.cyl(.28, .28, 10, 8, 0x7a7c70, [0, .8, -R - 2.5], [Math.PI / 2, 0, 0]);
  b.cyl(.28, .28, 5, 8, 0x7a7c70, [0, .8, -R - 7.4]);
  b.box(1.2, 1.2, 1.2, C.metal, [0, .9, -R - 7.6]);
  b.box(2.4, .5, .1, C.white, [0, 6.4, -R - .15]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.addBuilding(g, { x, z, hw: R + 1, hd: R + 1, hp: 380, radius: 10, name: 'FUEL DEPOT' });
  return g;
}

// ============================================ CRANE
export function buildCrane(world, x, z, rot = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const b = new PartBuilder();
  b.box(6, 1, 6, C.concrete2, [0, .5, 0]);
  const H = 20;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(.28, H, .28, C.yellow, [sx * 1.2, H / 2 + .5, sz * 1.2]);
  for (let i = 0; i < 8; i++) {
    b.box(2.4, .16, .16, C.yellow, [0, 2 + i * 2.4, 1.2], [0, 0, .5]);
    b.box(2.4, .16, .16, C.yellow, [0, 2 + i * 2.4, -1.2], [0, 0, -.5]);
    b.box(.16, .16, 2.4, C.yellow, [1.2, 2 + i * 2.4, 0], [.5, 0, 0]);
    b.box(.16, .16, 2.4, C.yellow, [-1.2, 2 + i * 2.4, 0], [-.5, 0, 0]);
  }
  b.box(4.2, 3.0, 3.4, 0x4f5a5e, [0, H + 1.8, 0]);
  b.box(3.0, 1.3, 2.4, 0x2c383c, [0, H + 2.2, 1.5]);
  // boom
  b.box(1.4, .8, 24, C.yellow, [0, H + 4.2, 9], [-.13, 0, 0]);
  b.box(1.0, .5, 22, 0x3a3f3b, [0, H + 4.55, 9], [-.13, 0, 0]);
  b.box(4, 2.2, 3, 0x4b4f49, [0, H + 3.5, -3.5]);
  b.cyl(.06, .06, 12, 4, 0x222826, [0, H + 1.0, 15], [0, 0, 0]);
  b.box(1.0, .8, 1.0, 0x2c3335, [0, H - 4.2, 18]);
  b.box(1.6, .2, .2, C.yellow, [0, H + 4.0, 21]);
  b.box(.2, 2.0, .2, C.metal, [0, H + 5.2, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.addBuilding(g, { x, z, rot, hw: 4, hd: 4, hp: 550, radius: 12, name: 'HARBOR CRANE' });
  return g;
}

// ============================================ SANDBAGS
export function buildSandbagWall(world, x1, z1, x2, z2, height = 3, collide = true) {
  const g = new THREE.Group();
  const b = new PartBuilder();
  const dx = x2 - x1, dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  const ang = Math.atan2(dx, dz);
  const n = Math.max(2, Math.round(len / .8));
  for (let row = 0; row < height; row++) {
    for (let i = 0; i < n; i++) {
      const t = (i + .5) / n;
      const x = x1 + dx * t, z = z1 + dz * t;
      const y = world.groundAt(x, z) + .25 + row * .38;
      const off = (row % 2) * .3;
      b.box(.8, .4, .42, row % 2 ? 0x92845f : 0x877a58, [x + Math.sin(ang) * off, y, z + Math.cos(ang) * off], [0.05, ang + (i % 3 - 1) * .08, .04]);
    }
  }
  const mesh = b.mesh(vertexMat()); mesh.receiveShadow = true; g.add(mesh);
  world.scene.add(g);
  if (collide) world.addCollider((x1 + x2) / 2, (z1 + z2) / 2, .55, len / 2, ang);
  return g;
}

export function buildSandbagRing(world, x, z, r, segments = 14, gap = 2.4) {
  for (let i = 0; i < segments; i++) {
    if (i < gap || i > segments - gap) continue;
    const a1 = i / segments * Math.PI * 2, a2 = (i + 1) / segments * Math.PI * 2;
    buildSandbagWall(world, x + Math.cos(a1) * r, z + Math.sin(a1) * r, x + Math.cos(a2) * r, z + Math.sin(a2) * r, 2, false);
  }
}

// ============================================ PIER
export function buildPier(world, x, z, len, width = 20, rot = 0, deckY = 5.5) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const b = new PartBuilder();
  b.box(width, .5, len, C.concrete, [0, deckY, 0]);
  b.box(width + .6, .6, .5, C.concrete2, [0, deckY - .1, -len / 2]);
  b.box(width + .6, .6, .5, C.concrete2, [0, deckY - .1, len / 2]);
  for (let i = 0; i < Math.ceil(len / 10); i++) for (const sx of [-1, 1]) {
    b.cyl(.55, .65, deckY + 4, 8, 0x6b6b60, [sx * width / 2 - sx * 1.5, (deckY - 3) / 2, -len / 2 + 5 + i * 10]);
  }
  for (let i = 0; i < Math.ceil(len / 5); i++) {
    b.box(width, .08, .1, 0x7d7c6f, [0, deckY + .3, -len / 2 + 2.5 + i * 5]);
  }
  // bollards & crates
  for (let i = 0; i < 4; i++) {
    b.cyl(.35, .4, .9, 8, C.black, [-width / 2 + 2, deckY + .7, -len / 2 + 10 + i * (len - 20) / 3]);
    b.cyl(.35, .4, .9, 8, C.black, [width / 2 - 2, deckY + .7, -len / 2 + 10 + i * (len - 20) / 3]);
  }
  for (let i = 0; i < 3; i++) b.box(2.2, 1.6, 1.4, i % 2 ? C.rust : C.green2, [-width / 2 + 3, deckY + 1.1, 2 + i * 3], [0, .2 * i, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.scene.add(g);
  world.addSurface(x, z, width / 2, len / 2, deckY + .28, rot);
  return g;
}

// ============================================ BRIDGE
export function buildBridge(world, x1, z1, x2, z2, deckY = 5.2) {
  const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
  const len = Math.hypot(x2 - x1, z2 - z1);
  const ang = Math.atan2(x2 - x1, z2 - z1);
  const g = new THREE.Group(); g.position.set(cx, 0, cz); g.rotation.y = ang;
  const b = new PartBuilder();
  b.box(10, .7, len, C.concrete2, [0, deckY, 0]);
  b.box(8, .2, len, 0x4b4d45, [0, deckY + .45, 0]);
  for (let i = 0; i < Math.floor(len / 6); i++) {
    // side trusses
    b.box(.16, 1.1, 5.8, C.metal, [-4.7, deckY + .95, -len / 2 + 3 + i * 6]);
    b.box(.16, 1.1, 5.8, C.metal, [4.7, deckY + .95, -len / 2 + 3 + i * 6]);
  }
  for (const s of [-1, 1]) {
    b.box(.12, .12, len, C.metal, [s * 4.7, deckY + 1.55, 0]);
    b.box(.12, .12, len, C.metal, [s * 4.7, deckY + .4, 0]);
  }
  for (let i = 0; i < Math.floor(len / 22) + 1; i++) {
    const zz = -len / 2 + 8 + i * 22;
    for (const s of [-1, 1]) b.cyl(.7, .9, deckY + 5, 8, 0x6a6a5e, [s * 3.2, (deckY - 3) / 2, zz]);
    b.box(9, .8, 1.0, C.concrete, [0, deckY - .2, zz]);
  }
  b.box(10.4, .3, len, 0x54574e, [0, deckY - .42, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.scene.add(g);
  world.addSurface(cx, cz, 4.7, len / 2 + 1, deckY + .55, ang);
  world.addCollider(cx, cz, 5.4, len / 2, ang);
  return g;
}

// ============================================ HELIPAD
export function buildHelipad(world, x, z) {
  const g = new THREE.Group(); g.position.set(x, world.groundAt(x, z), z);
  const b = new PartBuilder();
  b.cyl(8, 8.2, .25, 24, C.concrete2, [0, .16, 0]);
  b.cyl(7.2, 7.2, .06, 24, 0x6f7065, [0, .31, 0]);
  b.box(.6, .06, 3.6, C.white, [-1.6, .35, 0]);
  b.box(.6, .06, 3.6, C.white, [1.6, .35, 0]);
  b.box(3.8, .06, .6, C.white, [0, .35, 0]);
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    b.cyl(.16, .16, .2, 5, C.yellow, [Math.cos(a) * 7.4, .3, Math.sin(a) * 7.4]);
  }
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.scene.add(g);
  return g;
}

// ============================================ FLAG
export function buildFlag(world, point) {
  const g = new THREE.Group(); g.position.set(point.x, 0, point.z);
  const y = world.groundAt(point.x, point.z);
  const b = new PartBuilder();
  b.cyl(.14, .18, 11, 8, 0x8a8d82, [0, y + 5.5, 0]);
  b.sphere(.24, 0xc9c7b6, [0, y + 11.1, 0], 6);
  b.box(.9, .5, .9, C.concrete2, [0, y + .25, 0]);
  b.box(.1, .1, 2.2, 0x242a28, [0, y + 8.6, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  const clothMat = new THREE.MeshStandardMaterial({ color: 0x4b9fe8, side: THREE.DoubleSide, roughness: .8 });
  const clothGeo = new THREE.PlaneGeometry(3.2, 1.9, 8, 4);
  const cloth = new THREE.Mesh(clothGeo, clothMat);
  cloth.position.set(1.65, y + 9.6, 0);
  g.add(cloth);
  world.scene.add(g);
  world.flags = world.flags || {};
  world.flags[point.id] = { group: g, cloth, clothMat, y };
  return g;
}

// ============================================ CRATES / BARRIERS
export function buildCrateStack(world, x, z, rot = 0) {
  const g = new THREE.Group(); g.position.set(x, world.groundAt(x, z), z); g.rotation.y = rot;
  const b = new PartBuilder();
  let y = 0;
  for (let i = 0; i < 3; i++) {
    const s = 1.0 + (i % 2) * .2;
    b.box(1.3 * s, 1.0, 1.3 * s, i % 2 ? 0x6e5a3a : 0x55603f, [0, y + .5, 0]);
    b.box(1.34 * s, .08, 1.34 * s, 0x3c3222, [0, y + .55, 0]);
    b.box(1.36 * s, .1, .1, 0x2a2419, [0, y + .7, .62 * s]);
    for (let j = 0; j < 2; j++) b.box(.1, .5, .05, 0xb9b09a, [-.35 + j * .7, y + .8, .66 * s]);
    y += 1.02;
  }
  b.box(1.2, 1.0, 1.2, 0x55603f, [1.7, .5, .2]);
  b.box(1.2, 1.0, 1.2, 0x6e5a3a, [-1.7, .5, -.1], [0, .3, 0]);
  const mesh = b.mesh(vertexMat()); mesh.castShadow = true; g.add(mesh);
  world.scene.add(g);
  return g;
}

export function buildHedgehog(world, x, z, rot = 0) {
  const g = new THREE.Group();
  const b = new PartBuilder();
  const y = world.groundAt(x, z);
  for (let i = 0; i < 3; i++) {
    b.box(.18, 2.4, .18, 0x4a4b44, [x, y + .85, z], [Math.PI / 4, rot + i * Math.PI / 3, 0]);
  }
  const mesh = b.mesh(vertexMat()); g.add(mesh); world.scene.add(g);
  return g;
}

export function buildTankTrap(world, x, z, rot = 0) {
  const b = new PartBuilder();
  const y = world.groundAt(x, z);
  b.box(2.6, .5, .5, 0x5a5b52, [x, y + .35, z]);
  b.box(.35, 1.5, .35, 0x5a5b52, [x - .8, y + .8, z], [0, 0, .7]);
  b.box(.35, 1.5, .35, 0x5a5b52, [x + .8, y + .8, z], [0, 0, -.7]);
  b.box(.35, 1.6, .35, 0x64655a, [x, y + .75, z + .2]);
  const mesh = b.mesh(vertexMat()); world.scene.add(mesh);
  return mesh;
}

// ============================================ HUT / VILLAGE
export function buildHut(world, x, z, rot = 0, scale = 1) {
  const g = new THREE.Group(); g.position.set(x, world.groundAt(x, z), z); g.rotation.y = rot; g.scale.setScalar(scale);
  const b = new PartBuilder();
  // Geometry is local to the group, which is already sitting on the terrain.
  const y = 0;
  b.cyl(3.2, 3.4, 3.4, 10, 0xa59a7c, [0, y + 1.8, 0]);
  b.cyl(3.6, 3.7, .4, 10, 0x8c826a, [0, y + 3.6, 0]);
  b.cone(4.3, 3.0, 10, 0x8a7444, [0, y + 5.2, 0]);
  b.cone(4.4, 1.2, 10, 0x7b673c, [0, y + 6.2, 0]);
  b.box(1.4, 2.2, .2, 0x3d3223, [0, y + 1.3, 3.35]);
  b.box(.9, .8, .2, 0x1d2420, [1.8, y + 2.3, 2.8]);
  b.cyl(.12, .16, 4, 5, 0x5a4a32, [-2.3, y + 4.8, 0]);
  b.box(2.8, .4, 2.8, 0x6a604a, [0, y + .2, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.scene.add(g);
  world.addCollider(x, z, 3.2 * scale, 3.2 * scale, rot);
  world.addBuilding(g, {
    x, z, rot, hw: 2.7 * scale, hd: 2.7 * scale, hp: 200,
    radius: 5 * scale, name: 'DWELLING', collide: false, ground: false, height: 6 * scale
  });
  return g;
}

// ============================================ OBSERVATION POST
export function buildObservationPost(world, x, z, rot = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const y = world.groundAt(x, z);
  const b = new PartBuilder();
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.cyl(.2, .25, 4.5, 6, 0x5a5545, [sx * 1.8, y + 2.2, sz * 1.8]);
  b.box(4.4, .3, 4.4, 0x6b644f, [0, y + 4.5, 0]);
  b.box(3.7, .3, 3.7, 0x7a7057, [0, y + 4.75, 0]);      // cabin floor
  b.box(3.7, .45, 3.7, 0x7a7057, [0, y + 6.62, 0]);     // cabin header
  for (const sx of [-1, 1]) for (const sz of [-1, 1])
    b.box(.24, 1.95, .24, 0x5f5a46, [sx * 1.72, y + 5.72, sz * 1.72]);
  b.box(1.4, .08, 1.4, 0xf0e3b0, [0, y + 6.5, 0]);      // interior light
  addGableRoof(b, 4.3, 4.3, .95, y + 6.85, 0x52584a, {
    thickness: .18, overhang: .3, gableOverhang: .12, gableColor: 0x7a7057,
    ridgeColor: 0x444a3f, fasciaColor: 0x66695b, bargeColor: 0x66695b
  });
  b.box(.12, .2, 3.2, C.metal, [0, y + 4.9, 1.9]);
  b.cyl(.08, .1, 5, 5, C.metal, [1.5, y + 9.6, 1.5]);
  b.box(.2, .1, .2, C.red, [1.5, y + 12.1, 1.5]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  for (const [sx, sz] of [[0, 1], [0, -1], [1, 0], [-1, 0]])
    g.add(glass(sz ? 3.3 : .12, 1.25, sz ? .12 : 3.3, [sx * 1.8, y + 5.95, sz * 1.8]));
  world.addBuilding(g, { x, z, rot, hw: 3, hd: 3, hp: 280, radius: 8, name: 'OBSERVATION POST', collide: false, ground: false });
  world.addCollider(x, z, 2, 2, rot);
  return g;
}

// ============================================ SHIPWRECK
export function buildShipwreck(world, x, z, rot = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.set(.12, rot, .16);
  const b = new PartBuilder();
  b.add(taperBox(5.5, 2.4, 22, .7, .4, 0), 0x5d4a3a, [0, 1.2, 0]);
  b.box(4.4, 1.8, 8, 0x554437, [0, 2.6, 3]);
  b.box(4.0, 1.4, 4, 0x4a3c32, [0, 3.2, 3.6]);
  b.box(.3, 3.2, .3, 0x3f332a, [0, 4.9, 3.6]);
  b.box(3.2, 2.2, .3, 0x3a3029, [0, 2.3, -1]);
  for (let i = 0; i < 6; i++) b.box(.14, 1.4, .14, 0x6a3f2c, [Math.sin(i) * 2, 2.6, -4 + i * 2], [0, 0, .4]);
  b.box(4.0, .2, 2.0, 0x6d3926, [1, 1.4, -5], [.4, .2, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  world.scene.add(g);
  world.addCollider(x, z, 3, 9, rot);
  return g;
}

// ============================================ RUNWAY
export function buildRunway(world, cx, cz, len = 350, width = 44, rot = 0) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#31332f'; ctx.fillRect(0, 0, 1024, 128);
  for (let i = 0; i < 2000; i++) { const v = 40 + Math.random() * 18; ctx.fillStyle = `rgb(${v},${v},${v - 2})`; ctx.fillRect(Math.random() * 1024, Math.random() * 128, 2, 2); }
  ctx.strokeStyle = 'rgba(226,222,198,.85)'; ctx.lineWidth = 3; ctx.setLineDash([34, 30]);
  ctx.beginPath(); ctx.moveTo(30, 64); ctx.lineTo(994, 64); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(226,222,198,.75)'; ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath(); ctx.moveTo(34 + i * 10, 16); ctx.lineTo(34 + i * 10, 52); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(34 + i * 10, 112); ctx.lineTo(34 + i * 10, 76); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(990 - i * 10, 16); ctx.lineTo(990 - i * 10, 52); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(990 - i * 10, 112); ctx.lineTo(990 - i * 10, 76); ctx.stroke();
  }
  ctx.font = 'bold 58px Arial'; ctx.fillStyle = 'rgba(230,226,204,.9)'; ctx.textAlign = 'center';
  ctx.fillText('09', 110, 84); ctx.save(); ctx.translate(914, 64); ctx.rotate(Math.PI); ctx.fillText('27', 0, 20); ctx.restore();
  ctx.strokeStyle = 'rgba(226,222,198,.8)'; ctx.lineWidth = 5;
  ctx.strokeRect(5, 5, 1014, 118);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const baseY = world.groundAt(cx, cz);
  const geo = new THREE.PlaneGeometry(len, width);
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: .85, metalness: .05 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2; mesh.rotation.z = rot; mesh.position.set(cx, baseY + .32, cz);
  mesh.receiveShadow = true; world.scene.add(mesh);
  // taxiway
  const tg = new THREE.Mesh(new THREE.PlaneGeometry(len * .75, 16), new THREE.MeshStandardMaterial({ color: 0x373931, roughness: .9 }));
  tg.rotation.x = -Math.PI / 2; tg.rotation.z = rot; tg.position.set(cx + 22, baseY + .28, cz - 52); tg.receiveShadow = true; world.scene.add(tg);
  // apron
  const ap = new THREE.Mesh(new THREE.PlaneGeometry(120, 34), new THREE.MeshStandardMaterial({ color: 0x3a3c34, roughness: .9 }));
  ap.rotation.x = -Math.PI / 2; ap.position.set(cx + 40, baseY + .27, cz - 62); ap.receiveShadow = true; world.scene.add(ap);
  // edge lights
  const lg = new THREE.SphereGeometry(.18, 5, 4);
  const lm = new THREE.MeshBasicMaterial({ color: 0xffe2a0 });
  const lights = new THREE.InstancedMesh(lg, lm, 80);
  const m = new THREE.Matrix4(); let n = 0;
  for (let i = 0; i < 18; i++) {
    for (const s of [-1, 1]) { m.makeTranslation(cx - len / 2 + 10 + i * (len - 20) / 17, baseY + .55, cz + s * (width / 2 + 1)); lights.setMatrixAt(n++, m); }
  }
  lights.count = n; lights.instanceMatrix.needsUpdate = true; lights.visible = false; world.scene.add(lights);
  world.runwayLights = lights;
  return mesh;
}

export function buildVillage(world, cx, cz) {
  const huts = [[-14, -8, .3], [16, -2, -.5], [4, 18, -.1], [-20, 14, .8], [26, 20, .2]];
  for (const [x, z, r] of huts) buildHut(world, cx + x, cz + z, r, .85 + Math.random() * .3);
  buildSandbagWall(world, cx - 4, cz + 30, cx + 12, cz + 30, 1, false);
}

// A single multi-storey city block. Built from one merged geometry so the
// whole building is one draw call, then registered with world.addBuilding so
// it takes damage, darkens and collapses into rubble when destroyed.
const CITY_WALLS = [0x9a9184, 0x8b8378, 0xa39a8b, 0x827a70, 0x93897b, 0x7d766e];
const CITY_TRIMS = [0x6a625a, 0x746b61, 0x5f5852];
const CITY_ROOFS = [0x4d4b46, 0x58554e, 0x45443f];
function cityBuilding(world, x, z, w, d, h, rot, tone, seed) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const b = new PartBuilder();
  const wall = CITY_WALLS[tone % CITY_WALLS.length];
  const trim = CITY_TRIMS[tone % CITY_TRIMS.length];
  const roof = CITY_ROOFS[tone % CITY_ROOFS.length];
  const glass = 0x2b3a40;
  const base = wall;
  // plinth + main mass
  b.box(w + 1.2, .7, d + 1.2, trim, [0, .35, 0]);
  b.box(w, h, d, wall, [0, h / 2 + .7, 0]);
  // floor bands and windows on all four faces
  const floorH = 3.1, floors = Math.max(2, Math.floor((h - 1) / floorH));
  for (let f = 0; f < floors; f++) {
    const wy = 1.5 + f * floorH;
    if (wy + 1.2 > h) break;
    b.box(w + .12, .18, d + .12, trim, [0, wy + 1.15, 0]);
    b.box(w * .64, 1.15, .16, glass, [0, wy, d / 2 + .02]);
    b.box(w * .64, 1.15, .16, glass, [0, wy, -d / 2 - .02]);
    b.box(.16, 1.15, d * .56, glass, [w / 2 + .02, wy, 0]);
    b.box(.16, 1.15, d * .56, glass, [-w / 2 - .02, wy, 0]);
  }
  // entrance
  b.box(2.8, 3.0, .24, 0x30271f, [0, 2.2, d / 2 + .05]);
  // parapet + roof clutter
  const topY = h + .7;
  b.box(w + .8, .7, d + .8, roof, [0, topY + .35, 0]);
  b.box(w - 1.4, .5, d - 1.4, 0x3b3a36, [0, topY + .55, 0]);
  const ac = 1.2 + (seed % 3) * .5;
  b.box(ac, .9, ac, 0x6b6a62, [w * .2, topY + 1.1, -d * .15]);
  b.cyl(.55, .55, 1.4, 8, 0x7a7366, [-w * .22, topY + 1.4, d * .18]);
  if (tone % 3 === 0) b.box(.16, 3.4, .16, 0x54564c, [0, topY + 2.2, 0]);
  const mesh = b.mesh(vertexMat()); g.add(mesh);
  const hp = Math.round(280 + w * d * 2.4 + h * 18);
  world.addBuilding(g, {
    x, z, rot, hw: w / 2 + .6, hd: d / 2 + .6, hp,
    radius: Math.max(w, d) * .55, name: 'CITY BLOCK', height: h
  });
  return g;
}

// Dense, fully destructible city. Buildings are laid out on a street grid with
// a clear plaza at the objective flag, plus landmarks and low cover. Every
// block is a real damageable building, so artillery and tanks can level it.
export function buildCity(world, cx, cz) {
  const y0 = world.groundAt(cx, cz);
  const rng = mulberry32(((cx * 73856093) ^ (cz * 19349663)) >>> 0);
  // paved plaza
  const plaza = new THREE.Mesh(new THREE.CylinderGeometry(26, 27, .22, 28),
    new THREE.MeshStandardMaterial({ color: 0x8b8577, roughness: .96 }));
  plaza.position.set(cx, y0 + .08, cz); plaza.receiveShadow = true; world.scene.add(plaza);
  // low kerb ring
  const kerb = new PartBuilder();
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2;
    kerb.box(2.4, .45, .7, 0x6f6a5e, [cx + Math.cos(a) * 27, y0 + .22, cz + Math.sin(a) * 27], [0, -a, 0]);
  }
  const km = kerb.mesh(vertexMat()); world.scene.add(km);

  // asphalt street grid so the blocks read as a real city, not houses on grass
  const asphalt = new PartBuilder();
  for (const sx of [-121, -71, -21, 21, 71, 121]) asphalt.box(9, .06, 322, 0x35362f, [cx + sx, y0 + .12, cz]);
  for (const sz of [-150, -101, -47, 9, 65, 115, 160]) asphalt.box(330, .06, 9, 0x35362f, [cx, y0 + .12, cz + sz]);
  const am = asphalt.mesh(vertexMat(), false, true); world.scene.add(am);
  // pale centre dashes on the two widest avenues
  const dashes = new PartBuilder();
  for (let i = -15; i <= 15; i++) {
    dashes.box(1.6, .04, .22, 0xb7b096, [cx + i * 10.5, y0 + .16, cz + 9]);
    dashes.box(.22, .04, 1.6, 0xb7b096, [cx + 21, y0 + .16, cz + i * 10.5]);
  }
  const dm = dashes.mesh(vertexMat(), false, false); world.scene.add(dm);

  // landmark town hall on the north side of the plaza
  const hallY = world.groundAt(cx, cz - 52);
  const hb = new PartBuilder();
  hb.box(26, 10, 16, 0xa89f8f, [0, 5, 0]);
  hb.box(27, .8, 17, 0x726a5e, [0, 10.2, 0]);
  hb.box(9, 15, 9, 0x9c9484, [0, 7.5, -4]);
  hb.box(9.6, .7, 9.6, 0x6f675c, [0, 15.1, -4]);
  hb.box(2, 4.5, .3, 0x2e2118, [0, 2.5, 8.1]);
  for (let f = 0; f < 3; f++) for (let i = -4; i <= 4; i++) {
    hb.box(1.6, 1.8, .2, 0x2b3a40, [i * 2.7, 2.8 + f * 2.6, 8.05]);
    hb.box(1.6, 1.8, .2, 0x2b3a40, [i * 2.7, 2.8 + f * 2.6, -8.05]);
  }
  hb.add(taperBox(8, 6, 8, .5, .5, 0), 0x5f5850, [0, 17.9, -4]);
  hb.box(.16, 4.5, .16, 0x4f5148, [0, 22.5, -4]);
  const hm = hb.mesh(vertexMat());
  const hall = new THREE.Group(); hall.position.set(cx, hallY, cz - 52); hall.add(hm);
  world.addBuilding(hall, { x: cx, z: cz - 52, hw: 13.5, hd: 8.5, hp: 1500, radius: 18, name: 'CITY HALL', height: 16 });

  // a clock/water tower landmark
  const twY = world.groundAt(cx + 62, cz + 64);
  const tb = new PartBuilder();
  tb.cyl(2.4, 3.2, 16, 8, 0x8d8576, [0, 8, 0]);
  tb.cyl(3.4, 3.4, 1.1, 8, 0x6e675c, [0, 16.3, 0]);
  tb.cone(3.6, 3.2, 8, 0x5c554c, [0, 18.4, 0]);
  tb.cyl(.2, .2, 2.4, 5, 0x4c4e46, [0, 20.5, 0]);
  const tm = tb.mesh(vertexMat());
  const tower = new THREE.Group(); tower.position.set(cx + 62, twY, cz + 64); tower.add(tm);
  world.addBuilding(tower, { x: cx + 62, z: cz + 64, hw: 3, hd: 3, hp: 700, radius: 7, name: 'WATER TOWER', height: 18 });

  // street grid of blocks (leave the plaza and the two landmark cells open)
  const cols = [-146, -96, -46, 46, 96, 146];
  const rows = [-128, -74, -20, 38, 92, 138];
  for (const ox of cols) for (const oz of rows) {
    if (Math.hypot(ox, oz) < 62) continue;
    if (ox === -46 && (oz === -74 || oz === -20)) continue; // hall block
    if (ox === 46 && oz === 38) continue;                    // tower block
    const jx = (rng() - .5) * 6, jz = (rng() - .5) * 6;
    const w = 20 + rng() * 13, d = 16 + rng() * 12;
    const h = 7 + rng() * 15 + (Math.abs(ox) < 80 && Math.abs(oz) < 80 ? 5 : 0);
    const rot = (rng() - .5) * .1;
    cityBuilding(world, cx + ox + jx, cz + oz + jz, w, d, h, rot, (rng() * 6) | 0, (rng() * 1000) | 0);
  }

  // street lamps / cover along the plaza edge
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2;
    const lx = cx + Math.cos(a) * 34, lz = cz + Math.sin(a) * 34;
    const lb = new PartBuilder();
    lb.cyl(.09, .12, 4.2, 5, 0x4a4c45, [0, 2.1, 0]);
    lb.box(1.2, .18, .18, 0x4a4c45, [.5, 4.1, 0]);
    lb.sphere(.22, 0xffe9b0, [1.0, 4.0, 0], 6);
    const lm = lb.mesh(vertexMat(), false, false);
    lm.position.set(lx, world.groundAt(lx, lz), lz); world.scene.add(lm);
  }
  buildCrateStack(world, cx - 16, cz + 16, .3);
  buildCrateStack(world, cx + 18, cz - 14, -.4);
  buildSandbagWall(world, cx + 30, cz + 26, cx + 46, cz + 26, 1.5, false);
  buildSandbagWall(world, cx - 46, cz - 30, cx - 30, cz - 30, 1.5, false);
  return { x: cx, z: cz };
}


// A denser settlement than buildVillage: a paved square, a church tower,
// market stalls and two rows of houses. Used for the CITY objective so the
// neutral town reads as a real place bots can garrison and patrol.
export function buildTown(world, cx, cz) {
  const y = world.groundAt(cx, cz);
  const g = new THREE.Group(); g.position.set(cx, 0, cz);
  // plaza slab
  const plaza = new THREE.Mesh(new THREE.CylinderGeometry(13, 13.4, .18, 20),
    new THREE.MeshStandardMaterial({ color: 0x8f876f, roughness: .95 }));
  plaza.position.set(cx, y + .05, cz); plaza.receiveShadow = true; world.scene.add(plaza);
  // church tower / town hall on the north side
  const b = new PartBuilder();
  const ty = world.groundAt(cx, cz - 20);
  b.box(7.5, 9, 8, 0x9d9580, [0, ty + 4.5, -20]);
  b.box(8.1, .5, 8.6, 0x817a67, [0, ty + 9.1, -20]);
  b.box(3.0, 7.5, 3.0, 0x9d9580, [0, ty + 12.6, -22]);
  b.box(3.4, .35, 3.4, 0x817a67, [0, ty + 16.5, -22]);
  addGableRoof(b, 8.1, 8.6, 2.6, ty + 9.35, 0x6d4c34, {
    thickness: .22, overhang: .5, gableColor: 0x9d9580, fasciaColor: 0x7b6a54
  });
  b.cone(3.6, 1.9, 4, 0x6d4c34, [0, ty + 17.3, -22], [0, Math.PI / 4, 0]);
  b.box(1.5, 2.6, .18, 0x4a3828, [0, ty + 1.4, -15.9]);
  for (const sx of [-2.4, 2.4]) b.box(.9, 1.4, .16, 0x20282c, [sx, ty + 5.4, -15.9]);
  b.box(.16, 1.1, .16, 0x54564c, [0, ty + 18.5, -22]);
  b.box(1.4, .2, .2, 0x54564c, [.6, ty + 18.9, -22]);
  const hall = b.mesh(vertexMat());
  hall.position.set(cx, 0, cz); world.scene.add(hall);
  world.addCollider(cx, cz - 20, 4.2, 4.4, 0);
  world.addCollider(cx, cz - 22, 1.8, 1.8, 0);
  // market stalls along the square
  for (const [x, z, rot, col] of [[-9, -2, .2, 0xb1493b], [9, 1, -.3, 0x3f6e8a], [-3, 9, .1, 0xb08b3a], [7, -8, -.15, 0x4a7a54]]) {
    const sy = world.groundAt(cx + x, cz + z);
    const sb = new PartBuilder();
    for (const sx of [-1.4, 1.4]) for (const sz of [-1.1, 1.1]) sb.cyl(.07, .08, 2.3, 5, 0x6a5335, [sx, sy + 1.15, sz]);
    sb.box(3.4, .12, 2.6, 0x7a5d3c, [0, sy + 1.0, 0]);
    sb.box(3.8, .14, 3.0, col, [0, sy + 2.5, 0], [0, 0, .06]);
    sb.box(.7, .55, .7, 0x8c7d55, [-.9, sy + 1.35, .2]);
    sb.box(.5, .38, .55, 0x76694a, [.8, sy + 1.28, -.1]);
    const sm = sb.mesh(vertexMat()); sm.position.set(cx + x, 0, cz + z); sm.rotation.y = rot; world.scene.add(sm);
    world.addCollider(cx + x, cz + z, 1.5, 1.2, rot);
  }
  // houses ringing the square, leaving the flag circle and roads clear
  const ring = [
    [-30, -6, .12, 1.05], [-34, 20, -.2, .9], [-20, 34, .25, 1.1],
    [0, 38, .1, .95], [24, 32, -.3, 1.0], [35, 12, .2, 1.15],
    [31, -18, -.1, .9], [12, -34, .3, 1.05], [-16, -35, -.15, .95]
  ];
  for (const [x, z, r, sc] of ring) buildHut(world, cx + x, cz + z, r, sc);
  // low perimeter wall fragments and crates
  buildSandbagWall(world, cx - 18, cz + 44, cx + 4, cz + 44, 1.4, false);
  buildSandbagWall(world, cx - 44, cz - 8, cx - 44, cz + 10, 1.4, false);
  buildCrateStack(world, cx + 12, cz + 8, .3);
  buildCrateStack(world, cx - 12, cz - 6, -.4);
  return g;
}

// Industrial yard: warehouses, silos, cranes and a container park.
export function buildIndustrialYard(world, cx, cz) {
  buildWarehouse(world, cx - 34, cz - 18, .05, 1.15);
  buildWarehouse(world, cx + 18, cz - 24, -.08, 1.0);
  buildWarehouse(world, cx + 44, cz + 20, .12, .9);
  buildFuelTank(world, cx - 46, cz + 26, 1.1);
  buildFuelTank(world, cx - 30, cz + 34, .85);
  buildFuelTank(world, cx - 14, cz + 38, .7);
  buildCrane(world, cx + 28, cz + 40, .35);
  buildCrane(world, cx + 4, cz + 44, -.25);
  buildWatchtower(world, cx - 58, cz - 2, .35);
  buildWatchtower(world, cx + 58, cz - 2, -.35);
  buildBarracks(world, cx - 10, cz + 14, Math.PI);
  buildCrateStack(world, cx + 32, cz + 4, .2);
  buildCrateStack(world, cx + 38, cz + 1, -.3);
  buildSandbagWall(world, cx - 60, cz + 52, cx - 30, cz + 52, 1.8, false);
  buildSandbagWall(world, cx + 12, cz + 55, cx + 44, cz + 55, 1.8, false);
  // container park
  for (let i = 0; i < 6; i++) {
    const b = new PartBuilder();
    const x = cx + 10 + (i % 3) * 9, z = cz - 2 + Math.floor(i / 3) * 7;
    const y = world.groundAt(x, z);
    const col = i % 2 ? 0x7a4035 : 0x36566b;
    b.box(8.2, 2.7, 4.2, col, [0, 1.35, 0]);
    b.box(8.3, .18, 4.3, 0x22282a, [0, 2.75, 0]);
    for (let k = 0; k < 5; k++) b.box(.22, 2.5, 4.24, 0x1f2628, [-3.2 + k * 1.6, 1.35, 0]);
    const m = b.mesh(vertexMat()); m.position.set(x, y, z); world.scene.add(m);
    world.addCollider(x, z, 4.2, 2.2, 0);
  }
}

// Hilltop fort: stone walls, gun emplacements and a command post.
export function buildFortress(world, cx, cz) {
  buildObservationPost(world, cx, cz - 12, 0);
  buildBarracks(world, cx - 28, cz + 26, 0);
  buildBarracks(world, cx + 30, cz + 24, Math.PI);
  buildWatchtower(world, cx - 52, cz - 28, .35);
  buildWatchtower(world, cx + 52, cz - 28, -.35);
  buildWatchtower(world, cx - 52, cz + 42, .65);
  buildWatchtower(world, cx + 52, cz + 42, -.65);
  buildRadar(world, cx + 26, cz - 34, 0, .85);
  buildFuelTank(world, cx - 30, cz - 30, .7);
  buildHelipad(world, cx + 50, cz - 4);
  buildSandbagRing(world, cx, cz, 34, 18, 2.8);
  buildSandbagWall(world, cx - 62, cz + 8, cx - 62, cz + 46, 2, false);
  buildSandbagWall(world, cx + 62, cz + 8, cx + 62, cz + 46, 2, false);
  buildTankTrap(world, cx - 16, cz + 50, .4);
  buildTankTrap(world, cx + 18, cz + 52, -.3);
  buildCrateStack(world, cx - 6, cz + 12, .2);
}

// Deep-water dock complex with long piers and a warehouse apron.
export function buildDockyard(world, cx, cz, facing = 0) {
  const y0 = world.groundAt(cx, cz);
  buildWarehouse(world, cx - 26, cz + 24, 0, 1.05);
  buildWarehouse(world, cx + 24, cz + 26, 0, .9);
  buildCrane(world, cx - 8, cz + 58, facing);
  buildCrane(world, cx + 22, cz + 60, facing + .2);
  buildPier(world, cx, cz + 128, 190, 24, facing, y0 + .5);
  buildPier(world, cx + 40, cz + 120, 120, 14, facing + .25, y0 + .5);
  buildFuelTank(world, cx - 48, cz + 46, .75);
  buildBarracks(world, cx + 44, cz + 6, Math.PI);
  buildWatchtower(world, cx - 58, cz + 64, .2);
  buildWatchtower(world, cx + 58, cz + 64, -.2);
  buildCrateStack(world, cx + 2, cz + 34, .3);
  buildCrateStack(world, cx - 20, cz + 36, -.25);
  buildSandbagWall(world, cx - 62, cz - 4, cx - 34, cz - 4, 1.8, false);
  const b = new PartBuilder();
  for (let i = 0; i < 5; i++) {
    const x = cx - 36 + i * 12, z = cz + 4, y = world.groundAt(x, z), col = i % 2 ? 0x36566b : 0x7a4035;
    b.box(8.2, 2.7, 4.2, col, [x, y + 1.35, z]);
    b.box(8.3, .18, 4.3, 0x22282a, [x, y + 2.75, z]);
    world.addCollider(x, z, 4.2, 2.2, 0);
  }
  const m = b.mesh(vertexMat()); world.scene.add(m);
}

