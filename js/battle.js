import {
  THREE, scene, M, lam, box, cyl, grp, rand, pick, clamp, explosionFx, flashFx,
  addEmitter, removeEmitter, smokePool, addTracer,
} from './core.js';
import { makeSoldier, poseSoldier, makeBTR, makeLeopard, makeTanker, makeAmmoDepot } from './models.js';
import { roadCenter, RU_POSITIONS, RU_LINE_Z } from './world.js';

const TAU = Math.PI * 2;
const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3();

export const battle = {
  group: null, vehicles: [], tankers: [], armor: [], ammo: null, infantry: [], counts: { fuel: 0, armor: 0, ammo: 0 }, time: 0,
  bCover: [], btr1: null, leopard: null, btr2: null, targets: { fuel: 3, armor: 3, ammo: 1 },
};
export const battleHooks = {
  message: () => {}, feed: () => {}, kill: () => {}, boom: () => {}, flash: () => {}, shake: () => {}, shell: () => {},
};

let bg = null, timers = [], dynEmitters = [], shellT = 5;

function addTimer(t, fn) { timers.push({ t, fn }); }
function dynEmitter(o) { const e = addEmitter(o); dynEmitters.push(e); return e; }
function worldCenter(v, out = new THREE.Vector3()) { return v.group.localToWorld(out.copy(v.center)); }
function distXZ(a, b) { return Math.hypot(a.x - b.x, a.z - b.z); }

/* ================================================================ setup */
function addVehicle(v, x, z, ry, extra = {}) {
  v.group.position.set(x, 0, z); v.group.rotation.y = ry; bg.add(v.group);
  Object.assign(v, {
    id: 'v', modules: { engine: true, ammo: true, fuel: true, mobility: true, optics: true },
    netIntact: !!v.netBox, destroyed: false, disabled: false, bailed: false, burning: false, burnedOut: false, killCounted: false,
    burnTimer: 0, hatchK: 0, hatchTarget: 0, doorK: 0, doorTarget: 0, fireEmitter: null, smokeEmitter: null,
    ammoBoomT: 0, aiTimer: rand(2, 4.5), bailLeft: 0, bailT: 0, turretFly: 0, hatchFly: false, mode: 'hold', targetZ: z, speed: 0,
    phase: rand(0, 6), dismountStarted: false, dismountLeft: 0, dismountT: 0, turretY0: v.turret ? v.turret.position.y : 0,
  }, extra);
  battle.vehicles.push(v);
  if (v.kind === 'tanker') battle.tankers.push(v);
  else if (v.kind === 'ammo') battle.ammo = v;
  else battle.armor.push(v);
  return v;
}

