import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';

// A RAID 5 set of four drives, drawn as stacks of platters. The parity slice moves from drive to drive,
// and the fourth drive, a replacement, is being filled again from the other three.
export default function () {
  const s = new Scene();
  const R = 3.3, H = 2.3, GAP = 0.55, base = 1.6;
  const at = range(4).map((i) => [i * 8.4, -i * 3.2]);
  s.floor(-6, -17, 37, 24);
  s.shadow(lift(rect(-3.2, -12.6, 33, 17), 0), 0.35);
  const slice = (x, y, row, parity) => {
    const z = base + (3 - row) * (H + GAP), color = parity ? c.pale : c.blue;
    s.cone(x, y, R, z, R, z + H, color);
    s.line(lift(circle(x, y, R * 0.66), z + H + 0.01), { close: true, color: parity ? c.deep : c.pale, width: 2, opacity: 0.8 });
    s.line(lift(circle(x, y, 0.6), z + H + 0.02), { close: true, color: c.navy, width: 3, opacity: 0.9 });
  };
  // Back drives first. Row 0 is the top stripe; drive 3 - row holds its parity.
  for (const i of [3, 2, 1, 0]) {
    const [x, y] = at[i], lost = i === 3;
    s.shadow(lift(circle(x + 0.8, y + 0.8, R + 0.5), 0.01), 0.6);
    s.cone(x, y, R + 0.6, 0, R + 0.6, 1.1, lost ? c.red : c.steel);
    for (const row of [3, 2, 1, 0]) {
      if (lost && row < 2) continue;
      slice(x, y, row, row === 3 - i);
    }
    if (lost) {
      const top = base + 4 * (H + GAP) - GAP;
      for (const z of [base + 2 * (H + GAP), base + 2 * (H + GAP) + H, base + 3 * (H + GAP), top]) s.line(lift(circle(x, y, R), z), { close: true, color: c.red, width: 3, dash: '9 7', opacity: 1 });
      for (const a of [-Math.PI / 4, (3 * Math.PI) / 4]) s.line([[x + R * Math.cos(a), y + R * Math.sin(a), base + 2 * (H + GAP)], [x + R * Math.cos(a), y + R * Math.sin(a), top]], { color: c.red, width: 3, dash: '9 7', opacity: 1 });
    }
  }
  // Data from each surviving drive flows to the replacement
  const top = base + 4 * (H + GAP) - GAP, [lx, ly] = at[3];
  for (const i of [0, 1, 2]) {
    const [x, y] = at[i], rise = 4 + (2 - i) * 2.6;
    const path = range(33).map((k) => { const t = k / 32, m = 1 - t; const p0 = [x, y, top + 0.2], p1 = [x, y, top + rise], p2 = [lx, ly, top + rise], p3 = [lx + (i - 1) * 0.9, ly - (i - 1) * 0.35, top + 0.6]; return p0.map((_, j) => m ** 3 * p0[j] + 3 * m * m * t * p1[j] + 3 * m * t * t * p2[j] + t ** 3 * p3[j]); });
    s.line(path.slice(0, -1), { color: c.red, width: 5, opacity: 1 });
    s.arrow(path.at(-4), path.at(-1), { width: 5, head: 0.9 });
    s.ball([x, y, top + 0.3], 0.45, c.red);
  }
  return s.render({ margin: 60, shift: [30, 20] });
}
