import * as THREE from 'three';
import { PartBuilder, vertexMat, clamp, rand, SEA_LEVEL, WORLD } from './util.js';

const Z_AXIS = new THREE.Vector3(0, 0, -1);
const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _q = new THREE.Quaternion();

function missileGeometry() {
  const b = new PartBuilder();
  b.cyl(.075, .11, 1.9, 7, 0xd9d6c6, [0, 0, 0], [Math.PI / 2, 0, 0]);
  b.cone(.11, .38, 7, 0x9f3f33, [0, 0, -1.13], [-Math.PI / 2, 0, 0]);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    b.box(.22, .018, .34, 0x4b5354, [Math.sin(a) * .16, Math.cos(a) * .16, .72], [0, 0, a]);
  }
  return b.merge();
}

const MISSILE_GEO = missileGeometry();
const FLARE_GEO = new THREE.SphereGeometry(.19, 6, 4);

function launcherModel() {
  const group = new THREE.Group();
  const b = new PartBuilder();
  b.cyl(.7, .95, .24, 10, 0x4d554e, [0, .12, 0]);
  b.cyl(.11, .13, 1.55, 7, 0x4c5352, [0, .95, 0]);
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * Math.PI * 2;
    b.box(.09, 1.35, .09, 0x59615e, [Math.cos(a) * .56, .7, Math.sin(a) * .56], [Math.sin(a) * .27, 0, -Math.cos(a) * .27]);
  }
  b.box(.34, .25, .42, 0x2d3737, [0, 1.55, 0]);
  b.box(.5, .16, .5, 0x3c4848, [0, 1.32, 0]);
  // Optics / warning strobe.
  b.box(.3, .18, .16, 0x1d2728, [0, 1.72, .24]);
  b.sphere(.06, 0x7ed5ff, [0, 1.74, .32], 6);
  const rigid = b.mesh(vertexMat());
  group.add(rigid);

  const pivot = new THREE.Group();
  pivot.position.set(0, 1.55, 0);
  const tb = new PartBuilder();
  tb.cyl(.19, .22, 1.35, 9, 0x4a5a43, [0, .05, 0], [Math.PI / 2, 0, 0]);
  tb.cyl(.25, .25, .11, 9, 0x252d29, [0, .05, -.71], [Math.PI / 2, 0, 0]);
  tb.cyl(.24, .24, .1, 9, 0x252d29, [0, .05, .7], [Math.PI / 2, 0, 0]);
  tb.box(.22, .2, .35, 0x36423a, [0, -.2, -.2]);
  tb.box(.08, .25, .08, 0x2a322e, [.24, -.05, .1]);
  tb.sphere(.055, 0x7ed5ff, [.18, .23, -.58], 6);
  const tube = tb.mesh(vertexMat());
  pivot.add(tube);
  const loaded = new THREE.Mesh(MISSILE_GEO, new THREE.MeshStandardMaterial({ color: 0xd9d6c6, roughness: .55, metalness: .25 }));
  loaded.position.set(0, .05, -.95);
  pivot.add(loaded);
  group.add(pivot);
  return { group, pivot, loaded };
}

export class AirDefenseSystem {
  constructor(game) {
    this.game = game;
    this.sites = [];
    this.missiles = [];
    this.rockets = [];
    this.atgms = [];
    this.decoys = [];
    this.trailT = 0;
    this.buildSites();
  }

  buildSites() {
    const cps = this.game.capturePoints || [];
    for (const cp of cps) {
      // Keep launchers beside the flag rather than on top of it.
      const a = (cp.x + cp.z) * .0017;
      const x = cp.x + Math.cos(a) * 15;
      const z = cp.z + Math.sin(a) * 15;
      const model = launcherModel();
      // Site F is the carrier: mount the launcher on the flight deck instead of
      // the sea floor so it is not underwater.
      const deck = this.game.world?.carrierDeck;
      const y = cp.type === 'carrier'
        ? (deck != null ? deck + .02 : (cp.alt || 13) + 1.5)
        : this.game.world.groundAt(x, z);
      const face = Math.atan2(-(0 - x), -(0 - z));
      model.group.position.set(x, y, z);
      model.group.rotation.y = face;
      model.group.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      this.game.scene.add(model.group);
      this.sites.push({
        base: cp.id, x, z, y: y + 1.7, group: model.group, pivot: model.pivot,
        owner: 'neutral', cooldown: rand(1, 4), aimYaw: face, target: null
      });
    }
  }

