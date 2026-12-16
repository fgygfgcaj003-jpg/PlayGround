import { BUILDINGS } from './config.js';

// Parking layouts are defined in "front = south (+z)" lot coordinates so the
// simulation can reserve parking spaces without touching the renderer.
export const PARKING_Z = {
  cottage: 1.55, townhouse: 2.3, three: 1.95, panel: 5.25, dorm: 5.15, stalin: 5.35,
  brezhnevka: 5.2, metropolis: 5.25,
  shop: 4.95, kiosk: 3.4, farm: 4.9, bath: 4.9, factory: 4.9,
  school: 4.7, kindergarten: 4.5, hospital: 5.2, polyclinic: 4.7, market: 4.8,
  station: 2.3, depot: 4.7,
};
export const SLOT_SPACING = {
  cottage: 2.2, townhouse: 3.8, three: 2.3, panel: 2.16, dorm: 2.35, stalin: 2.22,
  brezhnevka: 1.98, metropolis: 1.94,
  shop: 2.3, kiosk: 2.1, farm: 3.0, bath: 2.4, factory: 3.0,
  school: 2.25, kindergarten: 2.25, hospital: 2.15, polyclinic: 2.25, market: 2.3,
  station: 2.35, depot: 2.6,
};
export const SLOT_ROWS = { station: 3 };
export const SLOT_ROW_GAP = { station: 4.15 };

export function slotLayout(type) {
  const cfg = BUILDINGS[type];
  const n = cfg.slots || 0;
  const slots = [];
  if (n > 0) {
    const spacing = SLOT_SPACING[type] || 2.3;
    const baseZ = PARKING_Z[type] ?? 2;
    const rows = SLOT_ROWS[type] || 1;
    const gap = SLOT_ROW_GAP[type] || 4.5;
    const perRow = Math.ceil(n / rows);
    let remaining = n;
    for (let r = 0; r < rows && remaining > 0; r++) {
      const count = Math.min(perRow, remaining);
      remaining -= count;
      const z = baseZ + r * gap;
      for (let i = 0; i < count; i++) {
        slots.push({ lx: (i - (count - 1) / 2) * spacing, lz: z, lyaw: -Math.PI / 2, row: r });
      }
    }
  }
  const bay = type === 'busstop' ? { lx: 0, lz: 2.5, lyaw: Math.PI } : null;
  return { slots, bay };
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
