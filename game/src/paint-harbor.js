// Scene 1: Harbor at Dawn. Paints the original when `changed` is empty,
// and the twin when it holds the ids of this scene's differences.
import {
  skyGradient, disc, ellipse, box, roundedBox, polygon,
  strokePath, curve, label, cloud, sittingCat,
} from './paint-kit.js';

function gull(ctx, x, y, s) {
  curve(ctx, x - 14 * s, y, x - 5 * s, y - 8 * s, x, y, '#3d4a63', 3 * s);
  curve(ctx, x, y, x + 5 * s, y - 8 * s, x + 14 * s, y, '#3d4a63', 3 * s);
}

function crate(ctx, x, y, w) {
  box(ctx, x, y, w, w * 0.72, '#b07a45');
  box(ctx, x, y, w, 5, '#8a5a30');
  box(ctx, x, y + w * 0.72 - 5, w, 5, '#8a5a30');
  strokePath(ctx, [[x + 3, y + 3], [x + w - 3, y + w * 0.72 - 3]], '#8a5a30', 3);
  strokePath(ctx, [[x + w - 3, y + 3], [x + 3, y + w * 0.72 - 3]], '#8a5a30', 3);
}

function barrel(ctx, x, y) {
  roundedBox(ctx, x - 17, y - 42, 34, 44, 9, '#96683c');
  box(ctx, x - 17, y - 34, 34, 5, '#5d3f22');
  box(ctx, x - 17, y - 12, 34, 5, '#5d3f22');
  ellipse(ctx, x, y - 42, 17, 5, '#b07a45');
}

