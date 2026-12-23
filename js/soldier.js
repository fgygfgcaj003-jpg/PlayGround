// ============================================================
// Солдаты: модульная модель с семью зонами поражения
// ============================================================
import * as THREE from 'three';

export const ZONE_KEYS = ['head', 'thorax', 'stomach', 'armL', 'armR', 'legL', 'legR'];
export const ZONE_NAMES = {
  head: 'ГОЛОВА', thorax: 'ГРУДЬ', stomach: 'ЖИВОТ',
  armL: 'ЛЕВАЯ РУКА', armR: 'ПРАВАЯ РУКА', legL: 'ЛЕВАЯ НОГА', legR: 'ПРАВАЯ НОГА',
};
export const ZONE_MULT = { head: 3.0, thorax: 1.0, stomach: .85, armL: .48, armR: .48, legL: .62, legR: .62 };
export const ZONE_BLEED = { head: .55, thorax: .42, stomach: .3, armL: .12, armR: .12, legL: .13, legR: .13 };

export function createBody(max = {}) {
  const base = { head: 100, thorax: 100, stomach: 80, armL: 60, armR: 60, legL: 70, legR: 70, ...max };
  const body = { max: { ...base }, cur: { ...base }, bleeding: {}, armor: 55, armorHead: 0 };
  ZONE_KEYS.forEach(k => body.bleeding[k] = 0);
  return body;
}

// общие геометрии
const G = {
  leg: new THREE.BoxGeometry(.185, .84, .22),
  boot: new THREE.BoxGeometry(.2, .16, .32),
  stomach: new THREE.BoxGeometry(.42, .28, .275),
  thorax: new THREE.BoxGeometry(.5, .48, .31),
  vest: new THREE.BoxGeometry(.53, .36, .35),
  head: new THREE.SphereGeometry(.152, 12, 10),
  helmet: new THREE.SphereGeometry(.178, 12, 8, 0, Math.PI * 2, 0, Math.PI * .56),
  arm: new THREE.BoxGeometry(.145, .62, .16),
  armband: new THREE.BoxGeometry(.16, .075, .175),
  chestPatch: new THREE.BoxGeometry(.15, .08, .025),
  backpack: new THREE.BoxGeometry(.37, .43, .19),
  packPocket: new THREE.BoxGeometry(.3, .18, .06),
  rifleBody: new THREE.BoxGeometry(.075, .105, .62),
  rifleBarrel: new THREE.CylinderGeometry(.022, .022, .46, 6),
  rifleStock: new THREE.BoxGeometry(.065, .13, .28),
  rifleWood: new THREE.BoxGeometry(.085, .085, .26),
  rifleMag: new THREE.BoxGeometry(.06, .23, .11),
  blob: new THREE.CircleGeometry(.58, 16),
  shoulder: new THREE.BoxGeometry(.16, .1, .24),
};

function texPatch(text, bg, fg, border) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 64; const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, 128, 64);
  x.strokeStyle = border; x.lineWidth = 6; x.strokeRect(3, 3, 122, 58);
  x.fillStyle = fg; x.font = '900 34px "Arial Narrow", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(text, 64, 35);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

