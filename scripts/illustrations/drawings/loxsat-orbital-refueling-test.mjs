import { Scene, circle, lift, palette as c, project, range, rect } from '../iso.mjs';

// A small spacecraft with two tanks cut open: cold liquid floats without gravity, a pump moves it
// through a cooler and back as a spray, a camera looks inside and solar panels give the power.
export default function () {
  const s = new Scene();
  s.floor(-22, -22, 44, 44);
  s.shadow(lift(rect(-8, -8, 17, 17), 0.01), 0.55);

  // Solar panel behind, then the body of the spacecraft
  const wing = (x, y, w, d) => {
    s.box(x, y, w, d, 4.1, 4.4, c.blue);
    for (const i of range(5)) { const u = x + ((i + 1) * w) / 6; s.line([[u, y, 4.41], [u, y + d, 4.41]], { opacity: 0.55 }); }
    s.line([[x, y + d / 2, 4.41], [x + w, y + d / 2, 4.41]], { opacity: 0.55 });
  };
  wing(-20.5, 1, 11, 6);
  s.box(-9.5, 3.5, 2.5, 0.8, 4.1, 4.4, c.steel);
  s.cone(0, 0, 3.2, 0.6, 2, 2.4, c.deep);
  s.box(-7, -7, 14, 14, 2.4, 5, c.steel);
  for (const u of [-3.5, 0, 3.5]) { s.line([[u, 7.01, 2.7], [u, 7.01, 4.7]], { opacity: 0.6 }); s.line([[7.01, u, 2.7], [7.01, u, 4.7]], { opacity: 0.6 }); }

  // Drawing in the plane of the picture: X to the right, Y down, from the centre of a tank
  const sphere = (x, y, z, r) => {
    const R = r * 1.2247, [cx, cy] = project([x, y, z]);
    s.cone(x, y, r * 0.55, 5, r * 0.4, z - r * 0.8, c.deep);
    s.ball([x, y, z], r, c.pale);
    s.path([[x, y, z + R + 0.3]], false); // the ball is larger than r: keep all of it inside the picture
    const P = (X, Y) => `${(cx + X * R).toFixed(3)} ${(cy + Y * R).toFixed(3)}`;
    const disc = (X, Y, q, fill, extra = '') => s.raw(`<circle cx="${(cx + X * R).toFixed(3)}" cy="${(cy + Y * R).toFixed(3)}" r="${(q * R).toFixed(3)}" fill="${fill}" ${extra}/>`);
    const blob = (d) => s.raw(`<path d="${d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, X, Y) => P(+X, +Y))}" fill="${c.red}" stroke="#ffd3d8" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`);
    disc(0, 0, 0.84, '#0b2a58', 'stroke="#f2f7ff" stroke-width="2.5" vector-effect="non-scaling-stroke"');
    return { disc, blob, P, R, cx, cy };
  };

  // Large tank at the back
  const big = sphere(-1.6, -2.2, 12.2, 5.6);
  // Liquid clings to the wall and floats in drops
  big.blob('M -0.81,0.2 C -0.55,0.05 -0.42,0.42 -0.15,0.4 C 0.12,0.38 0.2,0.12 0.45,0.2 C 0.62,0.26 0.6,0.45 0.71,0.44 C 0.55,0.72 0.3,0.83 0,0.83 C -0.42,0.83 -0.72,0.56 -0.81,0.2 Z');
  big.blob('M 0.5,-0.66 C 0.66,-0.55 0.78,-0.36 0.81,-0.2 C 0.62,-0.14 0.66,-0.35 0.52,-0.4 C 0.36,-0.47 0.38,-0.6 0.5,-0.66 Z');
  for (const [X, Y, q] of [[-0.52, -0.16, 0.12], [0.36, -0.08, 0.085], [-0.2, 0.14, 0.05], [0.58, 0.1, 0.045]]) { big.disc(X, Y, q, c.red, 'stroke="#ffd3d8" stroke-width="1.5" vector-effect="non-scaling-stroke"'); big.disc(X - q * 0.3, Y - q * 0.3, q * 0.28, '#ffd3d8'); }
  // Spray bar from the top, with its droplets
  const stroke = (a, b, w, color) => s.raw(`<path d="M${big.P(...a)}L${big.P(...b)}" stroke="${color}" stroke-width="${w * big.R}" fill="none"/>`);
  stroke([0.02, -0.83], [0.02, -0.12], 0.085, c.pale);
  for (const Y of [-0.62, -0.42, -0.22]) for (const side of [-1, 1]) for (const i of [1, 2, 3]) big.disc(0.02 + side * (0.05 + i * 0.075), Y + i * i * 0.012, 0.028 - i * 0.004, '#ff8a96');
  // Camera looking across the tank
  stroke([-0.72, -0.43], [-0.52, -0.52], 0.17, c.steel);
  big.disc(-0.5, -0.53, 0.095, c.blue, 'stroke="#f2f7ff" stroke-width="1.5" vector-effect="non-scaling-stroke"');
  big.disc(-0.5, -0.53, 0.04, '#06203f');

  // Cold finger from the cooler to the large tank
  s.tube([[3.4, -4.4, 6.4], [2.4, -4.6, 9.5], [0.8, -3.8, 11]], 0.3, c.pale);

  // Small tank in front, to the right
  const small = sphere(3.6, -3.4 + 4.4, 9.2, 3.1);
  small.blob('M -0.78,0.3 C -0.45,0.18 -0.25,0.5 0.05,0.45 C 0.35,0.4 0.5,0.2 0.79,0.29 C 0.66,0.65 0.35,0.83 0,0.83 C -0.36,0.83 -0.66,0.63 -0.78,0.3 Z');
  for (const [X, Y, q] of [[-0.25, -0.3, 0.15], [0.35, -0.1, 0.09]]) small.disc(X, Y, q, c.red, 'stroke="#ffd3d8" stroke-width="1.5" vector-effect="non-scaling-stroke"');

  // Pump and cooler on the deck, and the pipes between them
  const pipe = (pts) => s.tube(pts, 0.34, c.red);
  pipe([[-4.6, 1.6, 8.4], [-5.2, 3.6, 6], [-4.2, 4.8, 6], [-1.4, 4.8, 6]]);
  s.solid(circle(-0.4, 4.8, 1.3), 5, 6.8, c.blue);
  s.solid(circle(-0.4, 4.8, 0.65), 6.8, 7.5, c.pale);
  pipe([[0.8, 4.8, 6], [2.6, 5, 6], [3.6, 4.2, 6.8], [3.6, 2.6, 7.4]]);
  // Cooler with its cold finger and radiator fins
  s.box(3.4, -6.4, 3.2, 3.6, 5, 7.6, c.deep);
  for (const i of range(6)) s.box(3.5 + i * 0.52, -6.4, 0.2, 3.6, 7.6, 9, c.pale, { lines: 0.5 });

  // Antenna on the front corner and the near solar panel
  s.box(-6.2, 5.8, 0.25, 0.25, 5, 7.4, c.steel);
  s.ball([-6.07, 5.92, 7.6], 0.35, c.pale);
  s.box(9.5 - 2.5, -1, 2.5, 0.8, 4.1, 4.4, c.steel);
  wing(9.5, -4, 11, 6);
  return s.render({ margin: 50 });
}
