// ============================================================
// ВОЕННАЯ ТЕХНИКА: детализированные процедурные модели
// БТР-80, Ми-24П «Крокодил», РПГ-7. Модели смотрят в +Z.
// ============================================================
import * as THREE from 'three';

const V = {
  btrGreen: new THREE.MeshStandardMaterial({ color: 0x3f4a36, roughness: .78, metalness: .16 }),
  btrGreenDark: new THREE.MeshStandardMaterial({ color: 0x2c3428, roughness: .82, metalness: .18 }),
  btrGreenLight: new THREE.MeshStandardMaterial({ color: 0x566348, roughness: .74, metalness: .14 }),
  tire: new THREE.MeshStandardMaterial({ color: 0x121312, roughness: .96 }),
  rim: new THREE.MeshStandardMaterial({ color: 0x30372c, roughness: .6, metalness: .45 }),
  metal: new THREE.MeshStandardMaterial({ color: 0x232725, roughness: .5, metalness: .62 }),
  metalDark: new THREE.MeshStandardMaterial({ color: 0x121514, roughness: .56, metalness: .55 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x6b7068, roughness: .42, metalness: .7 }),
  glass: new THREE.MeshStandardMaterial({ color: 0x4d6a62, roughness: .1, metalness: .35, transparent: true, opacity: .52 }),
  glassDark: new THREE.MeshStandardMaterial({ color: 0x16211f, roughness: .08, metalness: .55, transparent: true, opacity: .78 }),
  light: new THREE.MeshStandardMaterial({ color: 0xe9e2c4, roughness: .25, metalness: .25, emissive: 0xffdf9a, emissiveIntensity: .25 }),
  tail: new THREE.MeshStandardMaterial({ color: 0x7d1f18, roughness: .35, emissive: 0x52100c, emissiveIntensity: .3 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x1a1b1a, roughness: .92 }),
  heliBody: new THREE.MeshStandardMaterial({ color: 0x4d5a43, roughness: .72, metalness: .22 }),
  heliDark: new THREE.MeshStandardMaterial({ color: 0x303a2b, roughness: .76, metalness: .24 }),
  heliLight: new THREE.MeshStandardMaterial({ color: 0x67735a, roughness: .68, metalness: .2 }),
  heliBelly: new THREE.MeshStandardMaterial({ color: 0x5b6a58, roughness: .7, metalness: .2 }),
  blade: new THREE.MeshStandardMaterial({ color: 0x1a1e1b, roughness: .62, metalness: .35 }),
  bladeTip: new THREE.MeshStandardMaterial({ color: 0xb8a13a, roughness: .6, metalness: .2 }),
  rpgWood: new THREE.MeshStandardMaterial({ color: 0x6d4a2b, roughness: .74 }),
  rpgBakelite: new THREE.MeshStandardMaterial({ color: 0x3e2f24, roughness: .6 }),
  rpgGreen: new THREE.MeshStandardMaterial({ color: 0x4b5739, roughness: .7, metalness: .2 }),
  rpgWarhead: new THREE.MeshStandardMaterial({ color: 0x7c845e, roughness: .55, metalness: .25 }),
  redStar: new THREE.MeshBasicMaterial({ color: 0xcfa33a, toneMapped: false }),
  ukrBlue: new THREE.MeshStandardMaterial({ color: 0x2a63b8, roughness: .6, metalness: .1 }),
  ukrYellow: new THREE.MeshStandardMaterial({ color: 0xd7b63a, roughness: .6, metalness: .1 }),
};

function mesh(g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
}
const box = (g, w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) => mesh(g, new THREE.BoxGeometry(w, h, d), mat, x, y, z, rx, ry, rz);
const cyl = (g, rt, rb, h, seg, mat, x, y, z, rx = 0, ry = 0, rz = 0) => mesh(g, new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y, z, rx, ry, rz);
const sph = (g, r, mat, x, y, z, sx = 1, sy = 1, sz = 1, ws = 14, hs = 10) => { const m = mesh(g, new THREE.SphereGeometry(r, ws, hs), mat, x, y, z); m.scale.set(sx, sy, sz); return m; };
// труба между двумя точками
function tube(g, ax, ay, az, bx, by, bz, r, mat, seg = 7) {
  const a = new THREE.Vector3(ax, ay, az), b = new THREE.Vector3(bx, by, bz);
  const d = b.clone().sub(a), len = d.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat);
  m.position.copy(a).addScaledVector(d, .5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  m.castShadow = true; g.add(m); return m;
}
// «рёбра»/скосы: треугольная призма для лобовых деталей
function wedge(g, w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
  const shape = new THREE.Shape();
  shape.moveTo(-d / 2, -h / 2); shape.lineTo(d / 2, -h / 2); shape.lineTo(d / 2, h / 2); shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: false });
  geo.translate(0, 0, -w / 2);
  const m = mesh(g, geo, mat, x, y, z, rx, ry, rz); return m;
}

