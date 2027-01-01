import { Scene, around, circle, lift, link, palette as c } from '../iso.mjs';

// A robot arm stretched straight to the edge of its reach (the elbow singularity, red), with the bent
// working pose faint behind it. The dashed arc is the limit of reach; the barred arrow is the lost direction.
export default function () {
  const s = new Scene(), P = { plane: 'x' };
  s.floor(-14, -19, 30, 34);
  const Y = -8, S = [Y, 5.6], ang = (16 * Math.PI) / 180, L = 8.2; // shoulder and the straight arm
  const at = (d, a = ang) => [S[0] + d * Math.cos(a), S[1] + d * Math.sin(a)];
  const E = at(L), W = at(2 * L);
  const p3 = ([y, z], x = 0) => [x, y, z];

  // Edge of reach
  const arc = Array.from({ length: 41 }, (_, i) => p3(at(2 * L + 3.2, ((-12 + i * 1.55) * Math.PI) / 180), -0.5));
  s.line(arc, { color: c.pale, width: 3.5, opacity: 0.85, dash: '10 10' });

  // Bent working pose, faint: same shoulder, same link lengths
  const gE = at(L, (68 * Math.PI) / 180), gW = [gE[0] + L * Math.cos((-22 * Math.PI) / 180), gE[1] + L * Math.sin((-22 * Math.PI) / 180)];
  const ghost = { plane: 'x', opacity: 0.3 };
  s.solid(link([...S, 1.2], [...gE, 1]), -2.4, -1.4, c.steel, ghost);
  s.solid(link([...gE, 1], [...gW, 0.7]), -2.4, -1.4, c.steel, ghost);
  s.solid(circle(...gE, 1.3), -1.4, -1.1, c.pale, ghost);
  s.solid(circle(...gW, 0.9), -1.4, -1.1, c.pale, ghost);

  // Base
  s.shadow(lift(circle(0.5, Y + 0.5, 3.8), 0), 0.6);
  s.solid(circle(0, Y, 3.6), 0, 0.9, c.steel, { holes: around(0, Y, 3.05, 8, 0.22) });
  s.solid(circle(0, Y, 2.6), 0.9, 3.9, c.blue);
  s.box(-1.7, Y - 1.3, 0.7, 2.6, 3.9, 6, c.deep);

  // Upper arm
  s.solid(link([...S, 1.55], [...E, 1.25]), -0.9, 0.9, c.blue, P);
  s.solid(circle(...S, 1.8), 0.9, 1.6, c.pale, P);
  s.solid(circle(...S, 0.75), 1.6, 1.9, c.steel, P);
  // Forearm, in line with the upper arm
  s.solid(link([...E, 1.2], [...W, 0.85]), -0.7, 0.7, c.pale, P);
  // The elbow that cannot reach farther
  s.solid(circle(...E, 1.65), 0.9, 1.5, c.red, P);
  s.flat(circle(...E, 1.4).map(([y, z]) => [1.51, y, z]), c.red);
  s.solid(circle(...E, 0.65), 1.5, 1.8, c.pale, P);
  // Wrist, flange and welding torch
  s.solid(circle(...W, 1.15), -0.9, 0.95, c.blue, P);
  s.solid(circle(...W, 0.5), 0.95, 1.2, c.steel, P);
  s.solid(link([...at(2 * L + 0.9), 0.6], [...at(2 * L + 2), 0.55]), -0.45, 0.45, c.steel, P);
  s.solid(link([...at(2 * L + 2), 0.3], [...at(2 * L + 3.1), 0.08]), -0.15, 0.15, c.pale, P);
  // One straight line through all the joints
  s.line([p3(S, 2), p3(W, 2)], { color: '#ffffff', width: 3, opacity: 0.9, dash: '4 9' });
  // The direction that is lost: outward, barred
  const a0 = at(2 * L + 3.9), a1 = at(2 * L + 6.4);
  s.arrow(p3(a0), p3(a1), { width: 9, head: 1.5 });
  const m = at(2 * L + 5.1), n = [-Math.sin(ang), Math.cos(ang)];
  s.line([p3([m[0] + n[0] * 1.5, m[1] + n[1] * 1.5]), p3([m[0] - n[0] * 1.5, m[1] - n[1] * 1.5])], { color: '#ffffff', width: 10, opacity: 1 });
  return s.render({ margin: 70 });
}
