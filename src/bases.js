import * as THREE from 'three';
import { terrainHeight, clamp } from './util.js';
import {
  buildHangar, buildControlTower, buildWarehouse, buildBarracks, buildTent, buildWatchtower,
  buildRadar, buildFuelTank, buildCrane, buildSandbagWall, buildSandbagRing, buildPier, buildBridge,
  buildHelipad, buildFlag, buildCrateStack, buildHedgehog, buildTankTrap, buildHut, buildObservationPost,
  buildShipwreck, buildRunway, buildVillage
} from './props.js';
import { buildCarrier } from './carrier.js';
import { buildContainer, buildJet, buildBoat } from './models.js';

function seaPoint(cx, cz, angle, minDepth = 3.0, maxDist = 600) {
  for (let d = 20; d < maxDist; d += 6) {
    const x = cx + Math.cos(angle) * d, z = cz + Math.sin(angle) * d;
    if (terrainHeight(x, z) < -minDepth) {
      // face away from the shore, out toward open water
      const yaw = Math.atan2(cx - x, cz - z);
      return { x, z, yaw };
    }
  }
  return { x: cx + Math.cos(angle) * 120, z: cz + Math.sin(angle) * 120, yaw: angle };
}

function dedupeSpawns(arr) {
  return arr.filter((p, i) => arr.findIndex(q => Math.hypot(p.x - q.x, p.z - q.z) < 3) === i);
}

