// Core tuning and catalogue for МЕГАПОЛИС.
// Open world: 320 × 320 tiles = 2560 × 2560 m. The buildable valley is
// surrounded by forest, hills and the continuation of the river.
export const GRID = 320;
export const TILE = 8;
export const WORLD = GRID * TILE; // 2560 m playable square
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
    id: 'cottage', cat: 'homes', name: 'Деревянный дом', sub: '1 этаж · 3 жителя',
    cost: 14000, w: 1, d: 1, unlockPop: 0, capacity: 3, cars: 1, slots: 1, dwell: [7200, 11000],
    tax: 95, job: 0, traffic: 1, desc: 'Уютный деревянный домик с садом и одним парковочным местом. Первый шаг к большому городу.',
  },
  townhouse: {
    id: 'townhouse', cat: 'homes', name: 'Двухэтажный дом', sub: '2 этажа · 7 жителей',
    cost: 30000, w: 1, d: 1, unlockPop: 6, capacity: 7, cars: 2, slots: 2, dwell: [7800, 12500],
    tax: 220, job: 0, traffic: 2, desc: 'Двухэтажный особняк с балконом, черепичной крышей и двумя машиноместами.',
  },
  three: {
    id: 'three', cat: 'homes', name: 'Трёхэтажный дом', sub: '3 этажа · 16 жителей',
    cost: 62000, w: 2, d: 1, unlockPop: 18, capacity: 16, cars: 3, slots: 3, dwell: [8200, 13000],
    tax: 520, job: 0, traffic: 3, desc: 'Городской трёхэтажный дом с эркером, мансардой и собственным палисадником.',
  },
  panel: {
    id: 'panel', cat: 'homes', name: 'Панельная хрущёвка', sub: '5 этажей · 32 жителя',
    cost: 132000, w: 2, d: 2, unlockPop: 45, capacity: 32, cars: 7, slots: 7, dwell: [8600, 13500],
    tax: 1500, job: 0, traffic: 7, desc: 'Пятиэтажная панельная хрущёвка с балконами, двором и парковкой на 7 машин.',
  },
  dorm: {
    id: 'dorm', cat: 'homes', name: 'Общежитие', sub: '5 этажей · 40 жителей',
    cost: 168000, w: 2, d: 2, unlockPop: 75, capacity: 40, cars: 4, slots: 4, dwell: [8000, 12400],
    tax: 950, job: 0, traffic: 4, desc: 'Кирпичная пятиэтажная общага с общими балконами, сушилками и небольшим двором. Жильё для рабочих кварталов.',
  },
  stalin: {
    id: 'stalin', cat: 'homes', name: 'Сталинка', sub: '7 этажей · 64 жителя',
    cost: 295000, w: 3, d: 2, unlockPop: 110, capacity: 64, cars: 10, slots: 10, dwell: [9000, 14000],
    tax: 3400, job: 0, traffic: 10, desc: 'Монументальный сталинский дом с колоннами, шпилем и просторным сквером.',
  },
  brezhnevka: {
    id: 'brezhnevka', cat: 'homes', name: 'Брежневка', sub: '9 этажей · 96 жителей',
    cost: 430000, w: 2, d: 2, unlockPop: 160, capacity: 96, cars: 9, slots: 9, dwell: [8800, 13800],
    tax: 2600, job: 0, traffic: 9, desc: 'Девятиэтажная панелька с лифтом, лоджиями и продуктовым магазином на первом этаже.',
  },
  metropolis: {
    id: 'metropolis', cat: 'homes', name: 'Мегаполис', sub: '18 этажей · 160 жителей',
    cost: 680000, w: 3, d: 3, unlockPop: 250, capacity: 160, cars: 12, slots: 12, dwell: [9500, 15000],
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
    cost: 74000, w: 2, d: 2, unlockPop: 50, capacity: 0, cars: 0, slots: 4, dwell: [11000, 19000],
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
  school: {
    id: 'school', cat: 'services', name: 'Школа', sub: 'Образование · 10 мест',
    cost: 185000, w: 3, d: 2, unlockPop: 45, capacity: 0, cars: 0, slots: 10, dwell: [10000, 16000],
    income: 900, interval: 22000, job: 18, desc: 'Трёхэтажная кирпичная школа с флагштоком, спортплощадкой и парковкой для учителей и родителей.',
  },
  kindergarten: {
    id: 'kindergarten', cat: 'services', name: 'Детский сад', sub: 'Дошкольное · 6 мест',
    cost: 120000, w: 2, d: 2, unlockPop: 20, capacity: 0, cars: 0, slots: 6, dwell: [8500, 14000],
    income: 650, interval: 21000, job: 12, desc: 'Уютный двухэтажный детский сад с верандами, песочницами, качелями и ограждённой площадкой.',
  },
  hospital: {
    id: 'hospital', cat: 'services', name: 'Больница', sub: 'Медицина · 14 мест',
    cost: 360000, w: 4, d: 2, unlockPop: 110, capacity: 0, cars: 0, slots: 14, dwell: [12000, 20000],
    income: 2600, interval: 24000, job: 34, desc: 'Городская больница с приёмным покоем, стеклянным переходом, скорой помощью и парковкой на 14 машин.',
  },
  polyclinic: {
    id: 'polyclinic', cat: 'services', name: 'Поликлиника', sub: 'Медицина · 8 мест',
    cost: 150000, w: 2, d: 2, unlockPop: 60, capacity: 0, cars: 0, slots: 8, dwell: [9000, 15000],
    income: 1100, interval: 22000, job: 16, desc: 'Районная поликлиника с панорамными окнами, красной вывеской и пандусом у входа.',
  },
  market: {
    id: 'market', cat: 'services', name: 'Рынок', sub: 'Торговля · 10 мест',
    cost: 140000, w: 3, d: 2, unlockPop: 40, capacity: 0, cars: 0, slots: 10, dwell: [7000, 13000],
    income: 1600, interval: 20000, job: 20, desc: 'Крытый колхозный рынок с башней-часами, полосатыми навесами и рядом торговых палаток.',
  },
  station: {
    id: 'station', cat: 'services', name: 'Вокзал', sub: 'Ж/Д узел · 28 мест',
    cost: 520000, w: 4, d: 3, unlockPop: 140, capacity: 0, cars: 0, slots: 28, dwell: [9000, 16000],
    income: 3200, interval: 22000, job: 36, desc: 'Гигантский железнодорожный вокзал с часовой башней, залами ожидания, перронами и огромной парковкой на 28 машин. Постройте депо, чтобы пустить поезд.',
  },
  depot: {
    id: 'depot', cat: 'services', name: 'Локомотивное депо', sub: 'Депо · 4 места',
    cost: 240000, w: 3, d: 2, unlockPop: 100, capacity: 0, cars: 0, slots: 4, dwell: [15000, 25000],
    income: 0, interval: 60000, job: 22, desc: 'Депо с ремонтными цехами, поворотным кругом и путями. Вместе с вокзалом запускает поезд: докупайте вагоны в депо.',
  },
};

