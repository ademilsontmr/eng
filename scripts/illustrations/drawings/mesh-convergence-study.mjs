import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';

// The same plate with a hole, meshed coarse, medium and fine, each in front of the column of its
// stress result. The columns rise by less each time and level off under the red dashed plane.
export default function () {
  const s = new Scene();
  s.floor(-17, -17, 34, 34);

  // Each plate sits further to the right of the picture: x grows while y shrinks
  const at = (i) => [-10.5 + i * 10.5, 10.5 - i * 10.5];
  const heights = [180, 195, 201].map((v) => (v - 150) * 0.24), limit = (205 - 150) * 0.24;

  // Columns behind, one per mesh
  for (const i of range(3)) {
    const [x, y] = at(i), bx = x - 5.2, by = y - 5.2;
    s.shadow(lift(rect(bx - 1.6, by - 1.6, 3.6, 3.6), 0), 0.5);
    s.box(bx - 1.6, by - 1.6, 3.2, 3.2, 0, heights[i], i === 2 ? c.blue : c.steel);
    s.line(lift(rect(bx - 1.75, by - 1.75, 3.5, 3.5), limit), { close: true, color: c.red, width: 5, opacity: 1, dash: '9 7' });
  }
  // The value that the results are heading toward
  s.line([[-15.7, 5.3, limit], [5.3, -15.7, limit]], { color: c.red, width: 5, opacity: 1, dash: '12 10' });

  // The plates in front: a square plate with a hole, cut into triangles
  const R = 1.7, H = 3.9, Z = 1.4;
  for (const [i, [n, rings]] of [[8, 1], [16, 3], [32, 6]].entries()) {
    const [x, y] = at(i);
    s.shadow(lift(rect(x - H + 0.6, y - H + 0.6, 2 * H, 2 * H), 0), 0.6);
    s.solid(rect(x - H, y - H, 2 * H, 2 * H), 0, Z, c.blue, { holes: [circle(x, y, R, n)] });
    const node = (k, j) => {
      const a = (k / n) * 2 * Math.PI, edge = H / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))), f = (j / rings) ** 1.4;
      const r = R * (1 - f) + edge * f;
      return [x + r * Math.cos(a), y + r * Math.sin(a), Z + 0.02];
    };
    for (const j of range(rings)) for (const k of range(n)) {
      const quad = [node(k, j), node(k + 1, j), node(k + 1, j + 1), node(k, j + 1)];
      for (const tri of [[quad[0], quad[1], quad[2]], [quad[0], quad[2], quad[3]]]) s.line(tri, { close: true, width: 1.2, opacity: 0.85 });
    }
    s.line(lift(circle(x, y, R, n), Z + 0.04), { close: true, width: 2.4, opacity: 1 });
  }
  return s.render({ margin: 80, zoom: 0.9, shift: [30, 30] });
}
