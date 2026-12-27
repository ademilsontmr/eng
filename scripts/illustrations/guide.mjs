import { Scene, around, circle, gear, lift, palette as c, range, rect } from './iso.mjs';

// Gearbox in exploded view: housing, gears and cover on one axis
export function howThingsWork() {
  const s = new Scene();
  s.floor(-12, -12, 24, 24);
  const body = (r) => [[-r, -r + 1.4], [-r + 1.4, -r], [r - 1.4, -r], [r, -r + 1.4], [r, r - 1.4], [r - 1.4, r], [-r + 1.4, r], [-r, r - 1.4]];
  const bolts = [[-5, -5], [5, -5], [-5, 5], [5, 5]].map(([x, y]) => circle(x, y, 0.45, 32));
  const axis = (x, y, z0, z1) => s.line([[x, y, z0], [x, y, z1]], { dash: '9 8', opacity: 0.75 });
  s.shadow(lift(rect(-5.4, -5.4, 12.6, 12.6), 0), 0.65);
  s.solid(body(6), 0, 0.8, c.deep);
  s.solid(body(6), 0.8, 3, c.blue, { holes: [circle(0, 0, 4.5), ...bolts] });
  for (const [x, y] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) axis(x, y, 3, 17.5);
  s.solid(circle(0, 0, 0.75), 0.8, 5, c.steel);
  axis(0, 0, 5, 6);
  s.solid(gear(0, 0, 26, 0.3), 6, 7.3, c.pale, { holes: [circle(0, 0, 0.75), ...around(0, 0, 2.3, 6, 0.65)] });
  axis(0, 0, 7.3, 9);
  s.solid(gear(0, 0, 12, 0.36, 0.1), 9, 10.7, c.red, { holes: [circle(0, 0, 0.75)] });
  axis(0, 0, 10.7, 17.5);
  s.solid(body(6), 17.5, 18.6, c.blue, { holes: bolts });
  s.solid(circle(0, 0, 2.4), 18.6, 19.4, c.pale, { holes: [circle(0, 0, 1)] });
  return s.render({ margin: 36 });
}

// Model of an atom on a stand
export function science() {
  const s = new Scene(), Z = 8.4, R = 6.8;
  s.floor(-12, -12, 24, 24);
  s.shadow(lift(circle(1.2, 1.2, 4.4), 0), 0.6);
  s.solid(circle(0, 0, 3.8), 0, 0.8, c.deep); s.solid(circle(0, 0, 2.6), 0.8, 1.5, c.blue); s.solid(circle(0, 0, 0.35), 1.5, Z - 1, c.steel);
  // Screen-plane axes, so the three orbits look like the familiar symbol
  const u = [0.7071, -0.7071, 0], v = [-0.4082, -0.4082, 0.8165], n = [0.5774, 0.5774, 0.5774];
  const orbit = (k) => range(121).map((i) => {
    const t = (i / 120) * 2 * Math.PI, a = (k * Math.PI) / 3 + Math.PI / 6, p = R * Math.cos(t), q = R * 0.36 * Math.sin(t), w = R * 0.93 * Math.sin(t);
    const x = p * Math.cos(a) - q * Math.sin(a), y = p * Math.sin(a) + q * Math.cos(a);
    return [0, 1, 2].map((j) => u[j] * x + v[j] * y - n[j] * w + (j === 2 ? Z : 0));
  });
  const orbits = range(3).map(orbit), color = [c.blue, c.pale, c.steel];
  orbits.forEach((o, k) => s.tube(o.slice(0, 61), 0.17, color[k]));
  const core = [[-0.8, -0.8, -0.5], [0.7, -0.9, -0.3], [-0.9, 0.7, -0.3], [0, 0, 1.1], [0.9, 0.1, 0.5], [0.1, 0.9, 0.5], [0.7, 0.7, -0.6]];
  core.forEach(([x, y, z], i) => s.ball([x, y, z + Z], 1, i % 2 ? c.pale : c.red));
  orbits.forEach((o, k) => s.tube(o.slice(60), 0.17, color[k]));
  orbits.forEach((o, k) => s.ball(o[[76, 104, 90][k]], 0.62, c.blue));
  return s.render({ margin: 36 });
}

