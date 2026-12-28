import { Scene, circle, lift, onY, palette as c, range, rect } from '../iso.mjs';

// An injection molding machine cut lengthwise: pellets fall from a hopper, a turning screw carries and melts them,
// and red melt goes through the nozzle into the hollow between the two halves of the closed mold.
export default function () {
  const s = new Scene(), X = { plane: 'x' }, H = 5.2; // height of the screw axis
  s.floor(-22, -12, 46, 24);
  s.shadow(lift(rect(-15.5, -3, 33, 7), 0), 0.6);
  s.box(-16, -3.6, 33, 6.4, 0, 1.6, c.deep);
  // Barrel: back wall and bottom, the front half taken away
  s.box(-12, -3, 14.5, 1, 1.6, H + 2.6, c.steel);
  for (const x of [-7, -4.2, -1.4]) s.box(x, -3.4, 1.7, 1.6, H - 2.4, H + 3, c.navy);
  s.panel(onY(-12, -1.99, H - 2.1, 14.5, 4.2), '#0b2a57', 0.8);
  s.box(-12, -2, 14.5, 2.6, 1.6, H - 2.1, c.steel);
  // Motor that turns the screw
  s.box(-16, -2.8, 3.6, 4.4, 1.6, H + 2.4, c.blue);
  for (const i of range(5)) s.line([[-15.5 + i * 0.65, 1.61, 3], [-15.5 + i * 0.65, 1.61, H + 1.6]], { opacity: 0.6 });
  s.solid(circle(0, H, 0.9), -12.4, -11.6, c.pale, X);
  // Screw, with melt around its front end
  s.solid(circle(0, H, 0.8), -11.6, 0.2, c.pale, X);
  for (const i of range(10)) {
    const x = -11.2 + i * 1.15;
    if (x > -3.4) s.solid(circle(0, H, 1.45), x - 0.85, x, c.red, { ...X, lines: 0.2 });
    s.solid(circle(0, H, 1.85), x, x + 0.3, c.pale, X);
  }
  s.cone(0.3, 0, 0.1, H, 0.1, H, c.pale);
  s.solid(circle(0, H, 1.6), 0.3, 2.3, c.red, X);
  // Pellets under the hopper
  for (const [dx, dy, dz] of [[0, 1.2, 1], [0.6, 1.4, 0.1], [1.3, 1.2, 1.1], [2.1, 1.4, -0.3], [0.3, 1.5, -0.9], [1.5, 1.5, -1.2], [2.7, 1.2, 0.8], [3.2, 1.5, -0.9]]) s.ball([-11 + dx, dy, H + dz], 0.34, c.blue);
  // Hopper
  s.box(-10.6, -1.4, 1.8, 1.8, H + 1.8, H + 3, c.steel);
  s.cone(-9.7, -0.5, 1, H + 3, 3, H + 6.4, c.blue);
  for (const [dx, dy] of [[-1.4, -0.6], [0, -1.2], [1.4, -0.4], [-0.7, 0.6], [0.8, 0.8], [0.1, -0.1], [-1.7, 0.6], [1.9, 0.6], [0, 1.6]]) s.ball([-9.7 + dx, -0.5 + dy, H + 6.65], 0.45, c.pale);
  // Nozzle
  s.solid(circle(0, H, 1.1), 2.3, 3.4, c.steel, X);
  s.solid(circle(0, H, 0.6), 3.4, 4, c.steel, X);
  // Mold, both halves cut to show the hollow
  const half = (x, w, color) => s.box(x, -4, w, 4.6, 1.6, H + 5, color);
  half(4, 3.6, c.blue);
  half(7.6, 3.4, c.pale);
  const face = (pts) => pts.map(([x, z]) => [x, 0.62, z]);
  const tray = [[7.1, H - 3.3], [9.6, H - 3.3], [9.6, H - 2.3], [8.2, H - 2.3], [8.2, H + 2.3], [9.6, H + 2.3], [9.6, H + 3.3], [7.1, H + 3.3]];
  s.panel(face(tray), c.red, 1);
  s.panel(face([[4, H - 0.22], [7.15, H - 0.45], [7.15, H + 0.45], [4, H + 0.22]]), c.red, 0);
  s.line(face([[7.6, 1.6], [7.6, H - 3.3]]), { width: 3 });
  s.line(face([[7.6, H + 3.3], [7.6, H + 5]]), { width: 3 });
  // Clamping unit: plate, ram and end block that hold the mold shut
  s.box(11, -4.2, 1.4, 5, 1.6, H + 5.4, c.steel);
  s.solid(circle(-1.7, H, 1.3), 12.4, 15, c.pale, X);
  s.box(15, -4.2, 2, 5, 1.6, H + 3, c.blue);
  s.arrow([18.5, 1, H + 6], [12.6, 1, H + 6], { color: c.pale, width: 8, head: 1.3 });
  return s.render({ margin: 85, shift: [30, 0] });
}