export function buildAllBases(world) {
  const S = {};
  // ============================== AIRSTRIP
  buildRunway(world, 0, -430, 350, 44, 0);
  buildHangar(world, -150, -512, 0);
  buildHangar(world, -88, -512, 0);
  buildHangar(world, -26, -512, 0);
  buildControlTower(world, 60, -510, 0);
  buildFuelTank(world, 120, -506, 1);
  buildFuelTank(world, 158, -508, .8);
  buildRadar(world, 208, -460, 0, .9);
  buildBarracks(world, 185, -514, Math.PI);
  buildHelipad(world, 205, -372);
  buildSandbagWall(world, -210, -455, -180, -455, 2, false);
  buildSandbagWall(world, 130, -392, 170, -392, 2, false);
  // static gate guard aircraft
  const staticJet = buildJet('red'); staticJet.group.position.set(75, 24, -497); staticJet.group.rotation.y = 1.65; staticJet.group.scale.setScalar(.92); world.scene.add(staticJet.group);
  world.scene.add(buildCrateStack(world, -205, -450, .4).clone ? new THREE.Group() : new THREE.Group());
  S.A = {
    infantry: [
      { x: -185, z: -476 }, { x: -125, z: -478 }, { x: -55, z: -478 }, { x: 15, z: -477 },
      { x: 95, z: -470 }, { x: 165, z: -452 }, { x: -200, z: -438 }, { x: 120, z: -402 },
      { x: 30, z: -402 }, { x: -150, z: -455 }
    ],
    jets: [{ x: -145, z: -430, yaw: -Math.PI / 2 }, { x: -105, z: -430, yaw: -Math.PI / 2 }, { x: -45, z: -430, yaw: -Math.PI / 2, variant: 'bomber' }],
    helis: [{ x: 205, z: -372, yaw: 0 }],
    tanks: [{ x: -205, z: -366, yaw: -Math.PI / 2 }, { x: -160, z: -366, yaw: -Math.PI / 2 }],
    apcs: [{ x: -105, z: -366, yaw: -Math.PI / 2 }],
    trucks: [{ x: -45, z: -366, yaw: -Math.PI / 2 }, { x: 10, z: -366, yaw: -Math.PI / 2 }],
    buggies: [{ x: 65, z: -366, yaw: -Math.PI / 2 }],
    boats: [],
  };

  // ============================== LANDING
  buildTent(world, -930, 108, .1);
  buildTent(world, -898, 104, -.05);
  buildTent(world, -862, 108, .08);
  buildTent(world, -828, 112, -.1);
  buildTent(world, -906, 172, .2);
  buildTent(world, -862, 176, -.2);
  buildWatchtower(world, -956, 188, .2);
  buildWatchtower(world, -798, 188, -.2);
  buildRadar(world, -802, 94, .4, .75);
  buildFuelTank(world, -952, 138, .65);
  buildHelipad(world, -812, 200);
  buildCrateStack(world, -936, 138, .5);
  buildCrateStack(world, -860, 142, -.3);
  buildSandbagWall(world, -960, 222, -820, 222, 2, false);
  buildSandbagWall(world, -944, 70, -912, 70, 2, false);
  buildTankTrap(world, -948, 240, .3);
  buildTankTrap(world, -820, 240, -.4);
  buildHedgehog(world, -900, 246, .2);
  buildHedgehog(world, -860, 250, .6);
  const landingBoat = seaPoint(-880, 220, Math.PI / 2, 3, 300);
  const landingBoat2 = seaPoint(-930, 230, Math.PI / 2, 3, 300);
  S.B = {
    infantry: [
      { x: -900, z: 145 }, { x: -870, z: 150 }, { x: -840, z: 140 }, { x: -920, z: 130 },
      { x: -880, z: 190 }, { x: -940, z: 165 }, { x: -820, z: 160 }, { x: -900, z: 60 }, { x: -850, z: 62 }
    ],
    jets: [], helis: [{ x: -812, z: 200, yaw: .4 }],
    tanks: [{ x: -900, z: 68, yaw: 0 }, { x: -960, z: 60, yaw: 0 }, { x: -840, z: 58, yaw: 0 }, { x: -880, z: 44, yaw: 0 }],
    apcs: [{ x: -940, z: 80, yaw: 0 }, { x: -820, z: 82, yaw: 0 }],
    trucks: [{ x: -870, z: 200, yaw: Math.PI }, { x: -915, z: 196, yaw: Math.PI }],
    buggies: [{ x: -840, z: 196, yaw: Math.PI }],
    boats: [landingBoat, { x: landingBoat2.x - 22, z: landingBoat2.z + 12, yaw: landingBoat2.yaw }],
  };

  // ============================== HARBOR
  buildWarehouse(world, 318, 356, 0);
  buildWarehouse(world, 326, 425, 0);
  buildBarracks(world, 182, 350, Math.PI);
  buildCrane(world, 208, 476, .5);
  buildCrane(world, 296, 480, -.4);
  buildPier(world, 250, 560, 170, 20, 0, 5.5);
  buildPier(world, 320, 566, 100, 12, .35, 5.5);
  buildFuelTank(world, 160, 450, .8);
  buildCrateStack(world, 300, 318, .3);
  buildCrateStack(world, 340, 470, -.2);
  buildSandbagWall(world, 214, 470, 214, 500, 2, false);
  buildWatchtower(world, 160, 410, .2);
  buildHelipad(world, 180, 470);
  // containers
  const cont1 = buildContainer('blue'); cont1.position.set(336, 7, 320); cont1.rotation.y = .1; world.scene.add(cont1);
  const cont2 = buildContainer('red'); cont2.position.set(336, 7, 314); cont2.rotation.y = .1; world.scene.add(cont2);
  const cont3 = buildContainer('blue'); cont3.position.set(330, 9.5, 317); cont3.rotation.y = .1; world.scene.add(cont3);
  world.addCollider(333, 317, 4, 6, .1);
  const harborBoat = seaPoint(250, 620, Math.PI / 2, 3.5, 500);
  const harborBoat2 = seaPoint(320, 640, Math.PI / 2, 3.5, 500);
  S.C = {
    infantry: [
      { x: 245, z: 452 }, { x: 280, z: 440 }, { x: 306, z: 420 }, { x: 220, z: 400 },
      { x: 250, z: 360 }, { x: 275, z: 500 }, { x: 190, z: 380 }, { x: 340, z: 440 }, { x: 230, z: 380 }
    ],
    jets: [], helis: [{ x: 180, z: 470, yaw: 0 }],
    tanks: [{ x: 150, z: 330, yaw: Math.PI / 2 }],
    apcs: [{ x: 190, z: 318, yaw: Math.PI / 2 }],
    trucks: [{ x: 228, z: 330, yaw: Math.PI / 2 }, { x: 260, z: 322, yaw: Math.PI / 2 }],
    buggies: [{ x: 290, z: 325, yaw: Math.PI / 2 }],
    boats: [harborBoat, { x: harborBoat2.x + 18, z: harborBoat2.z + 8, yaw: harborBoat2.yaw }],
  };

  // ============================== OUTPOST
  buildBarracks(world, 418, 118, 0);
  buildBarracks(world, 502, 120, 0);
  buildWatchtower(world, 372, 4, 0);
  buildWatchtower(world, 532, 4, 0);
  buildWatchtower(world, 372, 154, Math.PI);
  buildWatchtower(world, 532, 154, Math.PI);
  buildRadar(world, 468, 20, 0, .9);
  buildFuelTank(world, 512, 68, .75);
  buildHelipad(world, 380, 148);
  buildSandbagWall(world, 400, 4, 400, 40, 2, false);
  buildSandbagWall(world, 400, 40, 380, 58, 2, false);
  buildSandbagWall(world, 510, 150, 510, 120, 2, false);
  buildCrateStack(world, 450, 40, .2);
  buildCrateStack(world, 482, 44, -.4);
  buildSandbagRing(world, 452, 80, 40, 16, 2.2);
  S.D = {
    infantry: [
      { x: 430, z: 86 }, { x: 462, z: 96 }, { x: 476, z: 62 }, { x: 408, z: 92 },
      { x: 505, z: 84 }, { x: 440, z: 46 }, { x: 490, z: 142 }, { x: 420, z: 140 }, { x: 460, z: 120 }
    ],
    jets: [], helis: [{ x: 380, z: 148, yaw: .3 }],
    tanks: [{ x: 482, z: 138, yaw: Math.PI }, { x: 518, z: 96, yaw: Math.PI }],
    apcs: [{ x: 446, z: 140, yaw: Math.PI }],
    trucks: [{ x: 424, z: 150, yaw: Math.PI }, { x: 398, z: 120, yaw: Math.PI }],
    buggies: [{ x: 392, z: 98, yaw: Math.PI }],
    boats: [],
  };

  // ============================== REEF
  buildObservationPost(world, 430, 812, .3);
  buildRadar(world, 466, 786, .8, .55);
  buildTent(world, 394, 852, .1, .8);
  buildCrateStack(world, 452, 844, .6);
  buildSandbagWall(world, 404, 838, 404, 820, 2, false);
  buildHelipad(world, 382, 806);
  const wreck = buildShipwreck(world, 490, 872, .5);
  const reefBoat = seaPoint(430, 880, Math.PI / 2, 3, 400);
  const reefBoat2 = seaPoint(370, 900, Math.PI / 2, 3, 400);
  S.E = {
    infantry: [
      { x: 420, z: 838 }, { x: 446, z: 830 }, { x: 400, z: 822 }, { x: 454, z: 812 },
      { x: 410, z: 860 }, { x: 438, z: 865 }, { x: 470, z: 820 }, { x: 390, z: 838 }
    ],
    jets: [], helis: [{ x: 382, z: 806, yaw: .2 }],
    tanks: [], apcs: [], trucks: [], buggies: [],
    boats: [reefBoat, { x: reefBoat2.x - 10, z: reefBoat2.z + 6, yaw: reefBoat2.yaw }],
  };

  // ============================== CARRIER
  const carrier = buildCarrier(world);
  S.F = {
    infantry: carrier.spawns.infantry.map(p => ({ x: p.x, z: p.z })),
    jets: carrier.spawns.jets.map(p => ({ ...p })),
    helis: carrier.spawns.helis.map(p => ({ ...p })),
    tanks: [], apcs: [], trucks: [], buggies: [], boats: [],
  };
  world.carrier = carrier;

  // ============================== ROADS / BRIDGE
  buildBridge(world, 300, 560, 402, 752, 4.8);
  const bridgePath = [{ x: 250, z: 440 }, { x: 282, z: 510 }, { x: 300, z: 560 }, { x: 350, z: 660 }, { x: 402, z: 752 }, { x: 428, z: 806 }];
  world.roadPaths.push({ name: 'reef-bridge', points: bridgePath, bridge: true });
  buildVillage(world, -290, 220);
  // village pier
  buildTankTrap(world, -150, 330, .4);
  buildHedgehog(world, -170, 340, .2);

  // flags
  for (const p of world.capturePoints) buildFlag(world, p);

  // static moored boat at harbor
  const moored = buildBoat('blue'); moored.group.position.set(355, 0, 620); moored.group.rotation.y = -2.2; moored.group.scale.setScalar(.9); world.scene.add(moored.group);

  // normalize spawns & add y
  for (const key of Object.keys(S)) {
    const s = S[key];
    for (const k of ['infantry', 'jets', 'helis', 'tanks', 'apcs', 'trucks', 'buggies', 'boats']) {
      if (!s[k]) s[k] = [];
      s[k] = dedupeSpawns(s[k]);
    }
  }
  world.spawns = S;
  world.carrierDeck = carrier.deckY;
}

export function baseSpawn(world, base, category = 'infantry') {
  const s = world.spawns[base.id];
  if (!s) return null;
  const arr = s[category] || [];
  if (!arr.length) return null;
  return arr[Math.floor(Math.random() * arr.length)];
}
