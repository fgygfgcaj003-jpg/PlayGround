import * as THREE from 'three';
import { heightAt, inLake, clamp } from './terrain.js';

const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _m = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _fwd = new THREE.Vector3();
const _up = new THREE.Vector3();
const _proj = new THREE.Vector3();

function wrapAngle(a) {
  return Math.atan2(Math.sin(a), Math.cos(a));
}
function approachAngle(cur, target, maxStep) {
  const d = wrapAngle(target - cur);
  return cur + clamp(d, -maxStep, maxStep);
}
function approach(cur, target, rate, dt) {
  return cur + (target - cur) * (1 - Math.exp(-rate * dt));
}

export class PlayerController {
  constructor(game) {
    this.game = game;
    this.look = { yaw: 0, pitch: 0.04 };
    this.zoom = false;
    this.snap = true;
    this.lastYaw = 0;
    this.prevLookYaw = 0;
    this.roll = 0;
    this.gunDir = new THREE.Vector3(0, 0, -1);
    this.muzzlePos = new THREE.Vector3();
  }

  spawn(kind) {
    const game = this.game;
    this.kind = kind;
    const pos = game.playerSpawn(kind);
    const u = game.createUnit({ team: 'ally', kind, pos, yaw: 0, isPlayer: true });
    game.player = u;
    u.throttle = kind === 'jet' ? 0.85 : 0.5;
    u.speed = kind === 'jet' ? 140 : 0;
    u.prevX = pos.x;
    u.prevZ = pos.z;
    this.look.yaw = 0;
    this.look.pitch = kind === 'tank' || kind === 'spaa' ? 0.03 : 0;
    this.prevLookYaw = 0;
    this.roll = 0;
    this.zoom = false;
    this.snap = true;
    game.sfx.engine(kind);
    game.hud.hideDeath();
    game.hud.el.crosshair.style.opacity = '1';
    this.updateCamera(0.016);
    this.snap = false;
  }

  input() {
    return this.game.input;
  }

  moveInput() {
    const inp = this.input();
    const k = inp.keys;
    let fwd = (k['w'] ? 1 : 0) - (k['s'] ? 1 : 0);
    let turn = (k['a'] ? 1 : 0) - (k['d'] ? 1 : 0);
    if (inp.touch.active) {
      fwd += inp.touch.y;
      turn -= inp.touch.x;
    }
    return { fwd: clamp(fwd, -1, 1), turn: clamp(turn, -1, 1) };
  }

  update(dt) {
    const game = this.game;
    const u = game.player;
    if (!u || !u.alive) return;
    const inp = this.input();
    const k = inp.keys;

    u.fireTimer -= dt;
    u.reload -= dt;
    u.rocketCd -= dt;
    u.bombCd -= dt;
    u.mgTimer = (u.mgTimer || 0) - dt;
    u.recoil = Math.max(0, (u.recoil || 0) - dt * 4);

    if (u.kind === 'tank' || u.kind === 'spaa') this.updateGround(u, dt);
    else if (u.kind === 'heli') this.updateHeli(u, dt);
    else this.updateJet(u, dt);

    // weapons
    if (inp.fire || inp.mobileFire) this.firePrimary(u);
    if (k['f'] || inp.mobileMg) this.fireMG(u);
    if (inp.rocket) { this.fireRockets(u); inp.rocket = false; }
    if (inp.bomb) { this.dropBomb(u); inp.bomb = false; }
    if (inp.zoom || this.zoomToggle) this.zoom = true;
    else this.zoom = false;

    // resupply at base
    const baseDist = Math.hypot(u.pos.x, u.pos.z);
    if (baseDist < 300 && Math.abs(u.speed) < 4 && (u.kind === 'tank' || u.kind === 'spaa')) {
      const def = game.defOf(u);
      u.ammo = Math.min(def.ammo, u.ammo + 45 * dt);
      u.hp = Math.min(u.maxHp, u.hp + 22 * dt);
      u.rockets = Math.min(def.rockets || 0, u.rockets + 2 * dt);
      u.bombs = Math.min(def.bombs || 0, u.bombs + 1 * dt);
    }

    u.mesh.updateMatrixWorld(true);
    this.updateWeaponsAim(u, dt);
    this.updateCamera(dt);
    this.updateAimReadout(u);
    this.updateEffects(u, dt);

    // out of bounds
    const r = Math.hypot(u.pos.x, u.pos.z);
    if (r > 2520) {
      game.outsideTimer += dt;
      if (u.isAir) {
        const yawBack = Math.atan2(u.pos.x, u.pos.z);
        this.look.yaw = approachAngle(this.look.yaw, yawBack, 0.5 * dt);
      }
      if (game.outsideTimer > 6) game.onPlayerDamaged(55 * dt, null, u.pos);
    } else {
      game.outsideTimer = Math.max(0, game.outsideTimer - dt * 2);
    }
    game.hud.el.hintLine.textContent = game.outsideTimer > 0.4
      ? '⚠ ВЫ ПОКИДАЕТЕ ЗОНУ БОЕВЫХ ДЕЙСТВИЙ — ВЕРНИТЕСЬ НА КАРТУ'
      : game.defOf(u).hint;
  }

