import { Scene, circle, curve, gear, lift, onX, onY, palette as c, range, rect } from './iso.mjs';
import { controller } from './robotics.mjs';
import { beam, building } from './software.mjs';

// 12-tooth gear driving a 36-tooth gear: a 3:1 ratio
export function gearRatio() {
  const s = new Scene(), m = 0.7, A = [0, 0], d = (48 * m) / 2, B = [-d * 0.7071, d * 0.7071];
  s.floor(-24, -12, 36, 36);
  for (const [p, r] of [[A, 4.6], [B, 13]]) s.shadow(lift(circle(p[0] + 0.9, p[1] + 0.9, r), 0), 0.55);
  const a = (3 * Math.PI) / 4;
  s.solid(circle(...B, 3), 0, 1, c.deep); s.solid(circle(...A, 2), 0, 1, c.deep);
  s.solid(gear(...B, 36, m, a + Math.PI + Math.PI / 36), 1, 3.2, c.blue, { holes: range(6).map((i) => circle(B[0] + 7.6 * Math.cos(i * 1.047), B[1] + 7.6 * Math.sin(i * 1.047), 2.2)) });
  s.line(lift(circle(...B, 18 * m), 3.21), { dash: '10 7', opacity: 0.7, close: true });
  s.solid(circle(...B, 3.2), 3.2, 4, c.blue); s.solid(circle(...B, 1.5), 4, 7, c.steel);
  s.solid(gear(...A, 12, m, a), 1, 3.6, c.red);
  s.line(lift(circle(...A, 6 * m), 3.61), { dash: '10 7', opacity: 0.8, close: true });
  s.solid(circle(...A, 1.2), 3.6, 7.6, c.steel);
  const spin = (p, r, z, a0, a1, color) => { const pts = range(41).map((i) => { const t = a0 + ((a1 - a0) * i) / 40; return [p[0] + r * Math.cos(t), p[1] + r * Math.sin(t), z]; }); s.line(pts.slice(0, -1), { color, width: 6, opacity: 1 }); s.arrow(pts.at(-3), pts.at(-1), { color, width: 6, head: 1 }); };
  spin(A, 2.6, 8.6, 0, 4.4, '#ff5a68'); spin(B, 4.4, 8, 4.9, 1.4, '#ffffff');
  return s.render({ margin: 40 });
}

export function windTurbine() {
  const s = new Scene();
  s.floor(-20, -16, 38, 32);
  const turbine = (x, y, k, turn, hub) => {
    const H = 17 * k, R = 9.5 * k;
    s.shadow(lift(circle(x + 0.6, y + 0.6, 2.4 * k), 0), 0.5);
    s.solid(circle(x, y, 1.9 * k), 0, 0.5 * k, c.steel);
    s.cone(x, y, 0.95 * k, 0.5 * k, 0.5 * k, H, c.pale);
    s.box(x - 2.4 * k, y - 0.75 * k, 4 * k, 1.5 * k, H, H + 1.6 * k, c.blue);
    const z = H + 0.8 * k, X = x + 1.6 * k;
    const blade = (a) => { const pts = [[0, -0.28], [0.12, -0.32], [0.25, -0.62], [0.6, -0.4], [1, -0.1], [1, 0.08], [0.6, 0.18], [0.12, 0.28], [0, 0.28]]; return pts.map(([u, v]) => { const r = u * R, w = v * 1.5 * k; return [y + r * Math.cos(a) - w * Math.sin(a), z + r * Math.sin(a) + w * Math.cos(a)]; }); };
    s.solid(circle(y, z, 0.6 * k), X, X + 0.35 * k, c.steel, { plane: 'x' });
    for (const i of range(3)) s.solid(blade(turn + (i * 2 * Math.PI) / 3), X + 0.35 * k, X + 0.65 * k, c.pale, { plane: 'x' });
    s.solid(circle(y, z, 0.85 * k), X + 0.3 * k, X + 1.1 * k, hub, { plane: 'x' });
    s.line(range(61).map((i) => [X + 0.5 * k, y + R * Math.cos(i * 0.10472), z + R * Math.sin(i * 0.10472)]), { dash: '9 10', opacity: 0.4 });
  };
  turbine(-13, 6, 0.72, 0.5, c.blue); turbine(2, -13, 0.72, 1.1, c.blue); turbine(4, 4, 1, 0.25, c.red);
  return s.render({ margin: 25 });
}

