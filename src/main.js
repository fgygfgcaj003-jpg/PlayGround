import * as THREE from 'three';
import { Simulation, SAVE_KEY, GRID_W, GRID_H, TILE } from './sim.js';
import { CityEngine } from './engine.js';
import { UI } from './ui.js';
import { BUILDINGS, ROAD, footprint, fmtMoney } from './catalog.js';
import { buildModel } from './models.js';

// Высота подсветки-призрака под курсором (в метрах).
const GHOST_HEIGHT = {
  panel5: 16, panel9: 27, house: 7, dorm: 12, shop: 5, kiosk: 4,
  school: 8, clinic: 8, park: 2, boiler: 18, tpp: 17, water: 18,
  mine: 15, factory: 23, farm: 16, warehouse: 7,
  stroybase: 11, avtopark: 6, npp: 38, rail: 8, port: 18,
};

// Стартовый вид: грунтовый подъезд на западе пустой карты.
const START_VIEW = { gx: 9, gz: 12.5, dist: 150, yaw: -0.92, pitch: 0.94 };

const AMP = 4.2; // секунд на один игровой день при скорости 1×
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/**
 * Небольшой процедурный звуковой движок без внешних ассетов:
 * фоновый ветер + короткие сигналы интерфейса.
 */
class AudioManager {
  constructor() {
    this.enabled = localStorage.getItem('zarechye_sound') !== '0';
    this.ctx = null;
    this.master = null;
    this.ambient = null;
  }

  ensure() {
    if (!this.enabled) return false;
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return true;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.28;
      this.master.connect(this.ctx.destination);
      this.startAmbient();
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return true;
    } catch (e) {
      this.ctx = null;
      return false;
    }
  }

  startAmbient() {
    const ctx = this.ctx;
    if (!ctx) return;
    const secs = 4;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * secs, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.025 * white) / 1.025;
      data[i] = last * 3.2;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    const gain = ctx.createGain();
    gain.gain.value = 0.05;
    src.connect(filter).connect(gain).connect(this.master);
    src.start();
    this.ambient = { src, gain };
  }

  play(kind = 'click') {
    if (!this.enabled || !this.ensure()) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const tone = (freq, dur, type = 'sine', vol = 0.12, slide = 0) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), now + dur);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain).connect(this.master);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    };
    switch (kind) {
      case 'place': tone(150, 0.18, 'triangle', 0.16, -45); break;
      case 'road': tone(340, 0.07, 'square', 0.05, -100); break;
      case 'demolish': tone(90, 0.3, 'sawtooth', 0.1, -45); break;
      case 'error': tone(110, 0.22, 'square', 0.08, -40); break;
      case 'ok': tone(520, 0.12, 'sine', 0.1, 120); setTimeout(() => this.playTone(780, 0.14, 0.09), 90); break;
      case 'alert': tone(220, 0.25, 'triangle', 0.12, -30); setTimeout(() => this.playTone(180, 0.3, 0.1), 170); break;
      case 'select': tone(620, 0.06, 'sine', 0.07); break;
      default: tone(440, 0.06, 'sine', 0.06); break;
    }
  }

  playTone(freq, dur, vol) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain).connect(this.master);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem('zarechye_sound', this.enabled ? '1' : '0');
    if (this.enabled) {
      this.ensure();
      this.play('select');
    } else if (this.ambient) {
      try { this.ambient.gain.gain.value = 0; } catch (e) { /* ignore */ }
    }
    if (this.enabled && this.ambient) this.ambient.gain.gain.value = 0.05;
    return this.enabled;
  }
}

