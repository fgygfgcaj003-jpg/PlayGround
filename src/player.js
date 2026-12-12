import * as THREE from 'three';
import {
  clamp, lerp, rand, terrainHeight, formatTime, SEA_LEVEL, WORLD, PartBuilder, vertexMat
} from './util.js';
import { recoverySpawnBase, isCarrierBase } from './spawnRules.js';

const UP = new THREE.Vector3(0, 1, 0);
const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _camTarget = new THREE.Vector3();

const ROLE_WEAPON = {
  rifleman: { name: 'AR-14 CARBINE', mag: 30, reserve: 210, dmg: 28, rpm: 640, spread: .012 },
  medic: { name: 'AR-14 CARBINE', mag: 30, reserve: 210, dmg: 28, rpm: 640, spread: .012 },
  engineer: { name: 'SG-9 BREACHER', mag: 8, reserve: 72, dmg: 62, rpm: 180, spread: .026 },
  support: { name: 'LMG-240 SAW', mag: 80, reserve: 320, dmg: 24, rpm: 750, spread: .019 },
  scout: { name: 'DMR-7 SCOUT', mag: 12, reserve: 96, dmg: 52, rpm: 240, spread: .006 },
};

// Low-poly first-person weapon. Kept deliberately chunky so it reads well at
// 0.3–0.5 m from the camera without needing textures.
function buildViewWeapon(team, role) {
  const accent = team === 'blue' ? 0x4b9fe8 : 0xe8614f;
  const g = new THREE.Group();
  const b = new PartBuilder();
  const metal = 0x3b4144, dark = 0x22282a, wood = role === 'scout' ? 0x4a3a28 : 0x2d3330;
  const long = role === 'support' || role === 'scout';
  // receiver + handguard
  b.box(.115, .12, .46, dark, [0, 0, 0]);
  b.box(.095, .1, .4, metal, [0, .01, -.4]);
  for (let i = 0; i < 4; i++) b.box(.105, .025, .035, 0x171b1c, [0, .05, -.24 - i * .08]);
  // barrel
  b.cyl(.022, .022, long ? .62 : .5, 8, metal, [0, .015, long ? -.88 : -.8], [Math.PI / 2, 0, 0]);
  b.cyl(.036, .036, .08, 8, dark, [0, .015, long ? -1.19 : -1.06], [Math.PI / 2, 0, 0]);
  // magazine + grip
  b.box(.085, .22, .12, dark, [0, -.14, -.03], [.18, 0, 0]);
  b.box(.075, .17, .09, 0x1d2224, [0, -.12, .2], [-.32, 0, 0]);
  // stock
  b.box(.09, .13, .28, wood, [0, -.03, .36]);
  // optic
  b.box(.05, .065, .2, 0x15181a, [0, .105, -.1]);
  b.cyl(.028, .032, .17, 8, 0x0f1213, [0, .13, -.1], [Math.PI / 2, 0, 0]);
  // team stripe
  b.box(.118, .022, .12, accent, [0, .005, -.18]);
  // hands (gloves)
  const glove = new THREE.MeshStandardMaterial({ color: 0x2a2e26, roughness: .9 });
  const handF = new THREE.Mesh(new THREE.BoxGeometry(.1, .09, .14), glove);
  handF.position.set(.015, -.075, -.38); handF.rotation.x = .12;
  const handR = new THREE.Mesh(new THREE.BoxGeometry(.09, .1, .13), glove);
  handR.position.set(.01, -.1, .18); handR.rotation.x = -.25;
  g.add(b.mesh(vertexMat()), handF, handR);
  g.position.set(.22, -.27, -.6);
  g.rotation.set(.02, -.08, 0);
  g.scale.setScalar(.7);
  g.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; o.renderOrder = 999; o.frustumCulled = false; } });
  return g;
}

