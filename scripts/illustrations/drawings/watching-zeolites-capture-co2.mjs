import { Scene, circle, lift, palette as c, range } from '../iso.mjs';

// A crystal full of pores. Carbon dioxide drops into the middle one, which is wider than its first, dashed outline.
export default function () {
  const s = new Scene(), H = 6, R = 11.4, d = 6.5, hex = (x, y, r, a = 0) => range(6).map((i) => [x + r * Math.cos(a + (i * Math.PI) / 3), y + r * Math.sin(a + (i * Math.PI) / 3)]);
  s.floor(-15, -15, 30, 30);
  s.shadow(lift(hex(1, 1, R, Math.PI / 12), 0), 0.65);
  const pores = [[0, 0, 2.95], ...range(6).map((i) => { const a = Math.PI / 12 + Math.PI / 6 + (i * Math.PI) / 3; return [d * Math.cos(a), d * Math.sin(a), 2.1]; })];
  s.solid(hex(0, 0, R, Math.PI / 12), 0, H, c.blue, { holes: pores.map(([x, y, r]) => hex(x, y, r, Math.PI / 12)) });
  // Bonds of the framework: around each pore, from pore to pore and down the sides
  const net = pores.map(([x, y, r]) => hex(x, y, r + 0.32, Math.PI / 12)), bond = { color: '#dbe8ff', width: 3, opacity: 0.85 };
  for (const ring of net) s.line(lift(ring, H + 0.02), { ...bond, close: true });
  net.forEach((ring, i) => net.slice(i + 1).forEach((other) => ring.forEach((p) => other.forEach((q) => { if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 2.7) s.line(lift([p, q], H + 0.02), bond); }))));
  const edge = hex(0, 0, R, Math.PI / 12);
  range(6).forEach((i) => { const [p, q] = [edge[i], edge[(i + 1) % 6]]; if (p[0] + q[0] + p[1] + q[1] < 1) return; for (const k of range(6)) for (const j of range(3)) { const at = (u, w) => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, w], u = (k + 0.5) / 6, w = 1 + j * 2; s.line(range(6).map((n) => at(u + (0.058 * Math.cos((n * Math.PI) / 3)), w + 0.68 * Math.sin((n * Math.PI) / 3))), { width: 1.8, opacity: 0.5, close: true }); } });
  // Atoms of the framework around each pore, and the charged atoms at the openings
  const atoms = pores.flatMap(([x, y, r]) => hex(x, y, r + 0.32, Math.PI / 12).map((p) => [...p, 0.36, c.pale]));
  const ions = pores.slice(1).map(([x, y]) => [x + 0.5, y - 0.9, 0.72, c.steel]);
  for (const [x, y, r, color] of [...atoms, ...ions].sort((a, b) => a[0] + a[1] - b[0] - b[1])) s.ball([x, y, H + r * 0.4], r, color);
  s.line(lift(hex(0, 0, 2.15, Math.PI / 12), H + 0.05), { dash: '7 6', width: 2.4, opacity: 0.95, close: true });
  // Carbon dioxide: one carbon atom between two of oxygen
  const gas = (x, y, z, a, k = 1) => { const u = [Math.cos(a) * 1.25 * k, Math.sin(a) * 1.25 * k]; for (const q of [[x - u[0], y - u[1], 0.78, c.red], [x, y, 0.72, '#33507f'], [x + u[0], y + u[1], 0.78, c.red]].sort((m, n) => m[0] + m[1] - n[0] - n[1])) s.ball([q[0], q[1], z], q[2] * k, q[3]); };
  gas(0, 0, H - 1.2, 0.5);
  s.line([[0, 0, H + 0.6], [0, 0, H + 5]], { color: '#ff8a95', width: 3, dash: '5 9' });
  gas(0, 0, H + 6.4, -0.6);
  gas(-5.4, 5, H + 5.4, -0.3, 0.9); gas(5.6, -4.6, H + 5.6, 0.2, 0.9);
  return s.render({ margin: 95 });
}
