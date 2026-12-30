import { Scene, circle, lift, onY, palette as c, range, rect } from '../iso.mjs';

// An IFC file carries a room, object by object, from one program to another.
// The room on the left is the original. On the right, one window did not arrive (red).
export default function () {
  const s = new Scene(), K = 10.5, GLASS = '#8fc1ff';
  s.floor(-24, -24, 48, 48);

  // A corner of a room: slab, two walls, a door, a window and a table
  const room = (ox, oy, window) => {
    s.shadow(lift(rect(ox - 4.4, oy - 4.4, 10.2, 10.2), 0), 0.55);
    s.box(ox - 5, oy - 5, 10, 10, 0, 0.7, c.steel);
    // Left wall, along y, with the window opening
    const holeX = window ? [rect(oy - 1.6, 2.8, 4.4, 2.8)] : [];
    s.solid(rect(oy - 5, 0.7, 10, 6.6), ox - 5, ox - 4.4, c.pale, { plane: 'x', holes: holeX });
    if (window) {
      s.solid(rect(oy - 1.6, 2.8, 4.4, 2.8), ox - 4.85, ox - 4.65, GLASS, { plane: 'x' });
      s.line([[ox - 4.39, oy + 0.6, 2.8], [ox - 4.39, oy + 0.6, 5.6]], { width: 3, color: c.deep, opacity: 1 });
      s.line([[ox - 4.39, oy - 1.6, 2.8], [ox - 4.39, oy + 2.8, 2.8], [ox - 4.39, oy + 2.8, 5.6], [ox - 4.39, oy - 1.6, 5.6]], { width: 3.5, color: c.deep, opacity: 1, close: true });
    } else {
      const gap = [[ox - 4.39, oy - 1.6, 2.8], [ox - 4.39, oy + 2.8, 2.8], [ox - 4.39, oy + 2.8, 5.6], [ox - 4.39, oy - 1.6, 5.6]];
      s.flat(gap, c.red, 0.18);
      s.line(gap, { width: 5, color: c.red, opacity: 1, dash: '11 8', close: true });
    }
    // Back wall, along x, with the door
    s.solid(rect(ox - 4.4, 0.7, 9.4, 6.6), oy - 5, oy - 4.4, c.pale, { plane: 'y', holes: [rect(ox - 1.6, 0.7, 3, 4.6)] });
    s.solid(rect(ox - 1.6, 0.7, 3, 4.6), oy - 4.8, oy - 4.55, c.blue, { plane: 'y' });
    s.flat(circle(ox + 0.8, 3, 0.24, 20).map(([u, v]) => [u, oy - 4.53, v]), '#ffffff');
    // A table and a stool on the floor, so that the room reads as a room
    for (const [x, y] of [[0.6, 0.6], [2.9, 0.6], [0.6, 2.4], [2.9, 2.4]]) s.box(ox + x, oy + y, 0.3, 0.3, 0.7, 2.6, c.deep);
    s.box(ox + 0.3, oy + 0.4, 3.2, 2.5, 2.6, 3, c.blue);
  };

  room(-K, K, true);

  // The file: a sheet with a folded corner, holding the objects one by one
  const w = 7.4, x0 = -w / 2, y = 0, P = { plane: 'y' };
  s.shadow(lift(rect(x0 + 0.5, y - 0.2, w, 1.4), 0), 0.6);
  s.solid([[x0, 0.3], [x0 + w, 0.3], [x0 + w, 9.6], [x0 + w - 2, 11.6], [x0, 11.6]], y - 0.6, y, '#dce9ff', P);
  s.panel([[x0 + w - 2, y + 0.02, 11.6], [x0 + w - 2, y + 0.02, 9.6], [x0 + w, y + 0.02, 9.6]], c.steel, 0.9);
  const f = y + 0.03;
  const row = (z, icon) => {
    icon(x0 + 0.8, z);
    for (const [i, len] of [3.2, 2.3].entries()) s.line([[x0 + 3.2, f, z + 1.25 - i * 0.75], [x0 + 3.2 + len, f, z + 1.25 - i * 0.75]], { width: 4.5, color: c.deep, opacity: 0.85 });
  };
  // wall, door, window
  row(7.4, (x, z) => { s.panel(onY(x, f, z, 1.7, 1.7), c.blue, 0); for (const h of [0.57, 1.14]) s.line([[x, f, z + h], [x + 1.7, f, z + h]], { width: 1.8 }); for (const [u, a] of [[0.85, 0], [0.45, 0.57], [1.3, 0.57], [0.85, 1.14]]) s.line([[x + u, f, z + a], [x + u, f, z + a + 0.57]], { width: 1.8 }); });
  row(4.5, (x, z) => { s.panel(onY(x + 0.3, f, z, 1.15, 1.9), c.blue, 0); s.flat(circle(x + 1.15, z + 0.9, 0.13, 16).map(([u, v]) => [u, f + 0.01, v]), '#ffffff'); });
  row(1.6, (x, z) => { s.panel(onY(x, f, z, 1.7, 1.7), c.blue, 0); s.line([[x + 0.85, f, z], [x + 0.85, f, z + 1.7]], { width: 2.5 }); s.line([[x, f, z + 0.85], [x + 1.7, f, z + 0.85]], { width: 2.5 }); });

  room(K, -K, false);

  // From the first program into the file, and out to the second one
  for (const [a, b] of [[-5.9, -3.8], [3.8, 5.9]]) s.arrow([a, -a, 4.6], [b, -b, 4.6], { color: '#ffffff', width: 7, head: 0.9 });

  return s.render({ margin: 70, shift: [0, 30] });
}
