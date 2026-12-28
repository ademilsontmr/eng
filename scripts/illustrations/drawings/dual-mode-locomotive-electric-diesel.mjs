import { Scene, circle, curve, lift, onY, palette as c, range, rect } from '../iso.mjs';

// A locomotive where the overhead wire ends. Its red arm takes power from the wire, and the open side shows the diesel engine.
export default function () {
  const s = new Scene(), P = { plane: 'y' }, W = 2.7, F = 3.1, T = 8.6, wire = 12.6;
  s.floor(-18, -8, 37, 16);
  // Track
  for (const i of range(23)) s.box(-17.6 + i * 1.6, -3.4, 0.7, 6.8, 0, 0.3, c.deep, { lines: 0.5 });
  for (const y of [-2, 1.7]) s.box(-18, y, 37, 0.3, 0.3, 0.7, c.steel);
  s.shadow(lift(rect(-12.4, -2, 26.5, 6), 0.31), 0.6);
  // Masts on the far side. The wire stops at the second one.
  const mast = (x) => { s.box(x, -6.2, 0.5, 0.5, 0, 14.6, c.steel); s.tube([[x + 0.25, -5.8, 14], [x + 0.25, 0, 14]], 0.12, c.steel); s.tube([[x + 0.25, -5.8, 11.6], [x + 0.25, -2.4, 14]], 0.09, c.steel); };
  mast(-17); mast(1.4);
  // Wheels
  for (const x of [-9.6, -6.4, 7.4, 10.6]) { s.solid(circle(x, 1.95, 1.3), 2.1, 2.7, c.navy, P); s.solid(circle(x, 1.95, 0.8), 2.7, 2.76, c.steel, P); }
  for (const x of [-10.6, 6.4]) s.box(x, 2.1, 5.2, 0.7, 1.7, 2.3, c.deep);
  // Body with a sloping cab at each end
  const body = [[-13, F], [13.4, F], [13.7, 4.4], [12.4, T], [-12, T], [-13.3, 4.4]];
  s.solid(body, -W, W, c.blue, P);
  s.flat([[-13.25, 4.2], [13.68, 4.2], [13.6, 4.75], [-13.2, 4.75]].map(([u, v]) => [u, W + 0.01, v]), '#e3edfc');
  // Cabs: windows, windshield and lights
  const y = W + 0.02, g = '#0d2f60';
  for (const q of [[[-12.5, 6], [-10.4, 6], [-10.4, 7.8], [-11.9, 7.8]], [[10.8, 6], [12.9, 6], [12.3, 7.8], [10.8, 7.8]]]) s.panel(q.map(([u, v]) => [u, y, v]), g);
  const front = (t, v) => [13.71 - 1.3 * t, v, 4.4 + 4.2 * t];
  s.panel([front(0.28, -2.2), front(0.28, 2.2), front(0.86, 2.1), front(0.86, -2.1)], g);
  for (const v of [-1.9, 1.3]) s.panel([[13.6, v, 3.4], [13.6, v + 0.6, 3.4], [13.67, v + 0.6, 4], [13.67, v, 4]], '#ffffff');
  // Side opening on the diesel engine and its generator
  s.panel(onY(0.6, y, 3.7, 9.2, 4.2), g, 0.9);
  s.solid(rect(1.2, 3.9, 4.8, 1.9), W, W + 0.35, c.steel, P);
  for (const i of range(4)) s.solid(rect(1.4 + i * 1.16, 5.8, 0.92, 1.4), W, W + 0.35, c.pale, P);
  s.solid(circle(8, 5.5, 1.35), W, W + 0.4, c.steel, P); s.solid(circle(8, 5.5, 0.6), W + 0.4, W + 0.6, c.pale, P);
  s.solid(rect(6, 5.2, 0.8, 0.6), W, W + 0.3, c.pale, P);
  for (const i of range(5)) s.panel(onY(-9 + i * 1.7, y, 6, 1.3, 1.5), '#2a62bb');
  // Roof: exhaust at the front, arm at the back
  s.box(2, -1.4, 7, 2.8, T, T + 0.5, c.steel); s.solid(circle(4, 0, 0.55, 40), T + 0.5, T + 1.4, c.deep); s.solid(circle(7, 0, 0.9, 40), T + 0.5, T + 0.8, c.deep);
  s.box(-9.6, -1.6, 5.4, 3.2, T, T + 0.35, c.steel);
  s.tube([[-4.6, 0, T + 0.4], [-9.4, 0, 10.6], [-5.6, 0, wire - 0.15]], 0.26, c.red);
  s.tube([[-5.6, -2.2, wire - 0.15], [-5.6, 2.2, wire - 0.15]], 0.26, c.red);
  s.line([[-18, 0, wire], [1.65, 0, wire]], { width: 3.4, opacity: 1 });
  s.line(curve([-16.75, 0, 14], [-11, 0, 13], [-5, 0, 13], [1.65, 0, 14]), { width: 2 });
  s.line([[1.65, 0, 14], [1.65, 0, wire]], { width: 2 });
  return s.render({ margin: 60 });
}
