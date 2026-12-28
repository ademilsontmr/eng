// Engineering degrees: buildings, land and sea.
import { Scene, circle, curve, lift, link, onX, onY, palette as c, range, rect } from '../iso.mjs';
import { rounded, scatter, slab } from '../parts.mjs';
import { DARK, GLOW, X, Y, barX, barY, cyl, pine, shade, tree, wheel } from './kit.mjs';

const byDepth = (list) => [...list].sort((a, b) => a[0] + a[1] - b[0] - b[1]);
const waves = (s, z, list) => { for (const [x, y] of list) s.line(lift([[x, y], [x + 0.7, y - 0.25], [x + 1.5, y + 0.1], [x + 2.4, y]], z), { opacity: 0.6, width: 2.4 }); };
/** Block of ground cut to show its layers: [thickness, colour] from the top down. */
function ground(s, x, y, w, d, layers) {
  s.shadow(lift(rect(x + 0.8, y + 0.8, w, d), -layers.reduce((a, [h]) => a + h, 0)), 0.6);
  let z = 0; const done = layers.map(([h, k]) => { z -= h; return [z, z + h, k]; }); for (const [a, b, k] of done.reverse()) s.box(x, y, w, d, a, b, k);
}
/** Tracks or tyres carry it, pointing along x. */
function crawler(s, x, y, w, y1) { for (const b of [y, y1]) { s.solid(link([x, 1, 1], [x + w, 1, 1]), b, b + 1.3, c.navy, Y); for (const i of range(4)) barY(s, b + 1.3, b + 1.38, x + (i * w) / 3, 1, 0.55, c.steel); } }

