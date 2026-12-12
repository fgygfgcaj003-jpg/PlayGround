import * as THREE from 'three';
import { PartBuilder, vertexMat, glassMat, taperBox, baseById } from './util.js';
import { buildSoldierModel } from './soldier.js';

// Large amphibious assault carrier. The ship is built bow-forward along local
// -Z and then rotated 180 degrees so the open stern well faces north, toward
// the islands. Everything the player needs at match start is on the LOWEST
// deck: a dry vehicle deck that rolls straight into a flooded well dock where
// the landing craft are moored. The stern gate is open to the sea.
export function buildCarrier(world, centerX, centerZ) {
  const f = baseById('F');
  const cx = centerX ?? f?.x ?? 0;
  const cz = centerZ ?? f?.z ?? 3850;
  const group = new THREE.Group();
  group.position.set(cx, 0, cz);
  group.rotation.y = Math.PI; // well dock / stern points north
  // local (lx,lz) -> world. Used for walkable surfaces and spawn markers.
  const W = (lx, lz) => ({ x: cx - lx, z: cz - lz });

  const b = new PartBuilder();
  // Deck paint is viewed at extremely grazing angles; anisotropic filtering
  // keeps the markings and hull number from turning into pixel noise at range.
  const maxAniso = Math.min(8, world.renderer?.capabilities?.getMaxAnisotropy?.() || 4);
  const HULL = 0x4a535a, HULL2 = 0x3c444b, DECK = 0x30363a, DECK2 = 0x272c30,
    WHITE = 0xd9d8c8, ISLAND = 0x545e63, DARK = 0x22272a, WELL = 0x2c3439,
    STRIPE = 0xd9b23c;

  const LEN = 400;          // overall length
  const BEAM = 88;          // extreme beam
  const WELL_HALF = 29;     // half-width of the flooded well dock
  const WELL_FRONT = 90;    // local z where the well begins
  const WELL_BACK = 200;    // local z of the open stern
  const DRY_Y = 1.8;        // lowest walkable vehicle deck
  const FLIGHT_Y = 28.2;    // flight deck walking height

  // ------------------------------------------------------------- HULL
  // Forward hull (solid) from the bow to just ahead of the well dock.
  b.add(taperBox(BEAM, 33, 250, .95, .84, 0), HULL, [0, 8.5, -85]);
  b.add(taperBox(42, 15, 70, .6, .18, 0), HULL, [0, 6.0, -205]);
  b.add(taperBox(30, 10, 42, .5, .12, 0), HULL, [0, 5.0, -235]);
  // Aft hull: twin side walls enclosing the flooded well dock.
  for (const s of [-1, 1]) {
    b.box(15, 25, 170, HULL, [s * 36.5, 6.5, 115]);
    b.box(15, 8, 170, HULL, [s * 36.5, 21, 115]);
    b.box(2.4, 18, 170, WELL, [s * 28.6, 8, 115]);
    b.box(3.0, 1.2, 172, 0x5a6266, [s * 36.5, 26.0, 115]);
    // external hull band + waterline
    b.box(15.6, 1.4, 172, 0x5a6266, [s * 36.5, 15.6, 115]);
    b.box(15.6, .7, 172, 0x8b3b32, [s * 36.5, .9, 115]);
  }
  // underside / skeg and forward waterline band
  b.box(87, 2.6, 250, 0x333b40, [0, -5.2, -85]);
  b.box(88.2, 1.4, 254, 0x2a3034, [0, 1.2, -85]);
  b.box(88.2, 1.6, 250, 0x5a6266, [0, 3.4, -85]);
  b.box(88.2, .6, 250, 0x8b3b32, [0, .85, -85]);
  // hangar roof / overhead deck spanning the well
  b.box(BEAM, 2.2, 180, HULL2, [0, 17.6, 110]);
  // transverse bulkheads at the front of the well (leave a central opening)
  for (const s of [-1, 1]) b.box(26, 17, 3, HULL, [s * 30, 8.5, WELL_FRONT]);
  b.box(BEAM, 3, 4, HULL2, [0, 18.0, WELL_FRONT]);
  // dry vehicle deck inside the well
  b.box(WELL_HALF * 2, .5, 56, DECK, [0, DRY_Y - .25, 64]);
  b.box(WELL_HALF * 2, .35, 24, DECK2, [0, DRY_Y - .42, 96]);
  // ramp down to the flooded dock
  b.box(WELL_HALF * 2, .5, 16, DECK2, [0, DRY_Y - .5, 99], [.12, 0, 0]);
  // well dock safety stripes
  for (let i = 0; i < 9; i++) {
    b.box(WELL_HALF * 2 - 4, .06, .7, STRIPE, [0, DRY_Y + .03, 42 + i * 6]);
  }
  // divider between the blue (port) and red (starboard) halves
  b.box(1.2, 4.2, 104, 0x454d50, [0, 2.1, 146]);
  for (let i = 0; i < 12; i++) b.box(1.5, .18, 3.0, STRIPE, [0, 3.9, 98 + i * 8.4]);
  // well dock overhead lights / ribs
  for (let i = 0; i < 7; i++) {
    b.box(BEAM - 8, .5, 1.0, 0x3a4246, [0, 16.8, 102 + i * 14]);
    for (const s of [-1, 1]) b.box(.5, .5, .8, 0xffd27a, [s * (WELL_HALF - 6), 16.2, 102 + i * 14]);
  }
  // bollards along the dry deck and dock sides
  for (let i = 0; i < 8; i++) {
    for (const s of [-1, 1]) b.cyl(.42, .5, 1.0, 8, 0x2b3032, [s * (WELL_HALF - 3), DRY_Y + .5, 44 + i * 13]);
  }
  // painted lanes and hazard chevrons on the lowest deck
  for (const s of [-1, 1]) {
    b.box(.24, .05, 54, STRIPE, [s * 5, DRY_Y + .04, 64]);
    b.box(.18, .05, 54, 0xd8d8c8, [s * 19, DRY_Y + .04, 64]);
  }
  for (let i = 0; i < 6; i++) {
    b.box(4.5, .06, .55, i % 2 ? 0xd8b23a : 0x24282a, [-2.5 + (i % 2) * 5, DRY_Y + .05, 42 + i * 8.5], [0, .5, 0]);
  }
  // --- lowest-deck clutter: the vehicle deck should feel like a working
  // amphibious dock, not an empty grey box. Everything hugs the side walls so
  // the central lane and spawn rows stay clear.
  const CRATE = 0x5c5a45, CRATE2 = 0x6a6045, OLIVE = 0x4a5240, RUST = 0x6e4a34;
  for (const s of [-1, 1]) {
    // stacked supply containers along the wall
    b.box(4.6, 4.6, 13, s < 0 ? OLIVE : CRATE, [s * 25.5, DRY_Y + 2.3, 44]);
    b.box(4.2, 3.9, 11, CRATE2, [s * 25.5, DRY_Y + 1.95, 59]);
    b.box(4.6, 4.6, 12, s < 0 ? CRATE : OLIVE, [s * 25.5, DRY_Y + 2.3, 73]);
    b.box(4.4, 4.1, 10, CRATE2, [s * 25.5, DRY_Y + 2.05, 86]);
    // container ribs + corner castings
    for (let i = 0; i < 5; i++) {
      b.box(4.7, .16, .35, 0x333a35, [s * 25.5, DRY_Y + .5 + i * .9, 38.6]);
      b.box(4.7, .16, .35, 0x333a35, [s * 25.5, DRY_Y + .5 + i * .9, 49.4]);
    }
    // loose crates beside the containers
    b.box(2.2, 1.15, 2.2, 0x4f5a4a, [s * 21.8, DRY_Y + .58, 51]);
    b.box(2.3, .12, 2.3, 0x2f3832, [s * 21.8, DRY_Y + 1.15, 51]);
    b.box(1.6, .9, 1.6, 0x5a5340, [s * 22.4, DRY_Y + .45, 68.5]);
    // fuel drums and pallets
    for (let i = 0; i < 4; i++) {
      b.cyl(.55, .55, 1.5, 10, i % 2 ? RUST : 0x3c4a44, [s * 26.5, DRY_Y + .75, 34 + i * 1.35]);
    }
    b.box(3.2, .22, 2.4, 0x6a5c3f, [s * 12, DRY_Y + .11, 40]);
    b.box(1.35, 1.5, 1.35, 0x555f43, [s * 12.7, DRY_Y + .95, 39.2]);
    b.box(1.2, 1.1, 1.2, 0x6a6045, [s * 11.6, DRY_Y + .75, 40.9]);
    // wall ribs, cable trays and ventilation grilles
    for (let i = 0; i < 7; i++) {
      b.box(.35, 15, .9, 0x394146, [s * 28.35, DRY_Y + 7.5, 34 + i * 9.5]);
      b.box(.28, .7, 66, 0x2b3236, [s * 28.15, 13.6, 63]);
      b.box(.28, .55, 66, 0x2b3236, [s * 28.15, 10.8, 63]);
    }
    for (let i = 0; i < 4; i++) {
      b.box(.16, 1.4, 3.6, 0x1d2427, [s * 28.28, DRY_Y + 5.4, 40 + i * 14]);
      for (let k = 0; k < 5; k++) b.box(.2, .12, 3.4, 0x4c555a, [s * 28.2, DRY_Y + 4.9 + k * .22, 40 + i * 14]);
    }
    // wall-mounted floodlights with warm emissive faces
    for (let i = 0; i < 3; i++) {
      b.box(.5, .8, 1.6, 0x2a3033, [s * 27.7, 9.6, 44 + i * 22]);
      b.box(.2, .6, 1.3, 0xffe6b0, [s * 27.48, 9.6, 44 + i * 22]);
    }
    // safety railing between the vehicle lane and the ramp well
    b.box(.16, 1.1, 3.4, 0xc9b23c, [s * 27.2, DRY_Y + .55, 92]);
    b.box(3.4, .16, .16, 0xc9b23c, [s * 27.2, DRY_Y + 1.05, 92]);
  }
  // centre-line equipment: tool cart, cable reel and a damage-control locker
  b.box(2.4, .9, 1.4, 0xb49a42, [-9, DRY_Y + .45, 38]);
  b.box(2.2, .3, 1.2, 0x2b3032, [-9, DRY_Y + 1.05, 38]);
  b.cyl(.75, .75, .35, 12, 0x2a3032, [9, DRY_Y + .55, 38], [Math.PI / 2, 0, 0]);
  b.cyl(.3, .3, .5, 10, 0x6d5a3a, [9, DRY_Y + .55, 38], [Math.PI / 2, 0, 0]);
  b.box(2.6, 2.0, 1.2, 0x4c5a4e, [0, DRY_Y + 1.0, 38]);
  b.box(2.3, .18, .1, 0x2c3630, [0, DRY_Y + 1.35, 37.35]);
  // overhead conduit and hoses across the deck
  for (const s of [-1, 1]) {
    b.cyl(.14, .14, 58, 6, 0x6d7477, [s * 8, 16.0, 62], [Math.PI / 2, 0, 0]);
    b.cyl(.1, .1, 58, 6, 0x3b4347, [s * 10, 15.6, 62], [Math.PI / 2, 0, 0]);
  }
  // recessed ceiling fixtures + transverse beams over the vehicle deck
  for (let i = 0; i < 7; i++) {
    b.box(30, .35, .6, 0x333a3e, [0, 16.9, 40 + i * 8]);
    b.box(2.2, .14, 4.4, 0xfff0c8, [0, 16.55, 42 + i * 8]);
    b.box(2.5, .1, 4.8, 0xd8c090, [0, 16.62, 42 + i * 8]);
  }
  for (let i = 0; i < 5; i++) b.cyl(.06, .06, 4.4, 5, 0x24292b, [0, 15.3 - i * .25, 42 + i * 11], [0, 0, Math.PI / 2]);
  // hazard chevrons across the ramp lip and a steel threshold plate
  for (let i = 0; i < 12; i++) {
    b.box(4.4, .05, 2.2, i % 2 ? 0xd8b23a : 0x24282a, [-24.2 + i * 4.4, DRY_Y + .07, 91.4]);
  }
  b.box(WELL_HALF * 2 - 2, .12, 2.2, 0x4a5256, [0, DRY_Y + .04, 89.8]);
  for (const s of [-1, 1]) {
    b.cyl(.5, .6, .9, 10, 0x2b3032, [s * 24, DRY_Y + .45, 90]);
    b.cyl(.55, .55, .16, 12, 0x6b5a3a, [s * 24, DRY_Y + .92, 90]);
  }
  // bright dock-edge floods aimed down at the ramp and the water beyond
  for (const s of [-1, 1]) {
    b.box(1.4, .5, .5, 0x2a3033, [s * 26.5, 7.4, 88]);
    b.box(1.0, .34, .2, 0xffe3a6, [s * 26.5, 7.4, 87.72]);
  }
  // warm work lights inside the well (the flight deck shadows the dock)
  for (const [lx, lz, inten] of [[0, 44, 70], [-13, 92, 90], [13, 92, 90], [0, 150, 110], [0, 186, 80], [0, 62, 85], [0, 80, 80]]) {
    const pl = new THREE.PointLight(0xffe0ae, inten, 78, 1.7);
    pl.position.set(lx, 12.5, lz); pl.castShadow = false; group.add(pl);
  }
  for (const s of [-1, 1]) {
    const pl = new THREE.PointLight(0xffd9a0, 34, 30, 1.8);
    pl.position.set(s * 23.5, 7.6, 62); pl.castShadow = false; group.add(pl);
  }
  const rampLight = new THREE.PointLight(0xffe4b8, 46, 34, 1.8);
  rampLight.position.set(0, 8.2, 88); rampLight.castShadow = false; group.add(rampLight);
  // lowered stern gate / ramp into the sea
  b.box(WELL_HALF * 2 + 2, .9, 18, DECK2, [0, .4, 209], [.26, 0, 0]);
  b.box(WELL_HALF * 2 + 2, .18, 2.0, STRIPE, [0, 1.9, 202.5]);
  for (let i = 0; i < 6; i++) b.box(WELL_HALF * 2 - 6, .12, .5, 0x4a5255, [0, .9, 202 + i * 2.6]);

  // ------------------------------------------------------------- FLIGHT DECK
  b.box(BEAM + 12, 2.6, LEN, DECK, [0, 27.0, 0]);
  b.box(BEAM - 6, .5, 64, DECK, [0, 27.9, -168]);
  // angled landing deck
  b.box(34, 1.5, 150, DECK, [-16, 27.4, -62], [0, .13, 0]);
  // deck edges / catwalks
  for (const s of [-1, 1]) {
    b.box(2.6, 1.3, 396, HULL2, [s * (BEAM / 2 + 1.5), 25.9, 0]);
    b.box(.24, 1.1, 396, 0x5c6468, [s * (BEAM / 2 + 2.8), 27.4, 0]);
    for (let i = 0; i < 32; i++) b.box(.12, 1.5, .12, 0x5c6468, [s * (BEAM / 2 + 2.6), 28.0, -190 + i * 12.2]);
    b.box(2.8, .3, 396, 0x616a6e, [s * (BEAM / 2 + 2.6), 28.6, 0]);
  }
  // elevators
  for (const z of [-140, -40, 60]) {
    b.box(19, .45, 22, DECK2, [-12, 28.25, z]);
    b.box(19, .12, .24, 0x8a8a78, [-12, 28.55, z - 10.8]);
    b.box(19, .12, .24, 0x8a8a78, [-12, 28.55, z + 10.8]);
  }
  // island superstructure (starboard)
  b.box(19, 11, 54, ISLAND, [28, 33.5, -18]);
  b.box(16, 5.5, 38, ISLAND, [27, 41.5, -12]);
  b.box(11, 4.5, 18, ISLAND, [24, 46.5, -6]);
  b.box(9, 9, 9, ISLAND, [24, 54, -4]);
  b.box(13, .6, 24, 0x6a7378, [27, 38.2, -22]);
  b.box(11, .6, 16, 0x6a7378, [26, 44.5, 2]);
  // windows
  for (let i = 0; i < 8; i++) b.box(.3, .9, 2.1, 0x1a2c36, [18.4, 35.5, -42 + i * 4.6]);
  for (let i = 0; i < 6; i++) b.box(.3, .8, 1.9, 0x1a2c36, [18.9, 40.5, -30 + i * 4.6]);
  // bridge glass
  b.box(.4, 1.8, 13, 0x15262f, [19.0, 46.7, 4]);
  b.box(.4, 1.5, 7, 0x15262f, [19.0, 52.5, -4]);
  // radar mast
  b.cyl(.28, .4, 20, 8, 0x6d7477, [24, 63, -4]);
  b.cyl(.16, .22, 9, 6, 0x5a6265, [24, 74, -4]);
  b.box(3.8, .22, .22, 0x8a9092, [24, 69, -4]);
  b.box(.22, .22, 5.0, 0x8a9092, [24, 66, -4]);
  // CIWS / missile launchers
  b.cyl(1.0, 1.2, 1.1, 10, 0x6c7376, [-30, 28.8, -100]);
  b.cyl(.17, .21, 2.6, 6, 0x2a2e2f, [-30, 30.1, -101.3], [Math.PI / 2, 0, 0]);
  b.box(2.6, 2.2, 4.4, 0x4f585c, [30, 29.2, 100]);
  for (let i = 0; i < 6; i++) b.cyl(.25, .25, .1, 6, 0x1f2425, [29.1 + (i % 3) * .85, 30.1, 98.5 + Math.floor(i / 3) * 1.5], [Math.PI / 2, 0, 0]);
  // anchor chains and hawse pipes
  for (const s of [-1, 1]) {
    b.cyl(.36, .44, .9, 8, 0x202527, [s * 26, 5.4, -176], [Math.PI / 2, 0, 0]);
    b.box(.8, 2.4, .8, 0x2e3437, [s * 26, 3.8, -172]);
  }
  // life-raft canisters
  for (let i = 0; i < 7; i++) b.cyl(.4, .4, 1.4, 8, 0xd8d5c2, [18.6, 31.6, 6 + i * 3.2], [0, 0, Math.PI / 2]);
  // deck crane / boom
  b.box(1.3, 6.5, 1.3, 0x5b6366, [-32, 31.6, 130]);
  b.box(1.0, 1.0, 13, 0x6d7477, [-32, 34.3, 124], [.2, 0, 0]);
  b.cyl(.13, .13, 7, 6, 0x2b3032, [-32, 35.2, 117.6]);
  // arresting wires + bow catapult tracks
  for (let i = 0; i < 3; i++) b.box(52, .09, .09, 0x15191a, [0, 28.35, 96 + i * 13]);
  for (const x of [-7, 7]) b.box(1.3, .13, 58, 0x23282b, [x, 28.35, -140]);
  // jet blast deflector
  b.box(14, 2.8, .55, 0x4f585c, [18, 29.7, -82], [-.38, 0, 0]);
  // deck tractors
  b.box(3.4, 1.6, 2.4, 0xb49a42, [-30, 29.0, 22]);
  b.box(2.3, .85, 1.7, 0x2b3032, [-30, 30.1, 22]);

  // ------------------------------------------------------- STERN ACCESS STAIR
  // External stair tower on the starboard quarter, rising from the water at the
  // open stern to the flight deck.  It is the only walkable route between the
  // well dock (lowest deck) and the hangar / flight-deck level.
  const STAIR_X = 36, STAIR_HW = 4, STAIR_Z0 = 221.5, STAIR_RUN = 1.0;
  const STAIR_BASE = 1.2, STAIR_RISE = 1.35, STAIR_STEPS = 20;
  for (let i = 0; i < STAIR_STEPS; i++) {
    const lz = STAIR_Z0 - i * STAIR_RUN;
    const y = STAIR_BASE + i * STAIR_RISE;
    b.box(STAIR_HW * 2, .3, 1.15, i % 2 ? 0x535c60 : 0x495256, [STAIR_X, y - .15, lz]);
    b.box(STAIR_HW * 2 - .6, .06, .22, STRIPE, [STAIR_X, y + .03, lz + .42]);
  }
  // landing that overlaps the flight-deck edge so the stair connects to it
  b.box(26, .35, 10, 0x4e575b, [STAIR_X - 11, FLIGHT_Y - .18, 197]);
  for (let i = 0; i <= 4; i++) {
    // scaffold legs and cross bracing under the tower
    const lz = STAIR_Z0 - 3 + i * 5;
    for (const sx of [STAIR_X - STAIR_HW + .3, STAIR_X + STAIR_HW - .3]) {
      b.box(.35, 30, .35, 0x3d4549, [sx, 14.5, lz]);
    }
  }
  for (const sx of [STAIR_X - STAIR_HW, STAIR_X + STAIR_HW]) {
    b.box(.18, 1.1, 22, 0x8f938c, [sx, FLIGHT_Y - 12, 212], [Math.atan2(FLIGHT_Y - STAIR_BASE, STAIR_STEPS * STAIR_RUN), 0, 0]);
  }

  // ------------------------------------------------ STERN DECK WALKWAYS
  // The flooded well dock no longer dead-ends at the water: two side catwalks
  // run the length of the dock to a stern platform, and a short connector
  // reaches the stair tower.  This is the continuous walkable route from the
  // vehicle deck / landing craft up to the flight deck.
  const CAT_X = 26.5, CAT_HW = 2.5, CAT_Z0 = 92, CAT_Z1 = 202;
  for (const side of [-1, 1]) {
    const x = side * CAT_X;
    // segmented deck plates
    for (let z = CAT_Z0 + 5; z < CAT_Z1; z += 10) {
      b.box(CAT_HW * 2, .32, 9.4, (z / 10 | 0) % 2 ? 0x4a5358 : 0x424a4f, [x, 1.64, z]);
      b.box(CAT_HW * 2 - .3, .05, .18, STRIPE, [x, 1.82, z - 4.4]);
    }
    // inner handrail (posts + two rails) keeps infantry out of the water
    for (let z = CAT_Z0 + 2; z <= CAT_Z1; z += 6) {
      b.box(.12, 1.25, .12, 0x8b9086, [x - side * (CAT_HW - .2), 2.45, z]);
    }
    b.box(.1, .1, CAT_Z1 - CAT_Z0, 0x9aa094, [x - side * (CAT_HW - .2), 3.02, (CAT_Z0 + CAT_Z1) / 2]);
    b.box(.07, .07, CAT_Z1 - CAT_Z0, 0x737a70, [x - side * (CAT_HW - .2), 2.42, (CAT_Z0 + CAT_Z1) / 2]);
    // outer kick plate against the hull wall
    b.box(.18, .35, CAT_Z1 - CAT_Z0, 0x353c40, [x + side * (CAT_HW - .1), 1.95, (CAT_Z0 + CAT_Z1) / 2]);
  }
  // stern cross platform bridging both catwalks
  b.box(59, .4, 13, 0x454d52, [0, 1.62, 206]);
  for (let x = -27; x <= 27; x += 6) b.box(.12, 1.2, .12, 0x8b9086, [x, 2.42, 212.2]);
  b.box(56, .1, .1, 0x9aa094, [0, 3.0, 212.2]);
  // connector down to the stair tower
  b.box(17, .38, 12, 0x4b5358, [33, 1.02, 217]);
  b.box(2.2, .08, 12, STRIPE, [25.6, 1.23, 217]);
  // stair-base landing plate and guide lights
  b.box(16, .28, 4, 0x515a5e, [33, 1.06, 222]);
  for (let i = 0; i < 5; i++) {
    const z = 219 - i * 4.4;
    b.box(.28, .18, .28, 0xffd27a, [40.4, 2.0, z]);
  }
  // overhead "DECK ACCESS" sign above the stair entrance
  const signC = document.createElement('canvas'); signC.width = 512; signC.height = 128;
  const sctx = signC.getContext('2d');
  sctx.fillStyle = '#12312b'; sctx.fillRect(0, 0, 512, 128);
  sctx.strokeStyle = '#e9b95a'; sctx.lineWidth = 6; sctx.strokeRect(8, 8, 496, 112);
  sctx.font = 'bold 54px Arial'; sctx.fillStyle = '#f3e6b8'; sctx.textAlign = 'center';
  sctx.fillText('DECK ACCESS ▲', 256, 62);
  sctx.font = 'bold 28px Arial'; sctx.fillStyle = '#9fd8c4';
  sctx.fillText('FLIGHT DECK / HANGAR', 256, 100);
  const signTex = new THREE.CanvasTexture(signC); signTex.colorSpace = THREE.SRGBColorSpace; signTex.anisotropy = maxAniso;
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(9, 2.25), new THREE.MeshBasicMaterial({ map: signTex, transparent: true }));
  sign.position.set(33, 5.0, 211.5); sign.rotation.y = Math.PI; group.add(sign);
  const hull = b.mesh(vertexMat()); group.add(hull);

  // Lowest-deck paint: lane arrows, dock name and hull number.
  const wc = document.createElement('canvas'); wc.width = 512; wc.height = 512;
  const wx = wc.getContext('2d');
  wx.clearRect(0, 0, 512, 512);
  wx.strokeStyle = 'rgba(228,186,70,.85)'; wx.lineWidth = 6;
  wx.strokeRect(24, 24, 464, 464);
  wx.font = 'bold 66px Arial'; wx.fillStyle = 'rgba(228,186,70,.9)'; wx.textAlign = 'center';
  wx.fillText('WELL DOCK', 256, 132);
  wx.font = 'bold 42px Arial'; wx.fillStyle = 'rgba(220,220,205,.8)';
  wx.fillText('LHD-27', 256, 430);
  // lane arrows pointing aft toward the landing craft
  wx.fillStyle = 'rgba(228,186,70,.75)';
  for (const x of [150, 362]) {
    for (let i = 0; i < 3; i++) {
      const y = 200 + i * 66;
      wx.beginPath(); wx.moveTo(x, y); wx.lineTo(x - 26, y + 34); wx.lineTo(x + 26, y + 34); wx.closePath(); wx.fill();
    }
  }
  const wtex = new THREE.CanvasTexture(wc); wtex.colorSpace = THREE.SRGBColorSpace; wtex.anisotropy = maxAniso;
  const wmark = new THREE.Mesh(new THREE.PlaneGeometry(52, 52), new THREE.MeshBasicMaterial({ map: wtex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }));
  wmark.rotation.x = -Math.PI / 2; wmark.position.set(0, DRY_Y + .07, 64); group.add(wmark);

  // ------------------------------------------------------------- DECK MARKINGS
  const c = document.createElement('canvas'); c.width = 256; c.height = 1024;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 1024);
  ctx.strokeStyle = 'rgba(220,218,200,.85)'; ctx.lineWidth = 3;
  ctx.setLineDash([26, 22]); ctx.beginPath(); ctx.moveTo(128, 40); ctx.lineTo(128, 930); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(220,218,200,.7)'; ctx.lineWidth = 2;
  for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.moveTo(62 + i * 14, 20); ctx.lineTo(62 + i * 14, 80); ctx.stroke(); }
  ctx.font = 'bold 74px Arial'; ctx.fillStyle = 'rgba(225,223,205,.85)'; ctx.textAlign = 'center';
  ctx.fillText('27', 128, 120);
  ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(225,223,205,.75)';
  ctx.strokeRect(84, 700, 88, 240);
  ctx.beginPath(); ctx.moveTo(44, 430); ctx.lineTo(212, 430); ctx.stroke();
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
  const mark = new THREE.Mesh(new THREE.PlaneGeometry(74, 372), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  mark.rotation.x = -Math.PI / 2; mark.position.set(0, 28.4, 0); group.add(mark);

  // Active axial runway overlay: solid edge bars, dashed centreline and
  // touchdown-zone blocks.  The air wing uses local x = -10, so the paint is
  // laid down exactly under the takeoff lane and reads clearly from the stern.
  const rc = document.createElement('canvas'); rc.width = 128; rc.height = 1024;
  const rx = rc.getContext('2d');
  rx.clearRect(0, 0, 128, 1024);
  rx.strokeStyle = 'rgba(232,230,212,.92)'; rx.lineWidth = 4;
  rx.beginPath(); rx.moveTo(8, 8); rx.lineTo(8, 1016); rx.stroke();
  rx.beginPath(); rx.moveTo(120, 8); rx.lineTo(120, 1016); rx.stroke();
  rx.setLineDash([30, 26]); rx.lineWidth = 5;
  rx.beginPath(); rx.moveTo(64, 10); rx.lineTo(64, 1014); rx.stroke();
  rx.setLineDash([]);
  rx.fillStyle = 'rgba(232,230,212,.9)';
  for (let i = 0; i < 9; i++) {
    const y = 760 + i * 26;
    for (const x of [30, 88]) rx.fillRect(x, y, 10, 18);
  }
  const rtex = new THREE.CanvasTexture(rc); rtex.colorSpace = THREE.SRGBColorSpace; rtex.anisotropy = maxAniso;
  const rmark = new THREE.Mesh(new THREE.PlaneGeometry(26, 376), new THREE.MeshBasicMaterial({
    map: rtex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4
  }));
  rmark.rotation.x = -Math.PI / 2; rmark.position.set(-10, 28.43, 0); group.add(rmark);
  // Yellow taxi links from the ready aircraft to the runway.
  for (const z of [60, 108]) {
    const tl = new THREE.Mesh(new THREE.PlaneGeometry(22, .65), new THREE.MeshBasicMaterial({ color: 0xd9b23c, transparent: true, opacity: .8, depthWrite: false }));
    tl.rotation.x = -Math.PI / 2; tl.position.set(-23, 28.43, z); group.add(tl);
  }
  {
    const tl = new THREE.Mesh(new THREE.PlaneGeometry(13, .65), new THREE.MeshBasicMaterial({ color: 0xd9b23c, transparent: true, opacity: .8, depthWrite: false }));
    tl.rotation.x = -Math.PI / 2; tl.position.set(8.5, 28.43, 148); group.add(tl);
  }
  // Huge flight-deck hull number near the stern, the visual anchor of the ship.
  const nc = document.createElement('canvas'); nc.width = 256; nc.height = 256;
  const nx = nc.getContext('2d');
  nx.clearRect(0, 0, 256, 256);
  nx.font = 'bold 210px Arial'; nx.textAlign = 'center'; nx.textBaseline = 'middle';
  nx.fillStyle = 'rgba(226,224,206,.88)'; nx.fillText('27', 128, 138);
  const ntex = new THREE.CanvasTexture(nc); ntex.colorSpace = THREE.SRGBColorSpace; ntex.anisotropy = maxAniso;
  const num = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshBasicMaterial({
    map: ntex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4
  }));
  num.rotation.x = -Math.PI / 2; num.position.set(-2, 28.43, 120); group.add(num);

  // ------------------------------------------------------------- RUNWAY LIGHTS
  const lightGeo = new THREE.SphereGeometry(.2, 5, 4);
  const lightMat = new THREE.MeshBasicMaterial({ color: 0xffd27a });
  const lights = new THREE.InstancedMesh(lightGeo, lightMat, 120);
  const m = new THREE.Matrix4();
  let li = 0;
  for (const s of [-1, 1]) for (let i = 0; i < 40; i++) { m.makeTranslation(s * 36, 28.6, -190 + i * 9.6); lights.setMatrixAt(li++, m); }
  for (let i = 0; i < 28; i++) { m.makeTranslation(-32 + (i % 2) * 64, 28.6, 150 - i * 4.2); lights.setMatrixAt(li++, m); }
  lights.count = li; lights.instanceMatrix.needsUpdate = true; lights.visible = false; group.add(lights);
  world.carrierLights = lights;

  // ------------------------------------------------------------- RADAR + DISH
  const radar = new THREE.Group();
  const rb = new PartBuilder();
  rb.box(3.8, .2, .2, 0xa0a6a8, [0, 0, 0]);
  rb.box(.2, .2, 3.4, 0xa0a6a8, [0, 0, 0]);
  rb.box(1.1, .55, 1.1, 0x6b7377, [0, -.32, 0]);
  radar.add(rb.mesh(vertexMat())); radar.position.set(24, 65, -4); group.add(radar);
  const dish = new THREE.Mesh(new THREE.SphereGeometry(2.3, 16, 8, 0, Math.PI * 2, 0, Math.PI / 3), new THREE.MeshStandardMaterial({ color: 0xbfc5c0, side: THREE.DoubleSide, roughness: .6 }));
  dish.rotation.x = -1.2; dish.position.set(22, 47, -28); group.add(dish);

  // ------------------------------------------------------------- PARKED AIR WING
  // The flight deck is populated by *real* Vehicle instances (see the spawn
  // table below) so every airframe can be boarded and flown.  Nothing is
  // baked into the static hull: otherwise the player would walk up to a plane
  // that looks ready but cannot be entered.
  world.carrierRotors = [];

  // ------------------------------------------------------------- CREW
  const crewSpots = [[12, FLIGHT_Y, 6], [24, FLIGHT_Y, 92], [26, FLIGHT_Y, 4], [-22, FLIGHT_Y, 112], [-23.5, DRY_Y, 55], [23.5, DRY_Y, 75], [-9, DRY_Y, 38], [10.5, DRY_Y, 42]];
  const crewModels = [];
  crewSpots.forEach((p, i) => {
    const s = buildSoldierModel('blue', i === 0 ? 'naval' : 'crew');
    s.group.position.set(p[0], p[1], p[2]); s.group.rotation.y = i * 1.7;
    s.group.scale.setScalar(1.08); group.add(s.group);
    crewModels.push(s);
  });

  // ------------------------------------------------------------- HULL LABEL
  const lc = document.createElement('canvas'); lc.width = 256; lc.height = 64;
  const lctx = lc.getContext('2d'); lctx.fillStyle = 'rgba(30,36,40,1)'; lctx.fillRect(0, 0, 256, 64);
  lctx.font = 'bold 46px Arial'; lctx.fillStyle = '#d8d8c8'; lctx.textAlign = 'center'; lctx.textBaseline = 'middle'; lctx.fillText('LHD-27', 128, 34);
  const lt = new THREE.CanvasTexture(lc); lt.colorSpace = THREE.SRGBColorSpace; lt.anisotropy = maxAniso;
  for (const s of [-1, 1]) {
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(8, 2), new THREE.MeshBasicMaterial({ map: lt }));
    pl.position.set(28 + s * 9.52, 36.0, -18); pl.rotation.y = s * Math.PI / 2; group.add(pl);
  }
  // Aft-facing island number, visible from the flight-deck spawn.
  const ic = document.createElement('canvas'); ic.width = 512; ic.height = 128;
  const ix = ic.getContext('2d');
  ix.clearRect(0, 0, 512, 128);
  ix.font = 'bold 104px Arial'; ix.textAlign = 'center'; ix.textBaseline = 'middle';
  ix.fillStyle = 'rgba(228,226,210,.94)'; ix.fillText('27', 256, 70);
  const itex = new THREE.CanvasTexture(ic); itex.colorSpace = THREE.SRGBColorSpace; itex.anisotropy = maxAniso;
  const inum = new THREE.Mesh(new THREE.PlaneGeometry(10, 2.5), new THREE.MeshBasicMaterial({
    map: itex, transparent: true, depthWrite: false
  }));
  inum.position.set(28, 35.4, 9.06); group.add(inum);

  world.scene.add(group);

  // ------------------------------------------------------------- WALKABLE SURFACES
  // Surfaces are stacked: the well deck sits below the flight deck.  The world
  // lookup is height-aware, so a unit in the well stays on DRY_Y and a unit on
  // the deck stays on FLIGHT_Y instead of teleporting between them.
  const dry = W(0, 64), ramp1 = W(0, 97), ramp2 = W(0, 107);
  world.addSurface(dry.x, dry.z, WELL_HALF, 28, DRY_Y);
  world.addSurface(ramp1.x, ramp1.z, WELL_HALF, 8, 1.35);
  world.addSurface(ramp2.x, ramp2.z, WELL_HALF, 6, .85);
  // Full flight deck (forward + aft) is walkable; the height-aware lookup keeps
  // it from bleeding into the well deck underneath.  The two rectangles
  // overlap by 8 m at local z 40 so there is no seam a vehicle can fall
  // through (the previous butt-join excluded the exact boundary line).
  const fwdDeck = W(0, -80), aftDeck = W(0, 120);
  world.addSurface(fwdDeck.x, fwdDeck.z, BEAM / 2 + 4, 124, FLIGHT_Y);
  world.addSurface(aftDeck.x, aftDeck.z, BEAM / 2 + 4, 84, FLIGHT_Y);
  world.addSurface(cx + 16, cz + 62, 17, 75, FLIGHT_Y, .13);
  // Stern stair steps (visual geometry is built above).
  for (let i = 0; i < STAIR_STEPS; i++) {
    const p = W(STAIR_X, STAIR_Z0 - i * STAIR_RUN);
    world.addSurface(p.x, p.z, STAIR_HW, .6, STAIR_BASE + i * STAIR_RISE);
  }
  // Top landing bridges the stair to the flight-deck edge.  It stops just
  // short of the top steps so descending never skips a stair tread.
  const landing = W(STAIR_X - 11, 197);
  world.addSurface(landing.x, landing.z, 13, 5, FLIGHT_Y);

  // Side catwalks, stern platform and stair connector are all walkable.
  for (const side of [-1, 1]) {
    const cat = W(side * CAT_X, (CAT_Z0 + CAT_Z1) / 2);
    world.addSurface(cat.x, cat.z, CAT_HW, (CAT_Z1 - CAT_Z0) / 2, 1.8);
  }
  const sternDeck = W(0, 206);
  world.addSurface(sternDeck.x, sternDeck.z, 29.5, 6.5, 1.8);
  const stairLanding = W(33, 217);
  world.addSurface(stairLanding.x, stairLanding.z, 8.5, 6, 1.2);

  // Rails: keep infantry on the catwalks instead of letting them step into the
  // flooded dock.  Vertically bounded so they never interfere with the flight
  // deck far above.
  for (const side of [-1, 1]) {
    const inner = W(side * (CAT_X - CAT_HW + .3), (CAT_Z0 + CAT_Z1) / 2);
    world.addCollider(inner.x, inner.z, .22, (CAT_Z1 - CAT_Z0) / 2, 0, -Infinity, 12);
    const outer = W(side * (CAT_X + CAT_HW - .1), (CAT_Z0 + CAT_Z1) / 2);
    world.addCollider(outer.x, outer.z, .3, (CAT_Z1 - CAT_Z0) / 2, 0, -Infinity, 12);
  }
  // stern rails, with the stair connector left open on the starboard side
  const sternRail = W(0, 213.2);
  world.addCollider(sternRail.x, sternRail.z, 22, .3, 0, -Infinity, 12);
  const sternInner = W(0, 199.3);
  world.addCollider(sternInner.x, sternInner.z, 24, .3, 0, -Infinity, 12);
  // Outer edges of the stair landing: without these a bot descending the
  // tower can drift off the open platform and end up swimming beside the ship.
  const landingAft = W(33, 223);
  world.addCollider(landingAft.x, landingAft.z, 8.5, .3, 0, -Infinity, 12);
  const landingOuter = W(41.5, 217);
  world.addCollider(landingOuter.x, landingOuter.z, .3, 6, 0, -Infinity, 12);
  // Flight-deck safety nets.  Vertically bounded so they only affect units on
  // the flight deck: infantry can no longer stroll off the 28 m edge into the
  // sea and end up swimming under the hull.  A gap is left on the starboard
  // stern quarter where the stair landing joins the deck.
  const DECK_X = BEAM / 2 + 3.2;
  for (const side of [-1, 1]) {
    const edge = W(side * DECK_X, 0);
    world.addCollider(edge.x, edge.z, .45, 197, 0, 26, 31);
  }
  const bowEdge = W(0, -196);
  world.addCollider(bowEdge.x, bowEdge.z, BEAM / 2 + 3.2, .45, 0, 26, 31);
  const sternPort = W(-13, 197);
  world.addCollider(sternPort.x, sternPort.z, 33, .4, 0, 26, 31);
  const sternStar = W(39, 197);
  world.addCollider(sternStar.x, sternStar.z, 6, .4, 0, 26, 31);

  // Island superstructure colliders.
  world.addCollider(cx - 28, cz + 18, 9.5, 27, 0);
  world.addCollider(cx - 27, cz + 12, 8, 19, 0);
  world.addCollider(cx - 24, cz + 6, 5.5, 9, 0);
  // Divider between the two embarkation halves (low enough to see over).
  // Only exists on the vehicle deck; the flight deck above stays clear.
  world.addCollider(cx, cz - 146, 1.2, 52, 0, -Infinity, 12);
  // Hold units inside the well deck: forward bulkhead, side walls and the
  // transverse bulkhead shoulders.  Without these a bot walks into the hull
  // mesh and drops into the sea underneath the ship.  Bounded below deck
  // height so they never block walking across the flight deck above.
  const WELL_TOP = 12;
  const fwdWall = W(0, 36.5);
  world.addCollider(fwdWall.x, fwdWall.z, WELL_HALF, 1.4, 0, -Infinity, WELL_TOP);
  for (const side of [-1, 1]) {
    const wall = W(side * (WELL_HALF + .6), 64);
    world.addCollider(wall.x, wall.z, .9, 28, 0, -Infinity, WELL_TOP);
    const bulk = W(side * 30, 90);
    world.addCollider(bulk.x, bulk.z, 13, 2, 0, -Infinity, WELL_TOP);
  }

  // ------------------------------------------------------------- SPAWN POINTS
  const teamInf = (side) => {
    const sx = side === 'blue' ? -1 : 1; // local x; blue = port
    // Keep the whole row inside the central opening of the transverse
    // bulkhead (|x| < 16) so nobody spawns embedded in the aft wall.
    return [
      [6 * sx, 80], [10 * sx, 84], [14 * sx, 80], [2 * sx, 84],
      [12 * sx, 86], [8 * sx, 82], [15 * sx, 85], [4 * sx, 80],
    ].map(([lx, lz]) => ({ ...W(lx, lz), y: DRY_Y }));
  };
  const teamVehicles = (side) => {
    const sx = side === 'blue' ? -1 : 1;
    return [
      [13 * sx, 56], [20 * sx, 61], [14 * sx, 74], [21 * sx, 80],
    ].map(([lx, lz], i) => ({ ...W(lx, lz), yaw: 0, y: DRY_Y }));
  };
  const teamBoats = (side) => {
    const sx = side === 'blue' ? -1 : 1;
    const rows = [
      { z: 104, depart: 999, ai: false }, // player craft closest to the deck
      { z: 128, depart: 18, ai: true },
      { z: 152, depart: 9, ai: true },
      { z: 176, depart: 0, ai: true },
    ];
    return rows.map((r) => ({ ...W(14 * sx, r.z), yaw: 0, landing: true, ai: r.ai, depart: r.depart }));
  };
  const blueInf = teamInf('blue'), redInf = teamInf('red');
  const blueVeh = teamVehicles('blue'), redVeh = teamVehicles('red');
  const blueBoats = teamBoats('blue'), redBoats = teamBoats('red');

  // --------------------------------------------------------- AIR WING PARKING
  // One long axial runway (local x = -10) runs bow-to-stern so the AI wing can
  // take off with a full 370 m roll and climb out over the stern, straight
  // toward the islands in view of the player's flight-deck spawn.  The player's
  // airframes are chocked outboard along the port edge, noses facing aft, so
  // they are easy to see, walk up to and board without standing on the runway.
  const park = (lx, lz, yaw = 0, extra = {}) => ({ ...W(lx, lz), y: FLIGHT_Y, yaw, ai: false, ...extra });
  const deckJets = [
    // AI launch flight, echeloned down the centreline runway.
    park(-10, -170, 0, { ai: true }),
    park(-10, -106, 0, { ai: true }),
    park(-10, -42, 0, { ai: true, variant: 'bomber' }),
    // Player jets: one on ready alert right in front of the spawn, two in the
    // port row beside the runway.
    park(14, 148, 0),
    park(-36, 108, 0, { variant: 'attack' }),
    park(-36, 60, 0),
  ];
  const deckHelis = [
    // AI helicopters lift off vertically at the opening on the starboard side.
    park(34, 96, .4, { ai: true }),
    park(30, 40, .4, { ai: true }),
    // Player helicopters: one a short walk from spawn, one amidships.
    park(34, 142, 1.0),
    park(-36, 20, 1.0),
  ];
  // Deck tractors / rolling stock parked at the stern corners, clear of the
  // runway, the spawn and the aircraft boarding paths.
  const deckVehicles = [
    park(-42, 188, 0), park(-42, 178, 0), park(42, 188, 0), park(40, 196, 0),
  ];
  // Blue deck crew musters on both the flight deck and the vehicle deck.
  // Flight-deck musters stay outboard of the centreline runway.
  const flightInf = [
    [-40, 20], [-40, 70], [-40, 118], [38, 20], [38, 70], [38, 118], [38, 160], [-40, 160],
  ].map(([lx, lz]) => ({ ...W(lx, lz), y: FLIGHT_Y }));
  const blueCarrierInf = [...blueInf, ...flightInf];

  // Continuous deck-access route used by AI deck patrols: vehicle deck ->
  // starboard catwalk -> stern platform -> stair tower -> flight deck.
  // Waypoints stay on top of the actual walkable rectangles: the two corners
  // between the well deck, side catwalk and stern platform get an extra point
  // each, otherwise a bot walking the diagonal clips through the gap where
  // neither surface contains the sampled position and drops into the water.
  const accessPath = [
    [0, 88], [20, 88], [CAT_X, 88], [CAT_X, 94], [CAT_X, 140], [CAT_X, 190],
    [CAT_X, 205], [CAT_X, 208], [33, 216], [36, 221], [36, 214], [36, 205],
    [36, 198], [30, 195], [20, 190], [0, 170]
  ].map(([lx, lz]) => W(lx, lz));

  return {
    group, radar, dish, crewModels, accessPath,
    x: cx, z: cz,
    center: { x: cx, z: cz },
    deckY: FLIGHT_Y,
    spawnDeckY: DRY_Y,
    well: { x: W(0, 145).x, z: W(0, 145).z, hw: WELL_HALF, hd: 55, y: 0.15 },
    spawns: {
      // Every entry here becomes a boardable Vehicle.  The flight deck is
      // deliberately crowded with an air wing (jets, a bomber and four
      // helicopters) plus deck rolling stock; the well deck keeps the armour.
      jets: deckJets,
      helis: deckHelis,
      infantry: [...blueCarrierInf, ...redInf],
      infantryBlue: blueCarrierInf,
      infantryRed: redInf,
      // Dedicated player start on the flight deck, beside the taxiway: the
      // opening view looks down the runway and air wing instead of into the
      // back of a squad mate on the lowest deck.
      player: { ...W(20, 178), y: FLIGHT_Y },
      tanks: [...blueVeh.slice(0, 2), ...redVeh.slice(0, 2)],
      apcs: [...blueVeh.slice(2), ...redVeh.slice(2)],
      trucks: deckVehicles.slice(0, 2),
      buggies: deckVehicles.slice(2),
      boats: [...blueBoats, ...redBoats],
    }
  };
}
