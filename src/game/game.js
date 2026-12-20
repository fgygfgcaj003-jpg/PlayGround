import * as THREE from 'three';
import { route, ROUTE_LENGTH_KM } from '../world/route.js';
import { Terrain } from '../world/terrain.js';
import { Infrastructure } from '../world/infrastructure.js';
import { Nature } from '../world/nature.js';
import { World } from '../world/world.js';
import { Atmosphere } from '../atmosphere.js';
import { TRAIN_TYPES, createTrain } from '../trains/models.js';
import { IncidentManager } from './incident.js';
import { AudioEngine } from './audio.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrap = a => {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
};
const approach = (cur, target, rate, dt) => cur + clamp(target - cur, -rate * dt, rate * dt);
const nextFrame = () => new Promise(resolve => requestAnimationFrame(() => resolve()));
const STEP_KM = [0, 273, 1030, 1444, 1900];

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(64, 1, 0.08, 9000);
    this.audio = new AudioEngine();
    this.cb = {};

    this.state = 'idle';
    this.mode = 'cab';
    this.gear = 1;
    this.held = new Set();
    this.joy = { x: 0, y: 0 };
    this.look = { yaw: 0, pitch: 0 };
    this.chase = { orbit: 0, height: 0 };
    this.foot = { inside: true, x: 0, z: 0, s: 0, d: 0, walk: 0 };
    this.v = 0;
    this.headS = 0;
    this.throttle = 0;
    this.brake = 0;
    this.shake = 0;
    this._incidentHitSpeed = 0;
    this.speedLimit = 110;
    this.prompt = null;
    this.promptDoor = null;
    this.elapsed = 0;
    this.trainYaw = 0;
    this.trackY = 0;
    this.radioQueue = [];
    this.hints = [];
    this.opts = { quality: 'high', trainType: 'vl80', time: 'morning', weather: 'snow', startKm: 0 };
    this.stats = { distance: 0, driveTime: 0, collisions: 0, cleared: 0, maxSpeed: 0, startHeadS: 0 };
    this._lastFov = 64;

    this._resize();
    window.addEventListener('resize', () => this._resize());
    this._bindPointer();
  }

  on(handlers) {
    Object.assign(this.cb, handlers);
  }

  _resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
  }

  _applyQuality() {
    const q = this.opts.quality || 'high';
    const dpr = window.devicePixelRatio || 1;
    this.renderer.setPixelRatio(Math.min(dpr, q === 'high' ? 2 : q === 'medium' ? 1.5 : 1.05));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.shadowMap.enabled = q !== 'low';
    if (this.atmosphere) {
      const sun = this.atmosphere.sun;
      sun.castShadow = q !== 'low';
      const size = q === 'high' ? 2048 : 1024;
      if (sun.shadow.mapSize.x !== size) {
        sun.shadow.mapSize.set(size, size);
        if (sun.shadow.map) {
          sun.shadow.map.dispose();
          sun.shadow.map = null;
        }
      }
      sun.shadow.camera.left = q === 'high' ? -105 : -75;
      sun.shadow.camera.right = q === 'high' ? 105 : 75;
      sun.shadow.camera.top = q === 'high' ? 105 : 75;
      sun.shadow.camera.bottom = q === 'high' ? -105 : -75;
      sun.shadow.camera.updateProjectionMatrix();
      this.scene.traverse(obj => {
        if (obj.isMesh && obj.material && obj.material.isMeshStandardMaterial && obj.userData.noShadow !== true) {
          // keep authored castShadow flags; only disable on low quality via light
        }
      });
    }
  }

  applySettings({ time, weather, quality }) {
    if (quality && quality !== this.opts.quality) {
      this.opts.quality = quality;
      this._applyQuality();
    }
    if (time && this.atmosphere) {
      this.opts.time = time;
      this.atmosphere.setTime(time);
    }
    if (weather && this.atmosphere) {
      this.opts.weather = weather;
      this.atmosphere.setWeather(weather);
    }
  }

  async _buildWorld(onProgress) {
    const report = async (p, label) => {
      onProgress?.(p, label);
      await nextFrame();
      await nextFrame();
    };
    await report(0.06, 'Размечаем маршрут Мурманск — Москва…');
    this.terrain = new Terrain(route);
    await report(0.28, 'Поднимаем рельеф Кольского Севера и Карелии…');
    this.infrastructure = new Infrastructure(route, this.terrain);
    await report(0.46, 'Строим станции, мосты и переезды…');
    this.nature = new Nature(route, this.terrain);
    await report(0.56, 'Высаживаем северные леса…');
    this.world = new World(this.scene, route, this.terrain, this.infrastructure, this.nature);
    this.atmosphere = new Atmosphere(this.scene, this.renderer);
    this.incidents = new IncidentManager(this.scene, route, this.terrain, this.world, {
      onRadio: (speaker, text, kind) => this.queueRadio(0, speaker, text, kind),
      onToast: (text, kind) => this.cb.onToast?.(text, kind),
      onCollision: (strength, crossing) => this._onCollision(strength, crossing),
      onCleared: crossing => this._onCleared(crossing),
      onIncidentStart: crossing => { this.incidentStarted = crossing; }
    });
    this._applyQuality();
  }

  _setupTrain(typeId) {
    if (this.trainRoot) {
      this.scene.remove(this.trainRoot);
      this.trainRoot.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose();
      });
    }
    this.train = createTrain(typeId, { player: true });
    this.trainRoot = this.train.root;
    this.trainRoot.position.set(0, 0, 0);
    this.trainRoot.rotation.set(0, 0, 0);
    this.scene.add(this.trainRoot);
    this.typeId = typeId;
    this.trainType = TRAIN_TYPES[typeId];
    this.cars = this.train.cars;
    this.doors = this.train.doors;
    for (const d of this.doors) {
      d.open = false;
      d.group.position.x = d.closedX;
      d.group.position.z = d.closedZ;
    }
    this.totalLength = this.train.totalLength;
    const type = this.trainType;
    this.effMassT = type.mass + type.cars * 52;
  }

  async start(options = {}, onProgress = () => {}) {
    this.state = 'loading';
    this.opts = { ...this.opts, ...options };
    this.audio.ensure();
    if (!this.world) {
      await this._buildWorld(onProgress);
    } else {
      this._applyQuality();
    }
    onProgress(0.62, 'Готовим локомотив к рейсу…');
    await nextFrame();
    this._setupTrain(this.opts.trainType || 'vl80');
    this.atmosphere.setTime(this.opts.time || 'morning');
    this.atmosphere.setWeather(this.opts.weather || 'snow');

    const wantedKm = STEP_KM.includes(this.opts.startKm) ? this.opts.startKm : 0;
    const st = route.stations.find(s => Math.abs(s.km - wantedKm) < 0.5) || route.stations[0];
    const startHead = clamp(st.s + 45, this.totalLength + 14, route.length - 40);
    this._resetState(startHead, st);

    const p0 = route.pointAt(this.headS);
    this.trainYaw = p0.heading;
    this.trackY = this.terrain.trackHeightAt(this.headS);
    this._layoutTrain(0.016);
    await this.world.preload(this.headS, this.trainYaw, this.trackY, p => {
      onProgress(0.66 + p * 0.3, 'Загружаем участок пути и окрестности…');
    });
    this._updatePrompt();
    this._updateCamera(0.016, true);
    this.world.update(this.headS, this.trainYaw, this.trackY, false);
    this._syncAtmosphere(0.016);

    onProgress(1, 'В путь!');
    await nextFrame();
    this.state = 'playing';
    this.lastTime = performance.now();
    this._startMessages(st);
    return true;
  }

  _resetState(startHead, startStation) {
    this.headS = startHead;
    this.startStation = startStation;
    this.v = 0;
    this.throttle = 0;
    this.brake = 0;
    this.gear = 1;
    this.mode = 'cab';
    this.look.yaw = 0;
    this.look.pitch = 0;
    this.chase.orbit = 0;
    this.chase.height = 0;
    this.foot = { inside: true, x: 0, z: 0, s: startHead, d: 0, walk: 0 };
    this.shake = 0;
    this._incidentHitSpeed = 0;
    this.elapsed = 0;
    this.completed = false;
    this.resultSent = false;
    this.overTimer = 0;
    this.overCooldown = 0;
    this.prompt = null;
    this.promptDoor = null;
    this.held.clear();
    this.joy.x = 0;
    this.joy.y = 0;
    this.radioQueue = [];
    this.hints = [];
    this.stats = { distance: 0, driveTime: 0, collisions: 0, cleared: 0, maxSpeed: 0, startHeadS: startHead };
    this.incidentStarted = null;
    this.incidents.reset(startHead);
    for (const d of this.doors) {
      d.open = false;
      d.group.position.z = d.closedZ;
    }
    this.stationToastIndex = route.stations.findIndex(s => s.s > startHead + 8);
    if (this.stationToastIndex < 0) this.stationToastIndex = route.stations.length;
    this._updateSpeedLimit();
  }

  _startMessages(st) {
    const label = st.km === 0 ? 'Мурманск' : st.name;
    this.queueRadio(0.7, 'ДСП', `Станция ${label}. Отправление разрешено. Счастливого пути!`, 'ok');
    this.hints.push({ delay: 1.4, text: 'W / S — тяга, Пробел — тормоз, C — внешний вид', kind: 'info' });
    this.hints.push({ delay: 11, text: 'Остановите поезд и нажмите E, чтобы выйти из кабины', kind: 'info' });
    this.hints.push({ delay: 24, text: 'Впереди 18-й километр — будьте внимательны на переезде', kind: 'info' });
  }

  queueRadio(delay, speaker, text, kind = 'info') {
    this.radioQueue.push({ delay, speaker, text, kind });
  }

  _emitRadio(speaker, text, kind) {
    this.cb.onRadio?.(speaker, text, kind);
  }

  _onCollision(strength, crossing) {
    const limitS = crossing.s - 3.0;
    if (this.headS > limitS && this.headS < crossing.s + 6) this.headS = limitS;
    this.v = 0;
    this.throttle = 0;
    this.brake = 0;
    this.stats.collisions++;
    this.shake = 1.0 + strength * 0.55;
    this.audio.impact(strength);
    this.cb.onToast?.('Столкновение с автомобилем на переезде!', 'danger');
    this.cb.onFlash?.('collision');
    this.queueRadio(1.0, 'Машинист', 'Столкновение с автомобилем. Пострадавших нет, вызываю эвакуатор.', 'alert');
  }

  _onCleared(crossing) {
    this.stats.cleared++;
    this.cb.onToast?.('Путь свободен — можно продолжать движение', 'success');
    this.queueRadio(0.2, 'ДСП', `Переезд ${crossing.km}-го км свободен. Продолжайте движение!`, 'ok');
    this.audio.click('ok');
  }

  setHeld(name, down) {
    if (down) this.held.add(name);
    else this.held.delete(name);
    if (name === 'horn') {
      this.audio.horn(down && this.state === 'playing' && this.mode !== 'foot');
    }
  }

  clearHeld() {
    this.held.clear();
    this.audio.horn(false);
    this.joy.x = 0;
    this.joy.y = 0;
  }

  action(name) {
    if (this.state !== 'playing') return;
    if (name === 'interact') this._interact();
    else if (name === 'camera') this._toggleCamera();
    else if (name === 'reverse') this._reverse();
    else if (name === 'returnTrain') this._returnToTrain();
    else if (name === 'honk') {
      this.audio.horn(true);
      setTimeout(() => this.audio.horn(false), 650);
    }
  }

  pause() {
    if (this.state !== 'playing') return false;
    this.state = 'paused';
    this.clearHeld();
    this.audio.horn(false);
    return true;
  }

  resume() {
    if (this.state !== 'paused') return false;
    this.state = 'playing';
    this.lastTime = performance.now();
    return true;
  }

  goIdle() {
    this.state = 'idle';
    this.clearHeld();
    this.audio.horn(false);
  }

  _toggleCamera() {
    if (this.mode === 'foot') {
      this.cb.onToast?.('Вернитесь в кабину, чтобы сменить вид', 'info');
      return;
    }
    this.mode = this.mode === 'cab' ? 'chase' : 'cab';
    this.look.yaw = 0;
    this.look.pitch = 0;
    this.chase.orbit = 0;
    this.chase.height = 0;
    this.audio.click();
  }

  _reverse() {
    if (this.mode === 'foot') {
      this.cb.onToast?.('Реверс переключается из кабины', 'info');
      return;
    }
    if (Math.abs(this.v) > 0.15) {
      this.cb.onToast?.('Остановите поезд для смены направления', 'info');
      return;
    }
    this.gear = -this.gear;
    this.throttle = 0;
    this.look.yaw = 0;
    this.look.pitch = 0;
    this.audio.click();
    this.cb.onToast?.(this.gear > 0 ? 'Реверс: вперёд' : 'Реверс: назад (камера в хвостовой кабине)', 'info');
  }

  _bindPointer() {
    let dragId = null;
    let lastX = 0;
    let lastY = 0;
    this.canvas.addEventListener('pointerdown', e => {
      if (this.state !== 'playing') return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragId = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
      try { this.canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    });
    this.canvas.addEventListener('pointermove', e => {
      if (dragId !== e.pointerId || this.state !== 'playing') return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      this.lookBy(dx, dy, e.pointerType === 'touch');
    });
    const end = e => {
      if (dragId === e.pointerId) dragId = null;
    };
    this.canvas.addEventListener('pointerup', end);
    this.canvas.addEventListener('pointercancel', end);
  }

  lookBy(dx, dy, touch = false) {
    if (this.mode === 'chase') {
      this.chase.orbit = clamp(this.chase.orbit - dx * 0.004, -2.6, 2.6);
      this.chase.height = clamp(this.chase.height + dy * 0.025, -3.6, 9);
      return;
    }
    const sens = touch ? 0.0046 : 0.0031;
    if (this.mode === 'cab') {
      this.look.yaw = clamp(this.look.yaw - dx * sens, -1.45, 1.45);
      this.look.pitch = clamp(this.look.pitch - dy * sens, -0.62, 0.5);
    } else {
      this.look.yaw = wrap(this.look.yaw - dx * sens);
      this.look.pitch = clamp(this.look.pitch - dy * sens, -1.02, 1.02);
    }
  }

  // ---------- Train placement ----------

  _layoutTrain(dt) {
    const p0 = route.pointAt(this.headS);
    const yaw = p0.heading;
    const ty0 = this.terrain.trackHeightAt(this.headS);
    this.trainYaw = yaw;
    this.trackY = ty0;
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    for (const car of this.cars) {
      const sC = this.headS - car.offset;
      const pc = route.pointAt(sC);
      const dx = pc.x - p0.x;
      const dz = pc.z - p0.z;
      const x = dx * c - dz * s;
      const z = dx * s + dz * c;
      const rot = wrap(pc.heading - yaw);
      const y = this.terrain.trackHeightAt(sC) - ty0;
      car.group.position.set(x, y, z);
      car.group.rotation.set(0, rot, 0);
      car.scene = { x, y, z, rot, s: sC, heading: pc.heading };
    }
    for (const d of this.doors) {
      const targetZ = d.open ? d.openZ : d.closedZ;
      d.group.position.z = approach(d.group.position.z, targetZ, 2.6, dt || 0.016);
      d.group.position.x = d.closedX;
    }
  }

  _cabInfo(gear = this.gear) {
    const cars = this.cars;
    if (gear > 0) {
      const car = cars[0];
      const L = car.length;
      const lz = L / 2 - 2.65;
      return {
        carIndex: 0, yaw: 0, straightX: 0.3,
        straightZ: -car.offset + lz,
        local: new THREE.Vector3(0.3, 2.99, lz)
      };
    }
    let carIndex = cars.length - 1;
    if (this.typeId === 'vl80') carIndex = Math.min(1, cars.length - 1);
    else if (this.typeId === 'ep20') carIndex = 0;
    const car = cars[carIndex];
    const L = car.length;
    const lz = -L / 2 + 2.65;
    return {
      carIndex, yaw: Math.PI, straightX: 0.3,
      straightZ: -car.offset + lz,
      local: new THREE.Vector3(0.3, 2.99, lz)
    };
  }

  _carToScene(sc, lx, ly, lz) {
    const c = Math.cos(sc.rot);
    const s = Math.sin(sc.rot);
    return { x: sc.x + lx * c + lz * s, y: sc.y + ly, z: sc.z - lx * s + lz * c };
  }

  _rotateScene(v, rot) {
    const c = Math.cos(rot);
    const s = Math.sin(rot);
    return { x: v.x * c + v.z * s, y: v.y, z: -v.x * s + v.z * c };
  }

  _sceneToRoute(sx, sz) {
    // Scene coordinates are already relative to the head of the train and
    // aligned with the track there (+z forward, +x right), so they map
    // directly to route coordinates. Rotating them again by the heading
    // threw the player tens of metres sideways whenever the line curved.
    return { s: this.headS + sz, d: sx };
  }

  _carAtStraight(z) {
    let best = this.cars[0];
    let bestDist = Infinity;
    for (const car of this.cars) {
      const center = -car.offset;
      const d = Math.abs(z - center);
      if (z >= center - car.length / 2 && z <= center + car.length / 2) return car;
      if (d < bestDist) {
        bestDist = d;
        best = car;
      }
    }
    return best;
  }

  _groundAbs(s, d) {
    const ad = Math.abs(d);
    for (const st of route.stations) {
      const major = st.type === 'major' || st.type === 'terminal';
      const len = major ? 330 : 170;
      const width = major ? 9.2 : 7.4;
      const side = st.platformSide || 1;
      if (Math.abs(s - st.s) < len / 2 && d * side > 2.45 && d * side < 2.6 + width) {
        return { y: this.terrain.trackHeightAt(st.s) + 1.25, platform: true };
      }
    }
    const bridge = route.bridgeAt(s, 4);
    if (bridge && ad < 6.25) return { y: this.terrain.trackHeightAt(s) - 0.15, platform: false };
    if (!bridge && ad < 4.9) {
      return { y: this.terrain.trackHeightAt(s) + (ad < 2.3 ? -0.15 : -0.33), platform: false };
    }
    return { y: this.terrain.heightAt(s, clamp(d, -130, 130)), platform: false };
  }

  // ---------- Physics ----------

  _updateSpeedLimit() {
    const lookS = Math.min(route.length, this.headS + 100);
    const curve = route.pointAt(lookS).curve;
    const max = this.trainType ? this.trainType.maxSpeed : 110;
    this.speedLimit = Math.min(max, Math.round(clamp(2.55 * Math.sqrt(120 / Math.max(curve, 0.0025)), 40, max)));
  }

  _updatePhysics(dt) {
    const steps = Math.max(1, Math.min(4, Math.ceil(dt / 0.02)));
    const step = dt / steps;
    for (let i = 0; i < steps; i++) this._physicsStep(step);
  }

  _physicsStep(dt) {
    const type = this.trainType;
    const driving = this.mode !== 'foot';
    const up = this.isHeld('up');
    const down = this.isHeld('down');
    const braking = this.isHeld('brake');

    if (driving) {
      if (up && this.brake < 0.06) this.throttle = Math.min(1, this.throttle + dt * 0.62);
      if (down) this.throttle = Math.max(0, this.throttle - dt * 0.95);
      if (braking) this.brake = Math.min(1, this.brake + dt * 2.6);
      else this.brake = Math.max(0, this.brake - dt * 2.5);
    } else {
      this.throttle = Math.max(0, this.throttle - dt * 2.2);
      this.brake = 1;
    }
    const doorsOpen = this.doors.some(d => d.open);
    if (doorsOpen && this.brake < 0.3) this.brake = Math.min(1, this.brake + dt * 4);
    const tractionAllowed = driving && !doorsOpen && this.brake < 0.05;
    if (this.brake > 0.14 && this.throttle > 0) this.throttle = Math.max(0, this.throttle - dt * 1.3);

    const vmax = type.maxSpeed / 3.6;
    const vAbs = Math.abs(this.v);
    let tractionAccel = 0;
    if (tractionAllowed && this.throttle > 0.003) {
      let powerFactor = 0.82;
      const over = Math.max(0, vAbs - vmax * 0.9);
      powerFactor *= clamp(1 - over / (vmax * 0.2), 0, 1);
      const effPower = this.throttle * type.power * 1000 * powerFactor;
      const massKg = this.effMassT * 1000;
      const te = Math.min(massKg * 1.12, effPower / Math.max(vAbs, 1.4));
      tractionAccel = (te / massKg) * this.gear;
    }

    if (vAbs > 0.0001) {
      const rolling = 0.0062 + 0.00028 * vAbs + 0.000012 * vAbs * vAbs;
      let decel = rolling + this.brake * 1.34;
      if (vAbs > vmax) decel += 0.2 + (vAbs - vmax) * 0.5;
      const dv = decel * dt;
      if (dv >= vAbs) this.v = 0;
      else this.v -= Math.sign(this.v) * dv;
    }
    if (tractionAccel !== 0) this.v += tractionAccel * dt;
    this.v = clamp(this.v, -vmax * 1.07, vmax * 1.08);
    if (!tractionAllowed && Math.abs(this.v) < 0.035) this.v = 0;
    if (this.brake > 0.02 && Math.abs(this.v) < 0.045) this.v = 0;

    const prev = this.headS;
    this.headS += this.v * dt;
    const minHead = this.totalLength + 10;
    const maxHead = route.length - 12;
    if (this.headS <= minHead) {
      this.headS = minHead;
      if (this.v < 0) this.v = 0;
    }
    if (this.headS >= maxHead) {
      this.headS = maxHead;
      if (this.v > 0) this.v = 0;
    }
    const blockS = this.incidents.blockingS;
    if (blockS != null) {
      const limitS = blockS - 3.0;
      if (prev <= limitS + 1.5 && this.headS > limitS) {
        this.headS = limitS;
        if (this.v > 0) {
          // Remember the approach speed: the incident manager needs it to
          // register the collision after the train is stopped at the car.
          this._incidentHitSpeed = Math.max(this._incidentHitSpeed || 0, this.v);
          this.v = 0;
        }
      }
    }
    this.stats.distance += Math.abs(this.v) * dt;
    this.stats.maxSpeed = Math.max(this.stats.maxSpeed, Math.abs(this.v) * 3.6);
  }

  isHeld(name) {
    return this.held.has(name);
  }

  _stepMessages(dt) {
    for (const item of this.radioQueue) item.delay -= dt;
    while (this.radioQueue.length && this.radioQueue[0].delay <= 0) {
      const item = this.radioQueue.shift();
      this._emitRadio(item.speaker, item.text, item.kind);
    }
    for (const h of this.hints) h.delay -= dt;
    while (this.hints.length && this.hints[0].delay <= 0) {
      const h = this.hints.shift();
      this.cb.onToast?.(h.text, h.kind);
    }
    this.overCooldown = Math.max(0, this.overCooldown - dt);
    const vKmh = Math.abs(this.v) * 3.6;
    if (this.mode !== 'foot' && vKmh > this.speedLimit + 6) {
      this.overTimer += dt;
      if (this.overTimer > 1.1 && this.overCooldown <= 0) {
        this.overTimer = 0;
        this.overCooldown = 8;
        this.queueRadio(0, 'ДСП', `Машинист, превышение скорости! Ограничение ${this.speedLimit} км/ч.`, 'alert');
        this.cb.onToast?.('Превышение скорости', 'danger');
        this.audio.click('warn');
      }
    } else {
      this.overTimer = Math.max(0, this.overTimer - dt * 2);
    }
  }

  // ---------- On-foot mode ----------

  _updateFoot(dt) {
    const foot = this.foot;
    let mf = (this.isHeld('up') ? 1 : 0) - (this.isHeld('down') ? 1 : 0) + (this.joy?.y || 0);
    let mr = (this.isHeld('right') ? 1 : 0) - (this.isHeld('left') ? 1 : 0) + (this.joy?.x || 0);
    mf = clamp(mf, -1, 1);
    mr = clamp(mr, -1, 1);
    const len = Math.hypot(mf, mr);
    if (len > 1) {
      mf /= len;
      mr /= len;
    }
    const moving = len > 0.04;
    const running = this.isHeld('run');
    const speed = running ? 5.2 : 2.9;
    const yaw = this.look.yaw;
    if (moving) {
      const mx = Math.sin(yaw) * mf - Math.cos(yaw) * mr;
      const mz = Math.cos(yaw) * mf + Math.sin(yaw) * mr;
      if (foot.inside) {
        foot.x = clamp(foot.x + mx * speed * dt, -0.62, 0.62);
        foot.z = clamp(foot.z + mz * speed * dt, -(this.totalLength - 1.05), -0.65);
      } else {
        const p0 = route.pointAt(this.headS);
        const c = Math.cos(p0.heading);
        const s = Math.sin(p0.heading);
        foot.d = clamp(foot.d + (mx * c + mz * s) * speed * dt, -165, 165);
        foot.s = clamp(foot.s + (-mx * s + mz * c) * speed * dt, 14, route.length - 14);
      }
      foot.walk += dt * (running ? 11.5 : 7.6);
    } else {
      foot.walk += dt * 0.6;
    }
  }

  _nearestDoorInside() {
    let best = null;
    for (const door of this.doors) {
      const car = this.cars[door.carIndex];
      if (!car) continue;
      const straightZ = -car.offset + door.z;
      const dx = this.foot.x - door.side * 1.56;
      const dz = this.foot.z - straightZ;
      const dist = Math.hypot(dx, dz);
      if (!best || dist < best.dist) best = { door, car, straightZ, dist };
    }
    return best;
  }

  _nearestDoorOutside(playerScene) {
    let best = null;
    const px = playerScene.x;
    const pz = playerScene.z;
    for (const door of this.doors) {
      const car = this.cars[door.carIndex];
      if (!car || !car.scene) continue;
      const p = this._carToScene(car.scene, door.side * 2.75, 0, door.z);
      const dist = Math.hypot(p.x - px, p.z - pz);
      if (!best || dist < best.dist) best = { door, car, scene: p, dist };
    }
    return best;
  }

  _updatePrompt() {
    this.prompt = null;
    this.promptDoor = null;
    if (this.mode === 'cab') {
      if (Math.abs(this.v) < 0.15) {
        this.prompt = { label: 'Выйти из кабины', key: 'E', action: 'exitCab' };
      }
      return;
    }
    if (this.mode === 'chase') return;
    const stopped = Math.abs(this.v) < 0.2;
    const foot = this.foot;
    if (foot.inside) {
      const cab = this._cabInfo(this.gear);
      const cabDz = Math.abs(foot.z - cab.straightZ);
      const nearCab = cabDz < 1.45;
      const info = this._nearestDoorInside();
      const nearDoor = info && info.dist < 2.15 && Math.abs(foot.z - info.straightZ) < 1.15;
      const chooseDoor = nearDoor && (!nearCab || Math.abs(foot.z - info.straightZ) <= cabDz + 0.18);
      if (chooseDoor) {
        this.promptDoor = info.door;
        if (!stopped) this.prompt = { label: 'Остановите поезд, чтобы открыть двери', key: '', action: null, disabled: true };
        else if (!info.door.open) this.prompt = { label: 'Открыть дверь', key: 'E', action: 'openDoor' };
        else this.prompt = { label: 'Выйти наружу', key: 'E', action: 'exitDoor' };
      } else if (nearCab) {
        this.prompt = { label: 'Сесть за пульт управления', key: 'E', action: 'enterCab' };
      } else if (info && info.dist < 2.15) {
        this.promptDoor = info.door;
        if (!stopped) this.prompt = { label: 'Остановите поезд, чтобы открыть двери', key: '', action: null, disabled: true };
        else if (!info.door.open) this.prompt = { label: 'Открыть дверь', key: 'E', action: 'openDoor' };
        else this.prompt = { label: 'Выйти наружу', key: 'E', action: 'exitDoor' };
      }
    } else {
      const p0 = route.pointAt(this.headS);
      const world = route.lateralAt(foot.s, foot.d);
      const dx = world.x - p0.x;
      const dz = world.z - p0.z;
      const c = Math.cos(p0.heading);
      const s = Math.sin(p0.heading);
      const playerScene = { x: dx * c - dz * s, z: dx * s + dz * c };
      const info = this._nearestDoorOutside(playerScene);
      if (info && info.dist < 3.0) {
        this.promptDoor = info.door;
        if (!stopped) this.prompt = { label: 'Остановите поезд, чтобы войти в вагон', key: '', action: null, disabled: true };
        else this.prompt = { label: info.door.open ? 'Войти в вагон' : 'Открыть дверь и войти', key: 'E', action: 'enterTrain' };
      }
    }
  }

  _interact() {
    const p = this.prompt;
    if (!p || !p.action) return;
    if (p.action === 'exitCab') this._exitCab();
    else if (p.action === 'enterCab') this._enterCab();
    else if (p.action === 'openDoor' && this.promptDoor) {
      if (Math.abs(this.v) >= 0.2) return;
      this.promptDoor.open = true;
      this.audio.click();
    } else if (p.action === 'exitDoor' && this.promptDoor) this._exitTrain(this.promptDoor);
    else if (p.action === 'enterTrain' && this.promptDoor) this._enterTrain(this.promptDoor);
  }

  _exitCab() {
    if (this.mode !== 'cab' || Math.abs(this.v) >= 0.15) return;
    const cab = this._cabInfo(this.gear);
    this.mode = 'foot';
    this.foot.inside = true;
    this.foot.x = 0.2;
    this.foot.z = clamp(cab.straightZ + (cab.yaw === 0 ? -1.0 : 1.0), -(this.totalLength - 1.05), -0.65);
    this.look.yaw = cab.yaw;
    this.look.pitch = 0.04;
    this.throttle = 0;
    this.brake = 0;
    this.audio.click();
    this.cb.onToast?.('Вы в вагоне. Идите по составу или откройте дверь (E)', 'info');
  }

  _enterCab() {
    if (this.mode !== 'foot' || !this.foot.inside) return;
    this.mode = 'cab';
    this.look.yaw = 0;
    this.look.pitch = 0;
    this.brake = 0;
    this.audio.click();
  }

  _exitTrain(door) {
    if (Math.abs(this.v) >= 0.2) return;
    const car = this.cars[door.carIndex];
    if (!car || !car.scene) return;
    const p = this._carToScene(car.scene, door.side * 2.8, 0, door.z);
    const rc = this._sceneToRoute(p.x, p.z);
    this.foot.inside = false;
    this.foot.s = clamp(rc.s, 12, route.length - 12);
    this.foot.d = clamp(rc.d, -165, 165);
    this.look.yaw = door.side > 0 ? Math.PI / 2 : -Math.PI / 2;
    this.look.pitch = 0;
    this.audio.click();
    this.cb.onToast?.('Вы вышли из вагона. E — вернуться, T — перенестись к составу', 'info');
  }

  _enterTrain(door) {
    if (Math.abs(this.v) >= 0.2) return;
    const car = this.cars[door.carIndex];
    if (!car) return;
    door.open = false;
    this.foot.inside = true;
    this.foot.x = door.side * 0.4;
    this.foot.z = clamp(-car.offset + door.z + (door.end > 0 ? -1.0 : 1.0), -(this.totalLength - 1.05), -0.65);
    this.look.yaw = door.end > 0 ? Math.PI : 0;
    this.look.pitch = 0;
    this.brake = 0;
    this.audio.click();
    this.cb.onToast?.('Вы вошли в вагон', 'info');
  }

  _returnToTrain() {
    if (this.mode !== 'foot' || this.foot.inside) return;
    const door = this.doors[0];
    if (!door) return;
    const car = this.cars[door.carIndex];
    if (!car || !car.scene) return;
    const p = this._carToScene(car.scene, door.side * 2.9, 0, door.z);
    const rc = this._sceneToRoute(p.x, p.z);
    this.foot.s = clamp(rc.s, 12, route.length - 12);
    this.foot.d = clamp(rc.d, -165, 165);
    this.look.yaw = door.side > 0 ? -Math.PI / 2 : Math.PI / 2;
    this.look.pitch = 0;
    this.audio.click();
    this.cb.onToast?.('Вы у вагона. Нажмите E, чтобы войти', 'info');
  }

  // ---------- Camera & world sync ----------

  _cabCarIndex() {
    const cars = this.cars;
    if (this.gear > 0) return 0;
    if (this.typeId === 'vl80') return Math.min(1, cars.length - 1);
    if (this.typeId === 'ep20') return 0;
    return cars.length - 1;
  }

  _updatePlayerShell() {
    if (!this.cars || !this.train) return;
    const cabIndex = this.mode === 'cab' ? this._cabCarIndex() : -1;
    for (let i = 0; i < this.cars.length; i++) {
      const hideExterior = i === cabIndex;
      for (const child of this.cars[i].group.children) {
        // Inside the cab, render only the authored cab shell (windows, desk,
        // frames). Exterior meshes and line-side equipment would otherwise
        // hang in front of the windscreen.
        if (hideExterior) child.visible = child.userData?.interiorRoot === true;
        else child.visible = true;
      }
    }
  }

  _updateCamera(dt, snap = false) {
    const cam = this.camera;
    this._updatePlayerShell();
    const pitch = this.look.pitch;
    const cp = Math.cos(pitch);
    let fovTarget = 64;

    if (this.mode === 'cab') {
      const info = this._cabInfo(this.gear);
      const car = this.cars[info.carIndex];
      const sc = car.scene || { x: 0, y: 0, z: 0, rot: 0 };
      const lp = info.local;
      const pos = this._carToScene(sc, lp.x, lp.y, lp.z);
      const rumble = clamp(Math.abs(this.v) / 28, 0, 1.4);
      const bob = rumble * (Math.sin(this.elapsed * 17) * 0.011 + Math.sin(this.elapsed * 26 + 1.1) * 0.006);
      cam.position.set(pos.x, pos.y + bob, pos.z);
      const yaw = info.yaw + this.look.yaw;
      const localDir = { x: Math.sin(yaw) * cp, y: Math.sin(pitch), z: Math.cos(yaw) * cp };
      const dir = this._rotateScene(localDir, sc.rot);
      cam.lookAt(cam.position.x + dir.x, cam.position.y + dir.y, cam.position.z + dir.z);
      fovTarget = 64 + Math.min(rumble, 1) * 1.8;
    } else if (this.mode === 'chase') {
      // Orbit around the middle of the train, starting from behind the tail.
      // Starting behind (not in front) keeps the camera off station platforms
      // and buildings and gives a clear view down the whole train.
      const centerZ = -this.totalLength * 0.42;
      const angle = Math.PI + 0.5 + this.chase.orbit + Math.sin(this.elapsed * 0.11) * 0.1;
      const radius = 25 + Math.sin(this.elapsed * 0.07) * 2.2;
      const height = 7.4 + this.chase.height + Math.sin(this.elapsed * 0.09) * 0.65;
      cam.position.set(Math.sin(angle) * radius, Math.max(2.6, height), centerZ + Math.cos(angle) * radius);
      cam.lookAt(0, 2.5, centerZ + 16);
      fovTarget = 54;
    } else if (this.foot.inside) {
      const foot = this.foot;
      const car = this._carAtStraight(foot.z);
      const sc = car.scene || { x: 0, y: 0, z: 0, rot: 0 };
      const lz = clamp(foot.z + car.offset, -car.length / 2 + 0.35, car.length / 2 - 0.35);
      const bob = Math.sin(foot.walk * 1.6) * 0.032;
      const pos = this._carToScene(sc, foot.x, 1.1 + 1.65 + bob, lz);
      cam.position.set(pos.x, pos.y, pos.z);
      const lx = Math.sin(this.look.yaw) * cp;
      const ly = Math.sin(pitch);
      const lzDir = Math.cos(this.look.yaw) * cp;
      const dir = this._rotateScene({ x: lx, y: ly, z: lzDir }, sc.rot);
      cam.lookAt(cam.position.x + dir.x, cam.position.y + dir.y, cam.position.z + dir.z);
      fovTarget = 70;
    } else {
      const foot = this.foot;
      const p0 = route.pointAt(this.headS);
      const world = route.lateralAt(foot.s, foot.d);
      const c = Math.cos(p0.heading);
      const s = Math.sin(p0.heading);
      const dx = world.x - p0.x;
      const dz = world.z - p0.z;
      const sx = dx * c - dz * s;
      const sz = dx * s + dz * c;
      const groundY = this._groundAbs(foot.s, foot.d).y - this.trackY;
      const bob = Math.sin(foot.walk * 1.6) * 0.04;
      cam.position.set(sx, groundY + 1.68 + bob, sz);
      const dir = { x: Math.sin(this.look.yaw) * cp, y: Math.sin(pitch), z: Math.cos(this.look.yaw) * cp };
      cam.lookAt(sx + dir.x, cam.position.y + dir.y, sz + dir.z);
      fovTarget = 70;
    }

    // Portrait phones have a very narrow horizontal field of view with a
    // fixed vertical FOV; widen it so the line ahead and the cab windows stay
    // readable instead of being squeezed between the cab pillars.
    if (cam.aspect < 1.1) {
      fovTarget = Math.min(86, fovTarget + (1.1 - cam.aspect) * 34);
    }

    if (snap) cam.fov = fovTarget;
    else cam.fov += (fovTarget - cam.fov) * Math.min(1, dt * 4);
    if (Math.abs(cam.fov - this._lastFov) > 0.008) {
      this._lastFov = cam.fov;
      cam.updateProjectionMatrix();
    }
    if (this.shake > 0.002) {
      const a = this.shake;
      cam.position.x += (Math.random() - 0.5) * 0.24 * a;
      cam.position.y += (Math.random() - 0.5) * 0.18 * a;
      cam.position.z += (Math.random() - 0.5) * 0.16 * a;
      cam.rotation.z += (Math.random() - 0.5) * 0.028 * a;
      this.shake = Math.max(0, this.shake - dt * (0.85 + this.shake * 1.15));
    }
  }

  _syncAtmosphere(dt) {
    const km = route.kmAt(this.headS);
    this.atmosphere.update(dt, this.camera, km);
    const fu = this.atmosphere.fogUniforms();
    this.world.setAtmosphere(this.elapsed, fu.sunDir, fu.sunColor, fu.skyColor, fu.fogColor, fu.fogDensity);
  }

  _objective() {
    const inc = this.incidents.active;
    if (inc) {
      const c = inc.crossing;
      const distM = Math.max(0, Math.round(c.s - this.headS - 3));
      const tag = `${c.name} · ${c.km} км`;
      if (inc.state === 'stalled') {
        return {
          title: 'Остановите поезд перед переездом',
          detail: `До автомобиля ${distM} м · ${tag}`,
          progress: clamp(1 - (c.s - this.headS) / 1050, 0, 1),
          tone: 'danger'
        };
      }
      if (inc.state === 'collision') {
        return { title: 'Столкновение на переезде', detail: 'Ожидайте эвакуатор · не начинайте движение', progress: 0.6, tone: 'danger' };
      }
      if (inc.state === 'towIn') {
        return { title: 'Эвакуатор прибывает к переезду', detail: `${tag} · ожидайте`, progress: 0.72, tone: 'warn' };
      }
      if (inc.state === 'hooking' || inc.state === 'towing') {
        return { title: 'Автомобиль убирают с путей', detail: `${tag} · ещё немного`, progress: 0.85, tone: 'warn' };
      }
      return { title: 'Путь свободен', detail: 'Можно продолжать движение', progress: 1, tone: 'ok' };
    }
    if (this.completed) {
      return { title: 'Москва — Ленинградский вокзал', detail: 'Маршрут пройден', progress: 1, tone: 'ok' };
    }
    const target = route.majorStations.find(s => s.s > this.headS + 20);
    if (target) {
      const distKm = Math.max(0, (target.s - this.headS) / 1000);
      const label = distKm >= 10 ? `${Math.round(distKm)} км` : `${distKm.toFixed(1)} км`;
      return {
        title: `Следующая станция — ${target.name}`,
        detail: `${label} · ${target.region}`,
        progress: clamp((this.headS + 260) / (route.length + 260), 0, 1),
        tone: 'normal'
      };
    }
    return { title: 'Москва — Ленинградский вокзал', detail: 'Вы прибыли в пункт назначения', progress: 1, tone: 'ok' };
  }

  getHudState() {
    if (!this.trainType) return null;
    const type = this.trainType;
    const km = route.kmAt(this.headS);
    const region = route.region(this.headS);
    const vKmh = Math.abs(this.v) * 3.6;
    const inc = this.incidents.active;
    const doorsOpen = this.doors.some(d => d.open);
    const powered = this.mode !== 'foot' && this.throttle > 0.02 && this.brake < 0.05 && !doorsOpen;
    const nextStop = route.stations.find(s => s.s > this.headS + 15) || null;
    const objective = this._objective();
    return {
      state: this.state,
      mode: this.mode,
      gear: this.gear,
      speed: vKmh,
      limit: this.speedLimit,
      throttle: this.mode === 'foot' ? 0 : this.throttle,
      brake: this.mode === 'foot' ? 1 : this.brake,
      powered,
      trainName: type.name,
      trainSub: type.subtitle,
      trainColor: type.color,
      km,
      region: region.name,
      progress: clamp(km / ROUTE_LENGTH_KM, 0, 1),
      objective,
      prompt: this.prompt,
      doorsOpen,
      overspeed: vKmh > this.speedLimit + 4,
      inside: this.foot.inside,
      incident: inc ? inc.state : null,
      nextStop: nextStop ? { name: nextStop.name, km: nextStop.km, dist: (nextStop.s - this.headS) / 1000 } : null,
      distance: this.stats.distance,
      tripTime: this.stats.driveTime,
      collisions: this.stats.collisions,
      completed: this.completed,
      canReverse: Math.abs(this.v) < 0.15 && this.mode !== 'foot',
      halted: Math.abs(this.v) < 0.2
    };
  }

  // ---------- Main tick ----------

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  tick(now = performance.now()) {
    if (this.state === 'paused' || this.state === 'result' || this.state === 'idle' || this.state === 'loading') {
      this.lastTime = now;
      return;
    }
    let dt = (now - this.lastTime) / 1000;
    this.lastTime = now;
    if (!Number.isFinite(dt)) dt = 0.016;
    dt = clamp(dt, 0, 0.05);
    if (this.state !== 'playing') return;

    this.elapsed += dt;
    this.stats.driveTime += dt;

    this._updatePhysics(dt);
    this._updateSpeedLimit();
    this._layoutTrain(dt);
    const incidentSpeed = this._incidentHitSpeed > 0 ? this._incidentHitSpeed : this.v;
    this._incidentHitSpeed = 0;
    this.incidents.update(dt, { headS: this.headS, speed: incidentSpeed, trackY: this.trackY, yaw: this.trainYaw });
    if (this.mode === 'foot') this._updateFoot(dt);
    this._updatePrompt();
    this._updateCamera(dt);
    this.world.update(this.headS, this.trainYaw, this.trackY);
    this._syncAtmosphere(dt);
    this.audio.setEngine(this.mode !== 'foot');
    this.audio.update(dt, {
      speed: this.v,
      throttle: this.mode === 'foot' ? 0 : this.throttle,
      powered: this.mode !== 'foot' && this.throttle > 0.01,
      bell: this.incidents.bell.active,
      bellLevel: this.incidents.bell.level
    });
    this._stepMessages(dt);

    // Station announcements.
    while (this.stationToastIndex < route.stations.length) {
      const st = route.stations[this.stationToastIndex];
      if (this.headS >= st.s) {
        if (this.stats.driveTime > 1 && Math.abs(this.v) > 0.2) {
          this.cb.onToast?.(`Станция ${st.name} · ${st.km} км`, 'station');
        }
        this.stationToastIndex++;
      } else break;
    }

    // Arrival at Moscow.
    if (!this.completed) {
      const last = route.stations[route.stations.length - 1];
      if (this.headS >= last.s - 10) {
        this.completed = true;
        this.state = 'result';
        this.clearHeld();
        this.audio.horn(false);
        this.cb.onResult?.({
          distance: this.stats.distance,
          tripTime: this.stats.driveTime,
          collisions: this.stats.collisions,
          cleared: this.stats.cleared,
          maxSpeed: this.stats.maxSpeed,
          trainName: this.trainType.name
        });
      }
    }
    this.render();
  }
}
