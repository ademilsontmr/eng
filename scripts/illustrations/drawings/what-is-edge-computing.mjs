import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';
import { seenAt, slab } from '../parts.mjs';

// A camera checks bottles on a conveyor. The computer right beside it answers over a short red
// cable, while the cloud is at the far end of a long dashed line.
export default function () {
  const s = new Scene();
  s.floor(-22, -16, 44, 34);

  // The long way: from the edge computer to the distant data center under its cloud
  const far = seenAt(21, -9);
  const [fx, fy] = far;
  s.line([[4, -3, 0.05], [4, fy + 1.5, 0.05], [fx - 2.2, fy + 1.5, 0.05]], { color: '#9cc0f5', width: 3, dash: '7 9', opacity: 0.9 });
  slab(s, fx - 2.4, fy - 1.6, 4.8, 3.2, 2.2, c.steel);
  for (const i of range(6)) s.panel([[fx - 2 + i * 0.72, fy + 1.61, 0.4], [fx - 1.55 + i * 0.72, fy + 1.61, 0.4], [fx - 1.55 + i * 0.72, fy + 1.61, 1.8], [fx - 2 + i * 0.72, fy + 1.61, 1.8]], '#0d2f60');
  s.line([[fx, fy, 2.3], [fx, fy, 4]], { color: '#9cc0f5', width: 2, dash: '4 7' });
  for (const [dx, h, r] of [[-1.7, 5.4, 1.25], [1.8, 5.4, 1.2], [-0.5, 6.3, 1.7], [0.9, 6, 1.45], [0.1, 5.2, 1.35]]) s.ball([fx + dx * 0.707, fy - dx * 0.707, h], r, c.pale, 0.5);

  // Edge computer beside the machine
  slab(s, 1.4, -6, 5.2, 3.6, 6, c.blue);
  for (const z of [1, 2.6, 4.2]) {
    s.panel([[1.8, -2.39, z], [6.2, -2.39, z], [6.2, -2.39, z + 1.2], [1.8, -2.39, z + 1.2]], '#0d2f60');
    for (const i of range(3)) s.ball([2.4 + i * 0.6, -2.3, z + 0.6], 0.15, i ? c.pale : c.red, 0.4);
    s.line([[4.4, -2.38, z + 0.6], [5.8, -2.38, z + 0.6]], { opacity: 0.6, width: 2 });
  }
  s.box(2, -5.4, 4, 2.4, 6, 6.35, c.red);

  // Camera on its post, behind the belt
  s.box(-5.4, -3.6, 0.7, 0.7, 0, 10, c.steel);
  s.box(-5.3, -3.2, 0.5, 3.4, 9.4, 9.9, c.steel);
  s.tube([[-5.05, -3.6, 9], [-2, -4.4, 8], [1.4, -4.2, 5]], 0.34, c.red);

  // Pusher behind the belt, ready for the cracked bottle
  s.box(-2.9, -4.2, 1.4, 1, 0, 3, c.steel);
  s.box(-2.9, -4.4, 1.4, 2.4, 3, 4.2, c.blue);
  s.box(-2.45, -2, 0.5, 0.8, 3.35, 3.85, c.pale);
  s.box(-3.2, -1.2, 2, 0.35, 2.8, 4.6, c.pale);
  // Conveyor
  for (const x of [-14, -7, 1]) for (const y of [-0.6, 2.8]) s.box(x, y, 0.6, 0.6, 0, 1.8, c.steel);
  s.box(-15, -1, 18, 4.6, 1.8, 2.6, c.deep);
  for (const x of range(15)) s.line([[-14.4 + x * 1.2, -0.9, 2.61], [-14.4 + x * 1.2, 3.5, 2.61]], { opacity: 0.25 });
  // What the camera sees
  for (const [x, y] of [[-6.5, -0.2], [-3.5, -0.2], [-3.5, 2.8], [-6.5, 2.8]]) s.line([[-5.05, 0, 8.8], [x, y, 2.65]], { color: '#cfe0fb', width: 1.4, opacity: 0.55, dash: '4 6' });
  s.line(lift(rect(-6.5, -0.2, 3, 3), 2.66), { close: true, color: c.pale, width: 2.4 });
  const bottle = (x, color, broken) => {
    const y = 1.3;
    s.shadow(lift(circle(x + 0.3, y + 0.3, 0.9), 2.62), 0.5);
    s.cone(x, y, 0.8, 2.6, 0.8, 4.6, color);
    s.cone(x, y, 0.8, 4.6, 0.3, 5.4, color);
    s.cone(x, y, 0.3, 5.4, 0.3, 6, color);
    s.cone(x, y, 0.36, 6, 0.36, 6.35, c.steel);
    if (broken) s.line([[x - 0.1, y + 0.82, 4.5], [x + 0.3, y + 0.82, 3.9], [x - 0.15, y + 0.82, 3.5], [x + 0.2, y + 0.82, 2.8]], { color: '#ffffff', width: 3, opacity: 1 });
  };
  bottle(-12, c.pale);
  bottle(-8.5, c.pale);
  bottle(-5, c.red, true);
  bottle(1.2, c.pale);
  // Camera head, over the bottles
  s.box(-6.1, -0.8, 2.1, 1.8, 8.8, 10.2, c.pale);
  s.cone(-5.05, 0.1, 0.55, 8.2, 0.7, 8.8, c.navy);
  return s.render({ margin: 60 });
}
