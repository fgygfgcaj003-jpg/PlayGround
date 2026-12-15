import { SAVE_VERSION } from './config.js';

const KEY = 'megapolis_saves_v3';
const META_KEY = 'megapolis_player_v1';

export class SaveStore {
  constructor() {
    this.saves = this._read();
    this.meta = this._readMeta();
  }

  _read() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.filter(s => s && s.id && s.data && s.data.v === SAVE_VERSION && Array.isArray(s.data.tiles));
    } catch { return []; }
  }

  _readMeta() {
    try { return JSON.parse(localStorage.getItem(META_KEY) || '{}') || {}; } catch { return {}; }
  }

  setMeta(patch) {
    this.meta = { ...this.meta, ...patch };
    try { localStorage.setItem(META_KEY, JSON.stringify(this.meta)); } catch { /* ignore */ }
  }

  _write() {
    try { localStorage.setItem(KEY, JSON.stringify(this.saves)); return true; } catch { return false; }
  }

  list() {
    return [...this.saves].sort((a, b) => (b.data.savedAt || 0) - (a.data.savedAt || 0));
  }

  get(id) { return this.saves.find(s => s.id === id) || null; }

  save(game) {
    const data = game.serialize();
    data.savedAt = Date.now();
    let id = game.slotId;
    if (!id) {
      id = 'slot-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 1e4).toString(36);
      game.slotId = id; data.slotId = id;
    }
    const item = { id, data };
    const idx = this.saves.findIndex(s => s.id === id);
    if (idx >= 0) this.saves[idx] = item; else this.saves.push(item);
    this._write();
    return item;
  }

  load(id) {
    const item = this.get(id);
    if (!item) return null;
    try { return JSON.parse(JSON.stringify(item.data)); } catch { return null; }
  }

  remove(id) {
    this.saves = this.saves.filter(s => s.id !== id);
    this._write();
  }
}

export function newSlotId() {
  return 'city-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 46656).toString(36).padStart(3, '0');
}

export function formatDate(ts) {
  if (!ts) return '';
  try {
    return new Date(ts).toLocaleString('ru-RU', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  } catch { return ''; }
}