// Graduation cap on a stack of books
export function degrees() {
  const s = new Scene();
  s.floor(-13, -12, 26, 24);
  s.shadow(lift(rect(-6.4, -5.2, 14.6, 12), 0), 0.6);
  const book = (x, y, w, d, z, h, color) => {
    s.box(x, y, w, d, z, z + 0.3, color);
    s.box(x + 0.2, y + 0.2, w - 0.6, d - 0.6, z + 0.3, z + h - 0.3, c.pale);
    for (const i of range(4)) { const t = z + 0.3 + ((h - 0.6) * (i + 1)) / 5; s.line([[x + 0.2, y + d - 0.4, t], [x + w - 0.4, y + d - 0.4, t], [x + w - 0.4, y + 0.2, t]], { color: c.deep, width: 1, opacity: 0.4 }); }
    s.box(x, y, w, d, z + h - 0.3, z + h, color);
  };
  book(-7.2, -5.6, 14, 11, 0, 2.2, c.deep);
  book(-6, -5, 12.6, 10, 2.2, 2, c.blue);
  book(-6.6, -4.6, 12, 9.4, 4.2, 1.8, c.steel);
  s.shadow(lift(circle(0.6, 0.7, 3.6), 6.01), 0.5);
  s.solid(circle(-0.4, 0, 3.1), 6, 8.6, c.deep);
  s.shadow(lift(rect(-4.6, -4.4, 9.4, 9.4), 8.61), 0.2);
  s.box(-5.6, -5.2, 10.4, 10.4, 8.6, 9.1, c.blue);
  s.solid(circle(-0.4, 0, 0.5, 40), 9.1, 9.45, c.red);
  s.tube([[-0.4, 0, 9.35], [4.75, 2.6, 9.25], [4.95, 2.6, 8.8], [4.95, 2.6, 6.4]], 0.14, c.red);
  s.cone(4.95, 2.6, 0.55, 4.5, 0.25, 6.5, c.red);
  return s.render({ margin: 36 });
}

// A balance: one large unit equals several small ones. The beam runs across the picture.
export function unitConverter() {
  const s = new Scene(), T = 11.4, A = 5.6;
  s.floor(-11, -11, 22, 22);
  s.shadow(lift(rect(-2.4, -2.4, 6.4, 6.4), 0), 0.6);
  for (const k of [-A, A]) s.shadow(lift(circle(k + 0.6, 0.6 - k, 3.2), 0), 0.4);
  s.box(-3, -3, 6, 6, 0, 0.9, c.deep); s.box(-2, -2, 4, 4, 0.9, 1.5, c.blue);
  s.solid(circle(0, 0, 0.55), 1.5, T, c.steel);
  s.solid([[-A - 0.6, A + 0.1], [-A - 0.1, A + 0.6], [A + 0.6, -A - 0.1], [A + 0.1, -A - 0.6]], T, T + 0.8, c.blue);
  s.solid(circle(0, 0, 0.95), T - 0.4, T + 1.5, c.pale); s.ball([0, 0, T + 2], 0.65, c.red);
  const pan = (k, load) => {
    s.solid(circle(k, -k, 3.2), 2.6, 3.2, c.pale);
    load(k, -k);
    for (const a of [-0.25, 0.5, 0.75].map((t) => t * Math.PI - (t === 0.5 ? Math.PI * 1.25 : 0))) s.line([[k, -k, T], [k + 3 * Math.cos(a), -k + 3 * Math.sin(a), 3.2]], { width: 2, opacity: a < -1 ? 0.5 : 0.9 });
  };
  pan(-A, (x, y) => { s.solid(circle(x, y, 1.6), 3.2, 5.7, c.red); s.solid(circle(x, y, 0.6), 5.7, 6.2, c.red); s.solid(circle(x, y, 0.95), 6.2, 6.8, c.red); });
  pan(A, (x, y) => { for (const [u, v, z] of [[-1.5, -1.5, 0], [0.1, -1.5, 0], [-1.5, 0.1, 0], [0.1, 0.1, 0], [-0.7, -0.7, 1.4]]) s.box(x + u, y + v, 1.4, 1.4, 3.2 + z, 4.6 + z, c.blue); });
  return s.render({ margin: 36 });
}

