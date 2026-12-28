import { Scene, circle, lift, onY, palette as c, range, rect } from '../iso.mjs';
import { rounded, scatter, slab } from '../parts.mjs';

// Points of zero on one straight red line, and behind them a long proof in code that passed its check.
export default function () {
  const s = new Scene(), P = { plane: 'y' };
  s.floor(-16, -14, 32, 28);
  // Pages of code, one behind the other
  slab(s, -12.6, -12.4, 19, 9.4, 0.7, c.deep);
  for (const k of range(5)) {
    const y = -11.6 + k * 1.75, x = -11.6, front = k === 4;
    s.solid(rounded(x, 0.7, 16, 11.4, 0.5), y, y + 0.35, front ? c.pale : c.steel, P);
    if (!front) continue;
    scatter(14).forEach(([u, v], i) => { const z = 11 - i * 0.7, in1 = [0, 0.8, 0.8, 1.6, 1.6, 0.8, 0, 0.8, 1.6, 2.4, 1.6, 0.8, 0.8, 0][i], w = 2 + u * 3.4; s.flat(onY(x + 0.9 + in1, y + 0.36, z, w, 0.3), c.deep, 0.85); s.flat(onY(x + 1.3 + in1 + w, y + 0.36, z, 1 + v * 2, 0.3), c.blue, 0.75); });
    // Check mark
    s.solid(circle(x + 12.7, 4.1, 2.35), y + 0.35, y + 0.7, c.blue, P);
    s.line([[x + 11.5, y + 0.72, 4.1], [x + 12.4, y + 0.72, 3.1], [x + 14, y + 0.72, 5.3]], { color: '#ffffff', width: 11, opacity: 1 });
  }
  // The plane where the function lives, with its line
  s.shadow(lift(rect(-12, 0.6, 25, 11), 0), 0.5);
  s.box(-13, -0.4, 26, 11, 0, 0.7, c.blue);
  for (const i of range(12)) s.line([[-11 + i * 2, -0.4, 0.71], [-11 + i * 2, 10.6, 0.71]], { opacity: 0.25 });
  for (const i of range(5)) s.line([[-13, 1.4 + i * 1.85, 0.71], [13, 1.4 + i * 1.85, 0.71]], { opacity: 0.25 });
  s.line([[-13, 5.1, 0.72], [13, 5.1, 0.72]], { color: '#f0384b', width: 9, opacity: 1 });
  // Spacing of the first zeros: 14.1, 21.0, 25.0, 30.4, 32.9, 37.6, 40.9, 43.3
  for (const t of [14.13, 21.02, 25.01, 30.42, 32.94, 37.59, 40.92, 43.33]) { const x = -11.4 + (t - 14.13) * 0.79; s.shadow(lift(circle(x + 0.3, 5.4, 0.75), 0.73), 0.45); s.ball([x, 5.1, 1.5], 0.78, c.pale); }
  return s.render({ margin: 70 });
}