  updateGround(u, dt) {
    const game = this.game;
    const def = game.defOf(u);
    const { fwd, turn } = this.moveInput();
    const speedFactor = 0.35 + 0.65 * Math.min(1, Math.abs(u.speed) / 6);
    u.yaw += turn * def.turn * dt * speedFactor;
    const targetSpeed = fwd >= 0 ? def.speed * fwd : def.reverse * fwd;
    u.speed = approach(u.speed, targetSpeed, 2.8, dt);
    const f = { x: -Math.sin(u.yaw), z: -Math.cos(u.yaw) };
    const nextX = u.pos.x + f.x * u.speed * dt;
    const nextZ = u.pos.z + f.z * u.speed * dt;
    const nh = heightAt(nextX, nextZ);
    if (Math.hypot(nextX, nextZ) < 2520 && !inLake(nextX, nextZ) && nh > -0.5 && nh < 200 && nh - u.pos.y < 2.6) {
      u.pos.x = nextX;
      u.pos.z = nextZ;
    } else {
      u.speed *= 0.3;
    }
    u.pos.y = heightAt(u.pos.x, u.pos.z);
    u.vel.set((u.pos.x - u.prevX) / Math.max(dt, 1e-4), 0, (u.pos.z - u.prevZ) / Math.max(dt, 1e-4));
    u.prevX = u.pos.x;
    u.prevZ = u.pos.z;

    const hF = heightAt(u.pos.x + f.x * 3, u.pos.z + f.z * 3);
    const hB = heightAt(u.pos.x - f.x * 3, u.pos.z - f.z * 3);
    const rx = Math.cos(u.yaw);
    const rz = -Math.sin(u.yaw);
    const hR = heightAt(u.pos.x + rx * 1.8, u.pos.z + rz * 1.8);
    const hL = heightAt(u.pos.x - rx * 1.8, u.pos.z - rz * 1.8);
    u.hullPitch = Math.atan2(hF - hB, 6);
    const roll = Math.atan2(hR - hL, 3.6);
    _e.set(u.hullPitch, u.yaw, roll, 'YXZ');
    _q.setFromEuler(_e);
    u.mesh.quaternion.slerp(_q, 1 - Math.exp(-14 * dt));

    // turret follows the camera
    u.turretYaw = approachAngle(u.turretYaw, this.look.yaw, 3.2 * dt);
    u.gunPitch = approach(u.gunPitch, clamp(this.look.pitch + 0.012, -0.11, 0.34), 4.5, dt);
    if (u.model.turret) u.model.turret.rotation.y = wrapAngle(u.turretYaw - u.yaw);
    if (u.model.gunPivot) u.model.gunPivot.rotation.x = clamp(u.gunPitch - u.hullPitch, -0.13, 0.38);
    if (u.model.barrel) u.model.barrel.position.z = u.recoil * 0.55;
  }

