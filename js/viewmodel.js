// ============================================================
// Оружие от первого лица: АК-74М и ПМ, руки оператора, вспышка
// ============================================================
import * as THREE from 'three';
import { createRPG7 } from './vehicles.js';

const M = {
  metal: new THREE.MeshStandardMaterial({ color: 0x202326, roughness: .38, metalness: .72 }),
  metalDark: new THREE.MeshStandardMaterial({ color: 0x121416, roughness: .46, metalness: .65 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x7a4a25, roughness: .62, metalness: .04 }),
  bake: new THREE.MeshStandardMaterial({ color: 0x4b2d22, roughness: .55, metalness: .08 }),
  sleeve: new THREE.MeshStandardMaterial({ color: 0x455a4b, roughness: .95 }),
  sleeveCamo: new THREE.MeshStandardMaterial({ color: 0x35463b, roughness: .96 }),
  glove: new THREE.MeshStandardMaterial({ color: 0x1c1e20, roughness: .88 }),
  glovePad: new THREE.MeshStandardMaterial({ color: 0x2e2f2c, roughness: .8 }),
  band: new THREE.MeshStandardMaterial({ color: 0x2f7bb8, emissive: 0x113a5e, emissiveIntensity: .35, roughness: .8 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xc9a042, roughness: .35, metalness: .85 }),
};

function add(g, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); g.add(m); return m;
}

function buildAK() {
  const g = new THREE.Group();
  // ствольная коробка и крышка
  add(g, new THREE.BoxGeometry(.066, .078, .36), M.metal, 0, 0, -.05);
  add(g, new THREE.BoxGeometry(.071, .038, .29), M.metalDark, 0, .045, -.045);
  add(g, new THREE.BoxGeometry(.03, .018, .07), M.metal, 0, .064, -.17); // целик
  add(g, new THREE.BoxGeometry(.008, .05, .014), M.metal, 0, .075, -.675); // мушка
  add(g, new THREE.BoxGeometry(.034, .02, .026), M.metal, 0, .063, -.675);
  add(g, new THREE.BoxGeometry(.03, .028, .12), M.metal, 0, .036, -.345); // газовая трубка
  // цевьё
  add(g, new THREE.BoxGeometry(.074, .066, .24), M.wood, 0, -.004, -.32);
  add(g, new THREE.BoxGeometry(.08, .022, .17), M.wood, 0, .023, -.33);
  // ствол и дульный тормоз
  const barrel = add(g, new THREE.CylinderGeometry(.012, .012, .38, 10), M.metalDark, 0, .008, -.57, Math.PI / 2);
  add(g, new THREE.CylinderGeometry(.023, .025, .075, 10), M.metal, 0, .008, -.77, Math.PI / 2);
  add(g, new THREE.CylinderGeometry(.028, .028, .022, 10), M.metalDark, 0, .008, -.732, Math.PI / 2);
  // магазин (две секции с изгибом)
  add(g, new THREE.BoxGeometry(.044, .11, .085), M.bake, 0, -.095, -.115, -.16);
  add(g, new THREE.BoxGeometry(.042, .09, .08), M.bake, 0, -.175, -.092, -.42);
  // рукоятка и спусковая скоба
  add(g, new THREE.BoxGeometry(.04, .11, .052), M.bake, 0, -.09, .068, .28);
  add(g, new THREE.BoxGeometry(.016, .012, .07), M.metalDark, 0, -.062, .018);
  add(g, new THREE.BoxGeometry(.01, .03, .012), M.metalDark, 0, -.043, .05);
  // приклад
  add(g, new THREE.BoxGeometry(.046, .068, .25), M.wood, 0, -.012, .245);
  add(g, new THREE.BoxGeometry(.052, .105, .028), M.metalDark, 0, -.024, .372);
  add(g, new THREE.BoxGeometry(.02, .02, .05), M.metal, .0, .015, .19);
  // антабка
  add(g, new THREE.BoxGeometry(.012, .035, .018), M.metalDark, 0, -.05, .33);
  // правая рука на рукоятке
  add(g, new THREE.BoxGeometry(.07, .085, .095), M.glove, .008, -.105, .095, .22);
  add(g, new THREE.BoxGeometry(.026, .065, .075), M.glovePad, -.025, -.075, .07, .25, 0, .12);
  add(g, new THREE.BoxGeometry(.085, .08, .3), M.sleeve, .09, -.2, .2, .34, -.18, -.05);
  add(g, new THREE.BoxGeometry(.09, .086, .07), M.sleeveCamo, .055, -.15, .12, .34, -.18, -.05);
  add(g, new THREE.BoxGeometry(.076, .07, .18), M.sleeve, .15, -.33, .38, .38, -.24, -.08);
  // левая рука на цевье
  add(g, new THREE.BoxGeometry(.08, .075, .13), M.glove, -.018, -.072, -.35, .12, .08, .18);
  add(g, new THREE.BoxGeometry(.025, .04, .12), M.glovePad, .02, -.032, -.37, 0, .1, 0);
  add(g, new THREE.BoxGeometry(.09, .082, .3), M.sleeve, -.13, -.2, -.23, .26, .5, .3);
  add(g, new THREE.BoxGeometry(.066, .052, .05), M.band, -.075, -.135, -.17, .26, .5, .3);
  add(g, new THREE.BoxGeometry(.08, .078, .2), M.sleeve, -.23, -.31, -.06, .34, .62, .35);
  return g;
}

