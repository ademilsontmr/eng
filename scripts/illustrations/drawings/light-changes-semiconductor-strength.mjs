import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';

// A six-sided crystal pressed between two plates while violet light falls on it. The force is red.
export default function () {
  const s = new Scene(), violet = '#8f6bff', hex = (r, a = 0) => range(6).map((i) => [r * Math.cos(a + (i * Math.PI) / 3), r * Math.sin(a + (i * Math.PI) / 3)]), A = Math.PI / 12;
  s.floor(-15, -14, 32, 27);
  // Press: base, two columns behind, head
  s.shadow(lift(rect(-6, -6, 14, 14), 0), 0.6);
  s.box(-7, -7, 13, 13, 0, 1.4, c.deep);
  for (const [x, y] of [[-6.2, -6.2], [4, -6.2], [-6.2, 4]]) s.solid(circle(x + 0.6, y + 0.6, 0.6, 40), 1.4, 13.4, c.steel);
  s.solid(circle(0, 0, 4.4), 1.4, 2.4, c.steel);
  // Crystal, with the planes that slide marked as layers
  const layers = 7, h = 0.98;
  for (const i of range(layers)) { const d = i > 3 ? 0.42 : 0; s.solid(hex(3.1, A).map(([x, y]) => [x + d, y - d]), 2.4 + i * h, 2.4 + (i + 1) * h, i % 2 ? '#c9b8ff' : c.pale); }
  const top = 2.4 + layers * h;
  // Light: a lamp on the right and its beam
  const L = [13.4, 0.4], beam = [[L[0] - 2, L[1] - 1.1, 6.6], [L[0] - 2, L[1] + 1.1, 6.6], [L[0] - 2, L[1] + 1.1, 4.8], [L[0] - 2, L[1] - 1.1, 4.8]];
  const hit = [[3, -2, 8.6], [2.4, 2.4, 8.6], [2.4, 2.4, 3], [3, -2, 3]];
  for (const q of [[0, 1], [1, 2], [2, 3], [3, 0]]) s.flat([beam[q[0]], beam[q[1]], hit[q[1]], hit[q[0]]], violet, 0.3);
  s.flat(hit, violet, 0.35);
  s.shadow(lift(circle(L[0] + 0.6, L[1] + 0.6, 1.8), 0), 0.6);
  s.solid(circle(L[0], L[1], 1.7), 0, 0.6, c.deep); s.solid(circle(L[0], L[1], 0.4, 32), 0.6, 4.6, c.steel);
  s.solid(circle(L[1], 5.7, 1.55), L[0] - 2, L[0] + 1.8, c.blue, { plane: 'x' }); s.solid(circle(L[1], 5.7, 0.9), L[0] + 1.8, L[0] + 2.4, c.steel, { plane: 'x' });
  // Upper plate, head of the press and the force
  s.solid(circle(0, 0, 4), top, top + 0.9, c.steel); s.solid(circle(0, 0, 1.3), top + 0.9, 13.4, c.pale);
  s.solid(rect(-7, -7, 13, 13), 13.4, 14.6, c.blue);
  for (const [x, y] of [[-3.6, 3.6], [3.6, -3.6], [0, 0]]) s.arrow([x, y, 19.4], [x, y, 15.6], { width: 11, head: 1.5 });
  return s.render({ margin: 65 });
}
