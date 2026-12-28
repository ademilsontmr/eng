import { Scene, circle, lift, palette as c, project, range, rect } from '../iso.mjs';
import { scatter } from '../parts.mjs';

// Solar panels facing two ways on a covered ash dump, cut open. The cover that nothing pierces is red.
export default function () {
  const s = new Scene(), X0 = -13, Y0 = -11, W = 26, D = 22, ash = 7;
  s.loose(() => s.shadow(lift(rect(X0 + 1, Y0 + 1, W, D), 0), 0.7));
  s.box(X0, Y0, W, D, 0, 1.6, c.navy);
  s.box(X0, Y0, W, D, 1.6, ash, '#7286a8');
  // Loose ash and slag on the two cut faces
  for (const [i, [u, v]] of scatter(190).entries()) {
    const r = 0.1 + (i % 5) * 0.06, z = 2 + v * (ash - 2.4), tone = i % 3 ? '#3d5277' : '#b9c8e2';
    const p = i % 2 ? [X0 + 0.5 + u * (W - 1), Y0 + D, z] : [X0 + W, Y0 + 0.5 + u * (D - 1), z], [x, y] = project(p);
    s.raw(`<ellipse cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" rx="${r}" ry="${(r * 0.8).toFixed(2)}" fill="${tone}" fill-opacity=".8"/>`);
  }
  s.box(X0, Y0, W, D, ash, ash + 0.75, c.red);
  s.box(X0, Y0, W, D, ash + 0.75, ash + 1.5, c.blue);
  // Rows of panels, back to back like a roof, standing on blocks
  const G = ash + 1.5, L = 22, x0 = -11, half = 2.7;
  for (const y of [-7.4, 0, 7.4]) {
    s.shadow(lift(rect(x0 + 0.5, y - half + 0.7, L, 2 * half), G), 0.5);
    for (const i of range(5)) for (const e of [-half + 0.1, half - 0.9]) s.box(x0 + 0.6 + i * 5, y + e, 1.1, 0.8, G, G + 0.6, c.pale);
    s.solid([[y - half, G + 0.6], [y, G + 2.6], [y + half, G + 0.6], [y + half, G + 0.85], [y, G + 2.88], [y - half, G + 0.85]], x0, x0 + L, c.steel, { plane: 'x' });
    const N = 8, at = (u, v, k) => [x0 + u * L, y + k * v * half, G + 2.9 - v * 2.02];
    for (const k of [-1, 1]) for (const i of range(N)) {
      const a = i / N + 0.006, b = (i + 1) / N - 0.006;
      s.panel([at(a, 0.03, k), at(b, 0.03, k), at(b, 0.97, k), at(a, 0.97, k)], k < 0 ? '#79a9f5' : i % 2 ? '#2f6bd0' : '#3b79de', 0.9);
      for (const t of [0.34, 0.66]) { s.line([at(a, t, k), at(b, t, k)], { opacity: 0.5, width: 1 }); s.line([at(a + (b - a) * t, 0.03, k), at(a + (b - a) * t, 0.97, k)], { opacity: 0.5, width: 1 }); }
    }
  }
  return s.render({ margin: 60 });
}
