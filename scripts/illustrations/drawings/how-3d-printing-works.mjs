import { Scene, circle, curve, lift, palette as c, range, rect } from '../iso.mjs';

// A filament printer in the middle of a job: a spool feeds the print head, and the nozzle lays a red bead
// on top of a part made of thin stacked layers, with walls around an open grid of infill.
export default function () {
  const s = new Scene(), Y = { plane: 'y' };
  const LAYER = 0.55, N = 9, Z = 2.4, TOP = Z + N * LAYER; // top of the finished layers
  s.floor(-22, -20, 44, 40);
  s.shadow(lift(rect(-11, -8, 23, 17), 0), 0.6);
  // Base and build plate
  s.box(-11, -8.5, 22, 17, 0, 1.4, c.deep);
  for (const i of range(3)) s.ball([-7 + i * 1.6, 8.6, 0.7], 0.34, c.pale);
  // Two posts behind the plate
  for (const x of [-10.6, 9.2]) { s.box(x, -8, 1.4, 1.4, 1.4, 15, c.steel); s.line([[x + 0.7, -6.59, 1.8], [x + 0.7, -6.59, 14.6]], { opacity: 0.7 }); }
  s.box(-8.2, -5.8, 16.4, 12.6, 1.4, Z, c.steel);
  s.line(lift(rect(-7.6, -5.2, 15.2, 11.4), Z + 0.02), { close: true, opacity: 0.6 });

  // The part: one slab for each finished layer
  const x0 = -5.5, y0 = -3.6, w = 11, d = 8, wall = 0.7;
  s.shadow(lift(rect(x0 + 0.4, y0 + 0.4, w, d), Z + 0.02), 0.45);
  for (const i of range(N - 1)) s.box(x0, y0, w, d, Z + i * LAYER, Z + (i + 1) * LAYER, i % 2 ? c.pale : c.steel);
  const z = TOP - LAYER;
  // The last finished layer, seen from above: a dark inside, a grid of infill and the walls around it
  s.flat(lift(rect(x0, y0, w, d), z + 0.01), '#0b2a57');
  const inside = rect(x0 + wall, y0 + wall, w - 2 * wall, d - 2 * wall);
  for (const i of range(5)) s.box(x0 + wall + 1.2 + i * 1.75, y0 + wall, 0.3, d - 2 * wall, z, TOP, c.blue, { lines: 0.5 });
  for (const i of range(3)) s.box(x0 + wall, y0 + wall + 1.3 + i * 1.75, w - 2 * wall, 0.3, z, TOP, c.blue, { lines: 0.5 });
  s.solid(rect(x0, y0, w, d), z, TOP, c.pale, { holes: [inside], lines: 0.9 });

  // The new layer: red bead along the back and left walls, then along the front, up to the nozzle
  const nx = 1.6, ny = y0 + d - wall / 2, up = TOP + LAYER;
  const red = (x, y, bw, bd) => s.box(x, y, bw, bd, TOP, up, c.red, { lines: 0.6 });
  red(x0, y0, w, wall);
  red(x0, y0 + wall, wall, d - 2 * wall);
  red(x0, y0 + d - wall, nx - x0, wall);

  // Beam that carries the head, in front of the posts
  s.box(-11.2, -6.6, 22.4, 1.2, 11.4, 13, c.blue);
  for (const dz of [11.9, 12.5]) s.line([[-10.8, -5.39, dz], [10.8, -5.39, dz]], { opacity: 0.55 });
  s.box(-11.2, -8.2, 22.4, 1.8, 15, 16, c.deep);
  // Arm that reaches from the beam to the head
  s.box(nx - 0.8, -5.4, 1.6, ny + 4.2, 11.6, 12.8, c.steel);
  // Nozzle: tip on the bead, then the hot block and its cooling fins
  s.cone(nx, ny, 0.18, up, 0.62, up + 0.8, c.steel);
  s.box(nx - 0.85, ny - 0.85, 1.7, 1.7, up + 0.8, up + 1.9, c.steel);
  s.cone(nx, ny, 0.45, up + 1.9, 0.45, up + 2.4, c.pale);
  for (const i of range(4)) s.cone(nx, ny, 1.15, up + 2.4 + i * 0.5, 1.15, up + 2.65 + i * 0.5, c.pale);
  // Head body with its fan
  const h = up + 4.4;
  s.box(nx - 1.8, ny - 1.6, 3.6, 3, h, h + 3.4, c.blue);
  for (const r of [1.25, 0.8, 0.35]) s.line(circle(nx, h + 1.7, r, 40).map(([u, v]) => [u, ny + 1.42, v]), { close: true, width: 2 });

  // Spool on the right post, and the filament that runs from it to the head
  const sx = 12.4, sz = 16, sy = -7;
  s.box(9.4, -7.8, 3.2, 1, 14.6, 15.6, c.steel);
  s.solid(circle(sx, sz, 3.4), sy - 1.5, sy - 1.1, c.steel, Y);
  s.solid(circle(sx, sz, 2.8), sy - 1.1, sy + 1.1, c.blue, Y);
  s.solid(circle(sx, sz, 3.4), sy + 1.1, sy + 1.5, c.steel, { ...Y, holes: range(5).map((i) => circle(sx + 2.1 * Math.cos((i * 2 * Math.PI) / 5), sz + 2.1 * Math.sin((i * 2 * Math.PI) / 5), 0.75, 32)) });
  s.solid(circle(sx, sz, 0.8), sy + 1.5, sy + 2, c.navy, Y);
  s.tube(curve([sx - 2.4, sy + 0.4, sz + 2.2], [6, -4, 24], [nx, ny, 19], [nx, ny - 0.1, h + 3.4]), 0.22, c.pale);
  return s.render({ margin: 80, shift: [20, 10] });
}
