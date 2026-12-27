import { Scene, circle, lift, onX, onY, palette as c, range, rect } from './iso.mjs';

// A processor opened up, layer by layer. The active core is red.
export function semiconductors() {
  const s = new Scene(), at = (r, z) => lift(rect(-r, -r, 2 * r, 2 * r), z);
  // Circuit board and its traces
  s.loose(() => {
    s.solid(rect(-17, -17, 34, 34), -1.2, 0, c.navy);
    for (let i = -6; i <= 6; i++) {
      const p = i * 0.95, q = p + Math.sign(i || 1) * Math.abs(i) * 0.5;
      const end = 12.5 + ((i * i) % 3) * 1.1;
      for (const f of [(a, b) => [a, b, 0], (a, b) => [-a, b, 0], (a, b) => [b, a, 0], (a, b) => [b, -a, 0]]) {
        s.line([f(7.2, p), f(9, p), f(9 + Math.abs(q - p), q), f(end, q)], { color: '#8ab8ff', opacity: 0.6, width: 2 });
        s.flat(circle(0, 0, 0.24, 24).map(([u, v]) => { const e = f(end, q); return [e[0] + u, e[1] + v, 0]; }), '#cfe0fb');
      }
    }
    for (const [x, y] of [[13.4, -13], [11.4, -13], [13.4, 11.4], [-13, 13.4], [-13, 11.2], [11, 13.4]]) {
      s.shadow(lift(rect(x - 0.4, y - 0.4, 1.9, 1.3), 0), 0.5);
      s.solid(rect(x - 0.6, y - 0.6, 1.5, 0.9), 0, 0.6, c.steel);
    }
  });
  s.shadow(at(7.6, 0), 0.7);
  // Package substrate with contact pads
  s.solid(rect(-7, -7, 14, 14), 0.25, 1.1, c.deep);
  for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) if (Math.max(Math.abs(i), Math.abs(j)) > 4) s.flat(lift(circle(i, j, 0.27, 24), 1.1), '#cfe0fb');
  const guides = (r, z0, z1) => { for (const [x, y] of [[-r, -r], [r, -r], [-r, r], [r, r]]) s.line([[x, y, z0], [x, y, z1]], { dash: '7 7', opacity: 0.6 }); };
  guides(4.2, 1.1, 5);
  // Silicon die with its functional blocks
  s.shadow(at(4.6, 1.12), 0.6);
  s.solid(rect(-5, -5, 10, 10), 5, 5.55, c.steel);
  const block = (x, y, w, h, z, color) => s.solid(rect(x, y, w, h), 5.55, 5.55 + z, color);
  const blocks = [[-4.6, -4.6, 9.2, 1.2, 0.22, c.deep]];
  for (let i = 0; i < 4; i++) blocks.push([-4.6 + i * 1.62, -3.1, 1.4, 2.5, 0.35, c.blue]);
  for (let i = 0; i < 4; i++) blocks.push([-4.6 + i * 1.62, -0.35, 1.4, 2.5, i === 2 ? 0.8 : 0.35, i === 2 ? c.red : c.blue]);
  blocks.push([2.05, -3.1, 2.55, 5.25, 0.25, c.pale], [-4.6, 2.5, 4.4, 2.1, 0.25, c.pale], [0.1, 2.5, 4.5, 2.1, 0.22, c.deep]);
  for (const b of blocks) block(...b);
  for (let i = 1; i < 8; i++) s.line([[2.3, -3.1 + i * 0.65, 5.8], [4.35, -3.1 + i * 0.65, 5.8]], { color: c.deep, opacity: 0.7 });
  for (let i = 1; i < 7; i++) s.line([[-4.6 + i * 0.63, 2.7, 5.8], [-4.6 + i * 0.63, 4.4, 5.8]], { color: c.deep, opacity: 0.7 });
  guides(5, 5.55, 10.4);
  // Metal interconnect: two crossing wire levels
  for (let i = 0; i < 9; i++) s.solid(rect(-5, -5 + i * 1.2, 10, 0.42), 10.4, 10.75, c.steel);
  for (let i = 0; i < 9; i++) s.solid(rect(-5 + i * 1.2, -5, 0.42, 10), 11.1, 11.45, i === 5 ? c.red : c.pale);
  guides(5, 11.45, 18.5);
  // Heat spreader lid
  s.solid(rect(-6.4, -6.4, 12.8, 12.8), 18.5, 19.2, c.blue);
  s.solid(rect(-4.9, -4.9, 9.8, 9.8), 19.2, 20, c.blue);
  s.line(lift(rect(-4.2, -4.2, 8.4, 8.4), 20), { opacity: 0.45, close: true });
  s.line(lift(circle(-3.4, 3.4, 0.35, 32), 20), { opacity: 0.8, close: true });
  return s.render({ margin: 50 });
}

