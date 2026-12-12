import * as THREE from 'three';
import { buildSoldierModel, buildRagdoll } from './soldier.js';
import { terrainHeight, clamp, lerp, rand, randInt, pick } from './util.js';

const FIRST = ['KANE', 'VOSS', 'MERCER', 'HALE', 'ROURKE', 'DRAKE', 'FINCH', 'SLOAN', 'BRIGGS', 'TALBOT', 'WARD', 'KOVAC', 'REYES', 'MORROW', 'STONE', 'BLAKE', 'PRIOR', 'MASON', 'COLE', 'HART', 'NASH', 'PARKER', 'DUNN', 'FROST', 'GRAY', 'HOLT', 'IVES', 'KELSO', 'LOWE', 'MACK'];
const RANKS = ['PVT.', 'CPL.', 'SGT.', 'SSGT.', 'LT.', 'SPC.'];
const ROLES = ['rifleman', 'rifleman', 'rifleman', 'medic', 'engineer', 'support', 'scout'];

export class Soldier {
  constructor(game, team, role, x, z, opts = {}) {
    this.game = game; this.team = team; this.role = role;
    this.isPlayer = !!opts.isPlayer;
    this.name = opts.name || `${pick(RANKS)} ${pick(FIRST)}`;
    this.model = buildSoldierModel(team, role);
    this.group = this.model.group;
    // An explicit spawn height keeps carrier flight-deck troops on the 28 m
    // deck instead of teleporting them down to the vehicle deck below.
    this.pos = new THREE.Vector3(x, 0, z);
    const spawnHint = opts.y;
    this.pos.y = Number.isFinite(spawnHint)
      ? Math.max(spawnHint, game.world.groundAt(x, z, spawnHint))
      : game.world.groundAt(x, z);
    this.group.position.copy(this.pos);
    this.yaw = opts.yaw || rand(0, 6.28);
    this.group.rotation.y = this.yaw;
    this.health = 100; this.maxHealth = 100; this.dead = false;
    this.crouch = false; this.aiming = false; this.running = false;
    this.phase = rand(0, 20); this.speedVis = 0;
    this.thinkT = rand(0, .5); this.target = null; this.fireT = 0;
    this.targetPoint = opts.targetPoint || null;
    this.squad = opts.squad || 0; this.squadLeader = opts.squadLeader || false;    this.inVehicle = null; this.hidden = !!opts.hidden;
    this.vehicleTime = 0; this.lastShot = 0;
    this.swimming = false;
    this.stamina = 100;
    this.deployedAt = game.time;
    this.knocked = false; this.knockT = 0; this.knockRagdoll = null;
    this.bailing = false; this.bailVel = 0; this.bailChute = false;
    this.marker = null;
    this.bodyParts = [this.model.torso, this.model.armL, this.model.armR, this.model.legL, this.model.legR];
    this.lodHidden = false;
    if (opts.marker !== false && game.markerTex) {
      const mat = new THREE.SpriteMaterial({
        map: game.markerTex, color: team === 'blue' ? 0x72c5ff : 0xff7b64,
        transparent: true, opacity: .72, depthWrite: false, depthTest: true, sizeAttenuation: true
      });
      const sp = new THREE.Sprite(mat); sp.scale.set(.55, .55, 1); sp.position.y = 2.32;
      this.group.add(sp); this.marker = sp;
    }
    game.scene.add(this.group);
    if (this.isPlayer) {
      this.group.visible = game.camPref !== 'first';
      this.name = 'SGT. RAVEN';
    }
  }

  get headPos() { return new THREE.Vector3(this.pos.x, this.pos.y + (this.crouch ? 1.1 : 1.55), this.pos.z); }
  get aimPos() { return new THREE.Vector3(this.pos.x, this.pos.y + (this.crouch ? 1.05 : 1.45), this.pos.z); }

  setVisible(v) { this.group.visible = v; }

  // Distance LOD: hide the five body meshes (but not the team marker) for
  // troops far from the camera.  This keeps large battles affordable without
  // changing simulation or making nearby fighting less readable.
  setLOD(visible) {
    if (this.lodHidden === !visible) return;
    this.lodHidden = !visible;
    for (const p of this.bodyParts) if (p) p.visible = visible;
  }

