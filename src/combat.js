import * as THREE from 'three';
import { heightAt } from './terrain.js';

const _seg = { x: 0, y: 0, z: 0 };

function segSphere(p0, p1, cx, cy, cz, r) {
  const dx = p1.x - p0.x;
  const dy = p1.y - p0.y;
  const dz = p1.z - p0.z;
  const fx = p0.x - cx;
  const fy = p0.y - cy;
  const fz = p0.z - cz;
  const a = dx * dx + dy * dy + dz * dz;
  const cc = fx * fx + fy * fy + fz * fz - r * r;
  if (cc <= 0) return true;
  if (a < 1e-8) return false;
  const b = 2 * (fx * dx + fy * dy + fz * dz);
  let t = -b / (2 * a);
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  const x = fx + dx * t;
  const y = fy + dy * t;
  const z = fz + dz * t;
  return x * x + y * y + z * z <= r * r;
}

export class Combat {
  constructor(game) {
    this.game = game;
    this.reset();
  }

  reset() {
    this.bullets = [];
    this.shells = [];
    this.rockets = [];
    this.bombs = [];
    this.flak = [];
  }

  spawnBullet({ pos, dir, speed = 900, team, damage = 5, spread = 0, owner = null, life = 2.6, scale = 1 }) {
    const v = dir.clone().normalize();
    if (spread > 0) {
      v.x += (Math.random() - 0.5) * spread;
      v.y += (Math.random() - 0.5) * spread;
      v.z += (Math.random() - 0.5) * spread;
      v.normalize();
    }
    this.bullets.push({
      pos: pos.clone(), prev: pos.clone(), vel: v.multiplyScalar(speed),
      team, damage, life, owner, scale,
    });
    if (this.bullets.length > 420) this.bullets.shift();
  }

  spawnShell({ pos, dir, speed = 700, team, damage = 400, owner = null }) {
    const v = dir.clone().normalize().multiplyScalar(speed);
    this.shells.push({ pos: pos.clone(), prev: pos.clone(), vel: v, team, damage, life: 7, owner });
    this.game.effects.muzzle(pos, dir, 1.7);
    if (this.shells.length > 50) this.shells.shift();
  }

  spawnRocket({ pos, dir, speed = 220, team, damage = 220, owner = null }) {
    const v = dir.clone().normalize().multiplyScalar(speed);
    this.rockets.push({
      pos: pos.clone(), prev: pos.clone(), vel: v, team, damage, life: 6, owner,
      smoke: 0, gravity: 2.5,
    });
    if (this.rockets.length > 40) this.rockets.shift();
  }

  spawnBomb({ pos, vel, team, damage = 650, owner = null }) {
    this.bombs.push({
      pos: pos.clone(), prev: pos.clone(), vel: vel.clone(), team, damage, life: 20, owner,
    });
  }

  spawnFlak({ pos, dir, speed = 320, team, damage = 52, fuse = 2, radius = 32, owner = null }) {
    const v = dir.clone().normalize().multiplyScalar(speed);
    this.flak.push({
      pos: pos.clone(), prev: pos.clone(), vel: v, team, damage, life: fuse + 0.1,
      fuse, radius, owner,
    });
    if (this.flak.length > 80) this.flak.shift();
  }

  hitCenter(u) {
    if (u.isAir) return { x: u.pos.x, y: u.pos.y, z: u.pos.z };
    return { x: u.pos.x, y: u.pos.y + (u.kind === 'aa' ? 1.4 : 1.8), z: u.pos.z };
  }

  radiusOf(u) {
    return u.radius;
  }

  splash(pos, radius, damage, team, attacker, airOnly = false, groundScale = 1) {
    for (const u of this.game.units) {
      if (!u.alive || u.team === team) continue;
      if (airOnly && !u.isAir) continue;
      const c = this.hitCenter(u);
      const d = Math.hypot(c.x - pos.x, c.y - pos.y, c.z - pos.z);
      if (d < radius) {
        const falloff = 1 - (d / radius) * 0.65;
        this.damage(u, damage * falloff * (u.isAir ? 1 : groundScale), attacker, pos);
      }
    }
  }

