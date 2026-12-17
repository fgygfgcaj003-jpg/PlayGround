// Общая конфигурация полигона «Северный рубеж».
// Мир: X — восток, Z — юг, Y — высота. Размер игровой карты 12 × 12 км.

export const WORLD_SIZE = 12000;
export const HALF = WORLD_SIZE / 2;
export const SEGMENTS = 448;
export const WATER_LEVEL = 88;
export const QUARRY_WATER = 222.5;
export const MAX_HEIGHT = 1650;

// Точки интереса. camA/camB — кадры для кинорежима (метры).
export const POIS = [
  {
    id: 'overview', num: '01', tag: 'Обзор', title: 'Северный рубеж',
    sub: 'Учебный полигон · 12 × 12 км',
    x: 600, z: 600, y: 520,
    desc: 'Горный хребет на севере, озеро и река в центре, испытательное кольцо и учебные секторы на южной равнине. 144 км² связной территории.',
    camA: { pos: [1750, 960, 6150], look: [-350, 330, 450] },
    camB: { pos: [300, 790, 5750], look: [-550, 310, 100] },
  },
  {
    id: 'circuit', num: '02', tag: 'Испытания', title: 'Испытательное кольцо «Южное»',
    sub: '3,4 км трасс · подвеска, брод, подъёмы',
    x: 2920, z: 3550, y: 150,
    desc: 'Асфальтовое кольцо с волновой полосой, грунтовая петля с трамплинами, бетонный брод, рампы и паддок с ангарами. Сектор для испытаний ходовой части.',
    camA: { pos: [720, 470, 5100], look: [2820, 175, 3480] },
    camB: { pos: [4850, 440, 4950], look: [2750, 170, 3480] },
  },
  {
    id: 'lake', num: '03', tag: 'Гидрография', title: 'Озеро Зеркальное',
    sub: 'Площадь 2,3 км² · глубина до 11 м',
    x: -1680, z: 950, y: 90,
    desc: 'Ледниковое озеро с островом, песчаными отмелями и причалом. Питает реку Чёрную, уходящую на юг через всю равнину.',
    camA: { pos: [-3250, 190, 1820], look: [-1650, 96, 900] },
    camB: { pos: [-700, 155, 1780], look: [-1600, 96, 900] },
  },
  {
    id: 'village', num: '04', tag: 'Инфраструктура', title: 'Деревня Заречье',
    sub: '26 дворов · мост через Чёрную',
    x: -820, z: 2980, y: 112,
    desc: 'Жилой сектор у старого моста: черепичные крыши, часовня, огороды и грунтовые съезды к озеру и карьеру. Через мост — въезд в южный испытательный сектор.',
    camA: { pos: [-1850, 215, 4120], look: [-520, 112, 2970] },
    camB: { pos: [880, 190, 3880], look: [-620, 110, 2950] },
  },
  {
    id: 'range', num: '05', tag: 'Учебный сектор', title: 'Северный стрелковый сектор',
    sub: '5 рубежей · 18 мишеней · вал 8 м',
    x: 1050, z: -1150, y: 175,
    desc: 'Подготовленная площадка у подножия хребта: бетонная линия огня, мишенные поля на 300–900 м, земляные валы и укрытия. Предназначена для отработки огневых задач.',
    camA: { pos: [40, 310, 520], look: [1060, 180, -1180] },
    camB: { pos: [2280, 350, 520], look: [1020, 178, -1180] },
  },
  {
    id: 'ridge', num: '06', tag: 'Рельеф', title: 'Хребет Гром',
    sub: 'Высшая точка 1 420 м · снеговая линия 850 м',
    x: -2700, z: -4250, y: 1380,
    desc: 'Главная горная гряда полигона: скальные стены, ледниковые цирки, снежные шапки и серпантин, ведущий к смотровой площадке.',
    camA: { pos: [450, 760, -1500], look: [-2700, 1250, -4250] },
    camB: { pos: [-950, 1080, -1980], look: [-2700, 1280, -4250] },
  },
  {
    id: 'radar', num: '07', tag: 'Связь', title: 'Радарный комплекс «Восток»',
    sub: 'Отметка 565 м · купол 32 м',
    x: 4350, z: -550, y: 590,
    desc: 'Узел наблюдения на восточной гряде: геодезический купол, вращающаяся антенна, дизельная подстанция и серпантин с перепадом 320 метров.',
    camA: { pos: [5450, 760, 480], look: [4330, 605, -560] },
    camB: { pos: [3020, 730, -420], look: [4360, 605, -560] },
  },
  {
    id: 'quarry', num: '08', tag: 'Промзона', title: 'Гранитный карьер',
    sub: 'Террасы 5 × 24 м · вода 222 м',
    x: -3150, z: -1250, y: 280,
    desc: 'Заброшенный карьер с пятью уступами, бирюзовым затопленным горизонтом, отвалами и подъездной грунтовой дорогой.',
    camA: { pos: [-2140, 470, -110], look: [-3150, 268, -1250] },
    camB: { pos: [-4020, 445, -420], look: [-3150, 268, -1250] },
  },
];

