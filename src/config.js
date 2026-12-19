export const VEHICLES = {
  tank: {
    name: 'ОБТ «БУЛАТ»', short: 'ТАНК', hp: 900, speed: 16, reverse: 7.5, turn: 0.95,
    radius: 4.2, ammo: 26, ammoUnit: 'снаряды', reload: 6.4, shellSpeed: 700,
    shellDamage: 420, gunRate: 11, gunDamage: 7, rockets: 0, bombs: 0, zoomFov: 17,
    hint: 'ЛКМ — 125-мм орудие · ПКМ — оптика · F — пулемёт · W/S — ход · A/D — поворот',
  },
  spaa: {
    name: 'ЗСУ «ШИЛКА»', short: 'ЗСУ', hp: 700, speed: 17, reverse: 7, turn: 1.1,
    radius: 3.9, ammo: 1400, ammoUnit: 'выстрелы', reload: 0, shellSpeed: 980,
    shellDamage: 11, gunRate: 17, gunDamage: 11, rockets: 0, bombs: 0, zoomFov: 26,
    hint: 'ЛКМ — очередь 2×23-мм · ПКМ — зенитный прицел · Ведение по воздушным целям',
  },
  heli: {
    name: 'Ми-24 «КОКОН»', short: 'ВЕРТОЛЁТ', hp: 320, speed: 52, reverse: 20, turn: 1.5,
    radius: 5.5, ammo: 1200, ammoUnit: 'патроны', reload: 0, shellSpeed: 850,
    shellDamage: 9, gunRate: 9, gunDamage: 9, rockets: 16, bombs: 0, zoomFov: 32,
    hint: 'ЛКМ — пушка · R — НАР · ПРОБЕЛ/SHIFT — высота · МЫШЬ — курс',
  },
  jet: {
    name: 'МиГ-29 «ФУЛКРУМ»', short: 'САМОЛЁТ', hp: 300, speed: 185, reverse: 0, turn: 2.2,
    radius: 5.2, ammo: 1600, ammoUnit: 'патроны', reload: 0, shellSpeed: 950,
    shellDamage: 8, gunRate: 15, gunDamage: 8, rockets: 8, bombs: 4, zoomFov: 34,
    hint: 'ЛКМ — 30-мм пушка · R — ракеты · B — бомбы · SHIFT — форсаж · W/S — тяга',
  },
};

export const NAMES = {
  ally: {
    tank: 'Т-64 «КЛИН»', spaa: 'ЗСУ «ШИЛКА»', heli: 'Ми-24 «КОКОН»', jet: 'МиГ-29 «ФУЛКРУМ»', aa: 'ЗУ-23 «ГРОМ»',
  },
  enemy: {
    tank: 'Т-72 «ВЕПРЬ»', spaa: 'ЗСУ «ГЕПАРД»', heli: 'Ми-8 «ОСА»', jet: 'МиГ-21 «СТРИЖ»', aa: 'ЗУ-23 «ГРОМ»',
  },
};

export const AI_COUNTS = {
  ally: { tank: 3, jet: 1, aa: 1 },
  enemy: { tank: 5, jet: 2, heli: 1, aa: 3 },
};

export const TICKET_START = 600;
export const KILL_TICKETS = 25;
export const CAP_DRAIN = 1.15;
