import * as THREE from 'three';
import { clamp, lerp, rand, pick, chance, TAU, normAngle, formatMoney, disposeObject } from './utils.js';
import { VEHICLE_TYPES, buildVehicleModel, randomVehicleColor, setLightState } from './models.js';
import { HALF_ROAD, NODE_POS } from './city.js';

const AXES = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export class Vehicle {
  constructor(game, type, x, z, heading = 0, opts = {}) {
    this.game = game;
    this.type = type;
    this.cfg = VEHICLE_TYPES[type];
    this.model = buildVehicleModel(type, opts.color ?? this.cfg.color ?? randomVehicleColor(type), { traffic: opts.traffic });
    this.group = this.model.group;
    this.wheels = this.model.wheels || [];
    this.headMats = this.model.headMats || [];
    this.brakeMats = this.model.brakeMats || [];
    this.turnMats = this.model.turnMats || [];
    this.bodyMat = this.model.bodyMat;
    this.rotor = this.model.rotor;
    this.tailRotor = this.model.tailRotor;
    this.rider = this.model.rider;
    this.turret = this.model.turret || null;
    this.trackMat = this.model.trackMat || null;
    // Body rig keeps the wheels planted while the shell leans under load.
    const keepOutsideRig = new Set(this.wheels.map((w) => w.mesh));
    if (this.rotor) keepOutsideRig.add(this.rotor);
    if (this.tailRotor) keepOutsideRig.add(this.tailRotor);
    const pivotY = Math.max(.3, (this.cfg.wheelR || .35) + .32);
    this.bodyRig = new THREE.Group();
    this.bodyRig.position.y = pivotY;
    for (const child of [...this.model.group.children]) {
      if (keepOutsideRig.has(child)) continue;
      this.bodyRig.add(child);
      child.position.y -= pivotY;
    }
    this.model.group.add(this.bodyRig);
    this.group.userData.bodyRig = this.bodyRig;
    // Keep only the two largest shells as shadow casters. Wheels, glass,
    // lights and trim are either inside the body silhouette or too small to
    // resolve on the shadow map, but each one used to add a draw call to every
    // shadow pass (well over a thousand extra calls across the city).
    const shadowCasters = [];
    this.group.traverse((o) => { if (o.isMesh && o.castShadow) shadowCasters.push(o); });
    shadowCasters.sort((a, b) => (b.geometry?.attributes?.position?.count || 0) - (a.geometry?.attributes?.position?.count || 0));
    for (let i = 2; i < shadowCasters.length; i++) shadowCasters[i].castShadow = false;
    this.shadowMeshes = shadowCasters.slice(0, 2);
    this.shadowsOn = true;
    this.bodyPivotY = pivotY;
    this.bodyRoll = 0;
    this.bodyPitch = 0;
    this.bodyBounce = 0;
    this.lateralAccel = 0;
    this.longAccel = 0;
    this.group.position.set(x, opts.y ?? 0.02, z);
    this.group.rotation.y = heading;
    game.scene.add(this.group);
    this.pos = this.group.position;
    this.heading = heading;
    this.velocity = new THREE.Vector2();
    this.speed = 0;
    this.steer = 0;
    this.throttle = 0;
    this.brakeInput = 0;
    this.handbrake = false;
    this.health = 100;
    this.fuel = this.cfg.fuel;
    this.dead = false;
    this.burning = false;
    this.exploded = false;
    this.explodeTimer = 0;
    this.wreckAge = 0;
    this.engineOn = true;
    this.lightsOn = false;
    this.indicator = 0;
    this.damageFlash = 0;
    this.lastCrash = 0;
    this.wheelSpin = 0;
    this.mode = opts.mode || (opts.traffic ? 'traffic' : 'parked');
    this.service = opts.service || null;
    this.owned = !!opts.owned;
    this.knock = new THREE.Vector2();
    this.knockTimer = 0;
    this.lastPlayerHit = -99;
    this.lastWorldHit = 0;
    this.lastDeform = 0;
    this.wreckSmokeAcc = 0;
    this.smokeAcc = 0;
    this.driverVisible = false;
    this.verticalVelocity = 0;
    this.altitude = opts.y ?? 0;
    this.rotorAngle = 0;
    this.traffic = null;
    this.parkedName = opts.name || null;
    this.interiorLight = 0;
    this.isPlayer = false;
    this.enterable = true;
    this.doorOpen = false;
    this.wakeAcc = 0;
    this.speedKmh = 0;
    this.brakeOn = false;
    this.cruise = 0;
    this.lastSpeed = 0;
    this.offroad = false;
    this.suspension = 0;
    this.lodTick = Math.random() * 4;
    if (opts.traffic) this.initTraffic(opts.trafficRoute);
    // Armour never carries emergency light bars. The supplied T-90 already
    // has its own lamps, and adding a flashing red/blue bar made it look like
    // a police cruiser.
    const serviceBars = !this.cfg.isTank && (this.service === 'police' || this.service === 'fire' || this.service === 'ambulance');
    if (serviceBars) {
      const siren = this.model.sirenMats;
      if (siren?.red && siren?.blue) {
        // The supplied police car already has red/blue light lenses; drive
        // those materials instead of adding a second set of light bars.
        this.serviceLights = { redM: siren.red, blueM: siren.blue, light: null, group: null };
      } else {
        this.addServiceLights();
      }
    }
  }

  get isBoat() { return !!this.cfg.isBoat; }
  get isAir() { return !!this.cfg.isAir; }
  get halfLen() { return this.cfg.len / 2; }
  get halfWid() { return this.cfg.wid / 2; }

  addServiceLights() {
    const g = new THREE.Group();
    const redM = new THREE.MeshBasicMaterial({ color: 0xff2020, toneMapped: false });
    const blueM = new THREE.MeshBasicMaterial({ color: 0x2a5bff, toneMapped: false });
    const y = this.type === 'motorcycle' ? 1.2 : this.cfg.height + (this.type === 'bus' ? .1 : .02);
    const geo = new THREE.BoxGeometry(this.type === 'fire' ? 1.4 : .55, .16, .38);
    const r = new THREE.Mesh(geo, redM); r.position.set(-.3, y, this.type === 'sedan' ? 0 : 0);
    const b = new THREE.Mesh(geo, blueM); b.position.set(.3, y, 0);
    g.add(r, b);
    // No real PointLight per service vehicle: hundreds of moving lights would
    // force shader recompiles and murder the frame rate. Flashing emissive
    // bars read just as well and cost nothing.
    this.group.add(g);
    this.serviceLights = { redM, blueM, light: null, group: g };
  }

  initTraffic(route = null) {
    let node = route?.node || this.game.city.nearestNode(this.pos.x, this.pos.z);
    let dir = route?.dir || pick(AXES);
    let next = this.getNeighbor(node, dir);
    let guard = 0;
    while (!next && guard++ < 8) { dir = pick(AXES); next = this.getNeighbor(node, dir); }
    if (!next) { this.mode = 'parked'; return; }
    this.traffic = {
      node, next, dir, t: route?.t ?? rand(2, 60), lane: route?.lane ?? 3.9,
      cruise: this.type === 'bus' || this.type === 'truck' ? rand(8, 10) : rand(10, 14),
      turnTimer: 0, stopTimer: 0,
    };
    const p = this.lanePoint(this.traffic);
    this.pos.x = p.x; this.pos.z = p.z;
    this.heading = Math.atan2(dir[0], dir[1]);
    this.group.rotation.y = this.heading;
    this.mode = 'traffic';
  }

  getNeighbor(node, dir) {
    const i = node.i + dir[0], j = node.j + dir[1];
    if (i < 0 || i >= 9 || j < 0 || j >= 9) return null;
    return this.game.city.nodeGrid[i][j];
  }

  lanePoint(tr, ahead = 0) {
    const nx = tr.node.x + tr.dir[0] * (tr.t + ahead);
    const nz = tr.node.z + tr.dir[1] * (tr.t + ahead);
    const rx = -tr.dir[1], rz = tr.dir[0];
    return { x: nx + rx * tr.lane, z: nz + rz * tr.lane };
  }

  chooseNext(tr) {
    const options = [];
    const back = [-tr.dir[0], -tr.dir[1]];
    for (const d of AXES) {
      if (d[0] === back[0] && d[1] === back[1]) continue;
      if (this.getNeighbor(tr.next, d)) options.push(d);
    }
    if (!options.length) return [-tr.dir[0], -tr.dir[1]];
    // prefer straight
    const straight = options.filter(d => d[0] === tr.dir[0] && d[1] === tr.dir[1]);
    if (straight.length && Math.random() < .55) return straight[0];
    return pick(options);
  }

  updateTraffic(dt, elapsed, night, weather) {
    const tr = this.traffic;
    if (!tr) return;
    if (this.knockTimer > 0) {
      this.knockTimer -= dt;
      this.pos.x += this.knock.x * dt;
      this.pos.z += this.knock.y * dt;
      this.knock.multiplyScalar(1 - dt * 4);
    }
    const segLen = 96;
    // Slow for red lights with enough room to stop before the intersection.
    const axis = tr.dir[0] !== 0 ? 'x' : 'z';
    const distToNode = segLen - tr.t;
    let targetSpeed = tr.cruise;
    let stop = false;
    if (distToNode < 34) {
      const state = this.game.city.signalState(tr.next, axis, elapsed);
      const stoppingDistance = Math.max(0, distToNode - 10);
      const canStopForYellow = this.speed * this.speed <= 2 * this.cfg.brake * .8 * stoppingDistance;
      if (state === 'red' || (state === 'yellow' && canStopForYellow)) {
        const approachSpeed = Math.sqrt(2 * this.cfg.brake * .8 * stoppingDistance);
        targetSpeed = Math.min(targetSpeed, approachSpeed);
        if (distToNode <= 10.5) { targetSpeed = 0; stop = true; }
      }
    }
    // Only react to vehicles in this lane and ahead; curbside parking and
    // opposing traffic should not make a car brake unnecessarily.
    const forwardX = Math.sin(this.heading), forwardZ = Math.cos(this.heading);
    for (const other of this.game.vehicles.vehicles) {
      if (other === this || other.mode === 'parked' && other.isAir) continue;
      const dx = other.pos.x - this.pos.x, dz = other.pos.z - this.pos.z;
      const along = dx * forwardX + dz * forwardZ;
      if (along <= 0) continue;
      const lateral = Math.abs(dx * forwardZ - dz * forwardX);
      const laneWidth = (this.cfg.wid + other.cfg.wid) * .5 + 1.1;
      const gap = along - (this.cfg.len + other.cfg.len) * .5;
      if (lateral < laneWidth && gap < 6.5) {
        targetSpeed = Math.min(targetSpeed, Math.max(0, other.speed || 0));
        if (gap < 1.5 || (other.mode !== 'traffic' && other !== this.game.vehicles.playerVehicle)) stop = true;
      }
    }
    // Yield to pedestrians directly in the driving corridor.
    const ped = this.game.npcs?.anyInFront(this.pos.x, this.pos.z, this.heading, 8);
    if (ped) stop = true;
    if (stop) targetSpeed = 0;
    if (this.health < 15) targetSpeed = 0;
    const accel = stop ? this.cfg.brake * .8 : this.cfg.accel * .55;
    this.speed = this.speed < targetSpeed ? Math.min(targetSpeed, this.speed + accel * dt) : Math.max(targetSpeed, this.speed - this.cfg.brake * dt);
    this.brakeOn = stop && this.speed > .1;
    // steering
    const p = this.lanePoint(tr, 10);
    const dx = p.x - this.pos.x, dz = p.z - this.pos.z;
    const desired = Math.atan2(dx, dz);
    let diff = normAngle(desired - this.heading);
    this.steer = lerp(this.steer, clamp(diff * 1.7, -.65, .65), clamp(dt * 8, 0, 1));
    const turnRate = clamp(this.speed * .35, 0, 2.2);
    this.heading = normAngle(this.heading + clamp(diff, -turnRate * dt, turnRate * dt));
    // move
    const fx = Math.sin(this.heading), fz = Math.cos(this.heading);
    this.pos.x += fx * this.speed * dt;
    this.pos.z += fz * this.speed * dt;
    this.group.rotation.y = this.heading;
    tr.t += this.speed * dt;
    // lane correction
    const lp = this.lanePoint(tr, 0);
    this.pos.x += (lp.x - this.pos.x) * Math.min(1, dt * 1.5);
    this.pos.z += (lp.z - this.pos.z) * Math.min(1, dt * 1.5);
    if (tr.t >= segLen) {
      tr.t -= segLen;
      tr.node = tr.next;
      tr.dir = this.chooseNext(tr);
      tr.next = this.getNeighbor(tr.node, tr.dir);
      if (!tr.next) { tr.node = this.game.city.nearestNode(this.pos.x, this.pos.z); tr.dir = pick(AXES); tr.next = this.getNeighbor(tr.node, tr.dir); }
    }
    // visuals
    this.animateWheels(dt);
    const bodyLean = clamp(-this.steer * this.speed / 34, -.09, .09);
    this.updateBodyRig(dt, bodyLean, this.brakeOn ? -.035 : 0, 0);
    this.speedKmh = this.speed * 3.6;
    if (this.lightsOn !== (night > .4 || weather !== 'clear')) { this.lightsOn = night > .4 || weather !== 'clear'; }
    setLightState(this.headMats, this.brakeMats, this.turnMats, { lightsOn: this.lightsOn, braking: this.brakeOn || this.speed < .2 });
    if (this.serviceLights) {
      const on = Math.floor(elapsed * 5) % 2 === 0;
      this.serviceLights.redM.color.setHex(on ? 0xff2020 : 0x300808);
      this.serviceLights.blueM.color.setHex(on ? 0x0a0a30 : 0x2a5bff);
    }
  }

  updatePlayer(dt, controls, weather, elapsed, night) {
    this.isPlayer = true;
    if (this.isAir) return this.updateHelicopter(dt, controls, night);
    if (this.isBoat) return this.updateBoat(dt, controls, weather, night);
    const cfg = this.cfg;
    const f = new THREE.Vector2(Math.sin(this.heading), Math.cos(this.heading));
    const r = new THREE.Vector2(-f.y, f.x);
    let vf = this.velocity.dot(f);
    let vr = this.velocity.dot(r);
    const damageFactor = clamp(1 - (100 - this.health) / 150, .35, 1);
    const hasFuel = this.fuel > 0.1;
    const engine = this.engineOn && hasFuel && this.health > 6;
    this.throttle = controls.throttle || 0;
    this.brakeInput = controls.brake || 0;
    this.handbrake = !!controls.handbrake;
    const offroad = !this.game.city.isOnRoad(this.pos.x, this.pos.z);
    this.offroad = offroad;
    const wet = weather === 'rain' || weather === 'storm';
    const maxSpeed = cfg.maxSpeed * damageFactor * (offroad ? .62 : 1) * (wet ? .86 : 1);
    // reverse handling
    if (this.brakeInput > 0 && vf <= .4) {
      if (engine) vf -= cfg.accel * .45 * dt * damageFactor;
    } else if (this.brakeInput > 0) {
      vf -= cfg.brake * this.brakeInput * dt;
    }
    if (this.throttle > 0 && engine) {
      const power = cfg.accel * (1 - clamp(Math.abs(vf) / maxSpeed, 0, 1) * .72);
      vf += power * this.throttle * dt * damageFactor;
    }
    vf = clamp(vf, -maxSpeed * .35, maxSpeed);
    // drag + rolling
    vf *= 1 - dt * (offroad ? 1.2 : .22);
    vf -= Math.sign(vf) * Math.min(Math.abs(vf), (offroad ? 4.5 : 0.8) * dt);
    // lateral grip
    let grip = cfg.grip * (wet ? .52 : 1) * (offroad ? .55 : 1);
    if (this.handbrake) grip *= .16;
    if (this.health < 40) grip *= .86;
    vr *= Math.exp(-grip * dt);
    // steering
    const steerTarget = controls.steer || 0;
    this.steer = lerp(this.steer, steerTarget, clamp(dt * 8, 0, 1));
    const speedFactor = clamp(Math.abs(vf) / 7, 0, 1);
    const turnBoost = this.handbrake ? 1.45 : 1;
    const turnRate = 1.5 * speedFactor * (1 - clamp(Math.abs(vf) / cfg.maxSpeed, 0, 1) * .38) * turnBoost;
    // With this heading basis, positive steer means right and decreases yaw.
    // Reverse steering is inverted because the rear of the vehicle leads in reverse.
    this.heading = normAngle(this.heading - this.steer * turnRate * dt * (vf < 0 ? -1 : 1));
    // inertia pushes the body outward through the turn
    if (wet || this.handbrake) {
      vr -= this.steer * vf * (wet ? .09 : .2) * dt * (this.handbrake ? 2.4 : 1);
    }
    const nf = new THREE.Vector2(Math.sin(this.heading), Math.cos(this.heading));
    const nr = new THREE.Vector2(-nf.y, nf.x);
    this.velocity.set(nf.x * vf + nr.x * vr, nf.y * vf + nr.y * vr);
    const prevX = this.pos.x, prevZ = this.pos.z;
    this.pos.x += this.velocity.x * dt;
    this.pos.z += this.velocity.y * dt;
    if (this.game.city.isWater?.(this.pos.x, this.pos.z)) {
      this.pos.x = prevX; this.pos.z = prevZ;
      this.velocity.multiplyScalar(.15);
      if (this.speed > 4) { this.game.audio?.crash?.(4); this.game.notify?.('Deep water ahead — use the bridge', 'warn'); }
      this.speed *= .35;
    }
    this.group.rotation.y = this.heading;
    // suspension: body roll, brake dive, acceleration squat and off-road shake
    const accel = (vf - this.lastSpeed) / Math.max(dt, .001);
    this.longAccel = lerp(this.longAccel, accel, clamp(dt * 8, 0, 1));
    const latTarget = this.steer * vf * vf / Math.max(cfg.wheelbase, 1) * .5;
    this.lateralAccel = lerp(this.lateralAccel, latTarget, clamp(dt * 9, 0, 1));
    const rollTarget = clamp(-this.lateralAccel * .0034 - this.steer * Math.abs(vf) * .0018, -.2, .2);
    let pitchTarget = clamp(-this.longAccel * .0048, -.12, .12);
    if (this.offroad) pitchTarget += Math.sin(performance.now() * .016) * Math.min(.02, Math.abs(vf) * .0012);
    if (this.handbrake) pitchTarget += .028;
    if (this.health < 35) pitchTarget += Math.sin(performance.now() * .0021) * .01;
    const bounceTarget = this.offroad ? Math.sin(performance.now() * .019) * Math.min(.05, Math.abs(vf) * .0025) : 0;
    this.updateBodyRig(dt, rollTarget, pitchTarget, bounceTarget);
    if (this.turret) {
      const aim = this.aimAngle();
      const delta = normAngle(aim - this.turret.rotation.y);
      this.turret.rotation.y = normAngle(this.turret.rotation.y + clamp(delta, -dt * 1.9, dt * 1.9));
      const canFire = (this.isPlayer || this.service === 'army') && this.engineOn && this.fuel > 0.1 && this.health > 0;
      if (canFire) {
        if ((this.turret.lastFire || 0) + 400 < performance.now()) {
          this.turret.lastFire = performance.now();
          this.fireTurret();
        }
      }
    }
    this.lastSpeed = vf;
    this.speed = vf;
    this.speedKmh = Math.abs(vf) * 3.6;
    this.brakeOn = this.brakeInput > 0 || (this.throttle === 0 && Math.abs(vf) > .2) || this.handbrake;
    // fuel
    if (engine) {
      this.fuel = Math.max(0, this.fuel - dt * (0.011 + Math.abs(vf) * .00075 * (this.throttle > 0 ? 2.2 : 1)));
    }
    // collisions
    this.resolveWorldCollisions(dt, vf);
    this.animateWheels(dt);
    this.animateLights(elapsed, night, controls, weather);
    if (this.health < 55) this.game.effects.smokeAtVehicle(this, dt);
    if (hasFuel === false && engine) { this.engineOn = false; }
  }

  updateHelicopter(dt, controls, night) {
    const cfg = this.cfg;
    const hasFuel = this.fuel > 0.1;
    const engine = this.engineOn && hasFuel;
    this.throttle = controls.throttle || 0;
    this.brakeInput = controls.brake || 0;
    this.steer = controls.steer || 0;
    const up = controls.up || 0, down = controls.down || 0;
    const targetVY = engine ? (up - down) * 11 : -9;
    this.verticalVelocity = lerp(this.verticalVelocity, targetVY, dt * 2.2);
    this.altitude = Math.max(0.5, this.altitude + this.verticalVelocity * dt);
    const f = new THREE.Vector2(Math.sin(this.heading), Math.cos(this.heading));
    let forwardSpeed = this.velocity.dot(f);
    const targetSpeed = engine ? this.throttle * cfg.maxSpeed - this.brakeInput * 10 : 0;
    forwardSpeed = lerp(forwardSpeed, targetSpeed, dt * .7);
    this.heading = normAngle(this.heading - this.steer * dt * (1.15 + clamp(Math.abs(forwardSpeed) / 40, 0, .4)));
    const nf = new THREE.Vector2(Math.sin(this.heading), Math.cos(this.heading));
    this.velocity.set(nf.x * forwardSpeed, nf.y * forwardSpeed);
    this.pos.x += this.velocity.x * dt;
    this.pos.z += this.velocity.y * dt;
    this.pos.y = lerp(this.pos.y, this.altitude + Math.sin(performance.now() * .001) * .06, dt * 5);
    this.group.rotation.y = this.heading;
    this.group.rotation.z = lerp(this.group.rotation.z, -this.steer * .18 - this.velocity.x * .001, dt * 2);
    this.group.rotation.x = lerp(this.group.rotation.x, clamp(-forwardSpeed * .004, -.16, .16), dt * 2);
    this.speed = Math.abs(forwardSpeed);
    this.speedKmh = Math.abs(forwardSpeed) * 3.6;
    this.fuel = Math.max(0, this.fuel - dt * (0.03 + (up ? .04 : 0)));
    this.rotorAngle += dt * (engine ? 42 : 8);
    this.model.rotor.rotation.y = this.rotorAngle;
    if (this.model.tailRotor) this.model.tailRotor.rotation.x = this.rotorAngle * 1.4;
    if (this.rotor) this.rotor.rotation.y = this.rotorAngle;
    this.brakeOn = false;
    // building crash
    if (this.altitude < 30) {
      const hit = this.game.city.collideCircle(this.pos.x, this.pos.z, 3);
      if (hit && hit.box.height > this.pos.y) {
        this.pos.x -= hit.nx * hit.pen; this.pos.z -= hit.nz * hit.pen;
        this.health = Math.max(0, this.health - 12);
        this.game.effects.sparksAt(this.pos.x, this.pos.y, this.pos.z, 14);
        this.verticalVelocity = 2;
      }
    }
    if (this.pos.y < 2.2) {
      this.pos.y = 2.2; this.altitude = 2.2; this.verticalVelocity = 0;
      if (controls.up) { this.altitude = 2.4; }
    }
    if (this.health < 55) this.game.effects.smokeAtVehicle(this, dt);
    this.animateLights(performance.now() / 1000, night, controls, null);
    if (!engine && this.altitude > 1) { this.altitude = Math.max(.5, this.altitude - dt * 4); }
  }

  updateBoat(dt, controls, weather, night) {
    const cfg = this.cfg;
    const f = new THREE.Vector2(Math.sin(this.heading), Math.cos(this.heading));
    const r = new THREE.Vector2(-f.y, f.x);
    let vf = this.velocity.dot(f);
    let vr = this.velocity.dot(r);
    this.throttle = controls.throttle || 0;
    this.brakeInput = controls.brake || 0;
    this.steer = controls.steer || 0;
    const engine = this.engineOn && this.fuel > .1;
    if (engine && this.throttle > 0) vf += cfg.accel * this.throttle * dt * (1 - clamp(vf / cfg.maxSpeed, 0, 1) * .6);
    if (this.brakeInput > 0) vf -= cfg.brake * this.brakeInput * dt;
    vf *= 1 - dt * .25;
    vf = clamp(vf, -4, cfg.maxSpeed);
    vr *= Math.exp(-1.6 * dt);
    this.heading = normAngle(this.heading - this.steer * 1.1 * clamp(Math.abs(vf) / 8, 0, 1) * dt);
    const nf = new THREE.Vector2(Math.sin(this.heading), Math.cos(this.heading));
    this.velocity.set(nf.x * vf, nf.y * vf);
    this.pos.x += this.velocity.x * dt;
    this.pos.z += this.velocity.y * dt;
    // water bounds
    if (this.pos.z < 492) { this.pos.z = 492; this.velocity.y = Math.abs(this.velocity.y) * .2; vf *= .2; }
    if (this.pos.z > 1400) this.pos.z = 1400;
    this.pos.y = .25 + Math.sin(performance.now() * .0012 + this.pos.x * .01) * .12;
    this.group.rotation.y = this.heading;
    this.group.rotation.z = lerp(this.group.rotation.z, this.steer * .08, dt * 3);
    this.group.rotation.x = lerp(this.group.rotation.x, Math.sin(performance.now() * .0015) * .02, dt * 2);
    this.speed = vf;
    this.speedKmh = Math.abs(vf) * 3.6;
    this.fuel = Math.max(0, this.fuel - dt * (.02 + this.throttle * .04));
    this.animateLights(performance.now() / 1000, night, controls, weather);
    if (Math.abs(vf) > 3) {
      this.wakeAcc += dt;
      if (this.wakeAcc > .08) {
        this.wakeAcc = 0;
        const back = new THREE.Vector2(-Math.sin(this.heading), -Math.cos(this.heading));
        this.game.effects.wakes.spawn(this.pos.x + back.x * 3.2, this.pos.y + .2, this.pos.z + back.y * 3.2, {
          color: 0xd7f1ff, size: 1.2, grow: 2.4, life: .9, vy: .2, vx: rand(-.4, .4), vz: rand(-.4, .4), drag: .9,
        });
      }
    }
    if (this.health < 55) this.game.effects.smokeAtVehicle(this, dt);
  }

  resolveWorldCollisions(dt, vf) {
    const len = this.cfg.len;
    const rad = this.cfg.wid * .46;
    const offsets = [-len * .32, 0, len * .32];
    const f = { x: Math.sin(this.heading), z: Math.cos(this.heading) };
    let hitAny = false, maxPen = 0, hitN = null;
    for (const o of offsets) {
      const cx = this.pos.x + f.x * o, cz = this.pos.z + f.z * o;
      const hit = this.game.city.collideCircle(cx, cz, rad);
      if (hit) {
        this.pos.x += hit.nx * hit.pen;
        this.pos.z += hit.nz * hit.pen;
        hitAny = true;
        if (hit.pen > maxPen) { maxPen = hit.pen; hitN = hit; }
      }
    }
    if (hitAny) {
      const impact = Math.abs(vf) + maxPen * 8;
      const nx = hitN.nx, nz = hitN.nz;
      const vn = this.velocity.x * nx + this.velocity.y * nz;
      if (vn < 0) {
        this.velocity.x -= nx * vn * 1.35;
        this.velocity.y -= nz * vn * 1.35;
      }
      this.velocity.multiplyScalar(.72);
      // Scraping a wall used to re-run the whole damage/particle/deform chain
      // every frame. Bounce every frame, but only "hit" a few times a second.
      const now = performance.now();
      if (impact > 1.6 && now - this.lastWorldHit > 240) {
        this.lastWorldHit = now;
        const dmg = clamp((impact - 1.2) * .9, 0, 30);
        this.applyDamage(dmg, { x: this.pos.x + f.x * (len * .32), y: this.pos.y + .7, z: this.pos.z + f.z * (len * .32) });
        this.game.audio?.crash(impact);
        if (impact > 4) this.game.camShake = Math.max(this.game.camShake, Math.min(1, impact / 20));
      }
    }
  }

  updateWreck(dt, elapsed) {
    this.wreckAge += dt;
    // Slide out of the impact with the knock impulse, then coast.
    if (this.knockTimer > 0) {
      this.knockTimer -= dt;
      this.pos.x += this.knock.x * dt;
      this.pos.z += this.knock.y * dt;
      this.knock.multiplyScalar(Math.exp(-dt * 3.2));
    }
    this.speed *= Math.exp(-dt * 2.6);
    if (Math.abs(this.speed) > .05) {
      const fx = Math.sin(this.heading), fz = Math.cos(this.heading);
      this.pos.x += fx * this.speed * dt;
      this.pos.z += fz * this.speed * dt;
    }
    this.group.rotation.y = this.heading;
    this.animateWheels(dt);
    this.updateBodyRig(dt, 0, .05, -.03);
    setLightState(this.headMats, this.brakeMats, this.turnMats, { lightsOn: false, braking: true });
    // Burning fuse: fire and smoke build up, then the tank goes up once.
    if (this.explodeTimer > 0) {
      this.explodeTimer -= dt;
      if (Math.random() < dt * 10) this.game.effects.fireAt(this.pos.x, this.pos.y + .7, this.pos.z, .75);
      this.wreckSmokeAcc += dt;
      if (this.wreckSmokeAcc > .07) {
        this.wreckSmokeAcc = 0;
        this.game.effects.spawnSmoke(this.pos.x, this.pos.y + 1, this.pos.z, 1, 0x2a2a2a, 2.4);
      }
      if (this.explodeTimer <= 0 && !this.exploded) {
        this.exploded = true;
        this.burning = false;
        this.speed = 0;
        this.game.effects?.explosion?.(this.pos.x, this.pos.y + .8, this.pos.z);
        this.game.camShake = Math.max(this.game.camShake || 0, .55);
        this.game.audio?.crash?.(9);
      }
    } else if (this.wreckAge < 14 && Math.random() < dt * 2) {
      this.game.effects.smokeAtVehicle(this, dt);
    }
    this.speedKmh = 0;
  }

  updateBodyRig(dt, rollTarget, pitchTarget, bounceTarget = 0) {
    if (!this.bodyRig) return;
    const k = clamp(dt * 7, 0, 1);
    this.bodyRoll = lerp(this.bodyRoll, rollTarget, k);
    this.bodyPitch = lerp(this.bodyPitch, pitchTarget, clamp(dt * 6, 0, 1));
    this.bodyBounce = lerp(this.bodyBounce, bounceTarget, clamp(dt * 9, 0, 1));
    this.bodyRig.rotation.z = this.bodyRoll;
    this.bodyRig.rotation.x = this.bodyPitch;
    this.bodyRig.position.y = this.bodyPivotY + this.bodyBounce;
  }

  animateWheels(dt) {
    const roll = this.speed * dt / (this.cfg.wheelR || .35);
    const t = performance.now() * .001;
    // Scroll the track-link pattern at the same rate the wheels roll.
    const trackShader = this.trackMat?.userData?.shader;
    if (trackShader?.uniforms?.uTrackTime) trackShader.uniforms.uTrackTime.value += roll * (this.cfg.wheelR || .35) * 1.75;
    let i = 0;
    for (const w of this.wheels) {
      if (w.baseY === undefined) w.baseY = w.mesh.position.y;
      const bump = (this.offroad ? .035 : .007) * clamp(Math.abs(this.speed) / 9, 0, 1);
      w.mesh.position.y = w.baseY + Math.sin(t * 13 + i * 1.7) * bump;
      w.mesh.rotation.x += roll;
      if (w.front) w.mesh.rotation.y = this.steer * .46;
      i++;
    }
  }

  animateLights(elapsed, night, controls, weather) {
    // Headlights follow environment state rather than latching permanently after nightfall.
    const lightsOn = night > .5 || (weather && weather !== 'clear');
    this.lightsOn = lightsOn;
    const left = this.indicator === -1 || controls?.left;
    const right = this.indicator === 1 || controls?.right;
    setLightState(this.headMats, this.brakeMats, this.turnMats, {
      lightsOn: this.lightsOn,
      braking: this.brakeOn,
      left, right,
    });
    if (this.serviceLights) {
      const on = Math.floor(elapsed * 6) % 2 === 0;
      this.serviceLights.redM.color.setHex(on ? 0xff2020 : 0x280606);
      this.serviceLights.blueM.color.setHex(on ? 0x1b3fff : 0x080820);
    }
  }

  aimAngle() {
    const pv = this.game.vehicles?.playerVehicle;
    if (!this.isPlayer && pv && pv !== this) {
      return normAngle(Math.atan2(pv.pos.x - this.pos.x, pv.pos.z - this.pos.z) - this.heading);
    }
    return normAngle(this.game.player.cameraYaw - this.heading);
  }

  fireTurret() {
    const t = this.turret;
    const aim = this.aimAngle();
    const dir = new THREE.Vector3(Math.sin(aim), 0, Math.cos(aim)).normalize();
    const origin = new THREE.Vector3();
    t.getWorldPosition(origin);
    const muzzle = origin.clone();
    // Fire along the hull centreline rather than the tall muzzle so the
    // shell actually connects with cars instead of sailing over their roofs.
    origin.y = this.pos.y + 1.05;
    const ray = new THREE.Raycaster();
    ray.set(origin, dir);
    let best = null, bestDist = Infinity;
    for (const v of this.game.vehicles?.vehicles || []) {
      if (v === this || v.dead) continue;
      const hit = ray.intersectObject(v.group, true);
      if (hit.length && hit[0].distance < bestDist) { bestDist = hit[0].distance; best = v; }
    }
    const range = Math.min(bestDist, 70);
    const ex = origin.x + dir.x * range, ez = origin.z + dir.z * range;
    this.game.effects?.tracer?.(muzzle.x, muzzle.y, muzzle.z, ex, this.pos.y + 1.05, ez);
    if (best && bestDist < 70) {
      best.applyDamage(52, { x: best.pos.x, y: best.pos.y + .8, z: best.pos.z });
      this.game.effects?.sparksAt?.(best.pos.x, best.pos.y + .8, best.pos.z, 14, 0xffd27a);
    }
    // Firing on the police is the one thing that unlocks their return fire.
    if (this.isPlayer && (best?.service === 'police' || best?.service === 'army')) {
      this.game.emergency?.provokePolice?.(this.pos);
    }
    return bestDist;
  }

  applyDamage(amount, hitPos = null, opts = {}) {
    this.health = clamp(this.health - amount, 0, 100);
    this.damageFlash = 1;
    if (hitPos) {
      if (amount > 4) this.game.effects.sparksAt(hitPos.x, hitPos.y, hitPos.z, Math.min(24, amount));
      if (amount > 8) {
        // Vertex deformation + normal rebuild is relatively expensive, so
        // limit visible denting to a few times a second per vehicle.
        const now = performance.now();
        if (now - this.lastDeform > 300) {
          this.lastDeform = now;
          this.deform(amount, hitPos);
        }
        this.game.effects.debris(hitPos.x, hitPos.y, hitPos.z, Math.min(12, amount / 2));
      }
      if (amount > 22 && !opts.noBlast) this.game.effects.explosion(hitPos.x, hitPos.y, hitPos.z);
    }
    if (this.health <= 0 && !this.dead) {
      this.dead = true;
      this.engineOn = false;
      const playerCar = this.isPlayer || this.game.vehicles?.playerVehicle === this;
      // Collision damage asks for a fuse so the wreck can bounce away before
      // it goes up. Direct hits (gunfire, walls, trains) detonate at once.
      const delayed = !playerCar && opts.noBlast;
      if (delayed) {
        this.burning = true;
        this.exploded = false;
        this.explodeTimer = rand(.55, 1.25);
        this.game.effects?.sparksAt?.(this.pos.x, this.pos.y + .8, this.pos.z, 18, 0xff8a3a);
        this.game.effects?.fireAt?.(this.pos.x, this.pos.y + .8, this.pos.z, 1.1);
      } else {
        this.burning = false;
        this.exploded = true;
        const alreadyBlasted = !!hitPos && amount > 22 && !opts.noBlast;
        if (!alreadyBlasted) this.game.effects?.explosion?.(this.pos.x, this.pos.y + .8, this.pos.z);
      }
      this.game.notify?.('Vehicle destroyed — catastrophic failure', 'bad');
    }
    if (this.serviceLights?.group) this.serviceLights.group.visible = this.health > 30;
  }

  deform(amount, hitPos) {
    // push nearby body panel vertices inward for persistent visible damage
    const local = hitPos ? this.group.worldToLocal(new THREE.Vector3(hitPos.x, hitPos.y, hitPos.z)) : new THREE.Vector3(0, 0, 1);
    const panels = [];
    this.group.traverse(o => {
      if (o.isMesh && o.userData.panel && o.geometry) panels.push(o);
    });
    if (!panels.length) return;
    const m = panels[Math.floor(Math.random() * panels.length)];
    const g = m.geometry;
    const pos = g.attributes.position;
    const center = local.clone();
    const strength = Math.min(.28, amount * .008);
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
      const d = Math.hypot(vx - center.x, vy - center.y, vz - center.z);
      if (d < 2.5) {
        const f = (1 - d / 2.5) * strength;
        pos.setXYZ(i, vx * (1 - f * .5), vy * (1 - f * .7), vz * (1 - f * .3));
      }
    }
    pos.needsUpdate = true;
    g.computeVertexNormals();
    this.bodyMat.color.multiplyScalar(.985);
  }

  repair() {
    this.health = 100; this.fuel = this.cfg.fuel; this.engineOn = true; this.dead = false; this.visible = true;
    this.burning = false; this.exploded = false; this.explodeTimer = 0; this.wreckAge = 0;
    this.knock.set(0, 0); this.knockTimer = 0;
    this.group.visible = true;
  }

  dispose() {
    this.game.scene.remove(this.group);
    disposeObject(this.group);
  }
}

