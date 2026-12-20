import * as THREE from 'three';
import { clamp, fbm, lerp, smoothstep } from './math.js';

export const ROUTE_LENGTH_KM = 2094;
export const ROUTE_LENGTH = ROUTE_LENGTH_KM * 1000;
// A short headshunt before Murmansk so the whole train can stand on the line.
export const ROUTE_START_OFFSET = 260;

/**
 * The real October Railway line, expressed as a chain of geographic anchors.
 * The 3D corridor is a carefully smoothed, metre-scale reconstruction of the
 * route; distances and station order follow the real Murmansk–Moscow mainline.
 */
const GEO_ANCHORS = [
  [68.970, 33.080], // Мурманск
  [68.878, 33.018], // Кола
  [68.560, 33.220],
  [68.150, 33.283], // Оленегорск
  [67.930, 33.060],
  [67.780, 32.860], // Имандра
  [67.567, 33.406], // Апатиты
  [67.400, 32.850],
  [67.156, 32.412], // Кандалакша
  [66.800, 32.400],
  [66.500, 32.950],
  [66.076, 33.038], // Лоухи
  [65.700, 33.800],
  [65.200, 34.200],
  [64.955, 34.577], // Кемь
  [64.700, 34.700],
  [64.530, 34.766], // Беломорск
  [64.200, 34.450],
  [63.743, 34.322], // Сегежа
  [63.300, 34.380],
  [62.917, 34.457], // Медвежьегорск
  [62.300, 34.650],
  [61.786, 34.346], // Петрозаводск
  [61.300, 34.000],
  [60.730, 33.553], // Лодейное Поле
  [60.300, 33.050],
  [59.921, 32.339], // Волховстрой
  [59.750, 31.700],
  [59.500, 31.300],
  [59.929, 30.362], // Санкт-Петербург
  [59.500, 31.400],
  [59.100, 31.850],
  [58.500, 32.500],
  [57.879, 34.049], // Бологое
  [57.300, 34.700],
  [56.858, 35.911], // Тверь
  [56.400, 36.600],
  [56.000, 37.150],
  [55.756, 37.620] // Москва
];

export const STATIONS = [
  {
    name: 'Мурманск', short: 'Мурманск', km: 0, lat: 68.970, lon: 33.080, type: 'terminal',
    region: 'Кольский Север', platformSide: 1, city: true,
    subtitle: 'Полярный рассвет · отправление',
    description: 'Начало маршрута. Портовый город за Кольским заливом, сопки и первый километр Северного хода.'
  },
  { name: 'Кола', short: 'Кола', km: 12, lat: 68.878, lon: 33.018, type: 'stop', region: 'Кольский Север', platformSide: 1, city: true },
  { name: 'Оленегорск', short: 'Оленегорск', km: 115, lat: 68.150, lon: 33.283, type: 'major', region: 'Кольский Север', platformSide: 1, city: true, subtitle: 'Горняцкий край' },
  { name: 'Имандра', short: 'Имандра', km: 180, lat: 67.780, lon: 32.860, type: 'stop', region: 'Хибины', platformSide: -1, subtitle: 'Берег Имандры' },
  { name: 'Апатиты', short: 'Апатиты', km: 210, lat: 67.567, lon: 33.406, type: 'major', region: 'Хибины', platformSide: 1, city: true, subtitle: 'У подножия Хибин' },
  { name: 'Полярные Зори', short: 'Полярные Зори', km: 255, lat: 67.366, lon: 32.498, type: 'stop', region: 'Хибины', platformSide: 1, city: true },
  { name: 'Кандалакша', short: 'Кандалакша', km: 273, lat: 67.156, lon: 32.412, type: 'major', region: 'Белое море', platformSide: 1, city: true, subtitle: 'Белое море · Кандалакшский залив' },
  { name: 'Лоухи', short: 'Лоухи', km: 443, lat: 66.076, lon: 33.038, type: 'stop', region: 'Карелия', platformSide: -1, city: true },
  { name: 'Кемь', short: 'Кемь', km: 573, lat: 64.955, lon: 34.577, type: 'major', region: 'Белое море', platformSide: 1, city: true, subtitle: 'Поморский город на Кеми' },
  { name: 'Беломорск', short: 'Беломорск', km: 610, lat: 64.530, lon: 34.766, type: 'stop', region: 'Белое море', platformSide: 1, city: true },
  { name: 'Сегежа', short: 'Сегежа', km: 720, lat: 63.743, lon: 34.322, type: 'major', region: 'Карелия', platformSide: -1, city: true, subtitle: 'Лесной край' },
  { name: 'Медвежьегорск', short: 'Медвежьегорск', km: 810, lat: 62.917, lon: 34.457, type: 'stop', region: 'Карелия', platformSide: 1, city: true },
  { name: 'Петрозаводск', short: 'Петрозаводск', km: 1030, lat: 61.786, lon: 34.346, type: 'major', region: 'Онего', platformSide: -1, city: true, subtitle: 'Онежское озеро' },
  { name: 'Лодейное Поле', short: 'Лодейное Поле', km: 1180, lat: 60.730, lon: 33.553, type: 'stop', region: 'Приладожье', platformSide: 1, city: true },
  { name: 'Волховстрой', short: 'Волховстрой', km: 1300, lat: 59.921, lon: 32.339, type: 'major', region: 'Приладожье', platformSide: 1, city: true, subtitle: 'Волхов и Ладога' },
  { name: 'Санкт-Петербург', short: 'Санкт-Петербург', km: 1444, lat: 59.929, lon: 30.362, type: 'major', region: 'Нева', platformSide: 1, city: true, subtitle: 'Северная столица' },
  { name: 'Бологое', short: 'Бологое', km: 1750, lat: 57.879, lon: 34.049, type: 'stop', region: 'Валдай', platformSide: 1, city: true },
  { name: 'Тверь', short: 'Тверь', km: 1900, lat: 56.858, lon: 35.911, type: 'major', region: 'Верхняя Волга', platformSide: 1, city: true, subtitle: 'Волга и Тверца' },
  { name: 'Москва', short: 'Москва', km: 2094, lat: 55.756, lon: 37.620, type: 'terminal', region: 'Москва', platformSide: 1, city: true, subtitle: 'Ленинградский вокзал' }
];