// An open dictionary and three letter blocks
export function glossary() {
  const s = new Scene();
  s.floor(-14, -12, 28, 25);
  s.shadow(lift(rect(-9, -7.4, 19.4, 11.4), 0), 0.6);
  s.box(-9.8, -8, 19.6, 11, 0, 0.35, c.deep);
  // Page blocks, thicker at the spine
  const page = (k) => range(21).map((i) => { const t = i / 20; return [k * 9.2 * t, 0.9 + 1.35 * Math.sin(Math.PI * (0.18 + 0.72 * t)) ** 0.8]; });
  const top = (k, x) => { const t = Math.abs(x) / 9.2; return 0.9 + 1.35 * Math.sin(Math.PI * (0.18 + 0.72 * t)) ** 0.8 + 0.02; };
  for (const k of [-1, 1]) {
    s.solid([[0, 0.35], ...page(k), [k * 9.2, 0.35]], -7.5, 2.5, c.pale, { plane: 'y', lines: 0.5 });
    // Smooth page surface
    s.panel([...page(k).map(([x, z]) => [x, -7.5, z]), ...page(k).reverse().map(([x, z]) => [x, 2.5, z])], '#f1f6ff', 0.8);
    const row = (y, a, b, opt) => s.line(range(13).map((i) => { const x = k * (a + ((b - a) * i) / 12); return [x, y, top(k, x)]; }), opt);
    for (const i of range(11)) {
      const y = -6.5 + i * 0.8, head = i % 4 === 0;
      row(y, k < 0 ? (head ? 5 : 1.3) : 1.3, k < 0 ? 8.2 : head ? 4.4 : 8.2, { color: head ? c.red : c.deep, width: head ? 6 : 3, opacity: head ? 1 : 0.5 });
    }
  }
  s.line([[0, -7.5, top(1, 0)], [0, 2.5, top(1, 0)]], { color: c.deep, width: 3, opacity: 0.7 });
  // Letter blocks
  const letters = { A: [[[0.2, 0.15], [0.5, 0.85], [0.8, 0.15]], [[0.32, 0.4], [0.68, 0.4]]], B: [[[0.28, 0.5], [0.62, 0.5], [0.74, 0.6], [0.74, 0.75], [0.62, 0.85], [0.28, 0.85], [0.28, 0.15], [0.66, 0.15], [0.78, 0.25], [0.78, 0.4], [0.62, 0.5]]], C: [[[0.78, 0.72], [0.64, 0.85], [0.38, 0.85], [0.24, 0.7], [0.24, 0.3], [0.38, 0.15], [0.64, 0.15], [0.78, 0.28]]] };
  const S = 3.4;
  [['A', -8.6, c.red], ['B', -3.6, c.blue], ['C', 1.4, c.steel]].forEach(([l, x, color]) => {
    const y = 5.2;
    s.shadow(lift(rect(x + 0.7, y + 0.6, S, S), 0), 0.55);
    s.box(x, y, S, S, 0, S, color);
    for (const p of letters[l]) s.line(p.map(([u, v]) => [x + u * S, y + S + 0.01, v * S]), { color: '#ffffff', width: 13, opacity: 1 });
  });
  return s.render({ margin: 36 });
}
