import { WORLD, CAPTURE_POINTS, clamp, formatTime } from './util.js';

const $ = id => document.getElementById(id);
const OWNER_COLOR = { blue: '#4b9fe8', red: '#e8614f', neutral: '#9aa6a6' };

export class HUD {
  constructor(game) {
    this.game = game;
    this.el = {};
    for (const id of ['blue-tickets', 'red-tickets', 'blue-flags', 'red-flags', 'blue-fill', 'red-fill', 'match-timer', 'match-mode',
      'capture-hud', 'cap-name', 'cap-fill', 'cap-status', 'cap-blue', 'cap-red', 'killfeed', 'objective-text', 'objective-sub',
      'radio-feed', 'hp-fill', 'hp-val', 'stam-fill', 'weapon-block', 'w-name', 'w-mag', 'w-reserve', 'w-mode', 'vehicle-block',
      'v-name', 'v-speed', 'v-hp', 'v-alt', 'v-alt-wrap', 'v-hint', 'interact', 'interact-text', 'notify', 'capture-toast',
      'toast-title', 'toast-sub', 'spectate', 'replay-banner', 'replay-time', 'perf-fps', 'perf-ms', 'perf-dev', 'crosshair',
      'vehicle-reticle', 'hud-team', 'hud-name', 'hud-role', 'squad-size', 'role-tag', 'mini-grid', 'minimap', 'tac-map',
      'tac-objectives', 'tac-blue', 'tac-red', 'tac-vehicle-count', 'tac-selected', 'perf', 'lock-target', 'lock-name',
      'igla-hud', 'igla-ammo', 'igla-state', 'v-cm']) this.el[id] = $(id);
    this.mini = this.el.minimap.getContext('2d');
    this.tac = this.el['tac-map'].getContext('2d');
    this.tacZoom = 1;
    this.hudT = 0; this.miniT = 0; this.tacT = 0;
    this.kills = [];
    this.radios = [];
    this.toastT = 0; this.notifyT = 0; this.hitT = 0;
    this.objectiveRows = '';
  }

  setPerf(fps, ms, label) {
    this.el['perf-fps'].textContent = fps;
    this.el['perf-fps'].style.color = fps >= 50 ? '#65c88a' : fps >= 30 ? '#e9b95a' : '#e8614f';
    this.el['perf-ms'].textContent = ms;
    this.el['perf-dev'].textContent = label || 'AUTO';
  }

  kill(attacker, attackerTeam, victim, victimTeam, weapon, playerInvolved) {
    const a = `<b class="${attackerTeam}">${attacker}</b>`;
    const v = `<b class="${victimTeam}">${victim}</b>`;
    const html = `<div class="kf" ${playerInvolved ? 'style="border-left-color:#e9b95a"' : ''}>${a} <span style="color:#5d7078">▸ ${weapon}</span> ${v}</div>`;
    this.kills.unshift({ html, t: this.game.time });
    if (this.kills.length > 6) this.kills.pop();
    this.el.killfeed.innerHTML = this.kills.map(k => k.html).join('');
  }

  radio(text) {
    this.radios.unshift({ text, t: this.game.time });
    if (this.radios.length > 4) this.radios.pop();
    this.el['radio-feed'].innerHTML = this.radios.map(r => `<div class="radio-msg">${r.text}</div>`).join('');
  }

  notify(text, dur = 2.2) {
    this.el.notify.textContent = text;
    this.el.notify.classList.add('show');
    this.notifyT = dur;
  }

  toast(name, team) {
    this.el['toast-title'].textContent = `${name} ${team === 'neutral' ? 'NEUTRALIZED' : 'CAPTURED'}`;
    this.el['toast-sub'].textContent = team === 'neutral' ? 'CAPTURE POINT CONTESTED' : (team === 'blue' ? 'BLUE FEDERATION' : 'RED COALITION');
    this.el['toast-sub'].style.color = OWNER_COLOR[team] || '#e9b95a';
    this.el['capture-toast'].classList.remove('hidden');
    this.toastT = 3;
  }

  hit(kill = false) {
    const hm = $('hitmarker');
    if (!hm) return;
    hm.classList.add(kill ? 'kill' : 'hit');
    const ch = $('crosshair-hit');
    if (ch) { ch.style.opacity = '1'; setTimeout(() => ch.style.opacity = '0', 90); }
    setTimeout(() => hm.classList.remove('hit', 'kill'), 130);
  }

