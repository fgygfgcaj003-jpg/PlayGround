import { BUILDINGS, CATEGORIES, ROAD, VEHICLES, MIGRANT_COST, fmtMoney, fmtNum, MONTHS_GEN, MONTHS_NOM, WEEKDAYS } from './catalog.js';
import { GRID_W, GRID_H } from './sim.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const ROAD_TAB = { id: 'roads', name: 'ДОРОГИ', icon: 'M3 20 9 4h2l-6 16zm6 0 6-16h2l-6 16zM11 8h2v3h-2zm0 5h2v3h-2z' };
const FLEET_TAB = { id: 'fleet', name: 'ТРАНСПОРТ', icon: 'M4 16V7h2l2 4h4V5h4v6h2l2-3h2v8H4zm2 2h2v2H6zm12 0h2v2h-2z' };

const STATUS_COLORS = { good: 'good', bad: 'bad' };

export class UI {
  constructor(game) {
    this.game = game;
    this.category = 'construction';
    this.currentBuild = null;
    this.lastPop = null;
    this.lastMoney = null;
    this.toasts = [];
    this.modalOpen = false;
    this.pendingEvent = null;
    this.cacheDom();
    this.renderTabs();
    this.renderBuildList();
    this.bind();
    this.drawMinimapStatic();
  }

  cacheDom() {
    this.dom = {
      money: $('#v-money'), moneyDelta: $('#v-money-delta'),
      pop: $('#v-pop'), popDelta: $('#v-pop-delta'),
      happy: $('#v-happy'), happyBar: $('#bar-happy'),
      jobs: $('#v-jobs'), workforce: $('#v-workforce'),
      power: $('#v-power'), powerNote: $('#v-power-note'),
      heat: $('#v-heat'), heatNote: $('#v-heat-note'),
      supply: $('#v-supply'), coal: $('#v-coal'),
      dateWeekday: $('#date-weekday'), dateDay: $('#date-day'), dateMonth: $('#date-month'), dateYear: $('#date-year'),
      season: $('#date-season'), weatherIcon: $('#weather-icon'), weatherText: $('#weather-text'),
      tabs: $('#build-tabs'), list: $('#build-list'), panel: $('#build-panel'),
      objectives: $('#objectives'), objectivesBody: $('#objectives-body'), objScore: $('#obj-score'),
      selection: $('#selection-card'), ghostbar: $('#build-ghostbar'),
      toasts: $('#toasts'), tooltip: $('#tooltip'), modal: $('#modal-root'),
      ticker: $('#ticker-text'), minimap: $('#minimap'), onboarding: $('#onboarding'),
      rotateFab: $('#rotate-fab'), fab: $('#build-fab'),
    };
  }

