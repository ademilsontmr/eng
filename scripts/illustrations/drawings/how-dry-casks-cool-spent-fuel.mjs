import { Scene, circle, lift, palette as c, range, shade } from '../iso.mjs';

// A dry cask cut in half on its concrete pad. Cool air enters at the bottom vents, rises between
// the concrete and the sealed canister of fuel, and leaves warm near the top.
export default function () {
  const s = new Scene(), Q = Math.SQRT1_2;
  // u runs to the right along the cut, v comes towards the viewer, z goes up
  const at = (u, v, z) => [(u + v) * Q, (v - u) * Q, z];
  const face = (u0, u1, z0, z1, color, v = 0, n = [Q, Q, 0]) => s.panel([at(u0, v, z0), at(u1, v, z0), at(u1, v, z1), at(u0, v, z1)], shade(color, n), 0.85);
  const back = (R, t) => [R * Math.cos(t), -R * Math.sin(t)];
  // The curved wall seen from inside, on the far half
  const inside = (R, z0, z1, color, N = 36) => {
    for (const i of range(N)) {
      const [t0, t1] = [(i / N) * Math.PI, ((i + 1) / N) * Math.PI], tm = (t0 + t1) / 2, nu = -Math.cos(tm), nv = Math.sin(tm);
      const fill = shade(color, [(nu + nv) * Q, (nv - nu) * Q, 0]);
      s.raw(`<path d="${s.path([at(...back(R, t0), z0), at(...back(R, t1), z0), at(...back(R, t1), z1), at(...back(R, t0), z1)])}" fill="${fill}" stroke="${fill}" stroke-width=".9" vector-effect="non-scaling-stroke"/>`);
    }
    for (const z of [z0, z1]) s.line(range(N + 1).map((i) => at(...back(R, (i / N) * Math.PI), z)), { width: 1.4, opacity: 0.7 });
  };
  const half = (R, z, n = 48) => range(n + 1).map((i) => at(...back(R, (i / n) * Math.PI), z));
  const RO = 6, RI = 4.5, RC = 3.4, TOP = 15.4;

  s.floor(-15, -15, 30, 30);
  // A second, closed cask further back on the pad
  {
    const [x, y] = at(14, -7, 0);
    s.shadow(lift(circle(x + 0.6, y + 0.6, 4.2), 0.01), 0.55);
    s.cone(x, y, 4, 0, 4, 10.4, c.steel);
    s.cone(x, y, 4.15, 10.4, 4.15, 11.3, c.pale);
    for (const z of [0.5, 9.2]) for (const a of [15, 75]) {
      const ring = (d, h) => { const t = ((a + d) * Math.PI) / 180; return [x + 4.02 * Math.cos(t), y + 4.02 * Math.sin(t), h]; };
      s.panel([ring(-9, z), ring(9, z), ring(9, z + 0.8), ring(-9, z + 0.8)], '#0a2247', 0.8);
    }
  }
  s.shadow(lift(circle(0.5, 0.5, RO + 0.4), 0.01), 0.6);

  // Concrete shell: its inner steel lining, then the base
  inside(RI, 0.6, TOP, c.steel);
  s.panel(half(RI, 0.6), shade(c.steel, [0, 0, 1]), 0.6);
  face(-RO, RO, 0, 0.6, c.pale);

  // Pedestal under the canister
  face(-2.3, 2.3, 0.6, 2.2, c.blue);

  // Canister, cut open: far wall, floor, fuel
  inside(RC, 2.2, 13.6, c.deep);
  s.panel(half(RC, 2.6), shade(c.steel, [0, 0, 1]), 0.6);
  const rows = [[-2.35, [-1.5, 0, 1.5]], [-1.25, [-2.25, -0.75, 0.75, 2.25]], [-0.15, [-2.25, -0.75, 0.75, 2.25]]];
  for (const [v, us] of rows) for (const u of us) {
    face(u - 0.58, u + 0.58, 3, 12, c.steel, v);
    for (const d of [-0.36, -0.12, 0.12, 0.36]) s.line([at(u + d, v + 0.01, 3.4), at(u + d, v + 0.01, 11.6)], { color: '#ffd0d5', width: 1.8, opacity: 0.95 });
    for (const z of [3.4, 5.5, 7.5, 9.5, 11.6]) s.line([at(u - 0.58, v + 0.02, z), at(u + 0.58, v + 0.02, z)], { color: c.navy, width: 2.2, opacity: 0.9 });
  }
  // Canister walls, bottom and welded lid, where they are cut
  for (const e of [-1, 1]) face(Math.min(e * RC, e * (RC - 0.32)), Math.max(e * RC, e * (RC - 0.32)), 2.2, 13.6, c.pale);
  face(-RC, RC, 2.2, 2.65, c.pale);
  face(-RC, RC, 12.75, 13.6, c.pale);
  s.panel(half(RC, 13.6), shade(c.pale, [0, 0, 1]), 0.8);

  // Concrete walls where they are cut, with the openings for air
  for (const e of [-1, 1]) {
    const [a, b] = [Math.min(e * RI, e * RO), Math.max(e * RI, e * RO)];
    face(a, b, 2.4, 13.6, c.pale);
    face(a, b, 0.6, 0.85, c.pale);
    // Short posts in the inlet: air goes round them
    for (const k of [0.4, 0.85, 1.3]) face(e * (RI + k) - 0.09, e * (RI + k) + 0.09, 0.85, 2.4, c.blue);
  }
  // Lid, resting above the top openings
  for (const e of [-1, 1]) face(Math.min(e * RI, e * RO), Math.max(e * RI, e * RO), 14.9, TOP, c.pale);
  face(-RO, RO, TOP, TOP + 1.3, c.pale);
  const lid = half(RO, TOP + 1.3);
  s.panel(lid, shade(c.pale, [0, 0, 1]), 0.9);
  s.line(half(RO - 1, TOP + 1.31), { width: 1.4, opacity: 0.5 });
  // Bolts around the rim and two lifting points
  for (const i of range(9)) s.solid(circle(...at(...back(RO - 0.5, ((i + 0.5) / 9) * Math.PI), 0).slice(0, 2), 0.22, 16), TOP + 1.3, TOP + 1.5, c.steel);
  for (const u of [-2.6, 2.6]) s.solid(circle(...at(u, -2.2, 0).slice(0, 2), 0.5, 24), TOP + 1.3, TOP + 1.7, c.blue);

  // Air: cool in at the bottom, warm up and out near the top
  const cool = { color: '#8fd0ff', width: 7, head: 0.75 }, warm = { color: c.red, width: 7, head: 0.75 };
  for (const e of [-1, 1]) {
    s.arrow(at(e * 9.4, 0.3, 1.6), at(e * 6.6, 0.3, 1.6), cool);
    s.line([at(e * 6.6, 0.3, 1.6), at(e * 4, 0.3, 1.6), at(e * 3.95, 0.3, 2.6)], { color: '#8fd0ff', width: 7, opacity: 1 });
    for (const [z0, z1] of [[2.7, 5], [6, 8.3], [9.3, 11.6]]) s.arrow(at(e * 3.95, 0.3, z0), at(e * 3.95, 0.3, z1), warm);
    s.line([at(e * 3.95, 0.3, 12.5), at(e * 3.95, 0.3, 14.25), at(e * 5, 0.3, 14.25)], { ...warm, opacity: 1 });
    s.arrow(at(e * 5, 0.3, 14.25), at(e * 8.6, 0.3, 14.25), warm);
  }
  return s.render({ margin: 55 });
}
