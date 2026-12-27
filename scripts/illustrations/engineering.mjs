import { Scene, around, circle, gear, lift, onX, onY, palette as c, range, rect } from './iso.mjs';

// Two-stage gear reduction. The red pinion drives everything else.
export function mechanicalEngineering() {
  const s = new Scene(), m = 0.5;
  const B = [0, 0], dirA = 0.35, dirC = Math.PI + 0.75;
  const dA = ((14 + 38) * m) / 2, dC = ((14 + 30) * m) / 2;
  const A = [dA * Math.cos(dirA), dA * Math.sin(dirA)], C = [dC * Math.cos(dirC), dC * Math.sin(dirC)];
  const shaft = (p, r, z0, z1, color = c.steel) => s.solid(circle(...p, r), z0, z1, color);
  const plate = rect(-18.5, -14.5, 32, 27);
  s.shadow(lift(plate.map(([x, y]) => [x + 0.8, y + 0.8]), -1.8), 0.6);
  s.solid(plate, -1.4, 0, c.navy, { holes: [[-17, -13], [12, -13], [-17, 11], [12, 11]].map(([x, y]) => circle(x, y, 0.55, 40)) });
  for (const [p, r] of [[C, 2.4], [B, 2.8], [A, 2]]) {
    s.shadow(lift(circle(...p, r * 1.5), 0), 0.5);
    s.solid(circle(...p, r), 0, 0.9, c.deep);
  }
  s.shadow(lift(circle(0.6, 0.6, 10), 0), 0.55);
  s.shadow(lift(circle(C[0] + 1.2, C[1] + 1.2, 7.6), 0), 0.5);
  shaft(C, 1.05, 0.9, 5); shaft(B, 1.2, 0.9, 1.6); shaft(A, 0.9, 0.9, 1.4);
  // Large gear, lightened with round windows
  s.solid(gear(...B, 38, m, dirA + Math.PI / 38), 1.6, 3.4, c.blue, { holes: around(...B, 5.7, 6, 1.75, 0.2) });
  s.line(lift(circle(...B, 19 * m), 3.4), { dash: '10 7', opacity: 0.55, close: true });
  s.solid(circle(...B, 2.9), 3.4, 3.9, c.blue);
  // Red pinion, wider than the gear it drives
  s.solid(gear(...A, 14, m, dirA + Math.PI), 1.2, 3.9, c.red);
  s.solid(circle(...A, 1.6), 3.9, 4.4, c.red);
  // Second stage, one level up
  s.solid(gear(...C, 30, m, dirC + Math.PI + Math.PI / 30), 5, 6.7, c.pale, { holes: around(...C, 4.6, 5, 1.35, 0.5) });
  s.line(lift(circle(...C, 15 * m), 6.7), { dash: '10 7', opacity: 0.8, color: c.deep, close: true });
  s.solid(circle(...C, 2.3), 6.7, 7.3, c.pale);
  s.solid(gear(...B, 14, m, dirC), 3.9, 7.2, c.deep);
  shaft(C, 1.05, 7.3, 9.6); shaft(B, 1.2, 7.2, 9.6); shaft(A, 0.9, 4.4, 8.4);
  for (const [p, z] of [[C, 9.6], [B, 9.6], [A, 8.4]]) s.line([[...p, z], [...p, z + 3.2]], { dash: '16 6 3 6', opacity: 0.7 });
  return s.render({ margin: 60, zoom: 1.04 });
}