// Neural network: signal moving through four layers. The active path is red.
export function artificialIntelligence() {
  const s = new Scene(), layers = [[-10, 4], [-3.5, 5], [3, 5], [9.5, 3]], gap = 2, Z = 6.2;
  s.floor(-15, -8, 30, 16);
  const nodes = ([x, n]) => range(n).flatMap((j) => range(n).map((k) => [x, (j - (n - 1) / 2) * gap, Z + (k - (n - 1) / 2) * gap]));
  const hot = [6, 12, 17, 4];
  layers.forEach((l, i) => {
    const [x, n] = l, r = (n * gap) / 2 + 0.3, own = nodes(l);
    s.shadow(lift(rect(x + 0.4, -r + 0.4, 1, 2 * r), 0), 0.5);
    s.solid([[-r, Z - r], [r, Z - r], [r, Z + r], [-r, Z + r]], x - 0.25, x, i % 2 ? c.deep : c.blue, { plane: 'x', opacity: 0.72 });
    own.sort((a, b) => a[1] + a[2] - b[1] - b[2]);
    const active = own[hot[i]];
    if (i < 3) {
      const next = nodes(layers[i + 1]).sort((a, b) => a[1] + a[2] - b[1] - b[2]);
      own.forEach((p, a) => next.forEach((q, b) => { if ((a * 7 + b * 3) % 6 === 0) s.line([p, q], { opacity: 0.28, width: 1.3 }); }));
      for (const p of own) s.ball(p, 0.42, p === active ? c.red : c.pale);
      s.line([active, next[hot[i + 1]]], { color: c.red, width: 6, opacity: 1 });
      s.ball(active, 0.6, c.red);
    } else for (const p of own) s.ball(p, p === active ? 0.68 : 0.46, p === active ? c.red : c.pale);
  });
  return s.render({ margin: 45 });
}