export class PlayerController {
  constructor(game) {
    this.game = game;
    this.s = null;
    this.lookYaw = 0; this.lookPitch = 0;
    this.vy = 0; this.onGround = true;
    this.stamina = 100; this.sprinting = false;
    this.aiming = false;
    this.fireCd = 0; this.reloading = false; this.reloadT = 0;
    this.grenades = []; this.nades = 3;
    this.touchMove = { x: 0, y: 0 };
    this.touchThrottle = 0;
    this.touchFire = false; this.touchUp = false; this.touchDown = false; this.touchBrake = false;
    this.aimHeld = false; this.jumpQueued = false;
    this.kills = 0; this.deaths = 0; this.captures = 0; this.vehicleTime = 0;
    this.lastDamage = -20; this.respawnT = 0; this.dead = false;
    this.hoverAssist = true;
    this.stepClock = 0;
    this.recoil = 0;
    this.swimming = false;
    this.iglaAmmo = 2; this.iglaCd = 0;
    this.safePos = new THREE.Vector3();
    this._grenadeGeo = new THREE.SphereGeometry(.09, 6, 5);
    this._grenadeMat = new THREE.MeshStandardMaterial({ color: 0x2c3327, roughness: .8 });
    this._muzzleLight = null;
    this.weaponView = null;
    this.weaponRole = null;
    this._bob = 0;
    this._camBob = 0;
    this.boarding = null;
    this.boardT = 0;
  }

  buildWeaponView(team, role) {
    const cam = this.game.camera;
    if (this.weaponView) {
      cam.remove(this.weaponView);
      this.weaponView.traverse(o => { if (o.isMesh) { o.geometry?.dispose?.(); } });
    }
    this.weaponRole = role;
    this.weaponView = buildViewWeapon(team, role);
    cam.add(this.weaponView);
    return this.weaponView;
  }

  get inVehicle() { return this.s ? this.s.inVehicle : null; }
  get team() { return this.s ? this.s.team : 'blue'; }

  spawn(team, x, z, role = 'rifleman', spawnY = null) {
    const g = this.game;
    if (this.s) { g.scene.remove(this.s.group); }
    // Clear any lingering seat / boarding transition so a redeploy never
    // leaves the player stuck in a vehicle or mid-clamber.
    if (this.s?.inVehicle) {
      if (this.s.inVehicle.controlled) this.s.inVehicle.controlled = false;
      this.s.inVehicle.isPlayerVehicle = false;
      this.s.inVehicle = null;
    }
    this.boarding = null;
    this.boardT = 0;
    this.s = g.spawnSoldier(team, role, x, z, { isPlayer: true, yaw: this.lookYaw + Math.PI, marker: false, y: spawnY });
    this.s.weaponName = ROLE_WEAPON[role]?.name || 'AR-14 CARBINE';
    this.s.ammo = ROLE_WEAPON[role]?.mag || 30;
    this.s.reserve = ROLE_WEAPON[role]?.reserve || 210;
    this.s.reloading = false;
    this.s.squadSize = 4;
    this.s.hidden = true; // on foot is always first person
    this.s.group.visible = false;
    this.weapon = ROLE_WEAPON[role] || ROLE_WEAPON.rifleman;
    this.magSize = this.weapon.mag;
    this.dead = false; this.respawnT = 0;
    this.vy = 0; this.onGround = true;
    this.stamina = 100; this.aiming = false;
    this.reloading = false; this.reloadT = 0; this.fireCd = 0;
    this.iglaAmmo = 2; this.iglaCd = 0; this.swimming = false;
    if (this.s) this.s.swimming = false;
    this.nades = 3; this.grenades.forEach(n => g.scene.remove(n.mesh)); this.grenades.length = 0;
    this.vehicleTime = 0;
    this.game.scene.add(g.camera);
    if (!this.weaponView || this.weaponRole !== role) this.buildWeaponView(team, role);
    if (this.weaponView) this.weaponView.visible = true;
    this.placeCameraBehind();
    return this.s;
  }

  placeCameraBehind() {
    const s = this.s;
    if (!s) return;
    let best = null, bd = 1e9;
    for (const cp of this.game.capturePoints) {
      if (this.game.captureState[cp.id].owner !== s.team) continue;
      const d = (cp.x - s.pos.x) ** 2 + (cp.z - s.pos.z) ** 2;
      if (d < bd) { bd = d; best = cp; }
    }
    if (!best) best = this.game.capturePoints.find(c => c.id === (s.team === 'blue' ? 'B' : 'A'));
    if (!best) return;
    this.lookYaw = Math.atan2(-(best.x - s.pos.x), -(best.z - s.pos.z));
    this.lookPitch = -.04;
    this.updateCamera(1, true);
  }

