import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/manrope/800.css';
import '@fontsource/russo-one/400.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import './styles.css';

import { Game } from './game/game.js';
import { UI } from './ui.js';

const root = document.getElementById('app');
const canvas = document.getElementById('scene');

let game = null;
let ui = null;

function showFatal(message, err) {
  console.error(message, err);
  const box = document.createElement('div');
  box.className = 'fatal-screen';
  box.innerHTML = `
    <div class="fatal-card">
      <span class="eyebrow">СЕВЕРНЫЙ ХОД</span>
      <h2>Не удалось запустить симулятор</h2>
      <p>${message}</p>
      <button type="button" class="btn primary" onclick="location.reload()">Обновить страницу</button>
    </div>`;
  root.appendChild(box);
}

function boot() {
  try {
    game = new Game(canvas);
  } catch (err) {
    showFatal('Похоже, браузер не поддерживает WebGL или аппаратное ускорение отключено. Включите WebGL и попробуйте снова.', err);
    return;
  }

  ui = new UI(root, game);

  // ---------- Game → UI hooks ----------
  game.on({
    onToast: (text, kind) => ui.toast(text, kind),
    onFlash: kind => ui.flash(kind),
    onRadio: (speaker, text, kind) => ui.showRadio(speaker, text, kind),
    onResult: stats => ui.showResult(stats)
  });

  // ---------- UI → Game lifecycle ----------
  let starting = false;
  let hasStarted = false;

  ui.onStart = async settings => {
    if (starting) return;
    starting = true;
    ui.showLoading(0.02, 'Размечаем маршрут Мурманск — Москва…');
    try {
      await game.start(settings, (progress, label) => ui.setLoading(progress, label));
      hasStarted = true;
      ui.showHUD();
      const h = game.getHudState();
      if (h) ui.updateHUD(h);
    } catch (err) {
      console.error(err);
      ui.loadingError(err);
    } finally {
      starting = false;
    }
  };

  ui.onGoMenu = () => {
    game.goIdle();
    ui.showMenu();
  };

  // ---------- Keyboard input ----------
  const KEY_HOLD = {
    KeyW: 'up',
    ArrowUp: 'up',
    KeyS: 'down',
    ArrowDown: 'down',
    KeyA: 'left',
    ArrowLeft: 'left',
    KeyD: 'right',
    ArrowRight: 'right',
    Space: 'brake',
    ShiftLeft: 'run',
    ShiftRight: 'run'
  };
  const heldCodes = new Map();

  const releaseCode = code => {
    const action = heldCodes.get(code);
    if (!action) return;
    heldCodes.delete(code);
    for (const other of heldCodes.values()) if (other === action) return;
    game.setHeld(action, false);
  };

  const releaseAll = () => {
    heldCodes.clear();
    game.clearHeld();
  };

  window.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const target = e.target;
    const typing = target && target.closest && target.closest('input, select, textarea');

    if (e.code === 'Escape') {
      if (!e.repeat) ui.handleEscape();
      e.preventDefault();
      return;
    }

    if (game.state !== 'playing') {
      // Allow closing the map/pause via Enter on menu buttons etc., but don't hijack typing.
      if (typing) return;
      return;
    }

    if (typing) return;

    if (e.code === 'KeyM') {
      if (!e.repeat) ui.toggleMap();
      e.preventDefault();
      return;
    }

    const hold = KEY_HOLD[e.code];
    if (hold) {
      e.preventDefault();
      if (e.repeat || heldCodes.has(e.code)) return;
      heldCodes.set(e.code, hold);
      game.setHeld(hold, true);
      return;
    }

    if (e.repeat) return;

    switch (e.code) {
      case 'KeyE':
        e.preventDefault();
        game.action('interact');
        break;
      case 'KeyC':
        e.preventDefault();
        game.action('camera');
        break;
      case 'KeyR':
        e.preventDefault();
        game.action('reverse');
        break;
      case 'KeyT':
        e.preventDefault();
        game.action('returnTrain');
        break;
      case 'KeyH':
        e.preventDefault();
        heldCodes.set(e.code, 'horn');
        game.setHeld('horn', true);
        break;
      default:
        break;
    }
  });

  window.addEventListener('keyup', e => {
    const action = heldCodes.get(e.code);
    if (!action) return;
    if (action === 'horn') {
      heldCodes.delete(e.code);
      game.setHeld('horn', false);
    } else {
      releaseCode(e.code);
    }
  });

  window.addEventListener('blur', () => {
    releaseAll();
  });

  // Release on pointer leaving the page on touch devices too.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      releaseAll();
      if (game.state === 'playing') {
        ui.openPause();
      }
    }
  });

  // Resume audio context after any user gesture (iOS/Android autoplay policies).
  const unlockAudio = () => {
    if (game.audio && game.audio.ensure) game.audio.ensure();
  };
  window.addEventListener('pointerdown', unlockAudio, { passive: true });
  window.addEventListener('touchend', unlockAudio, { passive: true });

  // Prevent the browser context menu / pinch zoom from interrupting play.
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('wheel', e => e.preventDefault(), { passive: false });
  document.addEventListener('gesturestart', e => e.preventDefault());

  // ---------- Main loop ----------
  let lastTime = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    game.tick(now);
    if (game.state === 'playing' || (game.state === 'paused' && ui.overlay) || game.state === 'result') {
      const h = game.getHudState();
      if (h) ui.updateHUD(h);
    }
    lastTime = now;
  }

  // Menu is shown by default; make sure all screens are in a clean state.
  ui.showMenu();
  requestAnimationFrame(frame);

  // Expose for debugging during development (harmless in production).
  window.__rzd = { game, ui };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