export function createBattle() {
  clearBattle();
  bg = new THREE.Group(); scene.add(bg); battle.group = bg; battle.time = 0; shellT = 4.5;
  battle.counts = { fuel: 0, armor: 0, ammo: 0 };

  // -------- fuel column
  const fx = roadCenter(-160) + 22;
  const tDefs = [[fx - 3.6, -157.5, 0.12], [fx + 2.4, -163.5, 0.24], [fx - 3.8, -169.5, 0.08]];
  tDefs.forEach(([x, z, ry], i) => addVehicle(makeTanker(), x, z, ry + Math.PI * 0.5, { id: 'tanker' + i }));
  // fuel dump dressing
  for (const [dx, dz] of [[-6.5, -160.5], [-5.7, -161.3], [5.4, -167.5], [6.2, -166.8]]) cyl(bg, dz < -163 ? M.rustDark : M.oliveDark, fx + dx, 0.52, dz, 0.32, 0.32, 0.9, 10);
  box(bg, M.concreteDark, fx - 0.5, 0.04, -163.5, 17, 0.1, 19, 0, 0.1, 0);

  // -------- armour
  const leopard = addVehicle(makeLeopard(), roadCenter(-146) + 4.2, -153, Math.PI, { id: 'leopard', mode: 'advance', targetZ: -139, speed: 2.1 });
  const bx = roadCenter(-132) - 5.6;
  const btr1 = addVehicle(makeBTR(), bx, -147.5, Math.PI, { id: 'btr1', mode: 'advance', targetZ: -132.5, speed: 3.3 });
  const btr2 = addVehicle(makeBTR(), roadCenter(-166) - 2.5, -166, Math.PI + 0.06, { id: 'btr2' });
  battle.leopard = leopard; battle.btr1 = btr1; battle.btr2 = btr2;

  // -------- ammo depot
  addVehicle(makeAmmoDepot(), roadCenter(-156) - 25, -156, 0.2, { id: 'ammo' });

  // -------- BRENDLI assault cover points (in front of BTR-1, toward RU line)
  battle.bCover = [[bx - 8.5, -123.0], [bx - 4.8, -121.3], [bx - 1.0, -122.0], [bx + 3.2, -120.8], [bx + 7.6, -122.4]];

  // -------- Russian forward line infantry
  for (const p of RU_POSITIONS) {
    const g = makeSoldier({ camo: 0x4a523c, camoDark: 0x2f3628, vest: 0x33392c, helmetColor: 0x3b4231 });
    g.position.set(p.x, 0, p.z); bg.add(g);
    battle.infantry.push({ group: g, side: 'RU', x: p.x, z: p.z, tx: p.x, tz: p.z, state: 'cover', speed: 0, walkT: rand(0, 6), fireT: rand(0.8, 3), baseY: 0 });
  }
  // a few rear-guard silhouettes & overwatch at the launch base (static)
  for (const [dx, dz, ry] of [[-7.5, 5.2, 2.5], [6.5, 4.0, -2.3]]) {
    const g = makeSoldier({ camo: 0x505843, camoDark: 0x343b2d, vest: 0x383c30, helmetColor: 0x3f4634 });
    g.position.set(0, 0, 0); g.rotation.y = ry; bg.add(g);
    // parked only; not part of battle logic
    g.position.set(roadCenter(88) - 9 + dx, 0, 88 + dz);
  }
}

export function clearBattle() {
  for (const e of dynEmitters) removeEmitter(e);
  dynEmitters = []; timers = [];
  if (bg) { scene.remove(bg); bg = null; }
  battle.group = null; battle.vehicles = []; battle.tankers = []; battle.armor = []; battle.ammo = null; battle.infantry = [];
  battle.counts = { fuel: 0, armor: 0, ammo: 0 }; battle.time = 0; battle.bCover = [];
  battle.leopard = battle.btr1 = battle.btr2 = null;
}

/* ================================================================ damage helpers */
function inside(loc, b, r) {
  return loc.x > b.min[0] - r && loc.x < b.max[0] + r && loc.y > b.min[1] - r && loc.y < b.max[1] + r && loc.z > b.min[2] - r && loc.z < b.max[2] + r;
}

export function collideVehicles(pos, r = 0.16) {
  for (const v of battle.vehicles) {
    v.group.updateMatrixWorld();
    const loc = v.group.worldToLocal(tmpA.copy(pos));
    if (!v.destroyed && v.netBox && v.netIntact && inside(loc, v.netBox, r)) return { v, part: 'net', local: loc.clone() };
    if (inside(loc, v.bodyBox, r)) return { v, part: 'body', local: loc.clone() };
  }
  return null;
}

export function absorbInNet(v, pos) {
  if (!v.netIntact) return;
  v.netIntact = false;
  if (v.netGroup) v.netGroup.visible = false;
  flashFx(pos, 0xffe0a8, 1.6, 0.14);
  for (let i = 0; i < 10; i++) smokePool.spawn(pos.x, pos.y, pos.z, rand(-2, 2), rand(0, 2), rand(-2, 2), rand(0.6, 1.2), 0.4, 1.2, [0.2, 0.2, 0.18], [0.35, 0.34, 0.3], 0.6, 1.5, 0.2);
  if (Math.random() < 0.5) v.modules.optics = false;
  battleHooks.message('СЕТКА ВЫДЕРЖАЛА УДАР', 'warn');
  battleHooks.feed(`${v.name}: СЕТКА ПОРВАНА · НУЖЕН ПОВТОРНЫЙ ЗАХОД`, 'warn');
  battleHooks.boom(pos, 0.8, false);
}