  look(dx, dy) {
    if (this.dead) return;
    const sens = (this.game.settings.sensitivity || 1) * (this.inVehicle ? .9 : 1);
    this.lookYaw -= dx * .0024 * sens;
    const inv = this.game.settings.invertY ? -1 : 1;
    this.lookPitch -= dy * .002 * sens * inv;
    this.lookPitch = clamp(this.lookPitch, -1.2, 1.15);
    if (this.lookYaw > Math.PI) this.lookYaw -= Math.PI * 2;
    if (this.lookYaw < -Math.PI) this.lookYaw += Math.PI * 2;
  }

  key(...codes) {
    const k = this.game.keys;
    for (const c of codes) if (k[c]) return true;
    return false;
  }

  // --------------------------------------------------------------- INPUT
  handleInput(dt) {
    const g = this.game, s = this.s;
    if (!s) return;
    this.fireCd -= dt;
    this.iglaCd = Math.max(0, this.iglaCd - dt);
    if (this.boarding) {
      g.input.forward = 0; g.input.back = 0; g.input.strafe = 0;
      g.input.fire = false; g.input.firePrimary = false; g.input.fireSecondary = false;
      return;
    }
    const alive = !s.dead;

    const f = alive ? (this.key('KeyW', 'ArrowUp') ? 1 : 0) - (this.key('KeyS', 'ArrowDown') ? 1 : 0) + (-this.touchMove.y) : 0;
    const st = alive ? (this.key('KeyD', 'ArrowRight') ? 1 : 0) - (this.key('KeyA', 'ArrowLeft') ? 1 : 0) + this.touchMove.x : 0;
    g.input.forward = clamp(f, -1, 1);
    g.input.back = Math.max(0, -g.input.forward);
    if (g.input.back > 0) g.input.forward = 0;
    g.input.strafe = clamp(st, -1, 1);
    g.input.brake = (this.key('Space') || this.touchBrake) && !this.inVehicle;
    g.input.fire = !!g.mouseDown || !!this.touchFire || (!!this.inVehicle && this.key('KeyF'));
    g.input.firePrimary = g.input.fire;
    g.input.fireSecondary = !!this.aimHeld;
    g.input.aim = !!this.aimHeld;
    g.input.up = this.key('Space') || this.touchUp;
    g.input.down = this.key('ControlLeft', 'ControlRight') || this.touchDown;
    g.input.throttle = this.key('ShiftLeft', 'ShiftRight') ? 1 : 0;

    if (this.inVehicle) {
      const v = this.inVehicle;
      const air = v.type === 'jet';
      if (air) {
        g.input.pitch = (this.key('KeyW', 'ArrowUp') ? 1 : 0) - (this.key('KeyS', 'ArrowDown') ? 1 : 0) + (this.touchUp ? 1 : 0) - (this.touchDown ? 1 : 0);
        g.input.roll = (this.key('KeyD', 'ArrowRight') ? 1 : 0) - (this.key('KeyA', 'ArrowLeft') ? 1 : 0) + (this.touchMove.x || 0);
        g.input.yaw = 0;
      } else if (v.type === 'heli') {
        g.input.strafe = (this.key('KeyD', 'ArrowRight') ? 1 : 0) - (this.key('KeyA', 'ArrowLeft') ? 1 : 0) + (this.touchMove.x || 0);
        g.input.pitch = 0; g.input.roll = 0;
        g.input.forward = (this.key('KeyW', 'ArrowUp') ? 1 : 0) + Math.max(0, -this.touchMove.y);
        g.input.back = (this.key('KeyS', 'ArrowDown') ? 1 : 0) + Math.max(0, this.touchMove.y);
        g.input.up = this.key('Space') || this.touchUp;
        g.input.down = this.key('ControlLeft', 'ControlRight') || this.touchDown;
      } else {
        g.input.forward = (this.key('KeyW', 'ArrowUp') ? 1 : 0) + this.touchUp;
        g.input.back = (this.key('KeyS', 'ArrowDown') ? 1 : 0) + this.touchDown;
        g.input.strafe = (this.key('KeyD', 'ArrowRight') ? 1 : 0) - (this.key('KeyA', 'ArrowLeft') ? 1 : 0) + (this.touchMove.x || 0);
        g.input.brake = this.key('Space') || this.touchBrake;
      }
      this.vehicleTime += dt;
    }
  }

