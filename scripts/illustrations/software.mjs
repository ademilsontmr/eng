import { Scene, circle, lift, onX, onY, palette as c, range, rect, shade } from './iso.mjs';

const bracket = [[-6, -4], [3, -4], ...range(25).map((i) => { const a = -Math.PI / 2 + (i / 24) * Math.PI; return [3 + 4 * Math.cos(a), 4 * Math.sin(a)]; }), [-6, 4]];
// A part rising out of its own drawing. The dimension being edited is red.
export function cadSoftware() {
  const s = new Scene();
  s.floor(-14, -12, 28, 24);
  s.shadow(lift(rect(-10.4, -8.4, 22, 18), 0), 0.6);
  s.box(-11, -9, 22, 18, 0, 0.3, c.pale);
  const ink = { color: c.deep, opacity: 0.9, width: 2.2 }, Z = 0.31;
  for (const i of range(21)) s.line([[-10 + i, -8, Z], [-10 + i, 8, Z]], { color: c.blue, opacity: 0.18 });
  for (const i of range(17)) s.line([[-10, -8 + i, Z], [10, -8 + i, Z]], { color: c.blue, opacity: 0.18 });
  s.line(lift(rect(-10, -8, 20, 16), Z), { ...ink, close: true });
  s.line(lift(bracket, Z), { ...ink, close: true, width: 3 });
  s.line(lift(circle(3, 0, 1.9), Z), { ...ink, close: true });
  s.line([[-8, 0, Z], [8.6, 0, Z]], { ...ink, dash: '16 6 3 6', width: 1.6 }); s.line([[3, -5.4, Z], [3, 5.4, Z]], { ...ink, dash: '16 6 3 6', width: 1.6 });
  s.line([[-6, 4.2, Z], [-6, 7, Z]], { ...ink, width: 1.5 }); s.line([[7, 0.2, Z], [7, 7, Z]], { ...ink, width: 1.5 });
  s.arrow([0.5, 6.5, Z], [6.2, 6.5, Z]); s.arrow([0.5, 6.5, Z], [-5.2, 6.5, Z]);
  const H = 7;
  for (const [x, y] of [[-6, -4], [-6, 4], [3, 4], [7, 0]]) s.line([[x, y, Z], [x, y, H]], { dash: '7 7', color: c.deep, opacity: 0.75 });
  s.raw('<g>'); s.solid(bracket, H, H + 1.6, c.blue, { holes: [circle(3, 0, 1.5), circle(-4.4, -2.5, 0.55, 40), circle(-4.4, 2.5, 0.55, 40)] });
  s.solid(circle(3, 0, 2.7), H + 1.6, H + 3.6, c.blue, { holes: [circle(3, 0, 1.5)] });
  s.box(-2.8, -0.5, 3.2, 1, H + 1.6, H + 3, c.blue); s.raw('</g>');
  s.line([[3, 0, H + 3.6], [3, 0, H + 7]], { dash: '16 6 3 6', opacity: 0.8 });
  return s.render({ margin: 35 });
}

