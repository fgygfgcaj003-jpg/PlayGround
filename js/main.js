// ============================================================
// ПРИПЯТЬ 15×15 — BODYCAM
// Первый шутер от лица оператора: лимбы, кровотечение, боль,
// 15 на 15, три точки захвата, русская озвучка игрока.
// ============================================================
import * as THREE from 'three';
import { buildWorld } from './world.js';
import { AudioEngine } from './audio.js';
import { createSoldier, createBody, ZONE_KEYS, ZONE_NAMES, ZONE_MULT, ZONE_BLEED } from './soldier.js';
import { createViewmodel } from './viewmodel.js';
import { createPost } from './post.js';
import { NavGrid, hasLOS } from './nav.js';
import { VehicleSystem } from './vehicle_system.js';
import { WEAPONS, FACTIONS, VEHICLE_LINES, ALPHA_NAMES, BRAVO_NAMES, rankInfo, loadProfile, saveProfile, clamp, lerp, damp, rand, choose, wrapDeg, fmtTime, fmtClock, PLAYER_LINES, RADIO_LINES } from './data.js';

const $ = id => document.getElementById(id);
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const isTouch = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || (navigator.maxTouchPoints > 0 && 'ontouchstart' in window);
const TAU = Math.PI * 2;

// ---------- DOM ----------
const el = {
  boot: $('bootScreen'), bootText: $('bootText'), menu: $('menu'), hud: $('hud'), touch: $('touch'), lens: $('lens'), canvas: $('game'),
  startBtn: $('startBtn'), menuProfile: $('menuProfile'),
  recTime: $('recTime'), matchTimer: $('matchTimer'), blueAlive: $('blueAlive'), redAlive: $('redAlive'),
  blueAliveSmall: $('blueAliveSmall'), redAliveSmall: $('redAliveSmall'), blueTickets: $('blueTickets'), redTickets: $('redTickets'),
  blueTicketsNum: $('blueTicketsNum'), redTicketsNum: $('redTicketsNum'), pip: [$('pip0'), $('pip1'), $('pip2')],
  compass: $('compass'), minimap: $('minimap'), ecg: $('ecg'), allyTags: $('allyTags'),
  objectives: [...document.querySelectorAll('.obj-card')],
  killfeed: $('killfeed'), hitLog: $('hitLog'), zonePopup: $('zonePopup'), hitmarker: $('hitmarker'), crosshair: $('crosshair'),
  damageVignette: $('damageVignette'), bloodOverlay: $('bloodOverlay'), flashOverlay: $('flashOverlay'), damageDirs: $('damageDirs'),
  pointBanner: $('pointBanner'), centerMsg: $('centerMsg'), visorHint: $('visorHint'),
  voiceLine: $('voiceLine'), voiceName: $('voiceName'), voiceText: $('voiceText'), subtitle: $('subtitle'), interactPrompt: $('interactPrompt'),
  ammo: $('ammo'), reserve: $('reserve'), weaponName: $('weaponName'), weaponClass: $('weaponClass'), fireMode: $('fireMode'), bulletPips: $('bulletPips'), weaponCal: $('weaponCal'), vehStatus: $('vehStatus'),
  medCount: $('medCount'), tournCount: $('tournCount'), morphCount: $('morphCount'), nadeCount: $('nadeCount'), rpgCount: $('rpgCount'),
  equip: { med: document.querySelector('[data-slot="med"]'), tourn: document.querySelector('[data-slot="tourn"]'), morph: document.querySelector('[data-slot="morph"]'), nade: document.querySelector('[data-slot="nade"]'), rpg: document.querySelector('[data-slot="rpg"]') },
  zoneSvg: {}, partRows: {},
  bloodBar: $('bloodBar'), painBar: $('painBar'), staminaBar: $('staminaBar'), bleedMark: $('bleedMark'), statusChips: $('statusChips'),
  radLevel: $('radLevel'), radBar: $('radBar'), stanceLabel: $('stanceLabel'), exposureLabel: $('exposureLabel'),
  downOverlay: $('downOverlay'), downReason: $('downReason'), respawnTimer: $('respawnTimer'), downStats: $('downStats'),
  pauseOverlay: $('pauseOverlay'), pauseStats: $('pauseStats'), resumeBtn: $('resumeBtn'), pauseSettingsBtn: $('pauseSettingsBtn'), quitBtn: $('quitBtn'),
  settingsOverlay: $('settingsOverlay'), settingsCloseBtn: $('settingsCloseBtn'), menuSettingsBtn: $('menuSettingsBtn'), menuHelpBtn: $('menuHelpBtn'), helpOverlay: $('helpOverlay'), helpCloseBtn: $('helpCloseBtn'),
  sensRange: $('sensRange'), sensVal: $('sensVal'), fovRange: $('fovRange'), fovVal: $('fovVal'), volRange: $('volRange'), volVal: $('volVal'),
  voiceToggle: $('voiceToggle'), filmToggle: $('filmToggle'), lensToggle: $('lensToggle'), qbtns: [...document.querySelectorAll('.qbtn')],
  endOverlay: $('endOverlay'), endKicker: $('endKicker'), endTitle: $('endTitle'), endSub: $('endSub'), endStats: $('endStats'), endRankName: $('endRankName'), endRankXp: $('endRankXp'), endRankBar: $('endRankBar'), endRankNext: $('endRankNext'), againBtn: $('againBtn'), endMenuBtn: $('endMenuBtn'), endCard: document.querySelector('.end-card'),
  rotateHint: $('rotateHint'), errorBox: $('errorBox'), joyZone: $('joyZone'), joyKnob: $('joyKnob'), lookZone: $('lookZone'),
  tFire: $('tFire'), tAim: $('tAim'), tReload: $('tReload'), tCrouch: $('tCrouch'), tJump: $('tJump'), tNade: $('tNade'), tMed: $('tMed'), tSwap: $('tSwap'),
};
ZONE_KEYS.forEach(k => { el.zoneSvg[k] = $('zone-' + k); el.partRows[k] = document.querySelector(`.part-row[data-part="${k}"]`); });

