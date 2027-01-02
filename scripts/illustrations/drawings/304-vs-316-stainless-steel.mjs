import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';

// Two stainless plates stand in salt spray. The left one (304) has pits in red, one of them cut open
// to show the hole under the thin film. The right one (316) stays clean, with molybdenum atoms in its cut edge.
export default function () {
  const s = new Scene();
  s.floor(-16, -13, 33, 28);
  const P = { plane: 'y' };
  const W = 11, H = 13, T = 2;
  const plate = (x, y, pitted) => {
    s.shadow(lift(rect(x + 0.6, y - 0.4, W + 0.8, T + 2), 0), 0.6);
    s.box(x - 0.4, y - 0.8, W + 0.8, T + 1.6, 0, 1, c.deep);
    s.solid(rect(x, 1, W, H), y, y + T, c.steel, P);
    const f = y + T + 0.01;
    // brushed finish
    for (const i of range(9)) s.line([[x + 0.6, f, 2 + i * 1.35], [x + W - 0.6, f, 2.5 + i * 1.35]], { opacity: 0.25, width: 1.2 });
    const face = (u, w, r) => circle(x + u, 1 + w, r, 20).map(([a, z]) => [a, f + 0.01, z]);
    if (pitted) {
      for (const [u, w, r] of [[2.1, 9.8, 0.75], [6.8, 11, 0.5], [8.6, 7.4, 0.85], [3.6, 5.6, 0.55], [5.6, 2.4, 0.7], [9, 2.8, 0.4], [1.8, 2.6, 0.45], [5.8, 7.9, 0.35]]) {
        s.flat(face(u, w, r * 1.35), '#f0384b', 0.4);
        s.flat(face(u, w, r), c.red);
        s.flat(face(u + 0.08, w - 0.08, r * 0.45), '#5c0f1c');
        s.flat([[x + u - r * 0.35, f + 0.02, 1 + w - r * 0.6], [x + u + r * 0.35, f + 0.02, 1 + w - r * 0.6], [x + u, f + 0.02, 1 + w - r * 2.8]], '#f0384b', 0.55);
      }
    }
  };
  // The sea at the back, where the salt comes from
  s.box(-7, -13, 24, 2.6, 0, 0.7, '#1f58b0');
  for (const y of [-12.4, -11.2]) s.line(range(97).map((i) => [-7 + i * 0.25, y + 0.28 * Math.sin(i * 0.55), 0.72]), { color: '#a9c3ea', width: 2.6, opacity: 0.9 });
  // 304 (left on screen) and 316, each in salt spray
  const drop = (x, y, z) => s.ball([x, y, z], 0.27, c.pale, 0.6);
  plate(1.5, -8, false);
  for (const [x, y, z] of [[2, -5, 12], [4.2, -4.2, 8.4], [6.5, -5, 13.5], [8.8, -3.8, 5.5], [11, -4.6, 10.6], [13.2, -4, 7.2], [3.4, -3.4, 3.8], [12.4, -5, 14.2]]) drop(x, y, z);
  plate(-12.5, 3, true);
  for (const [x, y, z] of [[-12, 7, 12.5], [-10.6, 8, 7.6], [-8, 7.2, 14], [-6.4, 8.6, 4.4], [-4.6, 7.4, 10], [-2.8, 8, 13], [-2.2, 7, 6.2], [-11.4, 8.4, 3.6]]) drop(x, y, z);
  // Magnified cuts lying on the floor: a pit under the film, and molybdenum in the metal
  const slice = (x, y, pit) => {
    s.shadow(lift(rect(x + 0.4, y + 0.4, 9, 3), 0), 0.55);
    const P2 = { plane: 'y' };
    const top = pit ? [[x, 4], [x + 3.2, 4], [x + 3.7, 2.2], [x + 4.6, 1.2], [x + 5.6, 2.1], [x + 5.9, 4], [x + 9, 4]] : [[x, 4], [x + 9, 4]];
    s.solid([[x, 0], [x + 9, 0], ...top.slice().reverse()], y, y + 3, c.blue, P2);
    const f = y + 3.01;
    // thin passive film on the surface, broken over the pit
    const film = (a, b) => s.line([[a, f, 4], [b, f, 4]], { color: '#ffffff', width: 5, opacity: 1 });
    if (pit) {
      film(x, x + 3.2); film(x + 5.9, x + 9);
      s.line(top.slice(1, -1).map(([u, z]) => [u, f, z]), { color: c.red, width: 7, opacity: 1 });
      for (const [u, z] of [[x + 3.9, 4.9], [x + 5.1, 5.6], [x + 4.4, 3.5], [x + 4.9, 2.6]]) s.ball([u, y + 2.4, z], 0.34, c.red, 0.7);
    } else {
      film(x, x + 9);
      for (const [u, z] of [[1.2, 2.9], [2.9, 1.5], [4.6, 2.9], [6.3, 1.5], [8, 2.9]]) s.ball([x + u, y + 3, z], 0.4, c.pale, 0.8);
      for (const [u, z] of [[x + 2.2, 5.2], [x + 5.4, 5.8], [x + 7.4, 5]]) s.ball([u, y + 2.4, z], 0.34, c.steel, 0.7);
    }
  };
  slice(-9, 10, true);
  slice(6, 0.5, false);
  return s.render({ margin: 85 });
}