export const HOME_IDS = ['cottage', 'townhouse', 'three', 'panel', 'dorm', 'stalin', 'brezhnevka', 'metropolis'];
export const SERVICE_IDS = ['shop', 'kiosk', 'farm', 'bath', 'factory', 'busstop', 'kindergarten', 'school', 'polyclinic', 'hospital', 'market', 'station', 'depot'];
export const DEST_IDS = ['shop', 'kiosk', 'farm', 'bath', 'factory', 'school', 'kindergarten', 'hospital', 'polyclinic', 'market', 'station'];
export const DEST_WEIGHTS = {
  shop: 5.0, kiosk: 2.4, farm: 3.0, bath: 1.6, factory: 2.8,
  school: 2.4, kindergarten: 2.0, hospital: 1.8, polyclinic: 1.8, market: 2.6, station: 2.2,
};

// Railway tuning: locomotives and wagons.
export const TRAIN = {
  wagonCost: 24000, maxWagons: 8, cruise: 19.5, accel: 2.1, brake: 2.6,
  locoLen: 15.2, controlLen: 13.4, locoWid: 3.05, wagonLen: 12.6, wagonWid: 3.05, gap: 1.35,
  dwellDepot: 4.5, dwellStation: 6.0, fare: 18,
  locoCapacity: 16, wagonCapacity: 34,
  honkAfter: 5.5, honkAfterJam: 2.4,
  railCost: 900, minRouteLen: 46,
};
// Total length of the bidirectional consist: locomotive + control car + wagons.
export const trainConsistLength = (wagons = 0) =>
  TRAIN.locoLen + TRAIN.controlLen + wagons * TRAIN.wagonLen + (wagons + 1) * TRAIN.gap;
