// Core tuning and catalogue for МЕГАПОЛИС.
export const GRID = 48;
export const TILE = 8;
export const WORLD = GRID * TILE; // 384 m playable square
export const HALF = WORLD / 2;
export const BRIDGE_H = 2.35;
export const HALF_EXTENT = (GRID - 1) / 2;
export const SAVE_VERSION = 3;
export const JAM_LIMIT = 300; // seconds of continuous gridlock before game over (hard mode)
export const JAM_FLOW_THRESHOLD = 0.16; // fraction of moving cars below this = traffic has "stopped"
export const JAM_MIN_CARS = 5;
export const SIGNAL_CYCLE = 16;
export const SIGNAL_GREEN = 7;
export const SIGNAL_YELLOW = 1;

export const tileToWorld = (gx, gz) => ({
  x: (gx - HALF_EXTENT) * TILE,
  z: (gz - HALF_EXTENT) * TILE,
});
export const worldToTile = (x, z) => ({
  gx: Math.round(x / TILE + HALF_EXTENT),
  gz: Math.round(z / TILE + HALF_EXTENT),
});
export const inGrid = (gx, gz) => gx >= 0 && gz >= 0 && gx < GRID && gz < GRID;
export const key = (gx, gz) => `${gx},${gz}`;

// River centerline in tile coordinates as a function of row. Chosen so row 24 has 3 water tiles (30..32).
export const riverX = (gz) => 31.15 + 1.35 * Math.sin((gz - 24) * 0.155) + 0.45 * Math.sin(gz * 0.41 + 0.7);
export const RIVER_HALF_TILES = 1.32;

export const CATEGORIES = [
  { id: 'roads', label: 'Дороги', hint: 'Прокладывайте, расширяйте и соединяйте районы' },
  { id: 'homes', label: 'Жильё', hint: 'Дома приводят жителей, налоги и автомобили' },
  { id: 'services', label: 'Сервис', hint: 'Магазины, работа, еда и общественный транспорт' },
  { id: 'signs', label: 'Знаки', hint: 'Организуйте движение на перекрёстках' },
];