export const TIME_PRESETS = {
  morning: {
    label: 'Утро', time: '06:40', icon: 'sunrise',
    sunAzimuth: 82, sunElevation: 11,
    sunColor: '#ffd0a0', sunIntensity: 3.0,
    hemiSky: '#a9c4ff', hemiGround: '#5e5142', hemiIntensity: 0.9,
    zenith: '#2f5f9e', horizon: '#ffb98a', fogColor: '#e0ad91', fogDensity: 0.000072,
    cloudLit: '#ffd2b0', cloudShade: '#7e7f99', cloudCover: 0.62,
    exposure: 1.02, starOpacity: 0, windowGlow: 0.55,
    waterDeep: '#0c2632', waterShallow: '#2a6a69', waterSky: '#f0b894',
  },
  day: {
    label: 'День', time: '12:30', icon: 'sun',
    sunAzimuth: 168, sunElevation: 49,
    sunColor: '#fff4df', sunIntensity: 3.35,
    hemiSky: '#b8d5ff', hemiGround: '#6d6252', hemiIntensity: 1.05,
    zenith: '#1c5fb4', horizon: '#a8c9e8', fogColor: '#b8d2e8', fogDensity: 0.000058,
    cloudLit: '#ffffff', cloudShade: '#93a6c4', cloudCover: 0.50,
    exposure: 1.0, starOpacity: 0, windowGlow: 0,
    waterDeep: '#062a3b', waterShallow: '#2c7772', waterSky: '#a9cdeb',
  },
  sunset: {
    label: 'Закат', time: '19:35', icon: 'sunset',
    sunAzimuth: 258, sunElevation: 8,
    sunColor: '#ffab6b', sunIntensity: 3.1,
    hemiSky: '#8f9bd6', hemiGround: '#5b4538', hemiIntensity: 0.82,
    zenith: '#254b86', horizon: '#ff9a62', fogColor: '#e8a47e', fogDensity: 0.000080,
    cloudLit: '#ffbb86', cloudShade: '#6b5f83', cloudCover: 0.66,
    exposure: 1.07, starOpacity: 0.08, windowGlow: 0.8,
    waterDeep: '#0d2233', waterShallow: '#3a6468', waterSky: '#f6a273',
  },
  night: {
    label: 'Ночь', time: '23:10', icon: 'moon',
    sunAzimuth: 318, sunElevation: 26,
    sunColor: '#9fb8ee', sunIntensity: 0.62,
    hemiSky: '#41568a', hemiGround: '#10151c', hemiIntensity: 0.52,
    zenith: '#060d1d', horizon: '#1c2c4c', fogColor: '#18243c', fogDensity: 0.000090,
    cloudLit: '#55688f', cloudShade: '#101725', cloudCover: 0.46,
    exposure: 1.12, starOpacity: 1, windowGlow: 1.0,
    waterDeep: '#05101c', waterShallow: '#12303e', waterSky: '#263b60',
  },
};