  // --------------------------------------------------------------- MOVEMENT
  updateMovement(dt) {
    const g = this.game, s = this.s;
    if (!s || s.dead) return;
    const f = g.input.forward, st = g.input.strafe;
    let move = Math.min(1, Math.hypot(f, st));

    const ground = g.world.groundAt(s.pos.x, s.pos.z, s.pos.y);
    const deep = ground < SEA_LEVEL - .75;
    this.swimming = deep;
    s.swimming = deep;

    this.sprinting = !deep && this.key('ShiftLeft', 'ShiftRight') && f > .45 && !this.aiming && this.stamina > 3;
    this.aiming = !!g.input.aim && !this.sprinting && !deep;
    let speed = 6.3;
    if (s.crouch) speed = 2.9;
    if (this.aiming) speed = Math.min(speed, 4.1);
    if (this.sprinting) speed = 10.4;
    if (deep) speed = 4.8;
    else if (ground < .55) speed *= .55;

    if (deep) this.stamina = Math.max(0, this.stamina - dt * 3.5);
    else if (this.sprinting) this.stamina = Math.max(0, this.stamina - dt * 17);
    else this.stamina = Math.min(100, this.stamina + dt * (move > .1 ? 7 : 15));

    const sin = Math.sin(this.lookYaw), cos = Math.cos(this.lookYaw);
    let vx = (-sin * f + cos * st) * speed * move;
    let vz = (-cos * f - sin * st) * speed * move;
    if (this.aiming) { vx *= .75; vz *= .75; }

    const limit = WORLD / 2 - 36;
    if (move > .05) {
      s.pos.x = clamp(s.pos.x + vx * dt, -limit, limit);
      s.pos.z = clamp(s.pos.z + vz * dt, -limit, limit);
      if (!deep) {
        g.world.resolveCollision(s.pos, .55, s.pos.y);
        g.world.resolveCollision(s.pos, 0, s.pos.y);
      }
    }

    const gh = g.world.groundAt(s.pos.x, s.pos.z, s.pos.y);
    const nowDeep = gh < SEA_LEVEL - .75;
    this.swimming = nowDeep;
    s.swimming = nowDeep;
    if (nowDeep) {
      // Tread water with the head and shoulders above the surface.
      const surface = SEA_LEVEL + .46;
      this.vy = 0; this.onGround = false;
      s.pos.y = lerp(s.pos.y, Math.max(gh + .2, surface), Math.min(1, dt * 6));
    } else {
      if ((this.key('Space') || this.jumpQueued) && this.onGround && !this.inVehicle) {
        this.vy = 5.9; this.onGround = false;
      }
      this.jumpQueued = false;
      if (!this.onGround) {
        this.vy -= 19 * dt;
        s.pos.y += this.vy * dt;
        if (s.pos.y <= gh) { s.pos.y = gh; this.vy = 0; this.onGround = true; }
      } else {
        s.pos.y = lerp(s.pos.y, gh, Math.min(1, dt * 22));
        if (Math.abs(s.pos.y - gh) > 1.2) { this.onGround = false; this.vy = 0; }
      }
      if (s.pos.y >= SEA_LEVEL - .2) this.safePos.copy(s.pos);
    }

    // Never let the player fall through the map or leave the play area.
    if (!Number.isFinite(s.pos.x) || !Number.isFinite(s.pos.z) || !Number.isFinite(s.pos.y) ||
      s.pos.y < Math.min(gh, SEA_LEVEL) - 9) {
      const team = s.team;
      const base = recoverySpawnBase(g.capturePoints, g.captureState, team,
        g.lastConfig?.mode || 'play', s.pos.x, s.pos.z);
      if (!base) return;
      const sp = g.pickSpawn(base, 'infantry', team) || (isCarrierBase(base) ? null : { x: base.x, z: base.z });
      if (!sp) return;
      s.pos.set(sp.x, g.world.groundAt(sp.x, sp.z), sp.z);
      this.vy = 0; this.onGround = true;
    }
    s.pos.x = clamp(s.pos.x, -limit, limit);
    s.pos.z = clamp(s.pos.z, -limit, limit);

    s.group.position.copy(s.pos);
    s.yaw = this.lookYaw;
    s.running = this.sprinting;
    s.aiming = this.aiming;
    s.crouch = !!g.crouch && !this.swimming;
    s.speedVis = move * speed;
    s.animate(dt);

    if (this.sprinting && this.onGround) {
      this.stepClock += dt * 9;
      if (this.stepClock > 1) { this.stepClock = 0; g.audio.footstep(); }
    }

    // health regen after a quiet spell
    if (g.time - this.lastDamage > 6.5 && s.health < 100) s.health = Math.min(100, s.health + dt * 7);
  }