function buildPM() {
  const g = new THREE.Group();
  add(g, new THREE.BoxGeometry(.034, .042, .175), M.metal, 0, .012, -.045);
  add(g, new THREE.BoxGeometry(.028, .026, .18), M.metalDark, 0, -.016, -.035);
  add(g, new THREE.CylinderGeometry(.008, .008, .028, 8), M.metalDark, 0, .012, -.14, Math.PI / 2);
  add(g, new THREE.BoxGeometry(.006, .018, .012), M.metal, 0, .036, -.12);
  add(g, new THREE.BoxGeometry(.02, .012, .015), M.metal, 0, .036, .025);
  add(g, new THREE.BoxGeometry(.032, .105, .055), M.bake, 0, -.07, .045, .23);
  add(g, new THREE.BoxGeometry(.012, .012, .06), M.metalDark, 0, -.045, -.02);
  add(g, new THREE.BoxGeometry(.008, .026, .01), M.metalDark, 0, -.028, .012);
  // правая рука
  add(g, new THREE.BoxGeometry(.066, .09, .08), M.glove, .008, -.065, .06, .24);
  add(g, new THREE.BoxGeometry(.03, .06, .07), M.glovePad, -.024, -.04, .03, .2, 0, .15);
  add(g, new THREE.BoxGeometry(.08, .075, .25), M.sleeve, .08, -.17, .15, .3, -.16, -.05);
  add(g, new THREE.BoxGeometry(.088, .08, .065), M.sleeveCamo, .05, -.12, .085, .3, -.16, -.05);
  // левая поддерживающая рука
  add(g, new THREE.BoxGeometry(.07, .07, .085), M.glove, -.015, -.07, .045, .1, 0, .2);
  add(g, new THREE.BoxGeometry(.078, .072, .22), M.sleeve, -.075, -.17, .13, .25, .38, .36);
  add(g, new THREE.BoxGeometry(.055, .045, .042), M.band, -.05, -.125, .11, .25, .38, .36);
  return g;
}

