import * as THREE from 'three';
import { heightAt, inLake, CAPS, clamp } from './terrain.js';

const _v = new THREE.Vector3();
const _m = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _fwd = new THREE.Vector3();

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
function forwardOf(yaw) {
  return { x: -Math.sin(yaw), z: -Math.cos(yaw) };
}

export class AI {
  constructor(game) {
    this.game = game;
  }

  update(dt) {
    const game = this.game;
    for (const u of game.units) {
      if (!u.alive || u.isPlayer) continue;
      u.aiTimer -= dt;
      if (u.isAir) this.updateAir(u, dt);
      else if (u.kind === 'aa') this.updateStaticAA(u, dt);
      else this.updateGround(u, dt);
      if (u.fireTimer > 0) u.fireTimer -= dt;
      if (u.reload > 0) u.reload -= dt;
      if (u.rocketCd > 0) u.rocketCd -= dt;
    }
  }

  pickTarget(u) {
    const game = this.game;
    let best = null;
    let bestScore = Infinity;
    for (const t of game.units) {
      if (!t.alive || t.team === u.team) continue;
      const dist = u.pos.distanceTo(t.pos);
      if (dist > (u.isAir ? 2600 : 1500)) continue;
      let score = dist;
      if (u.isAir) {
        if (t.isAir) score *= 0.55;
        else score *= 1.6;
      } else {
        if (t.isAir) continue;
        if (t.isPlayer) score *= 0.85;
      }
      if (t.isPlayer) score *= 0.9;
      if (score < bestScore) { bestScore = score; best = t; }
    }
    return best;
  }

  muzzleWorld(u, out = _m) {
    u.mesh.updateMatrixWorld(true);
    u.model.muzzle.getWorldPosition(out);
    return out;
  }