export const VILLAGES = [
  { name: 'Мурмаши', km: 24, d: 120, size: 12, kind: 'town' },
  { name: 'Кильдинстрой', km: 48, d: -140, size: 8, kind: 'village' },
  { name: 'Магнетиты', km: 88, d: 180, size: 7, kind: 'village' },
  { name: 'Лапландия', km: 142, d: -160, size: 8, kind: 'village' },
  { name: 'Куна', km: 165, d: 150, size: 5, kind: 'halt' },
  { name: 'Нивский', km: 286, d: 210, size: 12, kind: 'town' },
  { name: 'Княжая', km: 325, d: -130, size: 7, kind: 'village' },
  { name: 'Полярный Круг', km: 386, d: 150, size: 8, kind: 'halt' },
  { name: 'Ковда', km: 430, d: -220, size: 9, kind: 'village' },
  { name: 'Кереть', km: 500, d: 170, size: 7, kind: 'village' },
  { name: 'Чупа', km: 525, d: 160, size: 11, kind: 'town' },
  { name: 'Поньгома', km: 615, d: -160, size: 8, kind: 'village' },
  { name: 'Кузема', km: 665, d: 190, size: 6, kind: 'village' },
  { name: 'Энгозеро', km: 700, d: -230, size: 7, kind: 'village' },
  { name: 'Надвоицы', km: 760, d: 220, size: 16, kind: 'town' },
  { name: 'Пиндуши', km: 870, d: 200, size: 11, kind: 'town' },
  { name: 'Повенец', km: 905, d: -210, size: 13, kind: 'town' },
  { name: 'Кондопога', km: 995, d: 180, size: 18, kind: 'town' },
  { name: 'Свирьстрой', km: 1130, d: -170, size: 8, kind: 'village' },
  { name: 'Подпорожье', km: 1170, d: 190, size: 15, kind: 'town' },
  { name: 'Кириши', km: 1260, d: 210, size: 14, kind: 'town' },
  { name: 'Тосно', km: 1370, d: -190, size: 17, kind: 'town' },
  { name: 'Любань', km: 1485, d: 160, size: 10, kind: 'town' },
  { name: 'Чудово', km: 1540, d: 140, size: 14, kind: 'town' },
  { name: 'Малая Вишера', km: 1610, d: -180, size: 12, kind: 'town' },
  { name: 'Окуловка', km: 1670, d: 170, size: 9, kind: 'town' },
  { name: 'Угловка', km: 1725, d: -160, size: 8, kind: 'village' },
  { name: 'Вышний Волочёк', km: 1800, d: 180, size: 16, kind: 'town' },
  { name: 'Клин', km: 1970, d: 190, size: 18, kind: 'town' },
  { name: 'Химки', km: 2030, d: -170, size: 22, kind: 'city' }
];