export const trainCapacity = (wagons = 0) =>
  TRAIN.locoCapacity + wagons * TRAIN.wagonCapacity;

// Neighbouring bot towns. Positions are in tile coordinates on the 320×320
// map; each town is generated deterministically in CityGame.initNew() and can
// be connected to the player's road network.
export const BOT_TOWNS = [
  { id: 'bot-nw', name: 'Сосновка', gx: 82, gz: 70, homes: ['cottage', 'townhouse', 'three'], services: ['shop', 'kiosk', 'school'], max: 12 },
  { id: 'bot-ne', name: 'Восточный', gx: 246, gz: 82, homes: ['townhouse', 'three', 'panel'], services: ['market', 'factory', 'hospital'], max: 14 },
  { id: 'bot-sw', name: 'Южные Сады', gx: 86, gz: 248, homes: ['cottage', 'townhouse', 'three'], services: ['farm', 'shop', 'kindergarten'], max: 12 },
  { id: 'bot-se', name: 'Заречье', gx: 242, gz: 242, homes: ['three', 'panel', 'brezhnevka'], services: ['market', 'bath', 'polyclinic'], max: 14 },
];
// Bot towns grow slowly and are NOT connected to each other: each has its own
// dead-end arterial ending at a separate gate around the central square, so
// the player has to build a road to each neighbour individually.
export const BOT_BUILD_INTERVAL = [125, 220];
export const BOT_HUB = {
  gx: 158, gz: 160,
  gates: {
    'bot-nw': { x: 152, z: 154 },
    'bot-sw': { x: 152, z: 166 },
    'bot-ne': { x: 176, z: 154 },
    'bot-se': { x: 176, z: 166 },
  },
};

