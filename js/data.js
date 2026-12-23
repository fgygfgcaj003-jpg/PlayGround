// ============================================================
// Игровые данные: оружие, позывные, звания, утилиты
// ============================================================
export const WEAPONS = {
  ak: {
    id: 'ak', name: 'АК-74М', cls: 'ШТУРМОВАЯ ВИНТОВКА', cal: '5.45×39', mag: 30, reserve: 150,
    rpm: 620, dmg: 38, spreadHip: 1.5, spreadAds: 0.24, spreadMove: 1.25, recoilP: 0.0105, recoilY: 0.0048,
    reload: 2.35, auto: true, range: 170, adsFov: 56, kick: 0.58,
  },
  pm: {
    id: 'pm', name: 'ПМ', cls: 'ПИСТОЛЕТ', cal: '9×18', mag: 8, reserve: 40,
    rpm: 330, dmg: 31, spreadHip: 1.35, spreadAds: 0.4, spreadMove: 0.9, recoilP: 0.019, recoilY: 0.007,
    reload: 1.55, auto: false, range: 90, adsFov: 64, kick: 0.8,
  },
  rpg: {
    id: 'rpg', name: 'РПГ-7В', cls: 'РЕАКТИВНЫЙ ГРАНАТОМЁТ', cal: '85 мм', mag: 1, reserve: 3,
    rpm: 18, dmg: 250, spreadHip: 0.55, spreadAds: 0.12, spreadMove: 1.4, recoilP: 0.052, recoilY: 0.01,
    reload: 3.3, auto: false, range: 240, adsFov: 52, kick: 1.5,
  },
};

// Фракции: «Долг» (Россия) против украинских военных (ВСУ)
export const FACTIONS = {
  alpha: { id: 'alpha', name: 'ДОЛГ', full: 'ФРАКЦИЯ «ДОЛГ»', country: 'РОССИЯ', radio: 'СОКОЛ', info: 'АК-74М (прицел / ПБС) · РПГ-7В', color: '#62b8ff' },
  bravo: { id: 'bravo', name: 'ВСУ', full: 'ВООРУЖЁННЫЕ СИЛЫ УКРАИНЫ', country: 'УКРАИНА', radio: 'БЕРКУТ', info: 'БТР-80 · Ми-24В (пилот + оператор) · пехота', color: '#ff5a4e' },
};

export const VEHICLE_LINES = {
  heliSpot: ['В небе Ми-24! Укрытие!', 'Вертолёт противника, занять укрытия!', 'Ми-24 заходит на цель!'],
  heliDown: ['Ми-24 сбит! Отличная работа!', 'Вертолёт падает! Так его!', 'Минус Ми-24, мужики!'],
  btrSpot: ['БТР на дороге! Нужен РПГ!', 'Броня у моста, гранатомёт вперёд!', 'Вижу БТР, работает крупнокалиберный!'],
  btrDown: ['БТР горит! Есть попадание!', 'Броня уничтожена!', 'БТР в клочья!'],
  crewKill: ['Пилот Ми-24 ликвидирован!', 'Оператор Ми-24 готов!', 'Экипаж вертолёта выведен из строя!'],
};

export const ALPHA_NAMES = ['СОКОЛ', 'ВОЛК', 'КЕДР', 'БАРС', 'ФИЛИН', 'ГРОМ', 'ТАЙФУН', 'ОРИОН', 'ШТИЛЬ', 'ВЕКТОР', 'КОБРА', 'БУРАН', 'АРГУС', 'ЗАРЯ'];
export const BRAVO_NAMES = ['РЫСЬ', 'ВОРОН', 'СКАТ', 'КЛЫК', 'ЗУБР', 'МОЛОТ', 'ПРИЗРАК', 'ТЕНЬ', 'ФАКЕЛ', 'ИРБИС', 'БЕРКУТ', 'ТУМАН', 'ПЕПЕЛ', 'РУБЕЖ', 'ЦИКЛОН'];

export const RANKS = ['РЯДОВОЙ', 'ЕФРЕЙТОР', 'МЛ. СЕРЖАНТ', 'СЕРЖАНТ', 'СТ. СЕРЖАНТ', 'СТАРШИНА', 'ПРАПОРЩИК', 'СТ. ПРАПОРЩИК', 'ЛЕЙТЕНАНТ', 'СТ. ЛЕЙТЕНАНТ', 'КАПИТАН', 'МАЙОР', 'ПОДПОЛКОВНИК', 'ПОЛКОВНИК', 'ГЕНЕРАЛ-МАЙОР'];

