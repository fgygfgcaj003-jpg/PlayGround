import * as THREE from 'three';
import { PartBuilder, vertexMat } from './util.js';

const TEAMS = {
  blue: { uniform: 0x3b5368, uniform2: 0x2e4354, helmet: 0x33495a, vest: 0x1d272d, accent: 0x4b9fe8, patch: 0x2b5c85 },
  red: { uniform: 0x6e4139, uniform2: 0x57332d, helmet: 0x5a312b, vest: 0x2a201d, accent: 0xe8614f, patch: 0x7d332a },
};
const SKIN = [0xb98a68, 0x9a6c4e, 0x7d5138, 0xc79a76];

const roleGear = {
  rifleman: { pack: 0x2a3029, band: null, bulk: 1 },
  medic: { pack: 0xbfc4b8, band: 0xd8d9cf, bulk: 1.05 },
  engineer: { pack: 0x4b4634, band: 0xd4b456, bulk: 1.08 },
  support: { pack: 0x30382d, band: null, bulk: 1.2 },
  scout: { pack: 0x323a2e, band: 0x8a8f6a, bulk: .92 },
  crew: { pack: 0x232825, band: null, bulk: .95 },
  pilot: { pack: 0x2f3a36, band: null, bulk: .95, flight: true },
  naval: { pack: 0x26323a, band: null, bulk: 1 },
};

function camoPatches(b, color, positions, seed = 1) {
  let s = seed;
  const r = () => { s = (s * 16807) % 2147483647; return (s / 2147483647); };
  for (const p of positions) {
    for (let i = 0; i < 4; i++) {
      const w = .1 + r() * .16, h = .08 + r() * .14;
      b.box(w, h, .012, color, [p[0] + (r() - .5) * p[3], p[1] + (r() - .5) * p[4], p[2]], [0, 0, (r() - .5) * .5]);
    }
  }
}

