// Real-world approximate station coordinates along the Oktyabrskaya (October) Railway
// main line Murmansk — Moscow. Coordinates are open geographic data, not a navigational product.
// tier: 1 = major terminal, 2 = large junction / big station, 3 = medium, 4 = halt / passing point.

export const STATIONS = [
  { id: 'murmansk', name: 'Мурманск', lat: 68.9706, lon: 33.0746, elev: 33, tier: 1, dwell: 20, platforms: 3, region: 'Мурманская область', founded: 1916,
    desc: 'Крупнейший заполярный вокзал России. Тупиковая станция на берегу Кольского залива, конечный пункт Октябрьской магистрали.' },
  { id: 'kola', name: 'Кола', lat: 68.8783, lon: 33.0167, elev: 18, tier: 3, dwell: 3, platforms: 1, region: 'Мурманская область', founded: 1917,
    desc: 'Старейший город Кольского полуострова, узел у слияния рек Кола и Тулома.' },
  { id: 'vykhodnoy', name: 'Выходной', lat: 68.8036, lon: 32.9967, elev: 55, tier: 4, dwell: 1, platforms: 1, region: 'Мурманская область', founded: 1920,
    desc: 'Небольшой разъезд на подъёме от Кольского залива в тундру.' },
  { id: 'magnetity', name: 'Магнетиты', lat: 68.7167, lon: 33.1833, elev: 92, tier: 4, dwell: 1, platforms: 1, region: 'Мурманская область', founded: 1930,
    desc: 'Станция у месторождений железной руды, окружённая сопками.' },
  { id: 'loparskaya', name: 'Лопарская', lat: 68.6333, lon: 33.2333, elev: 128, tier: 4, dwell: 1, platforms: 1, region: 'Мурманская область', founded: 1920,
    desc: 'Остановочный пункт среди лесотундры, название связано с саамским населением края.' },
  { id: 'olenegorsk', name: 'Оленегорск', lat: 68.1500, lon: 33.2833, elev: 160, tier: 3, dwell: 4, platforms: 2, region: 'Мурманская область', founded: 1949,
    desc: 'Город горняков, центр добычи железной руды. Станция обслуживает Оленегорский ГОК.' },
  { id: 'apatity', name: 'Апатиты', lat: 67.5667, lon: 33.4000, elev: 143, tier: 2, dwell: 8, platforms: 3, region: 'Мурманская область', founded: 1916,
    desc: 'Научный центр Заполярья, станция у подножия Хибин. Крупный пассажирский узел.' },
  { id: 'polyarnye_zori', name: 'Полярные Зори', lat: 67.3667, lon: 32.5000, elev: 92, tier: 3, dwell: 3, platforms: 2, region: 'Мурманская область', founded: 1968,
    desc: 'Город энергетиков Кольской АЭС на берегу озера Имандра.' },
  { id: 'kandalaksha', name: 'Кандалакша', lat: 67.1500, lon: 32.4167, elev: 24, tier: 2, dwell: 10, platforms: 3, region: 'Мурманская область', founded: 1913,
    desc: 'Конечная пригородного маршрута ЭД9М. Станция на берегу Кандалакшского залива Белого моря.' },
  { id: 'zelenoborsky', name: 'Зеленоборский', lat: 66.8500, lon: 32.6167, elev: 60, tier: 4, dwell: 1, platforms: 1, region: 'Мурманская область', founded: 1950,
    desc: 'Посёлок лесозаготовителей у озёр Карельского перешейка.' },
  { id: 'poyakonda', name: 'Поляконда', lat: 66.3500, lon: 32.8500, elev: 55, tier: 4, dwell: 1, platforms: 1, region: 'Мурманская область', founded: 1920,
    desc: 'Станция на берегу Полякондского озера, окружённая скалами.' },
  { id: 'chupa', name: 'Чупа', lat: 66.1667, lon: 33.0500, elev: 40, tier: 4, dwell: 1, platforms: 1, region: 'Республика Карелия', founded: 1920,
    desc: 'Посёлок у Чупинского залива, бывший центр слюдяных промыслов.' },
  { id: 'loukhi', name: 'Лоухи', lat: 66.0667, lon: 33.0333, elev: 88, tier: 3, dwell: 4, platforms: 2, region: 'Республика Карелия', founded: 1913,
    desc: 'Узловая станция на севере Карелии, ворота к Белому морю.' },
  { id: 'engozero', name: 'Энгозеро', lat: 65.7833, lon: 33.1500, elev: 72, tier: 4, dwell: 1, platforms: 1, region: 'Республика Карелия', founded: 1920,
    desc: 'Станция у системы Энгозер, край лесов и гранитных сельг.' },
  { id: 'kem', name: 'Кемь', lat: 64.9500, lon: 34.5833, elev: 16, tier: 2, dwell: 6, platforms: 2, region: 'Республика Карелия', founded: 1913,
    desc: 'Исторический город у впадения реки Кемь в Белое море. Крупная узловая станция.' },
  { id: 'belomorsk', name: 'Беломорск', lat: 64.5167, lon: 34.7667, elev: 12, tier: 2, dwell: 6, platforms: 2, region: 'Республика Карелия', founded: 1913,
    desc: 'Порт на Белом море, начало Беломорско-Балтийского канала.' },
  { id: 'nadvoitsy', name: 'Надвоицы', lat: 63.8833, lon: 34.2500, elev: 80, tier: 4, dwell: 1, platforms: 1, region: 'Республика Карелия', founded: 1930,
    desc: 'Посёлок алюминиевого завода у Выгозерского водохранилища.' },
  { id: 'segezha', name: 'Сегежа', lat: 63.7333, lon: 34.3167, elev: 86, tier: 2, dwell: 5, platforms: 2, region: 'Республика Карелия', founded: 1914,
    desc: 'Крупный лесопромышленный центр Карелии. Станция с большим грузовым парком.' },
  { id: 'medvezhyegorsk', name: 'Медвежьегорск', lat: 62.9167, lon: 34.4500, elev: 42, tier: 3, dwell: 4, platforms: 2, region: 'Республика Карелия', founded: 1916,
    desc: 'Город на берегу Онежского озера, узел у Повенецкого залива.' },
  { id: 'pindushi', name: 'Пиндуши', lat: 62.8800, lon: 34.6000, elev: 36, tier: 4, dwell: 1, platforms: 1, region: 'Республика Карелия', founded: 1920,
    desc: 'Пристань на Онежском озере, лесопильный посёлок.' },
  { id: 'shala', name: 'Шала', lat: 61.9167, lon: 34.5500, elev: 42, tier: 4, dwell: 1, platforms: 1, region: 'Республика Карелия', founded: 1920,
    desc: 'Разъезд среди карельских сосновых боров.' },
  { id: 'petrozavodsk', name: 'Петрозаводск', lat: 61.7833, lon: 34.3500, elev: 34, tier: 1, dwell: 12, platforms: 4, region: 'Республика Карелия', founded: 1916,
    desc: 'Столица Карелии. Большой вокзал с несколькими платформами и грузовым парком.' },
  { id: 'podporozhye', name: 'Подпорожье', lat: 60.9167, lon: 34.1000, elev: 30, tier: 4, dwell: 1, platforms: 1, region: 'Ленинградская область', founded: 1930,
    desc: 'Станция у Верхнесвирской ГЭС.' },
  { id: 'lodeynoye_pole', name: 'Лодейное Поле', lat: 60.7333, lon: 33.5500, elev: 18, tier: 3, dwell: 4, platforms: 2, region: 'Ленинградская область', founded: 1916,
    desc: 'Город на реке Свирь, старинный судостроительный центр.' },
  { id: 'volkhov', name: 'Волховстрой', lat: 59.9167, lon: 32.3333, elev: 28, tier: 2, dwell: 6, platforms: 3, region: 'Ленинградская область', founded: 1904,
    desc: 'Крупный железнодорожный узел у Волховской ГЭС, ворота к Ладоге.' },
  { id: 'chudovo', name: 'Чудово', lat: 59.1167, lon: 31.6667, elev: 32, tier: 3, dwell: 4, platforms: 2, region: 'Новгородская область', founded: 1851,
    desc: 'Узел на пересечении линии Москва — Санкт-Петербург и ветки на Новгород.' },
  { id: 'malaya_vishera', name: 'Малая Вишера', lat: 58.8500, lon: 32.2167, elev: 48, tier: 3, dwell: 3, platforms: 2, region: 'Новгородская область', founded: 1851,
    desc: 'Станция на реке Вишера, окружённая болотами и лесами.' },
  { id: 'bologoye', name: 'Бологое', lat: 57.8833, lon: 34.0500, elev: 178, tier: 2, dwell: 8, platforms: 4, region: 'Тверская область', founded: 1851,
    desc: 'Крупнейший узел на Валдайской возвышенности, знаменитое «Бологое» между двумя столицами.' },
  { id: 'vyshny_volochyok', name: 'Вышний Волочёк', lat: 57.5833, lon: 34.5667, elev: 160, tier: 4, dwell: 2, platforms: 1, region: 'Тверская область', founded: 1851,
    desc: 'Город каналов и шлюзов на Вышневолоцкой водной системе.' },
  { id: 'tver', name: 'Тверь', lat: 56.8500, lon: 35.9000, elev: 128, tier: 2, dwell: 6, platforms: 3, region: 'Тверская область', founded: 1851,
    desc: 'Областной центр на Волге. Большая станция с несколькими платформами.' },
  { id: 'klin', name: 'Клин', lat: 56.3333, lon: 36.7000, elev: 158, tier: 3, dwell: 2, platforms: 2, region: 'Московская область', founded: 1851,
    desc: 'Город на пути к Москве, известный стекольным промыслом.' },
  { id: 'solnechnogorsk', name: 'Солнечногорск', lat: 56.1833, lon: 36.9833, elev: 186, tier: 4, dwell: 1, platforms: 1, region: 'Московская область', founded: 1851,
    desc: 'Подмосковная станция у Истринского водохранилища.' },
  { id: 'moscow', name: 'Москва', lat: 55.7761, lon: 37.6550, elev: 152, tier: 1, dwell: 20, platforms: 6, region: 'Москва', founded: 1851,
    desc: 'Ленинградский вокзал — конечный пункт магистрали. Шесть платформ, крупнейший пассажирский узел.' },
];

