import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';
import { slab } from '../parts.mjs';

// A press opens its front to show a tree of data nodes. One computer reads the tree over a
// two-way link, and the press also publishes through a red broker to three screens.
export default function () {
  const s = new Scene();
  s.floor(-16, -18, 40, 36);
  const dark = '#0d2f60';

  // A screen on a stand, facing the viewer
  const screen = (x, y, kind) => {
    slab(s, x - 1.2, y - 2, 2.4, 4, 0.5, c.steel);
    s.box(x - 0.25, y - 0.4, 0.5, 0.8, 0.5, 2, c.steel);
    s.box(x - 0.3, y - 2.8, 0.6, 5.6, 2, 6, c.blue);
    const X = x + 0.31, face = (a, b, w, h, col) => s.flat([[X, y + a, b], [X, y + a + w, b], [X, y + a + w, b + h], [X, y + a, b + h]], col);
    face(-2.4, 2.4, 4.8, 3.2, dark);
    if (kind === 0) for (const [i, h] of [1, 2.2, 1.5, 2.6].entries()) face(1.3 - i * 1.05, 2.7, 0.6, h, c.pale);
    if (kind === 1) s.line([[X, y + 1.9, 3], [X, y + 0.8, 4.4], [X, y - 0.2, 3.6], [X, y - 1.9, 5.1]], { color: c.pale, width: 3.5 });
    if (kind === 2) for (const i of range(4)) face(-1.9, 2.8 + i * 0.68, 3.8, 0.3, c.pale);
  };

  // Links on the floor
  const wire = (pts) => s.line(pts.map(([x, y]) => [x, y, 0.06]), { color: '#9cc0f5', width: 3.5, opacity: 0.9 });
  wire([[3, -3], [10, -3]]);
  wire([[10, -3], [10, -14], [17, -14]]);
  wire([[10, -3], [21, -3]]);
  wire([[10, -3], [10, 8], [17, 8]]);

  screen(17, -14, 2);

  // The press: a frame with a ram and a part on its table
  slab(s, -9, -8, 11, 7, 2.4, c.steel);
  s.box(-8.4, -7.4, 1.6, 5.6, 2.4, 11, c.blue);
  s.box(-0.2, -7.4, 1.6, 5.6, 2.4, 11, c.blue);
  s.box(-4.6, -5.6, 2.2, 2.2, 7.4, 11, c.pale);
  s.box(-5.8, -6.6, 4.6, 4.2, 6.2, 7.4, c.steel);
  s.box(-5.2, -6, 3.4, 3, 2.4, 3.2, c.pale);
  s.box(-9, -8, 11, 6.8, 11, 13.4, c.blue);

  // Its front opened: the data as a tree of nodes
  s.box(-8.6, 0.2, 10.4, 0.5, 0, 10.4, c.deep);
  const Y = 0.72, at = (x, z) => [x, Y, z];
  const root = [-3.4, 8.8], mids = [[-6.2, 5.6], [-0.6, 5.6]], leaves = [[-7.4, 2.2], [-5, 2.2], [-1.8, 2.2], [0.6, 2.2]];
  for (const m of mids) s.line([at(...root), at(...m)], { width: 3 });
  leaves.forEach((l, i) => s.line([at(...mids[i < 2 ? 0 : 1]), at(...l)], { width: 3 }));
  const node = ([x, z], w, col) => s.solid([[x - w, z - w * 0.7], [x + w, z - w * 0.7], [x + w, z + w * 0.7], [x - w, z + w * 0.7]], Y, Y + 0.45, col, { plane: 'y' });
  node(root, 1.2, c.pale);
  for (const m of mids) node(m, 1, c.steel);
  for (const l of leaves) node(l, 0.85, c.pale);

  // The broker, in red, where the messages meet
  slab(s, 8.2, -5, 3.8, 4, 4.4, c.red);
  for (const z of [1, 2.2, 3.4]) s.panel([[12.01, -4.4, z], [12.01, -1.6, z], [12.01, -1.6, z + 0.55], [12.01, -4.4, z + 0.55]], dark);
  // Messages on their way
  const letter = (x, y) => { s.box(x - 0.8, y - 0.6, 1.6, 1.2, 0.6, 1, c.pale); s.line([[x - 0.8, y - 0.6, 1.01], [x, y + 0.05, 1.01], [x + 0.8, y - 0.6, 1.01]], { color: c.navy, width: 2 }); };
  letter(5.4, -3);
  letter(10, -9.5);
  letter(15.6, -3);
  letter(10, 3.5);

  screen(21, -3, 0);
  screen(17, 8, 1);

  // The computer that browses the tree: asks and gets an answer
  wire([[-3.3, 1], [-3.3, 10]]);
  s.arrow([-4.4, 2.2, 0.3], [-4.4, 6.6, 0.3], { color: c.pale, width: 5 });
  s.arrow([-2.2, 6.8, 0.3], [-2.2, 2.4, 0.3], { color: c.pale, width: 5 });
  slab(s, -6.4, 10.2, 6, 3, 0.5, c.steel);
  s.box(-3.8, 11.6, 0.8, 0.5, 0.5, 2, c.steel);
  s.box(-6.4, 11.4, 6, 0.5, 2, 6, c.blue);
  s.flat([[-6, 11.91, 2.4], [-0.8, 11.91, 2.4], [-0.8, 11.91, 5.6], [-6, 11.91, 5.6]], dark);
  for (const [x, z, w] of [[-5.5, 4.8, 2.2], [-4.6, 3.9, 2.4], [-4.6, 3, 1.8]]) s.flat([[x, 11.92, z], [x + w, 11.92, z], [x + w, 11.92, z + 0.4], [x, 11.92, z + 0.4]], c.pale);

  return s.render({ margin: 60 });
}
