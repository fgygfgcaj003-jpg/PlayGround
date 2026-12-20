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

const MAT = {
  skin: new THREE.MeshStandardMaterial({ color: 0xb1856c, roughness: .85 }),
  boot: new THREE.MeshStandardMaterial({ color: 0x181a18, roughness: .9 }),
  helmet: new THREE.MeshStandardMaterial({ color: 0x3b433b, roughness: .72, metalness: .18 }),
  vestAlpha: new THREE.MeshStandardMaterial({ color: 0x35463a, roughness: .88 }),
  vestBravo: new THREE.MeshStandardMaterial({ color: 0x4d342c, roughness: .9 }),
  pantsAlpha: new THREE.MeshStandardMaterial({ color: 0x475240, roughness: .96 }),
  pantsBravo: new THREE.MeshStandardMaterial({ color: 0x5a4338, roughness: .96 }),
  sleeveAlpha: new THREE.MeshStandardMaterial({ color: 0x566c78, roughness: .95 }),
  sleeveBravo: new THREE.MeshStandardMaterial({ color: 0x844b3e, roughness: .95 }),
  bandAlpha: new THREE.MeshStandardMaterial({ color: 0x49a7ff, emissive: 0x1d6fb8, emissiveIntensity: .7, roughness: .6 }),
  bandBravo: new THREE.MeshStandardMaterial({ color: 0xff5a4a, emissive: 0xa02416, emissiveIntensity: .7, roughness: .6 }),
  pack: new THREE.MeshStandardMaterial({ color: 0x3a3b32, roughness: .94 }),
  packBravo: new THREE.MeshStandardMaterial({ color: 0x40332c, roughness: .94 }),
  gunMetal: new THREE.MeshStandardMaterial({ color: 0x1c1f21, roughness: .42, metalness: .65 }),
  gunWood: new THREE.MeshStandardMaterial({ color: 0x6a4529, roughness: .7, metalness: .05 }),
  blob: new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .34, depthWrite: false }),
  glove: new THREE.MeshStandardMaterial({ color: 0x1e2022, roughness: .9 }),
};

const TEAM_STYLE = {
  alpha: { sleeve: MAT.sleeveAlpha, pants: MAT.pantsAlpha, vest: MAT.vestAlpha, band: MAT.bandAlpha, pack: MAT.pack, helmet: MAT.helmet },
  bravo: { sleeve: MAT.sleeveBravo, pants: MAT.pantsBravo, vest: MAT.vestBravo, band: MAT.bandBravo, pack: MAT.packBravo, helmet: MAT.helmet },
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
  // нашивка на груди
  const patch = new THREE.Mesh(G.chestPatch, S.band); patch.position.set(.13, 1.43, .18); group.add(patch);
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
  const rstock = new THREE.Mesh(G.rifleStock, MAT.gunWood); rstock.position.set(0, -.03, -.25); rstock.rotation.x = -.14; rifle.add(rstock);
  const rmag = new THREE.Mesh(G.rifleMag, MAT.gunMetal); rmag.position.set(0, -.15, .22); rmag.rotation.x = .28; rifle.add(rmag);
  group.add(rifle);
  // «блин» тени под ногами
  const blob = new THREE.Mesh(G.blob, MAT.blob); blob.rotation.x = -Math.PI / 2; blob.position.y = .025; blob.renderOrder = 1; group.add(blob);

  group.scale.setScalar(.97);
  return { group, hitMeshes, rifle, armPivots, muzzleLocal: new THREE.Vector3(.13, 1.4, 1.22) };
}

export function setSoldierOpacity(group, opacity) {
  group.traverse(o => { if (o.isMesh && o.material && o.material !== MAT.blob) { /* не меняем общие материалы */ } });
}