export const STATION_BY_ID = Object.fromEntries(STATIONS.map(s => [s.id, s]));
export const STATION_INDEX = Object.fromEntries(STATIONS.map((s, i) => [s.id, i]));

// Bridges are anchored to real rivers / water crossings (approx. coordinates).
export const BRIDGES = [
  { id: 'kola', name: 'Мост через Тулону', lat: 68.905, lon: 33.03, width: 110, height: 16, type: 'truss' },
  { id: 'niva', name: 'Мост через Ниву', lat: 67.3412, lon: 32.4934, width: 90, height: 14, type: 'beam' },
  { id: 'kem', name: 'Мост через Кемь', lat: 64.955, lon: 34.56, width: 130, height: 17, type: 'truss' },
  { id: 'vyg', name: 'Мост через Выг', lat: 64.44, lon: 34.70, width: 120, height: 15, type: 'truss' },
  { id: 'svir', name: 'Мост через Свирь', lat: 60.735, lon: 33.56, width: 160, height: 20, type: 'truss' },
  { id: 'volkhov_r', name: 'Мост через Волхов', lat: 59.9010, lon: 32.3222, width: 150, height: 18, type: 'arch' },
  { id: 'msta', name: 'Мост через Мсту', lat: 58.3323, lon: 33.1950, width: 100, height: 12, type: 'beam' },
  { id: 'tvertsa', name: 'Мост через Тверцу', lat: 56.87, lon: 35.88, width: 95, height: 12, type: 'beam' },
];