export const BUILDINGS = {
  cottage: {
    id: 'cottage', cat: 'homes', name: 'Деревянный дом', sub: '1 этаж · 4 жителя',
    cost: 14000, w: 1, d: 1, unlockPop: 0, capacity: 4, cars: 1, slots: 1, dwell: [7200, 11000],
    tax: 95, job: 0, traffic: 1, desc: 'Уютный деревянный домик с садом и одним парковочным местом. Первый шаг к большому городу.',
  },
  townhouse: {
    id: 'townhouse', cat: 'homes', name: 'Двухэтажный дом', sub: '2 этажа · 10 жителей',
    cost: 30000, w: 1, d: 1, unlockPop: 20, capacity: 10, cars: 2, slots: 2, dwell: [7800, 12500],
    tax: 220, job: 0, traffic: 2, desc: 'Двухэтажный особняк с балконом, черепичной крышей и двумя машиноместами.',
  },
  three: {
    id: 'three', cat: 'homes', name: 'Трёхэтажный дом', sub: '3 этажа · 24 жителя',
    cost: 62000, w: 2, d: 1, unlockPop: 56, capacity: 24, cars: 3, slots: 3, dwell: [8200, 13000],
    tax: 520, job: 0, traffic: 3, desc: 'Городской трёхэтажный дом с эркером, мансардой и собственным палисадником.',
  },
  panel: {
    id: 'panel', cat: 'homes', name: 'Панельная хрущёвка', sub: '5 этажей · 70 жителей',
    cost: 132000, w: 2, d: 2, unlockPop: 130, capacity: 70, cars: 7, slots: 7, dwell: [8600, 13500],
    tax: 1500, job: 0, traffic: 7, desc: 'Пятиэтажная панельная хрущёвка с балконами, двором и парковкой на 7 машин.',
  },
  stalin: {
    id: 'stalin', cat: 'homes', name: 'Сталинка', sub: '7 этажей · 160 жителей',
    cost: 295000, w: 3, d: 2, unlockPop: 280, capacity: 160, cars: 10, slots: 10, dwell: [9000, 14000],
    tax: 3400, job: 0, traffic: 10, desc: 'Монументальный сталинский дом с колоннами, шпилем и просторным сквером.',
  },
  metropolis: {
    id: 'metropolis', cat: 'homes', name: 'Мегаполис', sub: '18 этажей · 420 жителей',
    cost: 680000, w: 3, d: 3, unlockPop: 520, capacity: 420, cars: 12, slots: 12, dwell: [9500, 15000],
    tax: 7800, job: 0, traffic: 12, desc: 'Стеклянная башня делового центра с подиумом, вертолётной площадкой и подземным паркингом.',
  },
  shop: {
    id: 'shop', cat: 'services', name: 'Магазин', sub: 'Продукты · 6 мест',
    cost: 58000, w: 2, d: 2, unlockPop: 0, capacity: 0, cars: 0, slots: 6, dwell: [9000, 15000],
    income: 1100, interval: 21000, job: 0, desc: 'Супермаркет у дома: жители ездят за покупками, машины мирно паркуются на время шопинга.',
  },
  farm: {
    id: 'farm', cat: 'services', name: 'Ферма', sub: 'Продукты · 2 машины',
    cost: 76000, w: 3, d: 2, unlockPop: 0, capacity: 0, cars: 0, slots: 3, dwell: [18000, 26000],
    income: 2600, interval: 24000, job: 16, desc: 'Амбар, силосная башня и пшеничные поля. Стабильный доход и рабочие места для пригорода.',
  },
  factory: {
    id: 'factory', cat: 'services', name: 'Завод', sub: 'Производство · 4 места',
    cost: 128000, w: 3, d: 2, unlockPop: 0, capacity: 0, cars: 0, slots: 4, dwell: [24000, 34000],
    income: 5200, interval: 26000, job: 42, desc: 'Промышленный корпус с трубой, резервуарами и грузовой площадкой. Локомотив экономики города.',
  },
  busstop: {
    id: 'busstop', cat: 'services', name: 'Автобусная остановка', sub: 'Маршрут · до 16 мест',
    cost: 16000, w: 1, d: 1, unlockPop: 0, capacity: 0, cars: 0, slots: 0, desc: 'Постройте две остановки — между ними выйдет автобус. Жители поблизости оставят машины дома и поедут на автобусе.',
  },
};

export const HOME_IDS = ['cottage', 'townhouse', 'three', 'panel', 'stalin', 'metropolis'];
export const SERVICE_IDS = ['shop', 'farm', 'factory', 'busstop'];
export const DEST_IDS = ['shop', 'farm', 'factory'];

export const TOOLS = {
  inspect: { id: 'inspect', name: 'Обзор', kind: 'inspect', icon: 'cursor' },
  road: { id: 'road', name: 'Дорога', kind: 'road', cost: 600, icon: 'road', tileCost: true, hint: 'Тяните по земле, чтобы проложить двухполосную дорогу' },
  bridge: { id: 'bridge', name: 'Мост', kind: 'bridge', cost: 3200, icon: 'bridge', tileCost: true, hint: 'Тяните через реку или низину. Мост приподнят над землёй' },
  interchange: { id: 'interchange', name: 'Развязка', kind: 'interchange', cost: 48000, icon: 'interchange', hint: 'Кольцевая развязка 3×3. Подключите к ней дороги со всех сторон' },
  upgrade: { id: 'upgrade', name: '+ Полоса', kind: 'upgrade', cost: 1800, icon: 'lanes', tileCost: true, hint: 'Тяните по существующей дороге: 2 → 3 → 4 полосы' },
  bulldoze: { id: 'bulldoze', name: 'Снести', kind: 'bulldoze', cost: 0, icon: 'bulldoze', hint: 'Сносите здания, дороги, знаки и развязки. Часть стоимости возвращается' },
  signal: { id: 'signal', name: 'Светофор', kind: 'sign', sign: 'signal', cost: 3200, icon: 'signal', hint: 'Поставьте на плитку дороги — перекрёсток начнёт работать по светофору' },
  speed40: { id: 'speed40', name: 'Знак 40', kind: 'sign', sign: 'speed40', cost: 900, icon: 'speed40', hint: 'Ограничивает скорость на этом участке до 40 км/ч' },
  main: { id: 'main', name: 'Главная дорога', kind: 'sign', sign: 'main', cost: 1200, icon: 'main', hint: 'Даёт приоритет поперечным полосам на перекрёстке' },
};