export const BRIDGES = [
  { km: 8.5, name: 'Кольский мост', river: 'Кола', length: 120, width: 55, type: 'plate', water: 9 },
  { km: 287, name: 'Нивский мост', river: 'Нива', length: 150, width: 48, type: 'plate', water: 7 },
  { km: 420, name: 'Ковдский мост', river: 'Ковда', length: 110, width: 42, type: 'truss', water: 6 },
  { km: 570, name: 'Кемский мост', river: 'Кемь', length: 190, width: 75, type: 'truss', water: 8 },
  { km: 718, name: 'Сегежский мост', river: 'Сегежа', length: 105, width: 38, type: 'plate', water: 6 },
  { km: 1008, name: 'Шуйский мост', river: 'Шуя', length: 90, width: 35, type: 'plate', water: 5 },
  { km: 1280, name: 'Свирский мост', river: 'Свирь', length: 240, width: 110, type: 'truss', water: 10 },
  { km: 1338, name: 'Волховский мост', river: 'Волхов', length: 220, width: 100, type: 'arch', water: 9 },
  { km: 1582, name: 'Мстинский мост', river: 'Мста', length: 150, width: 60, type: 'plate', water: 7 },
  { km: 1850, name: 'Тверца', river: 'Тверца', length: 120, width: 50, type: 'plate', water: 6 }
];

export const LAKES = [
  { name: 'Имандра', km: 190, d: -2400, rx: 1600, rz: 1150, depth: 24 },
  { name: 'Умбозеро', km: 250, d: 3000, rx: 1800, rz: 2200, depth: 32 },
  { name: 'Ковдозеро', km: 435, d: -2300, rx: 1200, rz: 1000, depth: 18 },
  { name: 'Кереть', km: 505, d: 1400, rx: 850, rz: 650, depth: 14 },
  { name: 'Энгозеро', km: 700, d: -2100, rx: 900, rz: 700, depth: 14 },
  { name: 'Выгозеро', km: 755, d: 2600, rx: 1500, rz: 1050, depth: 20 },
  { name: 'Сегозеро', km: 850, d: -3000, rx: 1500, rz: 1100, depth: 24 },
  { name: 'Онежское озеро', km: 1015, d: 3200, rx: 2600, rz: 2100, depth: 38 },
  { name: 'Ладожское озеро', km: 1360, d: 3500, rx: 2600, rz: 2600, depth: 44 },
  { name: 'Сямозеро', km: 1080, d: -2000, rx: 1000, rz: 700, depth: 16 },
  { name: 'Валдайское', km: 1690, d: -2200, rx: 800, rz: 600, depth: 13 },
  { name: 'Селигер', km: 1760, d: 2900, rx: 1000, rz: 800, depth: 16 }
];

export const CROSSINGS = [
  { km: 18, name: 'Северный переезд' },
  { km: 63, name: 'Кольский переезд' },
  { km: 132, name: 'Оленегорский переезд' },
  { km: 226, name: 'Апатитский переезд' },
  { km: 318, name: 'Нивский переезд' },
  { km: 408, name: 'Ковдский переезд' },
  { km: 560, name: 'Кемский переезд' },
  { km: 702, name: 'Сегежский переезд' },
  { km: 874, name: 'Пиндушский переезд' },
  { km: 988, name: 'Кондопожский переезд' },
  { km: 1152, name: 'Свирский переезд' },
  { km: 1322, name: 'Волховский переезд' },
  { km: 1458, name: 'Тосненский переезд' },
  { km: 1568, name: 'Чудовский переезд' },
  { km: 1736, name: 'Валдайский переезд' },
  { km: 1838, name: 'Вышневолоцкий переезд' },
  { km: 1985, name: 'Клинский переезд' }
];