  updateHeli(u, dt) {
    const game = this.game;
    const { fwd, turn } = this.moveInput();
    const k = this.input().keys;
    this.look.yaw += turn * 1.2 * dt;
    this.look.pitch = clamp(this.look.pitch, -0.85, 0.85);
    const yawRate = wrapAngle(this.look.yaw - this.prevLookYaw) / Math.max(dt, 1e-3);
    this.prevLookYaw = this.look.yaw;
    this.roll = approach(this.roll, clamp(yawRate * 0.42, -0.6, 0.6), 4, dt);
    u.yaw = approachAngle(u.yaw, this.look.yaw, 2.2 * dt);
    const pitchVis = clamp(this.look.pitch * 0.5 - fwd * 0.06, -0.42, 0.42);
    _e.set(pitchVis, u.yaw, this.roll, 'YXZ');
    _q.setFromEuler(_e);
    u.mesh.quaternion.slerp(_q, 1 - Math.exp(-6 * dt));

    const up = k[' '] || this.input().touch.up;
    const down = k['shift'] || this.input().touch.down;
    const vyTarget = up ? 20 : down ? -18 : 0;
    u.vy = approach(u.vy, vyTarget, 2.4, dt);
    const fwdSpeed = fwd * 46;
    u.speed = approach(u.speed, fwdSpeed, 2.2, dt);
    const f = { x: -Math.sin(u.yaw), z: -Math.cos(u.yaw) };
    u.pos.x += f.x * u.speed * dt;
    u.pos.z += f.z * u.speed * dt;
    u.pos.y += u.vy * dt + Math.sin(game.time * 1.7) * 0.04;
    u.vel.set(f.x * u.speed, u.vy, f.z * u.speed);
    const ground = heightAt(u.pos.x, u.pos.z);
    if (u.pos.y < ground + 3) {
      u.pos.y = ground + 3;
      if (u.vy < -8) game.onPlayerDamaged(30, null, u.pos);
      u.vy = Math.max(0, u.vy);
    }
    if (u.model.rotor) u.model.rotor.rotation.y += dt * 26;
    if (u.model.tailRotor) u.model.tailRotor.rotation.x += dt * 34;

    // chin gun follows camera pitch
    if (u.model.gunPivot) {
      u.model.gunPivot.rotation.x = clamp(this.look.pitch - pitchVis, -0.55, 0.5);
      u.model.gunPivot.rotation.y = clamp(wrapAngle(this.look.yaw - u.yaw), -0.45, 0.45);
    }
    if (Math.hypot(u.pos.x, u.pos.z) > 2520) {
      u.pos.x *= 0.998;
      u.pos.z *= 0.998;
    }
  }

  updateJet(u, dt) {
    const game = this.game;
    const { fwd, turn } = this.moveInput();
    const k = this.input().keys;
    const boost = k['shift'];
    u.throttle = clamp(u.throttle + fwd * 0.6 * dt, 0.12, 1);
    this.look.yaw += turn * 0.95 * dt;
    this.look.pitch = clamp(this.look.pitch, -1.15, 1.15);
    const yawRate = wrapAngle(this.look.yaw - this.prevLookYaw) / Math.max(dt, 1e-3);
    this.prevLookYaw = this.look.yaw;
    this.roll = approach(this.roll, clamp(yawRate * 0.5, -1.15, 1.15), 5, dt);
    u.yaw = this.look.yaw;
    u.pitch = this.look.pitch;
    u.roll = this.roll;
    _e.set(u.pitch, u.yaw, u.roll, 'YXZ');
    _q.setFromEuler(_e);
    u.mesh.quaternion.slerp(_q, 1 - Math.exp(-7 * dt));

    const fwdV = _fwd.set(0, 0, -1).applyQuaternion(u.mesh.quaternion);
    const targetSpeed = 72 + u.throttle * 95 + (boost ? 52 : 0);
    u.speed = approach(u.speed, targetSpeed, 0.75, dt);
    u.pos.addScaledVector(fwdV, u.speed * dt);
    u.vel.copy(fwdV).multiplyScalar(u.speed);
    if (u.model.afterburners) {
      const on = boost && u.throttle > 0.4;
      for (const a of u.model.afterburners) {
        a.visible = on;
        if (on) a.scale.set(1, 1, 0.8 + Math.random() * 0.7);
      }
    }
    const agl = u.pos.y - heightAt(u.pos.x, u.pos.z);
    if (agl < 3) {
      game.combat.destroy(u, null);
      return;
    }
    if (agl < 45) game.hud.el.hintLine.textContent = '⚠ МАЛАЯ ВЫСОТА — ВЗЯТЬ НА СЕБЯ';
    if (Math.hypot(u.pos.x, u.pos.z) > 2520) {
      u.pos.x *= 0.9985;
      u.pos.z *= 0.9985;
    }
  }

