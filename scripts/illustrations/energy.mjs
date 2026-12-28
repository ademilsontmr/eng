import { Scene, palette as c, circle, project, rect, lift, onX, range, curve } from './iso.mjs';

// Offshore turbine on its foundation, seen above and below the water. The nacelle is red.
export function windPower() {
  const s = new Scene(), H = 18, z = H + 0.8, R = 11.5;
  s.floor(-13, -13, 26, 26, -6);
  s.shadow(lift(circle(0.8, 0.8, 3), -6), 0.6);
  // Foundation below the surface, seen through the water
  s.solid(circle(0, 0, 2.3), -6, -5.4, c.steel);
  s.cone(0, 0, 1.35, -5.4, 1.35, 0, c.steel);
  s.solid(rect(-12, -12, 24, 24), -6, 0, c.blue, { opacity: 0.4 });
  for (const [x, y, w] of [[-9, -7, 4], [-8, 6, 3.4], [4, -9, 4.4], [6, 5, 3.6], [-3, 9, 4], [7, -3, 3], [-10, 0, 3]]) s.line([[x, y, 0.02], [x + w, y, 0.02]], { opacity: 0.45, width: 2.4 });
  s.line(circle(0, 0, 2.1).map(([x, y]) => [x, y, 0.02]), { close: true, opacity: 0.6 });
  // Work platform and tower
  s.solid(circle(0, 0, 1.35), 0, 2, c.steel);
  s.solid(circle(0, 0, 2), 2, 2.4, c.blue);
  s.cone(0, 0, 1.1, 2.4, 0.6, H, c.pale);
  s.box(-2.9, -0.95, 5, 1.9, H, H + 2, c.red);
  const X = 2.1;
  const blade = (a) => [[0, -0.28], [0.12, -0.32], [0.25, -0.62], [0.6, -0.4], [1, -0.1], [1, 0.08], [0.6, 0.18], [0.12, 0.28], [0, 0.28]].map(([u, v]) => { const r = u * R, w = v * 1.8; return [r * Math.cos(a) - w * Math.sin(a), z + r * Math.sin(a) + w * Math.cos(a)]; });
  for (const i of range(3)) s.solid(blade(0.5 + (i * 2 * Math.PI) / 3), X + 0.3, X + 0.65, c.pale, { plane: 'x' });
  s.solid(circle(0, z, 1), X, X + 1.2, c.steel, { plane: 'x' });
  s.line(range(61).map((i) => [X + 0.5, R * Math.cos(i * 0.10472), z + R * Math.sin(i * 0.10472)]), { dash: '9 10', opacity: 0.4 });
  return s.render({ margin: 30 });
}

// Rows of tilted solar panels. One cell is red.
export function solarPower() {
  const s = new Scene();
  s.floor(-15, -13, 30, 26);
  const L = 22, D = 5, lo = 1, hi = 4.4;
  for (const [n, y] of [-10.5, -3, 4.5].entries()) {
    // The panel leans towards the viewer on the left: low edge in front
    const at = (u, v, up = 0) => [-11 + u * L, y + v * D, hi + (lo - hi) * v + up];
    s.shadow(lift(rect(-10.4, y + 0.6, L, D + 0.6), 0), 0.6);
    for (const u of [0.08, 0.36, 0.64, 0.92]) {
      s.box(-11 + u * L - 0.2, y + 0.7, 0.4, 0.4, 0, 3.7, c.steel);
      s.box(-11 + u * L - 0.2, y + D - 1, 0.4, 0.4, 0, 1.4, c.steel);
    }
    s.solid([[y, hi], [y + D, lo], [y + D, lo + 0.35], [y, hi + 0.35]], -11, 11, c.steel, { plane: 'x' });
    const cols = 5;
    for (const i of range(cols)) {
      const a = i / cols + 0.006, b = (i + 1) / cols - 0.006, up = 0.37;
      s.panel([at(a, 0.03, up), at(b, 0.03, up), at(b, 0.97, up), at(a, 0.97, up)], i % 2 ? '#3f7fe6' : '#4d8cf0', 0.9);
      const N = 4, M = 6;
      if (n === 2 && i === 2) s.panel([[1, 2], [2, 2], [2, 3], [1, 3]].map(([p, q]) => at(a + ((b - a) * p) / N, 0.03 + (0.94 * q) / M, up + 0.01)), '#ff4458', 0);
      for (const p of range(N - 1)) s.line([at(a + ((b - a) * (p + 1)) / N, 0.03, up + 0.02), at(a + ((b - a) * (p + 1)) / N, 0.97, up + 0.02)], { opacity: 0.5, width: 1.1 });
      for (const q of range(M - 1)) s.line([at(a, 0.03 + (0.94 * (q + 1)) / M, up + 0.02), at(b, 0.03 + (0.94 * (q + 1)) / M, up + 0.02)], { opacity: 0.5, width: 1.1 });
    }
  }
  return s.render({ margin: 60 });
}