export const TOOLS = {
  inspect: { id: 'inspect', name: 'Обзор', kind: 'inspect', icon: 'cursor' },
  road: { id: 'road', name: 'Дорога', kind: 'road', cost: 600, icon: 'road', tileCost: true, hint: 'Коснитесь начала и конца или ведите по карте — дорога сама сделает плавный поворот' },
  bridge: { id: 'bridge', name: 'Мост', kind: 'bridge', cost: 3200, icon: 'bridge', tileCost: true, hint: 'Ведите от дороги через реку: вода станет мостом, а съезды сами примкнут к дороге под уклон' },
  interchange: { id: 'interchange', name: 'Развязка', kind: 'interchange', cost: 48000, icon: 'interchange', hint: 'Кольцевая развязка 3×3. Подключите к ней дороги со всех сторон' },
  rail: { id: 'rail', name: 'Ж/Д путь', kind: 'rail', cost: 900, icon: 'rail', tileCost: true, hint: 'Железная дорога: ведите путь от депо к вокзалу. Поезд повезёт пассажиров, а вагоны докупаются в депо' },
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
  // Signs from the Russian road sign pack (urban set).
  noentry: { id: 'noentry', name: 'Въезд запрещён', kind: 'sign', sign: 'noentry', cost: 1000, icon: 'noentry', hint: '«Кирпич»: водители сбрасывают скорость и осторожно проезжают участок' },
  noleft: { id: 'noleft', name: 'Поворот налево запрещён', kind: 'sign', sign: 'noleft', cost: 900, icon: 'noleft', hint: 'Запрещает левый поворот — машины проходят перекрёсток медленнее' },
  noright: { id: 'noright', name: 'Поворот направо запрещён', kind: 'sign', sign: 'noright', cost: 900, icon: 'noright', hint: 'Запрещает правый поворот — машины проезжают перекрёсток осторожно' },
  noturn: { id: 'noturn', name: 'Разворот запрещён', kind: 'sign', sign: 'noturn', cost: 850, icon: 'noturn', hint: 'Запрещает разворот на участке и успокаивает поток' },
  oneway: { id: 'oneway', name: 'Одностороннее движение', kind: 'sign', sign: 'oneway', cost: 950, icon: 'oneway', hint: 'Указывает направление одностороннего движения' },
  parking: { id: 'parking', name: 'Парковка', kind: 'sign', sign: 'parking', cost: 800, icon: 'parking', hint: 'Обозначает разрешённую парковку у дороги' },
  speedbump: { id: 'speedbump', name: 'Лежачий полицейский', kind: 'sign', sign: 'speedbump', cost: 1100, icon: 'speedbump', hint: 'Искусственная неровность: машины сбрасывают скорость до 15 км/ч' },
  hospitalSign: { id: 'hospitalSign', name: 'Больница', kind: 'sign', sign: 'hospitalSign', cost: 800, icon: 'hospitalSign', hint: 'Предупреждает о больнице рядом — тихий ход и осторожность' },
  bussign: { id: 'bussign', name: 'Остановка автобуса', kind: 'sign', sign: 'bussign', cost: 700, icon: 'bussign', hint: 'Знак автобусной остановки для ориентира водителей' },
  tramsign: { id: 'tramsign', name: 'Трамвайная остановка', kind: 'sign', sign: 'tramsign', cost: 700, icon: 'tramsign', hint: 'Знак трамвайной остановки' },
  disabled: { id: 'disabled', name: 'Парковка для инвалидов', kind: 'sign', sign: 'disabled', cost: 700, icon: 'disabled', hint: 'Выделяет место для автомобилей с инвалидами' },
  notrucks: { id: 'notrucks', name: 'Грузовым запрещено', kind: 'sign', sign: 'notrucks', cost: 900, icon: 'notrucks', hint: 'Ограничивает проезд грузовикам и успокаивает поток' },
  gasSign: { id: 'gasSign', name: 'АЗС', kind: 'sign', sign: 'gasSign', cost: 900, icon: 'gasSign', hint: 'Указывает автозаправку рядом с дорогой' },
  nostopping: { id: 'nostopping', name: 'Остановка запрещена', kind: 'sign', sign: 'nostopping', cost: 750, icon: 'nostopping', hint: 'Запрещает остановку и стоянку у обочины' },
  novehicles: { id: 'novehicles', name: 'Движение запрещено', kind: 'sign', sign: 'novehicles', cost: 950, icon: 'novehicles', hint: '«Кирпич» для всех ТС: машины проезжают участок на минимальной скорости' },
  roundtraffic: { id: 'roundtraffic', name: 'Круговое движение', kind: 'sign', sign: 'roundtraffic', cost: 850, icon: 'roundtraffic', hint: 'Предупреждает о круговом движении впереди — водители сбрасывают скорость' },
  goStraight: { id: 'goStraight', name: 'Движение прямо', kind: 'sign', sign: 'goStraight', cost: 800, icon: 'goStraight', hint: 'Разрешает движение только прямо — поворачивающие сбрасывают скорость' },
  turnright: { id: 'turnright', name: 'Поворот направо', kind: 'sign', sign: 'turnright', cost: 800, icon: 'turnright', hint: 'Направление движения направо' },
  yard: { id: 'yard', name: 'Жилая зона', kind: 'sign', sign: 'yard', cost: 800, icon: 'yard', hint: 'Жилая зона: скорость до 20 км/ч во дворах' },
  underground: { id: 'underground', name: 'Подземный переход', kind: 'sign', sign: 'underground', cost: 800, icon: 'underground', hint: 'Предупреждает о пешеходном переходе — снизьте скорость' },
};

// What each of the four bottom-dock tabs shows.
export const CATEGORY_ITEMS = {
  roads: ['road', 'upgrade', 'bridge', 'rail'],
  homes: HOME_IDS,
  services: SERVICE_IDS,
  signs: ['signal', 'speed20', 'speed40', 'speed60', 'speedend', 'main', 'yield', 'stop', 'crosswalk', 'children', 'roadworks', 'noparking', 'noentry', 'noleft', 'noright', 'noturn', 'oneway', 'parking', 'speedbump', 'hospitalSign', 'bussign', 'tramsign', 'disabled', 'notrucks', 'gasSign', 'nostopping', 'novehicles', 'roundtraffic', 'goStraight', 'turnright', 'yard', 'underground'],
};

