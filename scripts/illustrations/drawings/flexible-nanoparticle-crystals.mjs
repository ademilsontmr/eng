import { Scene, circle, lift, palette as c, project, range } from '../iso.mjs';
import { seenAt } from '../parts.mjs';

// Round particles joined by loose, wavy chains. The red one already has all the neighbors its chains can reach.
export default function () {
  const s = new Scene();
  s.floor(-15, -15, 30, 30);
  const a = 7.2, balls = [], links = [];
  for (const z of [3.2, 10.4]) for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) if ((x + y + (z > 5 ? 1 : 0)) % 2 === 0) balls.push([x * a, y * a, z]);
  balls.forEach((p, i) => balls.forEach((q, j) => { const d = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); if (i < j && p[2] !== q[2] && d < a * 1.45) links.push([p, q]); }));
  for (const p of balls) s.shadow(lift(circle(p[0] + 0.6, p[1] + 0.6, 1.9), 0), p[2] < 5 ? 0.5 : 0.25);
  const main = balls.findIndex((p) => p[0] === 0 && p[1] === a && p[2] > 5), depth = (p) => p[0] + p[1] + p[2];
  // A chain waves from side to side as it goes from one particle to the next
  const chain = ([p, q], n) => {
    const [x0, y0] = project(p), [x1, y1] = project(q), l = Math.hypot(x1 - x0, y1 - y0), u = [(x1 - x0) / l, (y1 - y0) / l];
    for (const k of [-1, 1]) s.line(range(49).map((i) => { const v = i / 48, t = (2 + v * (l - 4)) / l, w = k * (0.25 + 0.5 * Math.sin(v * Math.PI)) + 0.36 * Math.sin(v * Math.PI * 5 + n + k) * Math.sin(v * Math.PI); return seenAt(x0 + u[0] * l * t - u[1] * w, y0 + u[1] * l * t + u[0] * w); }), { width: 4.5, opacity: 0.9, color: k < 0 ? '#cfe0fb' : '#7fb0ff' });
  };
  // Loose ends all around a particle, tipped with a charge
  const hairs = (p, n) => { const [x, y] = project(p); for (const i of range(22)) { const a = (i / 22) * 2 * Math.PI + n, far = 2.75 + 0.35 * ((i * 7) % 3); s.line(range(13).map((k) => { const r = 2 + ((far - 2) * k) / 12, t = a + 0.09 * Math.sin(k * 0.9 + i); return seenAt(x + r * Math.cos(t), y + r * Math.sin(t)); }), { width: 2, opacity: 0.7, color: i % 2 ? '#7fb0ff' : '#cfe0fb' }); const [u, v] = [x + far * Math.cos(a), y + far * Math.sin(a)]; s.raw(`<circle cx="${u.toFixed(2)}" cy="${v.toFixed(2)}" r=".13" fill="${i % 2 ? '#7fb0ff' : '#f2f7ff'}"/>`); } };
  const items = [...links.map((l, n) => ({ d: (depth(l[0]) + depth(l[1])) / 2 - 1, go: () => chain(l, n) })), ...balls.map((p, i) => ({ d: depth(p), go: () => { hairs(p, i); s.ball(p, 1.75, i === main ? c.red : p[2] > 5 ? c.blue : c.steel); } }))];
  items.sort((m, n) => m.d - n.d).forEach((i) => i.go());
  return s.render({ margin: 80 });
}
