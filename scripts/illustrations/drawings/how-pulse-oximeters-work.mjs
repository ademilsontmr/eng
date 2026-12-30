import { Scene, curve, circle, lift, link, palette as c, range, rect } from '../iso.mjs';
import { rounded } from '../parts.mjs';

// A finger in a clip sensor, cut along its length: a red and an infrared LED shine down through the fingertip to one detector.
export default function () {
  const s = new Scene(), Y = { plane: 'y' };
  s.floor(-22, -17, 38, 27);
  s.shadow(lift(rect(-14, -3.5, 22, 6), 0), 0.55);
  // Monitor with the pulse wave, behind
  s.shadow(lift(rect(-1, -12.5, 10, 3.5), 0), 0.5);
  s.box(-2, -13, 10, 2, 0, 8.2, c.steel);
  const front = -10.98;
  s.panel([[-1.2, front, 1], [7.2, front, 1], [7.2, front, 7.3], [-1.2, front, 7.3]], '#0a2247', 0.8);
  const beat = (i) => { const t = (i / 45) % 1, v = t < 0.18 ? t / 0.18 : Math.max(0, 1 - (t - 0.18) / 0.82) ** 1.6 + 0.2 * Math.exp(-(((t - 0.52) / 0.07) ** 2)); return 2.4 + 3.6 * v; };
  s.line(range(136).map((i) => [-0.6 + (i / 135) * 7.2, front + 0.02, beat(i)]), { color: c.red, width: 4, opacity: 1 });
  // Foot that holds the lower jaw
  s.box(-1, -2.2, 3.5, 2.2, 0, 1.6, c.deep);

  // The clip: two jaws joined by a hinge, drawn as the back half
  const upper = [[-9.2, 10.2], [-7, 11], [-3.4, 10.4], [-2.4, 11.6], [6, 11.6], [7, 10.6], [6.4, 9], [-2, 9], [-6.4, 9.4]];
  const lower = [[-9.2, 2.6], [-6.4, 3.4], [-2, 3.5], [6, 3.6], [7, 2.4], [6, 1.6], [-2.4, 1.6], [-3.4, 2.4], [-7, 1.6]];

  s.solid(lower, -3.6, 0.04, c.blue, Y);
  // Finger: side view, cut down the middle, the nail on top
  const skin = [...curve([-13, 9.3], [-9, 9.6], [-7, 8.5], [-4, 8.6]), ...curve([-4, 8.6], [-1, 8.9], [3, 8.7], [6, 8.1]), ...curve([6, 8.1], [9.6, 7.4], [9.4, 3.9], [5.6, 3.8]), ...curve([5.6, 3.8], [2, 3.6], [-2, 3.5], [-5, 3.9]), ...curve([-5, 3.9], [-8, 3.3], [-10, 2.8], [-13, 2.8])];
  s.solid(skin, -3.2, 0, c.pale, Y);
  const face = (pts, fill, lines = 0.6, y = 0.02) => s.panel(pts.map(([x, z]) => [x, y, z]), fill, lines);
  // Nail
  s.solid([...curve([2.2, 8.65], [4, 9.15], [6.5, 8.8], [8.1, 7.75]), ...curve([8.1, 7.75], [6.5, 7.9], [4, 8.2], [2.2, 8.3])], -2.6, 0.01, '#ffffff', Y);
  // Bones of the last two segments
  for (const [a, b] of [[[-13, 6.3, 0.95], [-5.6, 6.2, 0.7]], [[-4.4, 6.25, 0.85], [0.6, 6.3, 0.42]], [[1.6, 6.3, 0.55], [5.6, 6.4, 0.36]]]) face(link(a, b), '#a9c3ea', 0.8);

  s.solid(upper, -3.6, 0.04, c.blue, Y);
  // Light: red and infrared, down through the fingertip to the detector
  const Yf = 0.08, top = 9.45, low = 3.15, violet = '#6a4fd8';
  s.flat([[0.2, Yf, top], [1.6, Yf, top], [3.6, Yf, low], [0.9, Yf, low]], c.red, 0.38);
  s.flat([[2.8, Yf, top], [4.2, Yf, top], [3.6, Yf, low], [0.9, Yf, low]], violet, 0.34);
  for (const [a, b] of [[0.4, 1.2], [0.9, 2.2], [1.4, 3.2]]) s.line([[a, Yf, top], [b, Yf, low]], { color: c.red, width: 2.8, opacity: 1 });
  for (const [a, b] of [[3, 1.3], [3.5, 2.3], [4, 3.3]]) s.line([[a, Yf, top], [b, Yf, low]], { color: violet, width: 2.8, opacity: 1, dash: '9 6' });
  // Artery along the finger: it swells with each beat
  const artery = [...curve([-13, 0.1, 4.2], [-9, 0.1, 4.3], [-6, 0.1, 5.1], [-3, 0.1, 4.9]), ...curve([-3, 0.1, 4.9], [0, 0.1, 4.6], [3, 0.1, 4.7], [6.4, 0.1, 5.4])];
  s.line(artery, { color: c.red, width: 13, opacity: 1 });
  for (const dz of [-0.55, 0.55]) s.line(artery.slice(38).map(([x, y, z]) => [x, y, z + dz]), { color: c.red, width: 2, opacity: 1, dash: '5 6' });
  // Two LEDs in the upper jaw, the detector in the lower one
  const led = (x, color) => { face(rounded(x - 0.95, 9.4, 1.9, 1.7, 0.4), '#0a2247', 0.9, 0.1); face(circle(x, 10.2, 0.6, 32), color, 0.9, 0.12); };
  led(0.9, c.red);
  led(3.5, violet);
  face(rounded(0.2, 1.9, 4.1, 1.5, 0.3), '#0a2247', 0.9, 0.1);
  face(rect(0.6, 2.75, 3.3, 0.42), '#ffffff', 0.9, 0.12);
  // Cable to the monitor
  s.tube(curve([-1, -3, 11.6], [-2, -5, 16], [-7, -10, 9], [-2, -12, 6]), 0.4, c.steel);
  return s.render({ margin: 80 });
}
