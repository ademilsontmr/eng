import { Scene, circle, lift, onX, onY, palette as c, range, rect } from '../iso.mjs';
import { slab } from '../parts.mjs';

// A computer room: server racks, a cooling unit cut open to show its coil, refrigerant pipes to an
// outdoor condenser and, in red, the cylinder of refrigerant that charges the circuit.
export default function () {
  const s = new Scene();
  s.floor(-26, -24, 50, 46);
  const pipe = (points, color) => s.tube(points, 0.45, color);
  const flow = (a, b) => s.arrow(a, b, { color: '#ffffff', width: 3.5, head: 0.8 });

  // Raised floor of the computer room and its back walls
  s.box(-3, -15, 20, 15, 0, 0.5, c.deep);
  s.box(-3, -15, 0.4, 15, 0.5, 9, c.steel);
  s.box(-2.6, -15, 19.6, 0.4, 0.5, 9, c.steel);
  for (const x of range(9)) s.line([[-2.6 + x * 2.2, -14.6, 0.51], [-2.6 + x * 2.2, 0, 0.51]], { opacity: 0.25 });

  // Cooling unit of the room, its front cut open: coil in front, fans on top
  const unit = (x, y) => {
    s.shadow(lift(rect(x + 0.4, y + 0.4, 5.4, 4), 0.5), 0.55);
    s.box(x, y, 5.4, 4, 0.5, 9.4, c.blue);
    s.panel(onY(x + 0.5, y + 4.01, 1.2, 4.4, 7.6), '#0a2a55', 0.95);
    for (const i of range(15)) s.line([[x + 0.75 + i * 0.28, y + 4.02, 1.5], [x + 0.75 + i * 0.28, y + 4.02, 8.5]], { opacity: 0.5, width: 1.1 });
    const coil = range(5).flatMap((i) => { const z = 2.1 + i * 1.35, e = [[x + 0.9, y + 4.2, z], [x + 4.5, y + 4.2, z]]; return i % 2 ? e.reverse() : e; });
    s.tube(coil, 0.34, c.pale);
    for (const dx of [1.5, 3.9]) {
      s.cone(x + dx, y + 2, 1.05, 9.4, 1.05, 9.9, c.steel);
      for (const a of [0, 1.05, 2.1]) s.line([[x + dx - 0.9 * Math.cos(a), y + 2 - 0.9 * Math.sin(a), 9.92], [x + dx + 0.9 * Math.cos(a), y + 2 + 0.9 * Math.sin(a), 9.92]], { width: 2 });
    }
  };
  unit(-1.6, -13.5);

  // Server racks
  for (const x of [6, 9.4, 12.8]) {
    s.shadow(lift(rect(x + 0.4, -12.6, 3, 5), 0.5), 0.55);
    s.box(x, -13, 3, 5, 0.5, 8.4, c.navy);
    s.panel(onY(x + 0.3, -7.99, 0.9, 2.4, 7.1), '#0a2247', 0.9);
    for (const i of range(8)) {
      s.line([[x + 0.5, -7.98, 1.5 + i * 0.85], [x + 1.9, -7.98, 1.5 + i * 0.85]], { width: 2.2, opacity: 0.8, color: '#9cc0f5' });
      s.ball([x + 2.3, -7.95, 1.5 + i * 0.85], 0.12, c.pale, 0.3);
    }
  }

  // Outdoor condenser with two fans on top
  s.shadow(lift(rect(-18.5, -8.5, 8, 14), 0), 0.6);
  for (const y of [-8, 4.4]) s.box(-18.5, y, 7.4, 0.8, 0, 1, c.navy);
  s.box(-19, -9, 8, 14, 1, 5.6, c.steel);
  s.panel(onX(-10.99, -8.4, 1.6, 12.8, 3.4), '#0a2a55', 0.95);
  for (const i of range(40)) s.line([[-10.98, -8.1 + i * 0.31, 1.8], [-10.98, -8.1 + i * 0.31, 4.8]], { opacity: 0.45, width: 1.1 });
  for (const y of [-5.5, 1.5]) {
    s.cone(-15, y, 3.1, 5.6, 3.1, 6.5, c.blue);
    s.flat(lift(circle(-15, y, 2.7), 6.52), '#0a2a55');
    for (const i of range(5)) {
      const a = (i * 2 * Math.PI) / 5, p = (r, t) => [-15 + r * Math.cos(a + t), y + r * Math.sin(a + t), 6.54];
      s.panel([p(0.4, 0), p(1.6, -0.2), p(2.5, 0.1), p(2.45, 0.75), p(1.3, 0.75)], c.steel, 0.8);
    }
    s.cone(-15, y, 0.55, 6.5, 0.55, 7, c.pale);
  }

  // Refrigerant circuit between the room unit and the condenser
  pipe([[0.2, -9.3, 1.4], [0.2, -3, 1.4], [-11, -3, 1.4]], c.pale);
  flow([-7.6, -3, 2.1], [-5, -3, 2.1]);
  pipe([[-11, 1.5, 1.4], [2.6, 1.5, 1.4], [2.6, -9.3, 1.4]], c.blue);
  flow([2.6, -1.6, 2.1], [2.6, -4.6, 2.1]);

  // Charging station: the red cylinder, its valve, a gauge and a hose into the circuit
  s.shadow(lift(circle(-2.3, 9.3, 2.7), 0), 0.65);
  s.cone(-2.5, 9, 2.4, 0, 2.4, 6.8, c.red);
  s.cone(-2.5, 9, 2.4, 6.8, 1.1, 8.3, c.red);
  s.cone(-2.5, 9, 0.5, 8.3, 0.5, 9.2, c.pale);
  s.box(-3.4, 8.7, 1.8, 0.6, 9.2, 9.7, c.steel);
  for (const z of [1.2, 5.6]) s.line(circle(-2.5, 9, 2.42).slice(62).concat(circle(-2.5, 9, 2.42).slice(0, 29)).map(([x, y]) => [x, y, z]), { width: 2.5 });
  s.tube([[-1.6, 9, 9.4], [1.5, 8.4, 9], [3.4, 6, 5], [1.5, 3, 1.6], [0, 1.5, 1.6]], 0.3, c.red);
  s.cone(0, 1.5, 0.75, 1.4, 0.75, 2.4, c.pale);
  // Gauge on a post
  s.box(9.2, 5.6, 0.5, 0.5, 0, 3.2, c.steel);
  const dial = (r) => circle(9.45, 4.9, r).map(([x, z]) => [x, 6.15, z]);
  s.solid(circle(9.45, 4.9, 1.9), 5.6, 6.1, c.steel, { plane: 'y' });
  s.panel(dial(1.55), '#ffffff', 0.9);
  for (const i of range(7)) { const a = Math.PI * (1.15 - i * 0.217); s.line([[9.45 + 1.15 * Math.cos(a), 6.16, 4.9 + 1.15 * Math.sin(a)], [9.45 + 1.45 * Math.cos(a), 6.16, 4.9 + 1.45 * Math.sin(a)]], { color: '#0a2a55', width: 2 }); }
  s.line([[9.45, 6.17, 4.9], [8.75, 6.17, 5.65]], { color: c.red, width: 4 });
  return s.render({ margin: 110, shift: [50, 35] });
}
