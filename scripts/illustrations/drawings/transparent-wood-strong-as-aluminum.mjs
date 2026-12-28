import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';
import { scatter } from '../parts.mjs';

// A block of wood with its hollow tubes, and the clear film made from it. A red ball shows through the film.
export default function () {
  const s = new Scene();
  s.floor(-16, -13, 32, 27);
  // Balsa: grain along the sides, tubes at the cut end
  s.shadow(lift(rect(-13, -10, 13, 8), 0), 0.6);
  s.box(-14, -11, 13, 8, 0, 6, c.pale);
  for (const i of range(8)) { const z = 0.55 + i * 0.68, w = (u) => 0.16 * Math.sin(u * 0.9 + i * 1.7); s.line(range(33).map((k) => { const u = -14 + (13 * k) / 32; return [u, -2.99, z + w(u)]; }), { color: '#7d9fd8', width: 2.2 }); }
  for (const i of range(10)) { const y = -10.4 + i * 0.76; s.line(range(33).map((k) => { const u = -14 + (13 * k) / 32; return [u, y + 0.14 * Math.sin(u * 0.8 + i * 1.3), 6.01]; }), { color: '#a9c3ea', width: 2.2 }); }
  for (const i of range(11)) for (const j of range(8)) { const y = -10.6 + i * 0.7 + (j % 2) * 0.35, z = 0.42 + j * 0.72; if (y < -3.3) s.panel(circle(y, z, 0.28, 18).map(([u, v]) => [-0.99, u, v]), '#0d2f60', 0.6); }
  // What stands behind the film
  s.shadow(lift(circle(6.4, 2, 2.2), 0), 0.6);
  s.ball([5.8, 1.4, 2.5], 2.5, c.red);
  for (const [x, h, k] of [[0.2, 3.4, c.blue]]) { s.shadow(lift(rect(x + 0.4, 0.4, 2.4, 2.4), 0), 0.5); s.box(x, 0, 2.4, 2.4, 0, h, k); }
  // Clear film, standing and slightly bent
  const L = 17, x0 = -0.5, top = 9, at = (t, z) => [x0 + t * L, 7.2 + 1.9 * Math.sin(t * Math.PI) - 1.2, z], edge = range(41).map((i) => i / 40);
  s.shadow([...edge.map((t) => at(t, 0)), ...[...edge].reverse().map((t) => { const p = at(t, 0); return [p[0] + 0.5, p[1] + 1.2, 0]; })], 0.3);
  s.panel([...edge.map((t) => at(t, 0)), ...[...edge].reverse().map((t) => at(t, top))], 'rgb(196 220 255 / .24)', 1);
  s.line(edge.map((t) => at(t, top)), { width: 4.5, opacity: 1 });
  s.line([at(1, 0), at(1, top)], { width: 4.5, opacity: 1 });
  for (const [a, b] of [[0.1, 0.17], [0.2, 0.225]]) s.flat([at(a, 0.6), at(b, 0.6), at(b + 0.14, top - 0.6), at(a + 0.14, top - 0.6)], '#ffffff', 0.24);
  // Traces of the fibers that remain
  for (const [i, [u, v]] of scatter(26).entries()) { const a = u * 0.8 + 0.02, z = 0.5 + v * (top - 1); s.line(range(9).map((k) => at(a + (k / 8) * (0.08 + (i % 3) * 0.03), z)), { width: 1.2, opacity: 0.4 }); }
  return s.render({ margin: 75 });
}
