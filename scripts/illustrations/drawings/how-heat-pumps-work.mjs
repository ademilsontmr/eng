import { Scene, circle, lift, onX, onY, palette as c, range, rect } from '../iso.mjs';

// The refrigerant loop: an outdoor unit in the snow, a red compressor, an indoor coil in a cut house and a valve.
export default function () {
  const s = new Scene();
  s.floor(-22, -22, 42, 40);

  const pipe = (points, color) => s.tube(points, 0.42, color);
  const flow = (a, b, color = '#ffffff') => s.arrow(a, b, { color, width: 3.5, head: 0.8 });
  const cold = c.blue, warm = c.pale;

  // House floor, then the liquid pipe outside its wall, then the two back walls
  s.shadow(lift(rect(3.4, -12.6, 10.5, 10.5), 0), 0.55);
  s.box(3, -13, 10, 10, 0, 0.4, c.deep);
  pipe([[3, -8, 1.3], [-6, -8, 1.3]], warm);
  s.box(3, -13, 0.4, 10, 0.4, 9.4, c.steel);
  s.box(3.4, -13, 9.6, 0.4, 0.4, 9.4, c.steel);
  // Gable over the side wall
  s.solid([[-13, 9.4], [-8, 13], [-3, 9.4]], 3, 3.4, c.blue, { plane: 'x' });
  // Window
  s.panel(onY(9, -12.59, 4.6, 3, 3), '#0d2f60', 0.9);
  s.line([[10.5, -12.58, 4.6], [10.5, -12.58, 7.6]], { width: 2 });
  s.line([[9, -12.58, 6.1], [12, -12.58, 6.1]], { width: 2 });

  // Indoor coil: finned panel with its winding tube, facing the room
  s.box(4.4, -11.4, 1, 5.4, 0.4, 5.6, c.navy);
  for (const i of range(17)) s.line([[5.41, -11.2 + i * 0.31, 0.7], [5.41, -11.2 + i * 0.31, 5.3]], { opacity: 0.45, width: 1.1 });
  const coil = range(4).flatMap((i) => { const z = 1.3 + i * 1.15, ends = [[5.6, -11, z], [5.6, -6.4, z]]; return i % 2 ? ends.reverse() : ends; });
  s.tube(coil, 0.34, warm);
  // Warm air rising into the room
  for (const y of [-10.3, -8.7, -7.1]) {
    const wave = range(17).map((k) => [6.3 + k * 0.08, y + 0.35 * Math.sin((k / 16) * 3 * Math.PI), 5.4 + k * 0.17]);
    s.line(wave, { color: '#ffffff', width: 3.5 });
    s.arrow(wave.at(-1), [wave.at(-1)[0] + 0.1, y - 0.15, 9.2], { color: '#ffffff', width: 3.5, head: 0.7 });
  }
  // Armchair
  s.box(9, -9.2, 3.4, 0.8, 0.4, 3.8, c.blue);
  s.box(9, -8.4, 0.7, 2.4, 0.4, 2.4, c.blue);
  s.box(9.7, -8.4, 2, 2.4, 0.4, 1.5, c.deep);
  s.box(11.7, -8.4, 0.7, 2.4, 0.4, 2.4, c.blue);

  // Back of the loop: from the valve to the outdoor coil
  pipe([[-6, -8, 1.3], [-10, -8, 1.3], [-10, 5, 1.3]], cold);
  flow([-10, -2.6, 2], [-10, -0.4, 2]);
  flow([0.6, -8, 2], [-1.8, -8, 2]);
  // Expansion valve: a narrow waist between two cups, with a knob on top
  s.cone(-6, -8, 1.2, 0, 1.2, 0.5, c.navy);
  s.cone(-6, -8, 1.15, 0.5, 0.35, 1.6, c.steel);
  s.cone(-6, -8, 0.35, 1.6, 1.15, 2.7, c.steel);
  s.cone(-6, -8, 0.22, 2.7, 0.22, 3.6, c.pale);
  s.cone(-6, -8, 0.8, 3.6, 0.8, 4.1, c.pale);

  // Outdoor unit: fan on the left face, the right side cut open to show the coil
  s.shadow(lift(rect(-13.4, 4.4, 9.4, 4.4), 0), 0.6);
  for (const x of [-12.5, -6.5]) s.box(x, 4.8, 1, 3.4, 0, 0.6, c.navy);
  s.box(-13, 4.5, 8, 4, 0.6, 8, c.steel);
  const F = 8.52, ring = (r) => circle(-9.4, 4.3, r).map(([x, z]) => [x, F, z]);
  s.panel(ring(3.15), '#0a2a55', 0.95);
  for (const i of range(5)) {
    const a = (i * 2 * Math.PI) / 5, p = (r, t) => [-9.4 + r * Math.cos(a + t), F + 0.01, 4.3 + r * Math.sin(a + t)];
    s.panel([p(0.5, 0), p(1.8, -0.15), p(2.8, 0.15), p(2.75, 0.85), p(1.5, 0.8)], c.blue, 0.8);
  }
  s.panel(circle(-9.4, 4.3, 0.65, 32).map(([x, z]) => [x, F + 0.02, z]), c.pale, 0.9);
  for (const r of [1.6, 2.4, 3.15]) s.line(ring(r).map(([x, , z]) => [x, F + 0.05, z]), { close: true, opacity: 0.45, width: 1.3 });
  s.panel(onX(-4.99, 4.9, 1.1, 3.2, 6.4), '#0a2a55', 0.95);
  for (const i of range(11)) s.line([[-4.98, 5.15 + i * 0.27, 1.3], [-4.98, 5.15 + i * 0.27, 7.3]], { opacity: 0.5, width: 1.1 });
  const out = range(5).flatMap((i) => { const z = 1.7 + i * 1.25, ends = [[-4.7, 5.3, z], [-4.7, 7.7, z]]; return i % 2 ? ends.reverse() : ends; });
  s.tube(out, 0.3, cold);

  // Cold vapor to the compressor, hot vapor on to the house
  pipe([[-4.7, 7.7, 1.7], [-1, 7.7, 1.3], [2.5, 7.7, 1.3]], cold);
  flow([-2.6, 7.7, 2.1], [-0.4, 7.7, 2.1]);
  pipe([[2.5, 7.7, 1.3], [7.6, 7.7, 1.3], [7.6, -6.4, 1.3], [5.6, -6.4, 1.3]], warm);
  flow([7.6, 3, 2], [7.6, 0.8, 2]);
  // Compressor: the red heart of the loop
  s.shadow(lift(circle(2.9, 8.1, 2.6), 0), 0.6);
  s.box(0.6, 5.6, 4.2, 4.2, 0, 0.5, c.navy);
  s.cone(2.7, 7.7, 1.9, 0.5, 1.9, 4.6, c.red);
  s.cone(2.7, 7.7, 1.9, 4.6, 1.2, 5.6, c.red);
  s.cone(2.7, 7.7, 0.45, 5.6, 0.45, 6.2, c.pale);
  for (const z of [1.5, 3.8]) s.line(circle(2.7, 7.7, 1.92).slice(62).concat(circle(2.7, 7.7, 1.92).slice(0, 29)).map(([x, y]) => [x, y, z]), { width: 2.2 });

  // Snow around the outdoor unit
  for (const [x, y, z, r] of [[-15, 7, 9, 0.8], [-12, 12, 6.5, 0.6], [-9, 6, 11, 0.7], [-15.5, 10, 3.5, 0.55], [-6, 10.5, 10, 0.55], [-12.5, 3, 11.5, 0.5], [-7, 13, 2.5, 0.5]]) {
    for (const i of range(3)) {
      const a = (i * Math.PI) / 3 + 0.2, d = [r * Math.cos(a) * 0.7, -r * Math.cos(a) * 0.7, r * Math.sin(a)];
      s.line([[x - d[0], y - d[1], z - d[2]], [x + d[0], y + d[1], z + d[2]]], { width: 3, color: '#ffffff' });
    }
  }
  return s.render({ margin: 60 });
}