function classify(v, p) {
  if (v.kind === 'btr') {
    if (p.y > 1.95 && Math.abs(p.x) < 1.7) return p.z > 0.6 ? 'ammo' : 'crew';
    if (p.z > 1.9) return 'engine';
    if (Math.abs(p.z) < 1.9 && p.y < 1.05) return 'track';
    if (p.z < -2.6) return Math.random() < 0.5 ? 'crew' : 'engine';
    return pick(['engine', 'crew', 'ammo', 'track']);
  }
  // leopard
  if (Math.abs(p.x) > 1.5 && p.y < 1.25 && Math.abs(p.z) < 2.9) return 'track';
  if (p.z > 1.85 && p.y < 2.35) return 'engine';
  if (p.y > 2.15) { if (Math.abs(p.x) < 0.5 && p.z > 0.9) return 'ammo'; return Math.random() < 0.42 ? 'ammo' : 'crew'; }
  if (p.z < -2.4) return pick(['crew', 'track', 'engine']);
  return pick(['ammo', 'fuel', 'crew', 'engine', 'track', 'optics']);
}

function darken(v, k) { for (const m of v.paintMats) m.color.multiplyScalar(k); }

function ignite(v, local, size = 1, burnTime = 7.5, fuel = false) {
  if (v.burning) return;
  v.burning = true; v.burnTimer = burnTime;
  const wp = v.group.localToWorld(local.clone());
  v.fireEmitter = dynEmitter({ x: wp.x, y: Math.max(0.4, wp.y), z: wp.z, type: 'fire', rate: fuel ? 26 : 15 * size, size: fuel ? 2.0 : size, spread: 0.8 + size * 0.5, rise: 2.0 });
  v.smokeEmitter = dynEmitter({ x: wp.x, y: Math.max(0.7, wp.y + 0.6), z: wp.z, type: fuel ? 'bigsmoke' : 'smoke', rate: fuel ? 10 : 6, size: fuel ? 2.0 : 1.3, spread: 0.8, rise: 2.3, life: 5.5 });
}

export function countKill(v, text) {
  if (v.killCounted) return;
  v.killCounted = true;
  const key = v.kind === 'tanker' ? 'fuel' : v.kind === 'ammo' ? 'ammo' : 'armor';
  battle.counts[key] = Math.min(battle.targets[key], battle.counts[key] + 1);
  battleHooks.kill(key, { ...battle.counts }, v);
  battleHooks.message(text, '');
}

function startBailout(v) {
  if (v.bailed || v.destroyed || v.kind === 'tanker' || v.kind === 'ammo' || v.bailed === 'done') return;
  if (v.bailLeft > 0) return;
  if (v.crew <= 0) return;
  v.disabled = true; v.mode = 'hold'; v.hatchTarget = 1; v.bailLeft = Math.min(v.crew, 4); v.bailT = 0.75;
  if (v.kind === 'btr') v.doorTarget = 1;
  v.bailed = true;
  battleHooks.feed(`${v.name}: ЭКИПАЖ ПОКИДАЕТ МАШИНУ`, 'warn');
}

function turretPop(v, strength = 1) {
  if (!v.turret || v.turretFly > 0) return;
  v.turretFly = 0.001; v.turretPopK = strength;
}

function triggerAmmoDetonation(v) {
  v.ammoBoomT = 0;
  if (v.destroyed) return;
  v.destroyed = true; v.disabled = true; v.bailed = false; v.bailLeft = 0; v.crew = 0; v.hatchTarget = 0;
  const c = v.group.localToWorld(new THREE.Vector3(0, Math.min(2.4, v.center.y + 0.6), 0));
  battleHooks.boom(c, 2.6, true); explosionFx(c, 2.5, true);
  darken(v, 0.24);
  turretPop(v, 1);
  ignite(v, new THREE.Vector3(0, 2.2, 0.2), 1.8, 16, false);
  addTimer(0.18, () => explosionFx(c.clone().add(new THREE.Vector3(rand(-1.5, 1.5), rand(0.5, 2), rand(-1.5, 1.5))), 1.4, true));
  addTimer(0.4, () => explosionFx(c.clone().add(new THREE.Vector3(rand(-1.5, 1.5), rand(0.5, 2.5), rand(-1.5, 1.5))), 1.2, true));
  flashAllNear(c, 5.5);
  countKill(v, v.kind === 'leopard' ? 'LEOPARD 2 РАЗОРВАН БОЕУКЛАДКОЙ' : 'БТР-82А РАЗОРВАН БОЕУКЛАДКОЙ');
}

