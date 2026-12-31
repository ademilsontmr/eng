import { Scene, circle, curve, lift, palette as c, range, rect } from '../iso.mjs';

// A step-up transformer, opened to show a few thick turns on one side and many thin red turns on
// the other, feeds a power line that runs on two towers to a house.
export default function () {
  const s = new Scene();
  s.floor(-16, -40, 40, 52);

  // House at the far end of the line
  const hx = 9, hy = -37;
  s.shadow(lift(rect(hx + 0.5, hy + 0.5, 6, 5), 0), 0.6);
  s.box(hx, hy, 6, 5, 0, 3.6, c.pale);
  s.solid([[hx - 0.4, 3.6], [hx + 6.4, 3.6], [hx + 3, 6.4]], hy - 0.3, hy + 5.3, c.blue, { plane: 'y' });
  s.panel([[hx + 1, hy + 5.01, 0], [hx + 2.4, hy + 5.01, 0], [hx + 2.4, hy + 5.01, 2.4], [hx + 1, hy + 5.01, 2.4]], c.navy);
  s.panel([[hx + 3.6, hy + 5.01, 1.2], [hx + 5, hy + 5.01, 1.2], [hx + 5, hy + 5.01, 2.6], [hx + 3.6, hy + 5.01, 2.6]], c.deep);

  // Step-down transformer before the house, fed by the far span
  const sy = -33;
  s.shadow(lift(rect(-2.5, sy - 1.5, 6.4, 4.2), 0), 0.6);
  s.box(-3.4, sy - 2, 6.8, 4, 0, 0.7, c.deep);
  s.box(-2.8, sy - 1.4, 5.6, 2.8, 0.7, 4.4, c.steel);
  for (const i of range(6)) s.line([[-2.3 + i * 0.92, sy + 1.41, 1.2], [-2.3 + i * 0.92, sy + 1.41, 3.9]], { color: c.deep, width: 2.4 });
  const low = (i) => [-1.8 + i * 1.8, sy, 5.9];
  for (const i of range(3)) { s.cone(low(i)[0], sy, 0.38, 4.4, 0.25, 5.8, c.pale); s.ball(low(i), 0.24, c.deep); }
  // Low-voltage line from it to the house
  s.tube([[2.8, sy, 3], [6, sy, 3], [6, hy + 2.5, 3], [hx, hy + 2.5, 3]], 0.3, c.blue);

  // Lattice towers along the line, which runs along y
  const TX = 0, H = 17;
  const arm = (y) => [-3.2, 0, 3.2].map((dx) => [TX + dx, y, H - 1.2]);
  const tower = (y) => {
    const at = (sx, sy, t) => { const k = 2.6 * (1 - t) + 0.7 * t; return [TX + sx * k, y + sy * k, t * H]; };
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    s.shadow(lift(rect(TX - 2.2, y - 2.2, 5.4, 5.4), 0), 0.35);
    for (const i of range(4)) {
      const t0 = i / 4, t1 = (i + 1) / 4;
      for (const [a, b] of [[0, 1], [1, 2], [3, 2], [0, 3]]) {
        const p = corners[a], q = corners[b];
        s.line([at(...p, t0), at(...q, t1)], { color: c.steel, width: 1.8 });
        s.line([at(...q, t0), at(...p, t1)], { color: c.steel, width: 1.8 });
        s.line([at(...p, t1), at(...q, t1)], { color: c.steel, width: 1.8 });
      }
    }
    for (const p of corners) s.tube([at(...p, 0), at(...p, 1)], 0.2, c.steel);
    s.box(TX - 3.6, y - 0.35, 7.2, 0.7, H, H + 0.5, c.steel);
    for (const [x, yy] of arm(y)) s.tube([[x, yy, H], [x, yy, H - 1.2]], 0.28, c.pale);
  };
  const span = (a, b, sag, r = 0.13) => s.tube(curve(a, [a[0], a[1] + (b[1] - a[1]) / 3, a[2] - sag], [b[0], a[1] + (2 * (b[1] - a[1])) / 3, b[2] - sag], b), r, c.red);

  // Far span down to the house, far tower, middle span, near tower
  for (const [i, p] of arm(-24).entries()) span(p, low(i), 1.6);
  tower(-24);
  for (const [i, p] of arm(-24).entries()) span(arm(-9)[i], p, 3.2);
  tower(-9);

  // Transformer: base, iron core, then the two windings around its legs
  const y0 = 2.6, y1 = 5.4;
  s.shadow(lift(rect(-9.5, 1, 20, 7.6), 0), 0.65);
  s.box(-10, 0.8, 20, 6.6, 0, 1.2, c.deep);
  s.solid(rect(-8, 1.2, 16, 13), y0, y1, c.steel, { plane: 'y', holes: [rect(-5, 3.8, 10, 7.8)] });
  for (const z of range(11).map((i) => 1.7 + i * 1.15)) s.line([[-8, y1 + 0.01, z], [-6.6, y1 + 0.01, z]], { color: c.deep, width: 1.2 });

  // Wires up from the many-turn side to the line
  for (const [i, p] of arm(-9).entries()) {
    const top = [3.4 + i * 2.1, 4, 16.4];
    span(top, p, 1.2);
    s.cone(top[0], 4, 0.55, 14.2, 0.35, 16.2, c.pale);
    for (const z of [14.7, 15.3]) s.solid(circle(top[0], 4, 0.75, 24), z, z + 0.18, c.pale);
    s.ball(top, 0.32, c.red);
  }

  // Few thick turns, low voltage and high current
  for (const i of range(4)) s.box(-8.8, y0 - 0.8, 4.6, y1 - y0 + 1.6, 4.1 + i * 1.9, 5.5 + i * 1.9, c.blue);
  // Many thin turns, high voltage and low current
  for (const i of range(17)) s.box(4.4, y0 - 0.7, 4.3, y1 - y0 + 1.4, 3.95 + i * 0.445, 4.25 + i * 0.445, c.red, { lines: 0.5 });
  // Thick supply leads on the low side
  s.tube([[-8.8, 4, 11], [-12.6, 4, 11], [-12.6, 4, 0]], 0.95, c.blue);
  s.tube([[-8.8, 5.6, 4.8], [-10.8, 5.6, 4.8], [-10.8, 8.4, 4.8], [-10.8, 8.4, 0]], 0.95, c.blue);

  return s.render({ margin: 85 });
}