// Solar tower: mirrors send light to a red receiver, and two tanks keep the hot salt.
export function solarTower() {
  const s = new Scene();
  s.floor(-17, -17, 34, 34);
  const top = [0, 0, 20], mirrors = [];
  for (const [r, n] of [[8, 9], [11.8, 14], [15.4, 19]]) for (const i of range(n)) {
    const a = ((i + (r === 11.8 ? 0.5 : 0)) * 2 * Math.PI) / n;
    mirrors.push([r * Math.cos(a), r * Math.sin(a)]);
  }
  mirrors.sort((a, b) => a[0] + a[1] - b[0] - b[1]);
  const mirror = ([x, y]) => {
    s.shadow(lift(rect(x - 0.7, y - 0.7, 1.9, 1.9), 0), 0.5);
    s.box(x - 0.12, y - 0.12, 0.24, 0.24, 0, 1.1, c.steel);
    // A small plate that leans towards the tower
    const l = Math.hypot(x, y), [u, v] = [-x / l, -y / l], [p, q] = [-v, u], w = 1.25, h = 0.95, t = 0.45;
    s.panel([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [x + p * w * i + u * h * j, y + q * w * i + v * h * j, 1.3 - t * j]), x + y < 0 ? '#e3edfc' : '#8fb7f7', 0.95);
  };
  const back = mirrors.filter(([x, y]) => x + y < 0), front = mirrors.filter(([x, y]) => x + y >= 0);
  back.forEach(mirror);
  const beam = ([x, y]) => s.line([[x, y, 1.4], [top[0], top[1], top[2] - 1.6]], { color: '#ffffff', opacity: 0.22, width: 2 });
  back.filter((_, i) => i % 3 === 0).forEach(beam);
  for (const [x, y, k] of [[-4, 2.2, c.blue], [2.2, -4, c.steel]]) { s.shadow(lift(circle(x + 0.5, y + 0.5, 2.1), 0), 0.6); s.cone(x, y, 1.9, 0, 1.9, 3.2, k); }
  s.shadow(lift(circle(0.7, 0.7, 1.9), 0), 0.6);
  s.cone(0, 0, 1.5, 0, 0.95, 17, c.pale);
  s.cone(0, 0, 1.35, 17, 1.35, 20, c.red);
  s.solid(circle(0, 0, 1.6), 20, 20.6, c.steel);
  front.forEach(mirror);
  front.filter((_, i) => i % 3 === 0).forEach(beam);
  return s.render({ margin: 40 });
}

