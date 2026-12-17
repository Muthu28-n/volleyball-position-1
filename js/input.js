import { CANVAS_HEIGHT, CANVAS_WIDTH } from './constants.js';

export function setupInput(canvas, getState, onRestart, onNextLevel) {
  const keys = new Set();

  function toCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * CANVAS_WIDTH) / rect.width,
      y: ((e.clientY - rect.top) * CANVAS_HEIGHT) / rect.height,
    };
  }

  canvas.addEventListener('mousedown', (e) => {
    const state = getState();
    if (state.showHelp) { state.showHelp = false; return; }
    if (state.status === 'level_clear') { onNextLevel(); return; }
    if (state.status === 'victory' || state.status === 'gameover') { onRestart(); return; }

    const pos = toCanvasCoords(e);
    for (let i = 0; i < state.defenders.length; i++) {
      const d = state.defenders[i];
      if (Math.hypot(pos.x - d.x, pos.y - d.y) <= d.radius + 10) {
        state.selectedDefender = i;
        return;
      }
    }

    const d = state.defenders[state.selectedDefender];
    if (d) {
      d.x = Math.max(90, Math.min(CANVAS_WIDTH - 90, pos.x));
      d.y = Math.max(335, Math.min(CANVAS_HEIGHT - 55, pos.y));
    }
  });

  window.addEventListener('keydown', (e) => {
    const state = getState();
    const key = e.key.toLowerCase();
    if (key === 'r') { onRestart(); return; }
    if (key === 'h' || key === 'escape') { state.showHelp = !state.showHelp; return; }
    if (key === ' ' && state.status === 'level_clear') { onNextLevel(); return; }
    if (key === 'tab') {
      e.preventDefault();
      state.selectedDefender = (state.selectedDefender + 1) % state.defenders.length;
      return;
    }
    if (key === '1' || key === '2' || key === '3') {
      const idx = parseInt(key, 10) - 1;
      if (idx < state.defenders.length) state.selectedDefender = idx;
      return;
    }
    keys.add(key);
  });

  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

  return function applyInput(dt) {
    const state = getState();
    if (state.status !== 'playing' || state.showHelp) return;
    const d = state.defenders[state.selectedDefender];
    if (!d) return;

    const speed = 280;
    if (keys.has('a') || keys.has('arrowleft')) d.x -= speed * dt;
    if (keys.has('d') || keys.has('arrowright')) d.x += speed * dt;
    if (keys.has('w') || keys.has('arrowup')) d.y -= speed * dt;
    if (keys.has('s') || keys.has('arrowdown')) d.y += speed * dt;

    d.x = Math.max(90, Math.min(CANVAS_WIDTH - 90, d.x));
    d.y = Math.max(335, Math.min(CANVAS_HEIGHT - 55, d.y));
  };
}
