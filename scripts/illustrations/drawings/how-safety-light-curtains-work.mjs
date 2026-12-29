import { Scene, circle, lift, palette as c, range, rect } from '../iso.mjs';
import { rounded } from '../parts.mjs';

// A press on the left of the floor, a light curtain standing well in front of it, and a hand that
// breaks one beam. The red beam and the red floor arrow (the safety distance) are the point.
export default function () {
  const s = new Scene();
  s.floor(-17, -12, 37, 24);
  // Press: bed, two columns, crown, ram and die, open towards +x
  s.shadow(lift(rect(-13.5, -8.5, 10, 17), 0), 0.6);
  s.box(-14, -9, 10, 16, 0, 4.2, c.deep);
  s.box(-13.5, -8.5, 4, 3, 4.2, 17, c.blue);
  s.box(-13.5, 3.5, 4, 3, 4.2, 17, c.blue);
  s.box(-8.5, -4, 4, 6, 4.2, 5.4, c.steel); // lower die
  s.box(-7.6, -2.6, 2.2, 3.2, 5.4, 5.8, c.pale); // workpiece
  s.cone(-6.5, -1, 0.9, 11.4, 0.9, 17, c.steel); // ram rod
  s.box(-8.5, -4, 4, 6, 9.6, 11.4, c.steel); // upper die
  s.box(-14, -9, 10, 16, 17, 20.2, c.blue);
  s.solid(circle(-1, 18.6, 1.1, 32), -4, -3.6, c.pale, { plane: 'x' });

  // Safety distance on the floor, from the die to the plane of light
  const X = 7;
  s.arrow([-1, 9.4, 0.05], [X, 9.4, 0.05], { color: c.red, width: 7, head: 1.2 });
  s.arrow([3, 9.4, 0.05], [-4, 9.4, 0.05], { color: c.red, width: 7, head: 1.2 });
  s.line([[-4, 2.2, 0.05], [-4, 10.6, 0.05]], { dash: '8 7', width: 2.5 });
  s.line([[X, 5, 0.05], [X, 10.6, 0.05]], { dash: '8 7', width: 2.5 });

  const post = (y) => {
    s.shadow(lift(rect(X - 0.9, y - 0.6, 2.8, 2.4), 0), 0.6);
    s.box(X - 1.4, y - 1.4, 2.8, 2.8, 0, 0.7, c.deep);
    s.box(X - 0.8, y - 0.8, 1.6, 1.6, 0.7, 14.5, c.pale);
    s.box(X - 0.8, y - 0.8, 1.6, 1.6, 14.5, 15.3, c.deep);
  };
  const zs = range(9).map((i) => 2.2 + i * 1.45), hit = 4;
  post(-8);
  // Lenses and beams from the far post to the near post
  zs.forEach((z, i) => {
    if (i === hit) return;
    s.line([[X, -7.2, z], [X, 6.2, z]], { color: '#9fd0ff', width: 4, opacity: 0.95 });
  });
  // The broken beam stops at the hand
  s.line([[X, -7.2, zs[hit]], [X, -1.2, zs[hit]]], { color: c.red, width: 9, opacity: 1 });
  s.line([[X, -1.2, zs[hit]], [X, 6.2, zs[hit]]], { color: c.red, width: 4, opacity: 0.8, dash: '6 12' });

  // Arm and gloved hand coming from the right, through the plane of light
  const hz = zs[hit], side = { plane: 'y' };
  s.tube([[17, -0.6, hz - 1.4], [10.4, -0.6, hz - 0.1]], 2.1, c.deep);
  s.tube([[10.8, -0.6, hz - 0.15], [9.4, -0.6, hz]], 1.8, c.navy);
  s.solid(rounded(6.6, hz - 1, 3, 2, 0.8), -1.7, 0.4, c.steel, side);
  for (const [y, len] of [[-1.5, 2.3], [-0.85, 2.7], [-0.2, 2.6], [0.45, 2.1]]) s.tube([[6.9, y, hz + 0.45], [6.9 - len, y, hz + 0.2]], 0.55, c.steel);
  s.tube([[8.6, 0.4, hz - 0.3], [6.9, 1.2, hz - 0.9]], 0.7, c.steel);

  post(7);
  for (const z of zs) {
    s.panel([[X - 0.35, 7.81, z - 0.3], [X + 0.35, 7.81, z - 0.3], [X + 0.35, 7.81, z + 0.3], [X - 0.35, 7.81, z + 0.3]], '#0d2f60');
  }
  return s.render({ margin: 110 });
}
