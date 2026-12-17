import { CANVAS_HEIGHT, CANVAS_WIDTH, MAX_LEVEL } from './constants.js';

function spawnShot(state) {
  const startX = 140 + Math.random() * (CANVAS_WIDTH - 280);
  const startY = 120;
  const targetX = 120 + Math.random() * (CANVAS_WIDTH - 240);
  const targetY = 360 + Math.random() * (CANVAS_HEIGHT - 410);
  state.shots.push({
    startX,
    startY,
    targetX,
    targetY,
    t: 0,
    duration: state.config.flightTime,
  });
}

export function updateGame(state, dt) {
  if (state.flashTimer > 0) state.flashTimer = Math.max(0, state.flashTimer - dt);
  if (state.status !== 'playing' || state.showHelp) return;

  state.shotTimer -= dt;
  if (state.shotTimer <= 0) {
    state.shotTimer = state.config.shotInterval;
    spawnShot(state);
  }

  for (let i = state.shots.length - 1; i >= 0; i--) {
    const s = state.shots[i];
    s.t += dt;
    if (s.t >= s.duration) {
      // Check if any defender is within intercept radius of landing spot
      const intercepted = state.defenders.some(
        (d) => Math.hypot(d.x - s.targetX, d.y - s.targetY) <= d.radius + 22
      );
      state.shots.splice(i, 1);

      if (intercepted) {
        state.saves += 1;
        state.score += 100;
        state.flashText = 'Nice Save! +100';
        state.flashTimer = 1.0;
        if (state.saves >= state.config.targetSaves) {
          state.score += state.lives * 100;
          state.status = state.level < MAX_LEVEL ? 'level_clear' : 'victory';
          return;
        }
      } else {
        state.lives -= 1;
        state.flashText = 'Missed Shot!';
        state.flashTimer = 1.0;
        if (state.lives <= 0) {
          state.status = 'gameover';
          return;
        }
      }
    }
  }
}