// Motherboard with its main parts. The processor fan is red.
export function computerHardware() {
  const s = new Scene();
  s.floor(-14, -13, 28, 26, -0.6);
  s.shadow(lift(rect(-9.4, -9.4, 20, 20), -0.6), 0.6);
  s.box(-10, -10, 20, 20, -0.6, 0, c.deep);
  for (const i of range(9)) { s.line([[-9.4, 1 + i * 0.4, 0], [-4 - i * 0.3, 1 + i * 0.4, 0], [-4 - i * 0.3, 8 - i * 0.2, 0]], { color: '#8ab8ff', opacity: 0.55 }); s.line([[-1.4 + i * 0.35, -1, 0], [-1.4 + i * 0.35, 3.2, 0]], { color: '#8ab8ff', opacity: 0.55 }); }
  // Rear connectors
  for (const [y, h] of [[-9, 1.8], [-6.6, 1.4], [-4.2, 2.2], [-1.8, 1.4]]) s.box(-10, y, 1.8, 2, 0, h, c.steel);
  // Memory
  for (const i of range(4)) { const x = 4 + i * 1.35; s.box(x - 0.1, -8.7, 0.6, 8.4, 0, 0.4, c.navy); s.box(x, -8.4, 0.4, 7.8, 0.4, 3, i % 2 ? c.blue : c.pale); for (const k of range(4)) s.panel(onX(x + 0.4, -7.9 + k * 1.9, 1, 1.3, 1.3), '#0f3468', 0.5); }
  // Processor cooler: fins, then the fan
  s.shadow(lift(rect(-5.4, -7.6, 7.4, 7.4), 0), 0.6);
  for (const i of range(9)) s.box(-6, -8, 6.8, 6.8, 0.6 + i * 0.36, 0.78 + i * 0.36, c.steel, { lines: 0.7 });
  const f = [-2.6, -4.6];
  s.solid([...rect(-6, -8, 6.8, 6.8)], 3.9, 5.2, c.blue, { holes: [circle(...f, 3.05)] });
  for (const i of range(7)) { const a = (i * 2 * Math.PI) / 7, q = (r, t) => [f[0] + r * Math.cos(a + t), f[1] + r * Math.sin(a + t), 5]; s.panel([q(0.9, 0), q(1.9, 0.1), q(2.85, 0.32), q(2.85, 0.92), q(1.9, 0.72), q(0.9, 0.6)], '#f0384b', 0.9); }
  s.solid(circle(...f, 1.05), 4.9, 5.35, c.red);
  // Chipset, small parts, drive
  s.box(-8, 5.6, 3, 3, 0, 0.7, c.steel); s.box(-7.5, 6.1, 2, 2, 0.7, 1, c.pale);
  for (const i of range(6)) s.solid(circle(-8.6 + i * 1.1, 0, 0.36, 40), 0, 1.1, i % 2 ? c.pale : c.steel);
  // Graphics card
  s.shadow(lift(rect(-3, 4, 12.6, 3.6), 0), 0.6);
  s.box(-3.4, 3.6, 12.6, 0.5, 0, 5, c.navy);
  s.box(-3.4, 4.1, 12.6, 1.7, 0.7, 5, c.pale);
  for (const x of [-0.2, 5.9]) { s.solid(circle(x, 2.85, 1.75), 5.8, 5.95, c.deep, { plane: 'y' }); for (const i of range(9)) { const a = (i * 2 * Math.PI) / 9, q = (r, t) => [x + r * Math.cos(a + t), 5.96, 2.85 + r * Math.sin(a + t)]; s.panel([q(0.5, 0), q(1.6, 0.2), q(1.6, 0.65), q(0.5, 0.5)], '#4d8cf0', 0.7); } s.solid(circle(x, 2.85, 0.5), 5.95, 6.15, c.pale, { plane: 'y' }); }
  return s.render({ margin: 45 });
}

const cloud = (cx, cz, k) => {
  const puffs = [[-2.6, 0, 1.6], [-0.9, 1.3, 2], [1.4, 0.9, 1.8], [2.9, -0.1, 1.5], [0, -0.3, 1.9]];
  return range(120).map((i) => { const a = (i / 120) * 2 * Math.PI, u = Math.cos(a), v = Math.sin(a); let r = 0;
    for (const [x, y, q] of puffs) { const b = x * u + y * v, d = b * b - (x * x + y * y - q * q); if (d >= 0) r = Math.max(r, b + Math.sqrt(d)); }
    if (v < 0) r = Math.min(r, -1.5 / v); return [cx + r * u * k, cz + r * v * k]; });
};
// Server racks under a cloud. One server is pulled out for service, in red.
export function cloudDataCenters() {
  const s = new Scene(), rack = (x, y, open) => {
    s.shadow(lift(rect(x + 0.4, y + 0.4, 3.2, 3.6), 0), 0.5);
    s.box(x, y, 3, 3.4, 0, 9, c.blue);
    for (const k of range(9)) { s.panel(onY(x + 0.3, y + 3.4, 0.5 + k * 0.92, 2.4, 0.7), k % 3 === 1 ? '#0f3468' : '#1a4f9c', 0.6); for (const m of range(3)) s.flat(onY(x + 0.5 + m * 0.35, y + 3.41, 0.72 + k * 0.92, 0.2, 0.22), m === 0 ? '#ff6b78' : '#e3edfc'); s.line([[x + 1.7, y + 3.41, 0.85 + k * 0.92], [x + 2.5, y + 3.41, 0.85 + k * 0.92]], { opacity: 0.6 }); }
    if (open) { s.box(x + 0.3, y + 3.4, 2.4, 2.8, 4.18, 4.88, c.red); for (const m of range(4)) s.panel(lift(rect(x + 0.6 + (m % 2) * 1, y + 3.8 + Math.floor(m / 2) * 1.1, 0.75, 0.8), 4.89), '#a8202f', 0.8); }
  };
  s.floor(-13, -9, 26, 20);
  for (const y of [-6]) for (const i of range(5)) rack(-10 + i * 3.7, y, false);
  // Cloud above the back row
  const base = 14.2;
  for (const i of range(5)) s.line([[-8.5 + i * 3.7, -4.3, 9], [-8.5 + i * 3.7, -4.3, 12.4]], { dash: '7 7', opacity: 0.7 });
  s.solid(cloud(-1.1, base, 1.55), -5, -3.4, c.pale, { plane: 'y' });
  for (const i of range(5)) rack(-10 + i * 3.7, 2.6, i === 3);
  return s.render({ margin: 40 });
}

