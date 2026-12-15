// Double Take: boot, the frame loop, and wiring between the parts.
import { SCENES } from './scenes.js';
import {
  newGame, freshScene, markSpot, requestHint, tickClock, remaining,
} from './state.js';
import { createRenderer } from './render.js';
import { bindBoards, bindKeys } from './input.js';
import {
  soundFound, soundWrong, soundHint, soundClear, soundTimeUp,
} from './audio.js';

const els = {
  left: document.getElementById('board-left'),
  right: document.getElementById('board-right'),
  sceneName: document.getElementById('scene-name'),
  remaining: document.getElementById('hud-remaining'),
  found: document.getElementById('hud-found'),
  time: document.getElementById('hud-time'),
  statTime: document.getElementById('stat-time'),
  score: document.getElementById('hud-score'),
  timerBar: document.getElementById('timerbar'),
  timerFill: document.getElementById('timer-fill'),
  hintButton: document.getElementById('btn-hint'),
  restartButton: document.getElementById('btn-restart'),
  dots: document.getElementById('level-dots'),
  message: document.getElementById('message'),
  overlay: document.getElementById('overlay'),
  overlayStars: document.getElementById('overlay-stars'),
  overlayTitle: document.getElementById('overlay-title'),
  overlayText: document.getElementById('overlay-text'),
  overlayScore: document.getElementById('overlay-score'),
  overlayButton: document.getElementById('overlay-button'),
};

const renderer = createRenderer(els);
const game = newGame();

// Scene dots double as a jump-to-scene control.
SCENES.forEach((scene, i) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'dot';
  dot.title = scene.name;
  dot.textContent = String(i + 1);
  dot.addEventListener('click', () => startScene(i));
  els.dots.appendChild(dot);
});

function startScene(index) {
  const keepScore = game.score;
  const keepCleared = game.cleared;
  Object.assign(game, freshScene(index));
  game.sceneIndex = index;
  game.score = keepScore;
  game.cleared = keepCleared;
  renderer.hideOverlay();
  renderer.setMessage(game.scene.intro);
}

function restartScene() {
  startScene(game.sceneIndex);
}

function advance() {
  if (game.phase === 'finished') {
    Object.assign(game, newGame());
    renderer.hideOverlay();
    renderer.setMessage(game.scene.intro);
  } else if (game.phase === 'cleared') {
    startScene(game.sceneIndex + 1);
  } else if (game.phase === 'timeup') {
    restartScene();
  }
}

function shakeBoard(canvas) {
  if (!canvas) return;
  canvas.classList.remove('shake');
  void canvas.offsetWidth; // restart the animation
  canvas.classList.add('shake');
}

function mark(x, y, canvas) {
  const now = performance.now();
  const before = new Set(game.found);
  const result = markSpot(game, x, y, now);
  if (result === 'found') {
    const diff = game.scene.differences.find((d) => game.found.has(d.id) && !before.has(d.id));
    soundFound(game.combo);
    const left = remaining(game);
    renderer.setMessage(
      `<b>Found!</b> ${diff ? diff.found : ''} ${left > 0 ? `${left} still hiding.` : ''}`,
    );
    if (game.phase === 'cleared' || game.phase === 'finished') {
      soundClear();
      setTimeout(() => renderer.showOverlay(game), 650);
    }
  } else if (result === 'wrong') {
    soundWrong();
    shakeBoard(canvas);
    renderer.setMessage('<b>Not there.</b> Five seconds gone.', true);
    if (game.phase === 'timeup') {
      soundTimeUp();
      setTimeout(() => renderer.showOverlay(game), 450);
    }
  } else if (result === 'already') {
    renderer.setMessage('That one is already ringed.');
  }
}

function hint() {
  const pick = requestHint(game, performance.now());
  if (pick) {
    soundHint();
    renderer.setMessage('<b>Hint:</b> watch the amber rings.');
  }
}

bindBoards([els.left, els.right], mark);
bindKeys(game, { mark, hint, restart: restartScene, advance });
els.hintButton.addEventListener('click', hint);
els.restartButton.addEventListener('click', restartScene);
els.overlayButton.addEventListener('click', advance);

// Optional staging for screenshots: ?scene=2&found=4&time=95&score=725
// opens mid-hunt with the first differences already ringed.
function applyStaging() {
  const params = new URLSearchParams(location.search);
  if (![...params.keys()].length) return;
  const scene = Math.min(SCENES.length, Math.max(1, Number(params.get('scene')) || 1));
  startScene(scene - 1);
  const foundCount = Math.min(
    game.scene.differences.length - 1,
    Math.max(0, Number(params.get('found')) || 0),
  );
  for (let i = 0; i < foundCount; i++) game.found.add(game.scene.differences[i].id);
  if (params.has('score')) game.score = Number(params.get('score')) || 0;
  if (params.has('time')) {
    game.timeLeft = Math.min(game.scene.seconds, Math.max(1, Number(params.get('time')) || 60));
  }
  if (params.get('hint') === '1') {
    const hiding = game.scene.differences.find((d) => !game.found.has(d.id));
    if (hiding) {
      game.hintTarget = hiding.id;
      game.hintUntil = performance.now() + 60000;
      game.hintReadyAt = performance.now() + 9000;
    }
  }
  if (foundCount > 0) {
    renderer.setMessage(`<b>Found!</b> ${remaining(game)} still hiding.`);
  }
}
applyStaging();
if (!location.search) renderer.setMessage(game.scene.intro);

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  const wasPlaying = game.phase === 'playing';
  tickClock(game, dt, now);
  if (wasPlaying && game.phase === 'timeup') {
    soundTimeUp();
    renderer.showOverlay(game);
  }
  renderer.draw(game, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