export class VehicleManager {
  constructor(game) {
    this.game = game;
    this.vehicles = [];
    this.playerVehicle = null;
    // A single shared headlight for the car the player is driving. One stable
    // light keeps night driving readable without triggering shader rebuilds.
    this.playerLight = new THREE.SpotLight(0xfff3c7, 0, 46, Math.PI * .24, .62, 1.15);
    this.playerLight.castShadow = false;
    this.playerLight.visible = true;
    this.playerLightTarget = new THREE.Object3D();
    this.playerLight.target = this.playerLightTarget;
    game.scene.add(this.playerLight, this.playerLightTarget);
    this.trafficLimit = 165;
    this.spawnedTraffic = false;
    this.pendingTraffic = [];
    // One clock shared by collision handling so repeated overlap cannot fire
    // the full damage/particle/explosion chain every single frame.
    this.collisionClock = 0;
  }

  spawn(type, x, z, heading = 0, opts = {}) {
    const v = new Vehicle(this.game, type, x, z, heading, opts);
    this.vehicles.push(v);
    return v;
  }

  spawnTraffic(count) {
    // The street fleet is overwhelmingly CIS domestic traffic: Ladas, UAZs,
    // GAZelles and KAMAZ trucks, with only a rare exotic mixed in.
    const types = [
      'sedan', 'sedan', 'sedan', 'sedan', 'hatchback', 'hatchback', 'hatchback',
      'wagon', 'wagon', 'taxi', 'taxi', 'suv', 'suv', 'pickup', 'van', 'van', 'van',
      'bus', 'bus', 'truck', 'truck', 'construction', 'motorcycle',
      'coupe', 'muscle', 'limo', 'sports', 'super',
    ];
    const existing = this.vehicles.filter(v => v.mode === 'traffic').length;
    const amount = Math.max(0, Math.min(Math.floor(count), this.trafficLimit - existing));
    let spawned = 0;
    for (let i = 0; i < amount; i++) {
      let type, point;
      for (let attempt = 0; attempt < 48; attempt++) {
        type = pick(types);
        point = this.randomRoadPoint();
        const cfg = VEHICLE_TYPES[type];
        const blocked = this.vehicles.some(other => {
          const minGap = (cfg.len + other.cfg.len) * .5 + 5;
          return Math.hypot(other.pos.x - point.x, other.pos.z - point.z) < Math.max(13, minGap);
        });
        if (!blocked) break;
        point = null;
      }
      if (!point) continue;
      const v = this.spawn(type, point.x, point.z, point.heading, {
        traffic: true, trafficRoute: point.route, color: randomVehicleColor(type), y: .02,
      });
      v.traffic.cruise = type === 'bus' || type === 'truck' ? rand(7, 9)
        : type === 'construction' ? rand(5, 7)
        : type === 'motorcycle' ? rand(13, 17)
        : type === 'race' ? rand(22, 30)
        : type === 'super' ? rand(19, 26)
        : type === 'sports' || type === 'muscle' ? rand(16, 22)
        : rand(10, 14.5);
      spawned++;
    }
    return spawned;
  }

