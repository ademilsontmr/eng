import { Scene, around, circle, lift, link, palette as c, range } from '../iso.mjs';

// A robot arm over a target: its returns (red) cluster tightly, but away from the point it was asked for.
export default function () {
  const s = new Scene(), P = { plane: 'x' };
  const T = [0, 3.5], C = [4.4, 6], H = 1.4; // target, cluster and height of the plate
  s.floor(-15, -17, 30, 32);
  // Plate with the target on a low table
  s.shadow(lift(circle(T[0] + 0.6, T[1] + 0.6, 7.2), 0), 0.6);
  s.solid(circle(...T, 2.2), 0, 0.6, c.steel);
  s.solid(circle(...T, 7), 0.6, H, c.blue);
  for (const [r, k] of [[6.4, c.pale], [4.8, c.deep], [3.2, c.pale], [1.6, c.deep]]) s.flat(lift(circle(...T, r), H + 0.01), k);
  // The point that was asked for
  s.line(lift([[T[0] - 2.3, T[1]], [T[0] + 2.3, T[1]]], H + 0.02), { color: '#ffffff', width: 4, opacity: 1 });
  s.line(lift([[T[0], T[1] - 2.3], [T[0], T[1] + 2.3]], H + 0.02), { color: '#ffffff', width: 4, opacity: 1 });
  s.flat(lift(circle(...T, 0.55), H + 0.03), '#ffffff');
  // Distance from the target to the middle of the returns
  s.line(lift([T, C], H + 0.04), { color: c.navy, width: 7, opacity: 1, dash: '11 8' });
  // Returns: tight cluster
  s.flat(lift(circle(...C, 1.55), H + 0.05), c.pale);
  s.line(lift(circle(...C, 1.55), H + 0.06), { color: c.red, width: 3, opacity: 1, close: true });
  for (const [dx, dy] of [[0, 0], [0.75, 0.15], [-0.7, 0.3], [0.2, -0.75], [-0.35, -0.55], [0.3, 0.7], [-0.45, 0.85], [0.75, -0.5]])
    s.solid(circle(C[0] + dx, C[1] + dy, 0.34, 24), H + 0.06, H + 0.22, c.red, { lines: 0.5 });
  // The robot arm, behind the plate, reaching over the returns
  const X = C[0], Y = -10.5, bar = (a, b, x0, x1, k) => s.solid(link(a, b), X + x0, X + x1, k, P), disc = (p, r, x0, x1, k) => s.solid(circle(...p, r), X + x0, X + x1, k, P);
  s.shadow(lift(circle(X + 0.5, Y + 0.5, 3.2), 0), 0.6);
  s.solid(circle(X, Y, 3), 0, 0.8, c.steel, { holes: around(X, Y, 2.55, 6, 0.2) });
  s.solid(circle(X, Y, 2.3), 0.8, 3.6, c.blue);
  const A = [Y, 5], B = [Y - 1.6, 13.2], W = [C[1] - 0.2, 11.2];
  disc(A, 1.8, -1.8, -0.9, c.blue);
  bar([...A, 1.45], [...B, 1.2], -0.9, 0.7, c.pale);
  disc(A, 1.8, 0.7, 1.5, c.blue); disc(A, 0.7, 1.5, 1.75, c.steel);
  bar([...B, 1.6], [...W, 0.9], 0.7, 2.1, c.blue);
  bar([...B, 1.6], [...B, 1.6], -0.8, 0.7, c.blue);
  disc(B, 0.85, 2.1, 2.45, c.steel);
  disc(W, 1.1, -0.9, 0.9, c.pale); disc(W, 0.45, 2.1, 2.3, c.steel);
  s.solid(circle(C[0], C[1], 0.62, 40), 8.2, 10.4, c.steel);
  s.solid(circle(C[0], C[1], 0.95, 40), 7.7, 8.2, c.blue);
  s.cone(C[0], C[1], 0.07, 4.2, 0.6, 7.7, c.pale);
  s.line([[C[0], C[1], 4.0], [C[0], C[1], H + 0.4]], { color: '#ffffff', width: 2.2, opacity: 0.8, dash: '5 7' });
  return s.render({ margin: 60 });
}
