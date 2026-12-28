import { Scene, circle, curve, lift, onY, palette as c, range, rect } from '../iso.mjs';

// Software agents, drawn as small robots, hold a wedding on top of the chip they were asked to work on. The heart is red.
export default function () {
  const s = new Scene(), P = { plane: 'y' };
  s.floor(-17, -16, 34, 33);
  // The chip, with its pins
  s.shadow(lift(rect(-11.4, -11.4, 25, 25), 0), 0.6);
  for (const i of range(13)) for (const [x, y, w, d] of [[-10.8 + i * 1.72, -13.4, 0.9, 26.8], [-13.4, -10.8 + i * 1.72, 26.8, 0.9]]) s.box(x, y, w, d, 0.2, 0.6, c.steel, { lines: 0.5 });
  s.box(-12, -12, 24, 24, 0.2, 1.6, c.deep); s.box(-10.6, -10.6, 21.2, 21.2, 1.6, 2, c.blue);
  const Z = 2;
  // Aisle
  s.flat(lift(rect(-1.8, -6, 3.6, 16.6), Z + 0.01), '#e3edfc', 0.85);
  // Robot seen from the front or from behind
  const robot = (x, y, k, color, { face = true, veil, tie } = {}) => {
    s.shadow(lift(circle(x + 0.3, y + 0.4, 1.1 * k), Z), 0.45);
    for (const e of [-0.6, 0.15]) s.box(x + e * k, y - 0.3 * k, 0.45 * k, 0.6 * k, Z, Z + 0.7 * k, c.steel);
    s.box(x - 0.9 * k, y - 0.6 * k, 1.8 * k, 1.2 * k, Z + 0.7 * k, Z + 2.5 * k, color);
    for (const e of [-1.3, 0.9]) s.box(x + e * k, y - 0.3 * k, 0.4 * k, 0.6 * k, Z + 1 * k, Z + 2.3 * k, c.steel);
    const z = Z + 2.7 * k, f = y + 0.71 * k;
    s.box(x - 1.05 * k, y - 0.7 * k, 2.1 * k, 1.4 * k, z, z + 1.6 * k, color);
    if (face) { s.panel(onY(x - 0.8 * k, f, z + 0.3 * k, 1.6 * k, 1 * k), '#0d2f60', 0.6); for (const e of [-0.4, 0.4]) s.flat(circle(x + e * k, z + 0.9 * k, 0.17 * k, 20).map(([u, v]) => [u, f + 0.01, v]), '#ffffff'); s.line(range(9).map((i) => { const a = Math.PI * (1.2 + (i / 8) * 0.6); return [x + 0.36 * k * Math.cos(a), f + 0.01, z + 0.78 * k + 0.3 * k * Math.sin(a)]; }), { width: 2, opacity: 1 }); }
    s.line([[x, y, z + 1.6 * k], [x, y, z + 2.2 * k]], { width: 2.5 }); s.ball([x, y, z + 2.3 * k], 0.18 * k, c.pale);
    if (tie) { const t = y + 0.62 * k, h = Z + 2.2 * k; s.flat([[x, h], [x - 0.42 * k, h + 0.24 * k], [x - 0.42 * k, h - 0.24 * k], [x, h], [x + 0.42 * k, h + 0.24 * k], [x + 0.42 * k, h - 0.24 * k]].map(([u, v]) => [u, t, v]), '#0a2247'); }
    if (veil) { s.panel([[x - 1.1 * k, y - 0.75 * k, z + 1.62 * k], [x + 1.1 * k, y - 0.75 * k, z + 1.62 * k], [x + 1.1 * k, y + 0.3 * k, z + 1.62 * k], [x - 1.1 * k, y + 0.3 * k, z + 1.62 * k]], '#ffffff', 0.8); s.panel([[x + 1.07 * k, y - 0.75 * k, z + 1.62 * k], [x + 1.07 * k, y + 0.3 * k, z + 1.62 * k], [x + 1.5 * k, y + 0.1 * k, Z + 0.5 * k], [x + 1.5 * k, y - 1.2 * k, Z + 0.5 * k]], 'rgb(255 255 255 / .75)', 0.8); }
  };
  // Arch behind the couple, with flowers
  const arc = (r) => range(33).map((i) => { const a = Math.PI - (i / 32) * Math.PI; return [r * Math.cos(a), Z + 7 + r * Math.sin(a)]; });
  s.solid([[-4.9, Z], ...arc(4.9), [4.9, Z], [4.2, Z], ...arc(4.2).reverse(), [-4.2, Z]], -8, -7.2, c.pale, P);
  for (const i of range(15)) { const a = Math.PI - (i / 14) * Math.PI; s.ball([4.55 * Math.cos(a), -7, Z + 7 + 4.55 * Math.sin(a)], 0.42, i % 2 ? c.blue : c.steel); }
  s.solid([...curve([0, 7.2], [-3.4, 9.4], [-2.2, 11.7], [0, 10.3], 24), ...curve([0, 10.3], [2.2, 11.7], [3.4, 9.4], [0, 7.2], 24).slice(1, -1)].map(([u, v]) => [u, v + 1.4]), -7.8, -7.1, c.red, P);
  robot(-2.1, -4.6, 1.5, c.steel, { tie: true }); robot(2.1, -4.6, 1.5, c.pale, { veil: true });
  // Guests on both sides
  for (const y of [-1, 3.6, 8.2]) for (const x of [-8.6, -4.6, 4.6, 8.6]) robot(x, y, 1.15, (x + y) % 2 > 0.5 ? c.blue : c.steel, { face: false });
  return s.render({ margin: 65 });
}