function texMuzzle() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128; const x = c.getContext('2d');
  x.translate(64, 64);
  const g = x.createRadialGradient(0, 0, 2, 0, 0, 60);
  g.addColorStop(0, 'rgba(255,255,240,1)'); g.addColorStop(.22, 'rgba(255,230,150,.95)'); g.addColorStop(.55, 'rgba(255,150,50,.55)'); g.addColorStop(1, 'rgba(255,90,20,0)');
  x.fillStyle = g;
  for (let i = 0; i < 9; i++) {
    x.save(); x.rotate(i / 9 * Math.PI * 2 + (i % 2) * .2);
    x.beginPath(); x.moveTo(0, -8); x.lineTo(18 + (i % 3) * 8, 0); x.lineTo(0, 8); x.closePath(); x.fill(); x.restore();
  }
  x.beginPath(); x.arc(0, 0, 27, 0, 6.283); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function createViewmodel(camera) {
  const root = new THREE.Group(); root.name = 'Viewmodel'; camera.add(root);
  const ak = new THREE.Group(); ak.add(buildAK()); root.add(ak);
  const pm = new THREE.Group(); pm.add(buildPM()); root.add(pm);
  const rpg = new THREE.Group(); rpg.name = 'ViewRPG';
  const rpgModel = createRPG7(true); rpgModel.scale.setScalar(.62); rpgModel.rotation.y = Math.PI; rpgModel.position.set(.02, -.03, .06);
  rpg.add(rpgModel);
  const rpgHand = new THREE.Group();
  add(rpgHand, new THREE.BoxGeometry(.07, .085, .085), M.glove, .010, -.09, .12, .22);
  add(rpgHand, new THREE.BoxGeometry(.08, .08, .26), M.sleeve, .075, -.18, .23, .32, -.16, -.05);
  add(rpgHand, new THREE.BoxGeometry(.07, .075, .12), M.glove, -.01, -.09, -.15, .12, .08, .18);
  add(rpgHand, new THREE.BoxGeometry(.085, .08, .28), M.sleeve, -.13, -.18, -.05, .28, .42, .3);
  rpg.add(rpgHand);
  root.add(rpg);
  pm.visible = false; rpg.visible = false;
  const muzzleTex = texMuzzle();
  const flashMat = new THREE.MeshBasicMaterial({ map: muzzleTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side: THREE.DoubleSide, toneMapped: false });
  const flash = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), flashMat);
  flash.position.set(0, .01, -.84); flash.scale.setScalar(.0001); flash.renderOrder = 999; ak.add(flash);
  const flash2 = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), flashMat.clone());
  flash2.position.set(0, .01, -.84); flash2.rotation.y = Math.PI / 2; flash2.scale.setScalar(.0001); flash2.renderOrder = 999; ak.add(flash2);
  const rpgFlash = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), flashMat.clone());
  rpgFlash.position.set(0, .02, -1.15); rpgFlash.scale.setScalar(.0001); rpgFlash.renderOrder = 999; rpg.add(rpgFlash);
  const light = new THREE.PointLight(0xffb060, 0, 9, 2); light.position.set(.1, .02, -.9); root.add(light);

  // «фонарик» для подсветки оружия
  const fill = new THREE.PointLight(0xffe2bd, .55, 2.4, 2); fill.position.set(.25, .25, .05); camera.add(fill);

  // лёгкие гильзы (пул)
  const casings = [];
  const caseGeo = new THREE.CylinderGeometry(.008, .008, .034, 6);
  for (let i = 0; i < 10; i++) {
    const c = new THREE.Mesh(caseGeo, M.brass); c.visible = false; camera.add(c);
    casings.push({ mesh: c, life: 0, vel: new THREE.Vector3(), pos: new THREE.Vector3(), rot: new THREE.Vector3() });
  }

  let flashT = 0;
  let casingIdx = 0;

  const vm = {
    root, ak, pm, rpg, rpgModel, flash, flash2, rpgFlash, light, fill, casings,
    weapon: 'ak',
    flashTime: 0,
    setWeapon(w) {
      vm.weapon = w;
      ak.visible = w === 'ak'; pm.visible = w === 'pm'; rpg.visible = w === 'rpg';
      flashT = 0; flash.scale.setScalar(.0001); flash2.scale.setScalar(.0001); rpgFlash.scale.setScalar(.0001);
      flashMat.opacity = 0; flash2.material.opacity = 0; rpgFlash.material.opacity = 0; light.intensity = 0;
    },
    fireFlash() {
      flashT = .055; vm.flashTime = .055;
      if (vm.weapon === 'rpg') {
        rpgFlash.rotation.z = Math.random() * Math.PI;
        const rs = .24 + Math.random() * .1;
        rpgFlash.scale.setScalar(rs); rpgFlash.material.opacity = 1;
        flashMat.opacity = 0; flash2.material.opacity = 0;
        light.intensity = 5.5;
        return;
      }
      flash.rotation.z = Math.random() * Math.PI;
      const s = .28 + Math.random() * .16;
      flash.scale.setScalar(s); flash2.scale.setScalar(s * .85);
      flashMat.opacity = 1; flash2.material.opacity = 1;
      rpgFlash.material.opacity = 0; rpgFlash.scale.setScalar(.0001);
      light.intensity = 5.5;
    },
    ejectCasing() {
      const c = casings[casingIdx++ % casings.length];
      c.life = .7; c.mesh.visible = true;
      c.pos.set(.03 + Math.random() * .05, -.02, -.1);
      c.vel.set(.7 + Math.random() * .7, .9 + Math.random() * .7, .25 + Math.random() * .4);
      c.rot.set(Math.random() * 8, Math.random() * 8, Math.random() * 8);
    },
    update(dt) {
      if (flashT > 0) {
        flashT -= dt;
        const k = Math.max(0, flashT / .055);
        flashMat.opacity = k; flash2.material.opacity = k; rpgFlash.material.opacity = k;
        light.intensity = 5.5 * k;
        if (flashT <= 0) { flash.scale.setScalar(.0001); flash2.scale.setScalar(.0001); rpgFlash.scale.setScalar(.0001); light.intensity = 0; }
      }
      for (const c of casings) {
        if (c.life <= 0) continue;
        c.life -= dt;
        c.vel.y -= 6.5 * dt;
        c.pos.addScaledVector(c.vel, dt);
        c.rot.x += 14 * dt; c.rot.y += 9 * dt;
        // камера смотрит в -Z: гильзы летят в локальных координатах камеры, поэтому инвертируем X для правдоподобия
        c.mesh.position.copy(c.pos);
        c.mesh.rotation.set(c.rot.x, c.rot.y, c.rot.z);
        if (c.life <= 0) c.mesh.visible = false;
      }
    }
  };
  return vm;
}
