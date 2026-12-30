import { Scene, circle, lift, onX, onY, palette as c, range, rect } from '../iso.mjs';

// The sun lights a tilted solar panel. Beside it, one cell is enlarged and cut open: light reaches
// the junction of its two silicon layers, electrons (red) rise to the front lines and a wire feeds a lamp.
export default function () {
  const s = new Scene();
  s.floor(-22, -15, 41, 32);

  // Panel: 4 by 5 cells, high at the back so that it faces the viewer
  const X = -18, Y = -9, W = 14, D = 17, lo = 2.2, hi = 9.2;
  const at = (u, v, up = 0) => [X + u, Y + v, hi - ((hi - lo) * v) / D + up];
  s.shadow(lift(rect(X + 0.5, Y + 0.5, W, D), 0), 0.55);
  for (const [u, v] of [[1.2, 3], [W - 1.2, 3]]) s.box(X + u - 0.25, Y + v - 0.25, 0.5, 0.5, 0, at(u, v, -0.4)[2], c.steel);
  const quad = (u, v, w, d, up = 0) => [at(u, v, up), at(u + w, v, up), at(u + w, v + d, up), at(u, v + d, up)];
  s.panel([at(0, D, -0.6), at(W, D, -0.6), at(W, D), at(0, D)], c.steel, 0.9);
  s.panel([at(W, 0, -0.6), at(W, D, -0.6), at(W, D), at(W, 0)], c.deep, 0.9);
  s.panel(quad(0, 0, W, D), c.pale, 0.9);
  const cw = (W - 0.8) / 4, cd = (D - 0.8) / 5;
  for (const i of range(4)) for (const j of range(5)) {
    const u = 0.4 + i * cw, v = 0.4 + j * cd;
    const picked = i === 3 && j === 3;
    s.panel(quad(u + 0.12, v + 0.12, cw - 0.24, cd - 0.24, 0.02), picked ? c.blue : c.navy, 0.5);
    for (const k of [1, 2, 3]) s.line([at(u + (k * cw) / 4, v + 0.15, 0.03), at(u + (k * cw) / 4, v + cd - 0.15, 0.03)], { width: 1, opacity: 0.6 });
  }
  for (const [u, v] of [[1.2, D - 2], [W - 1.2, D - 2]]) s.box(X + u - 0.25, Y + v - 0.25, 0.5, 0.5, 0, at(u, v, -0.7)[2], c.steel);

  // The enlarged cell
  const a = 3, b = -4, S = 11, top = 7.6, j = 5.6;
  s.shadow(lift(rect(a + 0.7, b + 0.7, S, S), 0), 0.6);
  const picked = [X + 0.4 + 4 * cw - 0.12, Y + 0.4 + 3 * cd + 0.12];
  const corner = at(picked[0] - X, picked[1] - Y, 0.05);
  s.box(a, b, S, S, 0, 1, c.steel);
  s.box(a, b, S, S, 1, j, c.deep);
  s.box(a, b, S, S, j, top, c.blue);
  // Junction, with the fixed charges on each side of it
  s.line([[a, b + S, j], [a + S, b + S, j], [a + S, b, j]], { width: 4, opacity: 1 });
  for (const i of range(7)) {
    const u = 0.9 + i * 1.53;
    s.line([[a + u - 0.3, b + S, j + 0.55], [a + u + 0.3, b + S, j + 0.55]], { width: 2.6 });
    s.line([[a + u, b + S, j + 0.25], [a + u, b + S, j + 0.85]], { width: 2.6 });
    s.line([[a + u - 0.3, b + S, j - 0.55], [a + u + 0.3, b + S, j - 0.55]], { width: 2.6 });
    s.line([[a + S, b + u - 0.3, j + 0.55], [a + S, b + u + 0.3, j + 0.55]], { width: 2.6 });
    s.line([[a + S, b + u, j + 0.25], [a + S, b + u, j + 0.85]], { width: 2.6 });
    s.line([[a + S, b + u - 0.3, j - 0.55], [a + S, b + u + 0.3, j - 0.55]], { width: 2.6 });
  }
  // A freed pair: the electron goes up, the hole goes down
  for (const u of [3, 8]) {
    s.arrow([a + u, b + S + 0.02, j - 1.1], [a + u, b + S + 0.02, top - 0.25], { width: 4.5, head: 0.55 });
    s.ball([a + u, b + S + 0.3, j - 1.4], 0.55, c.red);
    s.line([[a + u + 1, b + S + 0.02, j - 1.5], [a + u + 1, b + S + 0.02, 2.4]], { width: 2.4, dash: '4 6' });
    s.line(range(25).map((k) => [a + u + 1 + 0.45 * Math.cos(k / 24 * 2 * Math.PI), b + S + 0.03, 2 + 0.45 * Math.sin(k / 24 * 2 * Math.PI)]), { width: 3 });
  }
  // Front contact: thin lines and the bar that joins them
  for (const i of range(5)) s.box(a + 1 + i * 2.2, b + 0.4, 0.3, S - 0.8, top, top + 0.25, c.pale, { lines: 0.5 });
  s.box(a + 0.6, b + 4.8, S - 1.2, 0.8, top + 0.25, top + 0.55, c.pale);
  // Electrons on their way along the front
  for (const u of [3.3, 7.7]) s.ball([a + u + 0.1, b + 5.2, top + 1], 0.48, c.red);
  // Lines from the chosen cell to its enlargement
  s.line([corner, [a, b, top]], { dash: '6 8', width: 2, opacity: 0.85 });
  s.line([at(picked[0] - X, picked[1] - Y + cd - 0.24, 0.05), [a, b + S, top]], { dash: '6 8', width: 2, opacity: 0.85 });

  // Wire from the front bar, through a lamp, back to the rear contact
  s.tube([[a + S - 0.6, b + 5.2, top + 0.6], [a + S + 2.6, b + 5.2, top + 0.6], [a + S + 2.6, b + 5.2, 4.6]], 0.16, c.steel);
  s.ball([a + S + 2.6, b + 5.2, 3.6], 1.15, c.pale);
  for (const i of range(7)) { const t = (i / 7) * 2 * Math.PI + 0.3, p = (r) => [a + S + 2.6 + r * Math.cos(t) * 0.707, b + 5.2 - r * Math.cos(t) * 0.707, 3.6 + r * Math.sin(t)]; if (Math.abs(Math.cos(t)) > 0.3) s.line([p(1.8), p(2.6)], { width: 3 }); }
  s.cone(a + S + 2.6, b + 5.2, 0.65, 1.9, 0.65, 2.6, c.steel);
  s.tube([[a + S + 2.6, b + 5.2, 1.9], [a + S + 2.6, b + 5.2, 0.5], [a + S, b + 5.2, 0.5]], 0.16, c.steel);

  // The sun, and its light falling on the panel and on the cell
  const sun = [-6, -17, 15];
  s.ball(sun, 2, c.pale);
  for (const i of range(10)) { const t = (i / 10) * 2 * Math.PI, p = (r) => [sun[0] + r * Math.cos(t) * 0.707, sun[1] - r * Math.cos(t) * 0.707, sun[2] + r * Math.sin(t)]; s.line([p(3), p(4)], { width: 4 }); }
  for (const [u, v] of [[5, 4], [9, 6]]) s.arrow([X + u + 2.6, Y + v - 3.4, at(u, v)[2] + 7], [X + u + 0.4, Y + v - 0.5, at(u, v)[2] + 1.2], { color: c.pale, width: 4, head: 0.9 });
  for (const [u, v] of [[2.2, 2], [6.6, 2]]) s.arrow([a + u - 1.2, b + v - 2.4, top + 7], [a + u, b + v, top + 0.7], { color: c.pale, width: 4, head: 0.9 });
  return s.render({ margin: 60, shift: [0, -10] });
}
