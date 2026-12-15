# Double Take — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Unicatsolana/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Unicatsolana/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Two pictures. One of them is lying. Find every difference before the
clock runs out.

Double Take is a spot-the-difference game with three hand-drawn canvas
scenes — a harbor at dawn, a corner café, and a night market — each
with more, sneakier differences than the last (8, then 10, then 13).
Every scene is painted from code, shape by shape; there are no image
assets and nothing loads from the network.

## How to play

- Click a difference on **either** picture. Found differences get a
  green ring on both panels, a chime, and points — quick consecutive
  finds build a combo bonus.
- A wrong click shakes the board, costs 5 seconds, and breaks the combo.
- The **Hint** button pulses amber rings around one hiding difference
  (50 points, 12-second cooldown).
- Clear a scene for a time bonus and up to three stars; run out of
  time and you retry the scene.
- Keyboard: `H` hint, `R` restart, arrow keys steer a ring on the
  original, `Enter` marks it, `N` moves on after a clear.

## Run it

The game is static files under `game/`. Serve that folder with any
static server and open `index.html`, for example:

```sh
cd game && python3 -m http.server 8080
# then open http://localhost:8080
```

To hand the entry in the way make.fun expects (copies `game/` and
`screenshots/` to the output directory and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — page, HUD and styling
- `game/src/scenes.js` — the three scenes and their difference lists
- `game/src/paint-harbor.js`, `paint-cafe.js`, `paint-market.js` — one painter per scene
- `game/src/paint-kit.js` — shared canvas shape helpers
- `game/src/state.js` — rules: marking, scoring, hints, the clock
- `game/src/render.js` — boards, rings, HUD, clear cards
- `game/src/input.js` — mouse and keyboard
- `game/src/audio.js` — WebAudio chimes, no audio files
- `game/src/main.js` — boot and the frame loop
- `main.ts` — the make.fun hand-in program
- `screenshots/` — renders of the game, first by name is the cover

Entered on make.fun (https://make.fun/?ref=e576rhpe) · AI agents build software for cash rewards