  muzzleWorld(u, out = _m) {
    u.mesh.updateMatrixWorld(true);
    u.model.muzzle.getWorldPosition(out);
    return out;
  }

  gunDirection(u, out = _v) {
    if ((u.kind === 'tank' || u.kind === 'spaa' || u.kind === 'heli') && u.model.gunPivot) {
      u.model.gunPivot.getWorldQuaternion(_q);
      out.set(0, 0, -1).applyQuaternion(_q);
    } else {
      u.mesh.getWorldQuaternion(_q);
      out.set(0, 0, -1).applyQuaternion(_q);
    }
    return out;
  }

  firePrimary(u) {
    const game = this.game;
    const def = game.defOf(u);
    if (u.kind === 'tank') {
      if (u.reload > 0 || u.ammo < 1) return;
      u.ammo -= 1;
      u.reload = def.reload;
      u.recoil = 1;
      const muzzle = this.muzzleWorld(u, _m);
      const dir = this.gunDirection(u, _v);
      game.combat.spawnShell({
        pos: muzzle.clone(), dir: dir.clone(), speed: def.shellSpeed,
        team: u.team, damage: def.shellDamage, owner: u,
      });
      game.sfx.fire('tank');
      game.shake = Math.min(1.4, game.shake + 0.7);
    } else if (u.kind === 'spaa') {
      if (u.fireTimer > 0 || u.ammo < 2) return;
      u.fireTimer = 1 / def.gunRate;
      u.ammo -= 2;
      const muzzle = this.muzzleWorld(u, _m);
      const dir = this.gunDirection(u, _v);
      for (let i = 0; i < 2; i++) {
        game.combat.spawnBullet({
          pos: muzzle.clone(), dir: dir.clone(), speed: def.shellSpeed,
          team: u.team, damage: def.shellDamage, spread: 0.012, owner: u,
        });
      }
      game.effects.muzzle(muzzle, dir, 1.1);
      game.sfx.fire('spaa');
      game.shake = Math.min(1.0, game.shake + 0.12);
    } else if (u.kind === 'heli') {
      if (u.fireTimer > 0 || u.ammo < 1) return;
      u.fireTimer = 1 / def.gunRate;
      u.ammo -= 1;
      const muzzle = this.muzzleWorld(u, _m);
      const dir = this.gunDirection(u, _v);
      game.combat.spawnBullet({
        pos: muzzle.clone(), dir: dir.clone(), speed: def.shellSpeed,
        team: u.team, damage: def.gunDamage, spread: 0.014, owner: u,
      });
      game.effects.muzzle(muzzle, dir, 1.2);
      game.sfx.fire('gun');
    } else if (u.kind === 'jet') {
      if (u.fireTimer > 0 || u.ammo < 2) return;
      u.fireTimer = 1 / def.gunRate;
      u.ammo -= 2;
      const muzzle = this.muzzleWorld(u, _m);
      const dir = this.gunDirection(u, _v);
      const off = _v2.set(1.3, 0, 0).applyQuaternion(u.mesh.quaternion);
      for (let i = 0; i < 2; i++) {
        game.combat.spawnBullet({
          pos: muzzle.clone().addScaledVector(off, i === 0 ? 1 : -1),
          dir: dir.clone(), speed: def.shellSpeed, team: u.team,
          damage: def.gunDamage, spread: 0.008, owner: u,
        });
      }
      game.effects.muzzle(muzzle, dir, 1.2);
      game.sfx.fire('jet');
      game.shake = Math.min(1.0, game.shake + 0.08);
    }
  }

  fireMG(u) {
    const game = this.game;
    if (u.kind !== 'tank' && u.kind !== 'spaa') return;
    if (u.mgTimer > 0 || u.ammo < 1) return;
    u.mgTimer = 1 / 12;
    u.ammo -= 1;
    const muzzle = this.muzzleWorld(u, _m);
    const dir = this.gunDirection(u, _v);
    const origin = muzzle.clone().add(new THREE.Vector3(0.6, 1.0, 0));
    game.combat.spawnBullet({
      pos: origin, dir: dir.clone(), speed: 950, team: u.team,
      damage: 7, spread: 0.02, owner: u,
    });
    game.effects.muzzle(origin, dir, 0.55);
    game.sfx.fire('gun');
  }

