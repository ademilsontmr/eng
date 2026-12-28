import { Scene, circle, lift, palette as c, range } from '../iso.mjs';
import { voronoi } from '../parts.mjs';

// A fuel pellet with its grains in view. The red atoms sit on the boundaries between them, and the small dark ones are gas held inside.
export default function () {
  const s = new Scene(), R = 8.4, H = 7;
  s.floor(-17, -14, 32, 30);
  const pellet = (x, y, z, r, h) => { s.cone(x, y, r, z, r, z + h, c.steel); s.solid(circle(x, y, r * 0.72), z + h, z + h + 0.02, c.pale); };
  // Fuel rod behind, open to show its stack of pellets
  const rod = [-11.5, -5.5];
  s.shadow(lift(circle(rod[0] + 0.8, rod[1] + 0.8, 2.3), 0), 0.6);
  for (const i of range(5)) pellet(...rod, 1.5 + i * 2.8, 1.75, 2.6);
  // Its tube, cut open above
  s.cone(...rod, 2.2, 0, 2.2, 7.6, c.blue); pellet(...rod, 7.1, 1.75, 2.6); pellet(...rod, 9.9, 1.75, 2.6); pellet(...rod, 12.7, 1.75, 2.6);
  // The large pellet
  s.shadow(lift(circle(1.9, 1.9, R + 0.2), 0), 0.65);
  s.cone(1, 1, R, 0, R, H, c.steel);
  const seeds = [[0.2, 0.4], [-4.6, -1.5], [-1.6, -5], [3.8, -4.4], [5.6, 0.6], [3, 4.9], [-2, 4.8], [-6, 3.6], [-5.8, -5.4], [7.2, 5], [0.9, -8], [-8, 0.4], [6.6, -6.6], [-1.2, 8.2]].map(([x, y]) => [x + 1, y + 1]);
  const cells = voronoi(seeds, circle(1, 1, R - 0.25, 90)), tones = ['#e3edfc', '#a9c3ea', '#c9dcf8', '#8db1ea', '#b6cef3'];
  cells.forEach((cell, i) => s.panel(lift(cell, H + 0.01), tones[i % 5], 0));
  cells.forEach((cell) => s.line(lift(cell, H + 0.02), { color: c.navy, width: 5, opacity: 0.85, close: true }));
  // Gas from split atoms, still in the middle of the grains
  const middle = (cell) => cell.reduce((m, p) => [m[0] + p[0] / cell.length, m[1] + p[1] / cell.length], [0, 0]);
  for (const cell of cells) { const m = middle(cell); cell.forEach((p, i) => { if (Math.hypot(p[0] - m[0], p[1] - m[1]) > 1.7 && i % (cell.length > 12 ? 6 : 1) === 0) s.flat(lift(circle(m[0] + (p[0] - m[0]) * 0.42, m[1] + (p[1] - m[1]) * 0.42, 0.17, 20), H + 0.03), c.deep); }); s.flat(lift(circle(...m, 0.17, 20), H + 0.03), c.deep); }
  // Chromium along the inner boundaries, one atom about every 1.5 units
  const put = [];
  for (const cell of cells) cell.forEach((p, i) => {
    const q = cell[(i + 1) % cell.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(l / 1.7);
    if (n) for (const k of range(n)) { const t = (k + 0.5) / n, m = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; if (Math.hypot(m[0] - 1, m[1] - 1) < R - 0.7 && put.every((o) => Math.hypot(o[0] - m[0], o[1] - m[1]) > 1.05)) put.push(m); }
  });
  for (const [x, y] of put.sort((a, b) => a[0] + a[1] - b[0] - b[1])) { s.shadow(lift(circle(x + 0.15, y + 0.15, 0.36, 24), H + 0.03), 0.5); s.ball([x, y, H + 0.35], 0.34, c.red, 0.6); }
  return s.render({ margin: 85 });
}
