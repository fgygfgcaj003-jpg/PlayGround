import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CARRIER_ID, canUseSpawnBase, usableSpawnBases, defaultSpawnBase,
  resolveSpawnBase, recoverySpawnBase, nearestSpawnBase, isAmphibiousMode,
  openingOwner, homeStagingBase
} from '../src/spawnRules.js';

// Positions mirror util.js CAPTURE_POINTS so distance-based recovery behaves
// like the real map.
const POINTS = [
  { id: 'A', type: 'air', x: -800, z: -250 },
  { id: 'B', type: 'beach', x: -2500, z: -1050 },
  { id: 'D', type: 'fort', x: 2150, z: -750 },
  { id: 'F', type: 'carrier', x: 0, z: 3850 },
  { id: 'H', type: 'industry', x: -2150, z: -700 },
  { id: 'J', type: 'port', x: 2250, z: -1050 },
  { id: 'L', type: 'industry', x: -1950, z: -1200 },
  { id: 'G', type: 'city', x: 200, z: 100 }
];

function state(overrides = {}) {
  const base = {
    A: { owner: 'red' }, B: { owner: 'blue' }, D: { owner: 'red' },
    F: { owner: 'blue' }, H: { owner: 'red' }, J: { owner: 'blue' },
    L: { owner: 'red' }, G: { owner: 'neutral' }
  };
  return { ...base, ...overrides };
}

test('modes: only play/instant are amphibious', () => {
  assert.equal(isAmphibiousMode('play'), true);
  assert.equal(isAmphibiousMode('instant'), true);
  assert.equal(isAmphibiousMode('testing'), false);
  assert.equal(isAmphibiousMode('sandbox'), false);
});

test('blue may use the carrier only in amphibious modes', () => {
  const carrier = POINTS.find(p => p.id === 'F');
  assert.equal(canUseSpawnBase(carrier, state(), 'blue', 'play'), true);
  assert.equal(canUseSpawnBase(carrier, state(), 'blue', 'instant'), true);
  assert.equal(canUseSpawnBase(carrier, state(), 'blue', 'testing'), false);
  assert.equal(canUseSpawnBase(carrier, state(), 'blue', 'sandbox'), false);
});

test('red may NEVER use the carrier, even if it is flagged red', () => {
  const carrier = POINTS.find(p => p.id === 'F');
  const redCarrier = state({ F: { owner: 'red' } });
  for (const mode of ['play', 'instant', 'testing', 'sandbox']) {
    assert.equal(canUseSpawnBase(carrier, redCarrier, 'red', mode), false);
  }
});

test('red spawns on red-held ground points, never F', () => {
  const base = defaultSpawnBase(POINTS, state(), 'red', 'play');
  assert.ok(base);
  assert.equal(base.id, 'A');
});

test('blue musters on the carrier in amphibious modes', () => {
  assert.equal(defaultSpawnBase(POINTS, state(), 'blue', 'play').id, 'F');
  assert.equal(defaultSpawnBase(POINTS, state(), 'blue', 'instant').id, 'F');
});

test('blue outside amphibious modes uses owned ground points', () => {
  assert.equal(defaultSpawnBase(POINTS, state(), 'blue', 'testing').id, 'B');
});

test('explicit carrier spawn request is rejected for red', () => {
  const base = resolveSpawnBase(POINTS, state(), 'red', 'instant', 'F');
  assert.notEqual(base.id, CARRIER_ID);
  assert.equal(base.id, 'A');
});

test('explicit carrier spawn request is honoured for blue in amphibious modes', () => {
  assert.equal(resolveSpawnBase(POINTS, state(), 'blue', 'play', 'F').id, 'F');
});

test('explicit valid land insertion point is honoured', () => {
  assert.equal(resolveSpawnBase(POINTS, state(), 'blue', 'play', 'J').id, 'J');
  assert.equal(resolveSpawnBase(POINTS, state(), 'red', 'play', 'L').id, 'L');
});

test('neutral / enemy points are not offered', () => {
  const bases = usableSpawnBases(POINTS, state(), 'red', 'play').map(b => b.id);
  assert.deepEqual(bases, ['A', 'D', 'H', 'L']);
});

test('recovery returns a nearby friendly base, not the carrier for red', () => {
  // Red unit that fell near the carrier must recover on red ground.
  const base = recoverySpawnBase(POINTS, state(), 'red', 'instant', 0, 3850);
  assert.notEqual(base.id, CARRIER_ID);
  assert.ok(['A', 'D', 'H', 'L'].includes(base.id));
});

test('blue unit near the carrier recovers on the carrier', () => {
  assert.equal(recoverySpawnBase(POINTS, state(), 'blue', 'instant', 0, 3850).id, 'F');
});

test('blue unit on an island recovers on that island, not the carrier', () => {
  assert.equal(recoverySpawnBase(POINTS, state(), 'blue', 'instant', -2400, -1000).id, 'B');
});

test('nearestSpawnBase never returns the carrier for red', () => {
  assert.notEqual(nearestSpawnBase(POINTS, state(), 'red', 'instant', 0, 3850).id, CARRIER_ID);
});

test('red with all points lost still falls back to home ground, not carrier', () => {
  const lost = state({
    A: { owner: 'blue' }, D: { owner: 'blue' }, H: { owner: 'blue' },
    L: { owner: 'blue' }, F: { owner: 'blue' }
  });
  const base = defaultSpawnBase(POINTS, lost, 'red', 'instant');
  assert.ok(base);
  assert.equal(base.id, 'A');
});

test('opening ownership: only the carrier is blue, every island flag neutral', () => {
  for (const p of POINTS) {
    assert.equal(openingOwner(p), p.id === CARRIER_ID ? 'blue' : 'neutral', `point ${p.id}`);
  }
});

test('with no island sectors captured both sides still get a staging point', () => {
  const fresh = Object.fromEntries(POINTS.map(p => [p.id, { owner: openingOwner(p) }]));
  // Blue uses the carrier; red musters at its home ground but never F.
  assert.equal(defaultSpawnBase(POINTS, fresh, 'blue', 'play').id, 'F');
  const red = homeStagingBase(POINTS, 'red');
  assert.ok(red);
  assert.notEqual(red.id, CARRIER_ID);
  assert.equal(usableSpawnBases(POINTS, fresh, 'blue', 'play').map(b => b.id).join(','), 'F');
  assert.equal(usableSpawnBases(POINTS, fresh, 'red', 'play').length, 0);
});
