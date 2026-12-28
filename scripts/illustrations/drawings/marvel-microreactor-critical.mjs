import { Scene, circle, lift, palette as c, range, shade } from '../iso.mjs';

// A small reactor vessel cut open: fuel rods with five empty places, the central absorber rod
// pulled out, and four control drums with their absorbing third turned away from the core.
export default function () {
  const s = new Scene(), H = 9, R = 8.2;
  s.floor(-14, -14, 28, 28);
  s.shadow(lift(circle(0.6, 0.6, R + 1.2), 0.01), 0.55);
  s.solid(circle(0, 0, R + 0.5), 0, 0.7, c.deep);
  s.solid(circle(0, 0, R), 0.7, 1.3, c.steel);

  // Back half of the vessel wall, seen from inside
  const rad = (d) => (d * Math.PI) / 180, at = (d, r, z) => [r * Math.cos(rad(d)), r * Math.sin(rad(d)), z];
  const arc = range(61).map((i) => 135 + i * 3);
  for (let i = 0; i < 60; i++) {
    const a = arc[i], b = arc[i + 1], m = rad((a + b) / 2), n = [-Math.cos(m), -Math.sin(m), 0];
    const fill = shade(c.blue, n);
    s.raw(`<path d="${s.path([at(a, R, 1.3), at(b, R, 1.3), at(b, R, H), at(a, R, H)])}" fill="${fill}" stroke="${fill}" stroke-width=".8" vector-effect="non-scaling-stroke"/>`);
  }
  for (const z of [1.3, 4, 6.8]) s.line(arc.map((d) => at(d, R, z)), { opacity: 0.35 });
  // The cut wall has thickness
  for (let i = 0; i < 60; i++) s.flat([at(arc[i], R, H), at(arc[i + 1], R, H), at(arc[i + 1], R + 0.5, H), at(arc[i], R + 0.5, H)], c.pale);
  s.line(arc.map((d) => at(d, R, H)), { width: 1.6 });
  s.line(arc.map((d) => at(d, R + 0.5, H)), { width: 1.6 });
  for (const d of [135, 315]) s.panel([at(d, R, 0.7), at(d, R + 0.5, 0.7), at(d, R + 0.5, H), at(d, R, H)], c.pale, 0.9);

  // Control drums: reflector, with the absorbing third (dark) facing outward
  const drum = (d) => {
    const [x, y] = at(d, 6.1, 0), r = 1.55, top = 7;
    s.solid(circle(x, y, r, 60), 1.3, top, c.pale);
    const out = range(25).map((i) => d - 60 + i * 5);
    const p = (a, rr, z) => [x + rr * Math.cos(rad(a)), y + rr * Math.sin(rad(a)), z];
    for (let i = 0; i < 24; i++) {
      const m = rad(out[i] + 2.5), n = [Math.cos(m), Math.sin(m), 0];
      if (n[0] + n[1] <= 0) continue;
      const fill = shade(c.navy, n);
      s.raw(`<path d="${s.path([p(out[i], r + 0.02, 1.3), p(out[i + 1], r + 0.02, 1.3), p(out[i + 1], r + 0.02, top), p(out[i], r + 0.02, top)])}" fill="${fill}" stroke="${fill}" stroke-width=".9" vector-effect="non-scaling-stroke"/>`);
    }
    s.panel([...out.map((a) => p(a, r, top + 0.01)), ...[...out].reverse().map((a) => p(a, r * 0.5, top + 0.01))], c.navy, 0.9);
    s.solid(circle(x, y, 0.35, 24), top, top + 0.9, c.steel);
    s.solid(circle(x, y, 0.65, 32), top + 0.9, top + 1.4, c.blue);
  };
  drum(180); drum(270);

  // Core: 36 places around the central rod. Five stay empty.
  const G = 1.3, places = [];
  for (let q = -3; q <= 3; q++) for (let r = -3; r <= 3; r++) {
    if (Math.abs(q + r) > 3 || (!q && !r)) continue;
    places.push({ x: G * (q + r / 2), y: G * r * 0.8660254, key: `${q},${r}` });
  }
  const empty = new Set(['3,0', '0,3', '-3,3', '2,1', '1,2']);
  s.solid(circle(0, 0, 4.7), 1.3, 2, c.deep);
  for (const { x, y } of places) s.flat(lift(circle(x, y, 0.52, 24), 2.01), '#06203f');
  const centre = { x: 0, y: 0, absorber: true };
  for (const rod of [...places, centre].sort((a, b) => a.x + a.y - b.x - b.y)) {
    const { x, y, key } = rod;
    if (rod.absorber) {
      // Guide hole, and the absorbing rod pulled up out of it
      s.flat(lift(circle(0, 0, 0.55, 24), 2.02), '#06203f');
      s.solid(circle(0, 0, 0.45, 32), 6.2, 11.6, c.navy);
      s.solid(circle(0, 0, 0.62, 32), 11.6, 12.3, c.pale);
      s.arrow([-1.1, 1.1, 8.4], [-1.1, 1.1, 10.8], { color: c.pale, width: 4, head: 0.55 });
    } else if (!empty.has(key)) {
      s.solid(circle(x, y, 0.48, 28), 2, 6.1, c.red, { lines: 0.55 });
      s.solid(circle(x, y, 0.26, 20), 6.1, 6.5, c.steel, { lines: 0.6 });
    }
  }
  drum(0); drum(90);
  return s.render({ margin: 60 });
}
