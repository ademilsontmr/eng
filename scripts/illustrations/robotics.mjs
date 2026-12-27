import { Scene, around, circle, curve, lift, link, onY, palette as c, range, rect } from './iso.mjs';

// Six-axis arm picking the red part off a conveyor.
export function industrialRobotics() {
  const s = new Scene();
  const disc = (x, z, r, y0, y1, color, holes) => s.solid(circle(x, z, r), y0, y1, color, { plane: 'y', holes });
  const bar = (a, b, y0, y1, color) => s.solid(link(a, b), y0, y1, color, { plane: 'y' });
  s.loose(() => s.solid(rect(-6, -11, 21, 21), -0.7, 0, c.navy));
  for (const w of [-0.6, -0.2]) s.line(lift(circle(0, 0, 3.6 - w), 0.01), { opacity: 0.35, close: true, dash: w === -0.2 ? '8 8' : undefined });
  // Pedestal and turret
  s.shadow(lift(circle(0.5, 0.5, 2.9), 0), 0.7);
  s.solid(circle(0, 0, 2.5), 0, 0.5, c.deep, { holes: around(0, 0, 2.15, 8, 0.16, 0.2) });
  s.solid(circle(0, 0, 1.85), 0.5, 1.7, c.steel);
  s.solid(circle(0, 0, 2.05), 1.7, 2.6, c.blue);
  // Conveyor, running past the robot
  const X = 7.4;
  s.shadow(lift(rect(X - 0.4, -10, 4, 19.4), 0), 0.55);
  for (const y of [-9, -1, 7.4]) { s.solid(rect(X + 0.1, y, 0.5, 0.6), 0, 1.5, c.steel); s.solid(rect(X + 2.6, y, 0.5, 0.6), 0, 1.5, c.steel); }
  s.solid(rect(X - 0.1, -10, 3.4, 19), 1.5, 2.1, c.deep);
  s.solid(rect(X + 0.2, -10, 2.8, 19), 2.1, 2.2, c.navy, { lines: 0.5 });
  for (let y = -9.4; y < 9; y += 0.8) s.line([[X + 0.25, y, 2.2], [X + 2.95, y, 2.2]], { color: '#8ab8ff', opacity: 0.35 });
  const part = (y, color, z = 2.2) => { s.solid(rect(X + 0.8, y, 1.6, 1.6), z, z + 1.1, color); s.solid(circle(X + 1.6, y + 0.8, 0.45, 48), z + 1.1, z + 1.45, color); };
  for (const y of [-8.6, -5.1]) { s.shadow(lift(rect(X + 0.9, y + 0.1, 1.9, 1.9), 2.2), 0.6); part(y, c.pale); }
  // Arm: shoulder at (0, 4), elbow, wrist above the conveyor
  const S = [0, 4], E = [-0.6, 9.6], Wr = [X + 1.6, 9.2];
  s.solid(rect(-1.25, 2.6, 2.5, 1.5), -1.5, -0.95, c.blue, { plane: 'y' });
  disc(...S, 1.35, -1.5, -0.95, c.blue);
  disc(...S, 0.95, -0.95, 0.95, c.steel);
  // Upper arm sits between the two shoulder plates; forearm on its near side
  bar([...S, 1.1], [...E, 0.95], -0.75, 0.6, c.pale);
  s.solid(rect(-1.25, 2.6, 2.5, 1.5), 0.95, 1.5, c.blue, { plane: 'y' });
  disc(...S, 1.35, 0.95, 1.5, c.blue, around(...S, 1.0, 6, 0.13));
  disc(...S, 0.6, 1.5, 1.75, c.steel);
  disc(...E, 1.1, 0.6, 0.85, c.steel);
  bar([...E, 1.25], [E[0] + 2.6, E[1] + 0.1, 0.95], 0.85, 2.3, c.blue);
  bar([E[0] + 2.4, E[1] + 0.1, 0.72], [Wr[0] - 0.2, Wr[1], 0.55], 1.05, 2.1, c.pale);
  disc(...E, 0.8, 2.3, 2.6, c.steel, around(...E, 0.52, 6, 0.09));
  // Wrist and gripper, then the part it holds
  const gy = 1.6, gx = X + 1.6;
  s.shadow(lift(rect(gx - 0.8, gy - 0.8, 1.8, 1.8), 2.2), 0.75);
  for (const [x, y] of [[-0.8, 0.8], [0.8, 0.8], [0.8, -0.8]]) s.line([[gx + x, gy + y, 3.7], [gx + x, gy + y, 2.2]], { dash: '6 6', opacity: 0.75 });
  s.solid(rect(gx - 0.8, gy - 0.8, 1.6, 1.6), 3.7, 4.8, c.red);
  s.solid(circle(gx, gy, 0.45, 48), 4.8, 5.15, c.red);
  s.solid(rect(gx - 1.2, gy - 0.35, 0.32, 0.7), 4, 6, c.steel);
  s.solid(rect(gx + 0.88, gy - 0.35, 0.32, 0.7), 4, 6, c.steel);
  s.solid(rect(gx - 1.3, gy - 0.6, 2.6, 1.2), 6, 6.6, c.deep);
  s.solid(circle(gx, gy, 0.5), 6.6, 7.2, c.steel);
  s.solid(circle(gx, gy, 0.75), 7.2, 8.3, c.blue);
  disc(...Wr, 0.95, 0.85, 2.3, c.blue);
  disc(...Wr, 0.55, 2.3, 2.5, c.steel);
  s.shadow(lift(rect(X + 0.9, 6, 1.9, 1.9), 2.2), 0.6);
  part(5.9, c.pale);
  return s.render({ margin: 70 });
}