  update(dt) {
    const game = this.game;
    const units = game.units;

    // bullets
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i];
      b.prev.copy(b.pos);
      b.pos.addScaledVector(b.vel, dt);
      b.life -= dt;
      if (b.life <= 0) { this.bullets.splice(i, 1); continue; }
      if (b.pos.y < heightAt(b.pos.x, b.pos.z)) {
        game.effects.spark(b.pos);
        game.effects.smokePuff(b.pos, 0.25);
        this.bullets.splice(i, 1);
        continue;
      }
      let hit = false;
      for (const u of units) {
        if (!u.alive || u.team === b.team) continue;
        const c = this.hitCenter(u);
        if (segSphere(b.prev, b.pos, c.x, c.y, c.z, this.radiusOf(u))) {
          game.effects.spark(b.pos, u.isAir ? 0xffd090 : 0xffe0a0);
          this.damage(u, b.damage, b.owner, b.pos);
          hit = true;
          break;
        }
      }
      if (hit) this.bullets.splice(i, 1);
    }

    // shells
    for (let i = this.shells.length - 1; i >= 0; i--) {
      const s = this.shells[i];
      s.prev.copy(s.pos);
      s.vel.y -= 9.81 * dt;
      s.pos.addScaledVector(s.vel, dt);
      s.life -= dt;
      if (s.life <= 0) { this.shells.splice(i, 1); continue; }
      let hit = false;
      for (const u of units) {
        if (!u.alive || u.team === s.team) continue;
        const c = this.hitCenter(u);
        if (segSphere(s.prev, s.pos, c.x, c.y, c.z, this.radiusOf(u) + 0.5)) {
          game.effects.explosion(s.pos, 1.5);
          game.sfx.explosion(0.8, game.volumeAt(s.pos));
          this.splash(s.pos, 8, s.damage * 0.4, s.team, s.owner);
          this.damage(u, s.damage, s.owner, s.pos);
          hit = true;
          break;
        }
      }
      if (hit) { this.shells.splice(i, 1); continue; }
      const g = heightAt(s.pos.x, s.pos.z);
      if (s.pos.y < g) {
        s.pos.y = g;
        game.effects.explosion(s.pos, 1.6);
        game.sfx.explosion(0.8, game.volumeAt(s.pos));
        this.splash(s.pos, 9, s.damage * 0.45, s.team, s.owner);
        this.shells.splice(i, 1);
      }
    }

    // rockets
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.prev.copy(r.pos);
      r.vel.y -= r.gravity * dt;
      r.pos.addScaledVector(r.vel, dt);
      r.life -= dt;
      r.smoke -= dt;
      if (r.smoke <= 0) {
        r.smoke = 0.03;
        game.effects.smokePuff(r.pos, 0.28);
      }
      if (r.life <= 0) { this.rockets.splice(i, 1); continue; }
      let hit = false;
      for (const u of units) {
        if (!u.alive || u.team === r.team) continue;
        const c = this.hitCenter(u);
        if (segSphere(r.prev, r.pos, c.x, c.y, c.z, this.radiusOf(u) + 3)) {
          game.effects.explosion(r.pos, 2.1);
          game.sfx.explosion(1.2, game.volumeAt(r.pos));
          this.splash(r.pos, 13, r.damage, r.team, r.owner);
          hit = true;
          break;
        }
      }
      if (hit) { this.rockets.splice(i, 1); continue; }
      const g = heightAt(r.pos.x, r.pos.z);
      if (r.pos.y < g) {
        r.pos.y = g;
        game.effects.explosion(r.pos, 2.1);
        game.sfx.explosion(1.2, game.volumeAt(r.pos));
        this.splash(r.pos, 14, r.damage, r.team, r.owner);
        this.rockets.splice(i, 1);
      }
    }

    // bombs
    for (let i = this.bombs.length - 1; i >= 0; i--) {
      const b = this.bombs[i];
      b.prev.copy(b.pos);
      b.vel.y -= 9.81 * dt;
      b.pos.addScaledVector(b.vel, dt);
      b.life -= dt;
      if (b.life <= 0) { this.bombs.splice(i, 1); continue; }
      const g = heightAt(b.pos.x, b.pos.z);
      if (b.pos.y < g) {
        b.pos.y = g;
        game.effects.explosion(b.pos, 3.6);
        game.sfx.explosion(2.2, game.volumeAt(b.pos));
        this.splash(b.pos, 34, b.damage, b.team, b.owner);
        this.bombs.splice(i, 1);
      }
    }

    // flak
    for (let i = this.flak.length - 1; i >= 0; i--) {
      const f = this.flak[i];
      f.prev.copy(f.pos);
      f.pos.addScaledVector(f.vel, dt);
      f.fuse -= dt;
      f.life -= dt;
      if (f.fuse <= 0 || f.life <= 0) {
        game.effects.explosion(f.pos, 1.25);
        game.effects.smokePuff(f.pos, 0.8, true);
        game.sfx.explosion(0.6, game.volumeAt(f.pos) * 0.7);
        this.splash(f.pos, f.radius, f.damage, f.team, f.owner, true);
        this.flak.splice(i, 1);
        continue;
      }
      if (f.pos.y < heightAt(f.pos.x, f.pos.z)) {
        game.effects.smokePuff(f.pos, 0.5, true);
        this.flak.splice(i, 1);
      }
    }
  }

  damage(u, amount, attacker, hitPos) {
    if (!u.alive) return;
    const dealt = Math.min(amount, amount + u.hp);
    u.hp -= amount;
    u.lastHitTime = this.game.time;
    if (attacker && attacker.isPlayer) {
      this.game.onHitmarker(amount);
      this.game.stats.damage += Math.max(0, dealt);
    }
    if (u.isPlayer) {
      this.game.onPlayerDamaged(amount, attacker, hitPos);
    } else if (u.hp > 0 && u.hp / u.maxHp < 0.5 && !u.isAir) {
      this.game.effects.spark(hitPos || u.pos, 0xffc060);
    }
    if (u.hp <= 0) this.destroy(u, attacker);
  }

  destroy(u, attacker) {
    if (!u.alive) return;
    u.hp = 0;
    u.alive = false;
    u.mesh.visible = false;
    const c = u.pos.clone();
    if (!u.isAir) c.y += 1.5;
    const scale = u.isAir ? 2.5 : 2.1;
    this.game.effects.explosion(c, scale);
    this.game.sfx.explosion(scale, this.game.volumeAt(c));
    // secondary puffs
    for (let i = 0; i < 4; i++) this.game.effects.smokePuff(c, 1.2, true);
    this.game.onUnitKilled(u, attacker);
  }

  getRenderLists() {
    const ally = [];
    const enemy = [];
    for (const b of this.bullets) (b.team === 'ally' ? ally : enemy).push(b);
    for (const f of this.flak) (f.team === 'ally' ? ally : enemy).push(f);
    const shells = this.shells.slice();
    for (const b of this.bombs) shells.push(b);
    return { ally, enemy, shells, rockets: this.rockets };
  }
}
