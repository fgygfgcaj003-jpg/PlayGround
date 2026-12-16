import { BUILDINGS } from './config.js';

// Parking layouts are defined in "front = south (+z)" lot coordinates so the
// simulation can reserve parking spaces without touching the renderer.
// New public buildings keep their lots inside the tile footprint and clear of
// the road ribbon, which starts 2.4 m before the front access tile boundary.
export const PARKING_Z = {
  cottage: 1.55, townhouse: 2.3, three: 1.95, panel: 5.25, dorm: 5.15, stalin: 5.35,
  brezhnevka: 5.2, metropolis: 5.25,
  shop: 4.95, kiosk: 3.4, farm: 4.9, bath: 4.9, factory: 4.9,
  school: 3.15, kindergarten: 3.15, hospital: 3.15, polyclinic: 3.15, market: 3.15,
  station: 1.85, depot: 3.15,
};
export const SLOT_SPACING = {
  cottage: 2.2, townhouse: 3.8, three: 2.3, panel: 2.16, dorm: 2.35, stalin: 2.22,
  brezhnevka: 1.98, metropolis: 1.94,
  shop: 2.3, kiosk: 2.1, farm: 3.0, bath: 2.4, factory: 3.0,
  school: 2.25, kindergarten: 2.25, hospital: 2.15, polyclinic: 2.25, market: 2.3,
  station: 2.85, depot: 2.6,
};
export const SLOT_ROWS = { station: 3 };
export const SLOT_ROW_GAP = { station: 3.0 };
// Visual depth of one row of bays. Used by the building renderer so lots never
// spill onto the carriageway.
export const SLOT_ROW_DEPTH = {
  school: 4.1, kindergarten: 4.1, hospital: 4.1, polyclinic: 4.1, market: 4.1,
  depot: 4.1, station: 2.9,
};
export const SLOT_ANGLE = { station: 0.2 };

export function slotLayout(type) {
  const cfg = BUILDINGS[type];
  const n = cfg.slots || 0;
  const slots = [];
  const rowDepth = SLOT_ROW_DEPTH[type] ?? 4.15;
  const angle = SLOT_ANGLE[type] ?? 0;
  if (n > 0) {
    const spacing = SLOT_SPACING[type] || 2.3;
    const baseZ = PARKING_Z[type] ?? 2;
    const rows = SLOT_ROWS[type] || 1;
    const gap = SLOT_ROW_GAP[type] || rowDepth;
    const perRow = Math.ceil(n / rows);
    let remaining = n;
    for (let r = 0; r < rows && remaining > 0; r++) {
      const count = Math.min(perRow, remaining);
      remaining -= count;
      const z = baseZ + r * gap;
      for (let i = 0; i < count; i++) {
        slots.push({
          lx: (i - (count - 1) / 2) * spacing, lz: z,
          lyaw: -Math.PI / 2 + angle, row: r, spacing,
        });
      }
    }
  }
  const bay = type === 'busstop' ? { lx: 0, lz: 2.5, lyaw: Math.PI } : null;
  return { slots, bay, rowDepth };
}

export const SIDE_VEC = { N: [0, -1], E: [1, 0], S: [0, 1], W: [-1, 0] };
export const DIRS = [
  { id: 'N', dx: 0, dz: -1, opposite: 'S', axis: 'z' },
  { id: 'E', dx: 1, dz: 0, opposite: 'W', axis: 'x' },
  { id: 'S', dx: 0, dz: 1, opposite: 'N', axis: 'z' },
  { id: 'W', dx: -1, dz: 0, opposite: 'E', axis: 'x' },
];
export const DIR = Object.fromEntries(DIRS.map(d => [d.id, d]));

export function rotForSide(side) {
  // Rotation around Y that maps local +z (front) onto the world access side.
  if (side === 'S') return 0;
  if (side === 'N') return Math.PI;
  if (side === 'E') return Math.PI / 2;
  return -Math.PI / 2;
}

export function rotateLocal(lx, lz, rot) {
  const c = Math.cos(rot), s = Math.sin(rot);
  return { x: lx * c + lz * s, z: -lx * s + lz * c };
}

// The access tile along a building's front edge. Even-width lots use the left tile.
export function accessTileLocal(w) {
  // Rectangular lots only use N/S, where the front span equals w.
  const idx = Math.floor((w - 1) / 2);
  const along = (-(w / 2) + idx + 0.5) * 8;
  return { along, idx };
}

// Local offset (in the building's unrotated frame) of the rail dock behind a
// station or depot. `x` picks a real tile column; `z` sits just behind the
// building's rear wall, near the adjacent rail tile centre.
export function railDockLocal(type, w, d) {
  if (type !== 'station' && type !== 'depot') return null;
  const lx = type === 'station' ? -TILE_HALF : 0;
  const tileZ = -(d * 4 + 4); // centre of the tile directly behind the footprint
  const dockZ = tileZ + 3.0; // stop point just behind the building, 3 m stub to rail tile
  return { lx, dockZ, tileLx: lx, tileZ };
}
const TILE_HALF = 4;

// World-space helper shared by the simulation and renderer.
export function buildingLocalToWorld(b, lx, lz) {
  const p = rotateLocal(lx, lz, b.rotY);
  return { x: b.cx + p.x, z: b.cz + p.z };
}