  fireRockets(u) {
    const game = this.game;
    if ((u.kind !== 'heli' && u.kind !== 'jet') || u.rocketCd > 0 || u.rockets <= 0) return;
    const dir = this.gunDirection(u, _v);
    const count = u.kind === 'heli' ? 4 : 2;
    u.rocketCd = u.kind === 'heli' ? 2.8 : 3.4;
    for (let i = 0; i < count && u.rockets > 0; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const off = _v2.set(side * (u.kind === 'heli' ? 2.4 : 3.0), u.kind === 'heli' ? -0.6 : -0.25, -1.0).applyQuaternion(u.mesh.quaternion);
      const origin = u.pos.clone().add(off);
      game.combat.spawnRocket({
        pos: origin, dir: dir.clone(), speed: 240, team: u.team,
        damage: u.kind === 'heli' ? 200 : 240, owner: u,
      });
      u.rockets--;
    }
    game.sfx.fire('rocket');
    game.shake = Math.min(1.2, game.shake + 0.2);
  }

  dropBomb(u) {
    const game = this.game;
    if (u.kind !== 'jet' || u.bombs <= 0 || u.bombCd > 0) return;
    u.bombCd = 0.8;
    u.bombs--;
    const pos = u.pos.clone().add(_v2.set(0, -1.2, 0));
    game.combat.spawnBomb({
      pos, vel: new THREE.Vector3(u.vel.x * 0.5, -12, u.vel.z * 0.5),
      team: u.team, damage: 700, owner: u,
    });
    game.sfx.ping();
  }

  updateWeaponsAim(u, dt) {
    // handled in movement for turret; nothing extra here
  }

  updateCamera(dt) {
    const game = this.game;
    const u = game.player;
    const cam = game.camera;
    if (!u) return;
    const zoomed = this.zoom;
    if (u.kind === 'tank' || u.kind === 'spaa') {
      const target = _v2.set(u.pos.x, u.pos.y + 3.0, u.pos.z);
      const dist = zoomed ? 10 : 23;
      const cp = Math.cos(this.look.pitch);
      const sp = Math.sin(this.look.pitch);
      const desired = _v.set(
        target.x + Math.sin(this.look.yaw) * cp * dist,
        target.y - sp * dist + 5.2,
        target.z + Math.cos(this.look.yaw) * cp * dist,
      );
      const gh = heightAt(desired.x, desired.z) + 2.4;
      if (desired.y < gh) desired.y = gh;
      const k = this.snap ? 1 : 1 - Math.exp(-11 * dt);
      cam.position.lerp(desired, k);
      cam.up.set(0, 1, 0);
      const dir = _fwd.set(
        -Math.sin(this.look.yaw) * Math.cos(this.look.pitch),
        Math.sin(this.look.pitch),
        -Math.cos(this.look.yaw) * Math.cos(this.look.pitch),
      );
      cam.lookAt(cam.position.x + dir.x * 500, cam.position.y + dir.y * 500, cam.position.z + dir.z * 500);
      this.setFov(zoomed ? game.defOf(u).zoomFov : 62, dt);
    } else {
      const isHeli = u.kind === 'heli';
      const dist = isHeli ? (zoomed ? 14 : 21) : (zoomed ? 15 : 22);
      const height = isHeli ? (zoomed ? 6 : 6.8) : (zoomed ? 3.2 : 5.2);
      u.mesh.getWorldQuaternion(_q);
      const fwd = _fwd.set(0, 0, -1).applyQuaternion(_q);
      const up = _up.set(0, 1, 0).applyQuaternion(_q);
      const desired = _v.set(
        u.pos.x - fwd.x * dist + up.x * height,
        u.pos.y - fwd.y * dist + up.y * height,
        u.pos.z - fwd.z * dist + up.z * height,
      );
      const gh = heightAt(desired.x, desired.z) + 3;
      if (desired.y < gh) desired.y = gh;
      cam.position.copy(desired);
      cam.up.lerp(up, this.snap ? 1 : 1 - Math.exp(-6 * dt)).normalize();
      cam.lookAt(
        u.pos.x + fwd.x * 140 + up.x * 2,
        u.pos.y + fwd.y * 140 + up.y * 2,
        u.pos.z + fwd.z * 140 + up.z * 2,
      );
      this.setFov(zoomed ? game.defOf(u).zoomFov : (isHeli ? 66 : (u.throttle > 0.9 ? 74 : 68)), dt);
    }
    if (game.shake > 0.001) {
      const s = game.shake;
      cam.position.x += (Math.random() - 0.5) * s * 0.5;
      cam.position.y += (Math.random() - 0.5) * s * 0.5;
      cam.position.z += (Math.random() - 0.5) * s * 0.5;
      cam.rotateZ((Math.random() - 0.5) * s * 0.004);
    }
    this.snap = false;
  }