  animate(dt) {
    const m = this.model;
    const moving = this.speedVis > .4;
    this.phase += dt * (this.running ? 10.5 : 7.0) * (moving ? 1 : .35);
    const amp = this.running ? .72 : .45;
    const sw = moving ? Math.sin(this.phase) : 0;
    const target = this.aiming ? 1.48 : (moving ? -.25 * Math.sin(this.phase) : .12);
    const crouchOff = this.crouch ? .3 : 0;
    m.torso.position.y = lerp(m.torso.position.y, .95 - crouchOff, Math.min(1, dt * 10));
    m.armL.position.y = m.armR.position.y = lerp(m.armL.position.y, 1.47 - crouchOff, Math.min(1, dt * 10));
    m.legL.position.y = m.legR.position.y = lerp(m.legL.position.y, .95 - crouchOff * .55, Math.min(1, dt * 10));
    if (this.aiming) {
      m.armR.rotation.x = lerp(m.armR.rotation.x, 1.52, Math.min(1, dt * 12));
      m.armL.rotation.x = lerp(m.armL.rotation.x, 1.38, Math.min(1, dt * 12));
      m.armL.rotation.z = lerp(m.armL.rotation.z, -.48, Math.min(1, dt * 12));
      m.armR.rotation.z = lerp(m.armR.rotation.z, .05, Math.min(1, dt * 12));
    } else {
      m.armL.rotation.z = lerp(m.armL.rotation.z, 0, Math.min(1, dt * 10));
      m.armR.rotation.z = lerp(m.armR.rotation.z, 0, Math.min(1, dt * 10));
      m.armR.rotation.x = lerp(m.armR.rotation.x, target + sw * .14, Math.min(1, dt * 10));
      m.armL.rotation.x = lerp(m.armL.rotation.x, -sw * .5 + .05, Math.min(1, dt * 10));
    }
    if (this.swimming) {
      m.torso.rotation.x = lerp(m.torso.rotation.x, .52, Math.min(1, dt * 8));
      m.torso.rotation.z = Math.sin(this.phase * .7) * .08;
      m.legL.rotation.x = Math.sin(this.phase * 1.4) * .55;
      m.legR.rotation.x = -Math.sin(this.phase * 1.4) * .55;
      m.armL.rotation.x = -1.2 + Math.sin(this.phase * 1.4) * .5;
      m.armR.rotation.x = 1.2 + Math.sin(this.phase * 1.4) * .5;
      m.armL.rotation.z = -.35; m.armR.rotation.z = .35;
    } else if (moving) {
      m.legL.rotation.x = sw * amp;
      m.legR.rotation.x = -sw * amp;
      m.torso.rotation.z = Math.sin(this.phase) * .03;
      m.torso.rotation.x = this.running ? .08 : .02;
    } else {
      m.legL.rotation.x = lerp(m.legL.rotation.x, this.crouch ? .65 : 0, Math.min(1, dt * 8));
      m.legR.rotation.x = lerp(m.legR.rotation.x, this.crouch ? -.2 : 0, Math.min(1, dt * 8));
      m.torso.rotation.z = 0; m.torso.rotation.x = 0;
    }
    if (this.crouch) m.torso.rotation.x = .14;
    m.group.position.y = this.pos.y + (moving && !this.swimming ? Math.abs(Math.sin(this.phase)) * .035 : 0);
    m.group.rotation.y = lerp(m.group.rotation.y, this.yaw, Math.min(1, dt * 12));
    m.group.visible = !this.hidden;
  }

  takeDamage(amount, source, silent = false) {
    if (this.dead) return;
    if (this.knocked) {
      // A downed soldier can be finished off by follow-up fire.
      this.health -= amount * 1.4;
      if (this.health <= 0) this.die(source);
      return;
    }
    this.health -= amount;
    if (!silent) this.game.fx.blood(this.headPos, this.team);
    if (this.isPlayer) this.game.onPlayerHit(amount, source);
    // Wounded troops leave a permanent, team-coloured pool on the ground.
    if (!silent && amount >= 4 && this.game.time - (this.lastBloodT || 0) > .4) {
      this.lastBloodT = this.game.time;
      const gy = this.game.world.groundAt(this.pos.x, this.pos.z, this.pos.y);
      if (gy > .2) this.game.fx.bloodMark(new THREE.Vector3(this.pos.x, gy, this.pos.z), this.team, rand(.3, .6));
    }
    if (this.health <= 0) this.die(source);
    else if (!this.isPlayer && amount >= 26 && Math.random() < clamp(amount / 120, .08, .4)) {
      this.knockDown(source);
    } else if (!this.isPlayer && this.game.time - this.lastShot < 1.2) {
      // flinch
      this.aiming = true;
    }
  }

