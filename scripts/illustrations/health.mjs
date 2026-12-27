import { Scene, circle, lift, palette as c, range, rect } from './iso.mjs';

// MRI scanner with its table. The coil that rests on the table is red.
export function scanner() {
  const s = new Scene(), X = { plane: 'x' }, Z = 6.2;
  s.floor(-13, -13, 33, 26);
  for (const i of range(6)) s.line([[-13 + i * 6, -13, 0.01], [-13 + i * 6, 13, 0.01]], { opacity: 0.12 });
  s.shadow(lift(rect(-8.4, -6.6, 11.6, 15), 0), 0.65);
  // Housing: a rounded block with the bore through it
  const corner = (y, z, a) => range(13).map((i) => { const t = a + (i / 12) * (Math.PI / 2); return [y + 2.6 * Math.cos(t), z + 2.6 * Math.sin(t)]; });
  const shell = (g) => [...corner(4.2 - g, 3 + g, -Math.PI / 2), ...corner(4.2 - g, 9.6 - g, 0), ...corner(-4.2 + g, 9.6 - g, Math.PI / 2), ...corner(-4.2 + g, 3 + g, Math.PI)];
  s.box(-8, -5.2, 9, 10.4, 0, 0.6, c.deep);
  s.solid(shell(0), -8.6, 1.2, c.blue, { ...X, holes: [circle(0, Z, 3.1)] });
  s.solid(shell(0.35), 1.2, 2, c.pale, { ...X, holes: [circle(0, Z, 3.1)] });
  s.line(circle(0, Z, 3.7).map(([y, z]) => [2.01, y, z]), { close: true, color: c.blue, width: 5, opacity: 0.9 });
  s.panel([[2.01, 4.4, 8.9], [2.01, 5.5, 8.9], [2.01, 5.5, 10], [2.01, 4.4, 10]], '#0d2f60');
  // Field lines around the magnet
  for (const r of [1.1, 1.9]) s.line(circle(0, Z, r).map(([y, z]) => [1.9, y, z + 0.4]), { close: true, dash: '7 7', opacity: 0.4 });
  // Table
  s.shadow(lift(rect(3, -1.7, 14, 4.6), 0), 0.6);
  s.box(6.4, -1.3, 7.6, 2.6, 0, 0.6, c.deep); s.box(7.6, -1, 5.2, 2, 0.6, 4.1, c.steel);
  s.box(2, -1.9, 15, 3.8, 4.1, 4.6, c.deep); s.box(2, -1.6, 14.6, 3.2, 4.6, 5.1, c.pale);
  s.box(13.4, -1.2, 2.4, 2.4, 5.1, 5.6, c.blue);
  // Receiver coil
  for (const i of range(4)) s.solid([...range(19).map((k) => { const t = (k / 18) * Math.PI; return [1.55 * Math.cos(t), 5.1 + 1.75 * Math.sin(t)]; }), ...range(19).map((k) => { const t = Math.PI - (k / 18) * Math.PI; return [1.15 * Math.cos(t), 5.1 + 1.35 * Math.sin(t)]; })], 5.2 + i * 1.1, 5.85 + i * 1.1, c.red, X);
  return s.render({ margin: 50 });
}
