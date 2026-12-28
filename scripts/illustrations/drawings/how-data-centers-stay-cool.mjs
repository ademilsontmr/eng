import { Scene, lift, onX, onY, palette as c, range, rect } from '../iso.mjs';
import { slab } from '../parts.mjs';

// Two rows of servers face each other, the front one cut short. Cool air, in white, goes in between them and hot air, in red, leaves at the back, towards the cooling unit.
export default function () {
  const s = new Scene(), H = 8.4;
  s.floor(-16, -13, 32, 27);
  const row = (y, n, front) => {
    s.shadow(lift(rect(-10.6, y + 0.4, n * 3.4, 3.6), 0), 0.55);
    for (const i of range(n)) {
      const x = -11 + i * 3.4; s.box(x, y, 3.2, 3.4, 0, H, c.blue);
      for (const k of range(9)) { s.panel(onY(x + 0.3, y + 3.41, 0.5 + k * 0.86, 2.6, 0.62), front ? (k % 3 === 1 ? '#0f3468' : '#1a4f9c') : '#0f3468', 0.6); if (front) for (const m of range(3)) s.flat(onY(x + 0.5 + m * 0.35, y + 3.42, 0.7 + k * 0.86, 0.2, 0.2), '#e3edfc'); else for (const m of range(5)) s.line([[x + 0.6 + m * 0.5, y + 3.42, 0.58 + k * 0.86], [x + 0.6 + m * 0.5, y + 3.42, 1.04 + k * 0.86]], { opacity: 0.5, width: 1.4 }); }
    }
  };
  row(-10.4, 5, true);
  // Cold aisle: a pale floor with slots, and arrows into both rows
  s.flat(lift(rect(-11, -6.8, 17, 5.2), 0.02), '#cfe3ff', 0.75);
  for (const i of range(16)) s.line([[-10.4 + i * 1.06, -6.4, 0.03], [-10.4 + i * 1.06, -2, 0.03]], { color: c.deep, opacity: 0.55, width: 2 });
  for (const i of range(5)) s.arrow([-9.4 + i * 3.4, -4, 0.6], [-9.4 + i * 3.4, -5.9, 2.4], { color: '#ffffff', width: 6, head: 0.9 });
  row(-1.6, 3, false);
  // Hot air behind the front row
  for (const i of range(3)) { const x = -9.4 + i * 3.4; for (const z of [2.2, 5.2]) { s.line([[x, 2, z], [x, 3.4, z], [x, 4, z + 0.5]], { color: '#f0384b', width: 7, opacity: 1 }); s.arrow([x, 4, z + 0.5], [x, 4.1, z + 1.5], { width: 7, head: 0.95 }); } }
  // Cooling unit: a coil with a fan, water in and out
  slab(s, 9, -9, 6, 14.6, 0.7, c.deep);
  s.box(9.6, -8.4, 4.8, 13.4, 0.7, 7, c.steel);
  for (const y of [-6.7, -0.1]) { s.panel(onX(14.41, y - 1.1, 1.3, 5.3, 5), '#0d2f60', 0.8); for (const i of range(9)) s.line([[14.42, y - 0.8 + i * 0.6, 1.6], [14.42, y - 0.8 + i * 0.6, 6]], { opacity: 0.7, width: 2.4, color: '#9cc0f5' }); }
  s.tube([[11, 4.8, 5.4], [11, 8.6, 5.4], [11, 8.6, 0.3], [11, 13.6, 0.3]], 0.36, c.red);
  s.tube([[13.2, 4.8, 3], [13.2, 7.4, 3], [13.2, 7.4, 0.3], [13.2, 13.6, 0.3]], 0.36, c.pale);
  return s.render({ margin: 55 });
}
