// Scene 3: Night Market. `changed` holds the twin's difference ids.
import {
  skyGradient, disc, ellipse, box, roundedBox, polygon,
  strokePath, curve, label, sittingCat, lantern,
} from './paint-kit.js';

function stall(ctx, x, w, awningA, awningB) {
  // posts and counter
  box(ctx, x + 6, 196, 8, 158, '#5d3f22');
  box(ctx, x + w - 14, 196, 8, 158, '#5d3f22');
  box(ctx, x, 306, w, 52, '#7c5330');
  box(ctx, x - 4, 298, w + 8, 12, '#96683c');
  for (let i = 0; i < 4; i++) box(ctx, x + 12 + i * (w / 4), 318, 4, 32, 'rgba(60,38,18,0.6)');
  // striped awning with a scalloped edge
  const stripes = 7;
  for (let i = 0; i < stripes; i++) {
    const sx = x - 8 + (i * (w + 16)) / stripes;
    polygon(ctx, [[sx, 196], [sx + (w + 16) / stripes, 196],
      [sx + (w + 16) / stripes - 6, 164], [sx + 6, 164]],
      i % 2 ? awningB : awningA);
    disc(ctx, sx + (w + 16) / stripes / 2, 196, (w + 16) / stripes / 2, i % 2 ? awningB : awningA);
  }
  box(ctx, x - 8, 158, w + 16, 8, '#5d3f22');
}

function fruitCrate(ctx, x, y, fruit, leaf) {
  box(ctx, x, y, 62, 30, '#96683c');
  box(ctx, x, y, 62, 6, '#7c5330');
  strokePath(ctx, [[x + 4, y + 26], [x + 58, y + 8]], '#7c5330', 3);
  const spots = [[12, -4], [28, -8], [44, -4], [20, -14], [37, -15]];
  for (const [dx, dy] of spots) {
    disc(ctx, x + dx, y + dy, 9, fruit);
    ellipse(ctx, x + dx + 4, y + dy - 8, 5, 3, leaf);
  }
}

function stool(ctx, x, y, color) {
  ellipse(ctx, x, y, 17, 6, color);
  box(ctx, x - 13, y + 2, 5, 26, '#5d3f22');
  box(ctx, x + 8, y + 2, 5, 26, '#5d3f22');
}