  spawnAirportFleet() {
    const fleet = [
      { type: 'taxi', x: 528, z: 6, heading: Math.PI / 2 },
      { type: 'taxi', x: 552, z: 10, heading: Math.PI / 2 },
      { type: 'bus', x: 508, z: -2, heading: Math.PI / 2 },
      { type: 'van', x: 566, z: -22, heading: -Math.PI / 2 },
      { type: 'sedan', x: 486, z: -30, heading: Math.PI / 2 },
      { type: 'suv', x: 600, z: -18, heading: Math.PI },
    ];
    this.airportVehicles = [];
    for (const f of fleet) {
      const v = this.spawn(f.type, f.x, f.z, f.heading, { color: randomVehicleColor(f.type) });
      v.mode = 'parked';
      this.airportVehicles.push(v);
    }
    return this.airportVehicles;
  }

  spawnMilitary() {
    const base = this.game.city?.militaryBase;
    if (!base) return [];
    const units = [
      { type: 'tank', x: base.x - 74, z: base.z + 34, heading: Math.PI / 2, name: 'Nova MBT' },
      { type: 'tank', x: base.x - 38, z: base.z + 52, heading: Math.PI / 2, name: 'Nova MBT' },
      { type: 'tank', x: base.x - 6, z: base.z + 34, heading: Math.PI / 2, name: 'Nova MBT' },
      { type: 'army', x: base.x + 30, z: base.z + 54, heading: Math.PI / 2, name: 'Atlas Command' },
      { type: 'army', x: base.x + 44, z: base.z + 54, heading: Math.PI / 2, name: 'Atlas Command' },
      { type: 'fastTank', x: base.x + 30, z: base.z - 20, heading: Math.PI / 2, name: 'Nova Riptide' },
    ];
    this.militaryVehicles = [];
    for (const u of units) {
      const v = this.spawn(u.type, u.x, u.z, u.heading, {
        service: 'army', color: ['tank', 'fastTank'].includes(u.type) ? 0x4b5638 : 0x4d5739, name: u.name,
      });
      v.mode = 'parked';
      this.militaryVehicles.push(v);
    }
    return this.militaryVehicles;
  }

