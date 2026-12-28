import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';

// A pulled plate with a hole, cut into triangular elements that are finer at the hole.
// Red marks where the stress peaks. One element is lifted out to show its three nodes.
export default function () {
  const s = new Scene(), A = 15, B = 10, R = 3.4, Z0 = 2.4, Z = 4.2, NA = 40, NR = 9;
  s.floor(-21, -15, 42, 31);
  s.shadow(lift(rect(-A + 1.5, -B + 1.5, 2 * A, 2 * B), 0), 0.6);
  for (const [x, y] of [[-A + 1, -B + 1], [A - 3, -B + 1], [-A + 1, B - 3], [A - 3, B - 3]]) s.box(x, y, 2, 2, 0, Z0, c.deep);
  s.solid(rect(-A, -B, 2 * A, 2 * B), Z0, Z, c.blue, { holes: [circle(0, 0, R, NA)], lines: 0.7 });

  // Mesh rings run from the hole to the outer edge, crowding near the hole
  // Outer nodes are spaced along the four sides, so that the corners get one each
  const side = (from, to, n) => range(n).map((k) => [from[0] + ((to[0] - from[0]) * k) / n, from[1] + ((to[1] - from[1]) * k) / n]);
  const edge = [...side([A, 0], [A, B], 4), ...side([A, B], [-A, B], 12), ...side([-A, B], [-A, -B], 8), ...side([-A, -B], [A, -B], 12), ...side([A, -B], [A, 0], 4)];
  const node = (i, j) => {
    const [x, y] = edge[i % NA], a = Math.atan2(y, x), f = (j / NR) ** 1.6;
    return [R * Math.cos(a) * (1 - f) + x * f, R * Math.sin(a) * (1 - f) + y * f];
  };
  // Stress along the pull (x) around a round hole, textbook solution for a wide plate
  const stress = (x, y) => {
    const r = Math.hypot(x, y), t = Math.atan2(y, x), q = (R / r) ** 2;
    const rr = 0.5 * (1 - q) + 0.5 * (1 - 4 * q + 3 * q * q) * Math.cos(2 * t);
    const tt = 0.5 * (1 + q) - 0.5 * (1 + 3 * q * q) * Math.cos(2 * t);
    const rt = -0.5 * (1 + 2 * q - 3 * q * q) * Math.sin(2 * t);
    return rr * Math.cos(t) ** 2 + tt * Math.sin(t) ** 2 - 2 * rt * Math.sin(t) * Math.cos(t);
  };
  const tone = (v) => v > 2.2 ? '#f0384b' : v > 1.75 ? '#ff7a6b' : v > 1.4 ? '#ffc2a8' : v > 1.15 ? '#cfe0fb' : v > 0.85 ? '#86b2f6' : v > 0.4 ? '#5b95ef' : '#2f6fd4';
  for (const j of range(NR)) for (const i of range(NA)) {
    const [p, q, r, t] = [node(i, j), node(i + 1, j), node(i + 1, j + 1), node(i, j + 1)];
    for (const tri of [[p, q, r], [p, r, t]]) {
      const x = (tri[0][0] + tri[1][0] + tri[2][0]) / 3, y = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
      const pts = lift(tri, Z + 0.01);
      s.flat(pts, tone(stress(x, y)));
      s.line(pts, { close: true, width: 1, opacity: 0.65 });
    }
  }
  s.line(lift(circle(0, 0, R, NA), Z + 0.03), { close: true, width: 2 });

  // The pull on both ends
  for (const y of [-6, 0, 6]) {
    s.arrow([-A - 0.3, y, Z - 0.9], [-A - 3.6, y, Z - 0.9], { color: '#e3edfc', width: 4, head: 1.1 });
    s.arrow([A + 0.3, y, Z - 0.9], [A + 3.6, y, Z - 0.9], { color: '#e3edfc', width: 4, head: 1.1 });
  }

  // One element lifted out, with its nodes
  const tri = [[5.5, -8], [13, -5.5], [7.5, -0.5]], H = 11.5;
  for (const p of tri) s.line([[...p, Z + 0.05], [...p, H]], { dash: '4 7', width: 1.6, opacity: 0.8 });
  s.line(lift(tri, Z + 0.06), { close: true, width: 3, opacity: 1 });
  s.solid(tri, H, H + 1, c.pale);
  for (const p of tri) s.ball([...p, H + 1], 0.95, c.red);
  return s.render({ margin: 60 });
}