export function paintMarket(ctx, changed) {
  const has = (id) => changed.has(id);

  skyGradient(ctx, [[0, '#141a38'], [0.45, '#27305c'], [0.72, '#4a3a63'], [1, '#4a3a63']]);

  // stars, one bright one is a difference
  const stars = [[40, 36], [130, 24], [210, 48], [300, 28], [372, 58], [420, 30], [530, 120], [66, 96], [250, 88], [338, 104]];
  for (const [x, y] of stars) disc(ctx, x, y, 2, 'rgba(255,246,214,0.85)');
  if (!has('star-gone')) {
    disc(ctx, 90, 54, 3.6, '#fff6d6');
    strokePath(ctx, [[90, 42], [90, 66]], 'rgba(255,246,214,0.7)', 2);
    strokePath(ctx, [[78, 54], [102, 54]], 'rgba(255,246,214,0.7)', 2);
  }

  // crescent moon; in the twin it faces the other way
  disc(ctx, 478, 64, 27, '#f7e7b8');
  disc(ctx, has('moon-flip') ? 462 : 494, 56, 23, '#1d2547');

  // rooftops behind the stalls, a few windows lit
  polygon(ctx, [[0, 196], [0, 128], [58, 104], [118, 128], [118, 196]], '#232038');
  polygon(ctx, [[150, 196], [150, 140], [226, 116], [302, 140], [302, 196]], '#1e1a33');
  polygon(ctx, [[330, 196], [330, 132], [404, 108], [478, 132], [478, 196]], '#232038');
  polygon(ctx, [[478, 196], [478, 146], [560, 122], [560, 196]], '#1e1a33');
  const windows = [[70, 140, 'window-lit'], [36, 162, null], [196, 152, null], [262, 160, null], [392, 146, null], [520, 158, null]];
  for (const [x, y, id] of windows) {
    const dark = id && has(id);
    box(ctx, x, y, 15, 19, dark ? '#141126' : '#ffd98a');
    strokePath(ctx, [[x + 7.5, y], [x + 7.5, y + 19]], '#232038', 2);
  }
  // chimney with a curl of smoke
  box(ctx, 84, 96, 14, 26, '#232038');
  curve(ctx, 91, 92, 80, 76, 92, 62, 'rgba(200,200,220,0.5)', 4);

  // two sagging strings of lanterns
  curve(ctx, -4, 84, 150, 140, 300, 96, 'rgba(20,16,34,0.9)', 2.4);
  curve(ctx, 300, 96, 430, 140, 564, 80, 'rgba(20,16,34,0.9)', 2.4);
  const lanternRow = [
    [52, 104, '#e2452f'], [112, 120, '#ffb84d'], [172, 124, '#e2728b'],
    [232, 116, '#5ee0c0'], [356, 118, '#ffb84d'], [416, 124, '#e2452f'],
    [476, 114, '#9b5de5'], [528, 98, '#ffb84d'],
  ];
  lanternRow.forEach(([x, y, color], i) => {
    const shown = i === 1 && has('lantern-color') ? '#1f8a8c' : color;
    lantern(ctx, x, y, 15, shown, 'rgba(255,180,80,0.20)');
  });

  // cobbled ground with a puddle catching the light
  box(ctx, 0, 354, 560, 66, '#3a3350');
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 10; i++) {
      ellipse(ctx, 30 + i * 58 + (row % 2) * 26, 368 + row * 20, 24, 7, 'rgba(255,255,255,0.05)');
    }
  }
  ellipse(ctx, 140, 402, 66, 10, 'rgba(120,180,220,0.35)');
  ellipse(ctx, 118, 400, 26, 5, 'rgba(255,184,77,0.5)');
  ellipse(ctx, 452, 394, 52, 9, 'rgba(120,180,220,0.3)');

  // left stall: fruit under a red awning
  stall(ctx, 26, 168, has('awning-stripe') ? '#1f8a8c' : '#d84a3a', '#fdf6e3');
  box(ctx, 30, 206, 160, 92, 'rgba(255,190,110,0.13)');
  fruitCrate(ctx, 40, 318, has('fruit-swap') ? '#c73e54' : '#f28c28', '#4d8a4f');
  fruitCrate(ctx, 116, 318, '#a8c256', '#4d8a4f');
  fruitCrate(ctx, 78, 272, '#f2b33d', '#4d8a4f');
  // hanging scale
  strokePath(ctx, [[168, 200], [168, 232]], '#c9ccd4', 2.4);
  polygon(ctx, [[150, 244], [186, 244], [176, 232], [160, 232]], '#c9ccd4');
  disc(ctx, 168, 236, 7, '#f28c28');
  // sack of grain beside the stall
  if (!has('sack-gone')) {
    ellipse(ctx, 214, 382, 20, 24, '#c9a86a');
    polygon(ctx, [[204, 362], [224, 362], [218, 348], [210, 348]], '#b08d4f');
    curve(ctx, 200, 376, 214, 384, 228, 376, 'rgba(120,90,45,0.7)', 3);
  }

  // middle stall: the noodle stand
  stall(ctx, 238, 150, '#1f6f6b', '#fdf6e3');
  box(ctx, 242, 206, 142, 92, 'rgba(255,190,110,0.16)');
  roundedBox(ctx, 262, 208, 102, 30, 6, '#f6efe2');
  label(ctx, has('sign-text') ? 'NOODLE' : 'NOODLES', 313, 224, 21, '#a34a38');
  // steaming pot
  ellipse(ctx, 313, 292, 34, 10, '#8d94a6');
  polygon(ctx, [[279, 292], [347, 292], [340, 318], [286, 318]], '#6e7689');
  ellipse(ctx, 313, 290, 30, 8, '#e8b48a');
  curve(ctx, 296, 284, 306, 274, 298, 262, '#fdf6e3', 3); // a lifted noodle strand
  if (!has('steam-gone')) {
    curve(ctx, 292, 276, 282, 262, 292, 250, 'rgba(244,234,216,0.85)', 4);
    curve(ctx, 316, 274, 306, 260, 316, 248, 'rgba(244,234,216,0.85)', 4);
    curve(ctx, 336, 276, 328, 264, 336, 254, 'rgba(244,234,216,0.7)', 3.4);
  }
  // bowls and chopstick jar on the counter
  for (const x of [262, 366]) {
    polygon(ctx, [[x - 14, 296], [x + 14, 296], [x + 9, 308], [x - 9, 308]], '#fdf6e3');
    ellipse(ctx, x, 296, 14, 4, '#e8b48a');
  }
  box(ctx, 380, 282, 14, 24, '#a34a38');
  strokePath(ctx, [[384, 282], [380, 264]], '#e8dcc4', 2.6);
  strokePath(ctx, [[390, 282], [392, 264]], '#e8dcc4', 2.6);
  if (!has('stool-gone')) stool(ctx, 272, 366, '#d84a3a');
  stool(ctx, 330, 372, '#1f8a8c');
  stool(ctx, 376, 364, '#f2b33d');

  // right stall: tea and jars, banner flags overhead
  stall(ctx, 408, 138, '#9b5de5', '#fdf6e3');
  box(ctx, 412, 206, 130, 92, 'rgba(255,190,110,0.13)');
  roundedBox(ctx, 440, 208, 74, 28, 6, '#2f3a3a');
  label(ctx, 'TEA', 477, 223, 20, '#ffd98a');
  // shelf of tea jars
  box(ctx, 420, 262, 116, 6, '#96683c');
  const jarColors = ['#e2725b', '#7fb069', '#f2b33d', '#5ee0c0'];
  jarColors.forEach((color, i) => {
    const x = 438 + i * 28;
    roundedBox(ctx, x - 9, 240, 18, 22, 5, color);
    box(ctx, x - 9, 235, 18, 6, '#e8dcc4');
  });
  // the teapot on the counter
  const pot = has('teapot-color') ? '#57a183' : '#9b5de5';
  ellipse(ctx, 472, 292, 21, 15, pot);
  polygon(ctx, [[452, 288], [438, 278], [450, 298]], pot); // spout
  curve(ctx, 490, 284, 504, 290, 492, 300, pot, 5); // handle
  disc(ctx, 472, 276, 5, '#5d3f22');
  for (const x of [432, 516]) { // tea cups
    polygon(ctx, [[x - 10, 296], [x + 10, 296], [x + 7, 307], [x - 7, 307]], '#fdf6e3');
    ellipse(ctx, x, 296, 10, 3.4, '#b97e35');
  }
  // banner flags strung over the tea stall
  curve(ctx, 404, 140, 477, 162, 552, 138, 'rgba(20,16,34,0.9)', 2.2);
  const flagColors = ['#e2452f', '#ffb84d', '#5ee0c0', '#e2728b', '#f2b33d'];
  for (let i = 0; i < 5; i++) {
    if (i === 2 && has('banner-flag-gone')) continue;
    const t = 0.1 + i * 0.2;
    const x = 404 + (552 - 404) * t;
    const y = 140 + (138 - 140) * t + Math.sin(t * Math.PI) * 15;
    polygon(ctx, [[x - 9, y], [x + 9, y], [x, y + 20]], flagColors[i]);
  }

  // the market cat, sitting in front of the noodle stand
  sittingCat(ctx, 313, 416, 0.95, '#2c2738', false);
  if (has('cat-eyes')) {
    curve(ctx, 304, 382, 308, 385, 312, 382, '#f4ead8', 2.2);
    curve(ctx, 314, 382, 318, 385, 322, 382, '#f4ead8', 2.2);
  } else {
    disc(ctx, 308, 382, 2.6, '#ffd34d');
    disc(ctx, 318, 382, 2.6, '#ffd34d');
  }
}