  randomRoadPoint() {
    const city = this.game.city;
    const node = city.nodeGrid[Math.floor(Math.random() * 9)][Math.floor(Math.random() * 9)];
    const options = AXES.filter(dir => node.i + dir[0] >= 0 && node.i + dir[0] < 9 && node.j + dir[1] >= 0 && node.j + dir[1] < 9);
    const dir = pick(options);
    const t = rand(12, 84);
    const lane = 3.9;
    const rx = -dir[1], rz = dir[0];
    const x = node.x + dir[0] * t + rx * lane;
    const z = node.z + dir[1] * t + rz * lane;
    return {
      x, z, heading: Math.atan2(dir[0], dir[1]),
      route: { node, dir, t, lane },
    };
  }

  spawnParkedCity() {
    const spots = [...this.game.city.parkingSpots].sort(() => Math.random() - .5).slice(0, 18);
    const types = ['sedan', 'suv', 'sports', 'van', 'pickup', 'sedan', 'taxi'];
    for (const s of spots) {
      this.spawn(pick(types), s.x, s.z, s.heading, { color: randomVehicleColor(pick(types)) });
    }
    // player starting car (owned)
    this.startCar = this.spawn('fastTank', 4, 36, Math.PI, { color: 0x4b5638, owned: true, name: 'Nova Riptide', service: 'army' });
    // special services
    const police1 = this.spawn('police', 132, 44, Math.PI / 2, { service: 'police', color: 0xe8edf0 });
    const police2 = this.spawn('police', 132, 58, -Math.PI / 2, { service: 'police' });
    this.policeUnits = [police1, police2];
    this.ambulance = this.spawn('ambulance', 168, 166, Math.PI / 2, { service: 'ambulance' });
    this.fireEngine = this.spawn('fire', -150, -30, Math.PI / 2, { service: 'fire' });
    this.helipadHeli = this.spawn('helicopter', this.game.city.helipad.x, this.game.city.helipad.z, 0, { y: this.game.city.helipad.y + 1.7 });
    this.helipadHeli.altitude = this.helipadHeli.pos.y;
    this.boats = [
      this.spawn('boat', 300, 500, Math.PI, { y: .25 }),
      this.spawn('boat', 322, 510, Math.PI * .9, { y: .25, color: 0xbb3a34 }),
      this.spawn('boat', 345, 530, Math.PI, { y: .25, color: 0x2f6e8f }),
    ];
    this.supercars = [
      this.spawn('fastTank', 30, 158, Math.PI / 2, { color: 0x4b5638, name: 'Nova Riptide', service: 'army' }),
    ];
    this.bus = this.spawn('bus', 96, 340, 0, { color: 0x2c6f88 });
    this.construction = this.spawn('construction', -300, -300, Math.PI / 2, { color: 0xd6a51f });
  }

