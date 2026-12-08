import * as THREE from 'three';
import { clamp, lerp, terrainHeight, terrainNormal, rand } from './util.js';
import { buildTank, buildAPC, buildTruck, buildBuggy, buildJet, buildHelicopter, buildBoat, charWreck } from './models.js';

const UP = new THREE.Vector3(0, 1, 0);
const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _m = new THREE.Matrix4();

export const VEHICLE_BUILDERS = {
  tank: buildTank, apc: buildAPC, truck: buildTruck, buggy: buildBuggy,
  jet: buildJet, heli: buildHelicopter, boat: buildBoat,
};

export function vehicleLabel(type) {
  return { tank: 'MBT', apc: 'APC', truck: 'TRANSPORT', buggy: 'RECON', jet: 'FIXED WING', heli: 'ROTARY', boat: 'NAVAL' }[type] || 'VEHICLE';
}

export class Vehicle {
  constructor(game, type, team, spec = {}) {
    this.game = game; this.type = type; this.team = team;
    const variant = type === 'jet' ? (spec.variant || (Math.random() < .4 ? 'attack' : 'fighter')) : type === 'boat' ? (spec.variant || 'patrol') : 'default';
    const def = VEHICLE_BUILDERS[type](team, variant);
    this.def = def;
    this.group = def.group;
    this.group.position.set(spec.x || 0, 0, spec.z || 0);
    this.yaw = spec.yaw || 0;
    this.group.rotation.y = this.yaw;
    this.pos = new THREE.Vector3(spec.x || 0, 0, spec.z || 0);
    this.basePos = this.pos.clone();
    this.hp = def.hp; this.maxHp = def.hp;
    this.name = def.name; this.role = def.role;
    this.seats = def.seats; this.markerY = def.markerY || 3;
    this.speed = 0; this.vertVel = 0; this.onGround = true;
    this.pitch = 0; this.roll = 0; this.engineOn = true;
    this.turretYaw = 0; this.barrelPitch = 0;
    this.cooldown = 0; this.ammo = def.weapon ? def.weapon.ammo : 0;
    this.controlled = false; this.ai = !!spec.ai; this.destroyed = false;
    this.occupants = []; this.passengers = [];
    this.lastDamage = 0; this.smokeT = 0; this.fireT = 0; this.aiScan = 0;
    this.aiTarget = null; this.aiEnemy = null;
    this.gearDown = true; this.rotorAngle = 0; this.rotorSpeed = 0;
    this.flares = (type === 'jet' || type === 'heli') ? 4 : 0;
    this.flareCd = 0;
    this.wheelSpin = 0; this.trackOffset = 0;
    this.transport = spec.transport || null;
    this.landedForDrop = false;
    this.y = 0;
    this.state = 'idle';
    this.warp = 0;
    this.isPlayerVehicle = false;
    this.tracerColor = team === 'blue' ? 0x8fd0ff : 0xff9a7a;
    this.targetPoint = spec.targetPoint || null;
    this.patrol = 0;
    this.marker = null;
    this.wheelMeshes = def.wheels || [];

    const baseY = this.groundY(spec.x || 0, spec.z || 0);
    if (type === 'jet') this.y = baseY + 1.45;
    else if (type === 'heli') this.y = baseY + 1.4;
    else if (type === 'boat') this.y = 0;
    else this.y = baseY;
    this.pos.y = this.y;
    this.group.position.y = this.y;
    this.group.rotation.order = 'YXZ';
    game.scene.add(this.group);
    if (spec.hidden) this.group.visible = false;
  }

  groundY(x, z) { return this.game.world.groundAt(x, z); }

  addMarker(texture) {
    if (!texture) return;
    const mat = new THREE.SpriteMaterial({ map: texture, color: this.team === 'blue' ? 0x6fc0ff : 0xff7a63, transparent: true, opacity: .75, depthWrite: false });
    const sp = new THREE.Sprite(mat); sp.scale.set(1.6, 1.6, 1); sp.position.y = this.markerY + 1.2;
    this.group.add(sp); this.marker = sp;
  }