// Nuclear plant: cooling towers, turbine hall and a reactor building cut open to show the red core.
export function nuclearEnergy() {
  const s = new Scene();
  s.floor(-17, -13, 34, 26);
  const tower = (x, y, k) => {
    s.shadow(lift(circle(x + 1, y + 1, 5 * k), 0), 0.6);
    const N = 14, H = 14 * k, r = (t) => k * Math.sqrt(2.75 ** 2 + ((t - 0.74) * 5.1) ** 2);
    const ring = (t) => circle(x, y, r(t)).map(([u, v]) => [u, v, t * H]);
    // One smooth outline: silhouette from many rings
    const fill = s.gradient('cone', c.pale, '<stop offset="0" stop-color="#d5e4fb"/><stop offset=".45" stop-color="#b4cdf3"/><stop offset="1" stop-color="#5f86c4"/>');
    for (const i of range(N)) {
      const a = ring(i / N), b = ring((i + 1) / N), P = (p) => project(p).map((n) => n.toFixed(3)).join(' ');
      s.path(a); s.path(b);
      const f = 72, left = 27, right = 63; // points of the ring at the far left and right of the view
      const half = (g) => range(37).map((j) => g[(right + j) % f]);
      const d = `M${half(a).map(P).join('L')}L${half(b).reverse().map(P).join('L')}Z`;
      s.raw(`<path d="${d}" fill="${fill}" stroke="${fill}" stroke-width=".05"/>`);
      s.line([a[left], b[left]], {}); s.line([a[right], b[right]], {});
      if (i % 3 === 2 && i < N - 1) s.line(half(b), { opacity: 0.3, width: 1.1 });
    }
    s.panel(ring(1), '#2b5ca6', 0.9);
    s.line(range(37).map((j) => ring(0)[(63 + j) % 72]), {});
  };
  tower(-10.5, 3, 0.92); tower(-2.5, -6.5, 0.92);
  // Turbine hall
  s.shadow(lift(rect(6, -9, 9, 9), 0), 0.6);
  s.box(5, -10, 8.5, 9, 0, 4.4, c.blue); s.box(5.8, -9.2, 6.9, 7.4, 4.4, 5, c.steel);
  for (const i of range(4)) s.panel(onX(13.51, -9.2 + i * 2.1, 1.4, 1.2, 1.7), '#0d2f60');
  // Reactor building with a window on the core
  const x = 5, y = 7, R = 4;
  s.shadow(lift(circle(x + 0.9, y + 0.9, R + 0.2), 0), 0.6);
  s.tube([[x, y - 3, 3], [x + 1.6, -1, 3]], 0.3, c.steel);
  s.solid(circle(x, y, R + 0.5), 0, 0.7, c.steel);
  s.cone(x, y, R, 0.7, R, 6.6, c.pale);
  // Half a sphere on top, closed by the front of the rim
  const [cx, cy] = project([x, y, 6.6]), Q = R * 1.2247, rim = range(37).map((i) => project([x + R * Math.cos(-Math.PI / 4 + (i * Math.PI) / 36), y + R * Math.sin(-Math.PI / 4 + (i * Math.PI) / 36), 6.6]));
  const dome = s.gradient('ball', c.pale, '<stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#c3d7f6"/><stop offset="1" stop-color="#7d9fd6"/>');
  s.path([[x, y, 6.6 + Q]]);
  s.raw(`<path d="M${cx - Q} ${cy}A${Q} ${Q} 0 0 1 ${cx + Q} ${cy}L${rim.map((q) => q.map((n) => n.toFixed(3)).join(' ')).join('L')}Z" fill="${dome}" stroke="#f2f7ff" stroke-opacity=".85" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`);
  const wall = (a, z) => [x + (R + 0.02) * Math.cos(a), y + (R + 0.02) * Math.sin(a), z];
  const arc = (a, b, z) => range(13).map((i) => wall(a + ((b - a) * i) / 12, z));
  s.panel([...arc(0.35, 1.22, 1.6), ...arc(0.35, 1.22, 5.9).reverse()], '#0d2f60', 0.9);
  for (const i of range(5)) { const a = 0.45 + i * 0.15; s.panel([...arc(a, a + 0.085, 2.2), ...arc(a, a + 0.085, 5.2).reverse()], '#ff4458', 0); }
  return s.render({ margin: 40 });
}

