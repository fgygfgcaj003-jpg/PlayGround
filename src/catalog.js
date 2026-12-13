// Справочник объектов Республики Заречье. Все цены — в рублях 1999 года.
export const CATEGORIES = [
  { id: 'construction', name: 'СТРОЙКА', icon: 'M3 21h18v-2H3zm2-3h3V9H5zm5 0h3V5h-3zm5 0h3v-7h-3zm5 0h1V3h-1z' },
  { id: 'utility', name: 'СЕТИ', icon: 'M11 2h2v9.2l5.3 5.3-1.4 1.4L12 13V22h-2v-9L5.1 17.9l-1.4-1.4L9 11.2z' },
  { id: 'industry', name: 'ПРОМ', icon: 'M3 21V9l5 3V9l5 3V9l5 3v9zm2-3h3v3H5zm5 0h3v3h-3zm5 0h3v3h-3z' },
  { id: 'housing', name: 'ЖИЛЬЁ', icon: 'M4 11 12 4l8 7v9h-6v-6h-4v6H4z' },
  { id: 'service', name: 'СЕРВИС', icon: 'M4 10h16v10H4zm2-6h12l2 6H4z' },
  { id: 'transport', name: 'ТРАНСПОРТ', icon: 'M4 16V7h2l2 4h4V5h4v6h2l2-3h2v8H4zm2 2h2v2H6zm12 0h2v2h-2z' },
  { id: 'government', name: 'ВЛАСТЬ', icon: 'M12 2 3 7v2h18V7zm-7 9v7H3v2h18v-2h-2v-7h-3v7h-2v-7h-2v7H8v-7z' },
  { id: 'demolish', name: 'СНОС', icon: 'M6 7h12l-1 14H7zm2-4h8l1 3H7z' },
];

