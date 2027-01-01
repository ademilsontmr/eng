import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';
import { rounded } from '../parts.mjs';

// A phone cut open: its pouch cell is puffed with gas and pushes the screen up off the frame.
export default function () {
  const s = new Scene();
  s.floor(-30, -30, 80, 72);
  const L = 22, D = 12, P = { plane: 'y' };

  // Phone body: a shallow tray with rounded corners and low walls
  s.shadow(lift(rounded(0.8, 0.8, L, D, 1.8), 0), 0.6);
  s.solid(rounded(0, 0, L, D, 1.8), 0, 0.8, c.steel);
  s.solid(rounded(0, 0, L, D, 1.8), 0.8, 1.2, c.steel, { holes: [rounded(0.6, 0.6, L - 1.2, D - 1.2, 1.3)] });

  // Height of the swollen cell along x, from x0 to x1
  const x0 = 2.4, x1 = 19, base = 0.8;
  const top = (x, k = 1) => { const t = (x - x0) / (x1 - x0); return base + 0.5 + k * 3.4 * Math.sin(Math.PI * Math.min(1, Math.max(0, t))) ** 0.75; };
  const dome = (k) => [[x0, base], [x1, base], ...range(41).map((i) => { const x = x1 - (i / 40) * (x1 - x0); return [x, top(x, k)]; })];
  s.solid(dome(1), 1.2, D - 0.9, c.blue, P);

  // The cut face: wrapper, gas space and the stacked layers
  const y = D - 0.89;
  const inner = (k, lo) => [...range(41).map((i) => { const x = x0 + 0.5 + (i / 40) * (x1 - x0 - 1); return [x, y, Math.max(lo, top(x, k) - 0.35)]; })];
  s.panel([[x0 + 0.5, y, base + 0.25], [x1 - 0.5, y, base + 0.25], ...inner(1, base + 0.3).reverse()], '#0d2f60', 0.9);
  // Layers of the electrodes at the bottom, bent a little by the gas
  range(5).forEach((n) => {
    const z = base + 0.42 + n * 0.26;
    const pts = range(31).map((i) => { const x = x0 + 1.2 + (i / 30) * (x1 - x0 - 2.4); return [x, y + 0.01, z + 0.25 * Math.sin(Math.PI * (i / 30))]; });
    s.line(pts, { color: n % 2 ? c.pale : c.blue, width: 3.4, opacity: 1 });
  });
  // Gas bubbles
  for (const [x, z, r] of [[5.4, 2.85, 0.28], [7, 3.25, 0.45], [8.7, 3, 0.26], [9.4, 3.85, 0.32], [12.5, 3.75, 0.3], [13.7, 3.2, 0.5], [15.5, 3.1, 0.34], [16.7, 2.5, 0.22], [8, 3.9, 0.2], [15, 2.4, 0.2]]) {
    s.panel(circle(x, z, r, 32).map(([u, v]) => [u, y + 0.02, v]), '#a9c3ea', 0.9);
    s.flat(circle(x - r * 0.3, z + r * 0.3, r * 0.28, 16).map(([u, v]) => [u, y + 0.03, v]), '#ffffff');
  }
  // The gas pushes up
  s.arrow([10.9, y + 0.05, 2.5], [10.9, y + 0.05, 3.9], { width: 8, head: 0.8 });

  // Side buttons and the charging port
  for (const [x, w] of [[6, 2.6], [9.6, 2.6], [15, 1.6]]) s.box(x, D, w, 0.22, 0.2, 0.62, c.pale);
  s.panel([[L + 0.02, 5, 0.2], [L + 0.02, 7.4, 0.2], [L + 0.02, 7.4, 0.72], [L + 0.02, 5, 0.72]], '#0a2247', 0.8);

  // The screen, a flat plate cut to show the cell: it rests on the bulge and has left the frame on the right
  const end = L + 0.4, z = (x) => 2.3 + 0.24 * x;
  s.solid([[0, z(0)], [end, z(end)], [end, z(end) + 0.75], [0, z(0) + 0.75]], -0.1, 5.4, c.deep, P);
  s.panel([[0.6, 0.5, z(0.6) + 0.76], [end - 0.6, 0.5, z(end - 0.6) + 0.76], [end - 0.6, 4.8, z(end - 0.6) + 0.76], [0.6, 4.8, z(0.6) + 0.76]], '#0d2f60', 0.8);
  s.panel(circle(end - 1.6, 2.6, 0.36, 24).map(([u, v]) => [u, v, z(u) + 0.78]), '#4d8cf0', 0.9);
  s.line([[3, 4, z(3) + 0.77], [9, 1.4, z(9) + 0.77]], { color: c.steel, width: 5, opacity: 0.35 });
  // The gap that has opened between screen and frame
  s.arrow([L + 0.9, 3, 1.6], [L + 0.9, 3, 6.4], { width: 7, head: 0.9 });
  return s.render({ margin: 80, shift: [40, 20] });
}
