// Drawing the two boards and keeping the HUD honest.
// Boards are 1120x840 backing pixels for a 560x420 scene, so every
// scene coordinate is drawn at twice size and stays crisp.
import { SCENE_W, SCENE_H } from './paint-kit.js';
import { remaining, starsFor, HINT_COOLDOWN_SECONDS } from './state.js';

const SCALE = 2;

function foundRing(ctx, diff, pop) {
  const r = diff.r * 0.82 * pop;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(18,40,34,0.55)';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#2fe8b0';
  ctx.lineWidth = 4;
  ctx.stroke();
  // a small tick badge at the top of the ring
  const bx = diff.x + r * 0.72;
  const by = diff.y - r * 0.72;
  ctx.beginPath();
  ctx.arc(bx, by, 10, 0, Math.PI * 2);
  ctx.fillStyle = '#2fe8b0';
  ctx.fill();
  ctx.strokeStyle = '#12352c';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 4.5, by);
  ctx.lineTo(bx - 1, by + 4);
  ctx.lineTo(bx + 5, by - 4.5);
  ctx.stroke();
}

function hintPulse(ctx, diff, now) {
  const phase = (now % 800) / 800;
  for (const offset of [0, 0.5]) {
    const p = (phase + offset) % 1;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, 14 + p * 46, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,184,77,${0.9 * (1 - p)})`;
    ctx.lineWidth = 5 - p * 3;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, 12, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffb84d';
  ctx.lineWidth = 3.5;
  ctx.stroke();
}

function wrongCross(ctx, mark, now) {
  const age = (now - mark.at) / 900;
  const s = 13;
  ctx.strokeStyle = `rgba(255,80,80,${1 - age})`;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(mark.x - s, mark.y - s);
  ctx.lineTo(mark.x + s, mark.y + s);
  ctx.moveTo(mark.x + s, mark.y - s);
  ctx.lineTo(mark.x - s, mark.y + s);
  ctx.stroke();
}

function scorePop(ctx, mark, now) {
  const age = (now - mark.at) / 900;
  ctx.font = '800 21px "Avenir Next", "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = `rgba(47,232,176,${1 - age * age})`;
  ctx.strokeStyle = `rgba(10,30,24,${0.7 * (1 - age)})`;
  ctx.lineWidth = 4;
  const text = `+${mark.gained}`;
  const y = mark.y - 30 - age * 34;
  ctx.strokeText(text, mark.x, y);
  ctx.fillText(text, mark.x, y);
}

function drawBoard(canvas, game, changed, now, isTwin) {
  const ctx = canvas.getContext('2d');
  ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
  ctx.clearRect(0, 0, SCENE_W, SCENE_H);
  game.scene.paint(ctx, changed);

  for (const diff of game.scene.differences) {
    if (!game.found.has(diff.id)) continue;
    const mark = game.marks.find((m) => m.kind === 'found' && m.x === diff.x && m.y === diff.y);
    let pop = 1;
    if (mark) {
      const age = Math.min(1, (now - mark.at) / 260);
      pop = 0.4 + 0.6 * (1 - Math.pow(1 - age, 3)) + Math.sin(age * Math.PI) * 0.16;
    }
    foundRing(ctx, diff, pop);
  }

  if (game.hintTarget) {
    const diff = game.scene.differences.find((d) => d.id === game.hintTarget);
    if (diff) hintPulse(ctx, diff, now);
  }

  for (const mark of game.marks) {
    if (mark.kind === 'wrong') wrongCross(ctx, mark, now);
    if (mark.kind === 'found' && isTwin) scorePop(ctx, mark, now);
  }

  if (game.reticle && !isTwin) {
    const { x, y } = game.reticle;
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffb84d';
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 30, y); ctx.lineTo(x - 12, y);
    ctx.moveTo(x + 12, y); ctx.lineTo(x + 30, y);
    ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 12);
    ctx.moveTo(x, y + 12); ctx.lineTo(x, y + 30);
    ctx.stroke();
  }
}

function formatTime(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

export function createRenderer(els) {
  const twinChanges = (game) => new Set(game.scene.differences.map((d) => d.id));

  function draw(game, now) {
    drawBoard(els.left, game, new Set(), now, false);
    drawBoard(els.right, game, twinChanges(game), now, true);

    els.sceneName.textContent = `${game.scene.name} · scene ${game.sceneIndex + 1} of 3`;
    els.remaining.textContent = String(remaining(game));
    els.found.textContent = `${game.found.size} / ${game.scene.differences.length}`;
    els.time.textContent = formatTime(game.timeLeft);
    els.score.textContent = String(game.score);
    const fraction = Math.max(0, game.timeLeft / game.scene.seconds);
    els.timerFill.style.width = `${fraction * 100}%`;
    const low = game.timeLeft <= 20 && game.phase === 'playing';
    els.timerBar.classList.toggle('low', low);
    els.statTime.classList.toggle('low', low);

    const cooldown = Math.ceil((game.hintReadyAt - now) / 1000);
    if (game.phase !== 'playing') {
      els.hintButton.disabled = true;
      els.hintButton.textContent = 'Hint';
    } else if (cooldown > 0) {
      els.hintButton.disabled = true;
      els.hintButton.textContent = `Hint in ${cooldown}s`;
    } else {
      els.hintButton.disabled = false;
      els.hintButton.textContent = `Hint (−50)`;
    }

    [...els.dots.children].forEach((dot, i) => {
      dot.classList.toggle('now', i === game.sceneIndex);
      dot.classList.toggle('done', game.cleared.has(i) && i !== game.sceneIndex);
      dot.textContent = game.cleared.has(i) ? '✓' : String(i + 1);
    });
  }

  function setMessage(html, bad = false) {
    els.message.innerHTML = html;
    els.message.classList.toggle('bad', bad);
  }

  function showOverlay(game) {
    const stars = starsFor(game);
    if (game.phase === 'finished') {
      els.overlayStars.textContent = '★★★';
      els.overlayTitle.textContent = 'Every twin caught!';
      els.overlayText.textContent =
        'All three scenes cleared. The harbor, the café and the night market hold no more secrets.';
      els.overlayScore.textContent = `Final score ${game.score}`;
      els.overlayButton.textContent = 'Play again';
    } else if (game.phase === 'cleared') {
      els.overlayStars.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
      els.overlayTitle.textContent = `${game.scene.name} clear!`;
      els.overlayText.textContent =
        `${game.found.size} differences, ${game.mistakes} wrong clicks, ${game.hintsUsed} hints.`;
      els.overlayScore.textContent = `Score ${game.score} · time bonus +${game.timeBonus}`;
      els.overlayButton.textContent = 'Next scene';
    } else if (game.phase === 'timeup') {
      els.overlayStars.textContent = '☆☆☆';
      els.overlayTitle.textContent = 'Out of time';
      els.overlayText.textContent =
        `${remaining(game)} difference${remaining(game) === 1 ? '' : 's'} still hiding in ${game.scene.name}.`;
      els.overlayScore.textContent = `Score ${game.score}`;
      els.overlayButton.textContent = 'Try this scene again';
    }
    els.overlay.classList.add('show');
  }

  function hideOverlay() {
    els.overlay.classList.remove('show');
  }

  return { draw, setMessage, showOverlay, hideOverlay };
}

export { HINT_COOLDOWN_SECONDS };
