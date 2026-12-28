import { THREE, $, clamp, save, persist, droneSpec, UPGRADES } from './core.js';

/* ================================================================ screens */
export function showScreen(id) {
  document.querySelectorAll('.screen').forEach(el => el.classList.toggle('hidden', el.id !== id));
  if (id !== 'screen-result' && id !== 'screen-pause') { /* nothing */ }
}
export function hideScreens() { document.querySelectorAll('.screen').forEach(el => el.classList.add('hidden')); }

let fadeTimer = 0;
export function transition(fn) {
  const fade = $('#fade');
  fade.classList.add('on');
  clearTimeout(fadeTimer);
  fadeTimer = setTimeout(() => {
    fn();
    requestAnimationFrame(() => requestAnimationFrame(() => fade.classList.remove('on')));
  }, 290);
}

let toastTimer = 0;
export function toast(msg, ms = 1900) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

/* ================================================================ HUD notices / feed */
let noticeTimer = 0;
export function notice(msg, cls = '', dur = 2.2) {
  const el = $('#osd-notice');
  el.textContent = msg;
  el.className = 'show ' + cls;
  clearTimeout(noticeTimer);
  if (dur > 0) noticeTimer = setTimeout(() => { el.className = cls; }, dur * 1000);
}
export function clearNotice() { const el = $('#osd-notice'); el.className = ''; el.textContent = ''; clearTimeout(noticeTimer); }

export function feed(text, cls = '') {
  const box = $('#hit-feed');
  const el = document.createElement('div');
  el.className = 'feed-item ' + cls;
  el.textContent = text;
  box.appendChild(el);
  while (box.children.length > 5) box.removeChild(box.firstChild);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .4s'; setTimeout(() => el.remove(), 420); }, 4200);
}
export function clearFeed() { $('#hit-feed').innerHTML = ''; }

/* ================================================================ credits / garage */
export function updateCredits() {
  const c = Math.max(0, Math.round(save.credits)).toLocaleString('ru-RU');
  const m = $('#menu-credits'); if (m) m.textContent = c;
  const g = $('#garage-credits'); if (g) g.textContent = c;
}

export function renderGarage() {
  updateCredits();
  const spec = droneSpec();
  const kit = save.kitCount;
  const set = (id, v) => { const e = $(id); if (e) e.textContent = v; };
  set('#stat-batt', `${spec.mah} мАч`);
  set('#stat-flight', `~${Math.round(spec.battSec * 1.35)} с`);
  set('#stat-thrust', `×${(spec.accel / 23.5).toFixed(2)}`);
  set('#stat-blast', `${spec.blast.toFixed(1)} м`);
  set('#stat-kitmax', `${spec.maxDrones} шт.`);
  set('#kit-count', String(kit));
  $('#kit-minus').disabled = kit <= 1;
  $('#kit-plus').disabled = kit >= spec.maxDrones;
  $('#btn-deploy').disabled = kit < 1;

  const list = $('#upgrade-list');
  list.innerHTML = UPGRADES.map(u => {
    const l = save.levels[u.id] || 0, max = u.costs.length;
    const cost = l < max ? u.costs[l] : null;
    const pips = Array.from({ length: max }, (_, k) => `<i class="${k < l ? 'on' : ''}"></i>`).join('');
    let btn;
    if (cost === null) btn = `<button class="up-buy" disabled>МАКСИМУМ</button>`;
    else if (save.credits < cost) btn = `<button class="up-buy" disabled>НУЖНО ${cost}</button>`;
    else btn = `<button class="up-buy" data-buy="${u.id}">УЛУЧШИТЬ · ${cost}</button>`;
    const next = cost === null ? u.stat(l) : u.stat(l + 1);
    return `<div class="up-card">
      <h4>${u.name}<span>${u.tag} · УР. ${l}/${max}</span></h4>
      <p>${u.desc}</p>
      <div class="up-levels">${pips}</div>
      <div class="up-foot"><small>${l < max ? `ДАЛЕЕ: ${next}` : u.stat(l)}</small>${btn}</div>
    </div>`;
  }).join('');

  list.querySelectorAll('[data-buy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.buy;
      const u = UPGRADES.find(x => x.id === id); if (!u) return;
      const l = save.levels[id] || 0, cost = u.costs[l];
      if (cost === undefined || save.credits < cost) { toast('НЕДОСТАТОЧНО РЕСУРСА'); return; }
      save.credits -= cost;
      save.levels[id] = l + 1;
      if (id === 'kit') save.kitCount = droneSpec().maxDrones;
      save.kitCount = clamp(save.kitCount, 1, droneSpec().maxDrones);
      persist(); renderGarage();
      toast(`${u.name} → УРОВЕНЬ ${l + 1}`);
    });
  });
}

/* ================================================================ drone pips */
export function buildPips(kit) {
  const box = $('#drone-pips');
  box.innerHTML = Array.from({ length: kit }, () => '<i></i>').join('');
}
export function updatePips(used, kit) {
  const pips = $('#drone-pips').children;
  for (let i = 0; i < pips.length; i++) {
    pips[i].className = i < used ? 'spent' : (i === used && used < kit ? 'current' : '');
  }
}

/* ================================================================ dead banner */
export function showBanner(title, sub) {
  $('#dead-title').textContent = title;
  $('#dead-sub').textContent = sub;
  $('#dead-banner').classList.remove('hidden');
}
export function hideBanner() { $('#dead-banner').classList.add('hidden'); }

