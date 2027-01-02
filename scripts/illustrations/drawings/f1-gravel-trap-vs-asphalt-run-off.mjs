import { Scene, circle, lift, rect, shade, palette as c, range } from '../iso.mjs';
import { scatter } from '../parts.mjs';

// The outside of a corner, cut open: an asphalt run-off and a gravel trap side by side between
// the track (front) and the barrier (back). A red race car has ploughed into the gravel.
// x runs along the barrier, y from the barrier towards the track, z up. The cut face is at x = X1.
export default function () {
  const s = new Scene();
  const X0 = 0, MID = 11, X1 = 27, BACK = 0, BED = 3, END = 18, TRACK = 20, FRONT = 27, BASE = -4;
  const STONES = ['#dbe7fa', '#a9c3ea', '#c3d6f3', '#8fb0e4'];
  const flat = (x0, x1, y0, y1, z) => lift(rect(x0, y0, x1 - x0, y1 - y0), z);
  s.floor(-4, -4, 37, 36, BASE);
  s.shadow(flat(X0, X1 + 1.5, BACK, FRONT + 1.5, BASE), 0.55);

  // The soil under everything
  s.box(X0, BACK, X1 - X0, FRONT - BACK, BASE, -2.6, c.navy);
  // Under the asphalt side and the track: sub-base, then asphalt
  s.box(X0, BACK, MID, END, -2.6, -0.7, c.deep);
  s.box(X0, BACK, MID, END, -0.7, 0, '#3d6fc4');
  // Behind and in front of the gravel bed
  s.box(MID, BACK, X1 - MID, BED - BACK, -2.6, 0, c.deep);

  // The trench of the gravel bed, seen in the cut: shallow at the track side, then full depth
  const floorZ = (y) => (y > END - 5 ? -2.4 * Math.max(0.12, (END - y) / 5) : -2.4);
  const trench = [[BED, 0], [BED, -2.4], [END - 5, -2.4], [END, -0.3], [END, 0]];
  s.solid([[BED, -2.6], [END, -2.6], [END, -0.3], [END - 5, -2.4], [BED, -2.4]], MID, X1, c.deep, { plane: 'x' });
  s.solid(trench, MID, X1, '#5c86cc', { plane: 'x' });
  // Stones on the cut face
  for (let iy = 0, y = BED + 0.4; y < END - 0.2; y += 0.62, iy++)
    for (let z = floorZ(y) + 0.3, iz = 0; z < -0.2; z += 0.55, iz++)
      s.panel(circle(y + (iz % 2) * 0.3, z, 0.3, 10).map(([v, w]) => [X1 + 0.01, v, w]), STONES[(iy + iz * 2) % 4], 0.5);
  // Drain pipe below the bed
  s.panel(circle(6, -3.25, 0.55, 24).map(([v, w]) => [X1 + 0.02, v, w]), c.pale, 0.9);
  s.panel(circle(6, -3.25, 0.32, 24).map(([v, w]) => [X1 + 0.02, v, w]), '#041631', 0.7);

  // Verge and track across the front
  s.box(X0, END, X1 - X0, TRACK - END, -2.6, 0, c.steel);
  s.box(X0, TRACK, X1 - X0, FRONT - TRACK, -2.6, -1.4, c.deep);
  s.box(X0, TRACK, X1 - X0, FRONT - TRACK, -1.4, -0.7, '#3d6fc4');
  s.box(X0, TRACK, X1 - X0, FRONT - TRACK, -0.7, 0, '#17386c');
  s.flat(flat(X0, X1, TRACK + 0.25, TRACK + 0.65, 0.01), '#f2f7ff');
  for (let x = X0 + 1; x < X1 - 2; x += 5) s.flat(flat(x, x + 2.5, 23.3, 23.7, 0.01), '#f2f7ff', 0.7);
  for (let x = X0, i = 0; x < X1; x += 1.5, i++) s.flat(flat(x, Math.min(X1, x + 1.5), TRACK - 0.9, TRACK, 0.02), i % 2 ? '#f2f7ff' : c.blue);

  // Surface of the gravel bed: many small stones
  s.flat(flat(MID, X1, BED, END, 0), '#6f98d8');
  scatter(1500).map(([a, b]) => [MID + 0.3 + a * (X1 - MID - 0.6), BED + 0.3 + b * (END - BED - 0.6)])
    .sort((p, q) => p[0] + p[1] - q[0] - q[1])
    .forEach(([x, y], i) => s.panel(circle(x, y, 0.2 + (i % 3) * 0.04, 8).map(([u, v]) => [u, v, 0.03]), STONES[i % 4], 0.3));
  s.line([[MID, BACK, 0], [MID, END, 0]], { width: 2 });

  // Skid marks of a braking car on the asphalt side
  for (const x of [4, 7]) s.line(range(13).map((i) => [x - 0.9 * (1 - i / 12) ** 2, 9 + i * 0.8, 0.03]), { width: 5, color: '#041631', opacity: 0.75 });

  // Barrier: two rows of stacked tyres along the back
  for (const y of [0.7, 2.0]) for (let x = X0 + 0.8 + (y > 1 ? 0.65 : 0); x < X1 - 0.5; x += 1.3)
    for (const z of [0, 0.55, 1.1]) s.solid(circle(x, y, 0.65, 20), z, z + 0.5, z === 0.55 ? c.blue : '#2b5aa8', { holes: [circle(x, y, 0.28, 14)] });

  // Furrows ploughed by the red car
  for (const x of [17.4, 20.6]) {
    s.line([[x, END - 0.2, 0.05], [x, 10.5, 0.05]], { width: 13, color: '#1f58b0', opacity: 0.95 });
    for (const d of [-0.55, 0.55]) s.line([[x + d, END - 0.2, 0.07], [x + d, 10.5, 0.07]], { width: 3, opacity: 0.85 });
  }

  // Open-wheel race cars, nose towards the barrier
  const race = (cx, cy, color, sunk) => {
    const z = -sunk;
    const wheel = (dx, dy) => {
      const x = cx + dx, y = cy + dy, r = 0.9;
      const ring = circle(y, r + z, r, 28).map(([v, w]) => [v, Math.max(w, 0)]);
      s.solid(ring, x - 0.42, x + 0.42, '#102b55', { plane: 'x' });
      s.panel(circle(y, Math.max(r + z, 0.5), 0.42, 20).map(([v, w]) => [x + 0.43, v, w]), c.steel);
    };
    const body = (pts, lo, hi, col) => s.solid(pts.map(([dx, dy]) => [cx + dx, cy + dy]), Math.max(0.05, lo + z), hi + z, col);
    s.shadow(flat(cx - 1.9, cx + 2.1, cy - 3.6, cy + 3.4, 0.04), 0.45);
    body(rect(-1.9, -3.9, 3.8, 0.8), 0.35, 0.6, c.pale); // front wing
    wheel(-1.7, -2.1);
    body([[-0.25, -3.6], [0.25, -3.6], [0.55, -1], [-0.55, -1]], 0.45, 1.05, color);
    wheel(1.7, -2.1);
    wheel(-1.7, 1.9);
    body([[-0.55, -1.1], [0.55, -1.1], [1.2, 0], [1.2, 2.2], [0.5, 3], [-0.5, 3], [-1.2, 2.2], [-1.2, 0]], 0.35, 1.25, color);
    body(rect(-0.38, -0.7, 0.76, 1), 1.25, 1.3, '#0d2f60');
    s.ball([cx, cy - 0.15, 1.55 + z], 0.42, c.pale);
    body(rect(-0.4, 0.35, 0.8, 1.9), 1.25, 1.85, color);
    wheel(1.7, 1.9);
    for (const dx of [-1.25, 1.05]) body(rect(dx, 2.9, 0.2, 0.8), 0.7, 2, c.pale);
    body(rect(-1.35, 3, 2.7, 0.65), 1.9, 2.1, c.pale); // rear wing
  };
  race(5.5, 8.5, c.pale, 0);
  race(19, 9.2, c.red, 0.5);
  // Stones piled against the sunk wheels and thrown aside
  scatter(46).forEach(([a, b], i) => {
    const x = 16.2 + a * 5.8, y = b < 0.5 ? 6.6 + b * 1.2 : 10.6 + (b - 0.5) * 1.4;
    if (Math.abs(x - 19) > 1.1) s.ball([x, y, 0.15], 0.17 + (i % 3) * 0.05, STONES[i % 4], 0.4);
  });
  return s.render({ margin: 75 });
}
