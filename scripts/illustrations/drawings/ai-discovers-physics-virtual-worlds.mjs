import { Scene, circle, lift, palette as c, range } from '../iso.mjs';
import { seenAt } from '../parts.mjs';

// The 22 simulated worlds, each with its own orbit, under one chip that studies them. The hidden mass in one of them is red.
export default function () {
  const s = new Scene(), rows = [4, 5, 4, 5, 4], worlds = rows.flatMap((n, j) => range(n).map((i) => [(i - (n - 1) / 2) * 6.4, (j - 2) * 3.9]));
  s.floor(-17, -17, 34, 34);
  const hidden = 15;
  worlds.forEach(([X, Y], n) => {
    const [x, y] = seenAt(X, Y), R = 2.05, a = n * 2.4, wide = 1.25 + (n % 3) * 0.16, thin = [1, 0.62, 0.8, 0.45][n % 4];
    s.shadow(lift(circle(x + 0.4, y + 0.4, R), 0), 0.5);
    s.solid(circle(x, y, R), 0, 0.55, n === hidden ? c.pale : n % 3 ? c.deep : c.blue);
    const orbit = (t) => { const u = wide * Math.cos(t), v = wide * thin * Math.sin(t), q = n * 0.7; return [x + u * Math.cos(q) - v * Math.sin(q), y + u * Math.sin(q) + v * Math.cos(q), 0.95]; };
    const ink = n === hidden ? c.deep : '#cfe0fb';
    s.line(range(49).map((k) => orbit((k * Math.PI) / 24)), { color: ink, width: 2, opacity: 0.9 });
    if (n === hidden) { s.ball([x - 0.7, y + 0.5, 1], 0.42, c.red); s.line(circle(x - 0.7, y + 0.5, 0.85).map(([u, v]) => [u, v, 0.6]), { color: c.red, dash: '4 5', width: 2.4, close: true }); }
    s.ball([x, y, 1], 0.55, n === hidden ? c.blue : n % 3 ? c.steel : c.pale);
    s.ball(orbit(a), 0.24, n === hidden ? c.deep : c.pale);
  });
  // Chip above, looking at each world
  const Z = 12.5;
  for (const n of [0, 3, 4, 8, 9, 12, 13, 17, 18, 21]) { const [x, y] = seenAt(...worlds[n]); s.line([[x * 0.13, y * 0.13, Z], [x, y, 1.9]], { dash: '4 9', width: 1.8, opacity: 0.55 }); }
  { const [x, y] = seenAt(...worlds[hidden]); s.line([[x * 0.13, y * 0.13, Z], [x, y, 1.9]], { dash: '5 7', width: 3, opacity: 1, color: '#ff8a95' }); }
  for (const i of range(6)) for (const [x, y, w, d] of [[-3.7 + i * 1.3, -4.6, 0.6, 9.2], [-4.6, -3.7 + i * 1.3, 9.2, 0.6]]) s.box(x, y, w, d, Z + 0.35, Z + 0.6, c.steel, { lines: 0.5 });
  s.box(-4, -4, 8, 8, Z, Z + 1.2, c.deep); s.box(-2.8, -2.8, 5.6, 5.6, Z + 1.2, Z + 1.7, c.pale);
  // A small neural network on its lid
  const layers = [[-1.8, 2], [-0.1, 3], [1.7, 2]].map(([x, n]) => range(n).map((i) => [x, (i - (n - 1) / 2) * 1.5, Z + 1.72]));
  range(2).forEach((l) => layers[l].forEach((p) => layers[l + 1].forEach((q) => s.line([p, q], { color: c.deep, width: 2.2, opacity: 0.8 }))));
  for (const p of layers.flat()) s.solid(circle(p[0], p[1], 0.36, 28), Z + 1.71, Z + 1.95, c.blue);
  return s.render({ margin: 70 });
}
