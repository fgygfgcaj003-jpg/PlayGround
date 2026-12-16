// GLTF road-sign pack loader (public/signs — "Modular Russian Road Signs Pack
// (URBAN)" by Unka II, CC-BY-4.0). Each top-level node of the Sketchfab scene
// is a complete sign assembly (face + metal back + pole). We clone and
// normalise the ones that match game signs so the simulation's sign types are
// drawn with the author's real models, keeping the procedural fallback for
// signs that are not in the pack (traffic lights, speed-limit numbers, STOP).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// game sign id -> node name inside the RootNode of scene.gltf
export const SIGN_NODES = {
  noentry: 'NoEntry',
  noleft: 'NoLeft',
  noright: 'NoRight',
  noturn: 'NoTurn',
  oneway: 'oneWay',
  noparking: 'NoParking',
  notrucks: 'NoTrucks',
  novehicles: 'novehicles',
  parking: 'Parking',
  speedbump: 'SpeedBump',
  children: 'Children',
  hospitalSign: 'Hospital',
  bussign: 'BusStop',
  tramsign: 'TramStop',
  disabled: '_diasbledpeople',
  gasSign: 'GAS',
  main: 'MainRoad',
  yield: 'Plane.002',
  crosswalk: 'RoadCrossing',
  roadworks: 'Obstacle',
  nostopping: 'NoStoppng',
  roundtraffic: 'RoundTraffic',
  goStraight: 'GoStraight',
  turnright: 'TurnRight',
  yard: 'Yard',
  underground: 'Underground',
};

// Normalised height of the whole assembly in metres; wide plates scale down a
// little so signs stay readable but never tower over the road.
const TARGET_HEIGHT = {
  main: 2.85, crosswalk: 2.55, children: 2.55, roadworks: 2.55, underground: 2.55,
  yard: 2.55, parking: 2.45, gasSign: 2.55, bussign: 2.55, tramsign: 2.55,
  disabled: 2.45, hospitalSign: 2.45, yield: 2.55, speedbump: 2.45,
};
const DEFAULT_HEIGHT = 2.5;

const cache = new Map(); // signId -> { template, size, box }

function prepTemplate(source) {
  const wrapper = new THREE.Group();
  const inner = new THREE.Group();
  wrapper.add(inner);
  const clone = source.clone(true);
  inner.add(clone);
  wrapper.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(wrapper);
  if (box.isEmpty()) return null;
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  wrapper.remove(inner);
  // Build a clean normalised template: feet at y=0, centred on x/z, height 1.
  const height = Math.max(0.01, size.y);
  inner.position.set(-center.x, -box.min.y, -center.z);
  inner.scale.setScalar(1 / height);
  wrapper.add(inner);
  wrapper.updateMatrixWorld(true);
  wrapper.traverse(o => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = false;
      if (o.material) {
        o.material.shadowSide = THREE.DoubleSide;
        // Texture repeats/clamp are already configured by GLTFLoader.
      }
    }
  });
  const normBox = new THREE.Box3().setFromObject(wrapper);
  const normSize = normBox.getSize(new THREE.Vector3());
  return { template: wrapper, size: normSize };
}

export async function loadSignModels(url = null) {
  const href = url || new URL('signs/scene.gltf', document.baseURI).href;
  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync(href);
  const root = gltf.scene.getObjectByName('RootNode') || gltf.scene;
  root.updateMatrixWorld(true);
  let loaded = 0;
  for (const [signId, nodeName] of Object.entries(SIGN_NODES)) {
    const src = root.getObjectByName(nodeName);
    if (!src) continue;
    const prep = prepTemplate(src);
    if (!prep) continue;
    cache.set(signId, prep);
    loaded++;
  }
  if (!loaded) throw new Error('Sign GLTF has no matching nodes');
  return { loaded, total: Object.keys(SIGN_NODES).length };
}

export function hasSignModel(signId) { return cache.has(signId); }

// Returns a fresh Group with the normalised sign model, feet at y=0 and face
// looking towards +Z (same convention as the procedural posters in road3d).
export function createSignInstance(signId) {
  const entry = cache.get(signId);
  if (!entry) return null;
  const g = new THREE.Group();
  const model = entry.template.clone(true);
  const h = TARGET_HEIGHT[signId] || DEFAULT_HEIGHT;
  model.scale.setScalar(h);
  g.add(model);
  // Native pack faces are authored looking along +Z after the Sketchfab root
  // transform; keep the face turned towards +Z so callers only set rotation.y.
  g.userData.sign = signId;
  g.userData.height = h;
  g.userData.width = entry.size.x * h;
  return g;
}