export function buildSoldierModel(team, role = 'rifleman') {
  const t = TEAMS[team] || TEAMS.blue;
  const gear = roleGear[role] || roleGear.rifleman;
  const skin = SKIN[Math.floor(Math.random() * SKIN.length)];
  const flight = gear.flight;
  const uni = flight ? 0x3d4a42 : t.uniform;
  const uni2 = flight ? 0x303b34 : t.uniform2;
  const group = new THREE.Group();
  const mat = vertexMat({ roughness: .82, metalness: .05 });
  const roleColors = { rifleman: 'RIFLEMAN', medic: 'MEDIC', engineer: 'ENGINEER', support: 'SUPPORT', scout: 'SCOUT', crew: 'CREW', pilot: 'PILOT', naval: 'NAVAL' };

  // ---- torso/head/backpack (one merged mesh)
  const b = new PartBuilder();
  b.box(.52, .24, .32, uni2, [0, .04, 0]); // pelvis
  b.box(.55, .06, .34, 0x262a26, [0, .16, 0]); // belt
  b.add(new THREE.BoxGeometry(.55, .52, .32, 2, 2, 2), uni, [0, .42, 0]);
  b.box(.46, .16, .06, uni2, [0, .55, -.16]); // shoulders
  b.box(.48, .2, .02, t.patch, [0, .36, -.166]); // chest patch
  b.box(.5, .34, .07, gear.pack === 0xbfc4b8 ? 0x3a423a : gear.pack, [0, .44, .19]); // vest front
  b.box(.5, .36, .09, 0x1a2020, [0, .42, .21]);
  for (let i = 0; i < 3; i++) b.box(.12, .1, .045, 0x2e332c, [-.15 + i * .15, .3, .265]);
  // neck + head
  b.cyl(.1, .115, .1, 7, skin, [0, .72, 0]);
  b.sphere(.155, skin, [0, .82, -.01], 8, [.92, 1.04, .96]);
  b.box(.12, .05, .1, 0x6b4b38, [0, .75, -.13]); // jaw shadow
  b.box(.07, .028, .02, 0x191512, [0, .84, -.162]); // eyes shade
  if (!flight) {
    b.sphere(.178, t.helmet, [0, .885, .01], 8, [1, .72, 1.03]); // helmet dome
    b.box(.32, .07, .3, t.helmet, [0, .83, .02]);
    b.box(.2, .06, .12, 0x232a2c, [0, .84, -.15]); // NVG mount
    b.box(.08, .04, .05, 0x2f3d3f, [.06, .84, -.19]);
    b.box(.04, .2, .04, 0x222624, [.14, .74, -.05]); // strap
  } else {
    b.sphere(.185, 0x3a4840, [0, .885, .01], 8, [1, .85, 1.05]);
    b.box(.24, .08, .12, 0x182023, [0, .86, -.15]);
    b.box(.22, .055, .015, 0x5f8a96, [0, .87, -.215]);
  }
  // backpack
  const packW = gear.bulk > 1.1 ? .46 : .38;
  b.box(packW, .44 * gear.bulk, .22, gear.pack, [0, .45, .29]);
  b.box(packW * .8, .16, .12, 0x2a302b, [0, .3, .36]);
  if (role === 'medic') {
    b.box(.16, .1, .02, 0xc23a32, [0, .48, .295]);
    b.box(.06, .16, .02, 0xc23a32, [0, .48, .296]);
    b.box(.08, .22, .02, 0xe4e2d6, [.22, .42, .0]);
  }
  if (role === 'support') {
    b.box(.2, .24, .14, 0x4a4b3d, [.22, .36, .2]);
    for (let i = 0; i < 3; i++) b.box(.05, .16, .05, 0x9a8b52, [-.08 + i * .08, .36, -.21]);
  }
  if (role === 'engineer') {
    b.box(.18, .12, .1, 0x6a5a3b, [-.18, .3, .28]);
    b.box(.12, .18, .02, gear.band, [.18, .5, .24]);
  }
  if (role === 'scout') b.box(.3, .1, .03, gear.band, [0, .61, .19]);
  if (role === 'naval' || role === 'crew') b.box(.3, .08, .02, t.accent, [0, .58, -.18]);
  // rank / team patch
  b.box(.1, .12, .02, t.accent, [-.18, .53, -.17]);
  b.box(.1, .05, .02, 0xe9e5d5, [-.18, .56, -.182]);
  // ---- extra kit: shoulder pads, rig straps, pouches, radio, face
  for (const s of [-1, 1]) {
    b.box(.16, .13, .3, uni2, [s * .29, .56, 0]);
    b.box(.12, .05, .32, 0x232824, [s * .3, .61, 0]);
    b.box(.055, .34, .04, 0x1b211e, [s * .14, .45, -.17], [0, 0, s * .06]);
  }
  b.box(.1, .06, .03, 0x8a8f7e, [0, .44, -.185]);
  b.box(.13, .13, .08, 0x39402f, [-.16, .27, -.2]);
  b.box(.1, .1, .07, 0x2f3529, [.17, .26, -.2]);
  b.box(.07, .12, .07, 0x5a5d43, [.22, .4, -.16]);
  b.box(.06, .1, .06, 0x6a5a3a, [-.22, .4, -.16]);
  b.box(.16, .22, .09, 0x22281f, [.14, .5, .34]); // radio
  b.cyl(.012, .012, .55, 4, 0x151a15, [.2, .78, .34]); // antenna
  b.cyl(.07, .07, .14, 6, 0x4a5138, [-.2, .3, .3], [0, 0, Math.PI / 2]); // canteen
  b.box(.05, .07, .05, 0xa97a58, [0, .81, -.17]); // nose
  b.box(.09, .02, .03, 0x5a3b2c, [0, .755, -.165]); // mouth
  for (const s of [-1, 1]) b.box(.03, .06, .05, 0xa97a58, [s * .155, .81, -.01]); // ears
  b.box(.34, .035, .32, 0x2a3129, [0, .855, .02]); // helmet band
  b.box(.22, .05, .05, 0x141a18, [0, .9, -.15]); // goggles
  b.box(.08, .07, .03, 0xb0a86a, [0, .16, -.17]); // belt buckle
  b.box(.11, .2, .08, 0x252a22, [.24, .05, .06]); // holster
  camoPatches(b, uni2, [[0, .42, .166, .35, .3], [.18, .3, .165, .15, .2]], 9 + (team === 'red' ? 3 : 0));
  const torso = b.mesh(mat); torso.position.y = .95;
  group.add(torso);

  // ---- arms
  function makeArm(side, isGun) {
    const ab = new PartBuilder();
    ab.sphere(.105, uni, [0, -.02, 0], 7);
    ab.add(new THREE.BoxGeometry(.15, .34, .17, 2, 2, 2), uni, [side * .012, -.19, 0]);
    ab.sphere(.095, uni2, [side * .015, -.37, 0], 6);
    ab.add(new THREE.BoxGeometry(.13, .3, .15, 2, 2, 2), uni, [side * .015, -.52, -.01]);
    ab.box(.13, .13, .17, 0x252b28, [side * .015, -.69, -.02]); // glove
    if (role === 'medic') ab.box(.08, .1, .02, 0xd8d9cf, [side * .08, -.22, -.085]);
    if (role === 'engineer') ab.box(.09, .06, .02, 0xd4b456, [side * .08, -.24, -.085]);
    ab.box(.12, .1, .15, 0x2a302b, [0, -.35, 0]); // elbow pad
    ab.box(.1, .1, .1, 0x1e2420, [0, -.74, -.02]); // glove knuckles
    if (isGun) {
      // rifle held in right hand: points -Z
      const gunY = -.7;
      ab.box(.075, .11, .62, 0x222624, [0, gunY, -.23]); // receiver
      ab.box(.055, .07, .3, 0x313630, [0, gunY + .02, -.62]);
      ab.cyl(.022, .022, .52, 6, 0x191d1c, [0, gunY + .025, -.95], [Math.PI / 2, 0, 0]);
      ab.cyl(.033, .033, .12, 6, 0x222624, [0, gunY + .025, -1.23], [Math.PI / 2, 0, 0]);
      ab.box(.055, .2, .11, 0x262b28, [0, gunY - .14, -.19], [.35, 0, 0]); // mag
      ab.box(.06, .12, .25, 0x2c322d, [0, gunY + .02, .22]); // stock
      ab.box(.05, .03, .3, 0x1d2220, [0, gunY + .075, -.28]);
      ab.box(.045, .09, .05, 0x0f1413, [0, gunY + .14, -.25]); // sight
      ab.box(.03, .04, .04, 0x6b4c38, [0, gunY - .01, -.55]); // handguard
      ab.box(.1, .06, .04, 0x4a4f48, [0, gunY + .035, -1.1]);
      ab.box(.05, .05, .16, 0x101413, [0, gunY + .1, -.62]); // optic
      ab.box(.03, .03, .2, 0x1a1e1c, [0, gunY + .15, -.55]);
      ab.box(.015, .13, .015, 0x252a27, [-.035, gunY - .05, -1.0]); // bipod
      ab.box(.015, .13, .015, 0x252a27, [.035, gunY - .05, -1.0]);
      ab.box(.03, .14, .03, 0x2a302b, [0, gunY - .12, -.62]); // foregrip
    }
    const mesh = ab.mesh(mat);
    const pivot = new THREE.Group();
    pivot.position.set(side * .3, 1.47, 0);
    pivot.add(mesh);
    group.add(pivot);
    return pivot;
  }
  const armL = makeArm(-1, false);
  const armR = makeArm(1, true);

  // ---- legs
  function makeLeg(side) {
    const lb = new PartBuilder();
    lb.add(new THREE.BoxGeometry(.19, .4, .2, 2, 2, 2), uni2, [0, -.2, 0]);
    lb.sphere(.11, uni2, [0, -.42, 0], 6);
    lb.add(new THREE.BoxGeometry(.17, .38, .18, 2, 2, 2), uni2, [0, -.6, .01]);
    lb.box(.19, .14, .27, 0x20241f, [0, -.83, -.045]); // boot
    lb.box(.2, .05, .3, 0x151815, [0, -.9, -.05]);
    lb.box(.17, .08, .14, 0x2a2e28, [0, -.76, -.1]);
    lb.box(.18, .12, .2, 0x2b302a, [0, -.38, -.02]); // knee pad
    lb.box(.2, .03, .29, 0x101310, [0, -.92, -.05]); // sole
    lb.box(.14, .06, .1, 0x1a1e1a, [0, -.82, -.18]); // toe cap
    if (role === 'support') lb.box(.13, .12, .03, 0x9a8b52, [0, -.3, -.11]);
    const mesh = lb.mesh(mat);
    const pivot = new THREE.Group(); pivot.position.set(side * .135, .95, 0);
    pivot.add(mesh); group.add(pivot);
    return pivot;
  }
  const legL = makeLeg(-1), legR = makeLeg(1);

  group.userData = { team, role, roleName: roleColors[role] || 'RIFLEMAN', torso, armL, armR, legL, legR, mat };
  group.scale.setScalar(.98);
  // Infantry do not cast dynamic shadows.  At 80+ bots this was hundreds of
  // extra shadow-pass draw calls every frame for a silhouette that is barely
  // visible from the player's camera; dropping it is the single biggest
  // rendering win during large battles.
  group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return { group, torso, armL, armR, legL, legR, mat, team, role };
}