// w/h — размер в клетках. power/heat/water — потребление (МВт / ед. / ед.).
// supply* — выработка. jobs — рабочие места. upkeep — содержание в месяц.
// consumes/produces — суточные цепочки производства.
export const BUILDINGS = {
  // ================= СТРОЙКА =================
  stroybase: {
    id: 'stroybase', cat: 'construction', name: 'Стройбаза', short: 'СТБ', series: 'Стройуправление',
    cost: 280000, buildDays: 0, w: 3, h: 2, jobs: 14,
    power: 0.5, heat: 0, water: 0.2, upkeep: 5200, pollution: 2,
    crews: 2, selfBuild: true,
    desc: 'Первая постройка республики: контора, автоколонна и краны. Без неё стройка стоит.',
    tags: ['СТРОЙКА'],
  },
  avtopark: {
    id: 'avtopark', cat: 'construction', name: 'Автобаза', short: 'АБ', series: 'Транспорт',
    cost: 240000, buildDays: 18, w: 2, h: 2, jobs: 10,
    power: 0.4, heat: 0.2, water: 0.1, upkeep: 3800, pollution: 1,
    crews: 3,
    desc: 'Гаражи, самосвалы и автокраны. Ускоряет строительство и открывает закупку городского транспорта.',
    tags: ['СТРОЙКА'],
  },
  cementplant: {
    id: 'cementplant', cat: 'construction', name: 'Цементный завод', short: 'ЦЕМ', series: 'Стройиндустрия',
    cost: 1400000, buildDays: 48, w: 3, h: 2, jobs: 38,
    power: 9, heat: 0, water: 2.2, upkeep: 18000, pollution: 17,
    consumes: { coal: 6, ore: 2 }, produces: { cement: 10 },
    desc: 'Производит цемент для строек. Без угля и руды печи останавливаются.',
    tags: ['ПРОМ', 'СТРОЙИНДУСТРИЯ'],
  },
  brickplant: {
    id: 'brickplant', cat: 'construction', name: 'Кирпичный завод', short: 'КИР', series: 'Стройиндустрия',
    cost: 760000, buildDays: 34, w: 2, h: 2, jobs: 26,
    power: 4, heat: 0, water: 1.2, upkeep: 9200, pollution: 11,
    consumes: { coal: 3 }, produces: { bricks: 12 },
    desc: 'Кирпич и керамические блоки для жилья и административных зданий.',
    tags: ['ПРОМ', 'СТРОЙИНДУСТРИЯ'],
  },

  // ================= СЕТИ =================
  boiler: {
    id: 'boiler', cat: 'utility', name: 'Котельная', short: '2×2', series: 'Теплосеть',
    cost: 360000, buildDays: 22, w: 2, h: 2, jobs: 8,
    power: 1.8, heat: 0, water: 0.4, upkeep: 6800, pollution: 5,
    supplyPower: 5, powerRadius: 26, supplyHeat: 26, heatRadius: 15, coal: 5.2,
    desc: 'Котельная с турбогенератором: 5 МВт и тепло в радиусе теплотрассы. Первый источник энергии для насосов.',
    tags: ['СЕТИ'],
  },
  tpp: {
    id: 'tpp', cat: 'utility', name: 'ТЭЦ-4', short: '3×3', series: 'Энергетика',
    cost: 1450000, buildDays: 60, w: 3, h: 3, jobs: 24,
    power: 0, heat: 0, water: 2.0, upkeep: 26000, pollution: 16,
    supplyPower: 45, supplyHeat: 30, powerRadius: 45, heatRadius: 18, coal: 18,
    desc: 'Теплоэлектроцентраль: 45 МВт и 30 ед. тепла. Главный потребитель угля.',
    tags: ['СЕТИ', 'ПРОМ'],
  },
  npp: {
    id: 'npp', cat: 'utility', name: 'АЭС «Заречье»', short: 'АЭС', series: 'Атомэнерго',
    cost: 9500000, buildDays: 180, w: 4, h: 4, jobs: 140,
    power: 0, heat: 0, water: 7, upkeep: 210000, pollution: 3,
    supplyPower: 260, supplyHeat: 45, powerRadius: 80, heatRadius: 28,
    desc: 'Стратегический атомный проект: 260 МВт и тепло. Строится полгода, требует сотен рабочих.',
    tags: ['СЕТИ', 'ПРОМ'],
  },
  water: {
    id: 'water', cat: 'utility', name: 'Водонапорная башня', short: '2×2', series: 'Водоканал',
    cost: 290000, buildDays: 18, w: 2, h: 2, jobs: 4,
    power: 1.0, heat: 0, water: 0, upkeep: 3200, pollution: 0,
    supplyWater: 30, waterRadius: 24,
    desc: 'Водозабор с башней и насосной. Без электричества насосы останавливаются.',
    tags: ['СЕТИ'],
  },
  sewage: {
    id: 'sewage', cat: 'utility', name: 'Очистные сооружения', short: 'ОС', series: 'Водоканал',
    cost: 540000, buildDays: 30, w: 3, h: 2, jobs: 12,
    power: 2.4, heat: 0, water: 0.8, upkeep: 8600, pollution: -6,
    supplyWater: 12, waterRadius: 22,
    desc: 'Канализация и биологическая очистка. Снижает загрязнение и увеличивает водоснабжение.',
    tags: ['СЕТИ'],
  },
  gas: {
    id: 'gas', cat: 'utility', name: 'Газораспределительная станция', short: 'ГРС', series: 'Газпром',
    cost: 680000, buildDays: 26, w: 2, h: 2, jobs: 16,
    power: 1.1, heat: 0, water: 0.2, upkeep: 7200, pollution: 3,
    supplyPower: 14, powerRadius: 34, coal: 0,
    desc: 'Газотурбинная станция: 14 МВт без угля. Питает насосы и промзону.',
    tags: ['СЕТИ', 'ЭНЕРГЕТИКА'],
  },

  // ================= ПРОМЫШЛЕННОСТЬ =================
  mine: {
    id: 'mine', cat: 'industry', name: 'Угольный разрез', short: '3×2', series: 'Топливо',
    cost: 690000, buildDays: 36, w: 3, h: 2, jobs: 26,
    power: 6, heat: 0, water: 1.5, upkeep: 12000, pollution: 12,
    produces: { coal: 26 }, desc: 'Открытая добыча бурого угля. Кормит ТЭЦ и котельные, но пылит.',
    tags: ['ПРОМ', 'ДОБЫЧА'],
  },
  ironmine: {
    id: 'ironmine', cat: 'industry', name: 'Железорудный карьер', short: 'РУДА', series: 'Горнодобыча',
    cost: 760000, buildDays: 38, w: 3, h: 2, jobs: 28,
    power: 7, heat: 0, water: 1.2, upkeep: 13500, pollution: 14,
    produces: { ore: 18 }, desc: 'Добывает железную руду для металлургии. Нужны дороги и электричество.',
    tags: ['ПРОМ', 'ДОБЫЧА'],
  },
  oilwell: {
    id: 'oilwell', cat: 'industry', name: 'Нефтепромысел', short: 'НЕФТЬ', series: 'Топливо',
    cost: 920000, buildDays: 42, w: 3, h: 2, jobs: 30,
    power: 8, heat: 0, water: 1.0, upkeep: 15000, pollution: 15,
    produces: { oil: 14 }, desc: 'Качалки и первичная подготовка нефти. Сырьё для НПЗ и экспорта.',
    tags: ['ПРОМ', 'ДОБЫЧА'],
  },
  logging: {
    id: 'logging', cat: 'industry', name: 'Лесхоз', short: 'ЛЕС', series: 'Лесная промышленность',
    cost: 480000, buildDays: 28, w: 3, h: 2, jobs: 22,
    power: 2.5, heat: 0, water: 0.6, upkeep: 7200, pollution: 4,
    produces: { timber: 12 }, desc: 'Лесозаготовка и пилорама. Даёт древесину для мебели и стройки.',
    tags: ['ПРОМ', 'ДОБЫЧА'],
  },
  steel: {
    id: 'steel', cat: 'industry', name: 'Металлургический комбинат', short: 'МЕТ', series: 'Металлургия',
    cost: 2200000, buildDays: 70, w: 4, h: 3, jobs: 64,
    power: 18, heat: 1.2, water: 3.2, upkeep: 36000, pollution: 24,
    consumes: { ore: 14, coal: 8 }, produces: { steel: 9 },
    desc: 'Домны и прокатный стан. Крупнейший потребитель руды и угля, основа экспорта.',
    tags: ['ПРОМ', 'МЕТАЛЛУРГИЯ'],
  },
  refinery: {
    id: 'refinery', cat: 'industry', name: 'Нефтеперерабатывающий завод', short: 'НПЗ', series: 'Химия',
    cost: 2600000, buildDays: 78, w: 4, h: 3, jobs: 58,
    power: 16, heat: 1.5, water: 3.5, upkeep: 42000, pollution: 26,
    consumes: { oil: 10 }, produces: { fuel: 9, chemicals: 3 },
    desc: 'Перерабатывает нефть в топливо и химию. Даёт экспортную выручку и снабжает стройку.',
    tags: ['ПРОМ', 'ХИМИЯ'],
  },
  factory: {
    id: 'factory', cat: 'industry', name: 'Завод им. Кирова', short: '3×2', series: 'Машиностроение',
    cost: 780000, buildDays: 40, w: 3, h: 2, jobs: 42,
    power: 8, heat: 0, water: 2.0, upkeep: 14000, pollution: 14,
    consumes: { steel: 2.2 }, produces: { machinery: 2, goods: 1.4 },
    desc: 'Выпускает станки, бытовую технику и запчасти. Нужна сталь.',
    tags: ['ПРОМ', 'МАШИНОСТРОЕНИЕ'],
  },
  machine: {
    id: 'machine', cat: 'industry', name: 'Машиностроительный завод', short: 'МАШ', series: 'Машиностроение',
    cost: 1100000, buildDays: 52, w: 3, h: 2, jobs: 48,
    power: 10, heat: 0.4, water: 2.2, upkeep: 19000, pollution: 16,
    consumes: { steel: 3 }, produces: { machinery: 3.2 },
    desc: 'Тракторы, экскаваторы и железнодорожные тележки. Экспортный машиностроительный кластер.',
    tags: ['ПРОМ', 'МАШИНОСТРОЕНИЕ'],
  },
  textile: {
    id: 'textile', cat: 'industry', name: 'Текстильная фабрика', short: 'ТКАНЬ', series: 'Лёгкая промышленность',
    cost: 780000, buildDays: 38, w: 3, h: 2, jobs: 44,
    power: 5, heat: 0.8, water: 2.4, upkeep: 12800, pollution: 7,
    consumes: { chemicals: 1.2 }, produces: { goods: 2.4 },
    desc: 'Ткани, спецодежда и постельное бельё. Работает на привозной химии.',
    tags: ['ПРОМ', 'ЛЁГКАЯ'],
  },
  furniture: {
    id: 'furniture', cat: 'industry', name: 'Мебельная фабрика', short: 'МЕБЕЛЬ', series: 'Лёгкая промышленность',
    cost: 640000, buildDays: 32, w: 2, h: 2, jobs: 30,
    power: 3.5, heat: 0.4, water: 1.0, upkeep: 9800, pollution: 6,
    consumes: { timber: 4 }, produces: { goods: 1.8 },
    desc: 'Шкафы, столы и стулья из местной древесины.',
    tags: ['ПРОМ', 'ЛЁГКАЯ'],
  },
  electronics: {
    id: 'electronics', cat: 'industry', name: 'Завод «Квант»', short: 'КВАНТ', series: 'Электроника',
    cost: 1300000, buildDays: 56, w: 3, h: 2, jobs: 40,
    power: 7, heat: 0.6, water: 1.4, upkeep: 22000, pollution: 5,
    consumes: { steel: 1, chemicals: 1.4 }, produces: { goods: 3.2, electronics: 1.2 },
    desc: 'Телевизоры, радиоприёмники и бытовая электроника. Высокая добавленная стоимость.',
    tags: ['ПРОМ', 'ЭЛЕКТРОНИКА'],
  },
  bakery: {
    id: 'bakery', cat: 'industry', name: 'Хлебозавод', short: 'ХЛЕБ', series: 'Пищепром',
    cost: 620000, buildDays: 30, w: 2, h: 2, jobs: 24,
    power: 2.8, heat: 0.8, water: 1.4, upkeep: 8400, pollution: 4,
    produces: { food: 4 }, desc: 'Хлеб, батоны и кондитерские изделия для всей республики.',
    tags: ['ПРОМ', 'ПИЩЕПРОМ'],
  },
  dairy: {
    id: 'dairy', cat: 'industry', name: 'Молокозавод', short: 'МОЛОКО', series: 'Пищепром',
    cost: 680000, buildDays: 32, w: 2, h: 2, jobs: 22,
    power: 3.2, heat: 0.8, water: 2.0, upkeep: 9000, pollution: 5,
    produces: { food: 3.2 }, desc: 'Молоко, кефир, масло и сыр. Требует много воды и холода.',
    tags: ['ПРОМ', 'ПИЩЕПРОМ'],
  },
  farm: {
    id: 'farm', cat: 'industry', name: 'Совхоз «Заря»', short: '3×2', series: 'Сельское хозяйство',
    cost: 520000, buildDays: 30, w: 3, h: 2, jobs: 20,
    power: 1.4, heat: 0, water: 2.2, upkeep: 6500, pollution: 2,
    produces: { food: 2.6 }, desc: 'Ферма с коровником, теплицами и полями. Урожай зависит от сезона.',
    tags: ['ПРОМ', 'СЕЛЬХОЗ'],
  },
  wheat: {
    id: 'wheat', cat: 'industry', name: 'Пшеничная ферма', short: 'ПШЕН', series: 'Сельское хозяйство',
    cost: 420000, buildDays: 26, w: 3, h: 2, jobs: 16,
    power: 1.2, heat: 0, water: 1.8, upkeep: 5200, pollution: 1,
    produces: { food: 2.2 }, desc: 'Зерновые поля и элеватор. Сезонная уборка урожая.',
    tags: ['ПРОМ', 'СЕЛЬХОЗ'],
  },
  dairyfarm: {
    id: 'dairyfarm', cat: 'industry', name: 'Молочная ферма', short: 'МОЛФ', series: 'Сельское хозяйство',
    cost: 460000, buildDays: 28, w: 2, h: 2, jobs: 18,
    power: 1.3, heat: 0, water: 2.0, upkeep: 5800, pollution: 3,
    produces: { food: 2.4 }, desc: 'Коровник, доильный зал и холодильники. Снабжает молокозавод.',
    tags: ['ПРОМ', 'СЕЛЬХОЗ'],
  },
  potato: {
    id: 'potato', cat: 'industry', name: 'Картофельная ферма', short: 'КАРТ', series: 'Сельское хозяйство',
    cost: 280000, buildDays: 20, w: 2, h: 2, jobs: 12,
    power: 0.8, heat: 0, water: 1.4, upkeep: 3600, pollution: 1,
    produces: { food: 1.6 }, desc: 'Поля и овощехранилище. Дешёвый источник продовольствия.',
    tags: ['ПРОМ', 'СЕЛЬХОЗ'],
  },
  warehouse: {
    id: 'warehouse', cat: 'industry', name: 'Склад ГСМ и товаров', short: '2×2', series: 'Логистика',
    cost: 410000, buildDays: 24, w: 2, h: 2, jobs: 10,
    power: 0.8, heat: 0.5, water: 0.3, upkeep: 4000, pollution: 2,
    storage: 300, desc: 'Складские площади и автопарк. Увеличивает запасы еды, товаров и материалов.',
    tags: ['ПРОМ', 'ЛОГИСТИКА'],
  },

  // ================= ЖИЛЬЁ =================
  panel5: {
    id: 'panel5', cat: 'housing', name: 'Панельная пятиэтажка', short: 'П-5', series: 'Серия 1-464',
    cost: 620000, buildDays: 26, w: 2, h: 2, residents: 55, jobs: 0,
    power: 1.3, heat: 2.6, water: 1.1, upkeep: 5200, pollution: 0,
    desc: 'Массовая панельная серия. Дёшево, быстро, но промерзает по швам.',
    tags: ['ЖИЛЬЁ'],
  },
  panel9: {
    id: 'panel9', cat: 'housing', name: 'Девятиэтажный дом', short: 'П-9', series: 'Серия 121',
    cost: 890000, buildDays: 34, w: 2, h: 2, residents: 95, jobs: 0,
    power: 1.9, heat: 3.4, water: 1.5, upkeep: 8400, pollution: 0,
    desc: 'Позднесоветская девятиэтажка с лифтом. Плотное расселение, высокая нагрузка на сети.',
    tags: ['ЖИЛЬЁ'],
  },
  khrush: {
    id: 'khrush', cat: 'housing', name: 'Кирпичная хрущёвка', short: 'ХРУЩ', series: 'Серия 1-447',
    cost: 540000, buildDays: 24, w: 2, h: 2, residents: 48, jobs: 0,
    power: 1.1, heat: 2.2, water: 0.9, upkeep: 4400, pollution: 0,
    desc: 'Кирпичный дом с маленькими кухнями. Дёшев в обслуживании и быстро строится.',
    tags: ['ЖИЛЬЁ'],
  },
  stalin: {
    id: 'stalin', cat: 'housing', name: 'Сталинка', short: 'СТАЛ', series: 'Сталинский ампир',
    cost: 980000, buildDays: 40, w: 2, h: 3, residents: 70, jobs: 0,
    power: 1.6, heat: 3.0, water: 1.3, upkeep: 7800, pollution: 0,
    desc: 'Дом с высокими потолками, лепниной и шпилем. Престижное жильё для номенклатуры.',
    tags: ['ЖИЛЬЁ'],
  },
  newblock: {
    id: 'newblock', cat: 'housing', name: 'Дом 1990-х', short: 'НОВ', series: 'Новая застройка',
    cost: 1100000, buildDays: 30, w: 2, h: 2, residents: 82, jobs: 0,
    power: 1.8, heat: 3.1, water: 1.4, upkeep: 9000, pollution: 0,
    desc: 'Кирпично-монолитный дом с пластиковыми окнами. Символ нового времени.',
    tags: ['ЖИЛЬЁ'],
  },
  townhouse: {
    id: 'townhouse', cat: 'housing', name: 'Таунхаус', short: 'ТАУН', series: 'Новый быт',
    cost: 460000, buildDays: 22, w: 2, h: 1, residents: 24, jobs: 0,
    power: 0.6, heat: 1.2, water: 0.6, upkeep: 2600, pollution: 0,
    desc: 'Сблокированные коттеджи для семей среднего достатка.',
    tags: ['ЖИЛЬЁ'],
  },
  modern: {
    id: 'modern', cat: 'housing', name: 'Современный жилой комплекс', short: 'ЖК', series: 'Новый проект',
    cost: 1900000, buildDays: 55, w: 3, h: 2, residents: 140, jobs: 0,
    power: 2.6, heat: 4.2, water: 2.0, upkeep: 16000, pollution: 0,
    desc: 'Монолитный комплекс с подземной парковкой и детской площадкой. Дорого, но престижно.',
    tags: ['ЖИЛЬЁ'],
  },
  house: {
    id: 'house', cat: 'housing', name: 'Частный дом', short: '1×1', series: 'Усадьба',
    cost: 210000, buildDays: 16, w: 1, h: 1, residents: 7, jobs: 0,
    power: 0.2, heat: 0.55, water: 0.3, upkeep: 1100, pollution: 0,
    desc: 'Небольшой дом с печью и огородом. Хорошо для окраин, где нет теплотрассы.',
    tags: ['ЖИЛЬЁ'],
  },
  dorm: {
    id: 'dorm', cat: 'housing', name: 'Общежитие', short: '2×1', series: 'ПТУ',
    cost: 380000, buildDays: 20, w: 2, h: 1, residents: 32, jobs: 0,
    power: 1.0, heat: 2.0, water: 1.0, upkeep: 3600, pollution: 0,
    desc: 'Комнаты для рабочих и студентов. Тесно, зато быстро заселяется.',
    tags: ['ЖИЛЬЁ'],
  },

  // ================= СЕРВИС =================
  shop: {
    id: 'shop', cat: 'service', name: 'Магазин «ПРОДУКТЫ»', short: '1×1', series: 'Торг',
    cost: 190000, buildDays: 12, w: 1, h: 1, jobs: 8,
    power: 0.35, heat: 0.5, water: 0.3, upkeep: 2400, pollution: 0,
    service: { shop: 6 }, desc: 'Продаёт еду и товары жителям. Без запасов на складе полки пустеют.',
    tags: ['СЕРВИС'],
  },
  kiosk: {
    id: 'kiosk', cat: 'service', name: 'Ларёк', short: '1×1', series: 'Челнок',
    cost: 46000, buildDays: 5, w: 1, h: 1, jobs: 2,
    power: 0.08, heat: 0, water: 0, upkeep: 500, pollution: 0,
    service: { shop: 3.2 }, desc: 'Быстрый прилавок у дороги. Небольшой радиус, зато почти без затрат.',
    tags: ['СЕРВИС'],
  },
  market: {
    id: 'market', cat: 'service', name: 'Городской рынок', short: 'РЫНОК', series: 'Торг',
    cost: 380000, buildDays: 18, w: 2, h: 2, jobs: 26,
    power: 0.9, heat: 0.4, water: 0.5, upkeep: 4800, pollution: 2,
    service: { shop: 10 }, desc: 'Крытые ряды, мясо, овощи и вещевой рынок. Любимое место горожан.',
    tags: ['СЕРВИС', 'ТОРГОВЛЯ'],
  },
  mall: {
    id: 'mall', cat: 'service', name: 'Торговый центр', short: 'ТЦ', series: 'Новый бизнес',
    cost: 1100000, buildDays: 34, w: 3, h: 2, jobs: 60,
    power: 2.6, heat: 1.6, water: 1.0, upkeep: 16000, pollution: 3,
    service: { shop: 15 }, desc: 'Универмаг, бутики и кафе. Символ потребительской революции 1990-х.',
    tags: ['СЕРВИС', 'ТОРГОВЛЯ'],
  },
  school: {
    id: 'school', cat: 'service', name: 'Школа №3', short: '2×2', series: 'Образование',
    cost: 520000, buildDays: 30, w: 2, h: 2, jobs: 18,
    power: 0.55, heat: 1.7, water: 0.8, upkeep: 7000, pollution: 0,
    service: { school: 8.5 }, desc: 'Школа на 640 мест. Образование повышает шансы детей на будущее.',
    tags: ['СЕРВИС', 'ОБРАЗОВАНИЕ'],
  },
  kindergarten: {
    id: 'kindergarten', cat: 'service', name: 'Детский сад', short: 'САД', series: 'Образование',
    cost: 330000, buildDays: 20, w: 2, h: 1, jobs: 12,
    power: 0.4, heat: 1.2, water: 0.6, upkeep: 4200, pollution: 0,
    service: { school: 4 }, desc: 'Ясли и сад для детей рабочих. Помогает молодым семьям.',
    tags: ['СЕРВИС', 'ОБРАЗОВАНИЕ'],
  },
  university: {
    id: 'university', cat: 'service', name: 'Университет', short: 'ВУЗ', series: 'Образование',
    cost: 1800000, buildDays: 56, w: 3, h: 3, jobs: 50,
    power: 1.8, heat: 2.8, water: 1.6, upkeep: 18000, pollution: 1,
    service: { school: 14 }, desc: 'Главный вуз республики. Готовит инженеров для промышленности.',
    tags: ['СЕРВИС', 'ОБРАЗОВАНИЕ'],
  },
  library: {
    id: 'library', cat: 'service', name: 'Библиотека', short: 'БИБ', series: 'Культура',
    cost: 240000, buildDays: 16, w: 2, h: 1, jobs: 8,
    power: 0.25, heat: 0.8, water: 0.3, upkeep: 2800, pollution: 0,
    service: { school: 3, park: 2 }, desc: 'Книжный фонд и читальный зал. Тихий островок культуры.',
    tags: ['СЕРВИС', 'КУЛЬТУРА'],
  },
  clinic: {
    id: 'clinic', cat: 'service', name: 'Поликлиника', short: '2×2', series: 'Здравоохранение',
    cost: 560000, buildDays: 30, w: 2, h: 2, jobs: 14,
    power: 0.7, heat: 1.9, water: 1.0, upkeep: 8500, pollution: 0,
    service: { health: 9 }, desc: 'Районная поликлиника. Снижает последствия эпидемий и повышает доверие.',
    tags: ['СЕРВИС', 'МЕДИЦИНА'],
  },
  hospital: {
    id: 'hospital', cat: 'service', name: 'Республиканская больница', short: 'БОЛЬ', series: 'Здравоохранение',
    cost: 1350000, buildDays: 46, w: 3, h: 2, jobs: 40,
    power: 1.6, heat: 2.8, water: 2.0, upkeep: 19000, pollution: 1,
    service: { health: 17 }, desc: 'Стационар, скорая помощь и хирургия. Главная больница республики.',
    tags: ['СЕРВИС', 'МЕДИЦИНА'],
  },
  police: {
    id: 'police', cat: 'service', name: 'Отделение милиции', short: 'МИЛ', series: 'Правопорядок',
    cost: 360000, buildDays: 22, w: 2, h: 1, jobs: 16,
    power: 0.5, heat: 0.8, water: 0.4, upkeep: 5200, pollution: 0,
    service: { order: 8 }, desc: 'Участковые, дежурная часть и изолятор. Держит улицы в порядке.',
    tags: ['СЕРВИС', 'ПРАВОПОРЯДОК'],
  },
  firestation: {
    id: 'firestation', cat: 'service', name: 'Пожарная часть', short: 'ПОЖ', series: 'Безопасность',
    cost: 420000, buildDays: 24, w: 2, h: 2, jobs: 18,
    power: 0.6, heat: 1.0, water: 0.6, upkeep: 6400, pollution: 0,
    service: { fire: 9 }, desc: 'Пожарные расчёты и гидранты. Снижает ущерб от аварий.',
    tags: ['СЕРВИС', 'БЕЗОПАСНОСТЬ'],
  },
  park: {
    id: 'park', cat: 'service', name: 'Сквер у ДК', short: '2×2', series: 'Отдых',
    cost: 120000, buildDays: 14, w: 2, h: 2, jobs: 2,
    power: 0.05, heat: 0, water: 0.6, upkeep: 1800, pollution: -3,
    service: { park: 5 }, desc: 'Деревья, фонтан и скамейки. Чистый воздух и место для прогулок.',
    tags: ['СЕРВИС', 'ОТДЫХ'],
  },
  cinema: {
    id: 'cinema', cat: 'service', name: 'Кинотеатр «Родина»', short: 'КИНО', series: 'Культура',
    cost: 520000, buildDays: 28, w: 2, h: 2, jobs: 14,
    power: 0.9, heat: 1.3, water: 0.6, upkeep: 6200, pollution: 0,
    service: { park: 8 }, desc: 'Два зала, попкорн и премьеры. Главное развлечение района.',
    tags: ['СЕРВИС', 'КУЛЬТУРА'],
  },
  culture: {
    id: 'culture', cat: 'service', name: 'Дом культуры', short: 'ДК', series: 'Культура',
    cost: 480000, buildDays: 26, w: 2, h: 2, jobs: 14,
    power: 0.7, heat: 1.4, water: 0.5, upkeep: 5600, pollution: 0,
    service: { park: 6, school: 2 }, desc: 'Кружки, танцы и библиотека. Центр общественной жизни.',
    tags: ['СЕРВИС', 'КУЛЬТУРА'],
  },
  sports: {
    id: 'sports', cat: 'service', name: 'Спорткомплекс', short: 'СПОРТ', series: 'Спорт',
    cost: 640000, buildDays: 30, w: 2, h: 2, jobs: 16,
    power: 1.1, heat: 1.6, water: 1.0, upkeep: 7800, pollution: 0,
    service: { park: 7 }, desc: 'Бассейн, зал и секции. Здоровье нации начинается здесь.',
    tags: ['СЕРВИС', 'СПОРТ'],
  },
  stadium: {
    id: 'stadium', cat: 'service', name: 'Стадион «Труд»', short: 'СТАД', series: 'Спорт',
    cost: 1600000, buildDays: 52, w: 4, h: 3, jobs: 30,
    power: 1.8, heat: 1.0, water: 1.8, upkeep: 16000, pollution: 0,
    service: { park: 15, order: 2 }, desc: 'Футбольное поле, трибуны и легкоатлетические дорожки.',
    tags: ['СЕРВИС', 'СПОРТ'],
  },
  restaurant: {
    id: 'restaurant', cat: 'service', name: 'Ресторан «Волга»', short: 'КАФЕ', series: 'Общепит',
    cost: 260000, buildDays: 18, w: 1, h: 1, jobs: 10,
    power: 0.3, heat: 0.5, water: 0.4, upkeep: 3400, pollution: 0,
    service: { park: 3, shop: 1.5 }, desc: 'Столовая, шашлычная и банкетный зал. Место встреч номенклатуры.',
    tags: ['СЕРВИС', 'ОБЩЕПИТ'],
  },

  // ================= ТРАНСПОРТ =================
  rail: {
    id: 'rail', cat: 'transport', name: 'Ж/Д станция', short: 'ЖД', series: 'Железная дорога',
    cost: 620000, buildDays: 38, w: 3, h: 2, jobs: 22,
    power: 0.9, heat: 0.4, water: 0.3, upkeep: 9000, pollution: 3,
    storage: 220,
    desc: 'Погрузочная станция. Открывает закупку тепловозов и удешевляет уголь и стройматериалы.',
    tags: ['ТРАНСПОРТ', 'ЛОГИСТИКА'],
  },
  port: {
    id: 'port', cat: 'transport', name: 'Речной порт', short: 'ПОРТ', series: 'Речфлот',
    cost: 580000, buildDays: 34, w: 3, h: 2, jobs: 18,
    power: 0.7, heat: 0.2, water: 0.8, upkeep: 8200, pollution: 4,
    storage: 180,
    desc: 'Причал и краны на Заречье. Открывает закупку судов и поставки товаров по реке.',
    tags: ['ТРАНСПОРТ', 'ЛОГИСТИКА'],
  },
  busstation: {
    id: 'busstation', cat: 'transport', name: 'Автовокзал', short: 'АВ', series: 'Пассажирский транспорт',
    cost: 480000, buildDays: 24, w: 2, h: 2, jobs: 20,
    power: 0.6, heat: 1.0, water: 0.5, upkeep: 6200, pollution: 2,
    service: { order: 2 },
    desc: 'Междугородные кассы, платформы и диспетчерская. Улучшает транспортное сообщение.',
    tags: ['ТРАНСПОРТ'],
  },
  tramdepot: {
    id: 'tramdepot', cat: 'transport', name: 'Трамвайное депо', short: 'ДЕПО', series: 'Городской транспорт',
    cost: 980000, buildDays: 40, w: 3, h: 2, jobs: 35,
    power: 1.8, heat: 0.8, water: 0.8, upkeep: 14000, pollution: 4,
    crews: 1,
    desc: 'Ремонтные цеха, веера путей и тяговая подстанция. Открывает трамваи и троллейбусы.',
    tags: ['ТРАНСПОРТ'],
  },
  airport: {
    id: 'airport', cat: 'transport', name: 'Аэропорт «Заречье»', short: 'АЭРО', series: 'Авиация',
    cost: 4200000, buildDays: 90, w: 5, h: 3, jobs: 90,
    power: 4, heat: 2, water: 2, upkeep: 52000, pollution: 9,
    desc: 'Взлётная полоса, терминал и ангары. Связывает республику с миром.',
    tags: ['ТРАНСПОРТ'],
  },

  // ================= ВЛАСТЬ =================
  admin: {
    id: 'admin', cat: 'government', name: 'Администрация республики', short: 'АДМ', series: 'Правительство',
    cost: 1100000, buildDays: 42, w: 3, h: 2, jobs: 30,
    power: 1.0, heat: 1.6, water: 0.8, upkeep: 16000, pollution: 0,
    service: { order: 3, school: 1 }, desc: 'Кабинет министров и аппарат управления. Символ новой государственности.',
    tags: ['ВЛАСТЬ'],
  },
  ministry: {
    id: 'ministry', cat: 'government', name: 'Министерство экономики', short: 'МИНЭК', series: 'Правительство',
    cost: 900000, buildDays: 36, w: 2, h: 2, jobs: 24,
    power: 0.8, heat: 1.2, water: 0.6, upkeep: 13000, pollution: 0,
    desc: 'Планирование, статистика и реформы. Повышает эффективность экономики.',
    tags: ['ВЛАСТЬ'],
  },
  bank: {
    id: 'bank', cat: 'government', name: 'Национальный банк', short: 'БАНК', series: 'Финансы',
    cost: 850000, buildDays: 34, w: 2, h: 2, jobs: 20,
    power: 0.7, heat: 1.0, water: 0.5, upkeep: 12000, pollution: 0,
    desc: 'Эмиссия, кредиты и валютные операции. Влияет на инфляцию и инвестиции.',
    tags: ['ВЛАСТЬ', 'ФИНАНСЫ'],
  },
  customs: {
    id: 'customs', cat: 'government', name: 'Таможня', short: 'ТАМОЖ', series: 'Финансы',
    cost: 420000, buildDays: 22, w: 2, h: 1, jobs: 18,
    power: 0.4, heat: 0.6, water: 0.3, upkeep: 6200, pollution: 0,
    desc: 'Оформление экспорта и импорта. Увеличивает торговые поступления.',
    tags: ['ВЛАСТЬ', 'ТОРГОВЛЯ'],
  },
  courthouse: {
    id: 'courthouse', cat: 'government', name: 'Верховный суд', short: 'СУД', series: 'Правосудие',
    cost: 520000, buildDays: 28, w: 2, h: 2, jobs: 14,
    power: 0.5, heat: 0.9, water: 0.4, upkeep: 7000, pollution: 0,
    service: { order: 4 }, desc: 'Суды и прокуратура. Укрепляет законность и доверие инвесторов.',
    tags: ['ВЛАСТЬ', 'ПРАВО'],
  },
};

