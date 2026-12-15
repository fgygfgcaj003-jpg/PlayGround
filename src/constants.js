export const ROWS = 40
export const COLS = 40
export const CELL = 5
export const LANE_WIDTH = 1.05
export const LANE_BASE = 0.52
export const MAX_LANES_PER_DIR = 2
export const GROUND_Y = 0.02
export const ROAD_Y = 0.14
export const BUDGET_PERIOD = 8
export const JAM_LIMIT = 300
export const MAX_CARS_SAVE_VERSION = 3

export const DIRS = [
  { dx: 0, dz: -1, name: 'N' },
  { dx: 1, dz: 0, name: 'E' },
  { dx: 0, dz: 1, name: 'S' },
  { dx: -1, dz: 0, name: 'W' },
]
export const OPPOSITE = [2, 3, 0, 1]

export const MODES = {
  challenge: {
    id: 'challenge',
    title: 'Испытание',
    short: '5 минут до развязки',
    description: 'Если транспорт встанет на 5 минут — город проигран. Следите за потоком и расширяйте улицы.',
    money: 150000,
    endless: false,
    accent: '#ff9d4d',
  },
  sandbox: {
    id: 'sandbox',
    title: 'Свободный режим',
    short: 'Без ограничений',
    description: 'Никаких поражений и таймеров. Стройте город мечты и экспериментируйте с трафиком.',
    money: 2000000,
    endless: true,
    accent: '#4fd6a4',
  },
}

export const ROAD_COST = { 2: 40, 3: 90, 4: 160 }
export const ROAD_UPGRADE_COST = { 2: 40, 3: 90, 4: 160 }
export const BRIDGE_COST = { 2: 240, 3: 360, 4: 520 }
export const ROUNDABOUT_COST = 900
export const SIGN_COST = 150
export const BUS_STOP_COST = 400
export const BUS_COST = 2500
export const LANE_NAMES = { 2: '2 полосы', 3: '3 полосы', 4: '4 полосы' }

export const BUILDINGS = {
  cottage: {
    id: 'cottage', name: 'Деревянный домик', short: 'Домик', category: 'home', tier: 1,
    w: 1, h: 1, cost: 900, income: 8, pop: 3, cars: 1, unlockPop: 0,
    color: '#c98d55', desc: 'Уютный сруб с чердаком и парковкой. Первый шаг к большому городу.',
  },
  house2: {
    id: 'house2', name: 'Двухэтажный дом', short: '2 этажа', category: 'home', tier: 2,
    w: 1, h: 1, cost: 2800, income: 18, pop: 7, cars: 1, unlockPop: 10,
    color: '#d98a62', desc: 'Кирпичный особняк с балконом. Больше жильцов — больше поездок.',
  },
  house3: {
    id: 'house3', name: 'Трёхэтажный дом', short: '3 этажа', category: 'home', tier: 3,
    w: 1, h: 1, cost: 6000, income: 32, pop: 12, cars: 1, unlockPop: 28,
    color: '#c56b4e', desc: 'Городской доходный дом с выразительным фасадом и плоской крышей.',
  },
  khrushchevka: {
    id: 'khrushchevka', name: 'Хрущёвка', short: 'Хрущёвка', category: 'home', tier: 4,
    w: 2, h: 2, cost: 16000, income: 90, pop: 35, cars: 4, unlockPop: 65,
    color: '#b9c1c6', desc: 'Пятиэтажная панелька. Недорогое массовое жильё, но много машин.',
  },
  stalinka: {
    id: 'stalinka', name: 'Сталинка', short: 'Сталинка', category: 'home', tier: 5,
    w: 2, h: 2, cost: 38000, income: 160, pop: 60, cars: 6, unlockPop: 140,
    color: '#d6b36a', desc: 'Монументальный дом со шпилем, колоннами и лепниной.',
  },
  megapolis: {
    id: 'megapolis', name: 'Мегаполис', short: 'Мегаполис', category: 'home', tier: 6,
    w: 3, h: 3, cost: 95000, income: 380, pop: 140, cars: 10, unlockPop: 280,
    color: '#6aa8d8', desc: 'Стеклянная башня бизнес-класса. Символ настоящего мегаполиса.',
  },
  shop: {
    id: 'shop', name: 'Магазин', short: 'Магазин', category: 'service', tier: 0,
    w: 1, h: 1, cost: 4500, income: 70, pop: 0, cars: 0, unlockPop: 0, jobs: 4,
    color: '#e46a4f', desc: 'Продуктовый магазин с парковкой. Машины жителей ездят сюда за покупками.',
  },
  factory: {
    id: 'factory', name: 'Завод', short: 'Завод', category: 'economy', tier: 0,
    w: 2, h: 2, cost: 12000, income: 320, pop: 0, cars: 0, unlockPop: 0, jobs: 24,
    color: '#9a5c49', desc: 'Крупный работодатель и источник дохода. Сюда едут машины сотрудников.',
  },
  farm: {
    id: 'farm', name: 'Ферма', short: 'Ферма', category: 'economy', tier: 0,
    w: 2, h: 2, cost: 8000, income: 210, pop: 0, cars: 0, unlockPop: 0, jobs: 10,
    color: '#d9a441', desc: 'Амбар, силосная башня и поля. Стабильная прибыль для растущего города.',
  },
}

export const BUILDING_ORDER = ['cottage', 'house2', 'house3', 'khrushchevka', 'stalinka', 'megapolis', 'shop', 'factory', 'farm']
export const SIGN_SPEEDS = [30, 50, 70]

// Visual speed in m/s. 1 world unit = 1 metre.
export const SIGN_LIMITS = { 30: 7.2, 50: 11.5, 70: 16.0 }
export const CAR_BASE_SPEED = 11.5
export const BUS_BASE_SPEED = 8.6

export const CAR_COLORS = [
  0xe9edf0, 0xf2f4f5, 0xb9c1c8, 0x8a949d, 0x3b4652, 0x1c232b, 0x25456b,
  0x9d2c2c, 0xb33939, 0x7c1f2d, 0x2f6f68, 0x3b7d54, 0xd9a928, 0xd7dde1,
  0x5a4c8a, 0xc96b2e,
]

export function formatMoney(n) {
  const v = Math.round(n)
  return new Intl.NumberFormat('ru-RU').format(v) + ' ₽'
}
export function formatNumber(n) {
  return new Intl.NumberFormat('ru-RU').format(Math.round(n))
}
export function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec))
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}
