import * as THREE from 'three';
import { clamp, lerp, terrainHeight, terrainNormal, rand, pick, SEA_LEVEL } from './util.js';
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
    const variant = type === 'jet' ? (spec.variant || (Math.random() < .4 ? 'attack' : 'fighter'))
      : type === 'boat' ? (spec.variant || (spec.landing ? 'landing' : 'patrol')) : 'default';
    const def = VEHICLE_BUILDERS[type](team, variant);
    this.def = def;
    this.group = def.group;
    const spawnY = Number.isFinite(spec.y) ? spec.y : null;
    this.group.position.set(spec.x || 0, spawnY ?? 0, spec.z || 0);
    this.yaw = spec.yaw || 0;
    this.group.rotation.y = this.yaw;
    this.pos = new THREE.Vector3(spec.x || 0, spawnY ?? 0, spec.z || 0);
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
    // Jet takeoff bookkeeping: rotate speed, runway heading and the climb-out
    // timer that keeps AI aircraft climbing straight ahead after liftoff.
    this.runwayYaw = this.yaw;
    this.rotateSpeed = def.rotateSpeed || 50;
    this.airborneT = 0;
    this.spool = 0;
    this.flares = (type === 'jet' || type === 'heli') ? 7 : 0;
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
    // --- damage / wreck state -------------------------------------------
    this.variant = def.variant || variant;
    this.amphibious = !!def.amphibious;
    this.isLanding = !!def.landing;
    this.swimming = false;
    this.parts = def.parts || {};
    this.detachables = (def.detachables || []).map(d => ({ ...d, detached: false }));
    this.maneuver = null; this.maneuverCd = rand(5, 12); this.specialEvade = type === 'jet' && variant !== 'bomber';
    this.wreckMode = null; this.wreckSpeed = 0; this.wreckVert = 0;
    this.wreckPitch = 0; this.wreckRoll = 0; this.wreckYaw = 0; this.wreckGrounded = false;
    this.wreckSpin = 0; this.detachT = 0; this.lastSkid = 0; this.wreckT = 0;
    this.missileCd = rand(4, 9); this.aiAirTarget = null; this.airScan = 0;
    this.rocketCd = rand(2, 5); this.rocketsLeft = def.rockets ? def.rockets.count : 0;
    this.atgmCd = rand(2, 6); this.atgmLeft = def.missiles ? def.missiles.count : 0; this.atgmSide = 0;
    this.bombCd = rand(3, 7); this.bombsLeft = def.bombs ? def.bombs.count : 0;
    this.cargo = []; this.cargoMax = def.cargoMax || 0; this.inTransport = null;
    this.boarding = false; this.ejectPending = false; this.beached = false;
    this.transportPhase = 'load'; this.transportT = 0; this.reverseT = 0;
    this.departDelay = spec.depart || 0;

    // Explicit deck height wins (carrier flight deck / well dock).  Otherwise
    // keep the legacy terrain probe so land and pier spawns are unchanged.
    const baseY = spawnY !== null ? spawnY : this.groundY(spec.x || 0, spec.z || 0);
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

  groundY(x, z) { return this.game.world.groundAt(x, z, this.pos.y); }

  addMarker(texture) {
    if (!texture) return;
    const mat = new THREE.SpriteMaterial({ map: texture, color: this.team === 'blue' ? 0x6fc0ff : 0xff7a63, transparent: true, opacity: .75, depthWrite: false });
    const sp = new THREE.Sprite(mat); sp.scale.set(1.6, 1.6, 1); sp.position.y = this.markerY + 1.2;
    this.group.add(sp); this.marker = sp;
  }

  get forward() { return _v.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); }

  update(dt, cameraYaw = 0, cameraPitch = 0) {
    this.flareCd = Math.max(0, this.flareCd - dt);
    this.missileCd = Math.max(0, (this.missileCd || 0) - dt);
    this.rocketCd = Math.max(0, (this.rocketCd || 0) - dt);
    this.bombCd = Math.max(0, (this.bombCd || 0) - dt);
    this.maneuverCd = Math.max(0, (this.maneuverCd || 0) - dt);
    // Loaded aboard a landing craft: the parent ship drives the transform.
    if (this.inTransport) { this.updateCargo(dt); return; }
    if (this.destroyed) { this.updateWreck(dt); return; }
    this.cooldown -= dt;
    const ctrl = this.controlled ? this.game.input : null;
    const t = this.type;

    if (t === 'jet') this.updateJet(dt, ctrl);
    else if (t === 'heli') this.updateHeli(dt, ctrl);
    else if (t === 'boat') this.updateBoat(dt, ctrl);
    else this.updateGround(dt, ctrl);

    // Anti-collision beacon common to every airframe.
    if (this.def.beacon) this.def.beacon.visible = Math.sin(this.game.time * 4.2 + this.warp) > 0;

    // turret aim
    if (this.def.turret) {
      let desiredYaw = this.turretYaw, desiredPitch = 0;
      let aimPoint = null;
      if (this.controlled) {
        desiredYaw = cameraYaw - this.yaw;
        desiredPitch = cameraPitch;
        const dir = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(cameraPitch, cameraYaw, 0, 'YXZ'));
        aimPoint = this.pos.clone().addScaledVector(dir, 460);
      } else {
        // Air targets take priority so helicopter door/chin guns engage
        // aircraft instead of staring at the sky.
        const aimTarget = (this.aiAirTarget && !this.aiAirTarget.destroyed)
          ? this.aiAirTarget
          : (this.aiEnemy && !this.aiEnemy.dead ? this.aiEnemy : null);
        if (aimTarget && aimTarget.pos) {
          const lead = (this.type === 'heli' || this.type === 'jet') ? this.leadPoint(aimTarget) : aimTarget.pos;
          const tx = lead.x - this.pos.x, tz = lead.z - this.pos.z;
          const ty = (lead.y || this.y + 1) - (this.y + 1.8);
          desiredYaw = Math.atan2(-tx, -tz) - this.yaw;
          desiredPitch = Math.atan2(ty, Math.max(1, Math.hypot(tx, tz)));
          aimPoint = lead;
          const d = this.pos.distanceTo(aimTarget.pos);
          const range = this.type === 'heli' ? 640 : 240;
          const dyAim = ((desiredYaw - this.turretYaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
          if (this.cooldown <= 0 && d < range && Math.abs(dyAim) < .45) this.fire(aimPoint);
        }
      }
      let dy = ((desiredYaw - this.turretYaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      this.turretYaw += clamp(dy, -dt * 1.8, dt * 1.8);
      if (this.def.turret) this.def.turret.rotation.y = this.turretYaw;
      const pitchLimit = this.type === 'heli' ? [-.75, .95] : [-.18, .32];
      this.barrelPitch = lerp(this.barrelPitch, clamp(desiredPitch, pitchLimit[0], pitchLimit[1]), dt * 5);
      if (this.def.barrel) this.def.barrel.rotation.x = this.barrelPitch;
      if (this.controlled && this.game.input.fire && this.cooldown <= 0) this.fire(aimPoint);
      if (this.controlled && this.type === 'tank' && this.game.input.firePrimary && this.cooldown <= 0) this.fire(aimPoint);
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
    // Amphibious hulls are governed by their water speed (6 km/h for the BTR)
    // as soon as they are afloat.
    const waterMax = this.amphibious ? (this.def.waterSpeed || 1.7) : max;
    if (this.swimming && this.amphibious) this.speed = clamp(this.speed, -waterMax, waterMax);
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
    // Slope resistance: climbing costs speed, descending adds a little. Heavy
    // armour is less affected than wheeled vehicles.
    const stepDist = Math.max(.8, Math.hypot(nx - this.pos.x, nz - this.pos.z));
    const grade = clamp((gh - cur) / stepDist, -1.1, 1.1);
    this.speed -= grade * (isTank ? 5.2 : 8.8) * dt;
    this.speed = clamp(this.speed, -this.def.reverse, max);
    const enterWater = gh < SEA_LEVEL + .35 && cur > SEA_LEVEL + .2;
    // Amphibious APCs/BTRs keep going into the sea; other vehicles stop at
    // the shoreline. Cliffs still block everything that cannot climb them.
    if (enterWater && !this.amphibious) {
      this.speed *= .4;
    } else if (gh - cur > 2.4) {
      this.speed *= .5;
    } else {
      this.pos.x = nx; this.pos.z = nz;
    }
    // collision
    const before = this.pos.clone();
    this.game.world.resolveCollision(this.pos, isTank ? 2.6 : 1.9, this.pos.y);
    if (this.pos.distanceToSquared(before) > .01) this.speed *= .35;
    const gy = this.groundY(this.pos.x, this.pos.z);
    const afloat = this.amphibious && gy < SEA_LEVEL - .3;
    this.swimming = afloat;
    if (afloat) {
      // Planing hull / amphibious BTR: stay on the surface, lose some speed
      // and rock gently with the swell. Water speed is hard-capped so the BTR
      // genuinely swims at ~6 km/h instead of driving across the sea.
      this.speed = clamp(this.speed, -waterMax, waterMax);
      this.speed *= (1 - dt * .5);
      if (this.speed > waterMax * .9) this.speed = waterMax;
      const t = this.game.time;
      const targetY = SEA_LEVEL + .42 + Math.sin(t * 1.5 + this.pos.x * .03) * .16
        + Math.sin(t * .9 + this.pos.z * .025) * .1;
      this.y = lerp(this.y, targetY, Math.min(1, dt * 4));
      this.pos.y = this.y;
      this.group.position.copy(this.pos);
      const wobblePitch = Math.sin(t * 1.2 + this.pos.z * .02) * .035;
      const wobbleRoll = Math.sin(t * 1.7 + this.pos.x * .02) * .05;
      this.group.rotation.set(wobblePitch, this.yaw, wobbleRoll, 'YXZ');
      // Bow wave / spray so the BTR visibly swims rather than gliding.
      if (t - (this.lastWake || 0) > .16) {
        this.lastWake = t;
        const f = this.forward;
        this.game.fx?.dust?.(new THREE.Vector3(this.pos.x + f.x * 2.4, SEA_LEVEL + .18, this.pos.z + f.z * 2.4), .45, 0xd6ecea);
        this.game.fx?.dust?.(new THREE.Vector3(this.pos.x - f.x * 2.0, SEA_LEVEL + .1, this.pos.z - f.z * 2.0), .35, 0xcfe4e3);
      }
      if (this.def.wheels) for (const w of this.def.wheels) w.rotation.x += this.speed * dt * .7;
      if (this.ai && this.def.weapon && this.aiEnemy && this.cooldown <= 0 &&
        this.pos.distanceTo(this.aiEnemy.pos) < 180) this.fire();
      return;
    }
    this.y = lerp(this.y, gy + (this.type === 'truck' ? .1 : .05), Math.min(1, dt * 12));
    this.pos.y = this.y;
    // suspension tilt: smooth toward the terrain normal so the hull hugs the
    // slope without snapping between polygons.
    const n = terrainNormal(this.pos.x, this.pos.z);
    const fwd2 = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const pitchTarget = clamp(-Math.asin(clamp(n.dot(fwd2), -1, 1)), -.55, .55);
    const rollTarget = clamp(Math.asin(clamp(n.dot(right), -1, 1)), -.5, .5);
    this.groundPitch = lerp(this.groundPitch ?? pitchTarget, pitchTarget, Math.min(1, dt * 9));
    this.groundRoll = lerp(this.groundRoll ?? rollTarget, rollTarget, Math.min(1, dt * 9));
    this.group.position.copy(this.pos);
    this.group.rotation.set(this.groundPitch, this.yaw, this.groundRoll, 'YXZ');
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
    const aiAir = this.aiAirTarget && !this.aiAirTarget.destroyed ? this.aiAirTarget : null;
    let pitchIn = 0, rollIn = 0, throttle = 0, yawIn = 0;
    let maneuverActive = false;

    // Air-combat manoeuvre (blue-team "cobra" / post-stall break).
    if (this.maneuver) {
      const m = this.maneuver;
      m.t -= dt;
      maneuverActive = true;
      if (m.type === 'cobra') {
        this.pitch = lerp(this.pitch, 1.12, dt * 3.3);
        this.roll = lerp(this.roll, -.6, dt * 2.0);
        this.speed = Math.max(16, this.speed * (1 - dt * .68));
        throttle = 0;
      } else if (m.type === 'break') {
        // Hard defensive break: bank and dive away from the attacker, then
        // level out. Used by both teams when a missile or bandit closes in.
        const dir = m.dir || 1;
        this.pitch = lerp(this.pitch, -.3 + Math.sin(m.t * 5) * .08, dt * 2.6);
        this.roll = lerp(this.roll, dir * 1.25, dt * 3.4);
        this.speed = Math.min(maxSpeed, this.speed + 18 * dt);
        throttle = 1;
      } else {
        this.pitch = lerp(this.pitch, -.16, dt * 2.7);
        this.roll = lerp(this.roll, 0, dt * 2.5);
        this.speed = Math.min(maxSpeed, this.speed + 30 * dt);
        throttle = 1;
      }
      if (m.t <= 0) {
        if (m.type === 'recover') { this.maneuver = null; this.maneuverCd = rand(9, 15); }
        else { this.maneuver = { type: 'recover', t: .9 }; this.speed = Math.max(this.speed, 30); }
      }
    }

    // Defensive reaction: a missile in the air or a bandit closing on our six
    // forces an out-of-cycle break.
    if (this.ai && !this.maneuver) {
      let threat = false;
      if (this.game.aa) {
        for (const mm of this.game.aa.missiles) {
          if (mm.team === this.team) continue;
          if (mm.pos.distanceToSquared(this.pos) < 520 * 520) { threat = true; break; }
        }
      }
      if (!threat && aiAir) {
        const ed = this.pos.distanceTo(aiAir.pos);
        if (ed < 300) {
          const ef = _v.set(-Math.sin(aiAir.yaw), 0, -Math.cos(aiAir.yaw));
          const toUs = _v2.set(this.pos.x - aiAir.pos.x, 0, this.pos.z - aiAir.pos.z).normalize();
          if (ef.dot(toUs) > .5) threat = true;
        }
      }
      if (threat && Math.random() < dt * 4.5) {
        this.maneuver = { type: 'break', t: rand(1.1, 1.8), dir: Math.random() < .5 ? -1 : 1 };
        this.maneuverCd = rand(7, 12);
      }
    }

    if (ctrl) {
      pitchIn = ctrl.pitch || 0; rollIn = ctrl.roll || 0;
      throttle = Math.max(ctrl.throttle || 0, ctrl.forward > 0 ? 1 : 0, this.onGround ? 0 : .3);
      yawIn = ctrl.yaw || 0;
      if (this.onGround) {
        throttle = ctrl.forward || 0;
        rollIn = 0;
        // Nose-wheel steering only at taxi speed; above that the jet tracks
        // its runway heading so a takeoff roll never veers off the deck.
        yawIn = this.speed < 12 ? (ctrl.strafe || 0) * .5 : 0;
        if (this.speed > this.rotateSpeed && ctrl.forward > .5) {
          this.onGround = false; this.pitch = .17; this.vertVel = 4.8; this.airborneT = 0;
        }
      }
      if (ctrl.gearToggle) { this.gearDown = !this.gearDown; ctrl.gearToggle = false; if (this.def.gear) this.def.gear.visible = this.gearDown; }
    } else if (this.ai) {
      // Turbine spool-up before the brakes release (about 1.6 s).
      this.spool = Math.min(1, (this.spool || 0) + dt * .62);
      if (this.onGround) {
        throttle = this.spool > .85 ? 1 : 0;
        yawIn = 0; // hold the runway centreline
        if (this.speed > this.rotateSpeed) {
          this.onGround = false; this.pitch = .16; this.vertVel = 4.4; this.airborneT = 0;
        }
      } else if (!maneuverActive) {
        // Climb-out: hold a shallow, steady climb straight ahead for the first
        // few seconds before the attack AI is allowed to bank toward a target.
        if (this.airborneT < 6.5) {
          pitchIn = clamp(.19 - this.airborneT * .014, .07, .19);
          rollIn = 0; throttle = 1; yawIn = 0;
        } else {
          const r = this.aiFly(dt);
          pitchIn = r.pitch; rollIn = r.roll; throttle = r.throttle; yawIn = r.yaw;
        }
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
      this.airborneT = (this.airborneT || 0) + dt;
      // Positive rate + altitude cleans the gear up automatically; the player
      // can still toggle it manually before that point.
      if (this.gearDown && this.airborneT > 2.2 &&
        this.pos.y - this.groundY(this.pos.x, this.pos.z) > 22) {
        this.gearDown = false;
        if (this.def.gear) this.def.gear.visible = false;
      }
      this.speed += (throttle > 0 ? this.def.accel : throttle < 0 ? -this.def.accel * .8 : 0) * dt;
      this.speed *= (1 - dt * .08);
      const speedFloor = maneuverActive ? 10 : 12;
      this.speed = clamp(this.speed, speedFloor, maxSpeed);
      const authority = clamp(this.speed / stall, .18, 1.3);
      if (maneuverActive) {
        // attitude already driven by the manoeuvre block
      } else if (this.ai && !this.controlled) {
        // AI inputs are desired attitude, not rates — prevents runaway dives
        this.roll = lerp(this.roll, clamp(rollIn, -1.2, 1.2), dt * 2.7);
        this.pitch = lerp(this.pitch, clamp(pitchIn, -.85, .9), dt * 2.5);
      } else {
        this.roll += rollIn * dt * 1.7 * authority;
        this.roll = clamp(this.roll, -1.55, 1.55);
        if (!ctrl && !this.ai) this.roll *= (1 - dt * .5);
        this.pitch += pitchIn * dt * 1.15 * authority;
        this.pitch = clamp(this.pitch, -1.25, 1.25);
      }
      // Last-ditch terrain guard: force the nose up if the jet is skimming a
      // ridge, regardless of what the attack AI asked for.
      if (this.ai && !maneuverActive && !this.controlled) {
        const heat = Math.max(this.groundY(this.pos.x, this.pos.z),
          this.groundY(this.pos.x - Math.sin(this.yaw) * 90, this.pos.z - Math.cos(this.yaw) * 90));
        const agl = this.pos.y - heat;
        if (agl < 70) this.pitch = Math.max(this.pitch, .16 + (70 - agl) * .006);
        if (agl < 35) this.pitch = Math.max(this.pitch, .45);
      }
      // banking turns
      const bankTurn = -Math.sin(this.roll) * 1.15 * authority;
      this.yaw += (bankTurn + yawIn * .55) * dt;
      // stall
      const stalling = this.speed < stall;
      if (stalling && !maneuverActive) {
        this.pitch -= dt * .55 * (1 - this.speed / stall);
        this.vertVel -= dt * 11 * (1 - this.speed / stall);
      }
      const fwd = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ'));
      this.pos.x += fwd.x * this.speed * dt;
      this.pos.z += fwd.z * this.speed * dt;
      this.pos.y += (fwd.y * this.speed + this.vertVel) * dt;
      this.vertVel = lerp(this.vertVel, 0, dt * (stalling ? .4 : 1.4));
      if (!maneuverActive) this.roll = lerp(this.roll, clamp(this.roll, -.6, .6), dt * .25);
      this.group.position.copy(this.pos);
      this.group.rotation.set(this.pitch, this.yaw, this.roll, 'YXZ');
      // realistic terrain impact: gentle touchdown is survivable, a steep
      // high-speed impact tears the airframe apart
      const gy = this.groundY(this.pos.x, this.pos.z);
      if (this.pos.y < gy + 1.0) {
        const descent = Math.max(0, -(fwd.y * this.speed + this.vertVel));
        if (descent > 24 || this.speed > 82 || this.hp < this.maxHp * .22) this.crash();
        else {
          this.onGround = true; this.y = gy + 1.45; this.pos.y = this.y;
          this.pitch = 0; this.roll = 0; this.speed *= .62; this.vertVel = 0;
        }
      }
      if (this.pos.y < .35 && gy < .2) this.crash();
      if (this.pos.y > 600) this.pos.y = 600;
    }
    if (this.def.gear) this.def.gear.visible = this.gearDown;
    // Visible afterburner plume in flight (also makes airborne jets easy to
    // spot from the carrier).
    if (this.def.afterburnerMat) {
      const burn = !this.onGround && (this.ai || (this.controlled && throttle > .55)) ? 1 : 0;
      this.def.afterburnerMat.opacity = lerp(this.def.afterburnerMat.opacity, burn ? .72 : 0, Math.min(1, dt * 6));
      if (this.def.afterburner) this.def.afterburner.visible = this.def.afterburnerMat.opacity > .02;
    }
    // exhaust / nav
    if (this.def.navL) this.def.navL.material.color.setHex(Math.sin(this.game.time * 3) > 0 ? 0xff3322 : 0x551110);

    // Gun / missile employment against air and ground targets.
    if (this.ai && this.def.weapon && this.cooldown <= 0) {
      const target = aiAir || this.aiEnemy;
      if (target) {
        const lead = this.leadPoint(target);
        const to = _v2.copy(lead).sub(this.pos).normalize();
        const fwd = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ'));
        const dist = this.pos.distanceTo(target.pos);
        if (to.dot(fwd) > (aiAir ? .955 : .985) && dist < 950) this.fire(aiAir ? lead : null);
      }
    }
    // Air-to-air missiles. Long cooldown so dogfights stay gun-heavy.
    if (this.ai && aiAir && this.missileCd <= 0 && this.game.aa) {
      const d = this.pos.distanceTo(aiAir.pos);
      const to = _v2.copy(aiAir.pos).sub(this.pos).normalize();
      const fwd = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ'));
      if (d > 90 && d < 950 && to.dot(fwd) > .6) {
        this.game.aa.launch(this.getMuzzleWorld(), aiAir, this.team, this, false);
        this.missileCd = rand(10, 17);
      }
    }
    if (ctrl && ctrl.fire && this.cooldown <= 0) this.fire();
    // Bomber ordnance: AI carpet attack and player secondary release.
    if (this.def.bombs && this.bombCd <= 0) {
      const drop = (tp) => {
        this.game.aa?.launchRocket?.(this.pos.clone().add(new THREE.Vector3(0, -1.6, 0)), tp, this.team, this,
          { dmg: this.def.bombs.dmg, splash: this.def.bombs.splash, speed: 62, arc: 0 });
        this.bombCd = this.def.bombs.cooldown;
        this.game.audio?.boom?.(this.pos, .4);
      };
      if (this.ai && !aiAir && this.aiEnemy && !this.aiEnemy.dead) {
        const d = this.pos.distanceTo(this.aiEnemy.pos);
        if (d < 340 && this.pos.y > this.aiEnemy.pos.y + 24) drop(this.aiEnemy.pos.clone());
      }
      if (ctrl && ctrl.fireSecondary) {
        const dir = this.game.camera.getWorldDirection(new THREE.Vector3());
        drop(this.pos.clone().addScaledVector(dir, 420));
      }
    }
  }

  // Predictive aim point for a moving air/ground target.
  leadPoint(target) {
    const p = target.pos.clone();
    if (target.type === 'jet' || target.type === 'heli') {
      const tf = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(target.pitch || 0, target.yaw || 0, 0, 'YXZ'));
      const d = this.pos.distanceTo(p);
      const lead = d / Math.max(40, this.speed || 80);
      p.addScaledVector(tf, (target.speed || 0) * lead);
    }
    return p;
  }

  updateHeli(dt, ctrl) {
    const aiAir = this.aiAirTarget && !this.aiAirTarget.destroyed ? this.aiAirTarget : null;
    const powered = !!this.controlled || !!this.ai;
    // Real turbine spool-up: rotors take a few seconds to reach flight RPM.
    // Collective input below the flight band only produces noise and a slow
    // rotor turn, so a parked helicopter visibly winds up before lifting.
    const rotorTarget = powered ? 1 : 0;
    const spoolRate = powered ? (this.onGround ? .5 : 1.1) : .35;
    this.rotorSpeed = lerp(this.rotorSpeed, rotorTarget, Math.min(1, dt * spoolRate));
    this.rotorAngle += this.rotorSpeed * dt * 34;
    if (this.def.rotor) this.def.rotor.rotation.y = this.rotorAngle;
    if (this.def.tailRotor) this.def.tailRotor.rotation[this.def.tailAxis || 'x'] += this.rotorSpeed * dt * 48;
    if (this.def.rotorDisc) this.def.rotorDisc.material.opacity = this.rotorSpeed * .14;
    if (this.def.tailDisc) this.def.tailDisc.material.opacity = this.rotorSpeed * .11;
    // 0 below 55% RPM, then ramps to full authority near 100%.
    const liftAuthority = clamp((this.rotorSpeed - .55) / .45, 0, 1);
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
      const gy0 = this.groundY(this.pos.x, this.pos.z);
      this.pos.y = gy0 + 1.4;
      this.vertVel = 0;
      // The collective bites only once the rotor is nearly at flight RPM.
      if (lift > .05 && liftAuthority > .25) {
        this.vertVel = 1.1 * liftAuthority;
        this.onGround = false;
        this.takeoffT = 0;
      } else {
        // Wind up on the spot; a little yaw authority lets the pilot line up.
        this.yaw += yawIn * dt * .4;
        this.group.position.copy(this.pos);
        this.group.rotation.set(0, this.yaw, 0, 'YXZ');
      }
    }
    if (!this.onGround) {
      // Staged departure timer: rotor RPM -> vertical lift -> transition ->
      // sustained climb.  AIs use this to hold a real climb-out, and it is
      // also useful for HUD/telemetry.
      this.takeoffT = (this.takeoffT || 0) + dt;
      // Rotor thrust vs. gravity, plus translational lift as airspeed builds.
      const thrust = lift * 11.5 * liftAuthority;
      const gravity = 2.5;
      this.vertVel += (thrust - gravity) * dt;
      // Ground effect cushions the last few metres of a landing.
      const agl = this.pos.y - this.groundY(this.pos.x, this.pos.z);
      if (agl < 7) this.vertVel += .8 * dt;
      this.vertVel = clamp(this.vertVel, -9, 7);
      this.vertVel *= (1 - dt * 1.3);
      if (this.controlled && !ctrl.up && !ctrl.down) {
        // Collective trim: releasing the lever holds a stable hover instead of
        // letting gravity bleed the helicopter down into the ground.
        this.vertVel += gravity * dt;
        this.vertVel = lerp(this.vertVel, 0, dt * 2.6);
      }
      // Helicopters nose down in forward flight and lean back only when
      // explicitly reversing.  Separate the input-based trim from collective
      // pitch: this makes a fast helicopter visibly tilt forward even in AI
      // flight, where pitchIn is also used for target tracking.
      const forwardAmount = clamp(fwdIn, -1, 1);
      const forwardSpeed = clamp(Math.abs(this.speed) / 34, 0, 1);
      const forwardTilt = forwardAmount >= 0
        ? -forwardAmount * forwardSpeed * .38
        : forwardAmount * .12;
      const hoverTrim = clamp(pitchIn, -.55, .7) * liftAuthority;
      const desiredPitch = (forwardAmount !== 0 || forwardSpeed > .12)
        ? lerp(hoverTrim, forwardTilt, clamp(forwardSpeed * .75 + .25, 0, 1))
        : lerp(hoverTrim, 0, dt * 3.2);
      this.pitch = lerp(this.pitch, clamp(desiredPitch, -.55, .7), dt * 2.6);
      this.roll = lerp(this.roll, clamp(rollIn - yawIn * .22, -.62, .62) * liftAuthority, dt * 2.6);
      // Real helicopters yaw briskly to bring the nose onto a target, but
      // lose forward speed while doing it.
      this.yaw += yawIn * dt * 1.55;
      this.speed = lerp(this.speed, (fwdIn * 34 + Math.abs(pitchIn) * 14) * liftAuthority, dt * 1.4);
      const fwd = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(this.pitch, this.yaw, this.roll, 'YXZ'));
      this.pos.x += fwd.x * this.speed * dt;
      this.pos.z += fwd.z * this.speed * dt;
      this.pos.y += this.vertVel * dt;
      this.group.position.copy(this.pos);
      this.group.rotation.set(this.pitch, this.yaw, this.roll, 'YXZ');
      const gy = this.groundY(this.pos.x, this.pos.z);
      if (this.pos.y < gy + 1.4) {
        if (this.vertVel < -10 || this.hp < this.maxHp * .22) this.crash();
        else { this.pos.y = gy + 1.4; this.vertVel = 0; this.onGround = true; this.pitch = 0; this.roll = 0; this.speed = 0; }
      }
      if (this.pos.y < .3) this.crash();
    }
    this.y = this.pos.y;
    if (this.def.beacon) this.def.beacon.visible = Math.sin(this.game.time * 4) > 0;
    // Rocket pods: AI saturation attacks on ground targets, player secondary fire.
    if (this.def.rockets) {
      if (this.ai && this.rocketCd <= 0 && !aiAir && this.aiEnemy && !this.aiEnemy.dead) {
        const d = this.pos.distanceTo(this.aiEnemy.pos);
        if (d > 70 && d < 430) this.fireRockets(this.aiEnemy.pos, 2);
      }
      if (ctrl && ctrl.fireSecondary && this.rocketCd <= 0) {
        const dir = this.game.camera.getWorldDirection(new THREE.Vector3());
        const tp = this.pos.clone().addScaledVector(dir, 520);
        this.fireRockets(tp, 2);
      }
    }
    // Guided anti-tank missiles (Ataka / Hellfire).
    if (this.def.missiles) this.updateATGM(dt, ctrl, aiAir);
  }

  // Pick an enemy ground vehicle in front of the nose/camera.  ATGMs are far
  // too expensive to waste on infantry, so only hulls are considered.
  acquireATGMTarget(range, cone = .4) {
    const fwd = this.controlled
      ? this.game.camera.getWorldDirection(new THREE.Vector3())
      : this.forward;
    let best = null, bestScore = -Infinity;
    for (const v of this.game.vehicles || []) {
      if (v === this || v.destroyed || v.team === this.team) continue;
      if (v.type === 'jet' || v.type === 'heli') continue;
      const dx = v.pos.x - this.pos.x, dy = v.pos.y - this.pos.y, dz = v.pos.z - this.pos.z;
      const d = Math.hypot(dx, dy, dz);
      if (d < 55 || d > range) continue;
      const dot = (dx * fwd.x + dy * fwd.y + dz * fwd.z) / Math.max(1, d);
      if (dot < cone) continue;
      const score = dot * 2.2 - d / range * .8 + (v.type === 'tank' ? .35 : 0);
      if (score > bestScore) { bestScore = score; best = v; }
    }
    return best;
  }

  updateATGM(dt, ctrl, aiAir) {
    const m = this.def.missiles;
    this.atgmCd = Math.max(0, this.atgmCd - dt);
    if (this.atgmCd > 0 || this.atgmLeft <= 0) return;
    if (this.ai && !aiAir) {
      const tgt = this.acquireATGMTarget(m.range, .4);
      if (tgt) this.fireATGM(tgt);
    } else if (ctrl && ctrl.fireTertiary) {
      const tgt = this.acquireATGMTarget(m.range, .86);
      if (tgt) this.fireATGM(tgt);
      else {
        const dir = this.game.camera.getWorldDirection(new THREE.Vector3());
        const point = this.pos.clone().addScaledVector(dir, Math.min(680, m.range));
        this.fireATGM(null, point);
      }
    }
  }

  fireATGM(target, point = null) {
    if (!this.def.missiles || this.atgmLeft <= 0 || this.atgmCd > 0) return false;
    const m = this.def.missiles;
    const pts = this.def.atgmPoints || [[-2, .4, 0], [2, .4, 0]];
    const off = new THREE.Vector3(...pts[this.atgmSide++ % pts.length])
      .applyEuler(new THREE.Euler(0, this.yaw, 0));
    const origin = this.pos.clone().add(off);
    this.game.aa?.launchATGM?.(origin, target, this.team, this, {
      dmg: m.dmg, splash: m.splash, targetPos: point
    });
    this.atgmLeft--;
    this.atgmCd = m.cooldown;
    this.game.audio?.boom?.(origin, .3);
    this.game.fx?.muzzle?.(origin, this.forward, 1.05);
    if (this.controlled) this.game.hud?.notify?.(`${m.name} FIRED · ${this.atgmLeft} LEFT`);
    return true;
  }

  // Unguided 70 mm rocket salvo from the helicopter pods.
  fireRockets(targetPos, count = 2) {
    if (!this.def.rockets || this.destroyed) return;
    const r = this.def.rockets;
    const yawE = new THREE.Euler(0, this.yaw, 0);
    let origin = this.pos.clone();
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const off = new THREE.Vector3(side * 1.35, -.15, .2).applyEuler(yawE);
      origin = this.pos.clone().add(off);
      this.game.aa?.launchRocket?.(origin, targetPos, this.team, this, { dmg: r.dmg, splash: r.splash });
    }
    this.rocketCd = r.cooldown;
    this.game.audio?.boom?.(this.pos, .3);
    this.game.fx?.muzzle?.(origin, this.forward, 1.4);
  }

  updateBoat(dt, ctrl) {
    let throttle = 0, steer = 0;
    if (ctrl) { throttle = (ctrl.forward || 0) - (ctrl.back || 0); steer = ctrl.strafe || 0; }
    else if (this.ai) { const r = this.aiBoat(dt); throttle = r.throttle; steer = r.steer; }
    // If the hull has been shoved up onto dry land, steer for the nearest
    // deeper water instead of grinding against the same shoal forever.
    this.refloating = false;
    if (!ctrl && this.transportPhase !== 'load') {
      const hereH = terrainHeight(this.pos.x, this.pos.z);
      if (hereH > .9) {
        let bh = hereH, bx = 0, bz = 0;
        for (let i = 0; i < 16; i++) {
          const a = i / 16 * Math.PI * 2;
          const h = terrainHeight(this.pos.x + Math.cos(a) * 36, this.pos.z + Math.sin(a) * 36);
          if (h < bh) { bh = h; bx = Math.cos(a); bz = Math.sin(a); }
        }
        if (bx || bz) {
          const want = Math.atan2(-bx, -bz);
          let diff = ((want - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
          steer = clamp(diff * 1.5, -1, 1);
          throttle = .8;
          this.refloating = true;
        }
      }
    }
    if (throttle > 0) this.speed += this.def.accel * throttle * dt;
    else if (throttle < 0) this.speed -= this.def.accel * .8 * dt;
    else this.speed *= (1 - dt * .5);
    this.speed = clamp(this.speed, -8, this.def.speed);
    this.yaw += steer * dt * .55 * clamp(Math.abs(this.speed) / 8, .2, 1);
    this.reverseT = Math.max(0, (this.reverseT || 0) - dt);
    const fwd = this.forward;
    const shallowOk = this.isLanding ? 1.8 : -.6;
    if (this.reverseT > 0) {
      // Backing off a shoal: briefly override forward throttle so the hull
      // actually clears the sand instead of juddering against it forever.
      this.speed = -3.2;
      const bx = this.pos.x - fwd.x * 3.2 * dt, bz = this.pos.z - fwd.z * 3.2 * dt;
      if (terrainHeight(bx, bz) < shallowOk + .6) { this.pos.x = bx; this.pos.z = bz; }
    } else {
      const nx = this.pos.x + fwd.x * this.speed * dt, nz = this.pos.z + fwd.z * this.speed * dt;
      const ahead = terrainHeight(nx, nz);
      if (ahead < shallowOk ||
        (this.refloating && this.speed > 0 && ahead < terrainHeight(this.pos.x, this.pos.z) + .12)) {
        this.pos.x = nx; this.pos.z = nz;
      } else if (this.speed > .4) {
        // Aground under power: reverse for a moment before trying again.
        this.speed = 0;
        this.reverseT = 1.1;
      } else {
        this.speed = Math.max(this.speed, -3.2);
        const bx = this.pos.x + fwd.x * this.speed * dt, bz = this.pos.z + fwd.z * this.speed * dt;
        if (this.speed < 0 && terrainHeight(bx, bz) < shallowOk + .5) { this.pos.x = bx; this.pos.z = bz; }
      }
    }
    // A landing craft can run its bow up the beach and unload.
    this.beached = this.isLanding && this.transportPhase !== 'load' &&
      terrainHeight(this.pos.x, this.pos.z) > -1.4 && Math.abs(this.speed) < 9;
    if (this.beached) {
      this.speed *= (1 - dt * 3.4);
      // Slide the hull toward deeper water if it is truly stuck on the sand
      // (e.g. beached side-on by a wave). Without this a landing craft can
      // sit on the beach forever with troops aboard.
      if (this.isLanding && Math.abs(this.speed) < 1.2) {
        let bx = 0, bz = 0, bh = terrainHeight(this.pos.x, this.pos.z);
        for (let i = 0; i < 8; i++) {
          const a = i / 8 * Math.PI * 2;
          const h = terrainHeight(this.pos.x + Math.cos(a) * 16, this.pos.z + Math.sin(a) * 16);
          if (h < bh) { bh = h; bx = Math.cos(a); bz = Math.sin(a); }
        }
        if (bx || bz) {
          this.pos.x += bx * dt * 5;
          this.pos.z += bz * dt * 5;
          this.yaw = Math.atan2(-bx, -bz);
        }
      }
      const away = this.basePos ? Math.hypot(this.pos.x - this.basePos.x, this.pos.z - this.basePos.z) : 999;
      const canUnload = !this.isLanding || (this.transportPhase === 'assault' && away > 70);
      // A loaded assault craft that has reached a shallow/firm objective is
      // ashore even when the hull's exact height briefly oscillates at the
      // shore line.  This makes unload deterministic for the ferry lifecycle.
      if (canUnload && (this.cargo.length || this.passengers.length) &&
          (this.transportPhase !== 'assault' || away > 70)) this.unloadAtShore();
    }
    // Animate the bow ramp: down for beaching / loading, raised while the
    // craft is underway so it reads unmistakably as a landing craft.
    if (this.def.ramp) {
      const rampTarget = (this.beached || this.transportPhase === 'load' || this.transportPhase === 'return') ? 0 : .72;
      this.def.ramp.rotation.x = lerp(this.def.ramp.rotation.x || 0, rampTarget, Math.min(1, dt * 2.2));
    }
    // Realistic swell: long ocean rollers plus a faster chop, with the hull
    // leaning into turns. Landing craft ride heavier than patrol boats.
    const t = this.game.time;
    const heavy = this.isLanding ? 1.35 : 1;
    const swell = Math.sin(t * 1.15 + this.pos.x * .009 + this.pos.z * .006);
    const chop = Math.sin(t * 2.3 + this.pos.z * .02);
    const swell2 = Math.sin(t * .72 + this.pos.z * .013 + 1.7);
    const speedK = clamp(Math.abs(this.speed) / Math.max(4, this.def.speed), 0, 1);
    this.bank = lerp(this.bank || 0, -steer * (.10 + speedK * .08), Math.min(1, dt * 2.6));
    this.pos.y = .15 + (swell * .26 + swell2 * .13 + chop * .05) * heavy;
    this.group.position.copy(this.pos);
    this.group.rotation.set(
      (swell2 * .055 + chop * .018 + speedK * .012) * heavy,
      this.yaw,
      (swell * .060 + chop * .015) * heavy + this.bank,
      'YXZ'
    );
    this.swimming = true;
    // wake / spray
    if (Math.abs(this.speed) > 5 && Math.random() < dt * 12) {
      const back = this.pos.clone().addScaledVector(fwd, this.def.seats > 8 ? -8 : -4);
      this.game.fx.dust(back, .5, 0xd8eceb);
    }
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
        // water / obstacle probe. Amphibious vehicles ignore the shoreline.
        const fx = this.pos.x - Math.sin(this.yaw) * 14, fz = this.pos.z - Math.cos(this.yaw) * 14;
        const gh = this.groundY(fx, fz);
        if (gh < .4 && !this.amphibious) { throttle = -.5; steer = 1; }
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
    const air = (this.variant !== 'bomber' && this.aiAirTarget && !this.aiAirTarget.destroyed) ? this.aiAirTarget : null;
    const groundTarget = this.aiEnemy && !this.aiEnemy.dead ? this.aiEnemy : null;
    const targetPos = air ? air.pos : (groundTarget ? groundTarget.pos : this.aiTarget);
    if (!targetPos) {
      // No target yet (opening staging): climb to a visible patrol altitude
      // and orbit gently instead of skimming the deck or flying away.  This is
      // what makes the helicopter takeoff read as rotor spin-up -> vertical
      // lift -> climb -> hover.
      if (heli) {
        const agl = this.pos.y - this.groundY(this.pos.x, this.pos.z);
        return { lift: clamp((46 - agl) * .06, -.45, 1), pitch: 0, roll: .12, yaw: 0, forward: 0 };
      }
      return { pitch: .02, roll: .16, throttle: .55, yaw: 0 };
    }
    const dx = targetPos.x - this.pos.x, dz = targetPos.z - this.pos.z;
    const dist = Math.hypot(dx, dz);
    const want = Math.atan2(-dx, -dz);
    let diff = ((want - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;

    if (heli) {
      // Air-to-air: climb to the bandit's altitude and pitch the nose up so
      // the door gun can shoot at aircraft above the rotor disc. Keep the
      // engagement shallow so helicopters stay in the fight near the ground.
      let targetAlt = 30 + Math.sin(this.game.time * .5 + this.warp) * 6;
      let attackPitch = 0;
      if (air) {
        targetAlt = clamp(air.pos.y + 6, 26, 56);
        const dy = air.pos.y - this.pos.y;
        attackPitch = clamp(Math.atan2(dy, Math.max(8, dist)) * .8, -.5, .7);
      } else if (groundTarget) {
        targetAlt = 24;
        attackPitch = clamp((groundTarget.pos.y - this.pos.y) * .01, -.25, .12);
      }
      // Landing craft style transport duty: settle and unload at the target.
      if ((this.cargo.length || this.passengers.length) && dist < 32) targetAlt = this.groundY(this.pos.x, this.pos.z) + 4.5;
      // Takeoff profile: hold the deck, then climb vertically and keep a firm
      // climb while the target is still far away, instead of immediately
      // levelling off (or diving) at 25 m the moment a flag is assigned.
      const takeoffT = this.takeoffT || 0;
      if (takeoffT < 26 && dist > 110) {
        targetAlt = Math.max(targetAlt, 34 + Math.min(28, takeoffT * 2.3));
      }
      const altErr = targetAlt - this.pos.y;
      let lift = clamp(altErr * .07, -.8, 1);
      const headingErr = clamp(diff * 1.15, -1, 1);
      const turnPenalty = 1 - Math.min(.55, Math.abs(diff) * .45);
      // Vertical liftoff first, then transition to forward flight once clear
      // of the deck and holding a safe altitude above it.
      const deckClear = this.pos.y - this.groundY(this.pos.x, this.pos.z);
      let fwd = (air ? 1 : (dist > 34 ? 1 : 0)) * turnPenalty;
      if (takeoffT < 2.8 || (takeoffT < 7 && deckClear < 22)) fwd = 0;
      if (dist < 30 && !air) lift = clamp((this.groundY(this.pos.x, this.pos.z) + 1.5 - this.pos.y) * .12, -1, .35);
      return {
        lift, pitch: fwd * .42 + attackPitch, roll: air ? clamp(diff * .8, -.55, .55) : 0,
        yaw: headingErr, forward: fwd
      };
    }

    // ---- fixed-wing AI ------------------------------------------------
    const gy = this.groundY(this.pos.x, this.pos.z);
    let pitch, roll, yaw = 0;
    if (air) {
      // Enemy fighter on our six? Blue jets perform a post-stall cobra so
      // the bandit overshoots, then recover and re-engage.
      if (this.specialEvade && !this.maneuver && this.maneuverCd <= 0 && dist < 330) {
        const ef = new THREE.Vector3(-Math.sin(air.yaw), 0, -Math.cos(air.yaw));
        const toUs = _v.set(this.pos.x - air.pos.x, 0, this.pos.z - air.pos.z).normalize();
        if (ef.dot(toUs) > .48 && Math.random() < dt * 6) {
          this.maneuver = { type: 'cobra', t: 1.7 };
          this.maneuverCd = 15;
        }
      }
      const lead = this.leadPoint(air);
      const aimYaw = Math.atan2(-(lead.x - this.pos.x), -(lead.z - this.pos.z));
      diff = ((aimYaw - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      const dy = lead.y - this.pos.y;
      pitch = clamp(Math.atan2(dy, Math.max(20, dist)) * 1.1, -.65, .8);
      roll = clamp(diff * -1.3, -1.15, 1.15);
      yaw = clamp(diff * .35, -.45, .45);
    } else if (groundTarget) {
      const ed = this.pos.distanceTo(groundTarget.pos);
      const agl = this.pos.y - gy;
      if (ed < 420 && groundTarget.pos.y > this.pos.y - 40 && !this.onGround) {
        const aimYaw = Math.atan2(-(groundTarget.pos.x - this.pos.x), -(groundTarget.pos.z - this.pos.z));
        diff = ((aimYaw - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        roll = clamp(diff * -1.2, -1, 1);
        // Shallow attack dive: never nose straight at the deck.
        const dive = clamp((groundTarget.pos.y - this.pos.y) * .006 - .04, -.16, .24);
        pitch = agl < 85 ? Math.max(dive, .12) : dive;
      } else {
        const targetAlt = Math.max(gy + 85, 105);
        pitch = clamp((targetAlt - this.pos.y) * .02, -.18, .4);
        roll = clamp(diff * -.8, -1, 1);
      }
    } else {
      const targetAlt = Math.max(gy + 70, 90 + Math.sin(this.game.time * .7 + this.warp) * 18);
      pitch = clamp((targetAlt - this.pos.y) * .02, -.35, .45);
      roll = clamp(diff * -.9, -1, 1);
      if (dist < 140) { roll = clamp(diff, -.8, .8); pitch = clamp((targetAlt - this.pos.y) * .015, -.2, .3); }
    }
    // Hard floor: never let a fighter fly itself into the deck. Look ahead so
    // rising ridges are cleared before they fill the windscreen.
    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    const gyAhead = Math.max(gy,
      this.groundY(this.pos.x + fx * 110, this.pos.z + fz * 110),
      this.groundY(this.pos.x + fx * 220, this.pos.z + fz * 220));
    const minAlt = gyAhead + 55;
    if (this.pos.y < minAlt) pitch = Math.max(pitch, .5);
    else if (this.pos.y < minAlt + 30) pitch = Math.max(pitch, .18);
    return { pitch, roll, throttle: 1, yaw };
  }

  aiBoat(dt) {
    const tgt = this.aiTarget;
    if (!tgt) return { throttle: 0, steer: 0 };
    const dx = tgt.x - this.pos.x, dz = tgt.z - this.pos.z;
    const d = Math.hypot(dx, dz);
    const want = Math.atan2(-dx, -dz);
    let diff = ((want - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    // Loading at the home beach: hold station with the ramp down instead of
    // trying to back off the sand every time the hull touches bottom.
    if (this.isLanding && this.transportPhase === 'load') {
      if (d > 26) return { throttle: .45, steer: clamp(diff * 1.2, -1, 1) };
      return { throttle: 0, steer: 0 };
    }
    // Landing craft deliberately run aground to put troops and vehicles on
    // the beach. While payload is still aboard, hold stationary so the hull
    // can unload; only reverse after unloadAtShore() has cleared the beach.
    if (this.isLanding && this.beached) {
      if (this.transportPhase === 'assault' && (this.cargo.length || this.passengers.length)) {
        return { throttle: 0, steer: 0 };
      }
      return { throttle: -.65, steer: clamp(-diff * 1.1, -1, 1) };
    }
    if (this.isLanding && d < 80) {
      return { throttle: d > 12 ? .8 : .25, steer: clamp(diff * 1.4, -1, 1) };
    }
    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    if (!this.isLanding && this.groundY(this.pos.x + fx * 24, this.pos.z + fz * 24) > -1.2) {
      const la = this.yaw + 1.1, ra = this.yaw - 1.1;
      const dl = this.groundY(this.pos.x - Math.sin(la) * 28, this.pos.z - Math.cos(la) * 28);
      const dr = this.groundY(this.pos.x - Math.sin(ra) * 28, this.pos.z - Math.cos(ra) * 28);
      return { throttle: .55, steer: dl > dr ? -1 : 1 };
    }
    return { throttle: d > 30 ? 1 : 0, steer: clamp(diff * 1.6, -1, 1) };
  }

  // -------------------------------------------------------- WEAPONS
  fire(targetPos = null) {
    if (this.destroyed || !this.def.weapon) return;
    const w = this.def.weapon;
    if (this.cooldown > 0) return;
    if (this.ammo <= 0) { this.cooldown = 1; return; }
    this.cooldown = w.cooldown;
    if (w.cal !== 'cannon') this.ammo--;
    const origin = this.getMuzzleWorld();
    let dir;
    if (targetPos) {
      // Aircraft door guns / cannons can be pointed at a target above or
      // behind the nose instead of only firing along the airframe axis.
      dir = targetPos.clone().sub(origin).normalize();
    } else if (this.def.barrel) {
      this.def.barrel.updateMatrixWorld(true);
      dir = new THREE.Vector3(0, 0, -1).applyQuaternion(this.def.barrel.getWorldQuaternion(new THREE.Quaternion()));
    } else if (this.def.turret) {
      this.def.turret.updateMatrixWorld(true);
      dir = new THREE.Vector3(0, 0, -1).applyQuaternion(this.def.turret.getWorldQuaternion(new THREE.Quaternion()));
    } else {
      dir = new THREE.Vector3(0, 0, -1).applyQuaternion(this.group.getWorldQuaternion(new THREE.Quaternion()));
    }
    if (!targetPos && (this.type === 'jet' || this.type === 'heli')) dir.y += this.ai ? (this.aiEnemy ? .004 : -.01) : 0;
    const spread = targetPos ? .004 : w.cal === 'cannon' ? .002 : .013;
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

  takeDamage(amount, source, hitPoint = null) {
    if (this.destroyed) return;
    this.hp -= amount;
    this.lastDamage = this.game.time;
    if (this.controlled) this.game.damageFlash(Math.min(.7, amount / 160));
    if ((this.type === 'jet' || this.type === 'heli') && this.hp > 0) {
      const frac = this.hp / this.maxHp;
      const available = this.detachables.filter(d => !d.detached && frac < d.threshold);
      // Structural damage: heavy hits tear panels/wings/tail off before the
      // airframe is destroyed. If we know where the round struck, prefer the
      // component in that area.
      if (available.length && Math.random() < clamp(amount / 52, .1, .7)) {
        let preferred = null;
        if (hitPoint) {
          this.group.updateMatrixWorld(true);
          const local = this.group.worldToLocal(hitPoint.clone());
          if (this.type === 'heli') {
            if (local.y > 1.6) preferred = 'rotor';
            else if (local.z > 1.8) preferred = 'tailRotor';
          } else {
            if (local.z > 1.6) preferred = 'tail';
            else if (local.x > 1.4) preferred = 'wingR';
            else if (local.x < -1.4) preferred = 'wingL';
          }
        }
        this.detachPart(preferred);
      } else if (amount > 30 && Math.random() < .22) this.detachPart();
    }
    if (this.hp <= 0) this.destroy(source);
  }

  crash() {
    if (this.destroyed) return;
    // Tear the airframe apart on impact before the wreck is charred.
    this.detachPart();
    if (Math.random() < .7) this.detachPart();
    this.destroy(null, true);
    if (this.controlled) this.game.playerVehicleCrash(this);
  }

  destroy(source, crashed = false) {
    if (this.destroyed) return;
    this.destroyed = true;
    this.engineOn = false;
    charWreck(this.group);
    this.wreckT = 0;
    this.wreckSpeed = Math.max(this.speed || 0, this.type === 'jet' ? 42 : this.type === 'heli' ? 16 : 0);
    this.wreckVert = this.vertVel || 0;
    this.wreckPitch = this.pitch || 0;
    this.wreckRoll = this.roll || 0;
    this.wreckYaw = this.yaw;
    this.wreckGrounded = crashed || (this.type !== 'jet' && this.type !== 'heli');
    const air = this.type === 'jet' || this.type === 'heli';
    if (this.type === 'heli') this.wreckMode = 'heli-spin';
    else if (this.type === 'jet') {
      if (crashed) this.wreckMode = 'ground';
      else {
        const r = Math.random();
        this.wreckMode = r < .34 ? 'spin' : r < .66 ? 'dive' : 'glide';
      }
    } else this.wreckMode = 'ground';

    this.group.rotation.z += rand(-.25, .25);
    if (this.marker) this.marker.visible = false;
    this.game.explode(this.pos.clone(), crashed ? (air ? 18 : 15) : 10.5, crashed ? 165 : 115, 'none', this, true);
    this.game.onVehicleDestroyed(this);
    if (air && !crashed) {
      // Keep the wreck flying. The crew gets a chance to bail out.
      this.game.onVehicleDisabled?.(this);
      if (!this.controlled && (this.passengers.length || Math.random() < .6)) this.game.bailOutCrew?.(this);
    }
  }

  // Detach a named (or random surviving) airframe component as physical debris.
  detachPart(name = null) {
    const available = this.detachables.filter(d => !d.detached && d.obj && d.obj.parent);
    if (!available.length) return false;
    const d = (name && available.find(x => x.name === name)) || available[Math.floor(Math.random() * available.length)];
    d.detached = true;
    const part = d.obj;
    part.updateMatrixWorld(true);
    const pos = new THREE.Vector3(); part.getWorldPosition(pos);
    this.game.scene.attach(part);
    const vel = new THREE.Vector3(rand(-9, 9), rand(-3, 6), rand(-9, 9))
      .addScaledVector(this.forward, Math.max(4, this.wreckSpeed || this.speed) * .35);
    this.game.addDebris(part, vel, new THREE.Vector3(rand(-7, 7), rand(-7, 7), rand(-7, 7)), 16);
    this.game.fx.sparks(pos, 16, 0xffd39a);
    this.game.fx.smoke(pos, .7, 2.0, 0x2f2d29);
    if (d.name === 'tail' || d.name === 'tailRotor') this.wreckSpin += 2.5;
    return true;
  }

  updateWreck(dt) {
    const air = this.type === 'jet' || this.type === 'heli';
    this.wreckT = (this.wreckT || 0) + dt;
    this.detachT = (this.detachT || 0) - dt;
    this.fireT = (this.fireT || 0) - dt;
    const gy = this.groundY(this.pos.x, this.pos.z);

    if (air && !this.wreckGrounded) {
      // A destroyed airframe keeps its momentum. Fighters either glide,
      // dive or fall-leaf; helicopters autorotate and spin in.
      if (this.wreckMode === 'glide') {
        this.wreckPitch = lerp(this.wreckPitch, -.13, dt * .55);
        this.wreckSpeed *= (1 - dt * .035);
        this.wreckVert = lerp(this.wreckVert, -3.5, dt * .4);
      } else if (this.wreckMode === 'dive') {
        this.wreckPitch = lerp(this.wreckPitch, -.92, dt * .9);
        this.wreckSpeed += dt * 9;
        this.wreckVert -= dt * 14;
      } else {
        // spin / helicopter autorotation
        this.wreckRoll += dt * (this.wreckMode === 'heli-spin' ? 2.6 : 3.4);
        this.wreckYaw += dt * (this.wreckMode === 'heli-spin' ? 4.0 : 1.8);
        this.wreckPitch = lerp(this.wreckPitch, this.wreckMode === 'heli-spin' ? -.22 : -.55, dt * .7);
        this.wreckVert -= dt * (this.wreckMode === 'heli-spin' ? 15 : 21);
        this.wreckSpeed *= (1 - dt * .12);
      }
      const fwd = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(this.wreckPitch, this.wreckYaw, this.wreckRoll, 'YXZ'));
      this.pos.x += fwd.x * this.wreckSpeed * dt;
      this.pos.z += fwd.z * this.wreckSpeed * dt;
      this.pos.y += (fwd.y * this.wreckSpeed + this.wreckVert) * dt;
      this.group.position.copy(this.pos);
      this.group.rotation.set(this.wreckPitch, this.wreckYaw, this.wreckRoll, 'YXZ');

      if (this.detachT <= 0 && this.wreckT < 8) {
        this.detachT = rand(1.1, 2.6);
        this.detachPart();
      }
      // impact
      if (this.pos.y < gy + .8) {
        this.pos.y = gy + .8;
        this.wreckGrounded = true;
        this.wreckSpeed *= .55;
        this.wreckVert = 0;
        this.game.explode(this.pos.clone(), 9, 70, 'none', this, true);
        this.detachPart();
      }
      if (this.pos.y > 650) this.pos.y = 650;
    } else if (air) {
      // Belly-slide across the terrain, shedding speed and sparks.
      this.wreckSpeed *= (1 - dt * 1.25);
      this.wreckYaw += (this.wreckSpin || 0) * dt;
      this.pos.x += -Math.sin(this.wreckYaw) * this.wreckSpeed * dt;
      this.pos.z += -Math.cos(this.wreckYaw) * this.wreckSpeed * dt;
      const g2 = this.groundY(this.pos.x, this.pos.z);
      this.pos.y = lerp(this.pos.y, g2 + .35, Math.min(1, dt * 9));
      this.group.position.copy(this.pos);
      this.group.rotation.set(this.wreckPitch * .25, this.wreckYaw, this.wreckRoll * .25, 'YXZ');
      this.lastSkid = (this.lastSkid || 0) - dt;
      if (Math.abs(this.wreckSpeed) > 3 && this.lastSkid <= 0) {
        this.lastSkid = .08;
        const p = this.pos.clone(); p.y = g2 + .06;
        this.game.fx.skid?.(p, this.wreckYaw);
        if (Math.abs(this.wreckSpeed) > 14) this.game.fx.sparks(p, 3, 0xffc98a);
      }
      if (Math.abs(this.wreckSpeed) < .8) this.wreckSpeed = 0;
    }

    // Persistent smoke and fire.
    this.smokeT -= dt;
    if (this.smokeT <= 0) {
      this.smokeT = air && !this.wreckGrounded ? .09 : .22;
      this.game.fx.smoke(this.pos.clone().add(new THREE.Vector3(rand(-2, 2), 1.5, rand(-2, 2))), air ? .9 : .6, 2.2);
    }
    if (this.fireT <= 0 && this.wreckT < 20) {
      this.fireT = .1;
      this.game.fx.fire(this.pos.clone().add(new THREE.Vector3(rand(-1.5, 1.5), .8, rand(-1.5, 1.5))), .8);
    }
    if (this.beached && (this.cargo.length || this.passengers.length) && (!this.isLanding || this.transportPhase === 'assault')) this.unloadAtShore();
  }

  // -------------------------------------------------------- TRANSPORT
  addPassenger(s) {
    if (!s || s.inVehicle || this.destroyed) return false;
    if (this.passengers.length >= this.seats) return false;
    this.passengers.push(s);
    s.inVehicle = this;
    s.hidden = true;
    s.group.visible = false;
    return true;
  }

  removePassengers() {
    const out = [];
    for (const s of this.passengers) {
      s.inVehicle = null;
      s.hidden = false;
      s.group.visible = true;
      out.push(s);
    }
    this.passengers.length = 0;
    return out;
  }

  embarkCargo(v) {
    if (!v || v === this || this.cargoMax <= 0 || this.cargo.length >= this.cargoMax) return false;
    if (v.inTransport || v.destroyed) return false;
    this.cargo.push(v);
    v.inTransport = this;
    v.cargoSlot = this.cargo.length - 1;
    // Cargo stays visible: vehicles are parked on the landing craft deck for
    // the crossing instead of vanishing into an abstract hold. boardFrom/boardT
    // drive a short drive-up-the-ramp animation.
    v.boardFrom = v.pos.clone();
    v.boardT = 1;
    v.group.visible = true;
    if (v.marker) v.marker.visible = false;
    v.speed = 0;
    return true;
  }

  cargoSpace() { return Math.max(0, this.cargoMax - this.cargo.length); }
  passengerSpace() { return Math.max(0, this.seats - this.passengers.length); }

  // Where a soldier actually walks to get aboard. The craft hull is 21 units
  // long, so the centre is inside the hull and unreachable; the stern lip is
  // the real boarding point for a landing craft.
  boardingPoint() {
    if (!this.isLanding) return { x: this.pos.x, z: this.pos.z };
    const dx = Math.sin(this.yaw) * 10.2, dz = Math.cos(this.yaw) * 10.2;
    return { x: this.pos.x + dx, z: this.pos.z + dz };
  }

  updateCargo(dt) {
    const p = this.inTransport;
    if (!p || p.destroyed) {
      this.inTransport = null;
      this.boardT = 0; this.boardFrom = null;
      this.group.visible = true;
      this.group.scale.setScalar(1);
      if (this.marker) this.marker.visible = true;
      this.pos.y = Math.max(this.pos.y, this.game.world.groundAt(this.pos.x, this.pos.z));
      return;
    }
    const n = Math.max(1, p.cargo.length);
    const i = Math.max(0, p.cargo.indexOf(this));
    // Park vehicles in the LCU's vehicle bay, visible above the ramp. The bay
    // is only ~6.1 wide and 13 long, so keep the slots inside that footprint:
    // two abreast and a third behind, instead of hanging over the bow ramp.
    const slotX = n === 1 ? 0 : (i % 2 === 0 ? -1.55 : 1.55);
    const slotZ = 1.4 - Math.floor(i / 2) * 3.9;
    _v.set(slotX, 1.75, slotZ).applyAxisAngle(UP, p.yaw);
    const tx = p.pos.x + _v.x, ty = p.pos.y + _v.y, tz = p.pos.z + _v.z;
    if (this.boardT > 0) this.boardT = Math.max(0, this.boardT - dt * 1.6);
    if (this.boardT > 0 && this.boardFrom) {
      // Ease the vehicle up the bow ramp instead of snapping it onto the deck.
      const k = 1 - this.boardT;
      const ease = k * k * (3 - 2 * k);
      this.pos.set(
        lerp(this.boardFrom.x, tx, ease),
        lerp(this.boardFrom.y, ty, ease) + Math.sin(Math.PI * ease) * 1.1,
        lerp(this.boardFrom.z, tz, ease)
      );
    } else {
      this.boardFrom = null;
      this.pos.set(tx, ty, tz);
    }
    this.yaw = p.yaw;
    this.group.visible = true;
    this.group.position.copy(this.pos);
    this.group.rotation.set(p.pitch || 0, this.yaw, p.bank || 0, 'YXZ');
    this.group.scale.setScalar(.82);
    if (this.marker) this.marker.visible = false;
  }

  // Find dry/firm ground around the bow and put cargo + passengers ashore.
  unloadAtShore() {
    const g = this.game;
    const hadCargo = this.cargo.length;
    const fwd = this.forward;
    const spot = (dist, side) => {
      for (let attempt = 0; attempt < 14; attempt++) {
        const x = this.pos.x + fwd.x * dist + Math.cos(this.yaw) * side + rand(-4, 4);
        const z = this.pos.z + fwd.z * dist - Math.sin(this.yaw) * side + rand(-4, 4);
        if (g.world.groundAt(x, z) > .45) return { x, z };
        dist += 2.5;
      }
      return null;
    };
    for (let i = 0; i < this.cargo.length; i++) {
      const v = this.cargo[i];
      const p = spot(9 + i * 6, (i - (this.cargo.length - 1) / 2) * 6) || { x: this.pos.x + fwd.x * 10, z: this.pos.z + fwd.z * 10 };
      v.inTransport = null;
      v.cargoSlot = null;
      v.boardT = 0; v.boardFrom = null;
      v.pos.set(p.x, g.world.groundAt(p.x, p.z), p.z);
      v.y = v.pos.y;
      v.group.visible = true;
      v.group.scale.setScalar(1);
      if (v.marker) v.marker.visible = true;
      v.group.position.copy(v.pos);
      v.ai = true;
      v.speed = 0;
      if (g.ai) {
        const targets = g.capturePoints.filter(c => c.type !== 'carrier' && g.captureState[c.id].owner !== v.team);
        v.aiTarget = targets.length ? pick(targets) : null;
      }
    }
    this.cargo.length = 0;
    const riders = this.removePassengers();
    riders.forEach((s, i) => {
      const p = spot(5 + (i % 4) * 3, ((i % 5) - 2) * 3.2) || { x: this.pos.x, z: this.pos.z };
      s.pos.set(p.x, g.world.groundAt(p.x, p.z), p.z);
      s.group.position.copy(s.pos);
      s.aiState = null;
      s.swimming = false;
    });
    if (hadCargo + riders.length === 0) return;
    g.hud?.notify('LANDING CRAFT — TROOPS AND VEHICLES ASHORE', 2.4);
    this.beached = false;
    if (this.isLanding) {
      this.transportPhase = 'return';
      this.transportT = 0;
      this.aiTarget = this.basePos;
    }
  }

  syncCargoVisuals() { }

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
