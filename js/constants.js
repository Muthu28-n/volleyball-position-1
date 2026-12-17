export const CANVAS_WIDTH = 960;
export const CANVAS_HEIGHT = 600;
export const MAX_LEVEL = 6;

export const LEVEL_CONFIGS = {
  1: { name: 'Level 1: Practice Court', subtitle: 'Click on your court (bottom half) to place 1 Defender and intercept 5 shots!', defenderCount: 1, targetSaves: 5, shotInterval: 2.3, flightTime: 1.7, maxLives: 3 },
  2: { name: 'Level 2: Dual Defenders', subtitle: 'Position 2 Defenders (1/2 or Click) to intercept 7 incoming shots!', defenderCount: 2, targetSaves: 7, shotInterval: 1.9, flightTime: 1.5, maxLives: 3 },
  3: { name: 'Level 3: Cross-Court Spikes', subtitle: 'Faster spikes! Intercept 9 shots.', defenderCount: 2, targetSaves: 9, shotInterval: 1.6, flightTime: 1.35, maxLives: 3 },
  4: { name: 'Level 4: Energy Cap', subtitle: 'Strict 3-life cap & rapid shots. Intercept 11 shots!', defenderCount: 2, targetSaves: 11, shotInterval: 1.4, flightTime: 1.25, maxLives: 3 },
  5: { name: 'Level 5: Trio Formation', subtitle: 'Manage 3 Defenders across the full court. Intercept 13 shots!', defenderCount: 3, targetSaves: 13, shotInterval: 1.25, flightTime: 1.15, maxLives: 3 },
  6: { name: 'Level 6: Championship Set', subtitle: 'Final Set: 3 Defenders, pro-speed spikes. Intercept 15 shots!', defenderCount: 3, targetSaves: 15, shotInterval: 1.1, flightTime: 1.05, maxLives: 3 },
};