export default {
  // Tractor ploughing. The plough is red.
  'agricultural-engineering': () => {
    const s = new Scene(); s.floor(-16, -11, 32, 23);
    for (const i of range(9)) { const y = -9.6 + i * 2.3, worked = i > 2 && i < 6; s.box(-15, y, worked ? 8 : 30, 1.3, 0, 0.45, c.deep); if (!worked) for (const k of range(12)) { const x = -14 + k * 2.5; if (i < 3) { s.cone(x, y + 0.65, 0.1, 0.45, 0.62, 1.5, c.blue); s.ball([x, y + 0.65, 1.6], 0.42, c.pale, 0.5); } } }
    const P = Y; s.shadow(lift(rect(-6, -2.6, 15, 7), 0), 0.65);
    // Plough
    s.box(-10.6, -0.4, 5.4, 0.8, 2.2, 2.8, c.red); for (const i of range(3)) { const x = -10 + i * 1.7, y = -1.8 + i * 1.5; s.box(x - 0.2, y - 0.4, 0.5, 0.5, 0.7, 2.6, c.red); s.solid([[x - 0.9, 0], [x + 0.9, 0.1], [x + 0.5, 1.4], [x - 0.3, 1.3]], y, y + 0.4, c.red, P); } s.box(-10.4, -2.4, 0.5, 4.8, 2.4, 2.9, c.red);
    // Tractor
    wheel(s, -2.6, 2.6, 2.6, -3.4, -2.1); wheel(s, 6, 1.7, 1.7, -3, -2);
    s.box(-4.6, -1.4, 12, 2.8, 1.9, 3.1, c.deep); s.solid([[1, 3.1], [7.8, 3.1], [7.8, 5], [7.2, 5.6], [1, 6]], -1.4, 1.4, c.blue, P); for (const i of range(5)) s.line([[2.4 + i * 0.6, 1.41, 3.7], [2.4 + i * 0.6, 1.41, 5]], { opacity: 0.8 }); for (const i of range(4)) s.line([[7.81, -1, 3.6 + i * 0.4], [7.81, 1, 3.6 + i * 0.4]]); cyl(s, 5.4, 0.8, 0.22, 5.6, 8, c.steel);
    s.box(-4.4, -2, 5.6, 4, 3.1, 5.4, c.blue); s.box(-4, -1.8, 4.9, 3.6, 5.4, 8.8, DARK); for (const [a, b] of [[-4, 1.5], [0.6, 1.5], [0.6, -1.8]]) s.box(a, b, 0.3, 0.3, 5.4, 8.8, c.blue); s.box(-4.5, -2.2, 6, 4.4, 8.8, 9.3, c.pale); s.line([[-3, 1.82, 6], [-1.6, 1.82, 8.2]], { opacity: 0.6, width: 4 });
    wheel(s, -2.6, 2.6, 2.6, 2.1, 3.4); wheel(s, 6, 1.7, 1.7, 2, 3); s.solid([...range(13).map((i) => { const t = Math.PI * 0.95 - (i / 12) * Math.PI * 0.9; return [-2.6 + 2.95 * Math.cos(t), 2.6 + 2.95 * Math.sin(t)]; }), ...range(13).map((i) => { const t = Math.PI * 0.05 + (i / 12) * Math.PI * 0.9; return [-2.6 + 2.7 * Math.cos(t), 2.6 + 2.7 * Math.sin(t)]; })], 2, 3.5, c.blue, P);
    return s.render({ margin: 74 });
  },

  // Two floors cut open: structure, stairs, light and air. The air duct is red.
  'architectural-engineering': () => {
    const s = new Scene(); s.floor(-13, -11, 27, 24); const H = 6.4, x = -8, y = -7, w = 16, deep = [13, 7];
    shade(s, x, y, w, 13, 0, 0.6);
    for (const f of range(2)) {
      const z = f * H, d = deep[f]; s.box(x, y, w, d, z, z + 0.5, c.steel); s.box(x, y, w, 0.4, z + 0.5, z + H, c.blue); s.box(x, y, 0.4, d, z + 0.5, z + H, c.blue);
      for (const i of range(4)) s.panel(onY(x + 1.6 + i * 3.6, y + 0.41, z + 1.8, 2.4, 2.8), '#bcd6ff'); for (const i of range(f ? 1 : 2)) s.panel(onX(x + 0.41, y + 2 + i * 5.4, z + 1.8, 3.4, 2.8), '#bcd6ff');
      const desk = (a, b) => { s.shadow(lift(rect(x + a + 0.2, y + b + 0.2, 3, 1.5), z + 0.5), 0.35); for (const [g, h] of [[0.1, 0.1], [2.7, 0.1], [0.1, 1.2], [2.7, 1.2]]) s.box(x + a + g, y + b + h, 0.2, 0.2, z + 0.5, z + 1.7, c.steel); s.box(x + a, y + b, 3, 1.5, z + 1.7, z + 2, c.pale); s.box(x + a + 0.9, y + b + 0.3, 1.2, 0.2, z + 2, z + 3, c.navy); };
      const duct = (b) => { const dz = z + H - 1.5; s.box(x + 0.4, y + b, w - 0.8, 1, dz, dz + 0.9, c.red); for (const i of range(4)) { s.box(x + 1.4 + i * 3.8, y + b - 0.1, 1.4, 1.2, dz - 0.25, dz, c.pale); for (const e of [0.3, 0.7, 1.1]) s.line([[x + 1.4 + i * 3.8 + e, y + b + 0.6, dz - 0.6], [x + 1.4 + i * 3.8 + e, y + b + 0.6, dz - 1.5]], { color: '#ff97a1', width: 3, opacity: 0.8 }); } };
      if (f) { s.box(x + w - 0.5, y, 0.5, 0.5, z + 0.5, z + H, c.pale); duct(1); desk(3, 3.6); desk(9.6, 3.6); for (const a of [0, 7.8, 15.5]) s.box(x + a, y + d - 0.5, 0.5, 0.5, z + 0.5, z + H, c.pale); }
      else { s.box(x + w - 0.5, y, 0.5, 0.5, z + 0.5, z + H, c.pale); for (const a of [0, 7.8, 15.5]) s.box(x + a, y + 6.4, 0.5, 0.5, z + 0.5, z + H, c.pale); duct(7.2); for (const i of range(9)) s.box(x + 1.2 + i * 0.7, y + 9.4, 0.7, 2.2, z + 0.5, z + 1 + i * 0.55, c.pale, { lines: 0.7 }); desk(10.4, 9.6); }
    }
    // Roof as a frame, with the air unit
    const z = 2 * H; for (const b of [0, 6.5]) s.box(x, y + b, w, 0.5, z, z + 0.6, c.pale); for (const a of range(9)) s.box(x + a * 1.94, y, 0.3, 7, z + 0.6, z + 0.9, c.blue);
    s.box(x + 1, y + 1.6, 4.4, 3.6, z + 0.9, z + 3.2, c.steel); cyl(s, x + 3.2, y + 3.4, 1.3, z + 3.2, z + 3.5, c.blue); for (const i of range(3)) s.line(lift([[x + 3.2 - 1.1 * Math.cos(i * 1.05), y + 3.4 - 1.1 * Math.sin(i * 1.05)], [x + 3.2 + 1.1 * Math.cos(i * 1.05), y + 3.4 + 1.1 * Math.sin(i * 1.05)]], z + 3.52));
    return s.render({ margin: 74 });
  },

  // House rising from its own floor plan, with a ruler and compass. The wall being drawn is red.
  'architectural-engineering-technology': () => {
    const s = new Scene(); s.floor(-16, -12, 32, 24);
    s.shadow(lift(rect(-13, -9, 27, 20), 0), 0.5); s.box(-14, -10, 27, 20, 0, 0.3, '#f4f8ff'); const z = 0.31, o = { color: c.deep, opacity: 1 };
    s.line(lift(rect(-13, -9, 25, 18), z), { ...o, width: 2, close: true }); for (const i of range(24)) s.line(lift([[-13 + i * 1.05, -9], [-13 + i * 1.05, 9]], z), { color: c.steel, opacity: 0.45, width: 1 }); for (const i of range(17)) s.line(lift([[-13, -9 + i * 1.05], [12, -9 + i * 1.05]], z), { color: c.steel, opacity: 0.45, width: 1 });
    // Plan: two rooms still flat on the right
    s.line(lift([[2, -6.4], [9.4, -6.4], [9.4, 3.4], [2, 3.4]], z), { ...o, width: 7 }); s.line(lift([[2, -1.4], [5.4, -1.4]], z), { ...o, width: 5 }); s.line(lift([[7.2, -1.4], [9.4, -1.4]], z), { ...o, width: 5 }); s.line(lift(range(13).map((i) => { const t = (i / 12) * Math.PI / 2; return [5.4 + 1.8 * Math.sin(t), -1.4 + 1.8 * Math.cos(t)]; }).concat([[5.4, -1.4]]), z), { ...o, width: 2 });
    for (const [a, b] of [[[-10, 5.6], [2, 5.6]], [[2, 5.6], [9.4, 5.6]]]) { s.line(lift([a, b], z), { ...o, width: 2 }); for (const p of [a, b]) s.line(lift([[p[0] - 0.3, p[1] + 0.3], [p[0] + 0.3, p[1] - 0.3]], z), { ...o, width: 3 }); }
    // Walls that already stand
    const h = 5; s.shadow(lift(rect(-9.6, -6, 12.4, 10.4), z), 0.4); s.box(-10, -6.4, 12, 0.5, z, h, c.blue); s.box(-10, -6.4, 0.5, 9.8, z, h, c.blue); for (const a of [-8, -3]) s.panel(onY(a, -5.89, 1.8, 2.8, 2), '#cfe0fb'); s.panel(onX(-9.49, -3.4, 1.8, 4, 2), '#cfe0fb');
    s.box(-4.4, -5.9, 0.4, 4.4, z, h, c.steel); s.box(-9.5, -1.4, 5.5, 0.4, z, h, c.steel, {}); s.box(-3, -3.6, 2.8, 1.6, z, 1.2, c.pale); s.box(-8.6, 0.4, 2, 2, z, 1.2, c.pale);
    s.box(1.5, -6.4, 0.5, 9.8, z, h, c.red); s.solid(rect(-10, z, 3, 1.7), 2.9, 3.4, c.blue, Y); s.box(-5, 2.9, 6.5, 0.5, z, 2, c.blue);
    // Scale ruler and pencil
    s.shadow(lift(rect(-13.4, 9.4, 17, 1.8), 0), 0.5); s.box(-14, 8.4, 17, 1.8, z, 0.7, c.steel); for (const i of range(33)) s.line(lift([[-13.6 + i * 0.5, 8.4], [-13.6 + i * 0.5, i % 5 ? 8.8 : 9.2]], 0.71), { color: c.navy, width: 2 });
    { const p = (t, e = 0) => [5.8 + t * 5.6, 8.6 - t * 1.6 + e, 0.8]; s.tube([p(0.16), p(1)], 0.36, c.blue); s.tube([p(1), p(1.08)], 0.36, c.pale); s.line([p(0), p(0.16)], { color: '#f4f8ff', width: 9 }); s.line([p(-0.03), p(0.03)], { color: c.navy, width: 5 }); }
    return s.render({ margin: 74 });
  },

  // Arch bridge over a river, its road on columns. The arch is red.
  'civil-engineering': () => {
    const s = new Scene(), deck = 9, L = 11;
    s.shadow(lift(rect(-16, -5, 34, 13), -2), 0.55); s.box(-17, -7, 34, 14, -2, -1, c.navy); s.box(-17, -7, 6, 14, -1, 4, c.deep); s.box(11, -7, 6, 14, -1, 4, c.deep); s.flat(lift(rect(-11, -7, 22, 14), -0.9), c.blue, 0.4); waves(s, -0.88, [[-9, -4], [-4, -5.4], [3, -4.4], [-7, 4.6], [0, 5.6], [5, 4.2], [7.4, -1]]);
    s.flat([[-11, 7, -0.9], [11, 7, -0.9], [11, 7, -2], [-11, 7, -2]], c.blue, 0.3); const rise = (x) => 1.4 + 6.8 * (1 - (x / L) ** 2);
    const arch = (y) => { const o = range(31).map((i) => -L + (i / 30) * 2 * L); s.solid([...o.map((x) => [x, rise(x)]), ...[...o].reverse().map((x) => [x, rise(x) - 0.9])], y, y + 0.9, c.red, Y); };
    const cols = (y) => { for (const i of range(9)) { const x = -10 + i * 2.5; if (deck - rise(x) > 0.6) s.box(x - 0.2, y + 0.25, 0.4, 0.4, rise(x), deck, c.pale); } };
    arch(-2.8); cols(-2.8); for (const i of range(7)) { const x = -8.4 + i * 2.8; s.box(x, -2, 0.35, 4, rise(x) - 0.7, rise(x) - 0.35, c.steel); } for (const x of [-15.5, 14.5]) { s.box(x, -2.4, 1, 4.8, 4, deck, c.steel); }
    arch(1.9); cols(1.9);
    s.box(-17, -3.3, 34, 6.6, deck, deck + 0.7, c.blue); const z = deck + 0.71; s.line(lift([[-17, 0], [17, 0]], z), { dash: '14 12', width: 2.6 }); for (const e of [-2.7, 2.7]) s.line(lift([[-17, e], [17, e]], z), { opacity: 0.6 });
    const rail = (y) => { for (const i of range(18)) s.line([[-16.6 + i * 1.95, y, z], [-16.6 + i * 1.95, y, z + 0.9]], { width: 2 }); s.line([[-17, y, z + 0.9], [17, y, z + 0.9]], { width: 3 }); }; rail(-3.1);
    const car = (x, y, k, w = 2.6) => { s.shadow(lift(rect(x + 0.2, y + 0.2, w, 1.4), z), 0.5); for (const a of [0.5, w - 0.5]) barY(s, y + 1, y + 1.25, x + a, z + 0.3, 0.3, c.navy); s.box(x, y, w, 1.2, z + 0.25, z + 0.8, k); s.box(x + 0.6, y + 0.1, w - 1.2, 1, z + 0.8, z + 1.3, DARK); }; car(-9, -1.8, c.pale); car(4, -1.8, c.steel, 3.6); car(-2, 0.8, c.pale); car(9.6, 0.8, c.steel);
    rail(3.1); for (const [x, y, h] of [[-13.6, 5.2, 3.4], [-15.4, 5.4, 2.6], [13, 5.4, 3], [15.4, 5, 3.6]]) tree(s, x, y, h, 4, c.blue);
    return s.render({ margin: 74 });
  },

  // Road being built, layer by layer. The roller is red.
  'civil-engineering-technology': () => {
    const s = new Scene(); s.floor(-17, -9, 34, 18);
    s.shadow(lift(rect(-15, -4, 31, 10), 0), 0.6); for (const [x, z0, z1, k] of [[16, 0, 1.2, c.navy], [11.5, 1.2, 2.2, c.steel], [7, 2.2, 3, c.blue]]) s.box(-16, -5, x + 16, 10, z0, z1, k); const z = 3; s.box(-16, -5, 18.6, 10, z, z + 0.7, '#25518f'); const t = z + 0.71;
    for (const [a, b] of scatter(80)) { const x = 7.3 + a * 3.9, y = -4.8 + b * 9.6; s.ball([x, y, 2.25], 0.22, b > 0.5 ? c.pale : c.steel, 0.4); } for (const [a, b] of scatter(26)) s.flat(lift(circle(11.8 + a * 3.8, -4.6 + b * 9.2, 0.14, 12), 1.21), GLOW, 0.7);
    s.line(lift([[-16, 0], [-6, 0]], t), { dash: '18 14', width: 5 }); for (const y of [-4.4, 4.4]) s.line(lift([[-16, y], [-4, y]], t), { width: 3 });
    // Roller
    const D = 2.1; s.shadow(lift(rect(-6.6, -2.4, 11, 6.4), t), 0.6); s.flat(lift(rect(-5.4, -2.3, 5.4, 4.6), t), '#1b417a');
    barY(s, -2.3, 2.3, 0.2, t + D, D, c.steel); barY(s, -2.3, 2.3, -6.4, t + D, D, c.steel); for (const x of [0.2, -6.4]) { s.solid(circle(x, t + D, D * 0.72, 48), 2.3, 2.34, c.pale, Y); barY(s, 2.34, 2.7, x, t + D, 0.45, c.red); }
    s.box(-7.2, 2.5, 8.2, 0.35, t + D - 0.35, t + D + 0.5, c.red); s.box(-7.4, -2.5, 8.8, 5.2, t + 4.3, t + 5.1, c.red); s.box(-1.6, -2.1, 3, 4.3, t + 5.1, t + 6.6, c.red); for (const i of range(4)) s.line([[1.41, -1.5, t + 5.4 + i * 0.3], [1.41, 1.6, t + 5.4 + i * 0.3]], { opacity: 0.8 });
    s.box(-5.4, -0.8, 1.4, 1.6, t + 5.1, t + 5.9, c.navy); s.box(-5.7, -0.8, 0.4, 1.6, t + 5.1, t + 7.2, c.navy); s.tube([[-2.4, 0, t + 5.1], [-3, 0, t + 6.6]], 0.12, c.pale); for (const [a, b] of [[-6.8, -2], [-1.8, -2], [-6.8, 1.8], [-1.8, 1.8]]) s.box(a, b, 0.25, 0.25, t + 5.1, t + 9, c.steel); s.box(-7.4, -2.5, 6.2, 5, t + 9, t + 9.4, c.pale);
    for (const x of [3.6, 8]) { const y = 6.6; s.box(x - 0.8, y - 0.8, 1.6, 1.6, 0, 0.2, c.blue); s.cone(x, y, 0.6, 0.2, 0.12, 2.3, c.pale); }
    return s.render({ margin: 74 });
  },

  // Tower crane over a building frame. The beam in the air is red.
  'construction-engineering': () => {
    const s = new Scene(); s.floor(-13, -11, 27, 23); const H = 3.6, x = -2.4, y = -4;
    // Crane mast
    const mx = -7.4, my = -4.4, T = 20, m = (z0) => { for (const [a, b] of [[0, 0], [1.4, 0], [0, 1.4], [1.4, 1.4]]) s.box(mx + a, my + b, 0.25, 0.25, z0, z0 + 1.7, c.steel, { lines: 0.6 }); s.line([[mx + 0.1, my + 1.65, z0], [mx + 1.6, my + 1.65, z0 + 1.7]], { width: 3 }); s.line([[mx + 1.65, my + 0.1, z0 + 1.7], [mx + 1.65, my + 1.6, z0]], { width: 3 }); };
    slab(s, mx - 1, my - 1, 3.7, 3.7, 0.9, c.deep); for (const i of range(11)) m(0.9 + i * 1.7); s.box(mx - 0.2, my - 0.2, 2.1, 2.1, T - 0.5, T, c.blue); s.box(mx + 1.8, my + 0.4, 1.6, 1.4, T - 1.6, T + 0.5, c.pale); s.panel(onX(mx + 3.41, my + 0.6, T - 0.9, 1, 1), DARK);
    const jy = my + 0.8, tip = 11; s.tube([[mx - 6, jy, T + 0.5], [tip, jy, T + 0.5]], 0.16, c.pale); s.tube([[mx - 5, jy, T + 1.7], [tip - 1, jy, T + 1.7]], 0.12, c.pale); for (const i of range(17)) { const a = mx - 5 + i * 1.35; s.line([[a, jy, T + 0.5], [a + 0.67, jy, T + 1.7], [a + 1.35, jy, T + 0.5]], { width: 2.4 }); }
    s.box(mx + 0.4, jy - 0.4, 0.8, 0.8, T, T + 4.6, c.blue); for (const e of [mx - 5, 1, 8]) s.line([[mx + 0.8, jy, T + 4.6], [e, jy, T + 1.7]], { width: 2.4 }); s.box(mx - 6.6, jy - 0.8, 2, 1.6, T - 1.8, T + 0.6, c.steel);
    // Frame of the building
    shade(s, x, y, 12, 11, 0, 0.6); s.box(x, y, 12, 11, 0, 0.4, c.deep); const col = (z, list) => { for (const [a, b] of list) s.box(x + a, y + b, 0.6, 0.6, z, z + H, c.pale); };
    for (const f of range(3)) { const z = 0.4 + f * (H + 0.5); col(z, byDepth([0.2, 5.7, 11.2].flatMap((a) => [0.2, 5.2, 10.2].map((b) => [a, b])))); if (f < 2) s.box(x, y, 12, 11, z + H, z + H + 0.5, f ? c.steel : c.steel); else for (const a of [0.2, 5.7]) s.box(x + a, y + 0.2, 0.6, 10.6, z + H, z + H + 0.5, c.blue); }
    const z = 0.4 + 3 * (H + 0.5); s.box(x + 0.2, y + 0.2, 11.6, 0.6, z, z + 0.5, c.blue);
    // Beam on its hook
    const hx = 9, hz = 15.4; s.line([[hx, jy, T + 0.4], [hx, jy, hz + 2]], { width: 3 }); s.box(hx - 0.3, jy - 0.3, 0.6, 0.6, hz + 1.6, hz + 2.2, c.navy); for (const e of [-3, 3]) s.line([[hx, jy, hz + 1.6], [hx, jy + e, hz + 0.6]], { width: 2.6 }); s.box(hx - 0.35, jy - 5.3, 0.7, 10.6, hz, hz + 0.6, c.red);
    return s.render({ margin: 74 });
  },

  // Excavator digging the foundation. Its bucket is red.
  'construction-engineering-technology': () => {
    const s = new Scene(); s.floor(-15, -10, 31, 21);
    // Pit with formwork, bars and a pile of soil
    s.solid(rect(5, -6, 9, 12), -0.6, 0.02, c.navy); s.panel(lift(rect(5.4, -5.6, 8.2, 11.2), 0.03), '#0b2447'); s.flat([[5.4, -5.6, 0.03], [13.6, -5.6, 0.03], [13.6, -4.4, 0.03], [6.6, -4.4, 0.03], [6.6, 5.6, 0.03], [5.4, 5.6, 0.03]], '#173c72'); for (const [a, b] of byDepth(range(12).map((i) => [8.2 + (i % 4) * 1.4, -2.8 + Math.floor(i / 4) * 2.4]))) s.box(a, b, 0.14, 0.14, 0, 2.2, c.steel, { lines: 0.4 });
    s.shadow(lift(circle(-10.4, 5.6, 3), 0), 0.5); s.cone(-11, 5, 3, 0, 0.3, 2.8, c.deep);
    // Tracks, body, cab
    s.shadow(lift(rect(-8, -3.4, 9, 8), 0), 0.65); crawler(s, -7, -3.2, 6.4, 1.9); s.box(-6.4, -1.9, 5.2, 3.8, 0.9, 2.2, c.deep); cyl(s, -3.8, 0, 1.9, 2.2, 2.7, c.steel);
    s.solid([[-8.6, 2.7], [-0.6, 2.7], [-0.6, 5], [-7.8, 5.4], [-8.6, 4.8]], -2.8, 2.8, c.blue, Y); for (const i of range(5)) s.line([[-8 + i * 0.5, 2.81, 3.3], [-8 + i * 0.5, 2.81, 4.6]]); cyl(s, -6.6, -1.4, 0.25, 5.3, 6.6, c.steel);
    // Arm: boom, stick and bucket
    const bar = (a, b, k, y = -0.9, d = 1) => s.solid(link(a, b), y, y + d, k, Y); s.tube([[-0.4, -0.4, 4], [2.6, -0.4, 8.2]], 0.3, c.pale); bar([-0.8, 5, 0.65], [4, 10.4, 0.85], c.blue); bar([4, 10.4, 0.85], [8.4, 8.8, 0.55], c.blue); s.tube([[4, 0.2, 11.4], [7.6, 0.2, 10.4]], 0.24, c.pale); bar([7.8, 10, 0.5], [9.4, 4.2, 0.45], c.steel, -0.8, 0.8); s.solid(circle(8.4, 8.8, 0.35, 32), 0.1, 0.35, c.pale, Y);
    s.solid([[9.9, 4.9], [8.6, 4.4], [7, 3.4], [6.4, 2], [7, 0.9], [8.2, 0.7], [8.6, 1.4], [9.6, 2.6]], -1.7, 0.9, c.red, Y); for (const e of [-1.6, -0.8, 0, 0.6]) s.solid([[8, 0.9], [8.6, 0.4], [8.6, 1.3]], e, e + 0.3, c.pale, Y);
    s.box(-4.2, 0.2, 3.6, 2.6, 5, 8.6, DARK); for (const [a, b] of [[-4.2, 2.5], [-0.9, 2.5], [-0.9, 0.2]]) s.box(a, b, 0.3, 0.3, 5, 8.6, c.blue); s.box(-4.4, 0, 4, 3, 8.6, 9, c.pale); s.line([[-3.4, 2.82, 5.8], [-2.2, 2.82, 8]], { width: 4, opacity: 0.6 });
    // Barrier in front
    for (const x of [6, 10]) { s.box(x, 8, 0.3, 0.3, 0, 2, c.steel); } s.box(5.4, 8.3, 6, 0.25, 1, 1.9, c.pale); for (const i of range(5)) s.flat([[5.6 + i * 1.2, 8.56, 1], [6.1 + i * 1.2, 8.56, 1], [6.5 + i * 1.2, 8.56, 1.9], [6 + i * 1.2, 8.56, 1.9]], c.blue);
    return s.render({ margin: 74 });
  },

  // Water treatment: used water goes in, passes the tanks and returns clean to the river. The dirty inlet is red.
  'environmental-engineering': () => {
    const s = new Scene(); s.floor(-16, -12, 32, 24);
    // River
    s.flat(lift([[-16, 5.4], [-8, 6.6], [0, 5.6], [8, 7], [16, 6], [16, 12], [-16, 12]], 0.02), c.blue, 0.85); s.line(lift([[-16, 5.4], [-8, 6.6], [0, 5.6], [8, 7], [16, 6]], 0.03), { width: 3 }); waves(s, 0.04, [[-13, 8.6], [-7, 10], [-2, 8], [4, 9.8], [9, 8.6], [12, 10.6]]);
    for (const [x, y, h] of byDepth([[-14, -9.6, 4], [-11.6, -10.4, 5], [13.6, -9.8, 4.6], [14, -6.4, 3.8]])) pine(s, x, y, h);
    const tank = (x, y, r, h, water, arm) => { s.shadow(lift(circle(x + 0.8, y + 0.8, r), 0), 0.6); s.solid(circle(x, y, r), 0, h, c.pale, { holes: [circle(x, y, r - 0.45)] }); s.flat(lift(circle(x, y, r - 0.47), h - 0.02), water); s.line(lift(circle(x, y, r - 0.45), h + 0.01), { close: true }); for (const q of [0.35, 0.65]) s.line(lift(circle(x, y, (r - 0.5) * q), h), { close: true, opacity: 0.4 }); cyl(s, x, y, 0.5, h, h + 1.2, c.steel); s.box(x - (arm ? r : 0), y - 0.3, arm ? 2 * r : r, 0.6, h + 0.6, h + 0.95, c.steel); };
    s.tube([[-15.6, -4, 1.2], [-10, -4, 1.2]], 0.75, c.red); tank(-6.6, -4, 4, 2.4, '#7f3150', true);
    s.tube([[-2.6, -4, 1.1], [0, -4, 1.1]], 0.5, c.steel);
    // Aeration basin
    shade(s, 0, -7.6, 6, 7.4); s.solid(rect(0, -7.6, 6, 7.4), 0, 2.4, c.pale, { holes: [rect(0.4, -7.2, 2.4, 6.6), rect(3.2, -7.2, 2.4, 6.6)] }); s.flat(lift(rect(0.4, -7.2, 2.4, 6.6), 2.3), c.deep); s.flat(lift(rect(3.2, -7.2, 2.4, 6.6), 2.3), c.blue); for (const [a, b] of scatter(26)) s.ball([a < 0.5 ? 0.7 + a * 3.8 : 3.5 + (a - 0.5) * 3.8, -6.9 + b * 6, 2.4], 0.16, '#ffffff', 0.3);
    s.tube([[6, -4, 1.1], [7.4, -4, 1.1]], 0.5, c.steel); tank(10.6, -3.4, 3.3, 2.4, GLOW, false);
    s.tube([[10.6, 0, 1], [10.6, 3, 1], [10.6, 5.6, 0.9]], 0.6, c.blue); s.flat([[10, 5.6, 0.9], [11.2, 5.6, 0.9], [11.8, 8, 0.05], [9.6, 8, 0.05]], '#dcebff', 0.95);
    shade(s, -3.6, 1, 5, 3); s.box(-3.6, 1, 5, 3, 0, 2.6, c.blue); s.box(-3.8, 0.8, 5.4, 3.4, 2.6, 3, c.pale); for (const i of range(3)) s.panel(onY(-3 + i * 1.5, 4.01, 1, 0.9, 1), '#cfe0fb'); tree(s, 4.6, 2.6, 3.2); tree(s, -9.6, 3, 3.4);
    return s.render({ margin: 74 });
  },

  // Field sampling: a probe in the stream, the bottles and the meter. The sample is red.
  'environmental-engineering-technology': () => {
    const s = new Scene(); s.floor(-15, -11, 30, 23);
    s.flat(lift([[-15, -9.6], [-6, -8.4], [2, -9.4], [9, -7], [15, -7.6], [15, -1.4], [8, -0.6], [1, -2.6], [-7, -1.6], [-15, -2.8]], 0.02), c.blue, 0.85); for (const e of [[[-15, -9.6], [-6, -8.4], [2, -9.4], [9, -7], [15, -7.6]], [[15, -1.4], [8, -0.6], [1, -2.6], [-7, -1.6], [-15, -2.8]]]) s.line(lift(e, 0.03), { width: 3 }); waves(s, 0.04, [[-12, -6], [-2, -7.6], [3, -4.4], [9, -4.4], [-8.4, -3.6]]);
    for (const [x, y, h] of [[-13, -10.2, 0], [10.6, -9.6, 4.4], [13, -9.4, 3.4]]) h && pine(s, x, y, h);
    // Station with solar panel and probe
    { const x = -5.4, y = -5.2; for (const r of [1, 1.7, 2.4]) s.line(lift(circle(x + 3, y, r), 0.05), { close: true, opacity: 0.6 }); cyl(s, x, y, 0.3, 0, 9, c.steel); s.solid([[x - 2, 8.6], [x + 1.6, 10.6], [x + 1.4, 10.9], [x - 2.2, 8.9]], y - 1.6, y + 1.6, c.blue, Y); s.box(x - 0.9, y + 0.3, 1.8, 1, 4.6, 7, c.pale); s.panel(onY(x - 0.6, y + 1.31, 5.6, 1.2, 0.9), DARK); s.tube(curve([x + 0.3, y + 0.8, 4.6], [x + 0.6, y + 0.8, 2.6], [x + 3, y, 5], [x + 3, y, 1.6]), 0.1, c.navy); cyl(s, x + 3, y, 0.34, 0, 1.8, c.pale); }
    // Rack of sample bottles
    const bottle = (x, y, z, k, liquid) => { cyl(s, x, y, 0.95, z, z + 2.4, liquid); s.solid(circle(x, y, 0.95, 48), z + 2.4, z + 3, '#e3edfc', { opacity: 0.9 }); s.cone(x, y, 0.95, z + 3, 0.45, z + 3.7, '#e3edfc'); cyl(s, x, y, 0.55, z + 3.7, z + 4.5, k); s.panel(range(9).map((i) => { const t = 0.2 + i * 0.17; return [x + 0.96 * Math.cos(t), y + 0.96 * Math.sin(t), z + 0.8]; }).concat(range(9).map((i) => { const t = 0.2 + (8 - i) * 0.17; return [x + 0.96 * Math.cos(t), y + 0.96 * Math.sin(t), z + 1.9]; })), '#ffffff', 0.6); };
    slab(s, -9.6, 2.4, 12, 4.4, 0.7, c.deep); for (const i of range(5)) bottle(-8 + i * 2.2, 4.4, 0.7, i === 3 ? c.red : c.blue, i === 3 ? c.red : [c.blue, c.steel, c.blue, 0, c.steel][i]); s.box(-9.6, 6, 12, 0.35, 0.7, 2, c.steel);
    // Handheld meter with its reading
    s.shadow(lift(rounded(5.6, 1.4, 5, 8.6, 0.7), 0), 0.6); s.solid(rounded(5, 0.8, 5, 8.6, 0.7), 0, 1.1, c.blue); s.panel(lift(rect(5.7, 1.6, 3.6, 3), 1.11), DARK); s.line(lift([[6, 4], [6.7, 3.6], [7.3, 3.8], [7.9, 2.4], [8.4, 3.1], [9, 2.8]], 1.12), { color: GLOW, width: 4 }); s.flat(lift(circle(7.9, 2.4, 0.24, 20), 1.13), c.red); for (const i of range(9)) s.box(5.9 + (i % 3) * 1.15, 5.3 + Math.floor(i / 3) * 1.15, 0.8, 0.75, 1.1, 1.35, c.pale, { lines: 0.6 });
    s.tube(curve([7.5, 0.8, 0.7], [7.5, -1, 0.7], [11.6, 1.6, 0.6], [12.4, -2.4, 1.8]), 0.14, c.navy); cyl(s, 12.4, -2.6, 0.34, 0, 2, c.pale);
    return s.render({ margin: 74 });
  },

  // Forest, the road through it and the logs that leave. The tree being measured is red.
  'forest-engineering': () => {
    const s = new Scene(); s.floor(-16, -13, 32, 26);
    s.flat(lift([[-16, 1.4], [-6, 2], [2, 0.4], [9, -4], [12, -13], [15.6, -13], [13, -2], [6, 4.4], [-4, 6], [-16, 5.6]], 0.02), '#2f66b4'); s.line(lift([[-16, 3.5], [-5, 4], [4, 2.4], [11, -3], [13.8, -13]], 0.03), { dash: '14 12', width: 2.6 });
    const spots = [[-14, -11, 7], [-10, -11.6, 8.4], [-6, -11, 7.4], [-1.6, -11.6, 8.8], [3, -11, 7.6], [7.6, -11.2, 6.8], [-12.6, -7, 8], [-8, -7.4, 7], [-3.6, -7, 8.2], [1.2, -7, 7.2], [5.6, -7, 6.4], [-14, -2.8, 7], [-9.6, -3, 6.2], [-0.6, -3, 5.6]];
    for (const [i, p] of byDepth(spots).entries()) pine(s, ...p, 0, i % 3 ? c.blue : c.steel); pine(s, -4.8, -2.6, 9.4, 0, c.red);
    { const x = -2.7, y = -1.6; for (const z of [0.1, 9.4]) s.line([[x - 0.5, y, z], [x + 0.5, y, z]], { width: 3 }); s.line([[x, y, 0.1], [x, y, 9.4]], { width: 3, dash: '9 6' }); }
    // Truck with logs
    s.shadow(lift(rect(-8, 2.4, 14, 3.6), 0), 0.6); for (const x of [-6.6, -4.6, 0.6, 4.6]) wheel(s, x, 0.8, 0.8, 4.4, 4.9); s.box(-8, 2, 10.4, 2.6, 1, 1.5, c.deep); for (const x of [-7.4, -2.8, 1.8]) s.box(x, 1.9, 0.25, 0.25, 1.5, 4.4, c.steel);
    for (const [r, n] of [[0, 3], [1, 2], [2, 1]]) for (const i of range(n)) { const y = 2.55 + r * 0.42 + i * 0.84, z = 1.95 + r * 0.74; barX(s, -7.8, 2, y, z, 0.42, c.steel); s.solid(circle(y, z, 0.26, 32), 2.01, 2.03, c.pale, X); }
    for (const x of [-7.4, -2.8, 1.8]) s.box(x, 4.5, 0.25, 0.25, 1.5, 4.4, c.steel); s.box(2.8, 1.9, 3.2, 2.8, 1, 4.6, c.blue); s.panel(onX(6.01, 2.2, 2.9, 2.2, 1.3), DARK); s.panel(onY(3.6, 4.71, 2.9, 1.8, 1.3), DARK);
    // Stacked logs and new seedlings
    s.shadow(lift(rect(5.6, 8, 7.6, 4), 0), 0.5); for (const [r, n] of [[0, 4], [1, 3], [2, 2]]) for (const i of range(n)) { const y = 7.6 + r * 0.5 + i, z = 0.5 + r * 0.87; barX(s, 5, 12.4, y, z, 0.5, r % 2 ? c.steel : c.blue); for (const q of [0.33, 0.16]) s.line(circle(y, z, q, 32).map(([a, b]) => [12.42, a, b]), { close: true, opacity: 0.8, width: 1.4 }); }
    for (const i of range(12)) pine(s, -14 + (i % 6) * 2.8, 8.4 + Math.floor(i / 6) * 2.6, 1.9);
    return s.render({ margin: 74 });
  },

  // Ground cut along a fault, with a core being drilled. The core is red.
  'geological-engineering': () => {
    const s = new Scene(); const w = 9; s.loose(() => s.box(-15, -10, 30, 20, -11.6, -11, c.navy)); s.shadow(lift(rect(-9, -5, 20, 12), -11), 0.6);
    const L = [[2, '#5d7fb4'], [2.4, c.steel], [1.4, c.deep], [2.6, c.blue], [2.6, c.navy]], block = (x, up) => { let z = up; const all = L.map(([h, k]) => { z -= h; return [z, z + h, k]; }); all[4][0] = -11; for (const [a, b, k] of all.reverse()) { const lean = (v) => (v + 11) * 0.22; s.solid(x < 0 ? [[-w - 1, a], [lean(a) - 1.4, a], [lean(b) - 1.4, b], [-w - 1, b]] : [[lean(a) - 1.4, a], [w + 1, a], [w + 1, b], [lean(b) - 1.4, b]], -6, 6, k, Y); } };
    block(-1, 0); block(1, -2.4);
    // Marks inside the layers and the movement of the fault
    for (const [i, [a, b]] of scatter(34).entries()) { const x = -9.4 + a * 8.4, z = -2.3 - b * 1.8; if (i % 2) s.flat(circle(x, z, 0.17, 12).map(([u, v]) => [u, 6.01, v]), '#ffffff', 0.7); else s.flat(circle(2.6 + a * 7, z - 2.4, 0.17, 12).map(([u, v]) => [u, 6.01, v]), '#ffffff', 0.7); }
    for (const i of range(6)) { s.line([[-9.6 + i * 1.5, 6.01, -7.2], [-9 + i * 1.5, 6.01, -6.6]], { opacity: 0.5 }); s.line([[2.6 + i * 1.3, 6.01, -9.6], [3.2 + i * 1.3, 6.01, -9]], { opacity: 0.5 }); }
    s.arrow([0.2, 6.02, -2.4], [0.8, 6.02, 0.2], { color: '#ffffff', width: 5 }); s.arrow([3, 6.02, -4], [2.4, 6.02, -6.4], { color: '#ffffff', width: 5 });
    // Drill rig, with the hole seen in the front face
    const x = -6.4, y = 3.4; s.line([[x, 6.02, 0], [x, 6.02, -8.6]], { color: '#0a2247', width: 15, opacity: 1 }); s.line([[x, 6.03, -0.2], [x, 6.03, -8.2]], { color: c.red, width: 8, opacity: 1 });
    s.shadow(lift(rect(x - 2, y - 2.4, 5, 5), 0.02), 0.5); for (const [a, b] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) s.tube([[x + a, y + b, 0], [x, y, 9]], 0.16, c.pale); for (const [h, q] of [[2.6, 1.42], [5.4, 0.8]]) s.line([[x - q, y - q, h], [x + q, y - q, h], [x + q, y + q, h], [x - q, y + q, h]], { close: true, width: 4 }); s.tube([[x, y, 0], [x, y, 8.4]], 0.18, c.red); s.box(x - 0.6, y - 0.6, 1.2, 1.2, 4, 5.6, c.blue); cyl(s, x, y, 0.5, 8.8, 9.4, c.steel);
    // Cores in their tray
    s.shadow(lift(rect(-7, -4.6, 6.4, 3.6), 0.02), 0.4); s.box(-7.4, -5, 6.4, 3.4, 0, 0.5, c.pale); for (const i of range(3)) for (const j of range(3)) barX(s, -7.1 + j * 2, -5.3 + j * 2, -4.4 + i * 1.05, 0.8, 0.42, [c.steel, c.blue, c.red, c.deep][(i + j) % 4]);
    for (const p of [[5, -3, 4], [8, -1, 3.4], [7.4, 2.4, 4.4]]) pine(s, ...p, -2.4);
    return s.render({ margin: 74 });
  },

  // Open pit with its steps and trucks. The ore is red.
  'mining-engineering': () => {
    const s = new Scene(); const N = 6; s.loose(() => s.box(-19, -15, 38, 30, -8.6, -8, c.navy)); s.shadow(lift(rect(-15, -12, 32, 26), -8), 0.6);
    const ov = (k) => range(72).map((i) => { const t = (i / 72) * 2 * Math.PI; return [k * 13 * Math.cos(t), k * 10 * Math.sin(t)]; });
    // From the bottom up: each step is a slab with a hole
    const step = 1.25, tint = ['#2b62b4', '#3a76cc', c.blue, '#6ea2f2', '#8fb8f5', c.steel]; s.box(-16, -13, 32, 26, -8, -N * step, c.deep); s.flat(lift(ov(0.34), -N * step + 0.01), '#1a4a92');
    for (const [a, b] of [[-1.6, -1], [0.6, -1.6], [2, 0.4]]) { s.cone(a, b, 1.5, -N * step, 0.2, -N * step + 1.6, c.red); }
    for (const i of range(N)) { const z = -N * step + i * step; s.solid(rect(-16, -13, 32, 26), z, z + step, tint[i], { holes: [ov(0.36 + i * 0.115)], lines: 0.7 }); }
    // Trucks on the steps, going round
    const truck = (x, y, z, k, load) => { s.shadow(lift(rect(x + 0.2, y + 0.2, 3.4, 2), z), 0.5); for (const a of [0.7, 2.8]) wheel(s, x + a, z + 0.55, 0.55, y + 1.5, y + 1.9); s.box(x, y, 3.4, 1.7, z + 0.55, z + 1, c.deep); s.box(x + 2.5, y + 0.1, 0.9, 1.4, z + 1, z + 2, c.pale); s.solid([[x - 0.3, z + 1.1], [x + 2.3, z + 1], [x + 2.6, z + 2.3], [x - 0.6, z + 2.1]], y - 0.1, y + 1.8, k, Y); if (load) s.ball([x + 1, y + 0.85, z + 2.2], 0.75, c.red); };
    truck(-13.6, 9.6, 0.01, c.blue, true); truck(9.4, -11.6, 0.01, c.blue, false);
    // Shovel at the rim and the crusher with its belt
    { const x = 9.6, y = 8.2; shade(s, x, y, 4, 3); s.box(x, y, 3.4, 3, 0, 3.4, c.pale); s.box(x + 0.5, y + 0.4, 2.4, 2.2, 3.4, 4.8, c.blue); s.solid([[x - 6.4, 0.6], [x + 0.6, 4.4], [x + 0.6, 5], [x - 6.4, 1.2]], y + 1, y + 2, c.steel, Y); for (const a of [-5, -2.4]) s.box(x + a, y + 1.3, 0.3, 0.3, 0, 0.6 + (a + 6.4) * 0.54, c.steel); s.shadow(lift(circle(x - 7.4, y + 1.8, 1.6), 0), 0.4); s.cone(x - 7.6, y + 1.5, 1.7, 0, 0.15, 1.7, c.red); }
    return s.render({ margin: 74 });
  },

  // Wave energy buoy and an offshore platform standing on the seabed. The buoy is red.
  'ocean-engineering': () => {
    const s = new Scene(); const W = 0, B = -10, x0 = -14, y0 = -10, w = 28, d = 20;
    s.loose(() => s.box(x0 - 2, y0 - 2, w + 4, d + 4, B - 1.6, B - 0.9, c.navy)); s.box(x0, y0, w, d, B - 0.9, B, c.steel); s.flat(lift(rect(x0, y0, w, d), B + 0.01), '#6d92cc');
    for (const [a, b] of byDepth(scatter(18).map(([a, b]) => [x0 + 1 + a * (w - 2), y0 + 1 + b * (d - 2)]))) s.ball([a, b, B + 0.15], 0.3, c.steel, 0.4);
    // Legs under water
    const px = -6, py = -3, legs = [[-3.4, -3.4], [3.4, -3.4], [-3.4, 3.4], [3.4, 3.4]], leg = (z0, z1) => { for (const [a, b] of legs) cyl(s, px + a, py + b, 0.5, z0, z1, c.pale); }; leg(B, W);
    for (const z of [-9.6, -6.4, -3.2]) for (const [i, j] of [[1, 3], [2, 3]]) { const p = legs[i], q = legs[j]; s.tube([[px + p[0], py + p[1], z], [px + q[0], py + q[1], z + 3.2]], 0.16, c.pale); s.tube([[px + q[0], py + q[1], z], [px + p[0], py + p[1], z + 3.2]], 0.16, c.pale); }
    // Mooring and a small robot submarine
    const bx = 7.4, by = 3; s.box(bx - 1, by - 1, 2, 2, B, B + 1, c.deep); s.line(range(25).map((i) => { const t = i / 24; return [bx + Math.sin(t * Math.PI) * 0.6, by, B + 1 + t * 9]; }), { width: 5, dash: '6 5' }); barX(s, -1, 3, 6.4, -6, 0.95, c.blue); s.ball([3, 6.4, -6], 0.93, c.pale); s.box(-1.8, 5.6, 0.9, 1.6, -6.2, -5.8, c.steel); s.flat([[4.2, 6.4, -6], [8.4, 5.4, -8], [8.4, 8, -8]], '#ffffff', 0.22);
    // Water with waves
    const h = (x, y) => 0.38 * Math.sin(x * 0.9 + y * 0.25), top = (y, a = x0, b = x0 + w) => range(57).map((i) => { const x = a + ((b - a) * i) / 56; return [x, y, h(x, y)]; });
    s.flat([...top(y0), ...range(20).map((i) => [x0 + w, y0 + i + 1, h(x0 + w, y0 + i + 1)]), ...top(y0 + d).reverse()], c.blue, 0.42); s.flat([...top(y0 + d), [x0 + w, y0 + d, B], [x0, y0 + d, B]], c.blue, 0.26); s.flat([...range(21).map((i) => [x0 + w, y0 + i, h(x0 + w, y0 + i)]), [x0 + w, y0 + d, B], [x0 + w, y0, B]], c.deep, 0.32); for (const i of range(9)) s.line(top(y0 + 1.2 + i * 2.3), { opacity: 0.32, width: 2 }); s.line(top(y0 + d), { width: 3 }); s.line([[x0 + w, y0 + d, B], [x0 + w, y0 + d, 0]]); s.line(range(21).map((i) => [x0 + w, y0 + i, h(x0 + w, y0 + i)]), { width: 3 });
    // Platform above water
    leg(W, 4); s.box(px - 5, py - 5, 10, 10, 4, 5, c.blue); s.box(px - 4.4, py - 4.4, 4, 5, 5, 8, c.pale); for (const i of range(3)) s.panel(onX(px - 0.39, py - 3.9 + i * 1.5, 6, 1, 1), DARK); s.box(px + 0.8, py - 4, 3, 3, 5, 6.6, c.steel); for (const [a, b] of [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]]) s.tube([[px + 2.4 + a, py + 2 + b, 5], [px + 2.4 + a * 0.3, py + 2 + b * 0.3, 12]], 0.13, c.pale); for (const z of [6.6, 8.4, 10.2]) { const q = 0.9 - (z - 5) * 0.09; s.line(lift(rect(px + 2.4 - q, py + 2 - q, 2 * q, 2 * q), z), { close: true, width: 3 }); } cyl(s, px - 2.6, py + 3, 1.7, 5, 5.3, c.steel); s.line([[px - 3.2, py + 3, 5.32], [px - 2, py + 3, 5.32]], { color: c.navy, width: 4 }); for (const e of [-3.2, -2]) s.line([[px + e, py + 2.3, 5.32], [px + e, py + 3.7, 5.32]], { color: c.navy, width: 4 });
    // Buoy
    s.line(lift(circle(bx, by, 3), 0.2), { close: true, opacity: 0.7 }); cyl(s, bx, by, 2.1, -0.5, 1, c.red); s.cone(bx, by, 1.9, 1, 0.8, 2.2, c.red); cyl(s, bx, by, 0.3, 2.2, 4.6, c.pale); s.ball([bx, by, 4.9], 0.42, c.pale); s.arrow([bx + 3.2, by, 1], [bx + 3.2, by, 3.4], { color: '#ffffff', width: 4 }); s.arrow([bx + 3.2, by, 2.4], [bx + 3.2, by, 0.2], { color: '#ffffff', width: 4 });
    return s.render({ margin: 74 });
  },

  // Pumpjack and the well down to the reservoir. The oil is red.
  'petroleum-engineering': () => {
    const s = new Scene(), x = 6.2, y = 0; s.loose(() => s.box(-17, -9, 34, 18, -12.6, -12, c.navy)); ground(s, -13, -6, 26, 12, [[1.4, c.blue], [2.6, c.steel], [2.2, c.deep], [3, c.blue], [2.8, c.navy]]);
    // Reservoir and well on the front faces
    const f = 6.01, dome = (a, h, z) => range(31).map((i) => { const u = -1 + i / 15; return [x + u * a - (1 - Math.abs(u)) * 0, f, z + h * Math.cos((u * Math.PI) / 2)]; }); s.panel([...dome(7.6, 2.7, -9.6).filter((p) => p[0] < 13), [13, f, -9.6]], c.red, 0.9); for (const [i, [a, b]] of scatter(40).entries()) { const px = x - 6 + a * 12, top = 2.4 * Math.cos((((px - x) / 7.6) * Math.PI) / 2); if (px < 12.6) s.flat(circle(px, -9.4 + b * top * 0.85, 0.15, 12).map(([u, v]) => [u, f + 0.01, v]), i % 2 ? '#ffb3ba' : '#8e1526'); }
    s.line([[x, f + 0.02, 0], [x, f + 0.02, -8.6]], { color: '#0a2247', width: 18, opacity: 1 }); s.line([[x, f + 0.02, 0], [x, f + 0.02, -8.4]], { color: c.pale, width: 9, opacity: 1 }); s.line([[x, f + 0.03, -0.1], [x, f + 0.03, -8.4]], { color: c.red, width: 4, opacity: 1 }); for (const [k, z] of [[1, -7.6], [-1, -7.6], [1, -8.2], [-1, -8.2]]) s.line([[x + k * 0.4, f + 0.02, z], [x + k * 1.1, f + 0.02, z - 0.2]], { color: '#fff', width: 3 });
    for (const [i, z] of [-2, -3, -5, -8].entries()) for (const k of range(9)) s.line([[-12.4 + k * 1.7 + (i % 2) * 0.7, f, z], [-11.6 + k * 1.7 + (i % 2) * 0.7, f, z]], { opacity: 0.35 });
    // Pumpjack along x: horse head over the well
    const wy = 3.4; s.shadow(lift(rect(-8.6, wy - 1.6, 16, 4.4), 0.01), 0.5); s.box(-8.4, wy - 1.4, 13, 2.8, 0, 0.6, c.steel); const top = 8.2;
    for (const b of [-1.1, 1.1]) { s.tube([[-1.8, wy + b, 0.6], [0.6, wy + b * 0.3, top]], 0.22, c.pale); s.tube([[3, wy + b, 0.6], [0.6, wy + b * 0.3, top]], 0.22, c.pale); if (b < 0) for (const z of [2.6, 5]) { const q = 1 - (z - 0.6) / (top - 0.6); s.tube([[0.6 - 2.4 * q, wy, z], [0.6 + 2.4 * q, wy, z]], 0.14, c.pale); } }
    s.box(-8, wy - 1, 2.4, 2, 0.6, 2.4, c.blue); barY(s, wy - 0.9, wy + 0.9, -4.6, 2.6, 1.2, c.steel); s.solid(link([-4.6, 2.6, 0.5], [-6.6, 4.6, 1.1]), wy + 0.9, wy + 1.4, c.blue, Y); s.tube([[-5.8, wy + 1.5, 3.8], [-5, wy + 0.6, 7.6]], 0.17, c.pale);
    const P = (u, v) => [0.6 + u * 0.988 - v * 0.155, top + u * 0.155 + v * 0.988]; s.solid([P(-6.4, 0), P(4.4, 0), P(4.4, 0.9), P(-6.4, 0.9)], wy - 0.45, wy + 0.45, c.blue, Y); s.solid([P(4.2, -1.6), P(5.2, -2.1), P(5.75, -0.6), P(5.8, 0.7), P(5.2, 1.9), P(4.4, 2.2)], wy - 0.55, wy + 0.55, c.blue, Y); barY(s, wy + 0.45, wy + 0.7, 0.6, top + 0.4, 0.45, c.steel);
    s.line([[x, wy, top + 0.6], [x, wy, 2]], { width: 4 }); cyl(s, x, wy, 0.75, 0, 0.6, c.steel); cyl(s, x, wy, 0.4, 0.6, 2, c.pale); s.tube([[x, wy, 1.3], [x + 3.4, wy, 1.3], [x + 3.4, wy - 3, 1.3]], 0.2, c.steel);
    for (const [a, b] of [[9.8, -3], [-10.4, -3]]) { s.shadow(lift(circle(a + 0.6, b + 0.6, 1.9), 0.01), 0.4); cyl(s, a, b, 1.8, 0, 3.4, c.pale); s.cone(a, b, 1.8, 3.4, 0.2, 4, c.steel); }
    return s.render({ margin: 74 });
  },

  // Total station on its tripod, sighting a pole. The line of sight is red.
  'surveying-engineering': () => {
    const s = new Scene(); s.floor(-16, -12, 32, 24);
    // Contour lines of the land
    for (const i of range(7)) s.line(lift(range(60).map((k) => { const t = (k / 60) * 2 * Math.PI, r = 2 + i * 1.25; return [5 + r * Math.cos(t) * (1.25 + 0.12 * Math.sin(2 * t)), -4 + r * Math.sin(t) * (0.85 + 0.12 * Math.cos(3 * t))]; }), 0.02), { close: true, color: GLOW, opacity: 0.65, width: 2 });
    for (const [i, k] of [0, 1, 2, 3].entries()) { const h = 0.55, q = (r) => range(60).map((j) => { const t = (j / 60) * 2 * Math.PI; return [5 + r * Math.cos(t) * (1.25 + 0.12 * Math.sin(2 * t)), -4 + r * Math.sin(t) * (0.85 + 0.12 * Math.cos(3 * t))]; }); s.solid(q(5.75 - k * 1.25), i * h, (i + 1) * h, [c.deep, '#2f6bc4', c.blue, c.steel][i], { lines: 0.7 }); }
    const x = -7, y = 4.4, H = 7, eye = [x, y, H + 3.1], T = [6, -3.6, 9.4];
    for (const [a, b] of [[12.6, 8.6], [-13, -8], [13, -10]]) { s.box(a - 0.25, b - 0.25, 0.5, 0.5, 0, 1.6, c.pale); s.box(a - 0.25, b - 0.25, 0.5, 0.5, 1.6, 2, c.blue); }
    // Pole with its prism on the hill
    for (const i of range(9)) cyl(s, T[0], T[1], 0.17, 2.2 + i * 0.8, 3 + i * 0.8, i % 2 ? c.blue : c.pale); s.line([[T[0] - 0.4, T[1] + 0.4, T[2]], [eye[0] + 1, eye[1] - 0.6, eye[2]]], { color: '#ff5566', width: 6, opacity: 1 }); cyl(s, T[0], T[1], 0.75, T[2] - 0.6, T[2] + 0.6, c.steel); s.flat(range(24).map((i) => { const t = (i / 24) * 2 * Math.PI; return [T[0] - 0.1 + 0.42 * Math.cos(t), T[1] + 0.8, T[2] + 0.42 * Math.sin(t)]; }), '#ffffff'); s.ball([T[0], T[1], T[2] + 0.9], 0.24, c.red);
    // Tripod
    s.shadow(lift(circle(x + 0.6, y + 0.6, 3.6), 0), 0.35); for (const a of [-2.36, -0.4, 1.9]) { const q = (r, z) => [x + r * Math.cos(a), y + r * Math.sin(a), z]; s.tube([q(3.7, 0), q(2, H * 0.5)], 0.2, c.steel); s.tube([q(2.1, H * 0.46), q(0.7, H)], 0.34, c.blue); }
    cyl(s, x, y, 1.5, H, H + 0.4, c.pale); cyl(s, x, y, 1, H + 0.4, H + 0.9, c.steel); cyl(s, x, y, 1.3, H + 0.9, H + 1.3, c.blue);
    // Instrument: yoke, telescope and screen
    s.box(x - 1.5, y - 1, 3, 2, H + 1.3, H + 2.1, c.pale); s.box(x - 1.5, y - 0.8, 0.6, 1.6, H + 2.1, H + 4.4, c.pale); barX(s, x - 0.9, x + 0.9, y, H + 3.2, 0.5, c.steel); barY(s, y - 1.7, y + 1.5, x, H + 3.2, 0.72, c.blue); barY(s, y + 1.5, y + 1.9, x, H + 3.2, 0.42, c.navy); s.box(x + 0.9, y - 0.8, 0.6, 1.6, H + 2.1, H + 4.4, c.pale); s.box(x - 1.5, y - 0.5, 3, 1, H + 4.4, H + 4.8, c.blue); s.panel(onY(x - 1.1, y + 1.01, H + 1.45, 1.4, 0.5), DARK); for (const i of range(3)) s.flat(circle(x + 0.6 + i * 0.3, H + 1.7, 0.1, 12).map(([a, b]) => [a, y + 1.02, b]), c.deep);
    // Field book with the plan
    s.shadow(lift(rect(1.6, 6, 7, 4.8), 0), 0.5); s.box(1, 5.4, 7, 4.8, 0, 0.4, '#f4f8ff'); s.line(lift([[2, 9.2], [3.4, 6.6], [6, 6.2], [7, 8], [5, 9.4]], 0.42), { color: c.deep, width: 4, close: true, opacity: 1 }); for (const p of [[2, 9.2], [3.4, 6.6], [6, 6.2], [7, 8], [5, 9.4]]) s.flat(lift(circle(...p, 0.24, 20), 0.43), c.blue);
    return s.render({ margin: 74 });
  },
};