// Towns / settlements that sit near the line and get procedural buildings.
export const SETTLEMENTS = [
  { name: 'Мурманск', lat: 68.955, lon: 33.10, radius: 1500, density: 1.0, type: 'city' },
  { name: 'Кола', lat: 68.88, lon: 33.02, radius: 900, density: 0.7, type: 'town' },
  { name: 'Оленегорск', lat: 68.145, lon: 33.29, radius: 1000, density: 0.8, type: 'city' },
  { name: 'Апатиты', lat: 67.57, lon: 33.40, radius: 1100, density: 0.9, type: 'city' },
  { name: 'Кировск', lat: 67.61, lon: 33.67, radius: 700, density: 0.6, type: 'town' },
  { name: 'Полярные Зори', lat: 67.37, lon: 32.50, radius: 700, density: 0.6, type: 'town' },
  { name: 'Кандалакша', lat: 67.15, lon: 32.42, radius: 1000, density: 0.8, type: 'city' },
  { name: 'Лоухи', lat: 66.07, lon: 33.04, radius: 600, density: 0.5, type: 'town' },
  { name: 'Кемь', lat: 64.95, lon: 34.58, radius: 800, density: 0.6, type: 'town' },
  { name: 'Беломорск', lat: 64.52, lon: 34.77, radius: 700, density: 0.6, type: 'town' },
  { name: 'Сегежа', lat: 63.74, lon: 34.32, radius: 800, density: 0.6, type: 'town' },
  { name: 'Медвежьегорск', lat: 62.92, lon: 34.45, radius: 600, density: 0.5, type: 'town' },
  { name: 'Петрозаводск', lat: 61.78, lon: 34.35, radius: 1600, density: 1.0, type: 'city' },
  { name: 'Лодейное Поле', lat: 60.73, lon: 33.55, radius: 700, density: 0.5, type: 'town' },
  { name: 'Волхов', lat: 59.92, lon: 32.34, radius: 800, density: 0.6, type: 'town' },
  { name: 'Чудово', lat: 59.12, lon: 31.67, radius: 500, density: 0.4, type: 'town' },
  { name: 'Малая Вишера', lat: 58.85, lon: 32.22, radius: 450, density: 0.4, type: 'town' },
  { name: 'Бологое', lat: 57.88, lon: 34.05, radius: 700, density: 0.5, type: 'town' },
  { name: 'Тверь', lat: 56.86, lon: 35.90, radius: 1300, density: 0.9, type: 'city' },
  { name: 'Клин', lat: 56.33, lon: 36.70, radius: 600, density: 0.5, type: 'town' },
  { name: 'Москва', lat: 55.79, lon: 37.62, radius: 2200, density: 1.0, type: 'city' },
];