  clear() {
    for (const m of this.missiles) { this.game.scene.remove(m.mesh); m.mesh.material?.dispose?.(); }
    for (const r of this.rockets) { this.game.scene.remove(r.mesh); r.mesh.material?.dispose?.(); }
    for (const a of this.atgms) { this.game.scene.remove(a.mesh); a.mesh.material?.dispose?.(); }
    for (const d of this.decoys) { this.game.scene.remove(d.mesh); d.mesh.material?.dispose?.(); }
    this.missiles.length = 0; this.rockets.length = 0; this.atgms.length = 0; this.decoys.length = 0;
    for (const s of this.sites) { s.target = null; s.cooldown = rand(1, 4); s.owner = 'neutral'; }
    this.game.lockTarget = null;
  }

  dispose() {
    this.clear();
    for (const s of this.sites) this.game.scene.remove(s.group);
    this.sites.length = 0;
  }

  isAir(v) {
    return !!(v && !v.destroyed && (v.type === 'jet' || v.type === 'heli'));
  }

  // Is this aircraft actually airborne? Parked airframes make poor missile targets.
  isFlying(v) {
    return this.isAir(v) && (!v.onGround || v.pos.y > SEA_LEVEL + 8);
  }

  findAirTarget(team, x, y, z, maxDist = 760, requireFacing = null, facingDot = -.2) {
    let best = null, bestScore = -1e9;
    for (const v of this.game.vehicles) {
      if (v.team === team) continue;
      if (!this.isFlying(v)) continue;
      const d = Math.hypot(v.pos.x - x, v.pos.z - z);
      if (d > maxDist) continue;
      if (requireFacing) {
        _v.set(v.pos.x - x, v.pos.y - y, v.pos.z - z).normalize();
        if (_v.dot(requireFacing) < facingDot) continue;
      }
      const score = (maxDist - d) + (v.pos.y > 12 ? 110 : 0);
      if (score > bestScore) { bestScore = score; best = v; }
    }
    return best;
  }

