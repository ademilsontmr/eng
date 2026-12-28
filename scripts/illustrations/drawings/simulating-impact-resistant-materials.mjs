import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';

// A small red projectile strikes a thin sheet, and waves run out from the point of impact.
export default function () {
  const s = new Scene(), Z = 4.2, R = 12, N = 96;
  s.floor(-15, -15, 30, 30);
  s.shadow(lift(rect(-R + 1, -R + 1, 2 * R, 2 * R), 0), 0.6);
  for (const [x, y] of [[-R, -R], [R - 0.8, -R], [-R, R - 0.8], [R - 0.8, R - 0.8]]) s.box(x, y, 0.8, 0.8, 0, Z - 0.4, c.steel);
  const f = (x, y) => { const r = Math.hypot(x, y); return Z - 3 * Math.exp(-((r / 2) ** 2)) + 0.85 * Math.sin(r * 1.55 - 1.9) * Math.exp(-(((r - 5.4) / 3.7) ** 2)) * Math.min(1, r / 2.2); };
  // Slopes that face the light are pale, the others dark
  const tone = (v) => { const k = Math.max(-1, Math.min(1, v * 1.5)), to = k > 0 ? [214, 230, 252] : [22, 66, 142]; return `rgb(${[77, 140, 240].map((a, i) => Math.round(a + (to[i] - a) * Math.abs(k))).join(' ')})`; };
  const at = (i, j) => { const x = -R + (2 * R * i) / N, y = -R + (2 * R * j) / N; return [x, y, f(x, y)]; };
  for (const k of range(2 * N - 1)) for (const i of range(N)) {
    const j = k - i; if (j < 0 || j >= N) continue;
    const q = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], u = q[2].map((v, n) => v - q[0][n]), w = q[3].map((v, n) => v - q[1][n]);
    const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n) * Math.sign(n[2]), x = (q[0][0] + q[2][0]) / 2, y = (q[0][1] + q[2][1]) / 2;
    const t = n.map((v) => v / l), lean = (t[1] - t[0]) * 0.9, base = tone(lean);
    s.raw(`<path d="${s.path(q)}" fill="${base}" stroke="${base}" stroke-width=".8" vector-effect="non-scaling-stroke"/>`);
    if (Math.hypot(x, y) < 1.1) s.flat(q, '#f0384b', 0.45);
    // Every fourth line stays visible, like the mesh of a simulation
    if (i % 4 === 0) s.line([q[0], q[3]], { width: 1, opacity: 0.5 });
    if (j % 4 === 0) s.line([q[0], q[1]], { width: 1, opacity: 0.5 });
  }
  s.box(-R, R, 2 * R, 0.01, Z - 0.5, Z, c.deep); s.box(R, -R, 0.01, 2 * R, Z - 0.5, Z, c.deep);
  // Projectile and its path
  s.line([[0, 0, 18.5], [0, 0, 7.4]], { color: '#ff8a95', width: 3, dash: '5 9' });
  for (const [r, z] of [[0.75, 14.5], [0.5, 16.5]]) s.line(lift(circle(0, 0, r), z), { color: '#ff8a95', width: 2, opacity: 0.6, close: true });
  s.ball([0, 0, 5.2], 1.35, c.red);
  return s.render({ margin: 75 });
}
