// Isometric drawing kit shared by every illustration: one projection, one light,
// one palette, one line weight. Units are abstract; `render` fits them to the canvas.
// Draw back to front: later shapes cover earlier ones.
export const W = 1600, H = 1000;
export const palette = { blue: '#4d8cf0', deep: '#1f58b0', navy: '#1a457f', pale: '#e3edfc', steel: '#a9c3ea', red: '#f0384b' };
const LINE = '#f2f7ff';

export const project = ([x, y, z]) => [(x - y) * 0.8660254, (x + y) * 0.5 - z];
const sub = (a, b) => a.map((v, i) => v - b[i]);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const facing = (n) => n[0] + n[1] + n[2] > 1e-6;
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** Light from above and the left: tops bright, left faces medium, right faces dark. */
export function shade(hex, n) {
  const p = n.map((v) => Math.max(0, v) ** 2);
  const light = p[2] * 1.06 + p[1] * 0.74 + p[0] * 0.5;
  const dark = [10, 48, 124]; // shadows turn blue, never grey
  return `rgb(${rgb(hex).map((c, i) => Math.round(light > 1 ? Math.min(255, c * light) : c * light + dark[i] * (1 - light))).join(' ')})`;
}

// Planes turn 2D outlines into 3D ones. The extrusion runs along the third axis.
export const planes = {
  z: { at: (u, v, w) => [u, v, w], up: [0, 0, 1] },
  y: { at: (u, v, w) => [u, w, v], up: [0, 1, 0] },
  x: { at: (u, v, w) => [w, u, v], up: [1, 0, 0] },
};
export const circle = (cx, cy, r, n = 72) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * 2 * Math.PI), cy + r * Math.sin((i / n) * 2 * Math.PI)]);
export const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export function hull(points) {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list) => list.reduce((h, q) => {
    while (h.length > 1 && (h.at(-1)[0] - h.at(-2)[0]) * (q[1] - h.at(-2)[1]) - (h.at(-1)[1] - h.at(-2)[1]) * (q[0] - h.at(-2)[0]) <= 0) h.pop();
    return [...h, q];
  }, []);
  return [...half(p).slice(0, -1), ...half(p.reverse()).slice(0, -1)];
}
/** A rounded bar between two joints of different radii. */
export const link = ([x1, y1, r1], [x2, y2, r2]) => hull([...circle(x1, y1, r1), ...circle(x2, y2, r2)]);

export const lift = (pts, z) => pts.map(([x, y]) => [x, y, z]);
/** Rectangle on a wall that faces the viewer: `y` faces left, `x` faces right. */
export const onY = (x, y, z, w, h) => [[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]];
export const onX = (x, y, z, w, h) => [[x, y, z], [x, y + w, z], [x, y + w, z + h], [x, y, z + h]];
export const around = (cx, cy, r, n, size, a0 = 0) => Array.from({ length: n }, (_, i) => circle(cx + r * Math.cos(a0 + (i * 2 * Math.PI) / n), cy + r * Math.sin(a0 + (i * 2 * Math.PI) / n), size, 32));
export const curve = (a, b, c, d, n = 32) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, m = 1 - t; return a.map((_, k) => m ** 3 * a[k] + 3 * m * m * t * b[k] + 3 * m * t * t * c[k] + t ** 3 * d[k]); });
export const range = (n) => Array.from({ length: n }, (_, i) => i);

/** Involute gear outline. Two gears of equal module mesh exactly. */
export function gear(cx, cy, teeth, module, angle = 0) {
  const pitch = (module * teeth) / 2, base = pitch * Math.cos(0.349), tip = pitch + module, root = pitch - 1.2 * module;
  const inv = (r) => { const a = Math.acos(Math.min(1, base / r)); return Math.tan(a) - a; };
  const half = (r) => (Math.PI / 2 / teeth) * 0.95 + inv(pitch) - inv(Math.max(r, base));
  const radii = [root, ...[0, 0.35, 0.7, 1].map((t) => Math.max(root, base) + (tip - Math.max(root, base)) * t)];
  const out = [];
  for (let i = 0; i < teeth; i++) {
    const a = angle + (i * 2 * Math.PI) / teeth;
    for (const r of radii) out.push([r, a - half(r)]);
    for (const r of [...radii].reverse()) out.push([r, a + half(r)]);
  }
  return out.map(([r, a]) => [cx + r * Math.cos(a), cy + r * Math.sin(a)]);
}

let ids = 0, nested = false;
/** Runs a drawing and returns its shapes, without the floor, to be placed inside a larger scene. */
export const part = (draw) => { nested = true; try { return draw(); } finally { nested = false; } };