export const REGIONS = [
  { until: 330, key: 'tundra', name: 'Кольский Север', ground: '#677052', fog: '#aebdc4', tree: 0.35, snow: 0.35 },
  { until: 600, key: 'karelia', name: 'Беломорская Карелия', ground: '#526b4b', fog: '#b6c3c5', tree: 0.78, snow: 0.08 },
  { until: 1180, key: 'lakes', name: 'Озёрная Карелия', ground: '#4d6549', fog: '#b9c8c8', tree: 0.86, snow: 0.02 },
  { until: 1480, key: 'ladoga', name: 'Приладожье', ground: '#5c6e50', fog: '#c3ccca', tree: 0.7, snow: 0.0 },
  { until: 1780, key: 'valdai', name: 'Валдайская возвышенность', ground: '#6d7752', fog: '#c3ceca', tree: 0.6, snow: 0.02 },
  { until: 2095, key: 'plains', name: 'Верхняя Волга', ground: '#7a8055', fog: '#c9d0c7', tree: 0.48, snow: 0.03 }
];

export function regionAt(km) {
  for (const region of REGIONS) if (km <= region.until) return region;
  return REGIONS[REGIONS.length - 1];
}

function projectGeo(lat, lon) {
  // Work in metres: the renderer, terrain and chunk system are all metre-scale.
  const originLat = 69.0;
  const originLon = 33.0;
  const scaleX = 111.32 * 1000 * Math.cos(THREE.MathUtils.degToRad(62.5));
  return new THREE.Vector2((lon - originLon) * scaleX, -(lat - originLat) * 111.32 * 1000);
}

export class Route {
  constructor() {
    const basePoints = GEO_ANCHORS.map(([lat, lon]) => {
      const p = projectGeo(lat, lon);
      return new THREE.Vector3(p.x, 0, p.y);
    });

    // Add long, natural curves between the real geographic anchors.
    // Catmull-Rom curves cache arc lengths at arcLengthDivisions samples; the
    // default of 200 is far too coarse for these multi-thousand-kilometre
    // curves (it made getSpacedPoints sample wildly and fold the line back on
    // itself). Give both curves a dense arc-length table before resampling.
    const base = new THREE.CatmullRomCurve3(basePoints, false, 'centripetal', 0.5);
    base.arcLengthDivisions = 2000;
    const controlCount = 420;
    const controls = base.getSpacedPoints(controlCount);
    for (let i = 1; i < controls.length - 1; i++) {
      const p = controls[i];
      const prev = controls[i - 1];
      const next = controls[i + 1];
      const tx = next.x - prev.x;
      const tz = next.z - prev.z;
      const len = Math.hypot(tx, tz) || 1;
      const nx = -tz / len;
      const nz = tx / len;
      const taper = Math.sin((i / controls.length) * Math.PI);
      const meander = (fbm(i * 0.035, 8.71, 4) * 1250 + Math.sin(i * 0.061) * 420) * taper;
      controls[i] = new THREE.Vector3(p.x + nx * meander, 0, p.z + nz * meander);
    }
    const curved = new THREE.CatmullRomCurve3(controls, false, 'centripetal', 0.5);
    curved.arcLengthDivisions = 6000;
    curved.needsUpdate = true;
    const roughLength = curved.getLength();
    const interiorLength = ROUTE_LENGTH + ROUTE_START_OFFSET;
    const scale = interiorLength / roughLength;
    const scaledPoints = curved.getSpacedPoints(controlCount).map(p => new THREE.Vector3(p.x * scale, 0, p.z * scale));
    const finalCurve = new THREE.CatmullRomCurve3(scaledPoints, false, 'centripetal', 0.5);
    finalCurve.arcLengthDivisions = 14000;
    finalCurve.needsUpdate = true;
    const step = 30;
    const count = Math.ceil(interiorLength / step);
    const points = finalCurve.getSpacedPoints(count);

    this.length = interiorLength;
    this.step = this.length / (points.length - 1);
    this.count = points.length;
    this.x = new Float64Array(points.length);
    this.z = new Float64Array(points.length);
    this.tx = new Float32Array(points.length);
    this.tz = new Float32Array(points.length);
    this.heading = new Float32Array(points.length);
    this.curve = new Float32Array(points.length);

    for (let i = 0; i < points.length; i++) {
      this.x[i] = points[i].x;
      this.z[i] = points[i].z;
    }
    for (let i = 0; i < points.length; i++) {
      const a = Math.max(0, i - 1);
      const b = Math.min(points.length - 1, i + 1);
      let tx = this.x[b] - this.x[a];
      let tz = this.z[b] - this.z[a];
      const len = Math.hypot(tx, tz) || 1;
      tx /= len;
      tz /= len;
      this.tx[i] = tx;
      this.tz[i] = tz;
      this.heading[i] = Math.atan2(tx, tz);
    }
    for (let i = 1; i < points.length - 1; i++) {
      const a = this.heading[i - 1];
      const b = this.heading[i + 1];
      let d = b - a;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      this.curve[i] = Math.abs(d);
    }

    this.stations = STATIONS.map(s => ({ ...s, s: s.km * 1000 + ROUTE_START_OFFSET }));
    this.majorStations = this.stations.filter(s => s.type === 'terminal' || s.type === 'major');
    this.bridges = BRIDGES.map(b => ({ ...b, s: b.km * 1000 + ROUTE_START_OFFSET }));
    this.crossings = CROSSINGS.map(c => ({ ...c, s: c.km * 1000 + ROUTE_START_OFFSET }));
    this.lakes = LAKES.map(l => {
      const s = l.km * 1000 + ROUTE_START_OFFSET;
      const p = this.pointAt(s);
      return { ...l, s, cx: p.x, cz: p.z };
    });
    this.villages = VILLAGES.map(v => ({ ...v, s: v.km * 1000 + ROUTE_START_OFFSET }));
    this.mapGeo = GEO_ANCHORS;
  }

