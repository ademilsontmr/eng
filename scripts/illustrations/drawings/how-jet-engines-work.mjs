import { Scene, circle, palette as c, range } from '../iso.mjs';

// A turbofan cut open along its axis: fan, compressor rows, a red burner, two high-pressure
// and six low-pressure turbine wheels, the shafts and the nozzle. Air enters from the right.
const R = Math.SQRT1_2, K = 2 * R * 0.8660254;
/** A point of the section: X across the picture, Z up. */
const at = (X, Z) => [(X / K) * R, (-X / K) * R, Z];
const pts = (list) => list.map(([x, z]) => at(x, z));
/** x runs along the axis from the exhaust (0) to the intake; th = 0 is the top, 90 degrees faces the viewer. */
const ring = (x, r, th, e) => [x + e * r * Math.sin(th), r * Math.cos(th) - 0.12 * r * Math.sin(th)];

export default function () {
  const s = new Scene();
  const poly = (list, fill, lines = 0.85) => s.panel(pts(list), fill, lines);
  const mirror = (list, fill, lines) => { poly(list, fill, lines); poly(list.map(([x, z]) => [x, -z]), fill, lines); };

  // Floor and stand
  const FOOT = -12.5;
  s.loose(() => s.box(-20, -20, 40, 40, FOOT - 0.8, FOOT, c.navy));
  s.shadow(circle(0, 0, 1, 48).map(([a, b]) => { const X = 15.5 + a * 14, d = b * 3.2, [x, y] = at(X, 0); return [x + d * R, y + d * R, FOOT]; }), 0.6);
  for (const x of [9.5, 22]) {
    poly([[x - 0.5, -5], [x + 0.5, -5], [x + 0.9, FOOT + 1], [x - 0.9, FOOT + 1]], c.deep);
    poly([[x - 2, FOOT + 1], [x + 2, FOOT + 1], [x + 2, FOOT], [x - 2, FOOT]], c.blue);
  }

  // The far half of the nacelle and of the core, seen from inside
  poly([[16, 7.6], [25, 8.6], [29.6, 8], [29.6, -8], [25, -8.6], [16, -7.6]], '#173f7c', 0.5);
  poly([[5, 4.4], [12, 5.2], [22.5, 4.4], [22.5, -4.4], [12, -5.2], [5, -4.4]], '#0b2a57', 0.6);
  s.line(range(37).map((i) => at(...ring(29.5, 8, Math.PI + (i / 36) * Math.PI, 0.26))), { width: 7, color: c.steel });

  // Exhaust cone and shafts
  poly([[-0.5, 0], [5, 1.9], [5, -1.9]], c.steel);
  poly([[4.8, 1.05], [25.5, 1.05], [25.5, -1.05], [4.8, -1.05]], c.blue);
  poly([[4.8, 0.42], [25.6, 0.42], [25.6, -0.42], [4.8, -0.42]], c.pale);

  // A wheel of blades: the far ones first, then the disc, then the near ones
  const wheel = (x, hub, tip, n, w, color, e = 0.24) => {
    const blade = (th) => pts([ring(x + w, hub, th - 0.05, e), ring(x + w * 0.8, tip, th + 0.07, e), ring(x - w * 0.8, tip, th - 0.07, e), ring(x - w, hub, th + 0.05, e)]);
    const all = range(n).map((i) => ((i + 0.5) / n) * 2 * Math.PI);
    for (const th of all.filter((t) => Math.sin(t) < 0).sort((a, b) => Math.sin(a) - Math.sin(b))) s.panel(blade(th), c.deep, 0.5);
    s.panel(range(40).map((i) => at(...ring(x, hub, (i / 40) * 2 * Math.PI, e))), c.blue, 0.8);
    for (const th of all.filter((t) => Math.sin(t) >= 0).sort((a, b) => Math.sin(a) - Math.sin(b))) s.panel(blade(th), color, 0.8);
  };

  // Low-pressure turbine (six wheels) and high-pressure turbine (two), exhaust first
  range(6).forEach((i) => wheel(5.6 + i * 0.95, 1.7, 4.25 - i * 0.2, 30, 0.26, c.steel));
  range(2).forEach((i) => wheel(11.6 + i * 1.05, 2.2, 3.7 - i * 0.15, 32, 0.3, c.pale));

  // Burner: a ring-shaped chamber, red, with the flame inside and a fuel nozzle
  for (const k of [1, -1]) {
    const q = (list, fill, lines) => poly(list.map(([x, z]) => [x, k * z]), fill, lines);
    q([[13.5, 2.5], [14.6, 1.7], [16.6, 2], [17.3, 2.9], [16.6, 3.9], [14.6, 4.2], [13.5, 3.5]], c.red);
    q([[14.2, 2.7], [15.1, 2.2], [15.9, 2.65], [16.8, 2.9], [15.9, 3.25], [15.1, 3.7], [14.2, 3.2]], '#ff8a5c', 0);
    q([[14.8, 2.85], [15.5, 2.6], [16.3, 2.95], [15.5, 3.3], [14.8, 3.05]], '#ffd27a', 0);
    s.line(pts([[17.9, k * 5], [17.2, k * 3]]), { width: 6, color: c.pale });
    for (const x of [14.7, 15.6, 16.4]) for (const z of [1.85, 4.1]) s.panel(circle(x, k * (z + (x === 14.7 ? 0.08 : 0)), 0.1, 10).map(([a, b]) => at(a, b)), c.navy, 0.4);
  }

  // Compressor: rows that shrink toward the burner, with fixed vanes between them
  range(8).forEach((i) => {
    const x = 18.1 + i * 0.86, f = i / 7;
    wheel(x, 2.5 - 1.1 * f, 3.55 + 0.9 * f, 30, 0.2, i % 2 ? c.pale : c.steel, 0.2);
    if (i < 7) for (const k of [1, -1]) poly([[x + 0.34, k * (4.65 + 0.06 * i)], [x + 0.54, k * (4.65 + 0.06 * i)], [x + 0.5, k * (3.0 + 0.1 * i)], [x + 0.38, k * (3.0 + 0.1 * i)]], c.blue, 0.6);
  });

  // Core casing in section
  mirror([[4.2, 4.5], [5.6, 4.9], [12, 4.3], [13.4, 4.7], [17.4, 4.8], [18, 4.5], [25.2, 5], [25.6, 5.5], [24, 5.7], [17, 5.5], [12, 5.5], [5, 5.4]], c.steel);

  // Fan and spinner
  wheel(25.9, 1.7, 7.7, 20, 0.75, c.pale, 0.3);
  poly([[26, 1.75], [27.3, 1.4], [28.9, 0], [27.3, -1.4], [26, -1.75], [26.4, 0]], c.steel);
  s.line(pts([[27.2, 0.8], [27.9, 0.45], [28.2, -0.2]]), { width: 4, color: c.navy });

  // Nacelle walls in section, with the intake lip
  mirror([[15.5, 7.6], [25, 8.15], [29.3, 7.7], [29.9, 8.3], [29.3, 9], [25, 9.6], [19, 9.3], [15.5, 7.9]], c.blue);

  // Air: in at the front, cool around the core, hot out of the back
  for (const z of [-5, 0, 5]) s.arrow(at(35, z), at(31.3, z), { color: c.pale, width: 6, head: 1.1 });
  for (const z of [6.7, -6.7]) s.arrow(at(23, z), at(14, z * 0.98), { color: c.pale, width: 5, head: 0.9 });
  for (const z of [-2.8, 2.8]) s.arrow(at(3.2, z), at(-3, z * 1.15), { color: c.red, width: 8, head: 1.4 });

  return s.render({ margin: 60 });
}
