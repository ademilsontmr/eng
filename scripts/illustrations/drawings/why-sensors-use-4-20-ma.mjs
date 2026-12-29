import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';

// A pressure transmitter on a pipe, cut open, and one closed loop of two wires through the
// controller and the power supply. The red arrows show the same current all the way round.
export default function () {
  const s = new Scene();
  s.floor(-22, -18, 42, 34);
  const wire = (pts) => s.tube(pts, 0.6, c.pale);
  const flow = (from, to) => s.arrow(from, to, { color: c.red, width: 9, head: 1.7 });
  const dot = (x, y, z) => s.ball([x, y, z], 0.42, c.steel);

  // Controller at the back right: a rail with three modules
  s.shadow(lift(rect(2.5, -13.5, 13, 6), 0), 0.6);
  s.box(2, -14, 13, 1.2, 0, 12, c.navy);
  [[2.5, c.blue], [6.8, c.steel], [11.1, c.blue]].forEach(([x, color], i) => {
    s.box(x, -12.8, 3.8, 3.8, 1, 11, color);
    for (const k of range(3)) s.panel([[x + 0.6 + k, -8.99, 9], [x + 1.2 + k, -8.99, 9], [x + 1.2 + k, -8.99, 9.8], [x + 0.6 + k, -8.99, 9.8]], k === 0 ? '#ffffff' : '#0d2f60');
    s.panel([[x + 0.5, -8.99, 1.8], [x + 3.3, -8.99, 1.8], [x + 3.3, -8.99, 4.6], [x + 0.5, -8.99, 4.6]], '#0d2f60');
    for (const k of range(3)) s.ball([x + 0.95 + k * 0.95, -8.9, 3.2], 0.3, c.pale);
    if (i === 1) s.line([[x + 0.5, -8.98, 6.2], [x + 1.2, -8.98, 7.4], [x + 1.9, -8.98, 6.2], [x + 2.6, -8.98, 7.4], [x + 3.3, -8.98, 6.2]], { width: 3, color: '#0d2f60', opacity: 1 });
  });

  // Pipe running under the transmitter
  const P = { plane: 'y' };
  s.shadow(lift(rect(-14, -11, 6, 24), 0), 0.55);
  for (const y of [-9, 9]) s.box(-13, y, 4, 1.4, 0, 2.2, c.navy);
  s.solid(circle(-11, 4, 2.3), -12, 11, c.steel, P);
  s.solid(circle(-11, 4, 2.9), -12, -11, c.blue, P);
  s.solid(circle(-11, 4, 2.9), 11, 12.2, c.blue, { ...P, holes: [circle(-11, 4, 1.7, 48)] });

  // Wire from the transmitter to the controller
  wire([[-7, -0.5, 14], [-3.5, -0.5, 14], [-3.5, -0.5, 0.5], [-3.5, -6, 0.5], [8.7, -6, 0.5], [8.7, -8.8, 2.2]]);
  flow([-3.5, -0.8, 0.6], [-3.5, -4.6, 0.6]);
  flow([0, -6, 0.6], [4, -6, 0.6]);

  // Transmitter: neck on the pipe and a housing cut open towards the viewer
  s.cone(-11, 1, 1.5, 6, 1.5, 9, c.steel);
  s.box(-15.5, -2.5, 8.5, 6, 8.6, 18.4, c.blue);
  const face = (x0, z0, x1, z1, fill, y = 3.51, lines = 0.7) => s.panel([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], fill, lines);
  face(-14.8, 9.3, -7.7, 17.7, '#0a2247');
  // Pressure pushes up on a thin membrane
  face(-14.8, 9.3, -7.7, 11.1, c.deep, 3.52, 0);
  s.line(range(17).map((i) => [-14.8 + (i * 7.1) / 16, 3.53, 11.1 + 1.1 * Math.sin((i / 16) * Math.PI)]), { width: 7, color: '#ffffff', opacity: 1 });
  for (const x of [-13.2, -11.25, -9.3]) s.arrow([x, 3.54, 9.4], [x, 3.54, 10.8], { color: '#9fd0ff', width: 5, head: 0.8 });
  // Electronics that set the current
  face(-14.2, 13.8, -8.3, 16.8, c.steel, 3.53);
  face(-13.5, 14.4, -11.3, 16.2, c.navy, 3.54);
  face(-10.4, 14.7, -9, 15.9, c.navy, 3.54);
  for (const k of range(5)) s.line([[-13.2 + k * 0.4, 3.55, 14.4], [-13.2 + k * 0.4, 3.55, 14]], { width: 3, opacity: 1 });
  s.line([[-11.25, 3.55, 12.3], [-11.25, 3.55, 13.8]], { width: 2.5, opacity: 1 });
  s.box(-15, -2, 7.5, 5, 18.4, 19.4, c.deep);
  dot(-6.9, -0.5, 14);
  dot(-6.9, 2, 11.5);

  // Power supply at the front
  s.shadow(lift(rect(2.5, 4.5, 7, 6), 0), 0.6);
  wire([[9.5, -8.8, 6], [9.5, -8.6, 0.5], [13, -8.6, 0.5], [13, 7, 0.5], [9, 7, 2.5]]);
  flow([13, -3, 0.6], [13, 2, 0.6]);
  s.box(2, 4, 7, 6, 0, 5.4, c.deep);
  s.panel([[5.9, 4.8], [4.3, 2.4], [5.3, 2.4], [4.7, 0.6], [6.7, 3.1], [5.6, 3.1], [6.6, 4.8]].map(([x, z]) => [x, 10.01, z]), '#ffffff');

  // Wire from the supply back to the transmitter
  wire([[2, 7, 2.5], [-0.5, 7, 0.5], [-4.5, 7, 0.5], [-4.5, 2, 0.5], [-4.5, 2, 11.5], [-7, 2, 11.5]]);
  flow([1, 7, 0.7], [-3, 7, 0.7]);
  return s.render({ margin: 90 });
}