  findNearest(x, z, radius = 5, filter = null) {
    let best = null, bd = radius;
    for (const v of this.vehicles) {
      if (v.isPlayer) continue;
      if (filter && !filter(v)) continue;
      const d = Math.hypot(v.pos.x - x, v.pos.z - z);
      if (d < bd) { bd = d; best = v; }
    }
    return best ? { vehicle: best, dist: bd } : null;
  }

  startDriving(v) {
    this.playerVehicle = v;
    v.mode = 'player';
    v.isPlayer = true;
    v.traffic = null;
    v.parkedName = v.parkedName || v.cfg.name;
    v.engineOn = true;
    this.game.audio?.startEngine(v);
  }

  stopDriving(v) {
    if (!v) return;
    v.mode = 'parked';
    v.isPlayer = false;
    v.throttle = 0; v.brakeInput = 0; v.steer = 0; v.indicator = 0;
    this.playerVehicle = null;
    this.game.audio?.stopEngine();
  }

  update(dt, elapsed, night, weather) {
    this.collisionClock += dt;
    const player = this.playerVehicle;
    if (player) {
      player.velocity && player.updatePlayer(dt, this.game.controls.vehicle, weather, elapsed, night);
    }
    this.updatePlayerLight(player, night, weather);
    for (const v of this.vehicles) {
      if (v === player) continue;
      // A fatally damaged car first bounces/skids away, then detonates.
      if (v.dead) { v.updateWreck(dt, elapsed); continue; }
      if (v.mode === 'traffic') v.updateTraffic(dt, elapsed, night, weather);
      else {
        // keep service lights / smoke alive on parked damaged cars
        if (v.health < 55) this.game.effects.smokeAtVehicle(v, dt * .5);
        if (v.serviceLights) {
          const on = Math.floor(elapsed * 5) % 2 === 0;
          v.serviceLights.redM.color.setHex(on ? 0xff2020 : 0x280606);
          v.serviceLights.blueM.color.setHex(on ? 0x0b0b30 : 0x2a5bff);
        }
      }
    }
    if (player) this.handleTrafficCollisions(player);
  }

