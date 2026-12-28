// Engineering degrees: electronics, software and systems.
import { Scene, around, circle, curve, gear, lift, link, onX, onY, palette as c, range, rect } from '../iso.mjs';
import { padlock, rounded, slab } from '../parts.mjs';
import { DARK, GLOW, X, Y, barX, barY, board, chip, code, cyl, laptop, shade, wave, wheel, wire } from './kit.mjs';

// Lattice pylon with arms along y.
function pylon(s, x, y, h) {
  const half = (z) => 1.7 - 1.3 * Math.min(1, z / (h * 0.62)), T = 0.11, at = (i, z) => [x + [-1, 1, 1, -1][i] * half(z), y + [-1, -1, 1, 1][i] * half(z), z];
  const levels = [0, 0.16, 0.3, 0.42, 0.52, 0.62, 0.74, 0.87, 1].map((k) => k * h);
  s.shadow(lift(rect(x - 1.4, y - 1.4, 4, 4), 0), 0.5);
  for (const i of range(4)) s.box(at(i, 0)[0] - 0.35, at(i, 0)[1] - 0.35, 0.7, 0.7, 0, 0.35, c.steel);
  const side = (i) => { const j = (i + 1) % 4; levels.slice(1).forEach((z, k) => { const a = levels[k]; s.tube([at(i, a), at(j, z)], T * 0.6, c.steel); s.tube([at(j, a), at(i, z)], T * 0.6, c.steel); s.tube([at(i, z), at(j, z)], T * 0.6, c.steel); }); };
  const leg = (i) => s.tube([at(i, 0), at(i, h * 0.62), at(i, h)], T, c.pale);
  leg(0); side(0); side(3); leg(1); leg(3); side(1); side(2); leg(2);
  const ends = [];
  for (const [k, w] of [[0.66, 4.6], [0.82, 3.7], [0.98, 2.8]]) for (const e of [-1, 1]) { const z = h * k; s.tube([[x, y + e * 0.4, z], [x, y + e * w, z]], T, c.pale); s.tube([[x, y + e * 0.4, z + h * 0.07], [x, y + e * w, z]], T * 0.8, c.pale); ends.push([x, y + e * w, z]); }
  return ends;
}