  updateGround(u, dt) {
    const game = this.game;
    const def = game.defOf(u);
    if (u.aiTimer <= 0 || !u.target || !u.target.alive) {
      u.target = this.pickTarget(u);
      u.aiTimer = 1.6 + Math.random() * 1.8;
    }
    const t = u.target;

    // choose destination
    let destX, destZ, fighting = false;
    if (t) {
      const dist = Math.hypot(t.pos.x - u.pos.x, t.pos.z - u.pos.z);
      if (dist < 900) {
        fighting = true;
        destX = t.pos.x;
        destZ = t.pos.z;
      }
    }
    if (!t || !fighting) {
      const caps = CAPS.filter((c) => game.caps[c.id].owner !== u.team);
      let best = null;
      let bd = Infinity;
      for (const c of caps) {
        const d = Math.hypot(c.x - u.pos.x, c.z - u.pos.z);
        if (d < bd) { bd = d; best = c; }
      }
      if (!best) best = CAPS[Math.floor(Math.random() * CAPS.length)];
      destX = best.x;
      destZ = best.z;
      if (Math.hypot(destX - u.pos.x, destZ - u.pos.z) < 90) {
        // hold near the point
        destX = u.pos.x + (Math.random() - 0.5) * 30;
        destZ = u.pos.z + (Math.random() - 0.5) * 30;
      }
    }

    const dx = destX - u.pos.x;
    const dz = destZ - u.pos.z;
    const dist = Math.hypot(dx, dz);
    let desiredYaw = Math.atan2(-dx, -dz);
    const turnRate = def.turn * 0.55;
    u.yaw = approachAngle(u.yaw, desiredYaw, turnRate * dt);

    let targetSpeed = 0;
    if (!fighting || dist > 380) targetSpeed = def.speed * 0.72;
    if (fighting && dist < 300) targetSpeed = def.speed * 0.25;
    if (u.avoid > 0) {
      u.avoid -= dt;
      u.yaw += 1.4 * dt;
      targetSpeed = def.speed * 0.4;
    }
    u.speed = approach(u.speed, targetSpeed, 2.2, dt);
    const f = forwardOf(u.yaw);
    const nextX = u.pos.x + f.x * u.speed * dt;
    const nextZ = u.pos.z + f.z * u.speed * dt;
    const nh = heightAt(nextX, nextZ);
    const r = Math.hypot(nextX, nextZ);
    if (r > 2450 || inLake(nextX, nextZ) || nh < -0.5 || nh > 180 || nh - u.pos.y > 2.4) {
      u.avoid = 0.7;
      u.speed *= 0.5;
    } else {
      u.pos.x = nextX;
      u.pos.z = nextZ;
    }

    this.groundTransform(u, dt);
    u.vel.set((u.pos.x - (u.prevX ?? u.pos.x)) / Math.max(dt, 1e-4), 0, (u.pos.z - (u.prevZ ?? u.pos.z)) / Math.max(dt, 1e-4));
    u.prevX = u.pos.x; u.prevZ = u.pos.z;

    // turret and fire
    if (t) {
      const muzzle = this.muzzleWorld(u);
      const mdx = t.pos.x - muzzle.x;
      const mdy = (t.pos.y + (t.isAir ? 0 : 1.8)) - muzzle.y;
      const mdz = t.pos.z - muzzle.z;
      const mdist = Math.hypot(mdx, mdy, mdz);
      const flight = mdist / 650;
      const leadX = t.pos.x + t.vel.x * flight;
      const leadY = t.pos.y + (t.isAir ? 0 : 1.8) + (t.vel.y || 0) * flight;
      const leadZ = t.pos.z + t.vel.z * flight;
      const ldx = leadX - muzzle.x;
      const ldy = leadY - muzzle.y;
      const ldz = leadZ - muzzle.z;
      const ldist = Math.hypot(ldx, ldy, ldz);
      const desiredTurret = Math.atan2(-ldx, -ldz);
      const desiredPitch = Math.asin(clamp(ldy / Math.max(ldist, 0.1), -1, 1)) + 0.5 * 9.81 * ldist / (650 * 650);
      u.turretYaw = approachAngle(u.turretYaw, desiredTurret, 1.7 * dt);
      u.gunPitch = approach(u.gunPitch, desiredPitch, 2.6, dt);
      const localYaw = wrapAngle(u.turretYaw - u.yaw);
      if (u.model.turret) u.model.turret.rotation.y = localYaw;
      if (u.model.gunPivot) u.model.gunPivot.rotation.x = clamp(u.gunPitch - (u.hullPitch || 0), -0.12, 0.42);
      const aligned = Math.abs(wrapAngle(desiredTurret - u.turretYaw)) < 0.08;
      if (aligned && mdist < 1150 && u.reload <= 0) {
        u.reload = 5.8 + Math.random() * 1.6;
        const dir = _v.set(ldx, ldy, ldz).normalize().clone();
        const dmg = u.kind === 'tank' ? 230 : 60;
        if (u.kind === 'spaa') {
          game.combat.spawnBullet({ pos: muzzle.clone(), dir, speed: 900, team: u.team, damage: 12, spread: 0.02, owner: u });
          u.reload = 0.25;
        } else {
          game.combat.spawnShell({ pos: muzzle.clone(), dir, speed: 650, team: u.team, damage: dmg, owner: u });
          game.sfx.fire('tank', game.volumeAt(u.pos) * 0.8);
        }
      }
    }
  }

  groundTransform(u, dt) {
    const h = heightAt(u.pos.x, u.pos.z);
    u.pos.y = h;
    const f = forwardOf(u.yaw);
    const rx = Math.cos(u.yaw);
    const rz = -Math.sin(u.yaw);
    const hF = heightAt(u.pos.x + f.x * 3, u.pos.z + f.z * 3);
    const hB = heightAt(u.pos.x - f.x * 3, u.pos.z - f.z * 3);
    const hR = heightAt(u.pos.x + rx * 1.8, u.pos.z + rz * 1.8);
    const hL = heightAt(u.pos.x - rx * 1.8, u.pos.z - rz * 1.8);
    const pitch = Math.atan2(hF - hB, 6);
    const roll = Math.atan2(hR - hL, 3.6);
    u.hullPitch = pitch;
    _e.set(pitch, u.yaw, roll, 'YXZ');
    _q.setFromEuler(_e);
    u.mesh.quaternion.slerp(_q, 1 - Math.exp(-8 * dt));
  }

