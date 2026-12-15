// Showcase city for the lobby backdrop, built with the same public simulation API
// players use. A new game always starts on an empty river valley.
import { GRID } from './config.js';

export function buildDemoCity(game) {
  game.budget = 50000000;
  // The demo layout was authored on a 48×48 map; centre it in the open world.
  const O = Math.round((GRID - 48) / 2);
  const put = (x, z) => {
    const t = game.tileAt(x + O, z + O);
    if (!t) return;
    if (t.k === 'water') game.placeRoad(x + O, z + O, true);
    else if (t.k === 'grass' && game.isUnlocked('road')) game.placeRoad(x + O, z + O, false);
  };
  const line = (x1, z1, x2, z2) => {
    if (z1 === z2) { for (let x = Math.min(x1, x2); x <= Math.max(x1, x2); x++) put(x, z1); }
    else { for (let z = Math.min(z1, z2); z <= Math.max(z1, z2); z++) put(x1, z); }
  };

  // West district grid
  for (let x = 9; x <= 22; x++) { put(x, 14); put(x, 20); put(x, 29); put(x, 35); }
  for (let z = 14; z <= 35; z++) { put(9, z); put(15, z); put(22, z); }
  for (let x = 9; x <= 22; x++) put(x, 24);
  // Link the west grid to the roundabout's western port, then cross the river.
  put(23, 24);
  game.placeInterchange(25 + O, 24 + O);
  line(27, 24, 43, 24);
  // Second and third bridges
  line(27, 18, 45, 18);
  line(27, 31, 45, 31);
  // East district grid
  for (let z = 13; z <= 37; z++) { put(27, z); put(34, z); put(40, z); put(45, z); }
  for (let x = 27; x <= 45; x++) { put(x, 13); put(x, 37); }
  for (let z = 18; z <= 31; z++) put(37, z);

  // Upgrade key corridors
  const upgrades = [
    [15, 24], [16, 24], [17, 24], [18, 24], [19, 24], [20, 24], [21, 24], [22, 24],
    [18, 14], [18, 18], [18, 20], [18, 29], [18, 32], [9, 24], [15, 20], [15, 29],
    [34, 24], [34, 18], [34, 31], [40, 24], [27, 24], [27, 18], [27, 31], [15, 35], [22, 20],
  ];
  // find real existing road cells near these coordinates (interchange ports are not plain roads)
  for (const [x, z] of upgrades) if (game.tileAt(x + O, z + O)?.k === 'road') game.upgradeRoad(x + O, z + O);
  for (const [x, z] of upgrades.slice(0, 8)) if (game.tileAt(x + O, z + O)?.k === 'road' && game.tileAt(x + O, z + O).lanes === 3) game.upgradeRoad(x + O, z + O);

  let placedId = 0;
  for (const b of game.buildingOrder) if (b.id > placedId) placedId = b.id;
  // deterministic generator
  let seed = 987654321;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  const tryPlace = (type, count, tries = 800) => {
    let done = 0;
    for (let i = 0; i < tries && done < count; i++) {
      const gx = 6 + Math.floor(rnd() * 38) + O;
      const gz = 8 + Math.floor(rnd() * 30) + O;
      const res = game.placeBuilding(type, gx, gz);
      if (res.ok) done++;
    }
    return done;
  };

  // Unlock progression order; homes generate the trips that fill the streets.
  tryPlace('cottage', 9);
  tryPlace('townhouse', 8);
  tryPlace('shop', 3);
  tryPlace('kiosk', 3);
  tryPlace('three', 7);
  tryPlace('farm', 2);
  tryPlace('bath', 2);
  tryPlace('panel', 6);
  tryPlace('dorm', 3);
  tryPlace('factory', 2);
  tryPlace('busstop', 5);
  tryPlace('stalin', 3);
  tryPlace('brezhnevka', 2);
  tryPlace('metropolis', 2);

  // A couple of traffic signs on existing road cells.
  const signPlan = [['signal', 15, 24], ['speed40', 18, 29], ['main', 9, 24], ['signal', 34, 18], ['speed40', 27, 24]];
  for (const [sign, x, z] of signPlan) {
    if (game.tileAt(x + O, z + O)?.k === 'road') game.placeSign(x + O, z + O, sign);
  }
  game.budget = 300000;
  game.stats.buildingsBuilt = 0;
  game.stats.roadsBuilt = 0;
  game.stats.busLaunched = 0;
  return game;
}
