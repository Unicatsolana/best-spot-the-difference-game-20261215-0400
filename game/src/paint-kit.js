// Shared canvas shape helpers every scene painter builds with.
// Scene coordinates are always 560 x 420; the board scales them up.

export const SCENE_W = 560;
export const SCENE_H = 420;

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
}

export function disc(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function box(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundedBox(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function polygon(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function strokePath(ctx, points, color, width, close = false) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  if (close) ctx.closePath();
  ctx.stroke();
}

export function curve(ctx, x1, y1, cx, cy, x2, y2, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.stroke();
}

export function label(ctx, text, x, y, size, color, align = 'center', weight = 800) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Avenir Next", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

// A soft puffy cloud built from overlapping ellipses.
export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 34 * scale, 13 * scale, color);
  ellipse(ctx, x - 22 * scale, y + 4 * scale, 22 * scale, 10 * scale, color);
  ellipse(ctx, x + 24 * scale, y + 4 * scale, 24 * scale, 10 * scale, color);
  ellipse(ctx, x + 2 * scale, y - 9 * scale, 20 * scale, 12 * scale, color);
}

// A sitting cat silhouette with ears, tail curl and optional bell collar.
export function sittingCat(ctx, x, y, scale, fur, bell) {
  const s = scale;
  // tail curling around the front paws
  curve(ctx, x + 16 * s, y + 2 * s, x + 34 * s, y + 6 * s, x + 26 * s, y - 14 * s, fur, 6 * s);
  ellipse(ctx, x, y - 12 * s, 15 * s, 18 * s, fur); // body
  disc(ctx, x, y - 36 * s, 11 * s, fur); // head
  polygon(ctx, [[x - 10 * s, y - 43 * s], [x - 8 * s, y - 54 * s], [x - 2 * s, y - 45 * s]], fur);
  polygon(ctx, [[x + 10 * s, y - 43 * s], [x + 8 * s, y - 54 * s], [x + 2 * s, y - 45 * s]], fur);
  ellipse(ctx, x - 6 * s, y + 4 * s, 6 * s, 3.5 * s, fur); // paws
  ellipse(ctx, x + 6 * s, y + 4 * s, 6 * s, 3.5 * s, fur);
  if (bell) {
    curve(ctx, x - 8 * s, y - 27 * s, x, y - 21 * s, x + 8 * s, y - 27 * s, '#e2452f', 3.5 * s);
    disc(ctx, x, y - 22 * s, 3.4 * s, '#ffd34d');
  }
}

// A hanging lantern: cap, glowing paper body, tassel.
export function lantern(ctx, x, y, r, body, glow) {
  if (glow) {
    const g = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 3.1);
    g.addColorStop(0, glow);
    g.addColorStop(1, 'rgba(255,180,80,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 3.1, 0, Math.PI * 2);
    ctx.fill();
  }
  ellipse(ctx, x, y, r, r * 0.86, body);
  ctx.strokeStyle = 'rgba(90,40,20,0.35)';
  ctx.lineWidth = 1.4;
  for (const f of [-0.55, 0, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, r * Math.abs(f) + 2), r * 0.86, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  box(ctx, x - r * 0.42, y - r * 0.98, r * 0.84, 5, '#7a3b22');
  box(ctx, x - r * 0.42, y + r * 0.86, r * 0.84, 5, '#7a3b22');
  strokePath(ctx, [[x, y + r * 0.86 + 5], [x, y + r * 0.86 + 16]], '#e2452f', 3);
}
