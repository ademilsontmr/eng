// Engineering degrees: machines and production.
import { Scene, around, circle, curve, gear, lift, link, onX, onY, palette as c, range, rect } from '../iso.mjs';
import { rounded, slab } from '../parts.mjs';
import { DARK, GLOW, X, Y, barX, barY, cyl, shade, wheel } from './kit.mjs';

const person = (s, x, y, k = c.blue, z = 0) => { s.shadow(lift(circle(x + 0.3, y + 0.3, 0.8, 32), z), 0.4); s.cone(x, y, 0.72, z, 0.42, z + 2.3, k); s.ball([x, y, z + 2.85], 0.5, c.pale); };
/** Belt between two rollers, along x. */
function belt(s, x, y, w, d, h, k = c.blue) {
  shade(s, x, y, w, d); for (const a of [x + 0.8, x + w - 1.2]) for (const b of [y + 0.1, y + d - 0.5]) s.box(a, b, 0.4, 0.4, 0, h - 0.7, c.steel);
  s.solid([...range(13).map((i) => { const t = Math.PI / 2 + (i * Math.PI) / 12; return [x + 0.45 + 0.45 * Math.cos(t), h - 0.45 + 0.45 * Math.sin(t)]; }), ...range(13).map((i) => { const t = -Math.PI / 2 + (i * Math.PI) / 12; return [x + w - 0.45 + 0.45 * Math.cos(t), h - 0.45 + 0.45 * Math.sin(t)]; })], y, y + d, k, Y);
  for (const a of [x + 0.45, x + w - 0.45]) barY(s, y + d, y + d + 0.12, a, h - 0.45, 0.28, c.pale);
}

