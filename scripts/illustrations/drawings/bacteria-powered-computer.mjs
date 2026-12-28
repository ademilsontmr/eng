import { Scene, circle, hull, lift, palette as c, range } from '../iso.mjs';
import { scatter } from '../parts.mjs';

// The maze for the numbers 2, 5 and 9. The route in red turns at the first and third levels and leaves at exit 11.
export default function () {
  const s = new Scene(), K = 1.3, Z = 1.6, sets = [2, 5, 9];
  s.floor(-15, -15, 30, 30);
  const chip = [[-12, -12], [13.6, -12], [13.6, -7.6], [-7.6, 13.6], [-12, 13.6]];
  s.shadow(lift(chip.map(([x, y]) => [x + 1, y + 1]), 0), 0.6);
  s.solid(chip, 0, Z, c.blue);
  // A turn adds the number and goes right, the straight way goes left. All exits are at the front.
  const at = ([sum, row]) => [-9.6 + sum * K + Math.max(0, row - 16) * K / 2 + Math.min(0, row) * K / 2, -9.6 + (Math.min(16, Math.max(0, row)) - sum) * K + Math.max(0, row - 16) * K / 2 + Math.min(0, row) * K / 2, Z + 0.02], seen = new Set(), ways = [];
  const walk = (sum, row, n) => { if (n === 3) return; for (const add of [0, sets[n]]) { const to = [sum + add, row + sets[n]], id = `${sum},${row},${to}`; if (!seen.has(id)) { seen.add(id); ways.push([[sum, row], to]); } walk(...to, n + 1); } };
  walk(0, 0, 0);
  const all = [[[0, -1.4], [0, 0]], ...ways, ...[0, 2, 5, 7, 9, 11, 14, 16].map((n) => [[n, 16], [n, 18.2]])];
  for (const [w, color, o] of [[30, '#f2f7ff', 0.75], [26, '#0f3468', 1]]) for (const [a, b] of all) s.line([at(a), at(b)], { width: w, color, opacity: o });
  const path = [[0, -1.4], [0, 0], [2, 2], [2, 7], [11, 16], [11, 18.2]];
  s.line(path.map(at), { color: '#f0384b', width: 11, opacity: 1 });
  // Bacteria: a capsule and its tail
  const cell = (a, b, t, color, k = 1) => {
    const p = at(a), q = at(b), l = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], m = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], end = (d) => [m[0] + u[0] * d, m[1] + u[1] * d];
    s.line(range(17).map((i) => { const d = -0.6 - i * 0.1, w = 0.17 * Math.sin(i * 0.9); return [...end(d * k).map((v, n) => v + (n ? u[0] : -u[1]) * w), Z + 0.2]; }), { color: '#f2f7ff', width: 2.2 });
    s.solid(hull([...circle(...end(-0.42 * k), 0.36 * k, 28), ...circle(...end(0.42 * k), 0.36 * k, 28)]), Z + 0.05, Z + 0.5, color);
  };
  const near = (p, q) => p[0] === q[0] && p[1] === q[1], onPath = ([a, b]) => path.some((p, i) => path[i + 1] && near(p, a) && near(path[i + 1], b));
  scatter(all.length).forEach(([u], i) => { if (!onPath(all[i])) { cell(...all[i], 0.35 + u * 0.35, c.pale); if (i % 3 === 0 && i < ways.length && i > 3) cell(...all[i], 0.12 + u * 0.1, c.steel); } });
  cell([2, 2], [2, 7], 0.5, c.red, 1.25); cell([2, 7], [11, 16], 0.3, c.red, 1.25); cell([2, 7], [11, 16], 0.72, c.red, 1.25); cell([11, 16], [11, 18.2], 0.6, c.red, 1.25); cell([0, -1.4], [0, 0], 0.4, c.red, 1.25);
  return s.render({ margin: 60 });
}
