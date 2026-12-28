import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';
import { rounded } from '../parts.mjs';

// The ring of a CT scanner without its cover: the red source sends a fan of X-rays through the body to the detectors on the far side.
export default function () {
  const s = new Scene(), X = { plane: 'x' }, Z = 8.4, R = 7.6, r = 5.5, tilt = Math.PI / 2 + 0.55;
  s.floor(-15, -13, 32, 26);
  s.shadow(lift(rect(-4.4, -7, 6.4, 16), 0), 0.6);
  // Foot and far half of the table
  s.box(-5, -6.6, 5.4, 13.2, 0, 1.3, c.deep);
  const table = (a, b) => { s.box(a, -1.8, b - a, 3.6, Z - 2.7, Z - 2.2, c.deep); s.box(a, -1.6, b - a, 3.2, Z - 2.2, Z - 1.8, c.pale); };
  table(-13, -3);
  // Ring
  s.solid(circle(0, Z, R, 120), -4.2, -0.4, c.blue, { ...X, holes: [circle(0, Z, r - 0.9, 96)] });
  s.solid(circle(0, Z, R, 120), -0.4, 0, c.steel, { ...X, holes: [circle(0, Z, r - 0.9, 96)] });
  const on = (a, d, x = 0.02) => [x, d * Math.cos(a), Z + d * Math.sin(a)];
  for (const i of range(24)) s.line([on((i * Math.PI) / 12, R - 0.45), on((i * Math.PI) / 12, R - 0.15)], { opacity: 0.6 });
  // Detectors: an arc of small cells
  const wide = 0.62, far = tilt + Math.PI;
  for (const i of range(22)) { const a = far - wide + (i / 22) * 2 * wide, b = a + (2 * wide) / 22 * 0.82; s.solid([on(a, r - 0.75), on(b, r - 0.75), on(b, r + 0.35), on(a, r + 0.35)].map((p) => [p[1], p[2]]), 0, 0.7, i % 2 ? c.pale : c.steel, X); }
  // The person: seen from the feet, lying on the table, partly inside the ring
  s.solid(rounded(-1.5, Z - 1.8, 3, 1.9, 0.85), -3, 3.4, c.steel, X);
  const src = on(tilt, r + 0.2, 0.8);
  s.flat([src, on(far - wide, r - 0.8, 0.75), ...range(9).map((i) => on(far - wide + (i / 8) * 2 * wide, r - 0.8, 0.75))], '#ff5a68', 0.34);
  for (const i of range(7)) s.line([src, on(far - wide * 0.94 + (i / 6) * 1.88 * wide, r - 0.8, 0.76)], { color: '#ff9aa3', width: 1.8, opacity: 0.9 });
  s.solid(rounded(-1.5, Z - 1.8, 3, 1.9, 0.85), 0.9, 6.4, c.blue, X);
  table(6.4, 6.4);
  // Near half of the table, in front of the ring
  s.solid(rounded(-1.6, Z - 2.7, 3.2, 0.9, 0.2), 0.9, 13, c.pale, X);
  s.box(8, -1.2, 4, 2.4, 0, Z - 2.7, c.steel);
  s.solid(rounded(-1.5, Z - 1.8, 3, 1.9, 0.85), 0.9, 6.4, c.blue, X);
  for (const y of [-0.75, 0.75]) s.solid(circle(y, Z - 1.15, 0.62, 40), 6.4, 11.4, c.blue, X);
  // Source
  const q = (a, d) => { const p = on(a, d); return [p[1], p[2]]; };
  s.solid([q(tilt - 0.17, r - 0.3), q(tilt + 0.17, r - 0.3), q(tilt + 0.15, r + 1.3), q(tilt - 0.15, r + 1.3)], 0, 1.4, c.red, X);
  // The ring turns
  const turn = range(33).map((i) => on(tilt - 0.35 - (i / 32) * 1, R + 0.9)); s.line(turn.slice(0, -1), { width: 5, opacity: 1 }); s.arrow(turn.at(-3), turn.at(-1), { color: '#ffffff', width: 5, head: 0.8 });
  return s.render({ margin: 65 });
}