// --- Дорожная сеть (координаты в километрах, x — восток, z — юг) ---
export const ROADS = {
  highway: {
    type: 'highway', width: 11, lift: 0.55, repeat: 26, closed: false,
    pts: [[-2.08, 6.12], [-1.92, 5.35], [-1.48, 4.45], [-1.05, 3.72], [-0.84, 3.1], [-0.52, 2.99], [-0.10, 2.99], [0.36, 2.985], [0.78, 2.98], [1.18, 3.02], [1.58, 3.1]],
    bridge: { x0: -0.085, x1: 0.175, y: 102.7, blend: 0.07 },
  },
  service: {
    type: 'asphalt', width: 9, lift: 0.5, repeat: 24, closed: false,
    pts: [[1.58, 3.1], [1.76, 2.93], [2.05, 2.78], [2.42, 2.68], [2.78, 2.62]],
  },
  circuit: {
    type: 'circuit', width: 15, lift: 0.42, repeat: 32, closed: true,
    pts: [[2.15, 2.54], [1.93, 3.0], [1.88, 3.52], [1.97, 4.08], [2.38, 4.5], [2.98, 4.6], [3.56, 4.4], [3.93, 3.9], [3.97, 3.3], [3.78, 2.78], [3.32, 2.47], [2.7, 2.4]],
  },
  offroad: {
    type: 'dirt', width: 8.5, lift: 0.46, repeat: 16, closed: true,
    pts: [[2.25, 3.7], [2.36, 4.1], [2.82, 4.25], [3.33, 4.08], [3.46, 3.68], [3.1, 3.54], [2.62, 3.55]],
  },
  mountain: {
    type: 'asphalt', width: 8.5, lift: 0.52, repeat: 22, closed: false,
    pts: [[2.82, 2.55], [2.68, 2.1], [2.42, 1.72], [2.18, 1.22], [1.74, 0.84], [1.36, 0.38], [1.12, -0.18], [0.72, -0.72], [0.46, -1.35], [0.05, -1.95], [-0.62, -2.42], [-1.16, -2.88], [-1.58, -3.18]],
  },
  rangeRoad: {
    type: 'dirt', width: 6.5, lift: 0.46, repeat: 14, closed: false,
    pts: [[1.72, 0.8], [1.42, 0.48], [1.28, 0.02], [1.18, -0.42], [1.05, -0.6]],
  },
  radarRoad: {
    type: 'gravel', width: 7, lift: 0.5, repeat: 15, closed: false,
    pts: [[2.18, 1.24], [2.74, 1.02], [3.2, 0.7], [3.56, 0.3], [3.82, 0.02], [4.16, 0.16], [4.52, -0.08], [4.3, -0.36], [4.35, -0.55]],
  },
  lakeRoad: {
    type: 'dirt', width: 6.5, lift: 0.46, repeat: 14, closed: false,
    pts: [[-0.86, 2.92], [-1.16, 2.52], [-1.48, 2.14], [-1.92, 1.8], [-2.3, 1.42]],
  },
  quarryRoad: {
    type: 'dirt', width: 7, lift: 0.46, repeat: 15, closed: false,
    pts: [[-0.9, 2.86], [-1.5, 2.5], [-2.08, 2.05], [-2.62, 1.34], [-2.92, 0.55], [-2.98, -0.15], [-3.06, -0.64]],
  },
  farmRoad1: {
    type: 'dirt', width: 6, lift: 0.44, repeat: 13, closed: false,
    pts: [[-1.48, 4.46], [-2.35, 4.25], [-3.25, 4.08], [-4.2, 3.92], [-5.2, 3.7]],
  },
  farmRoad2: {
    type: 'dirt', width: 6, lift: 0.44, repeat: 13, closed: false,
    pts: [[-1.94, 5.32], [-2.8, 5.42], [-3.75, 5.28], [-4.7, 5.05]],
  },
  southTrack: {
    type: 'dirt', width: 5.5, lift: 0.44, repeat: 12, closed: false,
    pts: [[1.0, 4.95], [0.72, 5.42], [0.1, 5.72], [-0.6, 5.78], [-1.2, 5.5]],
  },
  windRoad: {
    type: 'dirt', width: 5.5, lift: 0.44, repeat: 12, closed: false,
    pts: [[3.82, 0.08], [4.1, 0.55], [4.38, 1.05], [4.62, 1.48], [4.92, 1.92], [5.02, 2.35], [5.18, 2.85]],
  },
};

// --- Вспомогательные геометрические функции (координаты км) ---
export function distToPolyline(x, z, pts) {
  // x,z и pts в км; возвращает расстояние в км до ломаной
  let best = Infinity;
  for (let i = 0; i < pts.length - 1; i++) {
    const ax = pts[i][0], az = pts[i][1], bx = pts[i + 1][0], bz = pts[i + 1][1];
    const dx = bx - ax, dz = bz - az;
    const l2 = dx * dx + dz * dz || 1e-9;
    let t = ((x - ax) * dx + (z - az) * dz) / l2;
    t = Math.max(0, Math.min(1, t));
    const px = ax + dx * t, pz = az + dz * t;
    const d = Math.hypot(x - px, z - pz);
    if (d < best) best = d;
  }
  return best;
}

export const RIVER_MAIN = [
  [-0.92, 1.02], [-0.62, 1.34], [-0.34, 1.72], [-0.02, 2.08], [0.12, 2.5],
  [0.04, 2.98], [-0.2, 3.42], [-0.18, 3.9], [0.1, 4.38], [0.58, 4.78],
  [0.98, 5.2], [1.24, 5.65], [1.36, 6.15],
];
export const RIVER_INFLOW = [
  [-1.22, -2.5], [-1.5, -1.9], [-1.22, -1.25], [-1.42, -0.68], [-1.08, -0.14],
  [-1.35, 0.24], [-1.5, 0.54],
];
export const LAKE = { x: -1.68, z: 0.95, rx: 0.95, rz: 0.80 };
export const QUARRY = { x: -3.15, z: -1.25, r: 0.62 };
export const CIRCUIT_CENTER = { x: 2.91, z: 3.55 };
export const PADDOCK = { x: 2.92, z: 3.12, hx: 0.17, hz: 0.075, y: 134 };
export const RADAR = { x: 4.35, z: -0.55, y: 565 };
export const RANGE = { x: 1.05, z: -1.15 };
export const VILLAGE = { x: -0.84, z: 2.98 };
export const WIND_TURBINES = [
  [4.86, 1.28], [5.18, 1.72], [4.82, 2.12], [5.38, 2.45], [4.96, 2.88],
];