// Conveyor line with an inspection arch. The scanning beam is red.
export function factoryAutomation() {
  const s = new Scene();
  s.floor(-16, -9, 32, 19);
  const belt = (x, y, w, d, along) => {
    s.shadow(lift(rect(x + 0.6, y + 0.6, w, d), 0), 0.5);
    const n = along === 'x' ? Math.round(w / 5) : Math.round(d / 4);
    for (const i of range(n + 1)) for (const e of [0, 1]) along === 'x' ? s.box(x + 0.3 + (i * (w - 1.1)) / n, y + 0.2 + e * (d - 0.9), 0.5, 0.5, 0, 2, c.steel) : s.box(x + 0.2 + e * (w - 0.9), y + 0.3 + (i * (d - 1.1)) / n, 0.5, 0.5, 0, 2, c.steel);
    s.box(x, y, w, d, 2, 2.7, c.deep);
    const m = along === 'x' ? w / 0.8 : d / 0.8;
    for (let i = 1; i < m; i++) along === 'x' ? s.line([[x + i * 0.8, y + 0.3, 2.71], [x + i * 0.8, y + d - 0.3, 2.71]], { color: '#8ab8ff', opacity: 0.45 }) : s.line([[x + 0.3, y + i * 0.8, 2.71], [x + w - 0.3, y + i * 0.8, 2.71]], { color: '#8ab8ff', opacity: 0.45 });
  };
  const crate = (x, y, color = c.pale) => { s.shadow(lift(rect(x + 0.1, y + 0.1, 2.3, 2.3), 2.71), 0.5); s.box(x, y, 2, 2, 2.7, 4.5, color); s.line([[x + 1, y, 4.51], [x + 1, y + 2, 4.51], [x + 1, y + 2, 3.9]], { color: c.deep, width: 3, opacity: 0.7 }); };
  // Second line, behind, with a press
  belt(-15, -7.6, 28, 3, 'x');
  crate(-13, -7.1); crate(-9.4, -7.1);
  s.box(-5.4, -8.6, 1, 5, 0, 8.6, c.blue); s.box(-0.4, -8.6, 1, 5, 0, 8.6, c.blue);
  s.solid(circle(-2.4, -6.1, 0.6), 5.6, 8.6, c.steel); s.box(-3.7, -7.2, 2.6, 2.2, 4.9, 5.6, c.steel);
  s.box(-5.4, -8.6, 6, 5, 8.6, 10.6, c.pale);
  crate(3, -7.1); crate(6.6, -7.1); crate(10.2, -7.1);
  // Main line through the inspection arch
  belt(-15, 1.6, 30, 3.4, 'x');
  crate(-13.6, 2.3); crate(-9.8, 2.3);
  crate(-6, 2.3);
  s.box(-1, 0.4, 1.4, 0.9, 0, 8, c.blue);
  crate(-1.6, 2.3, c.blue);
  s.raw(`<path d="${s.path([[-0.3, 1.8, 2.72], [-0.3, 4.8, 2.72], [-0.3, 4.1, 7.6], [-0.3, 2.6, 7.6]])}" fill="${c.red}" fill-opacity=".45"/>`);
  s.line([[-0.3, 1.8, 2.75], [-0.3, 2.3, 2.75], [-0.3, 2.3, 4.52], [-0.3, 4.3, 4.52], [-0.3, 4.3, 2.75], [-0.3, 4.8, 2.75]], { color: '#ff4a5b', width: 5, opacity: 1 });
  s.box(-1, 5.3, 1.4, 0.9, 0, 8, c.blue);
  s.box(-0.9, 2.4, 1.2, 1.9, 7.4, 8, c.red); s.box(-1.2, 0.2, 1.8, 6.2, 8, 9.2, c.pale);
  crate(3, 2.3); crate(6.8, 2.3); crate(10.6, 2.3);
  return s.render({ margin: 40 });
}

