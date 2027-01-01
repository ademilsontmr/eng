import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';

// A stop button cut open: its metal bridge rests on both fixed contacts (normally closed).
// Two wires run to a controller, one of them snapped, so the input lamp on the controller is dark.
export default function () {
  const s = new Scene();
  s.floor(-22, -20, 52, 38);
  const Y = { plane: 'y' };

  // Controller at the back right, every input lamp dark
  s.shadow(lift(rect(11, -13, 12, 5), 0), 0.6);
  s.box(10.5, -13.5, 12, 5, 0, 12, c.blue);
  const face = (x, z, w, h, fill) => s.panel([[x, -8.49, z], [x + w, -8.49, z], [x + w, -8.49, z + h], [x, -8.49, z + h]], fill);
  face(11.5, 5, 10, 6, '#0d2f60');
  for (const i of range(4)) s.ball([12.8 + i * 2.5, -8.3, 8.6], 0.7, '#0a2247');
  for (const i of range(4)) face(12.2 + i * 2.5, 5.8, 1.2, 1.2, c.steel);
  face(11.5, 1, 10, 2.6, c.steel);
  for (const i of range(6)) s.ball([12.4 + i * 1.65, -8.4, 2.3], 0.45, c.navy);

  // Button housing: back wall, left wall and base, front and right side cut away
  s.shadow(lift(rect(-8.5, -3.5, 17, 8), 0), 0.65);
  s.box(-8, -4, 16, 8, 0, 1.2, c.steel);
  s.box(-8, -4, 16, 0.9, 1.2, 13, c.deep);
  s.box(-8, -3.1, 0.9, 7.1, 1.2, 13, c.blue);

  // Fixed contacts on insulating posts
  for (const x of [-4.6, 4.6]) {
    s.box(x - 1.3, -1.6, 2.6, 3.2, 1.2, 4.2, c.navy);
    s.box(x - 1.5, -1.3, 3, 2.6, 4.2, 5, c.steel);
    s.solid(circle(x, 0, 0.9), 5, 5.5, c.pale);
    s.ball([x, 1.75, 2.6], 0.55, c.pale);
  }
  // Moving bridge resting on both contacts, with its pads
  for (const x of [-4.6, 4.6]) s.solid(circle(x, 0, 0.9), 5.5, 6, c.pale);
  s.box(-6, -0.9, 12, 1.8, 6, 7, c.steel);
  // Rigid plunger and the return spring around it
  s.solid(circle(0, 0, 1.15), 7, 14.5, c.pale);
  const coil = range(181).map((i) => { const t = i / 180, a = t * 10 * Math.PI; return [2.1 * Math.cos(a), 2.1 * Math.sin(a), 7.2 + t * 5.6]; });
  s.line(coil, { width: 5, color: c.steel, opacity: 1 });

  // Top plate, guide collar and red mushroom head
  s.box(-8, -4, 16, 3.2, 13, 14, c.blue);
  s.box(-8, -0.8, 5, 4.8, 13, 14, c.blue);
  s.box(3, -0.8, 5, 4.8, 13, 14, c.blue);
  s.solid(circle(0, 0, 2.4), 14, 15.4, c.steel);
  s.solid(circle(0, 0, 1.15), 15.4, 16.4, c.pale);
  s.cone(0, 0, 3.4, 16.4, 5, 18, c.red);
  s.cone(0, 0, 5, 18, 3.2, 20, c.red);

  // Wire from the right contact, whole
  s.tube([[4.6, 1.8, 2.6], [4.6, 5.5, 0.7], [14, 5.5, 0.7], [14, -6, 0.7], [14, -8.4, 2.3]], 0.6, c.pale);
  // Wire from the left contact, snapped in front
  s.tube([[-4.6, 1.8, 2.6], [-4.6, 10, 0.7], [3.5, 10, 0.7], [4.6, 10, 2]], 0.6, c.pale);
  s.tube([[8.4, 10, 0.9], [9.5, 10, 0.7], [19, 10, 0.7], [19, -6, 0.7], [19, -8.4, 2.3]], 0.6, c.pale);
  // Bare strands and the red mark at the break
  for (const [dy, dz] of [[-0.5, 0.5], [0, 0.9], [0.5, 0.2]]) {
    s.line([[4.6, 10, 2], [5.4, 10 + dy, 2 + dz]], { width: 3, color: c.pale, opacity: 1 });
    s.line([[8.4, 10, 0.9], [7.6, 10 + dy, 0.9 + dz]], { width: 3, color: c.pale, opacity: 1 });
  }
  const mid = [6.5, 10, 1.7];
  for (const [dx, dz] of [[0, 2.9], [1.3, 2.3], [-1.3, 2.3], [0.9, -1.4]]) s.line([[mid[0] + dx * 0.4, mid[1] - dx * 0.4, mid[2] + dz * 0.45], [mid[0] + dx, mid[1] - dx, mid[2] + dz]], { width: 7, color: c.red, opacity: 1 });
  return s.render({ margin: 110 });
}
