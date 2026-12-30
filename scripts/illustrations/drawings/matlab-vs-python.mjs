import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';
import { seenAt } from '../parts.mjs';

// One problem, two programs: two springs in a row on a bench, pulled by one force, with a laptop
// on each side. One screen shows blocks joined by wires, the other lines of code. Neither wins.
const SCREEN = '#0d2f60';

export default function () {
  const s = new Scene();
  s.floor(-30, -30, 60, 60);
  laptop(s, -10, -1, blocks);
  laptop(s, 3, -14, code);
  springs(s);
  return s.render({ margin: 50 });
}

/** Laptop with its hinge along x, the lid standing at the back and facing the viewer. */
function laptop(s, x, y, screen) {
  const W = 11, D = 7, H = 7.6;
  s.shadow(lift(rect(x + 0.6, y + 0.6, W, D), 0), 0.6);
  s.box(x, y - 0.35, W, 0.35, 0.4, H, c.steel);
  s.box(x, y - 0.35, W, D + 0.35, 0, 0.45, c.steel);
  const at = (u, v) => [x + u, y + 0.01, 0.45 + v]; // u along the screen, v up
  const box = (u, v, w, h, fill, lines = 0.7) => s.panel([at(u, v), at(u + w, v), at(u + w, v + h), at(u, v + h)], fill, lines);
  box(0.5, 0.4, W - 1, H - 1.2, SCREEN);
  screen(s, at, box);
  // Keyboard and touchpad
  for (const j of range(4)) for (const i of range(11)) s.panel(lift(rect(x + 0.6 + i * 0.9, y + 0.6 + j * 0.9, 0.65, 0.65), 0.46), c.deep, 0.55);
  s.panel(lift(rect(x + 3.8, y + 4.6, 3.4, 1.9), 0.46), c.pale, 0.8);
}

/** A block diagram: three blocks in a row and a wire that feeds the result back. */
function blocks(s, at, box) {
  const wire = (pts) => s.line(pts.map(([u, v]) => at(u, v)), { width: 3.5, opacity: 1 });
  wire([[1, 4.4], [1.7, 4.4]]); wire([[3.5, 4.4], [4.6, 4.4]]); wire([[6.4, 4.4], [7.5, 4.4]]); wire([[9.3, 4.4], [10, 4.4]]);
  wire([[9.8, 4.4], [9.8, 1.7], [6.4, 1.7]]); wire([[4.6, 1.7], [2.6, 1.7], [2.6, 3.6]]);
  for (const u of [1.7, 4.6, 7.5]) box(u, 3.6, 1.8, 1.6, c.blue, 1);
  box(4.6, 0.9, 1.8, 1.6, c.steel, 1);
}

/** Lines of code, indented, as bars. */
function code(s, at, box) {
  const rows = [[[0, 1.6, c.steel], [2, 2.6, c.blue]], [], [[0, 1, c.pale], [1.4, 4.6, c.blue]], [[0, 1, c.pale], [1.4, 3.2, c.blue]], [[0, 1, c.pale], [1.4, 5.4, c.steel], [7.2, 1.2, c.pale]], [[1, 3, c.blue], [4.4, 2, c.steel]], [[0, 2.4, c.steel]]];
  rows.forEach((row, i) => { for (const [u, w, fill] of row) box(1.1 + u, 5.6 - i * 0.76, w, 0.34, fill, 0); });
}

/** Wall, two springs in line with a joint between them, and the red pull at the free end.
 *  They lie left to right on the picture, in front of the two laptops. */
function springs(s) {
  const Y = 7.2, Z = 1.6, p = (X, dy = 0) => seenAt(X, Y - Z + dy, Z); // dy moves down the picture
  // Upright wall at the left end
  const [wx, wy] = seenAt(-13.2, Y, 0);
  s.shadow(lift(rect(wx - 0.3, wy - 1.6, 1.8, 3.8), 0), 0.6);
  s.box(wx - 1.1, wy - 1.9, 1.3, 3.8, 0, 3.8, c.steel);
  const spring = (from, to, turns, r, width, color) => {
    const n = turns * 24;
    const pts = [p(from), ...range(n + 1).map((i) => { const t = i / n, a = t * turns * 2 * Math.PI; return p(from + 0.7 + (to - from - 1.4) * t + 0.4 * r * Math.sin(a), -r * Math.sin(a) * 0.3 - r * Math.cos(a) * 0.95 * Math.min(1, 12 * t, 12 * (1 - t))); }), p(to)];
    s.line(pts, { color: '#f2f7ff', width: width + 3, opacity: 1 });
    s.line(pts, { color, width, opacity: 1 });
  };
  const joint = (X) => {
    const [a, b] = seenAt(X, Y, 0);
    s.shadow(lift(circle(a + 0.4, b + 0.4, 0.9), 0), 0.55);
    s.ball([a, b, Z], 0.75, c.pale);
  };
  // The first spring is stiffer (thicker) and stretches half as much as the second
  spring(-12.6, -4.6, 7, 1.15, 9, c.blue);
  joint(-4.2);
  spring(-3.8, 8.2, 7, 1.15, 5, c.steel);
  joint(8.6);
  s.arrow(p(9.6), p(13), { width: 12, head: 1.5 });
}