// Electric car platform: battery pack in the floor, a motor on each axle. One battery module is red.
export function electricVehicles() {
  const s = new Scene(), P = { plane: 'y' };
  s.floor(-15, -10, 30, 20);
  s.shadow(lift(rect(-11, -5, 23.5, 11.5), 0), 0.7);
  const wheel = (x, y0, y1) => {
    s.solid(circle(x, 2.2, 2.2), y0, y1, c.navy, P);
    s.solid(circle(x, 2.2, 1.45), y1, y1 + 0.08, c.steel, P);
    for (const i of range(5)) { const a = (i * 2 * Math.PI) / 5 + 0.3; s.line([[x, y1 + 0.1, 2.2], [x + 1.4 * Math.cos(a), y1 + 0.1, 2.2 + 1.4 * Math.sin(a)]], { width: 3, opacity: 0.8 }); }
    s.solid(circle(x, 2.2, 0.4), y1 + 0.08, y1 + 0.2, c.pale, P);
  };
  for (const x of [-9, 9]) wheel(x, -6, -4.5);
  // Axles and motors
  for (const x of [-9, 9]) {
    s.solid(circle(x, 2.2, 0.3), -4.5, 4.4, c.steel, P);
    s.solid(circle(x, 2.4, 1.5), -2, 1.4, c.blue, P);
    for (const i of range(5)) s.line(range(37).map((j) => { const a = -Math.PI / 4 + (j * Math.PI) / 36; return [x + 1.5 * Math.cos(a), -1.5 + i * 0.6, 2.4 + 1.5 * Math.sin(a)]; }), { opacity: 0.45, width: 1.2 });
    s.box(x - 1, -1.4, 2, 2.2, 3.9, 4.7, c.pale);
  }
  // Frame and pack
  s.box(-6.6, -5, 13.2, 10, 0.9, 1.6, c.steel);
  s.box(-6.2, -4.6, 12.4, 9.2, 1.6, 2.1, c.deep);
  for (const j of range(3)) for (const i of range(5)) s.box(-5.85 + i * 2.36, -4.3 + j * 2.95, 2.1, 2.7, 2.1, 3.3, i === 2 && j === 1 ? c.red : i % 2 ? c.steel : c.pale);
  for (const j of range(3)) for (const i of range(4)) s.line([[-4.2 + i * 2.36, -2.95 + j * 2.95, 3.32], [-3.0 + i * 2.36, -2.95 + j * 2.95, 3.32]], { width: 4, opacity: 0.9, color: '#0d2f60' });
  for (const [a, b] of [[-6.2, -7.9], [6.2, 7.6]]) s.tube([[a, -0.3, 2.7], [b, -0.3, 3.9]], 0.2, c.steel);
  for (const x of [-9, 9]) wheel(x, 4.4, 5.9);
  return s.render({ margin: 60 });
}

// Grid battery site: rows of containers, one open to show its racks. One battery module is red.
export function batteriesStorage() {
  const s = new Scene();
  s.floor(-15, -12, 31, 24);
  const unit = (x, y, open) => {
    const w = 4.4, d = 9.6, h = 5;
    s.shadow(lift(rect(x + 0.6, y + 0.6, w + 0.4, d + 0.2), 0), 0.6);
    s.box(x - 0.2, y - 0.2, w + 0.4, d + 0.4, 0, 0.4, c.steel);
    s.box(x, y, w, d, 0.4, h, c.pale);
    for (const i of range(3)) { s.box(x + 1, y + 0.8 + i * 3, 2.4, 2, h, h + 0.35, c.steel); s.line(circle(x + 2.2, y + 1.8 + i * 3, 0.75).map(([u, v]) => [u, v, h + 0.36]), { close: true, opacity: 0.8 }); }
    const X = x + w + 0.01;
    if (!open) {
      for (const i of range(4)) { s.panel(onX(X, y + 0.35 + i * 2.28, 0.8, 2.05, 3.8), '#5f8fdc'); s.line([[X + 0.01, y + 2.05 + i * 2.28, 2.3], [X + 0.01, y + 2.05 + i * 2.28, 3.1]], { width: 3.4 }); }
      return;
    }
    s.panel(onX(X, y + 0.35, 0.8, d - 0.7, 3.8), '#0a2850');
    for (const i of range(4)) for (const j of range(6)) s.panel(onX(X + 0.01, y + 0.55 + i * 2.28, 0.95 + j * 0.6, 1.7, 0.46), i === 2 && j === 3 ? '#ff4458' : j % 2 ? '#4d8cf0' : '#7fb0ff', 0.7);
  };
  unit(-12, -10.6); unit(-4.2, -10.6); unit(3.6, -10.6);
  unit(-12, 1); unit(-4.2, 1); unit(3.6, 1, true);
  // Transformer and the line to the grid
  s.shadow(lift(rect(11.2, -7.4, 3.8, 4.2), 0), 0.6);
  s.box(10.8, -8, 3.4, 3.8, 0, 3, c.blue);
  for (const i of range(6)) s.box(14.2, -7.8 + i * 0.6, 0.5, 0.28, 0.6, 2.6, c.deep);
  for (const i of range(3)) { s.cone(12.5, -7.2 + i * 1.1, 0.32, 3, 0.2, 4.6, c.pale); }
  s.tube(curve([10.8, -6, 0.6], [10, -6, 0.2], [9.6, -5.6, 0.2], [8.2, -5.6, 0.9]), 0.16, c.steel);
  return s.render({ margin: 40 });
}