  update(dt) {
    const g = this.game, p = g.player, m = g.match;
    this.hudT -= dt; this.miniT -= dt; this.tacT -= dt;
    if (this.toastT > 0) { this.toastT -= dt; if (this.toastT <= 0) this.el['capture-toast'].classList.add('hidden'); }
    if (this.notifyT > 0) { this.notifyT -= dt; if (this.notifyT <= 0) this.el.notify.classList.remove('show'); }
    if (this.hudT > 0) { this.drawMinimap(dt); return; }
    this.hudT = .1;

    if (m) {
      this.el['blue-tickets'].textContent = Math.max(0, Math.ceil(m.blueTickets));
      this.el['red-tickets'].textContent = Math.max(0, Math.ceil(m.redTickets));
      const blueFlags = g.capturePoints.filter(c => g.captureState[c.id].owner === 'blue').length;
      const redFlags = g.capturePoints.filter(c => g.captureState[c.id].owner === 'red').length;
      this.el['blue-flags'].textContent = blueFlags;
      this.el['red-flags'].textContent = redFlags;
      this.el['blue-fill'].style.width = clamp(m.blueTickets / m.startTickets * 100, 0, 100) + '%';
      this.el['red-fill'].style.width = clamp(m.redTickets / m.startTickets * 100, 0, 100) + '%';
      this.el['match-timer'].textContent = formatTime(g.matchTime);
      this.el['match-mode'].textContent = m.mode === 'sandbox' ? 'SANDBOX' : m.mode === 'testing' ? 'TEST RANGE' : 'CONQUEST';
    }

    if (p) {
      const crit = p.health < 35;
      this.el['hp-fill'].style.width = clamp(p.health, 0, 100) + '%';
      this.el['hp-fill'].parentElement.classList.toggle('low', crit);
      this.el['hp-val'].textContent = Math.max(0, Math.ceil(p.health));
      this.el['stam-fill'].style.width = clamp(p.stamina, 0, 100) + '%';
      this.el['hud-team'].className = 'dot-mini ' + (p.team === 'red' ? 'red' : '');
      this.el['hud-name'].textContent = p.name;
      this.el['hud-role'].textContent = (p.role || 'rifleman').toUpperCase();
      this.el['squad-size'].textContent = 'SQUAD ' + (p.squadSize || 1);
      this.el['role-tag'].textContent = (p.role || 'rifleman').toUpperCase();
      const roleName = (v => v.charAt(0).toUpperCase() + v.slice(1))(p.role || 'rifleman');
      this.el['hud-role'].textContent = roleName;
      this.el['role-tag'].textContent = roleName;

      const inVeh = p.inVehicle;
      this.el['weapon-block'].classList.toggle('hidden', !!inVeh);
      this.el['vehicle-block'].classList.toggle('hidden', !inVeh);
      this.el.crosshair.style.opacity = inVeh ? '0' : '1';
      this.el['vehicle-reticle'].classList.toggle('hidden', !inVeh || p.inVehicle.type === 'jet' || p.inVehicle.type === 'heli' || p.inVehicle.type === 'boat');
      if (!inVeh) {
        this.el['w-name'].textContent = p.weaponName || 'AR-14 CARBINE';
        this.el['w-mag'].textContent = p.ammo ?? 0;
        this.el['w-reserve'].textContent = p.reserve ?? 0;
        this.el['w-mode'].textContent = p.reloading ? 'RELOADING' : (p.aiming ? 'SEMI · ADS' : 'AUTO');
        this.el['weapon-block'].classList.toggle('reloading', !!p.reloading);
        this.el.crosshair.classList.toggle('ads', !!p.aiming);
      } else {
        const v = inVeh;
        this.el['v-name'].textContent = v.name;
        this.el['v-speed'].textContent = Math.round(Math.abs(v.speed) * 3.6);
        this.el['v-hp'].textContent = Math.max(0, Math.ceil(v.hp / v.maxHp * 100));
        const alt = Math.max(0, Math.round(v.pos.y));
        this.el['v-alt'].textContent = alt;
        this.el['v-alt-wrap'].style.display = (v.type === 'jet' || v.type === 'heli') ? 'flex' : 'none';
        this.el['v-hint'].textContent = g.touchEnabled
          ? (v.type === 'jet' ? 'STICK PITCH/ROLL · THR UP/DOWN · GEAR' : v.type === 'heli' ? 'THR UP/DOWN · STICK STEER · CAM' : v.type === 'boat' ? 'STICK THROTTLE · FIRE BUTTON' : 'STICK THROTTLE · FIRE BUTTON · CAM')
          : (v.type === 'jet' ? 'W/S PITCH · A/D ROLL · SHIFT THROTTLE · L GEAR' : v.type === 'heli' ? (v.def?.missiles ? 'SPACE/CTRL COLLECTIVE · LMB CANNON · RMB ROCKETS · MMB ATGM' : 'SPACE/CTRL COLLECTIVE · W/S FORWARD · A/D TURN') : v.type === 'boat' ? 'W/S THROTTLE · A/D STEER · LMB FIRE' : 'W/S THROTTLE · A/D STEER · MOUSE AIM · LMB FIRE');
        const cm = v.type === 'jet' || v.type === 'heli';
        this.el['v-cm'].classList.toggle('hidden', !cm);
        if (cm) {
          const recharging = v.flareCd > 0;
          this.el['v-cm'].textContent = recharging ? `FLARES RECHARGING ${v.flareCd.toFixed(1)}s` : `FLARES ×${v.flares} · X`;
          this.el['v-cm'].classList.toggle('empty', v.flares <= 0);
        }
      }
      // Igla launcher readout + target lock cue (on foot only).
      const pc = g.playerCtrl;
      this.el['igla-hud'].classList.toggle('hidden', !!inVeh);
      if (!inVeh && pc) {
        this.el['igla-ammo'].textContent = '×' + pc.iglaAmmo;
        const locked = !!g.lockTarget;
        this.el['igla-state'].textContent = pc.iglaAmmo <= 0 ? 'EMPTY' : pc.iglaCd > 0 ? 'RELOADING' : locked ? 'LOCK' : 'NO LOCK';
        this.el['igla-hud'].classList.toggle('locked', locked);
        this.el['igla-hud'].classList.toggle('empty', pc.iglaAmmo <= 0);
      }
      const showLock = !inVeh && !!g.lockTarget;
      this.el['lock-target'].classList.toggle('hidden', !showLock);
      if (showLock) {
        const tl = g.lockTarget;
        this.el['lock-name'].textContent = (tl.name || 'AIRCRAFT') + ' · ' + Math.round(g.camera.position.distanceTo(tl.pos)) + 'm';
      }
      this.el.spectate.classList.toggle('hidden', !p.dead && !g.spectating);
      if (g.replay) {
        this.el['replay-banner'].classList.remove('hidden');
        this.el['replay-time'].textContent = g.replay.t.toFixed(1) + 's';
        this.el['replay-banner'].querySelector('span:last-child').textContent = 'CRASH REPLAY · ' + (Math.max(0, 5 - g.replay.t)).toFixed(1) + 's';
      } else this.el['replay-banner'].classList.add('hidden');

      // interaction prompt
      const interactKey = this.el.interact.querySelector('kbd');
      if (interactKey) {
        const want = g.touchEnabled ? 'USE' : 'E';
        if (interactKey.textContent !== want) interactKey.textContent = want;
      }
      if (g.interactVehicle && !inVeh) {
        this.el.interact.classList.remove('hidden');
        this.el['interact-text'].textContent = `ENTER ${g.interactVehicle.name}`;
      } else if (inVeh) {
        this.el.interact.classList.remove('hidden');
        this.el['interact-text'].textContent = 'EXIT VEHICLE';
      } else this.el.interact.classList.add('hidden');

      // objective
      const obj = g.currentObjective();
      if (obj) {
        this.el['objective-text'].textContent = obj.title;
        this.el['objective-sub'].textContent = obj.sub;
      }
    }

    // capture hud
    const zone = g.zoneNearPlayer();
    if (zone) {
      this.el['capture-hud'].classList.remove('hidden');
      this.el['cap-name'].textContent = zone.name;
      const last = g.captureState[zone.id];
      const counts = g.zoneCounts[zone.id] || { blue: 0, red: 0 };
      let pct = last.progress, color = OWNER_COLOR[last.captureTeam || last.owner];
      if (last.contested) color = '#e9b95a';
      this.el['cap-fill'].style.width = clamp(pct, 0, 100) + '%';
      this.el['cap-fill'].style.background = `linear-gradient(90deg,rgba(255,255,255,.15),${color})`;
      this.el['cap-status'].textContent = last.contested ? 'CONTESTED' : last.owner === 'neutral' ? 'NEUTRAL' : `${last.owner.toUpperCase()} HELD`;
      this.el['cap-blue'].textContent = `${counts.blue} BLUE`;
      this.el['cap-red'].textContent = `${counts.red} RED`;
    } else this.el['capture-hud'].classList.add('hidden');

    this.drawMinimap(dt);
    if (g.mapOpen) this.drawTactical();
  }

