import { Scene, circle, lift, palette as c, range, rect } from './iso.mjs';

// Twin-engine airliner. The near engine is red.
export function airliner() {
  const s = new Scene(), Z = 6, R = 1.75, X = { plane: 'x' };
  s.floor(-19, -17, 37, 34);
  const wing = (k) => [[3.2, k * 1.2], [-3.4, k * 14], [-5.4, k * 14], [-2.6, k * 1.2]];
  const tail = (k) => [[-10.6, k * 0.5], [-13, k * 5.2], [-14.2, k * 5.2], [-13.2, k * 0.5]];
  const engine = (y, color) => {
    s.box(-0.6, y - 0.15, 2.2, 0.3, Z - 1.2, Z - 0.5, c.steel);
    s.solid(circle(y, Z - 1.9, 1.05), -1.2, 2.6, color, X);
    s.solid(circle(y, Z - 1.9, 0.82), 2.6, 2.62, c.navy, X);
    for (const i of range(12)) { const a = (i * Math.PI) / 6; s.line([[2.63, y, Z - 1.9], [2.63, y + 0.8 * Math.cos(a), Z - 1.9 + 0.8 * Math.sin(a)]], { width: 1.2, opacity: 0.6 }); }
    s.solid(circle(y, Z - 1.9, 0.25), 2.62, 2.9, c.steel, X);
  };
  // Shadows on the ground
  s.shadow(lift(rect(-14, -1.5, 24, 3), 0), 0.5);
  for (const k of [-1, 1]) { s.shadow(lift(wing(k), 0), 0.45); s.shadow(lift(tail(k), 0), 0.35); }
  // Runway marks
  for (const x of [-16, -9, -2, 5, 12]) s.flat(lift(rect(x, 8.6, 4, 0.7), 0.01), '#cfe0fb', 0.45);
  // Far side
  s.solid(tail(-1), Z + 0.7, Z + 0.95, c.blue);
  engine(-5.6, c.blue);
  s.solid(wing(-1), Z - 0.7, Z - 0.3, c.blue);
  // Fuselage: tail cone, tube, nose
  for (const i of range(41)) { const t = i / 40, r = 0.35 + (R - 0.35) * Math.sin((t * Math.PI) / 2); s.solid(circle(0, Z + (R - r) * 0.75, r), -15 + t * 6, -14.8 + t * 6, c.pale, { ...X, lines: 0 }); }
  s.solid([[-14.8, Z + 1.1], [-10.2, Z + 1.5], [-13, Z + 6.6], [-14.9, Z + 6.6]], -0.16, 0.16, c.red, { plane: 'y' });
  s.solid(circle(0, Z, R), -9, 7.6, c.pale, { ...X, lines: 0 });
  s.ball([7.6, 0, Z], R, c.pale, 0);
  // Windows, on the side that faces the viewer
  const side = (x, a, w, h) => [[x, a - h], [x + w, a - h], [x + w, a + h], [x, a + h]].map(([u, t]) => [u, R * Math.cos(t), Z + R * Math.sin(t)]);
  for (const i of range(17)) s.panel(side(-8 + i * 0.88, 0.42, 0.42, 0.14), '#0d2f60', 0.5);
  s.line([[-9.4, R * Math.cos(0.02), Z], [7.9, R * Math.cos(0.02), Z]], { color: c.blue, width: 5, opacity: 0.9 });
  s.line(side(6.9, 0.32, 0.65, 0.42), { close: true, width: 1.6, color: c.deep });
  const nose = (a, b) => [7.6 + R * Math.cos(b) * Math.cos(a), R * Math.cos(b) * Math.sin(a), Z + R * Math.sin(b)];
  for (const [a0, a1] of [[-0.62, -0.05], [0.05, 0.62], [0.7, 1.12]]) s.panel([nose(a0, 0.45), nose(a1, 0.45), nose(a1, 0.85), nose(a0, 0.85)], '#0d2f60', 0.6);
  // Near side
  s.solid(tail(1), Z + 0.7, Z + 0.95, c.blue);
  engine(5.6, c.red);
  s.solid(wing(1), Z - 0.7, Z - 0.3, c.blue);
  s.line([[-2.4, 2.2, Z - 0.29], [-4.7, 13.4, Z - 0.29]], { opacity: 0.6 });
  return s.render({ margin: 50 });
}

// Space telescope: 18 hexagonal mirrors above a five-layer sunshield
export function telescope() {
  const s = new Scene(), a = 1.5, X = { plane: 'x' }, Z = 9.6;
  const kite = (k) => [[-9 * k, 0], [-5 * k, -6.4 * k], [5.5 * k, -6.4 * k], [10 * k, 0], [5.5 * k, 6.4 * k], [-5 * k, 6.4 * k]];
  // Stars
  s.loose(() => { for (const i of range(46)) { const u = (i * 37) % 53 - 26, v = (i * 23) % 47 - 23; s.flat(lift(circle(u, v, 0.05 + (i % 3) * 0.03, 10), 0), '#ffffff', 0.6); } });
  s.solid([[-2.4, -2.4], [2.4, -2.4], [2.4, 2.4], [-2.4, 2.4]], -2.2, -0.4, c.deep);
  range(5).forEach((i) => s.solid(kite(1.12 - i * 0.05), i * 0.62, i * 0.62 + 0.1, i === 0 ? c.red : i % 2 ? c.blue : c.steel));
  s.box(-2.2, -0.9, 1.5, 1.8, 2.6, 5.2, c.deep);
  // Mirror segments, seen from the front
  s.box(-1.5, -3.4, 0.8, 6.8, Z - 4.4, Z + 3, c.navy);
  const cells = [];
  for (const q of range(5).map((i) => i - 2)) for (const r of range(5).map((i) => i - 2)) if (Math.abs(q + r) <= 2 && (q || r)) cells.push([1.5 * a * q, Math.sqrt(3) * a * (r + q / 2)]);
  cells.sort((m, n) => m[0] + m[1] - n[0] - n[1]);
  for (const [y, z] of cells) s.solid(range(6).map((i) => [y + a * 0.95 * Math.cos((i * Math.PI) / 3), Z + z + a * 0.95 * Math.sin((i * Math.PI) / 3)]), -0.7, -0.2, c.pale, X);
  s.solid(circle(0, Z, 0.9, 6), -0.7, 0.9, c.deep, X);
  // Secondary mirror on three struts
  const F = [8.2, 0, Z];
  for (const p of [[-0.2, -5, Z + 2.6], [-0.2, 5, Z + 2.6], [-0.2, 0, Z - 6.4]]) s.tube([p, F], 0.13, c.steel);
  s.solid(circle(0, Z, 0.85), 8, 8.5, c.red, X);
  return s.render({ margin: 40 });
}
