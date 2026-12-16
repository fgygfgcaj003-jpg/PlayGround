// Core tuning and catalogue for МЕГАПОЛИС.
// Open world: 160 × 160 tiles = 1280 × 1280 m with no artificial walls.
export const GRID = 160;
export const TILE = 8;
export const WORLD = GRID * TILE; // 1280 m playable square
export const HALF = WORLD / 2;
export const START_VIEW = { tx: 46, tz: 0 };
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

// River centerline in tile coordinates as a function of row. The formula is
// anchored to the middle of the enlarged world, so old 48×48 saves can be
// migrated by shifting them into the centre without moving the river.
export const RIVER_SHIFT = (GRID - 48) / 2;
export const riverX = (gz) => 31.15 + RIVER_SHIFT
  + 1.35 * Math.sin((gz - RIVER_SHIFT - 24) * 0.155)
  + 0.45 * Math.sin((gz - RIVER_SHIFT) * 0.41 + 0.7);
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
  dorm: {
    id: 'dorm', cat: 'homes', name: 'Общежитие', sub: '5 этажей · 120 жителей',
    cost: 168000, w: 2, d: 2, unlockPop: 190, capacity: 120, cars: 4, slots: 4, dwell: [8000, 12400],
    tax: 950, job: 0, traffic: 4, desc: 'Кирпичная пятиэтажная общага с общими балконами, сушилками и небольшим двором. Жильё для рабочих кварталов.',
  },
  stalin: {
    id: 'stalin', cat: 'homes', name: 'Сталинка', sub: '7 этажей · 160 жителей',
    cost: 295000, w: 3, d: 2, unlockPop: 280, capacity: 160, cars: 10, slots: 10, dwell: [9000, 14000],
    tax: 3400, job: 0, traffic: 10, desc: 'Монументальный сталинский дом с колоннами, шпилем и просторным сквером.',
  },
  brezhnevka: {
    id: 'brezhnevka', cat: 'homes', name: 'Брежневка', sub: '9 этажей · 240 жителей',
    cost: 430000, w: 2, d: 2, unlockPop: 340, capacity: 240, cars: 9, slots: 9, dwell: [8800, 13800],
    tax: 2600, job: 0, traffic: 9, desc: 'Девятиэтажная панелька с лифтом, лоджиями и продуктовым магазином на первом этаже.',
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
  kiosk: {
    id: 'kiosk', cat: 'services', name: 'Ларёк', sub: 'Продукты · 2 места',
    cost: 22000, w: 1, d: 1, unlockPop: 0, capacity: 0, cars: 0, slots: 2, dwell: [4800, 8200],
    income: 430, interval: 18000, job: 2, desc: 'Небольшой продуктовый ларёк у остановки: быстрые поездки за хлебом и дешёвый старт для района.',
  },
  farm: {
    id: 'farm', cat: 'services', name: 'Ферма', sub: 'Продукты · 2 машины',
    cost: 76000, w: 3, d: 2, unlockPop: 0, capacity: 0, cars: 0, slots: 3, dwell: [18000, 26000],
    income: 2600, interval: 24000, job: 16, desc: 'Амбар, силосная башня и пшеничные поля. Стабильный доход и рабочие места для пригорода.',
  },
  bath: {
    id: 'bath', cat: 'services', name: 'Баня', sub: 'Сервис · 4 места',
    cost: 74000, w: 2, d: 2, unlockPop: 90, capacity: 0, cars: 0, slots: 4, dwell: [11000, 19000],
    income: 1250, interval: 22000, job: 7, desc: 'Городская баня с парной, кирпичной трубой и очередью из машин по субботам.',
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

export const HOME_IDS = ['cottage', 'townhouse', 'three', 'panel', 'dorm', 'stalin', 'brezhnevka', 'metropolis'];
export const SERVICE_IDS = ['shop', 'kiosk', 'farm', 'bath', 'factory', 'busstop'];
export const DEST_IDS = ['shop', 'kiosk', 'farm', 'bath', 'factory'];

export const TOOLS = {
  inspect: { id: 'inspect', name: 'Обзор', kind: 'inspect', icon: 'cursor' },
  road: { id: 'road', name: 'Дорога', kind: 'road', cost: 600, icon: 'road', tileCost: true, hint: 'Коснитесь начала и конца или ведите по карте — дорога сама сделает плавный поворот' },
  bridge: { id: 'bridge', name: 'Мост', kind: 'bridge', cost: 3200, icon: 'bridge', tileCost: true, hint: 'Ведите от дороги через реку: вода станет мостом, а съезды сами примкнут к дороге под уклон' },
  interchange: { id: 'interchange', name: 'Развязка', kind: 'interchange', cost: 48000, icon: 'interchange', hint: 'Кольцевая развязка 3×3. Подключите к ней дороги со всех сторон' },
  upgrade: { id: 'upgrade', name: '+ Полоса', kind: 'upgrade', cost: 1800, icon: 'lanes', tileCost: true, hint: 'Тяните по существующей дороге: 2 → 3 → 4 полосы' },
  bulldoze: { id: 'bulldoze', name: 'Снести', kind: 'bulldoze', cost: 0, icon: 'bulldoze', hint: 'Сносите здания, дороги и знаки. Часть стоимости возвращается' },
  signal: { id: 'signal', name: 'Светофор', kind: 'sign', sign: 'signal', cost: 3200, icon: 'signal', hint: 'Поставьте на плитку дороги — перекрёсток начнёт работать по светофору' },
  speed20: { id: 'speed20', name: 'Зона 20', kind: 'sign', sign: 'speed20', cost: 700, icon: 'speed20', hint: 'Жилая зона: скорость до 20 км/ч' },
  speed40: { id: 'speed40', name: 'Знак 40', kind: 'sign', sign: 'speed40', cost: 900, icon: 'speed40', hint: 'Ограничивает скорость на этом участке до 40 км/ч' },
  speed60: { id: 'speed60', name: 'Знак 60', kind: 'sign', sign: 'speed60', cost: 900, icon: 'speed60', hint: 'Ограничивает скорость на этом участке до 60 км/ч' },
  speedend: { id: 'speedend', name: 'Конец 60', kind: 'sign', sign: 'speedend', cost: 700, icon: 'speedend', hint: 'Снимает ограничение — машины снова едут с обычной скоростью' },
  main: { id: 'main', name: 'Главная дорога', kind: 'sign', sign: 'main', cost: 1200, icon: 'main', hint: 'Даёт приоритет поперечным полосам на перекрёстке' },
  yield: { id: 'yield', name: 'Уступи дорогу', kind: 'sign', sign: 'yield', cost: 900, icon: 'yield', hint: 'Машины снижают скорость перед перекрёстком и уступают помехе справа' },
  stop: { id: 'stop', name: 'СТОП', kind: 'sign', sign: 'stop', cost: 1100, icon: 'stop', hint: 'Полная остановка перед перекрёстком, затем проезд' },
  crosswalk: { id: 'crosswalk', name: 'Переход', kind: 'sign', sign: 'crosswalk', cost: 850, icon: 'crosswalk', hint: 'Пешеходный переход: зебра на дороге и снижение скорости' },
  children: { id: 'children', name: 'Дети', kind: 'sign', sign: 'children', cost: 850, icon: 'children', hint: 'Школа и детская площадка рядом — машины едут осторожно' },
  roadworks: { id: 'roadworks', name: 'Ремонт', kind: 'sign', sign: 'roadworks', cost: 850, icon: 'roadworks', hint: 'Дорожные работы: узкий участок и низкая скорость' },
  noparking: { id: 'noparking', name: 'Стоянка запрещена', kind: 'sign', sign: 'noparking', cost: 700, icon: 'noparking', hint: 'Запрещает парковку у обочины — двор разгружается' },
};

// What each of the four bottom-dock tabs shows.
export const CATEGORY_ITEMS = {
  roads: ['road', 'upgrade', 'bridge'],
  homes: HOME_IDS,
  services: SERVICE_IDS,
  signs: ['signal', 'speed20', 'speed40', 'speed60', 'speedend', 'main', 'yield', 'stop', 'crosswalk', 'children', 'roadworks', 'noparking'],
};

export const CAR_MODELS = [
  { name: 'sedan', len: 4.5, wid: 1.8, hgt: 1.44, weight: 6 },
  { name: 'hatch', len: 4.05, wid: 1.76, hgt: 1.5, weight: 5 },
  { name: 'wagon', len: 4.68, wid: 1.8, hgt: 1.52, weight: 4 },
  { name: 'crossover', len: 4.4, wid: 1.84, hgt: 1.63, weight: 5 },
  { name: 'suv', len: 4.75, wid: 1.88, hgt: 1.76, weight: 4 },
  { name: 'pickup', len: 5.15, wid: 1.9, hgt: 1.78, weight: 2 },
  { name: 'van', len: 5.0, wid: 1.9, hgt: 2.05, weight: 3 },
  { name: 'coupe', len: 4.4, wid: 1.82, hgt: 1.34, weight: 2 },
  { name: 'classic', len: 4.15, wid: 1.64, hgt: 1.42, weight: 3 },
  { name: 'compact', len: 3.82, wid: 1.68, hgt: 1.52, weight: 3 },
  { name: 'taxi', len: 4.5, wid: 1.8, hgt: 1.46, weight: 2 },
];

export const CAR_COLORS = [
  0xf4f5f7, 0xe8e9ea, 0xc9ccd0, 0xa7adb4, 0x7f868e, 0x565d65, 0x33383e, 0x16181b,
  0x9d2a26, 0xbb3f2e, 0x6f1f24, 0x27466e, 0x31659b, 0x4d8fc4, 0x1f5b58, 0x2f7d5a,
  0xc9a23a, 0x8a6a3c, 0x5b3d2c, 0x6b4a7a, 0x3d4a3a, 0xb9b0a0, 0xd8cfc0, 0x5a6b72,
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

// Игрок строит город с нуля: стартовая карта — чистая долина с рекой.
export const START_ROADS = [];
export const START_BUILDINGS = [];

// Speed caps in m/s for the signs that affect traffic. Signs without an
// entry here are informational / traffic-management only.
export const SIGN_SPEED = {
  speed20: 5.0, speed40: 7.2, speed60: 9.4, speedend: 11.2,
  yield: 7.4, stop: 5.8, crosswalk: 7.0, children: 6.2, roadworks: 5.6,
};
export const speedLimitFor = (sign) => SIGN_SPEED[sign] ?? 11.2;

export const fmtMoney = (n) => {
  const v = Math.round(n);
  return `${v < 0 ? '−' : ''}${Math.abs(v).toLocaleString('ru-RU')} ₽`;
};
export const fmtNum = (n) => Math.round(n).toLocaleString('ru-RU');
export const fmtTime = (sec) => {
  const s = Math.max(0, Math.ceil(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};
