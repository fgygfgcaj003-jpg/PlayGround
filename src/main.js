import { Game } from './game.js';

const app = document.getElementById('app');
const loading = document.getElementById('loading');

function showError(err) {
  console.error(err);
  if (!loading) return;
  loading.innerHTML = `
    <div style="max-width:640px;text-align:center;font-family:monospace;font-size:12px;line-height:1.6;color:#ffb0a0">
      <b style="letter-spacing:.2em">ОШИБКА ЗАПУСКА</b><br/>
      ${String(err && err.message ? err.message : err)}
    </div>`;
  loading.classList.remove('done');
}

try {
  const game = new Game(app);
  window.__game = game;
  window.__startBattle = (kind = 'tank') => game.startBattle(kind);
  // warm up shaders before revealing the menu
  game.renderer.compile(game.scene, game.camera);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      loading.classList.add('done');
      setTimeout(() => { if (loading.parentNode) loading.parentNode.removeChild(loading); }, 800);
    });
  });
} catch (err) {
  showError(err);
}
