import { Scene, lift, palette as c, part, range, rect } from './iso.mjs';
import { airliner } from './aerospace.mjs';
import { evCharging, windTurbine } from './articles.mjs';
import { mechanicalEngineering } from './engineering.mjs';
import { scanner } from './health.mjs';
import { industrialRobotics } from './robotics.mjs';
import { bimSoftware } from './software.mjs';
import { cloudDataCenters, semiconductors } from './technology.mjs';

// The front page: the site's subjects as nine plots of one campus, wired together.
export function campus() {
  const s = new Scene(), P = 16, G = 3, at = (i) => i * (P + G);
  const plots = [
    [0, 0, windTurbine, 0.42, 0.5, 0.5], [1, 0, bimSoftware, 0.62, 0, 0], [0, 1, cloudDataCenters, 0.56, 0.5, 0],
    [2, 0, evCharging, 0.5, 0, 0], [1, 1, industrialRobotics, 0.68, -2.6, 0.6], [0, 2, scanner, 0.46, -1, 0],
    [2, 1, mechanicalEngineering, 0.42, 1, 0.5], [1, 2, semiconductors, 0.46, 0, 0], [2, 2, airliner, 0.48, 1, -0.4],
  ];
  const E = 3 * P + 2 * G;
  s.shadow(lift(rect(1.5, 1.5, E, E), -2.4), 0.6);
  s.box(-1.5, -1.5, E + 3, E + 3, -2.2, -0.9, '#143a6e');
  // Wiring between the plots; the live line is red
  for (const i of range(3)) for (const j of range(3)) for (const [dx, dy] of [[1, 0], [0, 1]]) {
    if (i + dx > 2 || j + dy > 2) continue;
    for (const k of [-0.9, 0, 0.9]) {
      const a = [at(i) + (dx ? P : P / 2 + k), at(j) + (dy ? P : P / 2 + k), -0.88], b = [a[0] + dx * G, a[1] + dy * G, -0.88];
      s.line([a, b], { color: k ? '#8ab8ff' : c.red, width: k ? 2 : 4, opacity: k ? 0.7 : 1 });
    }
  }
  for (const [i, j, draw, k, dx, dy] of plots) {
    const x = at(i), y = at(j);
    s.box(x, y, P, P, -0.9, 0, (i + j) % 2 ? c.navy : c.deep, { lines: 0.55 });
    s.line(lift(rect(x + 0.6, y + 0.6, P - 1.2, P - 1.2), 0.01), { close: true, opacity: 0.25 });
    s.place(part(draw), [x + P / 2 + dx, y + P / 2 + dy, 0.02], k);
  }
  return s.render({ margin: 10, backdrop: false });
}