  // Critical hit: the soldier goes down in a ragdoll, then (if not finished)
  // pushes back to their feet after a short recovery window.
  knockDown(source) {
    if (this.knocked || this.dead) return;
    this.knocked = true;
    this.knockT = rand(2.2, 3.4);
    this.health = Math.max(this.health, 10);
    this.group.visible = false;
    if (this.marker) this.marker.visible = false;
    const impulse = this.pos.clone().sub(source?.pos || this.pos).normalize().multiplyScalar(3);
    impulse.y += 2.2;
    this.knockRagdoll = this.game.spawnRagdoll(this.pos.clone(), this.team, this.role, impulse);
    this.game.fx.blood(this.headPos, this.team);
    const gy = this.game.world.groundAt(this.pos.x, this.pos.z, this.pos.y);
    this.game.fx.bloodMark(new THREE.Vector3(this.pos.x, gy, this.pos.z), this.team, .7);
    this.game.audio?.hit?.(.5);
  }

  updateKnock(dt) {
    if (!this.knocked) return;
    this.knockT -= dt;
    if (this.knockT > 0) return;
    this.knocked = false;
    if (this.knockRagdoll) { this.knockRagdoll.dead = true; this.game.scene.remove(this.knockRagdoll.group); this.knockRagdoll = null; }
    if (this.dead) return;
    this.health = Math.max(18, this.health);
    this.group.visible = !this.hidden;
    if (this.marker) this.marker.visible = true;
    this.group.position.copy(this.pos);
    this.aiState = null;
    this.crouch = false;
  }

  die(source) {
    if (this.dead) return;
    this.dead = true; this.health = 0;
    if (this.knockRagdoll) { this.knockRagdoll.dead = true; this.game.scene.remove(this.knockRagdoll.group); this.knockRagdoll = null; }
    this.knocked = false;
    this.group.visible = false;
    if (this.hidden) { this.hidden = false; }
    const dir = source?.pos ? this.pos.clone().sub(source.pos).normalize().multiplyScalar(2.4) : new THREE.Vector3(0, 2, 0);
    this.game.spawnRagdoll(this.pos.clone(), this.team, this.role, dir);
    const gy = this.game.world.groundAt(this.pos.x, this.pos.z, this.pos.y);
    this.game.fx.bloodMark(new THREE.Vector3(this.pos.x, gy, this.pos.z), this.team, 1);
    this.game.onSoldierDeath(this, source);
    if (this.marker) this.marker.visible = false;
  }

  dispose() { this.game.scene.remove(this.group); }
}

export class Ragdoll {
  constructor(game, x, y, z, team, role, impulse) {
    const r = buildRagdoll(team, role, x, y, z, impulse);
    this.game = game; this.group = r.group; this.parts = r.parts; this.time = 0; this.life = 13;
    game.scene.add(this.group);
  }
  update(dt) {
    this.time += dt;
    const g = this.game.world;
    for (const p of this.parts) {
      if (p.userData.settled) continue;
      const v = p.userData.vel;
      v.y -= 13 * dt;
      p.position.addScaledVector(v, dt);
      const gh = g.groundAt(p.position.x, p.position.z, p.position.y) + p.userData.radius * .45;
      if (p.position.y < gh) {
        p.position.y = gh;
        if (v.y < -1.5) { v.y *= -.22; v.x *= .55; v.z *= .55; }
        else { v.set(0, 0, 0); p.userData.settled = true; }
      }
      if (g.surfaceAt(p.position.x, p.position.z) === null && p.position.y < .1) {
        p.userData.settled = true;
        this.splash = true;
      }
      const rv = p.userData.rotVel;
      p.rotation.x += rv.x * dt; p.rotation.y += rv.y * dt; p.rotation.z += rv.z * dt;
      if (p.userData.settled) { p.rotation.x = lerp(p.rotation.x, Math.round(p.rotation.x / (Math.PI / 2)) * Math.PI / 2, dt * 3); p.rotation.z = lerp(p.rotation.z, Math.round(p.rotation.z / (Math.PI / 2)) * Math.PI / 2, dt * 3); }
    }
    if (this.time > this.life) { this.dead = true; this.game.scene.remove(this.group); }
  }
}
