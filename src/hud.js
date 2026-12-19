import * as THREE from 'three';
import { MAP_SIZE, CAPS, WATER_LEVEL, heightAt, slopeAt, fbm } from './terrain.js';

const $ = (id) => document.getElementById(id);

export class Hud {
  constructor(game) {
    this.game = game;
    this.acc = 0;
    this.mapAcc = 0;
    this.markerPool = [];
    this.feed = [];

    this.el = {
      hud: $('hud'),
      allyTickets: $('allyTickets'), enemyTickets: $('enemyTickets'),
      allyBar: $('allyBar'), enemyBar: $('enemyBar'),
      caps: $('caps'),
      killfeed: $('killfeed'),
      targets: $('targets'),
      crosshair: $('crosshair'),
      rangeText: $('rangeText'),
      leadDot: $('leadDot'),
      hitmarker: $('hitmarker'),
      damageFlash: $('damageFlash'),
      damageDir: $('damageDir'),
      vehName: $('vehName'),
      hpBar: $('hpBar'), hpGhost: $('hpGhost'), hpText: $('hpText'),
      speedVal: $('speedVal'), altVal: $('altVal'),
      ammoVal: $('ammoVal'), ammoUnit: $('ammoUnit'), reloadVal: $('reloadVal'),
      reloadBar: $('reloadBar'), hintLine: $('hintLine'),
      throttleBar: $('throttleBar'), throttleVal: $('throttleVal'),
      speedlines: $('speedlines'),
      minimap: $('minimap'), mapCoords: $('mapCoords'),
      bigMap: $('bigMap'), bigMapCanvas: $('bigMapCanvas'),
      scoreboard: $('scoreboard'),
      sbAllyKills: $('sbAllyKills'), sbAllyDeaths: $('sbAllyDeaths'), sbAllyCaps: $('sbAllyCaps'),
      sbEnemyKills: $('sbEnemyKills'), sbEnemyDeaths: $('sbEnemyDeaths'), sbEnemyCaps: $('sbEnemyCaps'),
      respawn: $('respawn'), deathInfo: $('deathInfo'), respawnTimer: $('respawnTimer'),
      pause: $('pause'), endScreen: $('endScreen'),
      endKicker: $('endKicker'), endTitle: $('endTitle'), endText: $('endText'),
      endKills: $('endKills'), endDeaths: $('endDeaths'), endCaps: $('endCaps'), endScore: $('endScore'),
      mobile: $('mobileControls'),
      menu: $('menu'),
    };

    for (let i = 0; i < 12; i++) {
      const d = document.createElement('div');
      d.className = 'target';
      d.innerHTML = '<i></i><i></i><i></i><i></i><div class="tdist"></div><div class="tlabel2"></div>';
      d.style.display = 'none';
      this.el.targets.appendChild(d);
      this.markerPool.push(d);
    }

    this.miniBase = document.createElement('canvas');
    this.miniBase.width = this.miniBase.height = 320;
    this.buildMiniBase();
    this.miniCtx = this.el.minimap.getContext('2d');
    this.bigCtx = this.el.bigMapCanvas.getContext('2d');
    this.miniSize = 220;
    this._v = new THREE.Vector3();
    this._camDir = new THREE.Vector3();
    this._right = new THREE.Vector3();
    this._up = new THREE.Vector3();
  }