export const ROAD = {
  id: 'road', name: 'Асфальтовая дорога', cost: 9000,
  desc: 'Обеспечивает доступ к зданиям и подвоз ресурсов.',
};

export const RAIL = {
  id: 'rail', name: 'Железнодорожный путь', cost: 38000,
  desc: 'Путь для тепловозов и грузовых составов. Соединяет станцию с промышленными узлами.',
};

// Закупка транспорта. Все цены и содержание — в рублях 1999 года.
export const VEHICLES = {
  taxi: {
    id: 'taxi', name: 'Такси «Волга»', short: 'ТАКСИ', icon: 'TAXI', group: 'Город',
    cost: 62000, upkeep: 2200, domain: 'road', requires: 'avtopark', model: 'volga',
    desc: 'Частный извоз и «бомбилы» у рынка. Немного повышает доверие горожан.',
  },
  lada: {
    id: 'lada', name: 'ВАЗ-2106 «Жигули»', short: 'ВАЗ', icon: '2106', group: 'Город',
    cost: 48000, upkeep: 1600, domain: 'road', requires: 'avtopark', model: 'lada',
    desc: 'Народный автомобиль. Добавляет жизнь на улицах и повышает мобильность.',
  },
  volga: {
    id: 'volga', name: 'ГАЗ-24 «Волга»', short: 'ВОЛГА', icon: 'ГАЗ', group: 'Город',
    cost: 72000, upkeep: 2400, domain: 'road', requires: 'avtopark', model: 'volga',
    desc: 'Служебный седан и такси. Комфорт для чиновников и горожан.',
  },
  moskvich: {
    id: 'moskvich', name: 'Москвич-2141', short: 'МОСК', icon: '2141', group: 'Город',
    cost: 58000, upkeep: 1900, domain: 'road', requires: 'avtopark', model: 'moskvich',
    desc: 'Компактный автомобиль АЗЛК. Рабочая лошадка городских улиц.',
  },
  uaz: {
    id: 'uaz', name: 'УАЗ-469', short: 'УАЗ', icon: 'УАЗ', group: 'Город',
    cost: 84000, upkeep: 3200, domain: 'road', requires: 'avtopark', model: 'uaz',
    desc: 'Вездеход для окраин и бездорожья. Перевозит рабочих и грузы.',
  },
  bus: {
    id: 'bus', name: 'ЛиАЗ-677', short: 'ЛИАЗ', icon: 'ЛИАЗ', group: 'Пассажирский',
    cost: 185000, upkeep: 7800, domain: 'road', requires: 'avtopark', model: 'liaz',
    desc: 'Городской автобус. Регулярные маршруты повышают комфорт жителей.',
  },
  ikarus: {
    id: 'ikarus', name: 'Ikarus 260', short: 'ИКАР', icon: 'ИКАР', group: 'Пассажирский',
    cost: 220000, upkeep: 8600, domain: 'road', requires: 'avtopark', model: 'ikarus',
    desc: 'Венгерский автобус большой вместимости. Гордость городского парка.',
  },
  paz: {
    id: 'paz', name: 'ПАЗ-3205', short: 'ПАЗ', icon: 'ПАЗ', group: 'Пассажирский',
    cost: 110000, upkeep: 4600, domain: 'road', requires: 'avtopark', model: 'paz',
    desc: 'Малый автобус для пригородов и узких улиц.',
  },
  trolley: {
    id: 'trolley', name: 'Троллейбус ЗиУ-9', short: 'ЗиУ', icon: 'ЗИУ', group: 'Пассажирский',
    cost: 260000, upkeep: 9800, domain: 'road', requires: 'tramdepot', model: 'trolley',
    desc: 'Электрический транспорт. Требует депо и надёжной энергосети.',
  },
  tram: {
    id: 'tram', name: 'Трамвай КТМ-5', short: 'КТМ', icon: 'ТРАМ', group: 'Пассажирский',
    cost: 420000, upkeep: 12400, domain: 'rail', requires: 'tramdepot', model: 'tram',
    desc: 'Городской трамвай. Ходит по путям и перевозит большие потоки.',
  },
  truck: {
    id: 'truck', name: 'ГАЗ-53', short: 'ГАЗ', icon: 'ГАЗ', group: 'Грузовой',
    cost: 95000, upkeep: 4200, domain: 'road', requires: 'avtopark', model: 'gaz',
    desc: 'Подвоз стройматериалов. Каждая машина ускоряет стройку.',
  },
  zil: {
    id: 'zil', name: 'ЗИЛ-130', short: 'ЗИЛ', icon: 'ЗИЛ', group: 'Грузовой',
    cost: 120000, upkeep: 5200, domain: 'road', requires: 'avtopark', model: 'zil',
    desc: 'Классический грузовик для стройки и торговли.',
  },
  kamaz: {
    id: 'kamaz', name: 'КамАЗ-5511', short: 'КАМАЗ', icon: 'КАМАЗ', group: 'Грузовой',
    cost: 240000, upkeep: 9200, domain: 'road', requires: 'avtopark', model: 'kamaz',
    desc: 'Тяжёлый самосвал. Быстро вывозит грунт и подвозит щебень.',
  },
  maz: {
    id: 'maz', name: 'МАЗ-500', short: 'МАЗ', icon: 'МАЗ', group: 'Грузовой',
    cost: 210000, upkeep: 8600, domain: 'road', requires: 'avtopark', model: 'maz',
    desc: 'Магистральный грузовик для межрайонных перевозок.',
  },
  crane: {
    id: 'crane', name: 'Автокран КС-3571', short: 'КРАН', icon: 'КРАН', group: 'Спецтехника',
    cost: 225000, upkeep: 9600, domain: 'road', requires: 'avtopark', model: 'crane',
    desc: 'Тяжёлая техника. Заметно ускоряет строительство крупных объектов.',
  },
  ambulance: {
    id: 'ambulance', name: 'Скорая УАЗ-452', short: 'СКОР', icon: 'МЕД', group: 'Спецтехника',
    cost: 138000, upkeep: 6100, domain: 'road', requires: 'avtopark', model: 'ambulance',
    desc: 'Врачебная бригада. Улучшает медицинское покрытие и смягчает эпидемии.',
  },
  fire: {
    id: 'fire', name: 'Пожарная АЦ-40', short: 'ПОЖ', icon: 'ПОЖ', group: 'Спецтехника',
    cost: 192000, upkeep: 8400, domain: 'road', requires: 'avtopark', model: 'fire',
    desc: 'Пожарный расчёт. Снижает ущерб от аварий и повышает доверие.',
  },
  police: {
    id: 'police', name: 'Милицейский УАЗ', short: 'МИЛ', icon: 'МИЛ', group: 'Спецтехника',
    cost: 128000, upkeep: 5600, domain: 'road', requires: 'avtopark', model: 'police',
    desc: 'Патруль и участковый. Держит порядок на улицах.',
  },
  snowplow: {
    id: 'snowplow', name: 'Снегоуборочный ЗиЛ', short: 'ЗИЛ', icon: 'СНЕГ', group: 'Спецтехника',
    cost: 112000, upkeep: 5200, domain: 'road', requires: 'avtopark', model: 'snowplow',
    desc: 'Чистит улицы зимой. Снижает зимнее недовольство и помогает стройке.',
  },
  ship: {
    id: 'ship', name: 'Речной буксир «Заря»', short: 'БУКСИР', icon: 'СУДНО', group: 'Речной флот',
    cost: 850000, upkeep: 19000, domain: 'river', requires: 'port', model: 'ship',
    desc: 'Ходит по Заречью и привозит товары. Нужен речной порт.',
  },
  ship2: {
    id: 'ship2', name: 'Сухогруз «Волга-4000»', short: 'СУХОГР', icon: 'СУХО', group: 'Речной флот',
    cost: 1400000, upkeep: 28000, domain: 'river', requires: 'port', model: 'ship2',
    desc: 'Большой сухогруз для угля, зерна и стройматериалов.',
  },
  train: {
    id: 'train', name: 'Тепловоз ТЭМ2', short: 'ТЭМ2', icon: 'ПОЕЗД', group: 'Железная дорога',
    cost: 1200000, upkeep: 26000, domain: 'rail', requires: 'rail', model: 'tem2',
    desc: 'Маневровый тепловоз. Железнодорожные поставки угля и грузов.',
  },
  vl80: {
    id: 'vl80', name: 'Электровоз ВЛ80', short: 'ВЛ80', icon: 'ВЛ80', group: 'Железная дорога',
    cost: 2600000, upkeep: 42000, domain: 'rail', requires: 'rail', model: 'vl80',
    desc: 'Мощный электровоз для грузовых составов. Требует электрификации.',
  },
  vl10: {
    id: 'vl10', name: 'Электровоз ВЛ10', short: 'ВЛ10', icon: 'ВЛ10', group: 'Железная дорога',
    cost: 2200000, upkeep: 38000, domain: 'rail', requires: 'rail', model: 'vl10',
    desc: 'Грузовой электровоз постоянного тока. Основа железнодорожного экспорта.',
  },
  chs2: {
    id: 'chs2', name: 'Электровоз ЧС2', short: 'ЧС2', icon: 'ЧС2', group: 'Железная дорога',
    cost: 2800000, upkeep: 46000, domain: 'rail', requires: 'rail', model: 'chs2',
    desc: 'Пассажирский электровоз чехословацкой постройки.',
  },
  te10: {
    id: 'te10', name: 'Тепловоз 2ТЭ10', short: '2ТЭ10', icon: '2ТЭ10', group: 'Железная дорога',
    cost: 3200000, upkeep: 52000, domain: 'rail', requires: 'rail', model: 'te10',
    desc: 'Двухсекционный тепловоз для тяжёлых составов на неэлектрифицированных линиях.',
  },
  m62: {
    id: 'm62', name: 'Тепловоз М62', short: 'М62', icon: 'М62', group: 'Железная дорога',
    cost: 1900000, upkeep: 34000, domain: 'rail', requires: 'rail', model: 'm62',
    desc: 'Универсальный тепловоз для грузовых и пассажирских перевозок.',
  },
};