const mix = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
/** Stress scale: low is dark blue, high is red. */
export const heat = (t) => { const stops = ['#1f58b0', '#4d8cf0', '#e3edfc', '#ff9aa3', '#f0384b'], x = Math.min(0.999, Math.max(0, t)) * 4, i = Math.floor(x); return mix(stops[i], stops[i + 1], x - i); };
/** Loaded beam fixed at its left end, drawn as a finite element mesh. */
export function beam(s, x0, L, y0, B, z0, H, sag, nx, ny, nz) {
  const p = (i, j, k) => { const u = i / nx; return [x0 + L * u, y0 + (B * j) / ny, z0 + (H * k) / nz - sag * u * u * (1.5 - 0.5 * u)]; };
  const stress = (i, k) => (1 - (i + 0.5) / nx) * Math.abs((k + 0.5) / nz - 0.5) * 2;
  const cell = (q, t, n) => { s.flat(q, shade(heat(t), n)); s.line(q, { close: true, opacity: 0.75, width: 1.2 }); };
  for (let i = 0; i < nx; i++) {
    for (let k = 0; k < nz; k++) cell([p(i, ny, k), p(i + 1, ny, k), p(i + 1, ny, k + 1), p(i, ny, k + 1)], stress(i, k), [0, 1, 0]);
    for (let j = 0; j < ny; j++) cell([p(i, j, nz), p(i + 1, j, nz), p(i + 1, j + 1, nz), p(i, j + 1, nz)], 1 - (i + 0.5) / nx, [0, 0, 1]);
  }
  for (let j = 0; j < ny; j++) for (let k = 0; k < nz; k++) cell([p(nx, j, k), p(nx, j + 1, k), p(nx, j + 1, k + 1), p(nx, j, k + 1)], 0, [1, 0, 0]);
  return p(nx, ny / 2, nz);
}
// Finite element analysis of a loaded beam: red marks the highest stress.
export function simulationSoftware() {
  const s = new Scene();
  s.floor(-15, -8, 32, 16);
  s.shadow(lift(rect(-9, -1.6, 21, 5), 0), 0.5);
  s.box(-12.5, -5, 2.5, 10, 0, 13, c.steel);
  for (const y of [-4, 3.4]) for (const z of [1.4, 11]) s.solid(circle(y + 0.3, z, 0.4, 32), -10, -9.75, c.pale, { plane: 'x' });
  // Unloaded shape, dashed
  const L = 21, box = [[-10, 2.2, 6], [-10 + L, 2.2, 6], [-10 + L, 2.2, 9.6], [-10, 2.2, 9.6]];
  s.line([[-10 + L, -2.2, 9.6], [-10, -2.2, 9.6]], { dash: '9 8', opacity: 0.6 });
  const tip = beam(s, -10, L, -2.2, 4.4, 6, 3.6, 3.6, 18, 4, 4);
  s.line(box, { dash: '9 8', opacity: 0.75, close: true }); s.line([[-10 + L, 2.2, 9.6], [-10 + L, -2.2, 9.6]], { dash: '9 8', opacity: 0.75 });
  s.arrow([tip[0] - 0.8, tip[1], tip[2] + 6.4], [tip[0] - 0.8, tip[1], tip[2] + 1], { width: 9, head: 1.3 });
  // Color scale
  for (const i of range(10)) s.panel(lift(rect(-6 + i * 1.3, 6, 1.3, 1), 0.02), heat(i / 9.01), 0.7);
  return s.render({ margin: 40 });
}

/** Framed building, floor by floor. */
export function building(s, x, y, w, d, floors, h, { gap = 0, duct = true } = {}) {
  range(floors).forEach((f) => {
    const z = 0.5 + f * (h + 0.5 + gap);
    s.box(x, y, w, d, z - 0.5, z, c.steel);
    if (gap && f) for (const [a, b] of [[x, y + d], [x + w, y + d], [x + w, y]]) s.line([[a, b, z - 0.5 - gap], [a, b, z - 0.5]], { dash: '7 7', opacity: 0.7 });
    s.box(x + 0.3, y + 0.2, w - 0.6, 0.25, z, z + h, c.blue); s.box(x + 0.2, y + 0.45, 0.25, d - 0.8, z, z + h, c.blue);
    const nx = Math.max(2, Math.round(w / 4)), ny = Math.max(2, Math.round(d / 4));
    s.box(x + w * 0.5, y + 0.45, 0.2, d * 0.45, z, z + h, c.pale);
    const cols = range(nx + 1).flatMap((i) => range(ny + 1).map((j) => [x + 0.5 + (i * (w - 1.5)) / nx, y + 0.5 + (j * (d - 1.5)) / ny]));
    cols.sort((a, b) => a[0] + a[1] - b[0] - b[1]);
    const ductAt = duct && f === floors - 1;
    for (const [a, b] of cols) s.box(a, b, 0.5, 0.5, z, z + h, c.pale);
    if (ductAt) { s.box(x + 1.6, y + d * 0.62, w - 1.6 + 0.4, 0.9, z + h - 1.1, z + h - 0.3, c.red); }
    s.panel(onY(x + 0.3, y + d - 0.2, z, w - 0.6, h * 0.42), 'rgb(138 184 255 / .38)', 0.6);
    s.panel(onX(x + w - 0.2, y + 0.3, z, d - 0.6, h * 0.42), 'rgb(77 140 240 / .38)', 0.6);
  });
}
// Building model taken apart by floor. The duct run is red.
export function bimSoftware() {
  const s = new Scene();
  s.floor(-13, -11, 26, 22);
  s.shadow(lift(rect(-7.4, -5.4, 17, 13), 0), 0.6);
  building(s, -8, -6, 16, 12, 3, 3.4, { gap: 2.4 });
  return s.render({ margin: 30 });
}

