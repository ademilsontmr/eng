import { Scene, around, circle, lift, link, palette as c, range, rect } from '../iso.mjs';

// A robot arm behind a guard fence, its control cabinet with a laptop cabled in (the red cable: the
// connection that must not corrupt safety software), and a large standards checklist with two gaps in red.
export default function () {
  const s = new Scene(), P = { plane: 'x' };
  s.floor(-18, -17, 34, 34);

  // Robot cell, back left
  const R = -8, Y = 2;
  s.shadow(lift(circle(R + 0.5, Y + 0.5, 3.6), 0), 0.6);
  s.solid(circle(R, Y, 3.4), 0, 0.9, c.steel, { holes: around(R, Y, 2.85, 8, 0.2) });
  s.solid(circle(R, Y, 2.4), 0.9, 3.6, c.blue);
  s.box(R - 1.2, Y - 1.2, 2.4, 2.4, 3.6, 5, c.deep);
  const S = [Y, 5.6], E = [Y + 3.4, 13.4], W = [Y - 4, 15.6];
  s.solid(link([...S, 1.5], [...E, 1.2]), R - 0.8, R + 0.8, c.blue, P);
  s.solid(circle(...S, 1.5), R + 0.8, R + 1.4, c.pale, P);
  s.solid(link([...E, 1.1], [...W, 0.75]), R + 1.4, R + 2.6, c.pale, P);
  s.solid(circle(...E, 1.3), R + 2.6, R + 3.1, c.steel, P);
  s.solid(circle(...W, 0.95), R + 1.2, R + 2.9, c.blue, P);
  // Gripper
  s.box(R + 1.4, W[0] - 1, 1.2, 2, 13.5, 14.6, c.steel);
  s.box(R + 1.6, W[0] - 1, 0.8, 0.45, 11.9, 13.5, c.deep);
  s.box(R + 1.6, W[0] + 0.55, 0.8, 0.45, 11.9, 13.5, c.deep);

  // Guard fence in front of the robot
  const F = -2.5;
  const ys = [-7, -2, 3, 8];
  for (const y of ys.slice(0, -1)) {
    for (const u of range(7).map((i) => y + 0.7 + i * 0.65)) s.line([[F, u, 1], [F, u, 7]], { width: 1.4, opacity: 0.55 });
    for (const z of [1, 4, 7]) s.line([[F, y, z], [F, y + 5, z]], { color: c.steel, width: 3.5, opacity: 1 });
  }
  for (const y of ys) s.box(F - 0.3, y - 0.3, 0.6, 0.6, 0, 7.8, c.pale);

  // Control cabinet
  s.shadow(lift(rect(-0.2, 7.8, 4.6, 5), 0), 0.6);
  s.box(-0.5, 7.5, 4, 4.6, 0, 9, c.steel);
  s.panel([[3.51, 8.2, 5.4], [3.51, 11.4, 5.4], [3.51, 11.4, 7.8], [3.51, 8.2, 7.8]], c.navy);
  for (const [i, col] of [c.pale, c.blue, c.red].entries()) s.solid(circle(10.6 - i * 1.2, 4.2, 0.35, 24), 3.5, 3.75, col, P);

  // Standards checklist on a stand, front right
  const X = 6, y0 = -13, y1 = -2;
  s.shadow(lift(rect(X - 0.8, y0, 2.6, y1 - y0 + 0.6), 0), 0.55);
  for (const y of [y0 + 1.4, y1 - 2]) { s.box(X - 1.6, y, 3, 0.7, 0, 0.5, c.deep); s.box(X - 0.4, y, 0.5, 0.7, 0.5, 2.4, c.deep); }
  s.box(X - 0.4, y0, 0.6, y1 - y0, 2, 18, c.blue);
  s.panel([[X + 0.22, y0 + 0.6, 2.6], [X + 0.22, y1 - 0.6, 2.6], [X + 0.22, y1 - 0.6, 16.9], [X + 0.22, y0 + 0.6, 16.9]], c.pale);
  s.box(X - 0.5, -9.2, 0.9, 3.4, 17, 18.9, c.steel);
  const at = (y, z) => [X + 0.25, y, z];
  range(5).forEach((i) => {
    const z = 14 - i * 2.5, gap = i === 1 || i === 3, y = y1 - 1.4;
    s.panel([at(y - 1.5, z), at(y, z), at(y, z + 1.6), at(y - 1.5, z + 1.6)], gap ? c.red : c.blue);
    if (!gap) s.line([at(y - 0.25, z + 0.85), at(y - 0.65, z + 0.4), at(y - 1.25, z + 1.25)], { color: '#ffffff', width: 6, opacity: 1 });
    else s.panel([at(y - 1.22, z + 0.3), at(y - 0.28, z + 0.3), at(y - 0.28, z + 1.3), at(y - 1.22, z + 1.3)], '#ffffff', 0);
    const col = gap ? c.red : c.deep;
    s.line([at(y - 2.4, z + 1.15), at(y - 7.6, z + 1.15)], { color: col, width: 6, opacity: 0.95, dash: gap ? '3 11' : undefined });
    s.line([at(y - 2.4, z + 0.35), at(y - 5.8, z + 0.35)], { color: col, width: 4, opacity: 0.6, dash: gap ? '3 11' : undefined });
  });

  // Laptop on the floor, cabled to the cabinet
  s.tube([[1.5, 12.2, 2], [2.5, 14.4, 0.3], [8, 12, 0.3], [9.4, 9.4, 0.4]], 0.5, c.red);
  s.shadow(lift(rect(8.4, 3.8, 5, 6), 0), 0.55);
  s.box(8, 3.5, 4.4, 5.8, 0, 0.5, c.steel);
  for (const i of range(3)) s.panel([[8.6 + i * 0.8, 4.1, 0.51], [9.1 + i * 0.8, 4.1, 0.51], [9.1 + i * 0.8, 8.7, 0.51], [8.6 + i * 0.8, 8.7, 0.51]], c.navy, 0);
  s.box(7.5, 3.5, 0.45, 5.8, 0.4, 4.6, c.deep);
  s.panel([[7.96, 3.9, 0.9], [7.96, 8.9, 0.9], [7.96, 8.9, 4.2], [7.96, 3.9, 4.2]], '#0d2f60');
  for (const z of [1.7, 2.6, 3.5]) s.line([[7.98, 8.3, z], [7.98, 5 + z * 0.3, z]], { color: '#9fd0ff', width: 3 });
  return s.render({ margin: 80 });
}
