import { Scene, circle, lift, onY, palette as c, range, rect } from '../iso.mjs';

// A machine makes parts onto a conveyor, with one bad part dropped in a bin. In front lies the planned time
// of the shift as one long bar: a tall red block of good production, then four smaller blocks of lost time.
export default function () {
  const s = new Scene();
  s.floor(-30, -20, 70, 44);
  // Machine
  s.shadow(lift(rect(-13, -10, 12, 9), 0), 0.6);
  s.box(-14, -11, 12, 8, 0, 3, c.deep);
  s.box(-14, -11, 3, 8, 3, 12, c.blue);
  s.box(-5, -11, 3, 8, 3, 12, c.blue);
  s.box(-14, -11, 12, 8, 12, 15, c.blue);
  // Press: lower die with a part on it, and the ram with the upper die
  s.box(-10.5, -9.5, 5, 5, 3, 4.6, c.steel);
  s.box(-9.2, -8.2, 2.4, 2.4, 4.6, 6, c.pale);
  s.box(-10.5, -9.5, 5, 5, 7.6, 9, c.steel);
  s.solid(circle(-8, -7, 1.1), 9, 12, c.pale);
  s.panel(onY(-13.4, -2.99, 6, 1.8, 3.6), '#0b2a57', 0.8);
  // Conveyor with good parts
  s.shadow(lift(rect(-1.5, -8.5, 21, 4.5), 0), 0.5);
  for (const x of [1, 9, 17]) s.box(x, -8.4, 0.8, 3.6, 0, 2.4, c.navy);
  s.box(-2, -8.8, 21, 4.4, 2.4, 3.4, c.steel);
  for (const i of range(14)) s.line([[-1.3 + i * 1.5, -8.6, 3.42], [-1.3 + i * 1.5, -4.6, 3.42]], { opacity: 0.45 });
  for (const x of [0, 5, 10, 15]) s.box(x, -7.9, 2.4, 2.4, 3.4, 5.8, c.pale);
  // Bin with the rejected part
  s.box(21, -9, 5, 5, 0, 2.8, c.deep);
  s.solid([[22, -8], [24.6, -7.4], [24, -5], [22.6, -6]], 2.8, 4.6, c.steel);
  // Clock that times the shift
  const Y = { plane: 'y' }, face = (pts) => pts.map(([u, v]) => [u, 1.02, v]);
  s.shadow(lift(rect(-23.5, 0, 7, 2.5), 0), 0.55);
  s.box(-22.5, -0.6, 4, 2, 0, 1.2, c.deep);
  s.solid(circle(-20.5, 5.6, 4.6), -0.2, 1, c.blue, Y);
  s.flat(face(circle(-20.5, 5.6, 3.8)), c.pale);
  for (const i of range(12)) { const a = (i * Math.PI) / 6; s.line(face([[-20.5 + 3 * Math.cos(a), 5.6 + 3 * Math.sin(a)], [-20.5 + 3.5 * Math.cos(a), 5.6 + 3.5 * Math.sin(a)]]), { color: c.navy, width: 3 }); }
  s.line(face([[-20.5, 8.4], [-20.5, 5.6], [-18.7, 4.6]]), { color: c.navy, width: 5 });
  // Shift time: good production, then lost minutes, to scale (312, 13, 62, 33 and 30 of 450)
  const k = 0.085;
  let x = -18;
  const blocks = [[312, 6, c.red], [13, 2.4, c.pale], [62, 2.4, c.steel], [33, 2.4, c.blue], [30, 2.4, c.deep]];
  for (const [minutes, h, color] of blocks) {
    const w = minutes * k;
    s.shadow(lift(rect(x + 0.4, 6.4, w, 5), 0), 0.55);
    s.box(x, 6, w, 5, 0, h, color);
    x += w + 0.9;
  }
  return s.render({ margin: 80, shift: [20, 10] });
}
