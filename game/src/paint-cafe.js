// Scene 2: The Corner Café. `changed` holds the twin's difference ids.
import {
  disc, ellipse, box, roundedBox, polygon,
  strokePath, curve, label, sittingCat,
} from './paint-kit.js';

function chair(ctx, x, y, cushion) {
  box(ctx, x - 4, y - 58, 7, 62, '#7c5330'); // back posts
  box(ctx, x + 30, y - 58, 7, 62, '#7c5330');
  box(ctx, x - 4, y - 58, 41, 9, '#96683c');
  box(ctx, x - 4, y - 38, 41, 7, '#96683c');
  roundedBox(ctx, x - 8, y - 6, 50, 12, 5, cushion); // seat cushion
  box(ctx, x - 4, y + 6, 6, 34, '#7c5330');
  box(ctx, x + 31, y + 6, 6, 34, '#7c5330');
}

function cup(ctx, x, y, color) {
  ellipse(ctx, x, y + 9, 15, 4, '#e8dcc4'); // saucer
  polygon(ctx, [[x - 11, y - 6], [x + 11, y - 6], [x + 8, y + 8], [x - 8, y + 8]], color);
  ellipse(ctx, x, y - 6, 11, 3.4, '#6b4226'); // coffee
  curve(ctx, x + 11, y - 3, x + 19, y + 1, x + 9, y + 6, color, 3.4); // handle
  curve(ctx, x - 3, y - 12, x - 7, y - 20, x - 3, y - 27, 'rgba(150,140,130,0.65)', 2.4); // steam
}

function hangingLamp(ctx, x, lit) {
  strokePath(ctx, [[x, 0], [x, 46]], '#4a3b2c', 3);
  polygon(ctx, [[x - 26, 74], [x + 26, 74], [x + 11, 44], [x - 11, 44]], '#1f6f6b');
  if (lit) {
    const g = ctx.createRadialGradient(x, 82, 4, x, 82, 62);
    g.addColorStop(0, 'rgba(255,205,110,0.55)');
    g.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, 82, 62, 0, Math.PI * 2);
    ctx.fill();
    disc(ctx, x, 80, 9, '#ffd98a');
  } else {
    disc(ctx, x, 80, 9, '#8d8578');
  }
}

