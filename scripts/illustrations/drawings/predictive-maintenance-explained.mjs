import { Scene, circle, gear, palette as c, range, rect } from '../iso.mjs';
import { rounded, slab } from '../parts.mjs';

// A motor turns a shaft. A sensor on the red bearing sends its vibration to a screen, where it grows.
export default function () {
  const s = new Scene(), X = { plane: 'x' }, P = { plane: 'y' }, Y = 4.2, Z = 4.4;
  s.floor(-17, -12, 34, 25);
  // Screen with the vibration, small at first and larger later
  slab(s, -8.4, -9.6, 17.4, 3, 0.7, c.deep);
  s.solid(rounded(-8, 1.4, 16.6, 10.2, 0.6), -8.8, -8, c.steel, P);
  const f = -7.99; s.panel(rounded(-7.4, 2, 15.4, 9, 0.4).map(([u, v]) => [u, f, v]), '#0d2f60', 0.6);
  for (const i of range(4)) s.line([[-7, f + 0.01, 3.4 + i * 2], [7.6, f + 0.01, 3.4 + i * 2]], { opacity: 0.18 });
  const wave = range(241).map((i) => { const t = i / 240; return [-7 + t * 14.6, f + 0.02, 6.5 + (0.28 + 2.9 * Math.max(0, t - 0.42) ** 1.25 * 2) * Math.sin(t * 92) * (0.75 + 0.25 * Math.sin(t * 31))]; });
  s.line(wave.slice(0, 125), { color: '#9cc0f5', width: 3.2, opacity: 1 }); s.line(wave.slice(124), { color: '#ff5a68', width: 3.6, opacity: 1 });
  s.tube([[2.9, 0.1, Z + 3.9], [2.9, 0.1, 0.2], [2.9, -6.6, 0.2]], 0.16, c.pale);
  // Bed, motor, shaft, bearing, wheel
  slab(s, -14.6, 0.6, 28.6, 7.4, 0.9, c.deep);
  s.box(-13, 1.8, 7.6, 4.8, 0.9, 1.5, c.steel);
  s.solid(gear(Y, Z, 32, 0.16), -13.2, -5.8, c.blue, X); s.box(-11, Y - 1, 3, 2, Z + 2.6, Z + 3.7, c.steel);
  s.solid(circle(Y, Z, 2.4), -5.8, -5.1, c.pale, X);
  s.solid(circle(Y, Z, 0.55), -5.1, 9, c.steel, X);
  s.solid(circle(Y, Z, 1.05), -2.8, -1.4, c.pale, X);
  // Bearing in its housing
  s.box(1.6, 1.6, 2.6, 5.2, 0.9, 1.6, c.steel);
  s.solid([[Y - 1.9, 1.6], [Y + 1.9, 1.6], ...range(25).map((i) => { const a = (i / 24) * Math.PI; return [Y + 1.9 * Math.cos(a), Z + 1.9 * Math.sin(a)]; })], 1.9, 3.9, c.red, X);
  s.solid(circle(Y, Z, 1.35), 3.9, 4.05, c.pale, X);
  for (const i of range(10)) s.solid(circle(Y + 0.95 * Math.cos(i * 0.628), Z + 0.95 * Math.sin(i * 0.628), 0.24, 24), 4.05, 4.2, c.steel, X);
  s.solid(circle(Y, Z, 0.55), 4.05, 9, c.steel, X);
  s.solid(circle(Y, Z, 3.3), 9, 10.4, c.blue, { ...X, holes: range(6).map((i) => circle(Y + 2 * Math.cos(i * 1.047), Z + 2 * Math.sin(i * 1.047), 0.62)) });
  s.solid(circle(Y, Z, 0.9), 10.4, 11, c.pale, X);
  // Sensor, its cable to the screen and the shaking around it
  s.solid(circle(2.9, Y, 0.75, 40), Z + 1.9, Z + 3.1, c.pale);
  s.tube([[2.9, Y, Z + 3.1], [2.9, Y, Z + 3.9], [2.9, 0.1, Z + 3.9]], 0.16, c.pale);
  for (const r of [2.7, 3.35]) for (const a0 of [0.45, 2.1]) s.line(range(13).map((i) => { const a = a0 + (i / 12) * 0.6; return [3.9, Y + r * Math.cos(a), Z + r * Math.sin(a)]; }), { color: '#ff8a95', width: 3.4, opacity: 0.9 });
  return s.render({ margin: 65 });
}