// Caliper measuring a nut, with a calculator. The measured part is red.
export function engineeringTools() {
  const s = new Scene();
  s.floor(-14, -11, 29, 23);
  // Calculator
  s.shadow(lift(rect(-9.6, -7.8, 8.4, 12), 0), 0.6);
  s.box(-10.4, -8.6, 8, 11.6, 0, 1.3, c.blue);
  s.box(-9.7, -7.9, 6.6, 2.6, 1.3, 1.5, c.navy);
  s.line(range(34).map((k) => [-9.3 + k * 0.175, -6.6 - 0.8 * Math.sin(k * 0.42), 1.51]), { color: '#ff6b78', width: 4, opacity: 1 });
  for (const i of range(4)) for (const j of range(5)) s.box(-9.7 + i * 1.72, -4.6 + j * 1.45, 1.35, 1.05, 1.3, 1.75, i === 3 && j === 4 ? c.red : i === 3 ? c.steel : c.pale);
  // Caliper
  const beamY = -5.2, T = 0.7;
  s.shadow(lift([[1.4, -5], [14, -5], [14, -2.4], [11, -2.4], [11, 3.6], [1.4, 3.6]], 0), 0.45);
  s.solid([[0.6, beamY], [14, beamY], [14, beamY + 1.8], [3, beamY + 1.8], [3, 0.6], [2.2, 3], [0.6, 3]], 0, T, c.steel);
  for (const i of range(42)) s.line([[3.4 + i * 0.25, beamY + 1.8, T + 0.01], [3.4 + i * 0.25, beamY + (i % 5 ? 1.35 : 0.9), T + 0.01]], { color: c.deep, opacity: 0.95, width: 1.6 });
  const hex = circle(5.3, 1.1, 2.3 / Math.cos(Math.PI / 6), 6).map(([x, y]) => { const a = Math.PI / 6, u = x - 5.3, v = y - 1.1; return [5.3 + u * Math.cos(a) - v * Math.sin(a), 1.1 + u * Math.sin(a) + v * Math.cos(a)]; });
  s.solid(hex, 0, 1.9, c.red, { holes: [circle(5.3, 1.1, 1.3)] });
  s.solid([[7.6, beamY - 0.5], [12, beamY - 0.5], [12, beamY + 2.6], [10.2, beamY + 2.6], [10.2, 3], [8.6, 3], [7.6, 0.6]], T, T + 0.75, c.pale);
  s.box(8.4, beamY - 0.1, 3, 1.5, T + 0.75, T + 0.95, c.navy);
  s.line(range(12).map((k) => [8.8 + k * 0.2, beamY + 0.65 + (k % 2 ? 0.3 : -0.3), T + 0.96]), { opacity: 0.9, width: 2 });
  // Steel ruler
  s.shadow(lift(rect(-8.4, 6, 19, 2.4), 0), 0.4);
  s.box(-9, 5.6, 19, 2.2, 0, 0.25, c.pale);
  for (const i of range(74)) s.line([[-8.7 + i * 0.25, 5.6, 0.26], [-8.7 + i * 0.25, 5.6 + (i % 10 ? (i % 5 ? 0.45 : 0.7) : 1.05), 0.26]], { color: c.deep, opacity: 0.95, width: 1.6 });
  return s.render({ margin: 40 });
}
