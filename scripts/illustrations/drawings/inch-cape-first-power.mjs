import { Scene, circle, lift, link, palette as c, range, rect } from '../iso.mjs';

// One turbine sends power along a seabed cable to an offshore substation, then by two cables to
// the shore. Other foundations still wait for their turbines. The path of the power is red.
export default function () {
  const s = new Scene(), SEA = 4, T = [-3, 2], P = [2, -2], Y = { plane: 'y' };
  s.floor(-13, -10, 20, 21, 0);

  // A steel frame on four legs, with its braces, as tall as `h`
  const jacket = (x, y, a, b, h) => {
    const corner = (i, z) => { const r = a + (b - a) * (z / h), [u, v] = [[-1, -1], [1, -1], [-1, 1], [1, 1]][i]; return [x + u * r, y + v * r, z]; };
    for (const [i, j] of [[0, 1], [0, 2], [1, 3], [2, 3]]) for (const k of range(2)) {
      const lo = (h * k) / 2, hi = (h * (k + 1)) / 2;
      s.line([corner(i, lo), corner(j, hi)], { width: 2, opacity: 0.75, color: c.steel });
      s.line([corner(j, lo), corner(i, hi)], { width: 2, opacity: 0.75, color: c.steel });
      s.line([corner(i, hi), corner(j, hi)], { width: 2, opacity: 0.75, color: c.steel });
    }
    for (const i of range(4)) s.tube([corner(i, 0), corner(i, h)], 0.16, c.steel);
  };
  // A monopile with the transition piece on top
  const monopile = (x, y) => {
    s.shadow(lift(circle(x + 0.3, y + 0.3, 1.1), 0.02));
    s.cone(x, y, 0.6, 0, 0.6, SEA + 0.3, c.steel);
    s.cone(x, y, 0.78, SEA + 0.3, 0.78, SEA + 1.5, c.pale);
    s.cone(x, y, 1.05, SEA + 1.5, 1.05, SEA + 1.7, c.blue);
  };
  const power = (points, r = 0.19) => s.tube(points, r, c.red);

  // Under water, from the back to the front
  monopile(-10, -3);
  jacket(P[0], P[1], 2, 1.5, SEA + 1.2);
  // The two export cables to the shore and the array cable from the turbine
  for (const d of [-0.55, 0.55]) power([[P[0] + 1.6, P[1] + d, SEA + 1], [P[0] + 2.4, P[1] + d, 0.15], [7, P[1] + d, 0.15]]);
  power([[T[0], T[1], 0.15], [T[0] + 2.4, T[1] - 0.3, 0.15], [P[0] - 1.8, P[1] + 1.4, 0.15], [P[0] - 1, P[1] + 0.8, SEA + 1]]);
  monopile(-9, 4);
  s.cone(T[0], T[1], 0.7, 0, 0.7, SEA + 0.3, c.steel);
  power([[T[0] + 0.55, T[1] + 0.55, SEA], [T[0] + 0.55, T[1] + 0.55, 0.15]], 0.13);
  // Pin piles on the seabed, waiting for a jacket
  for (const [x, y] of [[-3.3, 6.7], [-0.9, 6.7], [-3.3, 9.1], [-0.9, 9.1]]) { s.shadow(lift(circle(x + 0.2, y + 0.2, 0.55), 0.02)); s.cone(x, y, 0.36, 0, 0.36, 1.2, c.steel); s.flat(lift(circle(x, y, 0.22), 1.21), c.navy); }

  // The sea, cut open on the two sides that face the viewer
  s.flat([[-13, 11, 0], [7, 11, 0], [7, 11, SEA], [-13, 11, SEA]], '#3f86e8', 0.16);
  s.flat(lift(rect(-13, -10, 20, 21), SEA), '#5b9dff', 0.17);
  s.line([[-13, 11, SEA], [7, 11, SEA], [7, -10, SEA]], { width: 2, opacity: 0.6 });
  s.line(lift(rect(-13, -10, 20, 21), SEA), { width: 1.2, opacity: 0.3, close: true });
  for (const [x, y] of [[-11, -7], [-5, -7], [3, -7], [-12, 1], [-7, 0], [4, 3], [1, 7], [-7, 9], [-11, 8], [4, 9]])
    s.line(range(9).map((i) => [x + i * 0.2, y - i * 0.2, SEA + 0.12 * Math.sin((i * Math.PI) / 2)]), { width: 1.6, opacity: 0.55 });

  // Offshore substation on its frame
  const [px, py] = P;
  s.box(px - 2.2, py - 2.2, 4.4, 4.4, SEA + 1.2, SEA + 1.55, c.blue);
  s.box(px - 1.9, py - 1.9, 3.8, 3.8, SEA + 1.55, SEA + 3.6, c.pale);
  for (const i of range(5)) s.line([[px - 1.5 + i * 0.7, py + 1.91, SEA + 1.9], [px - 1.5 + i * 0.7, py + 1.91, SEA + 3.2]], { color: c.deep, width: 3, opacity: 0.8 });
  for (const z of [2.1, 2.6, 3.1]) s.line([[px + 1.91, py - 1.5, SEA + z], [px + 1.91, py + 1.5, SEA + z]], { color: c.navy, width: 2, opacity: 0.7 });
  s.box(px - 1.2, py - 1.2, 1.8, 1.5, SEA + 3.6, SEA + 4.4, c.steel);
  s.tube([[px + 1.4, py + 1.2, SEA + 3.6], [px + 1.4, py + 1.2, SEA + 6]], 0.1, c.steel);

  // The turbine that is already sending power
  const [tx, ty] = T, HUB = 14.6;
  s.cone(tx, ty, 0.82, SEA + 0.3, 0.82, SEA + 1.3, c.pale);
  s.cone(tx, ty, 1.1, SEA + 1.3, 1.1, SEA + 1.5, c.blue);
  s.cone(tx, ty, 0.55, SEA + 1.5, 0.3, HUB - 0.5, c.pale);
  s.box(tx - 0.65, ty - 1.3, 1.3, 2.4, HUB - 0.55, HUB + 0.65, c.pale);
  for (const a of [90, 210, 330]) {
    const t = (a * Math.PI) / 180, at = (d, o) => [tx + d * Math.cos(t) - o * Math.sin(t), HUB + d * Math.sin(t) + o * Math.cos(t)];
    s.solid(link([...at(0.4, 0), 0.34], [...at(2, 0.22), 0.55]), ty + 1.2, ty + 1.3, c.pale, Y);
    s.solid(link([...at(2, 0.22), 0.55], [...at(7.2, 0), 0.08]), ty + 1.2, ty + 1.3, c.pale, Y);
  }
  s.ball([tx, ty + 1.55, HUB], 0.5, c.red);

  // The shore, with the onshore substation
  s.box(7, -10, 8, 21, -0.7, SEA + 0.3, c.deep);
  const G = SEA + 0.3;
  s.flat(lift(rect(8.2, -6, 6, 8), G + 0.01), '#2a63b8');
  for (const d of [-0.55, 0.55]) power([[7, P[1] + d, 0.15], [7.15, P[1] + d, G + 0.1], [9.4, P[1] + d, G + 0.1]], 0.16);
  const gantry = (x) => { for (const y of [-5, 1]) s.tube([[x, y, G], [x, y, G + 3.4]], 0.1, c.steel); s.tube([[x, -5, G + 3.4], [x, 1, G + 3.4]], 0.1, c.steel); };
  gantry(9);
  for (const y of [-4.4, -0.8]) {
    s.box(9.6, y, 2, 2, G, G + 1.5, c.steel);
    for (const i of range(4)) s.line([[11.61, y + 0.3 + i * 0.45, G + 0.2], [11.61, y + 0.3 + i * 0.45, G + 1.3]], { color: c.navy, width: 2.5, opacity: 0.8 });
    for (const e of [0.4, 1, 1.6]) { s.cone(10.6, y + e, 0.14, G + 1.5, 0.08, G + 2.3, c.pale); }
  }
  gantry(12.6);
  for (const y of [-3.4, 0.2]) s.line([[10.6, y, G + 2.3], [12.6, y, G + 3.4]], { width: 1.6, opacity: 0.8 });
  s.box(9, 4, 3.6, 3, G, G + 1.8, c.pale);
  s.box(8.8, 3.8, 4, 3.4, G + 1.8, G + 2.1, c.blue);
  return s.render({ margin: 85 });
}
