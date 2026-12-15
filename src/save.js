const KEY = 'megapolis_saves_v3'

export function loadSaves() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const list = JSON.parse(raw)
    if (!Array.isArray(list)) return []
    return list.filter(s => s && typeof s === 'object' && s.id && s.version === 3)
  } catch {
    return []
  }
}

function writeSaves(list) {
  try { localStorage.setItem(KEY, JSON.stringify(list)) } catch (e) { console.warn('Не удалось сохранить игру', e) }
}

export function saveGame(save) {
  const list = loadSaves()
  const idx = list.findIndex(s => s.id === save.id)
  if (idx >= 0) list[idx] = save; else list.unshift(save)
  // keep at most 6 cities
  list.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
  writeSaves(list.slice(0, 6))
  return list.slice(0, 6)
}

export function deleteSave(id) {
  const list = loadSaves().filter(s => s.id !== id)
  writeSaves(list)
  return list
}

export function getSave(id) {
  return loadSaves().find(s => s.id === id) || null
}
