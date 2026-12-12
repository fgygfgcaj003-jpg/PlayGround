import * as THREE from 'three';
import { World } from './world.js';
import { FX } from './fx.js';
import { AudioManager } from './audio.js';
import { HUD } from './hud.js';
import { Soldier, Ragdoll } from './entities.js';
import { Vehicle } from './vehicles.js';
import { preloadHelicopterModels } from './heliModels.js';
import {
  detectDevice, clamp, lerp, rand, randInt, pick, dist2, terrainHeight, formatTime, WORLD
} from './util.js';
import { PlayerController } from './player.js';
import { BotDirector } from './ai.js';
import { AirDefenseSystem } from './aa.js';
import { MatchManager } from './match.js';
import { UI } from './ui.js';
import { bindInput } from './input.js';
import {
  isCarrierBase, isAmphibiousMode, usableSpawnBases, resolveSpawnBase,
  defaultSpawnBase, recoverySpawnBase, canUseSpawnBase, openingOwner, homeStagingBase
} from './spawnRules.js';

const $ = id => document.getElementById(id);

const BASE_SETTINGS = {
  quality: 'high', adaptive: true, resolutionScale: 1, drawScale: 1,
  shadows: 'high', fpsLimit: 60, weather: 'clear', camera: 'third', layout: 'auto',
  perf: true, replayCamera: true, markers: true, volume: .8, music: .35, radio: true,
  sensitivity: 1, stickScale: 1, invertY: false,
  botCount: 80, difficulty: 'regular', tickets: 350, sound: true
};

const VEHICLE_CATS = [
  ['tanks', 'tank'], ['apcs', 'apc'], ['trucks', 'truck'], ['buggies', 'buggy'],
  ['helis', 'heli'], ['jets', 'jet'], ['boats', 'boat']
];

function markerTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 48;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(24, 24, 2, 24, 24, 22);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(.4, 'rgba(255,255,255,.85)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(24, 24, 22, 0, 7); ctx.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.settings = this.loadSettings();
    this.soundOn = this.settings.sound !== false;
    this.playerTeamPref = 'blue';
    this.selectedSpawnId = 'F';
    this.combatHoldUntil = 0;
    this.camPref = this.settings.camera || 'third';
    this.showMarkers = this.settings.markers !== false;
    this.keys = {};
    this.mouseDown = false;
    this.pointerLocked = false;
    this.input = {
      forward: 0, back: 0, strafe: 0, brake: false, fire: false, firePrimary: false, aim: false,
      up: false, down: false, pitch: 0, roll: 0, yaw: 0, throttle: 0, gearToggle: false
    };

    this.soldiers = []; this.vehicles = []; this.ragdolls = []; this.debris = [];
    this.pendingBlasts = [];
    this.debrisMat = new THREE.MeshStandardMaterial({ color: 0x2c2824, roughness: .92, metalness: .18 });
    this.captureState = {}; this.captureTime = {}; this.zoneCounts = {};
    this.blueFlags = 0; this.redFlags = 0;
    this.match = null; this.matchTime = 0;
    this.inMatch = false; this.resultsShown = false; this.paused = true;
    this.mapOpen = false; this.spectating = false; this.replay = null;
    this.crouch = false; this.interactVehicle = null;
    this.botTarget = { blue: 0, red: 0 };
    this.time = 0; this.menuAngle = .7;
    this.dynScale = 1;
    this.fps = 60; this.lastRender = 0; this.lastTime = 0;
    this.frameCount = 0; this.fpsClock = 0; this.adaptClock = 0;
    this.respawnT = 0;
    this.lastConfig = null;
    this.awaitingSpawn = false;
    this.spawnChoiceTimer = null;
    this.lowFpsCount = 0;
    this.ignoreUnlockUntil = 0;

    const coarsePointer = window.matchMedia?.('(pointer: coarse)').matches;
    try {
      this.renderer = new THREE.WebGLRenderer({
        // Keep MSAA on desktop so distant geometry does not shimmer into
        // jagged pixels; only touch devices drop it to save fill rate.
        canvas, antialias: !coarsePointer, powerPreference: 'high-performance', alpha: false, stencil: false
      });
    } catch (err) {
      $('fatal').classList.remove('hidden');
      $('fatal-msg').textContent = 'WebGL2 is required to run this simulation. ' + (err?.message || '');
      throw err;
    }
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, .08, 5200);
    this.camera.position.set(900, 260, 1050);
    this.camera.lookAt(0, 20, 0);
    this.scene.add(this.camera);

    this.device = detectDevice(this.renderer);
    if (!this._hadSaved) {
      this.settings.quality = this.device.preset;
      this.settings.adaptive = !!this.device.mobile;
      this.settings.resolutionScale = this.device.mobile ? .88 : 1;
      this.settings.shadows = this.device.preset === 'low' ? 'off' : 'high';
      this.settings.fpsLimit = this.device.mobile ? 60 : 60;
      this.settings.botCount = this.device.mobile ? 50 : 80;
    }
    this.quality = this.settings.quality;
    // Dynamic resolution is enabled on desktop too: it keeps the frame budget
    // playable on integrated GPUs instead of forcing native resolution.
    this.settings.adaptive = true;
    if (this.device.mobile) this.settings.resolutionScale = Math.min(1, this.settings.resolutionScale || .9);

    this.fx = new FX(this.scene);
    this.audio = new AudioManager();
    this.audio.radioOn = this.settings.radio !== false;
    this.markerTex = markerTexture();

    this.capturePoints = [];
    this.playerCtrl = null;
    this.player = null;
    this.ai = null;
    this.aa = null;
    this.lockTarget = null;
    this.matchMgr = null;
    this.hud = null;
    this.ui = null;

    this._resize = () => this.onResize();
    window.addEventListener('resize', this._resize);
  }

  // ------------------------------------------------------------- SETTINGS
  loadSettings() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem('ravenfield.settings') || 'null'); } catch (e) { }
    this._hadSaved = !!saved;
    return { ...BASE_SETTINGS, ...(saved || {}) };
  }
  saveSettings() {
    try { localStorage.setItem('ravenfield.settings', JSON.stringify(this.settings)); } catch (e) { }
  }
  resetSettings() {
    this.settings = { ...BASE_SETTINGS };
    if (this.device) {
      this.settings.quality = this.device.preset;
      this.settings.adaptive = !!this.device.mobile;
      this.settings.resolutionScale = this.device.mobile ? .88 : 1;
      this.settings.shadows = this.device.preset === 'low' ? 'off' : 'high';
    }
    this.camPref = this.settings.camera;
    this.showMarkers = this.settings.markers;
    this.applyRendererSettings(true);
    this.applyInputLayout();
    this.world?.setQuality(this.settings.quality);
    this.world?.setWeather(this.settings.weather);
    this.saveSettings();
    this.hud?.notify('SETTINGS RESET TO HARDWARE DEFAULT');
  }

  // Never let adaptive resolution drop below native-looking territory. The
  // previous scaler could descend to 60% and blur distant silhouettes badly.
  dynFloor() { return .9; }

  applyRendererSettings(save = false) {
    if (!this.renderer) return;
    const q = this.settings.quality;
    const dpr = window.devicePixelRatio || 1;
    // Keep the backing store inside a sane budget: a 4K/Retina canvas at 2.5x
    // was the single biggest frame-time cost on mid-range GPUs.
    const cap = q === 'low' ? 1.05 : q === 'medium' ? 1.3 : q === 'ultra' ? 2.0 : 1.6;
    const floor = this.dynFloor();
    const dyn = this.settings.adaptive ? Math.max(floor, this.dynScale) : 1;
    const userScale = clamp(this.settings.resolutionScale || 1, .9, 1);
    this.settings.resolutionScale = userScale;
    // Apply one combined floor: multiplying separate .9 controls would still
    // render at 81%, which is visibly soft on distant aircraft and terrain.
    const scale = Math.max(floor, dyn * userScale);
    this.renderer.setPixelRatio(clamp(Math.min(dpr, cap) * scale, .7, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    const sh = this.settings.shadows;
    this.renderer.shadowMap.enabled = sh !== 'off';
    this.renderer.shadowMap.type = sh === 'high' ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    this.world?.setQuality(q);
    if (this.world?.sun) this.world.sun.castShadow = sh !== 'off';
    this.camera.far = clamp(5300 * (this.settings.drawScale || 1), 4000, 6400);
    this.camera.updateProjectionMatrix();
    $('perf')?.classList.toggle('hidden', !this.settings.perf);
    if (save) this.saveSettings();
  }

  applyQuality(q) {
    this.settings.quality = q;
    const sh = { low: 'off', medium: 'low', high: 'high', ultra: 'high' }[q];
    if (sh) this.settings.shadows = sh;
    this.world?.setQuality(q);
    this.applyRendererSettings(true);
    this.ui?._applyDeviceLabels();
    this.ui?.syncSettings();
    if (this.inMatch) this.hud?.notify('GRAPHICS PRESET — ' + q.toUpperCase());
  }

  applyInputLayout() {
    const forced = this.settings.layout;
    const touch = forced === 'desktop' ? false : (forced === 'touch' ? true : !!this.device?.touch);
    this.touchEnabled = touch;
    document.body.classList.toggle('touch-device', touch);
    document.body.classList.toggle('no-touch', !touch);
    const z = $('stick-zone'), b = document.querySelector('.touch-buttons');
    if (z) z.style.transform = `scale(${this.settings.stickScale || 1})`;
    if (b) b.style.transform = `scale(${this.settings.stickScale || 1})`;
    this.updateTouchVisibility();
    this.saveSettings();
  }
  updateInputMode() { this.applyInputLayout(); }

  updateTouchVisibility() {
    const show = this.inMatch && this.touchEnabled && !this.resultsShown;
    $('touch-controls')?.classList.toggle('hidden', !show);
    document.body.classList.remove('mode-infantry', 'mode-vehicle', 'mode-spectator');
    if (!this.inMatch) return;
    const pc = this.playerCtrl;
    if (!pc || !pc.s || pc.dead || pc.dead && this.spectating) document.body.classList.add('mode-spectator');
    else if (pc.s.inVehicle) document.body.classList.add('mode-vehicle');
    else document.body.classList.add('mode-infantry');
  }

  audioInit() {
    if (this.audio.ready) {
      if (this.soundOn) this.audio.setVolumes(this.settings.volume, this.settings.music);
      return;
    }
    if (this.settings.sound === false) { this.soundOn = false; return; }
    this.audio.init();
    this.audio.setVolumes(this.settings.volume, this.settings.music);
    this.audio.radioOn = this.settings.radio !== false;
  }

  // ------------------------------------------------------------- BOOT
  async init() {
    this.updateLoading(.03, 'INITIALIZING SYSTEMS');
    try {
      await preloadHelicopterModels();
    } catch (err) {
      console.warn('[RAVENFIELD] helicopter models unavailable, using procedural airframes', err);
    }
    this.updateLoading(.08, 'BUILDING TERRAIN');
    this.world = new World(this.scene, this.renderer, this.settings.quality, (p, s) => this.updateLoading(p, s));
    await this.world.ready;
    this.capturePoints = this.world.capturePoints;
    for (const cp of this.capturePoints) {
      // Opening layout: only the carrier is blue.  Every island flag starts
      // neutral and is captured gradually during the match.
      const owner = openingOwner(cp);
      this.captureState[cp.id] = {
        owner, progress: owner === 'neutral' ? 0 : 100,
        captureTeam: null, contested: false
      };
      this.captureTime[cp.id] = 0;
    }
    this.blueFlags = this.capturePoints.filter(c => this.captureState[c.id].owner === 'blue').length;
    this.redFlags = this.capturePoints.filter(c => this.captureState[c.id].owner === 'red').length;

    this.hud = new HUD(this);
    this.matchMgr = new MatchManager(this);
    // Paint the 3D flags to match the opening ownership (carrier blue, every
    // island flag neutral) before the menu is shown.
    for (const cp of this.capturePoints) this.matchMgr.paintFlag(cp.id, this.captureState[cp.id].owner);
    this.playerCtrl = new PlayerController(this);
    this.ai = new BotDirector(this);
    this.aa = new AirDefenseSystem(this);
    this.applyRendererSettings();
    this.applyInputLayout();
    this.world.setWeather(this.settings.weather);
    if (this.settings.weather !== 'clear') { /* weather applied after light setup */ }
    this.ui = new UI(this);
    bindInput(this);
    this.updateLoading(1, 'SYSTEMS READY');
    this.audio.setVolumes(this.soundOn ? this.settings.volume : 0, this.soundOn ? this.settings.music : 0);

    await new Promise(r => setTimeout(r, 260));
    $('loading').classList.add('hidden');
    this.inMatch = false; this.paused = true;
    this.ui.showMenu();
    this.camera.position.set(930, 265, 1080);
    this.camera.lookAt(0, 24, 0);
    this.camera.fov = 58; this.camera.updateProjectionMatrix();

    this.lastTime = performance.now();
    this.lastRender = this.lastTime;
    requestAnimationFrame(t => this.loop(t));
  }

  updateLoading(p, status) {
    const bar = $('load-bar'), pct = $('load-pct'), st = $('load-status');
    if (bar) bar.style.width = Math.round(p * 100) + '%';
    if (pct) pct.textContent = Math.round(p * 100) + '%';
    if (st && status) st.textContent = status;
  }

  onResize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.applyRendererSettings();
    this.ui?.updateRotateWarn();
  }

  // ------------------------------------------------------------- LOOP
  loop(now) {
    requestAnimationFrame(t => this.loop(t));
    if (!this.lastTime) this.lastTime = now;
    const rawDt = Math.min(.06, Math.max(0, (now - this.lastTime) / 1000));
    this.lastTime = now;

    const limit = this.settings.fpsLimit || 60;
    if (limit < 120) {
      const minFrame = 1000 / limit - 1.5;
      if (now - this.lastRender < minFrame) return;
    }
    const dt = Math.min(.06, Math.max(.0001, (now - this.lastRender) / 1000));
    this.lastRender = now;
    this.time += dt;

    if (this.inMatch) {
      if (!this.paused && this.match && !this.match.over) this.updateGame(dt);
      else this.idleMatch(dt);
      if (this.mapOpen || this.paused) this.hud?.update(dt);
    } else {
      this.updateMenu(dt);
    }

    this.renderer.render(this.scene, this.camera);
    this.trackPerf(now, dt);
  }

  updateMenu(dt) {
    this.menuAngle += dt * .035;
    const a = this.menuAngle;
    this.camera.position.set(Math.cos(a) * 1080, 250 + Math.sin(a * .7) * 26, Math.sin(a) * 880 + 120);
    this.camera.lookAt(0, 22, -40);
    this.camera.fov = 56; this.camera.updateProjectionMatrix();
    this.world?.update(dt, this.time, null, this.camera);
    this.fx.update(dt);
  }

  idleMatch(dt) {
    const focus = this.playerCtrl?.s ? this.playerCtrl.s.pos : this.camera.position;
    this.world?.update(dt, this.time, focus, this.camera);
    if (this.replay) {
      this.replay.t += dt;
      if (this.replay.t > 5) this.replay = null;
    }
    if (!this.paused) this.fx.update(dt);
  }

  updateGame(dt) {
    const pc = this.playerCtrl;
    if (!pc || !pc.s) return;

    pc.handleInput(dt);
    const boarding = pc.updateBoarding(dt);
    if (!pc.s.inVehicle && !boarding) pc.updateMovement(dt);

    this.ai.updateVehicleTargets(dt);
    for (const v of this.vehicles) v.update(dt, pc.lookYaw, pc.lookPitch);
    this.aa?.update(dt);
    this.constrainUnits();

    pc.updateCamera(dt);
    pc.updateWeapons(dt);

    if (this.replay) {
      this.replay.t += dt;
      if (this.replay.t > 5) this.replay = null;
    }

    this.ai.updateSoldiers(dt);
    this.ai.maintain(dt);
    this.updateSoldierLOD(dt);
    this.matchMgr.update(dt);

    this.updateInteract();
    this.cleanup(dt);
    this.updatePendingBlasts(dt);
    const focus = pc.s.pos;
    this.world.update(dt, this.time, focus, this.camera);
    this.fx.update(dt);
    this.hud.update(dt);
    this.updateTouchVisibility();

    if (pc.s.inVehicle && pc.inVehicle?.type === 'heli') {
      this.audio.setRotor(true, .8);
    } else if (pc.s.inVehicle) {
      this.audio.setRotor(false);
      const v = pc.inVehicle;
      this.audio.setEngine(v.type, this.input.forward - this.input.back, clamp(Math.abs(v.speed) / 40, 0, 1));
    } else {
      this.audio.stopEngine();
      this.audio.setRotor(false);
    }
  }

  cleanup(dt) {
    for (let i = this.ragdolls.length - 1; i >= 0; i--) {
      const r = this.ragdolls[i];
      r.update(dt);
      if (r.dead) { this.ragdolls.splice(i, 1); }
    }
    if (this.ragdolls.length > 40) {
      const r = this.ragdolls.shift();
      this.scene.remove(r.group);
    }
    // Physical debris detached from destroyed airframes.
    for (let i = this.debris.length - 1; i >= 0; i--) {
      const d = this.debris[i];
      d.life -= dt;
      if (d.life <= 0) {
        this.scene.remove(d.obj);
        d.obj.traverse?.(o => { if (o.isMesh) o.geometry?.dispose?.(); });
        this.debris.splice(i, 1);
        continue;
      }
      d.vel.y -= 18 * dt;
      d.obj.position.addScaledVector(d.vel, dt);
      d.obj.rotation.x += d.spin.x * dt;
      d.obj.rotation.y += d.spin.y * dt;
      d.obj.rotation.z += d.spin.z * dt;
      const gy = this.world.groundAt(d.obj.position.x, d.obj.position.z);
      if (d.obj.position.y < gy + .2) {
        d.obj.position.y = gy + .2;
        if (d.vel.y < -2) {
          d.vel.y *= -.28; d.vel.x *= .6; d.vel.z *= .6;
          d.spin.multiplyScalar(.62);
          if (d.vel.lengthSq() > 9) this.fx.dust(d.obj.position, .5);
        } else {
          d.vel.set(0, 0, 0); d.spin.multiplyScalar(.9);
        }
      }
    }
    // Downed soldiers recover unless finished off.
    for (const s of this.soldiers) {
      if (s.knocked) s.updateKnock(dt);
    }
    this.updateBailout(dt);
  }

  addDebris(obj, vel, spin, life = 14) {
    if (!obj) return;
    this.debris.push({
      obj, vel: vel ? vel.clone() : new THREE.Vector3(), spin: spin ? spin.clone() : new THREE.Vector3(),
      life
    });
  }

  // Infantry LOD.  Body meshes beyond the gameplay-relevant radius are hidden
  // while the team marker stays visible, cutting hundreds of draw calls in
  // 80-bot battles without changing what happens in the fight.
  updateSoldierLOD(dt) {
    this.lodClock = (this.lodClock || 0) + dt;
    if (this.lodClock < .18) return;
    this.lodClock = 0;
    const q = this.settings.quality;
    const far = q === 'low' ? 140 : q === 'medium' ? 175 : q === 'ultra' ? 280 : 220;
    const cx = this.camera.position.x, cy = this.camera.position.y, cz = this.camera.position.z;
    const far2 = far * far, marker2 = 520 * 520;
    for (const s of this.soldiers) {
      if (!s || s.dead || s.isPlayer) continue;
      const dx = s.pos.x - cx, dy = s.pos.y - cy, dz = s.pos.z - cz;
      const d2 = dx * dx + dy * dy + dz * dz;
      s.setLOD(d2 < far2);
      // Sprites are one draw call each; keep them for nearby contacts only.
      if (s.marker) s.marker.visible = d2 < marker2;
    }
  }

  // Hard safety net for bots and vehicles so nothing can fall through the map.
  constrainUnits() {
    const limit = WORLD / 2 - 24;
    for (const s of this.soldiers) {
      if (!s || s.isPlayer) continue;
      const bad = !Number.isFinite(s.pos.x) || !Number.isFinite(s.pos.z) || !Number.isFinite(s.pos.y) ||
        Math.abs(s.pos.x) > limit || Math.abs(s.pos.z) > limit || s.pos.y < -70;
      if (bad) {
        const base = recoverySpawnBase(this.capturePoints, this.captureState, s.team,
          this.lastConfig?.mode || 'play', s.pos.x, s.pos.z);
        if (!base) continue;
        const sp = this.pickSpawn(base, 'infantry', s.team) || (isCarrierBase(base) ? null : { x: base.x, z: base.z });
        if (!sp) continue;
        s.pos.set(sp.x, this.world.groundAt(sp.x, sp.z), sp.z);
        s.swimming = false;
      }
    }
    for (const v of this.vehicles) {
      if (!v || v.destroyed) continue;
      if (!Number.isFinite(v.pos.x) || !Number.isFinite(v.pos.z) || !Number.isFinite(v.pos.y)) {
        v.pos.copy(v.basePos); v.pos.y = this.world.groundAt(v.basePos.x, v.basePos.z);
        v.group.position.copy(v.pos);
      }
    }
  }

  trackPerf(now, dt) {
    this.frameCount++;
    this.fpsClock += dt;
    this.adaptClock += dt;
    if (this.fpsClock >= .5) {
      this.fps = Math.round(this.frameCount / this.fpsClock);
      this.frameCount = 0; this.fpsClock = 0;
      this.hud?.setPerf(this.fps, Math.round(1000 / Math.max(1, this.fps)), `${this.settings.quality.toUpperCase()} ${Math.round(this.renderer.getPixelRatio() * 100)}%`);
    }
    if (this.adaptClock > 1.5 && this.settings.adaptive && this.inMatch && !this.paused) {
      this.adaptClock = 0;
      let changed = false;
      const floor = this.dynFloor();
      if (this.fps < 30 && this.dynScale > floor) { this.dynScale = Math.max(floor, this.dynScale - .1); changed = true; }
      else if (this.fps < 45 && this.dynScale > floor) { this.dynScale = Math.max(floor, this.dynScale - .05); changed = true; }
      else if (this.fps > 57 && this.dynScale < 1) { this.dynScale = Math.min(1, this.dynScale + .035); changed = true; }
      if (changed) this.applyRendererSettings();
      // If minimum safe resolution cannot hold ~30 FPS, step down the preset
      // rather than sacrificing image clarity with a deeply undersampled frame.
      if (this.fps < 30 && this.dynScale <= floor + .001) this.lowFpsCount++;
      else this.lowFpsCount = 0;
      // Keep stepping down while the GPU still cannot hold 30 FPS at the
      // lowest render scale.  Previously this stopped at medium, which left
      // weak/integrated GPUs permanently below target with shadows still on.
      if (this.lowFpsCount >= 3 && this.settings.quality !== 'low') {
        this.lowFpsCount = 0;
        const next = (this.settings.quality === 'ultra' || this.settings.quality === 'high') ? 'medium' : 'low';
        this.applyQuality(next);
        this.hud?.notify('PERFORMANCE MODE — ' + next.toUpperCase() + ' GRAPHICS', 2.4);
      }
    }
  }

  // ------------------------------------------------------------- DEPLOY
  startQuick(mode) {
    const team = 'blue';
    const owned = this.capturePoints.filter(c => this.captureState[c.id].owner === team);
    let spawnId = owned[0]?.id || 'B';
    const bots = mode === 'instant' ? (this.device.mobile ? 50 : 64) : mode === 'sandbox' ? 12 : 0;
    const tickets = mode === 'instant' ? 220 : 999;
    if (mode === 'testing') spawnId = 'A';
    this.deploy({ mode, team, spawnId, bots, tickets, difficulty: this.settings.difficulty });
  }

  deploy(config) {
    const cfg = { ...config };
    cfg.mode = cfg.mode || 'play';
    cfg.team = cfg.team || 'blue';
    cfg.bots = Number.isFinite(cfg.bots) ? cfg.bots : this.settings.botCount;
    cfg.tickets = Number.isFinite(cfg.tickets) ? cfg.tickets : this.settings.tickets;
    cfg.difficulty = cfg.difficulty || this.settings.difficulty;
    this.settings.difficulty = cfg.difficulty;
    this.audioInit();
    this.cancelSpawnChoice();
    this.clearBattlefield();

    this.lastConfig = cfg;
    this.inMatch = true; this.resultsShown = false; this.paused = false;
    // Short staging window: enough time to load the landing craft and watch
    // the air wing launch, but contact happens quickly.  (The old five-minute
    // hold made it look like aircraft and boats never moved at all.)
    this.combatHoldUntil = (cfg.mode === 'play' || cfg.mode === 'instant') ? 22 : 0;
    this.mapOpen = false; this.spectating = false; this.replay = null;
    this.matchTime = 0; this.crouch = false;
    this.playerTeamPref = cfg.team;
    this.selectedSpawnId = cfg.spawnId;
    this.matchMgr.reset(cfg.team, cfg.mode, { tickets: cfg.tickets });
    this.match.difficulty = cfg.difficulty;

    if (cfg.mode === 'testing') {
      const st = this.captureState['A'];
      if (st) { st.owner = cfg.team; st.progress = 100; this.matchMgr.paintFlag('A', cfg.team); }
    }
    const enemy = cfg.team === 'blue' ? 'red' : 'blue';
    if (cfg.mode === 'play' || cfg.mode === 'instant') {
      // Equal forces: the enemy gets the odd unit so the human player does not
      // give their team a free numerical edge.
      const enemyN = Math.ceil(cfg.bots / 2), ownN = cfg.bots - enemyN;
      this.botTarget = { [cfg.team]: ownN, [enemy]: enemyN };
    } else if (cfg.mode === 'sandbox') {
      this.botTarget = { [cfg.team]: cfg.bots, [enemy]: 0 };
    } else {
      this.botTarget = { blue: 0, red: 0 };
    }

    this.spawnInitialBots();
    if (cfg.mode === 'testing') this.spawnVehiclesForTeam(cfg.team, { only: 'A', all: true });
    else if (cfg.mode === 'sandbox') this.spawnVehiclesForTeam(cfg.team, { ai: false });
    else { this.spawnVehiclesForTeam('blue'); this.spawnVehiclesForTeam('red'); }

    // Squad assembly / boarding phase: the first few seconds are spent
    // grouping at the beachhead and loading transports.
    this.ai?.beginDeployment?.();

    this.spawnPlayer(cfg.team, cfg.spawnId, cfg.mode);
    this.ui.showScreen(null);
    this.ui.showPause(false);
    $('hud').classList.remove('hidden');
    $('spawnPanelBtn').classList.toggle('hidden', cfg.mode !== 'sandbox' && cfg.mode !== 'testing');
    $('spawnPanel').classList.add('hidden');
    this.updateTouchVisibility();
    this.updateInputMode();
    this.hud.tacZoom = 1;
    this.hud.radio(`<b class="${cfg.team}">${cfg.mode === 'sandbox' ? 'SANDBOX' : cfg.mode === 'testing' ? 'TEST RANGE' : 'OPERATION LIVE'}</b> — ${cfg.bots} AI UNITS DEPLOYED`);
    this.hud.notify(cfg.mode === 'testing' ? 'VEHICLE TEST RANGE — ARMORY AVAILABLE' : cfg.mode === 'sandbox' ? 'SANDBOX — ARMORY AVAILABLE' : 'DEPLOYED — CAPTURE THE FLAGS', 3);
    this.audio.radio(true);
    setTimeout(() => this.requestPointerLock(), 60);
  }

  clearBattlefield() {
    for (const s of this.soldiers) s.dispose();
    this.soldiers.length = 0;
    for (const v of this.vehicles) v.dispose();
    this.vehicles.length = 0;
    for (const r of this.ragdolls) this.scene.remove(r.group);
    this.ragdolls.length = 0;
    for (const d of this.debris) this.scene.remove(d.obj);
    this.debris.length = 0;
    this.pendingBlasts.length = 0;
    this.playerCtrl?.dispose();
    this.player = null;
    this.interactVehicle = null;
    this.lockTarget = null;
    this.aa?.clear();
    this.replay = null;
    this.spectating = false;
    this.crouch = false;
    this.mouseDown = false;
    this.keys = {};
    this.audio.stopEngine();
    this.audio.setRotor(false);
  }

  spawnPlayer(team, spawnId, mode) {
    const base = resolveSpawnBase(this.capturePoints, this.captureState, team, mode, spawnId);
    if (!base) return;
    // The carrier publishes a dedicated first-person start on the flight deck;
    // every other base uses its normal infantry musters.
    const dedicated = base.id === 'F' ? this.world.spawns?.F?.player : null;
    const sp = (dedicated && dedicated.team !== 'red' ? dedicated : null) ||
      this.pickSpawn(base, 'infantry', team) ||
      (isCarrierBase(base) ? null : { x: base.x, z: base.z });
    if (!sp) return;
    this.playerCtrl.spawn(team, sp.x + rand(-1, 1), sp.z + rand(-1, 1), 'rifleman', sp.y);
    this.player = this.playerCtrl.s;
    this.player.squadSize = 4;
    this.player.hidden = true;
    this.player.group.visible = false;
    this.selectedSpawnId = base.id;
    this.lastSpawnBase = base.id;
  }

  spawnInitialBots() {
    const mode = this.lastConfig?.mode || 'play';
    for (const team of ['blue', 'red']) {
      const n = this.botTarget[team] || 0;
      let made = 0, squad = 0;
      // Bots deploy from every legal point for their faction, chosen at random:
      // blue may also use its carrier staging in amphibious modes, red only
      // ever uses red/neutral-held ground.  If a side holds nothing yet, it
      // musters at its home staging point so the opening assault is not empty.
      let pool = usableSpawnBases(this.capturePoints, this.captureState, team, mode);
      if (!pool.length) {
        const home = homeStagingBase(this.capturePoints, team);
        pool = home ? [home] : [];
      }
      if (!pool.length) continue;
      while (made < n) {
        const base = pick(pool);
        const sp = this.pickSpawn(base, 'infantry', team);
        if (!sp) { if (pool.length > 1) pool = pool.filter(b => b !== base); else break; continue; }
        const groupSize = Math.min(4, n - made);
        for (let k = 0; k < groupSize; k++, made++) {
          this.spawnBot(team, sp.x + rand(-2.4, 2.4), sp.z + rand(-2.4, 2.4), null, squad, sp.y);
        }
        squad++;
      }
    }
  }

  pickSpawn(base, category = 'infantry', team = null) {
    const sp = this.world.spawns?.[base.id];
    if (!team) return null;
    const arr = sp?.byTeam?.[team]?.[category];
    if (Array.isArray(arr) && arr.length) return pick(arr);
    // Team-specific data exists, but this category is absent: do not leak
    // coordinates from generic or the opposing faction's spawn lists.
    if (sp?.byTeam?.[team]) return null;
    // Unscoped base coordinates are allowed only for genuinely shared points.
    const generic = sp?.[category];
    if (base.id === 'F') return null;
    if (Array.isArray(generic) && generic.length) return pick(generic);
    return null;
  }

  spawnBot(team, x, z, role, squad = null, spawnY = null) {
    const hint = Number.isFinite(spawnY) ? spawnY : null;
    if (this.world.groundAt(x, z, hint) < .35) {
      const base = defaultSpawnBase(this.capturePoints, this.captureState, team, this.lastConfig?.mode || 'play');
      const sp = base ? this.pickSpawn(base, 'infantry', team) : null;
      if (sp) { x = sp.x; z = sp.z; spawnY = sp.y; }
      else return null;
    }
    const r = role || pick(['rifleman', 'rifleman', 'rifleman', 'medic', 'support', 'scout', 'engineer']);
    const s = this.spawnSoldier(team, r, x, z, { yaw: rand(0, 6.283), y: Number.isFinite(spawnY) ? spawnY : undefined });
    s.aiSquad = squad == null ? randInt(0, 7) : squad;
    s.squad = s.aiSquad;
    return s;
  }

  spawnSoldier(team, role, x, z, opts = {}) {
    const s = new Soldier(this, team, role, x, z, opts);
    this.soldiers.push(s);
    return s;
  }

  spawnVehiclesForTeam(team, opts = {}) {
    const mode = this.lastConfig?.mode || 'play';
    const carrier = this.capturePoints.find(isCarrierBase);
    const bases = opts.only
      ? this.capturePoints.filter(c => c.id === opts.only)
      : usableSpawnBases(this.capturePoints, this.captureState, team, mode)
        .filter(b => !isCarrierBase(b));
    // The carrier is blue-only staging.  `includeCarrier` can never override
    // that for red.
    if (!opts.only && carrier && usableSpawnBases([carrier], this.captureState, team, mode).length) {
      bases.push(carrier);
    }
    const ai = opts.ai !== false;
    for (const base of bases) {
      const sp = this.world.spawns?.[base.id];
      if (!sp) continue;
      // On the carrier each side has its own half of the lowest deck.
      const teamSp = sp.byTeam?.[team] || null;
      for (const [cat, type] of VEHICLE_CATS) {
        // F is a reserved team-specific staging base.  Never use generic lists
        // or an unscoped fallback for it.
        const list = teamSp ? (teamSp[cat] || []) : (base.id === 'F' ? [] : (sp[cat] || []));
        for (const p of list) {
          const landing = type === 'boat' && (!!p.landing || base.type === 'beach' || base.type === 'carrier');
          const v = new Vehicle(this, type, team, {
            x: p.x, z: p.z, y: p.y, yaw: p.yaw || 0, ai: p.ai === false ? false : ai,
            landing, variant: p.variant, depart: p.depart
          });
          v.addMarker(this.markerTex);
          v.basePos.set(p.x, Number.isFinite(p.y) ? p.y : this.world.groundAt(p.x, p.z), p.z);
          this.vehicles.push(v);
        }
      }
    }
    if (opts.all) {
      const a = this.capturePoints.find(c => c.id === 'A');
      if (!this.vehicles.some(v => v.team === team && v.type === 'boat')) {
        const boat = new Vehicle(this, 'boat', team, { x: 352, z: 622, yaw: -2.2, ai: false });
        boat.addMarker(this.markerTex); this.vehicles.push(boat);
      }
      if (a && !this.vehicles.some(v => v.type === 'tank' && v.team === team)) {
        const v = new Vehicle(this, 'tank', team, { x: a.x - 70, z: a.z + 45, yaw: 0, ai: false });
        v.addMarker(this.markerTex); this.vehicles.push(v);
      }
    }
  }

  // ------------------------------------------------------------- PLAYER EVENTS
  requestPointerLock() {
    if (this.touchEnabled) return;
    try {
      const p = this.canvas.requestPointerLock();
      if (p && typeof p.catch === 'function') p.catch(() => { });
    } catch (e) { }
  }
  exitPointerLock() {
    if (document.pointerLockElement) { try { document.exitPointerLock(); } catch (e) { } }
    this.pointerLocked = false;
  }
  togglePause() {
    if (!this.inMatch || this.resultsShown) return;
    if (this.mapOpen) { this.closeMap(); return; }
    if (this.paused) this.resume(); else this.openPause();
  }
  openPause() {
    if (!this.inMatch || this.resultsShown) return;
    this.paused = true;
    this.ui?.showPause(true);
    this.exitPointerLock();
  }
  resume() {
    if (!this.inMatch || this.resultsShown) return;
    this.paused = false;
    this.ui?.showPause(false);
    this.ui?.showScreen(null);
    this.requestPointerLock();
    this.updateTouchVisibility();
  }
  openMap() {
    if (!this.inMatch || this.resultsShown) return;
    this.mapOpen = true; this.paused = true;
    this.ui?.showPause(false);
    this.ui?.showScreen('mapScreen');
    this.hud.tacZoom = 1;
    this.exitPointerLock();
  }
  closeMap() {
    if (!this.mapOpen) return;
    const wasAwaitingSpawn = this.awaitingSpawn;
    this.awaitingSpawn = false;
    this.mapOpen = false;
    this.ui?.showScreen(null);
    if (wasAwaitingSpawn && this.playerCtrl?.dead) {
      // Closing the death map without clicking a flag accepts the highlighted
      // default insertion point instead of leaving the player dead forever.
      this.respawnPlayer();
    }
    if (this.inMatch && !this.resultsShown) {
      this.paused = false;
      this.requestPointerLock();
    }
    this.updateTouchVisibility();
  }
  toggleMap() { if (this.mapOpen) this.closeMap(); else this.openMap(); }

  setSelectedSpawn(id) {
    // In the deploy screen use the team picked there; mid-match use the
    // player's actual unit.  A disposed controller from the previous match
    // must not validate the new team's insertion points.
    const team = this.inMatch ? (this.playerCtrl?.team || this.playerTeamPref) : this.playerTeamPref;
    const mode = this.lastConfig?.mode || 'play';
    const base = this.capturePoints.find(c => c.id === id);
    if (!canUseSpawnBase(base, this.captureState, team, mode)) {
      this.hud?.notify('THAT INSERTION POINT IS NOT AVAILABLE', 1.8);
      return;
    }
    this.selectedSpawnId = id;
    this.hud.notify('NEXT DEPLOY — ' + id);
  }

  scheduleSpawnChoice() {
    const mode = this.lastConfig?.mode || 'play';
    // Sandbox / test range keep the quick automatic respawn; only live
    // conquest battles pause for an insertion-point decision.
    if (mode !== 'play' && mode !== 'instant') return;
    clearTimeout(this.spawnChoiceTimer);
    this.spawnChoiceTimer = setTimeout(() => {
      const pc = this.playerCtrl;
      if (!this.inMatch || this.resultsShown || !pc || !pc.dead) return;
      this.openSpawnChoice();
    }, 950);
  }

  cancelSpawnChoice() {
    clearTimeout(this.spawnChoiceTimer);
    this.spawnChoiceTimer = null;
    this.awaitingSpawn = false;
  }

  openSpawnChoice() {
    const pc = this.playerCtrl;
    if (!pc || !pc.dead) return;
    const mode = this.lastConfig?.mode || 'play';
    if (mode !== 'play' && mode !== 'instant') return;
    // Freeze the auto-respawn so the player can actually choose a flag.
    pc.respawnT = 0;
    this.awaitingSpawn = true;
    // Suggest the closest friendly flag to where the player fell; every
    // friendly deploy button remains clickable on the tactical map.
    const death = pc.s?.pos;
    const suggested = death
      ? recoverySpawnBase(this.capturePoints, this.captureState, pc.team, mode, death.x, death.z)
      : defaultSpawnBase(this.capturePoints, this.captureState, pc.team, mode);
    if (suggested) {
      this.selectedSpawnId = suggested.id;
      this.ui && (this.ui.selectedSpawn = suggested.id);
    }
    this.openMap();
    this.hud.radio(`<b>${pc.team.toUpperCase()}</b> — CHOOSE A DEPLOYMENT FLAG`);
    this.hud.notify('SELECT A DEPLOYMENT POINT — OR CLOSE TO USE THE HIGHLIGHTED FLAG', 3.4);
  }

  // Deploy action used by the tactical capture-point list.
  requestDeploy(id) {
    const pc = this.playerCtrl;
    if (!pc?.s) return;
    const base = this.capturePoints.find(c => c.id === id);
    if (!base) return;
    const mode = this.lastConfig?.mode || 'play';
    if (!canUseSpawnBase(base, this.captureState, pc.team, mode)) {
      const why = base.id === 'F'
        ? `${base.name} IS BLUE STAGING ONLY`
        : `${base.name} IS NOT UNDER ${pc.team.toUpperCase()} CONTROL`;
      this.hud.notify(why, 2);
      return;
    }
    this.selectedSpawnId = id;
    if (pc.dead) {
      this.respawnPlayer();
      this.closeMap();
      return;
    }
    if (this.lastConfig?.mode === 'sandbox' || this.lastConfig?.mode === 'testing') {
      this.respawnPlayer();
      this.closeMap();
      return;
    }
    this.hud.notify('INSERTION POINT SET — ' + base.name, 1.8);
  }

  respawnPlayer() {
    const pc = this.playerCtrl;
    if (!pc || !pc.s) return;
    this.cancelSpawnChoice();
    const team = pc.team;
    const mode = this.lastConfig?.mode || 'play';
    // Honour the chosen insertion point when it is legal for the faction;
    // otherwise fall back to the faction default (blue carrier / red ground).
    let base = this.capturePoints.find(c => c.id === this.selectedSpawnId);
    if (!canUseSpawnBase(base, this.captureState, team, mode)) base = null;
    if (!base) base = defaultSpawnBase(this.capturePoints, this.captureState, team, mode);
    if (!base) return;
    const sp = this.pickSpawn(base, 'infantry', team) ||
      (isCarrierBase(base) ? null : { x: base.x, z: base.z });
    if (!sp) return;
    pc.respawn(sp.x + rand(-1.5, 1.5), sp.z + rand(-1.5, 1.5), sp.y);
    this.crouch = false;
    this.player = pc.s;
    // Browsers often refuse pointer lock immediately after the respawn click;
    // don't turn that into a pause menu on the following pointerlockchange.
    this.ignoreUnlockUntil = this.time + 1.5;
    this.updateTouchVisibility();
    this.updateInputMode();
    this.requestPointerLock();
  }

  refreshPlayerVisibility() {
    const pc = this.playerCtrl;
    if (!pc || !pc.s) return;
    if (!pc.s.inVehicle) {
      // On-foot rendering is always first person.
      pc.s.hidden = true;
      pc.s.group.visible = false;
    }
  }

  // ------------------------------------------------------------- COMBAT
  onPlayerHit(amount, source) {
    this.playerCtrl?.onDamaged(amount, source);
    const s = this.playerCtrl?.s;
    const ratio = s ? clamp(amount / Math.max(20, s.health + amount), .12, .7) : .2;
    this.damageFlash(ratio);
    if (this.playerCtrl?.s && this.playerCtrl.s.health > 0 && this.playerCtrl.s.health < 30) this.audio.alarm();
  }

  damageFlash(amount) {
    const el = $('damage-vignette'); if (!el) return;
    el.style.opacity = String(clamp(amount, .12, .8));
    clearTimeout(this._flashTo);
    this._flashTo = setTimeout(() => { el.style.opacity = '0'; }, 190);
  }

  shakeAt(pos, amount) {
    const p = this.playerCtrl?.s?.pos;
    if (!p || !pos) { this.fx.shake = Math.min(1, (this.fx.shake || 0) + amount); return; }
    const d = Math.hypot(pos.x - p.x, pos.z - p.z);
    if (d < 140) this.fx.shake = Math.min(1, (this.fx.shake || 0) + amount * (1 - d / 140));
  }

  explode(pos, radius = 8, dmg = 100, team = 'none', source = null, big = false, secondary = false) {
    this.fx.explosion(pos, radius / 7, pos.y < .4);
    this.audio.explosion(Math.hypot(pos.x - this.camera.position.x, pos.z - this.camera.position.z));
    this.shakeAt(pos, clamp(radius / 16, .15, .9));
    // Physical chunks and rolling secondary fireballs make armour kills read
    // as a chain of detonations instead of a single puff.
    if (!secondary) {
      if (big || radius >= 10) this.spawnBlastDebris(pos, radius);
      if (radius >= 11 && this.pendingBlasts.length < 30) {
        for (let i = 0; i < 3; i++) {
          this.pendingBlasts.push({
            t: rand(.18, .95),
            pos: new THREE.Vector3(pos.x + rand(-4, 4), pos.y + rand(0, 2.2), pos.z + rand(-4, 4)),
            radius: radius * rand(.32, .5), dmg: dmg * .3, team, source
          });
        }
      }
    }
    const r2 = radius * radius;
    for (const s of this.soldiers) {
      if (s.dead) continue;
      if (team !== 'none' && s.team === team && s !== source) continue;
      const x = s.inVehicle ? s.inVehicle.pos.x : s.pos.x;
      const z = s.inVehicle ? s.inVehicle.pos.z : s.pos.z;
      const d = dist2(pos.x, pos.z, x, z);
      if (d < radius) {
        const yFall = clamp(1 - Math.abs((s.pos.y + 1) - pos.y) / (radius * 2), .25, 1);
        s.takeDamage(dmg * (1 - d / radius) * yFall, source);
      }
    }
    for (const v of this.vehicles) {
      if (v.destroyed || v === source) continue;
      if (team !== 'none' && v.team === team) continue;
      const d = v.pos.distanceTo(pos);
      if (d < radius * 1.3) v.takeDamage(dmg * (1 - d / (radius * 1.3)) * .9, source, pos);
    }
    for (const b of this.world.buildings) {
      if (b.destroyed) continue;
      if (dist2(pos.x, pos.z, b.x, b.z) < radius + (b.radius || 8) * .4) {
        const broke = this.world.damageBuilding(b, dmg * .55);
        if (broke) this.fx.dust(new THREE.Vector3(b.x, this.world.groundAt(b.x, b.z) + 4, b.z), 2);
      }
    }
  }

  // Throw a handful of dark metal/earth chunks out of a big detonation.
  spawnBlastDebris(pos, radius) {
    const count = clamp(Math.round(radius / 2.2), 3, 10);
    for (let i = 0; i < count; i++) {
      const geo = new THREE.DodecahedronGeometry(rand(.28, .8), 0);
      const mesh = new THREE.Mesh(geo, this.debrisMat);
      mesh.position.set(pos.x + rand(-1.2, 1.2), pos.y + rand(.2, 1.6), pos.z + rand(-1.2, 1.2));
      mesh.scale.set(rand(.7, 1.5), rand(.5, 1.2), rand(.7, 1.5));
      this.scene.add(mesh);
      this.addDebris(mesh,
        new THREE.Vector3(rand(-9, 9), rand(6, 15), rand(-9, 9)),
        new THREE.Vector3(rand(-5, 5), rand(-5, 5), rand(-5, 5)),
        rand(7, 13));
    }
  }

  updatePendingBlasts(dt) {
    for (let i = this.pendingBlasts.length - 1; i >= 0; i--) {
      const b = this.pendingBlasts[i];
      b.t -= dt;
      if (b.t > 0) continue;
      this.pendingBlasts.splice(i, 1);
      this.explode(b.pos, b.radius, b.dmg, b.team, b.source, false, true);
    }
  }

  hitscan(origin, dir, opts = {}) {
    const range = opts.range || 600;
    const dmg = opts.dmg || 20;
    const team = opts.team || 'none';
    const source = opts.source || null;
    const ox = origin.x, oy = origin.y, oz = origin.z;
    const dx = dir.x, dy = dir.y, dz = dir.z;

    let bestT = range, hitType = null, hitSoldier = null, hitVehicle = null, hitBuilding = null;
    let water = false;

    // terrain / sea / decks
    const step = 3.5;
    for (let t = 2; t < range; t += step) {
      const x = ox + dx * t, y = oy + dy * t, z = oz + dz * t;
      const g = this.world.groundAt(x, z);
      if (y <= g + .05) { bestT = t; hitType = 'ground'; break; }
      if (y <= .2 && g <= .05) { bestT = t; hitType = 'water'; water = true; break; }
    }

    // soldiers
    for (const s of this.soldiers) {
      if (s.dead || s === source) continue;
      if (team !== 'none' && s.team === team) continue;
      const p = s.aimPos;
      const rx = p.x - ox, ry = p.y - oy, rz = p.z - oz;
      const t = rx * dx + ry * dy + rz * dz;
      if (t <= 0 || t >= bestT) continue;
      const px = ox + dx * t, py = oy + dy * t, pz = oz + dz * t;
      const d2 = (p.x - px) ** 2 + (p.y - py) ** 2 + (p.z - pz) ** 2;
      if (d2 < .55) { bestT = t; hitType = 'soldier'; hitSoldier = s; hitVehicle = null; hitBuilding = null; }
    }
    // vehicles
    for (const v of this.vehicles) {
      if (v.destroyed || v === source) continue;
      if (team !== 'none' && v.team === team) continue;
      const rad = v.type === 'tank' ? 3.2 : v.type === 'jet' ? 3.8 : v.type === 'heli' ? 3 : v.type === 'boat' ? 4.2 : 2.5;
      const cx = v.pos.x, cy = v.pos.y + 1.4, cz = v.pos.z;
      const rx = cx - ox, ry = cy - oy, rz = cz - oz;
      const t = rx * dx + ry * dy + rz * dz;
      if (t <= 0 || t >= bestT) continue;
      const px = ox + dx * t, py = oy + dy * t, pz = oz + dz * t;
      if ((cx - px) ** 2 + (cy - py) ** 2 + (cz - pz) ** 2 < rad * rad) {
        bestT = t; hitType = 'vehicle'; hitVehicle = v; hitSoldier = null; hitBuilding = null;
      }
    }
    // buildings
    for (const b of this.world.buildings) {
      if (b.destroyed) continue;
      const g = this.world.groundAt(b.x, b.z);
      const cx = b.x, cy = g + 4, cz = b.z, rad = Math.max(4, b.radius || 8) * .75;
      const rx = cx - ox, ry = cy - oy, rz = cz - oz;
      const t = rx * dx + ry * dy + rz * dz;
      if (t <= 0 || t >= bestT) continue;
      const px = ox + dx * t, py = oy + dy * t, pz = oz + dz * t;
      if ((cx - px) ** 2 + (cy - py) ** 2 + (cz - pz) ** 2 < rad * rad) {
        bestT = t; hitType = 'building'; hitBuilding = b; hitSoldier = null; hitVehicle = null;
      }
    }

    const point = new THREE.Vector3(ox + dx * bestT, oy + dy * bestT, oz + dz * bestT);
    const start = new THREE.Vector3(ox + dx * 1.1, oy + dy * 1.1, oz + dz * 1.1);
    const color = opts.color || 0xffcc88;
    if (opts.tracer !== false) this.fx.tracer(start, point, color);
    let killed = false;

    if (hitType === 'soldier' && hitSoldier) {
      const falloff = clamp(1 - bestT / (range * 1.6), .65, 1);
      const wasDead = hitSoldier.dead;
      hitSoldier.takeDamage(dmg * falloff, source);
      killed = !wasDead && hitSoldier.dead;
      this.fx.blood(point, hitSoldier.team);
      if (opts.fromPlayer) { this.hud.hit(killed); this.audio.hit(killed); }
    } else if (hitType === 'vehicle' && hitVehicle) {
      const wasDead = hitVehicle.destroyed;
      hitVehicle.takeDamage(dmg * clamp(1 - bestT / (range * 2), .5, 1), source, point);
      killed = !wasDead && hitVehicle.destroyed;
      this.fx.sparks(point, 6, 0xffd28a);
      if (opts.fromPlayer) { this.hud.hit(killed); this.audio.hit(killed); }
    } else if (hitType === 'building' && hitBuilding) {
      this.world.damageBuilding(hitBuilding, dmg * .7);
      this.fx.impact(point, new THREE.Vector3(0, 1, 0), 'metal');
    } else if (hitType === 'water' || water) {
      this.fx.dust(point, .7, 0xcfe4e3);
    } else if (hitType === 'ground') {
      this.fx.impact(point, new THREE.Vector3(0, 1, 0), 'ground');
    }

    if (opts.splash && hitType && hitType !== 'water') {
      this.explode(point.clone(), opts.splash, dmg * .4, team, source);
    }
    return { hit: !!hitType, point, type: hitType, soldier: hitSoldier, vehicle: hitVehicle, building: hitBuilding, killed };
  }

  // ------------------------------------------------------------- EVENTS
  spawnRagdoll(pos, team, role, impulse) {
    const r = new Ragdoll(this, pos.x, pos.y, pos.z, team, role, impulse);
    this.ragdolls.push(r);
    return r;
  }

  onSoldierDeath(s, source) {
    s.deathTime = this.time;
    this.matchMgr.onDeath(s.team);
    const attacker = source ? (source.name || 'UNKNOWN') : 'EXPLOSION';
    const attackerTeam = source?.team || 'neutral';
    const weapon = source?.type || source?.weapon?.name || 'EXPLOSION';
    const playerInvolved = !!s.isPlayer || !!source?.isPlayer || !!source?.controlled;
    this.hud.kill(attacker, attackerTeam, s.name, s.team, weapon, playerInvolved);
    if (s.isPlayer) {
      this.playerCtrl.die(source);
      this.hud.notify('KILLED IN ACTION — SELECT DEPLOYMENT', 3);
      this.audio.alarm();
      this.scheduleSpawnChoice();
    } else if ((source?.isPlayer || source?.controlled) && !s.isPlayer) {
      this.playerCtrl.kills++;
      const ps = this.playerCtrl.s;
      if (ps && !ps.inVehicle) ps.reserve = Math.min(300, ps.reserve + 20);
    }
  }

  onVehicleDestroyed(v) {
    if (v.team === this.playerCtrl?.team) this.hud.notify(v.name + ' DESTROYED', 2);
  }

  playerVehicleCrash(v) {
    if (this.resultsShown) return;
    if (this.settings.replayCamera) this.replay = { t: 0, pos: v.pos.clone(), yaw: v.yaw };
    const s = this.playerCtrl.s;
    if (s) s.inVehicle = null;
    if (s && !s.dead) s.die(v);
    else {
      this.playerCtrl.dead = true;
      this.playerCtrl.deaths++;
      this.playerCtrl.respawnT = 5;
      this.spectating = true;
      this.exitPointerLock();
    }
    this.hud.notify('AIRFRAME LOST — CRASH REPLAY', 3);
    this.hud.toast(v.name, v.team === 'blue' ? 'red' : 'blue');
  }

  // Aircraft disabled but still flying: crew has a short window to get out.
  onVehicleDisabled(v) {
    if (v.team === this.playerCtrl?.team) this.hud?.notify(v.name + ' — AIRFRAME CRITICAL', 2);
  }

  bailOutCrew(v) {
    if (!v || v.destroyed) return;
    const riders = v.removePassengers();
    if (!riders.length) return;
    for (const s of riders) {
      if (!s || s.dead) continue;
      s.inVehicle = null;
      s.hidden = false;
      s.group.visible = true;
      s.pos.copy(v.pos);
      s.pos.x += rand(-2.5, 2.5);
      s.pos.z += rand(-2.5, 2.5);
      s.pos.y = Math.max(v.pos.y + 1.5, this.world.groundAt(s.pos.x, s.pos.z, v.pos.y) + 1.5);
      s.group.position.copy(s.pos);
      s.swimming = false;
      s.bailing = true;
      s.bailVel = -2;
      s.bailChute = v.pos.y - this.world.groundAt(s.pos.x, s.pos.z, v.pos.y) > 22;
      s.aiState = null;
      s.knocked = false;
    }
    this.hud?.notify(v.name + ' — CREW BAILED OUT', 2.2);
  }

  updateBailout(dt) {
    for (const s of this.soldiers) {
      if (!s.bailing || s.dead) continue;
      const gy = this.world.groundAt(s.pos.x, s.pos.z, s.pos.y);
      if (!s.bailChute) s.bailVel -= 16 * dt;
      else s.bailVel = lerp(s.bailVel, -4.2, dt * 2);
      s.pos.y += s.bailVel * dt;
      s.pos.x += Math.sin(this.time * 1.7 + s.phase) * 1.6 * dt;
      s.pos.z += Math.cos(this.time * 1.3 + s.phase) * 1.6 * dt;
      s.group.position.copy(s.pos);
      s.group.rotation.y = s.yaw;
      // combat drop: a visible canopy flare above the falling soldier
      if (s.bailChute && Math.random() < dt * 14) this.fx.smoke(s.pos.clone().add(new THREE.Vector3(0, 2.2, 0)), .35, .5, 0xd8dde0);
      if (s.pos.y <= gy + .05) {
        s.pos.y = gy;
        s.bailing = false;
        s.health = Math.max(s.health, 55);
        s.aiState = null;
      }
    }
  }

  onMatchEnd(winner) {
    if (this.resultsShown) return;
    this.resultsShown = true;
    this.paused = true;
    this.exitPointerLock();
    this.ui?.showResults(winner);
    this.hud?.radio(`<b class="${winner === 'draw' ? 'neutral' : winner}">OPERATION COMPLETE</b> — ${formatTime(this.matchTime)}`);
  }

  quitToMenu() {
    this.inMatch = false; this.paused = true; this.resultsShown = false;
    this.mapOpen = false; this.spectating = false; this.replay = null;
    this.cancelSpawnChoice();
    this.clearBattlefield();
    this.match = null; this.matchTime = 0;
    this.hud?.el && ($('hud').classList.add('hidden'));
    $('touch-controls').classList.add('hidden');
    $('spawnPanelBtn').classList.add('hidden');
    $('spawnPanel').classList.add('hidden');
    document.body.classList.remove('mode-infantry', 'mode-vehicle', 'mode-spectator');
    this.exitPointerLock();
    // restore flags for the menu map
    for (const cp of this.capturePoints) {
      const st = this.captureState[cp.id];
      const owner = openingOwner(cp);
      st.owner = owner; st.progress = owner === 'neutral' ? 0 : 100; st.captureTeam = null; st.contested = false;
      this.matchMgr?.paintFlag(cp.id, owner);
    }
    this.blueFlags = this.capturePoints.filter(c => this.captureState[c.id].owner === 'blue').length;
    this.redFlags = this.capturePoints.filter(c => this.captureState[c.id].owner === 'red').length;
    this.ui?.showMenu();
    this.camera.position.set(930, 265, 1080);
    this.camera.lookAt(0, 24, 0);
    this.camera.fov = 58; this.camera.updateProjectionMatrix();
  }

  restartMatch() {
    if (this.lastConfig) this.deploy(this.lastConfig);
    else this.startQuick('instant');
  }

  // ------------------------------------------------------------- SANDBOX
  spawnSandboxVehicle(type) {
    if (!this.inMatch || !this.playerCtrl?.s) return;
    const s = this.playerCtrl.s, team = s.team;
    this.camera.getWorldDirection(new THREE.Vector3());
    const dir = this.camera.getWorldDirection(new THREE.Vector3());
    let x = s.pos.x + dir.x * 16, z = s.pos.z + dir.z * 16;
    if (type === 'boat') {
      let found = null;
      for (let r = 20; r < 220 && !found; r += 10) {
        for (let i = 0; i < 14; i++) {
          const a = i / 14 * 6.283;
          const tx = s.pos.x + Math.cos(a) * r, tz = s.pos.z + Math.sin(a) * r;
          if (terrainHeight(tx, tz) < -2.2) { found = { x: tx, z: tz }; break; }
        }
      }
      if (found) { x = found.x; z = found.z; }
    }
    if (this.world.groundAt(x, z) < .2 && type !== 'boat') {
      x = s.pos.x - dir.x * 8; z = s.pos.z - dir.z * 8;
    }
    const v = new Vehicle(this, type, team, { x, z, yaw: this.playerCtrl.lookYaw, ai: false });
    v.addMarker(this.markerTex);
    this.vehicles.push(v);
    this.hud.notify(v.name + ' DEPLOYED');
    this.audio.click();
  }

  spawnSandboxSquad(team) {
    if (!this.inMatch || !this.playerCtrl?.s) return;
    const p = this.playerCtrl.s.pos;
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * 6.283;
      const x = p.x + Math.cos(a) * (10 + Math.random() * 6);
      const z = p.z + Math.sin(a) * (10 + Math.random() * 6);
      if (this.world.groundAt(x, z) < .4) continue;
      this.spawnBot(team, x, z);
    }
    this.hud.notify((team === 'blue' ? 'BLUE' : 'RED') + ' SQUAD DEPLOYED');
  }

  sandboxResupply() {
    const pc = this.playerCtrl;
    if (!pc?.s) return;
    pc.s.health = 100;
    pc.s.ammo = pc.magSize;
    pc.s.reserve = pc.weapon.reserve;
    pc.nades = 3;
    this.hud.notify('RESUPPLIED — AMMO AND HEALTH RESTORED');
    this.audio.reload();
  }

  // ------------------------------------------------------------- HUD HELPERS
  updateInteract() {
    const pc = this.playerCtrl;
    if (!pc || !pc.s || pc.s.dead || pc.s.inVehicle) { this.interactVehicle = null; return; }
    const s = pc.s;
    let best = null, bd = 8;
    for (const v of this.vehicles) {
      // Landing craft are crewed and boarded by bots during the staged assault.
      if (v.destroyed || v.controlled || v.isLanding) continue;
      const d = Math.hypot(v.pos.x - s.pos.x, v.pos.z - s.pos.z);
      if (d < bd) { bd = d; best = v; }
    }
    this.interactVehicle = best;
  }

  zoneNearPlayer() {
    const pc = this.playerCtrl;
    if (!pc?.s) return null;
    const p = pc.s.inVehicle ? pc.s.inVehicle.pos : pc.s.pos;
    for (const cp of this.capturePoints) {
      if (dist2(p.x, p.z, cp.x, cp.z) < cp.r + 12) return cp;
    }
    return null;
  }

  currentObjective() {
    const pc = this.playerCtrl;
    if (!pc?.s) return { title: 'Deploy to the battlefield', sub: 'Select an insertion point' };
    const p = pc.s.inVehicle ? pc.s.inVehicle.pos : pc.s.pos;
    const team = pc.team;
    const targets = this.capturePoints.filter(c => this.captureState[c.id].owner !== team);
    if (!targets.length) {
      return { title: 'Hold the island', sub: 'All capture points secured — defend the flags' };
    }
    targets.sort((a, b) => dist2(p.x, p.z, a.x, a.z) - dist2(p.x, p.z, b.x, b.z));
    const t = targets[0];
    const st = this.captureState[t.id];
    const d = Math.round(dist2(p.x, p.z, t.x, t.z));
    return {
      title: `Capture the ${t.name}`,
      sub: `${d}m — ${t.id} // ${st.owner === 'neutral' ? 'NEUTRAL' : st.owner.toUpperCase()} HELD`
    };
  }
}