function flashAllNear(pos, radius) {
  for (const o of battle.vehicles) {
    if (o.destroyed || o.ammoBoomT > 0) continue;
    const c = worldCenter(o, tmpB);
    if (c.distanceTo(pos) < radius && o.kind !== 'tanker' && o.kind !== 'ammo') {
      addTimer(0.12, () => { if (!o.destroyed && o.ammoBoomT <= 0) applyModuleHit(o, Math.random() < 0.5 ? 'engine' : 'crew', pos.clone()); });
    }
  }
}

function applyModuleHit(v, zone, hitPos, power = 1) {
  if (v.destroyed) return;
  if (v.kind === 'tanker') { explodeTanker(v); return; }
  if (v.kind === 'ammo') { explodeAmmo(v); return; }
  switch (zone) {
    case 'track':
      if (v.modules.mobility) {
        v.modules.mobility = false; v.disabled = true; v.mode = 'hold';
        dynEmitter({ x: hitPos.x, y: 0.5, z: hitPos.z, type: 'smoke', rate: 4, size: 0.7, spread: 0.4, rise: 1.0, life: 2.6 });
        battleHooks.feed(`${v.name}: ХОДОВАЯ РАЗБИТА · ОБЕЗДВИЖЕН`, 'warn');
        battleHooks.message('ХОДОВАЯ РАЗБИТА · МАШИНА ОБЕЗДВИЖЕНА', 'warn');
      }
      break;
    case 'optics':
      if (v.modules.optics) { v.modules.optics = false; battleHooks.feed(`${v.name}: ОПТИКА ВЫВЕДЕНА`, 'warn'); battleHooks.message('ОПТИКА ВЫВЕДЕНА · МАШИНА ОСЛЕПЛА', 'warn'); }
      break;
    case 'engine':
      v.modules.engine = false; v.disabled = true; v.mode = 'hold';
      ignite(v, new THREE.Vector3(0, v.kind === 'leopard' ? 2.0 : 1.7, v.kind === 'leopard' ? 2.7 : 2.2), v.kind === 'leopard' ? 1.15 : 1.0, 8.0);
      battleHooks.feed(`${v.name}: МТО ПОРАЖЕНО · ПОЖАР`, 'warn');
      battleHooks.message('МТО ПОРАЖЕНО · ЭКИПАЖ ПОКИДАЕТ МАШИНУ', 'warn');
      startBailout(v);
      countKill(v, `${v.name} ВЫВЕДЕН ИЗ СТРОЯ`);
      break;
    case 'fuel':
      v.modules.fuel = false; v.disabled = true; v.mode = 'hold';
      ignite(v, new THREE.Vector3(0.9, 1.6, 0.5), 1.2, 7.0, v.kind === 'leopard');
      battleHooks.feed(`${v.name}: ПРОБИТ БАК · ПОЖАР`, 'warn');
      battleHooks.message('ТОПЛИВНЫЙ БАК ПРОБИТ · ПОЖАР', 'warn');
      startBailout(v);
      countKill(v, `${v.name} ВЫВЕДЕН ИЗ СТРОЯ`);
      break;
    case 'crew': {
      v.crew = Math.max(0, v.crew - (Math.random() < 0.45 ? 2 : 1));
      v.disabled = true; v.mode = 'hold';
      if (v.crew <= 0) {
        ignite(v, new THREE.Vector3(0, 1.8, 0.3), 1.2, 10);
        addTimer(0.05, () => { v.destroyed = true; countKill(v, `${v.name} УНИЧТОЖЕН`); });
        battleHooks.feed(`${v.name}: ЭКИПАЖ ПОРАЖЁН`, 'kill');
      } else {
        ignite(v, new THREE.Vector3(rand(-0.6, 0.6), 1.7, rand(-0.8, 0.8)), 0.9, 8.5);
        battleHooks.feed(`${v.name}: ПРОБИТО БОЕВОЕ ОТДЕЛЕНИЕ`, 'warn');
        startBailout(v);
        countKill(v, `${v.name} ВЫВЕДЕН ИЗ СТРОЯ`);
      }
      break;
    }
    case 'ammo':
      if (v.ammoBoomT <= 0) {
        v.ammoBoomT = 0.75 + rand(0.35); v.disabled = true; v.mode = 'hold';
        battleHooks.feed(`${v.name}: БОЕУКЛАДКА ДЕТОНИРУЕТ`, 'warn');
        battleHooks.message('БОЕУКЛАДКА ДЕТОНИРУЕТ...', 'warn');
        flashFx(hitPos, 0xffc37a, 1.4, 0.12);
      }
      break;
    case 'front':
      applyModuleHit(v, pick(['engine', 'crew', 'track', 'optics']), hitPos, power); break;
    default:
      applyModuleHit(v, pick(['ammo', 'fuel', 'engine', 'crew', 'track']), hitPos, power);
  }
}