// ---------- настройки ----------
const SETTINGS_KEY = 'pripyat_bodycam_settings_v1';
const settings = Object.assign({ sens: 1, fov: 78, volume: .8, voice: true, film: true, lens: true, quality: 'ultra' }, (() => { try { return JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'); } catch { return {}; } })());
if (isTouch && settings.quality === 'ultra' && !localStorage.getItem(SETTINGS_KEY)) settings.quality = 'high';
function saveSettings() { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch {} }

const audio = new AudioEngine();
let profile = loadProfile();

// ---------- состояние ----------
const S = {
  phase: 'boot', paused: false, over: false, time: 0, matchTime: 720, matchLen: 720,
  tickets: { alpha: 150, bravo: 150 }, maxTickets: 150, bleedAcc: { alpha: 0, bravo: 0 },
  dmgFlash: 0, flash: 0, fade: 0, hitFlash: 0, overT: 0, slowmo: 1,
  player: null, bots: [], points: [], allHitMeshes: [], vehicleHitMeshes: [], rayTargets: [], tracers: [], impacts: [], botFlashes: [], grenades: [], blasts: [], hotspots: [],
  stats: { kills: 0, deaths: 0, headshots: 0, shots: 0, hits: 0, damage: 0, captures: 0, xp: 0 },
  timers: { banner: 0, center: 0, zonePop: 0, hitmarker: 0, subtitle: 0, voice: 0, visor: 0, down: 0 },
  radioCooldown: 0, orderCooldown: 0, voiceCooldown: 0, subCooldown: 0, bleedVoiceCooldown: 0, hudT: 0, miniT: 0, compassT: 0, mmBase: null,
  ecgBuf: new Array(120).fill(0), ecgPhase: 0, ecgAcc: 0, heartT: 0,
  lockWas: false, exitingLock: false, startedOnce: false, lastZoneHit: '',
};
const input = { locked: false, mouseDown: false, ads: false, touchFire: false, touchAds: false, joyX: 0, joyY: 0, joyId: null, lookId: null, lookX: 0, lookY: 0 };
const keys = Object.create(null);

// ---------- three.js ----------
let renderer, scene, camera, world, nav, post, vm, raycaster, vehicleSystem = null, clockLast = 0, qualityPR = 1;
const _v1 = V3(), _v2 = V3(), _v3 = V3(), _q1 = new THREE.Quaternion(), _m1 = new THREE.Matrix4();
const startTime = performance.now();

// ---------- пулы эффектов ----------
function buildPools() {
  // трассеры
  const trGeo = new THREE.BufferGeometry();
  trGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
  for (let i = 0; i < 28; i++) {
    const mat = new THREE.LineBasicMaterial({ color: 0xffd48a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    const line = new THREE.Line(trGeo.clone(), mat); line.frustumCulled = false; line.visible = false; scene.add(line);
    S.tracers.push({ line, mat, life: 0, max: .07 });
  }
  // вспышки/пыль/кровь — спрайты
  const dustTex = world.captureMarkers.A.flagMat.map; // не используется, оставлено для совместимости
  const c = document.createElement('canvas'); c.width = 64; c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 1, 32, 32, 31); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.65)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  const puffTex = new THREE.CanvasTexture(c);
  for (let i = 0; i < 40; i++) {
    const mat = new THREE.SpriteMaterial({ map: puffTex, color: 0xffe0b0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
    const sp = new THREE.Sprite(mat); sp.visible = false; scene.add(sp);
    S.impacts.push({ sp, mat, life: 0, max: .3, vel: V3(), grav: 0, grow: 1, active: false, kind: 'dust' });
  }
  // вспышки выстрелов ботов
  for (let i = 0; i < 12; i++) {
    const mat = new THREE.SpriteMaterial({ map: puffTex, color: 0xffc46a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
    const sp = new THREE.Sprite(mat); sp.scale.setScalar(.9); sp.visible = false; scene.add(sp);
    S.botFlashes.push({ sp, mat, life: 0 });
  }
  // взрывы: расширяющиеся сферы + свет
  for (let i = 0; i < 3; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xffb060, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), mat); mesh.visible = false; scene.add(mesh);
    const light = new THREE.PointLight(0xffa050, 0, 40, 2); scene.add(light);
    S.blasts.push({ mesh, mat, light, life: 0, max: .55, active: false, r: 8 });
  }
}

function addRadioactiveHotspots() {
  const defs = [
    { x: -45, z: -49, r: 8.5, s: 2.6 }, { x: 51, z: -61, r: 9.5, s: 4.2 }, { x: -9, z: -32, r: 6.5, s: 1.8 },
  ];
  const barrelBody = new THREE.MeshStandardMaterial({ color: 0x6b5b3d, roughness: .8, metalness: .3 });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0x9dff5a, toneMapped: false });
  defs.forEach((h, hi) => {
    const grp = new THREE.Group(); grp.position.set(h.x, 0, h.z);
    for (let i = 0; i < 3; i++) {
      const a = i / 3 * TAU + hi;
      const b = new THREE.Mesh(new THREE.CylinderGeometry(.29, .29, .92, 12), barrelBody); b.position.set(Math.cos(a) * .52, .46, Math.sin(a) * .52); b.castShadow = true; grp.add(b);
      const top = new THREE.Mesh(new THREE.CircleGeometry(.24, 12), glowMat); top.rotation.x = -Math.PI / 2; top.position.set(Math.cos(a) * .52, .925, Math.sin(a) * .52); grp.add(top);
      for (let k = 0; k < 2; k++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(.295, .022, 4, 14), barrelBody); ring.rotation.x = Math.PI / 2; ring.position.set(Math.cos(a) * .52, .25 + k * .4, Math.sin(a) * .52); grp.add(ring); }
    }
    const mat = new THREE.SpriteMaterial({ color: 0x8dff55, transparent: true, opacity: .22, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    const glow = new THREE.Sprite(mat); glow.scale.set(4.5, 2.6, 1); glow.position.y = 1.2; grp.add(glow);
    const light = new THREE.PointLight(0x8cff4a, 2.2, 8, 2); light.position.y = 1.3; grp.add(light);
    scene.add(grp);
    S.hotspots.push({ ...h, grp, mat, light, glow });
  });
}

// ---------- вспомогательные игровые функции ----------
function dist2(ax, az, bx, bz) { return Math.hypot(ax - bx, az - bz); }
function playerPos() { return S.player.pos; }
function zoneSeverity(cur, max) { if (cur <= 0.01) return 'critical'; if (cur < max * .35) return 'heavy'; if (cur < max * .8) return 'wound'; return 'ok'; }
function playerInPoint(p, pt) { return p.alive && dist2(p.pos.x, p.pos.z, pt.x, pt.z) <= pt.r; }
function pointById(id) { return S.points.find(p => p.id === id); }

// ---------- интерфейс: сообщения, киллфид, подсказки ----------
function showCenter(text, dur = 1500, color = '') {
  el.centerMsg.textContent = text; el.centerMsg.style.color = color || 'var(--amber)'; el.centerMsg.classList.add('on');
  clearTimeout(S.timers.center); S.timers.center = setTimeout(() => el.centerMsg.classList.remove('on'), dur);
}
function showBanner(title, sub = '', cls = '', dur = 2800) {
  const pb = el.pointBanner; pb.className = 'on ' + cls;
  pb.querySelector('.pb-title').textContent = title; pb.querySelector('.pb-sub').textContent = sub;
  clearTimeout(S.timers.banner); S.timers.banner = setTimeout(() => pb.classList.remove('on'), dur);
}
function addKillFeed(killer, weapon, victim, inv = false, zone = '') {
  const row = document.createElement('div'); row.className = 'kf-row' + (inv ? ' inv' : '');
  row.innerHTML = `<span class="kf-a">${killer}</span><span class="kf-w">${weapon}</span><span class="kf-b">${victim}</span>${zone ? `<span class="kf-zone">${zone}</span>` : ''}`;
  el.killfeed.prepend(row);
  while (el.killfeed.children.length > 5) el.killfeed.lastChild.remove();
  setTimeout(() => { row.classList.add('out'); setTimeout(() => row.remove(), 520); }, 5200);
}
function addHitLog(html, cls = '') {
  const row = document.createElement('div'); row.className = 'hl-row ' + cls; row.innerHTML = html; el.hitLog.prepend(row);
  while (el.hitLog.children.length > 5) el.hitLog.lastChild.remove();
  setTimeout(() => row.remove(), 2750);
}
function hitmarker(kind = 'hit') {
  const hm = el.hitmarker; hm.className = ''; void hm.offsetWidth;
  hm.className = 'on ' + (kind === 'kill' ? 'kill ' : '') + (kind === 'head' ? 'head ' : '') + (kind === 'armor' ? 'armor' : '');
  clearTimeout(S.timers.hitmarker); S.timers.hitmarker = setTimeout(() => { hm.className = ''; }, 300);
}
function zonePopup(text, red = false, dur = 1300) {
  const zp = el.zonePopup; zp.textContent = text; zp.className = ''; void zp.offsetWidth; zp.className = 'on' + (red ? ' red' : '');
  clearTimeout(S.timers.zonePop); S.timers.zonePop = setTimeout(() => { zp.className = ''; }, dur);
}
function subtitlePlayer(text, dur = 2300) {
  el.subtitle.innerHTML = `<span class="quoted">— ${text}</span>`;
  clearTimeout(S.timers.subtitle); S.timers.subtitle = setTimeout(() => { el.subtitle.innerHTML = ''; }, dur);
}
function voiceRadio(speaker, text, dur = 2800) {
  el.voiceName.textContent = speaker; el.voiceText.textContent = text; el.voiceLine.classList.add('on');
  clearTimeout(S.timers.voice); S.timers.voice = setTimeout(() => el.voiceLine.classList.remove('on'), dur);
}
/** Голос игрока: субтитр + TTS (ru-RU) + синтезированный стон. */
function playerSay(text, opts = {}) {
  const now = S.time;
  const minGap = opts.gap ?? 3.2;
  if (!opts.force && now - S.player.lastVoice < minGap) return;
  S.player.lastVoice = now;
  subtitlePlayer(text, opts.dur || Math.min(3600, 1100 + text.length * 55));
  if (opts.grunt) audio.grunt(opts.grunt, opts.gruntLevel || 1);
  audio.speak(text, { pitch: opts.pitch ?? .72, rate: opts.rate ?? 1.06, radio: false, force: true, volume: opts.volume ?? 1 });
  if (opts.grunt && !audio.ctx) { /* звук появится после первого жеста */ }
}
/** Реплика союзника по рации. */
function radioSay(speaker, text, pitch = 1.02, rate = 1.15) {
  if (S.time < S.radioCooldown) return;
  S.radioCooldown = S.time + 2.2;
  voiceRadio(speaker, text, Math.min(4200, 1400 + text.length * 58));
  audio.speak(text, { pitch, rate, radio: true, force: false });
}
function gruntCaption(kind) {
  const arr = kind === 'heavy' || kind === 'death' ? PLAYER_LINES.heavy : kind === 'hit' ? ['Аргх!', 'Ах!', 'Ух!'] : PLAYER_LINES.hit;
  const t = choose(arr);
  subtitlePlayer(t, kind === 'heavy' || kind === 'death' ? 1800 : 1100);
}

// ============================================================
// БОЙЦЫ, УРОН, СМЕРТЬ
// ============================================================
const MAX_TICKETS = 120, MATCH_LEN = 600;
S.maxTickets = MAX_TICKETS; S.matchLen = MATCH_LEN; S.matchTime = MATCH_LEN; S.tickets = { alpha: MAX_TICKETS, bravo: MAX_TICKETS };
const BLEED_RATE = { head: .6, thorax: .48, stomach: .42, armL: .22, armR: .22, legL: .24, legR: .24 };

function spawnTracer(from, to, color = 0xffd48a, opacity = .9, life = .07) {
  const t = S.tracers.find(x => x.life <= 0) || S.tracers[0];
  const pos = t.line.geometry.attributes.position;
  pos.setXYZ(0, from.x, from.y, from.z); pos.setXYZ(1, to.x, to.y, to.z); pos.needsUpdate = true;
  t.mat.color.setHex(color); t.mat.opacity = opacity; t.life = life; t.max = life; t.line.visible = true;
}
function spawnPuff(pos, color = 0xd8c7a6, opts = {}) {
  const it = S.impacts.find(x => !x.active) || S.impacts[0];
  it.active = true; it.life = opts.life || .32; it.max = it.life; it.kind = opts.kind || 'dust';
  it.sp.position.copy(pos); it.sp.visible = true;
  it.mat.color.setHex(color); it.mat.opacity = .85;
  const blend = (it.kind === 'blood' || it.kind === 'smoke') ? THREE.NormalBlending : THREE.AdditiveBlending;
  if (it.mat.blending !== blend) { it.mat.blending = blend; it.mat.needsUpdate = true; }
  it.sp.scale.setScalar(opts.scale || .22);
  it.vel.set(opts.vx ?? rand(-.6, .6), opts.vy ?? rand(.2, .9), opts.vz ?? rand(-.6, .6));
  it.grav = opts.grav ?? 0; it.grow = opts.grow ?? 1.8;
}
function spawnBotFlash(pos, scale = .9) {
  const f = S.botFlashes.find(x => x.life <= 0) || S.botFlashes[0];
  f.life = .055; f.mat.opacity = 1; f.sp.position.copy(pos); f.sp.scale.setScalar(scale * rand(.8, 1.25)); f.sp.visible = true;
}
function addDamageDir(ax, az) {
  const p = S.player; const dx = ax - p.pos.x, dz = az - p.pos.z;
  const fwd = dx * (-Math.sin(p.yaw)) + dz * (-Math.cos(p.yaw));
  const right = dx * Math.cos(p.yaw) + dz * (-Math.sin(p.yaw));
  const angle = Math.atan2(right, fwd) * 180 / Math.PI;
  const d = document.createElement('div'); d.className = 'dmg-dir'; d.style.transform = `rotate(${angle}deg)`;
  el.damageDirs.appendChild(d); setTimeout(() => d.remove(), 1950);
}

function makeBot(team, idx, slot, x, z, callsign) {
  // «Долг» (alpha): АК-74М (в т.ч. с прицелом/ПБС) и РПГ-7В у гранатомётчиков; ВСУ (bravo): АК-74М
  const variant = team === 'alpha'
    ? ((idx === 1 || idx === 8 || idx === 12) ? 'rpg' : idx % 7 === 4 ? 'scope' : idx % 7 === 6 ? 'suppressor' : 'std')
    : (idx % 9 === 5 ? 'scope' : 'std');
  const bot = {
    id: team + idx, team, slot, callsign, variant, rpgCd: 0, vehicleTarget: null, vehicleTargetT: 0,
    alive: false, group: null, model: null, hitMeshes: [],
    yaw: 0, body: createBody(), blood: 100, bleedRate: 0, pain: 0, armor: 0,
    skill: rand(.55, .95), aggression: rand(.3, 1), pref: idx % 3, voiceVariant: idx,
    goal: { x: 0, z: 0 }, goalTimer: 0, path: [], pathIdx: 0, pathTimer: 0,
    fireCooldown: rand(.3, 1.6), burstLeft: 0, nextShot: 0, targetRef: null, targetIsPlayer: false,
    lastSeen: -99, lastShotTime: -99, spottedUntil: 0, alerted: false, alertPos: null,
    strafeDir: choose([-1, 1]), strafeTimer: 0, wantAdvance: Math.random() < .35,
    healT: 0, healing: false, healCooldown: 0, moving: false, deadT: 0, respawnT: 0, fallDir: 1,
    hitT: -99, kicked: false, legsBroken: false, curSpeed: 0,
  };
  bot.body = createBody(); bot.armor = rand(34, 50); bot.body.armor = bot.armor;
  const model = createSoldier(team, bot);
  bot.model = model; bot.group = model.group; bot.hitMeshes = model.hitMeshes; bot.pos = model.group.position;
  bot.pos.set(x, 0, z); bot.group.visible = false;
  scene.add(bot.group);
  bot.hitMeshes.forEach(m => S.allHitMeshes.push(m));
  return bot;
}

function initBots() {
  for (let i = 0; i < 14; i++) {
    const sp = world.teamSpawns.alpha[i]; S.bots.push(makeBot('alpha', i, i, sp[0], sp[1], ALPHA_NAMES[i]));
  }
  for (let i = 0; i < 15; i++) {
    const sp = world.teamSpawns.bravo[i]; S.bots.push(makeBot('bravo', i, i, sp[0], sp[1], BRAVO_NAMES[i]));
  }
  rebuildRayTargets();
  // маркеры союзников
  el.allyTags.innerHTML = '';
  S.bots.filter(b => b.team === 'alpha').forEach(b => {
    const d = document.createElement('div'); d.className = 'ally-tag'; d.innerHTML = `<b>${b.callsign}</b>`;
    el.allyTags.appendChild(d); b.tagEl = d;
  });
}

function spawnPointFor(bot) {
  const arr = world.teamSpawns[bot.team]; const sp = arr[bot.slot % arr.length];
  let x = clamp(sp[0] + rand(-1.4, 1.4), -88, 88), z = clamp(sp[1] + rand(-1.1, 1.1), -88, 88);
  const [ci, cj] = nav.nearestFree(x, z); x = nav._cx(ci); z = nav._cx(cj);
  return { x, z };
}

function respawnBot(bot, initial = false) {
  const sp = spawnPointFor(bot);
  const p = S.player;
  bot.pos.set(sp.x, 0, sp.z);
  const dx = (initial ? 0 : (choose(S.points).x)) - sp.x, dz = (initial ? 0 : (choose(S.points).z)) - sp.z;
  bot.yaw = Math.atan2(dx, dz) + rand(-.25, .25);
  if (initial || Math.abs(dx) + Math.abs(dz) < .01) bot.yaw = Math.atan2(-sp.x, -sp.z);
  bot.group.rotation.set(0, bot.yaw, 0); bot.group.visible = true;
  bot.body = createBody(); bot.armor = rand(34, 50); bot.body.armor = bot.armor;
  bot.alive = true; bot.blood = 100; bot.bleedRate = 0; bot.pain = 0; bot.deadT = 0; bot.respawnT = 0;
  bot.goalTimer = 0; bot.path = []; bot.pathIdx = 0; bot.pathTimer = 0; bot.targetRef = null; bot.burstLeft = 0;
  bot.fireCooldown = rand(.5, 2.0); bot.nextShot = 0; bot.healing = false; bot.healT = 0; bot.healCooldown = 0;
  bot.alerted = false; bot.alertPos = null; bot.lastSeen = -99; bot.spottedUntil = 0; bot.moving = false; bot.fallDir = 1;
  bot.hitT = -99; bot.kicked = false; bot.legsBroken = false; bot.strafeTimer = 0;
  if (bot.team === 'alpha') bot.pref = bot.slot % 3; else bot.pref = (bot.slot + 1) % 3;
}

function respawnPlayer() {
  const p = S.player;
  const [ci, cj] = nav.nearestFree(world.playerSpawn.x + rand(-1.5, 1.5), world.playerSpawn.z + rand(-1.5, 1.5));
  p.pos.set(nav._cx(ci), 0, nav._cx(cj));
  p.yaw = 0; p.pitch = 0; p.recoilP = 0; p.recoilY = 0; p.recoilKick = 0; p.shake = 0; p.lean = 0; p.leanTarget = 0;
  p.body = createBody(); p.blood = 100; p.pain = 0; p.stamina = 100; p.alive = true; p.spawnProtect = 2.6;
  p.stance = 'stand'; p.y = 0; p.vy = 0; p.downed = false; p.ads = 0; p.aiming = false; p.reloadT = 0; p.reloadTotal = 1;
  p.fireT = 0; p.bloom = 0; p.medBusy = 0; p.medTotal = 1; p.medKind = ''; p.grenadeCd = 0; p.grenadeBusy = 0; p.triggerHeld = false;
  p.deadT = 0; p.camH = 1.68; p.curSpeed = 0; p.moveAmt = 0; p.hurtT = 0; p.stepT = 0; p.bobT = 0; p.sprintAmt = 0; p.dose = 0; p.radRate = .14;
  p.weapons = { ak: { ammo: WEAPONS.ak.mag, reserve: WEAPONS.ak.reserve }, pm: { ammo: WEAPONS.pm.mag, reserve: WEAPONS.pm.reserve }, rpg: { ammo: WEAPONS.rpg.mag, reserve: WEAPONS.rpg.reserve } };
  p.current = 'ak'; p.grenades = 2; p.meds = { bandage: 2, tourniquet: 1, morphine: 1 };
  p.lastVoice = -99; p.lastHurtVoice = -99; p.lastGrunt = -99; p.bleedMsgT = 0; p.painMsgT = 0; p.downedMsgT = 0;
  p.deathRoll = 0; p.medZone = null; p.totalBleed = 0; p.morphineT = 0; p.switchT = 0; p.switchT = 0; p.reloadStage = 0;
  el.downOverlay.classList.remove('on'); el.crosshair.classList.remove('hide');
  vm.setWeapon('ak'); vm.root.visible = true;
  S.fade = 1; audio.respawn();
  showCenter('ПОДКРЕПЛЕНИЕ ПРИБЫЛО · ЗАЩИТА 2.5 С', 1900, '#a8dcff');
}

function killBot(bot, killer, zone, weaponId, opts = {}) {
  if (!bot.alive) return;
  bot.alive = false; bot.deadT = 0; bot.respawnT = rand(4.6, 7.6); bot.fallDir = Math.random() < .5 ? 1 : -1;
  bot.targetRef = null; bot.burstLeft = 0; bot.healing = false; bot.fallRoll = rand(-.28, .28);
  S.tickets[bot.team] = Math.max(0, S.tickets[bot.team] - 1);
  const wname = weaponId === 'bleed' || !weaponId ? 'КРОВЬ' : weaponLabel(weaponId);
  const zshort = zone ? ZONE_NAMES[zone].split(' ')[0] : 'КРОВЬ';
  const playerKill = killer === S.player || killer === 'player';
  const kname = playerKill ? 'ОПЕРАТОР 04' : (killer && killer.callsign ? killer.callsign : 'КРОВОТЕЧЕНИЕ');
  addKillFeed(kname, wname, bot.callsign, false, zshort);
  if (playerKill) {
    S.stats.kills++; S.player.kills++; if (zone === 'head') { S.stats.headshots++; }
    hitmarker('kill'); audio.hitmarker('kill');
    addHitLog(`☠ <b>${bot.callsign}</b> ЛИКВИДИРОВАН${zone ? ' · ' + ZONE_NAMES[zone] : ' · ПОТЕРЯ КРОВИ'}`, 'kill');
    if (Math.random() < .35) playerSay(choose(PLAYER_LINES.kill), { gap: 4, dur: 1500, pitch: .78, rate: 1.14 });
    if (zone === 'head') zonePopup(`★ ЧИСТОЕ УБИЙСТВО · ${bot.callsign}`, false, 1500);
  }
  if (bot.team === 'alpha' && !playerKill && Math.random() < .35 && S.time > S.radioCooldown + .7) {
    radioSay(choose(ALPHA_NAMES.filter(n => n !== bot.callsign && n !== 'СОКОЛ')), choose(['Боец упал! Прикройте!', 'У нас двухсотый!', 'Он погиб, чёрт!', 'Красные жмут, не дают поднять головы!']), .92, 1.18);
  }
  if (S.tickets[bot.team] <= 0) S.pendingEnd = 1.15;
}

/** Урон боту. fromPlayer — учитывать ли UI попаданий; quiet — без попап-спама (взрыв). */
function hitBot(bot, zone, rawDmg, weaponId, hitPoint, dir, fromPlayer = true, quiet = false, opts = {}) {
  if (!bot.alive) return;
  const body = bot.body; let dmg = rawDmg * ZONE_MULT[zone]; let absorbed = 0;
  if ((zone === 'thorax' || zone === 'stomach') && body.armor > 0) { absorbed = Math.min(body.armor, dmg * .4); body.armor -= absorbed; dmg -= absorbed; }
  body.cur[zone] = Math.max(0, body.cur[zone] - dmg);
  let rate = ZONE_BLEED[zone] * (.8 + dmg / 45);
  const destroyed = body.cur[zone] <= 0;
  if (destroyed) rate = Math.max(rate, (zone === 'legL' || zone === 'legR' || zone === 'armL' || zone === 'armR') ? 1.45 : 1.1);
  body.bleeding[zone] += rate;
  bot.bleedRate = ZONE_KEYS.reduce((s, k) => s + body.bleeding[k], 0) * 1.5;
  bot.legsBroken = body.cur.legL <= 0 || body.cur.legR <= 0;
  bot.pain = Math.min(100, bot.pain + dmg * .5); bot.healing = false; bot.healT = 0; bot.hitT = S.time;
  bot.targetRef = S.player; bot.spottedUntil = S.time + 5; bot.alerted = true; bot.lastSeen = S.time;
  if (S.player) bot.alertPos = { x: S.player.pos.x, z: S.player.pos.z };
  if (fromPlayer) { S.stats.hits++; S.stats.damage += dmg; S.player.hits++; }
  const near = camera.position.distanceTo(new THREE.Vector3(bot.pos.x, 1.2, bot.pos.z)) < 42;
  if (!quiet) {
    spawnPuff(hitPoint, 0x8f120d, { kind: 'blood', scale: .34, life: .3, vy: rand(.2, 1.0), grav: -2.4, grow: 2.2 });
    spawnPuff(hitPoint, 0x5c0a08, { kind: 'blood', scale: .2, life: .22, vy: rand(.1, .6) });
    if (near) { audio.fleshImpact(); if (absorbed > 0) audio.armorRicochet(); }
  }
  const killedNow = (zone === 'head' || zone === 'thorax' || zone === 'stomach') && destroyed;
  if (killedNow) { killBot(bot, fromPlayer ? S.player : opts.killer || null, zone, weaponId); return; }
  if (fromPlayer && !quiet) {
    zonePopup(`${zone === 'head' ? '★ ' : ''}${ZONE_NAMES[zone]} · ${Math.round(dmg)} УРОН ×${ZONE_MULT[zone].toFixed(1)}${absorbed > 0 ? ' · БРОНЯ' : ''}${destroyed ? ' · РАЗРУШЕНО' : ''}`, false, 1150);
    hitmarker(zone === 'head' ? 'head' : (absorbed > 0 ? 'armor' : 'hit')); audio.hitmarker(zone === 'head' ? 'head' : 'hit');
    addHitLog(`<b>${bot.callsign}</b> · ${ZONE_NAMES[zone]} <span class="dmg">−${Math.round(dmg)}</span>${absorbed > 0 ? ' · БРОНЯ' : ''}${zone === 'head' ? ' · ХЕДШОТ' : ''}`, zone === 'head' ? 'head' : '');
  }
  if (dir && !quiet) chunkBlood(bot, hitPoint, dir);
}
function chunkBlood(bot, point, dir) {
  for (let i = 0; i < 3; i++) {
    _v1.set(dir.x * rand(.4, 1.8) + rand(-.6, .6), rand(.2, 1.2), dir.z * rand(.4, 1.8) + rand(-.6, .6));
    spawnPuff(point, i ? 0x7a0f0a : 0xa1160e, { kind: 'blood', scale: .16 + i * .05, life: .35 + i * .08, vx: _v1.x, vy: _v1.y, vz: _v1.z, grav: -4.2, grow: 2.8 });
  }
}

function damagePlayer(zone, rawDmg, attacker, cause = 'shot') {
  const p = S.player;
  if (!p.alive || S.over || p.paused) return;
  if (p.spawnProtect > 0) { return; }
  const body = p.body; let dmg = rawDmg, absorbed = 0;
  if (zone === 'thorax' || zone === 'stomach') {
    if (body.armor > 0) { absorbed = Math.min(body.armor, dmg * .45); body.armor -= absorbed; dmg -= absorbed; }
  } else if (zone === 'head') {
    if (body.armorHead > 0) { absorbed = Math.min(body.armorHead, dmg * .35); body.armorHead -= absorbed; dmg -= absorbed; }
  }
  body.cur[zone] = Math.max(0, body.cur[zone] - dmg);
  let rate = BLEED_RATE[zone] * (.7 + dmg / 50);
  const destroyed = body.cur[zone] <= 0;
  if (destroyed) rate = Math.max(rate, (zone === 'legL' || zone === 'legR' || zone === 'armL' || zone === 'armR') ? 1.35 : .95);
  if (body.bleeding[zone] < 0.0001 && rate > .05) body.bleeding[zone] = rate; else body.bleeding[zone] += rate * .65;
  p.pain = Math.min(100, p.pain + dmg * .62 + (zone === 'head' ? 18 : 0));
  S.dmgFlash = Math.min(1, S.dmgFlash + .3 + dmg * .012);
  p.shake = Math.min(1.6, p.shake + .2 + dmg * .014); p.hurtT = 0;
  if (attacker && attacker.pos) addDamageDir(attacker.pos.x, attacker.pos.z);
  S.lastZoneHit = zone;
  if (absorbed > 1) audio.armorRicochet(); else audio.fleshImpact();
  const gruntKind = (dmg > 38 || destroyed || zone === 'head') ? 'heavy' : 'hit';
  audio.grunt(gruntKind, clamp(.65 + dmg / 75, .6, 1.2));
  // всплывающая информация о ранении
  zonePopup(`РАНЕНИЕ: ${ZONE_NAMES[zone]} −${Math.round(dmg)}${absorbed > 1 ? ` · БРОНЯ −${Math.round(absorbed)}` : ''}${destroyed ? ' · ОТКАЗ' : ''}`, true, 1400);
  // голосовая реакция
  let line = null;
  if (zone === 'legL' || zone === 'legR') { if (destroyed || Math.random() < .55) line = choose(PLAYER_LINES.leg); }
  else if (zone === 'armL' || zone === 'armR') { if (destroyed || Math.random() < .4) line = choose(PLAYER_LINES.arm); }
  if (!line && (dmg > 30 || destroyed)) line = choose(zone === 'head' ? PLAYER_LINES.head : PLAYER_LINES.heavy);
  if (!line && Math.random() < .55) line = choose(PLAYER_LINES.hit);
  if (line) playerSay(line, { grunt: gruntKind, gruntLevel: 1, gap: dmg > 28 ? 1.25 : 2.3, dur: 2100 });
  else if (S.time - p.lastGrunt > 1.0) { p.lastGrunt = S.time; }
  // смерть / критические состояния
  if (body.cur.head <= 0) return killPlayer(attacker, 'ГОЛОВА · СМЕРТЕЛЬНОЕ РАНЕНИЕ', zone, cause);
  if (body.cur.thorax <= 0) return killPlayer(attacker, 'ГРУДНАЯ КЛЕТКА · СМЕРТЕЛЬНОЕ РАНЕНИЕ', zone, cause);
  if (body.cur.stomach <= 0) {
    body.bleeding.stomach = Math.max(body.bleeding.stomach, 1.15);
    p.pain = Math.min(100, p.pain + 18);
    showCenter('ЖИВОТ · СИЛЬНОЕ ВНУТРЕННЕЕ КРОВОТЕЧЕНИЕ', 2200, '#ff8f84');
  }
  if (body.cur.armL <= 0 && body.cur.armR <= 0) showCenter('ОБЕ РУКИ ОТКАЗАЛИ — ВЫ НЕ МОЖЕТЕ ДЕРЖАТЬ ОРУЖИЕ', 2600, '#ff8f84');
  checkDowned();
}

function checkDowned() {
  const p = S.player;
  const was = p.downed;
  p.downed = p.body.cur.legL <= 0 && p.body.cur.legR <= 0;
  if (p.downed && !was) {
    p.stance = 'prone'; p.pain = Math.min(100, p.pain + 14); p.ads = 0;
    showCenter('НИЖНИЕ КОНЕЧНОСТИ ОТКАЗАЛИ — ВЫ НЕ МОЖЕТЕ ВСТАТЬ', 3200, '#ff8f84');
    playerSay(choose(PLAYER_LINES.downed), { grunt: 'heavy', force: true, gap: 0, dur: 2900 });
    addHitLog('НИЖНИЕ КОНЕЧНОСТИ ОТКАЗАЛИ · ТОЛЬКО ПОЛЗТИ', 'kill');
  } else if (!p.downed && was) {
    showCenter('ВЫ СНОВА МОЖЕТЕ ВСТАВАТЬ', 1600, '#a8f0b2');
  }
}

function killPlayer(attacker, reason, zone, cause = 'shot') {
  const p = S.player; if (!p.alive) return;
  p.alive = false; p.deadT = 0; p.deadReason = reason; p.respawnT = 5.8; p.ads = 0; p.triggerHeld = false; p.reloadT = 0; p.medBusy = 0; p.medKind = '';
  S.tickets.alpha = Math.max(0, S.tickets.alpha - 1); S.stats.deaths++; p.deaths++;
  el.crosshair.classList.add('hide');
  const kname = attacker && attacker.callsign ? attacker.callsign : (cause === 'blast' ? 'ВЗРЫВ' : 'КРОВОТЕЧЕНИЕ');
  const wname = attacker && attacker.weaponName ? attacker.weaponName : (cause === 'blast' ? 'ОСКОЛКИ / ВЗРЫВ' : attacker ? 'АК-74М' : 'КРОВЬ');
  const zshort = zone ? ZONE_NAMES[zone].split(' ')[0] : 'КРОВЬ';
  addKillFeed(kname, wname, 'ОПЕРАТОР 04', true, zshort);
  el.downOverlay.classList.add('on'); el.downReason.textContent = reason; S.timers.down = 0;
  el.downStats.innerHTML = `УБИТ: <b>${kname}</b> · ${attacker || cause === 'blast' ? (wname || 'ОГОНЬ ПРОТИВНИКА') : 'ПОТЕРЯ КРОВИ'}<br>УБИТО В БОЮ: ${S.stats.kills} · ПОПАДАНИЙ: ${S.stats.hits}`;
  const last = choose(['А-а-а-а...', 'Не... не так...', 'Мама...', 'Только не так...']);
  playerSay(last, { force: true, grunt: 'death', gap: 0, dur: 3000, pitch: .62, rate: .82, volume: 1 });
  S.radioCooldown = S.time + 1.2;
  if (S.tickets.alpha <= 0) S.pendingEnd = 1.3;
}

// ============================================================
// AI БОЙЦОВ
// ============================================================
const _tmpA = V3(), _tmpB = V3(), _tmpC = V3();
function wrapPi(a) { return ((a + Math.PI) % TAU + TAU) % TAU - Math.PI; }
function turnTo(cur, target, rate, dt) {
  const d = wrapPi(target - cur), m = rate * dt;
  return cur + clamp(d, -m, m);
}
function resolveCircle(pos, r) {
  for (let it = 0; it < 2; it++) {
    for (const o of world.obstacles) {
      if (pos.x > o.minX - r && pos.x < o.maxX + r && pos.z > o.minZ - r && pos.z < o.maxZ + r) {
        const dl = pos.x - (o.minX - r), dr = (o.maxX + r) - pos.x;
        const dtp = pos.z - (o.minZ - r), db = (o.maxZ + r) - pos.z;
        const m = Math.min(dl, dr, dtp, db);
        if (m === dl) pos.x = o.minX - r; else if (m === dr) pos.x = o.maxX + r;
        else if (m === dtp) pos.z = o.minZ - r; else pos.z = o.maxZ + r;
      }
    }
  }
  const B = world.bounds - 1.2;
  pos.x = clamp(pos.x, -B, B); pos.z = clamp(pos.z, -B, B);
}
function armsUsable() { const c = S.player.body.cur; return c.armL > 0 || c.armR > 0; }

function rebuildRayTargets() {
  S.vehicleHitMeshes = vehicleSystem ? vehicleSystem.getHitMeshes() : [];
  S.rayTargets = world.occluders.concat(S.allHitMeshes, S.vehicleHitMeshes);
}

/** Проверка препятствий для наземной техники (круг радиуса r). */
function pointBlocked(x, z, r = 0, ignore = null) {
  if (Math.abs(x) > world.bounds - 3 - r || Math.abs(z) > world.bounds - 3 - r) return true;
  for (const o of world.obstacles) {
    if (o === ignore) continue;
    if (x > o.minX - r && x < o.maxX + r && z > o.minZ - r && z < o.maxZ + r) return true;
  }
  return false;
}

function weaponLabel(id) {
  return id === 'rpg' ? 'РПГ-7В' : id === 'atgm' ? 'ПТУР «Штурм»' : id === 'nade' ? 'РГД-5' :
    id === 'yak' ? 'ЯкБ-12,7' : id === 'btr' ? 'КПВТ 14,5' : id === 'heliCrash' ? 'КРУШЕНИЕ Ми-24' :
    id === 'btrCrash' ? 'КРУШЕНИЕ БТР-80' : id === 'pm' ? 'ПМ' : id === 'sniper' ? 'СВД' : 'АК-74М';
}

/** Цели-противники для ИИ техники/ракет (обёртки с живыми getter'ами). */
function getEnemies(team) {
  const out = [];
  const wrapBot = bot => ({
    kind: 'bot', ref: bot, team: bot.team, callsign: bot.callsign,
    get pos() { return bot.pos; }, get alive() { return bot.alive; },
    get curSpeed() { return bot.curSpeed || 0; }, get y() { return 1.1; },
  });
  const p = S.player;
  const wrapPlayer = () => ({
    kind: 'player', ref: p, team: 'alpha', callsign: 'ОПЕРАТОР 04',
    get pos() { return p.pos; }, get alive() { return p.alive; },
    get curSpeed() { return p.curSpeed || 0; }, get y() { return (p.camH || 1.5) * .72; },
  });
  const known = team === 'alpha' || team === 'bravo';
  for (const bot of S.bots) {
    if (!bot.alive) continue;
    if (known && bot.team === team) continue;
    out.push(wrapBot(bot));
  }
  if (p && p.alive && (!known || team === 'bravo')) out.push(wrapPlayer());
  return out;
}

function hitPlayer(zone, dmg, attacker, cause = 'shot') {
  if (!S.player || !S.player.alive) return;
  damagePlayer(zone, dmg, attacker, cause);
}

function spawnBlast(x, y, z, R, color = 0xffb060) {
  const b = S.blasts.find(q => !q.active) || S.blasts[0];
  b.active = true; b.life = b.max = .55; b.r = R; b.mesh.position.set(x, Math.max(.4, y), z);
  b.mesh.material.color.setHex(color); b.mesh.scale.setScalar(.4); b.mesh.visible = true;
  b.light.position.set(x, Math.max(.4, y) + 1.2, z); b.light.intensity = 0;
}

/** Полноценный взрыв (РПГ/ПТУР/крушение техники): урон бойцам, игроку и технике. */
function explode(x, y, z, opts = {}) {
  const R = opts.radius || 9, base = opts.damage || 100, team = opts.team || null, fromPlayer = !!opts.fromPlayer;
  const cy = Math.max(y, .4);
  spawnBlast(x, cy, z, R, opts.color || 0xffb060);
  audio.explosion(dist2(x, z, S.player.pos.x, S.player.pos.z));
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * TAU;
    spawnPuff(_v1.set(x + Math.cos(a) * rand(.5, 2.6), cy + rand(.2, 1.8), z + Math.sin(a) * rand(.5, 2.6)), i % 3 ? 0x6d655a : 0xffc276,
      { kind: i % 3 ? 'smoke' : 'dust', scale: rand(1.0, 1.9), life: rand(.6, 1.2), vx: Math.cos(a) * rand(1, 3.6), vy: rand(.5, 2.6), vz: Math.sin(a) * rand(1, 3.6), grav: -.4, grow: 2.8 });
  }
  const defaultKiller = { callsign: team === 'bravo' ? 'ВСУ' : team === 'alpha' ? 'ДОЛГ' : 'ВЗРЫВ', pos: { x, z }, weaponName: weaponLabel(opts.weapon) };
  const killerObj = opts.killer && opts.killer.callsign ? opts.killer : defaultKiller;
  // бойцы
  for (const bot of S.bots) {
    if (!bot.alive) continue;
    const d = Math.hypot(x - bot.pos.x, z - bot.pos.z);
    if (d > R) continue;
    const dy = Math.abs((bot.pos.y || 0) + 1.05 - cy);
    const dist3 = Math.hypot(d, dy);
    if (dist3 > R * 1.15) continue;
    if (!hasLOS(x, z, bot.pos.x, bot.pos.z, world.obstacles)) continue;
    const fall = 1 - clamp(dist3 / (R * 1.1), 0, 1);
    const friendly = team && bot.team === team;
    const mult = friendly ? .3 : 1;
    const pl = fromPlayer && !friendly;
    const zone = choose(['thorax', 'thorax', 'stomach', 'legL', 'legR', 'armL', 'armR', 'head']);
    const dmg = (base * .38 + base * .72 * fall) * mult;
    if (dmg < 4) continue;
    hitBot(bot, zone, dmg, opts.weapon || 'nade', _v1.set(bot.pos.x, 1.1, bot.pos.z), _tmpA.set(bot.pos.x - x, 0, bot.pos.z - z).normalize(), pl, true, { killer: pl ? S.player : killerObj });
    if (bot.alive && fall > .35) {
      hitBot(bot, choose(['legL', 'legR', 'armL', 'armR']), (10 + 34 * fall) * mult, opts.weapon || 'nade',
        _v1.set(bot.pos.x, .8, bot.pos.z), _tmpB.set(0, 1, 0), pl, true, { killer: pl ? S.player : killerObj });
    }
  }
  // игрок
  const p = S.player;
  if (p && p.alive) {
    const pd = Math.hypot(x - p.pos.x, z - p.pos.z);
    if (pd < R && hasLOS(x, z, p.pos.x, p.pos.z, world.obstacles)) {
      const fall = 1 - clamp(pd / R, 0, 1);
      p.shake = Math.min(2, p.shake + fall * 1.8);
      S.flash = Math.max(S.flash, fall * .55);
      if (p.spawnProtect <= 0) {
        const friendly = team === p.team;
        const pk = friendly ? null : killerObj;
        damagePlayer(choose(['thorax', 'stomach', 'legL', 'legR', 'armL']), (base * .26 + base * .6 * fall) * (friendly ? .35 : 1), pk, 'blast');
      }
      if (pd < 5) addDamageDir(x, z);
    }
  }
  if (team) alertNoise({ x, z }, team, 68);
  // техника (БТР/Ми-24) — через систему техники
  if (vehicleSystem) vehicleSystem.applyExplosion(x, cy, z, R, base, opts);
}

function alertNoise(pos, sourceTeam, radius = 44) {
  for (const b of S.bots) {
    if (!b.alive || b.team === sourceTeam) continue;
    if (dist2(b.pos.x, b.pos.z, pos.x, pos.z) > radius) continue;
    b.alerted = true;
    b.alertPos = { x: pos.x + rand(-2.5, 2.5), z: pos.z + rand(-2.5, 2.5) };
    b.alertedT = Math.max(b.alertedT || 0, S.time + 5);
    if (!b.canSee) b.goalTimer = 0;
  }
}
function alertAllies(b, radius = 16) {
  for (const o of S.bots) {
    if (o === b || !o.alive || o.team !== b.team) continue;
    if (dist2(o.pos.x, o.pos.z, b.pos.x, b.pos.z) > radius) continue;
    o.alerted = true;
    o.alertPos = { x: b.alertPos.x, z: b.alertPos.z };
    o.alertedT = Math.max(o.alertedT || 0, S.time + 4);
    if (!o.canSee) o.goalTimer = 0;
  }
}
function pickZoneWeighted() {
  const r = Math.random();
  if (r < .06) return 'head';
  if (r < .56) return 'thorax';
  if (r < .76) return 'stomach';
  if (r < .83) return 'armL';
  if (r < .90) return 'armR';
  if (r < .95) return 'legL';
  return 'legR';
}

function botPerceive(b) {
  let best = null, bestD = 1e9, bestIsPlayer = false;
  const consider = (t, isP) => {
    if (!t || !t.alive) return;
    const d = dist2(b.pos.x, b.pos.z, t.pos.x, t.pos.z);
    if (d > 58 || d >= bestD) return;
    if (!hasLOS(b.pos.x, b.pos.z, t.pos.x, t.pos.z, world.obstacles)) return;
    if (!(b.alerted || d < 25 || S.time < b.spottedUntil)) return;
    best = t; bestD = d; bestIsPlayer = isP;
  };
  if (b.team === 'bravo') consider(S.player, true);
  for (const o of S.bots) { if (o.alive && o.team !== b.team) consider(o, false); }
  if (best) {
    const wasSeeing = !!b.targetRef && S.time - b.lastSeen < .6;
    const oldTarget = b.targetRef;
    b.targetRef = best; b.targetIsPlayer = bestIsPlayer;
    b.lastSeen = S.time; b.canSee = true; b.spottedUntil = S.time + 2.4;
    b.alertPos = { x: best.pos.x, z: best.pos.z };
    b.alertedT = Math.max(b.alertedT || 0, S.time + 4.5);
    if (!wasSeeing || oldTarget !== best) {
      b.fireCooldown = Math.min(b.fireCooldown, S.time + rand(.22, .58));
      alertAllies(b, 15);
      if (bestIsPlayer && Math.random() < .3 && S.time > S.radioCooldown + 1.5) {
        radioSay(choose(ALPHA_NAMES.filter(n => n !== b.callsign)), choose(RADIO_LINES.spot), .95, 1.16);
      } else if (!bestIsPlayer && b.team === 'bravo' && Math.random() < .1) {
        radioSay(choose(BRAVO_NAMES.filter(n => n !== b.callsign)), choose(['Вижу синих!', 'Контакт!', 'Работаем по цели!', 'Подавить их!']), .82, 1.2);
      }
    }
  } else {
    b.canSee = false;
    if (b.targetRef && !b.targetRef.alive) b.targetRef = null;
    else if (S.time - b.lastSeen > 4.2) b.targetRef = null;
  }
}

function botShoot(b) {
  const target = b.targetRef; if (!target || !target.alive) return;
  const tx = target.pos.x, tz = target.pos.z, dist = Math.hypot(tx - b.pos.x, tz - b.pos.z);
  const my = 1.37;
  const mx = b.pos.x + Math.sin(b.yaw) * 1.14 + Math.cos(b.yaw) * .13;
  const mz = b.pos.z + Math.cos(b.yaw) * 1.14 - Math.sin(b.yaw) * .13;
  spawnBotFlash(_v1.set(mx, my, mz), .85);
  const end = _v2.set(tx, target === S.player ? (S.player.camH || 1.5) * .72 : 1.25, tz);
  const isPlayer = target === S.player;
  let moving = 1.5;
  if (isPlayer) moving = S.player.curSpeed; else if (target.curSpeed) moving = target.curSpeed;
  // средний уровень стрельбы ИИ: заметный разброс, сильнее падает с дистанцией
  let acc = (0.16 + b.skill * 0.34) * (1 - clamp((dist - 8) / 65, 0, .82));
  if (moving > 2) acc *= .72;
  if (isPlayer) {
    if (S.player.stance === 'crouch') acc *= .85;
    else if (S.player.stance === 'prone') acc *= .72;
    if (S.player.ads > .5) acc *= .9;
    if (S.player.spawnProtect > 0) acc *= .5;
  }
  acc *= 1 - clamp(b.pain / 150, 0, .55);
  if (b.moving) acc *= .72;
  if (b.healing) acc *= .55;
  if (S.time - b.hitT < .35) acc *= .45;
  const hit = Math.random() < clamp(acc, .03, .55);
  if (hit) {
    const zone = pickZoneWeighted();
    const dmg = (isPlayer ? 13.5 : 12.5) * rand(.82, 1.18);
    if (isPlayer) damagePlayer(zone, dmg, b, 'shot');
    else hitBot(target, zone, dmg, 'ak', _tmpA.set(tx + rand(-.15, .15), 1.25, tz + rand(-.15, .15)), _tmpC.set(Math.sin(b.yaw), 0, Math.cos(b.yaw)), false, false, { killer: b });
  } else {
    const side = rand(-1, 1) * (1.1 + dist * .035);
    end.x += Math.cos(b.yaw) * side; end.z -= Math.sin(b.yaw) * side; end.y += rand(-.4, .9);
    if (isPlayer) {
      const ex = end.x - S.player.pos.x, ez = end.z - S.player.pos.z;
      const md = Math.hypot(ex, ez);
      if (md < 4.5) audio.whizz(Math.max(2, md));
    }
  }
  spawnTracer(_v1.set(mx, my, mz), end, 0xffcf88, .8, .06);
  audio.shot('ak', dist);
  b.lastShotTime = S.time;
  b.recoil = 1;
  alertNoise(b.pos, b.team, 26);
}

/** Гранатомётчик «Долга» (РПГ-7В) ведёт огонь по бронетехнике и Ми-24 ВСУ. */
function updateBotRpg(b, dt) {
  b.rpgCd = Math.max(0, (b.rpgCd || 0) - dt);
  b.vehicleTargetT = (b.vehicleTargetT || 0) - dt;
  if (b.vehicleTargetT <= 0) {
    b.vehicleTargetT = .5;
    let best = null, bestScore = 1e9;
    for (const v of vehicleSystem.getEnemyVehicles(b.team)) {
      if (v.state !== 'active') continue;
      const d = Math.hypot(v.pos.x - b.pos.x, v.pos.z - b.pos.z);
      if (d > 138 || d < 7) continue;
      if (!hasLOS(b.pos.x, b.pos.z, v.pos.x, v.pos.z, world.obstacles)) continue;
      const sc = d - (v.kind === 'btr' ? 12 : 0);
      if (sc < bestScore) { bestScore = sc; best = v; }
    }
    if (best && best !== b.vehicleTarget) {
      b.vehicleTarget = best;
      if (S.time > (b.lastSpotSay || -99) + 10 && S.time > S.radioCooldown + 2) {
        b.lastSpotSay = S.time;
        radioSay(b.callsign, choose(best.kind === 'heli' ? VEHICLE_LINES.heliSpot : VEHICLE_LINES.btrSpot), .94, 1.14);
      }
    } else if (!best) b.vehicleTarget = null;
  }
  const v = b.vehicleTarget;
  if (!v || v.state !== 'active') return false;
  const vx = v.pos.x, vz = v.pos.z;
  const dist = Math.hypot(vx - b.pos.x, vz - b.pos.z);
  if (dist > 155) { b.vehicleTarget = null; return false; }
  const aimYaw = Math.atan2(vx - b.pos.x, vz - b.pos.z);
  b.yaw = turnTo(b.yaw, aimYaw, 4.6, dt);
  const aimErr = Math.abs(wrapPi(aimYaw - b.yaw));
  if (b.rpgCd <= 0 && dist > 11 && dist < 132 && aimErr < .18 && hasLOS(b.pos.x, b.pos.z, vx, vz, world.obstacles)) {
    const speed = 58, grav = 1.15;
    const flight = dist / speed;
    const lvx = v.kind === 'heli' ? (v.vel ? v.vel.x : 0) : Math.sin(v.yaw || 0) * (v.speed || 0);
    const lvz = v.kind === 'heli' ? (v.vel ? v.vel.z : 0) : Math.cos(v.yaw || 0) * (v.speed || 0);
    const leadX = vx + lvx * flight * .9, leadZ = vz + lvz * flight * .9;
    const targetY = v.kind === 'heli' ? v.pos.y + 1.3 : 1.55;
    const yawJit = rand(-1, 1) * .035;
    const ox = b.pos.x + Math.sin(b.yaw + yawJit) * 1.0, oz = b.pos.z + Math.cos(b.yaw + yawJit) * 1.0;
    const dir = _v1.set(leadX - ox, targetY - 1.47, leadZ - oz);
    dir.y += .5 * grav * flight;
    dir.x += rand(-1.1, 1.1); dir.z += rand(-1.1, 1.1); dir.y += rand(-.8, .8);
    dir.normalize();
    const start = V3(ox, 1.48, oz);
    vehicleSystem.spawnRPG(start, dir, {
      team: b.team, fromPlayer: false, source: b, speed,
      killer: { callsign: b.callsign, pos: { x: b.pos.x, z: b.pos.z }, weaponName: 'РПГ-7В' },
      damage: 235, radius: 11,
    });
    spawnPuff(start, 0xffc46a, { scale: .32, life: .1, vy: .2, grow: 1.6 });
    spawnPuff(V3(ox - Math.sin(b.yaw) * .85, 1.36, oz - Math.cos(b.yaw) * .85), 0x9d968a, {
      kind: 'smoke', scale: .62, life: .75, vx: -Math.sin(b.yaw) * 2.6, vy: .45, vz: -Math.cos(b.yaw) * 2.6, grow: 2.4,
    });
    audio.rpgLaunch?.(dist2(b.pos.x, b.pos.z, S.player.pos.x, S.player.pos.z), false);
    b.rpgCd = rand(6.0, 9.0); b.alerted = true; b.lastShotTime = S.time; b.recoil = 1;
    alertNoise(b.pos, b.team, 42);
  }
  return true;
}

function choosePointGoal(b) {
  let best = null, bestScore = -1e9;
  S.points.forEach((pt, idx) => {
    const dist = dist2(b.pos.x, b.pos.z, pt.x, pt.z);
    let ownAt = 0;
    for (const o of S.bots) if (o !== b && o.alive && o.team === b.team && o.goalId === pt.id) ownAt++;
    let score = -dist * .52 + rand(0, 16);
    if (pt.owner !== b.team) score += 22;
    if (pt.owner === null) score += 9;
    if (pt.contested) score += 12;
    score -= ownAt * 8.5;
    if (b.pref === idx) score += 6;
    if (score > bestScore) { bestScore = score; best = pt; }
  });
  if (!best) best = S.points[0];
  const ang = rand(0, TAU), rad = Math.sqrt(Math.random()) * best.r * .5;
  b.goalId = best.id;
  b.goal = { x: best.x + Math.cos(ang) * rad, z: best.z + Math.sin(ang) * rad };
  b.path = []; b.pathIdx = 0; b.needPath = true; b.pathTimer = 0;
}

function updateBots(dt) {
  let pathBudget = 3;
  for (const b of S.bots) {
    if (!b.alive) {
      b.deadT += dt;
      const k = clamp(b.deadT / .6, 0, 1), ease = 1 - Math.pow(1 - k, 3);
      b.pos.y = .1 * ease;
      b.group.rotation.x = -b.fallDir * 1.45 * ease;
      b.group.rotation.z = (b.fallRoll || 0) * ease;
      b.respawnT -= dt;
      if (b.respawnT <= 0 && S.tickets[b.team] > 0 && S.pendingEnd == null && S.matchTime > 0) respawnBot(b, false);
      continue;
    }
    // кровотечение
    if (b.bleedRate > .01) {
      b.blood -= b.bleedRate * dt * 0.62;
      if (b.blood <= 0) { killBot(b, null, null, 'bleed'); continue; }
    }
    if (b.healCooldown > 0) b.healCooldown -= dt;
    if (!b.healing && b.healCooldown <= 0 && b.bleedRate > .18) {
      b.healing = true; b.healT = 2.8; b.healCooldown = rand(11, 17);
    }
    if (b.healing) {
      b.healT -= dt;
      if (b.healT <= 0) {
        b.healing = false;
        for (const k of ZONE_KEYS) b.body.bleeding[k] = 0;
        b.bleedRate = 0; b.blood = Math.min(100, b.blood + 20); b.pain *= .35;
        b.healCooldown = rand(12, 18);
      }
    }
    // гранатомётчики «Долга» работают по Ми-24 и БТР ВСУ
    if (b.variant === 'rpg' && vehicleSystem && updateBotRpg(b, dt)) {
      b.pos.y = 0; b.moving = false; b.curSpeed = 0;
      b.group.rotation.set(0, b.yaw, 0);
      if (b.model && b.model.rifle) {
        b.recoil = Math.max(0, (b.recoil || 0) - dt * 7.5);
        b.model.rifle.position.z = .3 - b.recoil * .07;
      }
      continue;
    }
    // восприятие
    if (!(b.percT >= 0)) b.percT = rand(0, .25);
    b.percT -= dt;
    if (b.percT <= 0) { b.percT = rand(.2, .34); botPerceive(b); }
    if (b.targetRef && !b.targetRef.alive) { b.targetRef = null; b.canSee = false; }
    if (b.targetRef && S.time - b.lastSeen > 4.2) { b.targetRef = null; b.canSee = false; }
    // цель
    b.goalTimer -= dt;
    if (!b.canSee && b.alertedT > S.time && b.alertPos) {
      if (b.goalId !== 'alert' || dist2(b.goal.x, b.goal.z, b.alertPos.x, b.alertPos.z) > 9) {
        b.goalId = 'alert';
        b.goal = { x: b.alertPos.x, z: b.alertPos.z };
        b.path = []; b.pathIdx = 0; b.needPath = true; b.pathTimer = 0;
      }
    } else if (b.goalId === 'alert') {
      b.goalId = null; b.goalTimer = 0;
    }
    const inAlert = !b.canSee && b.alertedT > S.time && b.alertPos;
    if (b.goalTimer <= 0 && !inAlert) { choosePointGoal(b); b.goalTimer = rand(5, 9); }
    // путь
    b.pathTimer -= dt;
    if (b.needPath || b.pathTimer <= 0) {
      if (pathBudget > 0) {
        pathBudget--;
        b.needPath = false; b.pathTimer = rand(2.8, 5.0);
        if (b.goal) {
          if (dist2(b.pos.x, b.pos.z, b.goal.x, b.goal.z) < 1.6) { b.path = []; b.pathIdx = 0; }
          else { b.path = nav.findPath(b.pos.x, b.pos.z, b.goal.x, b.goal.z); b.pathIdx = 0; }
        }
      } else b.pathTimer = .06;
    }
    // движение и стрельба
    b.moving = false; b.strafeTimer -= dt;
    if (b.healing) { b.curSpeed = 0; }
    else if (b.canSee && b.targetRef) {
      const tx = b.targetRef.pos.x, tz = b.targetRef.pos.z, tr = b.targetRef;
      const dist = Math.hypot(tx - b.pos.x, tz - b.pos.z);
      b.yaw = turnTo(b.yaw, Math.atan2(tx - b.pos.x, tz - b.pos.z), 7.5, dt);
      if (b.strafeTimer <= 0) {
        b.strafeTimer = rand(.6, 1.7); b.strafeDir = choose([-1, 1]);
        b.wantAdvance = Math.random() < (dist > 18 ? .6 : .2);
      }
      const dirx = (tx - b.pos.x) / Math.max(.001, dist), dirz = (tz - b.pos.z) / Math.max(.001, dist);
      let sx = -dirz * b.strafeDir, sz = dirx * b.strafeDir;
      if (b.wantAdvance && dist > 9) { sx += dirx * .7; sz += dirz * .7; }
      else if (dist < 4.5) { sx -= dirx * .8; sz -= dirz * .8; }
      const sl = Math.hypot(sx, sz);
      if (sl > .01) {
        const sp = 1.55 * (b.legsBroken ? .4 : 1) * (.7 + b.skill * .45);
        b.pos.x += sx / sl * sp * dt; b.pos.z += sz / sl * sp * dt;
        resolveCircle(b.pos, .38);
        b.moving = true; b.curSpeed = sp;
      } else b.curSpeed = 0;
      if (b.burstLeft > 0) {
        b.nextShot -= dt;
        if (b.nextShot <= 0) {
          if (tr.alive) botShoot(b);
          b.burstLeft--; b.nextShot = rand(.10, .135);
        }
      } else if (S.time >= b.fireCooldown && dist < 60) {
        b.burstLeft = 2 + Math.floor(rand(0, 3));
        b.nextShot = rand(.04, .16);
        b.fireCooldown = S.time + rand(.85, 1.8) * (1.7 - b.skill * .65) + b.pain * .008;
      }
    } else {
      b.burstLeft = 0;
      let node = (b.path && b.pathIdx < b.path.length) ? b.path[b.pathIdx] : null;
      if (!node && b.goal && dist2(b.pos.x, b.pos.z, b.goal.x, b.goal.z) > 1.15) node = b.goal;
      if (node) {
        const dx = node.x - b.pos.x, dz = node.z - b.pos.z, d = Math.hypot(dx, dz);
        if (d < .7) {
          if (b.path && b.pathIdx < b.path.length) b.pathIdx++;
          b.curSpeed = 0;
        } else {
          b.yaw = turnTo(b.yaw, Math.atan2(dx, dz), 6, dt);
          const sp = (b.alertedT > S.time ? 4.0 : 3.25) * (b.legsBroken ? .45 : 1) * (1 - clamp(b.pain / 220, 0, .3));
          b.pos.x += dx / d * sp * dt; b.pos.z += dz / d * sp * dt;
          resolveCircle(b.pos, .38);
          b.moving = true; b.curSpeed = sp;
        }
      } else { b.curSpeed = 0; b.yaw += Math.sin(S.time * .6 + b.slot * 1.7) * dt * .45; }
    }
    // визуал
    b.pos.y = b.moving ? Math.abs(Math.sin(S.time * 8.5 + b.slot)) * .035 : 0;
    b.group.rotation.y = b.yaw;
    b.group.rotation.x = S.time - b.hitT < .18 ? -.15 : 0;
    b.group.rotation.z = 0;
    if (b.model && b.model.rifle) {
      b.recoil = Math.max(0, (b.recoil || 0) - dt * 7.5);
      b.model.rifle.position.z = .3 - b.recoil * .07;
    }
  }
}

function updatePoints(dt) {
  for (const pt of S.points) {
    let a = 0, b = 0;
    const p = S.player;
    if (p.alive && dist2(p.pos.x, p.pos.z, pt.x, pt.z) <= pt.r) a++;
    for (const bot of S.bots) {
      if (!bot.alive) continue;
      if (dist2(bot.pos.x, bot.pos.z, pt.x, pt.z) <= pt.r) { if (bot.team === 'alpha') a++; else b++; }
    }
    pt.alphaCount = a; pt.bravoCount = b;
    const wasContested = pt.contested;
    pt.contested = a > 0 && b > 0;
    if (!pt.owner && a === 0 && b === 0) {
      pt.control = pt.control > 0 ? Math.max(0, pt.control - dt * .09) : Math.min(0, pt.control + dt * .09);
    } else if (a > 0 && b === 0) {
      if (pt.owner === 'alpha') pt.control = Math.min(1, pt.control + dt * .05);
      else {
        const rate = .12 + Math.min(3, a - 1) * .04;
        pt.control = Math.min(1, pt.control + dt * rate);
        if (pt.control >= 1) capturePoint(pt, 'alpha');
      }
    } else if (b > 0 && a === 0) {
      if (pt.owner === 'bravo') pt.control = Math.max(-1, pt.control - dt * .05);
      else {
        const rate = .12 + Math.min(4, b - 1) * .035;
        pt.control = Math.max(-1, pt.control - dt * rate);
        if (pt.control <= -1) capturePoint(pt, 'bravo');
      }
    } else if (a > 0 && b > 0) {
      pt.control = damp(pt.control, pt.owner === 'alpha' ? 1 : pt.owner === 'bravo' ? -1 : 0, .12, dt);
      if (pt.contested && !wasContested && p.alive && dist2(p.pos.x, p.pos.z, pt.x, pt.z) <= pt.r) {
        showCenter(`ТОЧКА ${pt.id} · БОЙ ВБЛИЗИ`, 1300, '#ffb454');
      }
    }
  }
}

function capturePoint(pt, team) {
  pt.owner = team;
  pt.control = team === 'alpha' ? 1 : -1;
  const p = S.player;
  const inside = p.alive && dist2(p.pos.x, p.pos.z, pt.x, pt.z) <= pt.r + 1;
  if (team === 'alpha') {
    if (inside) { S.stats.captures++; p.captures++; }
    showBanner(`ТОЧКА ${pt.id} ЗАХВАЧЕНА`, pt.label, 'blue', 2600);
    audio.beep(920, .09, .11);
    addHitLog(`ТОЧКА <b>${pt.id}</b> · ${pt.label} — КОНТРОЛЬ СИНИХ`, 'kill');
    if (inside) playerSay(choose(PLAYER_LINES.order), { gap: 5, dur: 1600 });
    else radioSay('СОКОЛ', choose(RADIO_LINES.capture), .96, 1.12);
  } else {
    showBanner(`ТОЧКА ${pt.id} ПОТЕРЯНА`, pt.label, 'red', 2600);
    audio.beep(280, .16, .12);
    addHitLog(`ТОЧКА <b>${pt.id}</b> · ${pt.label} — ЗАХВАЧЕНА КРАСНЫМИ`, 'kill');
    radioSay('СОКОЛ', choose(RADIO_LINES.lost), .92, 1.16);
  }
}

// ============================================================
// ИГРОК: ОРУЖИЕ, ЛЕЧЕНИЕ, ГРАНАТЫ, СОСТОЯНИЕ
// ============================================================
function switchWeapon(id) {
  const p = S.player;
  if (!p.alive || id === p.current || !WEAPONS[id] || (p.switchT || 0) > 0) return;
  p.current = id; p.reloadT = 0; p.reloadStage = 0; p.reloadTotal = 1;
  p.ads = Math.min(p.ads, .35); p.triggerHeld = false; p.fireT = Math.max(p.fireT, .28);
  p.switchT = .36; p.bloom = 0;
  vm.setWeapon(id);
  audio.reload('out');
}
function cycleWeapon(dir) {
  const p = S.player; const order = ['ak', 'pm', 'rpg'];
  const i = order.indexOf(p.current);
  switchWeapon(order[(i + (dir >= 0 ? 1 : -1) + order.length) % order.length]);
}
function startReload() {
  const p = S.player; if (!p.alive) return;
  if (!armsUsable()) { showCenter('РУКИ НЕ ДЕЙСТВУЮТ — ПЕРЕЗАРЯДКА НЕВОЗМОЖНА', 1800, '#ff8f84'); return; }
  if (p.reloadT > 0 || p.medBusy > 0 || p.switchT > 0) return;
  const w = WEAPONS[p.current], st = p.weapons[p.current];
  if (st.ammo >= w.mag) return;
  if (st.reserve <= 0) { showCenter('ЗАПАСНЫХ МАГАЗИНОВ НЕТ', 1300, '#ffb0a8'); return; }
  p.reloadT = w.reload; p.reloadTotal = w.reload; p.reloadStage = 0;
  audio.reload('mag');
  if (Math.random() < .35) playerSay(choose(PLAYER_LINES.reload), { gap: 7, dur: 1500 });
}

function fireShot() {
  const p = S.player, w = WEAPONS[p.current], st = p.weapons[p.current];
  if (!p.alive || p.reloadT > 0 || p.medBusy > 0 || (p.switchT || 0) > 0) return;
  if (!armsUsable()) {
    showCenter('ОБЕ РУКИ ОТКАЗАЛИ — ВЫ НЕ МОЖЕТЕ ДЕРЖАТЬ ОРУЖИЕ', 2300, '#ff8f84');
    return;
  }
  if (st.ammo <= 0) {
    audio.dryFire();
    if (st.reserve > 0) startReload();
    else showCenter('БОЕПРИПАСЫ КОНЧИЛИСЬ', 1200, '#ffb0a8');
    return;
  }
  // ---- РПГ-7В: реактивная граната ----
  if (p.current === 'rpg') {
    st.ammo--; p.shots++; S.stats.shots++;
    p.fireT = 60 / w.rpm;
    p.recoilP += w.recoilP; p.recoilY += rand(-w.recoilY, w.recoilY);
    p.recoilKick = Math.min(1.5, p.recoilKick + w.kick);
    p.shake = Math.min(1.9, p.shake + .6);
    S.flash = Math.min(1, S.flash + .14);
    camera.getWorldDirection(_v1);
    const dir = _v1.clone();
    const muzzle = _tmpA.copy(camera.position).addScaledVector(dir, .85); muzzle.y -= .16;
    if (vehicleSystem) vehicleSystem.spawnRPG(muzzle, dir, {
      team: p.team, fromPlayer: true, source: p, speed: 58,
      killer: { callsign: 'ОПЕРАТОР 04', pos: p.pos, weaponName: 'РПГ-7В' },
      damage: 240, radius: 11.5,
    });
    spawnPuff(muzzle, 0xffc46a, { scale: .36, life: .12, vy: .2, grow: 1.8 });
    for (let i = 0; i < 5; i++) {
      _tmpB.copy(camera.position).addScaledVector(dir, -rand(.6, 1.5));
      spawnPuff(_tmpB, i ? 0x8d867b : 0xd8c7a6, {
        kind: 'smoke', scale: rand(.4, .8), life: rand(.55, 1.0),
        vx: -dir.x * rand(2.6, 5.2) + rand(-.5, .5), vy: rand(.2, 1.0), vz: -dir.z * rand(2.6, 5.2) + rand(-.5, .5), grow: 2.5,
      });
    }
    vm.fireFlash();
    audio.rpgLaunch?.(0, true);
    alertNoise(p.pos, p.team, 82);
    if (Math.random() < .7) playerSay(choose(PLAYER_LINES.rocket), { gap: 2, dur: 1200, pitch: .76, rate: 1.08 });
    if (st.ammo === 0 && st.reserve > 0) showCenter('РПГ РАЗРЯЖЕН · R — ПЕРЕЗАРЯДКА', 1100, '#ffcf8a');
    return;
  }
  st.ammo--; p.shots++; S.stats.shots++;
  p.fireT = 60 / w.rpm;
  p.bloom = Math.min(2.4, p.bloom + (w.id === 'ak' ? .26 : .42));
  const stanceRec = p.stance === 'prone' ? .62 : p.stance === 'crouch' ? .82 : 1;
  const adsRec = 1 - p.ads * .3;
  p.recoilP += w.recoilP * stanceRec * adsRec * (1 + p.pain * .0035);
  p.recoilY += rand(-w.recoilY, w.recoilY) * adsRec * (1 + p.pain * .003);
  p.recoilKick = Math.min(1.2, p.recoilKick + w.kick * (1 - p.ads * .35));
  p.shake = Math.min(1.4, p.shake + .09);
  S.flash = Math.min(1, S.flash + .035);
  audio.shot(p.current, 0, true);
  vm.fireFlash(); vm.ejectCasing();
  // направление с разбросом
  camera.getWorldDirection(_v1);
  const spreadDeg = Math.max(.04,
    (p.ads > .5 ? w.spreadAds : w.spreadHip) +
    p.bloom * (p.ads > .5 ? .22 : .68) +
    clamp(p.curSpeed / 4.6, 0, 1.5) * w.spreadMove +
    (p.stance === 'prone' ? -.22 : p.stance === 'crouch' ? -.12 : 0) +
    p.pain * .0055 +
    (p.downed ? .45 : 0) +
    (p.body.cur.armL <= 0 || p.body.cur.armR <= 0 ? 1.35 : 0) +
    (p.switchT > 0 ? 1.2 : 0));
  const spr = spreadDeg * Math.PI / 180;
  const baseDir = _v1.clone();
  const right = _tmpA.set(1, 0, 0).applyQuaternion(camera.quaternion);
  const up = _tmpB.set(0, 1, 0).applyQuaternion(camera.quaternion);
  const ang = Math.random() * TAU, rr = Math.sqrt(Math.random()) * spr;
  const dir = baseDir.addScaledVector(right, Math.cos(ang) * rr).addScaledVector(up, Math.sin(ang) * rr).normalize();
  raycaster.set(camera.position, dir); raycaster.far = w.range;
  const hits = raycaster.intersectObjects(S.rayTargets, false);
  let end = _tmpC.copy(camera.position).addScaledVector(dir, w.range);
  for (const h of hits) {
    const ud = h.object.userData || {};
    const bot = ud.bot;
    if (bot) {
      if (!bot.alive) continue;
      if (bot.team === 'alpha') continue;
      const zone = ud.zone || 'thorax';
      const fall = 1 - clamp((h.distance - 42) / (w.range - 42), 0, 1) * .35;
      end.copy(h.point);
      hitBot(bot, zone, w.dmg * fall, p.current, h.point, dir, true, false);
      break;
    }
    if (ud.heli) {
      const heli = ud.heli;
      if (!heli || heli.state !== 'active') continue;
      if (ud.heliPart === 'crew' && !(heli.crew[ud.crewRole] && heli.crew[ud.crewRole].alive)) continue;
      end.copy(h.point);
      if (vehicleSystem) vehicleSystem.hitHeli(heli, ud, w.dmg, h.point, dir, {
        fromPlayer: true, weapon: p.current, weaponName: w.name,
        killer: { callsign: 'ОПЕРАТОР 04', pos: p.pos, weaponName: w.name },
      });
      if (h.distance < 80) audio.bulletImpact(h.distance, 'metal');
      break;
    }
    if (ud.btr) {
      const btr = ud.btr;
      if (!btr || btr.state !== 'active') continue;
      end.copy(h.point);
      if (vehicleSystem) vehicleSystem.hitBtr(btr, w.dmg, {
        fromPlayer: true, weapon: p.current, weaponName: w.name, armorMult: .16, point: h.point.clone(),
        killer: { callsign: 'ОПЕРАТОР 04', pos: p.pos, weaponName: w.name },
      });
      spawnPuff(h.point, 0xffd9a0, { scale: .2, life: .24, vx: -dir.x * .8, vy: .3, vz: -dir.z * .8 });
      if (h.distance < 80) audio.bulletImpact(h.distance, 'metal');
      break;
    }
    end.copy(h.point);
    const kind = h.object.material && h.object.material.metalness > .5 ? 'metal' : 'concrete';
    spawnPuff(h.point, kind === 'metal' ? 0xffd9a0 : 0xcbbda4, { scale: .2, life: .28, vx: -dir.x * .8 + rand(-.5, .5), vy: rand(.1, .7), vz: -dir.z * .8 + rand(-.5, .5) });
    spawnPuff(h.point, 0x8b8478, { scale: .12, life: .2, kind: 'dust' });
    if (h.distance < 70) audio.bulletImpact(h.distance, kind);
    break;
  }
  // дульная точка и трассер
  const muzzle = _tmpA.set(.16, -.12, -.82).applyMatrix4(camera.matrixWorld);
  spawnTracer(muzzle, end, 0xffdf9e, .82, .075);
  spawnPuff(muzzle, 0xffd9a0, { scale: .1, life: .12, vx: dir.x * .5, vy: rand(.1, .3), vz: dir.z * .5 });
  alertNoise(p.pos, p.team, 48);
  if (st.ammo === 0 && st.reserve > 0) playerSay('Магазин пуст, перезаряжаю!', { gap: 6, dur: 1400, pitch: .75, rate: 1.1 });
}

async function throwGrenade() {
  const p = S.player; if (!p.alive) return;
  if ((p.grenadeCd || 0) > 0 || p.medBusy > 0) return;
  if (p.grenades <= 0) { showCenter('ГРАНАТ НЕТ', 1100, '#ffb0a8'); return; }
  p.grenades--; p.grenadeCd = 1.35;
  camera.getWorldDirection(_v1);
  const start = _tmpA.copy(camera.position).addScaledVector(_v1, .55);
  start.y -= .12;
  const geo = new THREE.SphereGeometry(.075, 8, 6);
  const mat = new THREE.MeshStandardMaterial({ color: 0x44513a, roughness: .6, metalness: .35, emissive: 0x1b2414, emissiveIntensity: .4 });
  const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = true; mesh.position.copy(start);
  scene.add(mesh);
  S.grenades.push({ mesh, pos: start.clone(), vel: _v1.clone().multiplyScalar(15.5).add(V3(rand(-.5, .5), 4.2, rand(-.5, .5))), fuse: 1.85, team: p.team, ownerIsPlayer: true, spinV: V3(rand(-6, 6), rand(-6, 6), rand(-6, 6)), spin: 0 });
  audio.click(.35, 620, .05);
  p.triggerHeld = false;
}
function updateGrenades(dt) {
  for (let i = S.grenades.length - 1; i >= 0; i--) {
    const g = S.grenades[i];
    g.fuse -= dt;
    g.vel.y -= 16 * dt;
    let nx = g.pos.x + g.vel.x * dt, nz = g.pos.z + g.vel.z * dt;
    // столкновения по осям
    for (const o of world.obstacles) {
      if (nx > o.minX - .1 && nx < o.maxX + .1 && g.pos.z > o.minZ - .1 && g.pos.z < o.maxZ + .1) { g.vel.x *= -.42; nx = g.pos.x; }
      if (nz > o.minZ - .1 && nz < o.maxZ + .1 && g.pos.x > o.minX - .1 && g.pos.x < o.maxX + .1) { g.vel.z *= -.42; nz = g.pos.z; }
    }
    g.pos.x = clamp(nx, -world.bounds + 1, world.bounds - 1);
    g.pos.z = clamp(nz, -world.bounds + 1, world.bounds - 1);
    g.pos.y += g.vel.y * dt;
    if (g.pos.y < .09) {
      g.pos.y = .09;
      if (g.vel.y < -1.6) { g.vel.y = -g.vel.y * .36; audio.click(.18, 380, .04); }
      else g.vel.y = 0;
      g.vel.x *= .72; g.vel.z *= .72;
    }
    g.spin += dt * 9;
    g.mesh.position.copy(g.pos); g.mesh.rotation.set(g.spin, g.spin * .7, g.spin * .4);
    if (g.fuse <= 0) {
      scene.remove(g.mesh); g.mesh.geometry.dispose(); g.mesh.material.dispose();
      S.grenades.splice(i, 1);
      explodeGrenade(g);
    }
  }
}
function explodeGrenade(g) {
  const R = 9.2, cx = g.pos.x, cy = Math.max(g.pos.y, .4), cz = g.pos.z;
  const b = S.blasts.find(x => !x.active) || S.blasts[0];
  b.active = true; b.life = b.max = .55; b.r = R; b.mesh.position.set(cx, cy, cz);
  b.mesh.material.color.setHex(0xffb060); b.mesh.scale.setScalar(.4); b.mesh.visible = true;
  b.light.position.set(cx, cy + 1.2, cz); b.light.intensity = 0;
  audio.explosion(dist2(cx, cz, S.player.pos.x, S.player.pos.z));
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU;
    spawnPuff(_v1.set(cx + Math.cos(a) * rand(.5, 2), cy + rand(.2, 1.4), cz + Math.sin(a) * rand(.5, 2)), i % 3 ? 0x6d655a : 0xffc276, { kind: i % 3 ? 'smoke' : 'dust', scale: rand(.9, 1.6), life: rand(.6, 1.1), vx: Math.cos(a) * rand(1, 3), vy: rand(.5, 2.2), vz: Math.sin(a) * rand(1, 3), grav: -.4, grow: 2.6 });
  }
  // урон бойцам
  for (const bot of S.bots) {
    if (!bot.alive) continue;
    const d = dist2(cx, cz, bot.pos.x, bot.pos.z);
    if (d > R) continue;
    if (!hasLOS(cx, cz, bot.pos.x, bot.pos.z, world.obstacles)) continue;
    const fall = 1 - d / R;
    const zone = choose(['thorax', 'stomach', 'legL', 'legR', 'armL', 'armR']);
    const dmg = (38 + 150 * fall) * (bot.team === g.team ? .35 : 1);
    hitBot(bot, zone, dmg, 'nade', _v1.set(bot.pos.x, 1.1, bot.pos.z), _tmpA.set(bot.pos.x - cx, 0, bot.pos.z - cz).normalize(), g.ownerIsPlayer && bot.team !== g.team, false);
    if (bot.alive && fall > .45 && bot.team !== g.team) {
      // осколки добивают конечности
      hitBot(bot, choose(['legL', 'legR', 'armL', 'armR']), 25 + 35 * fall, 'nade', _v1.set(bot.pos.x, .8, bot.pos.z), _tmpB.set(0, 1, 0), g.ownerIsPlayer, true);
    }
  }
  // урон игроку
  const p = S.player;
  if (p.alive) {
    const pd = dist2(cx, cz, p.pos.x, p.pos.z);
    if (pd < R && hasLOS(cx, cz, p.pos.x, p.pos.z, world.obstacles)) {
      const fall = 1 - pd / R;
      p.shake = Math.min(2, p.shake + fall * 1.4);
      S.flash = Math.max(S.flash, fall * .5);
      if (p.spawnProtect <= 0) damagePlayer(choose(['thorax', 'stomach', 'legL', 'legR', 'armL']), (20 + 95 * fall) * .85, null, 'blast');
      if (pd < 5) addDamageDir(cx, cz);
    }
  }
  if (vehicleSystem) vehicleSystem.applyExplosion(cx, cy, cz, R, 120, { team: g.team, weapon: 'nade', fromPlayer: g.ownerIsPlayer, source: null });
  alertNoise(g.pos, g.team, 55);
}
function updateBlasts(dt) {
  for (const b of S.blasts) {
    if (!b.active) continue;
    b.life -= dt;
    if (b.life <= 0) { b.active = false; b.mesh.visible = false; b.light.intensity = 0; continue; }
    const k = 1 - b.life / b.max;
    b.mesh.scale.setScalar(.4 + b.r * (1 - Math.pow(1 - k, 2)) * .75);
    b.mesh.material.opacity = (1 - k) * .75;
    b.light.intensity = (1 - k) * 16;
  }
}

// ---------- лечение ----------
const MED_NAMES = { bandage: 'БИНТ', tourniquet: 'ЖГУТ', morphine: 'МОРФИН' };
function pickBleedZone(preferLimb = false) {
  const body = S.player.body; let best = null, bestV = .04;
  for (const k of ZONE_KEYS) {
    const v = body.bleeding[k];
    if (v <= .035) continue;
    const limb = k === 'armL' || k === 'armR' || k === 'legL' || k === 'legR';
    let score = v + (preferLimb && limb ? .6 : 0);
    if (body.cur[k] <= 0) score += .4;
    if (score > bestV) { bestV = score; best = k; }
  }
  return best;
}
function startMed(kind) {
  const p = S.player; if (!p.alive) return;
  if (p.medBusy > 0) return;
  if ((p.meds[kind] || 0) <= 0) { showCenter(`${MED_NAMES[kind]} ЗАКОНЧИЛСЯ`, 1300, '#ffb0a8'); return; }
  let zone = null;
  if (kind === 'bandage') {
    zone = pickBleedZone(false);
    if (!zone) { showCenter('КРОВОТЕЧЕНИЯ НЕТ', 1100, '#a8f0b2'); return; }
  } else if (kind === 'tourniquet') {
    zone = pickBleedZone(true);
    if (!zone) { showCenter('КРОВОТЕЧЕНИЯ НЕТ', 1100, '#a8f0b2'); return; }
  } else if (kind === 'morphine') {
    if (p.pain < 14) { showCenter('СИЛЬНОЙ БОЛИ НЕТ', 1100, '#a8f0b2'); return; }
  }
  p.reloadT = 0; p.reloadStage = 0; p.triggerHeld = false; p.ads = 0;
  p.medBusy = kind === 'morphine' ? 1.45 : kind === 'tourniquet' ? 1.9 : 1.65;
  p.medTotal = p.medBusy; p.medKind = kind; p.medZone = zone; p.stepT = 0;
  audio.medUse(kind);
  if (kind === 'bandage') playerSay(choose(PLAYER_LINES.bandage), { gap: 5, dur: 1500 });
  else if (kind === 'morphine') playerSay(choose(PLAYER_LINES.morphine), { gap: 5, dur: 1500 });
  else if (Math.random() < .5) playerSay('Накладываю жгут!', { gap: 5, dur: 1400 });
}
function finishMed() {
  const p = S.player, kind = p.medKind, zone = p.medZone, body = p.body;
  p.medKind = ''; p.medZone = null;
  if ((p.meds[kind] || 0) <= 0) return;
  p.meds[kind]--;
  if (kind === 'bandage') {
    if (zone && body.bleeding[zone] > 0) {
      if (body.bleeding[zone] <= .58) { body.bleeding[zone] = 0; showCenter('КРОВОТЕЧЕНИЕ ОСТАНОВЛЕНО · БИНТ', 1700, '#a8f0b2'); }
      else { body.bleeding[zone] = Math.max(.28, body.bleeding[zone] * .45); showCenter('СИЛЬНОЕ КРОВОТЕЧЕНИЕ · ПОВЯЗКА НЕ ДЕРЖИТ — НУЖЕН ЖГУТ', 2400, '#ffb454'); }
    }
    p.pain = Math.max(0, p.pain - 10);
    audio.click(.3, 900, .04);
  } else if (kind === 'tourniquet') {
    if (zone) body.bleeding[zone] = 0;
    p.pain = Math.max(0, p.pain - 14);
    showCenter('ЖГУТ НАЛОЖЕН · КРОВОТЕЧЕНИЕ ОСТАНОВЛЕНО', 2000, '#a8f0b2');
    audio.click(.4, 700, .06);
  } else if (kind === 'morphine') {
    p.pain = Math.max(4, p.pain - 78); p.morphineT = 55; p.stamina = Math.min(100, p.stamina + 25);
    showCenter('МОРФИН ВВЕДЁН · БОЛЬ СНЯТА', 2000, '#a8f0b2');
  }
  p.totalBleed = ZONE_KEYS.reduce((s, k) => s + body.bleeding[k], 0);
}
function autoMed() {
  const p = S.player; if (!p.alive || p.medBusy > 0) return;
  const body = p.body;
  let worstBleed = 0; for (const k of ZONE_KEYS) worstBleed = Math.max(worstBleed, body.bleeding[k]);
  if (worstBleed > .55 && p.meds.tourniquet > 0) return startMed('tourniquet');
  if (worstBleed > .035 && p.meds.bandage > 0) return startMed('bandage');
  if (p.pain > 42 && p.meds.morphine > 0) return startMed('morphine');
  if (worstBleed > .035 && p.meds.tourniquet > 0) return startMed('tourniquet');
  if (p.pain > 20 && p.meds.morphine > 0) return startMed('morphine');
  showCenter(p.meds.bandage + p.meds.tourniquet + p.meds.morphine <= 0 ? 'ЛЕКАРСТВА ЗАКОНЧИЛИСЬ' : 'СРОЧНОГО ЛЕЧЕНИЯ НЕ ТРЕБУЕТСЯ', 1400, '#ffcf8a');
}

function toggleCrouch() {
  const p = S.player; if (!p.alive) return;
  if (p.downed) { showCenter('НИЖНИЕ КОНЕЧНОСТИ ОТКАЗАЛИ — ВЫ НЕ МОЖЕТЕ ВСТАТЬ', 1900, '#ff8f84'); return; }
  if (p.stance === 'prone') p.stance = 'crouch';
  else if (p.stance === 'crouch') p.stance = 'stand';
  else p.stance = 'crouch';
}
function toggleProne() {
  const p = S.player; if (!p.alive) return;
  if (p.downed) { showCenter('НОГИ НЕ ДЕРЖАТ — ТОЛЬКО ПОЛЗТИ', 1600, '#ff8f84'); return; }
  p.stance = p.stance === 'prone' ? 'stand' : 'prone';
}
function tryJump() {
  const p = S.player; if (!p.alive) return;
  if (p.downed) { showCenter('НОГИ НЕ ДЕРЖАТ — ВЫ МОЖЕТЕ ТОЛЬКО ПОЛЗТИ', 1700, '#ff8f84'); return; }
  if (p.body.cur.legL <= 0 || p.body.cur.legR <= 0) { showCenter('РАНЕНАЯ НОГА НЕ ПОЗВОЛЯЕТ ПРЫГАТЬ', 1500, '#ffb454'); return; }
  if (p.y <= .02 && p.medBusy <= 0 && p.stamina > 8) {
    p.vy = 5.3; p.y = .02; p.stamina = Math.max(0, p.stamina - 8); audio.footstep(.28, true);
  } else if (p.stance !== 'stand') p.stance = 'stand';
}
function radioOrder() {
  const p = S.player; if (!p.alive || S.time < S.orderCooldown) return;
  S.orderCooldown = S.time + 4;
  const line = choose(PLAYER_LINES.order);
  playerSay(line, { gap: 1.5, dur: 1600, pitch: .74, rate: 1.1, force: true });
  const allies = S.bots.filter(b => b.alive && b.team === 'alpha');
  for (const b of allies) {
    // ближайшие союзники получают приказ усилить текущую точку
    const pt = S.points.find(x => x.owner === 'alpha' && x.contested) || S.points[Math.floor(Math.random() * S.points.length)];
    if (pt && Math.random() < .45) {
      const ang = rand(0, TAU), rad = Math.sqrt(Math.random()) * pt.r * .5;
      b.goalId = pt.id; b.goal = { x: pt.x + Math.cos(ang) * rad, z: pt.z + Math.sin(ang) * rad };
      b.goalTimer = rand(5, 8); b.needPath = true; b.pathTimer = 0;
    }
  }
  audio.beep(720, .07, .07);
  setTimeout(() => radioSay('СОКОЛ', 'Принял, работаем!', .96, 1.12), 650);
}
// ---------- обновление игрока ----------
function updateVitals(dt) {
  const p = S.player, body = p.body;
  // радиация
  let rate = .14;
  for (const h of S.hotspots) {
    const d = Math.hypot(p.pos.x - h.x, p.pos.z - h.z);
    if (d < h.r) rate += h.s * 12 * (1 - d / h.r);
  }
  p.radRate = damp(p.radRate, rate, 3, dt);
  p.dose += p.radRate * dt * .0009;
  if (p.dose > 35) p.pain = Math.min(100, p.pain + dt * .12);
  // кровотечение
  let total = 0; for (const k of ZONE_KEYS) total += body.bleeding[k];
  p.totalBleed = total;
  if (total > 0.001) {
    p.blood = Math.max(0, p.blood - total * dt * 1.05);
    p.pain = Math.min(100, p.pain + total * dt * .22);
  }
  if (p.blood <= 0) { killPlayer(null, 'МАССИВНАЯ КРОВОПОТЕРЯ', S.lastZoneHit || null); return; }
  // боль и морфин
  if (p.morphineT > 0) {
    p.morphineT -= dt; p.pain = Math.max(0, p.pain - dt * 4.2);
  } else {
    p.pain = Math.max(0, p.pain - dt * (0.62 + (p.medBusy > 0 ? .25 : 0)));
  }
  // голосовые реакции на состояние
  if (total > .55 && S.time - p.bleedMsgT > 9) {
    p.bleedMsgT = S.time;
    if (Math.random() < .8) playerSay(choose(PLAYER_LINES.bleed), { gap: 0, dur: 1900, pitch: .72, rate: 1.06, grunt: 'pain', gruntLevel: .7 });
  } else if (p.blood < 34 && S.time - p.bleedMsgT > 10) {
    p.bleedMsgT = S.time;
    if (Math.random() < .6) playerSay(choose(['Я теряю сознание... кровь...', 'Ещё немного и всё...', 'Кровь уходит... жгут...']), { gap: 0, dur: 2000, pitch: .68, rate: .98, grunt: 'heavy', gruntLevel: .6 });
  }
  if (p.pain > 78 && S.time - p.painMsgT > 13) {
    p.painMsgT = S.time;
    playerSay(choose(PLAYER_LINES.heavy), { gap: 0, dur: 1900, pitch: .7, rate: 1.02, grunt: 'heavy', gruntLevel: .8 });
  }
}

function updatePlayer(dt) {
  const p = S.player;
  if (!p.alive) {
    p.deadT += dt;
    const rem = Math.max(0, p.respawnT - p.deadT);
    el.respawnTimer.textContent = rem.toFixed(1);
    p.camH = damp(p.camH, .32, 3, dt);
    p.deathRoll = damp(p.deathRoll || 0, 1.3, 2.4, dt);
    camera.position.set(p.pos.x, p.camH + .12, p.pos.z);
    camera.rotation.set(-.18, p.yaw, p.deathRoll);
    camera.fov = damp(camera.fov, Math.min(settings.fov, 70), 4, dt);
    camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
    vm.root.visible = false;
    if (rem <= 0 && S.tickets.alpha > 0 && !S.over && S.pendingEnd == null && S.matchTime > 0) respawnPlayer();
    return;
  }
  if (p.spawnProtect > 0) p.spawnProtect = Math.max(0, p.spawnProtect - dt);
  if (p.fireT > 0) p.fireT -= dt;
  if (p.grenadeCd > 0) p.grenadeCd -= dt;
  if (p.switchT > 0) p.switchT -= dt;
  p.bloom = Math.max(0, p.bloom - dt * (1.7 + p.ads * 1.2));
  // перезарядка
  if (p.reloadT > 0) {
    p.reloadT -= dt;
    const prog = 1 - p.reloadT / p.reloadTotal;
    if (p.reloadStage === 0 && prog > .44) { p.reloadStage = 1; audio.reload('in'); }
    if (p.reloadStage === 1 && prog > .82) { p.reloadStage = 2; audio.reload('out'); }
    if (p.reloadT <= 0) {
      p.reloadT = 0; p.reloadStage = 0;
      const w = WEAPONS[p.current], st = p.weapons[p.current];
      const take = Math.min(w.mag - st.ammo, st.reserve); st.ammo += take; st.reserve -= take;
    }
  }
  // лечение
  if (p.medBusy > 0) {
    p.medBusy -= dt;
    if (p.medBusy <= 0) { p.medBusy = 0; finishMed(); }
  }
  // прицеливание
  const wantAds = (input.ads || input.touchAds) && p.reloadT <= 0 && p.medBusy <= 0 && p.switchT <= 0 && armsUsable() && p.vy === 0;
  p.aiming = wantAds;
  p.ads = damp(p.ads, wantAds ? 1 : 0, 13, dt);
  // ввод движения
  let mx = 0, mz = 0;
  if (keys.KeyW || keys.ArrowUp) mz += 1;
  if (keys.KeyS || keys.ArrowDown) mz -= 1;
  if (keys.KeyD || keys.ArrowRight) mx += 1;
  if (keys.KeyA || keys.ArrowLeft) mx -= 1;
  if (isTouch && el.touch && !el.touch.classList.contains('hidden')) { mx += input.joyX; mz += -input.joyY; }
  const ml = Math.hypot(mx, mz); if (ml > 1) { mx /= ml; mz /= ml; }
  const moving = Math.hypot(mx, mz) > .06;
  const wantFire = input.mouseDown || input.touchFire;
  const sprintKey = keys.ShiftLeft || keys.ShiftRight || (isTouch && input.joyY < -.85 && Math.abs(input.joyX) < .35);
  const canSprint = sprintKey && mz > .25 && !p.downed && p.stance !== 'prone' && !p.aiming && !wantFire && p.reloadT <= 0 && p.medBusy <= 0 && p.stamina > .8 && p.body.cur.legL > 0 && p.body.cur.legR > 0;
  p.sprinting = canSprint;
  p.sprintAmt = damp(p.sprintAmt, canSprint ? 1 : 0, 8, dt);
  if (canSprint) p.stamina = Math.max(0, p.stamina - dt * 11.5);
  else p.stamina = Math.min(100, p.stamina + dt * 8.5 * (1 - p.pain / 230) * (p.blood < 40 ? .68 : 1));
  // скорость
  let speed = p.downed ? 1.15 : p.stance === 'prone' ? .95 : p.stance === 'crouch' ? 2.45 : (p.sprinting ? 6.45 : 4.25);
  if (p.aiming) speed *= .62;
  if (p.medBusy > 0) speed *= .45;
  if (p.reloadT > 0) speed *= .86;
  const fL = p.body.cur.legL > 0 ? lerp(.5, 1, p.body.cur.legL / p.body.max.legL) : .42;
  const fR = p.body.cur.legR > 0 ? lerp(.5, 1, p.body.cur.legR / p.body.max.legR) : .42;
  if (!p.downed) speed *= (fL + fR) / 2;
  speed *= 1 - clamp(p.pain / 160, 0, .28);
  if (p.blood < 35) speed *= lerp(.72, 1, clamp(p.blood / 35, 0, 1));
  // перемещение с коллизиями
  const sy = Math.sin(p.yaw), cy = Math.cos(p.yaw);
  const vx = (-sy * mz + cy * mx) * speed, vz = (-cy * mz - sy * mx) * speed;
  const ox = p.pos.x, oz = p.pos.z;
  if (vx !== 0) { p.pos.x += vx * dt; resolveCircle(p.pos, .36); }
  if (vz !== 0) { p.pos.z += vz * dt; resolveCircle(p.pos, .36); }
  const moved = Math.hypot(p.pos.x - ox, p.pos.z - oz);
  p.curSpeed = dt > 0 ? moved / dt : 0;
  p.moveAmt = damp(p.moveAmt, moving && p.curSpeed > .35 ? 1 : 0, 8, dt);
  // прыжок
  if (p.y > 0 || p.vy > 0) {
    p.vy -= 17 * dt; p.y += p.vy * dt;
    if (p.y <= 0) { p.y = 0; p.vy = 0; audio.footstep(.2, false); }
  }
  // шаги
  if (p.y <= .01 && p.curSpeed > .8) {
    p.stepT -= dt * (p.sprinting ? 1.5 : p.stance === 'prone' || p.downed ? .4 : 1);
    if (p.stepT <= 0) {
      p.stepT = p.stance === 'prone' || p.downed ? .8 : p.sprinting ? .3 : p.stance === 'crouch' ? .56 : .43;
      audio.footstep((p.sprinting ? .3 : .17) * (p.stance === 'crouch' ? .55 : 1), false);
    }
  }
  // камера
  p.bobT += dt * (2.2 + p.curSpeed * 1.55) * (moving ? 1 : .25);
  const leanIn = (keys.KeyE ? 1 : 0) - (keys.KeyQ ? 1 : 0);
  p.leanTarget = (p.downed || p.stance === 'prone') ? 0 : leanIn * (p.aiming ? .65 : 1);
  p.lean = damp(p.lean, p.leanTarget, 9, dt);
  const targetH = p.stance === 'prone' ? .44 : p.stance === 'crouch' ? 1.08 : 1.68;
  p.camH = damp(p.camH, targetH, 11, dt);
  p.recoilP = damp(p.recoilP, 0, 8, dt); p.recoilY = damp(p.recoilY, 0, 8, dt);
  p.recoilKick = damp(p.recoilKick, 0, 11, dt);
  p.shake = Math.max(0, p.shake - dt * 2.6);
  const sh = p.shake * p.shake;
  const shP = (Math.random() - .5) * .045 * sh, shY = (Math.random() - .5) * .045 * sh, shR = (Math.random() - .5) * .08 * sh;
  const bobAmt = clamp(p.curSpeed / 4.5, 0, 1.4) * (1 - p.ads * .85) * (p.y > .02 ? .2 : 1);
  const bobY = Math.abs(Math.sin(p.bobT)) * .035 * bobAmt;
  const bobSide = Math.cos(p.bobT) * .022 * bobAmt * (1 - p.ads * .8);
  const rX = Math.cos(p.yaw), rZ = -Math.sin(p.yaw);
  camera.position.set(p.pos.x + rX * (p.lean * .42 + bobSide), p.camH + p.y + bobY, p.pos.z + rZ * (p.lean * .42 + bobSide));
  const limp = (p.body.cur.legL <= 0 || p.body.cur.legR <= 0) && p.curSpeed > .4 ? .035 * Math.sin(p.bobT * .5) : 0;
  camera.rotation.set(
    p.pitch + p.recoilP + shP + Math.sin(p.bobT) * .0025,
    p.yaw + p.recoilY + shY,
    -p.lean * .12 + shR + limp
  );
  const w = WEAPONS[p.current];
  const targetFov = lerp(settings.fov, w.adsFov, p.ads) + p.sprintAmt * 2.6;
  camera.fov = damp(camera.fov, targetFov, 12, dt);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld(true);
  // оружие от первого лица
  if (vm && vm.root) {
    const swayX = Math.cos(p.bobT * .5) * .012 * bobAmt * (1 - p.ads) + (p.pain / 100) * .002 * Math.sin(S.time * 2.1);
    const swayY = Math.sin(p.bobT) * .014 * bobAmt * (1 - p.ads) + (p.pain / 100) * .003 * Math.cos(S.time * 2.6);
    let px = lerp(.24, 0.0, p.ads) + swayX;
    let py = lerp(-.23, -.145, p.ads) + swayY - bobY * .6 * (1 - p.ads);
    let pz = lerp(-.42, -.27, p.ads) + p.recoilKick * .045;
    let rx = p.recoilKick * .055 + swayY * .6;
    let ry = -p.lean * .045 + swayX * .8;
    let rz = p.lean * .08 + (p.pain / 100) * .012 * Math.sin(S.time * 1.7);
    if (p.reloadT > 0) { const rp = Math.sin((1 - p.reloadT / p.reloadTotal) * Math.PI); py -= rp * .2; rx += rp * .55; rz += rp * .35; }
    if (p.medBusy > 0) { const mp = Math.sin((1 - p.medBusy / p.medTotal) * Math.PI); py -= .28 + mp * .1; rx += .8; pz += .1; }
    if (p.switchT > 0) { const sp = p.switchT / .36; py -= sp * .28; rx += sp * .5; }
    const aL = p.body.cur.armL <= 0, aR = p.body.cur.armR <= 0;
    if (aL && !aR) rz += .3; else if (aR && !aL) rz -= .24;
    if (aL || aR) rx += .05;
    if (p.downed) { py -= .12; rz += .35; rx += .2; }
    vm.root.position.set(px, py, pz); vm.root.rotation.set(rx, ry, rz);
    vm.root.visible = armsUsable();
  }
  if (vm) vm.update(dt);
  // стрельба
  if (wantFire && p.fireT <= 0 && p.reloadT <= 0 && p.medBusy <= 0 && p.switchT <= 0 && (WEAPONS[p.current].auto || !p.triggerHeld)) {
    fireShot();
  }
  p.triggerHeld = wantFire;
  updateVitals(dt);
}

// ---------- эффекты ----------
function updateEffects(dt) {
  for (const t of S.tracers) {
    if (t.life <= 0) continue;
    t.life -= dt;
    if (t.life <= 0) { t.line.visible = false; t.mat.opacity = 0; }
    else t.mat.opacity = (t.life / t.max) * .9;
  }
  for (const it of S.impacts) {
    if (!it.active) continue;
    it.life -= dt;
    if (it.life <= 0) { it.active = false; it.sp.visible = false; continue; }
    it.sp.position.x += it.vel.x * dt; it.sp.position.y += it.vel.y * dt; it.sp.position.z += it.vel.z * dt;
    it.vel.y += it.grav * dt;
    const k = 1 - it.life / it.max;
    it.sp.scale.setScalar((it.kind === 'blood' ? .2 : .22) + (it.grow * k) * .55);
    it.mat.opacity = (1 - k) * .85;
  }
  for (const f of S.botFlashes) {
    if (f.life <= 0) continue;
    f.life -= dt;
    if (f.life <= 0) { f.sp.visible = false; f.mat.opacity = 0; }
    else f.mat.opacity = f.life / .055;
  }
  updateBlasts(dt);
  updateGrenades(dt);
}

// ============================================================
// HUD
// ============================================================
const CHIP_COLORS = { red: 'red', amber: 'amber', blue: 'blue', green: 'green', grey: 'grey' };
let chipsKey = '', pipsWeapon = '', mmBaseReady = false;
function initHudExtras() {
  // шкала патронов
  const buildPips = () => {
    const w = WEAPONS[S.player.current];
    if (pipsWeapon === w.id) return;
    pipsWeapon = w.id;
    let h = '';
    for (let i = 0; i < w.mag; i++) h += '<i></i>';
    el.bulletPips.innerHTML = h;
  };
  S._buildPips = buildPips;
}
function buildMinimapBase() {
  const c = document.createElement('canvas'); c.width = 360; c.height = 360;
  const x = c.getContext('2d'), B = world.bounds, sz = 360;
  const P = v => (v + B) / (2 * B) * sz;
  x.fillStyle = '#0b1210'; x.fillRect(0, 0, sz, sz);
  // сетка
  x.strokeStyle = 'rgba(180,200,170,.07)'; x.lineWidth = 1;
  for (let i = 0; i <= 8; i++) { const v = i / 8 * sz; x.beginPath(); x.moveTo(v, 0); x.lineTo(v, sz); x.moveTo(0, v); x.lineTo(sz, v); x.stroke(); }
  // дороги / покрытие
  for (const hr of world.hardRects) {
    x.fillStyle = 'rgba(170,160,130,.07)';
    x.fillRect(P(hr.x - hr.w / 2), P(hr.z - hr.d / 2), hr.w / (2 * B) * sz, hr.d / (2 * B) * sz);
  }
  // здания
  for (const o of world.obstacles) {
    x.fillStyle = o.kind === 'building' ? 'rgba(122,126,116,.78)' : 'rgba(108,98,82,.66)';
    x.fillRect(P(o.minX), P(o.minZ), Math.max(1, (o.maxX - o.minX) / (2 * B) * sz), Math.max(1, (o.maxZ - o.minZ) / (2 * B) * sz));
  }
  // рамка и север
  x.strokeStyle = 'rgba(236,229,212,.25)'; x.strokeRect(.5, .5, sz - 1, sz - 1);
  x.fillStyle = '#ffb454'; x.font = 'bold 15px monospace'; x.textAlign = 'center';
  x.fillText('С', sz / 2, 16);
  S.mmBase = c; mmBaseReady = true;
}
function drawCompass() {
  const c = el.compass, x = c.getContext('2d'), w = c.width, h = c.height;
  x.clearRect(0, 0, w, h);
  const yawDeg = -S.player.yaw * 180 / Math.PI;
  const heading = ((yawDeg % 360) + 360) % 360;
  const span = 70;
  const pxPerDeg = w / (span * 2);
  const cards = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ'];
  for (let deg = -180; deg <= 540; deg += 5) {
    const d = ((deg - heading + 540) % 360) - 180;
    if (Math.abs(d) > span) continue;
    const px = w / 2 + d * pxPerDeg;
    const distA = clamp(1 - Math.abs(d) / span, 0, 1);
    const major = deg % 45 === 0, mid = deg % 15 === 0;
    x.strokeStyle = `rgba(236,229,212,${.25 + distA * .55})`;
    x.lineWidth = major ? 2 : 1;
    x.beginPath(); x.moveTo(px, h - (major ? 22 : mid ? 16 : 10)); x.lineTo(px, h - 4); x.stroke();
    if (major) {
      const idx = ((deg / 45) % 8 + 8) % 8;
      x.fillStyle = deg % 90 === 0 ? `rgba(255,180,84,${.4 + distA * .6})` : `rgba(236,229,212,${.35 + distA * .55})`;
      x.font = (deg % 90 === 0 ? 'bold 19px' : '13px') + ' "JetBrains Mono", monospace';
      x.textAlign = 'center'; x.fillText(cards[idx], px, 23);
    }
  }
  // центральная отметка
  x.fillStyle = 'rgba(236,229,212,.8)'; x.font = '10px "JetBrains Mono", monospace'; x.textAlign = 'center';
  x.fillText(String(Math.round(heading)).padStart(3, '0') + '°', w / 2, h - 1);
}
function drawMinimap() {
  if (!mmBaseReady) buildMinimapBase();
  const c = el.minimap, x = c.getContext('2d'), sz = 360, B = world.bounds;
  const P = v => (v + B) / (2 * B) * sz;
  x.clearRect(0, 0, sz, sz);
  x.drawImage(S.mmBase, 0, 0);
  for (const pt of S.points) {
    const px = P(pt.x), py = P(pt.z), pr = pt.r / (2 * B) * sz;
    const col = pt.contested ? '#ffb454' : pt.owner === 'alpha' ? '#62b8ff' : pt.owner === 'bravo' ? '#ff5a4e' : '#d3dad2';
    x.strokeStyle = col; x.lineWidth = 1.6; x.globalAlpha = pt.contested ? .55 + .4 * Math.abs(Math.sin(performance.now() / 140)) : .85;
    x.beginPath(); x.arc(px, py, pr, 0, TAU); x.stroke();
    x.globalAlpha = .1; x.fillStyle = col; x.fill(); x.globalAlpha = 1;
    x.fillStyle = col; x.font = 'bold 14px "Russo One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(pt.id, px, py);
  }
  // союзники
  for (const b of S.bots) {
    if (b.team !== 'alpha' || !b.alive) continue;
    x.fillStyle = '#62b8ff'; x.beginPath(); x.arc(P(b.pos.x), P(b.pos.z), 2.6, 0, TAU); x.fill();
  }
  // противники (обнаруженные)
  const p = S.player;
  for (const b of S.bots) {
    if (b.team !== 'bravo' || !b.alive) continue;
    const d = dist2(b.pos.x, b.pos.z, p.pos.x, p.pos.z);
    const visible = S.time < b.spottedUntil || (d < 26 && hasLOS(p.pos.x, p.pos.z, b.pos.x, b.pos.z, world.obstacles));
    if (!visible) continue;
    x.fillStyle = '#ff5a4e'; x.beginPath(); x.arc(P(b.pos.x), P(b.pos.z), 3, 0, TAU); x.fill();
    x.strokeStyle = 'rgba(255,90,78,.5)'; x.lineWidth = 1; x.beginPath(); x.arc(P(b.pos.x), P(b.pos.z), 5.5, 0, TAU); x.stroke();
  }
  // техника ВСУ: Ми-24 и БТР-80
  if (vehicleSystem) {
    for (const h of vehicleSystem.helis) {
      if (h.state === 'respawning') continue;
      const px = P(h.pos.x), py = P(h.pos.z);
      x.save(); x.translate(px, py); x.rotate(-h.yaw);
      x.fillStyle = h.state === 'active' ? '#ff9f43' : '#6b5a44';
      x.strokeStyle = 'rgba(0,0,0,.75)'; x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(0, -8); x.lineTo(7, 5); x.lineTo(0, 2.5); x.lineTo(-7, 5); x.closePath(); x.fill(); x.stroke();
      x.restore();
    }
    for (const b of vehicleSystem.btrs) {
      const px = P(b.pos.x), py = P(b.pos.z);
      x.save(); x.translate(px, py); x.rotate(-b.yaw);
      x.fillStyle = b.state === 'active' ? '#ff7a45' : '#5f4a3a';
      x.strokeStyle = 'rgba(0,0,0,.75)'; x.lineWidth = 1.2;
      x.fillRect(-4.5, -3, 9, 6); x.strokeRect(-4.5, -3, 9, 6);
      x.restore();
    }
  }
  // игрок
  if (p.alive) {
    const px = P(p.pos.x), py = P(p.pos.z);
    x.save(); x.translate(px, py); x.rotate(-p.yaw);
    x.fillStyle = '#ffb454'; x.strokeStyle = 'rgba(0,0,0,.7)'; x.lineWidth = 1.5;
    x.beginPath(); x.moveTo(0, -9); x.lineTo(6, 6); x.lineTo(0, 3); x.lineTo(-6, 6); x.closePath(); x.fill(); x.stroke();
    x.restore();
  }
  x.textBaseline = 'alphabetic';
}
function updateAllyTags() {
  const p = S.player, v = _tmpA, dir = _tmpB;
  camera.getWorldDirection(dir);
  for (const b of S.bots) {
    if (!b.tagEl) continue;
    if (b.team !== 'alpha' || !b.alive || !p.alive) { b.tagEl.style.opacity = '0'; continue; }
    const d = camera.position.distanceTo(b.pos);
    if (d > 75) { b.tagEl.style.opacity = '0'; continue; }
    v.set(b.pos.x, 2.05 + (b.group.rotation.x ? -.1 : 0), b.pos.z);
    const to = _tmpC.set(b.pos.x - camera.position.x, 1.9 - camera.position.y, b.pos.z - camera.position.z);
    if (to.dot(dir) <= 0.1) { b.tagEl.style.opacity = '0'; continue; }
    v.project(camera);
    if (v.z > 1 || v.x < -1.1 || v.x > 1.1 || v.y < -1.1 || v.y > 1.1) { b.tagEl.style.opacity = '0'; continue; }
    const sx = (v.x * .5 + .5) * window.innerWidth, sy = (-v.y * .5 + .5) * window.innerHeight;
    b.tagEl.style.left = sx.toFixed(1) + 'px'; b.tagEl.style.top = sy.toFixed(1) + 'px';
    b.tagEl.style.opacity = clamp(1.15 - d / 70, .25, .95).toFixed(2);
    const body = b.body;
    const hurt = ZONE_KEYS.some(k => body.cur[k] < body.max[k] * .55) || b.bleedRate > .1;
    b.tagEl.classList.toggle('wounded', hurt && !b.healing);
    b.tagEl.classList.toggle('down', b.healing);
  }
}

function updateHudPerFrame() {
  const p = S.player, body = p.body;
  el.damageVignette.style.opacity = clamp(S.dmgFlash * .9, 0, 1).toFixed(2);
  const low = clamp((42 - p.blood) / 42, 0, 1);
  el.bloodOverlay.style.opacity = clamp(low * .72 + Math.min(.3, p.totalBleed * .12) * (p.alive ? 1 : 0), 0, .95).toFixed(2);
  el.flashOverlay.style.opacity = clamp(S.flash * .5, 0, 1).toFixed(2);
  const spreadPx = 8 + (S.player.bloom * 6 + (S.player.curSpeed > 3 ? 4 : 0)) * (1 - S.player.ads * .7) + (armsUsable() ? 0 : 8);
  el.crosshair.style.setProperty('--gap', spreadPx.toFixed(1) + 'px');
  el.crosshair.classList.toggle('ads', p.ads > .55);
  el.crosshair.classList.toggle('hide', !p.alive || p.reloadT > 0 || p.medBusy > 0 || S.over || p.sprinting && p.curSpeed > 3.5);
  el.visorHint.classList.toggle('on', S.phase === 'playing' && !isTouch && !input.locked && !S.over);
  // постобработка
  const u = post.uniforms;
  u.uTime.value = S.time + performance.now() * .001 * .0;
  u.uTime.value = performance.now() * .001;
  u.uDamage.value = clamp(S.dmgFlash, 0, 1);
  u.uPain.value = clamp(p.pain / 100, 0, 1);
  u.uLow.value = clamp((48 - p.blood) / 48, 0, 1);
  u.uFlash.value = clamp(S.flash * .85, 0, 1);
  u.uLens.value = settings.lens ? 1 : 0;
  u.uFilm.value = settings.film ? 1 : 0;
  u.uBlur.value = clamp(p.pain / 100 * .65 + u.uLow.value * .8, 0, 1.5);
  u.uRadial.value = clamp((p.radRate - 2.5) / 45, 0, 1);
  u.uFade.value = S.fade;
  for (const h of S.hotspots) {
    const pulse = .6 + .4 * Math.sin(performance.now() * .003 + h.x);
    h.mat.opacity = .16 + .1 * pulse; h.light.intensity = 1.8 + 1.1 * pulse;
  }
}
function updateVehHud() {
  if (!el.vehStatus || !vehicleSystem) return;
  let html = '';
  const h = vehicleSystem.getHeli();
  if (h) {
    const hp = Math.round(Math.max(0, h.hp) / h.maxHp * 100);
    const st = h.state === 'active' ? 'В БОЮ' : h.state === 'falling' ? 'ПАДАЕТ' : h.state === 'wreck' ? `СБИТ · ${Math.ceil(Math.max(0, h.respawnT))}С` : 'РЕЗЕРВ';
    html += `<div class="veh-row ${h.state === 'active' ? '' : 'down'}">
      <div class="veh-top"><span>Ми-24В</span><span>${st}</span></div>
      <div class="veh-bar"><i style="width:${h.state === 'active' ? hp : 0}%"></i></div>
      <div class="veh-crew"><span class="${h.crew.pilot.alive ? '' : 'dead'}">ПИЛОТ${h.crew.pilot.alive ? '' : ' ✝'}</span><span class="${h.crew.gunner.alive ? '' : 'dead'}">ОПЕРАТОР${h.crew.gunner.alive ? '' : ' ✝'}</span></div>
    </div>`;
  }
  for (const b of vehicleSystem.btrs) {
    const hp = Math.round(Math.max(0, b.hp) / b.maxHp * 100);
    const st = b.state === 'active' ? hp + '%' : (b.state === 'wreck' ? `УНИЧТОЖЕН · ${Math.ceil(Math.max(0, b.respawnT))}С` : 'РЕЗЕРВ');
    html += `<div class="veh-row ${b.state === 'active' ? '' : 'down'}">
      <div class="veh-top"><span>БТР-80</span><span>${st}</span></div>
      <div class="veh-bar btr"><i style="width:${b.state === 'active' ? hp : 0}%"></i></div>
    </div>`;
  }
  if (el.vehStatus._last !== html) { el.vehStatus._last = html; el.vehStatus.innerHTML = html; }
}

function updateHudText() {
  const p = S.player, body = p.body;
  el.recTime.textContent = fmtClock((performance.now() - startTime) / 1000);
  el.matchTimer.textContent = fmtTime(S.matchTime);
  let aAlive = p.alive ? 1 : 0, bAlive = 0;
  for (const b of S.bots) { if (b.alive) { if (b.team === 'alpha') aAlive++; else bAlive++; } }
  el.blueAlive.textContent = aAlive; el.redAlive.textContent = bAlive;
  el.blueAliveSmall.textContent = aAlive; el.redAliveSmall.textContent = bAlive;
  const ta = clamp(S.tickets.alpha / S.maxTickets, 0, 1) * 100, tb = clamp(S.tickets.bravo / S.maxTickets, 0, 1) * 100;
  el.blueTickets.style.width = ta + '%'; el.redTickets.style.width = tb + '%';
  el.blueTicketsNum.textContent = S.tickets.alpha; el.redTicketsNum.textContent = S.tickets.bravo;
  S.points.forEach((pt, i) => {
    const pip = el.pip[i]; if (pip) pip.className = 'pip' + (pt.owner ? ' on ' + (pt.owner === 'alpha' ? 'blue' : 'red') : '');
    const card = el.objectives[i]; if (!card) return;
    const cls = pt.contested ? ' contested' : '';
    const teamCls = pt.control > .02 || pt.owner === 'alpha' ? ' blue' : pt.control < -.02 || pt.owner === 'bravo' ? ' red' : '';
    // карточка отражает фактического владельца, либо сторону захвата
    const ownCls = pt.owner === 'alpha' ? ' blue' : pt.owner === 'bravo' ? ' red' : teamCls;
    card.className = 'obj-card' + ownCls + cls;
    let status;
    if (pt.contested) status = `СПОРНАЯ · ${pt.alphaCount} СИНИХ / ${pt.bravoCount} КРАСНЫХ`;
    else if (pt.owner === 'alpha') status = 'КОНТРОЛЬ СИНИХ' + (Math.abs(pt.control) < .99 ? ` · ${Math.round(Math.abs(pt.control) * 100)}%` : '');
    else if (pt.owner === 'bravo') status = 'КОНТРОЛЬ КРАСНЫХ' + (Math.abs(pt.control) < .99 ? ` · ${Math.round(Math.abs(pt.control) * 100)}%` : '');
    else if (pt.control > .02) status = `ЗАХВАТ СИНИХ · ${Math.round(pt.control * 100)}%`;
    else if (pt.control < -.02) status = `ЗАХВАТ КРАСНЫХ · ${Math.round(-pt.control * 100)}%`;
    else status = 'НЕЙТРАЛЬНА';
    if (pt.owner === 'alpha') status += ` · ${pt.alphaCount} СИНИХ`; else if (pt.owner === 'bravo') status += ` · ${pt.bravoCount} КРАСНЫХ`;
    card.querySelector('.obj-status').textContent = status;
    const bar = card.querySelector('.obj-bar i');
    bar.style.left = '0'; bar.style.width = (Math.abs(pt.control) * 100).toFixed(1) + '%';
    bar.style.background = pt.control >= 0 ? 'var(--blue)' : 'var(--red)';
  });
  // схема тела
  for (const k of ZONE_KEYS) {
    const cur = body.cur[k], max = body.max[k], ratio = clamp(cur / max, 0, 1);
    const sev = zoneSeverity(cur, max);
    const svg = el.zoneSvg[k];
    if (svg) svg.setAttribute('class', 'body-zone ' + (cur <= 0 ? 'critical' : sev === 'ok' ? '' : sev));
    const row = el.partRows[k];
    if (row) {
      row.className = 'part-row ' + (cur <= 0 ? 'dead' : sev === 'ok' ? '' : sev);
      row.style.setProperty('--v', ratio.toFixed(3));
      const b = row.querySelector('b'); if (b) b.textContent = Math.round(ratio * 100) + '%';
    }
  }
  el.bloodBar.style.width = clamp(p.blood, 0, 100) + '%';
  el.painBar.style.width = clamp(p.pain, 0, 100) + '%';
  el.staminaBar.style.width = clamp(p.stamina, 0, 100) + '%';
  if (p.totalBleed > .02) { el.bleedMark.classList.add('on'); el.bleedMark.textContent = `КРОВОТЕЧЕНИЕ −${p.totalBleed.toFixed(2)}/С`; }
  else { el.bleedMark.classList.remove('on'); el.bleedMark.textContent = ''; }
  // чипы состояния
  const chips = [];
  if (p.spawnProtect > 0) chips.push(['ЗАЩИТА ' + Math.ceil(p.spawnProtect) + 'С', 'blue']);
  if (p.totalBleed > .55) chips.push(['СИЛЬНОЕ КРОВОТЕЧЕНИЕ', 'red']);
  else if (p.totalBleed > .02) chips.push(['КРОВОТЕЧЕНИЕ', 'red']);
  if (p.downed) chips.push(['НОГИ ОТКАЗАЛИ · НЕ ВСТАТЬ', 'red']);
  else if (body.cur.legL <= 0 || body.cur.legR <= 0) chips.push(['ПЕРЕЛОМ НОГИ', 'amber']);
  if (body.cur.armL <= 0 && body.cur.armR <= 0) chips.push(['РУКИ ОТКАЗАЛИ', 'red']);
  else if (body.cur.armL <= 0 || body.cur.armR <= 0) chips.push(['РАНЕНИЕ РУКИ · РАЗБРОС', 'amber']);
  if (p.pain > 65) chips.push(['СИЛЬНАЯ БОЛЬ ' + Math.round(p.pain) + '%', 'red']);
  else if (p.pain > 30) chips.push(['БОЛЬ ' + Math.round(p.pain) + '%', 'amber']);
  if (p.morphineT > 0) chips.push(['МОРФИН ' + Math.ceil(p.morphineT) + 'С', 'green']);
  if (p.blood < 35) chips.push(['КРИТИЧЕСКАЯ КРОВОПОТЕРЯ', 'red']);
  if (p.stamina < 14) chips.push(['ОДЫШКА', 'amber']);
  if (p.radRate > 3) chips.push(['РАДИАЦИЯ ' + p.radRate.toFixed(1), 'amber']);
  if (p.dose > 20) chips.push(['ОБЛУЧЕНИЕ ' + p.dose.toFixed(1) + ' мЗв', 'amber']);
  if (p.medBusy > 0) chips.push(['ЛЕЧЕНИЕ: ' + MED_NAMES[p.medKind], 'blue']);
  if (p.reloadT > 0) chips.push(['ПЕРЕЗАРЯДКА', 'grey']);
  if (body.cur.head < body.max.head * .35 || body.cur.thorax < body.max.thorax * .35) chips.push(['КРИТИЧЕСКОЕ СОСТОЯНИЕ', 'red']);
  const ck = chips.map(c => c[0] + c[1]).join('|');
  if (ck !== chipsKey) {
    chipsKey = ck;
    el.statusChips.innerHTML = chips.map(c => `<span class="chip ${CHIP_COLORS[c[1]] || 'grey'}">${c[0]}</span>`).join('');
  }
  // подсказка взаимодействия
  let prompt = '';
  if (p.medBusy > 0) {
    const pr = Math.round((1 - p.medBusy / p.medTotal) * 100);
    prompt = `${MED_NAMES[p.medKind]}${p.medZone ? ' · ' + ZONE_NAMES[p.medZone] : ''} · ${pr}%`;
  } else if (p.reloadT > 0) {
    prompt = `ПЕРЕЗАРЯДКА · ${Math.round((1 - p.reloadT / p.reloadTotal) * 100)}%`;
  } else if (p.alive) {
    const pt = S.points.find(q => dist2(p.pos.x, p.pos.z, q.x, q.z) <= q.r);
    if (pt && pt.owner !== 'alpha') prompt = pt.contested ? `ТОЧКА ${pt.id} · БОЙ · ВЫТЕСНИТЕ КРАСНЫХ` : `ТОЧКА ${pt.id} · УДЕРЖИВАЙТЕ ДЛЯ ЗАХВАТА`;
  }
  if (el.interactPrompt.textContent !== prompt) el.interactPrompt.textContent = prompt;
  // оружие
  const w = WEAPONS[p.current], st = p.weapons[p.current];
  if (S._buildPips) S._buildPips();
  if (el.ammo.textContent !== String(st.ammo)) el.ammo.textContent = st.ammo;
  el.ammo.classList.toggle('low', st.ammo <= Math.ceil(w.mag * .2));
  el.reserve.textContent = st.reserve;
  if (el.weaponName.textContent !== w.name) {
    el.weaponName.textContent = w.name; el.weaponClass.textContent = w.cls; el.fireMode.textContent = w.auto ? 'АВТО' : 'ОДИНОЧНЫЙ';
    if (el.weaponCal) el.weaponCal.textContent = w.cal;
  }
  const pips = el.bulletPips.children;
  for (let i = 0; i < pips.length; i++) pips[i].classList.toggle('empty', i >= st.ammo);
  el.medCount.textContent = p.meds.bandage; el.tournCount.textContent = p.meds.tourniquet; el.morphCount.textContent = p.meds.morphine; el.nadeCount.textContent = p.grenades;
  if (el.rpgCount) el.rpgCount.textContent = (p.weapons.rpg.ammo + p.weapons.rpg.reserve);
  const setEq = (slot, count, kind) => {
    const e = el.equip[slot]; if (!e) return;
    e.classList.toggle('empty', count <= 0);
    e.classList.toggle('flash', p.medBusy > 0 && p.medKind === kind);
  };
  setEq('med', p.meds.bandage, 'bandage'); setEq('tourn', p.meds.tourniquet, 'tourniquet'); setEq('morph', p.meds.morphine, 'morphine'); setEq('nade', p.grenades, null);
  const rpgEq = el.equip.rpg;
  if (rpgEq) { rpgEq.classList.toggle('empty', p.weapons.rpg.ammo + p.weapons.rpg.reserve <= 0); rpgEq.classList.toggle('flash', p.current === 'rpg'); }
  // дозиметр
  el.radLevel.textContent = p.radRate.toFixed(2) + ' мкЗв/ч';
  el.radBar.style.width = clamp(p.radRate / 55 * 100, 2, 100).toFixed(1) + '%';
  el.stanceLabel.textContent = !p.alive ? 'БЕЗ СОЗНАНИЯ' : p.downed ? 'ПОЛЗЁТ' : p.stance === 'prone' ? 'ЛЁЖА' : p.stance === 'crouch' ? 'ПРИСЕД' : p.sprinting ? 'БЕГ' : 'СТОЙКА';
  el.exposureLabel.textContent = 'ДОЗА ' + p.dose.toFixed(2) + ' мЗв';
  updateVehHud();
  drawMinimap();
}
// ============================================================
// МАТЧ, МЕНЮ, ПАУЗА, ФИНАЛ
// ============================================================
function resetMatch() {
  const p = S.player;
  S.time = 0; S.matchTime = MATCH_LEN; S.matchLen = MATCH_LEN;
  S.tickets = { alpha: MAX_TICKETS, bravo: MAX_TICKETS };
  S.stats = { kills: 0, deaths: 0, headshots: 0, shots: 0, hits: 0, damage: 0, captures: 0, xp: 0 };
  S.over = false; S.paused = false; S.pendingEnd = null; S.dmgFlash = 0; S.flash = 0; S.fade = 1; S.hitFlash = 0;
  S.lastZoneHit = ''; S.radioCooldown = 0; S.orderCooldown = 0; S.bleedVoiceCooldown = 0;
  S.points = world.pointDefs.map((d, i) => ({ ...d, idx: i, owner: null, control: 0, contested: false, alphaCount: 0, bravoCount: 0 }));
  for (let i = S.grenades.length - 1; i >= 0; i--) { const g = S.grenades[i]; scene.remove(g.mesh); g.mesh.geometry.dispose(); g.mesh.material.dispose(); }
  S.grenades.length = 0;
  for (const t of S.tracers) { t.life = 0; t.line.visible = false; t.mat.opacity = 0; }
  for (const it of S.impacts) { it.active = false; it.sp.visible = false; }
  for (const f of S.botFlashes) { f.life = 0; f.sp.visible = false; }
  for (const b of S.blasts) { b.active = false; b.mesh.visible = false; b.light.intensity = 0; }
  if (vehicleSystem) vehicleSystem.reset();
  for (const bot of S.bots) respawnBot(bot, true);
  p.kills = 0; p.deaths = 0; p.hits = 0; p.shots = 0; p.captures = 0; p.dose = 0; p.radRate = .14;
  p.morphineT = 0; p.switchT = 0; p.reloadStage = 0; p.deathRoll = 0; p.totalBleed = 0;
  respawnPlayer();
  el.killfeed.innerHTML = ''; el.hitLog.innerHTML = ''; el.statusChips.innerHTML = ''; chipsKey = '';
  el.subtitle.innerHTML = ''; el.voiceLine.classList.remove('on'); el.zonePopup.className = ''; el.centerMsg.classList.remove('on'); el.pointBanner.classList.remove('on');
  el.endOverlay.classList.add('hidden'); el.pauseOverlay.classList.add('hidden');
  mmBaseReady = false;
  world.updateCapture(S.points, 0);
}
function renderProfile() {
  const r = rankInfo(profile.xp);
  el.menuProfile.innerHTML = `<span>ЗВАНИЕ <b>${r.name}</b></span><span>XP <b>${profile.xp}</b></span><span>БОЁВ <b>${profile.matches}</b></span><span>ПОБЕД <b>${profile.wins}</b></span><span>УБИТО <b>${profile.kills}</b></span><span>ЛУЧШИЙ БОЙ <b>${profile.bestKills}</b></span>`;
}
function endMatch(reason) {
  if (S.phase === 'over') return;
  S.phase = 'over'; S.over = true; S.paused = false; S.pendingEnd = null;
  clearPlayerInput();
  if (document.pointerLockElement) { try { document.exitPointerLock(); } catch {} }
  el.touch.classList.add('hidden');
  const ptsA = S.points.filter(p => p.owner === 'alpha').length, ptsB = S.points.filter(p => p.owner === 'bravo').length;
  let win;
  if (S.tickets.alpha !== S.tickets.bravo) win = S.tickets.alpha > S.tickets.bravo;
  else if (ptsA !== ptsB) win = ptsA > ptsB;
  else win = S.tickets.bravo <= 0 && S.tickets.alpha > 0;
  const st = S.stats;
  const acc = st.shots > 0 ? Math.round(st.hits / st.shots * 100) : 0;
  const gained = Math.round(st.kills * 24 + st.headshots * 12 + st.captures * 65 + st.hits * 2 + (win ? 170 : 40) + acc * .6 + Math.min(60, Math.floor((MATCH_LEN - S.matchTime) / 12)));
  st.xp = gained;
  profile.matches++; if (win) profile.wins++;
  profile.kills += st.kills; profile.deaths += st.deaths; profile.headshots += st.headshots; profile.captures += st.captures;
  profile.bestKills = Math.max(profile.bestKills || 0, st.kills); profile.xp += gained;
  saveProfile(profile);
  el.endCard.classList.remove('win', 'lose'); el.endCard.classList.add(win ? 'win' : 'lose');
  el.endKicker.textContent = win ? 'ОПЕРАЦИЯ ЗАВЕРШЕНА · УСПЕХ' : 'ОПЕРАЦИЯ ЗАВЕРШЕНА · ПРОВАЛ';
  el.endTitle.textContent = win ? 'ПОБЕДА' : 'ПОРАЖЕНИЕ';
  let sub = win ? 'СИНИЕ УДЕРЖАЛИ ГОРОД' : 'КРАСНЫЕ ЗАХВАТИЛИ ГОРОД';
  if (reason === 'time') sub += ' · ВРЕМЯ ВЫШЛО'; else if (reason === 'tickets') sub += ' · РЕЗЕРВ ИСЧЕРПАН';
  const m = Math.floor(S.matchTime / 60), s = Math.floor(S.matchTime % 60);
  el.endSub.textContent = sub + ` · ${fmtTime(MATCH_LEN - S.matchTime)} В БОЮ`;
  el.endStats.innerHTML = `
    <div class="end-stat"><b>${st.kills}</b><span>ЛИКВИДИРОВАНО</span></div>
    <div class="end-stat"><b>${st.deaths}</b><span>СМЕРТЕЙ</span></div>
    <div class="end-stat"><b>${st.headshots}</b><span>В ГОЛОВУ</span></div>
    <div class="end-stat"><b>${acc}%</b><span>ТОЧНОСТЬ</span></div>
    <div class="end-stat"><b>${st.captures}</b><span>ЗАХВАЧЕНО ТОЧЕК</span></div>
    <div class="end-stat"><b>${Math.round(st.damage)}</b><span>УРОНА НАНЕСЕНО</span></div>
    <div class="end-stat"><b>${ptsA}:${ptsB}</b><span>ТОЧКИ A/B/C</span></div>
    <div class="end-stat"><b>+${gained}</b><span>ОПЫТА ЗА БОЙ</span></div>`;
  const r = rankInfo(profile.xp);
  el.endRankName.textContent = r.name;
  el.endRankXp.textContent = `${profile.xp} XP`;
  el.endRankBar.style.width = (r.pct * 100).toFixed(1) + '%';
  el.endRankNext.textContent = r.next ? `ДО СЛЕДУЮЩЕГО ЗВАНИЯ: ${Math.max(0, r.next - profile.xp)} XP` : 'МАКСИМАЛЬНОЕ ЗВАНИЕ';
  el.endOverlay.classList.remove('hidden');
  el.endOverlay.classList.add('on');
  el.hud.classList.add('hidden');
  vm.root.visible = false;
  audio.stopSpeech();
  if (win) playerSay('Город наш... Мы удержали позиции.', { force: true, gap: 0, dur: 3200, pitch: .72, rate: .98 });
  else playerSay('Мы потеряли город... Отходим.', { force: true, gap: 0, dur: 3000, pitch: .68, rate: .94 });
}

function startGame() {
  audio.init(); audio.resume();
  audio.setVolume(settings.volume); audio.setVoiceEnabled(settings.voice);
  resetMatch();
  el.boot.classList.add('hidden'); el.menu.classList.add('hidden');
  el.helpOverlay.classList.add('hidden'); el.settingsOverlay.classList.add('hidden'); el.endOverlay.classList.add('hidden');
  el.hud.classList.remove('hidden');
  if (isTouch) el.touch.classList.remove('hidden'); else el.touch.classList.add('hidden');
  S.phase = 'playing'; S.paused = false; S.over = false; S.startedOnce = true;
  clearPlayerInput();
  clockLast = performance.now();
  camera.fov = settings.fov; camera.updateProjectionMatrix();
  showCenter('ЗАХВАТИТЕ ТОЧКИ A · B · C', 2600, '#ffcf8a');
  radioSay('СОКОЛ', 'Всем бойцам «Долга»: занять точки A, B и C. Осторожно — у ВСУ БТР и Ми-24!', .94, 1.12);
  playerSay('На связи Оператор 04. Приступаю к захвату.', { force: true, gap: 0, pitch: .74, rate: 1.04, dur: 2100 });
  if (!isTouch) { try { const pr = el.canvas.requestPointerLock && el.canvas.requestPointerLock(); if (pr && pr.catch) pr.catch(() => {}); } catch {} }
}
function pauseGame() {
  if (S.phase !== 'playing') return;
  S.phase = 'paused'; S.paused = true; clearPlayerInput();
  el.pauseOverlay.classList.remove('hidden');
  const st = S.stats;
  el.pauseStats.innerHTML = `<span>ВРЕМЯ <b>${fmtTime(MATCH_LEN - S.matchTime)}</b></span><span>УБИТО <b>${st.kills}</b></span><span>СМЕРТЕЙ <b>${st.deaths}</b></span><span>СИНИЕ <b>${S.tickets.alpha}</b> / КРАСНЫЕ <b>${S.tickets.bravo}</b></span><span>ТОЧКИ <b>${S.points.filter(p => p.owner === 'alpha').length}:${S.points.filter(p => p.owner === 'bravo').length}</b></span>`;
  if (document.pointerLockElement) { S.exitingLock = true; try { document.exitPointerLock(); } catch {} }
  el.touch.classList.add('hidden');
}
function resumeGame() {
  if (S.phase !== 'paused') return;
  S.phase = 'playing'; S.paused = false; S.exitingLock = false;
  el.pauseOverlay.classList.add('hidden'); el.settingsOverlay.classList.add('hidden');
  clearPlayerInput(); clockLast = performance.now();
  if (isTouch) el.touch.classList.remove('hidden');
  else { try { const pr = el.canvas.requestPointerLock && el.canvas.requestPointerLock(); if (pr && pr.catch) pr.catch(() => {}); } catch {} }
}
function quitToMenu() {
  S.phase = 'menu'; S.over = false; S.paused = false; S.pendingEnd = null;
  clearPlayerInput();
  if (document.pointerLockElement) { S.exitingLock = true; try { document.exitPointerLock(); } catch {} }
  el.pauseOverlay.classList.add('hidden'); el.settingsOverlay.classList.add('hidden'); el.endOverlay.classList.add('hidden');
  el.helpOverlay.classList.add('hidden'); el.hud.classList.add('hidden'); el.touch.classList.add('hidden'); el.boot.classList.add('hidden');
  el.menu.classList.remove('hidden');
  vm.root.visible = false;
  audio.stopSpeech();
  profile = loadProfile(); renderProfile();
}

function clearPlayerInput() {
  for (const k in keys) delete keys[k];
  input.mouseDown = false; input.ads = false; input.touchFire = false; input.touchAds = false;
  input.joyX = 0; input.joyY = 0; input.joyId = null; input.lookId = null;
  if (el.joyKnob) el.joyKnob.style.transform = '';
}
function updateMenuCamera(dt) {
  const t = (performance.now() - startTime) / 1000;
  const a = t * .032;
  camera.position.set(Math.sin(a) * 52, 9.5 + Math.sin(t * .08) * 2.2, 28 + Math.cos(a) * 38);
  camera.lookAt(-3 + Math.sin(a * .6) * 7, 4.2, -14);
  if (camera.fov !== 62) { camera.fov = 62; camera.updateProjectionMatrix(); }
  camera.updateMatrixWorld(); camera.updateMatrixWorld(true);
}

function updatePlaying(dt) {
  const p = S.player;
  S.time += dt;
  S.matchTime = Math.max(0, S.matchTime - dt);
  S.stats.time = MATCH_LEN - S.matchTime;
  if (S.pendingEnd != null) {
    S.pendingEnd -= dt;
    if (S.pendingEnd <= 0) { endMatch(S.tickets.bravo <= 0 || S.tickets.alpha <= 0 ? 'tickets' : 'time'); return; }
  }
  if (S.matchTime <= 0) { endMatch('time'); return; }
  updatePlayer(dt);
  if (S.phase !== 'playing') return;
  updateBots(dt);
  if (S.phase !== 'playing') return;
  if (vehicleSystem) vehicleSystem.update(dt);
  if (S.phase !== 'playing') return;
  updatePoints(dt);
  updateEffects(dt);
  S.dmgFlash = Math.max(0, S.dmgFlash - dt * 1.55);
  S.flash = Math.max(0, S.flash - dt * 5.5);
  S.fade = damp(S.fade, 0, 4.5, dt);
  audio.update(dt, clamp(p.radRate / 20, 0, 3), p.alive);
  world.update(dt, S.time, camera);
  world.updateCapture(S.points, S.time);
  updateAllyTags();
  updateHudPerFrame();
  S.hudT -= dt;
  if (S.hudT <= 0) { S.hudT = .085; updateHudText(); }
  drawCompass();
  if (S.pendingEnd == null) {
    if (S.tickets.alpha <= 0) S.pendingEnd = 1.2;
    else if (S.tickets.bravo <= 0) S.pendingEnd = 1.2;
  }
}
// ============================================================
// ГЛАВНЫЙ ЦИКЛ
// ============================================================
let bootDone = false;
function frame(now) {
  requestAnimationFrame(frame);
  if (!renderer || !scene || !camera || !post) return;
  let dt = (now - clockLast) / 1000;
  if (!(dt > 0) || dt > .25) dt = 1 / 60;
  dt = Math.min(dt, .05);
  clockLast = now;
  if (S.phase === 'playing') {
    updatePlaying(dt);
  } else if (S.phase === 'menu' || S.phase === 'boot') {
    updateMenuCamera(dt);
    if (world) {
      world.update(dt, now * .001, camera);
      if (S.points.length) world.updateCapture(S.points, now * .001);
    }
    if (vm && vm.root) vm.root.visible = false;
    if (S.hudT <= 0 && S.points.length) { S.hudT = .2; }
  } else if (S.phase === 'over') {
    updateMenuCamera(dt);
    if (world) world.update(dt, now * .001, camera);
    if (vm && vm.root) vm.root.visible = false;
  }
  // при паузе кадр статичен, но продолжаем рендерить (например, окно настроек)
  post.render(scene, camera);
}

// ============================================================
// ИНИЦИАЛИЗАЦИЯ, НАСТРОЙКИ, ВВОД
// ============================================================
function createPlayerObj() {
  const p = {
    team: 'alpha', callsign: 'ОПЕРАТОР 04', pos: V3(), yaw: 0, pitch: 0, camH: 1.68,
    body: createBody(), blood: 100, pain: 0, stamina: 100, alive: false, spawnProtect: 0,
    stance: 'stand', y: 0, vy: 0, downed: false, ads: 0, aiming: false,
    reloadT: 0, reloadTotal: 1, reloadStage: 0, fireT: 0, bloom: 0,
    medBusy: 0, medTotal: 1, medKind: '', medZone: null, grenadeCd: 0, grenadeBusy: 0,
    triggerHeld: false, deadT: 0, curSpeed: 0, moveAmt: 0, hurtT: 0, stepT: 0, bobT: 0,
    sprintAmt: 0, sprinting: false, dose: 0, radRate: .14, morphineT: 0,
    recoilP: 0, recoilY: 0, recoilKick: 0, shake: 0, lean: 0, leanTarget: 0, switchT: 0, deathRoll: 0,
    totalBleed: 0, paused: false,
    lastVoice: -99, lastHurtVoice: -99, lastGrunt: -99, bleedMsgT: 0, painMsgT: 0, downedMsgT: 0,
    kills: 0, deaths: 0, hits: 0, shots: 0, captures: 0,
    weapons: { ak: { ammo: WEAPONS.ak.mag, reserve: WEAPONS.ak.reserve }, pm: { ammo: WEAPONS.pm.mag, reserve: WEAPONS.pm.reserve }, rpg: { ammo: WEAPONS.rpg.mag, reserve: WEAPONS.rpg.reserve } },
    current: 'ak', grenades: 2, meds: { bandage: 2, tourniquet: 1, morphine: 1 },
  };
  S.player = p;
  return p;
}

function syncSettingsUI() {
  if (el.sensRange) el.sensRange.value = settings.sens;
  if (el.fovRange) el.fovRange.value = settings.fov;
  if (el.volRange) el.volRange.value = settings.volume;
  if (el.sensVal) el.sensVal.textContent = (+settings.sens).toFixed(2);
  if (el.fovVal) el.fovVal.textContent = settings.fov + '°';
  if (el.volVal) el.volVal.textContent = Math.round(settings.volume * 100) + '%';
  if (el.voiceToggle) el.voiceToggle.checked = !!settings.voice;
  if (el.filmToggle) el.filmToggle.checked = !!settings.film;
  if (el.lensToggle) el.lensToggle.checked = !!settings.lens;
  el.qbtns.forEach(b => b.classList.toggle('active', b.dataset.q === settings.quality));
}
function applySettings() {
  saveSettings();
  syncSettingsUI();
  if (audio) { audio.setVolume(settings.volume); audio.setVoiceEnabled(settings.voice); }
  if (post) {
    post.uniforms.uLens.value = settings.lens ? 1 : 0;
    post.uniforms.uFilm.value = settings.film ? 1 : 0;
  }
}
function applyQuality() {
  if (!renderer) return;
  const dpr = window.devicePixelRatio || 1;
  qualityPR = settings.quality === 'low' ? Math.min(dpr, .8) : settings.quality === 'high' ? Math.min(dpr, 1.25) : Math.min(dpr, 1.85);
  renderer.setPixelRatio(qualityPR);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  if (camera) { camera.aspect = window.innerWidth / Math.max(1, window.innerHeight); camera.updateProjectionMatrix(); }
  if (post) post.resize(window.innerWidth, window.innerHeight, qualityPR);
}
function closeSettings() {
  el.settingsOverlay.classList.add('hidden');
  applySettings();
}

function requestLock() {
  if (isTouch) return;
  try {
    const pr = el.canvas.requestPointerLock && el.canvas.requestPointerLock();
    if (pr && pr.catch) pr.catch(() => {});
  } catch {}
}

function bindUI() {
  el.startBtn.addEventListener('click', () => { startGame(); });
  el.againBtn.addEventListener('click', () => { startGame(); });
  el.endMenuBtn.addEventListener('click', () => quitToMenu());
  el.menuSettingsBtn.addEventListener('click', () => { el.settingsOverlay.classList.remove('hidden'); syncSettingsUI(); });
  el.pauseSettingsBtn.addEventListener('click', () => { el.settingsOverlay.classList.remove('hidden'); syncSettingsUI(); });
  el.menuHelpBtn.addEventListener('click', () => el.helpOverlay.classList.remove('hidden'));
  el.helpCloseBtn.addEventListener('click', () => el.helpOverlay.classList.add('hidden'));
  el.settingsCloseBtn.addEventListener('click', closeSettings);
  el.resumeBtn.addEventListener('click', resumeGame);
  el.quitBtn.addEventListener('click', quitToMenu);
  // закрытие модалок по клику на фон
  [el.helpOverlay, el.settingsOverlay].forEach(ov => ov.addEventListener('mousedown', e => { if (e.target === ov) ov.classList.add('hidden'); }));
  // настройки
  el.sensRange.addEventListener('input', () => { settings.sens = +el.sensRange.value; syncSettingsUI(); saveSettings(); });
  el.fovRange.addEventListener('input', () => { settings.fov = +el.fovRange.value; syncSettingsUI(); saveSettings(); });
  el.volRange.addEventListener('input', () => { settings.volume = +el.volRange.value; syncSettingsUI(); audio.setVolume(settings.volume); saveSettings(); });
  el.voiceToggle.addEventListener('change', () => { settings.voice = el.voiceToggle.checked; audio.setVoiceEnabled(settings.voice); saveSettings(); });
  el.filmToggle.addEventListener('change', () => { settings.film = el.filmToggle.checked; saveSettings(); });
  el.lensToggle.addEventListener('change', () => { settings.lens = el.lensToggle.checked; saveSettings(); });
  el.qbtns.forEach(b => b.addEventListener('click', () => { settings.quality = b.dataset.q; syncSettingsUI(); saveSettings(); applyQuality(); }));
  window.addEventListener('resize', () => {
    if (!renderer) return;
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    camera.aspect = window.innerWidth / Math.max(1, window.innerHeight); camera.updateProjectionMatrix();
    if (post) post.resize(window.innerWidth, window.innerHeight, qualityPR);
  });
}

function bindInput() {
  // ---- клавиатура ----
  document.addEventListener('keydown', e => {
    const code = e.code;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(code)) {
      if (S.phase === 'playing' || S.phase === 'paused') e.preventDefault();
    }
    if (code === 'Escape' || code === 'KeyP') {
      if (!el.settingsOverlay.classList.contains('hidden')) {
        if (code === 'Escape') closeSettings();
        return;
      }
      if (!el.helpOverlay.classList.contains('hidden')) {
        if (code === 'Escape') el.helpOverlay.classList.add('hidden');
        return;
      }
      if (S.phase === 'playing') {
        if (code === 'KeyP' || !document.pointerLockElement) { e.preventDefault(); pauseGame(); }
        else { e.preventDefault(); try { document.exitPointerLock(); } catch {} }
      } else if (S.phase === 'paused' && (code === 'KeyP')) { e.preventDefault(); resumeGame(); }
      return;
    }
    if (S.phase !== 'playing') return;
    keys[code] = true;
    if (e.repeat) return;
    switch (code) {
      case 'KeyR': startReload(); break;
      case 'KeyG': throwGrenade(); break;
      case 'Digit1': switchWeapon('ak'); break;
      case 'Digit2': switchWeapon('pm'); break;
      case 'Digit3': switchWeapon('rpg'); break;
      case 'Digit4': startMed('bandage'); break;
      case 'Digit5': startMed('tourniquet'); break;
      case 'Digit6': startMed('morphine'); break;
      case 'KeyF': autoMed(); break;
      case 'KeyC': case 'ControlLeft': toggleCrouch(); break;
      case 'KeyZ': toggleProne(); break;
      case 'Space': tryJump(); break;
      case 'KeyV': radioOrder(); break;
    }
  });
  document.addEventListener('keyup', e => { delete keys[e.code]; });
  // ---- мышь ----
  document.addEventListener('mousemove', e => {
    if (!input.locked || S.phase !== 'playing') return;
    const p = S.player; if (!p || !p.alive) return;
    const sens = .00215 * settings.sens * (p.ads > .5 ? .6 : 1);
    p.yaw -= e.movementX * sens;
    p.pitch = clamp(p.pitch - e.movementY * sens, -1.48, 1.48);
  });
  document.addEventListener('mousedown', e => {
    if (S.phase !== 'playing') return;
    if (!isTouch && !input.locked) return;
    if (e.button === 0) input.mouseDown = true;
    else if (e.button === 2) input.ads = true;
  });
  document.addEventListener('mouseup', e => {
    if (e.button === 0) input.mouseDown = false;
    else if (e.button === 2) input.ads = false;
  });
  document.addEventListener('contextmenu', e => { if (S.phase === 'playing' || S.phase === 'paused') e.preventDefault(); });
  el.canvas.addEventListener('mousedown', () => {
    if (S.phase === 'playing' && !isTouch && !input.locked) requestLock();
  });
  document.addEventListener('wheel', e => {
    if (S.phase !== 'playing' || !input.locked) return;
    cycleWeapon(e.deltaY > 0 ? 1 : -1);
  }, { passive: true });
  document.addEventListener('pointerlockchange', () => {
    input.locked = document.pointerLockElement === el.canvas;
    if (input.locked) { S.lockWas = true; S.exitingLock = false; }
    else {
      const was = S.lockWas; S.lockWas = false;
      input.mouseDown = false; input.ads = false;
      if (was && S.phase === 'playing' && !S.exitingLock && !isTouch) pauseGame();
      S.exitingLock = false;
    }
  });
  document.addEventListener('pointerlockerror', () => { input.locked = false; });
  window.addEventListener('blur', () => {
    for (const k in keys) delete keys[k];
    input.mouseDown = false; input.ads = false;
  });
  if (isTouch) bindTouch();
}

function bindTouch() {
  const jz = el.joyZone, knob = el.joyKnob, lz = el.lookZone;
  if (!jz || !lz) return;
  const joyMove = e => {
    const r = jz.getBoundingClientRect();
    let dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    let dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; }
    input.joyX = dx; input.joyY = dy;
    if (knob) knob.style.transform = `translate(${(dx * 36).toFixed(1)}px,${(dy * 36).toFixed(1)}px)`;
  };
  jz.addEventListener('pointerdown', e => { e.preventDefault(); input.joyId = e.pointerId; try { jz.setPointerCapture(e.pointerId); } catch {} joyMove(e); });
  jz.addEventListener('pointermove', e => { if (input.joyId === e.pointerId) joyMove(e); });
  const joyEnd = e => { if (input.joyId === e.pointerId) { input.joyId = null; input.joyX = 0; input.joyY = 0; if (knob) knob.style.transform = ''; } };
  jz.addEventListener('pointerup', joyEnd); jz.addEventListener('pointercancel', joyEnd);
  let lx = 0, ly = 0;
  lz.addEventListener('pointerdown', e => { e.preventDefault(); input.lookId = e.pointerId; lx = e.clientX; ly = e.clientY; try { lz.setPointerCapture(e.pointerId); } catch {} });
  lz.addEventListener('pointermove', e => {
    if (input.lookId !== e.pointerId) return;
    const p = S.player; if (!p) return;
    const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
    p.yaw -= dx * .0046 * settings.sens;
    p.pitch = clamp(p.pitch - dy * .004 * settings.sens, -1.45, 1.45);
  });
  const lookEnd = e => { if (input.lookId === e.pointerId) input.lookId = null; };
  lz.addEventListener('pointerup', lookEnd); lz.addEventListener('pointercancel', lookEnd);
  const hold = (btn, on, off) => {
    if (!btn) return;
    btn.addEventListener('pointerdown', e => { e.preventDefault(); btn.classList.add('down'); if (on) on(); });
    const end = e => { if (e) e.preventDefault(); btn.classList.remove('down'); if (off) off(); };
    btn.addEventListener('pointerup', end); btn.addEventListener('pointercancel', end); btn.addEventListener('pointerleave', end);
  };
  hold(el.tFire, () => { input.touchFire = true; }, () => { input.touchFire = false; });
  if (el.tAim) el.tAim.addEventListener('pointerdown', e => {
    e.preventDefault();
    input.touchAds = !input.touchAds;
    el.tAim.classList.toggle('down', input.touchAds);
  });
  hold(el.tReload, () => startReload(), null);
  hold(el.tCrouch, () => toggleCrouch(), null);
  hold(el.tJump, () => tryJump(), null);
  hold(el.tNade, () => throwGrenade(), null);
  hold(el.tMed, () => autoMed(), null);
  hold(el.tSwap, () => cycleWeapon(1), null);
}
function initVehicleSystem() {
  const ctx = {
    world, scene, camera,
    get audio() { return audio; },
    getS: () => S,
    getPlayer: () => S.player,
    getEnemies,
    hasLOS: (ax, az, bx, bz) => hasLOS(ax, az, bx, bz, world.obstacles),
    pointBlocked,
    rebuildRayTargets,
    hitPlayer,
    hitBot,
    explode,
    puff: spawnPuff,
    tracer: spawnTracer,
    flash: (pos, scale = 1) => { spawnBotFlash(pos, scale * .8); spawnPuff(pos, 0xffd27a, { scale: .12 * scale, life: .06, vy: 0, grow: 1.3 }); },
    log: addHitLog,
    hitmarker,
    killFeed: addKillFeed,
    center: showCenter,
    showCenter,
    banner: showBanner,
    radioSay,
    playerSay,
    alertNoise,
  };
  vehicleSystem = new VehicleSystem(ctx);
  rebuildRayTargets();
}

function init() {
  try {
    renderer = new THREE.WebGLRenderer({ canvas: el.canvas, antialias: true, powerPreference: 'high-performance' });
    renderer.setClearColor(0x000000, 1);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(settings.fov, window.innerWidth / Math.max(1, window.innerHeight), .05, 700);
    camera.rotation.order = 'YXZ';
    scene.add(camera);
    world = buildWorld(scene);
    nav = new NavGrid(world.bounds, world.navRects, 4);
    raycaster = new THREE.Raycaster();
    const dpr = window.devicePixelRatio || 1;
    qualityPR = settings.quality === 'low' ? Math.min(dpr, .8) : settings.quality === 'high' ? Math.min(dpr, 1.25) : Math.min(dpr, 1.85);
    renderer.setPixelRatio(qualityPR);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    post = createPost(renderer);
    post.resize(window.innerWidth, window.innerHeight, qualityPR);
    vm = createViewmodel(camera);
    vm.root.scale.setScalar(.76);
    vm.root.position.set(.24, -.23, -.42); vm.root.visible = false;
    buildPools();
    addRadioactiveHotspots();
    initVehicleSystem();
    initBots();
    createPlayerObj();
    initHudExtras();
    resetMatch();
    bindUI();
    bindInput();
    syncSettingsUI();
    audio.setVolume(settings.volume); audio.setVoiceEnabled(settings.voice);
    vm.root.visible = false;
    S.phase = 'boot';
    clockLast = performance.now();
    renderProfile();
    const seq = [
      [260, 'ПРОВЕРКА ОПТИКИ BODYCAM 04'],
      [850, 'ЗАГРУЗКА СЕКТОРА 15×15 · ПРИПЯТЬ'],
      [1450, 'СИНХРОНИЗАЦИЯ ЭФИРА · КАНАЛ 04'],
      [1950, 'ЗАПИСЬ НАЧАТА'],
    ];
    seq.forEach(([t, txt]) => setTimeout(() => { if (el.bootText) el.bootText.textContent = txt; }, t));
    setTimeout(() => {
      el.boot.classList.add('hidden');
      if (S.phase === 'boot') { S.phase = 'menu'; S.time = 0; }
      bootDone = true; clockLast = performance.now(); renderProfile();
    }, 2350);
    requestAnimationFrame(frame);
  } catch (err) {
    console.error(err);
    if (el.boot) el.boot.classList.add('hidden');
    if (el.errorBox) { el.errorBox.classList.remove('hidden'); el.errorBox.textContent = 'ОШИБКА ЗАПУСКА: ' + (err && err.message ? err.message : err); }
  }
}
window.__pripyat = {
  S, settings, keys, input,
  get world() { return world; },
  get audio() { return audio; }, get camera() { return camera; }, get vm() { return vm; }, get nav() { return nav; },
  get renderer() { return renderer; }, get post() { return post; }, get vehicleSystem() { return vehicleSystem; },
  startGame, pauseGame, resumeGame, quitToMenu, endMatch, updatePlaying, resetMatch, respawnPlayer,
  damagePlayer, hitPlayer, hitBot, explode, getEnemies, capturePoint, throwGrenade, startMed, autoMed, startReload,
  switchWeapon, cycleWeapon, pickBleedZone, fireShot, rebuildRayTargets,
};
init();
