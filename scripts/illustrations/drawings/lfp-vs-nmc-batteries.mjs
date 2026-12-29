import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';

// Two battery packs that hold the same energy on a balance: the LFP one has more cells and sinks, the NMC one rises.
export default function () {
  const s = new Scene();
  s.floor(-19, -19, 36, 36);
  // Ends of the beam: along (1, -1) the projection is flat on screen, so the tilt reads as it is.
  const D = 10, left = [-D, D, 5.2], right = [D, -D, 10.2], mid = [0, 0, 7.7];
  for (const [p, r] of [[left, 7.4], [right, 5.4]]) s.shadow(lift(circle(p[0], p[1], r), 0), 0.4);
  // Stand
  s.shadow(lift(circle(0.6, 0.6, 3.6), 0), 0.6);
  s.solid(circle(0, 0, 3.4), 0, 0.9, c.deep);
  s.cone(0, 0, 1.5, 0.9, 0.8, 7.4, c.steel);
  s.tube([left, right], 0.9, c.steel);
  s.ball(mid, 0.95, c.red);
  // Pointer, leaning to the heavy side
  s.line([mid, [-0.6, 0.6, 14.7]], { color: c.red, width: 6, opacity: 1 });
  s.ball([-0.6, 0.6, 14.7], 0.4, c.red);
  s.line(range(17).map((i) => { const a = -0.5 + (i / 16) * 1.0, t = 7.8 * Math.sin(a) * 0.577; return [t, -t, 7.7 + 7.8 * Math.cos(a)]; }), { color: c.pale, width: 2.5 });

  const pack = ([px, py, pz], cols, rows, color) => {
    const cw = 1.45, cd = 2.1, gap = 0.3, W = cols * (cw + gap) + 0.9, H = rows * (cd + gap) + 0.9, x = px - W / 2, y = py - H / 2, z = pz + 1.9;
    s.cone(px, py, 0.55, pz, 0.55, z - 0.6, c.steel);
    s.box(x - 0.5, y - 0.5, W + 1, H + 1, z - 0.6, z, c.pale);
    // Case: floor, then the two back walls, the cells, and low front walls
    s.box(x, y, W, H, z, z + 0.4, c.navy);
    s.box(x, y, W, 0.3, z + 0.4, z + 2.6, c.deep);
    s.box(x, y + 0.3, 0.3, H - 0.6, z + 0.4, z + 2.6, c.deep);
    for (const i of range(cols)) for (const j of range(rows)) {
      const u = x + 0.6 + i * (cw + gap), v = y + 0.6 + j * (cd + gap), top = z + 3.1;
      s.box(u, v, cw, cd, z + 0.4, top, color);
      for (const [dv, k] of [[0.3, c.navy], [1.35, c.steel]]) s.box(u + 0.45, v + dv, 0.55, 0.45, top, top + 0.3, k, { lines: 0.5 });
      s.line(lift(rect(u + 0.2, v + 0.95, cw - 0.4, 0.2), top + 0.01), { close: true, opacity: 0.5 });
    }
    s.box(x + W - 0.3, y, 0.3, H - 0.3, z + 0.4, z + 1.5, c.deep);
    s.box(x, y + H - 0.3, W, 0.3, z + 0.4, z + 1.5, c.deep);
  };
  pack(left, 5, 3, c.steel);
  pack(right, 3, 3, c.blue);
  return s.render({ margin: 70 });
}
