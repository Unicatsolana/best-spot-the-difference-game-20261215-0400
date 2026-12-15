# Test results

Run on 2026-12-15 with Node v24.22.1 and headless Chromium
(Playwright build chromium-1193), game served locally over HTTP.

## Logic tests (Node, importing the game's own modules)

19 checks, 19 passed:

- 3 scenes with 8 / 10 / 13 differences
- every scene's difference ids unique, click spots inside the
  560x420 scene, click radius at least 26px
- closest pair of differences per scene: harbor 67px, café 41px,
  market 43px (no ambiguous clicks)
- marking a difference exactly registers `found`; marking it again
  registers `already` with no penalty
- a far click registers `wrong` and costs exactly 5 seconds
- hint picks an unfound difference and the 12-second cooldown
  blocks a second hint
- finding every difference clears the scene with a positive score

## Hand-in program

`MAKEFUN_OUTPUT_DIR=/tmp/spot-out node main.ts` writes `game/`
(index.html + 9 modules), `screenshots/` (4 JPEGs) and
`dossier.json` (882,702 bytes, under the 1.5 MiB cap). A second run
into a fresh directory produced byte-identical output (`diff -r`
clean), as the grader's two runs require.

`vendor/makefun-game.ts` is byte-identical to the kit starter's copy
(`diff` clean). No `http://` or `https://` reference exists anywhere
under `game/`; the page loads only its own modules.

Every module passes `node --check`.

## Screenshots

Real renders of the game in headless Chromium at 1280x800, staged
mid-hunt through the game's `?scene=&found=&time=&score=&hint=`
parameters, converted PNG to JPEG (quality 87) to stay under the
256 KiB cap:

- `1-harbor-hunt.jpg` (cover) — 137,424 bytes, 3 of 8 found, 5 still hiding
- `2-cafe-hint.jpg` — 153,564 bytes, 4 of 10 found, hint rings pulsing
- `3-night-market.jpg` — 157,800 bytes, 5 of 13 found
- `4-last-seconds.jpg` — 166,309 bytes, 11 of 13 found, timer red at 0:11

All four were inspected visually: both panels side by side, green
rings with tick badges on found differences in both panels, the
"Still hiding" counter, timer bar and score all readable.