/** Rack-mounted controller; returns nothing, draws at the given offset. */
export function controller(s, x0, y0, z0, wide = true) {
  const mods = wide ? [[2.6, c.blue], [3.4, c.pale], [2, c.blue], [2, c.blue], [2, c.blue], [2, c.blue]] : [[2.4, c.blue], [3.2, c.pale], [2, c.blue]];
  let x = x0; const D = 3.4, H = 6.4;
  mods.forEach(([w, color], i) => {
    s.box(x, y0, w - 0.08, D, z0, z0 + H, color);
    const y = y0 + D + 0.01;
    if (i === 1) {
      s.panel(onY(x + 0.4, y, z0 + 3.6, w - 0.9, 1.9), '#0d2f60'); s.line(range(16).map((k) => [x + 0.65 + k * 0.14, y, z0 + 4.55 + 0.5 * Math.sin(k * 0.9)]), { color: '#ff6b78', width: 3, opacity: 1 });
      for (const k of range(3)) s.panel(onY(x + 0.45 + k * 0.82, y, z0 + 2.5, 0.6, 0.6), k === 0 ? '#f0384b' : '#4d8cf0');
      s.panel(onY(x + 0.45, y, z0 + 0.6, 1, 1), '#0d2f60'); s.panel(onY(x + 1.7, y, z0 + 0.6, 1, 1), '#0d2f60');
    } else {
      for (const k of range(8)) s.flat(onY(x + 0.3, y, z0 + 5.7 - k * 0.28, 0.3, 0.17), (k * 5 + i * 3) % 7 === 0 ? '#ff6b78' : '#e3edfc');
      for (const k of range(5)) s.panel(onY(x + 0.95, y, z0 + 0.5 + k * 1.05, w - 1.35, 0.72), '#0d2f60', 0.7);
    }
    x += w;
  });
  return x;
}
// Controller on its rail inside a cabinet. The signal being switched is red.
export function plcSystems() {
  const s = new Scene(), P = 0.3;
  s.floor(-12, -5, 25, 17);
  s.shadow(lift(rect(-9, 0.4, 20, 5), 0), 0.6);
  s.box(-10, -1, 20, 1, 0, 14.5, c.deep);
  s.box(-9.4, 0, 18.8, 0.9, 11.4, 13.2, c.navy); for (const i of range(23)) s.line([[-9 + i * 0.8, 0.91, 11.5], [-9 + i * 0.8, 0.91, 13.1]], { opacity: 0.35 });
  s.box(-9.4, 0, 18.8, P, 6.4, 7.6, c.steel);
  const wire = (x, z, x2, color, r = 0.12) => s.tube(curve([x, 3.8, z], [x, 5.4, z - 1.2], [x2, 3.6, 2.6], [x2, 0.5, 1.6]), r, color);
  s.box(-9.4, 0, 18.8, 1.2, 0.8, 2.4, c.navy); for (const i of range(23)) s.line([[-9 + i * 0.8, 1.21, 0.9], [-9 + i * 0.8, 1.21, 2.3]], { opacity: 0.35 });
  controller(s, -7, P, 3.9);
  [[-0.3, 0.2], [1.7, 1.6], [3.7, 3.4], [5.7, 5.6]].forEach(([x, e], i) => { for (const k of range(3)) wire(x + 0.7 + k * 0.12, 4.75 + k * 1.05, e + 0.5 + k * 0.5, i === 2 && k === 0 ? c.red : k % 2 ? c.pale : c.blue, i === 2 && k === 0 ? 0.2 : 0.13); });
  wire(-5.4, 4.9, -6.4, c.steel); wire(-5.2, 5.9, -5.6, c.pale);
  return s.render({ margin: 45 });
}

