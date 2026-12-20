import * as THREE from 'three';
import { buildLocomotive, buildCar, rotateWheels, setTrainLights, setPantograph, setDoors } from '../trains/models.js';
import { createCab } from '../trains/cab.js';
import { CAR_TYPES, LOCOMOTIVES, LIVERIES } from '../data/route.js';
import { clamp, lerp, smoothstep } from '../core/utils.js';

const _v = new THREE.Vector3();

export function buildConsist(config) {
  const locoKind = config.locoKind;
  const locoDef = LOCOMOTIVES[locoKind];
  const livery = LIVERIES[config.livery] || LIVERIES.rzd;
  let cars = config.cars || [];
  if (!cars.length) {
    if (locoKind === 'ed9m') cars = ['motor', 'trailer', 'trailer', 'motor', 'head'];
    else if (locoKind === 'ep1m') cars = ['plackart', 'coupe', 'coupe', 'plackart', 'sv', 'restaurant', 'coupe', 'plackart', 'plackart', 'coupe', 'plackart', 'plackart'];
    else cars = ['gondola', 'gondola', 'tank', 'platform', 'gondola', 'boxcar', 'container', 'gondola', 'timber', 'gondola'];
  }
  return { locoKind, locoDef, livery, cars };
}

export class Train {
  constructor(line, config, opts = {}) {
    this.line = line;
    this.config = config;
    this.isPlayer = !!opts.isPlayer;
    const { locoKind, locoDef, livery, cars } = buildConsist(config);
    this.locoKind = locoKind;
    this.locoDef = locoDef;
    this.livery = livery;
    this.carKinds = cars;
    this.dir = config.dir ?? 1;
    this.s = config.s ?? 0;
    this.side = opts.side ?? 1; // +1 = right-hand track for its direction
    this.speed = 0; // m/s along facing direction
    this.throttle = 0;
    this.brake = 0;
    this.brakeApplied = 0;
    this.reverser = 1;
    this.pantograph = 1;
    this.pantographT = 1;
    this.lightsOn = opts.lightsOn ?? true;
    this.doorsOpen = 0;
    this.doorsTarget = 0;
    this.wheelAngle = 0;
    this.swayT = Math.random() * 10;
    this.odometer = 0;
    this.cab = null;
    this.removed = false;

    this.group = new THREE.Group();
    this.group.matrixAutoUpdate = false;
    this.cars = [];

    // --- build loco ---
    this.locoGroup = buildLocomotive(locoKind, livery);
    this.locoLen = this.locoGroup.userData.length;
    this.group.add(this.locoGroup);
    this.cars.push({ group: this.locoGroup, len: this.locoLen, flip: false, offset: 0, roll: 0, isLoco: true, index: 0 });

    // --- build cars ---
    let offset = this.locoLen;
    let mass = locoDef.mass;
    let idx = 1;
    for (const kind of cars) {
      const isPassengerCar = ['plackart', 'coupe', 'sv', 'double', 'restaurant', 'baggage'].includes(kind);
      const g = buildCar(kind, isPassengerCar ? LIVERIES.rzd : livery);
      const len = g.userData.length;
      // EMU intermediate cab cars can point either way; rear 'head' is flipped
      const flip = locoKind === 'ed9m' && kind === 'head';
      this.group.add(g);
      this.cars.push({ group: g, len, flip, offset, roll: 0, isLoco: false, index: idx++, kind });
      offset += len;
      mass += kind === 'head' || kind === 'motor' || kind === 'trailer' ? 44000 : (CAR_TYPES[kind]?.mass || 55000);
      if (kind === 'gondola' || kind === 'tank' || kind === 'boxcar' || kind === 'platform' || kind === 'container' || kind === 'timber') mass += 60000; // cargo
    }
    this.totalLength = offset;
    this.carCount = cars.length;
    this.mass = mass;
    this.driveAxles = locoKind === 'ed9m' ? 8 : locoDef.axles;
    this.maxSpeed = locoDef.maxSpeed / 3.6; // m/s
    this.power = locoDef.power * 1000;
    this.maxTractive = locoKind === 'ep1m' ? 240000 : locoKind === 'ed9m' ? 180000 : 420000;
    this.brakeCoef = 0.105;

    // cab
    if (this.isPlayer) {
      const cabType = this.locoGroup.userData.cabType || 'ep1m';
      this.cab = createCab(cabType, livery);
      this.cab.group.position.z = this.locoGroup.userData.cabZ;
      this.locoGroup.add(this.cab.group);
      this.cab.setPantographUI?.(this.pantograph);
    }

    // collect wheel-bearing groups & pantographs
    this.wheelGroups = [this.locoGroup, ...this.cars.slice(1).map(c => c.group)];
    this.pantographGroups = [];
    for (const g of this.wheelGroups) {
      if (g.userData.pantographs && g.userData.pantographs.length) this.pantographGroups.push({ group: g, pantos: g.userData.pantographs });
      // EMU section arrays
      if (Array.isArray(g.userData.wheels)) { /* handled recursively */ }
    }
    this.pantos = [];
    for (const g of this.wheelGroups) {
      if (g.userData.pantographs) for (const p of g.userData.pantographs) this.pantos.push(p);
    }
    setTrainLights(this.locoGroup, this.lightsOn, false);
    this.setPantograph(this.pantograph);
    this._tmpP = {};
  }

