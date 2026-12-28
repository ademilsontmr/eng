import { Scene, around, circle, link, palette as c, range, rect } from '../iso.mjs';
import { slab } from '../parts.mjs';

// Four of the main types: articulated at the back, Cartesian on the left, delta on the right and SCARA in front. Their tools are red.
export default function () {
  const s = new Scene(), D = 7.2, P = { plane: 'y' };
  s.floor(-16, -16, 32, 32);
  const tile = (x, y) => slab(s, x - 5.7, y - 5.7, 11.4, 11.4, 0.7, c.deep);
  // Articulated: every joint turns
  tile(-D, -D); {
    const x = -D - 2.2, y = -D, bar = (a, b, y0, y1, k) => s.solid(link(a, b), y + y0, y + y1, k, P), disc = (p, r, y0, y1, k) => s.solid(circle(...p, r), y + y0, y + y1, k, P);
    s.solid(circle(x, y, 2), 0.7, 1.2, c.steel); s.solid(circle(x, y, 1.5), 1.2, 2.4, c.blue);
    const A = [x, 3.4], B = [x - 0.6, 8], C = [x + 5.6, 8.4];
    disc(A, 1.1, -1, -0.5, c.blue); bar([...A, 0.95], [...B, 0.8], -0.5, 0.6, c.pale); disc(A, 1.1, 0.6, 1.1, c.blue);
    bar([...B, 1.05], [...C, 0.6], 0.6, 1.6, c.blue); disc(B, 0.6, 1.6, 1.85, c.steel); disc(C, 0.75, 0.5, 1.7, c.pale);
    s.solid(circle(C[0], y + 1.1, 0.42, 40), 6, 7.8, c.steel); s.cone(C[0], y + 1.1, 0.08, 4.4, 0.5, 6, c.red);
  }
  // Cartesian: straight rails in three directions
  tile(-D, D); {
    const x = -D, y = D;
    for (const [a, b] of [[-4.6, -4.6], [4, -4.6]]) s.box(x + a, y + b, 0.7, 0.7, 0.7, 7.4, c.steel);
    s.box(x - 4.6, y - 4.6, 0.7, 9.2, 7.4, 8.1, c.blue);
    s.box(x - 4.6, y + 3.9, 0.7, 0.7, 0.7, 7.4, c.steel);
    s.box(x - 4.6, y - 0.6, 9.3, 1.1, 8.1, 9, c.pale);
    s.box(x - 0.4, y + 0.5, 1.5, 0.7, 7.6, 9.6, c.blue); s.box(x + 0.05, y + 1.2, 0.6, 0.6, 3.6, 10.6, c.steel); s.cone(x + 0.35, y + 1.5, 0.08, 2.3, 0.5, 3.6, c.red);
    s.box(x + 4, y - 4.6, 0.7, 9.2, 7.4, 8.1, c.blue); s.box(x + 4, y + 3.9, 0.7, 0.7, 0.7, 7.4, c.steel);
  }
  // Delta: three light arms hang from a fixed frame
  tile(D, -D); {
    const x = D, y = -D, T = 10.6, low = 4;
    for (const [a, b] of [[-4.8, -4.8], [4.2, -4.8], [-4.8, 4.2]]) s.box(x + a, y + b, 0.6, 0.6, 0.7, T, c.steel);
    const arms = range(3).map((i) => { const a = Math.PI / 4 + Math.PI + (i * 2 * Math.PI) / 3, q = (r, z) => [x + r * Math.cos(a), y + r * Math.sin(a), z]; return { d: Math.cos(a) + Math.sin(a), go: () => { s.tube([q(1.5, T - 0.2), q(4.1, T - 2)], 0.34, c.blue); s.ball(q(4.1, T - 2), 0.34, c.steel); s.tube([q(4.1, T - 2), q(0.8, low + 0.2)], 0.15, c.pale); } }; }).sort((m, n) => m.d - n.d);
    arms.slice(0, 1).forEach((a) => a.go());
    s.cone(x, y, 0.08, low - 1.5, 0.45, low - 0.2, c.red); s.solid(circle(x, y, 1.1), low - 0.2, low + 0.25, c.pale);
    arms.slice(1).forEach((a) => a.go());
    s.box(x + 4.2, y + 4.2, 0.6, 0.6, 0.7, T, c.steel);
    s.solid(rect(x - 4.8, y - 4.8, 9.6, 9.6), T, T + 0.6, c.blue, { holes: [rect(x - 3.9, y - 3.9, 3.4, 7.8), rect(x + 0.5, y - 3.9, 3.4, 7.8)] }); s.solid(circle(x, y, 1.3), T + 0.6, T + 1.1, c.pale);
  }
  // SCARA: two joints that swing flat, and a tool that goes up and down
  tile(D, D); {
    const x = D - 3, y = D + 1.6, E = [x + 3, y - 4.6], W = [x + 6.4, y - 2];
    s.solid(circle(x, y, 1.7), 0.7, 1.2, c.steel, { holes: around(x, y, 1.4, 6, 0.13) }); s.solid(circle(x, y, 1.15), 1.2, 5, c.blue);
    s.cone(...W, 0.08, 1.7, 0.45, 2.9, c.red); s.solid(circle(...W, 0.32, 32), 2.9, 6.6, c.steel);
    s.solid(link([...E, 1.05], [x, y, 1.3]), 5, 6.1, c.pale);
    s.solid(link([...E, 1.2], [...W, 0.95]), 6.1, 7.5, c.blue); s.solid(circle(...W, 0.32, 32), 7.5, 9.2, c.steel); s.solid(circle(...E, 0.6), 7.5, 7.8, c.steel);
  }
  return s.render({ margin: 60 });
}
