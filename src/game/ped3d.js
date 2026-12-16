import * as THREE from 'three';

// Small stylised pedestrian with a gentle walk cycle. Local +X is forward so
// the same heading convention as vehicles works (rotation.y = -yaw).

const COATS = [0x3c5a7c, 0x7a3f3a, 0x3f6b54, 0x5c4b72, 0x8c6a3d, 0x44515a, 0x9a4a63, 0x2f6f7c];
const geoCache = new Map();
let matsCache = null;

function geo(key, make) {
  if (!geoCache.has(key)) geoCache.set(key, make());
  return geoCache.get(key);
}
function getMats() {
  if (matsCache) return matsCache;
  matsCache = {
    skin: new THREE.MeshStandardMaterial({ color: 0xe3b38d, roughness: 0.82 }),
    hair: new THREE.MeshStandardMaterial({ color: 0x3a2a20, roughness: 0.9 }),
    legs: new THREE.MeshStandardMaterial({ color: 0x2f3742, roughness: 0.86 }),
    shoes: new THREE.MeshStandardMaterial({ color: 0x1d2024, roughness: 0.8 }),
    coats: COATS.map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 })),
  };
  return matsCache;
}

export function createPedestrianMesh(ped) {
  const M = getMats();
  const g = new THREE.Group();
  const coat = M.coats[(ped.color || 0) % M.coats.length];
  const body = geo('ped:body', () => new THREE.CapsuleGeometry(0.21, 0.46, 4, 8));
  const head = geo('ped:head', () => new THREE.IcosahedronGeometry(0.16, 1));
  const hair = geo('ped:hair', () => new THREE.SphereGeometry(0.168, 9, 6, 0, Math.PI * 2, 0, Math.PI * 0.56));
  const legGeo = geo('ped:leg', () => new THREE.BoxGeometry(0.13, 0.62, 0.15));
  const armGeo = geo('ped:arm', () => new THREE.BoxGeometry(0.11, 0.5, 0.12));

  const torso = new THREE.Mesh(body, coat);
  torso.position.y = 1.08; torso.castShadow = true; g.add(torso);
  const hd = new THREE.Mesh(head, M.skin);
  hd.position.y = 1.58; hd.castShadow = true; g.add(hd);
  const hr = new THREE.Mesh(hair, M.hair);
  hr.position.y = 1.6; g.add(hr);

  const legs = [];
  for (const z of [-0.09, 0.09]) {
    const pivot = new THREE.Group();
    pivot.position.set(0, 0.76, z);
    const leg = new THREE.Mesh(legGeo, M.legs);
    leg.position.y = -0.31; leg.castShadow = true;
    pivot.add(leg);
    const shoe = new THREE.Mesh(geo('ped:shoe', () => new THREE.BoxGeometry(0.24, 0.1, 0.15)), M.shoes);
    shoe.position.set(0.04, -0.65, 0); pivot.add(shoe);
    g.add(pivot); legs.push(pivot);
  }
  const arms = [];
  for (const z of [-0.28, 0.28]) {
    const pivot = new THREE.Group();
    pivot.position.set(0, 1.28, z);
    const arm = new THREE.Mesh(armGeo, coat);
    arm.position.y = -0.22; arm.castShadow = true;
    pivot.add(arm);
    g.add(pivot); arms.push(pivot);
  }
  g.userData.legs = legs;
  g.userData.arms = arms;
  return g;
}
