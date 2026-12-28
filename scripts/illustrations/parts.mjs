// Objects that more than one drawing uses.
import { circle, lift, onX, onY, palette as c, range, rect } from './iso.mjs';

/** A point of the picture, X to the right and Y down, as a point of the scene at height z. */
export const seenAt = (X, Y, z = 0) => { const a = X / 0.8660254, b = 2 * (Y + z); return [(a + b) / 2, (b - a) / 2, z]; };
/** Rectangle with round corners. */
export const rounded = (x, y, w, h, r, n = 8) => [[x + w - r, y + r, -1], [x + w - r, y + h - r, 0], [x + r, y + h - r, 1], [x + r, y + r, 2]].flatMap(([a, b, q]) => range(n + 1).map((i) => { const t = ((q + i / n) * Math.PI) / 2; return [a + r * Math.cos(t), b + r * Math.sin(t)]; }));
/** Slab on the floor with its shadow. */
export function slab(s, x, y, w, d, h, color, z = 0) { s.shadow(lift(rect(x + 0.5, y + 0.5, w, d), z), 0.55); s.box(x, y, w, d, z, z + h, color); }
/** Phone lying on its back, long side along y. Returns the height of its screen. */
export function phone(s, x, y, w, d, z = 0) {
  s.shadow(lift(rounded(x + 0.5, y + 0.5, w, d, 1.1), z), 0.65);
  s.solid(rounded(x, y, w, d, 1.1), z, z + 0.8, c.steel);
  s.panel(lift(rounded(x + 0.35, y + 0.35, w - 0.7, d - 0.7, 0.85), z + 0.81), '#0d2f60', 0.7);
  return z + 0.82;
}

export const CAR_WIDTH = 2.5;
/** Electric car, about 15 long, pointing along x. */
export function car(s) {
  s.shadow(lift(rect(-5.6, -2, 15, 5.4), 0), 0.75);
  const W = CAR_WIDTH, P = { plane: 'y' }, wheel = (x, y0, y1) => { s.solid(circle(x, 1.15, 1.15), y0, y1, c.navy, P); s.solid(circle(x, 1.15, 0.68), y1, y1 + 0.06, c.steel, P); };
  for (const x of [-3, 6]) wheel(x, -W, -W + 0.8);
  const body = [[-5.6, 1], [-4.4, 1], ...range(13).map((i) => { const a = Math.PI - (i * Math.PI) / 12; return [-3 + 1.4 * Math.cos(a), 1 + 1.4 * Math.sin(a)]; }), ...range(13).map((i) => { const a = Math.PI - (i * Math.PI) / 12; return [6 + 1.4 * Math.cos(a), 1 + 1.4 * Math.sin(a)]; }), [8.9, 1], [9.2, 2.3], [8.4, 3], [5, 3.5], [-5.2, 3.6], [-5.8, 3]];
  s.solid(body, -W, W, c.blue, P);
  const roof = [[-5, 3.6], [4.6, 3.5], [2, 5.4], [0.6, 5.7], [-2.2, 5.7], [-3.8, 5.1]];
  s.solid(roof, -W + 0.35, W - 0.35, c.blue, P);
  const g = '#0d2f60', y = W - 0.34;
  s.panel([[-4, y, 3.75], [-0.9, y, 3.75], [-0.9, y, 5.4], [-2.1, y, 5.4], [-3.4, y, 4.9]], g); s.panel([[-0.5, y, 3.75], [3.7, y, 3.75], [1.7, y, 5.15], [0.5, y, 5.4], [-0.5, y, 5.4]], g);
  const wind = (t, v) => [4.6 - 2.6 * t + 0.02, v, 3.5 + 1.9 * t + 0.02]; s.panel([wind(0.12, -1.8), wind(0.12, 1.8), wind(0.92, 1.6), wind(0.92, -1.6)], g);
  s.line([[-0.7, W + 0.01, 3.5], [-0.7, W + 0.01, 1.4]], { opacity: 0.6 }); s.line([[2.9, W + 0.01, 3.4], [2.9, W + 0.01, 1.4]], { opacity: 0.6 });
  s.panel([[8.5, 1.3, 2.95], [8.5, 2.3, 2.95], [9.1, 2.3, 2.45], [9.1, 1.3, 2.45]], '#ffffff'); s.panel([[8.5, -2.3, 2.95], [8.5, -1.3, 2.95], [9.1, -1.3, 2.45], [9.1, -2.3, 2.45]], '#ffffff');
  for (const x of [-3, 6]) wheel(x, W - 0.8, W + 0.02);
}
/** Splits the convex outline `edge` among the seeds: each cell is the area closest to its seed. */
export function voronoi(seeds, edge) {
  return seeds.map((p) => seeds.reduce((cell, q) => {
    if (p === q) return cell;
    const n = [q[0] - p[0], q[1] - p[1]], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], side = (v) => (v[0] - m[0]) * n[0] + (v[1] - m[1]) * n[1];
    return cell.flatMap((v, i) => { const w = cell[(i + 1) % cell.length], a = side(v), b = side(w), t = a / (a - b); return [...(a <= 0 ? [v] : []), ...(a < 0 !== b < 0 ? [[v[0] + (w[0] - v[0]) * t, v[1] + (w[1] - v[1]) * t]] : [])]; });
  }, edge));
}
/** Points spread evenly but without a pattern, from 0 to 1 in both directions. Always the same ones. */
export const scatter = (n) => range(n).map((i) => [(0.5 + i * 0.7548776662) % 1, (0.5 + i * 0.5698402910) % 1]);
/** Padlock standing on the floor, its face towards the left. `open` lifts the shackle. */
export function padlock(s, x, y, w, color, { z = 0, open = false } = {}) {
  const P = { plane: 'y' }, h = w * 0.82, d = w * 0.42, m = x + w / 2, r = w * 0.31, t = w * 0.1, up = z + h + (open ? w * 0.22 : 0);
  const bow = [...range(25).map((i) => { const a = (i / 24) * Math.PI; return [m + r * Math.cos(a), up + w * 0.22 + r * Math.sin(a)]; }), [m - r, open ? up : z + h], [m - r + t, open ? up : z + h], ...range(25).map((i) => { const a = Math.PI - (i / 24) * Math.PI; return [m + (r - t) * Math.cos(a), up + w * 0.22 + (r - t) * Math.sin(a)]; }), [m + r - t, z + h], [m + r, z + h]];
  s.solid(bow, y + d * 0.32, y + d * 0.68, c.steel, P);
  s.solid(rounded(x, z, w, h, w * 0.09), y, y + d, color, P);
  s.flat(circle(m, z + h * 0.56, w * 0.1, 32).map(([u, v]) => [u, y + d + 0.01, v]), '#0a2247');
  s.flat([[m - w * 0.045, z + h * 0.52], [m + w * 0.045, z + h * 0.52], [m + w * 0.075, z + h * 0.26], [m - w * 0.075, z + h * 0.26]].map(([u, v]) => [u, y + d + 0.01, v]), '#0a2247');
}