  get forward() { return _v.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); }

  update(dt, cameraYaw = 0, cameraPitch = 0) {
    this.flareCd = Math.max(0, this.flareCd - dt);
    if (this.destroyed) { this.updateWreck(dt); return; }
    this.cooldown -= dt;
    const ctrl = this.controlled ? this.game.input : null;
    const t = this.type;

    if (t === 'jet') this.updateJet(dt, ctrl);
    else if (t === 'heli') this.updateHeli(dt, ctrl);
    else if (t === 'boat') this.updateBoat(dt, ctrl);
    else this.updateGround(dt, ctrl);

    // turret aim
    if (this.def.turret) {
      let desiredYaw = this.turretYaw, desiredPitch = 0;
      if (this.controlled) {
        desiredYaw = cameraYaw - this.yaw;
        desiredPitch = cameraPitch;
      } else if (this.aiEnemy && this.aiEnemy.pos) {
        const tx = this.aiEnemy.pos.x - this.pos.x, tz = this.aiEnemy.pos.z - this.pos.z;
        const ty = (this.aiEnemy.pos.y || this.y + 1) - (this.y + 2);
        desiredYaw = Math.atan2(-tx, -tz) - this.yaw;
        desiredPitch = Math.atan2(ty, Math.hypot(tx, tz));
        if (this.cooldown <= 0) this.fire();
      }
      let dy = ((desiredYaw - this.turretYaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      this.turretYaw += clamp(dy, -dt * 1.8, dt * 1.8);
      if (this.def.turret) this.def.turret.rotation.y = this.turretYaw;
      this.barrelPitch = lerp(this.barrelPitch, clamp(desiredPitch, -.18, .32), dt * 4);
      if (this.def.barrel) this.def.barrel.rotation.x = this.barrelPitch;
      if (this.controlled && this.game.input.fire && this.cooldown <= 0) this.fire();
      if (this.controlled && this.type === 'tank' && this.game.input.firePrimary && this.cooldown <= 0) this.fire();
    }

    // damage smoke / fire
    const frac = this.hp / this.maxHp;
    if (frac < .45) {
      this.smokeT -= dt;
      if (this.smokeT <= 0) { this.smokeT = frac < .2 ? .06 : .17; this.game.fx.smoke(this.getSmokePos(), frac < .2 ? .9 : .55, frac < .2 ? 2.2 : 1.4); }
    }
    if (frac < .22) {
      this.fireT -= dt;
      if (this.fireT <= 0) { this.fireT = .07; this.game.fx.fire(this.pos.clone().add(new THREE.Vector3(rand(-.8, .8), 2, rand(-.8, .8))), .8); }
    }
    if (this.marker) this.marker.visible = this.game.showMarkers && !this.controlled;
  }

  // -------------------------------------------------------- GROUND
  updateGround(dt, ctrl) {
    const isTank = this.type === 'tank';
    const max = this.def.speed;
    let throttle = 0, steer = 0, brake = false;
    if (ctrl) {
      throttle = ctrl.forward || 0;
      steer = ctrl.strafe || 0;
      brake = !!ctrl.brake;
      if (!ctrl.forward && !ctrl.back) throttle = 0;
      if (ctrl.back) throttle = -1;
    } else if (this.ai) {
      const r = this.aiDrive(dt);
      throttle = r.throttle; steer = r.steer;
    }
    const accel = this.def.accel * (isTank ? .55 : .8);
    if (throttle > 0) this.speed += accel * throttle * dt;
    else if (throttle < 0) this.speed -= accel * .7 * dt;
    else this.speed *= (1 - dt * (brake ? 2.2 : .55));
    if (brake) this.speed *= (1 - dt * 2.5);
    this.speed = clamp(this.speed, -this.def.reverse, max);
    // steering stronger at low speed, heavy tanks slower
    const turnRate = isTank ? .42 : .78;
    this.yaw += steer * turnRate * dt * clamp(Math.abs(this.speed) / 6, .18, 1) * (this.speed < 0 ? -1 : 1);
    const fwd = this.forward;
    const nx = this.pos.x + fwd.x * this.speed * dt;
    const nz = this.pos.z + fwd.z * this.speed * dt;
    const gh = this.groundY(nx, nz);
    const cur = this.groundY(this.pos.x, this.pos.z);
    // block water / cliffs
    if (gh < .35 && cur > .2 && this.type !== 'boat') {
      this.speed *= .4;
    } else if (gh - cur > 2.4) {
      this.speed *= .5;
    } else {
      this.pos.x = nx; this.pos.z = nz;
    }
    // collision
    const before = this.pos.clone();
    this.game.world.resolveCollision(this.pos, isTank ? 2.6 : 1.9);
    if (this.pos.distanceToSquared(before) > .01) this.speed *= .35;
    const gy = this.groundY(this.pos.x, this.pos.z);
    this.y = lerp(this.y, gy + (this.type === 'truck' ? .1 : .05), Math.min(1, dt * 12));
    this.pos.y = this.y;
    // suspension tilt
    const n = terrainNormal(this.pos.x, this.pos.z);
    const fwd2 = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const pitch = -Math.asin(clamp(n.dot(fwd2), -1, 1));
    const roll = Math.asin(clamp(n.dot(right), -1, 1));
    this.group.position.copy(this.pos);
    this.group.rotation.set(pitch, this.yaw, roll, 'YXZ');
    if (this.def.tracks) {
      this.trackOffset += this.speed * dt * .55;
      for (const tr of this.def.tracks) {
        tr.material.map.offset.y = this.trackOffset % 1;
      }
    }
    if (this.def.wheels) for (const w of this.def.wheels) w.rotation.x += this.speed * dt * 1.2;
    // AI fire
    if (this.ai && this.def.weapon && this.aiEnemy && this.cooldown <= 0) {
      const d = this.pos.distanceTo(this.aiEnemy.pos);
      if (d < 180) this.fire();
    }
  }

  // -------------------------------------------------------- JET
  updateJet(dt, ctrl) {
    const maxSpeed = this.def.maxSpeed || 110;
    const stall = this.def.stall || 34;
    let pitchIn = 0, rollIn = 0, throttle = 0, yawIn = 0;
    if (ctrl) {
      pitchIn = ctrl.pitch || 0; rollIn = ctrl.roll || 0;
      throttle = Math.max(ctrl.throttle || 0, ctrl.forward > 0 ? 1 : 0, this.onGround ? 0 : .3);
      yawIn = ctrl.yaw || 0;
      if (this.onGround) {
        throttle = ctrl.forward || 0;
        rollIn = 0; yawIn = ctrl.strafe || 0;
        if (this.speed > 42 && ctrl.forward > .5) { this.onGround = false; this.pitch = .16; this.vertVel = 4.5; }
      }
      if (ctrl.gearToggle) { this.gearDown = !this.gearDown; ctrl.gearToggle = false; if (this.def.gear) this.def.gear.visible = this.gearDown; }
    } else if (this.ai) {
      if (this.onGround) { throttle = 1; if (this.speed > 50) { this.onGround = false; this.pitch = .14; this.vertVel = 3; } }
      else {
        const r = this.aiFly(dt);
        pitchIn = r.pitch; rollIn = r.roll; throttle = r.throttle; yawIn = r.yaw;
      }
    }
    if (this.onGround) {
      this.speed += (throttle > 0 ? 22 : throttle < 0 ? -10 : 0) * dt;
      this.speed *= (1 - dt * .2);
      this.speed = clamp(this.speed, 0, maxSpeed);
      this.yaw += yawIn * dt * .6 * clamp(this.speed / 20, 0, 1);
      // roll along runway
      this.pos.x += -Math.sin(this.yaw) * this.speed * dt;
      this.pos.z += -Math.cos(this.yaw) * this.speed * dt;
      const gy = this.groundY(this.pos.x, this.pos.z);
      if (gy < .3) { this.pos.x -= -Math.sin(this.yaw) * this.speed * dt; this.pos.z -= -Math.cos(this.yaw) * this.speed * dt; this.speed = 0; }
      this.y = gy + 1.45;
      this.pos.y = this.y;
      this.group.position.copy(this.pos);
      this.group.rotation.set(0, this.yaw, 0, 'YXZ');
      this.vertVel = 0;
    } else {
      // aerodynamics (arcade lift/drag)
      const speedFactor = clamp(this.speed / 60, 0, 1.2);
      this.speed += (throttle > 0 ? this.def.accel : throttle < 0 ? -this.def.accel * .8 : 0) * dt;
      this.speed *= (1 - dt * .08);
      this.speed = clamp(this.speed, 12, maxSpeed);
      const authority = clamp(this.speed / stall, .18, 1.3);
      if (this.ai && !this.controlled) {
        // AI inputs are desired attitude, not rates — prevents runaway dives
        this.roll = lerp(this.roll, clamp(rollIn, -1.1, 1.1), dt * 2.4);
        this.pitch = lerp(this.pitch, clamp(pitchIn, -.45, .55), dt * 2.2);
      } else {
        this.roll += rollIn * dt * 1.7 * authority;
        this.roll = clamp(this.roll, -1.55, 1.55);
        if (!ctrl && !this.ai) this.roll *= (1 - dt * .5);
        this.pitch += pitchIn * dt * 1.15 * authority;
        this.pitch = clamp(this.pitch, -1.25, 1.25);
      }
      // banking turns
      const bankTurn = -Math.sin(this.roll) * 1.15 * authority;
      this.yaw += (bankTurn + yawIn * .55) * dt;
      // stall
      const stalling = this.speed < stall;
      if (stalling) {
        this.pitch -= dt * .55 * (1 - this.speed / stall);
        this.vertVel -= dt * 11 * (1 - this.speed / stall);
      }
      const fwd = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ'));
      this.pos.x += fwd.x * this.speed * dt;
      this.pos.z += fwd.z * this.speed * dt;
      this.pos.y += (fwd.y * this.speed + this.vertVel) * dt;
      this.vertVel = lerp(this.vertVel, 0, dt * (stalling ? .4 : 1.4));
      this.roll = lerp(this.roll, clamp(this.roll, -.6, .6), dt * .25);
      this.group.position.copy(this.pos);
      this.group.rotation.set(this.pitch, this.yaw, this.roll, 'YXZ');
      // water / ground impact
      const gy = this.groundY(this.pos.x, this.pos.z);
      if (this.pos.y < gy + 1.0) {
        if (this.vertVel < -8 || this.speed > 70 || this.hp < this.maxHp * .3) this.crash();
        else { this.onGround = true; this.y = gy + 1.45; this.pos.y = this.y; this.pitch = 0; this.roll = 0; this.speed *= .6; }
      }
      if (this.pos.y < .35 && gy < .2) { this.crash(); }
      if (this.pos.y > 600) this.pos.y = 600;
    }
    if (this.def.rotor) { }
    if (this.def.gear) this.def.gear.visible = this.gearDown;
    // exhaust / nav
    if (this.def.navL) this.def.navL.material.color.setHex(Math.sin(this.game.time * 3) > 0 ? 0xff3322 : 0x551110);
    if (this.ai && this.def.weapon && this.cooldown <= 0 && this.aiEnemy) {
      const to = _v2.copy(this.aiEnemy.pos).sub(this.pos).normalize();
      const fwd = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ'));
      if (to.dot(fwd) > .93) this.fire();
    }
    if (ctrl && ctrl.fire && this.cooldown <= 0) this.fire();
  }

  updateHeli(dt, ctrl) {
    const rotorTarget = 1;
    this.rotorSpeed = lerp(this.rotorSpeed, rotorTarget, dt * 1.4);
    this.rotorAngle += this.rotorSpeed * dt * 34;
    if (this.def.rotor) this.def.rotor.rotation.y = this.rotorAngle;
    if (this.def.tailRotor) this.def.tailRotor.rotation.x += this.rotorSpeed * dt * 48;
    let lift = 0, pitchIn = 0, rollIn = 0, yawIn = 0, fwdIn = 0;
    if (ctrl) {
      lift = (ctrl.up ? 1 : 0) - (ctrl.down ? 1 : 0);
      pitchIn = ctrl.pitch || 0; rollIn = ctrl.roll || 0; yawIn = ctrl.strafe || 0;
      fwdIn = (ctrl.forward || 0) - (ctrl.back || 0);
    } else if (this.ai) {
      const r = this.aiFly(dt, true);
      lift = r.lift; pitchIn = r.pitch; rollIn = r.roll; yawIn = r.yaw; fwdIn = r.forward;
    }
    if (this.onGround) {
      if (lift > .05) { this.vertVel += lift * 9 * dt; this.onGround = false; }
      else { this.vertVel = 0; }
    }
    if (!this.onGround) {
      this.vertVel += lift * 8 * dt;
      this.vertVel -= 2.0 * dt; // slight gravity, rotor lift handles hover
      this.vertVel *= (1 - dt * 1.3);
      if (this.controlled && !ctrl.up && !ctrl.down) this.vertVel = lerp(this.vertVel, 0, dt * 2.2);
      this.pitch = lerp(this.pitch, pitchIn * .42, dt * 2.4);
      this.roll = lerp(this.roll, rollIn * .35, dt * 2.4);
      this.yaw += yawIn * dt * .9;
      this.speed = lerp(this.speed, fwdIn * 34 + Math.abs(pitchIn) * 12, dt * 1.4);
      const fwd = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(this.pitch, this.yaw, this.roll, 'YXZ'));
      this.pos.x += fwd.x * this.speed * dt;
      this.pos.z += fwd.z * this.speed * dt;
      this.pos.y += this.vertVel * dt;
      this.group.position.copy(this.pos);
      this.group.rotation.set(this.pitch, this.yaw, this.roll, 'YXZ');
      const gy = this.groundY(this.pos.x, this.pos.z);
      if (this.pos.y < gy + 1.4) {
        if (this.vertVel < -9 || this.hp < this.maxHp * .25) this.crash();
        else { this.pos.y = gy + 1.4; this.vertVel = 0; this.onGround = true; this.pitch = 0; this.roll = 0; this.speed = 0; }
      }
      if (this.pos.y < .3) { this.crash(); }
    } else {
      const gy = this.groundY(this.pos.x, this.pos.z);
      this.pos.y = gy + 1.4;
      this.yaw += yawIn * dt * .4;
      this.group.position.copy(this.pos);
      this.group.rotation.set(0, this.yaw, 0, 'YXZ');
    }
    this.y = this.pos.y;
    if (this.def.beacon) this.def.beacon.visible = Math.sin(this.game.time * 4) > 0;
    if (this.ai && this.def.weapon && this.cooldown <= 0 && this.aiEnemy) this.fire();
    if (ctrl && ctrl.fire && this.cooldown <= 0) this.fire();
  }

  updateBoat(dt, ctrl) {
    let throttle = 0, steer = 0;
    if (ctrl) { throttle = (ctrl.forward || 0) - (ctrl.back || 0); steer = ctrl.strafe || 0; }
    else if (this.ai) { const r = this.aiBoat(dt); throttle = r.throttle; steer = r.steer; }
    if (throttle > 0) this.speed += this.def.accel * throttle * dt;
    else if (throttle < 0) this.speed -= this.def.accel * .8 * dt;
    else this.speed *= (1 - dt * .5);
    this.speed = clamp(this.speed, -8, this.def.speed);
    this.yaw += steer * dt * .55 * clamp(Math.abs(this.speed) / 8, .2, 1);
    const fwd = this.forward;
    const nx = this.pos.x + fwd.x * this.speed * dt, nz = this.pos.z + fwd.z * this.speed * dt;
    if (terrainHeight(nx, nz) < -.6) { this.pos.x = nx; this.pos.z = nz; }
    else { this.speed *= -.2; }
    const t = this.game.time;
    this.pos.y = Math.sin(t * 1.4 + this.pos.x * .01) * .35 + Math.sin(t * .8 + this.pos.z * .02) * .2;
    this.group.position.copy(this.pos);
    this.group.rotation.set(Math.sin(t * 1.1) * .025, this.yaw, Math.sin(t * 1.5) * .03, 'YXZ');
    if (this.ai && this.def.weapon && this.cooldown <= 0 && this.aiEnemy && this.pos.distanceTo(this.aiEnemy.pos) < 170) this.fire();
    if (ctrl && ctrl.fire && this.cooldown <= 0) this.fire();
  }

  // -------------------------------------------------------- AI
  aiDrive(dt) {
    const tgt = this.aiTarget;
    let throttle = 0, steer = 0;
    if (tgt) {
      const dx = tgt.x - this.pos.x, dz = tgt.z - this.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > 18) {
        const want = Math.atan2(-dx, -dz);
        let diff = ((want - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        steer = clamp(diff * 2.2, -1, 1);
        throttle = Math.abs(diff) > .9 ? .25 : 1;
        // water / obstacle probe
        const fx = this.pos.x - Math.sin(this.yaw) * 14, fz = this.pos.z - Math.cos(this.yaw) * 14;
        const gh = this.groundY(fx, fz);
        if (gh < .4) { throttle = -.5; steer = 1; }
      } else {
        throttle = 0; steer = .3;
      }
    }
    // stuck recovery
    if (Math.abs(this.speed) < .2) this.stuckT = (this.stuckT || 0) + dt; else this.stuckT = 0;
    if (this.stuckT > 3) { throttle = -1; steer = 1; this.stuckT = 0; }
    return { throttle, steer };
  }

  aiFly(dt, heli = false) {
    const target = this.aiTarget || this.aiEnemy?.pos;
    if (!target) return heli ? { lift: .15, pitch: 0, roll: 0, yaw: 0, forward: 0 } : { pitch: 0, roll: 0, throttle: .5, yaw: 0 };
    const dx = target.x - this.pos.x, dz = target.z - this.pos.z;
    const dist = Math.hypot(dx, dz);
    const want = Math.atan2(-dx, -dz);
    let diff = ((want - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    if (heli) {
      const targetAlt = 38 + (this.aiEnemy ? 0 : 8);
      const altErr = targetAlt - this.pos.y;
      let lift = clamp(altErr * .07, -.7, 1);
      const headingErr = clamp(diff, -.6, .6);
      const fwd = dist > 25 ? 1 : 0;
      if (this.transport && this.transport.length && dist < 30) { lift = clamp((this.groundY(this.pos.x, this.pos.z) + 1.5 - this.pos.y) * .1, -1, .4); }
      return { lift, pitch: fwd * .55 - altErr * .002, roll: 0, yaw: headingErr, forward: fwd };
    }
    // jets — keep a healthy altitude above the terrain and never dive into it
    const gy = this.groundY(this.pos.x, this.pos.z);
    const targetAlt = Math.max(gy + 70, 90 + Math.sin(this.game.time * .7 + this.warp) * 18);
    const altErr = targetAlt - this.pos.y;
    let pitch = clamp(altErr * .02, -.35, .45);
    let roll = clamp(diff * -.9, -1, 1);
    let yaw = 0;
    if (dist < 140) { roll = clamp(diff, -.8, .8); pitch = clamp(altErr * .015, -.2, .3); }
    if (this.aiEnemy) {
      const et = this.aiEnemy.pos;
      const ed = this.pos.distanceTo(et);
      // ground targets are only engaged from a safe altitude; otherwise keep flying the route
      if (ed < 350 && et.y > this.pos.y - 30) {
        const aimYaw = Math.atan2(-(et.x - this.pos.x), -(et.z - this.pos.z));
        diff = ((aimYaw - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        roll = clamp(diff * -1.2, -1, 1);
        pitch = clamp((et.y - this.pos.y) * .01, -.2, .35);
      }
    }
    const minAlt = gy + 40;
    if (this.pos.y < minAlt) pitch = Math.max(pitch, .3);
    else if (this.pos.y < minAlt + 20) pitch = Math.max(pitch, .12);
    return { pitch, roll, throttle: 1, yaw };
  }

  aiBoat(dt) {
    const tgt = this.aiTarget;
    if (!tgt) return { throttle: 0, steer: 0 };
    const dx = tgt.x - this.pos.x, dz = tgt.z - this.pos.z;
    const d = Math.hypot(dx, dz);
    const want = Math.atan2(-dx, -dz);
    let diff = ((want - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    // avoid beaching: probe ahead and steer toward the deeper side
    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    if (this.groundY(this.pos.x + fx * 24, this.pos.z + fz * 24) > -1.2) {
      const la = this.yaw + 1.1, ra = this.yaw - 1.1;
      const dl = this.groundY(this.pos.x - Math.sin(la) * 28, this.pos.z - Math.cos(la) * 28);
      const dr = this.groundY(this.pos.x - Math.sin(ra) * 28, this.pos.z - Math.cos(ra) * 28);
      return { throttle: .55, steer: dl > dr ? -1 : 1 };
    }
    return { throttle: d > 30 ? 1 : 0, steer: clamp(diff * 1.6, -1, 1) };
  }

  // -------------------------------------------------------- WEAPONS
  fire() {
    if (this.destroyed || !this.def.weapon) return;
    const w = this.def.weapon;
    if (this.cooldown > 0) return;
    if (this.ammo <= 0) { this.cooldown = 1; return; }
    this.cooldown = w.cooldown;
    if (w.cal !== 'cannon') this.ammo--;
    const origin = this.getMuzzleWorld();
    let dir;
    if (this.def.barrel) {
      this.def.barrel.updateMatrixWorld(true);
      dir = new THREE.Vector3(0, 0, -1).applyQuaternion(this.def.barrel.getWorldQuaternion(new THREE.Quaternion()));
    } else if (this.def.turret) {
      this.def.turret.updateMatrixWorld(true);
      dir = new THREE.Vector3(0, 0, -1).applyQuaternion(this.def.turret.getWorldQuaternion(new THREE.Quaternion()));
    } else {
      dir = new THREE.Vector3(0, 0, -1).applyQuaternion(this.group.getWorldQuaternion(new THREE.Quaternion()));
    }
    if (this.type === 'jet' || this.type === 'heli') dir.y += this.ai ? (this.aiEnemy ? .004 : -.01) : 0;
    const spread = w.cal === 'cannon' ? .002 : .013;
    dir.x += (Math.random() - .5) * spread; dir.y += (Math.random() - .5) * spread; dir.z += (Math.random() - .5) * spread;
    dir.normalize();
    this.game.hitscan(origin, dir, {
      dmg: w.dmg, team: this.team, range: w.cal === 'cannon' ? 900 : 700,
      tracer: w.cal !== 'cannon', color: this.tracerColor,
      splash: w.splash || 0, source: this, caliber: w.cal
    });
    this.game.fx.muzzle(origin, dir, w.cal === 'cannon' ? 2.2 : .9);
    if (w.cal === 'cannon') {
      this.game.shakeAt(this.pos, .4);
      if (this.def.muzzle) { }
      // recoil
      if (this.def.barrel) { this.barrelPitch -= .06; }
      this.game.audio.boom(this.pos, .35);
    } else {
      this.game.audio.gun(this.pos, .18);
    }
    if (this.ammo <= 0 && w.cal !== 'cannon') { this.ammo = w.ammo; }
  }

  getMuzzleWorld() {
    let muzzle = new THREE.Vector3(0, 1.4, -4);
    if (this.def.barrel) {
      this.def.barrel.updateMatrixWorld(true);
      muzzle.set(0, 0, -3.8); this.def.barrel.localToWorld(muzzle);
    } else if (this.def.turret) {
      this.def.turret.updateMatrixWorld(true);
      muzzle.set(0, .4, -1.4); this.def.turret.localToWorld(muzzle);
    } else {
      muzzle.set(0, 1.2, -2.5); this.group.localToWorld(muzzle);
    }
    return muzzle;
  }

  getSmokePos() {
    return this.pos.clone().add(new THREE.Vector3(rand(-1, 1), 2.2, rand(-1, 1)));
  }

  takeDamage(amount, source) {
    if (this.destroyed) return;
    this.hp -= amount;
    this.lastDamage = this.game.time;
    if (this.controlled) this.game.damageFlash(Math.min(.7, amount / 160));
    if (this.hp <= 0) this.destroy(source);
  }

  crash() {
    if (this.destroyed) return;
    this.hp = 0;
    this.game.explode(this.pos.clone(), 9, 140, this.team, this);
    this.destroy(null, true);
    if (this.controlled) this.game.playerVehicleCrash(this);
  }

  destroy(source, crashed = false) {
    if (this.destroyed) return;
    this.destroyed = true;
    this.speed = 0; this.vertVel = -3; this.engineOn = false;
    charWreck(this.group);
    this.group.rotation.z += rand(-.3, .3);
    if (this.marker) this.marker.visible = false;
    this.game.explode(this.pos.clone(), crashed ? 12 : 8, 120, this.team === 'blue' ? 'red' : 'blue', this, true);
    this.game.onVehicleDestroyed(this);
    if (this.controlled) {
      this.game.playerVehicleCrash(this);
    }
  }

  updateWreck(dt) {
    if (this.type === 'jet' || this.type === 'heli') {
      const gy = this.groundY(this.pos.x, this.pos.z);
      if (this.pos.y > gy + .7) {
        this.vertVel -= dt * 15;
        this.pos.y += this.vertVel * dt;
        this.pos.x += -Math.sin(this.yaw) * 4 * dt;
        this.pos.z += -Math.cos(this.yaw) * 4 * dt;
        this.group.rotation.z += dt * .4;
        if (this.pos.y < gy + .7) { this.pos.y = gy + .7; this.game.explode(this.pos.clone(), 8, 60, 'none', null, true); }
      }
      this.group.position.copy(this.pos);
      this.smokeT -= dt;
      if (this.smokeT <= 0) { this.smokeT = .18; this.game.fx.smoke(this.pos.clone().add(new THREE.Vector3(rand(-2, 2), 1.5, rand(-2, 2))), .8, 2.2); }
      if (this.fireT <= 0 && this.game.time - this.lastDamage < 12) { this.fireT = .12; this.game.fx.fire(this.pos.clone().add(new THREE.Vector3(rand(-1.5, 1.5), .8, rand(-1.5, 1.5))), .7); }
    } else {
      this.smokeT -= dt;
      if (this.smokeT <= 0) { this.smokeT = .3; this.game.fx.smoke(this.pos.clone().add(new THREE.Vector3(rand(-1, 1), 2, rand(-1, 1))), .6, 1.8); }
    }
  }

  // camera helper
  cameraLocal(mode = 'third') {
    if (mode === 'cockpit') return new THREE.Vector3(...(this.def.cockpit || [0, 2, 0]));
    const off = this.def.camOffset || [0, 4, 10];
    if (this.type === 'jet') return new THREE.Vector3(off[0], off[1], off[2] + 4);
    return new THREE.Vector3(off[0], off[1], off[2]);
  }

  getExitPosition() {
    const e = this.def.exit || [2, 1, 0];
    const p = new THREE.Vector3(e[0], 0, e[2]);
    p.applyAxisAngle(UP, this.yaw);
    return new THREE.Vector3(this.pos.x + p.x, 0, this.pos.z + p.z);
  }

  dispose() {
    this.game.scene.remove(this.group);
    this.group.traverse(o => { if (o.geometry) o.geometry.dispose(); });
  }
}

export function spawnVehicleForBase(game, base, type, team, spec) {
  const v = new Vehicle(game, type, team, { ...spec, ai: spec.ai });
  return v;
}
