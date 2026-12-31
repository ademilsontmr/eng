import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';
import { rounded } from '../parts.mjs';

// Old keys queue on a belt for replacement: the three most urgent in red, then two elliptic curve keys, then one that can wait.
// At the head of the line stands the new key, marked with a lattice, the mathematics behind ML-KEM and ML-DSA.
export default function () {
  const s = new Scene();
  s.floor(-6, -10, 58, 20);
  const P = { plane: 'y' };
  // Belt
  s.shadow(lift(rect(-1.5, -2.4, 40, 6), 0), 0.5);
  s.box(-2, -3, 40, 6, 0, 1.6, c.navy);
  for (const x of range(14)) s.line([[x * 2.9 - 1, -3, 1.61], [x * 2.9 - 1, 3, 1.61]], { opacity: 0.3 });
  for (const x of range(9)) s.solid(circle(x * 4.8 - 0.5, 0.8, 0.55, 28), 3, 3.08, c.steel, P);
  /** A key standing on its tip: ring on top, shaft and teeth below. */
  const key = (x, r, h, color, depth = 0.9) => {
    const z = 1.6, cz = z + h - r, w = r * 0.42;
    s.shadow(lift(rect(x - r * 0.6, -0.4, r * 1.5, 1.6), z + 0.01), 0.55);
    s.solid([[x - w / 2, z], [x + w / 2, z], [x + w / 2, z + h * 0.08], [x + w * 1.7, z + h * 0.08], [x + w * 1.7, z + h * 0.17], [x + w / 2, z + h * 0.17], [x + w / 2, z + h * 0.24], [x + w * 1.4, z + h * 0.24], [x + w * 1.4, z + h * 0.33], [x + w / 2, z + h * 0.33], [x + w / 2, cz - r * 0.8], [x - w / 2, cz - r * 0.8]], -depth / 2, depth / 2, color, P);
    s.solid(circle(x, cz, r, 56), -depth / 2, depth / 2, color, { ...P, holes: [circle(x, cz, r * 0.56, 48)] });
    return { cz, y: depth / 2 + 0.01 };
  };
  // Can wait a little longer
  key(2, 1.9, 7.2, c.deep);
  // Elliptic curve keys, next in line: a curve drawn above each one
  for (const x of [8.6, 13.8]) {
    const { cz } = key(x, 2.1, 8.2, c.pale);
    s.line(range(33).map((i) => { const t = -1 + i / 16; return [x + t * 1.9, 0, cz + 3.4 + 0.9 * (t ** 3 - 0.6 * t) * 2]; }), { width: 3.2, color: c.pale, opacity: 1 });
  }
  // Most urgent
  for (const x of [20.4, 25.6, 30.8]) key(x, 2.3, 9.2, c.red);
  // The new key on its stand
  s.shadow(lift(rounded(40, -3.6, 10, 8, 1), 0), 0.6);
  s.solid(rounded(39.6, -4, 10, 8, 1), 0, 2.4, c.blue);
  const X = 44.6, r = 4.4, z = 2.4, cz = 13;
  s.solid([[X - 0.9, z], [X + 0.9, z], [X + 0.9, z + 0.9], [X + 2.6, z + 0.9], [X + 2.6, z + 2], [X + 0.9, z + 2], [X + 0.9, z + 2.9], [X + 2.1, z + 2.9], [X + 2.1, z + 4], [X + 0.9, z + 4], [X + 0.9, cz - 3.8], [X - 0.9, cz - 3.8]], -0.8, 0.8, c.steel, P);
  s.solid(circle(X, cz, r, 72), -0.8, 0.8, c.steel, P);
  const pts = range(5).flatMap((i) => range(5).map((j) => [X + (i - 2) * 1.45 + (j - 2) * 0.45, cz + (j - 2) * 1.35])).filter(([u, v]) => Math.hypot(u - X, v - cz) < r - 0.55);
  for (const [u, v] of pts) for (const [a, b] of pts) { const d = Math.hypot(a - u, b - v); if (d > 0 && d < 1.6 && (a > u || (a === u && b > v))) s.line([[u, 0.82, v], [a, 0.82, b]], { color: c.navy, width: 2.4, opacity: 0.9 }); }
  for (const [u, v] of pts) s.solid(circle(u, v, 0.3, 20), 0.8, 0.95, c.pale, P);
  return s.render({ margin: 85, shift: [45, 25] });
}