// A production cell and its digital twin above it. Live data is red.
export function smartManufacturing() {
  const s = new Scene();
  const cell = (z, twin) => {
    const o = twin ? { opacity: 0.42, lines: 1 } : {};
    const paint = (color) => (twin ? '#8ab8ff' : color);
    const box = (x, y, w, d, a, b, color) => s.box(x, y, w, d, z + a, z + b, paint(color), o);
    const cyl = (x, y, r, a, b, color) => s.solid(circle(x, y, r), z + a, z + b, paint(color), o);
    if (!twin) { s.shadow(lift(rect(-7.2, -5.6, 5, 5), z), 0.5); s.shadow(lift(circle(3.4, -2.6, 2.6), z), 0.5); s.shadow(lift(rect(-7, 2.8, 15, 3), z), 0.5); }
    box(-7.6, -6, 5, 5, 0, 3.4, c.blue); box(-6.8, -5.2, 2.4, 2.4, 3.4, 5, c.pale);
    cyl(3, -3, 2.3, 0, 4.2, c.pale); cyl(3, -3, 1, 4.2, 5.2, c.steel);
    if (!twin) s.tube([[-4.4, -4, 4.2], [-1, -4, 4.2], [-1, -3, 4.2], [0.9, -3, 3]].map(([x, y, h]) => [x, y, z + h]), 0.24, c.steel);
    box(-7.4, 2.2, 15, 2.8, 0, 1.6, c.deep);
    for (const i of range(4)) box(-6.4 + i * 3.6, 2.9, 1.5, 1.5, 1.6, 2.9, i === 2 ? c.blue : c.pale);
  };
  s.floor(-11, -9, 22, 18);
  cell(0, false);
  const T = 15.5;
  for (const [x, y] of [[-9, -7.4], [9, -7.4], [-9, 7.4], [9, 7.4]]) s.line([[x, y, 0], [x, y, T]], { dash: '7 7', opacity: 0.6 });
  s.box(-9, -7.4, 18, 14.8, T, T + 0.35, c.blue, { opacity: 0.55 });
  for (const i of range(8)) s.line([[-9 + (i + 1) * 2, -7.4, T + 0.36], [-9 + (i + 1) * 2, 7.4, T + 0.36]], { opacity: 0.18 });
  cell(T + 0.35, true);
  [[-5.1, -3.4, 5.4], [3, -3, 5.6], [1.5, 3.6, 3.2]].forEach(([x, y, z]) => { s.line([[x, y, z], [x, y, T + z + 1.8]], { color: c.red, width: 3.5, dash: '10 8', opacity: 0.95 }); s.ball([x, y, T + z + 2.2], 0.6, c.red); });
  return s.render({ margin: 35 });
}