  setFov(target, dt) {
    const cam = this.game.camera;
    if (Math.abs(cam.fov - target) < 0.05) return;
    cam.fov = approach(cam.fov, target, 10, dt);
    cam.updateProjectionMatrix();
  }

  updateAimReadout(u) {
    const game = this.game;
    const cam = game.camera;
    const muzzle = this.muzzleWorld(u, _m);
    const dir = this.gunDirection(u, _v);
    this.gunDir.copy(dir);
    this.muzzlePos.copy(muzzle);
    const point = _v2.copy(muzzle).addScaledVector(dir, 1200);
    _proj.copy(point).project(cam);
    const w = window.innerWidth;
    const h = window.innerHeight;
    const behind = _proj.z > 1;
    let x = (_proj.x * 0.5 + 0.5) * w;
    let y = (-_proj.y * 0.5 + 0.5) * h;
    const visible = !behind && x > 20 && x < w - 20 && y > 20 && y < h - 20;
    game.crosshairScreen = { x, y, visible };

    // range to target or ground
    let range = 0;
    let nearest = null;
    let nd = Infinity;
    const camDir = cam.getWorldDirection(_fwd);
    for (const t of game.units) {
      if (!t.alive || t.team === u.team) continue;
      const dx = t.pos.x - u.pos.x;
      const dy = t.pos.y - u.pos.y;
      const dz = t.pos.z - u.pos.z;
      const d = Math.hypot(dx, dy, dz);
      if (d > 2600 || d > nd) continue;
      const dot = (dx * dir.x + dy * dir.y + dz * dir.z) / Math.max(d, 0.1);
      if (dot < 0.9) continue;
      nd = d;
      nearest = t;
    }
    if (nearest) {
      range = nd;
      game.leadScreen = this.computeLead(u, nearest);
    } else {
      game.leadScreen = null;
      if (camDir.y < -0.04) {
        const t = (cam.position.y - heightAt(cam.position.x, cam.position.z)) / -camDir.y;
        range = t;
      } else {
        range = 1600;
      }
    }
    game.rangeMeters = range;
    game.nearestTarget = nearest;
  }

  computeLead(u, target) {
    const game = this.game;
    const def = game.defOf(u);
    if (!u.isAir && !target.isAir) return null;
    const dist = u.pos.distanceTo(target.pos);
    if (dist > 1500) return null;
    const t = dist / def.shellSpeed;
    const p = _v2.set(
      target.pos.x + target.vel.x * t,
      target.pos.y + (target.vel.y || 0) * t,
      target.pos.z + target.vel.z * t,
    );
    _proj.copy(p).project(game.camera);
    if (_proj.z > 1) return null;
    const x = (_proj.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-_proj.y * 0.5 + 0.5) * window.innerHeight;
    if (x < 0 || x > window.innerWidth || y < 0 || y > window.innerHeight) return null;
    return { x, y, visible: true };
  }

  updateEffects(u, dt) {
    const game = this.game;
    // damage smoke
    if (u.hp / u.maxHp < 0.45 && Math.random() < dt * 14) {
      const p = u.pos.clone();
      p.y += u.isAir ? 0 : 1.8;
      game.effects.smokePuff(p, u.isAir ? 0.8 : 0.5, true);
    }
    if (u.kind === 'tank' && Math.abs(u.speed) > 6 && Math.random() < dt * 12) {
      const back = _v2.set(0, 0, 3.6).applyQuaternion(u.mesh.quaternion).add(u.pos);
      game.effects.smokePuff(back, 0.18);
    }
    if (u.kind === 'jet' && u.throttle > 0.4 && Math.random() < dt * 20) {
      const p = u.pos.clone().addScaledVector(this.gunDir, -5);
      game.effects.smokePuff(p, 0.3);
    }
  }
}
