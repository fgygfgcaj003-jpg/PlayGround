import * as THREE from 'three';
import { clamp, lerp, smoothstep } from '../world/math.js';
import { createHazardCar, createTowTruck, createPerson } from '../trains/vehicles.js';

/** Kilometres of the crossings that host the scripted incidents. */
export const INCIDENT_KM = [18, 408, 874, 1458, 1985];
const TRIGGER_DISTANCE = 1050;
const CAR_STOP_X = 0.9;
const TOW_GAP = 9.4;
const TOW_START_X = -43;
const TOW_WORK_X = CAR_STOP_X - TOW_GAP;
const TOW_FINAL_CAR_X = -27;

function smokeTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 31);
  g.addColorStop(0, 'rgba(190,195,198,0.85)');
  g.addColorStop(0.55, 'rgba(120,126,130,0.45)');
  g.addColorStop(1, 'rgba(90,95,100,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class IncidentManager {
  constructor(scene, route, terrain, world, hooks = {}) {
    this.scene = scene;
    this.route = route;
    this.terrain = terrain;
    this.world = world;
    this.hooks = hooks;
    this.active = null;
    this.nextIndex = 0;
    this.pending = [];
    this.cleared = new Set();
    this.bell = { active: false, level: 0, crossing: null };
    this.container = new THREE.Group();
    this.container.name = 'incident';
    this.container.visible = false;
    scene.add(this.container);
    this.car = null;
    this.tow = null;
    this.person = null;
    this.cable = null;
    this.smoke = null;
    this._buildProps();
  }

  _buildProps() {
    this.car = createHazardCar();
    this.car.group.visible = false;
    this.container.add(this.car.group);
    this.tow = createTowTruck();
    this.tow.group.visible = false;
    this.container.add(this.tow.group);
    this.person = createPerson();
    this.person.group.visible = false;
    this.container.add(this.person.group);

    const cableGeo = new THREE.BufferGeometry();
    cableGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.8, 0, 0, 0.8, 0], 3));
    this.cable = new THREE.Line(cableGeo, new THREE.LineBasicMaterial({ color: '#2c3133' }));
    this.cable.frustumCulled = false;
    this.cable.visible = false;
    this.container.add(this.cable);

    // Smoke cloud for a damaged engine bay.
    const count = 22;
    const pos = new Float32Array(count * 3);
    const seeds = [];
    for (let i = 0; i < count; i++) {
      seeds.push({ phase: Math.random(), side: (Math.random() - 0.5) * 1.1, drift: 0.3 + Math.random() * 0.6 });
    }
    const smokeGeo = new THREE.BufferGeometry();
    smokeGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.smoke = new THREE.Points(smokeGeo, new THREE.PointsMaterial({
      map: smokeTexture(), color: '#5a6064', size: 1.5, transparent: true, opacity: 0.55,
      depthWrite: false, sizeAttenuation: true
    }));
    this.smoke.frustumCulled = false;
    this.smoke.visible = false;
    this.smokeSeeds = seeds;
    this.container.add(this.smoke);
  }

  reset(headS) {
    this.active = null;
    this.cleared.clear();
    this.bell = { active: false, level: 0, crossing: null };
    this.pending = INCIDENT_KM
      .map(km => this.route.crossings.find(c => Math.abs(c.km - km) < 0.01))
      .filter(Boolean)
      .sort((a, b) => a.s - b.s);
    this.nextIndex = this.pending.findIndex(c => c.s > headS + 80);
    if (this.nextIndex < 0) this.nextIndex = this.pending.length;
    this.container.visible = false;
    this.car.group.visible = false;
    this.tow.group.visible = false;
    this.person.group.visible = false;
    this.cable.visible = false;
    this.smoke.visible = false;
    this.hideTimer = 0;
    this._resetCar();
  }

  _resetCar() {
    for (const w of this.car.wheels) {
      w.rotation.set(0, 0, 0);
    }
    this.car.group.position.set(CAR_STOP_X, 0, 0);
    this.car.group.rotation.set(0, 0, 0);
    this.tow.group.position.set(TOW_START_X, 0, 0);
    this.tow.group.rotation.set(0, 0, 0);
    this.person.group.position.set(-0.34, 0, -2.65);
    this.person.group.rotation.y = -0.5;
  }

  get activeCrossing() {
    return this.active ? this.active.crossing : null;
  }

  get isBlocked() {
    return Boolean(this.active && (this.active.state === 'stalled' || this.active.state === 'collision'));
  }

  /** Current obstacle position in route coordinates while the car blocks the line. */
  get blockingS() {
    return this.active ? this.active.crossing.s : null;
  }

  _start(crossing) {
    this._resetCar();
    this.active = {
      crossing,
      state: 'stalled',
      t: 0,
      stationary: 0,
      collisionT: 0,
      damaged: 0,
      cleared: false,
      towProgress: 0
    };
    this.container.visible = true;
    this.tow.group.visible = false;
    this.person.group.visible = true;
    this.cable.visible = false;
    this.smoke.visible = false;
    this.car.group.visible = true;
    // Reset any previous deformation look by rebuilding lightweight transforms.
    this.car.deform(0);
    this.car.setHazard(true);
    this.hooks.onRadio?.('ДСП', `Переезд ${crossing.km}-й км! Автомобиль заглох на путях. Остановите поезд!`, 'alert');
    this.hooks.onToast?.('Впереди переезд: автомобиль на путях', 'danger');
    this.hooks.onIncidentStart?.(crossing);
  }

  _collide(strength) {
    const a = this.active;
    if (!a || a.state !== 'stalled') return;
    a.state = 'collision';
    a.collisionT = 0;
    a.damaged = strength;
    this.car.deform(0.55 + 0.42 * strength);
    this.car.setHazard(true);
    this.person.group.visible = false;
    this.smoke.visible = true;
    this.hooks.onCollision?.(strength, a.crossing);
  }

  _startTow() {
    const a = this.active;
    if (!a) return;
    a.state = 'towIn';
    a.t = 0;
    a.towProgress = 0;
    this.tow.group.visible = true;
    this.person.group.visible = false;
    this.tow.setBeacon(true);
    this.tow.group.position.x = TOW_START_X;
    this.cable.visible = false;
    this.hooks.onRadio?.('ДСП', 'Эвакуатор уже в пути. Ожидайте на переезде.', 'info');
    this.hooks.onToast?.('Вызван эвакуатор', 'info');
  }

  _clear() {
    const a = this.active;
    if (!a) return;
    a.state = 'cleared';
    a.t = 0;
    this.cleared.add(a.crossing.s);
    this.cable.visible = false;
    this.smoke.visible = false;
    this.tow.setBeacon(false);
    this.hooks.onCleared?.(a.crossing);
  }

  update(dt, state) {
    const { headS, speed, trackY, yaw } = state;
    const p0 = this.route.pointAt(headS);
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);

    // Crossing barriers and warning bells for every crossing on the corridor.
    const blinkOn = Math.floor(performance.now() / 430) % 2 === 0;
    let nearestClosed = null;
    let nearestDist = Infinity;
    for (const c of this.route.crossings) {
      const dist = c.s - headS;
      const isActive = this.active && this.active.crossing === c;
      const isCleared = this.cleared.has(c.s);
      let closed = false;
      if (isActive) closed = true;
      else if (!isCleared) closed = dist > -12 && dist < 180;
      const group = this.world.crossingGroup(c);
      this.world.setCrossingState(group, closed, blinkOn);
      if (closed) {
        const absDist = Math.abs(dist);
        if (absDist < nearestDist) {
          nearestDist = absDist;
          nearestClosed = c;
        }
      }
    }
    this.bell = { active: false, level: 0, crossing: null };
    if (nearestClosed && nearestDist < 300) {
      this.bell = { active: true, level: clamp(1 - nearestDist / 330, 0.1, 1), crossing: nearestClosed };
    }

    // Spawn the next scripted incident when the train gets close.
    if (!this.active) {
      const next = this.pending[this.nextIndex];
      if (next) {
        if (headS > next.s + 40) {
          this.nextIndex++;
        } else if (headS < next.s - 2 && next.s - headS < TRIGGER_DISTANCE) {
          this._start(next);
        }
      }
    }

    if (!this.active) {
      if (this.container.visible) {
        this.hideTimer -= dt;
        if (this.hideTimer <= 0) this.container.visible = false;
      }
      return;
    }

    const a = this.active;
    const c = a.crossing;
    a.t += dt;

    // Attach the incident container to the crossing in camera-relative world space.
    const pC = this.route.pointAt(c.s);
    const dx = pC.x - p0.x;
    const dz = pC.z - p0.z;
    this.container.position.set(dx * cy - dz * sy, this.terrain.trackHeightAt(c.s) - trackY, dx * sy + dz * cy);
    this.container.rotation.y = pC.heading - yaw;

    const hazardOn = Math.floor(a.t * 2.6) % 2 === 0;
    this.car.setHazard(hazardOn);
    this.car.setBrakeLights(a.state === 'collision');

    if (a.state === 'stalled') {
      // Waving driver.
      this.person.arm.rotation.z = -0.45 + Math.sin(a.t * 7.5) * 0.55;
      this.person.arm.rotation.x = Math.sin(a.t * 3.1) * 0.18;
      this.car.group.position.x = CAR_STOP_X + Math.sin(a.t * 23) * 0.006;
      const dist = c.s - headS;
      const contact = dist <= 3.25 && dist > -6;
      if (contact && (Math.abs(speed) > 0.05 || dist <= 2.7)) {
        const strength = clamp(Math.abs(speed) / 14, 0.32, 1.25);
        this._collide(strength);
        a.headSOnHit = headS;
      } else if (Math.abs(speed) < 0.18 && dist > 2.9 && dist < 190) {
        a.stationary += dt;
        if (a.stationary > 1.7) this._startTow();
      } else {
        a.stationary = Math.max(0, a.stationary - dt * 0.5);
      }
    } else if (a.state === 'collision') {
      a.collisionT += dt;
      this.car.group.position.x = CAR_STOP_X - 0.35 * smoothstep(0, 0.35, a.collisionT);
      this.tow.setBeacon(false);
      if (a.collisionT > 2.1) this._startTow();
    } else if (a.state === 'towIn') {
      const duration = 4.4;
      const p = clamp((a.t - 0.3) / duration, 0, 1);
      const ease = 1 - Math.pow(1 - p, 2.4);
      this.tow.group.position.x = lerp(TOW_START_X, TOW_WORK_X, ease);
      this.tow.setBeacon(Math.floor(a.t * 5) % 2 === 0);
      const roll = (TOW_WORK_X - TOW_START_X) / 24;
      for (const w of this.tow.wheels) w.rotation.z = -p * roll * 8;
      if (p >= 1) {
        a.state = 'hooking';
        a.t = 0;
      }
    } else if (a.state === 'hooking') {
      const p = clamp(a.t / 1.5, 0, 1);
      this.cable.visible = true;
      this._updateCable(this.tow.group.position.x + 3.1, 0.86, CAR_STOP_X - 2.08, 0.64, 1 - p * 0.15);
      this.tow.setBeacon(Math.floor(a.t * 5) % 2 === 0);
      if (p >= 1) {
        a.state = 'towing';
        a.t = 0;
      }
    } else if (a.state === 'towing') {
      const duration = 4.8;
      const p = clamp(a.t / duration, 0, 1);
      const ease = p * p * (3 - 2 * p);
      const carX = lerp(CAR_STOP_X, TOW_FINAL_CAR_X, ease);
      const towX = carX - TOW_GAP;
      this.tow.group.position.x = towX;
      this.car.group.position.x = carX;
      // Car rolls its wheels while being dragged backwards.
      const roll = (carX - CAR_STOP_X) / 0.32;
      for (const w of this.car.wheels) w.rotation.z = -roll;
      this.cable.visible = true;
      this._updateCable(towX + 3.1, 0.86, carX - 2.08, 0.64, 1 - p * 0.18);
      this.tow.setBeacon(Math.floor(a.t * 5) % 2 === 0);
      this.smoke.visible = false;
      if (p >= 1) this._clear();
    } else if (a.state === 'cleared') {
      this.tow.group.position.x = TOW_FINAL_CAR_X - TOW_GAP;
      this.car.group.position.x = TOW_FINAL_CAR_X;
      if (a.t > 0.8) {
        this.active = null;
        this.nextIndex++;
        this.hideTimer = 0.4;
        this.car.group.visible = false;
        this.tow.group.visible = false;
      }
    }

    // Smoke puffs above the damaged car.
    if (this.smoke.visible) {
      const pos = this.smoke.geometry.attributes.position;
      const arr = pos.array;
      const baseX = this.car.group.position.x + 1.45;
      for (let i = 0; i < this.smokeSeeds.length; i++) {
        const sd = this.smokeSeeds[i];
        const ph = (performance.now() / 1000 * 0.32 * sd.drift + sd.phase) % 1;
        arr[i * 3] = baseX + sd.side * (0.3 + ph * 0.9) - ph * 1.6;
        arr[i * 3 + 1] = 0.95 + ph * 4.2;
        arr[i * 3 + 2] = -0.2 + sd.side * ph * 1.1;
      }
      pos.needsUpdate = true;
      this.smoke.material.opacity = 0.5;
    }
  }

  _updateCable(x1, y1, x2, y2, sag = 1) {
    const pos = this.cable.geometry.attributes.position;
    const arr = pos.array;
    arr[0] = x1; arr[1] = y1; arr[2] = 0;
    arr[3] = x2; arr[4] = y2 - 0.08 * sag; arr[5] = 0;
    pos.needsUpdate = true;
  }
}