  updateStaticAA(u, dt) {
    const game = this.game;
    if (u.aiTimer <= 0) {
      let best = null;
      let bd = Infinity;
      for (const t of game.units) {
        if (!t.alive || t.team === u.team || !t.isAir) continue;
        const d = u.pos.distanceTo(t.pos);
        if (d < 1900 && d < bd) { bd = d; best = t; }
      }
      u.target = best;
      u.aiTimer = 0.8;
    }
    const t = u.target;
    if (t && t.alive) {
      const muzzle = this.muzzleWorld(u);
      const dist = Math.hypot(t.pos.x - muzzle.x, t.pos.y - muzzle.y, t.pos.z - muzzle.z);
      const flight = dist / 330;
      const px = t.pos.x + t.vel.x * flight;
      const py = t.pos.y + (t.vel.y || 0) * flight;
      const pz = t.pos.z + t.vel.z * flight;
      const dx = px - muzzle.x;
      const dy = py - muzzle.y;
      const dz = pz - muzzle.z;
      const desiredYaw = Math.atan2(-dx, -dz);
      const desiredPitch = Math.asin(clamp(dy / Math.max(dist, 1), -1, 1));
      u.turretYaw = approachAngle(u.turretYaw, desiredYaw, 2.4 * dt);
      u.gunPitch = approach(u.gunPitch, desiredPitch, 3.2, dt);
      if (u.model.turret) u.model.turret.rotation.y = wrapAngle(u.turretYaw - u.yaw);
      if (u.model.gunPivot) u.model.gunPivot.rotation.x = clamp(u.gunPitch, -0.2, 1.2);
      const aligned = Math.abs(wrapAngle(desiredYaw - u.turretYaw)) < 0.15;
      if (aligned && u.fireTimer <= 0 && dist < 1800) {
        u.fireTimer = 0.75;
        const spread = 12 + dist * 0.012;
        const aim = _v.set(
          px + (Math.random() - 0.5) * spread,
          py + (Math.random() - 0.5) * spread,
          pz + (Math.random() - 0.5) * spread,
        );
        const dir = aim.clone().sub(muzzle).normalize();
        game.combat.spawnFlak({
          pos: muzzle.clone(), dir, speed: 330, team: u.team, damage: 48,
          fuse: Math.max(0.3, dist / 330), radius: 30, owner: u,
        });
        game.sfx.fire('aa', game.volumeAt(u.pos) * 0.9);
      }
    } else {
      u.turretYaw += dt * 0.35;
      if (u.model.turret) u.model.turret.rotation.y = wrapAngle(u.turretYaw - u.yaw);
      u.gunPitch = approach(u.gunPitch, 0.35, 1.2, dt);
      if (u.model.gunPivot) u.model.gunPivot.rotation.x = u.gunPitch;
    }
  }