export const MIGRANT_STEP = 25;
export const MIGRANT_COST = 90000;

export const MATERIALS = {
  coal: 'Уголь', ore: 'Руда', oil: 'Нефть', steel: 'Сталь', cement: 'Цемент',
  bricks: 'Кирпич', timber: 'Древесина', fuel: 'Топливо', machinery: 'Машины',
  chemicals: 'Химия', electronics: 'Электроника', food: 'Продовольствие', goods: 'Товары',
};

// Цены экспорта/импорта за единицу (руб. 1999).
export const MATERIAL_PRICES = {
  coal: 900, ore: 1250, oil: 2100, steel: 5200, cement: 1900, bricks: 1400,
  timber: 1600, fuel: 4800, machinery: 9800, chemicals: 4200, electronics: 7600,
  food: 1400, goods: 2200,
};

export const ALL_TYPES = Object.keys(BUILDINGS);

export function footprint(type, rot = 0) {
  const b = BUILDINGS[type];
  if (!b) return { w: 1, h: 1 };
  const tau = Math.PI * 2;
  const q = Math.round((((rot % tau) + tau) % tau) / (Math.PI / 2)) % 4;
  return q % 2 ? { w: b.h, h: b.w } : { w: b.w, h: b.h };
}

export function fmtMoney(n, compact = false) {
  if (compact && Math.abs(n) >= 1000000) return (n / 1000000).toFixed(2).replace('.', ',') + ' млн ₽';
  if (compact && Math.abs(n) >= 1000) return Math.round(n / 1000) + ' тыс. ₽';
  return '₽ ' + Math.round(n).toLocaleString('ru-RU').replace(/\u00A0/g, ' ');
}

export function fmtNum(n, digits = 0) {
  return Number(n).toLocaleString('ru-RU', { maximumFractionDigits: digits, minimumFractionDigits: digits }).replace(/\u00A0/g, ' ');
}

export const MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
export const MONTHS_NOM = ['ЯНВАРЬ', 'ФЕВРАЛЬ', 'МАРТ', 'АПРЕЛЬ', 'МАЙ', 'ИЮНЬ', 'ИЮЛЬ', 'АВГУСТ', 'СЕНТЯБРЬ', 'ОКТЯБРЬ', 'НОЯБРЬ', 'ДЕКАБРЬ'];
export const WEEKDAYS = ['ВОСКРЕСЕНЬЕ', 'ПОНЕДЕЛЬНИК', 'ВТОРНИК', 'СРЕДА', 'ЧЕТВЕРГ', 'ПЯТНИЦА', 'СУББОТА'];