  // --------------------------------------------------------------- COMBAT
  updateWeapons(dt) {
    const g = this.game, s = this.s;
    if (!s || s.dead || this.inVehicle) return;
    if (this.reloading) {
      this.reloadT -= dt;
      s.reloading = true;
      if (this.reloadT <= 0) {
        const need = this.magSize - s.ammo;
        const take = Math.min(need, s.reserve);
        s.ammo += take; s.reserve -= take;
        this.reloading = false; s.reloading = false;
      }
    }
    s.aiming = this.aiming;
    this.recoil = Math.max(0, this.recoil - dt * 4.5);
    if (g.input.fire && !this.reloading && this.fireCd <= 0 && s.ammo > 0) this.fire();
    this.updateGrenades(dt);
    this.updateWeaponView(dt);
  }

  updateWeaponView(dt) {
    const w = this.weaponView;
    if (!w) return;
    const s = this.s;
    const visible = !!s && !s.dead && !s.inVehicle && !this.swimming;
    w.visible = visible;
    if (!visible) return;
    const move = Math.hypot(this.game.input.forward, this.game.input.strafe);
    this._bob += dt * (move > .1 ? 8.5 : 2.2);
    const swayX = Math.sin(this._bob) * (move > .1 ? .011 : .0025);
    const swayY = Math.abs(Math.cos(this._bob)) * (move > .1 ? .009 : .002);
    const aim = this.aiming ? 1 : 0;
    w.position.x = lerp(.22, .0, aim) + swayX;
    w.position.y = lerp(-.27, -.15, aim) + swayY - this.recoil * .55;
    w.position.z = lerp(-.6, -.46, aim) + this.recoil * .5;
    w.rotation.x = .02 + this.recoil * 2.4;
    w.rotation.y = -.06 * (1 - aim) + swayX * 1.5;
    w.rotation.z = swayY * .8;
  }

  fire() {
    const g = this.game, s = this.s;
    const cam = g.camera;
    cam.getWorldDirection(_dir);
    const spread = this.aiming ? this.weapon.spread * .35 : this.weapon.spread * (1.5 + Math.abs(g.input.strafe) * .8 + Math.abs(g.input.forward) * .8);
    _dir.x += rand(-spread, spread); _dir.y += rand(-spread, spread); _dir.z += rand(-spread, spread);
    _dir.normalize();
    const origin = new THREE.Vector3(cam.position.x, cam.position.y, cam.position.z);
    s.ammo--;
    this.fireCd = 60 / this.weapon.rpm;
    this.recoil = Math.min(.09, this.recoil + .012);
    this.lookPitch = clamp(this.lookPitch + rand(.003, .008) * (this.aiming ? .45 : 1), -1.2, 1.15);
    this.lookYaw += rand(-.0025, .0025);
    const muzzle = s.aimPos.addScaledVector(_dir, .55);
    g.fx.muzzle(muzzle, _dir, this.aiming ? .55 : .7);
    g.audio.gun(null, .7);
    g.hitscan(origin, _dir, {
      dmg: this.weapon.dmg, team: s.team, range: 420, tracer: true,
      color: s.team === 'blue' ? 0x9fd8ff : 0xffb09a, source: s, fromPlayer: true,
      weapon: this.weapon.name
    });
    if (s.ammo <= 0) this.startReload();
  }

  startReload() {
    const s = this.s;
    if (!s || s.dead || this.reloading || s.reserve <= 0 || s.ammo >= this.magSize) return;
    this.reloading = true; this.reloadT = 1.85;
    this.game.audio.reload();
  }