  drawMinimap() {
    if (this.miniT > 0) return;
    this.miniT = .12;
    const g = this.game;
    if (!g.player || !g.world.mapCanvas) return;
    const c = this.mini, W = 240, R = W / 2;
    const meters = 720;
    const map = g.world.mapCanvas;
    const scaleMap = map.width / WORLD;
    const src = meters * scaleMap;
    const pp = g.player;
    const px = ((pp.inVehicle ? pp.inVehicle.pos.x : pp.pos.x) + WORLD / 2) / WORLD * map.width;
    const py = ((pp.inVehicle ? pp.inVehicle.pos.z : pp.pos.z) + WORLD / 2) / WORLD * map.height;
    c.clearRect(0, 0, W, W);
    c.save();
    c.beginPath(); c.arc(R, R, R - 2, 0, 7); c.clip();
    c.fillStyle = '#061014'; c.fillRect(0, 0, W, W);
    c.drawImage(map, px - src / 2, py - src / 2, src, src, 0, 0, W, W);
    const meterToPx = W / meters;
    const toPx = (x, z) => [R + (x - (pp.inVehicle ? pp.inVehicle.pos.x : pp.pos.x)) * meterToPx, R + (z - (pp.inVehicle ? pp.inVehicle.pos.z : pp.pos.z)) * meterToPx];
    // capture zones
    for (const cp of g.capturePoints) {
      const [x, y] = toPx(cp.x, cp.z);
      if (x < -40 || x > W + 40 || y < -40 || y > W + 40) continue;
      const col = OWNER_COLOR[g.captureState[cp.id].owner];
      c.beginPath(); c.arc(x, y, cp.r * meterToPx, 0, 7);
      c.fillStyle = col + '26'; c.fill();
      c.strokeStyle = col; c.lineWidth = 1.5; c.stroke();
      c.beginPath(); c.arc(x, y, 4, 0, 7); c.fillStyle = col; c.fill();
      c.font = 'bold 8px "Courier New"'; c.fillStyle = '#eaf2f4'; c.textAlign = 'center';
      c.fillText(cp.id, x, y - cp.r * meterToPx - 3);
    }
    // vehicles
    for (const v of g.vehicles) {
      if (v.destroyed) continue;
      if (v.team !== g.player.team && Math.hypot(v.pos.x - (pp.inVehicle ? pp.inVehicle.pos.x : pp.pos.x), v.pos.z - (pp.inVehicle ? pp.inVehicle.pos.z : pp.pos.z)) > 420) continue;
      const [x, y] = toPx(v.pos.x, v.pos.z);
      if (x < 0 || x > W || y < 0 || y > W) continue;
      c.save(); c.translate(x, y); c.rotate(-v.yaw);
      c.fillStyle = v.team === 'blue' ? '#6fc0ff' : '#ff7a63';
      c.fillRect(-2.5, -2.5, 5, 5); c.restore();
    }
    // soldiers
    for (const s of g.soldiers) {
      if (s.dead || s.hidden) continue;
      if (s.team !== g.player.team) {
        if (Math.hypot(s.pos.x - pp.pos.x, s.pos.z - pp.pos.z) > 150) continue;
      }
      const [x, y] = toPx(s.pos.x, s.pos.z);
      if (x < 0 || x > W || y < 0 || y > W) continue;
      c.beginPath(); c.arc(x, y, s.isPlayer ? 3.5 : 1.6, 0, 7);
      c.fillStyle = s.team === 'blue' ? '#9fd8ff' : '#ff9a86'; c.fill();
    }
    // player arrow at world pos (if in vehicle, draw at vehicle)
    const [pxs, pys] = toPx(pp.inVehicle ? pp.inVehicle.pos.x : pp.pos.x, pp.inVehicle ? pp.inVehicle.pos.z : pp.pos.z);
    c.save(); c.translate(pxs, pys); c.rotate(-(pp.inVehicle ? pp.inVehicle.yaw : pp.yaw));
    c.beginPath(); c.moveTo(0, -7); c.lineTo(5, 5); c.lineTo(0, 2); c.lineTo(-5, 5); c.closePath();
    c.fillStyle = '#ffffff'; c.fill(); c.strokeStyle = '#0a1418'; c.lineWidth = 1; c.stroke(); c.restore();
    c.restore();
    if (pp.inVehicle) {
      const [x, y] = toPx(pp.inVehicle.pos.x, pp.inVehicle.pos.z);
    }
    // frame ticks
    c.strokeStyle = 'rgba(160,200,215,.25)'; c.lineWidth = 1;
    for (let i = 0; i < 24; i++) {
      const a = i / 24 * 6.283;
      c.beginPath(); c.moveTo(R + Math.cos(a) * (R - 6), R + Math.sin(a) * (R - 6)); c.lineTo(R + Math.cos(a) * (R - 2), R + Math.sin(a) * (R - 2)); c.stroke();
    }
    // grid label
    const gx = Math.floor((pp.pos.x + WORLD / 2) / 170), gz = Math.floor((pp.pos.z + WORLD / 2) / 170);
    this.el['mini-grid'].textContent = `GRID ${gx}.${String.fromCharCode(65 + (gz % 26))}`;
  }

