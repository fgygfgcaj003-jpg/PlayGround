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
  yield: 'Plane002', // GLTFLoader strips dots from node names
  crosswalk: 'RoadCrossing',
  roadworks: 'Obstacle',
  nostopping: 'NoStoppng',
  roundtraffic: 'RoundTraffic',
  goStraight: 'GoStraight',
  turnright: 'TurnRight',
  yard: 'Yard',
  underground: 'Underground',
};

// The Sketchfab pack stores each sign as a separate plate (the poles are
// separate nodes), so the loader normalises a plate to height 1 and the road
// renderer mounts it on a procedural pole. These are the real-world plate
// heights in metres; very wide plates are capped by width below.
const TARGET_HEIGHT = {
  main: 1.0, crosswalk: 1.0, children: 1.0, roadworks: 1.08, underground: 1.0,
  yard: 1.08, parking: 0.98, gasSign: 1.08, bussign: 1.08, tramsign: 1.08,
  disabled: 0.86, hospitalSign: 1.08, yield: 1.0, speedbump: 0.98,
};
const DEFAULT_HEIGHT = 1.0;
const MAX_PLATE_WIDTH = 0.98;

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
  // Translate in the inner group and scale in a parent group, so the offset is
  // scaled together with the geometry (scaling `inner` itself would shrink its
  // own translation by the same factor and leave the plate far from the pole).
  const height = Math.max(0.01, size.y);
  inner.position.set(-center.x, -box.min.y, -center.z);
  const norm = new THREE.Group();
  norm.scale.setScalar(1 / height);
  norm.add(inner);
  wrapper.add(norm);
  wrapper.updateMatrixWorld(true);
  wrapper.traverse(o => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = false;
      // Clones share these geometries with the cached template, so the city
      // renderer must not dispose them when a road rebuild happens.
      o.userData.sharedGeometry = true;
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
    const src = root.getObjectByName(nodeName) || root.getObjectByName(nodeName.replace(/[^\w]/g, '_'));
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
  const wanted = TARGET_HEIGHT[signId] || DEFAULT_HEIGHT;
  // Keep very wide plates from towering over the road. `entry.size` is the
  // normalised bounding box, so width scales exactly with the plate height.
  const h = Math.min(wanted, MAX_PLATE_WIDTH / Math.max(0.2, entry.size.x));
  model.scale.setScalar(h);
  g.add(model);
  // The pack plates are authored in local XY with the face pointing at +Z.
  // The road renderer only has to rotate the group around Y.
  g.userData.sign = signId;
  g.userData.height = h;
  g.userData.width = entry.size.x * h;
  g.userData.depth = entry.size.z * h;
  return g;
}