export function buildRagdoll(team, role, x, y, z, impulse = null) {
  const t = TEAMS[team] || TEAMS.blue;
  const mat = vertexMat({ roughness: .85, metalness: .03 });
  const g = new THREE.Group();
  const parts = [];
  const mk = (geo, color, px, py, pz, sx = 1, sy = 1, sz = 1, radius = .3) => {
    const b = new PartBuilder(); b.add(geo, color, [0, 0, 0], [0, 0, 0], [sx, sy, sz]);
    const mesh = b.mesh(mat);
    mesh.position.set(x + px, y + py, z + pz);
    mesh.userData.radius = radius;
    mesh.userData.vel = new THREE.Vector3(
      (impulse ? impulse.x : 0) + (Math.random() - .5) * 3,
      2 + Math.random() * 4,
      (impulse ? impulse.z : 0) + (Math.random() - .5) * 3
    );
    mesh.userData.rotVel = new THREE.Vector3((Math.random() - .5) * 8, (Math.random() - .5) * 8, (Math.random() - .5) * 8);
    mesh.userData.settled = false;
    g.add(mesh); parts.push(mesh); return mesh;
  };
  // torso + head
  const tb = new PartBuilder();
  tb.add(new THREE.BoxGeometry(.55, .62, .32), t.uniform, [0, .28, 0]);
  tb.box(.5, .34, .1, 0x1c2422, [0, .3, .16]);
  tb.sphere(.16, 0xa97a58, [0, .66, 0], 7);
  tb.sphere(.18, t.helmet, [0, .71, 0], 7, [1, .8, 1.05]);
  tb.box(.36, .2, .22, 0x242b28, [0, .32, .27]);
  const torso = tb.mesh(mat); torso.position.set(x, y + .95, z); torso.userData.radius = .34;
  torso.userData.vel = new THREE.Vector3((impulse ? impulse.x : 0) + (Math.random() - .5) * 2, 2.4, (impulse ? impulse.z : 0) + (Math.random() - .5) * 2);
  torso.userData.rotVel = new THREE.Vector3((Math.random() - .5) * 5, (Math.random() - .5) * 5, (Math.random() - .5) * 5);
  g.add(torso); parts.push(torso);
  mk(new THREE.BoxGeometry(.16, .68, .17), t.uniform, -.34, 1.1, 0, 1, 1, 1, .3);
  mk(new THREE.BoxGeometry(.16, .68, .17), t.uniform, .34, 1.1, 0, 1, 1, 1, .3);
  mk(new THREE.BoxGeometry(.19, .9, .2), t.uniform2, -.14, .45, 0, 1, 1, 1, .35);
  mk(new THREE.BoxGeometry(.19, .9, .2), t.uniform2, .14, .45, 0, 1, 1, 1, .35);
  g.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return { group: g, parts };
}