// ============================================================
// БТР-80 — колёсная боевая машина пехоты (8×8)
// ============================================================
export function createBTR80() {
  const g = new THREE.Group(); g.name = 'BTR-80';
  const hull = new THREE.Group(); g.add(hull);
  const B = V.btrGreen, BD = V.btrGreenDark, BL = V.btrGreenLight;

  // --- корпус: нижняя часть (днище) и основная бронекапсула ---
  box(hull, 2.82, .34, 6.5, BD, 0, .82, 0);
  box(hull, 2.92, .86, 5.7, B, 0, 1.36, -.35);
  // наклонные верхние борта (скулы)
  [-1, 1].forEach(s => {
    box(hull, .72, .11, 5.55, BL, s * 1.12, 1.84, -.4, 0, 0, s * -.62);
    box(hull, .1, .5, 5.35, BD, s * 1.455, 1.42, -.4);
    // боковые двери и лючки десанта
    box(hull, .06, .56, .72, BL, s * 1.49, 1.36, .62);
    box(hull, .07, .5, .68, BL, s * 1.49, 1.36, -.72);
    [-.1, .27].forEach(z => box(hull, .03, .1, .12, V.metal, s * 1.53, 1.48, .62 + z));
    [-.1, .27].forEach(z => box(hull, .03, .1, .12, V.metal, s * 1.53, 1.48, -.72 + z));
    // поручни
    tube(hull, s * 1.56, 1.72, -2.8, s * 1.56, 1.72, -1.5, .022, V.metal, 6);
    tube(hull, s * 1.56, 1.72, -2.8, s * 1.48, 1.6, -2.8, .022, V.metal, 6);
    tube(hull, s * 1.56, 1.72, -1.5, s * 1.48, 1.6, -1.5, .022, V.metal, 6);
    // амбразуры
    for (let i = 0; i < 3; i++) {
      const z = 1.9 - i * 1.35;
      cyl(hull, .09, .09, .08, 10, V.metalDark, s * 1.49, 1.38, z, 0, 0, Math.PI / 2);
      cyl(hull, .055, .055, .12, 8, V.metal, s * 1.52, 1.38, z, 0, 0, Math.PI / 2);
    }
    // брызговики / крылья над колёсами
    [-2.62, -1.32, 1.32, 2.62].forEach(z => {
      box(hull, .52, .06, 1.05, BD, s * 1.38, 1.42, z, 0, 0, s * -.12);
      box(hull, .08, .3, 1.05, V.rubber, s * 1.6, 1.22, z);
    });
    // ящики ЗИП на бортах
    box(hull, .28, .34, 1.25, BD, s * 1.5, 1.52, -2.35);
    box(hull, .3, .05, 1.28, V.metal, s * 1.52, 1.7, -2.35);
    // водомётные агрегаты сзади
    cyl(hull, .3, .34, .5, 12, BD, s * .95, 1.05, -3.32, Math.PI / 2);
    cyl(hull, .22, .22, .06, 12, V.metalDark, s * .95, 1.05, -3.58);
  });

  // --- нос: скошенная лобовая броня, волноотражатель, фары ---
  // лобовой лист (наклонён назад)
  box(hull, 2.86, 1.02, .16, BL, 0, 1.3, 3.02, -.58);
  box(hull, 2.55, .1, .7, BL, 0, 1.8, 2.62, -.12);
  // откидной волноотражатель на носу (в походном положении)
  box(hull, 2.5, .07, 1.15, BD, 0, 1.48, 3.42, .16);
  box(hull, 2.5, .05, .08, V.metal, 0, 1.67, 3.88);
  // нижний лобовой лист и буксирные крюки
  box(hull, 2.9, .38, .9, BD, 0, .84, 3.15, .22);
  [-.85, .85].forEach(x => {
    box(hull, .12, .26, .22, V.metal, x, .88, 3.66);
    box(hull, .2, .08, .09, V.steel, x, .95, 3.74);
  });
  // фары с защитными решётками
  [-.92, .92].forEach(x => {
    cyl(hull, .17, .17, .16, 14, V.metalDark, x, 1.86, 2.92, Math.PI / 2);
    cyl(hull, .13, .13, .05, 14, V.light, x, 1.86, 3.01, Math.PI / 2);
    for (let i = -2; i <= 2; i++) box(hull, .018, .32, .015, V.steel, x + i * .065, 1.86, 3.05);
    box(hull, .35, .018, .015, V.steel, x, 1.86, 3.05);
    // габаритный фонарь
    box(hull, .1, .08, .05, V.tail, x * 1.42, 1.7, 2.86);
  });
  // приборы наблюдения механика-водителя и командира
  box(hull, .5, .1, .3, BD, -.55, 2.1, 2.15, -.2);
  [-.68, -.42].forEach(x => box(hull, .2, .08, .05, V.glassDark, x, 2.16, 2.31, -.2));
  box(hull, 1.0, .1, 1.1, BD, 0, 1.98, 2.0);
  // центральный люк механика-водителя
  box(hull, .62, .06, .62, BL, .48, 2.06, 1.95);
  box(hull, .1, .06, .1, V.metal, .48, 2.11, 1.86);
  // люки десанта на крыше
  [-1, 1].forEach(s => {
    box(hull, .62, .05, .72, BL, s * .66, 1.965, .75);
    box(hull, .08, .08, .08, V.metal, s * .66, 2.0, .45);
    box(hull, .62, .05, .72, BL, s * .66, 1.965, -.35);
  });
  // кормовая часть: двигатель, жалюзи, выхлоп, фонари
  box(hull, 2.8, .78, 1.25, B, 0, 1.36, -3.02);
  box(hull, 2.2, .08, .95, V.metalDark, 0, 1.775, -3.0);
  for (let i = 0; i < 9; i++) box(hull, 2.05, .035, .06, V.metal, 0, 1.83, -3.42 + i * .105);
  [-1, 1].forEach(s => {
    tube(hull, s * .95, 1.5, -3.5, s * 1.25, 1.82, -3.25, .085, V.metalDark, 8);
    cyl(hull, .075, .075, .1, 8, V.metal, s * 1.28, 1.84, -3.23, .9, 0, s * .4);
    box(hull, .16, .12, .05, V.tail, s * 1.02, 1.38, -3.63);
    box(hull, .13, .1, .05, V.light, s * 1.27, 1.4, -3.55);
    // задние двери (десант)
    box(hull, .07, .92, .95, BL, s * 1.47, 1.25, -3.05);
    box(hull, .04, .12, .12, V.metal, s * 1.51, 1.3, -2.75);
  });
  box(hull, .7, .06, .1, V.metal, 0, 1.86, -3.66);
  // запасное колесо на корме
  const spare = new THREE.Group(); spare.position.set(0, 1.15, -3.78); spare.rotation.z = 0;
  cyl(spare, .56, .56, .34, 18, V.tire, 0, 0, 0, Math.PI / 2);
  cyl(spare, .3, .3, .36, 12, V.rim, 0, 0, 0, Math.PI / 2);
  cyl(spare, .11, .11, .4, 10, V.metal, 0, 0, 0, Math.PI / 2);
  hull.add(spare);
  // антенны
  cyl(hull, .025, .03, 2.6, 6, V.metalDark, 1.15, 2.95, -.9);
  cyl(hull, .03, .04, .3, 6, V.metalDark, 1.15, 1.85, -.9);
  cyl(hull, .018, .022, 1.7, 6, V.metalDark, -1.12, 2.7, -1.8);

  // --- 8 колёс с детализированными дисками и протектором ---
  const wheelPos = [[-1.42, 2.62], [1.42, 2.62], [-1.42, 1.32], [1.42, 1.32], [-1.42, -1.32], [1.42, -1.32], [-1.42, -2.62], [1.42, -2.62]];
  const wheels = [];
  wheelPos.forEach(([x, z], wi) => {
    const w = new THREE.Group(); w.position.set(x, .58, z); w.userData.wheel = true;
    const tire = mesh(w, new THREE.TorusGeometry(.43, .165, 9, 20), V.tire, 0, 0, 0, 0, Math.PI / 2, 0);
    tire.scale.set(1, 1, 1.28);
    cyl(w, .36, .36, .32, 18, V.tire, 0, 0, 0, 0, 0, Math.PI / 2);
    // диск
    cyl(w, .3, .3, .34, 16, V.rim, 0, 0, 0, 0, 0, Math.PI / 2);
    cyl(w, .2, .2, .36, 14, V.metal, 0, 0, 0, 0, 0, Math.PI / 2);
    cyl(w, .1, .1, .4, 10, V.metalDark, 0, 0, 0, 0, 0, Math.PI / 2);
    // шпильки/болты
    for (let k = 0; k < 8; k++) {
      const a = k / 8 * Math.PI * 2;
      cyl(w, .022, .022, .38, 6, V.steel, 0, Math.cos(a) * .155, Math.sin(a) * .155, 0, 0, Math.PI / 2);
    }
    // грунтозацепы
    for (let k = 0; k < 14; k++) {
      const a = k / 14 * Math.PI * 2;
      const t = box(w, .36, .07, .17, V.tire, 0, Math.cos(a) * .56, Math.sin(a) * .56, a - Math.PI / 2, 0, 0);
      t.castShadow = false;
    }
    g.add(w); wheels.push(w);
  });
  // оси и редукторы
  [2.62, 1.32, -1.32, -2.62].forEach(z => {
    cyl(hull, .085, .085, 2.7, 8, V.metalDark, 0, .58, z, 0, 0, Math.PI / 2);
    [-1, 1].forEach(s => sph(hull, .22, V.btrGreenDark, s * .7, .6, z, 1, 1, 1, 10, 8));
  });

  // --- башня БПУ-1 с КПВТ 14,5 мм и ПКТ 7,62 мм ---
  const turret = new THREE.Group(); turret.position.set(0, 2.05, .25); g.add(turret);
  // основание и бронеколпак (усечённый конус, 10 граней)
  cyl(turret, .72, .92, .16, 10, BD, 0, .02, 0);
  cyl(turret, .5, .72, .62, 10, B, 0, .38, 0);
  cyl(turret, .46, .5, .1, 10, BL, 0, .73, 0);
  // лобовая маска
  box(turret, .62, .46, .34, BL, 0, .42, .62, -.12);
  // КПВТ: ствол с кожухом, дульный тормоз, короб
  box(turret, .26, .26, .72, V.metalDark, .16, .44, .96);
  cyl(turret, .045, .05, 2.45, 10, V.metalDark, .16, .45, 2.45, Math.PI / 2);
  cyl(turret, .075, .075, .62, 12, V.metal, .16, .45, 1.55, Math.PI / 2);
  for (let i = 0; i < 7; i++) cyl(turret, .086, .086, .03, 12, V.metalDark, .16, .45, 1.3 + i * .085, Math.PI / 2);
  // дульный тормоз-пламегаситель
  cyl(turret, .095, .07, .3, 12, V.metal, .16, .45, 3.68, Math.PI / 2);
  for (let i = 0; i < 3; i++) box(turret, .21, .02, .035, V.metalDark, .16, .45 + .02, 3.6 + i * .06);
  // ПКТ (спаренный пулемёт)
  cyl(turret, .028, .03, 1.15, 8, V.metalDark, -.15, .4, 1.95, Math.PI / 2);
  box(turret, .18, .2, .52, V.metalDark, -.15, .4, 1.05);
  cyl(turret, .045, .045, .16, 8, V.metal, -.15, .4, 2.52, Math.PI / 2);
  // прицелы и приборы
  box(turret, .2, .14, .24, V.metalDark, -.24, .82, .32);
  box(turret, .13, .1, .05, V.glassDark, -.24, .84, .45);
  box(turret, .16, .1, .2, V.metalDark, .25, .8, .25);
  // люк наводчика с погоном
  cyl(turret, .27, .27, .06, 12, BL, .08, .82, -.18);
  box(turret, .2, .05, .06, V.metal, .08, .86, .02);
  // дымовые гранатомёты (6 шт.)
  [-1, 1].forEach(s => {
    for (let i = 0; i < 3; i++) {
      cyl(turret, .062, .062, .34, 8, V.metalDark, s * (.62 - i * .03), .56 - i * .06, .03 - i * .2, -.9, 0, s * .55);
      cyl(turret, .075, .075, .06, 8, V.metal, s * (.68 + i * .08), .68 - i * .03, .18 - i * .24, -.9, 0, s * .55);
    }
  });
  // корзина / ящик для лент и антенна
  box(turret, .5, .3, .42, BD, 0, .34, -.72);
  cyl(turret, .02, .025, 1.7, 6, V.metalDark, .36, 1.32, -.35);

  // тень-пятно
  const blob = new THREE.Mesh(new THREE.CircleGeometry(2.6, 22), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .36, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2; blob.scale.set(1.15, 2.4, 1); blob.position.y = .035; blob.renderOrder = 1; g.add(blob);

  g.userData = { turret, wheels };
  return { group: g, turret, wheels, muzzleLocal: new THREE.Vector3(.16, 2.5, 3.9), length: 7.8, width: 3.2, height: 2.9 };
}

// ============================================================
// Ми-24П «Крокодил» — ударный вертолёт (процедурная модель)
// ============================================================
export function createMi24() {
  const g = new THREE.Group(); g.name = 'Mi-24';
  const H = V.heliBody, HD = V.heliDark, HL = V.heliLight, HB = V.heliBelly;
  const body = new THREE.Group(); g.add(body);

  // --- фюзеляж: центральная часть (кабина экипажа + десантный отсек) ---
  // основная капсула (от носа к хвостовой балке)
  box(body, 1.9, 1.55, 5.4, H, 0, .15, -.35);
  box(body, 2.25, .38, 4.5, HB, 0, -.52, -.2); // бронебрюхо
  // скошенный верх и «горб» за кабиной
  box(body, 1.65, .5, 2.2, HL, 0, 1.02, -1.7);
  box(body, 2.3, .12, 3.2, HD, 0, .95, -.9, .06);
  // десантный отсек: бронеплиты и иллюминаторы
  [-1, 1].forEach(s => {
    box(body, .08, 1.05, 3.1, HD, s * .98, .18, -1.25);
    for (let i = 0; i < 3; i++) {
      cyl(body, .13, .13, .06, 12, V.glassDark, s * 1.03, .48, -.45 - i * .82, 0, 0, Math.PI / 2);
      cyl(body, .16, .16, .04, 12, V.metal, s * 1.025, .48, -.45 - i * .82, 0, 0, Math.PI / 2);
    }
    // поручни и подножки
    tube(body, s * 1.08, -.3, .35, s * 1.08, -.3, -2.4, .025, V.metal, 6);
    box(body, .2, .04, .5, V.metal, s * 1.06, -.48, -.8);
    // крыльевые пилоны (внутренние/внешние) — ниже
  });
  // боковые двери десанта (сдвинутые)
  box(body, .06, .95, .9, HL, .99, .1, .35);
  box(body, .06, .95, .9, HL, -.99, .1, .35);

  // --- нос: кабина лётчика-оператора (передняя, ниже) ---
  // обтекатель носа
  sph(body, .62, H, 0, .36, 2.55, 1.05, .95, 1.55, 16, 12);
  // носовая ФАРА/антенна и штанга ПВД
  cyl(body, .03, .03, 1.1, 6, V.metalDark, .42, .12, 3.9, Math.PI / 2);
  cyl(body, .02, .02, .6, 6, V.metalDark, -.35, -.02, 3.65, Math.PI / 2);
  // носовая турель пушки ГШ-30К (двуствольная)
  const gun = new THREE.Group(); gun.position.set(.05, -.62, 2.55); body.add(gun);
  cyl(gun, .28, .34, .34, 12, HD, 0, 0, 0);
  box(gun, .34, .3, .5, HD, 0, -.02, .2);
  [-.07, .07].forEach(x => {
    cyl(gun, .038, .042, 1.5, 10, V.metalDark, x, -.04, 1.05, Math.PI / 2);
    cyl(gun, .055, .055, .22, 10, V.metal, x, -.04, 1.72, Math.PI / 2);
  });
  for (let i = 0; i < 4; i++) box(gun, .26, .04, .05, HD, 0, -.04, .55 + i * .09);

  // --- кабина лётчика-оператора (передняя) ---
  const canopyFront = new THREE.Group(); canopyFront.position.set(0, .95, 1.9); body.add(canopyFront);
  // каркас
  box(canopyFront, .92, .3, 1.25, HD, 0, .1, .1);
  // стёкла (полусфера/цилиндр)
  const cf = mesh(canopyFront, new THREE.SphereGeometry(.56, 16, 12, 0, Math.PI * 2, 0, Math.PI * .62), V.glass, 0, .02, .1);
  cf.scale.set(.9, .95, 1.35);
  // переплёт кабины
  [0, .6, -.6].forEach(z => {
    const frame = mesh(canopyFront, new THREE.TorusGeometry(.49, .022, 6, 16, Math.PI), HD, 0, .02, .1 + z * .75, 0, 0, 0);
    frame.scale.set(.95, 1.0, 1.0);
  });
  box(canopyFront, .035, .66, 1.35, HD, 0, .2, .25);
  box(canopyFront, .92, .04, .05, HD, 0, .26, .96);
  // приборная панель внутри (тёмный силуэт)
  box(canopyFront, .7, .26, .1, V.metalDark, 0, -.02, .56);

  // --- кабина лётчика (задняя, выше) ---
  const canopyRear = new THREE.Group(); canopyRear.position.set(0, 1.38, .62); body.add(canopyRear);
  box(canopyRear, 1.0, .34, 1.4, HD, 0, .08, 0);
  const cr = mesh(canopyRear, new THREE.SphereGeometry(.62, 16, 12, 0, Math.PI * 2, 0, Math.PI * .6), V.glass, 0, .04, .05);
  cr.scale.set(.95, 1.0, 1.5);
  [-.85, -.3, .3, .85].forEach(z => {
    const frame = mesh(canopyRear, new THREE.TorusGeometry(.56, .024, 6, 16, Math.PI), HD, 0, .04, .05 + z * .78);
    frame.scale.set(.97, 1.02, 1);
  });
  box(canopyRear, 1.02, .05, .06, HD, 0, .3, .98);
  box(canopyRear, .035, .72, 1.5, HD, 0, .25, .2);
  // бронезаголовник и бронестекло
  box(canopyRear, .95, .5, .16, HD, 0, .5, 1.12, -.35);
  box(canopyRear, .8, .36, .04, V.glassDark, 0, .36, 1.02, -.35);
  // надкабинный отсек РЭБ/антенна
  box(body, .42, .24, .78, HD, 0, 1.9, -.75);
  cyl(body, .035, .035, .42, 6, V.metal, 0, 2.18, -.75);
  sph(body, .16, V.glassDark, 0, 2.44, -.72, 1, .8, 1, 10, 8);

  // --- двигатели ТВ3-117: два гондолы с воздухозаборниками и выхлопом ---
  [-1, 1].forEach(s => {
    // гондола
    cyl(body, .46, .56, 2.1, 14, HL, s * .92, 1.44, -1.0, Math.PI / 2);
    // воздухозаборник
    cyl(body, .5, .5, .22, 16, V.metal, s * .92, 1.45, .12, Math.PI / 2);
    cyl(body, .4, .4, .1, 16, V.metalDark, s * .92, 1.45, .2, Math.PI / 2);
    // пылезащитное устройство (сетка)
    for (let i = 0; i < 5; i++) box(body, .82, .035, .025, V.metalDark, s * .92, 1.08 + i * .17, .24);
    // выхлопной патрубок (назад-в сторону)
    cyl(body, .3, .34, .65, 12, V.metalDark, s * 1.28, 1.5, -2.18, -1.1, 0, s * -.55);
    cyl(body, .26, .26, .08, 12, V.metal, s * 1.5, 1.62, -2.46, -1.1, 0, s * -.55);
    // кожух и тяги
    box(body, .72, .08, 1.5, HD, s * .92, 1.84, -.8);
    // ИК-ловушки (УВ-26) сзади
    box(body, .36, .2, .52, HD, s * 1.05, 1.1, -2.65);
    for (let i = 0; i < 6; i++) cyl(body, .035, .035, .06, 6, V.metalDark, s * 1.05 + (i % 3 - 1) * .09, 1.02, -2.84 + Math.floor(i / 3) * .16, Math.PI / 2);
  });
  // вал несущего винта и редуктор
  box(body, 1.16, .5, 1.35, HL, 0, 1.82, -.42);
  cyl(body, .3, .34, .5, 12, HD, 0, 2.15, -.42);
  cyl(body, .16, .18, .72, 10, V.metal, 0, 2.6, -.42);

  // --- крылья с пилонами и вооружением ---
  const wing = new THREE.Group(); wing.position.set(0, .42, -1.25); body.add(wing);
  [-1, 1].forEach(s => {
    // консоль крыла (с небольшим отрицательным V)
    box(wing, 2.3, .16, 1.15, HL, s * 1.65, -.04, 0, 0, 0, s * -.06);
    box(wing, 2.3, .07, .3, HD, s * 1.65, .05, .36, 0, 0, s * -.06);
    // законцовка с антеннами
    box(wing, .16, .26, .9, HD, s * 2.86, .08, 0);
    tube(wing, s * 2.86, .18, -.35, s * 2.86, 1.05, -.55, .025, V.metal, 6);
    // пилоны: внешний (Б-8В20) и внутренний (Штурм/Атака)
    box(wing, .12, .34, .62, HD, s * 2.25, -.32, 0);
    box(wing, .12, .34, .62, HD, s * 1.15, -.32, 0);
    // блок НУРС Б-8В20 (20 труб)
    const pod = new THREE.Group(); pod.position.set(s * 2.25, -.66, -.05); wing.add(pod);
    cyl(pod, .3, .3, 1.65, 16, H, 0, 0, 0, Math.PI / 2);
    cyl(pod, .3, .3, .12, 16, HD, 0, 0, .84, Math.PI / 2);
    cyl(pod, .3, .3, .12, 16, HD, 0, 0, -.84, Math.PI / 2);
    // 20 стволов (2 кольца по 7 + 6)
    const tubePos = [];
    for (let ring = 0; ring < 2; ring++) { const rr = ring ? .2 : .1, nn = ring ? 9 : 5; for (let k = 0; k < nn; k++) { const a = k / nn * Math.PI * 2 + ring * .3; tubePos.push([Math.cos(a) * rr, Math.sin(a) * rr]); } }
    tubePos.slice(0, 14).forEach(([ox, oy]) => {
      cyl(pod, .045, .045, .06, 8, V.metalDark, ox, oy, .9, Math.PI / 2);
      cyl(pod, .028, .028, .08, 6, V.metal, ox, oy, .905, Math.PI / 2);
    });
    // ракеты «Штурм-В» на внутреннем пилоне
    const rack = new THREE.Group(); rack.position.set(s * 1.15, -.66, -.05); wing.add(rack);
    box(rack, .3, .14, .95, HD, 0, .12, 0);
    [-.19, .19].forEach(ox => {
      cyl(rack, .065, .065, 1.72, 10, HL, ox, -.06, .05, Math.PI / 2);
      cyl(rack, .02, .045, .28, 8, V.metalDark, ox, -.06, .96, Math.PI / 2);
      for (let f = 0; f < 4; f++) { const a = f * Math.PI / 2 + Math.PI / 4; box(rack, .012, .13, .18, V.metalDark, ox + Math.cos(a) * .1, -.06 + Math.sin(a) * .1, -.45, 0, 0, a); }
      box(rack, .26, .3, .03, V.metalDark, ox, -.06, -.82);
      box(rack, .03, .26, .03, V.metalDark, ox, -.06 + .0, -.82);
    });
  });

  // --- хвостовая балка и оперение ---
  // балка сужается к хвосту
  box(body, 1.15, .95, 3.6, H, 0, .68, -4.25, .055);
  box(body, .8, .66, 1.8, HL, 0, .84, -6.45, .06);
  // стыковые кольца и лючки
  [ -3.1, -4.3, -5.5, -6.6 ].forEach((z, i) => box(body, i < 2 ? 1.18 : .85, i < 2 ? .98 : .68, .06, HD, 0, .68 + i * .02, z));
  // горизонтальный стабилизатор
  box(body, 3.4, .09, .95, HL, 0, .92, -7.0);
  [-1, 1].forEach(s => { box(body, .08, .36, .75, HD, s * 1.62, 1.05, -7.0, 0, 0, s * -.18); });
  // вертикальный киль
  box(body, .16, 1.9, 1.5, H, 0, 1.72, -7.25, -.28);
  const finTop = box(body, .13, .8, 1.05, HL, 0, 2.72, -7.62, -.34);
  box(body, .18, .5, .7, HD, 0, 2.38, -7.95, -.34);
  // киль с цветами ВСУ (сине-жёлтая лента)
  box(body, .18, .28, 1.15, V.ukrBlue, 0, 1.95, -7.42, -.28);
  box(body, .18, .28, 1.15, V.ukrYellow, 0, 1.67, -7.38, -.28);
  // законцовка киля и проблесковый маяк
  box(body, .1, .1, .4, HD, 0, 3.12, -7.82, -.34);
  sph(body, .06, V.tail, 0, 3.16, -7.62, 1, 1, 1, 8, 6);
  // рулевой винт (3 лопасти, справа)
  const tailRotor = new THREE.Group(); tailRotor.position.set(.32, 2.3, -7.86); body.add(tailRotor);
  cyl(tailRotor, .17, .2, .34, 12, HD, 0, 0, 0, 0, 0, Math.PI / 2);
  const trHub = new THREE.Group(); tailRotor.add(trHub);
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * Math.PI * 2;
    const b = new THREE.Group(); b.rotation.x = a; trHub.add(b);
    box(b, .035, 1.75, .24, V.blade, 0, .95, 0);
    box(b, .035, .22, .25, V.bladeTip, 0, 1.82, 0);
  }
  // хвостовая опора с колесом
  tube(body, 0, .2, -6.85, 0, -.45, -7.15, .06, HD, 8);
  cyl(body, .24, .24, .2, 14, V.tire, 0, -.62, -7.15, 0, 0, Math.PI / 2);
  cyl(body, .1, .1, .24, 10, V.rim, 0, -.62, -7.15, 0, 0, Math.PI / 2);

  // --- основное шасси: крыльевые обтекатели и колёса ---
  [-1, 1].forEach(s => {
    box(body, .46, .42, 1.35, HD, s * 1.42, -.42, .15);
    tube(body, s * 1.42, -.55, .3, s * 1.42, -1.02, .35, .07, V.metal, 8);
    cyl(body, .42, .42, .28, 16, V.tire, s * 1.42, -1.08, .35, 0, 0, Math.PI / 2);
    cyl(body, .2, .2, .32, 12, V.rim, s * 1.42, -1.08, .35, 0, 0, Math.PI / 2);
    // ниша шасси
    box(body, .5, .1, 1.4, V.metalDark, s * 1.42, -.2, .1);
  });
  [-.18, .18].forEach(x => {
    cyl(body, .26, .26, .18, 14, V.tire, x, -.62, 2.05, 0, 0, Math.PI / 2);
    cyl(body, .11, .11, .22, 10, V.rim, x, -.62, 2.05, 0, 0, Math.PI / 2);
  });
  tube(body, 0, -.35, 1.95, 0, -.55, 2.05, .06, V.metal, 8);
  // блистеры/выступы, штырьковые антенны, датчики
  tube(body, .35, 1.2, -3.0, .55, 2.25, -3.5, .015, V.metal, 5);
  box(body, .12, .08, .34, V.metalDark, 0, .2, 2.2);
  // внешняя подвеска ПТУР «Штурм» направляющие уже в крыльях

  // --- несущий винт ---
  const rotor = new THREE.Group(); rotor.position.set(0, 2.78, -.42); body.add(rotor);
  // втулка и автомат перекоса
  cyl(rotor, .42, .5, .3, 14, HD, 0, -.12, 0);
  cyl(rotor, .58, .58, .07, 16, V.metal, 0, -.3, 0);
  cyl(rotor, .2, .22, .34, 12, V.metal, 0, .1, 0);
  sph(rotor, .26, HL, 0, .26, 0, 1, .7, 1, 12, 8);
  const blades = [];
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2;
    const arm = new THREE.Group(); arm.rotation.y = a; rotor.add(arm);
    // поводок и комель лопасти
    box(arm, .16, .14, .62, V.metal, 0, .02, .62);
    box(arm, .42, .05, .42, HD, 0, .02, .92);
    // лопасть (сужается и имеет крутку)
    const b1 = box(arm, .62, .045, 3.6, V.blade, 0, .02, 2.85, 0, .0, .035);
    const b2 = box(arm, .56, .04, 3.3, V.blade, 0, .02, 6.2, 0, .0, .02);
    const b3 = box(arm, .46, .035, 1.35, V.blade, 0, .02, 8.4, 0, .0, -.02);
    box(arm, .47, .04, .32, V.bladeTip, 0, .02, 9.18, 0, 0, -.02);
    blades.push(arm);
  }
  // тень
  const blob = new THREE.Mesh(new THREE.CircleGeometry(4.2, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .22, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = -2.1; blob.scale.set(1, 1.9, 1); g.add(blob);

  return { group: g, rotor, tailRotor, trHub, blades, gun, muzzleLocal: new THREE.Vector3(0, -.4, 4.2), size: 17.5 };
}

// ============================================================
// РПГ-7В — ручной противотанковый гранатомёт
// ============================================================
export function createRPG7(withRocket = true) {
  const g = new THREE.Group(); g.name = 'RPG-7';
  // ствол-труба (расширение сзади — раструб)
  const M = V.metalDark, W = V.rpgWood, R = V.rpgBakelite, G = V.rpgGreen;
  cyl(g, .042, .046, .64, 14, M, 0, 0, -.22, Math.PI / 2);
  // раструб сзади
  cyl(g, .05, .082, .36, 14, M, 0, 0, -.72, Math.PI / 2);
  cyl(g, .086, .086, .035, 14, M, 0, 0, -.905, Math.PI / 2);
  // деревянная теплоизоляционная накладка
  cyl(g, .054, .054, .34, 12, W, 0, 0, -.1, Math.PI / 2);
  cyl(g, .047, .047, .18, 12, M, 0, 0, .12, Math.PI / 2);
  // передняя часть и дульный срез
  cyl(g, .046, .046, .14, 12, M, 0, 0, .28, Math.PI / 2);
  cyl(g, .052, .052, .04, 12, M, 0, 0, .355, Math.PI / 2);
  // прицельные приспособления
  box(g, .022, .075, .03, M, 0, .075, .06);
  box(g, .046, .022, .035, M, 0, .045, -.02);
  box(g, .012, .1, .014, M, 0, .1, -.12);
  box(g, .05, .012, .02, M, 0, .155, -.12);
  // сошки
  tube(g, 0, -.045, .2, -.12, -.22, .1, .012, M, 6);
  tube(g, 0, -.045, .2, .12, -.22, .1, .012, M, 6);
  // пистолетная рукоятка и спуск
  box(g, .034, .12, .05, R, 0, -.1, -.02, .22);
  box(g, .014, .014, .075, M, 0, -.062, .02);
  box(g, .01, .032, .012, M, 0, -.042, .055);
  // ремень
  tube(g, -.05, -.02, -.82, -.055, -.14, -.4, .012, V.rubber, 5);
  tube(g, -.055, -.14, -.4, -.05, -.02, -.02, .012, V.rubber, 5);
  if (withRocket) {
    // граната ПГ-7В: боевая часть и реактивный двигатель
    const rg = new THREE.Group(); rg.position.set(0, 0, .55); g.add(rg);
    cyl(rg, .048, .048, .2, 12, G, 0, 0, .05, Math.PI / 2); // хвостовая часть
    cyl(rg, .05, .075, .32, 14, V.rpgWarhead, 0, 0, .31, Math.PI / 2); // корпус БЧ
    sph(rg, .085, V.rpgWarhead, 0, 0, .5, 1, 1, 1.45, 14, 10); // обтекатель
    cyl(rg, .028, .028, .14, 8, V.metalDark, 0, 0, .66, Math.PI / 2); // взрыватель
    sph(rg, .034, V.metal, 0, 0, .74, 1, 1, 1, 8, 6);
    // стабилизаторы
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; box(rg, .01, .12, .2, G, Math.cos(a) * .07, Math.sin(a) * .07, -.05, 0, 0, a); }
  }
  return g;
}

