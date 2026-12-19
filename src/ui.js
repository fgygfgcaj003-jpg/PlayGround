import { TIME_PRESETS, WEATHER_PRESETS } from './atmosphere.js';
import { TRAIN_TYPES } from './trains/models.js';
import { route, ROUTE_LENGTH_KM } from './world/route.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ICON = {
  logo: `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="21" stroke="currentColor" stroke-width="2.2"/><path d="M12 30c5-11 19-11 24 0" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M16 34h16M20 22l4-6 4 6M24 16v18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  map: `<svg viewBox="0 0 24 24" fill="none"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Zm0 0v14m6-12v14" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  pause: `<svg viewBox="0 0 24 24" fill="none"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  train: `<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="3.5" width="14" height="14" rx="4" stroke="currentColor" stroke-width="1.8"/><path d="M5 11h14M8.5 17.5 6 21m9.5-3.5L18 21M9 14.5h.01M15 14.5h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  sandbox: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 18h16M6 18V9l6-4 6 4v9M9 18v-5h6v5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  horn: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 10v4h4l6 4V6l-6 4H4Zm14-1c1.2 1 1.2 5 0 6m2.5-8.5c2.5 2.3 2.5 8.7 0 11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none"><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.8" stroke="currentColor" stroke-width="1.8"/></svg>`,
  swap: `<svg viewBox="0 0 24 24" fill="none"><path d="M7 4 3 8l4 4M3 8h14m0 12 4-4-4-4m4 4H7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  door: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 21h14M7 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M14 12h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  minus: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`
};

const STEP_OPTIONS = [
  { km: 0, name: 'Мурманск' },
  { km: 273, name: 'Кандалакша' },
  { km: 1030, name: 'Петрозаводск' },
  { km: 1444, name: 'Санкт-Петербург' },
  { km: 1900, name: 'Тверь' }
];

const TRAIN_META = {
  vl80: { cars: '2 секции · 8 вагонов', art: 'vl80' },
  ep20: { cars: '1 секция · 8 вагонов', art: 'ep20' },
  lastochka: { cars: '5 вагонов · ЭС2Г', art: 'lastochka' }
};

const TIPS = [
  'Совет: на переезде при закрытом шлагбауме машинист обязан снизить скорость и быть готовым остановиться.',
  'Совет: реверс переключается только на полностью остановленном составе.',
  'Совет: выйдите из кабины (E), пройдите по вагонам и откройте дверь, чтобы осмотреть станцию.',
  'Совет: внешний вид (C) позволяет обойти состав и увидеть, как поезд вписывается в повороты.',
  'Совет: ограничение скорости на кривых ниже — следите за знаком в нижней панели.'
];

