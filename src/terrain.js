import { MAP, BASES, CAP_DEFS } from './config.js'
import { clamp, lerp, smoothstep, fbm, ridged } from './utils.js'

// Flat pads for bases, capture sectors and the airstrip.
const PADS = [
  { ...BASES.ally, rx: 150, rz: 130 },
  { ...BASES.enemy, rx: 150, rz: 120 },
  { ...CAP_DEFS[0], rx: 150, rz: 140 },
  { ...CAP_DEFS[1], rx: 165, rz: 150 },
  { ...CAP_DEFS[2], rx: 165, rz: 150 },
  { x: BASES.airAlly.x, z: BASES.airAlly.z, h: 8, rx: 130, rz: 420, strong: true },
  { x: BASES.airEnemy.x, z: BASES.airEnemy.z, h: 8, rx: 130, rz: 420, strong: true },
]

export function riverCenter(z) { return -1160 + Math.sin(z * 0.0019 + 0.4) * 95 + Math.sin(z * 0.006) * 22 }

export function rawHeight(x, z) {
  let h = 12 + fbm(x * 0.00075, z * 0.00075, 4) * 18 + fbm(x * 0.0028, z * 0.0028, 3) * 4.2
  // rolling flank hills
  h += smoothstep(300, 950, Math.abs(x)) * fbm(x * 0.0013 + 11, z * 0.0013, 3) * 14
  // mountain ring around the valley
  const r = Math.sqrt((x / 2550) ** 2 + (z / 2450) ** 2)
  const m = smoothstep(0.66, 1.16, r)
  if (m > 0) {
    const rg = ridged(x * 0.0009 + 3.1, z * 0.0009 - 7.2, 4)
    h += m * (10 + rg * rg * 330 + fbm(x * 0.002, z * 0.002) * 34)
  }
  // river canyon on the west side
  const rd = Math.abs(x - riverCenter(z))
  const rw = 1 - smoothstep(32, 150, rd)
  if (z > -2050 && z < 2050) h -= rw * 27
  if (z < -2050 || z > 2050) h += (Math.abs(z) - 2050) * 0.11

  // flat pads blended over the top
  let bestW = 0, bestH = 0
  for (const p of PADS) {
    const d = Math.sqrt(((x - p.x) / p.rx) ** 2 + ((z - p.z) / p.rz) ** 2)
    const w = 1 - smoothstep(0.55, p.strong ? 1.02 : 0.95, d)
    if (w > bestW) { bestW = w; bestH = p.h + fbm(x * 0.008, z * 0.008) * 0.7 }
  }
  return lerp(h, bestH, bestW)
}

export function createTerrain() {
  const N = MAP.grid, S = MAP.visualHalf
  const step = (S * 2) / N
  const heights = new Float32Array((N + 1) * (N + 1))
  let minH = Infinity, maxH = -Infinity
  for (let j = 0; j <= N; j++) {
    const z = -S + j * step
    for (let i = 0; i <= N; i++) {
      const x = -S + i * step
      const h = rawHeight(x, z)
      heights[j * (N + 1) + i] = h
      if (h < minH) minH = h
      if (h > maxH) maxH = h
    }
  }
  function heightAt(x, z) {
    const fx = clamp((x + S) / step, 0, N - 0.0001), fz = clamp((z + S) / step, 0, N - 0.0001)
    const ix = Math.floor(fx), iz = Math.floor(fz), tx = fx - ix, tz = fz - iz
    const i0 = iz * (N + 1) + ix
    const a = heights[i0], b = heights[i0 + 1], c = heights[i0 + N + 1], d = heights[i0 + N + 2]
    return lerp(lerp(a, b, tx), lerp(c, d, tx), tz)
  }
  function slopeAt(x, z) {
    const dx = heightAt(x + 4, z) - heightAt(x - 4, z)
    const dz = heightAt(x, z + 4) - heightAt(x, z - 4)
    return Math.sqrt(dx * dx + dz * dz) / 8
  }
  return { heightAt, slopeAt, heights, N, step, S, minH, maxH }
}