export function explodeTanker(v) {
  if (v.destroyed) return;
  v.destroyed = true; v.disabled = true; v.crew = 0; v.ammoBoomT = 0;
  const c = v.group.localToWorld(new THREE.Vector3(0, 2.2, 0.3));
  battleHooks.boom(c, 3.0, true); explosionFx(c, 2.9, true);
  for (let i = 0; i < 3; i++) addTimer(0.12 + i * 0.17, () => explosionFx(c.clone().add(new THREE.Vector3(rand(-2.4, 2.4), rand(0.5, 3), rand(-2.6, 2.6))), 1.5 + i * 0.35, true));
  darken(v, 0.2);
  ignite(v, new THREE.Vector3(0, 1.8, 0.3), 2.0, 17, true);
  // chain reaction
  for (const o of battle.tankers) {
    if (o === v || o.destroyed) continue;
    if (distXZ(o.group.position, v.group.position) < 15.5) addTimer(0.7 + rand(0.35), () => explodeTanker(o));
  }
  // blast nearby armour / ammo
  for (const o of battle.vehicles) {
    if (o === v || o.destroyed) continue;
    const oc = worldCenter(o, tmpB);
    const d = oc.distanceTo(c);
    if (o.kind === 'tanker') continue;
    if (o.kind === 'ammo') { if (d < 10) addTimer(0.3, () => explodeAmmo(o)); continue; }
    if (d < 10.5) addTimer(0.28, () => applyModuleHit(o, d < 4.5 ? 'crew' : 'engine', c.clone()));
  }
  countKill(v, `КОЛОННА ГСМ: ЦИСТЕРНА УНИЧТОЖЕНА`);
}

export function explodeAmmo(v) {
  if (v.destroyed) return;
  v.destroyed = true; v.disabled = true; v.crew = 0;
  const c = worldCenter(v, new THREE.Vector3());
  battleHooks.boom(c, 3.2, true); explosionFx(c, 3.1, true);
  darken(v, 0.24);
  for (let i = 0; i < 6; i++) addTimer(0.16 + i * 0.23, () => {
    const p = c.clone().add(new THREE.Vector3(rand(-3.2, 3.2), rand(0.4, 2.4), rand(-2.6, 2.6)));
    explosionFx(p, rand(1.1, 1.9), true); battleHooks.boom(p, 1.4, false);
  });
  darken(v, 0.55);
  ignite(v, new THREE.Vector3(0, 1.2, 0), 2.0, 20, true);
  for (const o of battle.vehicles) {
    if (o === v || o.destroyed) continue;
    const oc = worldCenter(o, tmpB); const d = oc.distanceTo(c);
    if (d < 13) { if (o.kind === 'tanker') addTimer(0.4, () => explodeTanker(o)); else if (o.kind !== 'ammo') addTimer(0.45, () => applyModuleHit(o, d < 5 ? 'crew' : 'engine', c.clone())); }
  }
  countKill(v, 'СКЛАД БК УНИЧТОЖЕН');
}

export function splashAt(pos, radius, exclude) {
  for (const o of battle.vehicles) {
    if (o === exclude || o.destroyed) continue;
    const c = worldCenter(o, tmpB); const d = c.distanceTo(pos);
    if (d < radius + o.blastR) {
      if (o.kind === 'tanker') { if (d < radius * 0.95) addTimer(0.15, () => explodeTanker(o)); }
      else if (o.kind === 'ammo') { if (d < radius * 0.85) addTimer(0.15, () => explodeAmmo(o)); }
      else addTimer(0.12, () => applyModuleHit(o, d < 2.6 ? pick(['crew', 'engine']) : pick(['track', 'engine']), pos.clone()));
    }
  }
}

