// Game state and rules: what is found, what it costs, when a scene ends.
import { SCENES } from './scenes.js';

export const WRONG_CLICK_SECONDS = 5;
export const HINT_COOLDOWN_SECONDS = 12;
export const HINT_COST = 50;

export function newGame() {
  return {
    sceneIndex: 0,
    score: 0,
    cleared: new Set(),
    ...freshScene(0),
  };
}

export function freshScene(sceneIndex) {
  const scene = SCENES[sceneIndex];
  return {
    scene,
    found: new Set(),
    mistakes: 0,
    hintsUsed: 0,
    timeLeft: scene.seconds,
    hintReadyAt: 0,
    hintTarget: null,
    hintUntil: 0,
    phase: 'playing', // playing | cleared | timeup | finished
    lastFindAt: 0,
    combo: 0,
    marks: [], // transient feedback: {x, y, kind, at}
    reticle: null, // keyboard ring {x, y} once arrows are used
  };
}

export function remaining(game) {
  return game.scene.differences.length - game.found.size;
}

// Try to mark a spot. Returns 'found' | 'wrong' | 'already' | 'idle'.
export function markSpot(game, x, y, now) {
  if (game.phase !== 'playing') return 'idle';
  let nearest = null;
  let nearestDist = Infinity;
  for (const diff of game.scene.differences) {
    const dist = Math.hypot(diff.x - x, diff.y - y);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearest = diff;
    }
  }
  if (nearest && nearestDist <= nearest.r) {
    if (game.found.has(nearest.id)) return 'already';
    game.found.add(nearest.id);
    // Quick consecutive finds build a combo worth extra points.
    game.combo = now - game.lastFindAt < 6000 ? game.combo + 1 : 0;
    game.lastFindAt = now;
    const gained = 100 + game.combo * 25;
    game.score += gained;
    game.marks.push({ x: nearest.x, y: nearest.y, kind: 'found', at: now, gained });
    if (game.hintTarget === nearest.id) game.hintTarget = null;
    if (remaining(game) === 0) clearScene(game);
    return 'found';
  }
  game.mistakes += 1;
  game.combo = 0;
  game.timeLeft = Math.max(0, game.timeLeft - WRONG_CLICK_SECONDS);
  game.marks.push({ x, y, kind: 'wrong', at: now });
  if (game.timeLeft <= 0) game.phase = 'timeup';
  return 'wrong';
}

export function clearScene(game) {
  const timeBonus = Math.round(game.timeLeft) * 2;
  game.score += timeBonus;
  game.timeBonus = timeBonus;
  game.cleared.add(game.sceneIndex);
  game.phase = game.sceneIndex === SCENES.length - 1 ? 'finished' : 'cleared';
}

// Stars for the clear card: mistakes and hints are what cost them.
export function starsFor(game) {
  const faults = game.mistakes + game.hintsUsed;
  if (faults === 0) return 3;
  if (faults <= 3) return 2;
  return 1;
}

// Ask for a hint: pulses a ring around one unfound difference.
export function requestHint(game, now) {
  if (game.phase !== 'playing') return null;
  if (now < game.hintReadyAt) return null;
  const hiding = game.scene.differences.filter((d) => !game.found.has(d.id));
  if (hiding.length === 0) return null;
  const pick = hiding[Math.floor(Math.random() * hiding.length)];
  game.hintTarget = pick.id;
  game.hintUntil = now + 1600;
  game.hintReadyAt = now + HINT_COOLDOWN_SECONDS * 1000;
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score - HINT_COST);
  return pick;
}

export function tickClock(game, dtSeconds, now) {
  if (game.phase !== 'playing') return;
  game.timeLeft -= dtSeconds;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.phase = 'timeup';
  }
  game.marks = game.marks.filter((m) => now - m.at < 900);
  if (game.hintTarget && now > game.hintUntil) game.hintTarget = null;
}