export default {
  // Power line from the substation transformer. The insulators are red.
  'electrical-engineering': () => {
    const s = new Scene(); s.floor(-15, -12, 32, 24);
    const all = [];
    const string = ([x, y, z]) => { for (const i of range(4)) cyl(s, x, y, 0.27, z - 0.45 - i * 0.32, z - 0.25 - i * 0.32, c.red); return [x, y, z - 1.5]; };
    const span = (a, b) => s.line(range(25).map((i) => { const t = i / 24; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - 6 * t * (1 - t)]; }), { width: 2.6, color: '#cfe0fb' });
    all.push(pylon(s, -9, -3, 17).map(string)); const front = [];
    front.push(...pylon(s, 5, -3, 17).map(string)); all[0].forEach((p, i) => span(p, front[i]));
    // Transformer
    shade(s, 2, 4.4, 8, 5, 0, 0.6); s.box(2, 4.4, 8, 5, 0, 0.5, c.navy); s.box(3, 5.4, 6, 3, 0.5, 4, c.blue);
    for (const i of range(8)) s.box(3.2 + i * 0.72, 8.4, 0.3, 0.7, 0.9, 3.6, c.steel);
    for (const i of range(3)) s.box(9, 5.6 + i * 0.95, 0.7, 0.35, 0.9, 3.6, c.steel);
    for (const i of range(3)) { const x = 4.2 + i * 1.8; s.cone(x, 6.9, 0.45, 4, 0.25, 5.8, c.pale); for (const k of range(3)) cyl(s, x, 6.9, 0.5 - k * 0.06, 4.3 + k * 0.5, 4.5 + k * 0.5, c.steel); s.line([[x, 6.9, 5.8], front[[1, 3, 5][i]]], { width: 2.4, color: '#cfe0fb' }); }
    return s.render({ margin: 74 });
  },

  // A small computer on one board. The processor is red.
  'computer-engineering': () => {
    const s = new Scene(); s.floor(-14, -12, 28, 24);
    const z = board(s, -10, -7.5, 20, 15);
    for (const i of range(9)) { const o = -2.6 + i * 0.65; wire(s, [[-2.6, o * 0.8], [-4 - (i % 3) * 0.4, o * 0.8], [-6.3, o * 1.5]], z); wire(s, [[2.6, o * 0.8], [4 + (i % 3) * 0.3, o * 0.8], [5.4, o * 1.6]], z); wire(s, [[o * 0.8, 2.6], [o * 0.8, 3.6], [o * 1.4, 5]], z); wire(s, [[o * 0.8, -2.6], [o * 0.8, -3.6], [o * 1.5, -5]], z); }
    // Ports at the back and on the side
    for (const [x, w] of [[-7.6, 3], [-3.8, 3], [0, 3.4]]) { s.box(x, -8, w, 2.6, z, z + 1.9, c.steel); s.panel(lift(rect(x + 0.4, -7.6, w - 0.8, 0.5), z + 1.91), c.pale, 0.4); }
    for (const i of range(2)) for (const j of range(12)) { s.box(4.6 + j * 0.42, -7 + i * 0.55, 0.26, 0.3, z, z + 0.3, c.navy, { lines: 0.4 }); s.box(4.68 + j * 0.42, -6.93 + i * 0.55, 0.12, 0.14, z + 0.3, z + 1.3, c.pale, { lines: 0.2 }); }
    for (const y of [-3.6, 0.2]) chip(s, -8.8, y, 2.4, 2.9, z, c.navy, 0.55);
    s.box(-2.8, -2.8, 5.6, 5.6, z, z + 0.4, c.steel); s.box(-2.1, -2.1, 4.2, 4.2, z + 0.4, z + 1.2, c.red); s.line(lift(rounded(-1.6, -1.6, 3.2, 3.2, 0.4), z + 1.21), { close: true, opacity: 0.8 });
    for (const y of [-3.8, -0.4, 3]) chip(s, 6, y, 2.6, 2, z, c.blue, 0.6);
    for (const x of [-5, -3.4, 3.4, 4.8]) { cyl(s, x, 5.6, 0.55, z, z + 1.6, c.pale); }
    for (const i of range(6)) s.box(-1.8 + i * 0.75, 5.4, 0.4, 0.8, z, z + 0.3, i % 2 ? c.pale : c.steel, { lines: 0.5 });
    s.box(-9.4, 4.2, 2.6, 2.4, z, z + 1.1, c.steel);
    return s.render({ margin: 74 });
  },

  // Program on a laptop, built from blocks that fit together. The line and the block being changed are red.
  'software-engineering': () => {
    const s = new Scene(); s.floor(-14, -11, 28, 24);
    const p = laptop(s, -10, -4, 13, 8.6, 0, 9.4);
    s.flat(onY(p.x, p.y, p.z + p.h - 0.7, p.w, 0.7), c.deep); for (const i of range(3)) s.flat(circle(p.x + 0.5 + i * 0.6, p.z + p.h - 0.35, 0.17, 20).map(([a, b]) => [a, p.y + 0.01, b]), c.pale);
    for (const i of range(9)) s.line([[p.x + 0.4, p.y + 0.01, p.z + p.h - 1.4 - i * 0.68], [p.x + 0.7, p.y + 0.01, p.z + p.h - 1.4 - i * 0.68]], { color: c.steel, width: 3, opacity: 0.6 });
    code(s, p.x + 1.2, p.y + 0.01, p.z + p.h - 1.4, [[0, 4.6], [0.8, 6], [0.8, 3.4], [1.6, 7], [1.6, 4.4], [1.6, 6], [0.8, 3], [0, 1.6], [0, 5.2]], 0.68, 4);
    const block = (x, y, z, k) => { s.box(x, y, 2.6, 2.6, z, z + 1.8, k); for (const a of [0.75, 1.85]) for (const b of [0.75, 1.85]) cyl(s, x + a, y + b, 0.36, z + 1.8, z + 2.1, k); };
    shade(s, 6, -3, 5.4, 8, 0, 0.6);
    for (const [x, y, z, k] of [[6, -3, 0, c.blue], [8.6, -3, 0, c.steel], [6, -0.4, 0, c.pale], [8.6, -0.4, 0, c.blue], [6, 2.2, 0, c.steel], [8.6, 2.2, 0, c.pale], [6, -3, 1.8, c.pale], [8.6, -3, 1.8, c.blue], [6, -0.4, 1.8, c.steel], [6, -3, 3.6, c.blue]]) block(x, y, z, k);
    s.line([[9.9, 0.9, 2.2], [9.9, 0.9, 5]], { dash: '8 7' }); block(8.6, -0.4, 5, c.red);
    return s.render({ margin: 74 });
  },

  // Circuit on a breadboard. The LED is red.
  'electronics-engineering': () => {
    const s = new Scene(); s.floor(-15, -11, 30, 22);
    shade(s, -11, -5, 22, 10, 0, 0.6); s.box(-11, -5, 22, 10, 0, 1.4, c.pale); const z = 1.4;
    s.flat(lift(rect(-11, -0.35, 22, 0.7), z + 0.01), c.steel);
    for (const y of [-4.5, 4.5]) for (const e of [-0.45, 0.45]) s.line(lift([[-10.4, y + e], [10.4, y + e]], z + 0.01), { color: c.blue, width: 2, opacity: 0.8 });
    for (const i of range(34)) for (const y of [-4.5, -3.4, -2.8, -2.2, -1.6, -1, 1, 1.6, 2.2, 2.8, 3.4, 4.5]) s.flat(lift(rect(-10.1 + i * 0.61, y - 0.11, 0.22, 0.22), z + 0.01), c.navy, 0.75);
    const jump = (a, b, h, k) => s.tube(curve([...a, z], [...a, z + h], [...b, z + h], [...b, z]), 0.17, k);
    jump([-9.5, -4.5], [-9.5, -2.2], 1.8, c.blue); jump([7.4, -4.5], [7.4, -1.6], 1.8, c.steel);
    // Chip across the gap
    for (const i of range(7)) { const x = -5.6 + i * 0.75; s.box(x, 0.9, 0.3, 0.25, z, z + 0.7, c.steel, { lines: 0.5 }); }
    s.box(-5.9, -0.9, 5.4, 1.8, z + 0.4, z + 1.3, c.navy); s.line(lift(circle(-5.4, 0.4, 0.2, 20), z + 1.31), { close: true });
    // Resistors
    const resistor = (x, y) => { s.tube([[x - 1.9, y, z], [x - 1.9, y, z + 0.75], [x + 1.9, y, z + 0.75], [x + 1.9, y, z]], 0.09, c.steel); barX(s, x - 1.1, x + 1.1, y, z + 0.75, 0.42, c.blue); for (const e of [-0.6, -0.1, 0.4]) barX(s, x + e, x + e + 0.22, y, z + 0.75, 0.44, c.pale, { lines: 0.4 }); };
    resistor(2.6, -2.6); resistor(-7.6, 2.8);
    for (const [x, y] of [[5.4, -2.2], [-2, 3]]) { cyl(s, x, y, 0.95, z + 0.25, z + 2.9, c.blue); s.line(lift([[x - 0.5, y], [x + 0.5, y]], z + 2.91), {}); }
    jump([-1.2, 1.6], [3.2, 2.2], 2.2, c.steel); jump([8.6, 1.6], [8.6, 4.5], 1.7, c.blue);
    // LED with its light
    for (const e of [-0.3, 0.3]) s.tube([[5.6 + e, 2.2, z], [5.6 + e, 2.2, z + 1.7]], 0.09, c.steel);
    cyl(s, 5.6, 2.2, 1.15, z + 1.7, z + 2.1, c.red); s.cone(5.6, 2.2, 0.98, z + 2.1, 0.98, z + 3.2, c.red); s.ball([5.6, 2.2, z + 3.3], 0.86, c.red);
    for (const i of range(7)) { const a = -0.2 + (i * Math.PI) / 6 * 1.07, q = (r) => [5.6 + r * Math.cos(a) * 0.75, 2.2 - r * Math.cos(a) * 0.75, z + 3.4 + r * Math.sin(a)]; s.line([q(1.9), q(2.7)], { color: '#ff5566', width: 5 }); }
    return s.render({ margin: 74 });
  },

  // One board where power meets computing: coils and a motor on one side, a processor on the other, a red link between them.
  'electrical-and-computer-engineering': () => {
    const s = new Scene(); s.floor(-15, -12, 30, 24);
    slab(s, -12, -6, 10.6, 12, 0.7, c.deep); const z = board(s, 1.4, -6, 10.6, 12, 0, c.deep);
    // Transformer with an iron core and two coils
    const coil = (x, r, n, k) => { for (const i of range(n)) cyl(s, x, -2.4, r, 1.6 + i * 0.44, 1.98 + i * 0.44, k); };
    s.box(-10.6, -3.2, 7.8, 1.6, 0.7, 1.6, c.steel); s.box(-10.2, -2.9, 0.9, 1, 1.6, 6.4, c.steel); coil(-9.2, 1.35, 9, c.blue); coil(-4.4, 1.35, 9, c.pale); s.box(-10.6, -3.2, 7.8, 1.6, 5.6, 6.5, c.steel);
    // Motor
    s.box(-9.4, 2.4, 3.8, 2.6, 0.7, 1.1, c.steel); barX(s, -10, -5.4, 3.7, 2.5, 1.5, c.blue); for (const i of range(6)) s.line(circle(3.7, 2.5, 1.51, 40).map(([a, b]) => [-9.4 + i * 0.7, a, b]).filter(([, a, b]) => a - 3.7 + b - 2.5 > -0.4), { opacity: 0.6 }); barX(s, -5.4, -5, 3.7, 2.5, 1.1, c.steel); barX(s, -5, -3.4, 3.7, 2.5, 0.35, c.pale);
    // Processor
    for (const i of range(7)) { const o = -1.8 + i * 0.6; wire(s, [[8.5, o - 1.4], [9.6, o - 1.4], [11, o * 1.4 - 1]], z); wire(s, [[o + 6.4, 1], [o + 6.4, 2.2], [o * 1.4 + 6.4, 3.2]], z); }
    chip(s, 4.4, -3.4, 4, 4, z, c.blue, 0.9); s.line(lift(rounded(5, -2.8, 2.8, 2.8, 0.4), z + 0.91), { close: true });
    for (const x of [3.4, 6, 8.6]) chip(s, x, 3.6, 1.7, 1.3, z, c.pale, 0.5);
    s.box(2.2, -4.8, 1, 2.4, z, z + 1, c.steel);
    s.tube(curve([-3.1, -2.4, 6.5], [-1, -2.4, 9.5], [2.7, -3.6, 8], [2.7, -3.6, z + 1]), 0.3, c.red);
    return s.render({ margin: 74 });
  },

  // Router in the middle and the machines it connects. One path through the network is red.
  'network-engineering': () => {
    const s = new Scene(); s.floor(-15, -13, 30, 26);
    const spots = [[-10, -8, 'rack'], [0, -10, 'rack'], [10, -8, 'desk'], [-11, 3, 'desk'], [10.5, 3.5, 'desk'], [-1, 10, 'desk']];
    const path = { rack: 4, desk: 4 };
    spots.forEach(([x, y], i) => { const hot = i === 0 || i === 4, o = { color: hot ? '#ff5566' : GLOW, width: hot ? 7 : 4, opacity: 0.95 }; s.line(lift([[x, y], [Math.sign(x) * Math.min(4, Math.abs(x)), y], [Math.sign(x) * Math.min(4, Math.abs(x)) * 0.6, 0]].map(([a, b], k) => (k === 1 && Math.abs(x) < 3 ? [x * 0.5, y * 0.5] : [a, b])), 0.02), o); });
    const server = (x, y) => { shade(s, x - 1.7, y - 1.7, 3.4, 3.4, 0, 0.6); s.box(x - 1.7, y - 1.7, 3.4, 3.4, 0, 7, c.blue); for (const k of range(6)) { s.panel(onY(x - 1.4, y + 1.71, 0.5 + k * 1.05, 2.8, 0.8), DARK, 0.6); s.line([[x - 1.1, y + 1.72, 0.9 + k * 1.05], [x + 0.2, y + 1.72, 0.9 + k * 1.05]], { color: GLOW, width: 3 }); } };
    const desk = (x, y) => { const p = laptop(s, x - 2.4, y - 0.6, 4.8, 3, 0, 3.5); code(s, p.x + 0.4, p.y + 0.01, p.z + p.h - 0.5, [[0, 2], [0.4, 2.4], [0, 1.4]], 0.55); };
    for (const [x, y, k] of spots.slice(0, 5)) k === 'rack' ? server(x, y) : desk(x, y);
    // Router
    s.shadow(lift(circle(0.8, 0.8, 3.6), 0), 0.6); cyl(s, 0, 0, 3.4, 0, 1.7, c.pale); cyl(s, 0, 0, 2.9, 1.7, 1.95, c.blue);
    for (const i of range(4)) { const a = (i * Math.PI) / 2 + Math.PI / 4, q = (r, t = 0) => [r * Math.cos(a) - t * Math.sin(a), r * Math.sin(a) + t * Math.cos(a), 1.97]; s.line([q(0.6), q(2.3)], { width: 6, color: '#fff', opacity: 1 }); s.line(i % 2 ? [q(1.6, 0.55), q(2.35), q(1.6, -0.55)] : [q(1.3, 0.55), q(0.55), q(1.3, -0.55)], { width: 6, color: '#fff', opacity: 1 }); }
    desk(-1, 10);
    return s.render({ margin: 74 });
  },

  // Parts of one machine as a jigsaw. The last piece, coming down, is red.
  'systems-engineering': () => {
    const s = new Scene(), u = 6, r = 1.05; s.floor(-15, -13, 30, 26);
    // Edge of a piece from p to q with a knob to the left (k = 1), to the right (-1) or none (0)
    const edge = (p, q, k) => { const d = [(q[0] - p[0]) / u, (q[1] - p[1]) / u], n = [-d[1], d[0]], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (!k) return [p]; return [p, ...range(21).map((i) => { const a = Math.PI * 1.22 - (i / 20) * Math.PI * 1.44, h = r * 0.62 + r * Math.sin(a); return [m[0] - d[0] * r * -Math.cos(a) + n[0] * k * h, m[1] - d[1] * r * -Math.cos(a) + n[1] * k * h]; })]; };
    const piece = (x, y, [a, b, d, e]) => [...edge([x, y], [x + u, y], a), ...edge([x + u, y], [x + u, y + u], b), ...edge([x + u, y + u], [x, y + u], d), ...edge([x, y + u], [x, y], e)];
    const A = [-u, -u], B = [0, -u], C = [-u, 0], D = [2.6, 2.6];
    s.shadow(lift(rect(-u + 0.7, -u + 0.7, 2 * u, 2 * u), 0), 0.6);
    s.solid(piece(...A, [0, -1, 1, 0]), 0, 1.5, c.blue); s.solid(piece(...B, [0, 0, -1, 1]), 0, 1.5, c.pale); s.solid(piece(...C, [-1, 1, 0, 0]), 0, 1.5, c.steel);
    // What each piece stands for: structure, power and computing
    cyl(s, -3.2, -3.4, 1.7, 1.5, 2.1, c.steel); s.solid(gear(-3.2, -3.4, 14, 0.26), 2.1, 2.9, c.pale); cyl(s, -3.2, -3.4, 0.5, 2.9, 3.6, c.steel);
    chip(s, 1.9, -4.3, 2.4, 2.4, 1.5, c.blue, 0.7);
    s.box(-4.6, 1.8, 2.9, 2, 1.5, 3.4, c.blue); for (const x of [-4.1, -2.7]) cyl(s, x, 2.8, 0.35, 3.4, 3.9, c.pale);
    const last = piece(...D, [1, 0, 0, -1]);
    s.shadow(lift(last, 0), 0.35); for (const p of [[2.6, 2.6], [u + 2.6, 2.6], [2.6, u + 2.6], [u + 2.6, u + 2.6]]) s.line([[...p, 0.1], [...p, 3]], { dash: '8 7', opacity: 0.8 });
    s.solid(last, 3, 4.5, c.red); cyl(s, 5.6, 5.6, 1.5, 4.5, 4.9, c.pale); cyl(s, 5.6, 5.6, 1, 4.9, 5.3, c.steel); s.line([[2.6, 2.6, 3], [0, 0, 1.6]], { dash: '8 7' });
    return s.render({ margin: 74 });
  },

  // Map of customers around a depot. The shortest round is red.
  'operations-research': () => {
    const s = new Scene(); s.floor(-15, -13, 30, 26);
    shade(s, -12, -10, 24, 20, 0, 0.6); s.box(-12, -10, 24, 20, 0, 0.5, c.pale); const z = 0.51;
    for (const i of range(11)) s.line(lift([[-10 + i * 2, -10], [-10 + i * 2, 10]], z), { color: c.steel, opacity: 0.6, width: 1.2 }); for (const i of range(9)) s.line(lift([[-12, -8 + i * 2], [12, -8 + i * 2]], z), { color: c.steel, opacity: 0.6, width: 1.2 });
    const p = [[0, 0], [-4, -7], [3, -7.4], [9, -5], [9.4, 2], [5, 7], [-2.4, 7.2], [-8.6, 4.6], [-9.4, -3]];
    for (const [i, a] of p.entries()) for (const b of p.slice(i + 1)) if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 12) s.line(lift([a, b], z), { color: c.blue, width: 2, opacity: 0.4, dash: '6 7' });
    s.line(lift([...p, p[0]], z), { color: c.red, width: 8, opacity: 1 });
    const stop = ([x, y]) => { s.shadow(lift(circle(x + 0.3, y + 0.3, 0.8), z), 0.4); cyl(s, x, y, 0.85, z, z + 0.4, c.deep); s.cone(x, y, 0.05, z + 0.4, 0.62, z + 2.2, c.blue); s.ball([x, y, z + 2.5], 0.68, c.blue); };
    for (const q of p.slice(1).sort((a, b) => a[0] + a[1] - b[0] - b[1])) if (q[0] + q[1] < 0) stop(q);
    s.shadow(lift(rect(-1.4, -1.4, 4.6, 4.6), z), 0.5); s.box(-2, -2, 4, 4, z, z + 2.4, c.blue); s.solid([[-2.2, z + 2.4], [2.2, z + 2.4], [0, z + 3.8]], -2.2, 2.2, c.steel, Y); s.panel(onY(-1, 2.01, z, 2, 1.7), c.pale); for (const k of range(3)) s.line([[-1, 2.02, z + 0.45 + k * 0.42], [1, 2.02, z + 0.45 + k * 0.42]], { color: c.deep });
    for (const q of p.slice(1).sort((a, b) => a[0] + a[1] - b[0] - b[1])) if (q[0] + q[1] >= 0) stop(q);
    // Van on the way
    const [vx, vy] = [2, 6.2]; s.shadow(lift(rect(vx - 1.2, vy + 0.6, 3.8, 1.8), z), 0.5); for (const x of [vx - 0.6, vx + 1.6]) wheel(s, x, z + 0.4, 0.4, vy + 1.3, vy + 1.6); s.box(vx - 1.5, vy + 0.3, 2.6, 1.3, z + 0.4, z + 2.1, c.pale); s.box(vx + 1.1, vy + 0.3, 1.1, 1.3, z + 0.4, z + 1.5, c.blue); s.panel(onX(vx + 2.21, vy + 0.45, z + 0.9, 1, 0.5), DARK);
    return s.render({ margin: 74 });
  },

  // Multimeter testing the terminals of a panel. Its red lead is the point of contact.
  'electrical-engineering-technology': () => {
    const s = new Scene(); s.floor(-14, -11, 28, 23);
    // Breaker panel
    shade(s, -10, -6, 13, 2.4, 0, 0.6); s.box(-10, -6, 13, 2, 0, 11, c.blue); s.panel(onY(-9.3, -3.99, 0.7, 11.6, 9.6), '#143c74');
    for (const r of range(2)) { s.box(-8.8, -4, 10.6, 0.3, 6.9 - r * 3.9, 7.4 - r * 3.9, c.steel); for (const i of range(7)) { const x = -8.6 + i * 1.48; s.box(x, -4, 1.25, 1, 5.9 - r * 3.9, 8.6 - r * 3.9, c.pale); s.box(x + 0.4, -3, 0.45, 0.45, 7.1 - r * 3.9, 7.8 - r * 3.9, c.deep); s.flat(circle(x + 0.62, 6.35 - r * 3.9, 0.2, 20).map(([a, b]) => [a, -2.99, b]), c.navy); } }
    // Multimeter lying in front
    const z = 1.5; s.shadow(lift(rounded(3.6, 1.2, 6, 9.4, 0.8), 0), 0.65); s.solid(rounded(3, 0.6, 6, 9.4, 0.8), 0, z, c.blue); s.solid(rounded(3.5, 1.1, 5, 8.4, 0.6), z, z + 0.25, c.steel);
    s.panel(lift(rect(4, 1.6, 4, 2.2), z + 0.26), DARK); const seg = (x, y, on) => { const q = [[[0, 0], [0.55, 0]], [[0.55, 0], [0.55, 0.65]], [[0.55, 0.65], [0.55, 1.3]], [[0, 1.3], [0.55, 1.3]], [[0, 0.65], [0, 1.3]], [[0, 0], [0, 0.65]], [[0, 0.65], [0.55, 0.65]]]; for (const i of on) s.line(q[i].map(([a, b]) => [x + a, y + b, z + 0.28]), { width: 4, color: '#fff', opacity: 1 }); };
    seg(4.7, 2.05, [1, 2]); seg(5.7, 2.05, [0, 1, 6, 4, 3]); seg(6.7, 2.05, [0, 1, 2, 3, 4, 5]);
    for (const i of range(12)) { const a = (i * Math.PI) / 6; s.line([1.45, 1.75].map((r) => [6 + r * Math.cos(a), 5.8 + r * Math.sin(a), z + 0.27]), { color: c.deep, width: 3 }); }
    cyl(s, 6, 5.8, 1.25, z + 0.25, z + 0.7, c.deep); s.line(lift([[6, 5.8], [5.2, 5]], z + 0.72), { width: 6, color: '#fff', opacity: 1 });
    for (const [x, k] of [[4.8, c.navy], [7.2, c.red]]) cyl(s, x, 8.7, 0.45, z + 0.25, z + 0.8, k);
    // Leads and probes
    const probe = (tip, k, from, via) => { const e = [tip[0], tip[1] + 3.2, tip[2] + 1.4]; s.tube(curve(from, via, [e[0], e[1] + 3, e[2] + 1], e), 0.2, k); s.tube([e, [tip[0], tip[1] + 0.9, tip[2] + 0.4]], 0.36, k); s.tube([[tip[0], tip[1] + 0.9, tip[2] + 0.4], tip], 0.1, c.pale); };
    probe([-5, -2.95, 2.45], c.navy, [4.8, 8.7, z + 0.8], [2, 11, 5]); probe([-0.55, -2.95, 2.45], c.red, [7.2, 8.7, z + 0.8], [7, 12, 8]);
    return s.render({ margin: 74 });
  },

  // Desktop computer with its side open. The memory module going in is red.
  'computer-engineering-technology': () => {
    const s = new Scene(); s.floor(-14, -12, 28, 24);
    shade(s, -8, -4, 13, 6.4, 0, 0.65); s.box(-8, -4, 13, 0.4, 0, 13, c.steel); s.box(-8, -4, 0.4, 6, 0, 13, c.steel); s.box(-8, -4, 13, 6, 0, 0.5, c.blue);
    const f = -3.59; s.panel(onY(-7, f, 3.4, 9.4, 9), '#1b4f9c'); for (const i of range(6)) s.line([[-6.6 + i * 0.5, f + 0.01, 4], [-6.6 + i * 0.5, f + 0.01, 6 + (i % 3) * 0.5], [-5 + i * 0.7, f + 0.01, 7.4]], { color: GLOW, opacity: 0.6 });
    // Cooler, cards and memory
    s.box(-5.6, f, 3.6, 0.8, 7.8, 11.4, c.steel); barY(s, f + 0.8, f + 1.7, -3.8, 9.6, 1.6, c.pale, { holes: [circle(-3.8, 9.6, 1.35, 40)] }); for (const i of range(7)) { const a = (i * 2 * Math.PI) / 7, q = (r, t) => [-3.8 + r * Math.cos(a + t), f + 1.65, 9.6 + r * Math.sin(a + t)]; s.flat([q(0.3, 0), q(1.3, 0.1), q(1.3, 0.65), q(0.3, 0.9)], c.blue); } barY(s, f + 1.6, f + 1.8, -3.8, 9.6, 0.42, c.deep);
    for (const i of range(3)) s.box(-0.9 + i * 0.8, f, 0.35, 1.1, 7.6, 11.8, i === 1 ? c.navy : c.blue);
    s.box(-6.8, f, 7.6, 2.6, 4.6, 6, c.pale); for (const x of [-5, -1.4]) { barY(s, f + 2.6, f + 2.7, x, 5.3, 0.55, c.blue); }
    s.box(-7.5, -3.5, 5.4, 5.2, 0.5, 3, c.steel); for (const i of range(6)) s.line([[-7 + i * 0.75, 1.71, 1], [-7 + i * 0.75, 1.71, 2.5]], { color: c.deep, width: 4 });
    for (const k of range(3)) s.box(2.4, -3.5, 2.2, 4.8, 1.2 + k * 1.3, 2.1 + k * 1.3, c.pale);
    s.box(-8, -4, 13, 0.5, 12.6, 13, c.blue); s.box(-8, 1.5, 13, 0.5, 12.6, 13, c.blue); s.box(-8, -4, 0.5, 6, 12.6, 13, c.blue); s.box(4.6, -4, 0.4, 6, 0, 13, c.blue); for (const k of range(8)) s.line([[5.01, -2.8, 2 + k * 0.6], [5.01, 0.8, 2 + k * 0.6]], { opacity: 0.6 }); s.solid(circle(-1, 11.4, 0.45, 32), 5, 5.15, c.pale, X);
    // Module on its way in
    const m = 5.2; for (const z of [7.8, 11.4]) s.line([[0.08, f + 1.2, z], [0.08, m, z]], { dash: '8 7' }); s.box(-0.1, m, 0.4, 1.4, 7.4, 11.8, c.red); for (const k of range(4)) s.panel(onX(0.31, m + 0.3, 7.8 + k * 1, 0.8, 0.7), DARK, 0.6);
    // Side cover and screwdriver on the floor
    slab(s, 6.8, -6.4, 5.2, 9.6, 0.35, c.steel); for (const i of range(5)) s.line(lift([[7.8 + i * 0.6, -4.8], [7.8 + i * 0.6, -1.6]], 0.36), { color: c.deep, width: 4 });
    s.shadow(lift(rect(6.6, 6.4, 6, 0.8), 0), 0.5); barX(s, 6.2, 9.2, 6.2, 0.6, 0.6, c.blue); barX(s, 9.2, 9.5, 6.2, 0.6, 0.35, c.steel); barX(s, 9.5, 12.6, 6.2, 0.6, 0.18, c.pale);
    return s.render({ margin: 74 });
  },

  // Rover that sees and picks. The object it found is red.
  'robotics-engineering': () => {
    const s = new Scene(); s.floor(-14, -12, 29, 24);
    s.shadow(lift(rect(-7.2, -3.2, 12, 8.4), 0), 0.7);
    for (const x of [-6, -1.4, 3.2]) wheel(s, x, 1.5, 1.5, -4.6, -3.2);
    s.box(-7.4, -3.2, 12, 6.4, 1.8, 4, c.blue); s.box(-6.6, -2.6, 10.4, 5.2, 4, 4.5, c.pale);
    for (const x of [-6, -1.4, 3.2]) wheel(s, x, 1.5, 1.5, 3.2, 4.6);
    for (const y of [-2, 1.2]) s.panel(onX(4.61, y, 2.5, 0.9, 0.8), '#ffffff'); s.line([[-6.6, 3.21, 3.4], [3.6, 3.21, 3.4]], { opacity: 0.4 });
    // Solar cells, mast and camera
    s.panel(lift(rect(-6.2, -2.2, 4.6, 4.4), 4.51), '#17478f'); for (const i of [1, 2, 3]) { s.line(lift([[-6.2 + i * 1.15, -2.2], [-6.2 + i * 1.15, 2.2]], 4.52), { opacity: 0.6 }); s.line(lift([[-6.2, -2.2 + i * 1.1], [-1.6, -2.2 + i * 1.1]], 4.52), { opacity: 0.6 }); }
    cyl(s, 0, -1.6, 0.32, 4.5, 9, c.steel); s.box(-0.9, -2.9, 1.8, 2.6, 9, 10.7, c.pale); for (const y of [-2.2, -1]) { barX(s, 0.9, 1.2, y, 9.85, 0.45, c.deep); barX(s, 1.2, 1.24, y, 9.85, 0.24, c.pale); }
    // Object, with the lines of sight to it
    const O = [11.2, 1.2]; for (const [a, b] of [[-0.8, -0.8], [0.8, -0.8], [0.8, 0.8], [-0.8, 0.8]]) s.line([[1.2, -1.6, 9.85], [O[0] + a, O[1] + b, 1.6]], { color: '#ff8a95', dash: '7 8', width: 2, opacity: 0.8 });
    s.shadow(lift(rect(O[0] - 0.4, O[1] - 0.4, 2, 2), 0), 0.6); s.box(O[0] - 0.8, O[1] - 0.8, 1.6, 1.6, 0, 1.6, c.red);
    // Arm
    const y = 1.2, bar = (a, b, y0, y1, k) => s.solid(link(a, b), y + y0, y + y1, k, Y); cyl(s, 2.4, y, 1, 4.5, 5.2, c.steel);
    bar([2.4, 5.9, 0.75], [4.8, 9.2, 0.6], -0.4, 0.4, c.steel); barY(s, y + 0.4, y + 0.75, 2.4, 5.9, 0.6, c.blue); bar([4.8, 9.2, 0.7], [10, 7.2, 0.45], 0.4, 1, c.pale); barY(s, y + 1, y + 1.3, 4.8, 9.2, 0.5, c.blue);
    s.box(9.6, y - 0.1, 0.8, 1, 4.4, 7, c.steel); s.box(9.9, y - 1.4, 0.7, 3.4, 3.9, 4.4, c.blue); for (const e of [-1.4, 1.6]) s.box(10, y + e, 0.5, 0.35, 1.7, 3.9, c.steel);
    for (const r of [2, 3]) s.line(lift(circle(O[0], O[1], r, 60), 0.02), { color: '#ff8a95', opacity: 0.6, dash: '6 7', close: true });
    return s.render({ margin: 74 });
  },

  // Motor, screw and table under electronic control. The table is red.
  'mechatronics-engineering': () => {
    const s = new Scene(); s.floor(-15, -11, 31, 23);
    slab(s, -12, -5.5, 24, 7, 1, c.deep); for (const y of [-4.4, -0.4]) { s.box(-6.4, y, 17, 0.9, 1, 1.7, c.steel); s.line(lift([[-6.4, y + 0.45], [10.6, y + 0.45]], 1.71), { opacity: 0.6 }); }
    // Motor and coupling
    s.box(-11.4, -4, 4, 4, 1, 5, c.blue); for (const k of range(5)) s.line([[-11.4, 0.01, 1.6 + k * 0.7], [-7.4, 0.01, 1.6 + k * 0.7]], { opacity: 0.55 }); s.box(-7.4, -4.2, 0.5, 4.4, 1, 5.2, c.steel); barX(s, -6.9, -5.6, -2, 3, 0.75, c.pale);
    // Screw
    const screw = (a, b) => { barX(s, a, b, -2, 3, 0.45, c.steel); for (let x = a + 0.2; x < b - 0.1; x += 0.36) s.line(range(9).map((i) => { const t = -0.8 + (i / 8) * 2.8; return [x + i * 0.03, -2 + 0.46 * Math.cos(t), 3 + 0.46 * Math.sin(t)]; }), { opacity: 0.8, width: 1.4 }); };
    screw(-5.6, 9.8);
    s.shadow(lift(rect(-0.4, -4.8, 6, 6), 1.01), 0.5); for (const y of [-4.6, -0.6]) s.box(0.4, y, 4.2, 1.3, 1.7, 2.5, c.blue); s.box(1.2, -3, 2.6, 2, 2.2, 3.9, c.pale); s.box(-0.6, -5, 6.2, 6, 3.9, 4.7, c.red); for (const [a, b] of [[0.2, -4.2], [4.8, -4.2], [0.2, 0.2], [4.8, 0.2]]) s.flat(lift(circle(a, b, 0.24, 20), 4.72), '#7d1222');
    s.box(9.8, -3.6, 0.8, 3.2, 1, 4.6, c.steel); barX(s, 10.6, 11.2, -2, 3, 0.5, c.pale);
    // Scale that reads the true position
    s.box(-6.4, 0.75, 17, 0.3, 1, 1.5, c.pale); for (const i of range(34)) s.line([[-6.2 + i * 0.5, 1.06, 1.45], [-6.2 + i * 0.5, 1.06, i % 5 ? 1.3 : 1.15]], { color: c.deep, width: 1.6 });
    s.box(1.8, 1.06, 1.6, 0.7, 1.1, 3.9, c.blue);
    // Controller
    const z = board(s, -6, 5, 11, 5.6); chip(s, -1.4, 6.4, 2.6, 2.6, z, c.blue, 0.7); for (const i of range(6)) { const o = 6.6 + i * 0.4; wire(s, [[1.6, o], [2.6 + i * 0.1, o], [3.6, 5.8 + i * 0.7]], z); wire(s, [[-1.8, o], [-3 - i * 0.1, o], [-4, 5.8 + i * 0.7]], z); }
    s.box(-5.4, 5.6, 1, 4.2, z, z + 1, c.pale); s.box(3.4, 5.6, 1, 4.2, z, z + 1, c.pale); for (const x of [-2.6, -1.4]) cyl(s, x, 9.8, 0.4, z, z + 1.1, c.steel);
    s.tube(curve([-9.4, 0, 2.2], [-9.4, 5, 2.4], [-8, 7.6, 3], [-5, 7.6, z + 1]), 0.24, c.steel); s.tube(curve([2.6, 1.8, 2.2], [2.6, 4.4, 2.6], [4, 4.6, 3.4], [3.9, 6.6, z + 1]), 0.2, c.steel);
    return s.render({ margin: 74 });
  },

  // Wall that lets good traffic through and stops the red one, in front of the servers it protects.
  'cybersecurity-engineering': () => {
    const s = new Scene(); s.floor(-16, -12, 32, 24);
    for (const y of [-6, 0, 6]) s.line(lift([[-7, y], [14, y]], 0.02), { color: GLOW, width: 3, opacity: 0.6, dash: '10 8' });
    // Servers behind the wall
    for (const y of [-7.6, -3.3, 1]) { shade(s, -13, y, 4, 3.8, 0, 0.6); s.box(-13, y, 4, 3.8, 0, 8.4, c.blue); for (const k of range(7)) { s.panel(onX(-8.99, y + 0.35, 0.6 + k * 1.08, 3.1, 0.8), DARK, 0.6); s.line([[-8.98, y + 0.7, 1 + k * 1.08], [-8.98, y + 2, 1 + k * 1.08]], { color: GLOW, width: 3 }); s.line([[-8.98, y + 2.9, 1 + k * 1.08], [-8.98, y + 3.1, 1 + k * 1.08]], { color: '#fff', width: 4 }); } }
    padlock(s, -12.6, 5.6, 3.4, c.pale);
    // Brick wall with one gate
    const bw = 2.1, bh = 1.15; s.shadow(lift(rect(-2, -9.4, 3.4, 20), 0), 0.6);
    for (const r of range(7)) for (const i of range(11)) { const y0 = Math.max(-9.6, -9.6 + (i - (r % 2 ? 0.5 : 0)) * bw), y1 = Math.min(9.6, -9.6 + (i + 1 - (r % 2 ? 0.5 : 0)) * bw); if (y1 - y0 < 0.2) continue; const gate = y0 < 1.9 && y1 > -1.9 && r < 3; if (gate) { if (y0 < -1.9) s.box(-1, y0, 1.6, -1.9 - y0, r * bh, (r + 1) * bh, c.steel); if (y1 > 1.9) s.box(-1, 1.9, 1.6, y1 - 1.9, r * bh, (r + 1) * bh, c.steel); continue; } s.box(-1, y0, 1.6, y1 - y0, r * bh, (r + 1) * bh, (r * 3 + i) % 4 ? c.steel : c.pale); }
    // Packets: two reach the gate, the red ones are stopped
    const packet = (x, y, k, z = 0) => { s.shadow(lift(rect(x + 0.3, y + 0.3, 1.8, 1.8), 0), 0.5); s.box(x, y, 1.8, 1.8, z, z + 1.8, k); s.line([[x + 1.81, y, z + 1.8], [x + 1.81, y + 0.9, z + 0.9], [x + 1.81, y + 1.8, z + 1.8]], { width: 2.2, color: k === c.pale ? c.deep : '#fff' }); };
    packet(2.6, -6.9, c.red); packet(5.8, -6.9, c.red); packet(4.4, -0.9, c.pale); packet(8.4, -0.9, c.pale); packet(2.6, 5.1, c.red);
    for (const y of [-6, 6]) for (const a of [-0.9, 0, 0.9]) s.line([[1.1, y + a * 0.7, 1 + Math.abs(a)], [1.9, y + a * 1.4, 1.2 + Math.abs(a) * 1.7]], { color: '#ff8a95', width: 4 });
    return s.render({ margin: 74 });
  },

  // Tower with its antennas and the signal reaching a dish. The transmitter at the top is red.
  'telecommunications-engineering': () => {
    const s = new Scene(); s.floor(-14, -12, 29, 25);
    const H = 15, x = -3, y = -3, T = 0.14, half = (z) => 2 - 1.55 * (z / H), at = (i, z) => [x + [-1, 1, 1, -1][i] * half(z), y + [-1, -1, 1, 1][i] * half(z), z], n = 9;
    s.shadow(lift(rect(x - 1.6, y - 1.6, 5, 5), 0), 0.6); s.box(x - 3, y - 3, 6, 6, 0, 0.5, c.deep);
    const side = (i) => { const j = (i + 1) % 4; for (const k of range(n)) { const a = 0.5 + ((H - 0.5) * k) / n, b = 0.5 + ((H - 0.5) * (k + 1)) / n; s.tube([at(i, a), at(j, b)], T * 0.6, c.steel); s.tube([at(j, a), at(i, b)], T * 0.6, c.steel); s.tube([at(i, b), at(j, b)], T * 0.6, c.steel); } }, leg = (i) => s.tube([at(i, 0.5), at(i, H)], T * 1.2, c.pale);
    leg(0); side(0); side(3); leg(1); leg(3); side(1); side(2); leg(2);
    // Dishes and panel antennas
    const dish = (px, py, z, r, k) => { barX(s, px, px + 0.5, py, z, r * 0.55, c.steel); barX(s, px + 0.5, px + 0.85, py, z, r, k); s.solid(circle(py, z, r * 0.78, 40), px + 0.86, px + 0.87, c.steel, X); barX(s, px + 0.87, px + 1.5, py, z, 0.1, c.pale); };
    dish(x + half(8) - 0.2, y, 8, 1.5, c.pale); dish(x + half(11) - 0.2, y, 11, 1.05, c.blue);
    const drum = (px, py, z, r) => { barY(s, py, py + 0.6, px, z, r, c.blue); barY(s, py + 0.6, py + 0.7, px, z, r * 0.8, c.pale); }; drum(x, y + half(9.4), 9.4, 1.2);
    s.box(x - 1.3, y - 1.3, 2.6, 2.6, 12, 12.3, c.steel); for (const [a, b, w, d] of [[-1.3, 1.3, 0.8, 0.35], [0.5, 1.3, 0.8, 0.35], [1.3, -1.3, 0.35, 0.8], [1.3, 0.4, 0.35, 0.8]]) s.box(x + a, y + b, w, d, 11.8, 14.6, c.pale);
    cyl(s, x, y, 0.5, H, H + 0.4, c.steel); s.cone(x, y, 0.3, H + 0.4, 0.12, H + 2.2, c.red); s.ball([x, y, H + 2.6], 0.55, c.red);
    for (const e of [1, -1]) wave(s, (r, a) => [x + e * r * Math.cos(a) * 0.75, y - e * r * Math.cos(a) * 0.75, H + 2.6 + r * Math.sin(a)], [1.7, 2.9, 4.1], 0.6);
    // Ground station: cabin and big dish
    shade(s, -9.4, 3.4, 4.6, 4, 0, 0.6); s.box(-9.4, 3.4, 4.6, 4, 0, 3, c.blue); s.box(-9.6, 3.2, 5, 4.4, 3, 3.4, c.pale); s.panel(onY(-8.8, 7.41, 0, 1.4, 2.3), DARK); for (const k of range(4)) s.line([[-6.8, 7.42, 1 + k * 0.4], [-5.4, 7.42, 1 + k * 0.4]], { opacity: 0.7 });
    s.shadow(lift(circle(7, 5, 3), 0), 0.6); cyl(s, 6.4, 4.4, 1.7, 0, 0.6, c.steel); s.cone(6.4, 4.4, 0.9, 0.6, 0.6, 3.4, c.blue);
    { const p = [6.4, 4.4, 5.6], ring = (r, w) => circle(0, 0, r, 56).map(([a, b]) => [p[0] + a * 0.7 - w * 0.4, p[1] - a * 0.7 + 0, p[2] + b * 0.9]); s.panel(ring(3.5, 0), c.steel, 0.95); s.panel(ring(3.1, 0), c.pale, 0.7); s.panel(ring(1.9, 0), '#cfdff7', 0.4); for (const a of [0.7, 2.6, 4.71]) s.line([[p[0] + 3 * Math.cos(a) * 0.7, p[1] - 3 * Math.cos(a) * 0.7, p[2] + 3 * Math.sin(a) * 0.9], [p[0] + 1.6, p[1] + 1.6, p[2] + 0.4]], { width: 3.4, color: c.deep }); s.ball([p[0] + 1.6, p[1] + 1.6, p[2] + 0.4], 0.4, c.blue); }
    return s.render({ margin: 74 });
  },

  // White light opened by a prism on an optical bench. The laser and its beam are red.
  'optical-engineering': () => {
    const s = new Scene(); s.floor(-16, -12, 32, 24);
    shade(s, -13, -9, 26, 18, 0, 0.6); s.box(-13, -9, 26, 18, 0, 1, c.deep); for (const i of range(17)) for (const j of range(11)) s.flat(lift(circle(-12 + i * 1.5, -7.5 + j * 1.5, 0.13, 12), 1.01), '#0a2247');
    const z = 3.4, post = (x, y) => { cyl(s, x, y, 0.85, 1, 1.3, c.steel); cyl(s, x, y, 0.28, 1.3, z - 1.2, c.steel); };
    const beam = (pts, w = 5) => { s.line(pts, { color: '#ff5566', width: w * 2.6, opacity: 0.25 }); s.line(pts, { color: '#ff5566', width: w, opacity: 1 }); };
    // Laser, lens, mirror and detector at the back
    s.box(-11.6, -6.9, 5, 2.4, 1, 1.8, c.steel); barX(s, -12, -6, -5.7, z, 0.95, c.red); barX(s, -6, -5.6, -5.7, z, 0.45, c.steel);
    beam([[-5.6, -5.7, z], [-0.7, -5.7, z]]);
    const lens = (x, y) => { post(x, y); s.solid(circle(y, z, 1.75, 56), x - 0.25, x + 0.25, c.blue, { ...X, holes: [circle(y, z, 1.4, 56)] }); s.flat(circle(y, z, 1.4, 56).map(([a, b]) => [x + 0.2, a, b]), '#d7e7ff', 0.55); s.line(range(12).map((i) => { const t = 0.5 + i * 0.09; return [x + 0.21, y + 1.05 * Math.cos(t + 1.2), z + 1.05 * Math.sin(t + 1.2)]; }), { width: 4 }); };
    lens(-0.7, -5.7); beam([[-0.4, -5.7, z], [8.6, -5.7, z]], 3.4);
    post(8.8, -5.7); s.solid([[8.2, -6.9], [8.6, -7.3], [10.4, -5.5], [10, -5.1]].map(([a, b]) => [a, b]), z - 1.5, z + 1.5, c.pale); beam([[8.9, -5.7, z], [8.9, 3.4, z]], 3.4);
    // Prism on its stand; the beam of white light enters from the left and leaves as a fan
    const tri = [[-3.6, 6.4], [2.2, 6.4], [-0.7, 1.4]]; cyl(s, -0.7, 4.6, 2.9, 1, 1.5, c.steel);
    s.line([[-11, 3.2, z], [-2, 4, z]], { color: '#ffffff', width: 9, opacity: 0.95 }); s.box(-12, 2.2, 1.6, 2, 1, 4.4, c.blue);
    s.solid(tri, 1.5, 5.2, c.steel, { opacity: 0.72 }); s.line([[-2, 4, 5.21], [0.4, 4.2, 5.21]], { color: '#fff', width: 3, opacity: 0.8 });
    for (const [i, k] of ['#ffffff', '#cfe3ff', '#9cc6ff', '#5fa0ff', '#2f74e6'].entries()) s.line([[0.6, 4.1, z], [7, 5.2 + i * 0.75, z]], { color: k, width: 6, opacity: 0.95 });
    s.box(7, 4.6, 0.4, 4, 1, 5.2, c.pale); for (const [i, k] of ['#ffffff', '#cfe3ff', '#9cc6ff', '#5fa0ff', '#2f74e6'].entries()) s.flat(onX(7.41, 4.95 + i * 0.68, 1.6, 0.62, 3), k);
    s.box(8.1, 3.4, 1.6, 1.4, 1, 4.6, c.blue); s.line(lift([[8.4, 4.1], [9.4, 4.1]], 4.61), {});
    return s.render({ margin: 74 });
  },
};
