import { Scene, circle, lift, palette as c, range, rect, shade } from '../iso.mjs';

// A fresh slab on its gravel base, half under a wet cover, with a sprinkler, a clock and a red test cylinder.
export default function () {
  const s = new Scene();
  s.floor(-20, -20, 44, 44);
  s.shadow(lift(rect(-9.4, -5.4, 21, 14), 0), 0.55);

  // Soil, gravel base and slab, each stepped back so that the layers show
  s.box(-10, -6, 20, 13, 0, 1.2, c.navy);
  s.box(-10, -6, 18.5, 11.8, 1.2, 2.5, c.deep);
  // Crushed stone in the base: uneven seven-sided pieces on both cut faces
  const stone = (u, z, r, k) => range(7).map((j) => { const a = (j / 7) * 2 * Math.PI + k, q = r * (0.75 + ((j * 3 + k) % 4) * 0.12); return [u + q * Math.cos(a), z + q * Math.sin(a) * 0.85]; });
  for (const i of range(34)) s.panel(stone(-9.5 + i * 0.53, 1.55 + (i % 3) * 0.3, 0.3, i).map(([x, z]) => [x, 5.81, z]), i % 4 ? c.steel : c.pale, 0.7);
  for (const i of range(21)) s.panel(stone(-5.5 + i * 0.53, 1.55 + (i % 3) * 0.3, 0.3, i).map(([y, z]) => [8.51, y, z]), i % 4 ? c.blue : c.steel, 0.7);
  s.box(-10, -6, 17, 10.6, 2.5, 4.9, c.steel);
  // Aggregate and sand inside the concrete, seen on the cut faces
  for (const i of range(34)) {
    const x = -9.5 + i * 0.49, z = 3 + ((i * 7) % 5) * 0.37;
    s.panel(circle(x, z, 0.13 + ((i * 3) % 4) * 0.055, 6).map(([u, v]) => [u, 4.61, v]), i % 3 ? c.deep : c.pale, 0.5);
  }
  for (const i of range(21)) {
    const y = -5.5 + i * 0.49, z = 3 + ((i * 7) % 5) * 0.37;
    s.panel(circle(y, z, 0.13 + ((i * 3) % 4) * 0.055, 6).map(([u, v]) => [7.01, u, v]), i % 3 ? c.navy : c.pale, 0.5);
  }
  // Trowel marks on the bare surface
  for (const [x, y, r] of [[4.2, -3, 1.6], [3.4, 1.2, 1.8], [5.2, -0.6, 1.1]]) s.line(range(15).map((k) => [x + r * Math.cos(2 + k * 0.13), y + r * Math.sin(2 + k * 0.13), 4.92]), { width: 1.6, opacity: 0.6 });

  // Wet cover over the back part, with soft folds, and the roll still to be spread
  const top = (x, y) => [x, y, 5.12 + 0.12 * Math.sin(x * 1.5 + y * 0.5)];
  const xs = range(23).map((i) => -10 + i * 0.5);
  for (const i of range(22)) {
    const [a, b] = [xs[i], xs[i + 1]];
    const slope = 0.18 * Math.cos(a * 1.5);
    const fill = shade(c.blue, [-slope, 0, 1 - Math.abs(slope)]);
    s.raw(`<path d="${s.path([top(a, -6), top(b, -6), top(b, 4.6), top(a, 4.6)])}" fill="${fill}" stroke="${fill}" stroke-width=".7" vector-effect="non-scaling-stroke"/>`);
  }
  s.line(xs.map((x) => top(x, 4.6)), { width: 2 });
  s.line(range(22).map((i) => top(1, -6 + i * 0.505)), { width: 2 });
  for (const y of [-3.4, -0.6, 2.2]) s.line(xs.map((x) => top(x, y)), { width: 1.1, opacity: 0.4 });
  s.solid(circle(1.45, 5.65, 0.75, 32), -6, 4.7, c.blue, { plane: 'y' });
  s.line(range(40).map((k) => { const a = k * 0.33, r = 0.65 * (1 - k / 45); return [1.45 + r * Math.cos(a), 4.72, 5.65 + r * Math.sin(a)]; }), { width: 1.6 });

  // Sprinkler standing on the cover, throwing water in arcs
  const sx = -5.5, sy = -1.5;
  s.cone(sx, sy, 0.95, 5.1, 0.95, 5.45, c.navy);
  s.cone(sx, sy, 0.22, 5.45, 0.22, 8.1, c.pale);
  s.cone(sx, sy, 0.5, 8.1, 0.5, 8.7, c.steel);
  for (const [dx, dy, far] of [[1, 0, 5], [0.5, 0.87, 4.6], [-0.5, 0.87, 4], [-1, 0, 3.8], [-0.5, -0.87, 3.6], [0.5, -0.87, 4]]) {
    const arc = range(21).map((k) => { const t = k / 20; return [sx + dx * far * t, sy + dy * far * t, 8.7 + 4.2 * t - 7.6 * t * t]; });
    s.line(arc, { color: '#ffffff', width: 2.4, opacity: 0.8, dash: '7 8' });
    s.ball(arc[20], 0.18, c.pale, 0.5);
  }

  // Test cylinder cast from the same concrete, the thing that gets crushed
  s.shadow(lift(circle(11.2, 6.6, 2), 0), 0.6);
  s.cone(10.9, 6.9, 1.55, 0, 1.55, 6.2, c.red);
  for (const [a, z, r] of [[0.3, 1.2, 0.2], [1, 2.6, 0.28], [0.6, 4.3, 0.18], [1.35, 4.9, 0.22], [0.1, 3.4, 0.14], [1.5, 1.4, 0.16]]) {
    s.panel(range(7).map((k) => { const t = (k / 7) * 2 * Math.PI, b = a + (r * Math.cos(t)) / 1.55; return [10.9 + 1.56 * Math.cos(b), 6.9 + 1.56 * Math.sin(b), z + r * Math.sin(t)]; }), c.pale, 0.4);
  }

  // Clock: how long the wait is
  const cx = 5.5, cz = 9.6, y = -9.4;
  s.box(cx - 0.35, y - 0.3, 0.7, 0.6, 0, cz - 2.6, c.navy);
  s.solid(circle(cx, cz, 2.9), y - 0.4, y + 0.4, c.deep, { plane: 'y' });
  s.panel(circle(cx, cz, 2.4).map(([u, v]) => [u, y + 0.42, v]), c.pale, 0.9);
  for (const i of range(12)) { const a = (i * Math.PI) / 6; s.line([1.85, 2.2].map((r) => [cx + r * Math.cos(a), y + 0.44, cz + r * Math.sin(a)]), { color: c.navy, width: 2.6 }); }
  s.line([[cx, y + 0.46, cz + 1.8], [cx, y + 0.46, cz], [cx + 1.15, y + 0.46, cz - 0.55]], { color: c.navy, width: 4.5 });

  return s.render({ margin: 60 });
}