// Electric motor pulled apart along its shaft. The windings are red.
export function electricalEngineering() {
  const s = new Scene(), Z = 4.6, P = { plane: 'x' };
  const ring = (r, n = 72) => circle(0, Z, r, n);
  s.floor(-15, -8, 31, 16);
  for (const [x, w] of [[-12, 1.2], [-8.4, 6.2], [0.6, 6], [10, 1.4]]) s.shadow(lift(rect(x + 0.8, -3, w + 0.6, 7), 0), 0.5);
  const axis = (a, b) => s.line([[a, 0, Z], [b, 0, Z]], { dash: '16 6 3 6', opacity: 0.75 });
  // Rear cap
  s.solid(ring(4), -12, -11.2, c.steel, { ...P, holes: around(0, Z, 3.4, 6, 0.24) });
  s.solid(ring(1.5), -11.2, -10.6, c.steel, P);
  axis(-10.6, -8.4);
  // Stator: finned housing, laminated core, windings
  const fins = range(40).flatMap((i) => { const a = (i * Math.PI) / 20, h = Math.PI / 40; return [[4.05, a - h * 0.9], [4.5, a - h * 0.7], [4.5, a + h * 0.7], [4.05, a + h * 0.9]].map(([r, t]) => [r * Math.cos(t), Z + r * Math.sin(t)]); });
  for (const y of [-3.4, 2.2]) s.box(-7.4, y, 4, 1.2, 0, 1.2, c.deep);
  s.solid(fins, -8.4, -2.4, c.blue, { ...P, holes: [ring(2.7)] });
  s.solid(ring(3.75), -2.4, -2.1, c.pale, { ...P, holes: [ring(2.7)] });
  for (const o of around(0, Z, 3.2, 12, 0.42).sort((a, b) => a[0][0] + a[0][1] - b[0][0] - b[0][1])) s.solid(o, -2.1, -1.3, c.red, P);
  axis(-1.3, 0.6);
  // Rotor on its shaft
  s.solid(ring(0.7), -0.6, 1, c.steel, P);
  s.solid(gear(0, Z, 24, 0.195, 0.05), 1, 6, c.steel, P);
  s.solid(ring(1.75), 6, 6.35, c.pale, P);
  s.solid(ring(0.7), 6.35, 9.2, c.steel, P);
  axis(9.2, 10.4);
  // Front cap and output end
  s.solid(ring(4), 10.4, 11.4, c.blue, { ...P, holes: [...around(0, Z, 3.4, 6, 0.24), ring(0.9)] });
  s.solid(ring(1.7), 11.4, 12.1, c.blue, { ...P, holes: [ring(0.9)] });
  axis(12.1, 15);
  return s.render({ margin: 60 });
}

// Cable-stayed bridge. The closing segment of the deck is red.
export function civilEngineering() {
  const s = new Scene(), top = 14, deck = 4;
  s.loose(() => { s.box(-19, -8, 38, 16, -0.7, 0, c.navy); for (let i = 0; i < 16; i++) { const x = -17 + ((i * 7.3) % 33), y = -7 + ((i * 4.7) % 13); if (Math.abs(y) > 3.6) s.line([[x, y, 0], [x + 1.8, y, 0]], { color: '#8ab8ff', opacity: 0.4 }); } });
  s.shadow(lift(rect(-18, -0.6, 36, 5), 0), 0.45);
  const stays = (y) => { for (const px of [-8, 8]) for (const d of range(5)) for (const k of [-1, 1]) s.line([[px, y * 0.9, top - 0.5 - d * 0.75], [px + k * (7.4 - d * 1.35), y, deck + 0.7]], { width: 2, opacity: 0.85 }); };
  const legs = (y) => { for (const px of [-8, 8]) { s.box(px - 0.9, y - 0.8, 1.8, 1.6, 0, 1, c.steel); s.box(px - 0.45, y - 0.4, 0.9, 0.8, 1, top, c.pale); } };
  legs(-2.6); stays(-2.1);
  for (const px of [-8, 8]) s.box(px - 0.45, -2.2, 0.9, 4.4, deck - 0.9, deck, c.steel);
  s.box(-18, -2.1, 16.4, 4.2, deck, deck + 0.7, c.blue);
  s.box(-1.6, -2.1, 3.2, 4.2, deck, deck + 0.7, c.red);
  s.box(1.6, -2.1, 16.4, 4.2, deck, deck + 0.7, c.blue);
  s.line([[-18, 0, deck + 0.71], [18, 0, deck + 0.71]], { dash: '14 12', width: 2.4 });
  for (const y of [-1.75, 1.75]) s.line([[-18, y, deck + 0.71], [18, y, deck + 0.71]], { opacity: 0.6 });
  for (const px of [-8, 8]) s.box(px - 0.4, -2.2, 0.8, 4.4, top - 2.6, top - 1.7, c.pale);
  stays(2.1); legs(2.6);
  return s.render({ margin: 40 });
}