class Game {
  constructor() {
    this.canvas = document.getElementById('scene');
    this.audio = new AudioManager();
    this.speed = 1;
    this.speedMemory = 1;
    this.dayTimer = 0;
    this.endShown = false;
    this.sim = null;
    this.ui = null;
    this._lastUi = 0;
    this._lastAutoSave = performance.now();

    this.engine = new CityEngine(this.canvas);
    this.bindEngine();
    this.boot();

    window.addEventListener('resize', () => this.engine.resize());
    window.addEventListener('pagehide', () => this.save());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.save();
    });
    window.addEventListener('pointerdown', () => this.audio.ensure(), { once: true });
  }

  // ---------- boot / persistence ----------
  boot() {
    const save = this.readSave();
    try {
      this.sim = new Simulation(save ? { save } : {});
    } catch (e) {
      console.warn('Сохранение повреждено, начинаем новую игру.', e);
      this.sim = new Simulation();
    }
    this.sim.selectedBuilding = null;
    this.sim.objectives = this.sim.objectives || [];
    if (save?.speed != null) this.speed = save.speed ? save.speed : 1;

    this.engine.rebuildAll(this.sim);
    this.engine.setWeather(this.sim.weather);
    this.engine.setSimSpeed(this.speed);
    if (save?.camera) this.applyCamera(save.camera);
    else this.focusStartView();

    this.ui = new UI(this);
    this.wireSim();
    this.ui.update(this.sim);
    this.ui.setSpeed(this.speed);
    this.ui.refreshSound(this.audio.enabled);

    this.startClock(1);
    requestAnimationFrame((t) => this.loop(t));

    const loading = document.getElementById('loading');
    const note = document.getElementById('load-note');
    const bar = document.querySelector('#loading .load-bar i');
    if (note) note.textContent = 'Проверяем сети и котельные…';
    if (bar) bar.style.width = '62%';

    setTimeout(() => {
      if (bar) bar.style.width = '100%';
      try {
        this.ui.setThumbnails(this.generateThumbnails());
      } catch (e) {
        console.warn('Не удалось построить миниатюры зданий.', e);
      }
      if (loading) {
        loading.classList.add('done');
        setTimeout(() => loading.remove(), 800);
      }
      this.ui.showOnboarding();
      requestAnimationFrame(() => this.engine.resize());
    }, 380);
  }

  readSave() {
    const keys = [SAVE_KEY, 'zarechye1999_save_v1', 'zarechye1999_save', 'zarechye_save_v1', 'zarechye_save'];
    for (const key of keys) {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const data = JSON.parse(raw);
        if (!data || !Array.isArray(data.buildings) || !data.date || Number.isNaN(Date.parse(data.date))) continue;
        if (key !== SAVE_KEY) localStorage.setItem(SAVE_KEY, JSON.stringify(data));
        return data;
      } catch (e) {
        // Повреждённое или недоступное старое сохранение пропускаем.
      }
    }
    return null;
  }

  save() {
    if (!this.sim) return false;
    try {
      const data = this.sim.serialize();
      data.camera = this.engine.snapshotCamera();
      data.speed = this.speed;
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      console.warn('Не удалось сохранить игру.', e);
      return false;
    }
  }

  applyCamera(cam) {
    if (!cam) return;
    const t = cam.target;
    if (t) this.engine.cameraTarget.set(t.x || 0, t.y || 0, t.z || 0);
    if (cam.dist) this.engine.cameraState.dist = cam.dist;
    if (cam.yaw != null) this.engine.cameraState.yaw = cam.yaw;
    if (cam.pitch != null) this.engine.cameraState.pitch = cam.pitch;
    this.engine.autoOrbit = false;
  }

  focusStartView() {
    this.engine.cameraTarget.set(
      (START_VIEW.gx - GRID_W / 2) * TILE,
      0,
      (START_VIEW.gz - GRID_H / 2) * TILE
    );
    this.engine.cameraState.dist = START_VIEW.dist;
    this.engine.cameraState.yaw = START_VIEW.yaw;
    this.engine.cameraState.pitch = START_VIEW.pitch;
    this.engine.autoOrbit = false;
  }

  wireSim() {
    const sim = this.sim;
    sim.on('notify', (text, type) => this.ui?.toast(text, type));
    sim.on('buildingAdded', (b) => {
      this.engine.addBuildingVisual(b, sim);
      this.engine.markRoadsDirty();
    });
    sim.on('buildingCompleted', (b) => {
      this.engine.replaceBuildingVisual(b);
      this.engine.syncAgents(true);
      this.engine.updateStatuses(sim);
      this.audio.play('ok');
    });
    sim.on('fleetChanged', () => {
      this.engine.syncAgents(true);
      this.ui?.update(this.sim);
    });
    sim.on('uiUpdate', () => {
      this.engine.syncAgents(true);
      this.ui?.update(this.sim);
    });
    sim.on('buildingRemoved', (b) => {
      this.engine.removeBuildingVisual(b.id);
      if (this.engine.selectedId === b.id) {
        this.engine.clearSelection();
        sim.selectedBuilding = null;
      }
      this.engine.markRoadsDirty();
      this.engine.syncAgents(true);
    });
    sim.on('roadChanged', () => {
      this.engine.markRoadsDirty();
      this.engine.syncAgents(true);
    });
    sim.on('event', (ev) => {
      this.audio.play('alert');
      this.ui.showEvent(ev);
    });
    sim.on('eventResolved', ({ message }) => {
      this.ui.hideModal();
      if (message) this.ui.toast(message, 'info');
      this.ui.update(sim);
    });
    sim.on('objectiveDone', (o) => {
      if (o.id !== 'main') {
        this.ui.toast(`Задача выполнена: ${o.title}`, 'ok');
        this.audio.play('ok');
      }
    });
    sim.on('monthly', (f) => {
      this.save();
      this.ui.toast(`Бюджет: ${f.net >= 0 ? '+' : ''}${Math.round(f.net / 1000)} тыс. ₽`, f.net >= 0 ? 'ok' : 'err');
    });
    sim.on('save', () => this.save());
    sim.on('end', ({ reason }) => this.onGameEnd(reason));
  }

  onGameEnd(reason) {
    if (this.endShown) return;
    this.endShown = true;
    this.sim.ended = true;
    this.setSpeed(0);
    this.save();
    this.ui.showEnding(reason);
  }

  startClock(speed) {
    this.speed = speed;
    this.speedMemory = speed || this.speedMemory || 1;
    this.engine.setSimSpeed(this.speed);
    this.ui?.setSpeed(this.speed);
  }

  loop(now) {
    const raw = Math.min((now - (this._lastFrame || now)) / 1000, 0.12);
    this._lastFrame = now;
    if (this.sim && this.speed > 0 && !this.isPausedByUi()) {
      this.dayTimer += raw * this.speed;
      let guard = 0;
      while (this.dayTimer >= AMP && guard++ < 40) {
        this.dayTimer -= AMP;
        try {
          this.sim.tickDay();
        } catch (e) {
          console.error('Ошибка симуляции дня:', e);
          this.dayTimer = 0;
          break;
        }
      }
    }
    if (now - this._lastUi > 240 && this.ui) {
      this._lastUi = now;
      this.ui.update(this.sim);
    }
    if (now - this._lastAutoSave > 45000) {
      this._lastAutoSave = now;
      this.save();
    }
    requestAnimationFrame((t) => this.loop(t));
  }

  isPausedByUi() {
    if (!this.ui) return false;
    const onb = this.ui.dom?.onboarding;
    return !!this.ui.modalOpen || (onb && !onb.classList.contains('hidden'));
  }

  // ---------- engine wiring ----------
  bindEngine() {
    this.engine.on('hover', (gx, gz, cx, cy) => this.onHover(gx, gz, cx, cy));
    this.engine.on('hoverEnd', () => this.onHoverEnd());
    this.engine.on('tap', (gx, gz, bid, cx, cy) => this.onTap(gx, gz, bid, cx, cy));
    this.engine.on('paintStart', (gx, gz) => {
      if (this.buildTool?.kind === 'road') this.tryRoad(gx, gz);
    });
    this.engine.on('paintRoad', (gx, gz) => {
      if (this.buildTool?.kind === 'road') this.tryRoad(gx, gz);
    });
    this.engine.on('rotate', () => this.rotateBuild());
    this.engine.on('escape', () => this.onEscape());
    this.engine.on('togglePause', () => this.togglePause());
  }

  // ---------- speed ----------
  setSpeed(speed) {
    speed = Number(speed) || 0;
    if (speed === 0) {
      if (this.speed > 0) this.speedMemory = this.speed;
    } else {
      this.speedMemory = speed;
    }
    this.speed = speed;
    this.engine.setSimSpeed(speed);
    this.ui?.setSpeed(speed);
  }

  togglePause() {
    if (this.speed > 0) {
      this.speedMemory = this.speed;
      this.setSpeed(0);
    } else {
      this.setSpeed(this.speedMemory || 1);
    }
  }

  onEscape() {
    if (this.buildTool) this.cancelBuild();
    else if (this.ui?.modalOpen && !this.ui.modalSticky) this.ui.hideModal();
    else if (this.sim.selectedBuilding) this.clearSelection();
  }

  // ---------- build tools ----------
  get buildTool() { return this.currentBuild || null; }

  startBuild(info) {
    if (!info) return;
    if (this.sim.ended) return;
    const tool = { ...info, rot: 0, manualRot: false };
    this.currentBuild = tool;
    this.engine.buildTool = tool;
    this.clearSelection();
    this.ui.setBuildMode(tool);
    this.ui.hideTooltip();
    this.audio.play('select');
    if (tool.kind === 'building' && !BUILDINGS[tool.type]) this.cancelBuild();
  }

  cancelBuild() {
    this.currentBuild = null;
    this.engine.buildTool = null;
    this.engine.hideGhost();
    this.ui?.setBuildMode(null);
    this.ui?.hideTooltip();
  }

  rotateBuild() {
    const tool = this.currentBuild;
    if (!tool) return;
    if (tool.kind === 'road' || tool.kind === 'demolish') return;
    tool.rot = (tool.rot + Math.PI / 2) % (Math.PI * 2);
    tool.manualRot = true;
    this.audio.play('click');
    if (this.engine.hoverCell) {
      const c = this.engine.hoverCell;
      this.updateGhost(c.gx, c.gz, null, null);
    }
  }

  onHover(gx, gz, cx, cy) {
    if (this.currentBuild) {
      this.updateGhost(gx, gz, cx, cy);
      return;
    }
    const b = this.sim.buildingAt(gx, gz);
    if (b) {
      const def = BUILDINGS[b.type];
      const status = b.status === 'construction'
        ? `строится · ${Math.round((b.progress / b.buildDays) * 100)}%`
        : this.sim.buildingProblems(b).length ? 'требует внимания' : 'работает';
      this.ui?.showTooltip(
        `<b>${esc(def.name)}</b><br><span>${esc(def.series)} · ${status}</span>`,
        cx, cy
      );
    } else if (this.sim.isRoad(gx, gz)) {
      this.ui?.showTooltip('<b>Асфальтовая дорога</b><br><span>подъезд и движение транспорта</span>', cx, cy);
    } else {
      this.ui?.hideTooltip();
    }
  }

  onHoverEnd() {
    this.engine.hideGhost();
    this.ui?.hideTooltip();
  }

  updateGhost(gx, gz, cx, cy) {
    const tool = this.currentBuild;
    if (!tool) return;
    gx = Math.max(0, Math.min(GRID_W - 1, gx));
    gz = Math.max(0, Math.min(GRID_H - 1, gz));
    let w = 1, h = 1, valid = false, height = 5, reason = '', title = '', cost = '';
    const sim = this.sim;

    if (tool.kind === 'building') {
      const def = BUILDINGS[tool.type];
      if (!def) return;
      if (!tool.manualRot) {
        const auto = sim.autoRot(tool.type, gx, gz);
        if (auto !== tool.rot) {
          tool.rot = auto;
          const fp0 = footprint(tool.type, auto);
          // не даём автоповороту вывести участок за границу
          if (gx + fp0.w > GRID_W) gx = Math.max(0, GRID_W - fp0.w);
          if (gz + fp0.h > GRID_H) gz = Math.max(0, GRID_H - fp0.h);
        }
      }
      const fp = footprint(tool.type, tool.rot);
      w = fp.w; h = fp.h;
      height = GHOST_HEIGHT[tool.type] || 6;
      const can = sim.canPlace(tool.type, gx, gz, tool.rot);
      valid = can.ok;
      reason = can.reason || '';
      cost = fmtMoney(def.cost);
      title = def.name;
      if (valid && sim.money < def.cost) {
        valid = false;
        reason = 'Недостаточно средств в казне';
      }
    } else if (tool.kind === 'road') {
      height = 0.7;
      const occupied = sim.buildingAt(gx, gz);
      valid = !sim.isRoad(gx, gz) && !occupied && sim.inBounds(gx, gz);
      if (sim.isRoad(gx, gz)) reason = 'Дорога уже проложена';
      else if (occupied) reason = 'Участок занят зданием';
      else if (sim.money < ROAD.cost) { valid = false; reason = 'Недостаточно средств'; }
      cost = `${fmtMoney(ROAD.cost)} / клетка`;
      title = 'Асфальтовая дорога';
    } else if (tool.kind === 'demolish') {
      height = 5;
      const b = sim.buildingAt(gx, gz);
      if (b) {
        w = b.w; h = b.h;
        height = GHOST_HEIGHT[b.type] || 6;
        valid = true;
        title = `Снос: ${BUILDINGS[b.type].name}`;
        cost = `возврат +${fmtMoney(BUILDINGS[b.type].cost * (b.status === 'construction' ? 0.5 : 0.22), true)}`;
      } else if (sim.isRoad(gx, gz)) {
        valid = true;
        title = 'Снос дороги';
        cost = `возврат +${fmtMoney(ROAD.cost * 0.2, true)}`;
      } else {
        reason = 'Здесь нечего сносить';
        title = 'Снос';
      }
    }

    const rot = tool.kind === 'building' ? 0 : 0;
    this.engine.hoverCell = { gx, gz };
    this.engine.showGhost(gx, gz, w, h, rot, valid, height);

    if (cx != null && cy != null) {
      const html = `<b>${esc(title)}</b><br><span>${esc(cost)}</span>`
        + (reason ? `<br><span class="bad">${esc(reason)}</span>` : '');
      this.ui?.showTooltip(html, cx, cy);
    }
  }

  onTap(gx, gz, bid, cx, cy) {
    const tool = this.currentBuild;
    if (tool) {
      if (tool.kind === 'road') {
        this.tryRoad(gx, gz);
      } else if (tool.kind === 'demolish') {
        this.tryDemolish(gx, gz);
      } else {
        this.tryBuild(gx, gz);
      }
      if (this.engine.hoverCell) this.updateGhost(gx, gz, null, null);
      return;
    }
    const sim = this.sim;
    if (bid) {
      const b = sim.getBuilding(bid);
      if (b) {
        sim.selectedBuilding = b.id;
        this.engine.selectBuilding(b);
        this.ui.updateSelection(sim);
        if (b.type === 'avtopark' && b.status === 'active' && b.hasRoad) {
          this.ui.openFleetCatalogue();
        }
        this.audio.play('select');
        return;
      }
    }
    this.clearSelection();
  }

  tryBuild(gx, gz) {
    const tool = this.currentBuild;
    if (!tool) return;
    const res = this.sim.placeBuilding(tool.type, gx, gz, tool.rot);
    if (!res.ok) {
      this.ui?.toast(res.reason || 'Нельзя построить здесь.', 'err');
      this.audio.play('error');
      return;
    }
    this.audio.play('place');
    this.engine.hideGhost();
    this.ui?.toast(`Строится: ${BUILDINGS[tool.type].name}.`, 'ok');
    this.ui?.update(this.sim);
  }

  tryRoad(gx, gz) {
    if (!this.sim.inBounds(gx, gz)) return;
    if (this.sim.isRoad(gx, gz) || this.sim.buildingAt(gx, gz)) return;
    if (!this.sim.placeRoad(gx, gz)) {
      this.audio.play('error');
      return;
    }
    this.audio.play('road');
  }

  tryDemolish(gx, gz) {
    const sim = this.sim;
    const b = sim.buildingAt(gx, gz);
    if (b) {
      const def = BUILDINGS[b.type];
      const refund = def.cost * (b.status === 'construction' ? 0.5 : 0.22);
      sim.demolishBuilding(b.id);
      this.audio.play('demolish');
      this.ui?.toast(`Снесено: ${def.name}. Возврат ${fmtMoney(refund)}.`, 'info');
      return;
    }
    if (sim.removeRoad(gx, gz)) {
      this.audio.play('demolish');
      this.ui?.toast(`Дорога разобрана. Возврат ${fmtMoney(ROAD.cost * 0.2)}.`, 'info');
      return;
    }
    this.audio.play('error');
    this.ui?.toast('Здесь нечего сносить.', 'err');
  }

  // ---------- selection ----------
  clearSelection() {
    if (this.sim) this.sim.selectedBuilding = null;
    this.engine.clearSelection();
    this.ui?.updateSelection(this.sim);
  }

  focusCell(gx, gz) {
    gx = Math.max(0, Math.min(GRID_W - 1, gx));
    gz = Math.max(0, Math.min(GRID_H - 1, gz));
    this.engine.focusOn(gx, gz);
  }

  focusSelected() {
    const b = this.sim.getBuilding(this.sim.selectedBuilding);
    if (!b) return;
    this.engine.focusOn(b.gx + b.w / 2 - 0.5, b.gz + b.h / 2 - 0.5);
  }

  demolishSelected() {
    const b = this.sim.getBuilding(this.sim.selectedBuilding);
    if (!b) return;
    const def = BUILDINGS[b.type];
    const refund = def.cost * (b.status === 'construction' ? 0.5 : 0.22);
    this.sim.demolishBuilding(b.id);
    this.clearSelection();
    this.audio.play('demolish');
    this.ui?.toast(`Снесено: ${def.name}. Возврат ${fmtMoney(refund)}.`, 'info');
  }

  // ---------- ui actions ----------
  toggleSound() {
    const on = this.audio.toggle();
    this.ui?.refreshSound(on);
    return on;
  }

  resolveEvent(index) {
    const message = this.sim.resolveEvent(index);
    if (message) this.ui?.toast(message, 'info');
    this.save();
  }

  setTaxRate(v) {
    this.sim.setTaxRate(v);
    this.ui?.update(this.sim);
  }

  buyVehicle(id) {
    const res = this.sim.buyVehicle(id);
    if (!res.ok) {
      this.ui?.toast(res.reason || 'Закупка невозможна.', 'err');
      this.audio.play('error');
    } else {
      this.audio.play('ok');
      this.engine.syncAgents(true);
      this.save();
    }
    this.ui?.renderBuildList();
    this.ui?.update(this.sim);
    return res;
  }

  recruitMigrants() {
    const res = this.sim.recruitMigrants();
    if (!res.ok) {
      this.ui?.toast(res.reason || 'Вербовка невозможна.', 'err');
      this.audio.play('error');
    } else {
      this.audio.play('ok');
      this.save();
    }
    this.ui?.renderBuildList();
    this.ui?.update(this.sim);
    return res;
  }

  newGame() {
    this.cancelBuild();
    this.endShown = false;
    this.dayTimer = 0;
    this.sim = new Simulation();
    this.sim.selectedBuilding = null;
    this.wireSim();
    this.engine.rebuildAll(this.sim);
    this.engine.setWeather(this.sim.weather);
    this.focusStartView();
    this.ui.hideModal();
    this.ui.lastMoney = null;
    this.ui.lastPop = null;
    this.ui.update(this.sim);
    this.setSpeed(1);
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
    this.save();
    this.ui.showOnboarding();
    this.ui.toast('Новое хозяйство принято. Март 1999 года.', 'ok');
  }

  continueAfterEnd() {
    this.endShown = true;
    this.sim.ended = false;
    this.dayTimer = 0;
    this.setSpeed(1);
    this.ui?.toast('Работа продолжается. Область наблюдает.', 'info');
  }

  bailout() {
    this.sim.money += 1200000;
    this.sim.debtDays = 0;
    this.sim.ended = false;
    this.sim.flags.bailoutUsed = true;
    this.endShown = false;
    this.setSpeed(1);
    this.ui?.toast('Стабилизационный кредит получен: +1 200 000 ₽.', 'ok');
    this.ui?.update(this.sim);
    this.save();
  }

  // ---------- thumbnails ----------
  generateThumbnails() {
    const map = {};
    const types = Object.keys(BUILDINGS);
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    } catch (e) {
      return map;
    }
    const W = 208, H = 136;
    renderer.setPixelRatio(1);
    renderer.setSize(W, H, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xe8eee8, 0x4f4a3d, 1.55));
    const sun = new THREE.DirectionalLight(0xffefd2, 2.6);
    sun.position.set(4, 7, 5);
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0x9db6c9, 0.7);
    fill.position.set(-5, 3, -4);
    scene.add(fill);
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);

    for (const type of types) {
      let group = null;
      try {
        group = buildModel(type);
        scene.add(group);
        const box = new THREE.Box3().setFromObject(group);
        if (box.isEmpty()) {
          scene.remove(group);
          continue;
        }
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        group.position.sub(center);
        const maxDim = Math.max(size.x, size.y, size.z, 1);
        const viewW = maxDim * 0.82;
        const viewH = maxDim * 0.64;
        camera.left = -viewW;
        camera.right = viewW;
        camera.top = viewH;
        camera.bottom = -viewH;
        camera.near = 0.1;
        camera.far = maxDim * 30;
        camera.position.set(maxDim * 1.55, maxDim * 1.15, maxDim * 1.55);
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();
        renderer.clear();
        renderer.render(scene, camera);
        map[type] = renderer.domElement.toDataURL('image/png');
      } catch (e) {
        console.warn('Миниатюра не построена:', type, e);
      } finally {
        if (group) {
          scene.remove(group);
          group.traverse?.(() => {});
        }
      }
    }

    renderer.dispose();
    try { renderer.forceContextLoss(); } catch (e) { /* ignore */ }
    return map;
  }
}

// Запуск
const game = new Game();
window.__zarechye = game;

// Горячие клавиши управления скоростью, когда фокус не в поле ввода.
window.addEventListener('keydown', (e) => {
  if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  if (e.code === 'Digit1') game.setSpeed(1);
  else if (e.code === 'Digit2') game.setSpeed(2);
  else if (e.code === 'Digit4') game.setSpeed(4);
  else if (e.code === 'Digit0') game.setSpeed(0);
});