function trainArt(type) {
  if (type === 'vl80') {
    return `<svg viewBox="0 0 240 74" class="train-art-svg">
      <rect x="8" y="22" width="224" height="30" rx="7" fill="#35634b"/>
      <rect x="8" y="44" width="224" height="8" fill="#233d31"/>
      <rect x="8" y="27" width="224" height="5" fill="#e2d8bb" opacity=".9"/>
      <rect x="8" y="16" width="224" height="7" rx="3" fill="#5b6160"/>
      <g fill="#11232a" opacity=".85"><rect x="24" y="31" width="15" height="9" rx="2"/><rect x="46" y="31" width="15" height="9" rx="2"/><rect x="180" y="31" width="15" height="9" rx="2"/><rect x="202" y="31" width="15" height="9" rx="2"/></g>
      <g stroke="#2a2f2f" stroke-width="1.3"><path d="M60 22 78 10h26l8 12M138 22l8-12h26l8 12" fill="none"/></g>
      <g fill="#282d2d"><circle cx="48" cy="54" r="8"/><circle cx="72" cy="54" r="8"/><circle cx="104" cy="54" r="8"/><circle cx="146" cy="54" r="8"/><circle cx="170" cy="54" r="8"/><circle cx="196" cy="54" r="8"/></g>
      <g fill="#8e9594"><circle cx="48" cy="54" r="3.4"/><circle cx="72" cy="54" r="3.4"/><circle cx="104" cy="54" r="3.4"/><circle cx="146" cy="54" r="3.4"/><circle cx="170" cy="54" r="3.4"/><circle cx="196" cy="54" r="3.4"/></g>
      <circle cx="228" cy="36" r="3.2" fill="#ffe2a1"/>
    </svg>`;
  }
  if (type === 'ep20') {
    return `<svg viewBox="0 0 240 74" class="train-art-svg">
      <path d="M14 26 26 17h200l10 9v20c0 4-3 6-7 6H18c-5 0-9-3-9-8V31c0-2 2-4 5-5Z" fill="#e6e4de"/>
      <path d="M20 42h214v6c0 2-2 4-5 4H22c-3 0-6-2-6-5v-5Z" fill="#c3c4bf"/>
      <rect x="16" y="34" width="218" height="4" fill="#bf2b32"/>
      <path d="M14 26 26 17h10l-16 12Z" fill="#b82a31"/>
      <g fill="#13272f" opacity=".86"><rect x="48" y="25" width="26" height="8" rx="2"/><rect x="86" y="25" width="26" height="8" rx="2"/><rect x="128" y="25" width="26" height="8" rx="2"/><rect x="170" y="25" width="26" height="8" rx="2"/></g>
      <rect x="16" y="22" width="34" height="9" rx="3" fill="#0e1d24"/>
      <g stroke="#3a4142" stroke-width="1.3" fill="none"><path d="M84 17l12-9h14l6 9M148 17l6-9h14l12 9"/></g>
      <g fill="#272c2c"><circle cx="52" cy="54" r="8"/><circle cx="76" cy="54" r="8"/><circle cx="108" cy="54" r="8"/><circle cx="146" cy="54" r="8"/><circle cx="170" cy="54" r="8"/><circle cx="194" cy="54" r="8"/></g>
      <g fill="#919899"><circle cx="52" cy="54" r="3.4"/><circle cx="76" cy="54" r="3.4"/><circle cx="108" cy="54" r="3.4"/><circle cx="146" cy="54" r="3.4"/><circle cx="170" cy="54" r="3.4"/><circle cx="194" cy="54" r="3.4"/></g>
      <circle cx="228" cy="36" r="3.4" fill="#ffe4a8"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 240 74" class="train-art-svg">
      <path d="M28 20C40 13 214 13 222 25c5 7 4 20 0 25-5 6-18 7-30 7H36c-9-1-14-6-14-15V30c0-4 2-8 6-10Z" fill="#eceae4"/>
      <path d="M14 24c9-10 38-12 54-3l-10 9H20c-5 0-8-2-6-6Z" fill="#d7d8d3"/>
      <path d="M20 46h200" stroke="#cf2d33" stroke-width="3.4"/>
      <g fill="#14272f" opacity=".86"><rect x="78" y="24" width="21" height="8" rx="2"/><rect x="106" y="24" width="21" height="8" rx="2"/><rect x="134" y="24" width="21" height="8" rx="2"/><rect x="162" y="24" width="21" height="8" rx="2"/><rect x="190" y="24" width="19" height="8" rx="2"/></g>
      <path d="M22 33c9-13 30-13 44-4l-6 7H26c-3 0-5-1-4-3Z" fill="#12252d" opacity=".9"/>
      <path d="M60 15c20-4 120-5 150 1" stroke="#6b7172" stroke-width="2.4" fill="none"/>
      <g fill="#272c2c"><circle cx="76" cy="54" r="7.5"/><circle cx="100" cy="54" r="7.5"/><circle cx="150" cy="54" r="7.5"/><circle cx="176" cy="54" r="7.5"/><circle cx="202" cy="54" r="7.5"/></g>
      <g fill="#919899"><circle cx="76" cy="54" r="3.2"/><circle cx="100" cy="54" r="3.2"/><circle cx="150" cy="54" r="3.2"/><circle cx="176" cy="54" r="3.2"/><circle cx="202" cy="54" r="3.2"/></g>
      <circle cx="20" cy="39" r="3.2" fill="#ffe4a8"/>
    </svg>`;
}

function chipsHTML(group, options, active) {
  return options.map(o => `<button type="button" class="chip${o.value === active ? ' is-active' : ''}" data-group="${group}" data-value="${o.value}">${o.label}</button>`).join('');
}

const TIME_OPTIONS = Object.entries(TIME_PRESETS).map(([value, t]) => ({ value, label: t.short }));
const WEATHER_OPTIONS = [
  { value: 'clear', label: 'Ясно' },
  { value: 'cloudy', label: 'Облачно' },
  { value: 'snow', label: 'Снег' },
  { value: 'overcast', label: 'Пасмурно' },
  { value: 'fog', label: 'Туман' }
];
const QUALITY_OPTIONS = [
  { value: 'high', label: 'Высокое' },
  { value: 'medium', label: 'Среднее' },
  { value: 'low', label: 'Эконом' }
];

const MENU_LANDSCAPE = `
<svg class="menu-landscape" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs>
    <linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#24435a"/><stop offset="1" stop-color="#132a39"/></linearGradient>
    <linearGradient id="hillMid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#122a36"/><stop offset="1" stop-color="#08161e"/></linearGradient>
    <linearGradient id="groundG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1d25"/><stop offset="1" stop-color="#050c11"/></linearGradient>
    <linearGradient id="trainG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c5c47"/><stop offset="0.55" stop-color="#1c3e31"/><stop offset="1" stop-color="#0d1e19"/></linearGradient>
    <linearGradient id="glowG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffcf8b" stop-opacity="0"/><stop offset="1" stop-color="#ffd695" stop-opacity=".85"/></linearGradient>
    <radialGradient id="headG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff1cd" stop-opacity=".95"/><stop offset="0.35" stop-color="#ffc873" stop-opacity=".45"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient>
    <pattern id="pines" width="46" height="80" patternUnits="userSpaceOnUse">
      <path d="M8 80 20 26l12 54H8Zm18 0L38 44l12 36H26Z" fill="#07141b"/>
    </pattern>
  </defs>
  <path d="M0 330 150 268l140 44 150-86 170 74 150-56 160 62 170-92 190 80 160-54v180H0Z" fill="url(#hillFar)" opacity=".72"/>
  <path d="M0 388 130 342l170 38 160-54 170 56 150-34 190 52 170-42 150 38 160-30v120H0Z" fill="url(#hillMid)"/>
  <rect x="0" y="432" width="1440" height="128" fill="url(#groundG)"/>
  <path d="M0 452c180-8 340-2 520 2 230 6 410-12 620-6 120 4 210 8 300 2v110H0Z" fill="url(#pines)" opacity=".78"/>
  <path d="M0 470c260-10 470 4 700 0 250-4 470-12 740-2v92H0Z" fill="#050d12" opacity=".86"/>
  <!-- catenary masts -->
  <g stroke="#0a161d" stroke-width="5" opacity=".9">
    <path d="M110 500V236M110 262h64M110 282l52-20"/>
    <path d="M470 462V222M470 246h56M470 268l46-20"/>
    <path d="M860 452V210M860 236h54M860 258l44-22"/>
    <path d="M1250 468V228M1250 252h56M1250 276l46-22"/>
  </g>
  <g stroke="#0a161d" stroke-width="2.2" fill="none" opacity=".85">
    <path d="M0 252c160 18 300 24 470 4M470 246c150 16 260 10 390-8M860 236c150 14 250 12 390-4M1250 252c80 8 140 6 190-8"/>
    <path d="M470 270c100 16 250 12 390-10M860 266c110 12 220 10 390-16"/>
  </g>
  <!-- rails -->
  <g stroke="#23343b" stroke-width="4" opacity=".9">
    <path d="M330 560 706 452M1180 560 772 452"/>
  </g>
  <g stroke="#141f25" stroke-width="10" opacity=".85">
    <path d="M288 560 696 452M1224 560 782 452"/>
  </g>
  <!-- VL80 inspired silhouette -->
  <g transform="translate(770 366)">
    <ellipse cx="120" cy="108" rx="270" ry="16" fill="#020608" opacity=".7"/>
    <rect x="0" y="30" width="420" height="52" rx="10" fill="url(#trainG)"/>
    <rect x="0" y="70" width="420" height="13" fill="#0a1814"/>
    <rect x="0" y="39" width="420" height="7" fill="#d9cfb1" opacity=".78"/>
    <rect x="0" y="22" width="420" height="10" rx="4" fill="#46504e"/>
    <rect x="424" y="48" width="40" height="32" rx="5" fill="#244a3a"/>
    <rect x="454" y="38" width="8" height="42" rx="3" fill="#0e1c18"/>
    <g fill="#0f2229"><rect x="428" y="38" width="28" height="16" rx="3"/></g>
    <g fill="#ffdd9c" opacity=".94">
      <rect x="22" y="44" width="20" height="12" rx="2"/><rect x="50" y="44" width="20" height="12" rx="2"/>
      <rect x="368" y="44" width="20" height="12" rx="2"/><rect x="396" y="44" width="20" height="12" rx="2"/>
    </g>
    <g stroke="#101b1e" stroke-width="4" fill="none" opacity=".9">
      <path d="M162 30 150 8h44l6 22M258 30l6-22h44l-12 22M150 12h120"/>
    </g>
    <g fill="#0d1214">
      <circle cx="56" cy="90" r="17"/><circle cx="92" cy="90" r="17"/><circle cx="136" cy="90" r="17"/>
      <circle cx="290" cy="90" r="17"/><circle cx="334" cy="90" r="17"/><circle cx="374" cy="90" r="17"/>
    </g>
    <g fill="#7a8482"><circle cx="56" cy="90" r="7"/><circle cx="92" cy="90" r="7"/><circle cx="136" cy="90" r="7"/><circle cx="290" cy="90" r="7"/><circle cx="334" cy="90" r="7"/><circle cx="374" cy="90" r="7"/></g>
  </g>
  <circle cx="502" cy="404" r="86" fill="url(#headG)"/>
  <path d="M500 398 140 520h-40Z" fill="url(#glowG)" opacity=".38"/>
</svg>`;

export class UI {
  constructor(root, game) {
    this.root = root;
    this.game = game;
    this.settings = { trainType: 'vl80', startKm: 0, time: 'morning', weather: 'snow', quality: 'high' };
    this.overlay = null;
    this.radioItems = [];
    this.radioBusy = false;
    this.hudState = null;
    this.lastHud = null;
    this.isTouch = window.matchMedia('(pointer: coarse)').matches;
    this.onStart = null;
    this.onGoMenu = null;
    this._build();
    this._bind();
  }

  _build() {
    const snow = Array.from({ length: 38 }, (_, i) => {
      const left = (i * 37.7 + 11) % 100;
      const dur = 9 + ((i * 13) % 11);
      const delay = -((i * 7) % dur);
      const size = 2 + ((i * 5) % 4);
      const op = 0.25 + ((i * 3) % 7) / 12;
      return `<i style="left:${left}%;width:${size}px;height:${size}px;opacity:${op};animation-duration:${dur}s;animation-delay:${delay}s"></i>`;
    }).join('');

    this.root.insertAdjacentHTML('beforeend', `
      <section class="screen menu" id="menuScreen">
        <div class="menu-scene" aria-hidden="true">
          <div class="sky-glow"></div>
          <div class="aurora"></div>
          <div class="snowfall">${snow}</div>
          ${MENU_LANDSCAPE}
          <div class="menu-vignette"></div>
        </div>
        <div class="menu-wrap">
          <header class="menu-head">
            <div class="menu-eyebrow">
              <span class="rail-badge"><i class="live-dot"></i> ОКТЯБРЬСКАЯ ЖЕЛЕЗНАЯ ДОРОГА</span>
              <span>СЕВЕРНЫЙ ХОД · 3D-СИМУЛЯТОР</span>
            </div>
            <h1>МУРМАНСК <em>—</em> МОСКВА</h1>
            <p class="menu-lead">2094 километра по Кольскому Северу, Карелии и Валдаю. Кабина электровоза, пассажирские вагоны и живой мир за окном.</p>
          </header>
          <div class="menu-grid">
            <section class="glass panel mode-panel">
              <h2><span>01</span> Режим игры</h2>
              <div class="modes">
                <button type="button" class="mode-card is-active" data-mode="normal">
                  <span class="mode-icon">${ICON.train}</span>
                  <span class="mode-body">
                    <strong>Обычный маршрут</strong>
                    <small>Полное погружение: ведение состава, остановки, происшествия на переездах и эвакуация.</small>
                  </span>
                  <span class="mode-tag">Доступен</span>
                </button>
                <button type="button" class="mode-card is-disabled" disabled aria-disabled="true">
                  <span class="mode-icon">${ICON.sandbox}</span>
                  <span class="mode-body">
                    <strong>Песочница</strong>
                    <small>Свободная езда и переходы по маршруту. Появится в следующем обновлении.</small>
                  </span>
                  <span class="mode-tag soon">Скоро</span>
                </button>
              </div>
              <h2><span>02</span> Локомотив</h2>
              <div class="train-grid" id="trainGrid">
                ${Object.values(TRAIN_TYPES).map(t => `
                  <button type="button" class="train-card${t.id === this.settings.trainType ? ' is-active' : ''}" data-train="${t.id}" style="--livery:${t.color}">
                    <span class="train-art">${trainArt(TRAIN_META[t.id].art)}</span>
                    <strong>${t.name}</strong>
                    <small>${TRAIN_META[t.id].cars}</small>
                    <em>до ${t.maxSpeed} км/ч</em>
                  </button>`).join('')}
              </div>
            </section>
            <section class="glass panel settings-panel">
              <h2><span>03</span> Поездка</h2>
              <div class="field">
                <label for="startSelect">Старт маршрута</label>
                <select id="startSelect">
                  ${STEP_OPTIONS.map(s => `<option value="${s.km}"${s.km === this.settings.startKm ? ' selected' : ''}>${s.name} · ${s.km} км</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <span>Время суток</span>
                <div class="chips" data-group="time">${chipsHTML('time', TIME_OPTIONS, this.settings.time)}</div>
              </div>
              <div class="field">
                <span>Погода</span>
                <div class="chips" data-group="weather">${chipsHTML('weather', WEATHER_OPTIONS, this.settings.weather)}</div>
              </div>
              <div class="field">
                <span>Графика</span>
                <div class="chips" data-group="quality">${chipsHTML('quality', QUALITY_OPTIONS, this.settings.quality)}</div>
              </div>
              <button type="button" class="start-btn" id="startBtn">
                <span class="start-btn-copy">
                  <strong>Начать поездку</strong>
                  <small id="startSummary">Мурманск → Москва · ВЛ80С</small>
                </span>
                <span class="start-btn-arrow">${ICON.arrow}</span>
              </button>
              <p class="menu-hint"><kbd>W</kbd><kbd>S</kbd> тяга · <kbd>Пробел</kbd> тормоз · <kbd>E</kbd> выйти · <kbd>C</kbd> вид · <kbd>M</kbd> карта</p>
            </section>
          </div>
          <footer class="menu-foot">
            <span>© Северный ход · процедурная реконструкция маршрута</span>
            <span>Мурманск · Кола · Кандалакша · Петрозаводск · Санкт-Петербург · Тверь · Москва</span>
          </footer>
        </div>
      </section>

      <section class="screen loading" id="loadingScreen" hidden>
        <div class="load-inner">
          <div class="load-emblem">${ICON.logo}</div>
          <span class="load-kicker">СЕВЕРНЫЙ ХОД</span>
          <h2>Готовим поездку</h2>
          <p class="load-label" id="loadLabel">Размечаем маршрут…</p>
          <div class="load-bar"><i id="loadFill"></i></div>
          <div class="load-meta"><span id="loadPercent">0%</span><span>Мурманск — Москва · 2094 км</span></div>
          <p class="load-tip" id="loadTip"></p>
        </div>
      </section>

      <section class="hud" id="hud" hidden>
        <div class="hud-top">
          <div class="hud-brand glass">
            <span class="hud-logo">${ICON.logo}</span>
            <div class="hud-brand-copy">
              <span class="hud-eyebrow">СЕВЕРНЫЙ ХОД · <b id="hudRegion">Кольский Север</b></span>
              <strong>Мурманск — Москва</strong>
            </div>
            <div class="route-mini">
              <div class="route-line">
                <i id="routeFill"></i>
                <div class="route-ticks" id="routeTicks"></div>
                <b id="routeMarker"></b>
              </div>
              <div class="route-labels"><span>Мурманск</span><span class="mono" id="hudKm">0 км</span><span>Москва</span></div>
            </div>
          </div>
          <div class="hud-objective glass" id="objChip">
            <span class="obj-kicker">ЗАДАЧА</span>
            <strong id="objTitle">Следующая станция</strong>
            <div class="obj-row">
              <span id="objDetail"></span>
              <i class="obj-progress"><b id="objFill"></b></i>
            </div>
          </div>
          <div class="hud-actions">
            <button type="button" class="icon-btn glass" id="btnMap" title="Карта (M)">${ICON.map}<span>Карта</span></button>
            <button type="button" class="icon-btn glass" id="btnPause" title="Пауза (Esc)">${ICON.pause}<span>Пауза</span></button>
          </div>
        </div>

        <div class="hud-center">
          <div class="prompt" id="prompt" hidden><span class="prompt-key" id="promptKey">E</span><span id="promptLabel">Выйти из кабины</span></div>
          <div class="radio" id="radio" hidden>
            <span class="radio-wave"><i></i><i></i><i></i><i></i></span>
            <div class="radio-copy"><b id="radioSpeaker">ДСП</b><p id="radioText"></p></div>
          </div>
          <div class="toasts" id="toasts"></div>
          <div class="over-alert" id="overAlert" hidden>ПРЕВЫШЕНИЕ СКОРОСТИ</div>
        </div>

        <div class="hud-bottom">
          <section class="drive-panel glass" id="drivePanel">
            <div class="speedo">
              <svg viewBox="0 0 200 132" class="speedo-svg" aria-hidden="true">
                <path class="speedo-track" d="M24 116a76 76 0 0 1 152 0" pathLength="100"/>
                <path class="speedo-value" id="speedoValue" d="M24 116a76 76 0 0 1 152 0" pathLength="100"/>
                <g class="speedo-ticks">
                  <path d="M38 116V106M62 92l-7-8M100 78V66M138 92l7-8M162 116V106"/>
                </g>
              </svg>
              <div class="speedo-read">
                <span id="speedVal">0</span>
                <small>км/ч</small>
              </div>
              <div class="limit-sign" id="limitSign"><small>ОГР.</small><b id="limitVal">110</b></div>
            </div>
            <div class="drive-info">
              <div class="drive-train">
                <span class="livery-dot" id="liveryDot"></span>
                <div><strong id="hudTrainName">ВЛ80С</strong><small id="hudTrainSub">Электровоз переменного тока</small></div>
              </div>
              <div class="lever-row">
                <span>ТЯГА</span>
                <div class="bar"><i id="throttleBar"></i></div>
                <b class="mono" id="throttleVal">0%</b>
              </div>
              <div class="lever-row brake">
                <span>ТОРМОЗ</span>
                <div class="bar"><i id="brakeBar"></i></div>
                <b class="mono" id="brakeVal">0%</b>
              </div>
              <div class="drive-meta">
                <span class="chip-state" id="gearChip">ВПЕРЁД</span>
                <span class="chip-state" id="powerChip">ХОЛОСТОЙ ХОД</span>
              </div>
            </div>
          </section>

          <section class="control-panel glass" id="cabControls">
            <button type="button" class="ctrl ctrl-blue" data-hold="up"><span class="ctrl-top"><span class="ctrl-ico">${ICON.plus}</span><kbd>W</kbd></span><strong>Тяга +</strong></button>
            <button type="button" class="ctrl ctrl-red" data-hold="brake"><span class="ctrl-top"><span class="ctrl-ico">${ICON.minus}</span><kbd>Пробел</kbd></span><strong>Тормоз</strong></button>
            <button type="button" class="ctrl" data-hold="down"><span class="ctrl-top"><span class="ctrl-ico">${ICON.minus}</span><kbd>S</kbd></span><strong>Тяга −</strong></button>
            <button type="button" class="ctrl" data-hold="horn"><span class="ctrl-top"><span class="ctrl-ico">${ICON.horn}</span><kbd>H</kbd></span><strong>Тифон</strong></button>
            <button type="button" class="ctrl" data-action="camera"><span class="ctrl-top"><span class="ctrl-ico">${ICON.eye}</span><kbd>C</kbd></span><strong>Вид</strong></button>
            <button type="button" class="ctrl" data-action="reverse"><span class="ctrl-top"><span class="ctrl-ico">${ICON.swap}</span><kbd>R</kbd></span><strong>Реверс</strong></button>
            <button type="button" class="ctrl ctrl-wide ctrl-amber" data-action="interact" id="btnInteract"><span class="ctrl-top"><span class="ctrl-ico">${ICON.door}</span><kbd>E</kbd></span><strong id="btnInteractLabel">Выйти из кабины</strong></button>
          </section>

          <section class="foot-panel" id="footPanel" hidden>
            <div class="walk-hint glass" id="walkHint">
              <strong>Прогулка по составу</strong>
              <span>${this.isTouch ? 'Джойстик — идти · свайп по экрану — осмотреться' : 'WASD — идти · Shift — бежать · зажмите мышь и ведите, чтобы осмотреться'}</span>
            </div>
            <div class="joystick glass" id="joystick">
              <div class="joy-base"><div class="joy-knob" id="joyKnob"></div></div>
              <span>ХОДЬБА</span>
            </div>
            <div class="foot-buttons glass">
              <button type="button" class="ctrl ctrl-amber" data-action="interact" id="footInteract"><span class="ctrl-top"><span class="ctrl-ico">${ICON.door}</span><kbd>E</kbd></span><strong id="footInteractLabel">Взаимодействие</strong></button>
              <button type="button" class="ctrl" data-action="returnTrain" id="btnReturn"><span class="ctrl-top"><span class="ctrl-ico">${ICON.train}</span><kbd>T</kbd></span><strong>К составу</strong></button>
            </div>
          </section>
        </div>
        <div class="flash" id="flash"></div>
      </section>

      <section class="screen overlay" id="pauseScreen" hidden>
        <div class="glass modal pause-modal">
          <div class="modal-head">
            <span class="eyebrow">ПАУЗА</span>
            <h2>Поездка приостановлена</h2>
            <p id="pauseSummary">Мурманск — Москва</p>
          </div>
          <div class="pause-grid">
            <div class="pause-section"><h3>Время суток</h3><div class="chips" data-group="time" data-live="1">${chipsHTML('time', TIME_OPTIONS, this.settings.time)}</div></div>
            <div class="pause-section"><h3>Погода</h3><div class="chips" data-group="weather" data-live="1">${chipsHTML('weather', WEATHER_OPTIONS, this.settings.weather)}</div></div>
            <div class="pause-section"><h3>Графика</h3><div class="chips" data-group="quality" data-live="1">${chipsHTML('quality', QUALITY_OPTIONS, this.settings.quality)}</div></div>
          </div>
          <div class="controls-help">
            <div>
              <h3>В кабине</h3>
              <p><kbd>W</kbd> / <kbd>S</kbd> — тяга и сброс</p>
              <p><kbd>Пробел</kbd> — тормоз (удерживайте)</p>
              <p><kbd>R</kbd> — реверс (на остановке)</p>
              <p><kbd>C</kbd> — вид из кабины / снаружи</p>
              <p><kbd>H</kbd> — тифон · <kbd>E</kbd> — выйти из кабины</p>
            </div>
            <div>
              <h3>Пешком</h3>
              <p><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> — идти · <kbd>Shift</kbd> — бежать</p>
              <p>Мышь / свайп — осмотреться</p>
              <p><kbd>E</kbd> — дверь, вход и выход</p>
              <p><kbd>T</kbd> — вернуться к составу</p>
              <p><kbd>M</kbd> — карта · <kbd>Esc</kbd> — пауза</p>
            </div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn primary" id="resumeBtn">Продолжить поездку</button>
            <button type="button" class="btn" id="muteBtn">Звук: вкл</button>
            <button type="button" class="btn ghost" id="toMenuBtn">В главное меню</button>
          </div>
        </div>
      </section>

      <section class="screen overlay" id="mapScreen" hidden>
        <div class="glass modal map-modal">
          <div class="map-head">
            <div><span class="eyebrow">КАРТА МАРШРУТА</span><h2>Мурманск — Москва · 2094 км</h2></div>
            <button type="button" class="icon-btn" id="mapClose" title="Закрыть">${ICON.close}</button>
          </div>
          <div class="map-body">
            <div class="map-canvas-wrap"><canvas id="mapCanvas"></canvas></div>
            <aside class="map-info" id="mapInfo"></aside>
          </div>
          <div class="map-legend">
            <span><i class="lg lg-station"></i> станции</span>
            <span><i class="lg lg-major"></i> крупные узлы</span>
            <span><i class="lg lg-train"></i> ваш поезд</span>
            <span><i class="lg lg-danger"></i> переезд с происшествием</span>
          </div>
        </div>
      </section>

      <section class="screen overlay" id="resultScreen" hidden>
        <div class="glass modal result-modal">
          <span class="eyebrow">МАРШРУТ ПРОЙДЕН</span>
          <h2>Москва · Ленинградский вокзал</h2>
          <p class="result-lead" id="resultLead">Состав прибыл в пункт назначения. Северный ход остался позади.</p>
          <div class="result-grid" id="resultGrid"></div>
          <div class="modal-actions">
            <button type="button" class="btn primary" id="resultContinue">Продолжить осмотр</button>
            <button type="button" class="btn ghost" id="resultMenu">В главное меню</button>
          </div>
        </div>
      </section>
    `);

    this.el = {
      menu: document.getElementById('menuScreen'),
      loading: document.getElementById('loadingScreen'),
      hud: document.getElementById('hud'),
      pause: document.getElementById('pauseScreen'),
      map: document.getElementById('mapScreen'),
      result: document.getElementById('resultScreen'),
      loadFill: document.getElementById('loadFill'),
      loadLabel: document.getElementById('loadLabel'),
      loadPercent: document.getElementById('loadPercent'),
      loadTip: document.getElementById('loadTip'),
      startSummary: document.getElementById('startSummary'),
      startSelect: document.getElementById('startSelect'),
      prompt: document.getElementById('prompt'),
      promptKey: document.getElementById('promptKey'),
      promptLabel: document.getElementById('promptLabel'),
      radio: document.getElementById('radio'),
      radioSpeaker: document.getElementById('radioSpeaker'),
      radioText: document.getElementById('radioText'),
      toasts: document.getElementById('toasts'),
      overAlert: document.getElementById('overAlert'),
      flash: document.getElementById('flash'),
      speedoValue: document.getElementById('speedoValue'),
      speedVal: document.getElementById('speedVal'),
      limitVal: document.getElementById('limitVal'),
      limitSign: document.getElementById('limitSign'),
      throttleBar: document.getElementById('throttleBar'),
      brakeBar: document.getElementById('brakeBar'),
      throttleVal: document.getElementById('throttleVal'),
      brakeVal: document.getElementById('brakeVal'),
      gearChip: document.getElementById('gearChip'),
      powerChip: document.getElementById('powerChip'),
      drivePanel: document.getElementById('drivePanel'),
      cabControls: document.getElementById('cabControls'),
      footPanel: document.getElementById('footPanel'),
      btnInteractLabel: document.getElementById('btnInteractLabel'),
      btnInteract: document.getElementById('btnInteract'),
      footInteract: document.getElementById('footInteract'),
      footInteractLabel: document.getElementById('footInteractLabel'),
      btnReturn: document.getElementById('btnReturn'),
      walkHint: document.getElementById('walkHint'),
      joystick: document.getElementById('joystick'),
      joyKnob: document.getElementById('joyKnob'),
      hudRegion: document.getElementById('hudRegion'),
      hudKm: document.getElementById('hudKm'),
      routeFill: document.getElementById('routeFill'),
      routeMarker: document.getElementById('routeMarker'),
      routeTicks: document.getElementById('routeTicks'),
      objChip: document.getElementById('objChip'),
      objTitle: document.getElementById('objTitle'),
      objDetail: document.getElementById('objDetail'),
      objFill: document.getElementById('objFill'),
      hudTrainName: document.getElementById('hudTrainName'),
      hudTrainSub: document.getElementById('hudTrainSub'),
      liveryDot: document.getElementById('liveryDot'),
      muteBtn: document.getElementById('muteBtn'),
      pauseSummary: document.getElementById('pauseSummary'),
      mapInfo: document.getElementById('mapInfo'),
      mapCanvas: document.getElementById('mapCanvas'),
      resultGrid: document.getElementById('resultGrid'),
      resultLead: document.getElementById('resultLead')
    };

    // Station ticks on the mini progress rail.
    this.el.routeTicks.innerHTML = route.majorStations
      .filter(s => s.km > 0 && s.km < ROUTE_LENGTH_KM)
      .map(s => `<i style="left:${(s.km / ROUTE_LENGTH_KM) * 100}%" title="${s.name}"></i>`).join('');
    this.el.loadTip.textContent = TIPS[Math.floor(Math.random() * TIPS.length)];
    if (this.isTouch) document.body.classList.add('is-touch');
    this._updateStartSummary();
    this._bindHeldButtons();
    this._bindJoystick();
  }

  _bind() {
    // Chips and cards.
    this.root.addEventListener('click', e => {
      const chip = e.target.closest('.chip[data-group]');
      if (chip) {
        const group = chip.dataset.group;
        const value = chip.dataset.value;
        this.settings[group] = value;
        this._syncChips(group);
        if (chip.closest('#pauseScreen')) {
          this.game.applySettings({ [group]: value });
          this._syncChips(group);
        }
        this._updateStartSummary();
        return;
      }
      const card = e.target.closest('.train-card[data-train]');
      if (card) {
        this.settings.trainType = card.dataset.train;
        this.root.querySelectorAll('.train-card').forEach(c => c.classList.toggle('is-active', c === card));
        this._updateStartSummary();
        if (this.game.trainType && this.game.state === 'idle') {
          // Menu preview only; actual train is rebuilt on start.
        }
        return;
      }
      const actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        actionBtn.blur();
        this.game.action(actionBtn.dataset.action);
        return;
      }
      const btn = e.target.closest('button');
      if (btn) btn.blur();
    });

    this.el.startSelect.addEventListener('change', () => {
      this.settings.startKm = Number(this.el.startSelect.value) || 0;
      this._updateStartSummary();
    });

    document.getElementById('startBtn').addEventListener('click', () => {
      if (this.onStart) this.onStart({ ...this.settings });
    });
    document.getElementById('btnPause').addEventListener('click', () => this.openPause());
    document.getElementById('btnMap').addEventListener('click', () => this.openMap());
    document.getElementById('mapClose').addEventListener('click', () => this.closeMap());
    document.getElementById('resumeBtn').addEventListener('click', () => this.closePause());
    document.getElementById('toMenuBtn').addEventListener('click', () => {
      this.hidePause();
      this._goMenu();
    });
    document.getElementById('muteBtn').addEventListener('click', () => {
      this.game.audio.setMuted(!this.game.audio.muted);
      this.el.muteBtn.textContent = this.game.audio.muted ? 'Звук: выкл' : 'Звук: вкл';
    });
    document.getElementById('resultMenu').addEventListener('click', () => {
      this.el.result.hidden = true;
      this._goMenu();
    });
    document.getElementById('resultContinue').addEventListener('click', () => {
      this.el.result.hidden = true;
      this.overlay = null;
      this.game.state = 'playing';
      this.game.resultSent = true;
      this.game.lastTime = performance.now();
    });
  }

  _bindHeldButtons() {
    const buttons = this.root.querySelectorAll('[data-hold]');
    for (const btn of buttons) {
      const name = btn.dataset.hold;
      let activeId = null;
      const release = e => {
        if (activeId !== null && e.pointerId !== activeId) return;
        activeId = null;
        btn.classList.remove('is-held');
        this.game.setHeld(name, false);
      };
      btn.addEventListener('pointerdown', e => {
        if (this.game.state !== 'playing') return;
        e.preventDefault();
        activeId = e.pointerId;
        try { btn.setPointerCapture(e.pointerId); } catch { /* ignore */ }
        btn.classList.add('is-held');
        this.game.setHeld(name, true);
      });
      btn.addEventListener('pointerup', release);
      btn.addEventListener('pointercancel', release);
      btn.addEventListener('lostpointercapture', release);
      btn.addEventListener('contextmenu', e => e.preventDefault());
    }
  }

  _bindJoystick() {
    const joy = this.el.joystick;
    const base = joy.querySelector('.joy-base');
    const knob = this.el.joyKnob;
    let id = null;
    const update = e => {
      const rect = base.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const max = rect.width * 0.34;
      let dx = e.clientX - cx;
      let dy = e.clientY - cy;
      const len = Math.hypot(dx, dy);
      if (len > max) {
        dx = (dx / len) * max;
        dy = (dy / len) * max;
      }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.game.joy.x = dx / max;
      this.game.joy.y = -dy / max;
    };
    const reset = () => {
      id = null;
      knob.style.transform = 'translate(0px, 0px)';
      this.game.joy.x = 0;
      this.game.joy.y = 0;
      joy.classList.remove('is-active');
    };
    joy.addEventListener('pointerdown', e => {
      if (this.game.state !== 'playing') return;
      e.preventDefault();
      id = e.pointerId;
      joy.classList.add('is-active');
      try { joy.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      update(e);
    });
    joy.addEventListener('pointermove', e => {
      if (id !== e.pointerId) return;
      update(e);
    });
    joy.addEventListener('pointerup', e => { if (id === e.pointerId) reset(); });
    joy.addEventListener('pointercancel', reset);
  }

  _goMenu() {
    if (this.onGoMenu) this.onGoMenu();
  }

  _syncChips(group) {
    this.root.querySelectorAll(`.chip[data-group="${group}"]`).forEach(c => {
      c.classList.toggle('is-active', c.dataset.value === this.settings[group]);
    });
  }

  _updateStartSummary() {
    const st = STEP_OPTIONS.find(s => s.km === this.settings.startKm) || STEP_OPTIONS[0];
    const type = TRAIN_TYPES[this.settings.trainType];
    const dest = this.settings.startKm === 0 ? 'Москва' : 'Москва';
    this.el.startSummary.textContent = `${st.name} → ${dest} · ${type.name}`;
  }

  // ---------- Screen flow ----------

  showLoading(progress = 0, label = '') {
    this.el.menu.hidden = true;
    this.el.hud.hidden = true;
    this.el.pause.hidden = true;
    this.el.map.hidden = true;
    this.el.result.hidden = true;
    this.el.loading.hidden = false;
    this.overlay = null;
    this.el.loadTip.textContent = TIPS[Math.floor(Math.random() * TIPS.length)];
    this.setLoading(progress, label);
  }

  setLoading(progress, label) {
    const p = clamp(progress, 0, 1);
    this.el.loadFill.style.width = `${Math.round(p * 100)}%`;
    this.el.loadPercent.textContent = `${Math.round(p * 100)}%`;
    if (label) this.el.loadLabel.textContent = label;
  }

  loadingError(err) {
    this.el.loadLabel.textContent = 'Не удалось запустить 3D-сцену. Обновите страницу или включите WebGL.';
    this.el.loadPercent.textContent = 'Ошибка';
    console.error(err);
  }

  showMenu() {
    this.el.loading.hidden = true;
    this.el.hud.hidden = true;
    this.el.pause.hidden = true;
    this.el.map.hidden = true;
    this.el.result.hidden = true;
    this.el.menu.hidden = false;
    this.overlay = null;
    this.radioItems = [];
    this.el.radio.hidden = true;
    this._syncChips('time');
    this._syncChips('weather');
    this._syncChips('quality');
    this._updateStartSummary();
  }

  showHUD() {
    this.el.menu.hidden = true;
    this.el.loading.hidden = true;
    this.el.pause.hidden = true;
    this.el.map.hidden = true;
    this.el.result.hidden = true;
    this.el.hud.hidden = false;
    this.overlay = null;
    this.radioItems = [];
    this.radioBusy = false;
    this.lastHud = null;
    this.el.toasts.innerHTML = '';
    this.el.prompt.hidden = true;
    this.el.radio.hidden = true;
  }

  handleEscape() {
    if (!this.el.map.hidden) { this.closeMap(); return; }
    if (this.el.result && !this.el.result.hidden) return;
    if (!this.el.pause.hidden) { this.closePause(); return; }
    if (this.game.state === 'playing') this.openPause();
  }

  openPause() {
    if (this.game.state !== 'playing') return;
    this.game.pause();
    const h = this.hudState;
    if (h) {
      const mins = Math.floor(h.tripTime / 60);
      const secs = Math.floor(h.tripTime % 60);
      this.el.pauseSummary.textContent = `${this.el.hudTrainName.textContent} · ${h.km.toFixed(1)} км из ${ROUTE_LENGTH_KM} км · в пути ${mins}:${String(secs).padStart(2, '0')}`;
    }
    this._syncChips('time');
    this._syncChips('weather');
    this._syncChips('quality');
    this.el.muteBtn.textContent = this.game.audio.muted ? 'Звук: выкл' : 'Звук: вкл';
    this.el.pause.hidden = false;
    this.overlay = 'pause';
  }

  hidePause() {
    this.el.pause.hidden = true;
    if (this.overlay === 'pause') this.overlay = null;
  }

  closePause() {
    this.hidePause();
    this.game.resume();
  }

  openMap() {
    if (this.game.state !== 'playing') return;
    this.game.pause();
    this.overlay = 'map';
    this.el.map.hidden = false;
    this._drawMap();
  }

  closeMap() {
    if (this.el.map.hidden) return;
    this.el.map.hidden = true;
    this.overlay = null;
    if (this.game.state === 'paused') this.game.resume();
  }

  toggleMap() {
    if (!this.el.map.hidden) this.closeMap();
    else this.openMap();
  }

  showResult(stats) {
    const mins = Math.floor(stats.tripTime / 60);
    const secs = Math.floor(stats.tripTime % 60);
    this.el.resultGrid.innerHTML = `
      <div><span>Пройдено</span><strong>${(stats.distance / 1000).toFixed(1)} км</strong></div>
      <div><span>В пути</span><strong>${mins}:${String(secs).padStart(2, '0')}</strong></div>
      <div><span>Максимальная скорость</span><strong>${Math.round(stats.maxSpeed)} км/ч</strong></div>
      <div><span>Происшествий</span><strong>${stats.cleared}</strong></div>
      <div><span>Столкновений</span><strong>${stats.collisions}</strong></div>
      <div><span>Локомотив</span><strong>${stats.trainName}</strong></div>`;
    this.el.resultLead.textContent = stats.collisions > 0
      ? 'Состав прибыл в Москву. На переездах не обошлось без происшествий — но путь пройден до конца.'
      : 'Состав прибыл в Москву без столкновений. Северный ход остался позади.';
    this.el.result.hidden = false;
    this.overlay = 'result';
  }

  // ---------- Radio & toasts ----------

  showRadio(speaker, text, kind = 'info') {
    this.radioItems.push({ speaker, text, kind });
    this._pumpRadio();
  }

  _pumpRadio() {
    if (this.radioBusy || !this.radioItems.length) return;
    if (this.el.hud.hidden) { this.radioItems = []; return; }
    const item = this.radioItems.shift();
    this.radioBusy = true;
    this.el.radioSpeaker.textContent = item.speaker;
    this.el.radioText.textContent = item.text;
    this.el.radio.dataset.kind = item.kind;
    this.el.radio.hidden = false;
    this.el.radio.classList.remove('is-in');
    void this.el.radio.offsetWidth;
    this.el.radio.classList.add('is-in');
    const duration = clamp(2600 + item.text.length * 42, 3400, 7200);
    setTimeout(() => {
      this.el.radio.classList.remove('is-in');
      setTimeout(() => {
        this.radioBusy = false;
        if (!this.radioItems.length) this.el.radio.hidden = true;
        else this._pumpRadio();
      }, 260);
    }, duration);
  }

  toast(text, kind = 'info') {
    if (this.el.hud.hidden) return;
    const el = document.createElement('div');
    el.className = `toast toast-${kind}`;
    const icons = { danger: '!', success: '✓', info: 'i', station: '◆', warn: '!' };
    el.innerHTML = `<span class="toast-ico">${icons[kind] || 'i'}</span><span>${text}</span>`;
    this.el.toasts.appendChild(el);
    while (this.el.toasts.children.length > 4) this.el.toasts.firstElementChild.remove();
    setTimeout(() => el.classList.add('is-out'), 3600);
    setTimeout(() => el.remove(), 4100);
  }

  flash(kind = 'collision') {
    if (kind === 'collision') {
      this.el.flash.classList.remove('is-active');
      void this.el.flash.offsetWidth;
      this.el.flash.classList.add('is-active');
      if (navigator.vibrate) { try { navigator.vibrate([70, 40, 90]); } catch { /* ignore */ } }
    }
  }

  // ---------- HUD ----------

  _setText(el, value) {
    if (el && el.textContent !== value) el.textContent = value;
  }

  updateHUD(h) {
    if (!h) return;
    this.hudState = h;
    const prev = this.lastHud || {};
    const foot = h.mode === 'foot';

    if (prev.mode !== h.mode || prev.inside !== h.inside) {
      this.el.hud.classList.toggle('mode-foot', foot);
      this.el.drivePanel.hidden = foot;
      this.el.cabControls.hidden = foot;
      this.el.footPanel.hidden = !foot;
      this.el.btnReturn.hidden = !(foot && !h.inside);
      this.el.joystick.hidden = !(foot && !this.isTouch);
      this.el.walkHint.hidden = foot && this.isTouch && h.inside && false;
    }

    if (prev.speed === undefined || Math.abs(prev.speed - h.speed) > 0.05 || prev.limit !== h.limit) {
      this._setText(this.el.speedVal, String(Math.round(h.speed)));
      this.el.speedoValue.style.strokeDashoffset = String(100 - clamp(h.speed / 180, 0, 1) * 100);
      this._setText(this.el.limitVal, String(h.limit));
      this.el.drivePanel.classList.toggle('is-overspeed', h.overspeed || h.speed > h.limit + 2);
      this.el.overAlert.hidden = !h.overspeed;
    }

    const thr = Math.round(h.throttle * 100);
    const brk = Math.round(h.brake * 100);
    if (prev.throttle !== h.throttle) {
      this.el.throttleBar.style.width = `${thr}%`;
      this._setText(this.el.throttleVal, `${thr}%`);
    }
    if (prev.brake !== h.brake) {
      this.el.brakeBar.style.width = `${brk}%`;
      this._setText(this.el.brakeVal, `${brk}%`);
    }

    const gearText = h.gear > 0 ? 'ВПЕРЁД' : 'НАЗАД';
    if (prev.gear !== h.gear) {
      this._setText(this.el.gearChip, gearText);
      this.el.gearChip.classList.toggle('reverse', h.gear < 0);
    }
    let powerText = 'ХОЛОСТОЙ ХОД';
    let powerMode = 'idle';
    if (foot) { powerText = 'ПЕШИЙ РЕЖИМ'; powerMode = 'foot'; }
    else if (h.brake > 0.04) { powerText = 'ТОРМОЖЕНИЕ'; powerMode = 'brake'; }
    else if (h.doorsOpen) { powerText = 'ДВЕРИ ОТКРЫТЫ'; powerMode = 'warn'; }
    else if (h.powered) { powerText = `ТЯГА · ${thr}%`; powerMode = 'traction'; }
    const pKey = powerText.replace(/\d+/g, '');
    if (prev._powerKey !== pKey) {
      this._setText(this.el.powerChip, powerText);
      this.el.powerChip.dataset.mode = powerMode;
      prev._powerKey = pKey;
    }

    if (prev.km === undefined || Math.abs(prev.km - h.km) > 0.02 || prev.region !== h.region) {
      this._setText(this.el.hudRegion, h.region);
      this._setText(this.el.hudKm, `${h.km.toFixed(1)} км`);
      const pct = clamp(h.progress * 100, 0, 100);
      this.el.routeFill.style.width = `${pct}%`;
      this.el.routeMarker.style.left = `${pct}%`;
    }

    const objKey = h.objective.title + '|' + h.objective.detail + '|' + h.objective.tone;
    if (prev._objKey !== objKey) {
      this._setText(this.el.objTitle, h.objective.title);
      this._setText(this.el.objDetail, h.objective.detail);
      this.el.objChip.dataset.tone = h.objective.tone || 'normal';
      prev._objKey = objKey;
    }
    const op = Math.round(h.objective.progress * 100);
    if (prev._objProgress !== op) {
      this.el.objFill.style.width = `${clamp(op, 0, 100)}%`;
      prev._objProgress = op;
    }

    const typeKey = h.trainName + h.mode;
    if (prev._trainKey !== typeKey) {
      this._setText(this.el.hudTrainName, h.trainName);
      this._setText(this.el.hudTrainSub, h.trainSub);
      this.el.liveryDot.style.background = h.trainColor;
      prev._trainKey = typeKey;
    }

    // Interaction prompt.
    const promptKey = h.prompt ? `${h.prompt.label}|${h.prompt.key}|${h.prompt.disabled ? 1 : 0}` : '';
    if (prev._promptKey !== promptKey) {
      prev._promptKey = promptKey;
      if (h.prompt) {
        this.el.prompt.hidden = false;
        this.el.prompt.classList.toggle('is-disabled', Boolean(h.prompt.disabled));
        this.el.promptKey.hidden = !h.prompt.key;
        if (h.prompt.key) this._setText(this.el.promptKey, h.prompt.key);
        this._setText(this.el.promptLabel, h.prompt.label);
      } else {
        this.el.prompt.hidden = true;
      }
      // Buttons.
      if (foot) {
        const label = h.prompt && !h.prompt.disabled ? h.prompt.label : (h.inside ? 'Подойдите к двери или кабине' : 'Подойдите к вагону');
        this._setText(this.el.footInteractLabel, label);
        this.el.footInteract.disabled = !(h.prompt && h.prompt.action);
      } else if (h.mode === 'cab') {
        const label = h.prompt && h.prompt.action ? h.prompt.label : 'Остановите поезд';
        this._setText(this.el.btnInteractLabel, label);
        this.el.btnInteract.disabled = !(h.prompt && h.prompt.action);
      } else {
        this._setText(this.el.btnInteractLabel, 'Сядьте в кабину (C)');
        this.el.btnInteract.disabled = true;
      }
    }

    this.lastHud = { ...h };
  }

  // ---------- Map ----------

  _drawMap() {
    const canvas = this.el.mapCanvas;
    const h = this.hudState;
    const heads = this.game.headS;
    const wrap = canvas.parentElement;
    const cssW = Math.max(260, wrap.clientWidth);
    const cssH = Math.max(360, wrap.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.width = `${cssW}px`;
    canvas.style.height = `${cssH}px`;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    // Background grid.
    ctx.fillStyle = 'rgba(7,18,24,0.72)';
    ctx.fillRect(0, 0, cssW, cssH);
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x < cssW; x += 34) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, cssH); ctx.stroke(); }
    for (let y = 0; y < cssH; y += 34) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cssW, y); ctx.stroke(); }

    // Fit the real projected route.
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < route.count; i += 30) {
      const x = route.x[i], z = route.z[i];
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    }
    const padX = 46, padY = 34;
    const scale = Math.min((cssW - padX * 2) / (maxX - minX), (cssH - padY * 2) / (maxZ - minZ));
    const ox = (cssW - (maxX - minX) * scale) / 2 - minX * scale;
    const oz = (cssH - (maxZ - minZ) * scale) / 2 - minZ * scale;
    const proj = (x, z) => [x * scale + ox, z * scale + oz];

    // Route glow + line.
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    const drawRoute = (width, style) => {
      ctx.beginPath();
      for (let i = 0; i < route.count; i += 24) {
        const [px, py] = proj(route.x[i], route.z[i]);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = style;
      ctx.lineWidth = width;
      ctx.stroke();
    };
    drawRoute(9, 'rgba(79,179,165,0.14)');
    drawRoute(3.2, '#4fb3a5');

    // Passed segment.
    const pTrain = route.pointAt(heads);
    const [tx, ty] = proj(pTrain.x, pTrain.z);
    ctx.beginPath();
    for (let i = 0; i < route.count; i += 24) {
      if (i * route.step > heads) break;
      const [px, py] = proj(route.x[i], route.z[i]);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.lineTo(tx, ty);
    ctx.strokeStyle = '#e0a84e';
    ctx.lineWidth = 4.2;
    ctx.stroke();

    // Lakes hint.
    for (const lake of route.lakes) {
      const [lx, ly] = proj(lake.cx, lake.cz);
      ctx.beginPath();
      ctx.ellipse(lx, ly, 6 + lake.rx * scale * 0.9, 5 + lake.rz * scale * 0.9, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(76,132,162,0.28)';
      ctx.fill();
    }

    // Stations.
    ctx.font = '600 10.5px Manrope, system-ui, sans-serif';
    for (const st of route.stations) {
      const p = route.pointAt(st.s);
      const [sx, sy] = proj(p.x, p.z);
      const major = st.type === 'major' || st.type === 'terminal';
      ctx.beginPath();
      ctx.arc(sx, sy, major ? 4 : 2.2, 0, Math.PI * 2);
      ctx.fillStyle = major ? '#f3efe4' : '#9fb0ad';
      ctx.fill();
      if (major) {
        ctx.strokeStyle = 'rgba(8,16,20,0.9)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        const alignRight = st.km > 1000 && st.km < 1700;
        ctx.textAlign = alignRight ? 'right' : 'left';
        ctx.fillStyle = '#e9ede8';
        ctx.fillText(st.short, sx + (alignRight ? -9 : 9), sy - 5);
        ctx.fillStyle = 'rgba(193,208,204,0.7)';
        ctx.font = '500 9px "JetBrains Mono", monospace';
        ctx.fillText(`${st.km} км`, sx + (alignRight ? -9 : 9), sy + 8);
        ctx.font = '600 10.5px Manrope, system-ui, sans-serif';
      }
    }

    // Incident crossings ahead.
    const inc = this.game.incidents;
    if (inc) {
      const upcoming = inc.pending.slice(inc.nextIndex, inc.nextIndex + 2);
      for (const c of upcoming) {
        const p = route.pointAt(c.s);
        const [cx, cy] = proj(p.x, p.z);
        ctx.beginPath();
        ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(224,82,74,0.28)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = '#ff6b5f';
        ctx.fill();
      }
    }

    // Train marker.
    const pulse = 9 + Math.sin(performance.now() / 260) * 2.2;
    ctx.beginPath();
    ctx.arc(tx, ty, pulse, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(224,168,78,0.24)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(tx, ty, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#0b1518';
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = '#f0b75c';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(tx, ty, 2, 0, Math.PI * 2);
    ctx.fillStyle = '#ffe1a4';
    ctx.fill();

    // Info panel.
    const km = route.kmAt(heads);
    const nextMajor = route.majorStations.find(s => s.s > heads + 20);
    const nextAny = route.stations.find(s => s.s > heads + 15);
    const region = route.region(heads);
    const speed = h ? Math.round(h.speed) : Math.round(Math.abs(this.game.v) * 3.6);
    const eta = nextMajor ? Math.max(0, Math.round((nextMajor.s - heads) / 1000)) : 0;
    this.el.mapInfo.innerHTML = `
      <div class="map-km"><span>ТЕКУЩАЯ ПОЗИЦИЯ</span><strong>${km.toFixed(1)} <small>км</small></strong></div>
      <div class="map-progress"><i style="width:${clamp(km / ROUTE_LENGTH_KM * 100, 0, 100)}%"></i></div>
      <dl>
        <div><dt>Регион</dt><dd>${region.name}</dd></div>
        <div><dt>Скорость</dt><dd>${speed} км/ч</dd></div>
        <div><dt>Ближайшая станция</dt><dd>${nextAny ? `${nextAny.name} · ${Math.max(0, (nextAny.s - heads) / 1000).toFixed(1)} км` : 'Москва'}</dd></div>
        <div><dt>Следующий узел</dt><dd>${nextMajor ? `${nextMajor.name} · ${eta} км` : 'Москва'}</dd></div>
        <div><dt>Время в пути</dt><dd>${h ? `${Math.floor(h.tripTime / 60)}:${String(Math.floor(h.tripTime % 60)).padStart(2, '0')}` : '—'}</dd></div>
      </dl>`;
  }
}