export function paintCafe(ctx, changed) {
  const has = (id) => changed.has(id);

  // warm plaster wall, teal wainscot, plank floor
  box(ctx, 0, 0, 560, 420, '#f3e0c2');
  box(ctx, 0, 292, 560, 74, '#2e6f6a');
  box(ctx, 0, 292, 560, 7, '#245a56');
  for (let x = 28; x < 560; x += 56) box(ctx, x, 306, 4, 52, 'rgba(20,60,56,0.5)');
  box(ctx, 0, 366, 560, 54, '#a9743f');
  for (let i = 0; i < 4; i++) strokePath(ctx, [[0, 378 + i * 12], [560, 378 + i * 12]], 'rgba(110,70,35,0.55)', 2);
  ellipse(ctx, 252, 398, 150, 17, '#b8503f'); // rug
  ellipse(ctx, 252, 398, 128, 13, '#cf6a52');
  ellipse(ctx, 252, 398, 92, 9, '#e0a458');

  // string lights sagging across the top
  curve(ctx, -6, 16, 140, 52, 286, 22, 'rgba(90,70,50,0.8)', 2);
  curve(ctx, 286, 22, 420, 52, 566, 14, 'rgba(90,70,50,0.8)', 2);
  const bulbAt = (t, x0, y0, cx, cy, x1, y1) => {
    const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1;
    return [x, y];
  };
  for (let i = 0; i < 7; i++) {
    const [x, y] = bulbAt(0.08 + i * 0.14, -6, 16, 140, 52, 286, 22);
    if (i === 4 && has('bulb-gone')) continue; // the missing bulb, near x=210
    disc(ctx, x, y + 7, 5.5, i % 2 ? '#ffb84d' : '#ff8a7a');
  }
  for (let i = 0; i < 7; i++) {
    const [x, y] = bulbAt(0.08 + i * 0.14, 286, 22, 420, 52, 566, 14);
    disc(ctx, x, y + 7, 5.5, i % 2 ? '#5ee0c0' : '#ffb84d');
  }

  // big window with the street outside
  roundedBox(ctx, 32, 52, 168, 196, 10, '#7c5330');
  box(ctx, 42, 62, 148, 176, '#bfe0ea');
  disc(ctx, 158, 96, 17, '#ffd98a');
  polygon(ctx, [[42, 238], [42, 178], [92, 158], [142, 178], [190, 164], [190, 238]], '#8fb4a4');
  box(ctx, 58, 188, 34, 50, '#e8b48a');
  polygon(ctx, [[54, 190], [75, 172], [96, 190]], '#a34a38');
  box(ctx, 68, 204, 12, 14, '#fff3cf');
  // striped awning over the window
  for (let i = 0; i < 6; i++) {
    polygon(ctx, [[36 + i * 27, 52], [63 + i * 27, 52], [68 + i * 27, 76], [32 + i * 27, 76]],
      i % 2 ? '#fdf6e3' : '#d84a3a');
  }
  strokePath(ctx, [[116, 62], [116, 238]], '#7c5330', 6);
  strokePath(ctx, [[42, 150], [190, 150]], '#7c5330', 6);
  box(ctx, 26, 246, 180, 10, '#96683c'); // sill
  // herbs on the sill
  for (const x of [66, 104, 164]) {
    polygon(ctx, [[x - 11, 246], [x + 11, 246], [x + 8, 228], [x - 8, 228]], '#c96f4a');
    for (const dx of [-8, 0, 8]) ellipse(ctx, x + dx, 220 - Math.abs(dx), 6, 11, '#4d8a4f');
  }

  // framed picture: hills and a small sun
  roundedBox(ctx, 206, 56, 76, 62, 4, '#7c5330');
  box(ctx, 212, 62, 64, 50, '#cfe8ef');
  if (!has('picture-sun')) disc(ctx, 230, 78, 9, '#ffb84d');
  polygon(ctx, [[212, 112], [238, 86], [258, 104], [276, 92], [276, 112]], '#5d9271');
  polygon(ctx, [[212, 112], [230, 98], [252, 112]], '#47755a');

  // wall clock
  disc(ctx, 330, 82, 31, '#fdf6e3');
  ctx.strokeStyle = '#7c5330';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(330, 82, 31, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, 330 + Math.sin(a) * 24, 82 - Math.cos(a) * 24, 2, '#7c5330');
  }
  const [hourA, minA] = has('clock-hands') ? [4.7, 8] : [10.17, 2];
  strokePath(ctx, [[330, 82], [330 + Math.sin(hourA / 12 * Math.PI * 2) * 15, 82 - Math.cos(hourA / 12 * Math.PI * 2) * 15]], '#33415c', 5);
  strokePath(ctx, [[330, 82], [330 + Math.sin(minA / 12 * Math.PI * 2) * 22, 82 - Math.cos(minA / 12 * Math.PI * 2) * 22]], '#33415c', 3.4);
  disc(ctx, 330, 82, 3.4, '#d84a3a');

  // chalk menu board
  roundedBox(ctx, 424, 48, 112, 152, 8, '#6b4a2f');
  box(ctx, 432, 56, 96, 136, '#2f3a3a');
  label(ctx, 'MENU', 480, 76, 21, '#ffd98a');
  strokePath(ctx, [[448, 90], [512, 90]], 'rgba(255,217,138,0.6)', 2);
  label(ctx, 'latte    $4', 480, 110, 16, '#f4ead8', 'center', 600);
  label(ctx, 'mocha  $5', 480, 134, 16, '#f4ead8', 'center', 600);
  label(ctx, has('menu-price') ? 'tart      $8' : 'tart      $3', 480, 158, 16, '#f4ead8', 'center', 600);
  label(ctx, '~ fresh ~', 480, 180, 13, '#9fd8c9', 'center', 600);

  // shelf of jam jars under the menu
  box(ctx, 418, 238, 128, 8, '#96683c');
  const jarColors = ['#e2725b', has('jar-color') ? '#7fb069' : '#c73e54', '#f2b33d', '#9b5de5'];
  jarColors.forEach((color, i) => {
    const x = 440 + i * 30;
    roundedBox(ctx, x - 10, 212, 20, 26, 5, color);
    box(ctx, x - 10, 206, 20, 7, '#e8dcc4');
    ellipse(ctx, x - 4, 222, 3.4, 7, 'rgba(255,255,255,0.4)');
  });

  // hanging plant, top right corner
  strokePath(ctx, [[516, 0], [516, 30]], '#7c5330', 3);
  polygon(ctx, [[496, 32], [536, 32], [528, 58], [504, 58]], has('plant-pot') ? '#1f8a8c' : '#c96f4a');
  for (const [dx, dy, r] of [[-16, 26, 11], [0, 18, 13], [16, 26, 11], [-8, 34, 9], [10, 36, 9]]) {
    ellipse(ctx, 516 + dx, dy + 8, r, r * 0.72, '#4d8a4f');
  }
  curve(ctx, 502, 44, 492, 66, 498, 84, '#4d8a4f', 3.4);
  curve(ctx, 530, 44, 540, 64, 534, 80, '#4d8a4f', 3.4);

  hangingLamp(ctx, 140, true);
  hangingLamp(ctx, 290, !has('lamp-off'));
  hangingLamp(ctx, 398, true);

  // counter with a pastry case, right side
  box(ctx, 386, 308, 174, 96, '#8a5a30');
  box(ctx, 378, 298, 190, 14, '#6b4a2f');
  for (let i = 0; i < 3; i++) roundedBox(ctx, 398 + i * 56, 326, 44, 62, 6, '#a9743f');
  roundedBox(ctx, 396, 252, 104, 48, 8, 'rgba(200,232,238,0.5)');
  box(ctx, 396, 294, 104, 7, '#6b4a2f');
  for (let i = 0; i < 3; i++) { // croissants
    const x = 420 + i * 30;
    ellipse(ctx, x, 284, 13, 8, '#e0a458');
    curve(ctx, x - 8, 280, x, 274, x + 8, 280, '#b97e35', 3);
  }
  // cake stand
  strokePath(ctx, [[528, 298], [528, 278]], '#c9ccd4', 5);
  ellipse(ctx, 528, 278, 24, 5, '#e8ecf2');
  roundedBox(ctx, 508, 254, 40, 24, 5, '#f6c9d4');
  box(ctx, 508, 254, 40, 8, '#e2728b');
  disc(ctx, 528, 250, 6, '#c73e54');

  // left table: two chairs, coffee, a flower vase, the café cat
  chair(ctx, 52, 344, '#b8503f');
  chair(ctx, 212, 344, '#b8503f');
  sittingCat(ctx, 228, 340, 0.9, '#e8e2d4', !has('cat-bell'));
  ellipse(ctx, 146, 322, 62, 15, '#fdf6e3');
  ellipse(ctx, 146, 318, 62, 15, '#ffffff');
  box(ctx, 141, 330, 10, 52, '#7c5330');
  ellipse(ctx, 146, 384, 30, 6, '#7c5330');
  if (!has('cup-gone')) cup(ctx, 118, 312, '#d84a3a');
  cup(ctx, 178, 314, '#1f8a8c');
  polygon(ctx, [[140, 316], [154, 316], [150, 298], [144, 298]], '#9b5de5');
  strokePath(ctx, [[147, 298], [147, 284]], '#4d8a4f', 3);
  disc(ctx, 147, 279, 8, '#e2728b');
  disc(ctx, 147, 279, 3.4, '#ffd34d');

  // centre table with the cushion that changes colour
  chair(ctx, 262, 366, has('cushion-color') ? '#f2b33d' : '#b8503f');
  ellipse(ctx, 356, 344, 50, 13, '#fdf6e3');
  ellipse(ctx, 356, 340, 50, 13, '#ffffff');
  box(ctx, 351, 352, 10, 44, '#7c5330');
  ellipse(ctx, 356, 398, 26, 6, '#7c5330');
  cup(ctx, 338, 334, '#f2b33d');
  // open book on the centre table
  polygon(ctx, [[360, 338], [378, 333], [378, 344], [360, 348]], '#fdf6e3');
  polygon(ctx, [[378, 333], [396, 338], [396, 348], [378, 344]], '#f3e3bd');

  // floor plant, bottom left
  polygon(ctx, [[30, 420], [74, 420], [66, 382], [38, 382]], '#c96f4a');
  for (const [dx, dy] of [[-18, -34], [0, -46], [18, -34], [-8, -24], [10, -22]]) {
    ellipse(ctx, 52 + dx, 382 + dy, 9, 17, '#4d8a4f');
  }
}
