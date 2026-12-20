export const MAP = {
  half: 2000,
  visualHalf: 2800,
  waterY: -5.4,
  grid: 190,
}

export const BASES = {
  ally: { x: 40, z: 490, h: 8 },
  enemy: { x: -40, z: -500, h: 8 },
  airAlly: { x: -160, z: 1320, h: 8 },
  airEnemy: { x: 160, z: -1330, h: 8 },
}

export const CAP_DEFS = [
  { id: 'A', letter: 'A', name: 'ФОРТ «БАСТИОН»', short: 'Форт', x: -760, z: 40, r: 108, h: 14 },
  { id: 'B', letter: 'B', name: 'УЗЕЛ «ПЕРЕКРЁСТОК»', short: 'Перекрёсток', x: 0, z: -60, r: 112, h: 9 },
  { id: 'C', letter: 'C', name: 'ЗАВОД «ВОСТОК»', short: 'Завод', x: 780, z: 60, r: 108, h: 14 },
]

export const SPAWNS = {
  allyGround: { x: 40, z: 480, yaw: 0 },
  enemyGround: { x: -40, z: -500, yaw: Math.PI },
  allyHeli: { x: -30, z: 880, alt: 62, yaw: 0 },
  enemyHeli: { x: 30, z: -920, alt: 66, yaw: Math.PI },
  allyPlane: { x: -160, z: 1020, alt: 225, yaw: 0 },
  enemyPlane: { x: 160, z: -1060, alt: 235, yaw: Math.PI },
}

// Vehicles — armour values in mm, penetration in mm. No hit points: damage is modular.
export const VEHICLES = {
  tank: {
    id: 'tank', kind: 'tank', variant: 't72',
    name: 'Т-72 «ВИТЯЗЬ»', short: 'Т-72', cls: 'ОСНОВНОЙ БОЕВОЙ ТАНК', role: 'ОБТ · 125-ММ ГЛАДКОСТВОЛЬНАЯ',
    desc: 'Машина прорыва с мощным 125-мм орудием и плотной компоновкой. Держит удар в лоб, но боится фланговых атак в борт и корму.',
    stats: { fire: 92, armor: 88, speed: 62, aa: 22 },
    weapons: ['125-мм 2А46М · БОПС', '7,62-мм ПКТ'],
    hpNote: 'Экипаж 4 · Боекомплект 22',
    crew: 4, armor: { front: 235, lower: 135, side: 78, rear: 45, turretFront: 310, turretSide: 95, top: 34 },
    shell: { pen: 360, damage: 110, speed: 1500, reload: 3.6, ammo: 22, blast: 7 },
    maxSpeed: 23, reverse: 10, accel: 9.5, hullTurn: 1.2, turretSpeed: 1.75,
    mass: 44, reward: 320,
  },
  spaa: {
    id: 'spaa', kind: 'spaa', variant: 'shkval',
    name: 'ЗСУ «ШКВАЛ»', short: '«Шквал»', cls: 'ЗЕНИТНЫЙ КОМПЛЕКС', role: 'ПВО · 30-ММ СКОРОСТРЕЛЬНАЯ + ЗУР',
    desc: 'Подвижная зенитная установка. Шквал трассеров и управляемая ракета превращают небо в смертельную ловушку для вертолётов и штурмовиков.',
    stats: { fire: 70, armor: 32, speed: 66, aa: 97 },
    weapons: ['2×30-мм 2А38', 'ЗУР «Стрела» × 6'],
    hpNote: 'Экипаж 4 · Лёгкая броня',
    crew: 4, armor: { front: 42, lower: 28, side: 26, rear: 20, turretFront: 36, turretSide: 22, top: 16 },
    shell: { pen: 34, damage: 16, speed: 950, reload: 0.075, ammo: 900, blast: 1.5 },
    missile: { pen: 420, damage: 100, speed: 240, reload: 4.2, ammo: 6, blast: 12 },
    maxSpeed: 25, reverse: 11, accel: 10, hullTurn: 1.35, turretSpeed: 3.3,
    mass: 24, reward: 260,
  },
  heli: {
    id: 'heli', kind: 'heli', variant: 'mi24',
    name: 'Ми-24 «КОКОДИЛ»', short: 'Ми-24', cls: 'УДАРНЫЙ ВЕРТОЛЁТ', role: 'ШТУРМОВИК · 30-ММ + НАР С-8',
    desc: 'Летающая БМП: бронированная кабина, подвижная пушка и блоки неуправляемых ракет. Идеален для охоты на бронетехнику с малых высот.',
    stats: { fire: 84, armor: 44, speed: 68, aa: 55 },
    weapons: ['30-мм 2А42', 'НАР С-8 · 20'],
    hpNote: 'Экипаж 2 · Бронекабина',
    crew: 2, maxSpeed: 54, boost: 76, accel: 3.2, climb: 17,
    shell: { pen: 36, damage: 17, speed: 900, reload: 0.095, ammo: 600, blast: 1.5 },
    rocket: { pen: 360, damage: 95, speed: 260, reload: 1.5, ammo: 20, blast: 11, salvo: 2 },
    reward: 420,
  },
  plane: {
    id: 'plane', kind: 'plane', variant: 'su25',
    name: 'Су-25 «ГРАЧ»', short: 'Су-25', cls: 'ШТУРМОВИК', role: 'УДАРНАЯ АВИАЦИЯ · 30-ММ + РС',
    desc: 'Бронированный штурмовик с высокой живучестью. Пикируй на колонны, выбивай зенитки и уходи на форсаже от перехватчиков.',
    stats: { fire: 86, armor: 58, speed: 82, aa: 60 },
    weapons: ['30-мм ГШ-30-2', 'РС-25 · 16'],
    hpNote: 'Экипаж 1 · Титановая ванна',
    crew: 1, minSpeed: 64, maxSpeed: 164, boost: 26, turn: 1.15,
    shell: { pen: 38, damage: 21, speed: 1000, reload: 0.08, ammo: 600, blast: 1.5 },
    rocket: { pen: 380, damage: 110, speed: 300, reload: 1.8, ammo: 16, blast: 12, salvo: 2 },
    reward: 480,
  },
}

