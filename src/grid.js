import { ROWS, COLS, CELL } from './constants.js'

export const key = (r, c) => r * COLS + c
export const rowOf = k => Math.floor(k / COLS)
export const colOf = k => k % COLS
export const inBounds = (r, c) => r >= 0 && r < ROWS && c >= 0 && c < COLS

export function cellToWorld(r, c) {
  return {
    x: (c - (COLS - 1) / 2) * CELL,
    z: (r - (ROWS - 1) / 2) * CELL,
  }
}

export function worldToCell(x, z) {
  return {
    r: Math.round(z / CELL + (ROWS - 1) / 2),
    c: Math.round(x / CELL + (COLS - 1) / 2),
  }
}

// Meandering river that splits the starter town from the eastern farmlands.
export function riverCenter(r) {
  return 31 + Math.round(1.05 * Math.sin(r * 0.37 + 0.4))
}
export function isRiverCell(r, c) {
  if (!inBounds(r, c)) return false
  const cc = riverCenter(r)
  return c >= cc - 1 && c <= cc + 1
}

export function footprintCells(r, c, w, h) {
  const out = []
  for (let rr = r; rr < r + h; rr++) for (let cc = c; cc < c + w; cc++) out.push(key(rr, cc))
  return out
}

export function footprintCenterWorld(r, c, w, h) {
  return cellToWorld(r + (h - 1) / 2, c + (w - 1) / 2)
}
