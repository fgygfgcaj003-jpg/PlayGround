import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/**
 * Robust geometry merge used by the procedural world.
 *
 * Three.js helpers produce a mix of indexed and non-indexed geometries
 * (e.g. BoxGeometry vs RoundedBoxGeometry) and occasionally omit normals or
 * UVs. mergeGeometries() rejects such batches. This wrapper normalizes the
 * attribute layout first and returns null instead of crashing the renderer
 * when a batch still cannot be merged.
 */
export function mergeSafe(geometries, useGroups = false) {
  const source = (geometries || []).filter(Boolean);
  if (!source.length) return null;

  const hasColor = source.some(g => g.getAttribute('color'));
  const prepared = [];

  for (const original of source) {
    let geo = original;
    if (geo.index) geo = geo.toNonIndexed();
    else geo = geo.clone();

    if (!geo.getAttribute('normal')) geo.computeVertexNormals();

    if (!geo.getAttribute('uv')) {
      const count = geo.getAttribute('position').count;
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(count * 2), 2));
    }

    if (hasColor && !geo.getAttribute('color')) {
      const count = geo.getAttribute('position').count;
      const colors = new Float32Array(count * 3).fill(1);
      geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    } else if (!hasColor && geo.getAttribute('color')) {
      geo.deleteAttribute('color');
    }

    // Drop exotic attributes that would otherwise break the merge.
    for (const name of Object.keys(geo.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'uv' && name !== 'color') {
        geo.deleteAttribute(name);
      }
    }

    prepared.push(geo);
  }

  let merged = null;
  try {
    merged = mergeGeometries(prepared, useGroups);
  } catch (err) {
    console.warn('mergeSafe: не удалось объединить геометрию', err);
  }

  for (const geo of prepared) {
    if (!source.includes(geo)) geo.dispose();
  }

  if (!merged) {
    console.warn('mergeSafe: пакет геометрии пропущен');
  }
  return merged;
}
