import { CANVAS_HEIGHT, CANVAS_WIDTH } from './constants.js';

export function renderGame(ctx, state) {
  // Court background
  ctx.fillStyle = '#1e3a5f';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Player half-court (bottom)
  ctx.fillStyle = '#d97736';
  ctx.fillRect(60, 310, CANVAS_WIDTH - 120, 260);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(CANVAS_WIDTH / 2, 310);
  ctx.lineTo(CANVAS_WIDTH / 2, 570);
  ctx.moveTo(60, 440);
  ctx.lineTo(CANVAS_WIDTH - 60, 440);
  ctx.stroke();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.strokeRect(60, 95, CANVAS_WIDTH - 120, 475);

  // Net line
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(50, 310);
  ctx.lineTo(CANVAS_WIDTH - 50, 310);
  ctx.stroke();

  // Defenders
  for (let i = 0; i < state.defenders.length; i++) {
    const d = state.defenders[i];
    const selected = i === state.selectedDefender;

    // Intercept zone ring
    ctx.strokeStyle = selected ? 'rgba(255, 255, 255, 0.75)' : 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.radius + 16, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = selected ? '#38bdf8' : '#0284c7';
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(i + 1), d.x, d.y + 1);
  }

  // Incoming shots & landing rings
  for (const s of state.shots) {
    const p = Math.min(1, s.t / s.duration);
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.7)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(s.targetX, s.targetY, 28 * (1 - p * 0.4), 0, Math.PI * 2);
    ctx.stroke();

    const bx = s.startX + (s.targetX - s.startX) * p;
    const by = s.startY + (s.targetY - s.startY) * p - Math.sin(p * Math.PI) * 90;
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(bx, by, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  // HUD
  ctx.fillStyle = 'rgba(17, 24, 39, 0.88)';
  ctx.fillRect(14, 14, CANVAS_WIDTH - 28, 60);
  ctx.strokeStyle = 'rgba(251, 146, 60, 0.35)';
  ctx.strokeRect(14, 14, CANVAS_WIDTH - 28, 60);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#fff7ed';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText(state.config.name, 28, 35);
  ctx.fillStyle = '#d1d5db';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText(state.config.subtitle, 28, 56);

  ctx.textAlign = 'right';
  ctx.fillStyle = state.lives <= 1 ? '#ff4d6d' : '#4ade80';
  ctx.font = 'bold 17px system-ui, sans-serif';
  ctx.fillText(`Lives: ${state.lives}`, CANVAS_WIDTH - 28, 36);
  ctx.fillStyle = '#fff7ed';
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillText(`Saves: ${state.saves}/${state.config.targetSaves}  |  Score: ${state.score}`, CANVAS_WIDTH - 28, 57);

  if (state.flashTimer > 0 && state.flashText) {
    ctx.textAlign = 'center';
    ctx.fillStyle = state.flashText.includes('Missed') ? '#ff4d6d' : '#4ade80';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText(state.flashText, CANVAS_WIDTH / 2, 102);
  }

  if (state.showHelp) {
    drawOverlay(ctx, 'How to Play: Volleyball Position', 'Select a defender (1/2/3 or Click) and click on the orange court to place them under the yellow landing rings!', 'Click or press H / ESC to resume', '#fb923c');
  } else if (state.status === 'level_clear') {
    drawOverlay(ctx, `Set ${state.level} Won!`, `Score: ${state.score}`, `Press SPACE or Click for Level ${state.level + 1}`, '#4ade80');
  } else if (state.status === 'victory') {
    drawOverlay(ctx, 'Champion! You Win!', `Final Score: ${state.score}`, 'Press R or Click to play again', '#4ade80');
  } else if (state.status === 'gameover') {
    drawOverlay(ctx, 'Set Lost!', `Saves: ${state.saves}/${state.config.targetSaves}  |  Score: ${state.score}`, 'Press R or Click to try again', '#ff4d6d');
  }
}

function drawOverlay(ctx, title, sub, action, color) {
  ctx.save();
  ctx.fillStyle = 'rgba(11, 17, 26, 0.88)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.textAlign = 'center';
  ctx.fillStyle = color;
  ctx.font = 'bold 32px system-ui, sans-serif';
  ctx.fillText(title, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 30);
  ctx.fillStyle = '#fff7ed';
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillText(sub, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 12);
  ctx.fillStyle = '#d1d5db';
  ctx.font = '14px system-ui, sans-serif';
  ctx.fillText(action, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 52);
  ctx.restore();
}
