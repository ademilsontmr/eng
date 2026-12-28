import { Scene, circle, lift, palette as c, range, shade } from './iso.mjs';

const add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k);
const minus = (a, b) => add(a, b, -1);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const seen = (n) => n[0] + n[1] + n[2] > 1e-6;

// Banked corner of a race track, cut open to show the layers under the asphalt. The car is red.
export function bankedCorner() {
  const s = new Scene(), R = 7, WIDE = 8, STRAIGHT = 9, Z = 1.75, RISE = 3.6;
  s.floor(-19, -19, 35, 35);
  // Stations along the inner edge: a straight, a quarter turn and another straight. `n` points to the outside.
  const stations = [
    ...range(18).map((i) => ({ p: [-R, STRAIGHT * (1 - i / 18)], n: [-1, 0], h: 0.45 + 0.55 * (i / 18) })),
    ...range(49).map((i) => { const a = Math.PI + (i / 48) * (Math.PI / 2); return { p: [R * Math.cos(a), R * Math.sin(a)], n: [Math.cos(a), Math.sin(a)], h: 1 }; }),
    ...range(18).map((i) => ({ p: [(STRAIGHT * (i + 1)) / 18, -R], n: [0, -1], h: 1 })),
  ];
  // The slope grows towards the outside
  const at = (q, t, down = 0) => [q.p[0] + q.n[0] * WIDE * t, q.p[1] + q.n[1] * WIDE * t, Z - down + RISE * q.h * (0.45 * t + 0.55 * t * t)];
  const L = stations.length - 1, T = 10;

  s.shadow(lift([...stations.map((q) => q.p), ...[...stations].reverse().map((q) => [q.p[0] + q.n[0] * (WIDE + 1), q.p[1] + q.n[1] * (WIDE + 1)])], 0), 0.5);
  // Barrier and debris fence, square to the road, behind it
  const lean = (q, up, out = 0.25) => { const a = at(q, 0.95), b = at(q, 1), e = unit(minus(b, a)), side = [q.n[1], -q.n[0], 0], w = unit(cross(e, side)); return add(add(b, e, out), w[2] < 0 ? w.map((v) => -v) : w, up); };
  const fence = stations.slice(0, L - 11);
  for (const up of [1.7, 2.3, 2.9, 3.5]) s.line(fence.map((q) => lean(q, up)), { width: 1.1, opacity: 0.45 });
  for (const q of fence.filter((_, i) => i % 4 === 0)) s.line([lean(q, 0), lean(q, 3.6)], { width: 2.4, opacity: 0.85 });
  for (const i of range(fence.length - 1)) {
    const f = [lean(fence[i], -0.2), lean(fence[i + 1], -0.2), lean(fence[i + 1], 1.1), lean(fence[i], 1.1)];
    const fill = shade(c.pale, unit([-fence[i].n[0], -fence[i].n[1], 0.2]));
    s.raw(`<path d="${s.path(f)}" fill="${fill}" stroke="${fill}" stroke-width=".7" vector-effect="non-scaling-stroke"/>`);
  }
  s.line(fence.map((q) => lean(q, 1.1)), { width: 1.8 });

  // Layers from the bottom up. Each one stops before the layer below it, like a cut sample.
  const layers = [
    { from: Z, to: 1.25, end: L, color: c.navy },
    { from: 1.25, to: 0.9, end: L - 3, color: c.steel },
    { from: 0.9, to: 0.6, end: L - 6, color: c.blue },
    { from: 0.6, to: 0.35, end: L - 9, color: c.pale },
    { from: 0.35, to: 0, end: L - 12, color: c.deep },
  ];
  for (const { from, to, end, color } of layers) {
    const low = (q, t) => (from === Z ? [q.p[0] + q.n[0] * WIDE * t, q.p[1] + q.n[1] * WIDE * t, 0] : at(q, t, from));
    const across = range(T + 1).map((j) => j / T);
    for (const i of range(end)) for (const j of range(T)) {
      const [a, b] = [stations[i], stations[i + 1]], f = [at(a, j / T, to), at(b, j / T, to), at(b, (j + 1) / T, to), at(a, (j + 1) / T, to)];
      const n = unit(cross(minus(f[1], f[0]), minus(f[3], f[0]))), fill = shade(color, n[2] < 0 ? n.map((v) => -v) : n);
      s.raw(`<path d="${s.path(f)}" fill="${fill}" stroke="${fill}" stroke-width=".9" vector-effect="non-scaling-stroke"/>`);
    }
    for (const i of range(end)) {
      const [a, b] = [stations[i], stations[i + 1]], fill = shade(color, unit([-a.n[0], -a.n[1], 0]));
      s.raw(`<path d="${s.path([low(a, 0), low(b, 0), at(b, 0, to), at(a, 0, to)])}" fill="${fill}" stroke="${fill}" stroke-width=".7" vector-effect="non-scaling-stroke"/>`);
    }
    for (const [q, n] of [[stations[0], [0, 1, 0]], [stations[end], [1, 0, 0]]])
      s.panel([...across.map((t) => low(q, t)), ...[...across].reverse().map((t) => at(q, t, to))], shade(color, n), 0.85);
    const run = stations.slice(0, end + 1);
    s.line(run.map((q) => at(q, 0, to)), { width: 1.5 });
    s.line(run.map((q) => at(q, 1, to)), { width: 1.5 });
  }
  // Marks on the road
  const road = stations.slice(0, L - 11);
  for (const i of range(road.length - 1)) s.flat([at(road[i], 0.01), at(road[i + 1], 0.01), at(road[i + 1], 0.075), at(road[i], 0.075)], i % 4 < 2 ? '#f2f7ff' : c.blue);
  s.line(road.map((q) => at(q, 0.94)), { width: 3, opacity: 0.8 });
  for (const t of [0.35, 0.62]) s.line(road.map((q) => at(q, t)), { width: 1.3, opacity: 0.4, dash: '14 14' });

  // The car, in the axes of the road under it: u forward, v to the outside, w up
  const q = stations[43], t0 = 0.47, O = at(q, t0), V = unit(minus(at(q, t0 + 0.05), at(q, t0 - 0.05))), U = [-q.n[1], q.n[0], 0], Wv = cross(U, V), Up = Wv[2] < 0 ? Wv.map((x) => -x) : Wv, K = 1.28;
  const to = ([u, v, w]) => add(add(add(O, U, u * K), V, v * K), Up, w * K);
  const prism = (outline, lo, hi, place, color, lines = 0.85) => {
    const A = outline.map((p) => to(place(p, lo))), B = outline.map((p) => to(place(p, hi))), mid = [...A, ...B].reduce((m, p) => add(m, p, 1 / (2 * A.length)), [0, 0, 0]);
    const faces = [A, B, ...A.map((_, i) => { const j = (i + 1) % A.length; return [A[i], A[j], B[j], B[i]]; })];
    faces.forEach((f, i) => {
      let n = unit(cross(minus(f[1], f[0]), minus(f[2], f[1])));
      const centre = f.reduce((m, p) => add(m, p, 1 / f.length), [0, 0, 0]);
      if (n.reduce((d, x, k) => d + x * (centre[k] - mid[k]), 0) < 0) n = n.map((x) => -x);
      if (!seen(n)) return;
      const fill = shade(color, n), round = i > 1 && A.length > 12;
      s.raw(`<path d="${s.path(f)}" fill="${fill}" stroke="${round ? fill : '#f2f7ff'}" stroke-opacity="${round ? 1 : lines}" stroke-width="1.2" vector-effect="non-scaling-stroke"/>`);
    });
  };
  const top = ([u, v], w) => [u, v, w], side = ([u, w], v) => [u, v, w];
  const wheel = (u, v, r, wide) => () => { prism(circle(u, r, r, 36), v - wide / 2, v + wide / 2, side, '#1a3560'); prism(circle(u, r, r * 0.5, 28), v - wide / 2 - 0.02, v - wide / 2 - 0.01, side, c.steel); };
  s.shadow([[-2.9, -1.2, 0], [2.9, -1.2, 0], [2.9, 1.2, 0], [-2.9, 1.2, 0]].map(to), 0.55);
  // From the outside of the corner, which is farther away, to the inside
  const parts = [
    wheel(-1.85, 0.85, 0.42, 0.42), wheel(1.6, 0.85, 0.4, 0.36),
    () => prism([[-2.2, -0.22], [1.2, -0.3], [2.9, -0.13], [2.9, 0.13], [1.2, 0.3], [-2.2, 0.22]], 0.12, 0.34, top, c.red),
    () => prism([[-1.5, -0.7], [0.35, -0.72], [0.6, -0.5], [0.6, 0.5], [0.35, 0.72], [-1.5, 0.7], [-1.9, 0.4], [-1.9, -0.4]], 0.1, 0.48, top, c.red),
    () => prism([[-2.1, 0.34], [1.5, 0.34], [0.5, 0.6], [-0.35, 0.62], [-0.5, 0.98], [-0.8, 0.98]], -0.2, 0.2, side, c.red),
    () => prism([[-0.3, -0.17], [0.42, -0.15], [0.42, 0.15], [-0.3, 0.17]], 0.6, 0.64, top, '#0d2f60'),
    () => prism(circle(-0.08, 0, 0.17, 20), 0.62, 0.86, top, c.pale),
    () => prism([[2.55, -0.95], [3, -0.85], [3, 0.85], [2.55, 0.95]], 0.08, 0.16, top, c.pale),
    () => { for (const v of [0.7, -0.7]) prism([[-2.75, 0.3], [-2.2, 0.3], [-2.2, 1.02], [-2.75, 1.02]], v - 0.03, v + 0.03, side, c.pale); prism([[-2.7, -0.68], [-2.25, -0.68], [-2.25, 0.68], [-2.7, 0.68]], 0.86, 0.95, top, c.pale); },
    wheel(-1.85, -0.85, 0.42, 0.42), wheel(1.6, -0.85, 0.4, 0.36),
  ];
  for (const draw of parts) draw();
  return s.render({ margin: 50 });
}