  updateAir(u, dt) {
    const game = this.game;
    const isHeli = u.kind === 'heli';
    if (u.aiTimer <= 0 || !u.target || !u.target.alive) {
      u.target = this.pickTarget(u);
      u.aiTimer = 2.2 + Math.random() * 2;
    }
    const t = u.target;
    const ground = heightAt(u.pos.x, u.pos.z);
    const agl = u.pos.y - ground;

    let desiredX = 0, desiredY = 0, desiredZ = -1;
    let dist = 3000;
    let aimPoint = null;

    if (t) {
      dist = u.pos.distanceTo(t.pos);
      const flight = dist / 950;
      aimPoint = _v.set(
        t.pos.x + t.vel.x * flight,
        t.pos.y + (t.vel.y || 0) * flight + (t.isAir ? 0 : 1.8),
        t.pos.z + t.vel.z * flight,
      );
      desiredX = aimPoint.x - u.pos.x;
      desiredY = aimPoint.y - u.pos.y;
      desiredZ = aimPoint.z - u.pos.z;
      const len = Math.hypot(desiredX, desiredY, desiredZ) || 1;
      desiredX /= len; desiredY /= len; desiredZ /= len;

      if (!isHeli && dist < 230) {
        // break off to avoid ramming
        desiredX += -desiredZ * 1.4;
        desiredZ += desiredX * 1.4;
        desiredY += 0.25;
      }
      if (isHeli) {
        if (dist < 420) { desiredX *= -0.6; desiredZ *= -0.6; }
        desiredY = clamp(desiredY, -0.25, 0.25);
      }
    } else {
      desiredX = -u.pos.x;
      desiredZ = -u.pos.z;
      desiredY = 0;
      const len = Math.hypot(desiredX, desiredZ) || 1;
      desiredX /= len; desiredZ /= len;
    }

    // terrain avoidance
    if (agl < 110) {
      desiredY += (110 - agl) * 0.02 + 0.25;
    }
    if (isHeli) {
      const targetAlt = ground + 85 + Math.sin(game.time * 0.4 + u.id) * 12;
      u.pos.y = approach(u.pos.y, targetAlt, 0.8, dt);
      desiredY = 0;
    }
    const dl = Math.hypot(desiredX, desiredY, desiredZ) || 1;
    desiredX /= dl; desiredY /= dl; desiredZ /= dl;

    const desiredYaw = Math.atan2(-desiredX, -desiredZ);
    const desiredPitch = Math.asin(clamp(desiredY, -0.85, 0.85));
    u.yaw = approachAngle(u.yaw, desiredYaw, (isHeli ? 1.5 : 1.35) * dt);
    u.pitch = approach(u.pitch, desiredPitch, (isHeli ? 1.8 : 2.2), dt);
    const yawRate = wrapAngle(u.yaw - u.lastYaw) / Math.max(dt, 1e-3);
    u.lastYaw = u.yaw;
    const rollTarget = clamp(-yawRate * 0.45, -1.0, 1.0);
    u.roll = approach(u.roll, rollTarget, 4, dt);

    _e.set(u.pitch, u.yaw, u.roll, 'YXZ');
    _q.setFromEuler(_e);
    u.mesh.quaternion.slerp(_q, 1 - Math.exp(-4 * dt));

    const fwd = _fwd.set(0, 0, -1).applyQuaternion(u.mesh.quaternion);
    const targetSpeed = isHeli ? (t && dist > 380 ? 34 : 8) : 135;
    u.speed = approach(u.speed, targetSpeed, isHeli ? 1.6 : 0.5, dt);
    u.pos.addScaledVector(fwd, u.speed * dt);
    u.vel.copy(fwd).multiplyScalar(u.speed);

    if (isHeli) {
      if (u.pos.y < ground + 6) { u.pos.y = ground + 6; }
    } else if (agl < 4) {
      game.combat.destroy(u, null);
      return;
    }

    // boundary steering
    const rr = Math.hypot(u.pos.x, u.pos.z);
    if (rr > 2500) {
      u.pos.x *= 0.999;
      u.pos.z *= 0.999;
    }

    // guns
    if (t && t.alive && u.fireTimer <= 0) {
      const muzzle = this.muzzleWorld(u);
      const aim = aimPoint || t.pos;
      const dx = aim.x - muzzle.x;
      const dy = aim.y - muzzle.y;
      const dz = aim.z - muzzle.z;
      const ad = Math.hypot(dx, dy, dz);
      const dir = _v.set(dx, dy, dz).normalize();
      const angle = fwd.angleTo(dir);
      if (ad < 1050 && angle < 0.14) {
        u.fireTimer = isHeli ? 0.14 : 0.09;
        game.combat.spawnBullet({
          pos: muzzle.clone(), dir: dir.clone(), speed: 900, team: u.team,
          damage: isHeli ? 10 : 7, spread: 0.02, owner: u,
        });
        game.sfx.fire(isHeli ? 'gun' : 'jet', game.volumeAt(u.pos) * 0.6);
      }
      if (u.rocketCd <= 0 && ad < 1000 && angle < 0.22 && (t.isAir ? dist < 700 : true)) {
        u.rocketCd = 7 + Math.random() * 4;
        const side = Math.random() < 0.5 ? -1 : 1;
        const off = _m.set(side * (isHeli ? 2.4 : 3.0), isHeli ? -0.6 : -0.25, -1.2).applyQuaternion(u.mesh.quaternion);
        const origin = u.pos.clone().add(off);
        game.combat.spawnRocket({
          pos: origin, dir: dir.clone(), speed: 230, team: u.team,
          damage: isHeli ? 180 : 220, owner: u,
        });
        game.sfx.fire('rocket', game.volumeAt(u.pos));
      }
    }
  }
}
