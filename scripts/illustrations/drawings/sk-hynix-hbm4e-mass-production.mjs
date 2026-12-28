import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';

// Memory stacks beside a processor in one package. One stack is opened: eight memory layers, one of them red, over their base chip.
export default function () {
  const s = new Scene();
  s.loose(() => s.box(-17, -16, 35, 33, -0.7, 0, c.navy));
  s.shadow(lift(rect(-12, -10.4, 26, 23), 0), 0.65);
  s.box(-13, -11.4, 26, 22.8, 0.2, 1.3, c.deep);
  for (const i of range(20)) for (const [x, y] of [[-12.4 + i * 1.29, 10.7], [12.3, -10.8 + i * 1.12]]) s.flat(lift(circle(x, y, 0.24, 20), 1.31), '#cfe0fb');
  s.box(-11.6, -10, 23, 19.6, 1.3, 1.7, c.steel);
  const Z = 1.7;
  // One stack: the base chip and eight layers, with room between them when it is open
  const stack = (x, y, gap, red) => {
    s.shadow(lift(rect(x + 0.4, y + 0.4, 4.6, 5), Z), 0.5);
    s.box(x, y, 4.6, 5, Z, Z + 0.45, c.deep);
    for (const i of range(8)) {
      const z = Z + 0.45 + gap + i * (0.36 + gap);
      if (gap) for (const [a, b] of [[0.5, 5], [4.1, 5], [4.6, 0.5]]) s.line([[x + a, y + b, z - gap], [x + a, y + b, z]], { width: 2, opacity: 0.8 });
      s.box(x, y, 4.6, 5, z, z + 0.36, i === red ? c.red : i % 2 ? c.blue : c.pale);
      if (i === 7) { for (const p of range(3)) for (const q of range(4)) s.panel(lift(rect(x + 0.4 + p * 1.32, y + 0.45 + q * 1.08, 1.1, 0.85), z + 0.37), '#a9c3ea', 0.7); }
    }
  };
  // Lines between memory and processor
  for (const y of [-9.3, -2.7, 3.9]) stack(-11, y, 0, -1);
  for (const y of [-9.3, -2.7, 3.9]) for (const k of range(9)) for (const [a, b] of [[-6.4, -4.7], [4.6, 6.2]]) s.line([[a, y + 0.6 + k * 0.47, Z + 0.01], [b, y + 0.6 + k * 0.47, Z + 0.01]], { color: c.deep, width: 2, opacity: 0.8 });
  // Processor
  s.shadow(lift(rect(-4.3, -8.4, 9.2, 17), Z), 0.5);
  s.box(-4.7, -8.9, 9.2, 17.6, Z, Z + 0.9, c.pale);
  for (const i of range(4)) for (const j of range(8)) s.panel(lift(rect(-4.1 + i * 2.05, -8.3 + j * 2.08, 1.8, 1.8), Z + 0.91), (i + j) % 3 ? '#4d8cf0' : '#7fb0ff', 0.7);
  stack(6.2, -9.3, 0, -1); stack(6.2, -2.7, 0, -1); stack(6.2, 3.9, 1.05, 4);
  return s.render({ margin: 60 });
}