export function evCharging() {
  const s = new Scene(), P = { plane: 'y' };
  s.floor(-15, -9, 30, 18);
  s.line([[-6.4, 4.4, 0.01], [9.6, 4.4, 0.01], [9.6, -4.6, 0.01]], { width: 4, opacity: 0.55 });
  // Charging station
  s.shadow(lift(rect(-12.4, -3.4, 4, 5), 0), 0.6);
  s.box(-13, -4, 4, 4.4, 0, 0.6, c.steel); s.box(-12.5, -3.5, 3, 3.4, 0.6, 9.4, c.pale);
  s.panel(onY(-12.1, -0.09, 6, 2.2, 2.4), '#0d2f60'); s.panel([[-10.8, -0.08, 8.1], [-11.6, -0.08, 7], [-11.05, -0.08, 7], [-11.3, -0.08, 6.3], [-10.4, -0.08, 7.4], [-10.95, -0.08, 7.4]], '#ff5a68', 0);
  s.panel(onX(-9.49, -3, 1.6, 2.4, 3), '#4d8cf0');
  // Car
  s.shadow(lift(rect(-5.6, -2, 15, 5.4), 0), 0.75);
  const W = 2.5, wheel = (x, y0, y1) => { s.solid(circle(x, 1.15, 1.15), y0, y1, c.navy, P); s.solid(circle(x, 1.15, 0.68), y1, y1 + 0.06, c.steel, P); };
  for (const x of [-3, 6]) wheel(x, -W, -W + 0.8);
  const body = [[-5.6, 1], [-4.4, 1], ...range(13).map((i) => { const a = Math.PI - (i * Math.PI) / 12; return [-3 + 1.4 * Math.cos(a), 1 + 1.4 * Math.sin(a)]; }), ...range(13).map((i) => { const a = Math.PI - (i * Math.PI) / 12; return [6 + 1.4 * Math.cos(a), 1 + 1.4 * Math.sin(a)]; }), [8.9, 1], [9.2, 2.3], [8.4, 3], [5, 3.5], [-5.2, 3.6], [-5.8, 3]];
  s.solid(body, -W, W, c.blue, P);
  const roof = [[-5, 3.6], [4.6, 3.5], [2, 5.4], [0.6, 5.7], [-2.2, 5.7], [-3.8, 5.1]];
  s.solid(roof, -W + 0.35, W - 0.35, c.blue, P);
  const g = '#0d2f60', y = W - 0.34;
  s.panel([[-4, y, 3.75], [-0.9, y, 3.75], [-0.9, y, 5.4], [-2.1, y, 5.4], [-3.4, y, 4.9]], g); s.panel([[-0.5, y, 3.75], [3.7, y, 3.75], [1.7, y, 5.15], [0.5, y, 5.4], [-0.5, y, 5.4]], g);
  const wind = (t, v) => [4.6 - 2.6 * t + 0.02, v, 3.5 + 1.9 * t + 0.02]; s.panel([wind(0.12, -1.8), wind(0.12, 1.8), wind(0.92, 1.6), wind(0.92, -1.6)], g);
  s.line([[-0.7, W + 0.01, 3.5], [-0.7, W + 0.01, 1.4]], { opacity: 0.6 }); s.line([[2.9, W + 0.01, 3.4], [2.9, W + 0.01, 1.4]], { opacity: 0.6 });
  s.panel([[8.5, 1.3, 2.95], [8.5, 2.3, 2.95], [9.1, 2.3, 2.45], [9.1, 1.3, 2.45]], '#ffffff'); s.panel([[8.5, -2.3, 2.95], [8.5, -1.3, 2.95], [9.1, -1.3, 2.45], [9.1, -2.3, 2.45]], '#ffffff');
  for (const x of [-3, 6]) wheel(x, W - 0.8, W + 0.02);
  // Cable and connector
  s.solid(circle(-4.7, 3, 0.42, 40), W, W + 0.12, c.pale, P); s.solid(circle(-4.7, 3, 0.3, 40), W + 0.1, W + 1.1, c.red, P);
  s.tube(curve([-10.6, 0, 4.4], [-10.4, 6, -1.6], [-5.2, 7.4, -1], [-4.7, W + 1.1, 3]), 0.24, c.red);
  s.box(-11, -0.1, 0.9, 0.5, 3.9, 5, c.deep);
  return s.render({ margin: 40 });
}

