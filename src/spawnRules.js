// Faction spawn rules.
//
// The carrier (point F) is a BLUE staging platform: only blue may spawn or
// deploy there, and only in the amphibious modes (play / instant).  Red always
// spawns from red-held ground points (its airfield / industry / outpost), even
// if the carrier would somehow be flagged red.
//
// These helpers are pure so they can be unit-tested without three.js or a DOM.

export const CARRIER_ID = 'F';

export function isAmphibiousMode(mode) {
  return mode === 'play' || mode === 'instant';
}

/**
 * Ownership at the opening whistle.  Only the blue carrier is pre-owned; every
 * island flag starts neutral and has to be taken during the match (the old
 * "free captured sector on the island" head start is gone).  The carrier keeps
 * its blue staging status so the assault still has a beachhead.
 */
export function openingOwner(base) {
  if (!base) return 'neutral';
  return isCarrierBase(base) ? 'blue' : 'neutral';
}

/** Home staging fallback for a team that does not hold any flag yet. */
export function homeStagingBase(points, team) {
  for (const id of preferredIds(team)) {
    const base = (points || []).find(b => b.id === id);
    if (base && !isCarrierBase(base)) return base;
  }
  return (points || []).find(b => !isCarrierBase(b)) || null;
}

export function isCarrierBase(base) {
  return !!base && base.id === CARRIER_ID;
}

/** Can `team` use `base` as a spawn / insertion point? */
export function canUseSpawnBase(base, captureState, team, mode, opts = {}) {
  if (!base) return false;
  if (isCarrierBase(base)) {
    const amphibious = opts.amphibious ?? isAmphibiousMode(mode);
    return amphibious && team === 'blue';
  }
  return captureState?.[base.id]?.owner === team;
}

/** Every base the team is allowed to spawn at, in capture-point order. */
export function usableSpawnBases(points, captureState, team, mode, opts = {}) {
  return (points || []).filter(b => canUseSpawnBase(b, captureState, team, mode, opts));
}

function preferredIds(team) {
  return team === 'blue' ? ['F', 'B', 'J'] : ['A', 'H', 'L', 'D'];
}

/**
 * Default base for a team: blue musters on the carrier in amphibious modes,
 * red never does.  Falls back to any owned point, then to a known home point.
 */
export function defaultSpawnBase(points, captureState, team, mode) {
  const usable = usableSpawnBases(points, captureState, team, mode);
  if (isAmphibiousMode(mode) && team === 'blue') {
    const carrier = usable.find(isCarrierBase);
    if (carrier) return carrier;
  }
  const ground = usable.filter(b => !isCarrierBase(b));
  if (ground.length) {
    for (const id of preferredIds(team)) {
      const hit = ground.find(b => b.id === id);
      if (hit) return hit;
    }
    return ground[0];
  }
  if (team === 'blue' && isAmphibiousMode(mode)) {
    return usable.find(isCarrierBase) || null;
  }
  // Nothing owned: fall back to the team's home point as a last resort.  This
  // keeps matches playable when a team is being overrun, but the carrier is
  // still never handed to red.
  for (const id of preferredIds(team)) {
    const base = (points || []).find(b => b.id === id);
    if (base && !isCarrierBase(base)) return base;
  }
  return null;
}

/** Honour an explicit insertion point when legal, otherwise use the default. */
export function resolveSpawnBase(points, captureState, team, mode, spawnId) {
  if (spawnId) {
    const chosen = (points || []).find(b => b.id === spawnId);
    if (canUseSpawnBase(chosen, captureState, team, mode)) return chosen;
  }
  return defaultSpawnBase(points, captureState, team, mode);
}

/**
 * Nearest legal base to a position.  Recovery should return a unit to the
 * friendly ground it fell from, not drag an island squad back to the carrier.
 */
export function nearestSpawnBase(points, captureState, team, mode, x, z) {
  const usable = usableSpawnBases(points, captureState, team, mode);
  if (!usable.length) return defaultSpawnBase(points, captureState, team, mode);
  let best = null, bd = Infinity;
  for (const b of usable) {
    const d = (b.x - x) ** 2 + (b.z - z) ** 2;
    if (d < bd) { bd = d; best = b; }
  }
  return best;
}

/** Base used for emergency recovery (fall-through / out of bounds). */
export function recoverySpawnBase(points, captureState, team, mode, x, z) {
  if (Number.isFinite(x) && Number.isFinite(z)) {
    return nearestSpawnBase(points, captureState, team, mode, x, z);
  }
  return defaultSpawnBase(points, captureState, team, mode);
}