export const CAR_MODELS = [
  { name: 'sedan', len: 4.5, wid: 1.8, hgt: 1.44, weight: 6 },
  { name: 'hatch', len: 4.05, wid: 1.76, hgt: 1.5, weight: 5 },
  { name: 'wagon', len: 4.68, wid: 1.8, hgt: 1.52, weight: 4 },
  { name: 'crossover', len: 4.4, wid: 1.84, hgt: 1.63, weight: 4 },
  { name: 'suv', len: 4.75, wid: 1.88, hgt: 1.76, weight: 3 },
  { name: 'pickup', len: 5.15, wid: 1.9, hgt: 1.78, weight: 2 },
  { name: 'van', len: 5.0, wid: 1.9, hgt: 2.05, weight: 3 },
  { name: 'coupe', len: 4.4, wid: 1.82, hgt: 1.34, weight: 2 },
  { name: 'classic', len: 4.15, wid: 1.64, hgt: 1.42, weight: 3 },
  { name: 'compact', len: 3.82, wid: 1.68, hgt: 1.52, weight: 3 },
  { name: 'taxi', len: 4.5, wid: 1.8, hgt: 1.46, weight: 2 },
  // CIS legends: Lada, Niva, Volga, Moskvich, Gazelle, UAZ.
  { name: 'lada', region: 'cis', len: 4.15, wid: 1.62, hgt: 1.43, weight: 4 },
  { name: 'niva', region: 'cis', len: 3.72, wid: 1.68, hgt: 1.64, weight: 3 },
  { name: 'volga', region: 'cis', len: 4.73, wid: 1.8, hgt: 1.49, weight: 3 },
  { name: 'moskvich', region: 'cis', len: 4.08, wid: 1.55, hgt: 1.4, weight: 2 },
  { name: 'gazelle', region: 'cis', len: 5.5, wid: 1.98, hgt: 2.15, weight: 2 },
  { name: 'uaz', region: 'cis', len: 4.1, wid: 1.78, hgt: 1.95, weight: 1 },
  { name: 'uaz469', region: 'cis', len: 4.03, wid: 1.78, hgt: 1.99, weight: 3 },
  { name: 'bukhanka', region: 'cis', len: 4.36, wid: 1.94, hgt: 2.08, weight: 4 },
  // Chinese brands on the streets of the CIS.
  { name: 'chery', region: 'cn', len: 4.55, wid: 1.86, hgt: 1.66, weight: 4 },
  { name: 'geely', region: 'cn', len: 4.72, wid: 1.86, hgt: 1.47, weight: 3 },
  { name: 'haval', region: 'cn', len: 4.65, wid: 1.88, hgt: 1.73, weight: 3 },
  { name: 'byd', region: 'cn', len: 4.78, wid: 1.88, hgt: 1.49, weight: 3 },
  { name: 'changan', region: 'cn', len: 4.42, wid: 1.84, hgt: 1.6, weight: 2 },
];

export const CAR_COLORS_CIS = [
  0xf2efe8, 0xd8cfbd, 0x8f2f28, 0x5b2a2f, 0x2a4b33, 0x27466e,
  0x8c9296, 0xbfc3c2, 0x1e2226, 0x4a6f8a, 0xb98b3c, 0xede3d0,
];

export const CAR_COLORS_CN = [
  0xf4f5f7, 0xc9ccd0, 0x7f868e, 0x33383e, 0x16181b, 0x2f4f7f,
  0xa32c2c, 0x2f7d5a, 0xd7c7a6, 0x5a6b72, 0x3a7fa8, 0xe6e1d6,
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
  noentry: 4.6, noleft: 6.0, noright: 6.0, noturn: 6.2, speedbump: 4.2,
  hospitalSign: 6.0, notrucks: 6.4,
  nostopping: 8.4, novehicles: 4.8, roundtraffic: 7.6, goStraight: 7.4, turnright: 7.8, yard: 5.0, underground: 6.4,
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