  updatePlayerLight(player, night, weather) {
    if (!player) { this.playerLight.intensity = 0; return; }
    const on = (night > .5 || (weather && weather !== 'clear')) && player.engineOn && player.health > 6;
    const fx = Math.sin(player.heading), fz = Math.cos(player.heading);
    const front = (player.cfg.len || 4) * .42;
    this.playerLight.position.set(player.pos.x + fx * front, player.pos.y + 1.15, player.pos.z + fz * front);
    this.playerLightTarget.position.set(player.pos.x + fx * 24, .35, player.pos.z + fz * 24);
    this.playerLight.intensity = on ? 34 : 0;
  }

  handleTrafficCollisions(player) {
    for (const v of this.vehicles) {
      if (v === player || v.mode !== 'traffic' || v.dead) continue;
      if (v.isAir || v.isBoat) continue;
      const dx = v.pos.x - player.pos.x, dz = v.pos.z - player.pos.z;
      const d = Math.hypot(dx, dz);
      const minD = (v.cfg.len + player.cfg.len) * .38;
      if (d < minD && d > .01) {
        const nx = dx / d, nz = dz / d;
        const speed = Math.abs(player.speed);
        const pMass = player.cfg.mass || 1500;
        const vMass = v.cfg.mass || 1500;
        const playerPush = vMass / (pMass + vMass);
        const otherPush = pMass / (pMass + vMass);
        // Soft body separation: neither car is launched across the map.
        const overlap = minD - d;
        v.pos.x += nx * overlap * otherPush;
        v.pos.z += nz * overlap * otherPush;
        player.pos.x -= nx * overlap * playerPush * .55;
        player.pos.z -= nz * overlap * playerPush * .55;
        if (speed > 2.5 && this.collisionClock - v.lastPlayerHit > 0.3) {
          v.lastPlayerHit = this.collisionClock;
          // Momentum transfer capped to a believable bounce. A heavy tank
          // shifts a light car a couple of metres; two sedans nudge each
          // other. The car never turns into a projectile.
          const ratio = pMass / (pMass + vMass);
          const bounce = Math.min(6.5, speed * .24 * (ratio / .45));
          const side = (nx * Math.cos(player.heading) - nz * Math.sin(player.heading)) >= 0 ? 1 : -1;
          const tx = Math.cos(player.heading), tz = -Math.sin(player.heading);
          v.knock.set((nx * .72 + tx * side * .45) * bounce, (nz * .72 + tz * side * .45) * bounce);
          v.knockTimer = .8;
          v.heading = normAngle(v.heading + side * clamp(speed * .006, 0, .16));
          v.group.rotation.y = v.heading;
          v.speed *= .35;
          player.velocity.multiplyScalar(clamp(1 - otherPush * .16, .82, .99));
          this.game.effects.sparksAt(v.pos.x, v.pos.y + .8, v.pos.z, 10 + Math.min(16, speed | 0));
          const transfer = clamp(speed * 1.35 * (pMass / vMass) * (player.cfg.isTank ? 1.45 : 1), 0, 100);
          v.applyDamage(transfer, { x: v.pos.x, y: v.pos.y + .8, z: v.pos.z }, { noBlast: true });
          if (!player.cfg.isTank) {
            const selfDamage = clamp((speed - 2.5) * .6 * playerPush, 0, 12);
            if (selfDamage > 1) player.applyDamage(selfDamage, { x: player.pos.x, y: player.pos.y + .7, z: player.pos.z });
          }
          this.game.audio?.crash(speed);
          this.game.camShake = Math.max(this.game.camShake, Math.min(.9, speed / 32 + playerPush * .16));
          this.game.onTrafficCollision?.(player, v);
        }
      }
    }
  }

  nearestService(type, x, z) {
    let best = null, bd = Infinity;
    for (const v of this.vehicles) {
      if (v.service !== type) continue;
      const d = Math.hypot(v.pos.x - x, v.pos.z - z);
      if (d < bd) { bd = d; best = v; }
    }
    return best;
  }
}