/* ================================================================ target markers */
const _v = new THREE.Vector3();
const markerMap = new Map();
const shortName = v => v.kind === 'tanker' ? 'ГСМ' : v.kind === 'ammo' ? 'СКЛАД БК' : v.kind === 'leopard' ? 'LEOPARD 2A6' : v.kind === 'btr' ? 'БТР-82А' : 'ЦЕЛЬ';

export function clearMarkers() { $('#markers').innerHTML = ''; markerMap.clear(); }
export function buildMarkers(vehicles) {
  clearMarkers();
  const root = $('#markers');
  for (const v of vehicles) {
    const el = document.createElement('div');
    el.className = 'marker';
    el.innerHTML = `<i></i><b>${shortName(v)}</b>`;
    root.appendChild(el);
    markerMap.set(v, { el, label: el.querySelector('b'), name: shortName(v) });
  }
}
export function removeMarker(v) {
  const m = markerMap.get(v); if (!m) return;
  m.el.remove(); markerMap.delete(v);
}
export function updateMarkers(camera, vehicles) {
  const w = window.innerWidth, h = window.innerHeight;
  const narrow = w < 640;
  const gapX = narrow ? 62 : 104, gapY = narrow ? 19 : 22;
  const placed = [];
  // collect visible markers, nearest first, then greedily declutter overlapping labels
  const items = [];
  for (const v of vehicles) {
    const m = markerMap.get(v); if (!m) continue;
    if (v.destroyed) { m.el.style.display = 'none'; continue; }
    _v.copy(v.center); v.group.localToWorld(_v);
    const d = _v.distanceTo(camera.position);
    _v.project(camera);
    if (_v.z > 1 || _v.z < -1 || Math.abs(_v.x) > 1.12 || Math.abs(_v.y) > 1.12) { m.el.style.display = 'none'; continue; }
    items.push({ m, d, px: (_v.x * 0.5 + 0.5) * w, py: (-_v.y * 0.5 + 0.5) * h });
  }
  items.sort((a, b) => a.d - b.d);
  for (const it of items) {
    let blocked = false;
    for (const p of placed) {
      if (Math.abs(p.px - it.px) < gapX && Math.abs(p.py - it.py) < gapY) { blocked = true; break; }
    }
    if (blocked) { it.m.el.style.display = 'none'; continue; }
    placed.push(it);
    const { m, d, px, py } = it;
    m.el.style.display = '';
    m.el.style.left = `${px}px`;
    m.el.style.top = `${py}px`;
    m.el.style.zIndex = String(Math.round(1000 - d));
    m.label.textContent = `${m.name} · ${Math.round(d)} м`;
    m.el.className = 'marker' + (d > 260 ? ' off' : d > 140 ? ' dim' : '');
  }
}

/* ================================================================ HUD frame update */
const cache = new Map();
function setTxt(sel, val) {
  const prev = cache.get(sel);
  if (prev === val) return;
  cache.set(sel, val);
  const el = $(sel); if (el) el.textContent = val;
}
const CARD = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ'];
export function resetHudCache() { cache.clear(); }

export function updateHud(d) {
  const f = d.flight;
  setTxt('#timer', fmtTime(d.time));
  setTxt('#rssi', `${Math.round(d.rssi)} дБм`);
  const bearing = ((-f.yaw * 180 / Math.PI) % 360 + 360) % 360;
  setTxt('#heading', `${CARD[Math.round(bearing / 45) % 8]} ${String(Math.round(bearing) % 360).padStart(3, '0')}°`);
  setTxt('#flight-mode', f.acro ? 'ACRO' : 'ANGLE');
  setTxt('#mode-sub', f.acro ? 'РУЧНОЙ РЕЖИМ' : 'СТАБИЛИЗАЦИЯ');
  setTxt('#speed', d.speed.toFixed(1));
  setTxt('#alt', Math.max(0, d.alt).toFixed(1));
  setTxt('#dist', String(Math.round(d.dist)));
  setTxt('#throttle-val', `${Math.round(f.thrust * 100)}%`);
  setTxt('#voltage', `${f.voltage.toFixed(1)}V`);
  setTxt('#batt-eta', `${Math.round(d.eta)}с`);
  const bf = $('#batt-fill'); if (bf) bf.style.width = `${clamp(f.battery, 0, 1) * 100}%`;
  const tf = $('#throttle-fill'); if (tf) tf.style.width = `${clamp(f.thrust, 0, 1) * 100}%`;
  const hz = $('#horizon');
  if (hz) hz.style.transform = `translate(-50%,-50%) translateY(${-f.pitch * 130}px) rotate(${f.roll * 57.3}deg)`;

  setTxt('#cnt-fuel', `${d.counts.fuel} / 3`);
  setTxt('#cnt-armor', `${d.counts.armor} / 3`);
  setTxt('#cnt-ammo', `${d.counts.ammo} / 1`);
  const done = (id, ok) => { const el = $(id); if (el) el.classList.toggle('done', ok); };
  done('#row-fuel', d.counts.fuel >= 3); done('#row-armor', d.counts.armor >= 3); done('#row-ammo', d.counts.ammo >= 1);

  document.body.classList.toggle('acro', !!f.acro);
  document.body.classList.toggle('lowbat', f.battery < 0.22);
  document.body.classList.toggle('glitching', d.glitch);
}

export function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export function setPrompt(v) {
  const p = $('#target-prompt');
  if (!v) { p.classList.remove('show'); return; }
  p.classList.add('show');
  setTxt('#tp-label', v.name);
  setTxt('#tp-dist', `${Math.round(v.dist)} м`);
}
