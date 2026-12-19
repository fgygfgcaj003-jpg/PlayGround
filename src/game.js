import * as THREE from 'three';
import { World } from './world.js';
import { Effects } from './effects.js';
import { Sfx } from './audio.js';
import { Hud } from './hud.js';
import { Combat } from './combat.js';
import { AI } from './ai.js';
import { PlayerController } from './player.js';
import { buildVehicle } from './models.js';
import { heightAt, inLake, CAPS, BASE, clamp, mulberry32 } from './terrain.js';
import { VEHICLES, NAMES, AI_COUNTS, TICKET_START, KILL_TICKETS, CAP_DRAIN } from './config.js';

const $ = (id) => document.getElementById(id);

function wrapAngle(a) {
  return Math.atan2(Math.sin(a), Math.cos(a));
}

export class Game {
  constructor(container) {
    this.container = container;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.setClearColor(0xd9c3a6);
    container.appendChild(this.renderer.domElement);
    this.renderer.domElement.id = 'game-canvas';

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.4, 9000);
    this.camera.position.set(600, 300, 600);
    this.camera.lookAt(0, 40, 0);

    this.world = new World(this.scene);
    this.effects = new Effects(this.scene);
    this.sfx = new Sfx();
    this.combat = new Combat(this);
    this.ai = new AI(this);
    this.playerCtrl = new PlayerController(this);
    this.hud = new Hud(this);

    this.shadowTex = this.makeShadowTexture();
    this.shadowGeo = new THREE.PlaneGeometry(1, 1);
    this.shadowGeo.rotateX(-Math.PI / 2);
    this.shadowMat = new THREE.MeshBasicMaterial({
      map: this.shadowTex, transparent: true, depthWrite: false, opacity: 0.62,
      polygonOffset: true, polygonOffsetFactor: -2,
    });

    this.clock = new THREE.Clock();
    this.time = 0;
    this.menuAngle = 0.6;
    this.state = 'menu';
    this.units = [];
    this.player = null;
    this.unitId = 0;
    this.tickets = { ally: TICKET_START, enemy: TICKET_START };
    this.stats = this.freshStats();
    this.caps = {};
    this.look = this.playerCtrl.look;
    this.shake = 0;
    this.zoom = false;
    this.respawnTimer = 0;
    this.outsideTimer = 0;
    this.rangeMeters = 0;
    this.crosshairScreen = null;
    this.leadScreen = null;
    this.nearestTarget = null;
    this.lastHit = 0;
    this.deathPos = new THREE.Vector3();
    this.selectedVehicle = 'tank';
    this.isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    this.input = {
      keys: {},
      fire: false,
      zoom: false,
      rocket: false,
      bomb: false,
      mobileFire: false,
      mobileMg: false,
      touch: { active: false, x: 0, y: 0, up: false, down: false },
    };
    this.tmpV = new THREE.Vector3();
    this.tmpV2 = new THREE.Vector3();

    this.bindUI();
    this.bindInput();
    this.bindTouch();
    window.addEventListener('resize', () => this.onResize());

    for (const id of ['A', 'B', 'C']) {
      this.caps[id] = { id, owner: 'neutral', capture: 0, contested: false };
      this.world.setCapOwner(id, 'neutral');
    }
    if (this.isTouch) this.hud.el.mobile.classList.add('hidden');

    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  makeShadowTexture() {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 128;
    const g = cv.getContext('2d');
    const grd = g.createRadialGradient(64, 64, 4, 64, 64, 64);
    grd.addColorStop(0, 'rgba(0,0,0,0.82)');
    grd.addColorStop(0.5, 'rgba(0,0,0,0.5)');
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(cv);
    return t;
  }

  freshStats() {
    return {
      kills: 0, deaths: 0, caps: 0, score: 0, damage: 0,
      allyKills: 0, allyDeaths: 0, enemyKills: 0, enemyDeaths: 0,
    };
  }

  defOf(u) {
    if (u.kind === 'aa') {
      return { name: 'ЗУ-23 «ГРОМ»', hp: 420, speed: 0, turn: 0, radius: 3, ammo: 0, ammoUnit: '—', reload: 0, shellSpeed: 330, shellDamage: 48, gunRate: 1, gunDamage: 0, hint: '' };
    }
    return VEHICLES[u.kind];
  }