  pointAt(s) {
    const f = clamp(s / this.step, 0, this.count - 1.000001);
    const i = Math.floor(f);
    const t = f - i;
    const j = Math.min(this.count - 1, i + 1);
    return {
      x: lerp(this.x[i], this.x[j], t),
      z: lerp(this.z[i], this.z[j], t),
      heading: this.heading[i] + this.shortestAngle(this.heading[i], this.heading[j]) * t,
      tx: this.tx[i],
      tz: this.tz[i],
      curve: this.curve[i]
    };
  }

  shortestAngle(a, b) {
    let d = b - a;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  lateralAt(s, d) {
    const p = this.pointAt(s);
    // Right-hand normal: forward +Z, right is +X.
    const nx = Math.cos(p.heading);
    const nz = -Math.sin(p.heading);
    return { x: p.x + nx * d, z: p.z + nz * d, heading: p.heading };
  }

  stationAt(s, tolerance = 350) {
    let best = null;
    let bestDist = Infinity;
    for (const st of this.stations) {
      const dist = Math.abs(st.s - s);
      if (dist < tolerance && dist < bestDist) {
        best = st;
        bestDist = dist;
      }
    }
    return best;
  }

  nextMajor(s) {
    for (const st of this.majorStations) if (st.s > s + 40) return st;
    return this.majorStations[this.majorStations.length - 1];
  }

  previousMajor(s) {
    let prev = this.majorStations[0];
    for (const st of this.majorStations) {
      if (st.s <= s + 10) prev = st;
    }
    return prev;
  }

  bridgeAt(s, pad = 30) {
    for (const b of this.bridges) if (Math.abs(s - b.s) < b.length / 2 + pad) return b;
    return null;
  }

  crossingAt(s, pad = 30) {
    for (const c of this.crossings) if (Math.abs(s - c.s) < pad) return c;
    return null;
  }

  stationDistanceLabel(st) {
    return `${st.km.toLocaleString('ru-RU')} км`;
  }

  fraction(s) {
    return clamp(s / this.length, 0, 1);
  }

  kmAt(s) {
    return clamp((s - ROUTE_START_OFFSET) / 1000, 0, ROUTE_LENGTH_KM);
  }

  findNearestS(x, z) {
    // Coarse-to-fine nearest sample search used by the free-walk camera.
    let best = 0;
    let bestD = Infinity;
    for (let i = 0; i < this.count; i += 12) {
      const dx = this.x[i] - x;
      const dz = this.z[i] - z;
      const d = dx * dx + dz * dz;
      if (d < bestD) { bestD = d; best = i; }
    }
    const lo = Math.max(0, best - 16);
    const hi = Math.min(this.count - 1, best + 16);
    for (let i = lo; i <= hi; i++) {
      const dx = this.x[i] - x;
      const dz = this.z[i] - z;
      const d = dx * dx + dz * dz;
      if (d < bestD) { bestD = d; best = i; }
    }
    return best * this.step;
  }

  region(s) {
    return regionAt(this.kmAt(s));
  }
}

export const route = new Route();