export function paintHarbor(ctx, changed) {
  const has = (id) => changed.has(id);

  skyGradient(ctx, [[0, '#6fa8cf'], [0.42, '#bcd9e8'], [0.62, '#f7dcae'], [0.63, '#f2c98d'], [1, '#f2c98d']]);

  // low sun with a warm halo
  const halo = ctx.createRadialGradient(118, 168, 10, 118, 168, 110);
  halo.addColorStop(0, 'rgba(255,214,140,0.85)');
  halo.addColorStop(1, 'rgba(255,214,140,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 40, 260, 260);
  disc(ctx, 118, 168, 33, '#ffd98a');
  disc(ctx, 118, 168, 27, '#ffe9b0');

  cloud(ctx, 300, 52, 1.15, 'rgba(255,251,244,0.92)');
  cloud(ctx, 452, 88, 0.85, 'rgba(255,246,232,0.9)');
  cloud(ctx, 196, 96, 0.7, 'rgba(255,251,244,0.75)');

  if (!has('gull-gone')) gull(ctx, 95, 72, 1);
  gull(ctx, 162, 50, 0.8);
  gull(ctx, 386, 84, 0.9);
  gull(ctx, 420, 60, 0.65);

  // far headland, then the sea
  polygon(ctx, [[0, 252], [90, 224], [190, 240], [300, 228], [400, 248], [560, 240], [560, 268], [0, 268]], '#7d94a8');
  box(ctx, 0, 254, 560, 96, '#2e7d8c');
  box(ctx, 0, 254, 560, 7, '#57a7b4');
  // sun glitter and wave ticks
  for (let i = 0; i < 9; i++) {
    const y = 268 + i * 9;
    const w = 16 + i * 5;
    strokePath(ctx, [[118 - w / 2 + (i % 3) * 7, y], [118 + w / 2 + (i % 3) * 7, y]], 'rgba(255,217,138,0.75)', 3);
  }
  const waves = [[40, 292], [300, 282], [470, 300], [70, 322], [330, 322], [505, 332], [250, 300]];
  for (const [x, y] of waves) curve(ctx, x, y, x + 12, y - 5, x + 26, y, 'rgba(210,240,244,0.65)', 2.6);

  // lighthouse on its rocks, keeper's cottage beside it
  polygon(ctx, [[418, 282], [448, 252], [512, 250], [540, 282], [540, 296], [418, 296]], '#5d6675');
  polygon(ctx, [[448, 266], [478, 252], [508, 266], [500, 282], [456, 282]], '#6e7889');
  const stripe = has('lighthouse-stripes') ? '#1f8a8c' : '#d84a3a';
  polygon(ctx, [[463, 258], [467, 128], [489, 128], [493, 258]], '#f6efe2');
  polygon(ctx, [[465, 222], [466, 190], [490, 190], [491, 222]], stripe);
  polygon(ctx, [[467, 162], [467.6, 136], [488.4, 136], [489, 162]], stripe);
  box(ctx, 474, 200, 8, 12, '#33415c');
  box(ctx, 461, 118, 34, 10, '#33415c');
  roundedBox(ctx, 467, 96, 22, 24, 4, '#ffd34d');
  box(ctx, 476, 96, 4, 24, '#33415c');
  polygon(ctx, [[463, 98], [478, 80], [493, 98]], '#33415c');
  // cottage
  box(ctx, 414, 238, 48, 34, '#f2e4c8');
  polygon(ctx, [[409, 240], [438, 220], [467, 240]], '#a34a38');
  box(ctx, 452, 224, 8, 14, '#8a8f99');
  box(ctx, 420, 250, 12, 16, '#6b4a2f');
  box(ctx, 439, 248, 13, 12, has('house-window') ? '#3d4a63' : '#ffd34d');
  strokePath(ctx, [[445.5, 248], [445.5, 260]], '#6b4a2f', 2);

  // the sailboat, moored centre-left
  strokePath(ctx, [[226, 300], [226, 104]], '#6b4a2f', 5);
  polygon(ctx, [[232, 118], [232, 288], [302, 288]], '#fdf6e3'); // mainsail
  polygon(ctx, [[220, 130], [220, 288], [162, 288]], '#f3e3bd'); // jib
  curve(ctx, [[232, 150], [268, 210], [232, 262]][0], 150, 268, 210, 232, 262, 'rgba(190,160,110,0.5)', 2);
  if (has('sail-patch')) roundedBox(ctx, 244, 202, 26, 26, 3, '#e2725b');
  polygon(ctx, [[226, 104], [252, 111], [226, 119]], has('flag-color') ? '#1f8a8c' : '#d84a3a');
  polygon(ctx, [[146, 292], [312, 292], [288, 322], [172, 322]], '#8a4b32');
  box(ctx, 146, 292, 166, 8, '#a35d3d');
  box(ctx, 196, 276, 58, 17, '#a35d3d');
  box(ctx, 204, 280, 12, 9, '#ffd34d');
  box(ctx, 224, 280, 12, 9, '#ffd34d');
  ellipse(ctx, 229, 330, 88, 7, 'rgba(20,70,84,0.35)');

  // little rowboat to the right, riding higher on the water
  polygon(ctx, [[340, 296], [438, 296], [420, 320], [358, 320]], '#3f7d6b');
  box(ctx, 340, 296, 98, 7, '#57a183');
  box(ctx, 372, 288, 34, 8, '#8a5a30');
  strokePath(ctx, [[392, 296], [424, 276]], '#8a5a30', 4);
  ellipse(ctx, 389, 326, 54, 6, 'rgba(20,70,84,0.35)');

  // pier deck in the foreground
  polygon(ctx, [[0, 348], [560, 348], [560, 420], [0, 420]], '#9a6b42');
  for (let i = 0; i < 7; i++) {
    const y = 356 + i * 10;
    strokePath(ctx, [[0, y], [560, y]], 'rgba(90,58,32,0.55)', 2);
  }
  for (let i = 0; i < 9; i++) {
    const x = 30 + i * 64;
    strokePath(ctx, [[x, 348], [x - 14, 420]], 'rgba(90,58,32,0.4)', 2);
  }
  box(ctx, 0, 342, 560, 8, '#7c5330');

  // signpost, left foreground
  box(ctx, 66, 296, 9, 84, '#6b4a2f');
  roundedBox(ctx, 22, 276, 98, 36, 6, '#f6efe2');
  roundedBox(ctx, 22, 276, 98, 36, 6, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#6b4a2f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(22, 276, 98, 36, 6);
  ctx.stroke();
  label(ctx, has('sign-number') ? 'PIER 6' : 'PIER 9', 71, 295, 24, '#33415c');

  // bunting strung from below the sign toward the boat's stern
  curve(ctx, 84, 316, 148, 336, 206, 318, 'rgba(60,50,40,0.7)', 2);
  const buntColors = ['#d84a3a', '#ffb84d', '#1f8a8c', '#fdf6e3', '#e2725b'];
  for (let i = 0; i < 5; i++) {
    const t = 0.1 + i * 0.2;
    const x = 84 + (206 - 84) * t;
    const y = 316 + (318 - 316) * t + Math.sin(t * Math.PI) * 11;
    polygon(ctx, [[x - 7, y], [x + 7, y], [x, y + 15]], buntColors[i]);
  }

  // crates, barrels, bucket, rope and the harbor cat
  crate(ctx, 436, 356, 58);
  if (!has('crate-gone')) crate(ctx, 446, 318, 46);
  crate(ctx, 498, 364, 48);
  barrel(ctx, 372, 398);
  barrel(ctx, 408, 404);
  sittingCat(ctx, 372, 356, 0.92, '#3a3f4d', true);
  // bucket
  polygon(ctx, [[308, 376], [336, 376], [332, 402], [312, 402]], has('bucket-color') ? '#f2b33d' : '#3a6ea5');
  curve(ctx, 310, 376, 322, 362, 334, 376, '#5d6675', 3);
  // coiled rope
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 5;
  for (const r of [17, 11, 5]) {
    ctx.beginPath();
    ctx.ellipse(262, 394, r + 6, r * 0.55, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // fish crates with a silvery catch, far left
  crate(ctx, 128, 368, 52);
  ellipse(ctx, 146, 366, 15, 6, '#b9cdd6');
  ellipse(ctx, 166, 364, 13, 5, '#9fb8c4');
  disc(ctx, 138, 364, 2.2, '#33415c');
}
