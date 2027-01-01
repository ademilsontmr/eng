import { Scene, circle, gear, lift, palette as c, range, rect, shade } from '../iso.mjs';

// A housing cut in half holds a spacer, a gear, a second spacer and a washer on one shaft.
// The gap that is left at the end is red, and so is its link in the chain of dimensions above.
export default function () {
  const s = new Scene(), Z = 5.4, R = 1, W = 1.8, X = { plane: 'x' };
  const parts = [[3, 2.5, c.steel], [3.8, 3.7, c.blue], [3, 2.5, c.steel], [1.2, 2.7, c.pale]];
  const GAP = 1.5, end = parts.reduce((sum, [w]) => sum + w, 0) + GAP;
  s.floor(-11, -12, 34, 25);
  s.shadow(lift(rect(-W - 0.3, -5.2, end + 2 * W + 1, 11), 0.01), 0.5);
  s.box(-W, -5, end + 2 * W, 10, 0, 1, c.deep);
  // The far side of the housing, then the end wall with its half bore
  s.box(-W, -5.8, end + 2 * W, 0.9, 0, Z, c.steel);
  const wall = [[-5, 1], [5, 1], [5, Z], ...range(25).map((i) => { const a = (i / 24) * Math.PI; return [R * Math.cos(a), Z - R * Math.sin(a)]; }), [-5, Z]];
  s.solid(wall, -W, 0, c.steel, X);
  for (const y of [-3.6, 3.6]) s.solid(circle(-W / 2, y, 0.42, 24), Z, Z + 0.25, c.navy);
  const shaft = (x0, x1) => s.solid(circle(0, Z, R - 0.04, 40), x0, x1, c.pale, { ...X, lines: 0.6 });
  shaft(-W - 1.4, 0);
  let x = 0;
  for (const [i, [w, r, color]] of parts.entries()) {
    const outline = i === 1 ? gear(0, Z, 18, (2 * r) / 20) : circle(0, Z, r, 72);
    s.solid(outline, x, x + w, color, X);
    const face = x + w + 0.01, ring = (rr) => circle(0, Z, rr, 72).map(([y, z]) => [face, y, z]);
    if (i === 1) s.line(ring(2.2), { close: true, opacity: 0.7 });
    if (i === 3) s.line(ring(1.7), { close: true, color: c.navy, opacity: 0.5 });
    x += w;
  }
  // The gap: bare shaft, marked in red, with its outline as wide as the washer
  shaft(x, end);
  s.solid(circle(0, Z, R + 0.08, 40), x + 0.04, end - 0.04, c.red, { ...X, lines: 0.3 });
  for (const xx of [x + 0.04, end - 0.04]) s.line(circle(0, Z, 2.7, 72).map(([y, z]) => [xx, y, z]), { close: true, color: c.red, width: 4, opacity: 1 });
  s.solid(wall, end, end + W, c.steel, X);
  for (const y of [-3.6, 3.6]) s.solid(circle(end + W / 2, y, 0.42, 24), Z, Z + 0.25, c.navy);
  shaft(end + W, end + W + 1.4);
  // The chain of dimensions: each link has its own error band at the end
  const H = 11.6;
  let at = 0;
  for (const [i, w] of [...parts.map((p) => p[0]), GAP].entries()) {
    const red = i === parts.length, color = red ? c.red : '#f2f7ff';
    const from = [at + 0.12, 0, H], to = [at + w - 0.12, 0, H];
    for (const xx of [at, at + w]) s.line([[xx, 0, H - 0.7], [xx, 0, H + 0.7]], { color: red || xx === end ? c.red : '#f2f7ff', width: 2.6 });
    s.line([[at, 0, H - 1], [at, 0, Z + (i === 0 ? 2.8 : 4)]], { opacity: 0.35, dash: '6 9' });
    s.line([from, to], { color, width: red ? 9 : 4.5, opacity: 1 });
    if (!red) s.flat([[at + w - 0.3, 0, H - 0.4], [at + w + 0.3, 0, H - 0.4], [at + w + 0.3, 0, H + 0.4], [at + w - 0.3, 0, H + 0.4]], shade(c.blue, [0, 1, 0]), 0.85);
    at += w;
  }
  s.line([[end, 0, H - 1], [end, 0, Z + 0.4]], { color: c.red, opacity: 0.8, dash: '6 9', width: 2.4 });
  return s.render({ margin: 85 });
}
