// Objects shared by the drawings of the engineering degrees.
import { circle, lift, onX, onY, palette as c, range, rect } from '../iso.mjs';

export const DARK = '#0d2f60', GLOW = '#7fb0ff';
export const Y = { plane: 'y' }, X = { plane: 'x' };
export const cyl = (s, x, y, r, z0, z1, color, opt) => s.solid(circle(x, y, r, 48), z0, z1, color, opt);
/** Round bar along x or y. */
export const barX = (s, x0, x1, y, z, r, color, opt) => s.solid(circle(y, z, r, 48), x0, x1, color, { ...X, ...opt });
export const barY = (s, y0, y1, x, z, r, color, opt) => s.solid(circle(x, z, r, 48), y0, y1, color, { ...Y, ...opt });
export const shade = (s, x, y, w, d, z = 0, o = 0.5) => s.shadow(lift(rect(x + 0.6, y + 0.6, w, d), z), o);
/** Lines of text or code on a wall that faces left. */
export const code = (s, x, y, z, rows, step = 0.8, hot = -1) => rows.forEach(([a, w], i) => s.line([[x + a, y, z - i * step], [x + a + w, y, z - i * step]], { color: i === hot ? '#ff6b78' : i % 3 ? GLOW : '#ffffff', width: 5, opacity: 0.95 }));
/** Open laptop, its screen facing left. */
export function laptop(s, x, y, w, d, z = 0, h = d * 0.95) {
  shade(s, x, y, w, d, z, 0.6);
  s.box(x, y - 0.35, w, 0.35, z + 0.3, z + h, c.steel);
  s.panel(onY(x + 0.35, y + 0.01, z + 0.75, w - 0.7, h - 1.15), DARK, 0.7);
  s.box(x, y, w, d, z, z + 0.45, c.steel);
  const k = (w - 1.2) / 11, r = (d * 0.55) / 4;
  for (const j of range(4)) for (const i of range(11)) s.panel(lift(rect(x + 0.6 + i * k, y + 0.5 + j * r, k * 0.78, r * 0.74), z + 0.46), c.deep, 0.35);
  s.panel(lift(rect(x + w * 0.36, y + d * 0.74, w * 0.28, d * 0.19), z + 0.46), c.blue, 0.6);
  return { x: x + 0.35, y: y + 0.02, z: z + 0.75, w: w - 0.7, h: h - 1.15 };
}
/** Printed circuit board. */
export function board(s, x, y, w, d, z = 0, color = c.deep) {
  shade(s, x, y, w, d, z, 0.6);
  s.box(x, y, w, d, z, z + 0.45, color, { holes: [[0.7, 0.7], [w - 0.7, 0.7], [0.7, d - 0.7], [w - 0.7, d - 0.7]].map(([a, b]) => circle(x + a, y + b, 0.28, 24)) });
  return z + 0.45;
}
/** Chip with legs on its four sides. */
export function chip(s, x, y, w, d, z, color, h = 0.7) {
  for (const i of range(6)) { const a = x + ((i + 0.5) * w) / 6, b = y + ((i + 0.5) * d) / 6; s.line([[a, y - 0.45, z], [a, y + d + 0.45, z]], { color: '#dce9ff', width: 3.4 }); s.line([[x - 0.45, b, z], [x + w + 0.45, b, z]], { color: '#dce9ff', width: 3.4 }); }
  s.box(x, y, w, d, z, z + h, color);
  s.line(lift(circle(x + 0.55, y + d - 0.55, 0.2, 20), z + h + 0.01), { close: true });
}
export const wire = (s, pts, z, o = {}) => s.line(lift(pts, z + 0.01), { color: GLOW, width: 2.2, opacity: 0.85, ...o });
/** Conifer. */
export function pine(s, x, y, h, z = 0, color = c.blue) {
  s.shadow(lift(circle(x + 0.4, y + 0.4, h * 0.2, 32), z), 0.4);
  cyl(s, x, y, h * 0.045, z, z + h * 0.22, c.steel);
  for (const i of range(3)) s.cone(x, y, h * (0.23 - i * 0.05), z + h * (0.18 + i * 0.24), h * 0.012, z + h * (0.56 + i * 0.22), color);
}
/** Round tree. */
export function tree(s, x, y, h, z = 0, color = c.blue) { s.shadow(lift(circle(x + 0.4, y + 0.4, h * 0.25, 32), z), 0.4); cyl(s, x, y, h * 0.05, z, z + h * 0.45, c.steel); s.ball([x, y, z + h * 0.68], h * 0.28, color); }
export const windows = (s, face, at, nu, nv, du, dv, w, h, color = DARK) => { for (const i of range(nu)) for (const j of range(nv)) s.panel(face(i * du, j * dv, w, h), color, 0.5); };
export const wallY = (x, y, z) => (a, b, w, h) => onY(x + a, y + 0.01, z + b, w, h);
export const wallX = (x, y, z) => (a, b, w, h) => onX(x + 0.01, y + a, z + b, w, h);
/** Wheel with its face towards the left, for vehicles that point along x. */
export function wheel(s, x, z, r, y0, y1) { barY(s, y0, y1, x, z, r, c.navy); barY(s, y1, y1 + 0.08, x, z, r * 0.58, c.steel); barY(s, y1 + 0.08, y1 + 0.2, x, z, r * 0.2, c.pale); }
export const wave = (s, at, radii, half = 0.5, o = {}) => radii.forEach((r, i) => s.line(range(15).map((k) => at(r, (k / 14 - 0.5) * 2 * half)), { width: 5 - i, opacity: 0.95 - i * 0.2, ...o }));