// ============================================================
// Ми-24В (пользовательская GLB-модель «Mil Mi-24V Hind»)
// с раздельными узлами: несущий/рулевой винт, башня и пулемёт,
// 4 блока НУРС, 4 ПТУР «Штурм», два пилота в кабинах.
// ============================================================
import { GLTFLoader } from '../vendor/addons/loaders/GLTFLoader.js';

function buildPilot(suitColor = 0x46503c, helmetColor = 0x39432f, skinColor = 0xb58a6d) {
  const suit = new THREE.MeshStandardMaterial({ color: suitColor, roughness: .88 });
  const armor = new THREE.MeshStandardMaterial({ color: 0x2e3728, roughness: .82, metalness: .1 });
  const skin = new THREE.MeshStandardMaterial({ color: skinColor, roughness: .8 });
  const helmetM = new THREE.MeshStandardMaterial({ color: helmetColor, roughness: .55, metalness: .18 });
  const visorM = new THREE.MeshStandardMaterial({ color: 0x10181c, roughness: .08, metalness: .65, transparent: true, opacity: .86 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x181a18, roughness: .85 });
  const g = new THREE.Group(); g.name = 'Pilot';
  // торс в лётном комбинезоне и разгрузочном жилете
  box(g, .36, .4, .23, suit, 0, .2, 0);
  box(g, .39, .3, .27, armor, 0, .26, 0);
  // ремни и ранец парашюта
  box(g, .46, .12, .12, dark, 0, .33, -.17);
  box(g, .07, .42, .03, dark, -.11, .22, .145, .06);
  box(g, .07, .42, .03, dark, .11, .22, .145, .06);
  box(g, .34, .06, .03, dark, 0, .1, .145);
  // шея и голова
  cyl(g, .065, .075, .08, 8, skin, 0, .43, 0);
  sph(g, .115, skin, 0, .55, .01, .92, 1.05, 1.0, 12, 10);
  // шлем с подшлемником и светофильтром
  sph(g, .137, helmetM, 0, .58, 0, 1, 1.04, 1.02, 14, 10);
  sph(g, .126, visorM, 0, .56, .055, .98, .62, .82, 12, 8);
  box(g, .27, .035, .04, dark, 0, .49, .115);
  // накладки шлемофона и микрофон
  [-1, 1].forEach(s => {
    cyl(g, .055, .06, .06, 10, dark, s * .135, .56, 0, 0, 0, Math.PI / 2);
    tube(g, s * .13, .51, .065, s * .06, .42, .15, .011, dark, 5);
  });
  sph(g, .027, dark, .05, .425, .165, 1, 1, 1.2, 8, 6);
  // руки: согнуты, кисти на органах управления
  [-1, 1].forEach(s => {
    box(g, .1, .26, .12, suit, s * .22, .27, .08, -.55, 0, s * .16);
    box(g, .085, .075, .22, suit, s * .24, .15, .28, -.25, 0, 0);
    box(g, .075, .06, .09, dark, s * .24, .135, .41);
  });
  // ноги (сидя, уходят вперёд-вниз в кабину)
  [-1, 1].forEach(s => {
    box(g, .13, .14, .42, suit, s * .11, .015, .18, .12, 0, 0);
    box(g, .11, .2, .13, suit, s * .11, -.1, .36, .5, 0, 0);
  });
  return g;
}

