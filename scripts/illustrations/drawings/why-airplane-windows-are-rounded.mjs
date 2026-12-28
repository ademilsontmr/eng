import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';
import { rounded } from '../parts.mjs';

// A piece of cabin with rounded windows. Red lines show the stress in the skin as it parts around one of them.
export default function () {
  const s = new Scene(), X = { plane: 'x' }, R = 8, Z = 9.2, L = 13;
  s.floor(-16, -11, 32, 24);
  s.shadow(lift(rect(-L + 1, -6, 2 * L, 15), 0), 0.6);
  for (const x of [-9, 6]) s.box(x, -3.4, 2.4, 8, 0, 2.6, c.deep);
  // Outer skin as one tube, the cut end, then the inside: floor and hold
  const lines = 0.35;
  s.solid(circle(0, Z, R, 120), -L, L, c.pale, { ...X, lines });
  s.solid(circle(0, Z, R, 120), L, L + 0.3, c.blue, X);
  s.panel(circle(0, Z, R - 0.75, 96).map(([y, z]) => [L + 0.31, y, z]), '#0d2f60', 0.8);
  const w = Math.sqrt((R - 0.75) ** 2 - 1.8 ** 2);
  s.panel([[L + 0.32, -w, Z - 1.8], [L + 0.32, w, Z - 1.8], [L + 0.32, w - 0.25, Z - 2.4], [L + 0.32, -w + 0.25, Z - 2.4]], c.steel);
  for (const y of [-5.4, -3, 1.6, 4]) { s.panel(rounded(y, Z - 1.6, 1.6, 0.8, 0.3).map(([a, b]) => [L + 0.33, a, b]), '#4d8cf0'); s.panel(rounded(y + 0.05, Z - 0.7, 1.5, 2.2, 0.4).map(([a, b]) => [L + 0.33, a, b]), '#7fb0ff'); }
  for (const i of range(16)) { const a = (i * Math.PI) / 8; s.line([[L + 0.32, (R - 0.75) * Math.cos(a), Z + (R - 0.75) * Math.sin(a)], [L + 0.32, (R - 0.05) * Math.cos(a), Z + (R - 0.05) * Math.sin(a)]], { opacity: 0.6 }); }
  // On the curved side: u along the cabin, v up the skin
  const on = ([u, v], out = 0.03) => { const a = 0.32 + v / R; return [u, (R + out) * Math.cos(a), Z + (R + out) * Math.sin(a)]; };
  for (const u of [-10.4, -5.2, 0, 5.2, 10.4].map((q) => q + 2.6)) if (u < 12) s.line(range(31).map((i) => on([u, -5.5 + i * 0.42])), { opacity: 0.45, width: 1.4 });
  const HW = 1.35, HH = 1.95;
  for (const u of [-10.4, -5.2, 0, 5.2, 10.4]) {
    s.panel(rounded(u - HW - 0.35, -HH - 0.35, 2 * HW + 0.7, 2 * HH + 0.7, 1.5).map((p) => on(p)), '#a9c3ea', 0.9);
    s.panel(rounded(u - HW, -HH, 2 * HW, 2 * HH, 1.2).map((p) => on(p, 0.05)), '#0d2f60', 0.9);
    s.flat([[u - 0.7, -1.2], [u - 0.2, -1.2], [u + 0.75, 1.3], [u + 0.25, 1.3]].map((p) => on(p, 0.06)), '#ffffff', 0.22);
  }
  // The skin is stretched up and down here, so the lines run that way and crowd beside the window
  for (const k of [-1, 1]) for (const i of range(3)) s.line(range(49).map((n) => { const v = -5 + (n / 48) * 10, far = 0.35 + i * 0.75, near = HW + 0.62 + i * 0.36; return on([k * (far + (near - far) * Math.exp(-((v / 2.7) ** 4))), v], 0.08); }), { color: '#f0384b', width: 5, opacity: 1 });
  return s.render({ margin: 65 });
}
