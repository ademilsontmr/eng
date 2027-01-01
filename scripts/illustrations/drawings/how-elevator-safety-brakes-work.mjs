import { Scene, circle, lift, palette as c, range } from '../iso.mjs';

// An elevator car whose ropes have broken: red wedges under it grip the two guide rails,
// and the governor rope that triggered them runs beside the car.
const R = Math.SQRT1_2;
/** u runs across the picture, v towards the viewer, z up. */
const at = (u, v, z) => [(u + v) * R, (v - u) * R, z];
const plan = (u0, u1, v0, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(([u, v]) => at(u, v, 0).slice(0, 2));
const face = (pts, v) => pts.map(([u, z]) => at(u, v, z));
const quad = (u0, u1, z0, z1, v) => face([[u0, z0], [u1, z0], [u1, z1], [u0, z1]], v);
const ring = (u, z, r, v, n = 48) => face(circle(u, z, r, n), v);

export default function () {
  const s = new Scene();
  const box = (u0, u1, v0, v1, z0, z1, color, opt) => s.solid(plan(u0, u1, v0, v1), z0, z1, color, opt);
  const FOOT = -8;
  s.loose(() => box(-19, 19, -11, 9, FOOT - 0.8, FOOT, c.navy));
  s.shadow(plan(-7.5, 7.5, -3, 4.5).map(([x, y]) => [x, y, FOOT]), 0.65);

  // Buffers in the pit
  for (const u of [-3.2, 3.2]) {
    box(u - 1, u + 1, -1, 1, FOOT, FOOT + 0.7, c.steel);
    s.line(range(15).map((i) => at(u + (i % 2 ? 0.75 : -0.75), 0.8, FOOT + 0.8 + i * 0.16)), { width: 3, color: c.pale });
    box(u - 0.9, u + 0.9, -0.9, 0.9, FOOT + 3.1, FOOT + 3.5, c.steel);
  }

  // Guide rails, with their wall brackets
  for (const u of [-8.4, 8.4]) {
    for (const z of [-5.5, 3, 12, 20]) box(u - 0.9, u + 0.9, -2.2, -0.6, z, z + 0.45, c.blue);
    box(u - 0.8, u + 0.8, -0.7, -0.25, FOOT, 22, c.steel);
    box(u - 0.26, u + 0.26, -0.25, 0.8, FOOT, 22, c.pale);
  }

  // Broken hoist ropes: the torn ends hang apart
  for (const [i, u] of [-0.9, 0, 0.9].entries()) {
    const top = 16.9 + [0.5, -0.2, 0.3][i], low = 15.1 + [-0.2, 0.4, 0][i];
    s.line([at(u, 0, 22), at(u + 0.05, 0, top)], { width: 4, color: c.pale });
    // Torn strands, uneven, bent out to the sides
    for (const [d, l, bend] of [[-0.55, 0.7, -0.3], [-0.2, 1.15, 0.1], [0.15, 0.5, -0.1], [0.5, 0.9, 0.35]]) {
      s.line([at(u + 0.05, 0, top), at(u + d * 0.6, 0, top - l * 0.55), at(u + d * 0.6 + bend, 0, top - l)], { width: 1.8 });
      s.line([at(u * 1.5, 0, low), at(u * 1.5 - d * 0.6, 0, low + l * 0.55), at(u * 1.5 - d * 0.6 - bend, 0, low + l)], { width: 1.8 });
    }
  }

  // Car, open towards the viewer
  box(-6.6, 6.6, -3.2, 3.2, 0, 0.8, c.steel);
  s.panel(quad(-6.4, 6.4, 0.8, 11.8, -3), '#1b4a8f', 0.9);
  for (const u of [-3.2, 0, 3.2]) s.line(face([[u, 0.9], [u, 11.7]], -2.99), { opacity: 0.4 });
  s.line(face([[-6, 4.4], [6, 4.4]], -2.6), { width: 6, color: c.steel });
  s.panel(quad(3.9, 5.2, 4.9, 7.8, -2.9), c.steel);
  for (const i of range(6)) s.panel(ring(4.25 + (i % 2) * 0.6, 5.35 + Math.floor(i / 2) * 0.9, 0.2, -2.88, 16), c.navy, 0.4);
  // Passenger, a plain figure
  s.shadow(ring(0, 0, 0.01, 0), 0);
  s.flat(plan(-2.4, -0.4, -1, 1.2).map(([x, y]) => [x, y, 0.81]), '#041631', 0.35);
  s.cone(...at(-1.4, 0, 0).slice(0, 2), 0.95, 0.8, 0.6, 5.2, c.pale);
  s.ball(at(-1.4, 0, 6.35), 0.85, c.pale);
  // Posts, roof and rope hitch
  for (const u of [-6.6, 6.1]) box(u, u + 0.5, -3.2, -2.5, 0.8, 11.8, c.blue);
  for (const u of [-6.6, 6.1]) box(u, u + 0.5, 2.5, 3.2, 0.8, 11.8, c.blue);
  box(-6.6, 6.6, -3.2, 3.2, 11.8, 12.8, c.blue);
  box(-2.2, 2.2, -0.9, 0.9, 12.8, 13.8, c.steel);
  for (const [i, u] of [-0.9, 0, 0.9].entries()) {
    const low = 15.1 + [-0.2, 0.4, 0][i];
    s.line([at(u, 0, 13.8), at(u * 1.5, 0, low)], { width: 4, color: c.pale });
  }

  // Safety plank under the floor, then one gear on each rail, cut open
  box(-7, 7, -1.2, 1.4, -2.2, 0, c.blue);
  for (const side of [-1, 1]) {
    const u = (d) => side * (8.4 + d), V = 2.2;
    box(Math.min(u(-2.1), u(2.1)), Math.max(u(-2.1), u(2.1)), -0.2, 2, -4.6, 0.2, c.steel);
    s.panel(quad(u(-1.7), u(1.7), -4.2, -0.2, 2.02), '#0d2f60', 0.9);
    s.panel(quad(u(-0.28), u(0.28), -4.6, 0.2, 2.05), c.pale, 0.8);
    // Wedges: thin at the top, squeezed against the rail from both sides
    for (const k of [-1, 1]) {
      s.panel(face([[u(k * 0.28), -3.9], [u(k * 1.2), -3.9], [u(k * 0.55), -0.7], [u(k * 0.28), -0.7]], V), c.red, 0.95);
      // Spring behind the sloped track
      s.line(face([[u(k * 0.9), -3.8], [u(k * 1.55), -0.6]], V), { width: 3, color: c.pale });
      s.line(face(range(9).map((i) => [u(k * (i === 0 || i === 8 ? 1.25 : i % 2 ? 1.05 : 1.65)), -2.9 + i * 0.2]), V + 0.02), { width: 2.6, color: '#9cc0f5' });
    }
    for (const dz of [-4.4, 0]) for (const d of [-1.9, 1.9]) s.panel(ring(u(d), dz, 0.14, 2.03, 12), c.navy, 0.5);
  }

  // Governor: wheel at the top, thin rope loop, weighted pulley below, arm to the car
  const G = 13, V = 1.2;
  s.line([at(G - 1.55, V, -5.2), at(G - 1.55, V, 18)], { width: 2.6, color: c.pale });
  s.line([at(G + 1.55, V, -5.2), at(G + 1.55, V, 18)], { width: 2.6, color: c.pale });
  const wheel = (z, r) => { s.panel(ring(G, z, r, V - 0.3), c.navy); s.panel(ring(G, z, r - 0.1, V), c.steel, 0.95); s.panel(ring(G, z, r - 0.45, V + 0.01), c.blue); };
  box(G - 0.5, G + 0.5, -1, 0.6, 17, 19, c.blue);
  wheel(18, 1.85);
  for (const k of [-1, 1]) {
    s.line(face([[G, 18], [G + k * 0.9, 18 + k * 0.5]], V + 0.05), { width: 4, color: c.pale });
    s.panel(ring(G + k * 0.95, 18 + k * 0.52, 0.48, V + 0.1), c.pale, 0.9);
  }
  s.panel(ring(G, 18, 0.3, V + 0.15), c.navy);
  wheel(-5.2, 1.7);
  s.panel(ring(G, -5.2, 0.25, V + 0.1), c.navy);
  box(G - 0.7, G + 0.7, 0.2, 2, FOOT + 0.1, FOOT + 1.3, c.blue);
  s.line([at(G, V, -5.2), at(G, V, FOOT + 1.3)], { width: 5, color: c.steel });
  // The lever that the stopped rope tugs
  s.line([at(10.5, 2.1, -0.4), at(G - 1.55, V, 0.9)], { width: 7, color: c.steel });
  s.panel(ring(G - 1.55, 0.9, 0.4, V + 0.1), c.red, 0.9);
  return s.render({ margin: 45 });
}