  drawTactical() {
    if (this.tacT > 0) return;
    this.tacT = .1;
    const g = this.game, c = this.tac, cv = this.el['tac-map'];
    const W = cv.width, H = cv.height;
    c.clearRect(0, 0, W, H);
    c.fillStyle = '#04090c'; c.fillRect(0, 0, W, H);
    const map = g.world.mapCanvas;
    const base = Math.min(W, H) * .92 * this.tacZoom;
    const bx = (W - base) / 2, by = (H - base) / 2;
    c.imageSmoothingEnabled = true;
    c.drawImage(map, bx, by, base, base);
    // grid
    c.strokeStyle = 'rgba(120,180,200,.1)'; c.lineWidth = 1;
    for (let i = 1; i < 10; i++) {
      c.beginPath(); c.moveTo(bx + base * i / 10, by); c.lineTo(bx + base * i / 10, by + base); c.stroke();
      c.beginPath(); c.moveTo(bx, by + base * i / 10); c.lineTo(bx + base, by + base * i / 10); c.stroke();
    }
    const toPx = (x, z) => [bx + (x + WORLD / 2) / WORLD * base, by + (z + WORLD / 2) / WORLD * base];
    // capture zones
    for (const cp of g.capturePoints) {
      const st = g.captureState[cp.id];
      const [x, y] = toPx(cp.x, cp.z);
      const col = OWNER_COLOR[st.owner];
      const r = cp.r / WORLD * base;
      c.beginPath(); c.arc(x, y, Math.max(10, r), 0, 7);
      c.fillStyle = col + '20'; c.fill();
      c.strokeStyle = col; c.lineWidth = 2; c.stroke();
      c.beginPath(); c.arc(x, y, Math.max(10, r), -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * st.progress / 100);
      c.strokeStyle = col; c.lineWidth = 3; c.stroke();
      // flag
      c.fillStyle = col; c.fillRect(x - 4, y - 15, 8, 8);
      c.strokeStyle = '#071014'; c.strokeRect(x - 4, y - 15, 8, 8);
      c.font = 'bold 9px "Courier New"'; c.fillStyle = '#dce8ec'; c.textAlign = 'center';
      c.fillText(cp.id, x, y - 18);
      c.font = '8px "Courier New"'; c.fillStyle = 'rgba(210,228,235,.85)';
      c.fillText(cp.name, x, y + Math.max(10, r) + 12);
      if (st.contested) { c.fillStyle = '#e9b95a'; c.font = 'bold 7px "Courier New"'; c.fillText('CONTESTED', x, y + Math.max(10, r) + 21); }
    }
    // roads already in map
    // vehicles
    for (const v of g.vehicles) {
      if (v.destroyed) continue;
      const [x, y] = toPx(v.pos.x, v.pos.z);
      c.fillStyle = v.team === 'blue' ? '#72c5ff' : '#ff8a70';
      c.save(); c.translate(x, y); c.rotate(-v.yaw);
      c.fillRect(-3, -3, 6, 6); c.restore();
    }
    // units
    for (const s of g.soldiers) {
      if (s.dead || s.hidden) continue;
      const [x, y] = toPx(s.pos.x, s.pos.z);
      if (s.isPlayer) continue;
      c.beginPath(); c.arc(x, y, s.team === g.player.team ? 2 : 2.4, 0, 7);
      c.fillStyle = s.team === 'blue' ? '#9fd8ff' : '#ff9a86'; c.fill();
    }
    // carrier custom icon
    const carrier = g.world.carrier;
    if (carrier) {
      const [x, y] = toPx(carrier.center.x, carrier.center.z);
      c.save(); c.translate(x, y);
      c.fillStyle = '#e9b95a'; c.fillRect(-9, -22, 18, 44);
      c.strokeStyle = '#071014'; c.lineWidth = 2; c.strokeRect(-9, -22, 18, 44);
      c.fillStyle = '#071014'; c.fillRect(-2, -18, 4, 20);
      c.restore();
    }
    // player
    if (g.player && !g.player.inVehicle) {
      const [x, y] = toPx(g.player.pos.x, g.player.pos.z);
      c.save(); c.translate(x, y); c.rotate(-g.player.yaw);
      c.beginPath(); c.moveTo(0, -9); c.lineTo(6, 6); c.lineTo(0, 3); c.lineTo(-6, 6); c.closePath();
      c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#071014'; c.lineWidth = 1.5; c.stroke(); c.restore();
    } else if (g.player?.inVehicle) {
      const v = g.player.inVehicle; const [x, y] = toPx(v.pos.x, v.pos.z);
      c.save(); c.translate(x, y); c.rotate(-v.yaw);
      c.beginPath(); c.moveTo(0, -10); c.lineTo(7, 7); c.lineTo(0, 3); c.lineTo(-7, 7); c.closePath();
      c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#071014'; c.lineWidth = 1.5; c.stroke(); c.restore();
    }
    // corner coordinates
    c.font = '9px "Courier New"'; c.fillStyle = 'rgba(150,180,190,.6)'; c.textAlign = 'left';
    c.fillText('N ↑   RAVEN ISLAND   //   SCALE 1:' + Math.round(9000 / this.tacZoom), 16, H - 14);
    // tactical counts
    const blue = g.soldiers.filter(s => s.team === 'blue' && !s.dead).length;
    const red = g.soldiers.filter(s => s.team === 'red' && !s.dead).length;
    this.el['tac-blue'].textContent = blue; this.el['tac-red'].textContent = red;
    const bv = g.vehicles.filter(v => v.team === 'blue' && !v.destroyed).length;
    const rv = g.vehicles.filter(v => v.team === 'red' && !v.destroyed).length;
    this.el['tac-vehicle-count'].textContent = `VEHICLES ${bv} / ${rv}`;
    const sel = g.selectedSpawnId || 'NONE';
    this.el['tac-selected'].textContent = 'NEXT DEPLOY: ' + (sel === 'NONE' ? 'AUTO' : sel);
    // objectives list
    const team = g.playerCtrl?.team || 'blue';
    const rows = g.capturePoints.map(cp => {
      const st = g.captureState[cp.id];
      const owned = st.owner === team;
      return `<div class="tac-obj ${g.selectedSpawnId === cp.id ? 'active' : ''}" data-tacspawn="${cp.id}">` +
        `<i class="sdot" style="background:${OWNER_COLOR[st.owner]}"></i><span class="tac-obj-name">${cp.name}</span>` +
        `<b>${st.owner === 'neutral' ? 'NEUTRAL' : st.owner.toUpperCase()} ${Math.round(st.progress)}%</b>` +
        (owned ? `<button class="tac-deploy" data-tacdeploy="${cp.id}">DEPLOY</button>` : `<small class="tac-locked">LOCKED</small>`) +
        `</div>`;
    }).join('');
    if (rows !== this.objectiveRows) { this.objectiveRows = rows; this.el['tac-objectives'].innerHTML = rows; }
  }

  tacWorldFromPixel(px, py) {
    const cv = this.el['tac-map'];
    const base = Math.min(cv.width, cv.height) * .92 * this.tacZoom;
    const bx = (cv.width - base) / 2, by = (cv.height - base) / 2;
    return { x: (px - bx) / base * WORLD - WORLD / 2, z: (py - by) / base * WORLD - WORLD / 2, bx, by, base };
  }
}
