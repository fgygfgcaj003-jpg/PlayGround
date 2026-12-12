import * as THREE from 'three';
import { terrainHeight, CAPTURE_POINTS } from './util.js';
import {
  buildHangar, buildControlTower, buildWarehouse, buildBarracks, buildTent, buildWatchtower,
  buildRadar, buildFuelTank, buildCrane, buildSandbagWall, buildSandbagRing, buildPier,
  buildHelipad, buildFlag, buildCrateStack, buildHedgehog, buildTankTrap, buildObservationPost,
  buildShipwreck, buildRunway, buildVillage, buildTown, buildCity, buildIndustrialYard, buildFortress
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
  const P = Object.fromEntries(CAPTURE_POINTS.map(p => [p.id, p]));
  const at = (id, dx = 0, dz = 0) => ({ x: (P[id]?.x ?? 0) + dx, z: (P[id]?.z ?? 0) + dz });
  const S = {};

  // ============================== A · AIRSTRIP
  {
    const c = P.A;
    const cx = c.x, cz = c.z;
    buildRunway(world, cx, cz, 350, 44, 0);
    buildHangar(world, cx - 150, cz - 84, 0);
    buildHangar(world, cx - 88, cz - 84, 0);
    buildHangar(world, cx - 26, cz - 84, 0);
    buildControlTower(world, cx + 60, cz - 82, 0);
    buildFuelTank(world, cx + 120, cz - 78, 1);
    buildFuelTank(world, cx + 158, cz - 80, .8);
    buildRadar(world, cx + 208, cz - 32, 0, .9);
    buildBarracks(world, cx + 185, cz - 84, Math.PI);
    buildHelipad(world, cx + 205, cz + 56);
    buildSandbagWall(world, cx - 210, cz - 25, cx - 170, cz - 25, 2, false);
    buildSandbagWall(world, cx + 130, cz + 38, cx + 170, cz + 38, 2, false);
    const staticJet = buildJet('red'); staticJet.group.position.set(cx + 75, world.groundAt(cx + 75, cz - 67), cz - 67); staticJet.group.rotation.y = 1.65; staticJet.group.scale.setScalar(.92); world.scene.add(staticJet.group);
    // Red amphibious flotilla: its own landing craft staged on the airstrip
    // coast, thousands of metres from the blue carrier.
    const redCraft1 = seaPoint(cx, cz, 2.62, 3.2, 420);
    const redCraft2 = seaPoint(cx, cz, 2.78, 3.2, 420);
    S.A = {
      infantry: [
        { x: cx - 185, z: cz - 46 }, { x: cx - 125, z: cz - 48 }, { x: cx - 55, z: cz - 48 }, { x: cx + 15, z: cz - 47 },
        { x: cx + 95, z: cz - 40 }, { x: cx + 165, z: cz - 22 }, { x: cx - 200, z: cz - 8 }, { x: cx + 120, z: cz + 28 },
        { x: cx + 30, z: cz + 28 }, { x: cx - 150, z: cz - 25 }
      ],
      jets: [{ x: cx - 145, z: cz, yaw: -Math.PI / 2 }, { x: cx - 105, z: cz, yaw: -Math.PI / 2 }, { x: cx - 45, z: cz, yaw: -Math.PI / 2, variant: 'bomber' }],
      helis: [{ x: cx + 205, z: cz + 56, yaw: 0 }],
      tanks: [{ x: cx - 205, z: cz + 64, yaw: -Math.PI / 2 }, { x: cx - 160, z: cz + 64, yaw: -Math.PI / 2 }],
      apcs: [{ x: cx - 105, z: cz + 64, yaw: -Math.PI / 2 }],
      trucks: [{ x: cx - 45, z: cz + 64, yaw: -Math.PI / 2 }, { x: cx + 10, z: cz + 64, yaw: -Math.PI / 2 }],
      buggies: [{ x: cx + 65, z: cz + 64, yaw: -Math.PI / 2 }],
      boats: [
        { x: redCraft1.x, z: redCraft1.z, yaw: redCraft1.yaw, landing: true, ai: true, depart: 18 },
        { x: redCraft2.x, z: redCraft2.z, yaw: redCraft2.yaw, landing: true, ai: true, depart: 9 },
      ],
    };
  }

  // ============================== B · LANDING (south-west beach)
  {
    const c = P.B;
    const cx = c.x, cz = c.z;
    buildTent(world, cx - 78, cz - 58, .1);
    buildTent(world, cx - 42, cz - 64, -.05);
    buildTent(world, cx - 6, cz - 58, .08);
    buildTent(world, cx + 30, cz - 52, -.1);
    buildTent(world, cx - 46, cz - 8, .2);
    buildTent(world, cx + 44, cz - 6, -.2);
    buildWatchtower(world, cx - 100, cz + 38, .2);
    buildWatchtower(world, cx + 96, cz + 38, -.2);
    buildRadar(world, cx - 72, cz - 80, .4, .75);
    buildFuelTank(world, cx - 108, cz - 18, .65);
    buildHelipad(world, cx + 58, cz + 32);
    buildCrateStack(world, cx - 90, cz + 10, .5);
    buildCrateStack(world, cx - 20, cz + 52, -.3);
    buildSandbagWall(world, cx - 90, cz + 56, cx - 40, cz + 56, 2, false);
    buildSandbagWall(world, cx + 20, cz + 58, cx + 70, cz + 58, 2, false);
    buildSandbagRing(world, cx, cz - 4, 20, 10, 2.2);
    buildTankTrap(world, cx - 100, cz + 78, .3);
    buildTankTrap(world, cx + 80, cz + 80, -.4);
    buildHedgehog(world, cx - 44, cz + 84, .2);
    buildHedgehog(world, cx + 30, cz + 86, .6);
    const b1 = seaPoint(cx, cz + 70, Math.PI / 2, 2.6, 400);
    const b2 = seaPoint(cx - 34, cz + 74, Math.PI * .42, 2.6, 400);
    const b3 = seaPoint(cx + 36, cz + 74, Math.PI * .58, 2.6, 400);
    S.B = {
      infantry: [
        { x: cx - 40, z: cz + 20 }, { x: cx - 10, z: cz + 24 }, { x: cx + 20, z: cz + 20 }, { x: cx - 60, z: cz + 40 },
        { x: cx + 40, z: cz + 42 }, { x: cx - 80, z: cz + 26 }, { x: cx + 78, z: cz + 26 }, { x: cx - 20, z: cz - 30 }, { x: cx + 30, z: cz - 30 }
      ],
      jets: [], helis: [{ x: cx + 58, z: cz + 32, yaw: .4 }],
      tanks: [{ x: cx - 60, z: cz - 66, yaw: 0 }, { x: cx - 20, z: cz - 70, yaw: 0 }, { x: cx + 24, z: cz - 70, yaw: 0 }, { x: cx + 62, z: cz - 66, yaw: 0 }],
      apcs: [{ x: cx - 90, z: cz - 52, yaw: 0 }, { x: cx + 84, z: cz - 52, yaw: 0 }],
      trucks: [{ x: cx - 6, z: cz + 44, yaw: Math.PI }, { x: cx + 40, z: cz + 40, yaw: Math.PI }],
      buggies: [{ x: cx - 52, z: cz + 42, yaw: Math.PI }],
      boats: [
        b1, { x: b2.x - 22, z: b2.z + 12, yaw: b2.yaw },
        { x: b3.x + 26, z: b3.z + 12, yaw: b3.yaw },
      ],
    };
  }

  // ============================== C · HARBOR (south coast)
  {
    const c = P.C;
    const cx = c.x, cz = c.z;
    const deckY = world.groundAt(cx, cz) + 1.6;
    buildWarehouse(world, cx - 78, cz - 74, 0);
    buildWarehouse(world, cx - 16, cz - 82, 0);
    buildBarracks(world, cx + 80, cz - 78, Math.PI);
    buildCrane(world, cx + 20, cz + 12, .5);
    buildCrane(world, cx + 80, cz + 16, -.4);
    buildPier(world, cx + 20, cz + 120, 190, 22, 0, deckY);
    buildPier(world, cx + 88, cz + 128, 120, 14, .22, deckY);
    buildFuelTank(world, cx - 96, cz - 40, .8);
    buildCrateStack(world, cx - 30, cz - 16, .3);
    buildCrateStack(world, cx + 54, cz - 24, -.2);
    buildSandbagWall(world, cx - 60, cz + 54, cx - 30, cz + 74, 2, false);
    buildWatchtower(world, cx - 104, cz - 10, .2);
    buildHelipad(world, cx - 80, cz + 20);
    const cont1 = buildContainer('blue'); cont1.position.set(cx + 42, world.groundAt(cx + 42, cz - 34), cz - 34); cont1.rotation.y = .1; world.scene.add(cont1);
    const cont2 = buildContainer('red'); cont2.position.set(cx + 42, world.groundAt(cx + 42, cz - 40), cz - 40); cont2.rotation.y = .1; world.scene.add(cont2);
    const cont3 = buildContainer('blue'); cont3.position.set(cx + 50, world.groundAt(cx + 50, cz - 37) + 2.5, cz - 37); cont3.rotation.y = .1; world.scene.add(cont3);
    world.addCollider(cx + 46, cz - 37, 4, 6, .1);
    const hb1 = seaPoint(cx + 30, cz + 110, Math.PI / 2, 3.2, 500);
    const hb2 = seaPoint(cx + 96, cz + 120, Math.PI / 2, 3.2, 500);
    S.C = {
      infantry: [
        { x: cx - 40, z: cz - 20 }, { x: cx - 6, z: cz - 34 }, { x: cx + 30, z: cz - 44 }, { x: cx - 62, z: cz - 52 },
        { x: cx + 20, z: cz + 24 }, { x: cx + 56, z: cz + 8 }, { x: cx - 74, z: cz + 4 }, { x: cx + 86, z: cz - 34 }, { x: cx - 16, z: cz + 4 }
      ],
      jets: [], helis: [{ x: cx - 80, z: cz + 20, yaw: 0 }],
      tanks: [{ x: cx - 104, z: cz - 78, yaw: Math.PI / 2 }],
      apcs: [{ x: cx - 64, z: cz - 88, yaw: Math.PI / 2 }],
      trucks: [{ x: cx - 30, z: cz - 92, yaw: Math.PI / 2 }, { x: cx + 4, z: cz - 96, yaw: Math.PI / 2 }],
      buggies: [{ x: cx + 32, z: cz - 90, yaw: Math.PI / 2 }],
      boats: [hb1, { x: hb2.x + 18, z: hb2.z + 8, yaw: hb2.yaw }],
    };
  }

  // ============================== D · OUTPOST (east highland fort)
  {
    const c = P.D;
    const cx = c.x, cz = c.z;
    buildBarracks(world, cx - 54, cz - 52, 0);
    buildBarracks(world, cx + 30, cz - 54, 0);
    buildWatchtower(world, cx - 72, cz - 78, 0);
    buildWatchtower(world, cx + 72, cz - 78, 0);
    buildWatchtower(world, cx - 72, cz + 62, Math.PI);
    buildWatchtower(world, cx + 72, cz + 62, Math.PI);
    buildRadar(world, cx + 8, cz - 80, 0, .9);
    buildFuelTank(world, cx + 56, cz - 18, .75);
    buildHelipad(world, cx - 58, cz + 58);
    buildSandbagWall(world, cx - 52, cz - 82, cx - 52, cz - 42, 2, false);
    buildSandbagWall(world, cx + 44, cz + 66, cx + 44, cz + 36, 2, false);
    buildCrateStack(world, cx - 24, cz - 18, .2);
    buildCrateStack(world, cx + 10, cz - 14, -.4);
    buildSandbagRing(world, cx, cz + 2, 38, 16, 2.2);
    S.D = {
      infantry: [
        { x: cx - 20, z: cz + 6 }, { x: cx + 12, z: cz + 16 }, { x: cx + 26, z: cz - 18 }, { x: cx - 42, z: cz + 12 },
        { x: cx + 55, z: cz + 4 }, { x: cx - 10, z: cz - 34 }, { x: cx + 40, z: cz + 42 }, { x: cx - 30, z: cz + 40 }, { x: cx + 10, z: cz + 20 }
      ],
      jets: [], helis: [{ x: cx - 58, z: cz + 58, yaw: .3 }],
      tanks: [{ x: cx + 32, z: cz + 44, yaw: Math.PI }, { x: cx + 68, z: cz + 2, yaw: Math.PI }],
      apcs: [{ x: cx - 4, z: cz + 48, yaw: Math.PI }],
      trucks: [{ x: cx - 26, z: cz + 58, yaw: Math.PI }, { x: cx - 52, z: cz + 28, yaw: Math.PI }],
      buggies: [{ x: cx - 58, z: cz + 6, yaw: Math.PI }],
      boats: [],
    };
  }

  // ============================== E · REEF (east-coast observation post)
  {
    const c = P.E;
    const cx = c.x, cz = c.z;
    const deckY = world.groundAt(cx, cz) + 1.7;
    buildObservationPost(world, cx - 8, cz - 28, .3);
    buildRadar(world, cx + 30, cz - 44, .8, .55);
    buildTent(world, cx - 42, cz + 16, .1, .8);
    buildCrateStack(world, cx + 22, cz + 24, .6);
    buildSandbagWall(world, cx - 40, cz - 4, cx - 40, cz - 24, 2, false);
    buildHelipad(world, cx - 52, cz - 30);
    buildShipwreck(world, cx + 50, cz + 34, .5);
    buildPier(world, cx + 70, cz + 2, 180, 12, Math.PI / 2, deckY);
    const rb = seaPoint(cx + 80, cz - 6, 0, 3, 400);
    const rb2 = seaPoint(cx + 90, cz + 40, .2, 3, 400);
    S.E = {
      infantry: [
        { x: cx - 20, z: cz + 18 }, { x: cx + 6, z: cz + 10 }, { x: cx - 40, z: cz + 2 }, { x: cx + 14, z: cz - 8 },
        { x: cx - 30, z: cz - 40 }, { x: cx + 8, z: cz + 40 }, { x: cx + 40, z: cz + 8 }, { x: cx - 10, z: cz - 2 }
      ],
      jets: [], helis: [{ x: cx - 52, z: cz - 30, yaw: .2 }],
      tanks: [], apcs: [], trucks: [], buggies: [],
      boats: [rb, { x: rb2.x - 10, z: rb2.z + 6, yaw: rb2.yaw }],
    };
  }

  // ============================== F · CARRIER (amphibious assault group)
  {
    const carrier = buildCarrier(world, P.F.x, P.F.z);
    const sp = carrier.spawns;
    const blueGear = {
      // Keep the y field: flight-deck spawns sit 28 m above the vehicle deck.
      infantry: sp.infantryBlue.map(p => ({ ...p })),
      tanks: sp.tanks.slice(0, 2).map(p => ({ ...p })),
      apcs: sp.apcs.slice(0, 2).map(p => ({ ...p })),
      trucks: sp.trucks.map(p => ({ ...p })),
      buggies: sp.buggies.map(p => ({ ...p })),
      boats: sp.boats.filter((_, i) => i < 4).map(p => ({ ...p })),
      jets: sp.jets.map(p => ({ ...p })),
      helis: sp.helis.map(p => ({ ...p })),
    };
    S.F = {
      // The carrier is BLUE-ONLY staging.  Generic lists mirror blue's gear so
      // the deploy screen never advertises red equipment on this ship.
      infantry: blueGear.infantry.map(p => ({ ...p })),
      player: { ...sp.player },
      jets: blueGear.jets.slice(0, 2).map(p => ({ ...p })),
      helis: blueGear.helis.map(p => ({ ...p })),
      tanks: [], apcs: [], trucks: [], buggies: [], boats: [],
      byTeam: {
        blue: blueGear,
        // Red must never spawn, deploy or stage on the blue carrier.
        red: { infantry: [], tanks: [], apcs: [], boats: [], jets: [], helis: [], trucks: [], buggies: [] },
      },
    };
    world.carrier = carrier;
  }

  // ============================== G · CITY (destructible urban objective)
  {
    const c = P.G;
    const cx = c.x, cz = c.z;
    buildCity(world, cx, cz);
    buildHelipad(world, cx, cz + 158);
    S.G = {
      infantry: [
        { x: cx - 18, z: cz + 18 }, { x: cx + 20, z: cz + 22 }, { x: cx - 42, z: cz + 2 }, { x: cx + 40, z: cz + 8 },
        { x: cx - 70, z: cz + 48 }, { x: cx + 70, z: cz + 48 }, { x: cx - 92, z: cz - 42 }, { x: cx + 92, z: cz - 40 },
        { x: cx + 2, z: cz - 34 }, { x: cx + 2, z: cz + 40 }
      ],
      jets: [], helis: [{ x: cx, z: cz + 158, yaw: .4 }],
      tanks: [{ x: cx - 124, z: cz + 138, yaw: .6 }, { x: cx + 124, z: cz + 138, yaw: -.6 }],
      apcs: [{ x: cx - 146, z: cz - 112, yaw: .4 }],
      trucks: [{ x: cx + 146, z: cz - 108, yaw: 1.2 }, { x: cx - 138, z: cz + 152, yaw: -1.1 }],
      buggies: [{ x: cx + 116, z: cz + 152, yaw: .2 }, { x: cx - 112, z: cz + 158, yaw: -.3 }],
      boats: [],
    };
  }

  // ============================== H · INDUSTRY (western yard)
  {
    const c = P.H;
    const cx = c.x, cz = c.z;
    buildIndustrialYard(world, cx, cz);
    buildHelipad(world, cx - 64, cz - 64);
    S.H = {
      infantry: [
        { x: cx + 10, z: cz + 20 }, { x: cx - 14, z: cz + 14 }, { x: cx + 4, z: cz - 12 }, { x: cx - 22, z: cz - 10 },
        { x: cx + 28, z: cz + 34 }, { x: cx - 30, z: cz + 34 }, { x: cx - 8, z: cz + 44 }, { x: cx + 34, z: cz - 2 },
        { x: cx - 44, z: cz + 4 }, { x: cx + 20, z: cz - 24 }
      ],
      jets: [], helis: [{ x: cx - 64, z: cz - 64, yaw: 0 }],
      tanks: [{ x: cx - 46, z: cz + 62, yaw: 0 }, { x: cx + 42, z: cz + 62, yaw: Math.PI }],
      apcs: [{ x: cx - 20, z: cz - 64, yaw: .2 }, { x: cx + 38, z: cz - 64, yaw: -.2 }],
      trucks: [{ x: cx - 60, z: cz - 32, yaw: .3 }, { x: cx + 48, z: cz - 26, yaw: -.3 }, { x: cx - 40, z: cz + 38, yaw: 0 }],
      buggies: [{ x: cx + 56, z: cz + 14, yaw: -1.2 }],
      boats: [],
    };
  }

  // ============================== I · RIDGE (northern fortress)
  {
    const c = P.I;
    const cx = c.x, cz = c.z;
    buildFortress(world, cx, cz);
    S.I = {
      infantry: [
        { x: cx - 8, z: cz - 2 }, { x: cx + 14, z: cz - 6 }, { x: cx + 2, z: cz - 24 }, { x: cx - 16, z: cz + 16 },
        { x: cx + 22, z: cz + 18 }, { x: cx, z: cz + 32 }, { x: cx - 32, z: cz - 4 }, { x: cx + 34, z: cz - 10 },
        { x: cx - 14, z: cz - 32 }, { x: cx + 20, z: cz - 28 }
      ],
      jets: [], helis: [{ x: cx + 50, z: cz - 4, yaw: 0 }],
      tanks: [{ x: cx - 42, z: cz + 22, yaw: .2 }],
      apcs: [{ x: cx + 44, z: cz + 24, yaw: -.2 }],
      trucks: [{ x: cx + 26, z: cz + 46, yaw: 0 }, { x: cx - 22, z: cz + 48, yaw: 0 }],
      buggies: [{ x: cx + 52, z: cz - 26, yaw: -1.3 }],
      boats: [],
    };
  }

  // ============================== J · DOCKS (east coast)
  {
    const c = P.J;
    const cx = c.x, cz = c.z;
    const deckY = world.groundAt(cx, cz) + 1.5;
    buildWarehouse(world, cx - 58, cz - 48, 0, 1.05);
    buildWarehouse(world, cx - 50, cz + 34, 0, .9);
    buildCrane(world, cx + 20, cz - 52, .35);
    buildCrane(world, cx + 10, cz + 40, -.25);
    buildPier(world, cx + 70, cz - 10, 220, 24, Math.PI / 2, deckY);
    buildPier(world, cx + 60, cz + 58, 150, 14, Math.PI / 2, deckY);
    buildFuelTank(world, cx - 82, cz, .75);
    buildBarracks(world, cx - 70, cz + 66, Math.PI);
    buildWatchtower(world, cx - 92, cz - 70, .2);
    buildWatchtower(world, cx - 92, cz + 72, -.2);
    buildCrateStack(world, cx + 2, cz - 16, .3);
    buildCrateStack(world, cx - 20, cz - 14, -.25);
    buildSandbagWall(world, cx - 96, cz + 4, cx - 68, cz + 4, 1.8, false);
    for (let i = 0; i < 5; i++) {
      const x = cx - 70 + i * 12, z = cz + 4, y = world.groundAt(x, z);
      const cont = buildContainer(i % 2 ? 'blue' : 'red');
      cont.position.set(x, y, z); cont.rotation.y = 0; world.scene.add(cont);
      world.addCollider(x, z, 1.2, 3, 0);
    }
    const db1 = seaPoint(cx + 90, cz - 20, 0, 3.2, 560);
    const db2 = seaPoint(cx + 80, cz + 60, .1, 3.2, 560);
    S.J = {
      infantry: [
        { x: cx - 10, z: cz - 30 }, { x: cx + 14, z: cz - 24 }, { x: cx - 4, z: cz + 6 }, { x: cx - 26, z: cz - 44 },
        { x: cx + 26, z: cz - 48 }, { x: cx - 14, z: cz + 58 }, { x: cx + 10, z: cz + 62 }, { x: cx - 42, z: cz - 14 },
        { x: cx + 42, z: cz - 10 }, { x: cx - 32, z: cz + 34 }
      ],
      jets: [], helis: [{ x: cx - 96, z: cz + 90, yaw: .3 }],
      tanks: [{ x: cx - 70, z: cz + 92, yaw: .4 }],
      apcs: [{ x: cx - 20, z: cz + 88, yaw: -.4 }],
      trucks: [{ x: cx - 60, z: cz - 88, yaw: .2 }, { x: cx + 4, z: cz - 92, yaw: -.2 }],
      buggies: [{ x: cx - 96, z: cz - 44, yaw: -1.4 }],
      boats: [db1, { x: db2.x + 22, z: db2.z + 10, yaw: db2.yaw }],
    };
  }

  // ============================== K · RESORT (south-east coastal town)
  {
    const c = P.K;
    const cx = c.x, cz = c.z;
    const deckY = world.groundAt(cx, cz) + 1.5;
    buildTown(world, cx, cz);
    buildHelipad(world, cx + 72, cz - 38);
    buildWarehouse(world, cx - 84, cz - 10, .2, .9);
    buildSandbagWall(world, cx - 60, cz - 62, cx - 20, cz - 62, 1.6, false);
    buildCrateStack(world, cx + 70, cz + 20, .3);
    buildPier(world, cx + 30, cz + 96, 150, 14, 0, deckY);
    const kb1 = seaPoint(cx + 30, cz + 80, Math.PI / 2, 3, 420);
    const kb2 = seaPoint(cx - 30, cz + 86, Math.PI / 2, 3, 420);
    S.K = {
      infantry: [
        { x: cx - 10, z: cz + 16 }, { x: cx + 18, z: cz + 10 }, { x: cx - 14, z: cz - 18 }, { x: cx - 38, z: cz - 6 },
        { x: cx + 32, z: cz - 8 }, { x: cx - 14, z: cz + 42 }, { x: cx + 30, z: cz + 38 }, { x: cx - 44, z: cz + 18 },
        { x: cx + 50, z: cz + 24 }, { x: cx + 12, z: cz - 36 }
      ],
      jets: [], helis: [{ x: cx + 72, z: cz - 38, yaw: .4 }],
      tanks: [{ x: cx - 46, z: cz + 54, yaw: .5 }],
      apcs: [{ x: cx + 70, z: cz + 66, yaw: -.4 }],
      trucks: [{ x: cx - 70, z: cz + 42, yaw: .2 }, { x: cx + 2, z: cz + 72, yaw: -.2 }],
      buggies: [{ x: cx + 84, z: cz - 16, yaw: -1.4 }],
      boats: [kb1, { x: kb2.x + 20, z: kb2.z + 8, yaw: kb2.yaw }],
    };
  }

  // ============================== L · QUARRY (north-west industrial pit)
  {
    const c = P.L;
    const cx = c.x, cz = c.z;
    buildIndustrialYard(world, cx, cz);
    buildHelipad(world, cx - 62, cz - 64);
    buildWatchtower(world, cx + 60, cz - 70, .3);
    buildSandbagWall(world, cx - 70, cz - 78, cx - 36, cz - 78, 1.8, false);
    S.L = {
      infantry: [
        { x: cx + 12, z: cz + 18 }, { x: cx - 12, z: cz + 12 }, { x: cx + 6, z: cz - 14 }, { x: cx - 22, z: cz - 12 },
        { x: cx + 28, z: cz + 32 }, { x: cx - 30, z: cz + 32 }, { x: cx - 8, z: cz + 42 }, { x: cx + 34, z: cz - 4 },
        { x: cx - 44, z: cz + 2 }, { x: cx + 20, z: cz - 26 }
      ],
      jets: [], helis: [{ x: cx - 62, z: cz - 64, yaw: 0 }],
      tanks: [{ x: cx - 44, z: cz + 60, yaw: Math.PI }, { x: cx + 40, z: cz + 58, yaw: 0 }],
      apcs: [{ x: cx - 20, z: cz - 62, yaw: 0 }, { x: cx + 38, z: cz - 62, yaw: Math.PI }],
      trucks: [{ x: cx - 58, z: cz - 30, yaw: .3 }, { x: cx + 46, z: cz - 24, yaw: -.3 }, { x: cx - 40, z: cz + 36, yaw: 0 }],
      buggies: [{ x: cx + 54, z: cz + 12, yaw: -1.2 }],
      boats: [],
    };
  }

  // ============================== M · STATION (south-central town + rail yard)
  {
    const c = P.M;
    const cx = c.x, cz = c.z;
    const deckY = world.groundAt(cx, cz) + 1.6;
    buildTown(world, cx, cz);
    buildHelipad(world, cx - 78, cz + 56);
    buildWarehouse(world, cx + 84, cz + 20, -.1, 1.05);
    buildFuelTank(world, cx - 84, cz - 30, .9);
    buildCrane(world, cx + 88, cz - 36, .25);
    buildSandbagWall(world, cx - 60, cz - 66, cx - 24, cz - 66, 1.6, false);
    buildPier(world, cx + 20, cz + 110, 150, 14, 0, deckY);
    const mb1 = seaPoint(cx + 20, cz + 96, Math.PI / 2, 3, 460);
    const mb2 = seaPoint(cx - 30, cz + 104, Math.PI / 2, 3, 460);
    S.M = {
      infantry: [
        { x: cx - 10, z: cz + 14 }, { x: cx + 16, z: cz + 8 }, { x: cx - 14, z: cz - 18 }, { x: cx - 38, z: cz - 10 },
        { x: cx + 30, z: cz - 12 }, { x: cx - 16, z: cz + 40 }, { x: cx + 30, z: cz + 36 }, { x: cx - 44, z: cz + 18 },
        { x: cx + 48, z: cz + 22 }, { x: cx + 12, z: cz - 38 }
      ],
      jets: [], helis: [{ x: cx - 78, z: cz + 56, yaw: .3 }],
      tanks: [{ x: cx - 46, z: cz + 56, yaw: Math.PI }],
      apcs: [{ x: cx + 68, z: cz + 62, yaw: 0 }],
      trucks: [{ x: cx - 70, z: cz + 40, yaw: 0 }, { x: cx + 4, z: cz + 70, yaw: 0 }],
      buggies: [{ x: cx + 84, z: cz - 8, yaw: -1.4 }],
      boats: [mb1, { x: mb2.x + 18, z: mb2.z + 8, yaw: mb2.yaw }],
    };
  }

  // ============================== VILLAGE / MOORED PROPS
  buildVillage(world, P.G.x - 170, P.G.z + 40);
  buildTankTrap(world, P.G.x - 120, P.G.z + 150, .4);
  buildHedgehog(world, P.G.x - 140, P.G.z + 160, .2);

  // flags
  for (const p of world.capturePoints) buildFlag(world, p);

  // static moored boat near the harbor pier
  const moored = buildBoat('blue');
  const mx = P.C.x + 60, mz = P.C.z + 150;
  moored.group.position.set(mx, world.groundAt(mx, mz), mz);
  moored.group.rotation.y = -2.2; moored.group.scale.setScalar(.9); world.scene.add(moored.group);

  // normalize spawns & add y
  for (const key of Object.keys(S)) {
    const s = S[key];
    for (const k of ['infantry', 'jets', 'helis', 'tanks', 'apcs', 'trucks', 'buggies', 'boats']) {
      if (!s[k]) s[k] = [];
      s[k] = dedupeSpawns(s[k]);
    }
  }
  world.spawns = S;
  world.carrierDeck = world.carrier.deckY;
}

export function baseSpawn(world, base, category = 'infantry') {
  const s = world.spawns[base.id];
  if (!s) return null;
  const arr = s[category] || [];
  if (!arr.length) return null;
  return arr[Math.floor(Math.random() * arr.length)];
}