export async function createMi24GLB(url = 'assets/models/mil_mi-24v_hind.glb') {
  const gltf = await new GLTFLoader().loadAsync(url);
  const src = gltf.scene;
  src.updateMatrixWorld(true);
  const meshes = [];
  src.traverse(o => { if (o.isMesh) meshes.push(o); });
  const root = new THREE.Group(); root.name = 'Mi-24V';
  const model = new THREE.Group(); model.name = 'Mi24Model'; root.add(model);
  const find = key => meshes.find(m => (m.name || '').includes(key));
  const mainRotorM = find('rotor_stop');
  const tailRotorM = find('vint_rul_stop');
  const turretM = find('turel_gun');
  const gunM = find('gun_jkb_12_7_16');
  const glassM = find('steklo');
  const missileMs = meshes.filter(m => m.name.includes('ptur_shturm_0'));
  const podMs = meshes.filter(m => m.name.includes('blok_nurs'));
  const animated = new Set([mainRotorM, tailRotorM, turretM, gunM].filter(Boolean));

  // 1) все статичные детали — в систему координат корня модели
  for (const m of meshes) {
    if (animated.has(m) || m === glassM) continue;
    const geo = m.geometry.clone(); geo.applyMatrix4(m.matrixWorld);
    const nm = new THREE.Mesh(geo, m.material);
    nm.name = m.name; nm.castShadow = true; nm.receiveShadow = true;
    model.add(nm);
  }
  // материалы: стекло делаем видимым (в исходнике alpha 0.017), текстуры сохраняем
  for (const m of meshes) {
    m.material.side = THREE.DoubleSide;
    if (m === glassM) {
      m.material.transparent = true; m.material.opacity = .26; m.material.depthWrite = false;
      m.material.roughness = .12; m.material.metalness = .35; m.material.color = new THREE.Color(0x7d9c8c);
      const gg = m.geometry.clone(); gg.applyMatrix4(m.matrixWorld);
      const gm = new THREE.Mesh(gg, m.material); gm.name = 'Mi24Glass'; gm.renderOrder = 4;
      gm.castShadow = false; gm.receiveShadow = false; gm.raycast = () => {};
      model.add(gm);
    }
  }
  // 2) несущий винт: центр вращения (0, 3.46, 0)
  const rotorPivot = new THREE.Vector3(0, 3.46, 0);
  const rotor = new THREE.Group(); rotor.position.copy(rotorPivot); rotor.name = 'MainRotor';
  if (mainRotorM) {
    const geo = mainRotorM.geometry.clone(); geo.applyMatrix4(mainRotorM.matrixWorld); geo.translate(-rotorPivot.x, -rotorPivot.y, -rotorPivot.z);
    const mm = new THREE.Mesh(geo, mainRotorM.material); mm.castShadow = true; rotor.add(mm);
    // полупрозрачный диск вращения для эффекта «смаза»
    const disc = new THREE.Mesh(new THREE.RingGeometry(1.6, 8.35, 40, 1), new THREE.MeshBasicMaterial({ color: 0x1a1d18, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
    disc.rotation.x = -Math.PI / 2; disc.position.y = .03; disc.name = 'RotorDisc'; rotor.add(disc); rotor.userData.disc = disc;
  }
  model.add(rotor);

  // 3) рулевой винт: центр (0.46, 3.60, -10.55), ось X
  const tailPivot = new THREE.Vector3(.46, 3.60, -10.55);
  const tailRotor = new THREE.Group(); tailRotor.position.copy(tailPivot); tailRotor.name = 'TailRotor';
  if (tailRotorM) {
    const geo = tailRotorM.geometry.clone(); geo.applyMatrix4(tailRotorM.matrixWorld); geo.translate(-tailPivot.x, -tailPivot.y, -tailPivot.z);
    const mm = new THREE.Mesh(geo, tailRotorM.material); mm.castShadow = true; tailRotor.add(mm);
  }
  model.add(tailRotor);

  // 4) башня с пулемётом (ЯкБ-12,7): поворот по Y и наклон по X
  const turretPivot = new THREE.Vector3(0, 1.0, 5.55);
  const gunPivot = new THREE.Vector3(0, .985, 5.72);
  const turretYaw = new THREE.Group(); turretYaw.position.copy(turretPivot); turretYaw.name = 'TurretYaw';
  if (turretM) {
    const geo = turretM.geometry.clone(); geo.applyMatrix4(turretM.matrixWorld); geo.translate(-turretPivot.x, -turretPivot.y, -turretPivot.z);
    const mm = new THREE.Mesh(geo, turretM.material); mm.castShadow = true; mm.name = 'Turret'; turretYaw.add(mm);
  }
  const gunPitch = new THREE.Group(); gunPitch.position.copy(gunPivot).sub(turretPivot); gunPitch.name = 'GunPitch';
  if (gunM) {
    const geo = gunM.geometry.clone(); geo.applyMatrix4(gunM.matrixWorld); geo.translate(-gunPivot.x, -gunPivot.y, -gunPivot.z);
    const mm = new THREE.Mesh(geo, gunM.material); mm.castShadow = true; mm.name = 'Gun'; gunPitch.add(mm);
  }
  turretYaw.add(gunPitch); model.add(turretYaw);

  // 5) два пилота: передняя (нижняя) кабина — стрелок-оператор, задняя (верхняя) — командир экипажа
  const pilotFront = new THREE.Group(); pilotFront.name = 'PilotGunner'; pilotFront.position.set(0, 1.47, 4.72);
  const frontModel = buildPilot(0x4a5540, 0x343f2e); pilotFront.add(frontModel);
  const pilotRear = new THREE.Group(); pilotRear.name = 'PilotCommander'; pilotRear.position.set(0, 2.06, 2.28);
  const rearModel = buildPilot(0x444f3e, 0x2f392b); pilotRear.add(rearModel);
  model.add(pilotFront, pilotRear);
  // хитбоксы пилотов (для пуль) — голова и корпус
  const pilotHitMeshes = [];
  const addPilotHit = (group, part, x, y, z, r) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshBasicMaterial({ visible: false }));
    m.position.set(x, y, z); m.userData.heliPart = 'pilot'; m.userData.pilot = part; group.add(m); pilotHitMeshes.push(m);
  };
  addPilotHit(pilotFront, 'gunner', 0, .55, 0, .25); addPilotHit(pilotFront, 'gunner', 0, .2, .05, .3);
  addPilotHit(pilotRear, 'pilot', 0, .55, 0, .25); addPilotHit(pilotRear, 'pilot', 0, .2, .05, .3);

  // 6) слоты вооружения
  const missiles = missileMs.map(m => { const nm = model.getObjectByName(m.name); return nm; }).filter(Boolean);
  // (меши добавлены в model по имени)
  const hitMeshes = [];
  model.traverse(o => { if (o.isMesh) { o.userData.heliMesh = true; if (o.name && !o.name.includes('Glass') && o.name !== 'RotorDisc') hitMeshes.push(o); } });
  hitMeshes.push(...pilotHitMeshes);
  // точки выхода ракет из 4 блоков НУРС (в локальных координатах вертолёта)
  const podPositions = podMs.map(m => {
    const b = new THREE.Box3().setFromObject(m);
    const c = b.getCenter(new THREE.Vector3());
    return { name: m.name, x: c.x, y: c.y, z: b.max.z + .05 };
  });
  // если блоки не найдены — резервные позиции
  if (!podPositions.length) {
    [[2.38, .86, .15], [-2.38, .86, .15], [1.72, .95, .2], [-1.72, .95, .2]].forEach(([x, y, z]) => podPositions.push({ x, y, z }));
  }

  return {
    group: root, model, rotor, tailRotor, turretYaw, gunPitch,
    pilotFront, pilotRear, frontModel, rearModel, pilotHitMeshes,
    missiles, pods: podPositions, hitMeshes, isGLB: true, size: 17.5,
    gunMuzzleLocal: new THREE.Vector3(0, .96, 6.95),
    rotorDisc: rotor.userData.disc,
    attribution: { title: 'Mil Mi-24V Hind', author: 'Rhine_Lab_Muelsyse', license: 'CC-BY-NC-4.0' },
  };
}

// Процедурный резерв, если GLB недоступен (совместимый интерфейс)
export function createMi24Fallback() {
  const h = createMi24();
  const g = h.group;
  const turretYaw = new THREE.Group(); turretYaw.position.set(0, .6, 2.6);
  const gunPitch = new THREE.Group(); turretYaw.add(gunPitch);
  const pilotFront = new THREE.Group(); pilotFront.position.set(0, 1.3, 3.3); g.add(pilotFront); pilotFront.add(buildPilot());
  const pilotRear = new THREE.Group(); pilotRear.position.set(0, 1.95, 1.6); g.add(pilotRear); pilotRear.add(buildPilot());
  const pilotHitMeshes = [];
  const addPilotHit = (group, part, x, y, z, r) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshBasicMaterial({ visible: false }));
    m.position.set(x, y, z); m.userData.heliPart = 'pilot'; m.userData.pilot = part; group.add(m); pilotHitMeshes.push(m);
  };
  addPilotHit(pilotFront, 'gunner', 0, .5, 0, .34); addPilotHit(pilotFront, 'gunner', 0, .18, .02, .34);
  addPilotHit(pilotRear, 'pilot', 0, .5, 0, .34); addPilotHit(pilotRear, 'pilot', 0, .18, .02, .34);
  const hitMeshes = [...pilotHitMeshes];
  g.traverse(o => { if (o.isMesh) hitMeshes.push(o); });
  return {
    group: g, model: g, rotor: h.rotor, tailRotor: h.trHub, blades: h.blades, turretYaw, gunPitch,
    pilotFront, pilotRear, pilotHitMeshes, missiles: [], pods: [{ x: 2.25, y: -.66, z: .75 }, { x: -2.25, y: -.66, z: .75 }, { x: 1.15, y: -.66, z: .75 }, { x: -1.15, y: -.66, z: .75 }],
    hitMeshes, isGLB: false, size: 17.5, gunMuzzleLocal: new THREE.Vector3(0, -.6, 4.2), rotorDisc: null,
  };
}