const MAT = {
  skin: new THREE.MeshStandardMaterial({ color: 0xb1856c, roughness: .85 }),
  boot: new THREE.MeshStandardMaterial({ color: 0x181a18, roughness: .9 }),
  helmet: new THREE.MeshStandardMaterial({ color: 0x343c33, roughness: .72, metalness: .18 }),
  helmetBravo: new THREE.MeshStandardMaterial({ color: 0x54583c, roughness: .86, metalness: .08 }),
  vestAlpha: new THREE.MeshStandardMaterial({ color: 0x252d27, roughness: .9 }),
  vestBravo: new THREE.MeshStandardMaterial({ color: 0x6a6247, roughness: .92 }),
  pantsAlpha: new THREE.MeshStandardMaterial({ color: 0x3a4438, roughness: .96 }),
  pantsBravo: new THREE.MeshStandardMaterial({ color: 0x55563c, roughness: .96 }),
  sleeveAlpha: new THREE.MeshStandardMaterial({ color: 0x3f5244, roughness: .95 }),
  sleeveBravo: new THREE.MeshStandardMaterial({ color: 0x6c6a49, roughness: .95 }),
  bandAlpha: new THREE.MeshStandardMaterial({ color: 0x49a7ff, emissive: 0x1d6fb8, emissiveIntensity: .7, roughness: .6 }),
  bandBravo: new THREE.MeshStandardMaterial({ color: 0xf2c230, emissive: 0xa07a08, emissiveIntensity: .65, roughness: .65 }),
  patchAlpha: new THREE.MeshBasicMaterial({ map: texPatch('ДОЛГ', '#1c2b3a', '#e8f2fb', '#4b9fe0'), toneMapped: false }),
  patchBravo: new THREE.MeshBasicMaterial({ map: texPatch('ЗСУ', '#2b4f8f', '#ffe45c', '#ffd84a'), toneMapped: false }),
  pack: new THREE.MeshStandardMaterial({ color: 0x2e312b, roughness: .94 }),
  packBravo: new THREE.MeshStandardMaterial({ color: 0x4a4232, roughness: .94 }),
  gunMetal: new THREE.MeshStandardMaterial({ color: 0x1c1f21, roughness: .42, metalness: .65 }),
  gunWood: new THREE.MeshStandardMaterial({ color: 0x6a4529, roughness: .7, metalness: .05 }),
  gunPoly: new THREE.MeshStandardMaterial({ color: 0x222522, roughness: .72, metalness: .12 }),
  scope: new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: .35, metalness: .7 }),
  scopeGlass: new THREE.MeshStandardMaterial({ color: 0x2f6f8f, roughness: .1, metalness: .5, emissive: 0x0d2c3c, emissiveIntensity: .5 }),
  rpgTube: new THREE.MeshStandardMaterial({ color: 0x2b2e26, roughness: .55, metalness: .45 }),
  rpgWood: new THREE.MeshStandardMaterial({ color: 0x6d4a2b, roughness: .76 }),
  rpgWar: new THREE.MeshStandardMaterial({ color: 0x5f6a4a, roughness: .55, metalness: .3 }),
  blob: new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .34, depthWrite: false }),
  glove: new THREE.MeshStandardMaterial({ color: 0x1e2022, roughness: .9 }),
};

const TEAM_STYLE = {
  alpha: { sleeve: MAT.sleeveAlpha, pants: MAT.pantsAlpha, vest: MAT.vestAlpha, band: MAT.bandAlpha, patch: MAT.patchAlpha, pack: MAT.pack, helmet: MAT.helmet, wood: true },
  bravo: { sleeve: MAT.sleeveBravo, pants: MAT.pantsBravo, vest: MAT.vestBravo, band: MAT.bandBravo, patch: MAT.patchBravo, pack: MAT.packBravo, helmet: MAT.helmetBravo, wood: false },
};

/**
 * Создаёт группу бойца. Модель смотрит в +Z.
 * userData.zone у поражаемых мешей; всё остальное — декор.
 */
