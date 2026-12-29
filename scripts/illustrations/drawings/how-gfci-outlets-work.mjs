import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';
import { rounded } from '../parts.mjs';

// A GFCI opened up: the hot and neutral wires pass together through the sensing ring, the latch and
// solenoid wait to open them, the face with its two buttons stands behind, and a red path leaks to a pipe.
export default function () {
  const s = new Scene();
  s.floor(-19, -13, 40, 30);
  // Face of the outlet, standing at the back
  const F = { plane: 'y' };
  s.shadow(lift(rect(-6.5, -10.2, 14, 3), 0), 0.6);
  s.solid(rounded(-7, 0, 13, 17, 1.6), -10, -8.8, c.pale, F);
  const on = (pts, y = -8.78) => pts.map(([u, v]) => [u, y, v]);
  for (const z of [11, 1.6]) {
    s.panel(on(rounded(-4.6, z, 8.2, 4.6, 1.8)), '#c6d8f6', 0.7);
    s.flat(on(rect(-3, z + 1.8, 0.6, 2.1)), '#0a2247'); s.flat(on(rect(1.5, z + 2.1, 0.6, 1.6)), '#0a2247');
    s.flat(on(circle(-0.45, z + 0.95, 0.55, 24)), '#0a2247');
  }
  s.solid(rect(-3.5, 7.8, 2.8, 1.6), -8.8, -8.2, c.deep, F);
  s.solid(rect(-0.1, 7.8, 2.8, 1.6), -8.8, -8.2, c.steel, F);
  // Base of the mechanism
  s.shadow(lift(rect(-13.4, -4.4, 29, 11), 0), 0.6);
  s.solid(rounded(-14, -5, 29, 11, 1.2), 0, 1.2, c.deep);
  const Z = 5.4, hot = -0.7, neu = 1.9, mid = (hot + neu) / 2;
  const post = (x, y, top) => { s.box(x - 0.6, y - 0.6, 1.2, 1.2, 1.2, top, c.steel); s.solid(circle(x, y, 0.45, 20), top, top + 0.35, c.pale); };
  // Supply side terminals and wires up to the ring
  for (const y of [hot, neu]) { post(-12, y, Z - 0.35); }
  s.tube([[-12, hot, Z], [1, hot, Z]], 0.55, c.blue);
  s.tube([[-12, neu, Z], [1, neu, Z]], 0.55, c.pale);
  for (const [x, col] of [[-8, c.pale], [-5.4, c.pale]]) for (const y of [hot, neu]) s.arrow([x, y, Z + 0.75], [x + 1.3, y, Z + 0.75], { color: col, width: 3, head: 0.5 });
  // The sensing ring, with its many-turn winding
  s.shadow(lift(rect(-1.6, mid - 4.8, 3.6, 9.6), 1.21), 0.55);
  s.box(-1.2, mid - 2.4, 2.4, 4.8, 1.2, 1.9, c.navy);
  s.solid(circle(mid, Z, 4.4, 90), -1, 1, c.steel, { plane: 'x', holes: [circle(mid, Z, 2.3, 60)] });
  const at = (r, a, x) => [x, mid + r * Math.cos(a), Z + r * Math.sin(a)];
  for (const i of range(26)) {
    const a = 0.2 + i * 0.108;
    s.line([at(2.3, a, 1.05), at(4.45, a + 0.04, 1.05), at(4.45, a + 0.04, -1)], { color: '#0f3a78', width: 5, opacity: 1 });
    s.line([at(2.3, a, 1.06), at(4.45, a + 0.04, 1.06)], { color: c.pale, width: 2.2, opacity: 1 });
  }
  // Wires leaving the ring, and the open contacts
  for (const [y, col] of [[hot, c.blue], [neu, c.pale]]) {
    s.tube([[1.05, y, Z], [6.4, y, Z]], 0.55, col);
    post(6.6, y, Z - 0.35); post(11.8, y, Z - 0.35);
    s.tube([[11.8, y, Z], [14, y, Z]], 0.55, col);
    s.tube([[6.6, y, Z + 0.1], [10.2, y, Z + 1.9]], 0.34, c.steel);
    s.ball([10.3, y, Z + 2], 0.45, c.pale); s.ball([11.8, y, Z + 0.3], 0.45, c.pale);
  }
  // Solenoid that lets the latch go, fed from the ring's winding
  s.tube([[0, mid - 4.3, Z + 0.6], [2, -4, 3], [6, -3.4, 2.4]], 0.18, c.steel);
  s.solid(circle(-3.4, 2.7, 1.4, 40), 5.6, 9.8, c.blue, { plane: 'x' });
  for (const i of range(9)) s.line(range(13).map((k) => { const a = -0.3 + (k / 12) * 2.2; return [6 + i * 0.42, -3.4 + 1.42 * Math.cos(a), 2.7 + 1.42 * Math.sin(a)]; }), { color: c.pale, width: 2, opacity: 0.9 });
  s.tube([[9.8, -3.4, 2.7], [11.6, -3.4, 2.7]], 0.4, c.steel);
  // The leak: from the hot wire, past the insulation, to a grounded metal pipe
  const px = 8, py = 12.5;
  s.shadow(lift(circle(px + 0.5, py + 0.5, 2, 30), 0), 0.6);
  s.cone(px, py, 1.9, 0, 1.9, 0.6, c.deep);
  s.cone(px, py, 1.05, 0.6, 1.05, 8.6, c.steel);
  s.cone(px, py, 1.35, 8.6, 1.35, 9.4, c.pale);
  // A water tap on top, so the pipe reads as grounded plumbing
  s.tube([[px, py, 9.4], [px, py, 10.8]], 0.5, c.steel);
  s.tube([[px - 1.4, py, 10.8], [px + 1.4, py, 10.8]], 0.5, c.pale);
  s.tube([[px, py, 8], [px - 1, py + 2.6, 8], [px - 1.2, py + 3.1, 6.6]], 0.8, c.steel);
  const path = range(31).map((i) => { const t = i / 30; return [3.6 + (px - 3.6) * t, hot + (py - 1 - hot) * t, Z + 0.6 + 4.2 * Math.sin(Math.PI * t) + 0.4 * t]; });
  s.line(path.slice(0, -1), { color: c.red, width: 8, opacity: 1, dash: '14 10' });
  s.arrow(path.at(-3), path.at(-1), { color: c.red, width: 8, head: 1.6 });
  s.ball([3.6, hot, Z + 0.55], 0.55, c.red);
  return s.render({ margin: 60 });
}
