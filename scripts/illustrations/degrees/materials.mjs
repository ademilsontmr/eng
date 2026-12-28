// Engineering degrees: materials, chemistry, energy, health and the broad programs.
import { Scene, around, circle, curve, gear, lift, link, onX, onY, palette as c, range, rect } from '../iso.mjs';
import { rounded, scatter, slab } from '../parts.mjs';
import { DARK, GLOW, X, Y, barX, barY, chip, cyl, shade, tree } from './kit.mjs';

const byDepth = (list) => [...list].sort((a, b) => a[0] + a[1] - b[0] - b[1]);
/** The half of a ring that faces the viewer, for lines around a cylinder. */
const front = (x, y, r, z, n = 24) => range(n + 1).map((j) => { const t = -Math.PI / 4 + (j / n) * Math.PI; return [x + r * Math.cos(t), y + r * Math.sin(t), z]; });
/** Shape painted on the face of a cylinder, between two angles and two heights. */
const label = (x, y, r, z0, z1, a0, a1) => [...range(17).map((i) => { const t = a0 + ((a1 - a0) * i) / 16; return [x + r * Math.cos(t), y + r * Math.sin(t), z0]; }), ...range(17).map((i) => { const t = a1 - ((a1 - a0) * i) / 16; return [x + r * Math.cos(t), y + r * Math.sin(t), z1]; })];
/** Body turned on a lathe: [radius, height] from the bottom up. */
const turned = (s, x, y, profile, k) => { for (const i of range(profile.length - 1)) s.cone(x, y, profile[i][0], profile[i][1], profile[i + 1][0], profile[i + 1][1], k); };

