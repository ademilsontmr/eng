import { Scene, circle, lift, palette as c, range } from '../iso.mjs';

// The same flange twice: on the left with round surfaces, on the right rebuilt from a few flat triangles.
const OUT = 6.6, BOSS = 4.4, BORE = 2.8, BASE = 2, TOP = 5;
const EDGE = { color: '#f2f7ff', width: 1.8, opacity: 0.95 };

export default function () {
  const s = new Scene();
  s.floor(-19, -19, 38, 38);
  flange(s, -6.8, 6.8, 144, false);
  flange(s, 6.8, -6.8, 12, true);
  return s.render({ margin: 40 });
}

function flange(s, x, y, n, mesh) {
  const ring = (r, z) => circle(x, y, r, n).map(([u, v]) => [u, v, z]);
  const next = (i) => (i + 1) % n;
  // Which side walls face the viewer
  const front = (i) => { const a = ((i + 0.5) / n) * 2 * Math.PI; return Math.cos(a) + Math.sin(a) > 0; };
  const walls = (r, z0, z1) => {
    const lo = ring(r, z0), hi = ring(r, z1);
    for (const i of range(n)) if (front(i)) { s.line([lo[i], hi[i]], EDGE); s.line([lo[next(i)], hi[next(i)]], EDGE); s.line([lo[i], hi[next(i)]], EDGE); s.line([lo[i], lo[next(i)]], EDGE); }
  };
  const face = (r0, r1, z) => {
    const a = ring(r0, z), b = ring(r1, z);
    for (const i of range(n)) { s.line([a[i], b[i]], EDGE); s.line([b[i], a[next(i)]], EDGE); }
    s.line(a, { ...EDGE, close: true });
  };
  s.shadow(lift(circle(x + 0.7, y + 0.7, OUT, n), 0), 0.65);
  s.solid(circle(x, y, OUT, n), 0, BASE, c.blue);
  if (mesh) { walls(OUT, 0, BASE); face(OUT, BOSS, BASE); }
  s.shadow(lift(circle(x + 0.5, y + 0.5, BOSS, n), BASE + 0.01), 0.45);
  s.solid(circle(x, y, BOSS, n), BASE, TOP, c.steel, { holes: [circle(x, y, BORE, n)] });
  // Inside of the bore, seen through its opening
  const id = `bore${n}`;
  s.raw(`<clipPath id="${id}"><path d="${s.path(ring(BORE, TOP))}"/></clipPath><g clip-path="url(#${id})">`);
  if (mesh) {
    const lo = ring(BORE, BASE), hi = ring(BORE, TOP);
    for (const i of range(n)) if (!front(i)) { s.line([lo[i], hi[i]], EDGE); s.line([lo[i], hi[next(i)]], EDGE); s.line([lo[i], lo[next(i)]], EDGE); }
  } else s.line(ring(BORE, BASE + 0.6), { ...EDGE, opacity: 0.5, close: true });
  s.raw('</g>');
  if (mesh) { walls(BOSS, BASE, TOP); face(BOSS, BORE, TOP); }
  // The point of the picture: the same hole, round in one file and many-sided in the other
  s.line(ring(BORE, TOP + 0.02), { color: c.red, width: 7, opacity: 1, close: true });
}
