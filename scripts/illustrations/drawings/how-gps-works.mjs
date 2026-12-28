import { Scene, circle, lift, palette as c, project, range, rect } from '../iso.mjs';
import { phone, seenAt } from '../parts.mjs';

// Four satellites, each with its clock, send signals to one phone. The place it finds is red.
export default function () {
  const s = new Scene(), P = { plane: 'y' }, target = [0, 0, 2.4];
  s.floor(-14, -14, 28, 28);
  for (const r of [9, 11.4]) s.line(lift(circle(0, 0, r), 0.01), { opacity: 0.25, dash: '8 9', close: true });
  // Phone with a map on its screen
  const z = phone(s, -4, -6.6, 8, 13.2), road = { color: '#7fb0ff', opacity: 0.9 };
  for (const [x, y, w, d] of [[-3.3, -5.7, 2.5, 4.5], [0.7, -5.7, 2.6, 5], [-3.3, 1.2, 2.5, 4.6], [0.7, 2.4, 2.6, 3.4]]) s.flat(lift(rect(x, y, w, d), z), '#17478f');
  s.line(lift([[-0.1, -6], [-0.1, 6]], z), { ...road, width: 9 });
  s.line(lift([[-3.5, 0], [3.5, 0]], z), { ...road, width: 9 });
  s.line(lift([[-3.5, -1.6], [0, -0.2], [3.5, 1.6]], z), { ...road, width: 4 });
  for (const y of [-3.6, 3.7]) s.line(lift([[-3.5, y], [3.5, y]], z), { ...road, width: 3, opacity: 0.6 });
  for (const x of [-2.1, 2]) s.line(lift([[x, -6], [x, 6]], z), { ...road, width: 3, opacity: 0.6 });
  s.box(4, -3.4, 0.14, 2, 0.3, 0.55, c.pale, { lines: 0.5 });
  // Buildings of the map, from the back to the front
  const homes = [[-3.1, -5.4, 0.8, 1.4, 1.5], [-1.8, -5.4, 0.9, 1.5, 0.9], [0.9, -5.4, 0.8, 1.5, 2], [2.3, -5.4, 0.8, 1.5, 1.1], [-3.1, -3.2, 0.8, 1.4, 0.8], [0.9, -3.2, 0.8, 1.7, 1], [2.3, -3.2, 0.8, 2, 1.6], [-3.1, 1.5, 0.8, 1.8, 1.2], [-1.8, 1.5, 0.9, 1.8, 0.7], [-3.1, 4, 0.8, 1.5, 0.8], [-1.8, 4, 0.9, 1.5, 1.3], [0.9, 4, 0.8, 1.4, 0.9], [2.3, 4, 0.8, 1.4, 0.6], [2.3, 2.5, 0.8, 0.9, 0.8]];
  for (const [x, y, w, d, h] of homes.sort((a, b) => a[0] + a[1] - b[0] - b[1])) s.box(x, y, w, d, z, z + h, h > 1.4 ? c.pale : h > 0.85 ? c.steel : c.blue, { lines: 0.6 });
  // Satellites, and the signals between them and the phone
  const all = [[-17, -8], [-6.8, -14.5], [6.8, -14.5], [17, -8]];
  const [tx, ty] = project(target);
  for (const [X, Y] of all) {
    const l = Math.hypot(tx - X, ty - Y), a = Math.atan2(ty - Y, tx - X), at = (d, t = 0) => seenAt(X + d * Math.cos(a + t), Y + d * Math.sin(a + t));
    s.line([at(3), at(l - 1.6)], { color: '#9cc0f5', dash: '5 9', width: 2.4, opacity: 0.8 });
    for (const [i, d] of [6, 7.3, 8.6].entries()) s.line(range(13).map((k) => at(d, (k / 12 - 0.5) * 0.5)), { width: 5 - i, opacity: 0.95 - i * 0.22 });
  }
  for (const [X, Y] of all) {
    const [x, y, h] = seenAt(X, Y, 20);
    const wing = (x0) => { s.solid(rect(x0, h - 0.95, 3.6, 1.9), y - 0.08, y + 0.08, c.blue, P); for (const i of range(3)) s.line([[x0 + 0.9 * (i + 1), y + 0.09, h - 0.95], [x0 + 0.9 * (i + 1), y + 0.09, h + 0.95]], { opacity: 0.6 }); s.line([[x0, y + 0.09, h], [x0 + 3.6, y + 0.09, h]], { opacity: 0.6 }); };
    wing(x - 5.3);
    s.box(x - 1.7, y - 0.15, 0.4, 0.3, h - 0.15, h + 0.15, c.steel);
    // Antennas under the body, then the body in its foil
    for (const [a, b] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) s.cone(x + a, y + b, 0.34, h - 2.1, 0.2, h - 1.4, c.blue);
    s.box(x - 1.3, y - 1.3, 2.6, 2.6, h - 1.4, h + 1.4, c.steel);
    s.line(lift(rect(x - 1, y - 1, 2, 2), h + 1.41), { opacity: 0.5, close: true });
    s.solid(circle(x, y, 0.5, 32), h + 1.4, h + 1.7, c.pale); s.box(x + 0.6, y - 0.95, 0.12, 0.12, h + 1.4, h + 2.3, c.steel);
    for (const e of [-0.7, 0, 0.7]) s.line([[x + 1.31, y - 1.1, h + e], [x + 1.31, y + 1.1, h + e]], { opacity: 0.4, width: 1.2 });
    // The clock on board
    s.solid(circle(x, h, 1.02), y + 1.3, y + 1.45, c.pale, P);
    for (const i of range(12)) { const t = (i * Math.PI) / 6; s.line([0.78, 0.94].map((r) => [x + r * Math.cos(t), y + 1.46, h + r * Math.sin(t)]), { color: c.navy, width: 1.6, opacity: 0.9 }); }
    s.line([[x, y + 1.46, h + 0.66], [x, y + 1.46, h], [x + 0.46, y + 1.46, h + 0.18]], { color: c.navy, width: 3, opacity: 1 });
    s.box(x + 1.3, y - 0.15, 0.4, 0.3, h - 0.15, h + 0.15, c.steel);
    wing(x + 1.7);
  }
  // Pin on the map
  s.shadow(lift(circle(0.4, 0.4, 0.9), z), 0.6);
  s.line(lift(circle(0, 0, 1.5), z), { color: '#ff6b78', width: 3, opacity: 0.9, close: true });
  s.cone(0, 0, 0.06, z, 1.05, z + 2.6, c.red);
  s.ball([0, 0, z + 3], 1.12, c.red);
  s.ball([0.45, 0.45, z + 3.45], 0.4, c.pale, 0.4);
  return s.render({ margin: 60 });
}