  throwGrenade() {
    const g = this.game, s = this.s;
    if (!s || s.dead || this.inVehicle || this.nades <= 0) return;
    this.nades--;
    g.camera.getWorldDirection(_dir);
    const mesh = new THREE.Mesh(this._grenadeGeo, this._grenadeMat);
    mesh.position.copy(g.camera.position).addScaledVector(_dir, .8);
    mesh.castShadow = true;
    g.scene.add(mesh);
    this.grenades.push({
      mesh, vel: _dir.clone().multiplyScalar(19).add(new THREE.Vector3(0, 4, 0)), fuse: 2.4, team: s.team
    });
    g.audio.click();
  }

  updateGrenades(dt) {
    const g = this.game;
    for (let i = this.grenades.length - 1; i >= 0; i--) {
      const n = this.grenades[i];
      n.fuse -= dt;
      n.vel.y -= 17 * dt;
      n.mesh.position.addScaledVector(n.vel, dt);
      const gh = g.world.groundAt(n.mesh.position.x, n.mesh.position.z, n.mesh.position.y);
      if (n.mesh.position.y < gh + .12) {
        n.mesh.position.y = gh + .12;
        if (n.vel.y < -2) { n.vel.y *= -.32; n.vel.x *= .6; n.vel.z *= .6; }
        else { n.vel.set(n.vel.x * .82, 0, n.vel.z * .82); }
      }
      if (n.fuse <= 0) {
        g.explode(n.mesh.position.clone(), 9.5, 120, n.team, this.s);
        g.scene.remove(n.mesh);
        this.grenades.splice(i, 1);
      }
    }
  }

  // --------------------------------------------------------------- VEHICLES
  toggleVehicle() {
    const g = this.game;
    if (!this.s || this.s.dead) return;
    if (this.s.inVehicle) { this.exitVehicle(); return; }
    if (this.boarding) return;
    const v = g.interactVehicle;
    if (!v) return;
    this.beginBoard(v);
  }

  // Short visible transit into the vehicle before the camera cuts to the
  // driver/gunner seat. The player walks to the door/ramp and the weapon is
  // lowered while boarding.
  beginBoard(v) {
    const g = this.game;
    // Landing craft are reserved for bot-led troop deployments.
    if (!v || v.destroyed || v.isLanding || this.boarding) return;
    this.boarding = { v, from: this.s.pos.clone() };
    this.boardT = 0;
    this.aiming = false;
    if (this.weaponView) this.weaponView.visible = false;
    g.interactVehicle = null;
    g.audio.click();
    g.hud.notify('BOARDING — ' + v.name, 1.2);
  }

  // Returns true while the boarding transition owns player movement.
  updateBoarding(dt) {
    const b = this.boarding;
    if (!b) return false;
    const g = this.game, s = this.s, v = b.v;
    if (!s || s.dead || !v || v.destroyed) {
      this.boarding = null;
      if (this.weaponView) this.weaponView.visible = true;
      return false;
    }
    this.boardT += dt;
    const dur = v.isLanding ? .85 : v.type === 'heli' ? .7 : .5;
    const t = clamp(this.boardT / dur, 0, 1);
    const entry = v.getExitPosition();
    const entryY = Math.max(g.world.groundAt(entry.x, entry.z, v.pos.y), v.pos.y - .4);
    s.pos.x = lerp(b.from.x, entry.x, t);
    s.pos.z = lerp(b.from.z, entry.z, t);
    s.pos.y = lerp(b.from.y, entryY, t);
    s.group.position.copy(s.pos);
    // Face the hull while clambering in.
    this.lookYaw = Math.atan2(-(v.pos.x - s.pos.x), -(v.pos.z - s.pos.z));
    this.lookPitch = lerp(this.lookPitch, -.12, Math.min(1, dt * 5));
    if (this.weaponView) this.weaponView.visible = t > .82 ? true : false;
    if (t >= 1) {
      this.boarding = null;
      this.enterVehicle(v);
    }
    return true;
  }

  enterVehicle(v) {
    const g = this.game, s = this.s;
    if (!v || v.destroyed || v.isLanding) { this.boarding = null; return; }
    s.inVehicle = v; v.controlled = true; v.isPlayerVehicle = true;
    s.hidden = true; s.group.visible = false;
    this.aiming = false;
    g.interactVehicle = null;
    g.audio.click();
    g.hud.notify(v.name + ' — ' + (v.type === 'jet' ? 'FLIGHT CONTROL ACTIVE' : 'SYSTEMS ONLINE'));
  }

