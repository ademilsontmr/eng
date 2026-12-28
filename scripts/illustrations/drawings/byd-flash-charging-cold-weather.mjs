import { Scene, circle, curve, lift, onX, onY, palette as c, range, rect } from '../iso.mjs';
import { CAR_WIDTH, car, rounded, scatter, seenAt } from '../parts.mjs';

// Fast charging in the snow: a battery in the station feeds the charger, and a red cable the car.
export default function () {
  const s = new Scene(), P = { plane: 'y' }, snow = '#ffffff';
  s.loose(() => s.box(-20, -14, 40, 28, -0.7, 0, '#8fb2e6'));
  s.flat(lift(rect(-7.4, -4.4, 18.6, 9.6), 0.01), '#2f62ad', 0.75);
  // Station battery, with snow on its roof
  const x = -14.5, y = -10.5;
  s.shadow(lift(rect(x + 0.6, y + 0.6, 15, 5), 0), 0.45);
  s.box(x, y, 14.4, 4.6, 0, 0.5, c.deep); s.box(x + 0.3, y + 0.3, 13.8, 4, 0.5, 6.4, c.steel);
  for (const i of range(5)) { s.panel(onY(x + 0.7 + i * 2.65, y + 4.31, 1, 2.35, 4.9), i === 2 ? '#0d2f60' : '#7fa6e0'); if (i === 2) for (const k of range(5)) s.panel(onY(x + 0.95 + i * 2.65, y + 4.32, 1.3 + k * 0.92, 1.85, 0.65), '#4d8cf0'); }
  s.solid(rounded(x + 0.1, y + 0.1, 14.2, 4.4, 0.8), 6.4, 7.1, snow, { lines: 0.4 });
  // Charger
  s.tube([[-7.4, -6.2, 0.25], [-7.4, -4.6, 0.25], [-11, -4.6, 0.25], [-11, -3.4, 0.25]], 0.24, c.steel);
  s.shadow(lift(rect(-12.4, -3.4, 4, 5), 0), 0.5);
  s.box(-13, -4, 4, 4.4, 0, 0.6, c.steel); s.box(-12.5, -3.5, 3, 3.4, 0.6, 10, c.pale);
  s.panel(onY(-12.1, -0.09, 6.6, 2.2, 2.4), '#0d2f60'); s.panel([[-10.8, -0.08, 8.7], [-11.6, -0.08, 7.6], [-11.05, -0.08, 7.6], [-11.3, -0.08, 6.9], [-10.4, -0.08, 8], [-10.95, -0.08, 8]], '#ff5a68', 0);
  s.panel(onX(-9.49, -3, 1.6, 2.4, 3), '#4d8cf0');
  s.solid(rounded(-12.8, -3.8, 3.6, 4, 0.8), 10, 10.8, snow, { lines: 0.4 });
  car(s);
  // Snow on the roof of the car and around it
  s.solid(rounded(-2.3, -2, 3, 4, 0.7), 5.7, 6.15, snow, { lines: 0.4 });
  s.solid([[4.9, 3.55], [8.2, 3.08], [8.1, 3.4], [7, 3.75], [5.1, 3.95]], -2, 2, snow, { ...P, lines: 0.4 });
  s.solid(circle(-4.7, 3, 0.42, 40), CAR_WIDTH, CAR_WIDTH + 0.12, c.pale, P); s.solid(circle(-4.7, 3, 0.34, 40), CAR_WIDTH + 0.1, CAR_WIDTH + 1.2, c.red, P);
  s.tube(curve([-10.6, 0, 4.4], [-10.4, 6, -1.6], [-5.2, 7.4, -1], [-4.7, CAR_WIDTH + 1.2, 3]), 0.34, c.red);
  s.box(-11, -0.1, 0.9, 0.5, 3.9, 5, c.deep);
  // Snowflake on the ground and flakes in the air
  const flake = (X, Y, r, w) => { for (const i of range(6)) { const a = (i * Math.PI) / 3 + Math.PI / 6, at = (d, t = 0) => seenAt(X + d * Math.cos(a) + t * Math.cos(a + 0.95), Y + d * Math.sin(a) + t * Math.sin(a + 0.95)), an = (d, t) => seenAt(X + d * Math.cos(a) + t * Math.cos(a - 0.95), Y + d * Math.sin(a) + t * Math.sin(a - 0.95)); s.line([at(0), at(r)], { width: w, opacity: 0.95 }); s.line([at(r * 0.55, r * 0.36), at(r * 0.55), an(r * 0.55, r * 0.36)], { width: w, opacity: 0.95 }); } };
  flake(9.6, -9, 2.4, 5.5); flake(14.4, -5, 1.4, 3.5); flake(5, -12, 1.2, 3.5);
  s.loose(() => scatter(70).forEach(([u, v], i) => s.raw(`<circle cx="${(u * 40 - 20).toFixed(2)}" cy="${(v * 25 - 14).toFixed(2)}" r="${0.1 + (i % 4) * 0.05}" fill="#fff" fill-opacity=".85"/>`)));
  return s.render({ margin: 75 });
}