export function directImpact(v, local, pos, radius) {
  if (v.destroyed) { explosionFx(pos, 0.9); battleHooks.feed('КОРПУС УЖЕ УНИЧТОЖЕН', 'warn'); return; }
  if (v.kind === 'tanker') { explodeTanker(v); return; }
  if (v.kind === 'ammo') { explodeAmmo(v); return; }
  const zone = classify(v, local);
  applyModuleHit(v, zone, pos.clone());
  splashAt(pos, radius, v);
}

/* ================================================================ infantry */
function addInfantry(side, x, z, tx, tz, speed = 3.5) {
  const opts = side === 'B'
    ? { camo: 0x6b6748, camoDark: 0x45422f, vest: 0x4b4633, helmetColor: 0x565038, brendli: true }
    : side === 'RU'
      ? { camo: 0x4a523c, camoDark: 0x2f3628, vest: 0x33392c, helmetColor: 0x3b4231 }
      : { camo: 0x5c5a42, camoDark: 0x3c3b2c, vest: 0x44422f, helmetColor: 0x4c4a37, brendli: true };
  const g = makeSoldier(opts);
  g.position.set(x, 0, z); bg.add(g);
  const s = { group: g, side, x, z, tx, tz, state: 'run', speed, walkT: rand(0, 6), fireT: rand(0.6, 2.0), baseY: 0 };
  battle.infantry.push(s);
  return s;
}

function beginDismount(btr) {
  if (btr.dismountStarted) return;
  btr.dismountStarted = true; btr.dismountLeft = 5; btr.dismountT = 0.45; btr.doorTarget = 1;
}

function spawnDismount(btr) {
  const doorW = btr.group.localToWorld(new THREE.Vector3(2.2, 0.05, -0.2 + rand(-0.5, 0.5)));
  const target = battle.bCover[5 - btr.dismountLeft] || battle.bCover[0];
  addInfantry('B', doorW.x, doorW.z, target[0] + rand(-0.8, 0.8), target[1] + rand(-0.8, 0.8), 3.6);
}

function spawnBailedCrew(v) {
  let exLocal;
  if (v.kind === 'btr') exLocal = new THREE.Vector3(2.15, 0.05, -0.25 + rand(-0.6, 0.6));
  else {
    const pts = [new THREE.Vector3(0.65, 0.05, 0.7), new THREE.Vector3(-0.65, 0.05, 0.7), new THREE.Vector3(0.15, 0.05, -2.3)];
    exLocal = pts[(v.crewMax - v.bailLeft) % pts.length];
  }
  const w = v.group.localToWorld(exLocal);
  const c = worldCenter(v, tmpB);
  let dx = w.x - c.x, dz = w.z - c.z; const dl = Math.hypot(dx, dz) || 1; dx /= dl; dz /= dl;
  const side = rand(-0.7, 0.7); const nx = dx * Math.cos(side) - dz * Math.sin(side), nz = dx * Math.sin(side) + dz * Math.cos(side);
  const dist = rand(11, 19);
  addInfantry('C', w.x, w.z, w.x + nx * dist, w.z + nz * dist, 4.4);
}

function fireInfantry(s) {
  const from = s.side === 'RU'
    ? new THREE.Vector3(s.x + 0.2, 1.42, s.z - 1.05)
    : new THREE.Vector3(s.x - 0.2, 1.42, s.z + 1.05);
  let to;
  if (s.side === 'RU') {
    const bs = battle.infantry.filter(o => o.side === 'B');
    if (bs.length && Math.random() < 0.7) { const b = pick(bs); to = new THREE.Vector3(b.x + rand(-1.4, 1.4), 0.9, b.z + rand(-1, 1)); }
    else { const b = battle.btr1; to = new THREE.Vector3((b ? b.group.position.x : roadCenter(-130)) + rand(-5, 5), 1.0, (b ? b.group.position.z : -130) + rand(-3, 3)); }
  } else {
    const p = pick(RU_POSITIONS); to = new THREE.Vector3(p.x + rand(-2, 2), 1.1, p.z + rand(-0.8, 0.8));
  }
  from.x += rand(-0.2, 0.2);
  addTracer(from, to, 135);
  flashFx(from, 0xffc66a, 0.8, 0.07);
}