export class Scene {
  constructor() { this.items = []; this.defs = new Map(); this.bounds = [Infinity, Infinity, -Infinity, -Infinity]; }
  path(points3, close = true) {
    return points3.map((p, i) => {
      const [x, y] = project(p);
      if (!this.frozen) this.bounds = [Math.min(this.bounds[0], x), Math.min(this.bounds[1], y), Math.max(this.bounds[2], x), Math.max(this.bounds[3], y)];
      return `${i ? 'L' : 'M'}${x.toFixed(3)} ${y.toFixed(3)}`;
    }).join('') + (close ? 'Z' : '');
  }
  raw(svg) { this.items.push(svg); }
  /** Shapes drawn inside `fn` do not affect how the scene is fitted to the canvas. */
  loose(fn) { this.frozen = true; fn(); this.frozen = false; }
  line(points3, { width = 1.6, opacity = 0.9, color = LINE, dash, close = false } = {}) {
    this.raw(`<path d="${this.path(points3, close)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-opacity="${opacity}" vector-effect="non-scaling-stroke"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`);
  }
  flat(points3, fill, opacity = 1) { this.raw(`<path d="${this.path(points3)}" fill="${fill}" fill-opacity="${opacity}"/>`); }
  shadow(points3, opacity = 0.45) { this.raw(`<path d="${this.path(points3)}" fill="#041631" fill-opacity="${opacity}" filter="url(#soft)"/>`); }

  /** Extrude a 2D outline from w0 to w1. `holes` go all the way through. */
  solid(outline, w0, w1, color, { plane = 'z', holes = [], lines = 0.85, opacity = 1 } = {}) {
    const { at, up } = planes[plane];
    const lift = (pts, w) => pts.map(([u, v]) => at(u, v, w));
    const stroke = `stroke="${LINE}" stroke-opacity="${lines}" stroke-width="1.5" vector-effect="non-scaling-stroke"`;
    const walls = (pts, inner) => {
      const lo = lift(pts, w0), hi = lift(pts, w1), n = pts.length;
      let area = 0;
      pts.forEach((p, i) => { const q = pts[(i + 1) % n]; area += p[0] * q[1] - q[0] * p[1]; });
      const normals = pts.map((_, i) => {
        const j = (i + 1) % n, k = unit(cross(sub(lo[j], lo[i]), up));
        // Sign check against a point just outside the edge, from the winding
        const e = [pts[j][0] - pts[i][0], pts[j][1] - pts[i][1]], s = Math.sign(area) * (inner ? -1 : 1);
        const out = unit(sub(at(e[1] * s, -e[0] * s, 0), at(0, 0, 0)));
        return k[0] * out[0] + k[1] * out[1] + k[2] * out[2] < 0 ? k.map((v) => -v) : k;
      });
      return pts.map((_, i) => i).filter((i) => facing(normals[i])).sort((a, b) => {
        const d = (i) => lo[i].reduce((s, v) => s + v, 0) + lo[(i + 1) % n].reduce((s, v) => s + v, 0);
        return d(a) - d(b);
      }).map((i) => {
        const j = (i + 1) % n, h = (i + n - 1) % n, fill = shade(color, normals[i]);
        const sharp = (a, b) => (!inner && (!facing(normals[a]) || !facing(normals[b]))) || normals[a].reduce((s, v, k) => s + v * normals[b][k], 0) < 0.8;
        let s = `<path d="${this.path([lo[i], lo[j], hi[j], hi[i]])}" fill="${fill}" stroke="${fill}" stroke-width="0.7" vector-effect="non-scaling-stroke"/>`;
        let d = inner ? '' : this.path([lo[i], lo[j]], false);
        if (sharp(h, i)) d += this.path([lo[i], hi[i]], false);
        if (sharp(i, j)) d += this.path([lo[j], hi[j]], false);
        return s + (d ? `<path d="${d}" fill="none" ${stroke}/>` : '');
      }).join('');
    };
    let svg = walls(outline, false); // first, so far teeth never show through a hole
    for (const hole of holes) {
      const id = `h${ids++}`, d = this.path(lift(hole, w1));
      svg += `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${walls(hole, true)}</g>`;
    }
    const top = this.path(lift(outline, w1)) + holes.map((h) => this.path(lift(h, w1))).join('');
    svg += `<path d="${top}" fill="${shade(color, up)}" fill-rule="evenodd" ${stroke} stroke-linejoin="round"/>`;
    this.raw(opacity < 1 ? `<g opacity="${opacity}">${svg}</g>` : svg);
  }