export default {
  // Bioreactor with its culture seen through the glass. The living culture is red.
  'biochemical-engineering': () => {
    const s = new Scene(); s.floor(-13, -11, 27, 22); const x = -1, y = -1, R = 3.6, z = 2.6;
    s.shadow(lift(circle(x + 0.8, y + 0.8, 4.4), 0), 0.6); for (const [a, b] of [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4]]) s.box(x + a - 0.25, y + b - 0.25, 0.5, 0.5, 0, z + 1, c.steel);
    s.cone(x, y, 2, z - 0.8, R, z + 0.6, c.steel); cyl(s, x, y, R, z + 0.6, z + 9.4, c.steel); s.box(x + 2.15, y + 2.15, 0.5, 0.5, 0, z + 1, c.steel);
    // Window: liquid, stirrer, cells and bubbles
    const A0 = -0.35, A1 = 1.95, on = (t, h, r = R + 0.03) => [x + r * Math.cos(t), y + r * Math.sin(t), h]; s.panel(label(x, y, R + 0.01, z + 1.4, z + 8.6, A0, A1), DARK, 0.9); s.panel(label(x, y, R + 0.02, z + 1.4, z + 7, A0, A1), '#a92a40', 0.7);
    s.line([on(0.79, z + 8.6), on(0.79, z + 2.2)], { color: c.pale, width: 9, opacity: 1 }); for (const h of [2.6, 5]) s.panel(label(x, y, R + 0.04, z + h, z + h + 0.7, 0.35, 1.23), c.pale);
    for (const [i, [a, b]] of scatter(30).entries()) { const t = A0 + 0.15 + a * (A1 - A0 - 0.3), h = z + 1.8 + b * 4.7; if (Math.abs(t - 0.79) < 0.14) continue; const r = i % 3 ? 0.17 : 0.3, q = range(18).map((k) => on(t + (r * Math.cos((k * Math.PI) / 9)) / R, h + r * Math.sin((k * Math.PI) / 9))); s.panel(q, i % 3 ? '#ffd3d8' : c.red, 0.7); }
    for (const h of [0.9, 9]) s.line(front(x, y, R + 0.02, z + h), { width: 3 });
    // Lid with motor and pipes
    cyl(s, x, y, R + 0.35, z + 9.4, z + 9.9, c.pale); for (const b of byDepth(range(12).map((i) => [x + 3.55 * Math.cos(i * 0.524), y + 3.55 * Math.sin(i * 0.524)]))) cyl(s, ...b, 0.16, z + 9.9, z + 10.2, c.steel); cyl(s, x, y, 1.1, z + 9.9, z + 11, c.steel); cyl(s, x, y, 0.95, z + 11, z + 13, c.blue);
    s.tube(curve([x + 2.2, y - 0.6, z + 9.9], [x + 2.2, y - 0.6, z + 12.4], [x + 8, y - 0.6, z + 12.4], [x + 8, y - 0.6, 6.4]), 0.22, c.blue);
    // Nutrient tank and control panel
    s.shadow(lift(circle(x + 8.6, y, 1.9), 0), 0.5); cyl(s, x + 8, y - 0.6, 1.8, 0, 5.4, c.blue); s.cone(x + 8, y - 0.6, 1.8, 5.4, 0.4, 6.4, c.blue); s.line(front(x + 8, y - 0.6, 1.81, 3), { width: 3 });
    shade(s, -9.6, 3, 3, 3); s.box(-10, 2.6, 3.6, 2.4, 0, 6.6, c.pale); s.panel(onY(-9.6, 5.01, 3.4, 2.8, 2.6), DARK); s.line(range(20).map((i) => [-9.4 + i * 0.125, 5.02, 3.8 + 1.7 / (1 + Math.exp(-(i - 9) * 0.6))]), { color: '#ff6b78', width: 5 }); for (const i of range(3)) s.flat(circle(-9.2 + i * 1, 2.7, 0.26, 24).map(([a, b]) => [a, 5.01, b]), c.blue);
    // Flask and culture dishes
    { const a = 6.4, b = 6.4; s.shadow(lift(circle(a + 0.4, b + 0.4, 1.8), 0), 0.5); s.cone(a, b, 1.8, 0, 1.15, 1.6, c.red); s.cone(a, b, 1.15, 1.6, 0.5, 3.1, '#e3edfc'); cyl(s, a, b, 0.5, 3.1, 4.2, '#e3edfc'); cyl(s, a, b, 0.65, 4.2, 4.5, c.pale); }
    for (const [a, b] of [[1.6, 6.6], [2.2, 9]]) { cyl(s, a, b, 1.3, 0, 0.5, c.pale); s.flat(lift(circle(a, b, 1.08), 0.51), '#bcd6ff'); for (const [i, j] of [[-0.4, 0.2], [0.4, -0.3], [0.3, 0.5]]) s.flat(lift(circle(a + i, b + j, 0.2, 16), 0.52), c.red); }
    return s.render({ margin: 74 });
  },

  // Kiln open, with the pieces it fires. The glow of the oven is red.
  'ceramic-engineering': () => {
    const s = new Scene(); s.floor(-14, -11, 29, 23);
    // Kiln: thick bricks around a glowing chamber
    const x = -11, y = -8, w = 13, h = 11, f = 0; shade(s, x, y, w, f - y, 0, 0.65); s.box(x - 0.4, y - 0.4, w + 0.8, f - y + 0.8, 0, 0.8, c.deep); s.box(x, y, w, f - y, 0.8, h, c.steel);
    for (const i of range(9)) for (const j of range(8)) { const z = 0.8 + i * 1.133, o = i % 2 ? 0.8 : 0; if (o + j * 1.65 < w - 0.1) s.line([[x + o + j * 1.65, f + 0.01, z], [x + o + j * 1.65, f + 0.01, z + 1.13]], { opacity: 0.6, width: 1.4 }); s.line([[x, f + 0.01, z], [x + w, f + 0.01, z]], { opacity: 0.6, width: 1.4 }); }
    const mouth = (g, k) => [[x + 2 + g, 2 + g], [x + w - 2 - g, 2 + g], ...range(17).map((i) => { const t = (i / 16) * Math.PI; return [x + w / 2 + (w / 2 - 2 - g) * Math.cos(t), 5.6 + (4.2 - g) * Math.sin(t)]; })].map(([a, b]) => [a, f + k, b]);
    s.panel(mouth(0, 0.02), '#8e1c30', 0.9); s.panel(mouth(0.7, 0.03), c.red, 0); s.panel(mouth(1.5, 0.04), '#ff6470', 0); s.panel(mouth(2.4, 0.05), '#ffb0b6', 0);
    s.flat(lift([[x + 2, f], [x + w - 2, f], [x + w + 0.4, 5.6], [x - 0.4, 5.6]], 0.02), c.red, 0.28);
    // Shelf and pieces inside the mouth
    s.box(x + 2.6, f, 7.8, 0.9, 5, 5.35, c.deep); for (const [a, z] of [[4, 5.35], [6.5, 5.35], [9, 5.35], [4.4, 2.3], [8.6, 2.3]]) turned(s, x + a, f + 0.5, [[0.4, z], [0.75, z + 0.7], [0.55, z + 1.4], [0.7, z + 1.8]], '#ffd6d9');
    cyl(s, x + 3, y + 3.4, 1, h, h + 3, c.blue); s.panel(onX(x + w + 0.01, y + 2, 5.4, 3, 2.6), DARK); s.line([[x + w + 0.02, y + 2.4, 6], [x + w + 0.02, y + 3.4, 7.2], [x + w + 0.02, y + 4.6, 7.2]], { color: '#ff6b78', width: 5 });
    // Finished work: vase, tiles, insulator
    const vase = [[1.1, 0], [2.1, 1.6], [2.3, 2.9], [1.7, 4.3], [0.9, 5.3], [0.85, 5.9], [1.3, 6.5]]; s.shadow(lift(circle(6.8, 2.2, 2.4), 0), 0.55); turned(s, 6.2, 1.6, vase, c.pale); s.line(front(6.2, 1.6, 2.27, 2.6), { color: c.blue, width: 9 }); s.line(front(6.2, 1.6, 2.2, 3.4), { color: c.blue, width: 4 });
    { const a = 11, b = -4.4; s.shadow(lift(circle(a + 0.5, b + 0.5, 1.9), 0), 0.5); cyl(s, a, b, 0.7, 0, 0.8, c.steel); for (const i of range(5)) { s.cone(a, b, 1.7 - i * 0.14, 0.8 + i * 1.1, 0.8, 1.4 + i * 1.1, c.blue); cyl(s, a, b, 0.75, 1.4 + i * 1.1, 1.9 + i * 1.1, c.blue); } cyl(s, a, b, 0.5, 6.3, 7, c.steel); }
    for (const i of range(4)) { s.shadow(lift(rect(-2.6 + i * 0.3, 6.2, 4, 4), 0.35 * i), 0.3); s.box(-3 + i * 0.3, 5.8 + (i % 2) * 0.2, 4, 4, i * 0.4, i * 0.4 + 0.36, i % 2 ? c.steel : c.pale); } { const z = 1.57, a = -0.1, b = 8; s.line(lift(circle(a, b, 1.3, 40), z), { close: true, color: c.deep, width: 4 }); s.line(lift([[a - 1.8, b], [a, b - 1.8], [a + 1.8, b], [a, b + 1.8]], z), { close: true, color: c.deep, width: 4 }); }
    return s.render({ margin: 74 });
  },

  // Distillation column with its trays, tanks and pipes. The heated feed is red.
  'chemical-engineering': () => {
    const s = new Scene(); s.floor(-15, -11, 31, 23);
    const x = -3, y = -3, T = 18; s.shadow(lift(circle(x + 0.8, y + 0.8, 3), 0), 0.6); cyl(s, x, y, 3, 0, 0.6, c.deep); s.cone(x, y, 2.6, 0.6, 2.2, 2, c.steel); cyl(s, x, y, 2.2, 2, T, c.pale); s.cone(x, y, 2.2, T, 0.5, T + 1.4, c.pale);
    // Cut that shows trays and liquid
    s.panel(label(x, y, 2.21, 3, T - 1, 0.1, 1.45), DARK, 0.9); for (const i of range(8)) { const h = 3.6 + i * 1.6; s.panel(label(x, y, 2.23, h, h + 0.55, 0.1, 1.45), i === 2 ? c.red : c.blue, 0.4); s.line(label(x, y, 2.24, h - 0.08, h, 0.1, 1.45).slice(0, 17), { width: 4 }); for (const t of [0.4, 0.8, 1.2]) s.line([[x + 2.24 * Math.cos(t), y + 2.24 * Math.sin(t), h + 0.75], [x + 2.24 * Math.cos(t), y + 2.24 * Math.sin(t), h + 1.15]], { width: 3, opacity: 0.7 }); }
    for (const h of [8, 13.6]) { s.solid(circle(x, y, 3.1), h, h + 0.25, c.steel, { holes: [circle(x, y, 2.25)] }); }
    // Furnace and its feed
    shade(s, -13, 0.8, 5, 4.4); s.box(-13, 0.8, 5, 4.4, 0, 4.4, c.blue); s.panel(onY(-12.2, 5.21, 0.8, 3.4, 2), '#7f1a2c'); for (const i of range(4)) s.flat([[-11.9 + i * 0.8, 5.22, 0.9], [-11.3 + i * 0.8, 5.22, 0.9], [-11.6 + i * 0.8, 5.22, 2.3]], '#ff6470'); s.cone(-10.5, 3, 1.1, 4.4, 0.8, 8.6, c.steel); s.tube([[-8, 3, 2.6], [-6, 3, 2.6], [-6, 3, 7.1], [-3, 3, 7.1], [-3, -0.8, 7.1]], 0.36, c.red);
    // Condenser and products
    s.tube([[x, y, T + 1.4], [x, y, T + 2.2], [4.6, y, T + 2.2], [4.6, y, 12.8]], 0.32, c.blue); s.box(2.6, -4.6, 0.4, 0.4, 0, 10.4, c.steel); s.box(6.8, -4.6, 0.4, 0.4, 0, 10.4, c.steel); s.box(2, -5, 5.8, 3.8, 10.2, 10.6, c.steel); barX(s, 2.4, 7.2, -3, 11.8, 1.15, c.blue); barX(s, 7.2, 7.5, -3, 11.8, 1.35, c.pale); s.box(2.6, -1.8, 0.4, 0.4, 0, 10.2, c.steel); s.box(6.8, -1.8, 0.4, 0.4, 0, 10.2, c.steel);
    s.tube([[7.5, -3, 11.4], [10.4, -3, 11.4], [10.4, -3, 5.2]], 0.28, c.blue);
    const tank = (a, b, r, h, k) => { s.shadow(lift(circle(a + 0.6, b + 0.6, r), 0), 0.5); cyl(s, a, b, r, 0, h, k); s.cone(a, b, r, h, 0.3, h + 0.8, c.steel); s.line(front(a, b, r + 0.01, h * 0.5), { width: 3 }); };
    tank(10.4, -3, 2.6, 4.4, c.pale); tank(3.4, 4, 2.2, 3.6, c.blue); s.tube([[x + 1.8, y + 1.8, 1.4], [0, 1.4, 1.4], [1.6, 3, 1.4]], 0.3, c.steel); tank(9, 5.6, 2.2, 3.6, c.steel); s.tube([[5.4, 4.6, 1], [7, 5.2, 1]], 0.26, c.steel);
    { const a = 6.2, b = 4.9; cyl(s, a, b, 0.42, 0.6, 1.4, c.pale); s.line(lift(circle(a, b, 0.7), 1.9), { close: true, width: 4 }); }
    return s.render({ margin: 74 });
  },

  // House with sun, wind and storage on one line. The battery that joins them is red.
  'energy-systems-engineering': () => {
    const s = new Scene(); s.floor(-15, -12, 31, 25);
    // Lines between the parts
    const o = { color: GLOW, width: 5, dash: '9 7', opacity: 0.95 }; s.line(lift([[-9.6, -6], [-9.6, 4.8], [-1, 4.8]], 0.02), o); s.line(lift([[8, -7], [8, 4.8], [1, 4.8]], 0.02), o); s.line(lift([[-1.4, -2], [-1.4, 4.8]], 0.02), o);
    // Turbine
    { const x = -9.6, y = -7, H = 14; s.shadow(lift(circle(x + 0.4, y + 0.4, 1.6), 0), 0.5); cyl(s, x, y, 1.4, 0, 0.5, c.steel); s.cone(x, y, 0.55, 0.5, 0.3, H, c.pale); s.box(x - 0.5, y - 1.2, 1, 2.4, H, H + 0.9, c.pale); for (const i of range(3)) { const t = 0.5 + (i * 2 * Math.PI) / 3, q = (r, e) => [x + r * Math.cos(t) - e * Math.sin(t), H + 0.45 + r * Math.sin(t) + e * Math.cos(t)]; s.solid([q(0.2, -0.2), q(1.4, -0.5), q(5.4, -0.06), q(5.4, 0.06), q(1, 0.24)], y + 1.4, y + 1.52, c.pale, Y); } barY(s, y + 1.2, y + 1.8, x, H + 0.45, 0.4, c.blue); }
    // House with panels on its roof
    { const x = -4.6, y = -5.4, w = 7, d = 6; shade(s, x, y, w, d); s.box(x, y, w, d, 0, 4.4, c.pale); s.solid([[y - 0.4, 4.4], [y + d + 0.4, 4.4], [y + d / 2, 7.8]], x - 0.3, x + w + 0.3, c.steel, X); const r = (u, v) => [x + u, y + d + 0.4 - v * (d / 2 + 0.4), 4.42 + v * 3.4]; for (const i of range(4)) for (const j of range(2)) { const u = 0.3 + i * 1.65, v = 0.1 + j * 0.42; s.panel([r(u, v), r(u + 1.5, v), r(u + 1.5, v + 0.38), r(u, v + 0.38)], '#17478f', 1); s.line([r(u + 0.75, v), r(u + 0.75, v + 0.38)], { opacity: 0.6 }); s.line([r(u, v + 0.19), r(u + 1.5, v + 0.19)], { opacity: 0.6 }); } s.panel(onY(x + 0.8, y + d + 0.01, 0, 1.5, 3), c.deep); s.panel(onY(x + 3.4, y + d + 0.01, 1.4, 2.6, 1.7), '#cfe0fb'); s.panel(onX(x + w + 0.01, y + 1.4, 1.4, 2.8, 1.7), '#cfe0fb'); }
    // Solar field
    for (const j of range(3)) { const y = -9.4 + j * 3.4; s.shadow(lift(rect(5.8, y + 0.6, 8, 2), 0), 0.45); for (const a of [6.2, 9.4, 12.6]) s.box(a, y, 0.25, 0.25, 0, 1.8, c.steel); const p = (u, v) => [5.6 + u, y - 0.2 + v * 2.2, 2.4 - v * 1.7]; for (const i of range(4)) { s.panel([p(i * 2, 0), p(i * 2 + 1.9, 0), p(i * 2 + 1.9, 1), p(i * 2, 1)], c.blue, 1); for (const k of [0.33, 0.66]) s.line([p(i * 2, k), p(i * 2 + 1.9, k)], { opacity: 0.6 }); s.line([p(i * 2 + 0.95, 0), p(i * 2 + 0.95, 1)], { opacity: 0.6 }); } }
    // Battery
    shade(s, -3, 3.4, 6.4, 3.4, 0, 0.65); s.box(-3.4, 3, 6.8, 3.6, 0, 0.5, c.navy); s.box(-3, 3.4, 6, 2.8, 0.5, 4.6, c.red); for (const i of range(4)) s.panel(onY(-2.7 + i * 1.42, 6.21, 1, 1.15, 2.7), '#ffd9dd'); s.flat([[0.2, 6.23, 3.5], [-0.7, 6.23, 2.2], [-0.05, 6.23, 2.2], [-0.3, 6.23, 1.2], [0.7, 6.23, 2.6], [0.02, 6.23, 2.6], [0.4, 6.23, 3.5]], c.red); for (const a of [-1.6, 1.6]) cyl(s, a, 4.8, 0.5, 4.6, 5.1, c.pale);
    tree(s, 5.8, 3, 3.6); tree(s, -12.6, 2, 3.4); tree(s, 12.4, 7.4, 4); tree(s, -8.4, 9, 3.4);
    return s.render({ margin: 74 });
  },

  // Tensile test: the sample stretches until it narrows. The sample is red.
  'materials-engineering': () => {
    const s = new Scene(); s.floor(-13, -10, 28, 21); const x = -4, y = -2;
    shade(s, x - 5, y - 2.6, 10, 5.2, 0, 0.65); s.box(x - 5, y - 2.6, 10, 5.2, 0, 2.4, c.blue); for (const i of range(3)) s.flat(circle(x - 3.6 + i * 1.1, 1.2, 0.34, 24).map(([a, b]) => [a, y + 2.61, b]), i ? c.pale : c.red); s.panel(onY(x + 0.6, y + 2.61, 0.6, 3.4, 1.2), DARK);
    for (const e of [-3.8, 3.8]) cyl(s, x + e, y, 0.55, 2.4, 17, c.steel); s.box(x - 4.8, y - 1.6, 9.6, 3.2, 16.4, 18.2, c.blue); cyl(s, x, y, 1, 2.4, 3.4, c.steel); s.box(x - 1.2, y - 1, 2.4, 2, 3.4, 5.6, c.pale);
    // Sample, thinner in the middle
    const w = (z) => 0.95 - 0.5 * Math.exp(-(((z - 9.3) / 0.8) ** 2)) - 0.2 * Math.exp(-(((z - 9.3) / 2.4) ** 4)); const n = 30, zs = range(n + 1).map((i) => 5.6 + (i / n) * 7.4); s.solid([...zs.map((z) => [x + w(z), z]), ...[...zs].reverse().map((z) => [x - w(z), z])], y - 0.3, y + 0.3, c.red, Y); for (const z of [6.6, 7.5, 8.3, 10.3, 11.1, 12]) s.line([[x - w(z), y + 0.31, z], [x + w(z), y + 0.31, z]], { opacity: 0.7 });
    s.box(x - 1.2, y - 1, 2.4, 2, 13, 15, c.pale); s.box(x - 4.8, y - 1.3, 9.6, 2.6, 15, 16, c.steel); s.arrow([x + 2.3, y + 0.6, 10.6], [x + 2.3, y + 0.6, 13], { color: '#ffffff' }); s.arrow([x + 2.3, y + 0.6, 8.2], [x + 2.3, y + 0.6, 5.8], { color: '#ffffff' });
    // Screen with the curve of force and stretch
    { const a = 4.6, b = -3; shade(s, a, b, 8, 2.4); s.box(a + 3, b, 2, 2, 0, 1.6, c.steel); s.box(a, b + 0.4, 8, 0.7, 1.6, 7.6, c.steel); s.panel(onY(a + 0.4, b + 1.11, 2, 7.2, 5.2), DARK); const q = (u, v) => [a + 1 + u * 6, b + 1.12, 2.6 + v * 4]; s.line([q(0, 1), q(0, 0), q(1, 0)], { width: 4 }); s.line([q(0, 0), q(0.16, 0.62), q(0.22, 0.6), ...range(16).map((i) => { const t = i / 15; return q(0.26 + t * 0.6, 0.62 + 0.3 * Math.sin(t * 2.5)); })], { color: '#ff5566', width: 7, opacity: 1 }); s.flat(range(20).map((i) => { const p = q(0.86, 0.8); return [p[0] + 0.22 * Math.cos(i * 0.314), p[1] + 0.01, p[2] + 0.22 * Math.sin(i * 0.314)]; }), '#ffffff'); }
    // Samples: new and broken
    slab(s, 1.4, 4, 11, 5, 0.6, c.deep); const dog = (b) => [[2.2, b], [4, b], [4.7, b + 0.3], [9, b + 0.3], [9.7, b], [11.6, b], [11.6, b + 1.5], [9.7, b + 1.5], [9, b + 1.2], [4.7, b + 1.2], [4, b + 1.5], [2.2, b + 1.5]]; s.solid(dog(4.6), 0.6, 1.1, c.pale); s.solid([[2.2, 7], [4, 7], [4.7, 7.3], [6.3, 7.4], [6.7, 7.6], [6.4, 7.8], [6.7, 8], [6.3, 8.1], [4.7, 8.2], [4, 8.5], [2.2, 8.5]], 0.6, 1.1, c.steel); s.solid([[7.5, 7.6], [7.9, 7.4], [9, 7.3], [9.7, 7], [11.6, 7], [11.6, 8.5], [9.7, 8.5], [9, 8.2], [7.9, 8.1], [7.6, 7.95], [7.8, 7.8]], 0.6, 1.1, c.steel);
    return s.render({ margin: 74 });
  },

  // Ladle pouring molten metal into moulds. The metal is red.
  'metallurgical-engineering': () => {
    const s = new Scene(); s.floor(-15, -9, 31, 20); const x = -4, y = -1, z = 9;
    // Frame and hook
    for (const b of [-6.4, 4.4]) { s.shadow(lift(rect(x - 0.6, b, 1.8, 1.8), 0), 0.5); s.box(x - 0.9, b - 0.4, 1.8, 1.8, 0, 0.5, c.steel); } s.box(x - 0.5, -6.4, 1, 1, 0.5, 18, c.blue);
    // Ladle tipped towards the moulds: outline in the plane of the tilt
    const a = -0.62, r = (u, v) => [x + u * Math.cos(a) - v * Math.sin(a), z + u * Math.sin(a) + v * Math.cos(a)]; const ring = (R, v, n = 56) => circle(0, 0, R, n).map(([u, w]) => { const [px, pz] = r(u, v); return [px, y + w, pz]; });
    const rings = range(26).map((i) => ring(2.7 + i * 0.032, -3.2 + i * 0.26)); s.shadow(lift(circle(x + 1, y + 1, 3.4), 0), 0.45);
    for (const [i, q] of rings.entries()) { s.flat(q, i > 21 ? c.steel : c.blue); if (i % 6 === 3) s.line(q, { close: true, opacity: 0.55 }); }
    const top = ring(3.55, 3.4); s.panel(top, c.pale, 0.95); s.panel(ring(3.1, 3.42), '#5b1322', 0.8); s.panel(ring(3.1, 3.43).filter((p) => p[0] > r(0, 3.42)[0] - 0.8), c.red, 0.7); s.panel(ring(2.4, 3.44).filter((p) => p[0] > r(0, 3.42)[0] + 0.2), '#ff8a95', 0);
    const lip = r(3.6, 3.4);
    // Moulds on a line, three already full
    slab(s, -2.6, -3.4, 16.4, 5, 1, c.deep); for (const i of range(4)) { const m = -1.8 + i * 3.9, hot = i < 2; s.solid(rect(m, -2.8, 3.2, 3.8), 1, 3, c.steel, { holes: [rect(m + 0.45, -2.35, 2.3, 2.9)] }); s.flat(lift(rect(m + 0.45, -2.35, 2.3, 2.9), hot ? 2.8 : 2.4), hot ? c.red : i === 2 ? '#a92a40' : '#2a5ba8'); if (hot) s.flat(lift(rect(m + 0.95, -1.8, 1.3, 1.8), 2.82), '#ff8a95'); }
    { const p = curve([lip[0] - 0.3, y, lip[1] + 0.1], [lip[0] + 0.7, y, lip[1]], [lip[0] + 0.9, y, 5.6], [lip[0] + 0.9, y, 2.9]); s.line(p, { color: '#ff5566', width: 30, opacity: 0.25 }); s.line(p, { color: c.red, width: 17, opacity: 1 }); s.line(p, { color: '#ffb3ba', width: 5, opacity: 1 }); for (const [u, v] of [[-1.3, 1], [-0.7, 1.8], [0.9, 1.6], [1.5, 0.8], [0.4, 2.3], [-1.7, 1.9]]) s.ball([lip[0] + 0.9 + u, y - u * 0.4, 3 + v], 0.13, c.red, 0.4); }
    // Bail, front post and beam
    barY(s, y + 3, y + 3.9, x, z, 0.6, c.steel); s.tube([[x, y + 3.7, z], [x, y + 3.7, 14.6], [x, y, 16.4], [x, y - 3.7, 14.6], [x, y - 3.7, z + 4]], 0.24, c.pale); s.line([[x, y, 16.4], [x, y, 18]], { width: 6 });
    s.box(x - 0.5, 4.4, 1, 1, 0.5, 18, c.blue); s.box(x - 0.6, -6.6, 1.2, 12.2, 18, 19, c.blue); s.box(x - 1, y - 1, 2, 2, 17.2, 18, c.steel);
    // Finished bars
    for (const [i, j, k] of [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1]]) { const a0 = 2 + i * 4.6, b0 = 4.6 + j * 1.9 + k * 0.9, z0 = k * 1.1; s.solid([[b0, z0], [b0 + 1.7, z0], [b0 + 1.4, z0 + 1.05], [b0 + 0.3, z0 + 1.05]], a0, a0 + 4.3, k ? c.pale : c.steel, X); }
    return s.render({ margin: 74 });
  },

  // Reactor vessel cut open: fuel rods, control rods and water. The fuel is red.
  'nuclear-engineering': () => {
    const s = new Scene(); s.floor(-13, -11, 27, 23); const x = -1, y = -1, R = 4.2, z = 1.4;
    s.shadow(lift(circle(x + 1, y + 1, 5.4), 0), 0.65); cyl(s, x, y, 5.2, 0, 0.7, c.deep); s.cone(x, y, 2.4, 0.7, R, z + 1.6, c.steel); const top = z + 12;
    // Back half of the wall, the inside, then what stands in it
    const arc = (r, a0, a1, n = 36) => range(n + 1).map((i) => { const t = a0 + ((a1 - a0) * i) / n; return [x + r * Math.cos(t), y + r * Math.sin(t)]; }), A = 2.25, B = -0.68 + 2 * Math.PI, wall = [...arc(R, A, B), ...arc(R - 0.7, B, A)];
    cyl(s, x, y, R, z + 1.6, z + 2.4, c.steel); s.flat(lift(circle(x, y, R - 0.7), z + 2.41), DARK);
    s.solid(wall, z + 2.4, top, c.steel); s.flat([...lift(arc(R - 0.7, 2.25, -0.68 + 2 * Math.PI), z + 2.42), ...lift(arc(R - 0.7, -0.68 + 2 * Math.PI, 2.25), top - 0.02)], c.deep, 0.75);
    const rods = byDepth(range(7).flatMap((i) => range(7).map((j) => [x - 2.4 + i * 0.8, y - 2.4 + j * 0.8])).filter(([a, b]) => Math.hypot(a - x, b - y) < 2.75)); s.solid(circle(x, y, 3), z + 2.4, z + 2.9, c.pale);
    rods.forEach(([a, b], i) => { const ctrl = (Math.round((a - x) / 0.8) + 9) % 2 === 1 && (Math.round((b - y) / 0.8) + 9) % 2 === 1; if (ctrl) { cyl(s, a, b, 0.27, z + 6, top + 3.6, c.pale); } else cyl(s, a, b, 0.3, z + 2.9, z + 7.4, c.red); });
    // Cooling water in and out
    s.flat([...lift(arc(R - 0.7, -0.68, 2.25), z + 2.42), ...lift(arc(R - 0.7, 2.25, -0.68), z + 9.6)], GLOW, 0.16); s.line(lift(arc(R - 0.7, -0.68, 2.25), z + 9.6), { opacity: 0.8 });
    for (const t of [2.25, -0.68]) { const p = (r) => [x + r * Math.cos(t), y + r * Math.sin(t)]; s.panel([[...p(R - 0.7), z + 2.4], [...p(R), z + 2.4], [...p(R), top], [...p(R - 0.7), top]], c.pale, 0.9); }
    s.tube([[x + 3.4, y - 3.2, z + 9], [x + 7.6, y - 3.2, z + 9], [x + 7.6, y - 3.2, z + 5]], 0.75, c.blue);
    // Steam generator and pump
    { const a = x + 9, b = y - 3; s.shadow(lift(circle(a + 0.6, b + 0.6, 2.2), 0), 0.5); cyl(s, a, b, 1.7, 0, 6.8, c.blue); s.cone(a, b, 1.7, 6.8, 2.3, 8, c.blue); cyl(s, a, b, 2.3, 8, 11.4, c.blue); s.cone(a, b, 2.3, 11.4, 0.6, 13, c.blue); cyl(s, a, b, 0.5, 13, 14, c.pale); for (const h of [2, 4, 6]) s.line(front(a, b, 1.71, h)); }
    s.tube([[x + 9, y - 0.6, 1.2], [x + 9, y + 4, 1.2]], 0.6, c.blue); cyl(s, x + 9, y + 5, 1.5, 0, 2.2, c.steel); cyl(s, x + 9, y + 5, 0.9, 2.2, 4.6, c.blue); s.tube([[x + 7.6, y + 5, 1.2], [x + 4.4, y + 4, 1.2]], 0.55, c.blue);
    // Fuel bundle on the floor
    slab(s, -11, 6.4, 11, 3, 0.4, c.deep); for (const i of range(3)) barX(s, -10.4, -1, 7 + i * 0.75, 0.8, 0.32, i === 1 ? c.red : c.steel); for (const a of [-9.6, -6, -2.4]) s.box(a, 6.6, 0.5, 2.6, 0.4, 1.3, c.pale);
    return s.render({ margin: 74 });
  },

  // Paper machine: pulp dries over rollers and ends in a roll. The heated rollers are red.
  'paper-science-engineering': () => {
    const s = new Scene(); s.floor(-17, -9, 35, 19); const y0 = -3.4, y1 = 3.4;
    s.shadow(lift(rect(-15, -3, 30, 8), 0), 0.55); s.box(-15.4, y0 - 1.4, 26, 0.8, 0, 6, c.blue);
    // Pulp vat
    s.solid(rect(-15.4, y0, 4, y1 - y0), 0, 5.4, c.pale, { holes: [rect(-15, y0 + 0.4, 3.2, y1 - y0 - 0.8)] }); s.flat(lift(rect(-15, y0 + 0.4, 3.2, y1 - y0 - 0.8), 5.1), '#dbe8ff'); for (const [a, b] of scatter(18)) s.line(lift([[-14.8 + a * 2.6, y0 + 0.7 + b * 5], [-14.4 + a * 2.6, y0 + 0.9 + b * 5]], 5.12), { color: c.blue, width: 3 });
    // The sheet goes over and under the rollers
    const R = 1.35, up = 5, lo = 2.6, xs = range(6).map((i) => -9 + i * 2.7), sheet = (pts) => { for (const i of range(pts.length - 1)) { const [a, b] = [pts[i], pts[i + 1]]; s.panel([[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], '#ffffff', 0.25); } };
    const roll = (x, z, r, k, over = 0.5) => { barY(s, y0 - over, y1 + over, x, z, r, k); barY(s, y1 + over, y1 + over + 0.35, x, z, r * 0.34, c.pale); };
    xs.forEach((x, i) => { if (i % 2) roll(x, lo, R, c.steel); }); sheet([[-12, 5.3], [-10.4, 6], [-9, up + R]]);
    xs.forEach((x, i) => { if (i % 2) { sheet([[x - 1.3, up + 0.3], [x - 0.8, lo + 1.1]]); } }); xs.forEach((x, i) => { if (!(i % 2)) { roll(x, up, R, c.red); s.flat([...range(9).map((k) => { const t = 0.1 + (k / 8) * 2.94; return [x + (R + 0.03) * Math.cos(t), y0, up + (R + 0.03) * Math.sin(t)]; }), ...range(9).map((k) => { const t = 3.04 - (k / 8) * 2.94; return [x + (R + 0.03) * Math.cos(t), y1, up + (R + 0.03) * Math.sin(t)]; })], '#ffffff', 0.92); } });
    // Finished roll at the end
    sheet([[xs[4] + R, up + 0.4], [xs[4] + 3.4, up + 0.7], [9.4, 5.9]]); for (const y of [y0 - 1.2, y1 + 0.5]) { if (y < 0) s.box(9.2, y, 1.6, 0.7, 0, 3.4, c.blue); } barY(s, y0, y1, 10, 3.4, 3, '#f4f8ff'); for (const r of [0.9, 1.3, 1.7, 2.1, 2.5]) s.line(circle(10, 3.4, r).map(([a, b]) => [a, y1 + 0.01, b]), { close: true, color: c.steel, opacity: 0.9 }); barY(s, y1, y1 + 0.8, 10, 3.4, 0.5, c.steel); s.box(9.2, y1 + 0.8, 1.6, 0.6, 0, 4, c.blue);
    s.box(-10.6, y1 + 1, 15, 0.6, 0, 1.4, c.blue); for (const x of xs) s.box(x - 0.3, y1 + 1, 0.6, 0.6, 1.4, xs.indexOf(x) % 2 ? lo + 0.4 : up + 0.4, c.blue);
    // Reams of paper and logs
    for (const k of range(5)) { s.box(12.6, -7.6 + (k % 2) * 0.1, 3.4, 4.6, k * 0.62, k * 0.62 + 0.56, k % 2 ? '#f4f8ff' : c.steel); } for (const [r, n] of [[0, 3], [1, 2], [2, 1]]) for (const i of range(n)) { const b = 7 + r * 0.42 + i * 0.84 - 0.4, z = 0.42 + r * 0.73; barX(s, -14.6, -8, b, z, 0.42, c.steel); s.solid(circle(b, z, 0.24, 24), -7.99, -7.97, c.pale, X); }
    return s.render({ margin: 74 });
  },

  // Chain molecule becoming plastic: pellets, a screw that melts them and bottles. One link of the chain is red.
  'polymer-engineering': () => {
    const s = new Scene(); s.floor(-15, -12, 31, 24);
    // Chain on stands
    const n = 13, at = (i) => [-12.4 + i * 1.95, -7.6, 7.6 + (i % 2 ? 1.1 : -0.3) + Math.sin(i * 0.7) * 0.8]; for (const i of [1, 6, 11]) { const p = at(i); s.shadow(lift(circle(p[0] + 0.4, p[1] + 0.4, 1), 0), 0.4); cyl(s, p[0], p[1], 0.9, 0, 0.3, c.steel); cyl(s, p[0], p[1], 0.12, 0.3, p[2], c.steel); }
    for (const i of range(n)) { const p = at(i), hot = i === 6, up = i % 2 ? 1 : -1; for (const e of [-1.05, 1.05]) if (e < 0) { s.tube([p, [p[0], p[1] + e, p[2] + up * 1]], 0.13, c.steel); s.ball([p[0], p[1] + e, p[2] + up * 1], 0.45, c.pale); } if (i < n - 1) s.tube([p, at(i + 1)], 0.26, c.steel); s.ball(p, hot ? 0.95 : 0.8, hot ? c.red : c.blue); s.tube([[p[0], p[1] + 0.6, p[2] + up * 0.6], [p[0], p[1] + 1.05, p[2] + up * 1]], 0.13, c.steel); s.ball([p[0], p[1] + 1.05, p[2] + up * 1], 0.45, c.pale); }
    // Extruder with its barrel cut
    shade(s, -13, -1, 17, 4, 0, 0.6); s.box(-13, -1.4, 17, 3.6, 0, 1.8, c.deep); s.box(-13, -1.4, 4, 3.6, 1.8, 5, c.blue); barX(s, -9, 3, 0.4, 3.4, 1.25, c.steel); { const f = (t, X0) => [X0, 0.4 + 1.27 * Math.cos(t), 3.4 + 1.27 * Math.sin(t)]; s.panel([...range(9).map((i) => f(0.05 + i * 0.16, -7.6)), ...range(9).map((i) => f(1.33 - i * 0.16, 2.2))], DARK, 0.9); for (const i of range(9)) s.line(range(9).map((k) => f(0.1 + k * 0.145, -7.2 + i * 1.05 + k * 0.09)), { width: 10, color: c.pale, opacity: 0.95 }); }
    s.cone(-7.4, 0.4, 0.5, 4.5, 0.6, 5, c.steel); s.cone(-7.4, 0.4, 0.6, 5, 2, 7, c.pale); s.flat(lift(circle(-7.4, 0.4, 1.8), 7.01), c.deep); for (const [a, b] of byDepth(scatter(22).map(([a, b]) => [Math.sqrt(a) * 1.5 * Math.cos(b * 6.28), Math.sqrt(a) * 1.5 * Math.sin(b * 6.28)]))) s.ball([-7.4 + a, 0.4 + b, 7.05], 0.24, c.blue, 0.6);
    for (const i of range(4)) barX(s, 3 + i * 0.25, 3.25 + i * 0.25, 0.4, 3.4, 1 - i * 0.2, c.blue); s.line([[4, 0.4, 3.4], [6.4, 0.4, 3.2]], { width: 9, color: '#fff' });
    // Mould and bottles
    shade(s, 6.4, -1.8, 4, 4.4); s.box(6.4, -1.8, 4, 4.4, 0, 5.4, c.steel); s.line([[8.4, 2.61, 0], [8.4, 2.61, 5.4]], { width: 2.4 }); { const o = [[0.95, 0.5], [0.95, 3.2], [0.4, 4.1], [0.4, 4.9]], q = [...o.map(([a, b]) => [8.4 + a, 2.62, b]), ...[...o].reverse().map(([a, b]) => [8.4 - a, 2.62, b])]; s.panel(q, DARK, 0.8); }
    for (const x of [-3, 1.4, 5.8]) { const y = 7.4, k = c.blue; s.shadow(lift(circle(x + 0.5, y + 0.5, 1.4), 0), 0.5); turned(s, x, y, [[1.25, 0], [1.35, 0.4], [1.35, 1.4], [1.2, 1.7], [1.35, 2], [1.35, 3.4], [0.55, 4.7], [0.55, 5.1]], '#9cc2fb'); cyl(s, x, y, 0.68, 5.1, 5.8, k); s.panel(label(x, y, 1.37, 2.2, 3.2, 0, 1.57), '#ffffff', 0.6); }
    s.shadow(lift(circle(-9.4, 7.4, 2.4), 0), 0.4); for (const [a, b] of byDepth(scatter(60).map(([a, b]) => [Math.sqrt(a) * 2.6 * Math.cos(b * 6.28), Math.sqrt(a) * 2.6 * Math.sin(b * 6.28)]))) s.ball([-9.8 + a, 7 + b, 0.3 + Math.max(0, 1 - Math.hypot(a, b) / 2.6) * 1.3], 0.32, c.pale, 0.6);
    return s.render({ margin: 74 });
  },

  // Loom weaving threads into cloth. The shuttle and its thread are red.
  'textile-engineering': () => {
    const s = new Scene(); s.floor(-15, -10, 30, 21); const y0 = -4, y1 = 4, z = 5.4;
    s.shadow(lift(rect(-11, -5, 22, 12), 0), 0.55); for (const x of [-11, 9.4]) s.box(x, y0 - 1.6, 1, 1, 0, z + 0.6, c.blue); s.box(-11, y0 - 1.6, 21.4, 0.8, 2, 2.8, c.blue);
    // Beam with the warp, threads, then the cloth
    barY(s, y0 - 0.6, y1 + 0.6, -10, z - 1, 1.6, c.pale); for (const i of range(27)) s.line(range(9).map((k) => { const t = (k / 8) * 2.4; return [-10 + 1.62 * Math.cos(t), y0 + i * 0.308, z - 1 + 1.62 * Math.sin(t)]; }), { color: c.blue, width: 2 });
    const N = 27; for (const i of range(N)) { const y = y0 + (i * (y1 - y0)) / (N - 1), e = i % 2 ? 1.5 : -0.9; s.line([[-9.6, y, z + 0.6], [-2.4, y, z + e], [2.2, y, z]], { width: 2.8, color: i % 2 ? '#ffffff' : '#9cc2fb', opacity: 1 }); }
    // Heddle frames
    for (const [x, e] of [[-3.4, 1.4], [-2.2, -0.8]]) { s.box(x - 0.15, y0 - 0.7, 0.3, 0.5, z - 2.4 + e, z + 4 + e, c.steel); for (const i of range(14)) s.line([[x, y0 + i * 0.6, z - 2 + e], [x, y0 + i * 0.6, z + 3.6 + e]], { opacity: 0.7, width: 1.6 }); s.box(x - 0.15, y0 - 0.7, 0.3, 9.4, z + 3.6 + e, z + 4.1 + e, c.blue); s.box(x - 0.15, y1 + 0.2, 0.3, 0.5, z - 2.4 + e, z + 4 + e, c.steel); }
    // Cloth as a real weave
    const cx = 2.2, cw = 7.2; s.flat(lift(rect(cx, y0, cw, y1 - y0), z - 0.02), c.deep); for (const i of range(18)) for (const j of range(20)) { const a = cx + i * 0.4, b = y0 + j * 0.4; s.flat(lift((i + j) % 2 ? rect(a, b + 0.04, 0.4, 0.32) : rect(a + 0.04, b, 0.32, 0.4), z), (i + j) % 2 ? '#f4f8ff' : (i > 0 ? c.blue : c.red)); }
    s.panel([...range(9).map((k) => { const t = Math.PI / 2 - (k / 8) * 1.9; return [9.4 + 1.5 * Math.cos(t), y0, z - 1.5 + 1.5 * Math.sin(t)]; }), ...range(9).map((k) => { const t = Math.PI / 2 - 1.9 + (k / 8) * 1.9; return [9.4 + 1.5 * Math.cos(t), y1, z - 1.5 + 1.5 * Math.sin(t)]; })], c.blue); barY(s, y0, y1, 9.4, z - 1.5, 1.48, c.blue); for (const r of [0.5, 0.8, 1.15]) s.line(circle(9.4, z - 1.5, r).map(([a, b]) => [a, y1 + 0.01, b]), { close: true, opacity: 0.8 });
    // Shuttle between the raised and the lowered threads
    { const x = 0.4, y = 6.4, zz = z + 0.2; s.line([[2.3, y0, z + 0.05], [2.3, y1, z + 0.05], [x, y - 0.6, zz + 0.4]], { color: '#ff5566', width: 5, opacity: 1 }); s.solid([[x - 0.6, y - 1.4], [x, y - 2.6], [x + 0.6, y - 1.4], [x + 0.6, y + 1.4], [x, y + 2.6], [x - 0.6, y + 1.4]], zz - 0.4, zz + 0.4, c.red, { holes: [rounded(x - 0.32, y - 1.2, 0.64, 2.4, 0.3)] }); barY(s, y - 1, y + 1, x, zz + 0.1, 0.24, c.pale); }
    for (const x of [-11, 9.4]) s.box(x, y1 + 0.8, 1, 1, 0, x < 0 ? z + 0.6 : z - 1, c.blue); s.box(-11, y1 + 1, 21.4, 0.7, 1.4, 2.2, c.blue);
    // Spools
    for (const [i, x] of [-7.6, -4.4, -1.2].entries()) { const y = 8.4; s.shadow(lift(circle(x + 0.4, y + 0.4, 1.3), 0), 0.5); cyl(s, x, y, 1.25, 0, 0.3, c.steel); s.cone(x, y, 1.05, 0.3, 0.8, 2.7, [c.pale, c.red, c.blue][i]); for (const k of range(6)) s.line(front(x, y, 1.04 - k * 0.035, 0.6 + k * 0.36), { opacity: 0.5, width: 1.3 }); cyl(s, x, y, 0.4, 2.7, 3.1, c.steel); }
    return s.render({ margin: 74 });
  },

  // Artificial knee and leg beside its scan. The joint is red.
  'biomedical-engineering': () => {
    const s = new Scene(); s.floor(-13, -11, 27, 23); const x = -5.4, y = 5.2;
    // Screen with the scan of the knee and the heartbeat
    { const a = -6.4, b = -7.4; shade(s, a + 3, b, 6, 3); s.box(a + 4, b, 4, 2.4, 0, 0.5, c.steel); s.box(a + 5.4, b + 0.6, 1.2, 0.8, 0.5, 4, c.steel); s.box(a, b + 0.6, 12.4, 0.8, 4, 14, c.steel); s.panel(onY(a + 0.5, b + 1.41, 4.5, 11.4, 9), DARK); const q = (u, v) => [a + u, b + 1.42, v]; for (const v of [6, 7.5, 9, 10.5, 12]) s.line([q(0.7, v), q(11.7, v)], { opacity: 0.18 }); { const o = 1.2; s.panel([q(o + 0.6, 13), q(o + 2.2, 13), q(o + 2.1, 10.6), q(o + 2.9, 9.6), q(o + 2.6, 8.9), q(o + 0.3, 8.9), q(o, 9.6), q(o + 0.7, 10.6)], '#bcd6ff', 0.8); s.panel([q(o + 0.2, 8.5), q(o + 2.7, 8.5), q(o + 2.3, 7.4), q(o + 2, 5), q(o + 0.8, 5), q(o + 0.6, 7.4)], '#bcd6ff', 0.8); } s.line([q(5.2, 7), q(6.4, 7), q(6.8, 7.7), q(7.2, 7), q(7.6, 6.4), q(8, 9.6), q(8.5, 5.4), q(8.9, 7), q(9.8, 7), q(10.2, 7.6), q(10.6, 7), q(11.4, 7)], { color: GLOW, width: 5 }); for (const [i, w] of [3.4, 4.6, 2.6].entries()) s.line([q(5.4, 12.4 - i * 0.7), q(5.4 + w, 12.4 - i * 0.7)], { width: 4, opacity: 0.8 }); }
    // Prosthetic leg: foot, shin, knee and socket
    s.shadow(lift(rect(x - 1.6, y - 1, 7, 3), 0), 0.65); s.solid([[x - 1.7, 0], [x + 4.8, 0], [x + 5.1, 0.5], [x + 4.4, 1.2], [x + 2, 1.7], [x + 0.9, 2.6], [x - 1.1, 2.6], [x - 1.8, 1.4]], y - 1.1, y + 1.1, c.blue, Y); s.line([[x - 1.6, y + 1.11, 0.6], [x + 4.9, y + 1.11, 0.6]]); cyl(s, x - 0.1, y, 0.85, 2.6, 3.1, c.steel); cyl(s, x - 0.1, y, 0.48, 3.1, 8.6, c.pale); for (const h of [4, 7.4]) cyl(s, x - 0.1, y, 0.66, h, h + 0.4, c.steel); s.tube([[x - 1.3, y, 4.4], [x - 1.3, y, 9]], 0.24, c.steel);
    s.solid([[x - 1.5, 8.6], [x + 1.2, 8.6], [x + 1.4, 10.4], [x - 1.7, 10.4]], y - 0.9, y + 0.9, c.blue, Y); barY(s, y - 1.5, y + 1.5, x - 0.1, 11, 1.45, c.red); barY(s, y + 1.5, y + 1.75, x - 0.1, 11, 0.7, c.pale); for (const p of around(x - 0.1, 11, 1.05, 6, 0.12)) s.flat(p.map(([a, b]) => [a, y + 1.51, b]), '#7d1222'); s.box(x - 1, y - 0.8, 1.8, 1.6, 12.2, 13.2, c.steel); s.cone(x - 0.1, y, 1.2, 13.2, 2.3, 17.6, c.pale); s.flat(lift(circle(x - 0.1, y, 1.95), 17.61), DARK); s.line(lift(circle(x - 0.1, y, 1.95), 17.62), { close: true }); s.line(front(x - 0.1, y, 1.72, 15.2), { color: c.blue, width: 10 });
    s.line(range(15).map((i) => { const t = -0.9 + (i / 14) * 1.5; return [x - 0.1 + 3.6 * Math.cos(t), y + 0.6, 11 + 3.6 * Math.sin(t)]; }), { color: '#ff8a95', width: 5, dash: '9 7' });
    // Heart valve and implant screws on a tray
    slab(s, 5, 2.4, 7, 6, 0.4, c.deep); s.shadow(lift(circle(7.8, 5.2, 1.6), 0.4), 0.4); s.solid(circle(7.4, 4.8, 1.6), 0.4, 1.3, c.pale, { holes: [circle(7.4, 4.8, 1.2)] }); s.flat(lift(circle(7.4, 4.8, 1.19), 1.1), c.steel); for (const t of [0.5, 2.6, 4.7]) s.line(lift([[7.4, 4.8], [7.4 + 1.18 * Math.cos(t), 4.8 + 1.18 * Math.sin(t)]], 1.12), { color: c.navy, width: 3.4 }); for (const i of range(2)) { const a = 10.2, b = 3.8 + i * 2.2; cyl(s, a, b, 0.62, 0.4, 0.8, c.steel); cyl(s, a, b, 0.32, 0.8, 3, c.pale); for (const k of range(6)) s.line(front(a, b, 0.33, 1 + k * 0.32, 8), { color: c.deep, width: 2.4 }); s.cone(a, b, 0.32, 3, 0.05, 3.6, c.pale); }
    return s.render({ margin: 74 });
  },

  // Truss under load, its forces drawn. The load and the bar that suffers most are red.
  'engineering-mechanics': () => {
    const s = new Scene(); s.floor(-15, -8, 30, 17); const z = 4.4, H = 4.6, w = 5, n = 5, x0 = -12.5, y0 = -2.6, y1 = 2.2;
    s.shadow(lift(rect(x0, y0 + 1, 25, 6), 0), 0.4);
    const truss = (y, hot) => { const lo = range(n + 1).map((i) => [x0 + i * w, z]), hi = range(n).map((i) => [x0 + (i + 0.5) * w, z + H]), bar = (a, b, k, r = 0.34) => s.solid(link([...a, r], [...b, r]), y, y + 0.55, k, Y); for (const i of range(n)) { bar(lo[i], hi[i], c.steel, 0.28); bar(hi[i], lo[i + 1], c.steel, 0.28); } for (const i of range(n)) bar(lo[i], lo[i + 1], hot && i === 2 ? c.red : c.blue); for (const i of range(n - 1)) bar(hi[i], hi[i + 1], c.blue); for (const p of [...lo, ...hi]) { s.solid(circle(...p, 0.62, 40), y + 0.55, y + 0.85, c.pale, Y); s.solid(circle(...p, 0.22, 24), y + 0.85, y + 1.05, c.steel, Y); } };
    const support = (x, y, roller) => { s.solid([[x - 1.3, roller ? 0.9 : 0.4], [x + 1.3, roller ? 0.9 : 0.4], [x, z - 0.3]], y - 0.2, y + 0.8, c.deep, Y); if (roller) for (const e of [-0.8, 0, 0.8]) barY(s, y - 0.2, y + 0.8, x + e, 0.45, 0.4, c.pale); else s.box(x - 1.6, y - 0.4, 3.2, 1.4, 0, 0.4, c.steel); };
    for (const [x, r] of [[x0, 0], [x0 + n * w, 1]]) support(x, y0, r); truss(y0, false);
    for (const i of range(n + 1)) s.box(x0 + i * w - 0.2, y0 + 0.5, 0.4, y1 - y0, z - 0.2, z + 0.2, c.steel); for (const i of range(n)) s.box(x0 + (i + 0.5) * w - 0.2, y0 + 0.5, 0.4, y1 - y0, z + H - 0.2, z + H + 0.2, c.steel);
    for (const [x, r] of [[x0, 0], [x0 + n * w, 1]]) support(x, y1, r); truss(y1, true);
    // Weight on top, arrows of force and the bent shape
    const mx = 0, my = 0; s.box(mx - 2.6, y0, 5.2, 5.4, z + H + 0.5, z + H + 1, c.steel); cyl(s, mx, my, 1.9, z + H + 1, z + H + 3.8, c.red); cyl(s, mx, my, 0.6, z + H + 3.8, z + H + 4.3, c.red); cyl(s, mx, my, 1, z + H + 4.3, z + H + 4.9, c.red);
    s.arrow([mx, y1 + 1.1, z - 0.8], [mx, y1 + 1.1, 1], { width: 8, head: 0.9 }); for (const x of [x0, x0 + n * w]) s.arrow([x + (x < 0 ? -2.1 : 2.1), y1 + 1, 0.4], [x + (x < 0 ? -2.1 : 2.1), y1 + 1, 3.2], { color: '#ffffff', width: 6, head: 0.8 });
    s.line(range(31).map((i) => { const t = i / 30; return [x0 + t * n * w, y1 + 1.2, z - 1.2 * Math.sin(t * Math.PI)]; }), { dash: '10 8', width: 3, opacity: 0.9 });
    return s.render({ margin: 74 });
  },

  // Ring where particles speed up and meet. The collision is red.
  'engineering-physics': () => {
    const s = new Scene(); s.floor(-15, -14, 30, 29); const R = 10, r = 0.62, p = (t, q = R) => [q * Math.cos(t), q * Math.sin(t)], z = 1.7; s.shadow(lift(circle(0.8, 0.8, R + 1), 0), 0.35); s.solid(circle(0, 0, R + 1.5, 96), 0, 0.4, c.deep, { holes: [circle(0, 0, R - 1.5, 96)] });
    // Magnets around the tube, from the back to the front
    const N = 20, hit = Math.PI / 4, parts = range(N).map((i) => { const t = hit + ((i + 0.5) * 2 * Math.PI) / N; return { d: Math.cos(t) + Math.sin(t), go: () => {
      const da = Math.PI / N, seg = (a0, a1, q0, q1) => [...range(7).map((k) => p(a0 + ((a1 - a0) * k) / 6, q1)), ...range(7).map((k) => p(a1 - ((a1 - a0) * k) / 6, q0))];
      s.tube(range(9).map((k) => [...p(t - da + (k / 8) * 2 * da), z]), r * 0.7, c.pale); if (Math.abs(Math.cos((t - hit) / 2)) > 0.985) return;
      s.solid(seg(t - da * 0.62, t + da * 0.62, R - 0.95, R + 0.95), 0.4, z + 0.95, i % 4 === 1 ? c.pale : c.blue); s.solid(seg(t - da * 0.62, t + da * 0.62, R - 0.4, R + 0.4), z + 0.95, z + 1.2, c.steel); } }; });
    parts.sort((a, b) => a.d - b.d); const half = parts.findIndex((q) => q.d > 0); parts.slice(0, half).forEach((q) => q.go());
    // Atom model in the middle: what the experiment studies
    s.shadow(lift(circle(0.4, 0.4, 2.6), 0), 0.5); cyl(s, 0, 0, 2.4, 0, 0.6, c.steel); cyl(s, 0, 0, 0.35, 0.6, 4, c.steel); const orbit = (a, k) => s.line(range(60).map((i) => { const t = (i / 60) * 2 * Math.PI, u = 4 * Math.cos(t), v = 1.35 * Math.sin(t), X0 = u * Math.cos(a) - v * Math.sin(a), Z0 = u * Math.sin(a) + v * Math.cos(a); return [X0 * 0.75, -X0 * 0.75, 6.2 + Z0]; }), { close: true, width: 5, color: k, opacity: 1 }); for (const [a, k] of [[0, c.blue], [1.047, c.steel], [2.094, c.pale]]) orbit(a, k); for (const [a, b, h, k] of [[-0.4, -0.4, 6.1, c.pale], [0.5, -0.5, 6.4, c.blue], [-0.5, 0.5, 6.5, c.steel], [0.2, 0.2, 5.8, c.blue], [0.4, 0.4, 6.7, c.pale]]) s.ball([a, b, h], 0.55, k); s.ball([3, -3, 6.2], 0.35, c.blue); s.ball([-1.5, 1.5, 9.66], 0.35, c.pale); s.ball([-1.5, 1.5, 2.74], 0.35, c.steel);
    parts.slice(half).forEach((q) => q.go());
    // Collision, with its tracks
    { const [a, b] = p(hit); const q = (l, t) => [a + l * Math.cos(t) * 0.75, b - l * Math.cos(t) * 0.75, z + 0.3 + l * Math.sin(t)]; for (const [i, t] of range(16).map((i) => [i, 0.2 + (i / 16) * 2 * Math.PI])) { const l = [3.4, 2.3, 3, 1.9][i % 4], bend = i % 2 ? 0.35 : -0.35; s.line(range(9).map((k) => q((l * k) / 8, t + (bend * k) / 8)), { color: i % 3 ? '#ff6b78' : '#ffffff', width: i % 3 ? 5 : 3.4, opacity: 1 }); } s.ball([a, b, z + 0.3], 0.62, c.red); }
    return s.render({ margin: 74 });
  },

  // Model of an idea and the test of it: a wing in a wind tunnel. The air that touches it is red.
  'engineering-science': () => {
    const s = new Scene(); s.floor(-16, -10, 33, 21); const y0 = -4, y1 = 4, zb = 2.6, zt = 10.6;
    s.shadow(lift(rect(-13, -3.4, 27, 9), 0), 0.6); for (const x of [-7.4, 6]) for (const y of [y0, y1 - 0.6]) s.box(x, y, 0.6, 0.6, 0, zb, c.steel);
    // Fan and contraction
    s.box(-14, y0 - 1, 3.4, 10, 0, 12.4, c.blue); s.solid(circle(0, 6.6, 4.4), -10.6, -9.6, c.steel, { ...X, holes: [circle(0, 6.6, 3.8)] }); s.flat(circle(0, 6.6, 3.8).map(([a, b]) => [-10.5, a, b]), DARK); for (const i of range(6)) { const t = (i * Math.PI) / 3, q = (r, e) => [-10.4, r * Math.cos(t + e), 6.6 + r * Math.sin(t + e)]; s.panel([q(0.6, 0), q(3.6, 0.1), q(3.6, 0.55), q(0.6, 0.8)], c.blue, 0.8); } barX(s, -10.4, -9.4, 0, 6.6, 0.8, c.pale);
    // Test section: floor and back wall, wing, then the glass
    s.box(-8, y0, 16, y1 - y0, zb - 0.4, zb, c.steel); s.box(-8, y0, 16, 0.4, zb, zt, c.blue); for (const i of range(7)) s.line([[-7 + i * 2.3, y0 + 0.41, zb], [-7 + i * 2.3, y0 + 0.41, zt]], { opacity: 0.3 }); for (const i of range(4)) s.line([[-8, y0 + 0.41, zb + 1.6 + i * 1.6], [8, y0 + 0.41, zb + 1.6 + i * 1.6]], { opacity: 0.3 });
    const c0 = 6.6, foil = (() => { const t = (u) => 0.95 * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u * u + 0.2843 * u ** 3 - 0.1036 * u ** 4) * 5, m = (u) => 0.32 * Math.sin(Math.PI * u), us = range(25).map((i) => (1 - Math.cos((i / 24) * Math.PI)) / 2), a = -0.2, rot = ([u, v]) => [-3.2 + u * Math.cos(a) - v * Math.sin(a), c0 + 0.7 + u * Math.sin(a) + v * Math.cos(a)]; return [...us.map((u) => rot([u * 6.4, m(u) + t(u)])), ...[...us].reverse().slice(1, -1).map((u) => rot([u * 6.4, m(u) - t(u) * 0.55]))]; })();
    const flow = (h, k, y, o = {}) => { const e = h - c0; s.line(range(41).map((i) => { const x = -8.6 + i * 0.45, near = Math.exp(-((x + 0.6) ** 2) / 11), dir = e >= 0 ? 1 : -1; return [x, y, h + dir * near * 1.9 * Math.exp(-Math.abs(e) / 2) - (x > 1 ? (x - 1) * 0.1 * Math.exp(-Math.abs(e) / 2) : 0)]; }), { color: k, width: 5, opacity: 0.95, ...o }); };
    for (const h of [4.2, 9.2]) flow(h, GLOW, y0 + 1.5); cyl(s, 0, -0.2, 0.3, zb, c0 - 0.2, c.pale); s.solid(foil, -2.6, 2.2, c.pale, Y);
    for (const [h, k] of [[3.4, GLOW], [4.7, GLOW], [5.8, '#ff6b78'], [7, '#ff5566'], [7.9, '#ff6b78'], [9.1, GLOW], [9.9, GLOW]]) flow(h, k, 2.3);
    s.solid(onY(-8, 0, zb, 16, zt - zb).map(([a, , b]) => [a, b]), y1 - 0.1, y1, '#bcd6ff', { ...Y, opacity: 0.16 }); s.line(onY(-8, y1, zb, 16, zt - zb), { close: true, width: 3 }); s.box(-8, y0, 16, 0.5, zt, zt + 0.4, c.blue); s.box(-8, y1 - 0.4, 16, 0.4, zt, zt + 0.4, c.blue); s.box(7.6, y0, 0.4, y1 - y0, zt, zt + 0.4, c.blue); s.box(-8, y0, 0.4, y1 - y0, zt, zt + 0.4, c.blue);
    // Screen with the measured pressure
    slab(s, 8.6, 5, 5.4, 3, 0.4, c.deep); s.box(9, 5.8, 4.6, 0.5, 0.8, 4.4, c.steel); s.panel(onY(9.3, 6.31, 1.1, 4, 3), DARK); s.line(range(20).map((i) => [9.6 + i * 0.18, 6.32, 1.6 + 2 * Math.exp(-i * 0.16) * Math.sin(0.5 + i * 0.22) + 0.3]), { color: '#ff6b78', width: 4 }); s.line([[9.6, 6.32, 3.8], [9.6, 6.32, 1.4], [13, 6.32, 1.4]], { width: 2.4 });
    return s.render({ margin: 74 });
  },

  // Four fields on one table: machines, structures, circuits and chemistry. The point where they meet is red.
  'general-engineering': () => {
    const s = new Scene(); s.floor(-16, -16, 32, 32); const D = 6.9, tile = (x, y) => slab(s, x - 6, y - 6, 12, 12, 0.8, c.deep), z = 0.8;
    tile(-D, -D); { const x = -D, y = -D; s.shadow(lift(circle(x - 1, y + 0.4, 4), z), 0.45); cyl(s, x - 1.6, y - 0.4, 0.9, z, z + 0.6, c.steel); s.solid(gear(x - 1.6, y - 0.4, 22, 0.32, 0), z + 0.6, z + 1.8, c.blue, { holes: around(x - 1.6, y - 0.4, 2, 5, 0.62, 0.4) }); cyl(s, x - 1.6, y - 0.4, 0.6, z + 1.8, z + 4, c.steel); const a = 0.35, d = 0.16 * 34; s.solid(gear(x - 1.6 + d * Math.cos(a), y - 0.4 + d * Math.sin(a), 12, 0.32, a + Math.PI + Math.PI / 12), z + 0.6, z + 2.2, c.pale); cyl(s, x - 1.6 + d * Math.cos(a), y - 0.4 + d * Math.sin(a), 0.5, z + 2.2, z + 4, c.steel); }
    // Bridge
    tile(D, -D); { const x = D, y = -D; s.flat(lift(rect(x - 3.4, y - 6, 6.8, 12), z + 0.01), c.blue, 0.7); for (const e of [-1.4, 1]) { const top = (u) => z + 2.2 + 3.4 * (1 - (u / 5) ** 2); s.solid([...range(17).map((i) => { const u = -5 + (i * 10) / 16; return [x + u, top(u)]; }), ...range(17).map((i) => { const u = 5 - (i * 10) / 16; return [x + u, top(u) - 0.45]; })], y + e, y + e + 0.4, c.pale, Y); for (const u of [-3, -1.5, 0, 1.5, 3]) s.line([[x + u, y + e + 0.2, z + 2.2], [x + u, y + e + 0.2, top(u) - 0.3]], { width: 3 }); if (e < 0) { s.box(x - 5.8, y - 1.6, 1, 3.2, z, z + 1.7, c.steel); s.box(x + 4.8, y - 1.6, 1, 3.2, z, z + 1.7, c.steel); s.box(x - 5.8, y - 1.5, 11.6, 3, z + 1.7, z + 2.2, c.blue); s.line([[x - 5.8, y, z + 2.21], [x + 5.8, y, z + 2.21]], { dash: '9 7', width: 2.4 }); } } }
    // Chemistry
    tile(-D, D); { const x = -D, y = D; const f = (a, b, r, k) => { s.shadow(lift(circle(a + 0.4, b + 0.4, r), z), 0.45); s.cone(a, b, r, z, r * 0.62, z + r * 1, k); s.cone(a, b, r * 0.62, z + r, r * 0.26, z + r * 1.7, '#e3edfc'); cyl(s, a, b, r * 0.26, z + r * 1.7, z + r * 2.4, '#e3edfc'); cyl(s, a, b, r * 0.34, z + r * 2.4, z + r * 2.55, c.pale); }; f(x - 2, y - 1.6, 2.4, c.blue); for (const i of range(3)) { const a = x + 2.4, b = y - 3 + i * 2; cyl(s, a, b, 0.55, z, z + 1.6, c.blue); cyl(s, a, b, 0.55, z + 1.6, z + 3.4, '#e3edfc'); } s.box(x + 1.6, y - 4, 1.6, 0.3, z, z + 2.6, c.steel); f(x - 0.6, y + 3.4, 1.6, c.steel); }
    // Electronics
    tile(D, D); { const x = D, y = D, b = z + 0.02; for (const i of range(6)) { const o = -1.8 + i * 0.72; for (const k of [-1, 1]) { s.line(lift([[x + k * 2.4, y + o], [x + k * 3.6, y + o], [x + k * 5.2, y + o * 1.8]], b), { color: GLOW, width: 3 }); s.flat(lift(circle(x + k * 5.2, y + o * 1.8, 0.2, 14), b), GLOW); s.line(lift([[x + o, y + k * 2.4], [x + o, y + k * 3.6], [x + o * 1.8, y + k * 5.2]], b), { color: GLOW, width: 3 }); s.flat(lift(circle(x + o * 1.8, y + k * 5.2, 0.2, 14), b), GLOW); } } chip(s, x - 2.2, y - 2.2, 4.4, 4.4, z, c.blue, 1); s.line(lift(rounded(x - 1.4, y - 1.4, 2.8, 2.8, 0.4), z + 1.01), { close: true }); }
    // The joint in the middle
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) s.tube([[a * 2.6, b * 2.6, z + 0.4], [0, 0, z + 1]], 0.4, c.pale); s.shadow(lift(circle(0.4, 0.4, 1.9), 0.8), 0.4); cyl(s, 0, 0, 1.7, 0, z + 1.4, c.red); s.solid(circle(0, 0, 1.15, 6), z + 1.4, z + 2.3, c.red);
    return s.render({ margin: 74 });
  },
};