  bind() {
    $$('.speed-btn').forEach(btn => {
      btn.addEventListener('click', () => this.game.setSpeed(Number(btn.dataset.speed)));
    });
    $('#sound-btn').addEventListener('click', () => this.game.toggleSound());
    $('#status-btn').addEventListener('click', () => this.showStatus());
    $('#world-btn').addEventListener('click', () => this.showWorldMap());
    $('#menu-btn').addEventListener('click', () => this.showMenu());
    $('#mobile-speed').addEventListener('click', () => {
      const order = [0, 1, 2, 4];
      const i = order.indexOf(this.game.speed);
      this.game.setSpeed(order[(i + 1) % order.length]);
    });
    $('#build-close').addEventListener('click', () => this.setBuildPanel(false));
    $('#build-fab').addEventListener('click', () => this.setBuildPanel(true));
    $('#objectives-head').addEventListener('click', () => {
      this.dom.objectives.classList.toggle('collapsed');
      $('#objectives-head').setAttribute('aria-expanded', String(!this.dom.objectives.classList.contains('collapsed')));
    });
    $('#onb-close').addEventListener('click', () => {
      this.dom.onboarding.classList.add('hidden');
      localStorage.setItem('zarechye_onboarded', '1');
    });
    $('#rotate-fab').addEventListener('click', () => this.game.rotateBuild());
    this.dom.minimap.addEventListener('click', (e) => {
      const r = this.dom.minimap.getBoundingClientRect();
      const gx = Math.floor(((e.clientX - r.left) / r.width) * GRID_W);
      const gz = Math.floor(((e.clientY - r.top) / r.height) * GRID_H);
      this.game.focusCell(gx, gz);
    });
    this.dom.selection.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      if (btn.dataset.act === 'close') this.game.clearSelection();
      if (btn.dataset.act === 'demolish') this.game.demolishSelected();
      if (btn.dataset.act === 'focus') this.game.focusSelected();
    });
    this.dom.ghostbar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      if (btn.dataset.act === 'cancel') this.game.cancelBuild();
      if (btn.dataset.act === 'rotate') this.game.rotateBuild();
    });
    this.dom.modal.addEventListener('click', (e) => {
      if (e.target === this.dom.modal && !this.modalSticky) this.hideModal();
    });
  }

  setThumbnails(map) {
    this.thumbnails = map;
    for (const type of Object.keys(map)) {
      const img = this.dom.list.querySelector(`img[data-thumb="${type}"]`);
      if (img) {
        img.src = map[type];
        img.classList.remove('hidden');
        const glyph = img.parentElement?.querySelector('.bc-glyph');
        if (glyph) glyph.style.display = 'none';
      }
    }
  }

  renderTabs() {
    const cats = [ROAD_TAB, ...CATEGORIES, FLEET_TAB];
    this.dom.tabs.innerHTML = cats.map(c => `
      <button class="build-tab ${c.id === this.category ? 'active' : ''}" data-cat="${c.id}" role="tab" aria-selected="${c.id === this.category}">
        <svg viewBox="0 0 24 24"><path d="${c.icon}"/></svg>
        <span>${c.name}</span>
      </button>`).join('');
    $$('.build-tab', this.dom.tabs).forEach(t => t.addEventListener('click', () => {
      this.category = t.dataset.cat;
      this.renderTabs();
      this.renderBuildList();
    }));
  }

  renderBuildList() {
    const sim = this.game.sim;
    const money = sim?.money ?? 0;
    if (this.category === 'roads') {
      this.dom.list.style.gridTemplateColumns = '1fr';
      this.dom.list.innerHTML = `
        <div class="build-card road-card" data-road="1">
          <div class="bc-thumb" style="height:82px"><span class="bc-glyph" style="font-size:26px">═══</span></div>
          <div class="bc-info"><div class="bc-name">Асфальтовая дорога</div>
          <div class="bc-meta"><span class="bc-cost">${fmtMoney(ROAD.cost)} / клетка</span><span class="bc-size">1×1</span></div></div>
        </div>
        <div class="build-card demolish-card" data-demolish="1">
          <div class="bc-thumb" style="height:64px"><span class="bc-glyph" style="font-size:22px;color:#d98b74">✕</span></div>
          <div class="bc-info"><div class="bc-name">Снести постройку</div><div class="bc-meta"><span class="bc-size">Кликните по объекту или дороге</span></div></div>
        </div>`;
      this.dom.list.style.gridTemplateColumns = '1fr 1fr';
      $('[data-road]').addEventListener('click', () => this.game.startBuild({ kind: 'road' }));
      $('[data-demolish]').addEventListener('click', () => this.game.startBuild({ kind: 'demolish' }));
      return;
    }
    if (this.category === 'demolish') {
      this.dom.list.style.gridTemplateColumns = '1fr';
      this.dom.list.innerHTML = `
        <div class="build-card" data-demolish="1" style="padding:22px 14px;text-align:center;align-items:center">
          <div style="font-size:30px;color:#d98b74;margin-bottom:6px">✕</div>
          <div class="bc-name" style="font-size:13px;white-space:normal">СНОС ЗДАНИЙ И ДОРОГ</div>
          <div class="bc-size" style="margin-top:6px;line-height:1.5;white-space:normal">Выберите инструмент, затем укажите объект на карте. Возврат — 22% стоимости, недостроя — 50%.</div>
        </div>`;
      $('[data-demolish]').addEventListener('click', () => this.game.startBuild({ kind: 'demolish' }));
      return;
    }
    if (this.category === 'fleet') {
      this.renderFleetList();
      return;
    }
    this.dom.list.style.gridTemplateColumns = '';
    const stage = sim?.stageInfo?.();
    const items = Object.values(BUILDINGS).filter(b => b.cat === this.category);
    this.dom.list.innerHTML = (stage ? `
      <div class="stage-strip">
        <span class="stage-roman">ЭТАП ${stage.roman}</span>
        <b>${esc(stage.name)}</b>
        <span>${esc(stage.hint)}</span>
      </div>` : '') + items.map(b => {
      const thumb = this.thumbnails?.[b.id];
      const poor = money < b.cost;
      const lock = sim?.unlockRequirement?.(b.id);
      return `<button class="build-card ${poor ? 'poor' : ''} ${lock ? 'locked' : ''}" data-type="${b.id}" title="${esc(lock || b.desc)}">
        <div class="bc-thumb">
          <span class="bc-glyph">${esc(b.short)}</span>
          ${thumb ? `<img data-thumb="${b.id}" src="${thumb}" alt="">` : `<img class="hidden" data-thumb="${b.id}" alt="">`}
          <span class="bc-badge">${esc(b.series)}</span>
          ${lock ? '<span class="bc-lock">ЗАКРЫТО</span>' : ''}
        </div>
        <div class="bc-info">
          <div class="bc-name">${esc(b.name)}</div>
          <div class="bc-meta"><span class="bc-cost">${fmtMoney(b.cost)}</span><span class="bc-size">${b.w}×${b.h}${b.residents ? ` · ${b.residents} мест` : b.jobs ? ` · ${b.jobs} раб.` : ''}</span></div>
          ${lock ? `<div class="bc-req">${esc(lock)}</div>` : ''}
        </div>
      </button>`;
    }).join('');
    $$('.build-card', this.dom.list).forEach(card => {
      card.addEventListener('click', () => {
        const lock = this.game.sim?.unlockRequirement?.(card.dataset.type);
        if (lock) {
          this.game.ui?.toast(lock, 'err');
          this.game.audio.play('error');
          return;
        }
        this.game.startBuild({ kind: 'building', type: card.dataset.type });
      });
    });
  }

  renderFleetList() {
    const sim = this.game.sim;
    const money = sim?.money ?? 0;
    const fleet = sim?.fleet || {};
    this.dom.list.style.gridTemplateColumns = '1fr';
    const owned = Object.values(fleet).reduce((s, n) => s + (n || 0), 0);
    const capacity = sim?.residentialCapacity?.() ?? 0;
    const room = Math.floor(capacity - (sim?.population || 0));
    const cards = Object.values(VEHICLES).map(v => {
      const req = sim?.vehicleRequirement?.(v.id);
      const count = fleet[v.id] || 0;
      const poor = money < v.cost;
      return `<button class="fleet-card ${req ? 'locked' : ''} ${poor ? 'poor' : ''}" data-vehicle="${v.id}">
        <div class="fleet-badge">${esc(v.icon)}</div>
        <div class="fleet-info">
          <div class="fleet-name">${esc(v.name)}</div>
          <div class="fleet-meta"><span>${fmtMoney(v.cost)}</span><span>содерж. ${fmtMoney(v.upkeep)}/мес</span></div>
          <div class="fleet-desc">${esc(req || v.desc)}</div>
        </div>
        <div class="fleet-owned">×${count}</div>
      </button>`;
    }).join('');
    this.dom.list.innerHTML = `
      <div class="stage-strip fleet-strip">
        <span class="stage-roman">АВТОПАРК</span>
        <b>${owned} машин</b>
        <span>Закупайте технику сами. Автобаза обязательна для дорожной техники, порт — для судов, станция — для тепловозов.</span>
      </div>
      ${cards}
      <button class="fleet-card migrant-card ${room < 5 ? 'locked' : ''}" data-migrant="1">
        <div class="fleet-badge">ЛЮДИ</div>
        <div class="fleet-info">
          <div class="fleet-name">Вербовка рабочих · 25 человек</div>
          <div class="fleet-meta"><span>${fmtMoney(MIGRANT_COST)}</span><span>свободно мест: ${Math.max(0, room)}</span></div>
          <div class="fleet-desc">${room < 5 ? 'Сначала сдайте жильё — людям нужны койки.' : 'Приезжают на автобусах и поездах. Быстро заселяют новые дома, но требуют работы и услуг.'}</div>
        </div>
        <div class="fleet-owned">+25</div>
      </button>`;
    $$('[data-vehicle]', this.dom.list).forEach(card => {
      card.addEventListener('click', () => this.game.buyVehicle(card.dataset.vehicle));
    });
    $('[data-migrant]', this.dom.list).addEventListener('click', () => this.game.recruitMigrants());
  }

  updateBuildAffordability() {
    const money = this.game.sim?.money ?? 0;
    for (const card of $$('.build-card', this.dom.list)) {
      const type = card.dataset.type;
      if (!type) continue;
      card.classList.toggle('poor', money < BUILDINGS[type].cost);
    }
    for (const card of $$('.fleet-card', this.dom.list)) {
      const id = card.dataset.vehicle;
      if (!id) continue;
      card.classList.toggle('poor', money < VEHICLES[id].cost);
    }
  }

  openFleetCatalogue() {
    this.category = 'fleet';
    this.renderTabs();
    this.renderBuildList();
    this.setBuildPanel(true);
  }

  setBuildPanel(open) {
    this.dom.panel.classList.toggle('open', open);
    if (open) {
      this.renderBuildList();
      this.dom.onboarding?.classList.add('hidden');
    }
  }

  isMobile() { return window.matchMedia('(max-width: 900px)').matches; }

  setBuildMode(info) {
    this.currentBuild = info;
    if (!info) {
      this.dom.ghostbar.classList.add('hidden');
      this.dom.rotateFab.classList.add('hidden');
      this.dom.fab?.classList.remove('hidden');
      $('#scene').classList.remove('building');
      for (const c of $$('.build-card', this.dom.list)) c.classList.remove('active');
      return;
    }
    this.dom.onboarding?.classList.add('hidden');
    $('#scene').classList.add('building');
    this.dom.rotateFab.classList.toggle('hidden', info.kind !== 'building');
    this.dom.fab?.classList.add('hidden');
    this.dom.ghostbar.classList.remove('hidden');
    const name = info.kind === 'road' ? 'ДОРОГА' : info.kind === 'demolish' ? 'СНОС' : BUILDINGS[info.type]?.name || '';
    const cost = info.kind === 'road' ? `${fmtMoney(ROAD.cost)} / клетка` : info.kind === 'demolish' ? 'возврат 22%' : fmtMoney(BUILDINGS[info.type]?.cost || 0);
    this.dom.ghostbar.innerHTML = `
      <span class="gb-name">${esc(name)}</span><span class="gb-cost">${cost}</span>
      ${info.kind === 'building' ? '<button class="btn" data-act="rotate">R · ПОВОРОТ</button>' : ''}
      <button class="btn" data-act="cancel">ОТМЕНА</button>`;
    for (const c of $$('.build-card', this.dom.list)) {
      c.classList.toggle('active', c.dataset.type === info.type);
    }
    if (this.isMobile()) this.setBuildPanel(false);
  }

  update(sim) {
    const d = sim.daily || {};
    const lastFin = sim.lastFinance;
    const nowMoney = sim.money;
    const pop = Math.round(sim.population);
    const zoom = $('#mini-zoom');
    if (zoom) zoom.textContent = `${GRID_W}×${GRID_H}`;
    this.dom.money.textContent = fmtMoney(nowMoney);
    this.dom.money.classList.toggle('bad', nowMoney < 0);
    if (this.lastMoney !== null) {
      const diff = Math.round(nowMoney - this.lastMoney);
      this.dom.moneyDelta.textContent = diff === 0 ? '—' : `${diff > 0 ? '+' : ''}${fmtNum(diff)} ₽`;
      this.dom.moneyDelta.className = 'stat-delta ' + (diff > 0 ? 'pos' : diff < 0 ? 'neg' : '');
    } else if (lastFin) {
      this.dom.moneyDelta.textContent = `${lastFin.net >= 0 ? 'профицит' : 'дефицит'} ${fmtNum(Math.abs(lastFin.net))} ₽/мес`;
      this.dom.moneyDelta.className = 'stat-delta ' + (lastFin.net >= 0 ? 'pos' : 'neg');
    }
    this.lastMoney = nowMoney;

    this.dom.pop.textContent = fmtNum(pop);
    if (this.lastPop !== null) {
      const diff = pop - this.lastPop;
      this.dom.popDelta.textContent = diff === 0 ? 'стабильно' : `${diff > 0 ? '+' : ''}${diff} за период`;
      this.dom.popDelta.className = 'stat-delta ' + (diff > 0 ? 'pos' : diff < 0 ? 'neg' : '');
    }
    this.lastPop = pop;

    const hap = Math.round(sim.happiness);
    this.dom.happy.textContent = hap + '%';
    this.dom.happyBar.style.width = hap + '%';
    this.dom.happyBar.style.background = hap > 66 ? 'var(--green)' : hap > 45 ? 'var(--gold)' : 'var(--rust)';

    const jobs = Math.round(d.jobs || 0), wf = Math.round(d.workforce || 0), employed = Math.round(d.employed || 0);
    this.dom.jobs.textContent = `${this.empl(employed)}/${this.empl(wf)}`;
    this.dom.jobs.classList.toggle('bad', d.unemployment > .12);
    this.dom.workforce.textContent = jobs ? `мест: ${jobs} · безраб. ${Math.round((d.unemployment || 0) * 100)}%` : 'нет рабочих мест';

    const ps = Math.round(d.powerSupply || 0), pd = Math.round(d.powerDemand || 0);
    this.dom.power.textContent = pd ? `${pd} / ${ps}` : '—';
    this.dom.power.classList.toggle('bad', (d.powerCover ?? 1) < .8);
    this.dom.powerNote.textContent = `МВт · сеть ${Math.round((d.powerCover ?? 1) * 100)}%`;

    const hs = Math.round(d.heatSupply || 0), hd = Math.round(d.heatDemand || 0);
    this.dom.heat.textContent = hd ? `${hd} / ${hs}` : '—';
    this.dom.heat.classList.toggle('bad', sim.isCold() && (d.heatCover ?? 1) < .8);
    this.dom.heatNote.textContent = sim.isCold() ? `Гкал/ч · ${Math.round((d.heatCover ?? 1) * 100)}%` : 'сезон отопления закрыт';

    const storage = sim.storageCap();
    this.dom.supply.textContent = `Еда ${Math.round(sim.stocks.food)} · Товары ${Math.round(sim.stocks.goods)}`;
    this.dom.supply.classList.toggle('bad', d.foodSat < .35);
    this.dom.coal.textContent = `УГОЛЬ ${Math.round(sim.stocks.coal)} / ${storage} т`;
    this.dom.coal.classList.toggle('neg', sim.stocks.coal < (d.coalNeed || 0) * 4);

    // date / weather
    const date = sim.date;
    this.dom.dateDay.textContent = String(date.getUTCDate()).padStart(2, '0');
    this.dom.dateMonth.textContent = MONTHS_GEN[date.getUTCMonth()].toUpperCase();
    this.dom.dateYear.textContent = String(date.getUTCFullYear());
    this.dom.dateWeekday.textContent = WEEKDAYS[date.getUTCDay()];
    const month = date.getUTCMonth();
    this.dom.season.textContent = month <= 1 || month === 11 ? 'ЗИМА' : month <= 4 ? 'ВЕСНА' : month <= 7 ? 'ЛЕТО' : 'ОСЕНЬ';
    const t = Math.round(sim.weather.temp);
    const signs = { snow: '❄', rain: '☂', cloud: '☁', clear: '☀' };
    const names = { snow: 'СНЕГ', rain: 'ДОЖДЬ', cloud: 'ПАСМУРНО', clear: 'ЯСНО' };
    this.dom.weatherIcon.textContent = signs[sim.weather.precip] || '☁';
    this.dom.weatherText.textContent = `${t > 0 ? '+' : ''}${t}° · ${names[sim.weather.precip] || 'ПАСМУРНО'}`;

    this.updateObjectives(sim);
    this.updateSelection(sim);
    this.updateBuildAffordability();
    this.updateMinimap(sim);
  }

  empl(n) { return fmtNum(n); }

  updateObjectives(sim) {
    const objs = sim.objectives || [];
    const done = objs.filter(o => o.done).length;
    this.dom.objScore.textContent = `${done} / ${objs.length}`;
    this.dom.objectivesBody.innerHTML = objs.map(o => `
      <div class="obj-item ${o.done ? 'done' : ''}">
        <span class="obj-check">${o.done ? '✓' : ''}</span>
        <div class="obj-body"><div class="obj-title">${esc(o.title)}</div><div class="obj-progress">${o.progress}</div></div>
      </div>`).join('');
  }

  updateSelection(sim) {
    if (!sim.selectedBuilding) {
      this.dom.selection.classList.add('hidden');
      return;
    }
    if (this.currentBuild && this.currentBuild.kind !== 'demolish') {
      this.dom.selection.classList.add('hidden');
      return;
    }
    const b = sim.getBuilding(sim.selectedBuilding);
    if (!b) { this.dom.selection.classList.add('hidden'); return; }
    const def = BUILDINGS[b.type];
    const problems = sim.buildingProblems(b);
    const status = b.status === 'construction' ? `СТРОИТСЯ · ${Math.round(b.progress / b.buildDays * 100)}%` : problems.length ? 'ТРЕБУЕТ ВНИМАНИЯ' : 'РАБОТАЕТ';
    const statusClass = b.status === 'construction' ? 'warn' : problems.length ? 'err' : '';
    let cells;
    if (def.residents) {
      cells = [
        ['ЖИТЕЛИ', `${Math.round(b.residents)} / ${def.residents}`],
        ['ЭНЕРГИЯ', `${Math.round(b.servicePower * 100)}%`],
        ['ТЕПЛО', sim.isCold() ? `${Math.round(b.serviceHeat * 100)}%` : '—'],
        ['СОДЕРЖАНИЕ', `${fmtNum(def.upkeep)} ₽`],
      ];
    } else if (def.jobs) {
      cells = [
        ['РАБОЧИЕ', `${def.jobs} мест`],
        ['ЭНЕРГИЯ', `${Math.round(b.servicePower * 100)}%`],
        ['ПОДЪЕЗД', b.hasRoad ? 'есть' : 'нет'],
        ['СОДЕРЖАНИЕ', `${fmtNum(def.upkeep)} ₽`],
      ];
    } else {
      cells = [
        ['ПЛОЩАДЬ', `${b.w}×${b.h}`],
        ['ЭНЕРГИЯ', `${Math.round(b.servicePower * 100)}%`],
        ['СОДЕРЖАНИЕ', `${fmtNum(def.upkeep)} ₽`],
        ['СТАТУС', status],
      ];
    }
    const detail = b.status === 'construction'
      ? `Смета освоена. Работы завершатся через ${Math.max(0, b.buildDays - b.progress)} дн.`
      : problems.length ? `<span class="bad">${problems.map(p => p.text).join(' · ')}</span>. Подключите сети и дороги.`
        : def.desc;
    this.dom.selection.innerHTML = `
      <div class="sc-head">
        <div><div class="sc-title">${esc(def.name)}</div><div class="sc-sub">${esc(def.series)} · УЧАСТОК ${b.gx}:${b.gz}</div></div>
        <div style="display:flex;gap:7px;align-items:center"><span class="sc-status ${statusClass}">${status}</span><button class="sc-close" data-act="close">✕</button></div>
      </div>
      <div class="sc-grid">${cells.map(([k, v]) => `<div class="sc-cell"><span>${k}</span><b>${v}</b></div>`).join('')}</div>
      <div class="sc-note">${detail}</div>
      <div class="sc-actions">
        <button class="btn" data-act="focus">К ЦЕНТРУ</button>
        <button class="btn danger" data-act="demolish">СНЕСТИ · +${fmtMoney(def.cost * (b.status === 'construction' ? .5 : .22), true)}</button>
      </div>`;
    this.dom.selection.classList.remove('hidden');
  }

  toast(text, type = 'info') {
    const el = document.createElement('div');
    el.className = 'toast ' + (type === 'err' ? 'err' : type === 'ok' ? 'ok' : '');
    el.textContent = text;
    this.dom.toasts.appendChild(el);
    this.toasts.push(el);
    while (this.toasts.length > 4) {
      const old = this.toasts.shift();
      old.remove();
    }
    setTimeout(() => {
      el.classList.add('out');
      setTimeout(() => { el.remove(); this.toasts = this.toasts.filter(t => t !== el); }, 420);
    }, 4600);
  }

  ticker(text) { this.dom.ticker.textContent = text; }

  showTooltip(html, x, y) {
    const el = this.dom.tooltip;
    el.innerHTML = html;
    el.classList.remove('hidden');
    const w = Math.min(240, window.innerWidth - 20);
    el.style.left = Math.max(10, Math.min(window.innerWidth - 10, x)) + 'px';
    el.style.top = Math.max(10, Math.min(window.innerHeight - 10, y - 8)) + 'px';
  }

  hideTooltip() { this.dom.tooltip.classList.add('hidden'); }

  setSpeed(speed) {
    $$('.speed-btn').forEach(b => b.classList.toggle('active', Number(b.dataset.speed) === speed));
    const pause = $('.speed-btn[data-speed="0"]');
    pause.classList.toggle('paused', speed === 0);
    const ms = $('#mobile-speed');
    if (ms) ms.textContent = speed === 0 ? 'II' : `${speed}×`;
  }

  showOnboarding() {
    if (localStorage.getItem('zarechye_onboarded') === '1') return;
    this.dom.onboarding.classList.remove('hidden');
  }

  // ---------- modals ----------
  openModal(html, { dark = false, sticky = false, cls = '' } = {}) {
    this.modalOpen = true;
    this.modalSticky = sticky;
    this.dom.modal.classList.remove('hidden');
    this.dom.modal.innerHTML = `<div class="modal ${dark ? 'dark' : ''} ${cls}">${html}</div>`;
    return this.dom.modal.firstElementChild;
  }

  hideModal() {
    this.modalOpen = false;
    this.modalSticky = false;
    this.dom.modal.classList.add('hidden');
    this.dom.modal.innerHTML = '';
    this.pendingEvent = null;
  }

  showEvent(ev) {
    this.pendingEvent = ev;
    const modal = this.openModal(`
      <div class="modal-head">
        <div class="modal-kicker">${esc(ev.kicker)}</div>
        <h2>${esc(ev.title)}</h2>
        <div class="modal-stamp">${esc(ev.stamp)}</div>
      </div>
      <div class="modal-body">
        <p>${esc(ev.text)}</p>
        <div class="modal-choices">
          ${ev.choices.map((c, i) => `<button class="choice" data-choice="${i}"><b>${esc(c.label)}</b><span>${esc(c.detail)}</span></button>`).join('')}
        </div>
        <p class="small" style="margin-top:12px">Решение вступит в силу немедленно. Игра приостановлена.</p>
      </div>
    `, { sticky: true });
    $$('.choice', modal).forEach(btn => btn.addEventListener('click', () => {
      $$('.choice', modal).forEach(b => b.disabled = true);
      this.game.resolveEvent(Number(btn.dataset.choice));
    }));
  }

  showMenu() {
    const sim = this.game.sim;
    const date = sim.date;
    const modal = this.openModal(`
      <div class="modal-head">
        <div class="modal-kicker">ШТАБ ГОРОДСКОГО ХОЗЯЙСТВА</div>
        <h2>ЗАРЕЧЬЕ · 1999</h2>
        <div class="modal-stamp">УПРАВЛЕНИЕ</div>
      </div>
      <div class="modal-body">
        <p>На дворе <b>${date.getUTCDate()} ${MONTHS_GEN[date.getUTCMonth()]} ${date.getUTCFullYear()} года</b>. Население — ${fmtNum(Math.round(sim.population))} человек, казна — ${fmtMoney(sim.money)}.</p>
        <p class="small">Сохранение выполняется автоматически в конце каждого месяца и при выходе. Игра идёт в реальном времени; пауза — кнопка «II».</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:12px 0">
          <button class="btn" id="m-save">СОХРАНИТЬ СЕЙЧАС</button>
          <button class="btn" id="m-sound">ЗВУК: ${this.game.audio.enabled ? 'ВКЛ' : 'ВЫКЛ'}</button>
          <button class="btn" id="m-status">СОСТОЯНИЕ ГОРОДА</button>
          <button class="btn" id="m-help">КАК ИГРАТЬ</button>
          <button class="btn" id="m-fleet">ТРАНСПОРТ И ЛЮДИ</button>
          <button class="btn" id="m-world">КАРТА МИРА · 1999</button>
        </div>
        <div style="border-top:1px solid rgba(30,40,43,.18);padding-top:10px;margin-top:12px">
          <div class="small" style="margin-bottom:6px">УПРАВЛЕНИЕ КАМЕРОЙ</div>
          <div style="font-size:10px;line-height:1.6;color:#4d5b5e">
            <b>ПК:</b> ЛКМ — панорама и выбор · ПКМ — поворот · колесо — масштаб · WASD — движение · Q/E — поворот · R — поворот здания · Space — пауза<br>
            <b>Телефон:</b> одно касание — выбор/постройка · перетаскивание — панорама · два пальца — масштаб и поворот
          </div>
        </div>
        <div class="actions" style="justify-content:space-between;margin-top:16px">
          <button class="btn danger" id="m-restart">НОВАЯ ИГРА</button>
          <button class="btn primary" id="m-close">ПРОДОЛЖИТЬ</button>
        </div>
      </div>
    `, { dark: true, sticky: false });
    $('#m-close', modal).addEventListener('click', () => this.hideModal());
    $('#m-save', modal).addEventListener('click', () => { this.game.save(true); this.toast('Игра сохранена.', 'ok'); });
    $('#m-sound', modal).addEventListener('click', (e) => { this.game.toggleSound(); e.currentTarget.textContent = `ЗВУК: ${this.game.audio.enabled ? 'ВКЛ' : 'ВЫКЛ'}`; });
    $('#m-status', modal).addEventListener('click', () => this.showStatus());
    $('#m-help', modal).addEventListener('click', () => this.showHelp());
    $('#m-world', modal).addEventListener('click', () => this.showWorldMap());
    $('#m-fleet', modal).addEventListener('click', () => {
      this.hideModal();
      this.category = 'fleet';
      this.renderTabs();
      this.renderBuildList();
      this.setBuildPanel(true);
    });
    $('#m-restart', modal).addEventListener('click', () => this.confirmRestart());
  }

  confirmRestart() {
    const modal = this.openModal(`
      <div class="modal-head"><div class="modal-kicker">НОВАЯ ИГРА</div><h2>Начать заново?</h2></div>
      <div class="modal-body">
        <p>Текущее хозяйство будет удалено, сохранение — перезаписано. Начнётся март 1999 года.</p>
        <div class="actions"><button class="btn" id="r-no">ОТМЕНА</button><button class="btn primary" id="r-yes">НАЧАТЬ С НУЛЯ</button></div>
      </div>`, { dark: true, sticky: true });
    $('#r-no', modal).addEventListener('click', () => this.hideModal());
    $('#r-yes', modal).addEventListener('click', () => this.game.newGame());
  }

  showStatus() {
    const sim = this.game.sim;
    const b = sim.breakdown || {};
    const rows = [
      ['Базовый уровень', b.base || 0],
      ['Питание', b.food || 0],
      ['Товары', b.goods || 0],
      ['Магазины', b.shop || 0],
      ['Электроэнергия', b.power || 0],
      ['Отопление', b.heat || 0],
      ['Вода', b.water || 0],
      ['Занятость', b.jobs || 0],
      ['Школа', b.school || 0],
      ['Медицина', b.health || 0],
      ['Отдых', b.park || 0],
      ['Экология', b.pollution || 0],
      ['Налоги', b.tax || 0],
      ['События', b.event || 0],
    ];
    const d = sim.daily;
    const bar = (v, good = true, max = 100) => {
      const p = Math.max(0, Math.min(100, v));
      return `<div class="statusbar"><i style="width:${p}%;background:${good ? '#5f8552' : '#b8422e'}"></i></div>`;
    };
    const modal = this.openModal(`
      <div class="modal-head">
        <div class="modal-kicker">СОСТОЯНИЕ ГОРОДСКОГО ХОЗЯЙСТВА</div>
        <h2>Сводка на ${sim.date.getUTCDate()} ${MONTHS_GEN[sim.date.getUTCMonth()]}</h2>
      </div>
      <div class="modal-body">
        <div style="display:flex;gap:14px;align-items:baseline"><div style="font-size:38px;font-weight:800;color:#1d2b2e">${Math.round(sim.happiness)}%</div><div style="font-size:10px;color:#5c6a6c">СЧАСТЬЕ · ЦЕЛЬ ${Math.round(sim.happinessTarget)}%</div></div>
        ${bar(sim.happiness)}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 20px;margin-top:12px;font-size:10.5px">
          <div><b>Жители</b><br>${Math.round(sim.population)} / ${Math.round(sim.buildings.filter(x => BUILDINGS[x.type].residents).reduce((s, x) => s + (x.status === 'active' ? BUILDINGS[x.type].residents : 0), 0))} мест</div>
          <div><b>Работа</b><br>${Math.round(d.employed)} из ${Math.round(d.workforce)} заняты · ${Math.round(d.jobs)} мест</div>
          <div><b>Энергия</b><br>${Math.round(d.powerDemand)} / ${Math.round(d.powerSupply)} МВт · покрытие ${Math.round((d.powerCover || 0) * 100)}%</div>
          <div><b>Тепло</b><br>${Math.round(d.heatDemand)} / ${Math.round(d.heatSupply)} ед. · покрытие ${Math.round((d.heatCover || 0) * 100)}%</div>
          <div><b>Снабжение</b><br>Еда ${Math.round(sim.stocks.food)} т · Товары ${Math.round(sim.stocks.goods)} т · Уголь ${Math.round(sim.stocks.coal)} т</div>
          <div><b>Экология</b><br>Индекс загрязнения ${d.pollution.toFixed(1)}</div>
        </div>
        <div style="margin:14px 0 5px;font-size:8px;letter-spacing:.15em;color:#6b797a;font-weight:700">СОСТАВЛЯЮЩИЕ СЧАСТЬЯ</div>
        <table>${rows.map(([k, v]) => `<tr><td>${k}</td><td class="num" style="color:${v < 0 ? '#a24030' : '#3f5a3b'};width:56px">${v > 0 ? '+' : ''}${v.toFixed(1)}</td><td style="width:90px"><div class="statusbar" style="margin:0"><i style="width:${Math.min(100, Math.abs(v) * 4)}%;background:${v < 0 ? '#b8422e' : '#7d9c69'}"></i></div></td></tr>`).join('')}</table>
        <div style="margin:12px 0 4px;font-size:8px;letter-spacing:.15em;color:#6b797a;font-weight:700">НАЛОГОВАЯ СТАВКА</div>
        <div style="display:flex;align-items:center;gap:10px">
          <input id="tax" type="range" min="0" max="35" step="1" value="${sim.taxRate}" style="flex:1;accent-color:#8f2e20">
          <b id="tax-val" style="font-size:15px;width:48px">${sim.taxRate}%</b>
        </div>
        <p class="small" style="margin-top:4px">Выше налог — больше доходов, но ниже доверие. 13% — базовая ставка 1999 года.</p>
        <div class="actions"><button class="btn primary" id="st-close">ЗАКРЫТЬ</button></div>
      </div>`, { dark: false, sticky: false });
    $('#st-close', modal).addEventListener('click', () => this.hideModal());
    const tax = $('#tax', modal);
    tax.addEventListener('input', () => {
      $('#tax-val', modal).textContent = tax.value + '%';
      this.game.setTaxRate(Number(tax.value));
    });
  }

  showWorldMap() {
    const sim = this.game.sim;
    const fleet = sim.fleet || {};
    const fleetCount = Object.values(fleet).reduce((s, n) => s + (n || 0), 0);
    const nato = [
      ['США', 172, 168], ['КАНАДА', 158, 108], ['ВЕЛИКОБРИТАНИЯ', 408, 116],
      ['ФРАНЦИЯ', 416, 150], ['ФРГ', 442, 134], ['ИТАЛИЯ', 446, 166],
      ['ИСПАНИЯ', 398, 173], ['ТУРЦИЯ', 486, 172], ['ПОЛЬША', 462, 128],
      ['НОРВЕГИЯ', 430, 92], ['ГРЕЦИЯ', 466, 176], ['ВЕНГРИЯ', 456, 146],
    ];
    const stars = nato.map(([name, x, y]) => `
      <g transform="translate(${x} ${y})">
        <circle r="8.5" fill="#264a6b" stroke="#a9c5da" stroke-width="1"/>
        <path d="M0 -5.2 L1.5 -1.6 L5.3 -1.6 L2.2 .8 L3.4 4.5 L0 2.3 L-3.4 4.5 L-2.2 .8 L-5.3 -1.6 L-1.5 -1.6Z" fill="#eaf2f8"/>
        <text y="17" text-anchor="middle" font-size="7.5" letter-spacing=".06em" fill="#b9cbd8">${esc(name)}</text>
      </g>`).join('');
    const memberCount = 19;
    const modal = this.openModal(`
      <div class="modal-head">
        <div class="modal-kicker">ГЕОПОЛИТИЧЕСКАЯ СВОДКА · 1999</div>
        <h2>Мир на рубеже эпох</h2>
        <div class="modal-stamp">СЕКРЕТНО</div>
      </div>
      <div class="modal-body">
        <div class="world-map">
          <svg viewBox="0 0 900 430" role="img" aria-label="Схематичная карта мира 1999 года: Россия и НАТО">
            <rect width="900" height="430" fill="#0b151a"/>
            <g stroke="#1c2c31" stroke-width="1" opacity=".7">
              ${Array.from({ length: 17 }, (_, i) => `<line x1="${i * 56 + 20}" y1="0" x2="${i * 56 + 20}" y2="430"/>`).join('')}
              ${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${i * 54 + 20}" x2="900" y2="${i * 54 + 20}"/>`).join('')}
            </g>
            <!-- Северная Америка -->
            <path d="M78 116 L120 78 L178 70 L226 88 L250 116 L232 142 L208 158 L192 190 L170 214 L152 192 L138 168 L108 154 Z" fill="#2b3b37" stroke="#40544c" stroke-width="1.5"/>
            <!-- Южная Америка -->
            <path d="M196 214 L232 208 L254 230 L248 278 L226 330 L206 360 L190 332 L184 284 L172 246 Z" fill="#2b3b37" stroke="#40544c" stroke-width="1.5"/>
            <!-- Европа -->
            <path d="M390 100 L424 86 L456 94 L474 112 L466 132 L446 146 L430 168 L408 162 L394 140 Z" fill="#2b3b37" stroke="#40544c" stroke-width="1.5"/>
            <!-- Африка -->
            <path d="M400 178 L444 172 L474 190 L468 238 L446 286 L416 322 L392 288 L384 240 L386 206 Z" fill="#2b3b37" stroke="#40544c" stroke-width="1.5"/>
            <!-- Азия / Россия -->
            <path d="M474 94 L540 64 L636 58 L724 70 L788 96 L808 132 L766 154 L706 164 L644 174 L586 166 L540 180 L506 160 L486 132 Z" fill="#74261d" stroke="#d9a441" stroke-width="2"/>
            <path d="M540 180 L590 190 L620 216 L598 248 L558 238 L532 212 Z" fill="#2b3b37" stroke="#40544c" stroke-width="1.5"/>
            <!-- Австралия -->
            <path d="M714 282 L770 274 L804 296 L790 330 L742 338 L712 316 Z" fill="#2b3b37" stroke="#40544c" stroke-width="1.5"/>
            <!-- Гренландия -->
            <path d="M262 48 L310 42 L326 72 L296 98 L266 82 Z" fill="#31423d" stroke="#40544c" stroke-width="1.5"/>
            ${stars}
            <!-- Россия: медведь -->
            <g transform="translate(660 112)">
              <circle r="23" fill="#f4ead2" stroke="#d9a441" stroke-width="2"/>
              <circle cx="-14" cy="-15" r="7" fill="#3c2a1d"/>
              <circle cx="14" cy="-15" r="7" fill="#3c2a1d"/>
              <circle r="16" fill="#3c2a1d"/>
              <ellipse cy="6" rx="8" ry="6" fill="#c9a58a"/>
              <circle cy="-15" r="2.3" fill="#120d09"/>
              <circle cy="-9" r="2" fill="#120d09"/>
              <ellipse cy="8" rx="3" ry="2" fill="#120d09"/>
            </g>
            <text x="660" y="150" text-anchor="middle" font-size="13" font-weight="700" letter-spacing=".12em" fill="#f4ead2">РОССИЯ · МЕДВЕДЬ</text>
            <text x="622" y="86" text-anchor="middle" font-size="9" letter-spacing=".16em" fill="#d9a441">ЗАРЕЧЬЕ</text>
            <circle cx="622" cy="76" r="3" fill="#d9a441"/>
          </svg>
          <div class="world-legend">
            <span><i class="wl-bear"></i> МЕДВЕДЬ — РОССИЯ</span>
            <span><i class="wl-star">★</i> ЗВЕЗДА — НАТО (${memberCount} стран)</span>
            <span><i class="wl-town"></i> ВАШ РАЙОН</span>
          </div>
        </div>
        <p class="small" style="margin-top:10px">Схематичная карта 1999 года. После расширения НАТО на восток Россия и Запад делят Европу; Заречье — маленькая точка на карте, но у района есть свой флот, автобаза и атомный проект.</p>
        <div class="world-grid">
          <div><span>РОССИЯ</span><b>МЕДВЕДЬ</b><p>Ядерный щит, СНГ, речной и железнодорожный транспорт. Область ждёт от Заречья угля, тепла и рабочих мест.</p></div>
          <div><span>НАТО</span><b>ЗВЕЗДА</b><p>США, Канада, Западная Европа, Турция, Польша, Чехия и Венгрия. В 1999-м альянс бомбит Югославию — сводки тревожные.</p></div>
          <div><span>ВАШ ФЛОТ</span><b>${fleetCount} ед.</b><p>Автобусы, грузовики, краны, суда и тепловозы. Закупаются за бюджет района во вкладке «ТРАНСПОРТ».</p></div>
        </div>
        <div class="actions" style="justify-content:space-between">
          <button class="btn" id="w-fleet">ОТКРЫТЬ ТРАНСПОРТ</button>
          <button class="btn primary" id="w-close">ПОНЯТНО</button>
        </div>
      </div>`, { dark: true, sticky: false });
    $('#w-close', modal).addEventListener('click', () => this.hideModal());
    $('#w-fleet', modal).addEventListener('click', () => {
      this.hideModal();
      this.category = 'fleet';
      this.renderTabs();
      this.renderBuildList();
      this.setBuildPanel(true);
    });
  }

  showHelp() {
    const modal = this.openModal(`
      <div class="modal-head"><div class="modal-kicker">ПАМЯТКА ХОЗЯЙСТВЕННИКА</div><h2>Как выжить в 1999-м</h2></div>
      <div class="modal-body">
        <p><b>1. Начните со стройбазы.</b> В 1999-м города нет: только грунтовый подъезд. Поставьте стройбазу рядом с дорогой — без неё бригады не выйдут на площадку.</p>
        <p><b>2. Сети раньше жилья.</b> Проведите дороги, постройте водонапорную башню и котельную или ТЭЦ. После этого открываются жильё, сервис и промзона.</p>
        <p><b>3. Дороги — всему голова.</b> Каждое здание должно примыкать к дороге. Без подъезда не будет ни угля, ни товаров, ни стройки.</p>
        <p><b>4. Тепло критично зимой.</b> Уголь расходуется каждый день; разрез, Ж/Д станция и порт пополняют склад. Следите за запасами.</p>
        <p><b>5. Транспорт закупается за бюджет.</b> Во вкладке «ТРАНСПОРТ» покупайте автобусы, грузовики, краны, скорые, суда и тепловозы, вербуйте рабочих. Каждая машина требует содержания.</p>
        <p><b>6. АЭС — поздний этап.</b> Сначала ТЭЦ, затем 300 жителей. Атомная станция даёт 260 МВт, но стоит 9,5 млн ₽ и строится полгода.</p>
        <div class="actions"><button class="btn primary" id="h-close">ПОНЯТНО</button></div>
      </div>`, { dark: true, sticky: false });
    $('#h-close', modal).addEventListener('click', () => this.hideModal());
  }

  showEnding(reason) {
    const sim = this.game.sim;
    const score = Math.round(sim.population * 1.2 + sim.happiness * 8 + sim.money / 12000 + (sim.objectivesDone.main ? 500 : 0));
    const rank = score > 1600 ? 'ЛУЧШИЙ РАЙОН ОБЛАСТИ' : score > 1100 ? 'КРЕПКОЕ ХОЗЯЙСТВО' : score > 700 ? 'ТРУДНЫЙ ГОД' : 'НА ГРАНИ ВЫЖИВАНИЯ';
    const reasonText = reason === 'bankrupt'
      ? 'Казна ушла в минус, кредиторы и область требуют объяснений. Хозяйство на грани передачи внешнему управлению.'
      : '2000 год закончился. Область подводит итоги: что построено, чем живёт Заречье и каким его запомнят.';
    const modal = this.openModal(`
      <div class="modal-head">
        <div class="modal-kicker">${reason === 'bankrupt' ? 'ФИНАНСОВЫЙ КРИЗИС' : 'ИТОГИ ДВУХЛЕТИЯ'}</div>
        <h2>${reason === 'bankrupt' ? 'Хозяйство на грани' : 'Заречье · 1999–2000'}</h2>
        <div class="modal-stamp">${reason === 'bankrupt' ? 'КРИЗИС' : 'ИТОГ'}</div>
      </div>
      <div class="modal-body">
        <p>${reasonText}</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0;font-size:11px">
          <div><b>Население</b><br>${Math.round(sim.population)} чел.</div>
          <div><b>Счастье</b><br>${Math.round(sim.happiness)}%</div>
          <div><b>Казна</b><br>${fmtMoney(sim.money)}</div>
          <div><b>Рабочие места</b><br>${Math.round(sim.daily.jobs)}</div>
          <div><b>Домов</b><br>${sim.buildings.filter(x => BUILDINGS[x.type].residents).length}</div>
          <div><b>Зданий всего</b><br>${sim.buildings.length}</div>
        </div>
        <p style="font-size:15px;letter-spacing:.06em"><b>${rank}</b><br><span class="small">Оценка хозяйства: ${score} из 2000</span></p>
        <div class="actions" style="justify-content:space-between">
          <button class="btn" id="e-restart">НОВАЯ ИГРА</button>
          <button class="btn primary" id="e-continue">ПРОДОЛЖИТЬ</button>
        </div>
      </div>`, { dark: false, sticky: true });
    $('#e-restart', modal).addEventListener('click', () => this.game.newGame());
    $('#e-continue', modal).addEventListener('click', () => { this.hideModal(); this.game.continueAfterEnd(); });
  }

  showBailout() {
    const modal = this.openModal(`
      <div class="modal-head"><div class="modal-kicker">ОБЛАСТНАЯ КОМИССИЯ</div><h2>Кредит на выживание</h2></div>
      <div class="modal-body">
        <p>Казна пуста, но город ещё можно спасти. Область готова выдать стабилизационный кредит 1 200 000 ₽ под гарантии имущества.</p>
        <div class="actions"><button class="btn primary" id="b-yes">ПРИНЯТЬ КРЕДИТ</button><button class="btn" id="b-no">ПОЗЖЕ</button></div>
      </div>`, { dark: true, sticky: true });
    $('#b-yes', modal).addEventListener('click', () => { this.hideModal(); this.game.bailout(); });
    $('#b-no', modal).addEventListener('click', () => this.hideModal());
  }

  // ---------- minimap ----------
  drawMinimapStatic() {
    const c = this.dom.minimap, ctx = c.getContext('2d');
    ctx.fillStyle = '#1a241c'; ctx.fillRect(0, 0, c.width, c.height);
  }

  updateMinimap(sim) {
    if (!this._miniAt) this._miniAt = 0;
    const now = performance.now();
    if (now - this._miniAt < 450) return;
    this._miniAt = now;
    const c = this.dom.minimap, ctx = c.getContext('2d');
    const sx = c.width / GRID_W, sz = c.height / GRID_H;
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#26321f'; ctx.fillRect(0, 0, c.width, c.height);
    // subtle grass variation
    ctx.fillStyle = '#2c3a24';
    for (let i = 0; i < 30; i++) {
      ctx.fillRect((i * 37) % c.width, (i * 53) % c.height, 12, 8);
    }
    for (const k of sim.roads) {
      const [x, z] = k.split(',').map(Number);
      ctx.fillStyle = '#747d78';
      ctx.fillRect(x * sx, z * sz, sx + .6, sz + .6);
    }
    const colors = { housing: '#c8b78d', service: '#7aa0a3', utility: '#c47c4d', industry: '#a4553e' };
    for (const b of sim.buildings) {
      const def = BUILDINGS[b.type];
      ctx.fillStyle = b.status === 'construction' ? '#8f6f4b' : (colors[def.cat] || '#999');
      ctx.fillRect(b.gx * sx + .6, b.gz * sz + .6, b.w * sx - 1.2, b.h * sz - 1.2);
    }
    if (sim.selectedBuilding) {
      const b = sim.getBuilding(sim.selectedBuilding);
      if (b) {
        ctx.strokeStyle = '#f0c46a'; ctx.lineWidth = 1.5;
        ctx.strokeRect(b.gx * sx, b.gz * sz, b.w * sx, b.h * sz);
      }
    }
    // camera target
    const cx = ((this.game.engine.cameraTarget.x / (GRID_W * 8)) + .5) * c.width;
    const cz = ((this.game.engine.cameraTarget.z / (GRID_H * 8)) + .5) * c.height;
    ctx.strokeStyle = 'rgba(240,235,215,.85)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cz, 6, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 9, cz); ctx.lineTo(cx + 9, cz); ctx.moveTo(cx, cz - 9); ctx.lineTo(cx, cz + 9); ctx.stroke();
  }

  refreshSound(enabled) {
    const btn = $('#sound-btn');
    btn.classList.toggle('muted', !enabled);
  }
}