export function createSoldier(team = 'alpha', botRef = null) {
  const S = TEAM_STYLE[team] || TEAM_STYLE.alpha;
  const group = new THREE.Group();
  const hitMeshes = [];
  const zone = (mesh, key) => {
    mesh.userData.zone = key; mesh.userData.bot = botRef;
    hitMeshes.push(mesh); return mesh;
  };

  // ноги
  [-1, 1].forEach((s, i) => {
    const key = s < 0 ? 'legL' : 'legR';
    const leg = zone(new THREE.Mesh(G.leg, S.pants), key);
    leg.position.set(s * .118, .46, 0); group.add(leg);
    const boot = new THREE.Mesh(G.boot, MAT.boot); boot.position.set(s * .118, .09, .05); group.add(boot);
  });
  // живот
  const stomach = zone(new THREE.Mesh(G.stomach, S.pants), 'stomach'); stomach.position.set(0, 1.0, 0); group.add(stomach);
  // грудь / бронежилет
  const thorax = zone(new THREE.Mesh(G.vest, S.vest), 'thorax'); thorax.position.set(0, 1.36, 0); group.add(thorax);
  const chest = new THREE.Mesh(G.thorax, S.vest); chest.position.set(0, 1.34, 0); chest.scale.set(1.01, 1.03, .98); group.add(chest);
  // наплечники
  [-1, 1].forEach(s => { const sh = new THREE.Mesh(G.shoulder, S.vest); sh.position.set(s * .31, 1.52, 0); group.add(sh); });
  // нашивка на груди (ДОЛГ / ЗСУ) и второй шеврон на плече
  const patch = new THREE.Mesh(G.chestPatch, S.patch); patch.position.set(.1, 1.41, .182); patch.scale.set(1.35, 1.15, 1); group.add(patch);
  const patch2 = new THREE.Mesh(G.chestPatch, S.patch); patch2.position.set(-.34, 1.52, .02); patch2.rotation.y = -Math.PI / 2; patch2.scale.set(1.1, 1.0, 1); group.add(patch2);
  // голова
  const head = zone(new THREE.Mesh(G.head, MAT.skin), 'head'); head.position.set(0, 1.77, 0); group.add(head);
  const helmet = new THREE.Mesh(G.helmet, S.helmet); helmet.position.set(0, 1.8, 0); helmet.scale.set(1.04, 1.05, 1.08); group.add(helmet);
  // маска-балаклава (нижняя часть лица)
  const mask = new THREE.Mesh(new THREE.SphereGeometry(.146, 10, 6, 0, Math.PI * 2, Math.PI * .55, Math.PI * .45), MAT.glove); mask.position.set(0, 1.765, .012); group.add(mask);
  // руки (согнуты, держат винтовку)
  const armPivots = [];
  [-1, 1].forEach(s => {
    const key = s < 0 ? 'armL' : 'armR';
    const pivot = new THREE.Group(); pivot.position.set(s * .315, 1.5, .02); pivot.rotation.x = -1.08; pivot.rotation.z = -s * .2;
    const arm = zone(new THREE.Mesh(G.arm, S.sleeve), key); arm.position.set(0, -.3, 0); pivot.add(arm);
    const band = new THREE.Mesh(G.armband, S.band); band.position.set(0, -.14, 0); arm.add(band);
    const glove = new THREE.Mesh(G.glove, MAT.glove); glove.scale.set(.9, .35, .95); glove.position.set(0, -.62, 0); arm.add(glove);
    group.add(pivot); armPivots.push(pivot);
  });
  // рюкзак
  const pack = new THREE.Mesh(G.backpack, S.pack); pack.position.set(0, 1.38, -.245); group.add(pack);
  const pocket = new THREE.Mesh(G.packPocket, S.pack); pocket.position.set(0, 1.26, -.355); group.add(pocket);
  // винтовка (декор)
  const rifle = new THREE.Group(); rifle.position.set(.13, 1.37, .3); rifle.rotation.x = .04; rifle.rotation.z = -.05;
  const rb = new THREE.Mesh(G.rifleBody, MAT.gunMetal); rb.position.z = .18; rifle.add(rb);
  const rbarrel = new THREE.Mesh(G.rifleBarrel, MAT.gunMetal); rbarrel.rotation.x = Math.PI / 2; rbarrel.position.set(0, .02, .68); rifle.add(rbarrel);
  const rwood = new THREE.Mesh(G.rifleWood, MAT.gunWood); rwood.position.set(0, -.005, .48); rifle.add(rwood);
  const variant = (botRef && botRef.variant) || 'std';
  // у ВСУ тёмный полимерный приклад, у «Долга» — дерево; Скопы и ПБС согласно варианту
  const stockMat = (variant === 'scope' || variant === 'suppressor') ? MAT.gunPoly : (S.wood ? MAT.gunWood : MAT.gunPoly);
  const rstock = new THREE.Mesh(G.rifleStock, stockMat); rstock.position.set(0, -.03, -.25); rstock.rotation.x = -.14; rifle.add(rstock);
  const rmag = new THREE.Mesh(G.rifleMag, MAT.gunMetal); rmag.position.set(0, -.15, .22); rmag.rotation.x = .28; rifle.add(rmag);
  const rfore = new THREE.Mesh(G.rifleWood, stockMat); rfore.position.set(0, -.005, .42); rifle.add(rfore);
  if (variant === 'scope') {
    // оптический прицел 1П29 / коллиматор
    const sc = new THREE.Mesh(new THREE.CylinderGeometry(.042, .042, .3, 10), MAT.scope); sc.rotation.x = Math.PI / 2; sc.position.set(0, .16, .2); rifle.add(sc);
    const scF = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .06, 10), MAT.scope); scF.rotation.x = Math.PI / 2; scF.position.set(0, .16, .37); rifle.add(scF);
    const scB = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .05, 10), MAT.scope); scB.rotation.x = Math.PI / 2; scB.position.set(0, .16, .04); rifle.add(scB);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(.038, 10), MAT.scopeGlass); lens.position.set(0, .16, .402); rifle.add(lens);
    const mount = new THREE.Mesh(new THREE.BoxGeometry(.04, .08, .16), MAT.scope); mount.position.set(0, .115, .2); rifle.add(mount);
  } else if (variant === 'suppressor') {
    // прибор бесшумной стрельбы ПБС
    const pbs = new THREE.Mesh(new THREE.CylinderGeometry(.05, .047, .34, 12), MAT.gunMetal); pbs.rotation.x = Math.PI / 2; pbs.position.set(0, .012, .88); rifle.add(pbs);
    for (let i = 0; i < 3; i++) { const ring = new THREE.Mesh(new THREE.CylinderGeometry(.055, .055, .025, 12), MAT.scope); ring.rotation.x = Math.PI / 2; ring.position.set(0, .012, .78 + i * .09); rifle.add(ring); }
  }
  group.add(rifle);
  // РПГ-7 за спиной у гранатомётчиков
  if (variant === 'rpg') {
    const rpg = new THREE.Group();
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(.06, .07, 1.35, 10), MAT.rpgTube); tube.rotation.x = Math.PI / 2; rpg.add(tube);
    const bell = new THREE.Mesh(new THREE.CylinderGeometry(.095, .065, .26, 10), MAT.rpgTube); bell.rotation.x = Math.PI / 2; bell.position.z = .7; rpg.add(bell);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(.06, .16, .08), MAT.rpgWood); grip.position.set(0, -.12, .02); rpg.add(grip);
    const grip2 = new THREE.Mesh(new THREE.BoxGeometry(.06, .14, .07), MAT.rpgWood); grip2.position.set(0, -.12, .36); rpg.add(grip2);
    const war = new THREE.Mesh(new THREE.CylinderGeometry(.07, .045, .34, 10), MAT.rpgWar); war.rotation.x = Math.PI / 2; war.position.z = -.82; rpg.add(war);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(.075, 8, 6), MAT.rpgWar); tip.position.z = -1.0; tip.scale.z = 1.5; rpg.add(tip);
    rpg.position.set(-.12, 1.48, -.34); rpg.rotation.set(.25, .1, -.55); group.add(rpg);
  }
  // «блин» тени под ногами
  const blob = new THREE.Mesh(G.blob, MAT.blob); blob.rotation.x = -Math.PI / 2; blob.position.y = .025; blob.renderOrder = 1; group.add(blob);

  group.scale.setScalar(.97);
  return { group, hitMeshes, rifle, armPivots, muzzleLocal: new THREE.Vector3(.13, 1.4, 1.22) };
}

export function setSoldierOpacity(group, opacity) {
  group.traverse(o => { if (o.isMesh && o.material && o.material !== MAT.blob) { /* не меняем общие материалы */ } });
}