// Shield standing guard on a circuit. The lock is red.
export function cybersecurity() {
  const s = new Scene(), P = { plane: 'y' };
  s.floor(-14, -12, 28, 24);
  for (const [r, d] of [[6.2], [8.4, '10 8'], [10.6]]) s.line(lift(circle(0, 0, r), 0.01), { close: true, dash: d, opacity: 0.45, color: '#8ab8ff' });
  const nodes = [[-10, -6], [-5, -10], [6, -9.4], [10.4, -3], [-10.6, 4], [10, 6], [-5, 10], [4.4, 10]];
  const node = ([x, y]) => { s.line([[x, y, 0.02], [x * 0.5, y * 0.5, 0.02]], { color: '#8ab8ff', opacity: 0.8, width: 2.4 }); s.shadow(lift(rect(x - 0.7, y - 0.7, 2, 2), 0), 0.5); s.box(x - 1, y - 1, 2, 2, 0, 0.7, c.deep); s.box(x - 0.6, y - 0.6, 1.2, 1.2, 0.7, 1.2, c.pale); };
  nodes.filter(([x, y]) => x + y < 2).forEach(node);
  s.shadow(lift(circle(0.8, 0.6, 5), 0), 0.6);
  s.solid(circle(0, 0, 4.6), 0, 0.7, c.deep); s.solid(circle(0, 0, 3.8), 0.7, 1.2, c.blue);
  const shield = (k, cz) => { const right = [[0, 6.6], [1.6, 5.7], [3.2, 5.2], [4.7, 5]]; for (const i of range(24)) { const t = i / 23; right.push([4.7 * Math.cos((t * Math.PI) / 2) ** 0.75, 5 - 10.6 * Math.sin((t * Math.PI) / 2) ** 1.25]); } return [...right, ...right.slice(1, -1).reverse().map(([x, z]) => [-x, z])].map(([x, z]) => [x * k, cz + z * k]); };
  const Z = 7.6;
  s.solid(shield(1.12, Z), -1, 0.4, c.blue, P);
  s.solid(shield(0.92, Z), 0.4, 0.75, c.pale, P);
  const arc = (r, n = 30) => range(n + 1).map((i) => [r * Math.cos((i / n) * Math.PI), Z + 1.5 + r * Math.sin((i / n) * Math.PI)]);
  s.solid([[1.5, Z + 0.4], ...arc(1.5), [-1.5, Z + 0.4], [-0.95, Z + 0.4], ...arc(0.95).reverse(), [0.95, Z + 0.4]], 0.75, 1.3, c.steel, P);
  s.solid([[-2.1, Z - 2.7], [2.1, Z - 2.7], [2.1, Z + 0.6], [-2.1, Z + 0.6]], 0.75, 1.7, c.red, P);
  s.solid(circle(0, Z - 0.8, 0.45, 40), 1.7, 1.72, c.navy, P); s.panel([[-0.2, 1.73, Z - 1], [0.2, 1.73, Z - 1], [0.32, 1.73, Z - 2], [-0.32, 1.73, Z - 2]], '#10305c', 0);
  nodes.filter(([x, y]) => x + y >= 2).forEach(node);
  return s.render({ margin: 40 });
}