// What each of the four bottom-dock tabs shows.
export const CATEGORY_ITEMS = {
  roads: ['road', 'upgrade', 'bridge', 'interchange'],
  homes: HOME_IDS,
  services: SERVICE_IDS,
  signs: ['signal', 'speed40', 'main'],
};

export const CAR_MODELS = [
  { name: 'sedan', len: 4.15, wid: 1.72, hgt: 1.45, weight: 5 },
  { name: 'hatch', len: 3.75, wid: 1.68, hgt: 1.5, weight: 4 },
  { name: 'van', len: 4.85, wid: 1.92, hgt: 2.05, weight: 2 },
];

export const CAR_COLORS = [
  0xf2f3f5, 0xd8dde2, 0x8c949c, 0x3f464d, 0x1d2126, 0x9e2f2a, 0xc74a32,
  0x2f5d8a, 0x3e7cb8, 0xd7a92e, 0x3c8a63, 0xe4e0d2, 0x7d4b2f, 0x5e3b76, 0xc9c2b4,
];

export const BUS_COLORS = [0xf2b632, 0xe2572f, 0x2b7a9b, 0xe9e5dc];
export const TRUCK_COLORS = [0x3e6e9e, 0xb84a35, 0xe0ddd5, 0x4f7a4a];

export const MODES = {
  hard: {
    id: 'hard', name: 'Испытание', tag: '5 минут до коллапса',
    desc: 'Если движение полностью встанет и продержится 5 минут — город остановится, а партия завершится.',
  },
  endless: {
    id: 'endless', name: 'Бесконечный город', tag: 'Без проигрыша',
    desc: 'Стройте в своё удовольствие: пробки не закроют игру, а город сохраняется в любой момент.',
  },
};

export const START_ROADS = (() => {
  const roads = [];
  for (let x = 14; x <= 24; x++) { roads.push({ gx: x, gz: 19, lanes: 2 }); roads.push({ gx: x, gz: 29, lanes: 2 }); }
  for (let z = 20; z <= 28; z++) { roads.push({ gx: 14, gz: z, lanes: 2 }); roads.push({ gx: 24, gz: z, lanes: 2 }); }
  for (let z = 20; z <= 28; z++) { roads.push({ gx: 19, gz: z, lanes: 2 }); }
  for (let x = 15; x <= 23; x++) { roads.push({ gx: x, gz: 24, lanes: 2 }); }
  // East bank arterial + bridge over the river at row 24.
  for (let x = 25; x <= 29; x++) roads.push({ gx: x, gz: 24, lanes: 2 });
  for (let x = 30; x <= 32; x++) roads.push({ gx: x, gz: 24, lanes: 2, bridge: true });
  for (let x = 33; x <= 40; x++) roads.push({ gx: x, gz: 24, lanes: 2 });
  // Avoid duplicates from the loop intersections.
  const seen = new Set();
  return roads.filter(r => { const k = key(r.gx, r.gz); if (seen.has(k)) return false; seen.add(k); return true; });
})();

export const START_BUILDINGS = [
  { type: 'shop', gx: 15, gz: 20 },
  { type: 'cottage', gx: 17, gz: 23 },
  { type: 'cottage', gx: 18, gz: 23 },
  { type: 'cottage', gx: 20, gz: 20 },
  { type: 'cottage', gx: 22, gz: 23 },
  { type: 'cottage', gx: 18, gz: 25 },
  { type: 'cottage', gx: 15, gz: 28 },
  { type: 'townhouse', gx: 23, gz: 22 },
  { type: 'farm', gx: 37, gz: 22 },
  { type: 'factory', gx: 34, gz: 25 },
];

export const speedLimitFor = (sign) => (sign === 'speed40' ? 6.2 : 7.8);

export const fmtMoney = (n) => {
  const v = Math.round(n);
  return `${v < 0 ? '−' : ''}${Math.abs(v).toLocaleString('ru-RU')} ₽`;
};
export const fmtNum = (n) => Math.round(n).toLocaleString('ru-RU');
export const fmtTime = (sec) => {
  const s = Math.max(0, Math.ceil(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};