  box(x, y, w, d, z0, z1, color, opt) { this.solid(rect(x, y, w, d), z0, z1, color, opt); }
  /** The slab every scene stands on. It may run off the canvas. */
  floor(x, y, w, d, z = 0) { if (!nested) this.loose(() => this.box(x, y, w, d, z - 0.7, z, palette.navy)); }
  gradient(kind, color, stops) {
    const id = `${kind}${color.slice(1)}`;
    if (!this.defs.has(id)) this.defs.set(id, kind === 'ball'
      ? `<radialGradient id="${id}" cx=".36" cy=".3" r=".75">${stops}</radialGradient>`
      : `<linearGradient id="${id}">${stops}</linearGradient>`);
    return `url(#${id})`;
  }
  ball([x, y, z], r, color, lines = 0.85) {
    const [cx, cy] = project([x, y, z]), R = r * 1.2247;
    this.path([[x + r, y - r, z], [x - r, y + r, z], [x, y, z + r], [x, y, z - r]]);
    const fill = this.gradient('ball', color, `<stop offset="0" stop-color="${shade(color, [0, 0, 1])}"/><stop offset=".55" stop-color="${shade(color, [0, 1, 0])}"/><stop offset="1" stop-color="${shade(color, [1, 0, 0])}"/>`);
    this.raw(`<circle cx="${cx.toFixed(3)}" cy="${cy.toFixed(3)}" r="${R.toFixed(3)}" fill="${fill}" stroke="${LINE}" stroke-opacity="${lines}" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`);
  }
  /** Tapered round column. */
  cone(x, y, r0, z0, r1, z1, color) {
    const ring = (r, z) => circle(x, y, r).map(([u, v]) => [u, v, z]);
    const flat2 = hull([...ring(r0, z0), ...ring(r1, z1)].map(project));
    this.path([...ring(r0, z0), ...ring(r1, z1)]);
    const fill = this.gradient('cone', color, `<stop offset="0" stop-color="${shade(color, [0, 1, 0.25])}"/><stop offset="1" stop-color="${shade(color, [1, 0, 0])}"/>`);
    this.raw(`<path d="M${flat2.map((p) => p.map((v) => v.toFixed(3)).join(' ')).join('L')}Z" fill="${fill}" stroke="${LINE}" stroke-opacity=".85" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`);
    this.raw(`<path d="${this.path(ring(r1, z1))}" fill="${shade(color, [0, 0, 1])}" stroke="${LINE}" stroke-opacity=".85" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`);
  }
  /** Cable or pipe through a list of points. */
  tube(points3, r, color) {
    const d = this.path(points3, false);
    for (const [w, c, o] of [[2 * r, LINE, 0.9], [2 * r - 0.05, shade(color, [0, 1, 0]), 1], [r * 0.7, shade(color, [0, 0, 1]), 0.8]]) this.raw(`<path d="${d}" fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width="${w}"/>`);
  }
  /** Filled shape with an outline, for details drawn on a face. */
  panel(points3, fill, lines = 0.6) { this.flat(points3, fill); if (lines) this.line(points3, { close: true, opacity: lines, width: 1.2 }); }
  arrow(from, to, { color = palette.red, width = 5, head = 0.7 } = {}) {
    this.line([from, to], { color, width, opacity: 1 });
    const [a, b] = [project(from), project(to)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), [u, v] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
    const p = [[b[0] + u * head, b[1] + v * head], [b[0] - v * head * 0.55, b[1] + u * head * 0.55], [b[0] + v * head * 0.55, b[1] - u * head * 0.55]];
    this.raw(`<path d="M${p.map((q) => q.map((n) => n.toFixed(3)).join(' ')).join('L')}Z" fill="${color}"/>`);
  }

  /** Puts a `part` at a point of this scene. The projection is linear, so moving it in 2D is moving it in 3D. */
  place(scene, at, k) {
    const [x, y] = project(at), [x0, y0, x1, y1] = scene.bounds;
    if (!this.frozen) this.bounds = [Math.min(this.bounds[0], x + x0 * k), Math.min(this.bounds[1], y + y0 * k), Math.max(this.bounds[2], x + x1 * k), Math.max(this.bounds[3], y + y1 * k)];
    for (const [id, def] of scene.defs) this.defs.set(id, def);
    const thin = scene.items.join('').replace(/<path[^>]*vector-effect[^>]*>/g, (tag) => tag.replace(/stroke-width="([\d.]+)"/, (_, w) => `stroke-width="${(w * Math.max(0.55, k)).toFixed(2)}"`));
    this.raw(`<g transform="translate(${x.toFixed(3)} ${y.toFixed(3)}) scale(${k})">${thin}</g>`);
  }

  render({ margin = 90, shift = [0, 0], zoom = 1, backdrop = true } = {}) {
    if (nested) return this;
    const [x0, y0, x1, y1] = this.bounds;
    const k = Math.min((W - 2 * margin) / (x1 - x0), (H - 2 * margin) / (y1 - y0)) * zoom;
    const tx = W / 2 - ((x0 + x1) / 2) * k + shift[0], ty = H / 2 - ((y0 + y1) / 2) * k + shift[1];
    // Isometric graph paper behind everything
    let grid = '';
    for (let i = -30; i < 60; i++) grid += `M${i * 62} 0l${H * 1.7320508} ${H}M${i * 62} ${H}l${H * 1.7320508} ${-H}`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><defs><radialGradient id="bg" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#15417f"/><stop offset="1" stop-color="#0a2850"/></radialGradient><filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${(9 / k).toFixed(4)}"/></filter>${[...this.defs.values()].join('')}</defs>${backdrop ? `<rect width="${W}" height="${H}" fill="url(#bg)"/><path d="${grid}" stroke="#8ab8ff" stroke-opacity=".07" fill="none"/>` : ''}<g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${k.toFixed(3)})" stroke-linecap="round" stroke-linejoin="round">${this.items.join('')}</g></svg>`;
  }
}