export function rankInfo(xp) {
  let idx = 0;
  while (idx < RANKS.length - 1 && xp >= (idx + 1) * (idx + 1) * 320) idx++;
  const cur = idx * idx * 320, next = idx >= RANKS.length - 1 ? null : (idx + 1) * (idx + 1) * 320;
  return { idx, name: RANKS[idx], cur, next, pct: next ? Math.min(1, (xp - cur) / (next - cur)) : 1 };
}

export const PROFILE_KEY = 'pripyat_bodycam_profile_v1';
export function loadProfile() {
  try {
    const p = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null');
    if (p && typeof p === 'object') return { xp: 0, kills: 0, deaths: 0, matches: 0, wins: 0, headshots: 0, bestKills: 0, captures: 0, ...p };
  } catch {}
  return { xp: 0, kills: 0, deaths: 0, matches: 0, wins: 0, headshots: 0, bestKills: 0, captures: 0 };
}
export function saveProfile(p) { try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch {} }

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export const rand = (a = 1, b = 0) => b + Math.random() * (a - b);
export const choose = arr => arr[Math.floor(Math.random() * arr.length)];
export function wrapDeg(d) { d = ((d + 180) % 360 + 360) % 360 - 180; return d; }
export function fmtTime(sec) { sec = Math.max(0, Math.ceil(sec)); const m = Math.floor(sec / 60), s = sec % 60; return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; }
export function fmtClock(sec) { sec = Math.max(0, Math.floor(sec)); const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return [h, m, s].map(v => String(v).padStart(2, '0')).join(':'); }

export const PLAYER_LINES = {
  hit: ['Ах, чёрт!', 'Аргх!', 'Меня зацепило!', 'Сука, больно!', 'Ай, блядь!'],
  heavy: ['А-а-а! Горит!', 'А-а-а, чёрт, больно!', 'А-а-а! Меня ранило!', 'У-ух, как больно!'],
  head: ['А-а-а! В голову!', 'Ах, голову пробило!'],
  arm: ['Руку задело!', 'Ах, рука! Ничего не чувствую!'],
  leg: ['Ногу! Я не могу встать!', 'А-а-а, нога! Не встать!', 'Ногу прострелили, тварь!'],
  bleed: ['Кровь! Нужен жгут!', 'Я истекаю кровью!', 'Срочно перевязка!', 'Кровь не остановить!'],
  downed: ['Не могу встать... ноги не держат!', 'Я лежу... не встать, сука!', 'Ноги... попробуй встань...'],
  morphine: ['Морфин... полегчало...', 'Ввожу морфин...', 'Уже легче...'],
  bandage: ['Перевязываю...', 'Бинт, быстрее...', 'Так, жгут...'],
  reload: ['Перезарядка!', 'Прикрой, я перезаряжаюсь!', 'Магазин пуст!'],
  kill: ['Есть!', 'Готов!', 'Минус один!', 'Убрал его!'],
  hurtRun: ['Прикройте меня!', 'Я ранен, нужна помощь!', 'Срочно подкрепление!'],
  order: ['Держим площадь!', 'Вперёд, не отставать!', 'Прикрывайте фланги!', 'Точка наша!', 'Огонь по противнику!'],
  rpg: ['РПГ готов! Броня, уйди с линии!', 'Гранатомёт заряжен!', 'Сейчас я их вскрою!'],
  rocket: ['РПГ! Сзади не стой!', 'Выстрел!', 'Подальше от сопла!'],
};

export const RADIO_LINES = {
  spot: ['Вижу противника, север!', 'Контакт, площадь!', 'Красные на подходе!', 'Движение у ДК!', 'Вижу стрелка, автопарк!'],
  down: ['Я ранен, нужна помощь!', 'Меня зацепило, прикройте!', 'Сокол ранен, не могу двигаться!'],
  capture: ['Точка под контролем!', 'Закрепились, держим!', 'Точка наша, окапываемся!'],
  lost: ['Мы потеряли точку!', 'Красные забрали точку!', 'Точку сдали, контратакуем!'],
  nade: ['Граната! Ложись!', 'Граната, назад!'],
  push: ['Идём на точку!', 'Прикрой, я пошёл!'],
};