  exitVehicle() {
    const g = this.game, s = this.s, v = s.inVehicle;
    if (!v) return;
    const exit = v.getExitPosition();
    s.pos.set(exit.x, Math.max(g.world.groundAt(exit.x, exit.z, v.pos.y), v.pos.y - .4), exit.z);
    s.inVehicle = null; v.controlled = false; v.isPlayerVehicle = false;
    s.hidden = true; s.group.visible = false;
    s.group.position.copy(s.pos);
    this.onGround = true; this.vy = 0;
    if (this.weaponView) this.weaponView.visible = true;
    if (!v.onGround && (v.type === 'jet' || v.type === 'heli')) {
      // bail out in the air: let the player fall
      s.pos.y = v.pos.y; this.vy = -2; this.onGround = false;
    }
    g.audio.click();
  }

  // --------------------------------------------------------------- CAMERA
  updateCamera(dt, immediate = false) {
    const g = this.game, s = this.s;
    if (!s) return;
    const cam = g.camera;
    const k = immediate ? 1 : Math.min(1, dt * 16);
    let fovTarget = 72;
    const inV = s.inVehicle;

    if (g.replay) {
      const t = g.replay.t;
      const p = g.replay.pos;
      const a = g.replay.yaw + 1.2 + t * .4;
      cam.position.set(p.x + Math.sin(a) * 26, p.y + 9 + t * 1.5, p.z + Math.cos(a) * 26);
      cam.lookAt(p.x, p.y + 1.8, p.z);
    } else if (inV) {
      const v = inV;
      fovTarget = v.type === 'jet' ? 78 : 72;
      if (g.camPref === 'first') {
        const local = v.cameraLocal('cockpit');
        v.group.updateMatrixWorld(true);
        _v.copy(local); v.group.localToWorld(_v);
        cam.position.lerp(_v, k);
        const fwd = v.forward;
        _camTarget.copy(cam.position).addScaledVector(fwd, 45);
        _camTarget.y += Math.tan(this.lookPitch) * 40;
        cam.lookAt(_camTarget);
        cam.rotateZ(0);
      } else {
        const local = v.cameraLocal('third');
        _v.copy(local).applyAxisAngle(UP, v.yaw);
        _camTarget.copy(v.pos); _camTarget.y += v.type === 'jet' ? 4 : 2.2;
        _v.add(v.pos);
        if (_v.y < g.world.groundAt(_v.x, _v.z, _v.y) + 1.2) _v.y = g.world.groundAt(_v.x, _v.z, _v.y) + 1.2;
        cam.position.lerp(_v, k);
        _camTarget.addScaledVector(v.forward, 10);
        cam.lookAt(_camTarget);
        if (v.type === 'jet' || v.type === 'heli') cam.rotateZ(-v.roll * .25);
      }
      cam.up.set(0, 1, 0);
    } else {
      const crouch = s.crouch;
      // On foot the player is always in first person. Third person is reserved
      // for vehicles so the character never occludes the player's aim.
      const eyeY = s.pos.y + (this.swimming ? .78 : crouch ? 1.12 : 1.62);
      const surfaceY = SEA_LEVEL + .58;
      cam.position.set(s.pos.x, Math.max(eyeY, surfaceY), s.pos.z);
      cam.rotation.order = 'YXZ';
      cam.rotation.set(this.lookPitch, this.lookYaw, 0);
      // Footstep camera bob + a tiny breathing sway. This gives the first
      // person view depth and motion instead of feeling locked "straight on".
      const move = Math.hypot(g.input.forward, g.input.strafe);
      this._camBob += dt * (move > .1 ? (this.sprinting ? 12 : 8.5) : 2.1);
      const bobAmt = move > .1 ? (this.sprinting ? .05 : .03) : .008;
      cam.position.y += Math.sin(this._camBob * 2) * bobAmt;
      cam.position.x += Math.cos(this._camBob) * bobAmt * .55;
      cam.rotation.z += Math.sin(this._camBob) * (move > .1 ? .009 : .003);
      fovTarget = this.swimming ? 74 : this.aiming ? 55 : this.sprinting ? 77 : 71;
    }

    // screen shake
    const shake = g.fx.shake || 0;
    if (shake > .01) {
      cam.position.x += (Math.random() - .5) * shake * .5;
      cam.position.y += (Math.random() - .5) * shake * .35;
      cam.position.z += (Math.random() - .5) * shake * .5;
      cam.rotation.z += (Math.random() - .5) * shake * .03;
    }
    if (!immediate) {
      const fov = lerp(cam.fov, fovTarget, Math.min(1, dt * 10));
      if (Math.abs(fov - cam.fov) > .05) { cam.fov = fov; cam.updateProjectionMatrix(); }
    }
  }

