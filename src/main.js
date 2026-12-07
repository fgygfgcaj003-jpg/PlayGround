import { Game } from './game.js';

const canvas = document.getElementById('game');

function showFatal(err) {
  const el = document.getElementById('fatal');
  const msg = document.getElementById('fatal-msg');
  if (el) el.classList.remove('hidden');
  if (msg) msg.textContent = 'The simulation failed to start. ' + (err?.message || err || 'Unknown error');
  console.error('[RAVENFIELD] boot failure', err);
}

async function boot() {
  if (!canvas) throw new Error('Game canvas not found.');
  const game = new Game(canvas);
  window.game = game;
  await game.init();
}

boot().catch(showFatal);
