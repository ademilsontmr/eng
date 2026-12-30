import { Scene, circle, curve, lift, palette as c, range, rect } from '../iso.mjs';

// An electric car opened up while it slows: the rear wheels turn the motor, and the current
// (red) goes through the electronics to the battery in the floor. Front brake disc in view.
export default function () {
  const s = new Scene(), P = { plane: 'y' }, R = 2.6, Z = R;
  const REAR = -8, FRONT = 8;
  s.floor(-17, -12, 34, 24);
  for (const y of [-7.6, 7.6]) s.line([[-17, y, 0.02], [17, y, 0.02]], { opacity: 0.35, width: 2.4 });
  s.shadow(lift(rect(-10, -4.6, 21, 10.4), 0.02), 0.55);

  const tire = (x, y, open) => {
    s.solid(circle(x, Z, R), y, y + 1.5, c.navy, { ...P, holes: open ? [circle(x, Z, 1.85)] : [] });
    if (!open) {
      s.solid(circle(x, Z, 1.7), y + 1.5, y + 1.6, c.steel, P);
      for (const i of range(5)) { const a = (i * 2 * Math.PI) / 5 + 0.3; s.line([[x, y + 1.62, Z], [x + 1.45 * Math.cos(a), y + 1.62, Z + 1.45 * Math.sin(a)]], { color: c.navy, width: 5, opacity: 1 }); }
      s.solid(circle(x, Z, 0.45, 32), y + 1.6, y + 1.75, c.pale, P);
    }
  };
  // Far wheels, then the rails of the frame and the axles
  tire(REAR, -6, false); tire(FRONT, -6, false);
  for (const x of [REAR, FRONT]) s.tube([[x, -5, Z], [x, 4.6, Z]], 0.45, c.steel);
  s.box(-9, -4.4, 19, 0.5, 1.6, 2.2, c.deep);

  // Motor on the rear axle, with the windings showing as rings
  s.solid(circle(REAR, Z, 1.7), -2.2, 2.2, c.blue, P);
  for (const y of [-1.4, -0.6, 0.2, 1, 1.8]) s.line(range(25).map((i) => { const a = -0.6 + (i / 24) * 3.6; return [REAR + 1.72 * Math.cos(a), y, Z + 1.72 * Math.sin(a)]; }), { width: 2.2, opacity: 0.75 });
  s.solid(circle(REAR, Z, 1.15, 48), 2.2, 2.45, c.pale, P);
  s.solid(circle(REAR, Z, 0.4, 24), 2.45, 2.8, c.steel, P);
  // Power electronics between the motor and the battery
  s.box(-5.9, -1.8, 1.9, 3.6, 1.5, 3.2, c.pale);
  for (const i of range(5)) s.box(-5.7, -1.4 + i * 0.65, 1.5, 0.25, 3.2, 3.5, c.steel, { lines: 0.5 });
  // Battery pack in the floor, its modules uncovered
  s.box(-3.3, -3.8, 8.8, 7.6, 1.3, 2.1, c.steel);
  for (const i of range(4)) for (const j of range(3)) {
    s.box(-3 + i * 2.15, -3.45 + j * 2.4, 1.85, 2.1, 2.1, 2.9, c.blue);
    for (const k of range(3)) s.line([[-2.55 + i * 2.15 + k * 0.48, -3.2 + j * 2.4, 2.91], [-2.55 + i * 2.15 + k * 0.48, -1.6 + j * 2.4, 2.91]], { opacity: 0.55, width: 1.4 });
  }
  s.box(-9, 3.9, 19, 0.5, 1.6, 2.2, c.deep);

  // Outline of the body above, so it reads as a car
  for (const y of [-4.6, 4.6]) s.line([[-11.6, y, 3], [-11.4, y, 5.2], [-7.6, y, 6], [-4.6, y, 8.4], [2, y, 8.6], [5.8, y, 6], [10.6, y, 4.9], [11.6, y, 3]], { width: 2, opacity: y > 0 ? 0.5 : 0.3, dash: '10 8' });
  for (const [x, z] of [[-4.6, 8.4], [2, 8.6], [-11.4, 5.2], [10.6, 4.9]]) s.line([[x, -4.6, z], [x, 4.6, z]], { width: 1.6, opacity: 0.3, dash: '10 8' });

  // Near wheels. The front one is taken off to show the friction brake: disc and caliper
  tire(REAR, 4.6, false);
  s.solid(circle(FRONT, Z, 2.35), 4.9, 5.35, c.pale, { ...P, holes: [] });
  s.line(circle(FRONT, Z, 1.5).map(([u, v]) => [u, 5.36, v]), { color: c.deep, width: 2, opacity: 0.7, close: true });
  for (const i of range(12)) { const a = (i * Math.PI) / 6; s.flat(circle(FRONT + 1.9 * Math.cos(a), Z + 1.9 * Math.sin(a), 0.16, 12).map(([u, v]) => [u, 5.37, v]), c.navy); }
  s.solid(circle(FRONT, Z, 0.85, 32), 5.35, 5.9, c.steel, P);
  s.solid(circle(FRONT, Z, 0.3, 24), 5.9, 6.3, c.deep, P);
  const arc = (r, a0, a1) => range(17).map((i) => { const a = a0 + ((a1 - a0) * i) / 16; return [FRONT + r * Math.cos(a), Z + r * Math.sin(a)]; });
  s.solid([...arc(2.75, -0.45, 0.95), ...arc(1.55, 0.95, -0.45)], 4.6, 6.1, c.blue, P);

  // The way back, from the braking rear wheel through motor and electronics into the battery
  const way = [[REAR, 6.3, 5.6], [REAR, 3, 7.4], [REAR, 0, 6.6], [REAR, 0, 4.7]];
  const on = [[REAR, 0, 4.7], [-6.6, 0, 7], [-5, 0, 6.2], [-5, 0, 3.9]];
  const last = [[-5, 0, 3.9], [-3.6, 0, 7.6], [0, 0, 7], [1.4, 0, 3.4]];
  for (const [p0, p1, p2, p3] of [way, on, last]) {
    const path = curve(p0, p1, p2, p3);
    s.line(path.slice(0, -2), { color: c.red, width: 9, opacity: 1 });
    s.arrow(path.at(-4), path.at(-1), { width: 9, head: 1.25 });
  }
  return s.render({ margin: 80 });
}