// Read an input, run the program, set an output
export function plcScan() {
  const s = new Scene();
  s.floor(-17, -11, 34, 22);
  const pad = (x, y, w, d) => { s.shadow(lift(rect(x + 0.6, y + 0.6, w, d), 0), 0.5); s.box(x, y, w, d, 0, 0.7, c.deep); };
  s.shadow(lift(rect(-3.4, -4, 9, 6), 0), 0.6); s.box(-4.8, -4.6, 9.6, 6, 0, 0.7, c.deep);
  controller(s, -3.8, -3.8, 0.7, false);
  pad(-15, 1, 7, 7); s.box(-14, 2, 5, 5, 0.7, 2.6, c.pale); s.solid(circle(-11.5, 4.5, 1.9), 2.6, 3.1, c.steel); s.solid(circle(-11.5, 4.5, 1.45), 3.1, 4.3, c.red);
  s.tube([[-8, 4.5, 0.35], [-1.6, 4.5, 0.35], [-1.6, 1.4, 0.35]], 0.22, c.red);
  s.tube([[3.4, 1.4, 0.35], [3.4, 4.5, 0.35], [8, 4.5, 0.35]], 0.22, c.pale);
  // Motor
  pad(8, 1, 8, 7); const P = { plane: 'x' };
  s.box(9.2, 2.6, 4, 3.8, 0.7, 1.2, c.steel);
  s.solid(gear(4.5, 3.2, 28, 0.142), 8.9, 13.2, c.blue, P); s.box(10.3, 3.8, 1.8, 1.4, 5.1, 6, c.steel);
  s.solid(circle(4.5, 3.2, 1.9), 13.2, 13.7, c.pale, P); s.solid(circle(4.5, 3.2, 0.45), 13.7, 15.4, c.steel, P);
  return s.render({ margin: 40 });
}

// Three nested levels: rules and search, learning from data, deep networks
export function nestedAi() {
  const s = new Scene();
  s.floor(-15, -13, 30, 26);
  s.shadow(lift(rect(-11, -10, 23.4, 21.4), 0), 0.6);
  s.box(-12, -11, 24, 22, 0, 1.6, c.deep);
  const line = { color: '#cfe0fb', width: 3.5, opacity: 0.9 };
  s.line([[-10.6, 9.6, 1.61], [-10.6, 8.4, 1.61], [-7, 8.4, 1.61], [-7, 9.6, 1.61], [-3, 9.6, 1.61], [-3, 8.4, 1.61], [2, 8.4, 1.61], [2, 9.6, 1.61], [6.6, 9.6, 1.61]], line);
  for (const [x, y] of [[-10.6, 9.6], [6.6, 9.6]]) s.solid(circle(x, y, 0.45, 40), 1.6, 2.1, c.pale);
  for (const i of range(5)) s.box(9.4, -9 + i * 3.2, 1.5, 1.5, 1.6, 2.3, i % 2 ? c.blue : c.steel);
  s.shadow(lift(rect(-8.4, -8.4, 16.6, 15.4), 1.61), 0.5);
  s.box(-9.4, -9.4, 16.8, 15.6, 1.6, 3.6, c.blue);
  range(7).forEach((i) => s.box(-8.2 + i * 1.7, 4, 1, 1, 3.6, 4 + [0.6, 1.1, 0.9, 1.7, 1.5, 2.3, 2.8][i], c.pale));
  for (const i of range(9)) s.ball([5.6 + ((i * 7) % 5) * 0.22, -7.6 + i * 1.2, 3.9], 0.28, i % 3 ? c.pale : c.steel);
  s.shadow(lift(rect(-6.4, -7, 11, 9.8), 3.61), 0.5);
  s.box(-7.4, -7.8, 11, 9.8, 3.6, 5.6, c.pale);
  const layer = [[-6, 3], [-3.2, 4], [-0.4, 4], [2.4, 2]], at = ([x, n]) => range(n).map((j) => [x, -2.9 + (j - (n - 1) / 2) * 2.1, 7.6]);
  for (const l of layer) for (const p of at(l)) s.shadow(lift(circle(p[0] + 0.3, p[1] + 0.3, 0.6), 5.61), 0.3);
  layer.forEach((l, i) => { if (i < 3) for (const p of at(l)) for (const q of at(layer[i + 1])) s.line([p, q], { color: c.deep, width: 2, opacity: 0.75 }); });
  layer.forEach((l) => { for (const p of at(l)) s.ball(p, 0.66, c.red); });
  return s.render({ margin: 40 });
}

