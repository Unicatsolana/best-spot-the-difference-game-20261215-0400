// Pointer and keyboard input, translated into scene coordinates.
import { SCENE_W, SCENE_H } from './paint-kit.js';

// Where on the 560x420 scene a click landed, whichever board was clicked.
export function scenePoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * SCENE_W,
    y: ((event.clientY - rect.top) / rect.height) * SCENE_H,
  };
}

export function bindBoards(boards, onMark) {
  for (const canvas of boards) {
    canvas.addEventListener('pointerdown', (event) => {
      const point = scenePoint(canvas, event);
      onMark(point.x, point.y, canvas);
    });
  }
}

// Arrows steer a ring on the original, Enter marks it; H hints, R restarts.
export function bindKeys(game, actions) {
  const STEP = 18;
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key === 'h') { actions.hint(); return; }
    if (key === 'r') { actions.restart(); return; }
    if (key === 'n' && game.phase !== 'playing') { actions.advance(); return; }
    const moves = {
      arrowleft: [-STEP, 0], arrowright: [STEP, 0],
      arrowup: [0, -STEP], arrowdown: [0, STEP],
    };
    if (moves[key]) {
      event.preventDefault();
      if (!game.reticle) game.reticle = { x: SCENE_W / 2, y: SCENE_H / 2 };
      const [dx, dy] = moves[key];
      const fine = event.shiftKey ? 0.3 : 1;
      game.reticle.x = Math.min(SCENE_W - 8, Math.max(8, game.reticle.x + dx * fine));
      game.reticle.y = Math.min(SCENE_H - 8, Math.max(8, game.reticle.y + dy * fine));
      return;
    }
    if ((key === 'enter' || key === ' ') && game.reticle) {
      event.preventDefault();
      actions.mark(game.reticle.x, game.reticle.y, null);
    }
  });
}
