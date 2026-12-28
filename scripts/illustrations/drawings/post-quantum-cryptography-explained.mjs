import { Scene, circle, lift, palette as c, range } from '../iso.mjs';
import { padlock, slab } from '../parts.mjs';

// The old lock is open and the new one, in red, takes its place. The quantum computer is only an outline: none that large is known to exist.
export default function () {
  const s = new Scene();
  s.floor(-15, -14, 31, 29);
  // Quantum computer: plates hanging from a frame, joined by rods, with the processor at the bottom
  const x = -4.5, y = -8, ghost = { opacity: 0.9, dash: '9 6', width: 2 };
  s.shadow(lift(circle(x, y, 5.4), 0), 0.4);
  for (const [a, b] of [[-6, -5.5], [5.6, -5.5], [-6, 5.1]]) s.box(x + a, y + b, 0.5, 0.5, 0, 15, c.blue, { opacity: 0.55 });
  s.box(x - 0.9, y - 0.9, 1.8, 1.8, 2.2, 4.6, c.pale, { opacity: 0.75 });
  const plates = [[2.4, 4.6], [3, 6.8], [3.6, 9.2], [4.2, 11.8], [4.9, 14.6]];
  plates.forEach(([r, z], i) => {
    s.solid(circle(x, y, r), z, z + 0.5, c.steel, { opacity: 0.6 });
    if (plates[i + 1]) for (const k of range(8)) { const q = [x + r * 0.8 * Math.cos(k * 0.785 + 0.4), y + r * 0.8 * Math.sin(k * 0.785 + 0.4)]; s.line([[...q, z + 0.5], [...q, plates[i + 1][1]]], ghost); }
  });
  // Coiled lines from plate to plate
  plates.slice(0, -1).forEach(([r, z], i) => { const top = plates[i + 1][1]; for (const a of [0.2, 1.35, 2.5]) s.line(range(41).map((k) => { const t = k / 40, q = 0.26 * Math.sin(t * Math.PI * 8), e = r * 0.62; return [x + e * Math.cos(a) - q * Math.sin(a), y + e * Math.sin(a) + q * Math.cos(a), z + 0.5 + t * (top - z - 0.5)]; }), { width: 2.4, opacity: 0.95, color: '#cfe0fb' }); });
  s.box(x + 5.6, y + 5.1, 0.5, 0.5, 0, 15, c.blue, { opacity: 0.55 });
  s.box(x - 6, y - 5.5, 12.1, 11.1, 15, 15.6, c.blue, { opacity: 0.6 });
  // The old lock, open, and the new one
  slab(s, -14, 2, 10, 7, 0.9, c.deep); padlock(s, -12.4, 3.6, 6.8, c.steel, { z: 0.9, open: true });
  slab(s, 1, 1.4, 13, 9, 0.9, c.deep); padlock(s, 2.6, 3.8, 9.8, c.red, { z: 0.9 });
  // Circuit lines that lead to the new lock
  for (const i of range(7)) { const u = 2.2 + i * 1.7; s.line([[u, 9.4, 0.91], [u, 10.4, 0.91], [u, 10.41, 0.02], [u, 11.2 + (i % 3) * 0.9, 0.02]], { color: '#8ab8ff', width: 2.4, opacity: 0.85 }); s.flat(lift(circle(u, 11.2 + (i % 3) * 0.9, 0.24, 20), 0.03), '#cfe0fb'); }
  for (const i of range(4)) { const v = 3 + i * 1.9; s.line([[14, v, 0.02], [14.7 + (i % 2) * 0.7, v, 0.02]], { color: '#8ab8ff', width: 2.4, opacity: 0.85 }); s.flat(lift(circle(14.7 + (i % 2) * 0.7, v, 0.24, 20), 0.03), '#cfe0fb'); }
  s.arrow([-3.6, 6, 0.02], [0, 6, 0.02], { color: '#ffffff', width: 5, head: 0.8 });
  return s.render({ margin: 75 });
}