  get speedKmh() { return Math.abs(this.speed) * 3.6; }

  // ---------------- physics ----------------
  updatePhysics(dt, grade, curv, auxBrake = false) {
    const v = Math.abs(this.speed);
    const throttle = clamp(this.throttle, 0, 1);
    const brake = clamp(this.brake, 0, 1);
    // pneumatic lag: longer trains respond slower
    const lagIn = 0.45 + this.totalLength / 420;
    const lagOut = 0.75 + this.totalLength / 300;
    if (this.brakeApplied < brake) this.brakeApplied = Math.min(brake, this.brakeApplied + dt / lagIn);
    else this.brakeApplied = Math.max(brake, this.brakeApplied - dt / lagOut);

    // traction
    let traction = 0;
    if (throttle > 0.01 && brake < 0.04 && this.cab?.pantographOff !== true) {
      const fMax = this.maxTractive * (0.35 + 0.65 * throttle);
      const fPower = this.power * throttle / Math.max(v, 2.2);
      traction = Math.min(fMax, fPower) * this.reverser;
    }
    // rolling + aerodynamic resistance (N)
    const w = 1.6 + 0.035 * v + 0.00055 * v * v; // N/kN
    let res = this.mass * 9.81 * w / 1000;
    // curve resistance
    res += this.mass * 9.81 * 0.004 * Math.min(1, curv * 600);
    // gradient force (positive = downhill acceleration along travel)
    let gradeF = -this.mass * 9.81 * grade;
    // braking
    const brakeF = this.brakeApplied * this.mass * 9.81 * this.brakeCoef;
    // motion sign
    const sign = Math.sign(this.speed) || this.reverser;
    let netF = traction - res * Math.sign(this.speed || this.reverser) + gradeF;
    if (brakeF > 0 && Math.abs(this.speed) > 0.02) netF -= brakeF * Math.sign(this.speed);
    // static friction / holding
    const holding = (brake > 0.02 || auxBrake) && Math.abs(this.speed) < 0.3;
    let a = netF / this.mass;
    // limit acceleration when not braking
    if (Math.abs(this.speed) < 0.05 && Math.abs(traction) < res * 0.9 + Math.abs(gradeF) * 0.95 && brake < 0.02) {
      a = 0; // cannot start on too steep grade / no power
    }
    let newSpeed = this.speed + a * dt;
    if (Math.sign(newSpeed) !== Math.sign(this.speed) && this.speed !== 0) {
      // prevent reversing due to braking or resistance
      if (brake > 0.02 || auxBrake || Math.abs(traction) < 1) newSpeed = 0;
    }
    if (Math.abs(newSpeed) > this.maxSpeed) newSpeed = Math.sign(newSpeed) * this.maxSpeed;
    if (holding) newSpeed = 0;
    this.speed = newSpeed;
    // update position along the route
    this.s += this.dir * this.speed * dt;
    this.s = clamp(this.s, 0, this.line.totalLength);
    // consumed distance
    this.odometer += Math.abs(this.speed) * dt;
    this.tractionForce = traction;
    return { traction, res, gradeF, brakeF };
  }

