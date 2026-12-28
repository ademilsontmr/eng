import { Scene, circle, lift, onY, palette as c, range, rect } from '../iso.mjs';
import { phone, rounded, slab } from '../parts.mjs';

// The private key, in red, stays with the phone. It fits the real site and not the copy beside it.
export default function () {
  const s = new Scene(), P = { plane: 'y' };
  s.floor(-15, -13, 31, 27);
  // A web page standing up, with a keyhole
  const page = (x, y, real) => {
    slab(s, x - 0.6, y - 0.9, 11.2, 2.6, 0.7, c.deep);
    s.solid(rounded(x, 0.7, 10, 9, 0.7), y, y + 0.7, real ? c.pale : c.steel, { ...P, opacity: real ? 1 : 0.55 });
    const f = y + 0.71, ink = real ? c.deep : '#6f93cc';
    s.line([[x, f, 8], [x + 10, f, 8]], { color: ink, width: 2.5 });
    for (const i of range(3)) s.flat(circle(x + 0.9 + i * 0.75, 8.8, 0.23, 24).map(([u, v]) => [u, f, v]), ink);
    s.flat(onY(x + 3.4, f, 8.45, 5.6, 0.7), ink, 0.35);
    s.panel(circle(x + 5, 4.9, 2.1, 48).map(([u, v]) => [u, f, v]), ink, 0);
    s.flat(circle(x + 5, 5.4, 0.72, 32).map(([u, v]) => [u, f + 0.01, v]), '#0a2247');
    s.flat([[x + 4.68, 5.2], [x + 5.32, 5.2], [x + 5.6, 3.6], [x + 4.4, 3.6]].map(([u, v]) => [u, f + 0.01, v]), '#0a2247');
    for (const [w, z] of [[6.4, 1.9], [4.2, 1.2]]) s.flat(onY(x + 5 - w / 2, f, z, w, 0.32), ink, 0.6);
  };
  page(-13, -8.5, true);
  page(2.6, -8.5, false);
  // Phone with a fingerprint on its screen
  const z = phone(s, -8.5, 0.6, 7, 12), mid = [-5, 8];
  for (const i of range(5)) s.line(lift(range(33).map((k) => { const a = -Math.PI / 2 - 2.2 + (k / 32) * 4.4, r = 0.35 + i * 0.42; return [mid[0] + r * Math.cos(a), mid[1] + r * Math.sin(a)]; }), z), { color: '#9cc0f5', width: 4 });
  // From the phone to the real page only
  s.line([[-8, 1.4, 5.4], [-8, -7.6, 5.4]], { color: '#ff7a86', width: 3, dash: '4 9', opacity: 0.95 });
  // Private key, pointing at the keyhole
  const k = (y, w = 0) => [y, 5.4 + w], X = { plane: 'x' };
  s.shadow(lift(rect(-8.2, 1.4, 1.2, 6.6), z), 0.35);
  s.solid([k(-1.6, -0.36), k(-1.6, 0.36), k(3.4, 0.36), k(3.4, -0.36), k(1.1, -0.36), k(1.1, -1.3), k(0.4, -1.3), k(0.4, -0.36), k(-0.2, -0.36), k(-0.2, -1.6), k(-1, -1.6), k(-1, -0.36)], -8.3, -7.6, c.red, X);
  s.solid(circle(5.2, 5.4, 2), -8.35, -7.55, c.red, { ...X, holes: [circle(5.2, 5.4, 1.05)] });
  return s.render({ margin: 75 });
}