  nameOf(u) {
    if (u.isPlayer) return this.defOf(u).name;
    return u.name || NAMES[u.team][u.kind];
  }

  /* ================== UI ================== */
  bindUI() {
    this.cards = Array.from(document.querySelectorAll('#vehicleCards .vcard'));
    for (const card of this.cards) {
      card.addEventListener('click', () => this.selectVehicle(card.dataset.vehicle));
    }
    $('startBtn').addEventListener('click', () => this.startBattle(this.selectedVehicle));
    $('resumeBtn').addEventListener('click', () => this.resume());
    $('quitBtn').addEventListener('click', () => this.toMenu());
    $('againBtn').addEventListener('click', () => {
      this.toMenu();
      this.startBattle(this.selectedVehicle);
    });
    for (const btn of document.querySelectorAll('#respawnCards button')) {
      btn.addEventListener('click', () => this.respawnPlayer(btn.dataset.vehicle));
    }
    this.selectVehicle(this.selectedVehicle);
  }

  selectVehicle(kind) {
    this.selectedVehicle = kind;
    for (const card of this.cards) card.classList.toggle('selected', card.dataset.vehicle === kind);
  }

  /* ================== INPUT ================== */
  bindInput() {
    const canvas = this.renderer.domElement;
    window.addEventListener('keydown', (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key.toLowerCase();
      if (key === 'tab' || key === ' ') e.preventDefault();
      this.input.keys[key] = true;
      if (key === 'escape') {
        const sinceLock = performance.now() - (this.lastLockChange || 0);
        if (sinceLock < 300) return;
        if (this.state === 'playing') this.pause();
        else if (this.state === 'paused') this.resume();
        return;
      }
      if (key === 'tab') {
        if (this.state === 'playing' || this.state === 'dead') this.hud.el.scoreboard.classList.remove('hidden');
        return;
      }
      if (key === 'm') {
        if (this.state === 'playing' || this.state === 'dead') {
          this.hud.el.bigMap.classList.toggle('hidden');
          if (!this.hud.el.bigMap.classList.contains('hidden')) {
            this.hud.drawMap(this.hud.bigCtx, this.hud.el.bigMapCanvas.width, true);
          }
        }
        return;
      }
      if (this.state === 'menu') {
        if (key >= '1' && key <= '4') {
          this.selectVehicle(['tank', 'spaa', 'heli', 'jet'][Number(key) - 1]);
        }
        if (key === 'enter') this.startBattle(this.selectedVehicle);
        return;
      }
      if (this.state === 'dead') {
        if (key >= '1' && key <= '4') this.respawnPlayer(['tank', 'spaa', 'heli', 'jet'][Number(key) - 1]);
        return;
      }
      if (this.state === 'playing') {
        if (key === 'r') this.input.rocket = true;
        if (key === 'b') this.input.bomb = true;
        if (key === 'c') this.playerCtrl.zoomToggle = !this.playerCtrl.zoomToggle;
      }
    });
    window.addEventListener('keyup', (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key.toLowerCase();
      this.input.keys[key] = false;
      if (key === 'tab') this.hud.el.scoreboard.classList.add('hidden');
    });

    canvas.addEventListener('mousedown', (e) => {
      if (this.state !== 'playing') return;
      if (e.target.closest && e.target.closest('button')) return;
      if (e.button === 0) {
        this.input.fire = true;
        this.sfx.init();
        this.requestLock();
      }
      if (e.button === 2) this.input.zoom = true;
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) this.input.fire = false;
      if (e.button === 2) this.input.zoom = false;
    });
    window.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('mousemove', (e) => {
      if (this.state !== 'playing') return;
      if (document.pointerLockElement !== canvas) return;
      const p = this.player;
      if (!p || !p.alive) return;
      const sens = 0.0021 * (this.playerCtrl.zoom ? 0.38 : 1);
      this.playerCtrl.look.yaw -= e.movementX * sens;
      this.playerCtrl.look.pitch -= e.movementY * sens;
      const lim = p.isAir ? (p.kind === 'jet' ? 1.15 : 0.9) : 0.5;
      this.playerCtrl.look.pitch = clamp(this.playerCtrl.look.pitch, -lim, lim);
    });
    window.addEventListener('wheel', (e) => {
      if (this.state !== 'playing') return;
      if (e.deltaY > 0) this.playerCtrl.zoomToggle = false;
      else this.playerCtrl.zoomToggle = true;
    }, { passive: true });