  setPantograph(t) {
    this.pantograph = t;
    this._pantoTarget = t;
  }

  setDoors(open) { this.doorsTarget = open ? 1 : 0; }

  updateVisual(dt, time, night, cameraPos = null) {
    const line = this.line;
    // pantograph / doors animation
    if (this.pantographT !== this._pantoTarget) {
      this.pantographT = lerp(this.pantographT, this._pantoTarget, clamp(dt * 1.6, 0, 1));
      for (const p of this.pantos) p.userData.setRaise(this.pantographT);
    }
    this.doorsOpen = lerp(this.doorsOpen, this.doorsTarget, clamp(dt * 4, 0, 1));
    for (const c of this.cars) {
      if (c.group.userData.doors) {
        for (const d of c.group.userData.doors) {
          d.mesh.position.z = d.baseZ + d.dir * this.doorsOpen * 1.15;
        }
      }
    }
    this.wheelAngle += this.speed * dt / 0.46;
    for (const g of this.wheelGroups) rotateWheels(g, this.wheelAngle);

    // lights
    if (this._lightsDirty) {
      this._lightsDirty = false;
      setTrainLights(this.locoGroup, this.lightsOn, night);
    }
    if (this._lightsNight !== night && this.lightsOn) {
      this._lightsNight = night;
      setTrainLights(this.locoGroup, this.lightsOn, night);
    }

    // place every car on the track
    const dir = this.dir;
    const lat = 2.05 * dir * this.side;
    const tmp = this._tmpP;
    const v = Math.abs(this.speed);
    this.swayT += dt;
    for (const c of this.cars) {
      const centerS = this.s - dir * (c.offset + c.len / 2);
      const p = line.sample(clamp(centerS, 0, line.totalLength), tmp);
      const rx = -p.tz, rz = p.tx;
      const g = c.group;
      g.position.set(p.x + rx * lat, p.y, p.z + rz * lat);
      const heading = Math.atan2(p.tx * dir, p.tz * dir);
      const curveRoll = clamp(-v * v * (p.tx * tmp.tx + 0) * 0, -0.03, 0.03);
      const roll = clamp(p.curv * v * v * 0.018 * dir, -0.045, 0.045) + Math.sin(this.swayT * 2.2 + c.index * 0.7) * 0.0022 * Math.min(1, v / 15);
      g.rotation.set(0, heading + (c.flip ? Math.PI : 0), -roll * 1.0, 'YXZ');
      g.updateMatrix();
      // bob
      g.position.y += Math.sin(this.swayT * 3.1 + c.index) * 0.006 * Math.min(1, v / 20);
    }
    this.group.updateMatrixWorld(true);
  }

  // world-space position of the leading cab eye
  getCabEye(out = _v) {
    if (!this.cab) return out.set(0, 0, 0);
    out.copy(this.cab.eye);
    this.cab.group.localToWorld(out);
    return out;
  }

  // get forward axis of loco in world
  getHeading() {
    const p = this.line.sample(this.s, this._tmpP);
    return Math.atan2(p.tx * this.dir, p.tz * this.dir);
  }

  headPosition(out = new THREE.Vector3()) {
    const p = this.line.sample(this.s, this._tmpP);
    const lat = 2.05 * this.dir * this.side;
    return out.set(p.x + (-p.tz) * lat, p.y, p.z + p.tx * lat);
  }

  dispose(scene) {
    scene.remove(this.group);
    // Materials in MAT.* are shared across every consist, so only release geometry.
    this.group.traverse(o => {
      if (o.geometry) o.geometry.dispose();
    });
    this.removed = true;
  }
}