export const DEPOTS = ['murmansk', 'kandalaksha', 'petrozavodsk', 'volkhov', 'moscow'];

export const MODES = {
  free: { name: 'СВОБОДНАЯ ПОЕЗДКА', hint: 'Свободное путешествие по всей магистрали без обязательств.' },
  passenger: { name: 'ПАССАЖИРСКИЕ ПЕРЕВОЗКИ', hint: 'Ведите пассажирский поезд по расписанию, останавливайтесь у платформ.' },
  freight: { name: 'ГРУЗОВЫЕ ПЕРЕВОЗКИ', hint: 'Доставьте грузовой состав на станцию назначения в срок.' },
  suburban: { name: 'ПРИГОРОДНОЕ ДВИЖЕНИЕ', hint: 'ЭД9М: все остановки Мурманск — Кандалакша, короткие стоянки.' },
  realistic: { name: 'РЕАЛИСТИЧНЫЙ РЕЖИМ', hint: 'Расписание, ограничения скорости, сигналы и строгая проверка.' },
};

export const LOCOMOTIVES = {
  ep1m: { name: 'ЭП20', full: 'ЭП20-002', type: 'passenger', power: 7200, mass: 129000, length: 20.0, maxSpeed: 160, axles: 6, desc: 'Пассажирский электровоз двойного питания', livery: 'rzd' },
  vl80: { name: 'ВЛ80', full: 'ВЛ80С-2214', type: 'freight', power: 6520, mass: 184000, length: 33.0, maxSpeed: 110, axles: 12, desc: 'Двухсекционный грузовой электровоз', livery: 'green' },
  es5k: { name: '2ЭС5К', full: '2ЭС5К-018', type: 'freight', power: 6560, mass: 192000, length: 34.0, maxSpeed: 120, axles: 12, desc: 'Современный грузовой электровоз «Ермак»', livery: 'grey' },
  ed9m: { name: 'ЭД9М', full: 'ЭД9М-0031', type: 'emu', power: 4000, mass: 260000, length: 24.5, maxSpeed: 120, axles: 4, desc: 'Пригородный электропоезд', livery: 'emu' },
};

export const LIVERIES = {
  rzd: { name: 'РЖД', body: 0x9aa2ab, accent: 0xd8232f, stripe: 0xd8232f },
  red: { name: 'Красная', body: 0xb01a22, accent: 0xffffff, stripe: 0xffffff },
  green: { name: 'Зелёная', body: 0x2f6b46, accent: 0xd9d2b8, stripe: 0xd9d2b8 },
  grey: { name: 'Серо-красная', body: 0x6f7780, accent: 0xc8232b, stripe: 0xc8232b },
  blue: { name: 'Синяя', body: 0x2f4d78, accent: 0xd8dde3, stripe: 0xd8dde3 },
  emu: { name: 'ЭД9М', body: 0x8d949c, accent: 0xc8232b, stripe: 0xc8232b },
};

export const CAR_TYPES = {
  plackart: { name: 'Плацкарт', mass: 58000, length: 24.5, windows: 9 },
  coupe: { name: 'Купе', mass: 56000, length: 24.5, windows: 9 },
  sv: { name: 'СВ', mass: 60000, length: 24.5, windows: 8 },
  double: { name: 'Двухэтажный', mass: 64000, length: 26.0, windows: 10 },
  restaurant: { name: 'Вагон-ресторан', mass: 60000, length: 24.5, windows: 7 },
  baggage: { name: 'Багажный', mass: 54000, length: 24.5, windows: 3 },
  gondola: { name: 'Полувагон', mass: 44000, length: 13.9 },
  tank: { name: 'Цистерна', mass: 40000, length: 12.0 },
  platform: { name: 'Платформа', mass: 42000, length: 13.9 },
  container: { name: 'Контейнерный', mass: 46000, length: 13.9 },
  boxcar: { name: 'Крытый вагон', mass: 45000, length: 14.2 },
  timber: { name: 'Лес', mass: 43000, length: 13.9 },
};

export const REGION_COLORS = {
  'Мурманская область': '#7fa7c9',
  'Республика Карелия': '#7fc9a0',
  'Ленинградская область': '#c9b47f',
  'Новгородская область': '#c99a7f',
  'Тверская область': '#b49ac9',
  'Московская область': '#c97f9a',
  'Москва': '#e0e0e0',
};
