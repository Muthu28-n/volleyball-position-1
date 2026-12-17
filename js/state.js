import { CANVAS_WIDTH, LEVEL_CONFIGS } from './constants.js';

export function createGameState(level = 1, carryScore = 0) {
  const cfg = LEVEL_CONFIGS[level];
  const defenders = [];
  const spacing = CANVAS_WIDTH / (cfg.defenderCount + 1);
  for (let i = 0; i < cfg.defenderCount; i++) {
    defenders.push({
      id: i,
      x: Math.round(spacing * (i + 1)),
      y: 440,
      radius: 26,
    });
  }

  return {
    status: 'playing',
    showHelp: false,
    level,
    config: cfg,
    score: carryScore,
    saves: 0,
    lives: cfg.maxLives,
    selectedDefender: 0,
    defenders,
    shots: [],
    shotTimer: 0.8,
    flashText: '',
    flashTimer: 0,
  };
}