  toggleCamera() {
    const g = this.game;
    if (!this.s?.inVehicle) {
      // On foot first person is mandatory.
      g.camPref = 'first';
      g.settings.camera = 'first';
      g.hud?.notify('ON FOOT — FIRST-PERSON VIEW', 1.6);
      return;
    }
    g.camPref = g.camPref === 'first' ? 'third' : 'first';
    g.settings.camera = g.camPref;
    g.saveSettings();
    g.hud.notify(g.camPref === 'first' ? 'FIRST PERSON' : 'THIRD PERSON');
  }

  fireIgla() {
    const g = this.game;
    if (!this.s || this.s.dead || this.inVehicle || this.dead) return;
    if (this.iglaAmmo <= 0) { g.hud?.notify('IGLA — NO MISSILES REMAINING', 1.6); return; }
    if (this.iglaCd > 0) return;
    const launched = g.aa?.playerLaunch(this);
    if (!launched) g.hud?.notify('IGLA — LAUNCH FAILED', 1.2);
  }

  dropFlares() {
    const g = this.game, v = this.inVehicle;
    if (!v) return;
    if (v.type !== 'jet' && v.type !== 'heli') { g.hud?.notify('NO COUNTERMEASURES ON THIS VEHICLE', 1.6); return; }
    if (v.flares <= 0) { g.hud?.notify('FLARES DEPLETED', 1.4); return; }
    if (v.flareCd > 0) { g.hud?.notify('COUNTERMEASURES RECHARGING', 1.1); return; }
    if (g.aa?.spawnFlares(v)) g.audio.click();
  }

  toggleCrouch() {
    this.game.crouch = !this.game.crouch;
    if (this.s) this.s.crouch = this.game.crouch;
  }

  tryJump() { this.jumpQueued = true; }

  // --------------------------------------------------------------- STATE
  onDamaged(amount, source) {
    this.lastDamage = this.game.time;
    const s = this.s;
    if (s && s.health < 30) this.game.audio.alarm();
  }

  die(source) {
    this.deaths++;
    this.dead = true;
    this.aiming = false;
    this.reloading = false; this.s.reloading = false;
    this.respawnT = this.game.replay ? 5 : 5.5;
    this.game.spectating = true;
    this.game.interactVehicle = null;
    this.game.exitPointerLock();
  }

  respawn(x, z, spawnY = null) {
    const g = this.game, s = this.s;
    this.dead = false;
    this.respawnT = 0;
    this.reloading = false; this.reloadT = 0; this.fireCd = 0;
    this.vy = 0; this.onGround = true;
    this.stamina = 100;
    this.iglaAmmo = 2; this.iglaCd = 0; this.swimming = false; s.swimming = false;
    this.grenades.forEach(n => g.scene.remove(n.mesh)); this.grenades.length = 0;
    this.nades = 3;
    if (s.inVehicle) { s.inVehicle.controlled = false; s.inVehicle = null; }
    this.boarding = null; this.boardT = 0;
    s.dead = false;
    s.health = 100;
    const gy = Number.isFinite(spawnY)
      ? Math.max(spawnY, g.world.groundAt(x, z, spawnY))
      : g.world.groundAt(x, z);
    s.pos.set(x, gy, z);
    s.group.position.copy(s.pos);
    s.hidden = true;
    s.group.visible = false;
    s.marker && (s.marker.visible = false);
    s.ammo = this.magSize; s.reserve = this.weapon.reserve;
    s.weaponName = this.weapon.name;
    this.lastDamage = g.time - 20;
    g.spectating = false;
    g.replay = null;
    this.placeCameraBehind();
    g.hud.notify('REDEPLOYED');
  }

  dispose() {
    this.grenades.forEach(n => this.game.scene.remove(n.mesh));
    this.grenades.length = 0;
    if (this.s) { this.game.scene.remove(this.s.group); this.s = null; }
  }
}
