import { Scene, circle, lift, link, palette as c, range, rect } from '../iso.mjs';
import { rounded } from '../parts.mjs';

// Both drives without their covers: a disk that turns under a red arm, and a board of memory chips with nothing that moves.
export default function () {
  const s = new Scene();
  s.floor(-17, -13, 34, 27);
  // Hard drive
  const x = -14, y = -9, W = 14, D = 19, Z = 1.2, m = [x + 7, y + 7.2], piv = [x + 11.2, y + 15.6];
  s.shadow(lift(rounded(x + 0.9, y + 0.9, W, D, 0.9), 0), 0.65);
  s.solid(rounded(x, y, W, D, 0.9), 0, 3, c.blue, { holes: [rounded(x + 0.7, y + 0.7, W - 1.4, D - 1.4, 0.7)] });
  s.flat(lift(rounded(x + 0.7, y + 0.7, W - 1.4, D - 1.4, 0.7), 3.005), '#123f80', 0.92);
  s.shadow(lift(circle(m[0] + 0.3, m[1] + 0.3, 6), 3.01), 0.5);
  s.solid(circle(...m, 5.9, 120), 3.1, 3.5, c.pale);
  for (const r of [5.3, 4.6, 3.9, 3.2, 2.5]) s.line(lift(circle(...m, r), 3.51), { color: '#8fb2e6', width: 1.6, opacity: 0.8, close: true });
  s.flat([[0, 0], ...range(13).map((i) => { const a = -2.5 + (i / 12) * 0.5; return [5.7 * Math.cos(a), 5.7 * Math.sin(a)]; })].map(([u, v]) => [m[0] + u, m[1] + v, 3.52]), '#ffffff', 0.7);
  s.solid(circle(...m, 1.5), 3.5, 4, c.steel); s.solid(circle(...m, 0.8), 4, 4.3, c.deep);
  const turn = range(29).map((i) => { const a = 0.5 - (i / 28) * 1.5; return [m[0] + 4.4 * Math.cos(a), m[1] + 4.4 * Math.sin(a), 3.56]; }); s.line(turn.slice(0, -1), { color: c.deep, width: 5, opacity: 1 }); s.arrow(turn.at(-3), turn.at(-1), { color: c.deep, width: 5, head: 0.8 });
  // Arm, its magnet and the head
  s.solid(rounded(piv[0] - 3.4, piv[1] - 0.5, 5.2, 3, 0.6), 3.02, 3.6, c.steel);
  const head = [m[0] - 0.8, m[1] + 3.3];
  s.shadow(lift(link([...piv, 1], [...head, 0.3]), 3.53), 0.4);
  s.solid(link([...piv, 1.1], [...head, 0.26]), 4, 4.45, c.red); s.solid(circle(...piv, 0.8), 4.45, 5, c.pale);
  s.box(head[0] - 0.35, head[1] - 0.45, 0.75, 0.8, 3.65, 4, c.deep);
  // Solid-state drive
  const a = 4.6, b = -5.6;
  s.shadow(lift(rounded(a + 0.8, b + 0.8, 9.6, 15, 0.6), 0), 0.6);
  s.solid(rounded(a, b, 9.6, 15, 0.6), 0, 1.1, c.deep);
  const chip = (u, v, w, d, k) => { s.shadow(lift(rect(a + u + 0.2, b + v + 0.2, w, d), 1.11), 0.5); s.box(a + u, b + v, w, d, 1.1, 2, k); s.line(lift(rect(a + u + 0.3, b + v + 0.3, w - 0.6, d - 0.6), 2.01), { close: true, opacity: 0.6, color: c.blue }); };
  for (const [u, v] of [[0.8, 0.9], [5.1, 0.9], [0.8, 5], [5.1, 5]]) { for (const i of range(6)) for (const e of [-0.25, 3.5]) s.box(a + u + e, b + v + 0.25 + i * 0.52, 0.35, 0.25, 1.1, 1.4, c.steel, { lines: 0.4 }); chip(u, v, 3.6, 3.4, c.pale); }
  for (const i of range(6)) s.line([[a + 2.4 + i * 0.9, b + 8.4, 1.11], [a + 2.4 + i * 0.9, b + 9.6, 1.11]], { color: '#8ab8ff', width: 2.4, opacity: 0.8 });
  chip(3.1, 9.6, 3.4, 3, c.blue); for (const u of [0.9, 7.4]) s.box(a + u, b + 10, 1.2, 0.8, 1.1, 1.7, c.steel);
  for (const i of range(12)) s.flat(lift(rect(a + 1.2 + i * 0.62, b + 13.7, 0.4, 1.1), 1.115), '#cfe0fb');
  return s.render({ margin: 60 });
}