    document.addEventListener('pointerlockchange', () => {
      this.lastLockChange = performance.now();
      if (!document.pointerLockElement && this.state === 'playing' && !this.isTouch) {
        this.pause();
      }
    });
  }

  requestLock() {
    if (this.isTouch) return;
    try {
      const p = this.renderer.domElement.requestPointerLock();
      if (p && p.catch) p.catch(() => {});
    } catch { /* ignore */ }
  }

  bindTouch() {
    const canvas = this.renderer.domElement;
    let lookId = null;
    let lx = 0;
    let ly = 0;
    canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch') return;
      if (this.state !== 'playing') return;
      lookId = e.pointerId;
      lx = e.clientX;
      ly = e.clientY;
      this.sfx.init();
    });
    canvas.addEventListener('pointermove', (e) => {
      if (e.pointerId !== lookId || this.state !== 'playing') return;
      const dx = e.clientX - lx;
      const dy = e.clientY - ly;
      lx = e.clientX;
      ly = e.clientY;
      this.playerCtrl.look.yaw -= dx * 0.004;
      this.playerCtrl.look.pitch = clamp(this.playerCtrl.look.pitch - dy * 0.004, -1.1, 1.1);
    });
    const end = (e) => { if (e.pointerId === lookId) lookId = null; };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);

    const stick = $('stick');
    const knob = $('stickKnob');
    let stickId = null;
    const moveStick = (e) => {
      const r = stick.getBoundingClientRect();
      let dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      let dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      const len = Math.hypot(dx, dy);
      if (len > 1) { dx /= len; dy /= len; }
      this.input.touch.x = dx;
      this.input.touch.y = -dy;
      this.input.touch.active = true;
      knob.style.transform = `translate(${dx * 32}px, ${dy * 32}px)`;
    };
    stick.addEventListener('pointerdown', (e) => {
      stickId = e.pointerId;
      stick.setPointerCapture(e.pointerId);
      moveStick(e);
    });
    stick.addEventListener('pointermove', (e) => { if (e.pointerId === stickId) moveStick(e); });
    const endStick = (e) => {
      if (e.pointerId !== stickId) return;
      stickId = null;
      this.input.touch.active = false;
      this.input.touch.x = 0;
      this.input.touch.y = 0;
      knob.style.transform = '';
    };
    stick.addEventListener('pointerup', endStick);
    stick.addEventListener('pointercancel', endStick);

    const hold = (id, on, off) => {
      const el = $(id);
      el.addEventListener('pointerdown', (e) => { e.preventDefault(); on(); });
      el.addEventListener('pointerup', (e) => { e.preventDefault(); off(); });
      el.addEventListener('pointercancel', () => off());
      el.addEventListener('pointerleave', () => off());
    };
    hold('mFire', () => { this.input.mobileFire = true; this.sfx.init(); }, () => { this.input.mobileFire = false; });
    hold('mAltUp', () => { this.input.touch.up = true; }, () => { this.input.touch.up = false; });
    hold('mAltDown', () => { this.input.touch.down = true; }, () => { this.input.touch.down = false; });
    $('mRocket').addEventListener('pointerdown', (e) => { e.preventDefault(); this.input.rocket = true; });
    $('mZoom').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.playerCtrl.zoomToggle = !this.playerCtrl.zoomToggle;
    });
  }

  /* ================== BATTLE LIFECYCLE ================== */
  startBattle(kind) {
    this.clearBattle();
    this.state = 'playing';
    this.time = 0;
    this.tickets = { ally: TICKET_START, enemy: TICKET_START };
    this.stats = this.freshStats();
    this.shake = 0;
    this.outsideTimer = 0;
    this.respawnTimer = 0;
    for (const id of ['A', 'B', 'C']) {
      this.caps[id] = { id, owner: 'neutral', capture: 0, contested: false };
      this.world.setCapOwner(id, 'neutral');
    }
    this.sfx.init();
    this.hud.reset();
    this.hud.el.menu.classList.add('hidden');
    this.hud.el.hud.classList.remove('hidden');
    this.hud.el.pause.classList.add('hidden');
    this.hud.el.endScreen.classList.add('hidden');
    this.hud.el.mobile.classList.toggle('hidden', !this.isTouch);
    this.playerCtrl.spawn(kind);
    this.spawnInitialAI();
    this.hud.updateTop();
    this.requestLock();
    this.lastLockChange = performance.now();
  }

  clearBattle() {
    for (const u of this.units) {
      this.scene.remove(u.mesh);
      if (u.isAir && u.shadow) this.scene.remove(u.shadow);
    }
    this.units = [];
    this.player = null;
    this.combat.reset();
    this.hud.reset();
    this.sfx.stopEngine();
    this.hud.el.scoreboard.classList.add('hidden');
    this.hud.el.bigMap.classList.add('hidden');
    this.hud.el.respawn.classList.add('hidden');
    this.hud.el.endScreen.classList.add('hidden');
    this.hud.el.pause.classList.add('hidden');
  }

  toMenu() {
    this.clearBattle();
    this.state = 'menu';
    this.hud.el.hud.classList.add('hidden');
    this.hud.el.menu.classList.remove('hidden');
    this.hud.el.mobile.classList.add('hidden');
    this.camera.up.set(0, 1, 0);
    if (document.pointerLockElement) document.exitPointerLock();
  }

  pause() {
    if (this.state !== 'playing') return;
    this.state = 'paused';
    this.input.fire = false;
    this.input.zoom = false;
    this.hud.el.pause.classList.remove('hidden');
    this.sfx.stopEngine();
    if (document.pointerLockElement) document.exitPointerLock();
  }

  resume() {
    if (this.state !== 'paused') return;
    this.state = 'playing';
    this.hud.el.pause.classList.add('hidden');
    this.sfx.engine(this.player ? this.player.kind : 'tank');
    this.requestLock();
    this.lastLockChange = performance.now();
  }

  endBattle(win) {
    if (this.state === 'over') return;
    this.state = 'over';
    this.sfx.stopEngine();
    this.hud.showEnd(win, this.stats);
    if (document.pointerLockElement) document.exitPointerLock();
  }

  checkWin() {
    if (this.state === 'over') return;
    if (this.tickets.enemy <= 0) this.endBattle(true);
    else if (this.tickets.ally <= 0) this.endBattle(false);
  }

  /* ================== SPAWNING ================== */
  createUnit({ team, kind, pos, yaw = 0, isPlayer = false }) {
    const model = buildVehicle(kind, team);
    const isAir = kind === 'heli' || kind === 'jet';
    const isStatic = kind === 'aa';
    model.group.position.copy(pos);
    if (!isAir) model.group.position.y = heightAt(pos.x, pos.z);
    model.group.rotation.order = 'YXZ';
    model.group.rotation.y = yaw;
    this.scene.add(model.group);

    const shadowSize = kind === 'tank' ? [6.6, 9.8] : kind === 'spaa' ? [6.2, 9.2] : kind === 'aa' ? [9, 9] : kind === 'heli' ? [8.5, 11] : [10, 12];
    let shadow;
    if (isAir) {
      shadow = new THREE.Mesh(this.shadowGeo, this.shadowMat.clone());
      shadow.visible = false;
      shadow.renderOrder = 1;
      this.scene.add(shadow);
    } else {
      shadow = new THREE.Mesh(this.shadowGeo, this.shadowMat);
      shadow.position.y = 0.12;
      model.group.add(shadow);
    }
    shadow.scale.set(shadowSize[0], 1, shadowSize[1]);
    const def = kind === 'aa' ? this.defOf({ kind: 'aa' }) : VEHICLES[kind];
    const u = {
      id: ++this.unitId, team, kind, isPlayer,
      name: isPlayer ? def.name : NAMES[team][kind],
      model, mesh: model.group, pos: model.group.position,
      hp: def.hp, maxHp: def.hp, radius: def.radius,
      isAir, isStatic,
      alive: true, yaw, pitch: 0, roll: 0, lastYaw: yaw,
      speed: isAir && kind === 'jet' ? 140 : 0,
      vy: 0, throttle: kind === 'jet' ? 0.85 : 0.5,
      turretYaw: yaw, gunPitch: 0, hullPitch: 0,
      reload: 0, fireTimer: 0, rocketCd: 0, bombCd: 0, mgTimer: 0,
      ammo: def.ammo || 0, rockets: def.rockets || 0, bombs: def.bombs || 0,
      vel: new THREE.Vector3(), prevX: pos.x, prevZ: pos.z,
      aiTimer: Math.random() * 2, avoid: 0, target: null,
      respawnTimer: 0, recoil: 0, lastHitTime: -99,
      homePos: pos.clone(), shadow,
    };
    if (kind === 'aa') u.name = NAMES[team].aa;
    this.units.push(u);
    return u;
  }

  playerSpawn(kind) {
    if (kind === 'tank' || kind === 'spaa') {
      return new THREE.Vector3(230, heightAt(230, 150), 150);
    }
    if (kind === 'heli') {
      return new THREE.Vector3(-370, heightAt(-370, 140) + 46, 140);
    }
    return new THREE.Vector3(0, heightAt(0, 450) + 250, 450);
  }

  groundSpawn(team, kind) {
    const rnd = Math.random;
    if (team === 'ally') {
      for (let i = 0; i < 40; i++) {
        const x = (rnd() - 0.5) * 620;
        const z = 120 + rnd() * 340;
        if (!inLake(x, z) && heightAt(x, z) > 0 && Math.abs(x) < 620) return new THREE.Vector3(x, heightAt(x, z), z);
      }
      return new THREE.Vector3(0, heightAt(0, 200), 200);
    }
    for (let i = 0; i < 60; i++) {
      const a = rnd() * Math.PI * 2;
      const r = 950 + rnd() * 1300;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (Math.hypot(x, z) > 2300) continue;
      if (inLake(x, z)) continue;
      const h = heightAt(x, z);
      if (h < 2 || h > 170) continue;
      return new THREE.Vector3(x, h, z);
    }
    return new THREE.Vector3(1500, heightAt(1500, 0), 0);
  }

  airSpawn(team, kind) {
    const rnd = Math.random;
    if (team === 'ally') {
      const pos = new THREE.Vector3((rnd() - 0.5) * 300, heightAt(0, 300) + (kind === 'jet' ? 320 : 110), 500 + rnd() * 200);
      return pos;
    }
    const a = rnd() * Math.PI * 2;
    const r = 1900 + rnd() * 500;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const y = heightAt(x, z) + (kind === 'jet' ? 330 + rnd() * 120 : 110 + rnd() * 40);
    return new THREE.Vector3(x, y, z);
  }

  spawnAI(team, kind, index = 0) {
    let pos;
    let yaw = Math.random() * Math.PI * 2;
    if (kind === 'aa') {
      if (team === 'ally') {
        pos = new THREE.Vector3(-150, heightAt(-150, 300), 300);
      } else {
        const c = CAPS[index % CAPS.length];
        const a = Math.random() * Math.PI * 2;
        pos = new THREE.Vector3(c.x + Math.cos(a) * 55, heightAt(c.x, c.z), c.z + Math.sin(a) * 55);
      }
      yaw = 0;
    } else if (kind === 'jet' || kind === 'heli') {
      pos = this.airSpawn(team, kind);
      yaw = Math.atan2(-(0 - pos.x), -(0 - pos.z));
      if (team === 'enemy') yaw = Math.atan2(-(0 - pos.x), -(0 - pos.z));
    } else {
      pos = this.groundSpawn(team, kind);
      yaw = Math.atan2(-(0 - pos.x), -(0 - pos.z));
    }
    const u = this.createUnit({ team, kind, pos, yaw });
    u.spawnIndex = index;
    if (kind === 'jet' || kind === 'heli') {
      u.speed = kind === 'jet' ? 135 : 20;
      u.pitch = 0;
    }
    return u;
  }

  spawnInitialAI() {
    for (const team of ['ally', 'enemy']) {
      const counts = AI_COUNTS[team];
      for (const kind of Object.keys(counts)) {
        for (let i = 0; i < counts[kind]; i++) this.spawnAI(team, kind, i);
      }
    }
  }

  respawnAI(u) {
    const def = u.kind === 'aa' ? this.defOf(u) : VEHICLES[u.kind];
    u.alive = true;
    u.hp = u.maxHp = def.hp;
    u.mesh.visible = true;
    u.ammo = def.ammo || 0;
    u.rockets = def.rockets || 0;
    u.bombs = def.bombs || 0;
    u.reload = 0;
    u.fireTimer = 0;
    u.rocketCd = 0;
    u.target = null;
    u.aiTimer = 0;
    u.avoid = 0;
    u.speed = 0;
    u.vy = 0;
    u.recoil = 0;
    if (u.kind === 'aa') {
      u.pos.copy(u.homePos);
      u.yaw = 0;
    } else if (u.isAir) {
      const pos = this.airSpawn(u.team, u.kind);
      u.pos.copy(pos);
      u.yaw = Math.atan2(-(0 - pos.x), -(0 - pos.z));
      u.speed = u.kind === 'jet' ? 135 : 20;
      u.pitch = 0;
      u.roll = 0;
    } else {
      const pos = this.groundSpawn(u.team, u.kind);
      u.pos.copy(pos);
      u.yaw = Math.atan2(-(0 - pos.x), -(0 - pos.z));
    }
    u.prevX = u.pos.x;
    u.prevZ = u.pos.z;
    u.vel.set(0, 0, 0);
    u.mesh.quaternion.identity();
    u.mesh.rotation.y = u.yaw;
  }

  respawnPlayer(kind) {
    if (this.state !== 'dead') return;
    const old = this.player;
    if (old) {
      this.scene.remove(old.mesh);
      if (old.isAir && old.shadow) this.scene.remove(old.shadow);
      this.units = this.units.filter((u) => u !== old);
    }
    this.hud.hideDeath();
    this.hud.el.bigMap.classList.add('hidden');
    this.state = 'playing';
    this.respawnTimer = 0;
    this.playerCtrl.spawn(kind);
    this.requestLock();
    this.lastLockChange = performance.now();
  }

  /* ================== EVENTS ================== */
  onUnitKilled(victim, killer) {
    this.tickets[victim.team] = Math.max(0, this.tickets[victim.team] - KILL_TICKETS);
    const killerName = killer ? (killer.isPlayer ? 'ВЫ' : this.nameOf(killer)) : 'АВАРИЯ';
    const victimName = victim.isPlayer ? 'ВЫ' : this.nameOf(victim);
    this.hud.addKill(killerName, victimName, victim.team === 'enemy');
    if (killer && killer.isPlayer) {
      this.stats.kills++;
      this.stats.score += victim.isAir ? 220 : 150;
      this.sfx.ping();
    } else if (killer && killer.team === 'ally') {
      this.stats.allyKills++;
      this.stats.score += 25;
    }
    if (victim.team === 'enemy') this.stats.allyDeaths++;
    if (victim.team === 'ally') this.stats.enemyKills++;
    if (victim.isPlayer) {
      this.stats.deaths++;
      this.onPlayerDeath(killer);
    } else {
      victim.respawnTimer = victim.kind === 'aa' ? 22 + Math.random() * 10 : 11 + Math.random() * 9;
    }
    this.checkWin();
  }

  onPlayerDeath(killer) {
    if (this.state !== 'playing') return;
    this.state = 'dead';
    this.respawnTimer = 5;
    this.deathPos.copy(this.player.pos);
    if (!this.player.isAir) this.deathPos.y += 1.5;
    const by = killer ? this.nameOf(killer) : 'потеря машины';
    this.hud.showDeath(killer ? `Вас уничтожил: ${by}` : 'Машина потеряна. Причина: столкновение с землёй');
    this.hud.el.crosshair.style.opacity = '0';
    this.hud.el.leadDot.style.display = 'none';
    this.sfx.stopEngine();
    if (document.pointerLockElement) document.exitPointerLock();
  }

  onPlayerDamaged(amount, attacker, hitPos) {
    if (this.state !== 'playing' || !this.player) return;
    this.shake = Math.min(1.8, this.shake + Math.min(0.7, amount * 0.008));
    const cam = this.camera;
    const camDir = cam.getWorldDirection(this.tmpV);
    const right = this.tmpV2.crossVectors(camDir, cam.up).normalize();
    const src = attacker ? attacker.pos : (hitPos || this.player.pos);
    const dx = src.x - this.player.pos.x;
    const dy = src.y - this.player.pos.y;
    const dz = src.z - this.player.pos.z;
    const f = dx * camDir.x + dy * camDir.y + dz * camDir.z;
    const r = dx * right.x + dy * right.y + dz * right.z;
    this.hud.damage(Math.atan2(r, f));
    this.lastHit = this.time;
  }

  onHitmarker(amount) {
    this.hud.hitmarker();
    if (Math.random() < 0.5) this.sfx.hit();
  }

  volumeAt(pos) {
    const d = this.camera.position.distanceTo(pos);
    return clamp(1.15 - d / 1800, 0.06, 1);
  }

  /* ================== UPDATE ================== */
  updateCaps(dt) {
    for (const c of CAPS) {
      const cap = this.caps[c.id];
      let ally = 0;
      let enemy = 0;
      let playerInside = false;
      for (const u of this.units) {
        if (!u.alive) continue;
        const d = Math.hypot(u.pos.x - c.x, u.pos.z - c.z);
        if (d > 86) continue;
        if (u.isAir) {
          const agl = u.pos.y - heightAt(u.pos.x, u.pos.z);
          if (agl > 75) continue;
        }
        if (u.team === 'ally') ally++; else enemy++;
        if (u.isPlayer) playerInside = true;
      }
      cap.contested = ally > 0 && enemy > 0;
      const rate = 0.115;
      if (ally > 0 && enemy === 0) {
        cap.capture += dt * rate * (1 + Math.min(2, ally - 1) * 0.15 + (playerInside ? 0.6 : 0));
      } else if (enemy > 0 && ally === 0) {
        cap.capture -= dt * rate * (1 + Math.min(2, enemy - 1) * 0.15);
      } else {
        cap.capture += (0 - cap.capture) * Math.min(1, dt * 0.5);
      }
      cap.capture = clamp(cap.capture, -1.2, 1.2);
      if (cap.capture >= 1 && cap.owner !== 'ally') {
        cap.owner = 'ally';
        cap.capture = 0;
        this.world.setCapOwner(c.id, 'ally');
        this.hud.addEvent(`СОЮЗ ЗАХВАТИЛ ТОЧКУ ${c.id}`, true);
        if (playerInside) {
          this.stats.caps++;
          this.stats.score += 200;
          this.sfx.ping();
        }
      } else if (cap.capture <= -1 && cap.owner !== 'enemy') {
        cap.owner = 'enemy';
        cap.capture = 0;
        this.world.setCapOwner(c.id, 'enemy');
        this.hud.addEvent(`ПРОТИВНИК ЗАХВАТИЛ ТОЧКУ ${c.id}`, false);
      }
    }
    for (const id of ['A', 'B', 'C']) {
      const cap = this.caps[id];
      if (cap.owner === 'ally') this.tickets.enemy = Math.max(0, this.tickets.enemy - CAP_DRAIN * dt);
      else if (cap.owner === 'enemy') this.tickets.ally = Math.max(0, this.tickets.ally - CAP_DRAIN * dt);
    }
  }

  updateAIRespawns(dt) {
    for (const u of this.units) {
      if (u.isPlayer || u.alive) continue;
      u.respawnTimer -= dt;
      if (u.respawnTimer <= 0) this.respawnAI(u);
    }
  }

  updateDeath(dt) {
    this.respawnTimer -= dt;
    if (this.respawnTimer <= 0) {
      const kind = this.player ? this.player.kind : 'tank';
      this.respawnPlayer(kind);
    }
  }

  updateDeathCamera(dt) {
    const cam = this.camera;
    this.deathAngle = (this.deathAngle || 0) + dt * 0.22;
    const r = 46;
    const y = this.deathPos.y + 22;
    cam.position.set(
      this.deathPos.x + Math.cos(this.deathAngle) * r,
      Math.max(y, heightAt(this.deathPos.x + Math.cos(this.deathAngle) * r, this.deathPos.z + Math.sin(this.deathAngle) * r) + 4),
      this.deathPos.z + Math.sin(this.deathAngle) * r,
    );
    cam.up.set(0, 1, 0);
    cam.lookAt(this.deathPos);
    if (cam.fov !== 58) {
      cam.fov += (58 - cam.fov) * Math.min(1, dt * 4);
      cam.updateProjectionMatrix();
    }
  }

  updateMenuCamera(dt) {
    this.menuAngle += dt * 0.045;
    const r = 780;
    const cam = this.camera;
    cam.position.set(
      Math.cos(this.menuAngle) * r,
      300 + Math.sin(this.menuAngle * 1.7) * 30,
      Math.sin(this.menuAngle) * r,
    );
    cam.up.set(0, 1, 0);
    cam.lookAt(0, 40, 80);
    if (cam.fov !== 60) {
      cam.fov += (60 - cam.fov) * Math.min(1, dt * 3);
      cam.updateProjectionMatrix();
    }
  }

  updateEndCamera(dt) {
    this.endAngle = (this.endAngle || 0.4) + dt * 0.06;
    const cam = this.camera;
    cam.position.set(Math.cos(this.endAngle) * 560, 250, Math.sin(this.endAngle) * 560);
    cam.up.set(0, 1, 0);
    cam.lookAt(0, 30, 0);
  }

  loop() {
    requestAnimationFrame(this.loop);
    let dt = this.clock.getDelta();
    if (dt > 0.05) dt = 0.05;
    if (dt <= 0) dt = 0.0001;
    this.time += dt;

    if (this.state === 'menu') {
      this.world.update(dt, this.time);
      this.effects.update(dt);
      this.updateMenuCamera(dt);
    } else if (this.state === 'paused') {
      // frozen
    } else if (this.state === 'playing') {
      this.world.update(dt, this.time);
      this.effects.update(dt);
      this.playerCtrl.update(dt);
      if (this.state === 'playing') {
        this.ai.update(dt);
        this.combat.update(dt);
        this.updateCaps(dt);
        this.updateAIRespawns(dt);
        this.checkWin();
        this.shake = Math.max(0, this.shake - dt * 2.4);
      }
      this.hud.update(dt);
    } else if (this.state === 'dead') {
      this.world.update(dt, this.time);
      this.effects.update(dt);
      this.ai.update(dt);
      this.combat.update(dt);
      this.updateCaps(dt);
      this.updateAIRespawns(dt);
      this.updateDeath(dt);
      if (this.state === 'dead') this.updateDeathCamera(dt);
      this.checkWin();
      this.shake = Math.max(0, this.shake - dt * 2.4);
      this.hud.update(dt);
    } else if (this.state === 'over') {
      this.world.update(dt, this.time);
      this.effects.update(dt);
      this.updateEndCamera(dt);
    }

    this.updateShadows();
    const lists = this.combat.getRenderLists();
    this.effects.renderProjectiles(lists.ally, lists.enemy, lists.shells, lists.rockets);
    this.renderer.render(this.scene, this.camera);
  }

  updateShadows() {
    for (const u of this.units) {
      if (!u.shadow) continue;
      if (u.isAir) {
        if (!u.alive) { u.shadow.visible = false; continue; }
        const g = heightAt(u.pos.x, u.pos.z);
        const agl = Math.max(0, u.pos.y - g);
        const k = clamp(1 - agl / 430, 0, 1);
        u.shadow.visible = k > 0.03;
        if (u.shadow.visible) {
          u.shadow.position.set(u.pos.x, g + 0.25, u.pos.z);
          const s = 1 + agl * 0.0035;
          u.shadow.scale.set((u.kind === 'jet' ? 10 : 8.5) * s, 1, (u.kind === 'jet' ? 12 : 11) * s);
          u.shadow.material.opacity = 0.55 * k;
        }
      } else {
        u.shadow.visible = u.alive;
      }
    }
  }

  onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }
}