export default {
  // Crankshaft and pistons of an engine. One piston is red.
  'mechanical-engineering': () => {
    const s = new Scene(); s.floor(-14, -9, 28, 18); const Z = 4.2, r = 1.7;
    for (const x of [-9.8, 8.6]) { shade(s, x, -2, 1.2, 4); s.solid([[-2, 0], [2, 0], [1.3, Z + 1.3], [-1.3, Z + 1.3]], x, x + 1.2, c.deep, X); }
    s.shadow(lift(rect(-8, -0.6, 16, 3), 0), 0.5);
    barX(s, -12, -10.4, 0, Z, 3, c.blue, { holes: around(0, Z, 1.9, 6, 0.45) }); barX(s, -10.4, -7.8, 0, Z, 0.7, c.steel);
    for (const i of range(4)) {
      const x = -6.6 + i * 4.1, up = i === 0 || i === 3 ? 1 : -1, pz = Z + up * r, web = (x0) => s.solid(link([0, pz, 0.95], [0, Z - up * 1.1, 1.35]), x0, x0 + 0.6, c.blue, X);
      barX(s, x - 2, x - 1.1, 0, Z, 0.7, c.steel); web(x - 1.1); barX(s, x - 0.5, x + 0.5, 0, pz, 0.65, c.steel);
      const top = pz + 5.2, k = i === 2 ? c.red : c.pale;
      s.solid(link([0, pz, 1], [0, top, 0.6]), x - 0.32, x + 0.32, c.steel, X);
      cyl(s, x, 0, 1.65, top - 0.9, top + 1.9, k); for (const e of [0.7, 1.05, 1.4]) s.line(range(25).map((j) => { const t = -Math.PI / 4 + (j / 24) * Math.PI; return [x + 1.66 * Math.cos(t), 1.66 * Math.sin(t), top + e]; }), { color: c.navy, width: 3 });
      web(x + 0.5);
    }
    barX(s, 7.8, 11, 0, Z, 0.7, c.steel); s.solid(gear(0, Z, 20, 0.22), 11, 11.9, c.pale, X); barX(s, 11.9, 12.5, 0, Z, 0.6, c.steel);
    return s.render({ margin: 74 });
  },

  // Work cell with its stations and the flow between them. The slowest station is red.
  'industrial-engineering': () => {
    const s = new Scene(); s.floor(-15, -12, 30, 24);
    const flow = { color: GLOW, width: 5, opacity: 0.9 };
    const station = (x, y, k, n) => { shade(s, x, y, 4.6, 2.6); s.box(x, y, 4.6, 2.6, 0, 2.4, k); s.box(x - 0.2, y - 0.2, 5, 3, 2.4, 2.75, c.pale); s.box(x + 0.3, y, 1.5, 0.5, 2.75, 5, c.steel); s.panel(onY(x + 0.45, y + 0.51, 3.4, 1.2, 1.3), DARK); for (const i of range(n)) s.box(x + 2.4 + (i % 2) * 1.1, y + 0.2 + Math.floor(i / 2) * 1.1, 0.8, 0.8, 2.75, 3.55, c.steel); };
    s.line(lift([[-13, -5.4], [11.2, -5.4], [11.2, 5.4], [-12, 5.4]], 0.02), flow); s.arrow([-9, 5.4, 0.02], [-12, 5.4, 0.02], { color: GLOW });
    for (const [x, k] of [[-10.5, c.blue], [-2.8, c.blue], [4.6, c.blue]]) { station(x, -10, k, 2); person(s, x + 2.2, -6); }
    station(4.6, 0.6, c.red, 4); for (const i of range(5)) { const x = 12, y = -3.6 + i * 1.5; s.box(x - 1.5, y, 1.2, 1.2, 0, 1.2, c.pale); }
    station(-2.8, 0.6, c.blue, 1); station(-10.5, 0.6, c.blue, 1);
    person(s, 6, 4.8, c.red); person(s, 8.4, 4.8, c.red); person(s, -0.6, 4.8); person(s, -8.3, 4.8);
    // Bars with the time of each station
    slab(s, -9, 8, 17, 3, 0.4, c.deep); for (const [i, h] of [1.6, 2, 1.4, 4, 1.7, 1.2].entries()) s.box(-8.2 + i * 2.6, 8.7, 1.5, 1.5, 0.4, 0.4 + h, i === 3 ? c.red : c.pale);
    return s.render({ margin: 74 });
  },

  // Rocket on its pad beside the service tower. The engines are red.
  'aerospace-engineering': () => {
    const s = new Scene(); s.floor(-12, -11, 25, 22); const x = 1, y = 0, z = 3;
    s.shadow(lift(circle(x + 1.4, y + 1.4, 4.6), 0), 0.6); s.box(-4, -5, 10, 10, 0, 1.2, c.deep); s.line(lift(circle(x, y, 3.9), 1.21), { dash: '9 7', close: true });
    // Tower
    const tx = -7.4, ty = -3.4, T = 21; s.box(tx - 0.5, ty - 0.5, 4, 4, 0, 1.2, c.deep);
    const col = (a, b) => s.box(tx + a, ty + b, 0.4, 0.4, 1.2, T, c.steel); col(0, 0); col(2.6, 0); col(0, 2.6);
    for (const k of range(7)) { const h = 1.2 + k * 2.83; s.line([[tx + 3, ty + 0.2, h], [tx + 3, ty + 2.8, h + 2.8]], { width: 3 }); s.line([[tx + 0.2, ty + 3, h], [tx + 2.8, ty + 3, h + 2.8]], { width: 3 }); s.box(tx, ty, 3, 3, h + 2.6, h + 2.85, c.blue); } col(2.6, 2.6);
    s.box(tx - 0.1, ty - 0.1, 3.2, 3.2, T, T + 0.4, c.pale);
    for (const h of [9.4, 16]) s.box(tx + 3, ty + 1.8, 4.4, 0.8, h, h + 0.7, c.blue);
    // Rocket: engines, two stages, fairing and boosters
    const nozzle = (a, b) => { s.cone(a, b, 0.75, z - 1.5, 0.32, z, c.red); };
    for (const [a, b] of [[-0.8, -0.8], [0.9, -0.7], [-0.7, 0.9]]) nozzle(x + a, y + b);
    const booster = (a, b) => { s.cone(a, b, 0.65, z - 1.2, 0.35, z, c.red); cyl(s, a, b, 0.85, z, z + 8, c.steel); s.cone(a, b, 0.85, z + 8, 0.06, z + 10.2, c.blue); };
    booster(x + 1.9, y - 1.9);
    cyl(s, x, y, 1.75, z, z + 9.4, c.pale); cyl(s, x, y, 1.75, z + 9.4, z + 10.1, c.navy); cyl(s, x, y, 1.75, z + 10.1, z + 14.6, c.pale);
    s.cone(x, y, 1.75, z + 14.6, 2.05, z + 15.2, c.blue); cyl(s, x, y, 2.05, z + 15.2, z + 17.4, c.blue); s.cone(x, y, 2.05, z + 17.4, 1.35, z + 19.4, c.blue); s.cone(x, y, 1.35, z + 19.4, 0.06, z + 21, c.blue);
    for (const h of [3.2, 6.4, 12.4]) s.line(range(25).map((j) => { const t = -Math.PI / 4 + (j / 24) * Math.PI; return [x + 1.76 * Math.cos(t), y + 1.76 * Math.sin(t), z + h]; }), { color: c.deep, width: 2.4 });
    nozzle(x + 1, y + 1); booster(x - 1.9, y + 1.9);
    // Fuel tank
    s.shadow(lift(circle(9.4, -3.6, 2), 0), 0.5); for (const [a, b] of [[7.6, -4], [10, -4], [8.8, -2.8]]) s.box(a, b, 0.4, 0.4, 0, 2, c.steel); s.ball([9, -3.8, 3], 1.7, c.pale);
    s.tube([[7.6, -3, 2], [6.4, -2, 1], [4.6, -1, 1.4]], 0.2, c.steel);
    return s.render({ margin: 74 });
  },

  // Press that turns a strip of metal into parts. The tool is red.
  'manufacturing-engineering': () => {
    const s = new Scene(); s.floor(-16, -10, 32, 20);
    // Coil of metal
    shade(s, -14.4, -2.4, 5, 5); s.box(-13, -2, 2.4, 4, 0, 2.2, c.deep); barY(s, -1.7, 1.7, -11.8, 3.9, 2.9, c.steel, { holes: [circle(-11.8, 3.9, 1.1, 48)] }); for (const r of [1.5, 1.9, 2.3, 2.6]) s.line(circle(-11.8, 3.9, r).map(([a, b]) => [a, 1.71, b]), { close: true, opacity: 0.6 });
    const z = 4.1; s.box(-10.2, -1.6, 6.6, 3.2, z - 0.15, z, c.steel);
    // Press
    shade(s, -4, -4, 8, 8, 0, 0.65); s.box(-4, -4, 8, 8, 0, 3, c.blue); s.box(-3.6, -3.8, 7.2, 2, 3, 12, c.blue);
    s.box(-3, -1.8, 6, 3.8, 3, z - 0.15, c.steel); s.box(-4.4, -1.6, 9.4, 3.2, z - 0.15, z, c.pale);
    for (const [a, b] of [[-2.8, -1.5], [2.2, -1.5]]) cyl(s, a + 0.3, b, 0.28, z, 9.4, c.steel);
    s.box(-2, -1.4, 4, 2.8, z + 1.1, z + 2.6, c.red); s.box(-2.8, -1.7, 5.6, 3.4, z + 2.6, z + 4, c.steel); cyl(s, 0, 0, 1.1, z + 4, 11, c.pale);
    s.box(-4, -4, 8, 7, 10.6, 14, c.blue); s.panel(onY(-3, 3.01, 11.4, 3.6, 1.8), DARK); s.line([[-2.6, 3.02, 12], [-1.8, 3.02, 12.7], [-1.2, 3.02, 12.1], [-0.4, 3.02, 12.8]], { color: GLOW, width: 3 }); for (const i of range(3)) s.flat(circle(1.6 + i * 0.8, 12.3, 0.26, 24).map(([a, b]) => [a, 3.02, b]), i ? c.pale : c.red);
    // Finished brackets on a belt
    belt(s, 4.6, -1.9, 10.6, 3.8, 3.2, c.deep);
    for (const i of range(3)) { const x = 5.6 + i * 3.1; s.solid(rounded(x, -1.2, 2.3, 2.4, 0.35), 3.2, 3.55, c.pale, { holes: [circle(x + 1.5, 0, 0.42, 32)] }); s.box(x, -1.2, 0.35, 2.4, 3.55, 5, c.pale); }
    return s.render({ margin: 74 });
  },

  // Ship cut open to show its decks and engine. The engine is red.
  'naval-architecture-marine-engineering': () => {
    const s = new Scene();
    s.loose(() => s.box(-20, -9, 40, 18, -5.5, -4.8, c.navy));
    // Hull below and above the water, pointing along x
    const plan = (k, bow, st = -13) => [[st, -3 * k], [8, -3 * k], ...range(9).map((i) => { const t = i / 8; return [8 + (bow - 8) * Math.sin(t * Math.PI / 2), -3 * k * Math.cos(t * Math.PI / 2)]; }).slice(1), ...range(9).map((i) => { const t = 1 - i / 8; return [8 + (bow - 8) * Math.sin(t * Math.PI / 2), 3 * k * Math.cos(t * Math.PI / 2)]; }).slice(1), [st, 3 * k]];
    s.shadow(lift(plan(1.2, 16).map(([a, b]) => [a + 1, b + 1]), -4.8), 0.6);
    // Shaft, rudder and propeller at the stern
    s.box(-16.6, -0.2, 1.4, 0.4, -4.6, -0.6, c.steel);
    for (const i of range(4)) { const a = 0.5 + (i * Math.PI) / 2, q = (r, t) => [r * Math.cos(a + t), -2.6 + r * Math.sin(a + t)]; s.solid([q(0.3, -0.3), q(1.3, -0.35), q(1.95, 0), q(1.3, 0.4), q(0.3, 0.3)], -14.6, -14.35, c.steel, X); } barX(s, -14.9, -13.9, 0, -2.6, 0.45, c.steel); barX(s, -13.9, -12, 0, -2.6, 0.25, c.steel);
    s.solid(plan(0.78, 11.4, -11.6), -4.4, -3, c.deep); s.solid(plan(0.92, 12.6, -12.4), -3, -1.4, c.deep); s.solid(plan(1, 13.4), -1.4, 0, c.blue); s.solid(plan(1.05, 14.4), 0, 1.6, c.pale); s.solid(plan(1.05, 14.4).map(([a, b]) => [a * 0.99, b * 0.95]), 1.6, 1.65, c.steel);
    // Window cut in the side: engine room and holds
    const f = 3.17, cut = (x, w) => s.panel(onY(x, f, -2.9, w, 4), DARK, 0.9);
    cut(-10.6, 6.6); for (const i of range(4)) { s.panel(onY(-7.8 + i * 0.85, f + 0.02, -0.9, 0.6, 1.3), '#ff7d89'); } s.panel(onY(-8, f + 0.01, -2.4, 3.6, 1.5), c.red); s.flat(onY(-10.6, f + 0.01, -2.2, 2.6, 0.35), c.steel);
    cut(-3.4, 4.6); cut(1.8, 4.6); for (const x of [-3, 2.2]) for (const i of range(3)) for (const j of range(2)) s.panel(onY(x + i * 1.3, f + 0.02, -2.6 + j * 1.6, 1.15, 1.4), (i + j) % 2 ? c.blue : c.steel);
    // Containers and bridge on deck
    const boxes = []; for (const i of range(4)) for (const j of range(3)) for (const k of range(i === 3 ? 1 : 2)) boxes.push([-3.6 + i * 3.4, -2.7 + j * 1.8, 1.65 + k * 1.5, [c.blue, c.steel, c.pale][(i + j * 2 + k) % 3]]);
    s.box(-11.6, -2.7, 4.4, 5.4, 1.65, 4.6, c.pale); s.box(-11.2, -2.3, 3.6, 4.6, 4.6, 7, c.pale); s.panel(onX(-7.59, -2, 5.6, 4, 0.9), DARK); s.panel(onY(-10.8, 2.31, 5.6, 2.8, 0.9), DARK); for (const i of range(4)) s.panel(circle(-10.7 + i * 1, 3.2, 0.26, 24).map(([a, b]) => [a, 2.71, b]), DARK); s.box(-11.4, -2.6, 4, 5.2, 7, 7.3, c.steel); cyl(s, -10.2, 0, 0.7, 7.3, 9.4, c.blue); s.box(-8.6, -0.1, 0.2, 0.2, 7.3, 10, c.steel);
    for (const b of boxes) s.box(b[0], b[1], 3.1, 1.65, b[2], b[2] + 1.4, b[3], { lines: 0.6 });
    // Water line
    s.flat(lift([[-20, 3.2], [15, 3.2], [20, 0], [20, 9], [-20, 9]], -1.4), c.blue, 0.24); s.flat([[-20, 9, -1.4], [20, 9, -1.4], [20, 9, -4.8], [-20, 9, -4.8]], c.blue, 0.14); s.line([[-20, 9, -1.4], [20, 9, -1.4]]); for (const [x, y] of [[-14, 6], [-6, 7.6], [2, 5.4], [9, 7.4], [14, 4.6]]) s.line(lift([[x, y], [x + 2.6, y]], -1.39), { opacity: 0.6, width: 2.5 });
    return s.render({ margin: 74 });
  },

  // Lift in its shaft: motor, pulley, counterweight and control. The cabin is red.
  'electromechanical-engineering': () => {
    const s = new Scene(); s.floor(-11, -9, 23, 19); const H = 16;
    shade(s, -4, -4, 8, 8, 0, 0.6); s.box(-4, -4, 8, 0.5, 0, H, c.blue); s.box(-4, -4, 0.5, 8, 0, H, c.blue);
    for (const k of range(4)) { s.line([[-3.49, -3.5, k * 4 + 4], [-3.49, 4, k * 4 + 4]], { opacity: 0.6 }); s.line([[-3.5, -3.49, k * 4 + 4], [4, -3.49, k * 4 + 4]], { opacity: 0.6 }); }
    s.box(-4, -4, 8, 8, 0, 0.5, c.deep); for (const a of [-1.4, 2.6]) s.box(a, -3.4, 0.4, 0.4, 0.5, H, c.steel);
    s.box(-3.2, -2.4, 0.8, 3, 2, 5, c.steel); s.line([[-2.8, -1, 5], [-2.8, -1, H]], { width: 3 });
    s.line([[0.8, 0.4, 11], [0.8, 0.4, H]], { width: 4 }); s.box(-1.4, -2.2, 4.6, 5, 5.6, 11, c.red); s.panel(onY(-0.9, 2.81, 5.9, 1.75, 4.4), '#ffd9dd'); s.panel(onY(1, 2.81, 5.9, 1.75, 4.4), '#ffd9dd'); s.box(-1.7, -2.5, 5.2, 5.6, 11, 11.4, c.pale);
    for (const [a, b] of [[3.6, -4], [-4, 3.6], [3.6, 3.6]]) s.box(a, b, 0.4, 0.4, 0, H, c.steel);
    // Machine room on top
    s.box(-4.4, -4.4, 8.8, 8.8, H, H + 0.5, c.pale); barY(s, -2.4, 0.2, -1, H + 2.5, 1.35, c.blue); for (const k of range(4)) s.line(range(13).map((i) => { const t = -0.8 + (i / 12) * Math.PI; return [-1 + 1.36 * Math.cos(t), -2 + k * 0.5, H + 2.5 + 1.36 * Math.sin(t)]; }), { opacity: 0.5 }); s.box(-2.4, -2.6, 2.8, 2.6, H + 0.5, H + 1.2, c.steel); barY(s, 0.2, 0.9, -1, H + 2.5, 0.4, c.pale); barY(s, 0.9, 1.7, -1, H + 2.5, 1.9, c.steel, { holes: around(-1, H + 2.5, 1.1, 5, 0.38) });
    s.box(1.8, -2.6, 1.8, 3.4, H + 0.5, H + 3.4, c.blue); s.panel(onX(3.61, -2.2, H + 1.6, 1.4, 1.2), DARK);
    // Control board on the floor, wired to the machine
    slab(s, 6.6, 0.8, 3, 5.4, 0.4, c.deep); s.box(7, 1.4, 1.4, 4, 0.4, 6.4, c.blue); s.panel(onX(8.41, 1.8, 3.8, 3.2, 2.1), DARK); s.line([[8.42, 2.1, 4.4], [8.42, 2.8, 5.3], [8.42, 3.4, 4.5], [8.42, 4.1, 5.4], [8.42, 4.7, 4.7]], { color: GLOW, width: 4 }); for (const i of range(3)) barX(s, 8.41, 8.6, 2.4 + i, 2.6, 0.3, i ? c.pale : c.red);
    s.tube(curve([7.6, 2.4, 6.4], [7.6, 2.4, 14], [7.6, -1, 19], [3.6, -1, H + 1.2]), 0.16, c.steel);
    return s.render({ margin: 74 });
  },

  // What protects people at work: helmet in red, extinguisher, warning sign and cone.
  'safety-engineering': () => {
    const s = new Scene(); s.floor(-15, -12, 30, 24);
    // Warning sign on a post
    s.shadow(lift(circle(-7, -4.6, 2.2), 0), 0.5); cyl(s, -7.4, -5, 1.7, 0, 0.5, c.steel); cyl(s, -7.4, -5, 0.25, 0.5, 6, c.steel);
    { const t = (k, z) => [[-7.4 - 3.7 * k, z], [-7.4 + 3.7 * k, z], [-7.4, z + 6.4 * k]]; s.solid(t(1, 5.6), -5, -4.6, c.pale, Y); s.panel(t(0.78, 6.15).map(([a, b]) => [a, -4.59, b]), '#1f58b0'); s.flat([[-7.75, 9.4], [-7.05, 9.4], [-7.2, 7.5], [-7.6, 7.5]].map(([a, b]) => [a, -4.58, b]), '#fff'); s.flat(circle(-7.4, 6.95, 0.32, 24).map(([a, b]) => [a, -4.58, b]), '#fff'); }
    // Extinguisher
    { const x = 6.4, y = -6.4; s.shadow(lift(circle(x + 0.8, y + 0.8, 1.9), 0), 0.6); cyl(s, x, y, 1.7, 0, 6.4, c.blue); s.cone(x, y, 1.7, 6.4, 0.6, 7.6, c.blue); cyl(s, x, y, 0.5, 7.6, 8.2, c.steel); s.box(x - 0.4, y - 0.3, 2.2, 0.6, 8.2, 8.6, c.pale); s.box(x - 0.4, y - 0.3, 1.9, 0.6, 9, 9.3, c.pale); s.tube(curve([x - 0.4, y + 0.3, 8.3], [x - 3.4, y + 2.6, 8.4], [x - 2, y + 2.6, 5], [x - 1.3, y + 1.6, 2.6]), 0.22, c.navy); s.cone(x - 1.3, y + 1.6, 0.42, 1.4, 0.24, 2.7, c.navy); s.line(range(17).map((j) => { const t = -Math.PI / 4 + (j / 16) * Math.PI; return [x + 1.71 * Math.cos(t), y + 1.71 * Math.sin(t), 4.8]; }), { width: 14, color: '#ffffff' }); }
    // Helmet
    { const x = 0.6, y = 1.4, R = 4.6; s.shadow(lift(circle(x + 1.1, y + 1.1, 5.6), 0), 0.65); s.solid(circle(x, y, 5.5).map(([a, b]) => (a - x > 0 ? [a + (a - x) * 0.24, b] : [a, b])), 0.3, 0.8, c.red); s.raw('<g>');
      const ring = (z) => { const r = R * Math.sqrt(1 - (z / 4.3) ** 2); return lift(circle(x, y, r), 0.8 + z); }; for (const i of range(26)) s.flat(ring(i * 0.165), `rgb(${168 + i * 3.3} ${34 + i * 1.1} ${62 + i * 0.7})`); s.raw('</g>');
      for (const o of [-1.1, 0, 1.1]) { const rib = range(29).map((i) => { const t = (i / 28) * Math.PI, q = Math.sqrt(R * R - o * o); return [x + q * Math.cos(t), y + o, 0.85 + 4.3 * Math.sin(t) * (q / R)]; }); s.line(rib, { color: '#ff7d89', width: o ? 9 : 14, opacity: 1 }); s.line(rib, { width: 1.6, opacity: 0.8 }); } }
    // Cone and goggles
    { const x = -7.6, y = 5.4; shade(s, x - 2, y - 2, 4, 4); s.box(x - 2, y - 2, 4, 4, 0, 0.4, c.blue); for (const [a, b, z0, z1, k] of [[1.5, 1.18, 0.4, 1.9, c.blue], [1.18, 0.86, 1.9, 3.3, c.pale], [0.86, 0.52, 3.3, 4.8, c.blue], [0.52, 0.28, 4.8, 5.9, c.pale]]) s.cone(x, y, a, z0, b, z1, k); }
    { const x = 8, y = 4.4; s.shadow(lift(rect(x - 1, y - 3, 3, 7), 0), 0.45); s.solid(rounded(y - 3.2, 0.2, 6.4, 2.9, 1), x - 1.1, x + 0.4, c.steel, X); for (const e of [-2.7, 0.3]) s.panel(rounded(y + e, 0.65, 2.4, 1.95, 0.7).map(([a, b]) => [x + 0.41, a, b]), DARK); for (const e of [-2.1, 0.9]) s.line([[x + 0.42, y + e, 1.1], [x + 0.42, y + e + 0.7, 2.1]], { width: 4 }); s.line(range(20).map((i) => { const t = (i / 19) * Math.PI; return [x - 1 - 3.4 * Math.sin(t), y + 3.2 * Math.cos(t), 1.6]; }), { color: c.pale, width: 7 }); }
    return s.render({ margin: 74 });
  },

  // Lathe cutting a shaft. The cutting tool is red.
  'mechanical-engineering-technology': () => {
    const s = new Scene(); s.floor(-15, -9, 30, 18); const Z = 7.2;
    shade(s, -12, -3, 24, 6, 0, 0.6); s.box(-11.6, -2.6, 5, 5.2, 0, 3.4, c.deep); s.box(6.6, -2.6, 4.6, 5.2, 0, 3.4, c.deep); s.box(-12, -3, 24, 6, 3.4, 4.2, c.steel); for (const y of [-2.2, 1.4]) s.box(-6, y, 17.6, 0.7, 4.2, 4.6, c.pale);
    // Headstock and chuck
    s.box(-12, -3, 5.6, 5.8, 4.2, 10, c.blue); s.panel(onY(-11.4, 2.81, 5, 4.4, 4.2), '#143c74'); for (const [a, b, r] of [[-10.3, 8, 0.7], [-8.2, 8, 0.7]]) { barY(s, 2.8, 3.2, a, b, r, c.pale); s.line([[a, 3.21, b], [a + 0.4, 3.21, b + 0.4]], { color: c.deep, width: 4 }); } for (const i of range(4)) s.panel(onY(-11 + i * 1, 2.83, 5.5, 0.65, 0.65), i ? c.steel : c.red);
    barX(s, -6.4, -4.8, 0, Z, 2.2, c.steel); for (const i of range(3)) { const a = 0.6 + (i * 2 * Math.PI) / 3; s.solid(rect(-0.4, 0.85, 0.8, 1.2).map(([u, v]) => [u * Math.cos(a) - v * Math.sin(a), Z + u * Math.sin(a) + v * Math.cos(a)]), -4.8, -4, c.pale, X); }
    // Work: stepped, with the part already cut thinner
    barX(s, -4.8, 1, 0, Z, 1.15, c.pale); barX(s, 1, 6.4, 0, Z, 0.75, c.pale); for (const i of range(12)) s.line(range(11).map((j) => { const t = -0.8 + (j / 10) * 2.6; return [1.4 + i * 0.4, 0.76 * Math.cos(t), Z + 0.76 * Math.sin(t)]; }), { color: c.blue, opacity: 0.5, width: 1.2 });
    // Tailstock
    s.box(8, -1.8, 3.4, 3.6, 4.6, 8.6, c.blue); barX(s, 7.2, 8, 0, Z, 0.6, c.steel); for (const i of range(5)) barX(s, 6.4 + i * 0.16, 6.56 + i * 0.16, 0, Z, 0.12 + i * 0.1, c.steel, { lines: 0.4 }); barX(s, 11.4, 11.7, 0, Z, 1.2, c.steel); barX(s, 11.7, 12.6, 0.7, Z + 0.5, 0.2, c.pale);
    // Carriage and tool
    s.box(-1.4, -2.8, 4.4, 5.9, 4.6, 5.2, c.blue); s.box(-1.4, 3.1, 4.4, 0.6, 2.4, 5.2, c.blue); barY(s, 3.7, 4.1, 0, 3.6, 0.85, c.pale); barY(s, 4.1, 4.9, 0.5, 3.9, 0.18, c.steel); s.box(-0.2, 1.4, 2, 2, 5.2, 6.4, c.steel); s.solid([[0.5, 0.86], [1.1, 1.1], [1.1, 3.2], [0.3, 3.2], [0.3, 1.2]].map(([a, b]) => [a + 0.4, b]), 6.4, 7.3, c.red); s.box(0.2, 1.8, 1.2, 1.3, 7.3, 7.9, c.pale);
    for (const [x, y] of [[2, 1.2], [3.4, 2.4], [2.8, -0.8]]) s.line(range(30).map((i) => { const t = i * 0.6; return [x + i * 0.03 + 0.24 * Math.cos(t), y + 0.24 * Math.sin(t), 4.65 + i * 0.01]; }), { color: '#fff', width: 2 });
    return s.render({ margin: 74 });
  },

  // Time study: a stopwatch over the parts coming off a belt. The measured part and the hand are red.
  'industrial-engineering-technology': () => {
    const s = new Scene(); s.floor(-15, -11, 30, 22);
    belt(s, -13, -7, 26, 4.4, 3, c.blue);
    for (const i of range(6)) { const x = -11.6 + i * 4.1, k = i === 3 ? c.red : c.pale; s.shadow(lift(rect(x + 0.3, -5.6, 2.4, 2.4), 3), 0.4); s.box(x, -6, 2.4, 2.4, 3, 5.2, k); s.panel(lift(rect(x + 0.9, -6, 0.6, 2.4), 5.21), i === 3 ? '#ff97a1' : c.steel, 0.4); }
    for (const x of [0.1, 4.2]) s.line([[x + 0.3, -2.2, 0], [x + 0.3, -2.2, 6.6]], { dash: '8 7', opacity: 0.8 }); s.arrow([2, -2.2, 6.4], [3.6, -2.2, 6.4], { width: 4, head: 0.6 }); s.arrow([2.6, -2.2, 6.4], [1.2, -2.2, 6.4], { width: 4, head: 0.6 });
    // Stopwatch
    { const x = -4.6, y = 3.4, z = 5.8, R = 4.7; s.shadow(lift(rect(x - 4, y + 0.4, 9.4, 2.6), 0), 0.6); s.box(x - 2.6, y - 0.6, 5.2, 2.6, 0, 1.3, c.deep); barY(s, y, y + 1.4, x, z + R + 0.6, 0.6, c.steel); s.box(x - 0.45, y + 0.3, 0.9, 0.8, z + R - 0.2, z + R + 1.1, c.steel); s.box(x - 0.8, y + 0.1, 1.6, 1.2, z + R + 1.1, z + R + 1.8, c.pale); barY(s, y, y + 1.4, x, z, R, c.blue); barY(s, y + 1.4, y + 1.55, x, z, R * 0.86, c.pale);
      const p = (r, t) => [x + r * Math.sin(t), y + 1.57, z + r * Math.cos(t)], sec = [p(0, 0), ...range(25).map((i) => p(3.1, (i / 24) * 1.9))]; s.flat(sec, c.red, 0.28); for (const i of range(60)) { const t = (i * Math.PI) / 30; s.line([p(i % 5 ? 3.5 : 3.2, t), p(3.75, t)], { color: c.navy, width: i % 5 ? 1.6 : 3.4, opacity: 1 }); } s.line([p(-0.8, 1.9), p(3.3, 1.9)], { color: c.red, width: 6, opacity: 1 }); s.flat(range(24).map((i) => p(0.35, (i * Math.PI) / 12)), c.navy); }
    // Clipboard with the times
    s.shadow(lift(rect(4, 1.6, 7, 9), 0), 0.55); s.box(3.4, 1, 7, 9, 0, 0.4, c.blue); s.box(3.9, 1.9, 6, 7.6, 0.4, 0.5, '#f4f8ff'); s.box(5.6, 0.8, 2.6, 1.2, 0.5, 1, c.steel); for (const i of range(6)) { s.line(lift([[4.4, 3 + i], [6, 3 + i]], 0.52), { color: c.deep, width: 4 }); s.line(lift([[6.5, 3 + i], [6.5 + [1.4, 1.9, 1.2, 2.9, 1.7, 1.4][i], 3 + i]], 0.52), { color: i === 3 ? c.red : GLOW, width: 9 }); }
    return s.render({ margin: 74 });
  },

  // Motor, chain and belt with their control panel. The stop button and the sensor beam are red.
  'electromechanical-engineering-technology': () => {
    const s = new Scene(); s.floor(-15, -10, 31, 22);
    belt(s, -7, -6, 21, 4.6, 5, c.deep); for (const x of [-4.5, 9.5]) { s.box(x, -5.4, 2.8, 2.8, 5, 7.4, c.pale); s.panel(lift(rect(x + 1.1, -5.4, 0.6, 2.8), 7.41), c.steel, 0.4); }
    // Sensor
    s.box(4.4, -7, 0.7, 0.7, 0, 7.6, c.steel); s.box(4.1, -7.3, 1.3, 1.1, 6, 7.4, c.blue); s.line([[4.75, -6.2, 6.6], [4.75, -0.8, 6.6]], { color: '#ff5566', width: 6, opacity: 1 }); s.box(4.4, -0.8, 0.7, 0.6, 0, 6, c.steel); s.box(4.1, -0.9, 1.3, 0.8, 6, 7.4, c.blue);
    // Chain drive from the motor to the front roller
    const A = [-6.5, 4.55], B = [-2.6, 1.9], y = -1.1; s.solid(gear(...A, 14, 0.2), y, y + 0.35, c.pale, Y);
    shade(s, -3.6, -0.6, 7, 3.6, 0, 0.6); s.box(-3.8, -0.6, 7.4, 3.4, 0, 0.5, c.steel); s.solid(gear(...B, 10, 0.2), y, y + 0.35, c.pale, Y);
    { const a = Math.atan2(B[1] - A[1], B[0] - A[0]), q = (p, r, e) => [p[0] - r * e * Math.sin(a), y + 0.36, p[1] + r * e * Math.cos(a)]; for (const e of [1, -1]) s.line([q(A, 1.45, e), q(B, 1.05, e)], { color: c.pale, width: 5, dash: '7 5', opacity: 1 }); }
    barX(s, -2.2, 3.4, 1.2, 2.2, 1.5, c.blue); for (const i of range(7)) s.line(range(15).map((j) => { const t = -0.8 + (j / 14) * Math.PI; return [-1.6 + i * 0.7, 1.2 + 1.51 * Math.cos(t), 2.2 + 1.51 * Math.sin(t)]; }), { opacity: 0.55 }); s.box(-0.4, 0.6, 1.8, 1.2, 3.5, 4.4, c.steel); barX(s, 3.4, 3.9, 1.2, 2.2, 1.3, c.steel);
    // Control cabinet, open
    { const x = -12, yy = 3; shade(s, x, yy, 7, 4, 0, 0.6); s.box(x, yy, 7, 4, 0, 10, c.blue); s.panel(onY(x + 0.5, yy + 4.01, 0.6, 6, 8.8), '#143c74'); for (const r of range(2)) for (const i of range(5)) s.panel(onY(x + 0.9 + i * 1.08, yy + 4.02, 6.6 - r * 2.7, 0.88, 2), i % 2 ? c.steel : c.pale); for (const i of range(5)) s.line([[x + 1.3 + i * 1.08, yy + 4.03, 3.9], [x + 1.3 + i * 1.08, yy + 4.03, 2.6 - i * 0.2], [x + 5.9, yy + 4.03, 2.6 - i * 0.2]], { color: GLOW, width: 3 }); s.solid([[x + 7, yy + 4], [x + 7.3, yy + 4], [x + 9.4, yy + 9.4], [x + 9.1, yy + 9.4]], 0, 10, c.steel); }
    s.tube(curve([-5, 5, 1.6], [-1, 5, 0.5], [0.5, 4, 0.5], [0.5, 1.8, 3.9]), 0.2, c.steel);
    // Push button station
    slab(s, 6.4, 3.4, 4.6, 3.2, 0.4, c.deep); s.box(8.2, 4.4, 0.9, 0.9, 0.4, 4, c.steel); s.box(6.8, 4, 3.8, 1.7, 4, 6.4, c.pale); cyl(s, 7.7, 4.85, 0.35, 6.4, 6.8, c.steel); cyl(s, 7.7, 4.85, 0.75, 6.8, 7.3, c.red); cyl(s, 9.6, 4.85, 0.48, 6.4, 6.8, c.blue);
    return s.render({ margin: 74 });
  },
};