// Crystal lattice with one foreign atom, beside bars of finished material.
export function materialsEngineering() {
  const s = new Scene(), a = 3;
  s.floor(-9, -9, 22, 20);
  s.shadow(lift(rect(-4.4, -4.4, 9.6, 9.6), 0), 0.5);
  s.box(-4.6, -4.6, 9.2, 9.2, 0, 0.6, c.deep);
  const atoms = [];
  for (const i of range(3)) for (const j of range(3)) for (const k of range(3)) atoms.push([i, j, k]);
  const at = ([i, j, k]) => [(i - 1) * a, (j - 1) * a, 2 + k * a];
  atoms.sort((p, q) => p[0] + p[1] + p[2] - q[0] - q[1] - q[2]);
  for (const p of atoms) {
    const [x, y, z] = at(p), hot = p.join() === '2,1,2';
    s.ball([x, y, z], hot ? 0.95 : 0.72, hot ? c.red : p[2] === 1 ? c.pale : c.blue);
    for (const d of [0, 1, 2]) if (p[d] < 2) { const q = [...p]; q[d]++; const e = at(q); s.line([[x, y, z], e].map((v, i) => v.map((n, m) => n + (m === d ? (i ? -0.75 : 0.72) : 0))), { width: 4.5, color: '#cfe0fb', opacity: 0.95 }); }
  }
  const P = { plane: 'y' }, Y = [-6, 4];
  const bar = (o, color, opt = {}) => s.solid(o, ...Y, color, { ...P, ...opt });
  s.shadow(lift(rect(6.6, -5.4, 6, 10.4), 0), 0.5);
  bar([[6.2, 0], [8.6, 0], [8.6, 0.5], [7.65, 0.5], [7.65, 2.1], [8.6, 2.1], [8.6, 2.6], [6.2, 2.6], [6.2, 2.1], [7.15, 2.1], [7.15, 0.5], [6.2, 0.5]], c.steel);
  bar(circle(10.2, 0.95, 0.95), c.blue, { holes: [circle(10.2, 0.95, 0.6)] });
  bar(circle(12.4, 0.8, 0.9, 6), c.pale);
  return s.render({ margin: 60 });
}

// Vertical milling machine. The cutter is red.
export function manufacturingEngineering() {
  const s = new Scene();
  s.floor(-12, -11, 24, 22);
  s.shadow(lift(rect(-7, -6.4, 15, 14), 0), 0.6);
  s.box(-8, -6, 14, 12, 0, 1.6, c.deep);
  s.box(-8, -4, 4, 8, 1.6, 15, c.blue);
  for (const y of [-2.6, 1.8]) s.box(-4, y, 0.35, 0.8, 3, 14.2, c.steel);
  s.panel(onY(-7.3, 4, 5.4, 2.6, 5), '#143c74'); for (const k of range(5)) s.line([[-7, 4, 6.2 + k * 0.8], [-5, 4, 6.2 + k * 0.8]], { opacity: 0.6 });
  s.box(-2.4, -5, 7.4, 10, 1.6, 2.6, c.steel);
  s.box(-3, -6.4, 8.6, 12.8, 2.6, 3.3, c.pale);
  for (const x of [-2, -0.2, 3.2, 4.8]) s.line([[x, -6.4, 3.31], [x, 6.4, 3.31]], { color: c.deep, width: 3, opacity: 0.7 });
  // Workpiece with a pocket being cut
  s.shadow(lift(rect(-0.9, -2.7, 5, 6), 3.31), 0.35);
  s.box(-1.3, -2.8, 5.2, 5.6, 3.3, 4.3, c.blue);
  s.box(-1.3, -2.8, 5.2, 5.6, 4.3, 5.4, c.blue, { holes: [rect(-0.5, -2, 3.6, 4)] });
  s.solid(circle(1.5, 0.4, 0.55), 4.6, 7.4, c.red);
  s.line(range(40).map((i) => [1.5 + 0.56 * Math.cos(-0.785 + (i / 39) * Math.PI * 1), 0.4 + 0.56 * Math.sin(-0.785 + (i / 39) * Math.PI), 5.6 + (i / 39) * 1.6]), { opacity: 0.9 });
  s.solid(circle(1.5, 0.4, 0.95), 7.4, 8.2, c.steel); s.solid(circle(1.5, 0.4, 1.4), 8.2, 9.4, c.steel);
  s.box(-3.65, -2, 7.2, 4.6, 9.4, 13, c.pale);
  s.panel(onX(3.55, -1.3, 10.3, 3.2, 1.7), '#1f58b0');
  s.solid(circle(1.5, 0.3, 1.2), 13, 14.6, c.blue);
  s.line([[1.5, 0.4, 14.6], [1.5, 0.4, 17]], { dash: '16 6 3 6', opacity: 0.7 });
  return s.render({ margin: 45 });
}