function dirtBurst(pos, s = 1) {
  const n = Math.round(16 * s);
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU, sp = rand(1, 5.5) * s;
    smokePool.spawn(pos.x, pos.y, pos.z, Math.cos(a) * sp, rand(2.5, 8) * s, Math.sin(a) * sp, rand(1.1, 2.2), 0.45 * s, 1.5 * s, [0.3, 0.25, 0.18], [0.22, 0.19, 0.15], 0.92, 1.0, -9);
  }
  for (let i = 0; i < 7; i++) smokePool.spawn(pos.x + rand(-1, 1), pos.y + 0.4, pos.z + rand(-1, 1), rand(-1, 1), rand(1, 2.4), rand(-1, 1), rand(2.6, 4.6), 0.9 * s, 4.0 * s, [0.2, 0.17, 0.13], [0.5, 0.47, 0.42], 0.5, 0.4, 0.2);
}

/* ================================================================ per-frame battle update */
export function updateBattle(dt) {
  if (!bg) return;
  battle.time += dt;
  for (let i = timers.length - 1; i >= 0; i--) {
    const tm = timers[i]; tm.t -= dt;
    if (tm.t <= 0) { timers.splice(i, 1); try { tm.fn(); } catch (e) { console.error(e); } }
  }
  shellT -= dt;
  if (shellT <= 0) {
    shellT = rand(5.5, 10.5);
    const z = -114 + rand(-18, 8), x = roadCenter(z) + rand(-17, 17);
    const p = new THREE.Vector3(x, 0.3, z);
    explosionFx(p, 1.15, false); dirtBurst(p, 1.3);
    battleHooks.boom(p, 1.2, false); battleHooks.shell(p);
  }

  for (const v of battle.vehicles) {
    // smooth hatch & door animation
    if (v.hatches && v.hatches.length) {
      v.hatchK += (v.hatchTarget - v.hatchK) * Math.min(1, dt * 7);
      for (const h of v.hatches) h.pivot.rotation[h.axis] = h.open * v.hatchK;
    }
    if (v.doorPivot) {
      v.doorK += (v.doorTarget - v.doorK) * Math.min(1, dt * 5);
      v.doorPivot.rotation.y = 1.72 * v.doorK;
    }
    // ammo detonation countdown
    if (v.ammoBoomT > 0) {
      v.ammoBoomT -= dt;
      if (Math.random() < dt * 7) fireSpark(v);
      if (v.ammoBoomT <= 0) triggerAmmoDetonation(v);
    }
    // burn out
    if (v.burning && !v.burnedOut) {
      v.burnTimer -= dt;
      if (v.burnTimer <= 0) {
        v.burnedOut = true; darken(v, 0.35);
        if (v.fireEmitter) { removeEmitter(v.fireEmitter); const i = dynEmitters.indexOf(v.fireEmitter); if (i >= 0) dynEmitters.splice(i, 1); v.fireEmitter = null; }
        if (!v.destroyed) { v.destroyed = true; }
        if (!v.killCounted) countKill(v, `${v.name} УНИЧТОЖЕН`);
      }
    }
    // turret blown off
    if (v.turret && v.turretFly > 0) {
      v.turretFly = Math.min(1, v.turretFly + dt * 1.5);
      const e = 1 - Math.pow(1 - v.turretFly, 3);
      v.turret.position.y = v.turretY0 + 2.4 * e * (v.turretPopK || 1);
      v.turret.rotation.z = 0.75 * e; v.turret.rotation.x = -0.35 * e;
    } else if (v.turret && v.mode !== 'advance' && !v.bailed && !v.destroyed) {
      v.turret.rotation.y = Math.sin(battle.time * (v.kind === 'leopard' ? 0.33 : 0.75) + v.phase) * (v.kind === 'leopard' ? 0.34 : 0.26);
    }
    // movement
    if (v.mode === 'advance' && !v.disabled && !v.destroyed) {
      v.group.position.z += v.speed * dt;
      if (v.group.position.z >= v.targetZ) {
        v.group.position.z = v.targetZ; v.mode = 'hold';
        if (v.id === 'btr1') beginDismount(v);
      }
    }
    // dismount door sequencing
    if (v.dismountStarted && v.dismountLeft > 0 && !v.destroyed) {
      v.doorTarget = 1;
      if (v.doorK > 0.55) {
        v.dismountT -= dt;
        if (v.dismountT <= 0) { spawnDismount(v); v.dismountLeft--; v.dismountT = 0.52; }
      }
    }
    // crew bailout sequencing
    if (v.bailLeft > 0 && !v.destroyed) {
      v.bailT -= dt;
      if (v.bailT <= 0) { spawnBailedCrew(v); v.bailLeft--; v.bailT = 0.58; }
    }
    // weapons
    const canShoot = !v.destroyed && !v.bailed && v.ammoBoomT <= 0 && v.modules.ammo && (v.id !== 'btr1' || v.dismountLeft <= 0);
    if (canShoot && (v.kind === 'leopard' || v.kind === 'btr')) {
      v.aiTimer -= dt;
      if (v.aiTimer <= 0) {
        v.aiTimer = v.kind === 'leopard' ? rand(5.5, 9.5) : rand(1.2, 2.4);
        const from = v.group.localToWorld((v.kind === 'leopard' ? v.muzzle : new THREE.Vector3(0, 2.55, -3.8)).clone());
        const p = pick(RU_POSITIONS);
        const to = new THREE.Vector3(p.x + rand(-2.4, 2.4), 0.4, p.z + rand(-1.4, 1.4));
        addTracer(from, to, v.kind === 'leopard' ? 280 : 190);
        flashFx(from, 0xffd08a, v.kind === 'leopard' ? 2.6 : 1.1, 0.12);
        if (v.kind === 'leopard') {
          addTimer(0.3, () => { const q = to.clone(); q.y = 0.3; explosionFx(q, 1.15, false); dirtBurst(q, 1.3); battleHooks.boom(q, 1.1, false); battleHooks.shell(q); });
        } else if (Math.random() < 0.6) addTimer(0.28, () => dirtBurst(to, 0.55));
      }
    }
  }

  // infantry
  for (const s of battle.infantry) {
    if (s.state === 'run') {
      const dx = s.tx - s.x, dz = s.tz - s.z, d = Math.hypot(dx, dz);
      if (d < 0.3) {
        s.state = s.side === 'C' ? 'idle' : 'cover'; s.fireT = rand(0.7, 2.2);
      } else {
        const step = Math.min(d, s.speed * dt);
        s.x += dx / d * step; s.z += dz / d * step; s.walkT += dt * 11;
        s.group.position.set(s.x, 0, s.z);
        s.group.rotation.y = Math.atan2(-dx, -dz);
        poseSoldier(s.group, s.walkT, s.side === 'C' ? 0.95 : 0.8, 0);
      }
    } else if (s.state === 'cover') {
      s.group.position.set(s.x, s.baseY - 0.17, s.z);
      s.group.rotation.y = s.side === 'RU' ? 0 : Math.PI;
      s.group.rotation.z = 0;
      poseSoldier(s.group, 0, 0, 0.9);
      s.fireT -= dt;
      if (s.fireT <= 0) { fireInfantry(s); s.fireT = rand(1.1, 2.9); }
    } else {
      s.group.position.set(s.x, s.baseY - (s.side === 'C' ? 0.1 : 0.17), s.z);
      if (s.side === 'C') {
        if (s.gone === undefined) s.gone = false;
        poseSoldier(s.group, 0, 0, 0.55);
        s.group.rotation.x = 0.12;
      } else poseSoldier(s.group, 0, 0, 0.9);
    }
  }
}

function fireSpark(v) {
  const p = v.group.localToWorld(new THREE.Vector3(rand(-0.8, 0.8), 2.2 + rand(0, 0.8), rand(-0.8, 0.8)));
  flashFx(p, 0xffc47a, 1.0, 0.1);
  for (let i = 0; i < 3; i++) smokePool.spawn(p.x, p.y, p.z, rand(-2, 2), rand(1, 4), rand(-2, 2), rand(0.4, 0.8), 0.3, 0.9, [0.2, 0.18, 0.15], [0.4, 0.38, 0.34], 0.7, 1, 0.5);
}

export function battlePending() {
  if (timers.length > 0) return true;
  for (const v of battle.vehicles) {
    if (v.ammoBoomT > 0) return true;
    if (v.burning && !v.burnedOut && !v.killCounted) return true;
  }
  return false;
}

export function nearestTarget(pos, maxDist = 15) {
  let best = null, bd = maxDist;
  for (const v of battle.vehicles) {
    if (v.destroyed) continue;
    const c = worldCenter(v, tmpB); const d = c.distanceTo(pos);
    if (d < bd) { bd = d; best = { v, dist: d }; }
  }
  return best;
}