  buildMiniBase() {
    const cv = this.miniBase;
    const ctx = cv.getContext('2d');
    const size = cv.width;
    const img = ctx.createImageData(size, size);
    const d = img.data;
    for (let py = 0; py < size; py++) {
      for (let px = 0; px < size; px++) {
        const x = (px / size - 0.5) * MAP_SIZE;
        const z = (py / size - 0.5) * MAP_SIZE;
        const h = heightAt(x, z);
        let r, g, b;
        if (h < WATER_LEVEL) {
          const t = Math.min(1, (WATER_LEVEL - h) / 18);
          r = 32 - t * 8; g = 74 - t * 16; b = 88 - t * 10;
        } else if (h > 285) {
          const t = Math.min(1, (h - 285) / 110);
          r = 168 + t * 46; g = 168 + t * 48; b = 162 + t * 52;
        } else if (h > 150) {
          const t = (h - 150) / 135;
          r = 92 + t * 40; g = 88 + t * 42; b = 76 + t * 48;
        } else {
          const n = fbm(x * 0.01 + 3, z * 0.01 - 1, 2);
          const slope = slopeAt(x, z, 14);
          const base = 0.5 + n * 0.4;
          r = 58 * base + 22; g = 70 * base + 26; b = 40 * base + 16;
          if (slope > 0.28) { const s = Math.min(1, (slope - 0.28) * 3); r += s * 32; g += s * 28; b += s * 22; }
          if (Math.hypot(x, z) < 620 && Math.abs(z) < 460) { r = 70; g = 72; b = 64; }
        }
        const i = (py * size + px) * 4;
        d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    // runway
    ctx.save();
    ctx.translate(size / 2, size / 2);
    const sx = size / MAP_SIZE;
    ctx.fillStyle = '#8f938c';
    ctx.fillRect(-520 * sx, -36 * sx, 1040 * sx, 72 * sx);
    ctx.fillStyle = '#a9aca4';
    ctx.fillRect(-510 * sx, -3 * sx, 1020 * sx, 6 * sx);
    ctx.restore();
  }

  reset() {
    this.el.killfeed.innerHTML = '';
    this.feed = [];
    for (const m of this.markerPool) m.style.display = 'none';
    this.el.damageFlash.style.opacity = '0';
    this.el.damageDir.style.opacity = '0';
    this.el.bigMap.classList.add('hidden');
    this.el.scoreboard.classList.add('hidden');
    this.el.respawn.classList.add('hidden');
    this.el.pause.classList.add('hidden');
    this.el.endScreen.classList.add('hidden');
    this.el.leadDot.style.display = 'none';
  }

  addKill(killer, victim, allyKill) {
    const div = document.createElement('div');
    div.className = 'kf ' + (allyKill ? 'ally-kill' : 'enemy-kill');
    div.innerHTML = `<span class="kf-killer">${killer}</span><span class="kf-ico">✕</span><span class="kf-victim">${victim}</span>`;
    this.el.killfeed.appendChild(div);
    this.feed.push({ el: div, t: 7 });
    while (this.feed.length > 5) {
      const old = this.feed.shift();
      old.el.remove();
    }
  }

  addEvent(text, ally) {
    const div = document.createElement('div');
    div.className = 'kf ' + (ally ? 'ally-kill' : 'enemy-kill');
    div.innerHTML = `<span class="kf-ico">◆</span><span class="kf-killer">${text}</span>`;
    this.el.killfeed.appendChild(div);
    this.feed.push({ el: div, t: 7 });
    while (this.feed.length > 5) {
      const old = this.feed.shift();
      old.el.remove();
    }
  }

  hitmarker() {
    const el = this.el.hitmarker;
    el.classList.remove('show');
    void el.offsetWidth;
    el.classList.add('show');
  }

  damage(angle) {
    this.el.damageFlash.style.opacity = '0.85';
    this.el.damageDir.style.transform = `rotate(${angle}rad)`;
    this.el.damageDir.style.opacity = '1';
    clearTimeout(this._dmgT);
    this._dmgT = setTimeout(() => {
      this.el.damageFlash.style.opacity = '0';
      this.el.damageDir.style.opacity = '0';
    }, 420);
  }

  showDeath(info) {
    this.el.deathInfo.textContent = info;
    this.el.respawn.classList.remove('hidden');
    this.el.leadDot.style.display = 'none';
  }

  hideDeath() {
    this.el.respawn.classList.add('hidden');
  }

  showEnd(win, stats) {
    const box = this.el.endScreen.querySelector('.end-box');
    box.classList.toggle('lose', !win);
    this.el.endKicker.textContent = win ? 'ОПЕРАЦИЯ ЗАВЕРШЕНА' : 'ПЛАЦДАРМ ПОТЕРЯН';
    this.el.endTitle.textContent = win ? 'ПОБЕДА' : 'ПОРАЖЕНИЕ';
    this.el.endText.textContent = win
      ? 'Противник исчерпал резервы. Плацдарм удержан.'
      : 'Билеты команды исчерпаны. Отход на исходные позиции.';
    this.el.endKills.textContent = stats.kills;
    this.el.endDeaths.textContent = stats.deaths;
    this.el.endCaps.textContent = stats.caps;
    this.el.endScore.textContent = stats.score;
    this.el.endScreen.classList.remove('hidden');
    this.el.leadDot.style.display = 'none';
  }

  update(dt) {
    const g = this.game;
    const p = g.player;
    this.acc += dt;
    this.mapAcc += dt;

    // markers and crosshair every frame
    if (p && p.alive) {
      this.updateMarkers();
      this.updateCrosshair(p);
    } else {
      for (const m of this.markerPool) m.style.display = 'none';
    }

    // feed timers
    for (let i = this.feed.length - 1; i >= 0; i--) {
      const f = this.feed[i];
      f.t -= dt;
      if (f.t <= 0) { f.el.remove(); this.feed.splice(i, 1); }
      else if (f.t < 1) f.el.style.opacity = String(f.t);
    }

    if (this.acc < 0.07) return;
    this.acc = 0;
    this.updateTop();
    this.updateVehicle();
    this.updateTargetChip();

    if (this.mapAcc > 0.09) {
      this.mapAcc = 0;
      this.drawMap(this.miniCtx, this.el.minimap.width, false);
      if (!this.el.bigMap.classList.contains('hidden')) {
        this.drawMap(this.bigCtx, this.el.bigMapCanvas.width, true);
      }
    }
  }

  updateTop() {
    const g = this.game;
    this.el.allyTickets.textContent = Math.max(0, Math.ceil(g.tickets.ally));
    this.el.enemyTickets.textContent = Math.max(0, Math.ceil(g.tickets.enemy));
    this.el.allyBar.style.width = `${Math.max(0, g.tickets.ally / 6)}%`;
    this.el.enemyBar.style.width = `${Math.max(0, g.tickets.enemy / 6)}%`;
    this.el.sbAllyKills.textContent = g.stats.allyKills;
    this.el.sbAllyDeaths.textContent = g.stats.allyDeaths;
    this.el.sbAllyCaps.textContent = ['A', 'B', 'C'].filter((id) => g.caps[id].owner === 'ally').length;
    this.el.sbEnemyKills.textContent = g.stats.enemyKills;
    this.el.sbEnemyDeaths.textContent = g.stats.enemyDeaths;
    this.el.sbEnemyCaps.textContent = ['A', 'B', 'C'].filter((id) => g.caps[id].owner === 'enemy').length;

    for (const id of ['A', 'B', 'C']) {
      const cap = g.caps[id];
      const chip = this.el.caps.querySelector(`[data-cap="${id}"]`);
      if (!cap || !chip) continue;
      chip.classList.toggle('ally', cap.owner === 'ally');
      chip.classList.toggle('enemy', cap.owner === 'enemy');
      chip.classList.toggle('contested', cap.contested);
      const span = chip.querySelector('span');
      if (cap.contested) span.textContent = 'БОЙ';
      else if (cap.owner === 'ally') span.textContent = 'НАШ';
      else if (cap.owner === 'enemy') span.textContent = 'ВРАГ';
      else if (Math.abs(cap.capture) > 0.02) {
        span.textContent = `ЗАХВАТ ${Math.round(Math.abs(cap.capture) * 100)}%`;
      } else span.textContent = 'НЕЙТРАЛЬНА';
    }
  }

  updateVehicle() {
    const g = this.game;
    const p = g.player;
    if (!p) return;
    const def = g.defOf(p);
    this.el.vehName.textContent = def.name;
    const hp = Math.max(0, p.hp);
    this.el.hpBar.style.width = `${(hp / p.maxHp) * 100}%`;
    this.el.hpGhost.style.width = `${(hp / p.maxHp) * 100}%`;
    this.el.hpText.textContent = Math.ceil(hp);
    this.el.hpBar.style.background = hp / p.maxHp < 0.3
      ? 'linear-gradient(90deg,#c94a3a,#e07a4a)'
      : 'linear-gradient(90deg,#59c46b,#a4d867)';

    const kmh = Math.abs(p.speed) * 3.6;
    this.el.speedVal.textContent = Math.round(kmh);
    const agl = p.isAir ? Math.max(0, p.pos.y - heightAt(p.pos.x, p.pos.z)) : 0;
    this.el.altVal.textContent = Math.round(agl);
    this.el.ammoVal.textContent = Math.max(0, Math.floor(p.ammo));
    this.el.ammoUnit.textContent = def.ammoUnit;
    const reloadLeft = p.kind === 'tank' ? Math.max(0, p.reload) : 0;
    this.el.reloadVal.textContent = p.kind === 'tank' ? reloadLeft.toFixed(1) : '—';
    this.el.reloadBar.style.width = p.kind === 'tank'
      ? `${(1 - reloadLeft / def.reload) * 100}%`
      : `${Math.max(0, 1 - p.fireTimer * def.gunRate) * 100}%`;

    let throttle = 0;
    if (p.kind === 'jet') throttle = p.throttle * 100;
    else if (p.kind === 'heli') throttle = Math.min(100, Math.abs(p.speed) / 50 * 100);
    else throttle = Math.min(100, Math.abs(p.speed) / def.speed * 100);
    this.el.throttleBar.style.width = `${throttle}%`;
    this.el.throttleVal.textContent = `${Math.round(throttle)}%`;
    this.el.hintLine.textContent = def.hint;
    this.el.speedlines.style.opacity = p.isAir && p.speed > 150 ? '0.8' : '0';
    this.el.mapCoords.textContent = `${Math.round(p.pos.x)} : ${Math.round(p.pos.z)}`;
    this.el.respawnTimer.textContent = Math.ceil(g.respawnTimer || 0);
  }

  updateTargetChip() {
    // nearest target info shown through markers only; keep method for future use
  }

  updateMarkers() {
    const g = this.game;
    const p = g.player;
    const cam = g.camera;
    const w = window.innerWidth;
    const h = window.innerHeight;
    cam.getWorldDirection(this._camDir);
    const list = [];
    for (const u of g.units) {
      if (!u.alive) continue;
      if (u.team === p.team && u.isPlayer) continue;
      const dx = u.pos.x - cam.position.x;
      const dy = u.pos.y - cam.position.y;
      const dz = u.pos.z - cam.position.z;
      const dist = Math.hypot(u.pos.x - p.pos.x, u.pos.y - p.pos.y, u.pos.z - p.pos.z);
      const maxDist = u.team === p.team ? 1900 : 2900;
      if (dist > maxDist) continue;
      if (dx * this._camDir.x + dy * this._camDir.y + dz * this._camDir.z < 0) continue;
      const v = this._v.copy(u.pos);
      v.y += u.isAir ? 0 : 2;
      v.project(cam);
      if (v.z > 1 || v.z < -1) continue;
      const x = (v.x * 0.5 + 0.5) * w;
      const y = (-v.y * 0.5 + 0.5) * h;
      if (x < 28 || x > w - 28 || y < 28 || y > h - 28) continue;
      list.push({ u, x, y, dist });
    }
    list.sort((a, b) => a.dist - b.dist);
    const max = this.markerPool.length;
    for (let i = 0; i < max; i++) {
      const el = this.markerPool[i];
      const item = list[i];
      if (!item) { el.style.display = 'none'; continue; }
      const { u, x, y, dist } = item;
      el.style.display = 'block';
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.classList.toggle('ally', u.team === p.team);
      el.classList.toggle('far', dist > 1700);
      el.style.width = u.isAir ? '56px' : '46px';
      el.style.height = u.isAir ? '56px' : '46px';
      const distEl = el.children[4];
      const nameEl = el.children[5];
      distEl.textContent = `${Math.round(dist)} м`;
      const nm = g.nameOf(u);
      nameEl.textContent = u.isAir ? '✈ ' + nm.split(' ')[0] : nm.split(' ')[0];
    }
  }

  updateCrosshair(p) {
    const g = this.game;
    const el = this.el.crosshair;
    el.classList.toggle('zoomed', g.zoom);
    const scr = g.crosshairScreen;
    if (scr && scr.visible) {
      el.style.left = `${scr.x}px`;
      el.style.top = `${scr.y}px`;
      el.style.opacity = '1';
    } else {
      el.style.opacity = '0';
    }
    this.el.rangeText.textContent = g.rangeMeters > 0 ? `${Math.round(g.rangeMeters)} м` : '—';

    const lead = g.leadScreen;
    if (lead && lead.visible) {
      this.el.leadDot.style.display = 'block';
      this.el.leadDot.style.left = `${lead.x}px`;
      this.el.leadDot.style.top = `${lead.y}px`;
    } else {
      this.el.leadDot.style.display = 'none';
    }
  }

  drawMap(ctx, size, big) {
    const g = this.game;
    const p = g.player;
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(this.miniBase, 0, 0, size, size);
    const s = size / MAP_SIZE;
    const cx = size / 2;
    const cy = size / 2;
    const toMap = (x, z) => [cx + x * s, cy + z * s];

    // grid
    ctx.strokeStyle = 'rgba(255,255,255,0.07)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 6; i++) {
      const v = (i / 6) * size;
      ctx.beginPath(); ctx.moveTo(v, 0); ctx.lineTo(v, size); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, v); ctx.lineTo(size, v); ctx.stroke();
    }

    // caps
    for (const c of CAPS) {
      const [x, y] = toMap(c.x, c.z);
      const cap = g.caps[c.id];
      const color = cap.owner === 'ally' ? '#64d2ff' : cap.owner === 'enemy' ? '#ff4d4d' : '#e8d9a8';
      ctx.strokeStyle = color;
      ctx.fillStyle = color + '33';
      ctx.lineWidth = big ? 2 : 1.5;
      ctx.beginPath();
      ctx.arc(x, y, Math.max(5, 78 * s), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.font = `900 ${big ? 18 : 9}px Arial Narrow, Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(c.id, x, y);
      if (big) {
        ctx.font = '700 9px Arial Narrow, Arial';
        ctx.fillStyle = '#c8d5d8';
        ctx.fillText(c.name, x, y + 18);
      }
    }

    // base
    {
      const [x, y] = toMap(0, 0);
      ctx.strokeStyle = 'rgba(140,220,255,0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x, y, Math.max(4, 340 * s), 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(160,225,255,0.75)';
      ctx.font = `700 ${big ? 12 : 7}px Arial Narrow`;
      ctx.textAlign = 'center';
      ctx.fillText('БАЗА', x, y - Math.max(8, 350 * s));
    }

    // units
    for (const u of g.units) {
      if (!u.alive || u.isPlayer) continue;
      const [x, y] = toMap(u.pos.x, u.pos.z);
      const ally = u.team === 'ally';
      ctx.fillStyle = ally ? '#64d2ff' : '#ff5548';
      if (u.isAir) {
        ctx.beginPath();
        ctx.moveTo(x, y - (big ? 6 : 3.5));
        ctx.lineTo(x + (big ? 5 : 3), y + (big ? 4 : 2.5));
        ctx.lineTo(x - (big ? 5 : 3), y + (big ? 4 : 2.5));
        ctx.closePath();
        ctx.fill();
      } else {
        const r = big ? 3.5 : 2.2;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
    }

    // player
    if (p) {
      const [x, y] = toMap(p.pos.x, p.pos.z);
      // view cone
      const yaw = p.isAir ? p.yaw : g.look.yaw;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-yaw);
      ctx.fillStyle = 'rgba(255,180,90,0.13)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, big ? 70 : 34, -Math.PI / 2 - 0.5, -Math.PI / 2 + 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffb45c';
      ctx.beginPath();
      const sz = big ? 9 : 5.5;
      ctx.moveTo(0, -sz);
      ctx.lineTo(sz * 0.72, sz * 0.7);
      ctx.lineTo(0, sz * 0.35);
      ctx.lineTo(-sz * 0.72, sz * 0.7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = 'rgba(255,180,90,0.5)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x, y, big ? 12 : 7, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (big) {
      ctx.fillStyle = 'rgba(8,12,14,0.8)';
      ctx.fillRect(0, size - 26, size, 26);
      ctx.fillStyle = '#9fb0b3';
      ctx.font = '700 9px Arial Narrow';
      ctx.textAlign = 'left';
      ctx.fillText('■ СОЮЗ', 12, size - 10);
      ctx.fillStyle = '#ff6a5a';
      ctx.fillText('■ ПРОТИВНИК', 82, size - 10);
      ctx.fillStyle = '#ffb45c';
      ctx.fillText('▲ ВЫ', 180, size - 10);
      ctx.fillStyle = '#7e9093';
      ctx.textAlign = 'right';
      ctx.fillText('ГРОЗОВОЙ ХРЕБЕТ · 6 × 6 КМ', size - 12, size - 10);
    }
  }
}
