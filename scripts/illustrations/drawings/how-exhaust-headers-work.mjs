import { Scene, circle, curve, lift, palette as c, range, rect } from '../iso.mjs';

// Four separate tubes leave the engine and meet in one collector. One pulse of gas is red.
export default function () {
  const s = new Scene(), P = { plane: 'y' }, port = (i) => [-9.6 + i * 5.4, 6.4];
  s.floor(-16, -11, 32, 26);
  // Cylinder head and block
  s.shadow(lift(rect(-13, -8.4, 24, 7), 0), 0.6);
  s.box(-14, -9, 23.4, 6, 0, 4, c.deep); s.box(-14, -9, 23.4, 6, 4, 8.6, c.blue); s.box(-13.4, -8.4, 22.2, 4.8, 8.6, 9.8, c.steel);
  for (const i of range(4)) s.solid(circle(-9.6 + i * 5.4, -6, 0.9, 40), 9.8, 10.5, c.pale);
  // Flange with its four ports and bolts
  s.solid(rect(-12.6, 4.6, 20.8, 3.6), -3, -2.4, c.steel, P);
  for (const i of range(5)) s.solid(circle(-12 + i * 4.9, i % 2 ? 7.7 : 5.1, 0.28, 24), -2.4, -2.1, c.pale, P);
  // Tubes of similar length to the collector
  const order = [3, 2, 1, 0], join = (i) => [6.2, 8.6 + (i % 2) * 0.9, 1.5 + Math.floor(i / 2) * 1];
  const paths = range(4).map((i) => { const [x, z] = port(i), j = join(i); return [...curve([x, -2.4, z], [x, 4.6 + (3 - i) * 0.6, z + 0.6], [Math.min(x + 4.4, 2.2) - 5, j[1], j[2]], [Math.min(x + 4.4, 2.2), j[1], j[2]], 30), ...curve([Math.min(x + 4.4, 2.2), j[1], j[2]], [x + 6, j[1], j[2]], [5, j[1], j[2]], j, 10).slice(1)]; });
  for (const p of paths) s.shadow(p.map(([x, y]) => [x + 0.4, y + 0.5, 0]).concat(p.map(([x, y]) => [x + 0.4, y - 0.7, 0]).reverse()), 0.28);
  for (const i of order) { const p = paths[i]; s.tube(p, 0.86, c.steel); if (i === 1) for (const [a, b] of [[7, 14]]) s.tube(p.slice(a, b), 0.86, c.red); }
  // Collector and the pipe after it
  s.solid(circle(9.05, 2, 1.9), 6, 6.8, c.steel, { plane: 'x' });
  for (const i of range(16)) s.solid(circle(9.05, 2, 1.9 - i * 0.045), 6.8 + i * 0.2, 7 + i * 0.2, c.blue, { plane: 'x', lines: 0 });
  s.solid(circle(9.05, 2, 1.18), 10, 14.6, c.steel, { plane: 'x' });
  s.solid(circle(9.05, 2, 0.95), 14.6, 14.62, c.navy, { plane: 'x' });
  return s.render({ margin: 60 });
}
