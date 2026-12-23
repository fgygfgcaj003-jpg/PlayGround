// ============================================================
// БОЕВАЯ ТЕХНИКА НА КАРТЕ
// Ми-24В (реальная GLB-модель + процедурный резерв):
//   • верхний пилот — управляет вертолётом, наклонный полёт,
//     ракеты «Штурм» запускаются ТОЛЬКО при наклоне (крен + пикирование);
//   • нижний оператор — башня и пулемёт ЯкБ-12,7;
//   • у пилота и оператора раздельные hitbox, ранения и смерть.
// БТР-80 (ВСУ) — патрулирование, КПВТ 14,5 мм, уничтожение и респавн.
// РПГ-7 — ракеты пехоты и игрока, ПТУР, дымные шлейфы, взрывы.
// ============================================================
import * as THREE from 'three';
import { createMi24GLB, createMi24Fallback, createBTR80, createRPG7 } from './vehicles.js';

const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (a, b, l, dt) => lerp(a, b, 1 - Math.exp(-l * dt));
const rand = (a = 1, b = 0) => b + Math.random() * (a - b);
const choose = arr => arr[Math.floor(Math.random() * arr.length)];
const wrapPi = a => ((a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;

// Ограничения запуска ракет Ми-24: без наклона (крена) и пикирования пуск запрещён
export const HELI_LAUNCH_LIMITS = {
  minBank: 0.28,   // ~16° крена
  minPitch: 0.075, // ~4.3° пикирования (нос вниз)
  maxYawErr: 1.15, // цель должна быть в передней полусфере
};

const MISSILE_NAMES = ['ptur', 'rocket', 'rpg', 'atgm'];

export class VehicleSystem {
  constructor(ctx) {
    this.ctx = ctx;
    this.helis = [];
    this.btrs = [];
    this.rockets = [];
    this.ready = false;
    this._tmpA = V3(); this._tmpB = V3(); this._tmpC = V3(); this._tmpQ = new THREE.Quaternion();
    this._init();
  }

  _init() {
    this._spawnBtr(0, [[-32, -46], [26, -46], [26, -26], [-14, -26], [-32, -46]], 0);
    this._spawnBtr(1, [[64, -2], [64, 24], [64, 42], [64, 24]], 0);
    this._spawnHeli();
    this.ready = true;
  }

  // ============================================================
  // Ми-24
  // ============================================================
  _spawnHeli() {
    const pad = this.ctx.world.helipad || { x: 62, z: -52 };
    const parts = createMi24Fallback();
    const group = parts.group;
    group.position.set(pad.x, 2.6, pad.z);
    group.rotation.order = 'YXZ';
    group.rotation.set(0, 0, 0);
    this.ctx.scene.add(group);
    const heli = {
      kind: 'heli', id: 'heli0', team: 'bravo', callsign: 'Ми-24В', weaponName: 'Ми-24В',
      group, parts, pos: group.position, vel: V3(), yaw: 0, pitch: 0, roll: 0,
      hp: 720, maxHp: 720, state: 'active', stateT: 0, respawnT: 0,
      crew: {
        pilot: { role: 'pilot', title: 'ПИЛОТ Ми-24', alive: true, hp: 100, maxHp: 100 },
        gunner: { role: 'gunner', title: 'ОПЕРАТОР Ми-24', alive: true, hp: 100, maxHp: 100 },
      },
      rotorAngle: 0, tailAngle: 0, rotorSpeed: 0,
      turretYaw: 0, turretPitch: 0, turretAim: false,
      route: [[-52, -58], [-6, -70], [46, -42], [70, 6], [46, 50], [-2, 62], [-50, 44], [-72, 0], [-52, -40]],
      routeIdx: 0, target: null, targetT: 0, attackState: 'patrol', attackT: 0, attackSide: 1, attackBank: 0,
      missileAmmo: 4, missileCd: 0, missileSalvo: 0, lastLaunchCheck: null,
      burstLeft: 0, nextShot: 0, fireCooldown: 0, lastShotT: -9, smokeT: 0, lastHitBy: null, lastDamageT: -99,
      fallSpin: 0, pad, isGLB: false, hitMeshes: [], marker: null, wreckT: 0, spinT: 0,
    };
    this._bindParts(heli, parts, false);
    this.helis.push(heli);
    // Асинхронно подменяем процедурный резерв на реальную GLB-модель Ми-24В
    createMi24GLB().then(glb => {
      if (!heli.parts || heli.parts.isGLB || heli.state !== 'active') return;
      // сохраняем трансформацию и меняем модель
      const oldGroup = heli.group;
      const newParts = glb;
      const ng = newParts.group;
      ng.position.copy(oldGroup.position);
      ng.rotation.order = 'YXZ';
      ng.rotation.set(heli.pitch, heli.yaw, heli.roll);
      this.ctx.scene.remove(oldGroup);
      this.ctx.scene.add(ng);
      heli.group = ng; heli.parts = newParts; heli.pos = ng.position; heli.isGLB = true;
      this._bindParts(heli, newParts, true);
      this.ctx.rebuildRayTargets?.();
      this.ctx.log?.('Ми-24В: загружена GLB-модель (Mil Mi-24V Hind)', 'kill');
    }).catch(err => {
      console.warn('Mi-24 GLB не загружена, используется процедурная модель', err);
    });
  }

  _bindParts(heli, parts, isGLB) {
    heli.hitMeshes = [];
    const under = (m, root) => {
      if (!root) return false;
      let o = m.parent;
      while (o) { if (o === root) return true; o = o.parent; }
      return false;
    };
    for (const m of new Set(parts.hitMeshes)) {
      if (!m || !m.material) continue;
      const crewRole = m.userData.pilot || m.userData.crewRole;
      if (!crewRole && (under(m, parts.pilotFront) || under(m, parts.pilotRear))) continue;
      m.userData.heli = heli;
      if (crewRole) {
        m.userData.heliPart = 'crew';
        m.userData.crewRole = crewRole;
        // голова — верхняя сфера, корпус — нижняя
        m.userData.crewZone = m.position.y > (isGLB ? .42 : .45) ? 'head' : 'body';
      } else {
        m.userData.heliPart = 'airframe';
      }
      heli.hitMeshes.push(m);
    }
    if (parts.rotorDisc) parts.rotorDisc.material.opacity = .14;
  }

  /** Проверка условия пуска ракет: нужен крен и пикирование. */
  canLaunchMissiles(heli) {
    const lim = HELI_LAUNCH_LIMITS;
    if (!heli || heli.state !== 'active') return { ok: false, reason: 'ВЕРТОЛЁТ НЕ В СТРОЮ', bank: 0, pitch: 0 };
    if (!heli.crew.pilot.alive) return { ok: false, reason: 'ПИЛОТ МЁРТВ', bank: heli.roll, pitch: heli.pitch };
    if (heli.missileAmmo <= 0) return { ok: false, reason: 'БОЕКОМПЛЕКТ ПУСТ', bank: heli.roll, pitch: heli.pitch };
    const bank = Math.abs(heli.roll), pitch = heli.pitch;
    const bankOk = bank >= lim.minBank, pitchOk = pitch >= lim.minPitch;
    // цель (если есть) должна быть в передней полусфере относительно курса
    let yawOk = true;
    if (heli.target && heli.target.alive) {
      const dx = heli.target.pos.x - heli.pos.x, dz = heli.target.pos.z - heli.pos.z;
      const ang = Math.abs(wrapPi(Math.atan2(dx, dz) - heli.yaw));
      yawOk = ang <= lim.maxYawErr;
    }
    if (!bankOk && !pitchOk) return { ok: false, reason: 'НУЖЕН НАКЛОН: КРЕН + ПИКИРОВАНИЕ', bank, pitch, bankOk, pitchOk, yawOk };
    if (!bankOk) return { ok: false, reason: 'НУЖЕН КРЕН ≥ 16°', bank, pitch, bankOk, pitchOk, yawOk };
    if (!pitchOk) return { ok: false, reason: 'НУЖНО ПИКИРОВАНИЕ (НОС ВНИЗ)', bank, pitch, bankOk, pitchOk, yawOk };
    if (!yawOk) return { ok: false, reason: 'ЦЕЛЬ НЕ В ПЕРЕДНЕЙ ПОЛУСФЕРЕ', bank, pitch, bankOk, pitchOk, yawOk };
    return { ok: true, reason: 'ПУСК РАЗРЕШЁН', bank, pitch, bankOk, pitchOk, yawOk };
  }

  /** Попытка пуска ракеты (используется ИИ пилота и отладочным API). */
  heliTryLaunch(heli) {
    heli = heli || this.helis[0];
    const chk = this.canLaunchMissiles(heli);
    heli.lastLaunchCheck = chk;
    if (!chk.ok) return chk;
    if (heli.missileCd > 0) return { ok: false, reason: `ПЕРЕЗАРЯДКА ${heli.missileCd.toFixed(1)} С`, bank: heli.roll, pitch: heli.pitch };
    this._launchHeliMissile(heli);
    return { ok: true, reason: 'ПУСК', bank: heli.roll, pitch: heli.pitch };
  }

  _launchHeliMissile(heli) {
    heli.missileAmmo--;
    heli.missileCd = 2.6;
    heli.group.updateMatrixWorld(true);
    const side = heli.missileAmmo % 2 === 0 ? 1 : -1;
    const pods = heli.parts.pods || [];
    let ox = side * 2.55, oy = .12, oz = .3;
    if (pods.length) {
      const cands = pods.filter(p => Math.sign(p.x || side) === side);
      const pod = (cands.length ? cands : pods)[heli.missileAmmo % Math.max(1, (cands.length ? cands : pods).length)];
      if (pod) { ox = pod.x ?? ox; oy = pod.y ?? oy; oz = pod.z ?? oz; }
    }
    const origin = heli.group.localToWorld(V3(ox, oy, oz));
    const dir = V3(0, 0, 1).applyQuaternion(heli.group.quaternion).normalize();
    const target = heli.target && heli.target.alive ? heli.target : null;
    const rocket = this._spawnRocket({
      kind: 'atgm', pos: origin, vel: dir.clone().multiplyScalar(44), speed: 44, guided: true, target,
      ownerTeam: heli.team, fromPlayer: false, weapon: 'atgm', damage: 165, radius: 11.5,
      source: heli, killer: { callsign: 'Ми-24В · ПТУР «Штурм»', pos: heli.pos, weaponName: 'ПТУР «Штурм»' }, gravity: 0, life: 6.5,
    });
    rocket.ownerHeli = heli;
    heli.lastLaunchCheck = { ok: true, reason: 'ПТУР «ШТУРМ» ВЫПУЩЕН', bank: heli.roll, pitch: heli.pitch };
    this.ctx.audio?.rpgLaunch?.(origin.distanceTo(this.ctx.camera.position), true);
    this.ctx.center?.('Ми-24 · ПТУР «ШТУРМ» ПУЩЕН', 1000, '#ff9a8a');
  }

  _updateHeli(heli, dt) {
    const S = this.ctx.getS();
    const g = heli.group;
    // --- респавн / утилизация ---
    if (heli.state === 'respawning') {
      heli.respawnT -= dt;
      if (heli.respawnT <= 0) this._respawnHeli(heli);
      return;
    }
    if (heli.state === 'wreck') {
      heli.wreckT -= dt; heli.respawnT -= dt;
      heli._smokeT = (heli._smokeT || 0) - dt;
      if (heli._smokeT <= 0 && heli.pos.y < 8) {
        heli._smokeT = .12;
        this.ctx.puff(this._tmpA.set(heli.pos.x + rand(-1.4, 1.4), heli.pos.y + rand(.5, 2.2), heli.pos.z + rand(-1.4, 1.4)), 0x2c2a27, { kind: 'smoke', scale: rand(1.2, 2.2), life: rand(1.1, 2.0), vx: rand(-.5, .5), vy: rand(1.2, 2.6), vz: rand(-.5, .5), grow: 2.6 });
        if (Math.random() < .45) this.ctx.puff(this._tmpA.set(heli.pos.x + rand(-1, 1), heli.pos.y + rand(.4, 1.4), heli.pos.z + rand(-1, 1)), 0xff9a3a, { scale: rand(.5, 1.0), life: .32, vy: rand(.8, 1.8), grow: 1.5 });
      }
      if (heli.respawnT <= 0 && S.tickets[heli.team] > 0) {
        heli.group.visible = false;
        heli.state = 'respawning'; heli.respawnT = 4.0;
        this.ctx.showCenter?.('ВСУ: НОВЫЙ Ми-24В ПРИБЫВАЕТ НА ПЛОЩАДКУ', 1800, '#ffb0a8');
      }
      return;
    }
    if (heli.state === 'falling') {
      heli.stateT += dt;
      heli.vel.y -= 12 * dt;
      heli.vel.x *= Math.pow(.6, dt); heli.vel.z *= Math.pow(.6, dt);
      heli.pos.addScaledVector(heli.vel, dt);
      heli.roll += heli.fallSpin * dt;
      heli.pitch = damp(heli.pitch, .32, 1.2, dt);
      heli.yaw += .7 * dt * heli.attackSide;
      g.rotation.set(heli.pitch, heli.yaw, heli.roll);
      g.updateMatrixWorld(true);
      heli.rotorAngle += 18 * dt; heli.tailAngle += 26 * dt;
      if (heli.parts.rotor) heli.parts.rotor.rotation.y = heli.rotorAngle;
      if (heli.parts.tailRotor) heli.parts.tailRotor.rotation.x = heli.tailAngle;
      heli._smokeT = (heli._smokeT || 0) - dt;
      if (heli._smokeT <= 0) {
        heli._smokeT = .05;
        const p = this._tmpA.set(heli.pos.x + rand(-1, 1), heli.pos.y + rand(-.5, .8), heli.pos.z + rand(-1, 1));
        this.ctx.puff(p, 0x24221f, { kind: 'smoke', scale: rand(1.4, 2.4), life: rand(.9, 1.6), vy: rand(.4, 1.4), vx: rand(-.6, .6), vz: rand(-.6, .6), grow: 2.4 });
        this.ctx.puff(p, 0xff8a2a, { scale: rand(.7, 1.3), life: .25, vy: .4, grow: 1.4 });
      }
      if (heli.pos.y <= .8 || heli.stateT > 7) {
        heli.pos.y = .8;
        this._crashHeli(heli);
      }
      return;
    }

    // --- активный полёт ---
    heli.stateT += dt;
    heli.missileCd = Math.max(0, heli.missileCd - dt);
    heli.rotorSpeed = damp(heli.rotorSpeed, 42, 1.4, dt);
    heli.rotorAngle += heli.rotorSpeed * dt; heli.tailAngle += heli.rotorSpeed * 1.35 * dt;
    if (heli.parts.rotor) heli.parts.rotor.rotation.y = heli.rotorAngle;
    if (heli.parts.tailRotor) heli.parts.tailRotor.rotation.x = heli.tailAngle;
    if (heli.parts.rotorDisc) heli.parts.rotorDisc.material.opacity = .13 + .05 * Math.sin(S.time * 23);

    // пилот мёртв — машина неуправляема
    if (!heli.crew.pilot.alive) {
      heli.state = 'falling'; heli.stateT = 0; heli.fallSpin = rand(1.2, 2.2) * choose([-1, 1]);
      heli.vel.set(Math.sin(heli.yaw) * 5, -1, Math.cos(heli.yaw) * 5);
      this.ctx.banner?.('ПИЛОТ Ми-24 МЁРТВ', 'ВЕРТОЛЁТ ТЕРЯЕТ УПРАВЛЕНИЕ', 'blue', 2400);
      this.ctx.radioSay?.('СОКОЛ', 'Пилот вертолёта готов! Машина падает!', .96, 1.12);
      return;
    }

    const crewGunner = heli.crew.gunner.alive;
    // --- выбор цели ---
    heli.targetT -= dt;
    if (heli.targetT <= 0 || !heli.target || !heli.target.alive) {
      heli.targetT = 1.6;
      const enemies = this.ctx.getEnemies(heli.team);
      let best = null, bestScore = -1e9;
      for (const e of enemies) {
        const d = Math.hypot(e.pos.x - heli.pos.x, e.pos.z - heli.pos.z);
        if (d > 150) continue;
        if (!this.ctx.hasLOS(heli.pos.x, heli.pos.z, e.pos.x, e.pos.z)) continue;
        let score = 150 - d;
        // предпочтение скоплениям и точкам захвата
        let near = 0;
        for (const o of enemies) if (o !== e && Math.hypot(o.pos.x - e.pos.x, o.pos.z - e.pos.z) < 12) near++;
        score += near * 14 + rand(0, 18);
        if (score > bestScore) { bestScore = score; best = e; }
      }
      heli.target = best;
      if (best && heli.attackState === 'patrol' && heli.pos.distanceTo(heli.pad ? V3(heli.pad.x, 2.6, heli.pad.z) : heli.pos) > 18) {
        heli.attackState = 'dive'; heli.attackT = 0; heli.attackSide = choose([-1, 1]);
      }
      if (!best && heli.attackState !== 'patrol') { heli.attackState = 'patrol'; heli.attackT = 0; }
    }

    // --- навигация: маршрут или атака ---
    const pad = heli.pad || { x: 62, z: -52 };
    const onPad = Math.hypot(heli.pos.x - pad.x, heli.pos.z - pad.z) < 13 && heli.pos.y < 22;
    let desiredYaw = heli.yaw, desiredPitch = 0, desiredRoll = 0, desiredAlt = 36, speed = 15;
    heli.attackBank = 0;

    if (heli.target && heli.target.alive && !onPad) {
      const tx = heli.target.pos.x, tz = heli.target.pos.z;
      const dx = tx - heli.pos.x, dz = tz - heli.pos.z;
      const horiz = Math.hypot(dx, dz) || 1;
      if (heli.attackState === 'patrol') heli.attackState = 'dive';
      heli.attackT += dt;
      if (heli.attackState === 'dive') {
        // заход на цель с креном и пикированием
        const lead = 14;
        const txp = tx + Math.sin(heli.yaw) * lead * .2, tzp = tz + Math.cos(heli.yaw) * lead * .2;
        desiredYaw = Math.atan2(txp - heli.pos.x, tzp - heli.pos.z);
        const startAlt = 34, endAlt = 15;
        const k = clamp(horiz / 70, 0, 1);
        desiredAlt = lerp(endAlt, startAlt, k);
        desiredPitch = k < .75 ? 0.2 : 0.12;
        // принудительный крен в сторону захода (чтобы ракеты можно было пускать только в наклоне)
        const yawErr = wrapPi(desiredYaw - heli.yaw);
        const forcedBank = heli.attackSide * .36;
        desiredRoll = clamp(-yawErr * 1.15 + forcedBank, -.95, .95);
        speed = 21;
        // запуск ракет только при выполнении условия наклона
        const dist3 = Math.hypot(tx - heli.pos.x, (heli.target.y || 1.2) - heli.pos.y, tz - heli.pos.z);
        if (heli.missileAmmo > 0 && heli.missileCd <= 0 && dist3 > 18 && horiz < 120) {
          const chk = this.canLaunchMissiles(heli);
          if (chk.ok) {
            this.heliTryLaunch(heli);
            heli.missileSalvo++;
            if (heli.missileSalvo >= 2 || horiz < 34) {
              heli.attackState = 'pull'; heli.attackT = 0; heli.missileSalvo = 0;
            }
          }
        }
        if (heli.attackT > 4.2) { heli.attackState = 'pull'; heli.attackT = 0; heli.missileSalvo = 0; }
      } else {
        // отворот после атаки: сильный крен и уход в сторону
        heli.attackT += dt;
        const away = Math.atan2(heli.pos.x - tx, heli.pos.z - tz) + heli.attackSide * .55;
        desiredYaw = away;
        desiredPitch = -0.05;
        desiredRoll = heli.attackSide * .72;
        desiredAlt = 34;
        speed = 20;
        if (heli.attackT > 4.5) { heli.attackState = 'patrol'; heli.attackT = 0; heli.routeIdx = (heli.routeIdx + 1) % heli.route.length; }
      }
    } else {
      // патруль по маршруту
      const wp = heli.route[heli.routeIdx];
      let tx = wp[0], tz = wp[1];
      if (onPad) {
        // взлёт с площадки: сначала набираем высоту, затем идём на первую точку
        desiredYaw = 0; desiredAlt = 36; speed = heli.pos.y < 18 ? (heli.pos.y < 6 ? 6 : 11) : 15;
      } else {
        desiredAlt = 36 + Math.sin(S.time * .35) * 2.2;
        speed = 15;
        desiredYaw = Math.atan2(tx - heli.pos.x, tz - heli.pos.z);
      }
      if (Math.hypot(tx - heli.pos.x, tz - heli.pos.z) < 14 && !onPad) heli.routeIdx = (heli.routeIdx + 1) % heli.route.length;
      if (heli.target && heli.target.alive && !onPad && Math.hypot(heli.target.pos.x - heli.pos.x, heli.target.pos.z - heli.pos.z) < 125) {
        heli.attackState = 'dive'; heli.attackT = 0; heli.attackSide = choose([-1, 1]);
      }
    }

    // --- наклонный полёт: крен из ошибки курса, тангаж, боковой дрейф ---
    const yawErr = wrapPi(desiredYaw - heli.yaw);
    const autoBank = clamp(-yawErr * 1.45, -.85, .85);
    const targetRoll = heli.attackState === 'patrol' ? autoBank : desiredRoll;
    heli.roll = damp(heli.roll, targetRoll, 2.9, dt);
    heli.pitch = damp(heli.pitch, desiredPitch, 2.6, dt);
    // координированный разворот: крен создаёт угловую скорость рыскания
    const turnRate = -Math.tan(clamp(heli.roll, -1.05, 1.05)) * 2.7;
    heli.yaw += turnRate * dt;
    g.rotation.set(heli.pitch, heli.yaw, heli.roll);
    g.updateMatrixWorld(true);
    // вектор скорости: по продольной оси + боковой дрейф в сторону крена («наклонное движение»)
    const fwd = this._tmpA.set(0, 0, 1).applyQuaternion(g.quaternion);
    const strafe = -Math.sin(heli.roll) * 9.5;
    const lat = this._tmpB.set(1, 0, 0).applyQuaternion(g.quaternion);
    heli.vel.x = fwd.x * speed + lat.x * strafe;
    heli.vel.z = fwd.z * speed + lat.z * strafe;
    // высота: автопилот удерживает эшелон, при пикировании снижается к цели
    const vyAuto = clamp((desiredAlt - heli.pos.y) * .8, -7, 7);
    heli.vel.y = fwd.y * speed + vyAuto;
    heli.pos.addScaledVector(heli.vel, dt);
    const B = this.ctx.world.bounds - 8;
    heli.pos.x = clamp(heli.pos.x, -B - 20, B + 20);
    heli.pos.z = clamp(heli.pos.z, -B - 20, B + 20);
    if (heli.pos.y < 6 && !onPad) heli.pos.y = 6;
    // мягкое ограничение по верхней границе
    if (heli.pos.y > 46) heli.pos.y = 46;

    // --- нижний оператор: башня и ЯкБ-12,7 ---
    this._updateHeliGunner(heli, dt, crewGunner);

    // --- дым/огонь при повреждениях ---
    if (heli.hp < heli.maxHp * .45) {
      heli.smokeT -= dt;
      if (heli.smokeT <= 0) {
        heli.smokeT = heli.hp < heli.maxHp * .2 ? .08 : .16;
        const p = this._tmpA.set(heli.pos.x + rand(-.8, .8), heli.pos.y + rand(.2, 1), heli.pos.z + rand(-.8, .8));
        this.ctx.puff(p, heli.hp < heli.maxHp * .2 ? 0x1c1a18 : 0x4a4640, { kind: 'smoke', scale: rand(1.0, 1.8), life: rand(.8, 1.4), vy: rand(.3, 1.0), grow: 2.2 });
        if (heli.hp < heli.maxHp * .2) this.ctx.puff(p, 0xff8a2a, { scale: rand(.5, .9), life: .22, grow: 1.3 });
      }
    }
    if (heli.hp <= 0) this.destroyHeli(heli, { killer: heli.lastHitBy, weapon: 'rpg', fromPlayer: heli._lastFromPlayer, team: this.ctx.getS().playerTeam });
  }

  _updateHeliGunner(heli, dt, gunnerAlive) {
    const S = this.ctx.getS();
    const parts = heli.parts, g = heli.group;
    const t = heli.target;
    let wantYaw = heli.turretYaw, wantPitch = heli.turretPitch, aimErr = 9;
    if (gunnerAlive && t && t.alive) {
      const tp = heli.isGLB ? [0, 1.0, 5.55] : [0, .6, 2.6];
      const turretLocal = this._tmpB.set(tp[0], tp[1], tp[2]).applyQuaternion(g.quaternion).add(heli.pos);
      const ty = t.kind === 'player' ? (t.ref.camH || 1.4) * .75 : 1.2;
      const to = this._tmpC.set(t.pos.x - turretLocal.x, ty - turretLocal.y, t.pos.z - turretLocal.z);
      const dist = to.length();
      // в локальные координаты вертолёта
      const invQ = this._tmpQ.copy(g.quaternion).invert();
      to.applyQuaternion(invQ);
      const horiz = Math.hypot(to.x, to.z);
      wantYaw = clamp(Math.atan2(to.x, to.z), -2.1, 2.1);
      wantPitch = clamp(-Math.atan2(to.y, horiz), -.85, .35);
      // ошибка наведения
      const curDir = this._tmpA.set(0, 0, 1).applyEuler(new THREE.Euler(heli.turretPitch, heli.turretYaw, 0, 'YXZ'));
      const wantDir = this._tmpB.copy(to).normalize();
      aimErr = curDir.angleTo(wantDir);
      heli.turretYaw = damp(heli.turretYaw, wantYaw, 4.2, dt);
      heli.turretPitch = damp(heli.turretPitch, wantPitch, 4.2, dt);
      if (parts.turretYaw) parts.turretYaw.rotation.y = heli.turretYaw;
      if (parts.gunPitch) parts.gunPitch.rotation.x = heli.turretPitch;
      // стрельба очередями
      heli.fireCooldown -= dt;
      if (heli.burstLeft > 0) {
        heli.nextShot -= dt;
        if (heli.nextShot <= 0) {
          heli.nextShot = .065;
          heli.burstLeft--;
          this._heliGunShot(heli, turretLocal, t, aimErr, dist);
        }
      } else if (heli.fireCooldown <= 0 && dist < 155 && dist > 6 && aimErr < .16) {
        heli.burstLeft = 9 + Math.floor(rand(0, 7));
        heli.nextShot = 0;
        heli.fireCooldown = rand(1.3, 2.2);
      }
    } else {
      // нет цели или оператор мёртв — башня возвращается в походное положение
      heli.turretYaw = damp(heli.turretYaw, 0, 2.5, dt);
      heli.turretPitch = damp(heli.turretPitch, 0, 2.5, dt);
      if (parts.turretYaw) parts.turretYaw.rotation.y = heli.turretYaw;
      if (parts.gunPitch) parts.gunPitch.rotation.x = heli.turretPitch;
      heli.burstLeft = 0; heli.aimErr = aimErr;
    }
  }

  _heliGunShot(heli, turretWorld, target, aimErr, dist) {
    const g = heli.group;
    // точка вылета: дуло пулемёта в локальных координатах башни
    const local = V3(0, -.02, 1.18).applyEuler(new THREE.Euler(heli.turretPitch, heli.turretYaw, 0, 'YXZ'));
    const tp = heli.isGLB ? [0, 1.0, 5.55] : [0, .6, 2.6];
    const muzzle = V3(tp[0], tp[1], tp[2]).add(local).applyQuaternion(g.quaternion).add(heli.pos);
    const ty = target.kind === 'player' ? (target.ref.camH || 1.4) * .72 : 1.2;
    const end = this._tmpA.set(target.pos.x, ty, target.pos.z);
    // разброс
    const spr = .35 + dist * .006;
    end.x += rand(-spr, spr); end.z += rand(-spr, spr); end.y += rand(-spr, spr) * .7;
    const isPlayer = target.kind === 'player';
    const hitChance = clamp(.56 - dist / 420 - aimErr * 1.8 - (isPlayer && this.ctx.getPlayer().curSpeed > 3 ? .12 : 0), .08, .62);
    const hit = Math.random() < hitChance;
    if (hit) {
      const dmg = rand(9, 14);
      if (isPlayer) {
        const zone = choose(['thorax', 'thorax', 'stomach', 'legL', 'legR', 'armL', 'armR', 'head']);
        this.ctx.hitPlayer(zone, dmg, { callsign: 'Ми-24В · ЯкБ-12,7', pos: { x: heli.pos.x, z: heli.pos.z }, weaponName: 'ЯкБ-12,7' }, 'shot');
      } else {
        const bot = target.ref;
        const zone = choose(['thorax', 'thorax', 'stomach', 'legL', 'legR', 'armL', 'armR', 'head']);
        this.ctx.hitBot(bot, zone, dmg, 'yak', end.clone(), this._tmpB.set(end.x - muzzle.x, 0, end.z - muzzle.z).normalize(), false, false, { killer: { callsign: 'Ми-24В', pos: heli.pos } });
      }
    } else if (isPlayer) {
      const pm = this.ctx.getPlayer().pos;
      const md = Math.hypot(end.x - pm.x, end.z - pm.z);
      if (md < 5) this.ctx.audio?.whizz?.(Math.max(2, md));
    }
    this.ctx.tracer(muzzle, end, 0xffd27a, .85, .07);
    this.ctx.flash(muzzle, 1.1);
    const camD = this.ctx.camera.position.distanceTo(muzzle);
    this.ctx.audio?.heliGun?.(camD);
    heli.lastShotT = this.ctx.getS().time;
  }

  /** Попадание пули по Ми-24: отдельно экипаж (пилот/оператор) и планер. */
  hitHeli(heli, userData, rawDmg, point, dir, opts = {}) {
    if (!heli || heli.state !== 'active') return 'none';
    const fromPlayer = !!opts.fromPlayer;
    if (userData.heliPart === 'crew') {
      const role = userData.crewRole;
      const crew = heli.crew[role];
      if (!crew || !crew.alive) return 'deadcrew';
      const zone = userData.crewZone || 'body';
      const dmg = rawDmg * (zone === 'head' ? 2.3 : 1.05);
      crew.hp = Math.max(0, crew.hp - dmg);
      this.ctx.puff(point, 0x8f120d, { kind: 'blood', scale: .3, life: .3, vy: rand(.1, .8), grav: -2.2, grow: 2.2 });
      if (fromPlayer) {
        this.ctx.hitmarker?.(zone === 'head' ? 'head' : 'hit');
        this.ctx.audio?.hitmarker?.(zone === 'head' ? 'head' : 'hit');
        this.ctx.log?.(`<b>${crew.title}</b> · ${zone === 'head' ? 'ГОЛОВА' : 'ТОРС'} <span class="dmg">−${Math.round(dmg)}</span>`, zone === 'head' ? 'head' : '');
      }
      if (crew.hp <= 0) {
        this._killCrew(heli, role, opts);
        return 'crewkill';
      }
      return 'crew';
    }
    // планер
    const dmg = rawDmg * (opts.airMult ?? .42);
    return this.damageHeli(heli, dmg, { ...opts, point });
  }

  damageHeli(heli, dmg, opts = {}) {
    if (!heli || heli.state !== 'active') return 'none';
    heli.hp = Math.max(0, heli.hp - dmg);
    heli.lastDamageT = this.ctx.getS().time;
    if (opts.killer) heli.lastHitBy = opts.killer;
    heli._lastFromPlayer = !!opts.fromPlayer;
    if (opts.point) {
      this.ctx.puff(opts.point, 0xffd28a, { scale: .22, life: .2, vy: rand(.1, .5), grow: 1.6 });
      if (Math.random() < .5) this.ctx.audio?.armorRicochet?.();
    }
    if (heli.hp <= 0) { this.destroyHeli(heli, opts); return 'destroyed'; }
    return 'hit';
  }

  _killCrew(heli, role, opts = {}) {
    const crew = heli.crew[role];
    if (!crew.alive) return;
    crew.alive = false; crew.hp = 0;
    // отдельная смерть: скрываем фигуру члена экипажа
    const grp = role === 'pilot' ? heli.parts.pilotRear : heli.parts.pilotFront;
    if (grp) grp.visible = false;
    const fromPlayer = !!opts.fromPlayer;
    const kname = fromPlayer ? 'ОПЕРАТОР 04' : (opts.killer?.callsign || 'ОГОНЬ');
    const wname = opts.weaponName || (opts.weapon === 'pm' ? 'ПМ' : opts.weapon === 'sniper' ? 'СВД' : 'АК-74М');
    this.ctx.killFeed?.(kname, wname, crew.title, false, role === 'pilot' ? 'ПИЛОТ' : 'ОПЕРАТОР');
    if (fromPlayer) {
      const S = this.ctx.getS();
      S.stats.kills++; S.player.kills++;
      this.ctx.hitmarker?.('kill'); this.ctx.audio?.hitmarker?.('kill');
      this.ctx.log?.(`☠ <b>${crew.title}</b> ЛИКВИДИРОВАН`, 'kill');
      if (Math.random() < .55) this.ctx.playerSay?.(role === 'pilot' ? 'Пилот готов! Вертолёт падает!' : 'Оператор готов! Пулемёт подавлен!', { gap: 4, dur: 1700, pitch: .78, rate: 1.12 });
    }
    if (role === 'pilot') {
      this.ctx.center?.('ПИЛОТ Ми-24 ЛИКВИДИРОВАН · МАШИНА НЕУПРАВЛЯЕМА', 2400, '#ffcf8a');
      this.ctx.radioSay?.('СОКОЛ', 'Пилот вертолёта готов! Машина падает!', .96, 1.12);
      // машина переходит в падение в следующем кадре
    } else {
      this.ctx.center?.('ОПЕРАТОР Ми-24 ЛИКВИДИРОВАН · ПУЛЕМЁТ ПОДАВЛЕН', 2200, '#ffcf8a');
      heli.burstLeft = 0;
    }
  }

  destroyHeli(heli, opts = {}) {
    if (!heli || heli.state !== 'active') return;
    heli.hp = 0;
    heli.state = 'falling'; heli.stateT = 0;
    heli.fallSpin = rand(.9, 1.7) * (Math.sign(heli.roll) || choose([-1, 1]));
    heli.vel.set(Math.sin(heli.yaw) * 10 + rand(-3, 3), -2, Math.cos(heli.yaw) * 10 + rand(-3, 3));
    const fromPlayer = !!opts.fromPlayer;
    const kname = fromPlayer ? 'ОПЕРАТОР 04' : (opts.killer?.callsign || 'ОГОНЬ ПВО');
    const wname = opts.weapon === 'rpg' ? 'РПГ-7В' : opts.weapon === 'atgm' ? 'ПТУР' : opts.weapon === 'nade' ? 'РГД-5' : 'ОГОНЬ';
    this.ctx.killFeed?.(kname, wname, 'Ми-24В', false, 'ЭКИПАЖ');
    if (fromPlayer) {
      const S = this.ctx.getS();
      S.stats.kills += 2; S.player.kills += 2;
      this.ctx.hitmarker?.('kill'); this.ctx.audio?.hitmarker?.('kill');
      this.ctx.log?.(`☠ <b>Ми-24В</b> УНИЧТОЖЕН · ЭКИПАЖ ${heli.crew.pilot.alive || heli.crew.gunner.alive ? 'ПОГИБ' : 'ЛИКВИДИРОВАН'}`, 'kill');
      this.ctx.playerSay?.('Есть! Ми-24 горит!', { gap: 4, dur: 1600, pitch: .8, rate: 1.12 });
    }
    this.ctx.banner?.('Ми-24В СБИТ', 'АВАРИЙНОЕ ПАДЕНИЕ · УТИЛИЗАЦИЯ ЧЕРЕЗ 26 С', fromPlayer ? 'blue' : 'red', 2800);
    this.ctx.radioSay?.(fromPlayer ? 'СОКОЛ' : 'БЕРКУТ', fromPlayer ? 'Ми-24 сбит! Отличная работа!' : 'Минус Ми-24! Машина падает!', fromPlayer ? .96 : .86, 1.14);
  }

  _crashHeli(heli) {
    const x = heli.pos.x, z = heli.pos.z;
    // обломки остаются на земле
    heli.state = 'wreck'; heli.wreckT = 26; heli.respawnT = 26;
    heli.pos.y = .8;
    heli.group.rotation.set(.12, heli.yaw, (Math.sign(heli.roll) || 1) * 1.25);
    heli.group.updateMatrixWorld(true);
    // экипаж погибает при падении (если ещё жив)
    for (const role of ['pilot', 'gunner']) {
      if (heli.crew[role].alive) {
        heli.crew[role].alive = false; heli.crew[role].hp = 0;
        const grp = role === 'pilot' ? heli.parts.pilotRear : heli.parts.pilotFront;
        if (grp) grp.visible = false;
      }
    }
    this.ctx.explode(x, 1.2, z, { radius: 13.5, damage: 150, team: heli.team, weapon: 'heliCrash', source: heli, shake: 2.2 });
    // разлёт горящих обломков
    for (let i = 0; i < 10; i++) {
      const a = rand(0, Math.PI * 2);
      this.ctx.puff(this._tmpA.set(x + Math.cos(a) * rand(1, 5), rand(.5, 3), z + Math.sin(a) * rand(1, 5)), i % 2 ? 0xff9a3a : 0x232120, { kind: i % 2 ? 'dust' : 'smoke', scale: rand(1.2, 2.4), life: rand(.7, 1.5), vx: Math.cos(a) * rand(1, 4), vy: rand(1, 3.2), vz: Math.sin(a) * rand(1, 4), grow: 2.4 });
    }
  }

  _respawnHeli(heli, silent = false) {
    const pad = heli.pad || { x: 62, z: -52 };
    heli.hp = heli.maxHp; heli.state = 'active'; heli.stateT = 0;
    heli.pos.set(pad.x, 2.6, pad.z);
    heli.vel.set(0, 0, 0);
    heli.yaw = 0; heli.pitch = 0; heli.roll = 0;
    heli.group.rotation.set(0, 0, 0);
    heli.group.visible = true;
    heli.missileAmmo = 4; heli.missileCd = 0; heli.attackState = 'patrol'; heli.attackT = 0; heli.routeIdx = 0;
    heli.target = null; heli.targetT = 0; heli.burstLeft = 0; heli.fireCooldown = 1.2; heli.turretYaw = 0; heli.turretPitch = 0;
    heli.lastLaunchCheck = null; heli._smokeT = 0;
    for (const role of ['pilot', 'gunner']) {
      heli.crew[role].alive = true; heli.crew[role].hp = heli.crew[role].maxHp;
      const grp = role === 'pilot' ? heli.parts.pilotRear : heli.parts.pilotFront;
      if (grp) grp.visible = true;
    }
    heli.group.updateMatrixWorld(true);
    if (!silent) this.ctx.center?.('ВСУ: Ми-24В ПРИБЫЛ НА ПЛОЩАДКУ', 1600, '#ffcf8a');
  }

  // ============================================================
  // БТР-80
  // ============================================================
  _spawnBtr(idx, route, routeIdx) {
    const parts = createBTR80();
    const g = parts.group;
    const start = route[routeIdx];
    g.position.set(start[0], 0, start[1]);
    g.rotation.order = 'YXZ';
    this.ctx.scene.add(g);
    const btr = {
      kind: 'btr', id: 'btr' + idx, team: 'bravo', callsign: 'БТР-80', weaponName: 'БТР-80',
      group: g, parts, pos: g.position, yaw: 0, speed: 0, route, routeIdx,
      hp: 680, maxHp: 680, state: 'active', respawnT: 0, wreckT: 0,
      turretYaw: 0, turretPitch: 0, target: null, targetT: 0, burstLeft: 0, nextShot: 0, fireCooldown: 1.5,
      lastHitBy: null, lastDamageT: -99, spin: 0, smokeT: 0, hitMeshes: [],
    };
    // невидимый крупный hitbox для пуль игрока (чтобы ловить попадания)
    const hit = new THREE.Mesh(new THREE.BoxGeometry(3.3, 3.0, 7.6), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.set(0, 1.5, 0); hit.userData.btr = btr; g.add(hit); btr.hitMeshes.push(hit);
    this.btrs.push(btr);
    return btr;
  }

  _updateBtr(btr, dt) {
    const S = this.ctx.getS();
    const g = btr.group;
    if (btr.state === 'wreck') {
      btr.respawnT -= dt;
      btr._smokeT = (btr._smokeT || 0) - dt;
      if (btr._smokeT <= 0) {
        btr._smokeT = .11;
        this.ctx.puff(this._tmpA.set(btr.pos.x + rand(-1.2, 1.2), rand(1.4, 2.6), btr.pos.z + rand(-1.8, 1.8)), 0x201e1c, { kind: 'smoke', scale: rand(1.2, 2.1), life: rand(1.0, 1.9), vy: rand(1.2, 2.4), vx: rand(-.4, .4), vz: rand(-.4, .4), grow: 2.4 });
        if (Math.random() < .5) this.ctx.puff(this._tmpA.set(btr.pos.x + rand(-.8, .8), rand(1.2, 2.0), btr.pos.z + rand(-1.2, 1.2)), 0xff8a2a, { scale: rand(.5, 1.0), life: .3, vy: rand(.8, 1.6), grow: 1.4 });
      }
      if (btr.respawnT <= 0 && S.tickets[btr.team] > 0) {
        const start = btr.route[0];
        btr.state = 'active'; btr.hp = btr.maxHp; btr.pos.set(start[0], 0, start[1]); btr.routeIdx = 0;
        btr.group.rotation.set(0, 0, 0); btr.group.visible = true; btr.speed = 0; btr.turretYaw = 0; btr.turretPitch = 0;
        btr.burstLeft = 0; btr.fireCooldown = 1.5; btr.target = null; btr.targetT = 0;
        this.ctx.center?.('ВСУ: БТР-80 ПРИБЫЛ В СЕКТОР', 1500, '#ffcf8a');
      }
      return;
    }
    // --- движение по маршруту ---
    const wp = btr.route[btr.routeIdx];
    let dx = wp[0] - btr.pos.x, dz = wp[1] - btr.pos.z, dist = Math.hypot(dx, dz);
    if (dist < 3.2) { btr.routeIdx = (btr.routeIdx + 1) % btr.route.length; }
    let wantYaw = dist > .1 ? Math.atan2(dx, dz) : btr.yaw;
    // цель
    btr.targetT -= dt;
    if (btr.targetT <= 0 || !btr.target || !btr.target.alive) {
      btr.targetT = .45;
      const enemies = this.ctx.getEnemies(btr.team);
      let best = null, bestD = 82;
      for (const e of enemies) {
        const d = Math.hypot(e.pos.x - btr.pos.x, e.pos.z - btr.pos.z);
        if (d < bestD && this.ctx.hasLOS(btr.pos.x, btr.pos.z, e.pos.x, e.pos.z)) { bestD = d; best = e; }
      }
      btr.target = best;
    }
    const hasTarget = btr.target && btr.target.alive;
    if (hasTarget) {
      const ty = Math.atan2(btr.target.pos.x - btr.pos.x, btr.target.pos.z - btr.pos.z);
      const err = Math.abs(wrapPi(ty - btr.yaw));
      // останавливается для стрельбы на короткой дистанции
      const d = Math.hypot(btr.target.pos.x - btr.pos.x, btr.target.pos.z - btr.pos.z);
      if (d < 44 && err < .5) { btr.speed = damp(btr.speed, 0, 4, dt); wantYaw = ty; }
      else btr.speed = damp(btr.speed, 4.6, 1.6, dt);
    } else btr.speed = damp(btr.speed, 4.6, 1.6, dt);
    // поворот
    const dyaw = wrapPi(wantYaw - btr.yaw);
    const maxTurn = 1.25 * dt;
    btr.yaw += clamp(dyaw, -maxTurn, maxTurn);
    // движение вперёд с проверкой препятствий
    const fx = Math.sin(btr.yaw), fz = Math.cos(btr.yaw);
    const nx = btr.pos.x + fx * btr.speed * dt, nz = btr.pos.z + fz * btr.speed * dt;
    const blocked = this.ctx.pointBlocked?.(nx, nz, 2.1, btr) || Math.abs(nx) > this.ctx.world.bounds - 5 || Math.abs(nz) > this.ctx.world.bounds - 5;
    if (!blocked) { btr.pos.x = nx; btr.pos.z = nz; }
    else btr.speed = damp(btr.speed, 0, 5, dt);
    g.rotation.set(0, btr.yaw, 0);
    g.updateMatrixWorld(true);
    // колёса
    btr.spin += btr.speed * dt / .58;
    if (btr.parts.wheels) for (const w of btr.parts.wheels) w.rotation.x = btr.spin;
    // лёгкий крен кузова при движении
    if (btr.parts.group) { /* корпус статичен */ }

    // --- башня КПВТ ---
    if (hasTarget) {
      const t = btr.target;
      const turretPos = this._tmpA.set(btr.pos.x, 2.5, btr.pos.z);
      const ty = t.kind === 'player' ? (t.ref.camH || 1.4) * .8 : 1.15;
      const lx = t.pos.x - btr.pos.x, lz = t.pos.z - btr.pos.z, ly = ty - 2.5;
      const worldYaw = Math.atan2(lx, lz);
      const wantTY = wrapPi(worldYaw - btr.yaw);
      const wantTP = clamp(-Math.atan2(ly, Math.hypot(lx, lz)), -.32, .25);
      btr.turretYaw = damp(btr.turretYaw, clamp(wantTY, -3.1, 3.1), 3.4, dt);
      btr.turretPitch = damp(btr.turretPitch, wantTP, 3.4, dt);
      if (btr.parts.turret) { btr.parts.turret.rotation.y = btr.turretYaw; }
      const aimErr = Math.abs(wrapPi(worldYaw - btr.yaw - btr.turretYaw));
      const distT = Math.hypot(lx, lz);
      btr.fireCooldown -= dt;
      if (btr.burstLeft > 0) {
        btr.nextShot -= dt;
        if (btr.nextShot <= 0) {
          btr.nextShot = .13; btr.burstLeft--;
          this._btrShot(btr, t, aimErr, distT);
        }
      } else if (btr.fireCooldown <= 0 && aimErr < .12 && distT < 82 && distT > 5) {
        btr.burstLeft = 4 + Math.floor(rand(0, 4)); btr.nextShot = 0; btr.fireCooldown = rand(1.25, 2.0);
      }
    } else {
      btr.turretYaw = damp(btr.turretYaw, 0, 2.2, dt);
      btr.turretPitch = damp(btr.turretPitch, 0, 2.2, dt);
      if (btr.parts.turret) btr.parts.turret.rotation.y = btr.turretYaw;
      btr.burstLeft = 0;
    }
  }

  _btrShot(btr, target, aimErr, dist) {
    if (btr.parts.turret) btr.parts.turret.rotation.x = btr.turretPitch;
    btr.group.updateMatrixWorld(true);
    // ствол КПВТ: локальные координаты башни (0.16, 2.47, 3.9)
    const muzzle = this._tmpA.set(.16, 2.52, 3.95).applyEuler(new THREE.Euler(0, btr.turretYaw, 0, 'YXZ')).applyEuler(new THREE.Euler(0, btr.yaw, 0, 'YXZ')).add(btr.pos);
    const ty = target.kind === 'player' ? (target.ref.camH || 1.4) * .74 : 1.2;
    const end = this._tmpB.set(target.pos.x + rand(-.6, .6), ty + rand(-.5, .5), target.pos.z + rand(-.6, .6));
    const isPlayer = target.kind === 'player';
    const hitChance = clamp(.44 - dist / 260, .06, .4);
    if (Math.random() < hitChance) {
      const dmg = rand(14, 21);
      if (isPlayer) {
        const zone = choose(['thorax', 'thorax', 'stomach', 'legL', 'legR', 'armL', 'armR', 'head']);
        this.ctx.hitPlayer(zone, dmg, { callsign: 'БТР-80 · КПВТ', pos: { x: btr.pos.x, z: btr.pos.z }, weaponName: 'КПВТ 14,5' }, 'shot');
      } else {
        const zone = choose(['thorax', 'thorax', 'stomach', 'legL', 'legR', 'armL', 'armR', 'head']);
        this.ctx.hitBot(target.ref, zone, dmg, 'btr', end.clone(), this._tmpC.set(end.x - muzzle.x, 0, end.z - muzzle.z).normalize(), false, false, { killer: { callsign: 'БТР-80', pos: btr.pos } });
      }
    } else if (isPlayer) {
      const pm = this.ctx.getPlayer().pos; const md = Math.hypot(end.x - pm.x, end.z - pm.z);
      if (md < 5) this.ctx.audio?.whizz?.(Math.max(2, md));
    }
    this.ctx.tracer(muzzle, end, 0xffc46a, .95, .09);
    this.ctx.flash(muzzle, 1.5);
    this.ctx.audio?.btrShot?.(this.ctx.camera.position.distanceTo(muzzle));
    this.ctx.alertNoise?.(btr.pos, btr.team, 40);
  }

  hitBtr(btr, rawDmg, opts = {}) {
    if (!btr || btr.state !== 'active') return 'none';
    const dmg = rawDmg * (opts.armorMult ?? 1);
    btr.hp = Math.max(0, btr.hp - dmg);
    btr.lastDamageT = this.ctx.getS().time;
    if (opts.killer) btr.lastHitBy = opts.killer;
    if (opts.point) {
      this.ctx.puff(opts.point, 0xffd28a, { scale: .22, life: .2, grow: 1.5 });
      if (Math.random() < .6) this.ctx.audio?.armorRicochet?.();
    }
    if (btr.hp <= 0) this.destroyBtr(btr, opts);
    return btr.hp <= 0 ? 'destroyed' : 'hit';
  }

  destroyBtr(btr, opts = {}) {
    if (!btr || btr.state !== 'active') return;
    btr.hp = 0; btr.state = 'wreck'; btr.wreckT = 30; btr.respawnT = 26;
    const fromPlayer = !!opts.fromPlayer;
    const kname = fromPlayer ? 'ОПЕРАТОР 04' : (opts.killer?.callsign || 'ОГОНЬ');
    const wname = opts.weapon === 'rpg' ? 'РПГ-7В' : opts.weapon === 'atgm' ? 'ПТУР' : opts.weapon === 'nade' ? 'РГД-5' : 'ОГОНЬ';
    this.ctx.killFeed?.(kname, wname, 'БТР-80', false, 'ЭКИПАЖ');
    if (fromPlayer) {
      const S = this.ctx.getS();
      S.stats.kills += 2; S.player.kills += 2;
      this.ctx.hitmarker?.('kill'); this.ctx.audio?.hitmarker?.('kill');
      this.ctx.log?.(`☠ <b>БТР-80</b> УНИЧТОЖЕН`, 'kill');
      this.ctx.playerSay?.('Есть! БТР горит!', { gap: 4, dur: 1600, pitch: .8, rate: 1.12 });
    }
    this.ctx.banner?.('БТР-80 УНИЧТОЖЕН', 'БРОНЕМАШИНА ВЫВЕДЕНА ИЗ СТРОЯ', fromPlayer ? 'blue' : 'red', 2600);
    btr.group.rotation.z = rand(-.06, .06);
    btr.group.rotation.x = rand(-.04, .04);
    this.ctx.explode(btr.pos.x, 1.6, btr.pos.z, { radius: 11.5, damage: 135, team: btr.team, weapon: 'btrCrash', source: btr, shake: 1.8 });
  }

  /** Урон технике от произвольного взрыва (граната, РПГ, ПТУР, авария). */
  applyExplosion(x, y, z, radius, baseDmg, opts = {}) {
    const fromTeam = opts.team || null;
    for (const heli of this.helis) {
      if (heli.state !== 'active') continue;
      if (opts.source === heli) continue;
      if (fromTeam && heli.team === fromTeam) continue;
      const d = Math.hypot(heli.pos.x - x, heli.pos.z - z, heli.pos.y + 1.2 - y);
      if (d > radius + 5) continue;
      if (d > radius * .5 && opts.weapon === 'nade') continue;
      const fall = 1 - clamp(d / (radius + 5), 0, 1);
      const mult = (opts.weapon === 'heliCrash' || opts.weapon === 'btrCrash') ? .5 : 1.0;
      const dmg = baseDmg * mult * fall;
      if (dmg > 4) this.damageHeli(heli, dmg, { ...opts, point: this._tmpA.set(heli.pos.x, heli.pos.y + 1, heli.pos.z) });
    }
    for (const btr of this.btrs) {
      if (btr.state !== 'active') continue;
      if (opts.source === btr) continue;
      if (fromTeam && btr.team === fromTeam) continue;
      const d = Math.hypot(btr.pos.x - x, btr.pos.z - z, 1.4 - y);
      if (d > radius + 3) continue;
      const fall = 1 - clamp(d / (radius + 3), 0, 1);
      // РПГ/ПТУР наносят технике повышенный урон, граната — меньше
      const mult = (opts.weapon === 'rpg' || opts.weapon === 'atgm') ? 1.35 : (opts.weapon === 'heliCrash' || opts.weapon === 'btrCrash') ? .5 : .55;
      const dmg = baseDmg * mult * fall;
      if (dmg > 6) this.hitBtr(btr, dmg, { ...opts, team: undefined, point: this._tmpA.set(btr.pos.x, 1.6, btr.pos.z) });
    }
  }

  // ============================================================
  // Ракеты: РПГ-7 (игрок и боты), ПТУР «Штурм»
  // ============================================================
  spawnRPG(pos, dir, opts = {}) {
    const speed = opts.speed || 58;
    return this._spawnRocket({
      kind: 'rpg', pos: pos.clone(), vel: dir.clone().multiplyScalar(speed), speed,
      guided: false, target: null, ownerTeam: opts.team || null, fromPlayer: !!opts.fromPlayer, weapon: 'rpg',
      damage: opts.damage ?? 220, radius: opts.radius ?? 10.5, source: opts.source || null,
      killer: opts.killer || null, gravity: 1.15, life: 6, ownerRpg: true,
    });
  }

  _spawnRocket(cfg) {
    const group = new THREE.Group();
    let mesh;
    if (cfg.kind === 'rpg') {
      mesh = createRPG7(true);
      mesh.scale.setScalar(.62);
      // модель РПГ смотрит в +Z; ракета летит по +Z группы
      mesh.position.set(0, 0, 0);
      group.add(mesh);
    } else {
      // ПТУР «Штурм»: тонкий корпус с крестовидными крыльями
      const bodyM = new THREE.MeshStandardMaterial({ color: 0x4d5a44, roughness: .55, metalness: .35 });
      const b = new THREE.Mesh(new THREE.CylinderGeometry(.085, .085, 1.5, 8), bodyM); b.rotation.x = Math.PI / 2; group.add(b);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(.085, .3, 8), bodyM); nose.rotation.x = Math.PI / 2; nose.position.z = .9; group.add(nose);
      for (let i = 0; i < 4; i++) {
        const a = i * Math.PI / 2 + Math.PI / 4;
        const fin = new THREE.Mesh(new THREE.BoxGeometry(.02, .46, .34), bodyM); fin.position.set(0, 0, -.52); fin.position.x += Math.cos(a) * .2; fin.position.y += Math.sin(a) * .2; fin.rotation.z = a; group.add(fin);
      }
    }
    group.position.copy(cfg.pos);
    if (cfg.vel.lengthSq() > .01) group.lookAt(cfg.pos.clone().add(cfg.vel));
    this.ctx.scene.add(group);
    const rocket = {
      ...cfg, mesh: group, pos: group.position, vel: cfg.vel.clone(), life: cfg.life || 6, trailT: 0, age: 0,
      done: false, prevPos: cfg.pos.clone(), size: cfg.kind === 'atgm' ? 1.5 : 1,
    };
    this.rockets.push(rocket);
    return rocket;
  }

  _updateRockets(dt) {
    const S = this.ctx.getS();
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      if (r.done) { this._removeRocket(i); continue; }
      r.life -= dt; r.age += dt;
      r.prevPos.copy(r.pos);
      if (r.guided && r.target && r.target.alive) {
        const ty = r.target.kind === 'player' ? (r.target.ref.camH || 1.4) * .6 : 1.1;
        const to = this._tmpA.set(r.target.pos.x - r.pos.x, ty - r.pos.y, r.target.pos.z - r.pos.z);
        const d = to.length();
        if (d < 3.4) { this._detonateRocket(i, r.pos.clone(), r.target); continue; }
        to.normalize();
        const cur = this._tmpB.copy(r.vel).normalize();
        const maxTurn = 1.35 * dt;
        const angle = cur.angleTo(to);
        if (angle > .0001) cur.lerp(to, clamp(maxTurn / angle, 0, 1)).normalize();
        r.vel.copy(cur).multiplyScalar(r.speed || 44);
      } else {
        r.vel.y -= (r.gravity || 0) * dt;
      }
      r.pos.addScaledVector(r.vel, dt);
      r.mesh.position.copy(r.pos);
      // ориентация по вектору скорости
      const look = this._tmpA.copy(r.pos).add(r.vel);
      r.mesh.lookAt(look);
      // шлейф дыма
      r.trailT -= dt;
      if (r.trailT <= 0) {
        r.trailT = r.kind === 'rpg' ? .028 : .04;
        this.ctx.puff(this._tmpA.copy(r.pos), r.kind === 'atgm' ? 0xcfcac0 : 0x9a948a, { kind: 'smoke', scale: r.kind === 'atgm' ? .5 : .34, life: .62, vx: rand(-.25, .25) - r.vel.x * .03, vy: rand(0, .35), vz: rand(-.25, .25) - r.vel.z * .03, grow: 2.3 });
        if (r.kind === 'atgm') this.ctx.puff(this._tmpA.copy(r.pos), 0xffb45a, { scale: .32, life: .1, grow: 1.4 });
      }
      // столкновения
      let hit = false, hitPos = r.pos.clone();
      // земля
      if (r.pos.y <= .18) { hit = true; hitPos.y = .2; }
      // препятствия (по 2D-прямоугольникам, если ракета ниже крыш)
      if (!hit && r.pos.y < 14) {
        for (const o of this.ctx.world.obstacles) {
          if (r.pos.x > o.minX - .3 && r.pos.x < o.maxX + .3 && r.pos.z > o.minZ - .3 && r.pos.z < o.maxZ + .3) {
            // стены/здания выше ракеты
            if (o.kind === 'wall' || o.kind === 'building' || o.kind === 'prop' || o.kind === 'column' || o.kind === 'vehicle' || o.kind === 'barrier') { hit = true; break; }
          }
        }
      }
      // прямое попадание в бойцов/игрока
      if (!hit) {
        const enemies = this.ctx.getEnemies(r.ownerTeam || '__none__');
        // для ракеты без команды (взрыв техники) проверяем всех
        const list = r.ownerTeam ? enemies : [...this.ctx.getEnemies('__none__')];
        for (const e of list) {
          const ty = e.kind === 'player' ? (e.ref.camH || 1.4) * .7 : 1.15;
          if (Math.hypot(e.pos.x - r.pos.x, ty - r.pos.y, e.pos.z - r.pos.z) < 1.35) { hit = true; break; }
        }
      }
      // прямое попадание в технику
      if (!hit) {
        for (const btr of this.btrs) {
          if (btr.state !== 'active') continue;
          if (r.ownerTeam && btr.team === r.ownerTeam) continue;
          if (Math.hypot(btr.pos.x - r.pos.x, btr.pos.z - r.pos.z) < 2.25 && r.pos.y < 3.6) { hit = true; break; }
        }
        for (const heli of this.helis) {
          if (heli.state !== 'active') continue;
          if (r.ownerTeam && heli.team === r.ownerTeam) continue;
          if (Math.hypot(heli.pos.x - r.pos.x, heli.pos.z - r.pos.z, heli.pos.y - r.pos.y) < 4.0) { hit = true; break; }
        }
      }
      if (r.pos.y > 70 || r.life <= 0 || Math.abs(r.pos.x) > 320 || Math.abs(r.pos.z) > 320) { hit = true; }
      if (hit) {
        // урон технике/людям по радиусу + эффекты
        this.ctx.explode(hitPos.x, Math.max(.4, hitPos.y - .1), hitPos.z, {
          radius: r.radius, damage: r.damage, team: r.ownerTeam, fromPlayer: r.fromPlayer, weapon: r.weapon,
          source: r.source, killer: r.killer, shake: 1.0,
        });
        this._removeRocket(i);
      }
    }
  }

  _detonateRocket(index, pos, hitTarget) {
    const r = this.rockets[index];
    if (!r) return;
    this.ctx.explode(pos.x, pos.y, pos.z, {
      radius: r.radius, damage: r.damage, team: r.ownerTeam, fromPlayer: r.fromPlayer, weapon: r.weapon,
      source: r.source, killer: r.killer, shake: 1.0,
    });
    this._removeRocket(index);
  }

  _removeRocket(index) {
    const r = this.rockets[index];
    if (!r) return;
    this.ctx.scene.remove(r.mesh);
    r.mesh.traverse?.(o => { if (o.geometry) o.geometry.dispose?.(); });
    this.rockets.splice(index, 1);
  }

  // ============================================================
  // Общий цикл
  // ============================================================
  /** Бронетехника и вертолёты противника для ИИ-гранатомётчиков. */
  getEnemyVehicles(team) {
    const out = [];
    for (const h of this.helis) if (h.team !== team && h.state === 'active') out.push(h);
    for (const b of this.btrs) if (b.team !== team && b.state === 'active') out.push(b);
    return out;
  }

  reset() {
    // убрать ракеты
    while (this.rockets.length) this._removeRocket(this.rockets.length - 1);
    for (const h of this.helis) {
      h.group.visible = true;
      for (const role of ['pilot', 'gunner']) h.crew[role].alive = true;
      this._respawnHeli(h, true);
      h.lastLaunchCheck = null;
    }
    for (const b of this.btrs) {
      const start = b.route[0];
      b.hp = b.maxHp; b.state = 'active'; b.hp = b.maxHp;
      b.pos.set(start[0], 0, start[1]); b.routeIdx = 0; b.yaw = 0; b.speed = 0; b.spin = 0;
      b.group.rotation.set(0, 0, 0); b.group.visible = true;
      b.turretYaw = 0; b.turretPitch = 0; b.burstLeft = 0; b.fireCooldown = 1.5; b.target = null; b.targetT = 0;
    }
  }

  update(dt) {
    if (!this.ready) return;
    for (const h of this.helis) this._updateHeli(h, dt);
    for (const b of this.btrs) this._updateBtr(b, dt);
    this._updateRockets(dt);
  }

  /** Все активные hitbox-меши техники (для rayTargets). */
  getHitMeshes() {
    const arr = [];
    for (const h of this.helis) if (h.state === 'active') arr.push(...h.hitMeshes);
    for (const b of this.btrs) if (b.state === 'active') arr.push(...b.hitMeshes);
    return arr;
  }

  getHeli() { return this.helis[0]; }
  getBtr() { return this.btrs[0]; }
}
