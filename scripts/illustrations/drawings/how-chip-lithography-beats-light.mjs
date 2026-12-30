import { Scene, circle, lift, palette as c, range, shade } from '../iso.mjs';

// Tilted light crosses a striped mask; a lens, cut open, brings two beams back together on a wafer and prints fine stripes.
export default function () {
  const s = new Scene(), K = Math.SQRT1_2;
  // u runs across the screen, v comes towards the viewer
  const P = (u, v, z) => [(u + v) * K, (v - u) * K, z];
  const poly = (pts, color, n, line = 0.85) => s.raw(`<path d="${s.path(pts)}" fill="${shade(color, n)}" stroke="#f2f7ff" stroke-opacity="${line}" stroke-width="1.3" vector-effect="non-scaling-stroke"/>`);
  const skin = (pts, color, n) => { const f = shade(color, n); s.raw(`<path d="${s.path(pts)}" fill="${f}" stroke="${f}" stroke-width=".8" vector-effect="non-scaling-stroke"/>`); };
  const LEFT = [0, 1, 0], RIGHT = [1, 0, 0], TOP = [0, 0, 1];

  s.floor(-11, -11, 22, 22);
  s.shadow(lift(circle(0.5, 0.5, 7.6), 0), 0.55);
  // Wafer with its grid of chips
  s.solid(circle(0, 0, 7.4, 96), 0, 0.55, c.steel);
  for (let x = -6; x < 6; x += 2) for (let y = -6; y < 6; y += 2) {
    if ([[x, y], [x + 1.8, y], [x, y + 1.8], [x + 1.8, y + 1.8]].every(([a, b]) => Math.hypot(a, b) < 7))
      s.panel([[x, y, 0.56], [x + 1.8, y, 0.56], [x + 1.8, y + 1.8, 0.56], [x, y + 1.8, 0.56]], c.blue, 0.7);
  }
  // The printed stripes, where the two beams meet
  s.panel([P(-1.7, -1.6, 0.6), P(1.7, -1.6, 0.6), P(1.7, 1.8, 0.6), P(-1.7, 1.8, 0.6)], c.navy, 0.9);
  for (const i of range(7)) { const u = -1.5 + i * 0.46; s.flat([P(u, -1.4, 0.62), P(u + 0.23, -1.4, 0.62), P(u + 0.23, 1.6, 0.62), P(u, 1.6, 0.62)], '#f2f7ff'); }

  // Posts behind that carry the lens and the mask
  for (const u of [-6.3, 6.3]) s.solid(circle(...P(u, -1.2, 0).slice(0, 2), 0.3, 24), 0.55, 11.4, c.deep);

  // Lens: the back half, cut through the middle
  const R = 5.3, ZL = 6, H = 1.35, E = 0.28;
  const h = (r) => E + H * (1 - (r / R) ** 2);
  const at = (r, a, side) => P(r * Math.cos(a), -r * Math.sin(a), ZL + side * h(r));
  const N = 36, M = 10;
  // Rim
  for (const i of range(N)) {
    const a = (i / N) * Math.PI, b = ((i + 1) / N) * Math.PI;
    const nx = (Math.cos(a) + Math.sin(a) * -1) * K, ny = (-Math.cos(a) - Math.sin(a)) * K;
    if (nx + ny > -0.2) skin([at(R, a, -1), at(R, b, -1), at(R, b, 1), at(R, a, 1)], c.blue, [Math.max(0, nx), Math.max(0, ny), 0.2]);
  }
  for (let j = M - 1; j >= 0; j--) for (const i of range(N)) {
    const a = (i / N) * Math.PI, b = ((i + 1) / N) * Math.PI, r0 = (R * j) / M, r1 = (R * (j + 1)) / M;
    skin([at(r0, a, 1), at(r1, a, 1), at(r1, b, 1), at(r0, b, 1)], c.blue, [0.1 * (j / M), 0.25 * (j / M), 1 - 0.25 * (j / M)]);
  }
  s.line(range(N + 1).map((i) => at(R, (i / N) * Math.PI, 1)), { width: 1.8 });
  const us = range(41).map((i) => -R + (i * 2 * R) / 40);
  poly([...us.map((u) => P(u, 0, ZL + h(Math.abs(u)))), ...[...us].reverse().map((u) => P(u, 0, ZL - h(Math.abs(u))))], c.pale, LEFT);

  // Ring that holds the lens
  for (const sgn of [-1, 1]) poly([P(sgn * R, 0.02, ZL - 0.55), P(sgn * 6.6, 0.02, ZL - 0.55), P(sgn * 6.6, 0.02, ZL + 0.55), P(sgn * R, 0.02, ZL + 0.55)], c.steel, LEFT);

  // Mask: a glass plate with opaque stripes, its front half removed
  const ZM = 11.4, W = 4.2, D = 3.6;
  const plate = (u0, u1, v0, v1, z0, z1, color) => {
    poly([P(u0, v1, z0), P(u1, v1, z0), P(u1, v1, z1), P(u0, v1, z1)], color, LEFT);
    poly([P(u0, v0, z1), P(u1, v0, z1), P(u1, v1, z1), P(u0, v1, z1)], color, TOP);
  };
  for (const sgn of [-1, 1]) plate(sgn < 0 ? -6.7 : W, sgn < 0 ? -W : 6.7, -1.6, 0, ZM - 0.35, ZM + 0.2, c.deep);
  plate(-W, W, -D, 0, ZM - 0.25, ZM + 0.1, c.pale);
  for (const i of range(10)) { const u = -W + 0.35 + i * 0.8; plate(u, u + 0.4, -D + 0.35, 0, ZM + 0.1, ZM + 0.24, c.navy); }

  // Beams, drawn on the cut face
  const band = (a, b, w, color, opacity) => s.flat([P(a[0] - w, 0.05, a[1]), P(a[0] + w, 0.05, a[1]), P(b[0] + w, 0.05, b[1]), P(b[0] - w, 0.05, b[1])], color, opacity);
  const beam = (path, w = 0.34) => {
    for (let i = 1; i < path.length; i++) band(path[i - 1], path[i], w, c.red, 0.92);
    s.line(path.map(([u, z]) => P(u, 0.06, z)), { color: '#ffc2c8', width: 2.2, opacity: 0.95 });
  };
  const source = [-3.7, 15.5], mask = [0, ZM];
  beam([source, mask], 0.5);
  beam([mask, [3.7, 7.1], [3.55, 4.9], [0, 0.65]]);
  beam([mask, [-3.7, 7.1], [-3.55, 4.9], [0, 0.65]]);
  // The other side beam misses the lens
  s.line([P(0.4, 0.06, ZM - 0.4), P(8.4, 0.06, 8.1)], { color: c.red, width: 6, opacity: 1, dash: '12 12' });

  // Lamp housing, aimed along the tilt
  const dir = [3.7 / 5.5, -4.1 / 5.5], nor = [-dir[1], dir[0]];
  const q = (along, across) => [source[0] + dir[0] * along + nor[0] * across, source[1] + dir[1] * along + nor[1] * across];
  const box = (outline, color) => {
    const front = outline.map(([u, z]) => P(u, 0.8, z)), back = outline.map(([u, z]) => P(u, -0.8, z));
    outline.forEach((_, i) => { const j = (i + 1) % outline.length, mid = (outline[i][1] + outline[j][1]) / 2, avg = outline.reduce((m, p) => m + p[1], 0) / outline.length; if (mid > avg + 0.05) skin([front[i], front[j], back[j], back[i]], color, TOP); });
    poly(front, color, LEFT);
  };
  box([q(-2.1, -0.9), q(-0.3, -0.9), q(-0.3, 0.9), q(-2.1, 0.9)], c.steel);
  box([q(-0.3, -0.65), q(0.3, -0.65), q(0.3, 0.65), q(-0.3, 0.65)], c.blue);

  return s.render({ margin: 75 });
}