export const ENEMY = {
  tank: { name: 'M1A2 «АБРАМС»', short: 'M1A2', variant: 'abrams', crew: 4, armor: { front: 265, lower: 155, side: 68, rear: 38, turretFront: 330, turretSide: 88, top: 38 }, shell: { pen: 335, damage: 95, speed: 1350, reload: 4.2, ammo: 99, blast: 7 }, maxSpeed: 21, reverse: 9, accel: 9, hullTurn: 1.15, turretSpeed: 1.5, reward: 300, ticket: 7, mass: 62 },
  spaa: { name: 'ЗСУ «ГЕПАРД»', short: '«Гепард»', variant: 'gepard', crew: 3, armor: { front: 38, lower: 25, side: 22, rear: 18, turretFront: 30, turretSide: 18, top: 14 }, shell: { pen: 30, damage: 14, speed: 900, reload: 0.11, ammo: 999, blast: 1.2 }, maxSpeed: 23, reverse: 10, accel: 9, hullTurn: 1.2, turretSpeed: 2.8, reward: 250, ticket: 6, mass: 46 },
  heli: { name: 'AH-64 «АПАЧ»', short: 'AH-64', variant: 'apache', crew: 2, maxSpeed: 48, boost: 66, accel: 3, climb: 15, shell: { pen: 32, damage: 12, speed: 850, reload: 0.12, ammo: 999, blast: 1 }, rocket: { pen: 340, damage: 70, speed: 240, reload: 5.5, ammo: 999, blast: 10, salvo: 2 }, reward: 400, ticket: 8 },
  plane: { name: 'F-16C «ФАЛКОН»', short: 'F-16C', variant: 'falcon', crew: 1, minSpeed: 72, maxSpeed: 178, boost: 30, turn: 1.25, shell: { pen: 32, damage: 14, speed: 980, reload: 0.085, ammo: 999, blast: 1 }, rocket: { pen: 330, damage: 75, speed: 280, reload: 6, ammo: 999, blast: 10, salvo: 2 }, reward: 450, ticket: 9 },
}

export const ALLY_NAMES = {
  tank: ['Т-72', 'Т-80', 'Т-90'], spaa: ['«Шквал»', '«Тунгуска»'], heli: ['Ми-24', 'Ка-52'], plane: ['Су-25', 'Су-34'],
}
export const ENEMY_NAMES = {
  tank: ['M1A2', 'Leopard 2', '«Челленджер»'], spaa: ['«Гепард»', '«Роланд»'], heli: ['AH-64', '«Тигр»'], plane: ['F-16C', 'A-10C'],
}

export const CREW_ROLES = {
  tank: ['Механик-водитель', 'Наводчик', 'Командир', 'Заряжающий'],
  spaa: ['Механик-водитель', 'Наводчик', 'Командир', 'Оператор РЛС'],
  heli: ['Командир экипажа', 'Оператор вооружения'],
  plane: ['Пилот'],
}

export const MODULE_INFO = {
  engine: { label: 'Двигатель', short: 'ДВС' },
  transmission: { label: 'Трансмиссия', short: 'ТРН' },
  trackL: { label: 'Левая гусеница', short: 'ГУС. Л' },
  trackR: { label: 'Правая гусеница', short: 'ГУС. П' },
  gun: { label: 'Орудие', short: 'ОРУДИЕ' },
  breech: { label: 'Затвор / казённик', short: 'ЗАТВОР' },
  turretDrive: { label: 'Привод башни', short: 'БАШНЯ' },
  ammo: { label: 'Боекомплект', short: 'БК' },
  fuel: { label: 'Топливные баки', short: 'ТОПЛИВО' },
  optics: { label: 'Оптика', short: 'ОПТИКА' },
  radar: { label: 'РЛС', short: 'РЛС' },
  pilot: { label: 'Пилот', short: 'ПИЛОТ' },
  rotor: { label: 'Несущий винт', short: 'ВИНТ' },
  tailRotor: { label: 'Рулевой винт', short: 'РВ' },
  tail: { label: 'Хвостовая балка', short: 'ХВОСТ' },
  wingL: { label: 'Левое крыло', short: 'КРЫЛО Л' },
  wingR: { label: 'Правое крыло', short: 'КРЫЛО П' },
  wing: { label: 'Крыло', short: 'КРЫЛО' },
  airframe: { label: 'Планер', short: 'ПЛАНЕР' },
  weapons: { label: 'Вооружение', short: 'ВООРУЖ.' },
}