  update(dt) {
    const g = this.game;
    this.trailT -= dt;
    for (const site of this.sites) {
      const st = g.captureState[site.base];
      site.owner = st ? st.owner : 'neutral';
      site.cooldown -= dt;
      if (site.owner === 'neutral') { site.target = null; continue; }
      if (!site.target || site.target.destroyed) {
        site.target = this.findAirTarget(site.owner, site.x, site.y, site.z, 560);
      }
      if (!site.target) continue;
      const dx = site.target.pos.x - site.x, dz = site.target.pos.z - site.z;
      const dy = site.target.pos.y + 1.2 - site.y;
      const want = Math.atan2(-dx, -dz);
      let diff = ((want - site.aimYaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      site.aimYaw += clamp(diff, -dt * 1.8, dt * 1.8);
      site.pivot.rotation.y = site.aimYaw - site.group.rotation.y;
      site.pivot.rotation.x = clamp(-Math.atan2(dy, Math.hypot(dx, dz)) * .7, -.6, .45);
      if (site.cooldown <= 0 && Math.abs(diff) < .55) {
        const origin = new THREE.Vector3(site.x, site.y + .1, site.z);
        this.launch(origin, site.target, site.owner, null, true);
        site.cooldown = rand(11, 16);
      }
    }

    // AI aircrews pop flares when a missile gets close.
    for (const v of g.vehicles) {
      if (!this.isAir(v) || v.controlled || v.flares <= 0 || v.flareCd > 0) continue;
      let incoming = false;
      for (const m of this.missiles) {
        if (m.team === v.team) continue;
        if (m.pos.distanceToSquared(v.pos) < 480 * 480) { incoming = true; break; }
      }
      if (incoming && Math.random() < dt * 4) this.spawnFlares(v);
    }

    // Decoys / flares.
    for (let i = this.decoys.length - 1; i >= 0; i--) {
      const d = this.decoys[i];
      d.life -= dt;
      d.vel.y -= 5.5 * dt;
      d.pos.addScaledVector(d.vel, dt);
      d.mesh.position.copy(d.pos);
      if (Math.random() < dt * 18) {
        g.fx.fire(d.pos, .22);
        g.fx.smoke(d.pos, .18, .55, 0xa8aaa0);
      }
      if (d.life <= 0) {
        g.scene.remove(d.mesh);
        d.mesh.material?.dispose?.();
        this.decoys.splice(i, 1);
      }
    }

    // Unguided rockets.
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.life -= dt;
      r.vel.y -= 2.2 * dt;
      r.pos.addScaledVector(r.vel, dt);
      r.mesh.position.copy(r.pos);
      _q.setFromUnitVectors(Z_AXIS, r.vel.clone().normalize());
      r.mesh.quaternion.copy(_q);
      if (this.trailT <= 0) {
        g.fx.smoke(r.pos.clone(), .12, .55, 0xb8b6aa);
        g.fx.fire(r.pos.clone(), .1);
      }
      const ground = g.world.groundAt(r.pos.x, r.pos.z);
      const near = r.targetPos && r.pos.distanceToSquared(r.targetPos) < 9;
      if (near || r.life <= 0 || r.pos.y < ground + .3 || r.pos.y < SEA_LEVEL - .5) {
        this.detonateRocket(r);
        this.rockets.splice(i, 1);
      }
    }
    if (this.trailT <= 0) this.trailT = .035;

    // Guided anti-tank missiles (Ataka / Hellfire).  These only track ground
    // hulls; if the launcher fired without a lock they fly straight to the
    // pointed-at position and detonate there.
    for (let i = this.atgms.length - 1; i >= 0; i--) {
      const m = this.atgms[i];
      m.life -= dt;
      let targetPos = null;
      if (m.target && !m.target.destroyed) targetPos = _v.copy(m.target.pos).setY(m.target.pos.y + 1.4);
      else if (m.targetPos) targetPos = _v.copy(m.targetPos);
      if (targetPos) {
        _v2.copy(targetPos).sub(m.pos);
        const dist = _v2.length();
        if (dist < 5 || m.life <= 0) {
          this.detonateATGM(m);
          this.atgms.splice(i, 1);
          continue;
        }
        _v2.normalize().multiplyScalar(m.speed);
        m.vel.lerp(_v2, clamp(dt * 4.2, 0, 1));
      } else {
        m.vel.y -= 5 * dt;
      }
      m.pos.addScaledVector(m.vel, dt);
      m.mesh.position.copy(m.pos);
      _q.setFromUnitVectors(Z_AXIS, m.vel.clone().normalize());
      m.mesh.quaternion.copy(_q);
      if (this.trailT <= 0) {
        g.fx.smoke(m.pos.clone(), .17, .85, 0xc0beb2);
        g.fx.fire(m.pos.clone(), .13);
      }
      const ground = g.world.groundAt(m.pos.x, m.pos.z);
      if (m.pos.y < ground + .3 || m.pos.y < SEA_LEVEL - .5) {
        this.detonateATGM(m);
        this.atgms.splice(i, 1);
      }
    }
    if (this.trailT <= 0) this.trailT = .035;

    // Missiles.
    for (let i = this.missiles.length - 1; i >= 0; i--) {
      const m = this.missiles[i];
      m.life -= dt;
      let target = m.target;
      if (target && target.destroyed) target = null;
      if (target && target.team && target.team === m.team) target = null;
      // IR seekers prefer a nearby burning flare over the airframe.
      if (!m.onDecoy && target) {
        let decoy = null, dd = 75;
        for (const d of this.decoys) {
          if (d.team === m.team) continue;
          const dist = d.pos.distanceTo(m.pos);
          if (dist < dd) { dd = dist; decoy = d; }
        }
        if (decoy && Math.random() < dt * 3.8) { m.target = decoy; m.onDecoy = true; target = decoy; }
      }
      if (!target) {
        m.onDecoy = false;
        target = this.findAirTarget(m.team, m.pos.x, m.pos.y, m.pos.z, 850, m.vel.clone().normalize(), -.55);
        m.target = target;
      }
      const targetPos = target ? (target.pos || target.mesh?.position) : null;
      if (targetPos) {
        _v.copy(targetPos);
        if (!m.onDecoy) _v.y += 1.4;
        _v2.copy(_v).sub(m.pos);
        const dist = _v2.length();
        if (dist < 7.5 || m.life <= 0) {
          this.detonate(m);
          this.missiles.splice(i, 1);
          continue;
        }
        _v2.normalize().multiplyScalar(m.speed);
        m.vel.lerp(_v2, clamp(dt * 2.7, 0, 1));
        if (m.vel.lengthSq() < 1) m.vel.copy(_v2);
      } else {
        m.vel.y -= 4 * dt;
      }
      m.pos.addScaledVector(m.vel, dt);
      m.mesh.position.copy(m.pos);
      _q.setFromUnitVectors(Z_AXIS, m.vel.clone().normalize());
      m.mesh.quaternion.copy(_q);
      if (this.trailT <= 0) {
        g.fx.smoke(m.pos.clone(), .16, .8, 0xb9b8ae);
        g.fx.fire(m.pos.clone(), .12);
      }
      const ground = g.world.groundAt(m.pos.x, m.pos.z);
      if (m.pos.y < ground + .3 || m.pos.y < SEA_LEVEL - .5) {
        this.detonate(m);
        this.missiles.splice(i, 1);
      }
    }
    if (this.trailT <= 0) this.trailT = .035;

    // Player lock box (Igla). Air targets only, and only while on foot.
    const pc = g.playerCtrl;
    if (pc && pc.s && !pc.s.inVehicle && !pc.s.dead && pc.iglaAmmo > 0) {
      const cam = g.camera;
      cam.getWorldDirection(_v);
      g.lockTarget = this.findAirTarget(pc.team, cam.position.x, cam.position.y, cam.position.z, 980, _v, .55);
    } else g.lockTarget = null;
  }

  launch(origin, target, team, source = null, fromSite = false) {
    const mesh = new THREE.Mesh(MISSILE_GEO, new THREE.MeshStandardMaterial({
      color: 0xd9d6c6, roughness: .5, metalness: .3, emissive: 0x3a130b, emissiveIntensity: .35
    }));
    mesh.position.copy(origin);
    mesh.castShadow = true;
    this.game.scene.add(mesh);
    const dir = target ? new THREE.Vector3().copy(target.pos).sub(origin).normalize() : new THREE.Vector3(0, .2, -1).normalize();
    const m = {
      mesh, pos: origin.clone(), vel: dir.multiplyScalar(52), speed: 58,
      target, team, source, life: 9.5, onDecoy: false, fromSite
    };
    this.missiles.push(m);
    this.game.audio.boom(origin, .18);
    return m;
  }

  // Unguided 70 mm rocket (helicopter pods). Flies straight to a point and
  // detonates with splash damage.
  launchRocket(origin, targetPos, team, source = null, opts = {}) {
    const mesh = new THREE.Mesh(MISSILE_GEO, new THREE.MeshStandardMaterial({
      color: 0xcfc8b2, roughness: .6, metalness: .2, emissive: 0x4a1a0a, emissiveIntensity: .4
    }));
    mesh.scale.setScalar(.8);
    mesh.position.copy(origin);
    this.game.scene.add(mesh);
    const aim = targetPos ? new THREE.Vector3().copy(targetPos) : origin.clone().add(new THREE.Vector3(0, 0, -400));
    const dir = aim.clone().sub(origin);
    const dist = Math.max(1, dir.length());
    dir.normalize();
    // Small upward arc for a believable rocket trajectory.
    dir.y += opts.arc != null ? opts.arc : clamp(dist / 900, 0, .28);
    dir.normalize();
    const speed = opts.speed || 105;
    this.rockets.push({
      mesh, pos: origin.clone(), vel: dir.multiplyScalar(speed), speed,
      team, source, life: Math.min(8, dist / speed + 1.2),
      targetPos: aim, dmg: opts.dmg || 62, splash: opts.splash || 7
    });
    this.game.audio.boom(origin, .16);
    return this.rockets[this.rockets.length - 1];
  }

  // Heavy guided anti-tank missile launched from helicopter stub wings.
  // `target` is an enemy ground vehicle; `opts.targetPos` is the fallback
  // impact point when no lock was acquired.
  launchATGM(origin, target, team, source = null, opts = {}) {
    const mesh = new THREE.Mesh(MISSILE_GEO, new THREE.MeshStandardMaterial({
      color: 0xd8d2bd, roughness: .45, metalness: .35, emissive: 0x431410, emissiveIntensity: .45
    }));
    mesh.scale.setScalar(1.15);
    mesh.position.copy(origin);
    mesh.castShadow = true;
    this.game.scene.add(mesh);
    const aim = target?.pos
      ? new THREE.Vector3(target.pos.x, target.pos.y + 1.4, target.pos.z)
      : (opts.targetPos ? new THREE.Vector3().copy(opts.targetPos) : origin.clone().add(new THREE.Vector3(0, 0, -400)));
    const dir = aim.clone().sub(origin);
    dir.normalize();
    const atgm = {
      mesh, pos: origin.clone(), vel: dir.multiplyScalar(115), speed: 150,
      team, source, target: target || null, targetPos: aim,
      life: Math.min(9, Math.max(3, origin.distanceTo(aim) / 150 + 2.5)),
      dmg: opts.dmg || 250, splash: opts.splash || 4.5
    };
    this.atgms.push(atgm);
    this.game.audio.boom(origin, .22);
    return atgm;
  }

  playerLaunch(playerCtrl, target = null) {
    const g = this.game, s = playerCtrl.s;
    if (!s || s.dead || playerCtrl.iglaAmmo <= 0 || playerCtrl.iglaCd > 0) return false;
    const cam = g.camera;
    const dir = cam.getWorldDirection(new THREE.Vector3());
    const origin = cam.position.clone().addScaledVector(dir, 1.2);
    origin.y -= .18;
    if (!target) target = this.findAirTarget(s.team, origin.x, origin.y, origin.z, 1100, dir, .42);
    this.launch(origin, target, s.team, s, false);
    playerCtrl.iglaAmmo--;
    playerCtrl.iglaCd = 1.4;
    g.hud.notify(target ? 'IGLA LAUNCHED — LOCK ACQUIRED' : 'IGLA LAUNCHED — SEEKING TARGET', 2.1);
    g.audio.boom(origin, .13);
    return true;
  }

  spawnFlares(v) {
    if (!v || v.destroyed || v.flareCd > 0 || v.flares <= 0) return false;
    v.flares--;
    v.flareCd = 3.5;
    const base = v.pos.clone();
    const side = new THREE.Vector3(Math.cos(v.yaw), 0, -Math.sin(v.yaw));
    const back = new THREE.Vector3(-Math.sin(v.yaw), 0, -Math.cos(v.yaw));
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 ? 0xfff0b0 : 0xff6a35, transparent: true, opacity: 1,
        blending: THREE.AdditiveBlending, depthWrite: false
      });
      const mesh = new THREE.Mesh(FLARE_GEO, mat);
      const pos = base.clone()
        .addScaledVector(back, 3 + rand(0, 2))
        .addScaledVector(side, rand(-2.4, 2.4));
      pos.y += rand(-.3, .3);
      mesh.position.copy(pos);
      this.game.scene.add(mesh);
      this.decoys.push({
        mesh, pos, life: rand(3.4, 5.2), team: v.team,
        vel: new THREE.Vector3(rand(-7, 7), rand(-2, 3), rand(-7, 7)).addScaledVector(back, 8)
      });
    }
    this.game.audio.launch?.(v.pos);
    this.game.hud?.notify('FLARES DEPLOYED — ' + v.flares + ' SALVO LEFT', 2);
    return true;
  }

  detonateRocket(r) {
    const pos = r.pos.clone();
    this.game.explode(pos, r.splash || 7, r.dmg || 62, r.team, r.source, false);
    if (r.mesh.parent) this.game.scene.remove(r.mesh);
    r.mesh.material?.dispose?.();
  }

  detonateATGM(m) {
    const pos = m.pos.clone();
    this.game.explode(pos, m.splash || 4.5, m.dmg || 250, m.team, m.source, false);
    if (m.mesh.parent) this.game.scene.remove(m.mesh);
    m.mesh.material?.dispose?.();
  }

  detonate(m) {
    const pos = m.pos.clone();
    this.game.explode(pos, m.onDecoy ? 3.5 : 7.5, m.onDecoy ? 20 : 95, m.team, m.source, false);
    if (m.mesh.parent) this.game.scene.remove(m.mesh);
    // Geometry is shared by every missile, so only dispose the unique material.
    m.mesh.material?.dispose?.();
  }
}