// The same part drawn, tested, machined, and a building model
export function fourTools() {
  const s = new Scene(), part = [[-3.4, -2.2], [1.2, -2.2], ...range(17).map((i) => { const a = -Math.PI / 2 + (i / 16) * Math.PI; return [1.2 + 2.2 * Math.cos(a), 2.2 * Math.sin(a)]; }), [-3.4, 2.2]];
  const move = (pts, x, y) => pts.map(([u, v]) => [u + x, v + y]);
  s.floor(-16, -14, 32, 28);
  const tile = (x, y, color) => { s.shadow(lift(rect(x - 4.4, y - 4.4, 10.8, 10.8), 0), 0.5); s.box(x - 5.2, y - 5.2, 10.4, 10.4, 0, 0.7, color); };
  const D = 6.2;
  // CAE, at the back
  tile(-D, -D, c.deep); s.box(-D - 4.4, -D - 2.6, 1, 5.2, 0.7, 6.4, c.steel); const tip = beam(s, -D - 3.4, 7.6, -D - 1.3, 2.6, 3.2, 1.8, 1, 9, 3, 3);
  s.arrow([tip[0] - 0.4, tip[1], tip[2] + 3], [tip[0] - 0.4, tip[1], tip[2] + 0.7], { width: 6, head: 0.8 });
  // CAM, right
  tile(D, -D, c.deep); s.solid(move(part, D, -D), 0.7, 2.4, c.blue, { holes: [circle(D + 1.2, -D, 1.1)] });
  s.solid(circle(D + 1.2, -D, 0.6), 1.4, 5, c.red); s.solid(circle(D + 1.2, -D, 1), 5, 6, c.steel); s.solid(circle(D + 1.2, -D, 1.6), 6, 8.4, c.pale);
  // CAD, left
  tile(-D, D, c.pale); const ink = { color: c.deep, width: 2.6, opacity: 0.95 };
  s.line(lift(move(part, -D, D), 0.71), { ...ink, close: true }); s.line(lift(circle(-D + 1.2, D, 1.1), 0.71), { ...ink, close: true });
  s.line([[-D - 4.2, D, 0.71], [-D + 4.4, D, 0.71]], { ...ink, dash: '14 5 3 5', width: 1.6 }); s.line([[-D + 1.2, D - 3.2, 0.71], [-D + 1.2, D + 3.2, 0.71]], { ...ink, dash: '14 5 3 5', width: 1.6 });
  s.arrow([-D, D + 3.7, 0.71], [-D + 2.8, D + 3.7, 0.71], { width: 4, head: 0.6 }); s.arrow([-D, D + 3.7, 0.71], [-D - 2.8, D + 3.7, 0.71], { width: 4, head: 0.6 });
  // BIM, front
  tile(D, D, c.deep);
  const g = new Scene(); building(g, D - 3.6, D - 3.2, 7.2, 6.4, 3, 1.7); s.raw(`<g transform="translate(0 -.7)">${g.items.join('')}</g>`);
  return s.render({ margin: 30 });
}
