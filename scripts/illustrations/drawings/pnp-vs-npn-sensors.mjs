import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';

// Two proximity sensors cut open, wired to one controller. The left one closes its switch to the
// positive rail (PNP), the right one to the zero-volt rail (NPN), so the signal current in the
// two output wires runs in opposite directions.
export default function () {
  const s = new Scene();
  s.floor(-30, -22, 62, 40);
  const X = { plane: 'x' };

  // Controller input modules at the back
  s.shadow(lift(rect(-15.5, -13.5, 33, 5), 0), 0.6);
  s.box(-17, -15, 34, 1.4, 0, 12, c.navy);
  for (const [i, x] of [-16, -7.5, 1, 9.5].entries()) {
    s.box(x, -13.6, 7, 3.6, 1, 11, i % 2 ? c.blue : c.steel);
    for (const k of range(4)) s.ball([x + 1.2 + k * 1.5, -9.9, 8.6], 0.45, k === 1 ? '#ffffff' : c.navy);
    s.panel([[x + 0.8, -9.99, 2], [x + 6.2, -9.99, 2], [x + 6.2, -9.99, 6], [x + 0.8, -9.99, 6]], '#0d2f60');
    for (const k of range(4)) s.ball([x + 1.6 + k * 1.3, -9.9, 4], 0.38, c.pale);
  }

  const unit = (x, pnp) => {
    s.shadow(lift(rect(x + 0.6, 1.6, 12, 6), 0), 0.6);
    s.box(x, 1, 11, 5, 0, 12, c.blue);
    // Signal wire from the top of the sensor to the controller, with the direction of the current
    const top = [x + 7, 3, 12];
    s.tube([top, [x + 7, 3, 15], [x + 7, -9.6, 15], [x + 7, -9.8, 6]], 0.65, c.pale);
    const a = [x + 7, pnp ? 0 : -6, 15.1], b = [x + 7, pnp ? -5 : -1, 15.1];
    s.arrow(a, b, { color: c.red, width: 11, head: 2 });

    const y = 6.01;
    const face = (x0, z0, x1, z1, fill, at = y, lines = 0.7) => s.panel([[x0, at, z0], [x1, at, z0], [x1, at, z1], [x0, at, z1]], fill, lines);
    face(x + 0.8, 0.9, x + 10.2, 11.1, '#0a2247');
    const stroke = (pts, width, color = '#ffffff') => s.line(pts.map(([u, z]) => [u, y + 0.02, z]), { width, color, opacity: 1 });
    // Positive rail above, zero rail below
    stroke([[x + 1.8, 9.3], [x + 8.2, 9.3]], 5, c.pale);
    stroke([[x + 1.8, 2.7], [x + 8.2, 2.7]], 5, c.steel);
    stroke([[x + 8.9, 9.3], [x + 9.8, 9.3]], 4); stroke([[x + 9.35, 8.85], [x + 9.35, 9.75]], 4);
    stroke([[x + 8.9, 2.7], [x + 9.8, 2.7]], 4);
    // Output terminal in the middle and the transistor drawn as a closed switch
    stroke([[x + 6.6, 6], [x + 9, 6]], 4);
    const end = pnp ? 9.3 : 2.7;
    stroke([[x + 6.6, 6], [x + 3.4, end]], 10, c.red);
    for (const [u, z] of [[x + 6.6, 6], [x + 3.4, end], [x + 3.4, pnp ? 2.7 : 9.3], [x + 9, 6]]) s.ball([u, y + 0.1, z], 0.45, '#ffffff');

    // Sensing head and the metal target in front of it
    s.solid(circle(3.5, 6, 2.6), x + 11, x + 14, c.steel, X);
    for (const k of range(4)) s.line(circle(3.5, 6, 2.62).map(([u, v]) => [x + 11.5 + k * 0.65, u, v]).slice(0, 37), { opacity: 0.7 });
    s.solid(circle(3.5, 6, 1.8), x + 14, x + 14.8, c.deep, X);
  };
  const target = (x) => {
    s.shadow(lift(rect(x + 17.3, 1.3, 1.6, 5.4), 0), 0.55);
    s.box(x + 16.8, 0.8, 1.4, 5.4, 0, 10, c.steel);
  };
  unit(-22, true); target(-22);
  unit(5, false); target(5);
  return s.render({ margin: 80 });
}
