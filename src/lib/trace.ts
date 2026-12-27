// Each category has its own signal, drawn like an oscilloscope trace.
// The seed varies the signal, so every article gets a distinct cover.
export type Trace = { d: string; faint?: boolean };

function random(seed: string) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

export function traces(category: string, seed: string, w: number, h: number, cycles = 1): Trace[] {
  const rnd = random(seed);
  const vary = (min: number, max: number) => min + rnd() * (max - min);
  const line = (points: [number, number][]) =>
    points.map(([u, v], i) => `${i ? 'L' : 'M'}${(u * w).toFixed(1)} ${(h / 2 - v * h * 0.4).toFixed(1)}`).join('');
  const plot = (f: (u: number) => number, n = Math.round(w / 2)) =>
    line(Array.from({ length: n + 1 }, (_, i) => [i / n, f(i / n)]));
  // Steps hold each value until the next edge.
  const steps = (values: number[]) =>
    line(values.flatMap((v, i): [number, number][] => [[i / values.length, v], [(i + 1) / values.length, v]]));
  const tau = Math.PI * 2;

  switch (category) {
    // Damped vibration after an impact
    case 'engineering': {
      const hits = 2 * cycles, ring = vary(5, 8), decay = vary(2.6, 4);
      const f = (u: number) => { const p = (u * hits) % 1; return Math.exp(-decay * p) * Math.cos(tau * ring * p); };
      return [{ d: plot(f, w) }];
    }
    // A digital bit stream
    case 'technology-ai':
      return [{ d: steps(Array.from({ length: 22 * cycles }, () => (rnd() > 0.5 ? 0.8 : -0.8))) }];
    // Three-phase grid power
    case 'renewable-energy': {
      const n = vary(1.6, 2.6) * cycles, p = vary(0, tau);
      return [2, 1, 0].map((k) => ({ d: plot((u) => 0.9 * Math.sin(tau * n * u + p + (k * tau) / 3)), faint: k > 0 }));
    }
    // Inverter pulses and the motor current they produce
    case 'electric-vehicles': {
      const n = vary(1, 1.6) * cycles, p = vary(0, tau);
      const wave = (u: number) => 0.85 * Math.sin(tau * n * u + p);
      const slots = 20 * cycles, pts: [number, number][] = [];
      for (let i = 0; i < slots; i++) {
        const v = wave((i + 0.5) / slots), level = v > 0 ? 0.9 : -0.9, half = Math.abs(v) / 2.1;
        const a = (i + 0.5 - half) / slots, b = (i + 0.5 + half) / slots;
        pts.push([i / slots, 0], [a, 0], [a, level], [b, level], [b, 0]);
      }
      pts.push([1, 0]);
      return [{ d: line(pts), faint: true }, { d: plot(wave) }];
    }
    // Trapezoidal motion profile: accelerate, cruise, brake
    case 'robotics-automation': {
      const pts: [number, number][] = [[0, 0]], moves = 4 * cycles;
      for (let i = 0; i < moves; i++) {
        const v = vary(0.45, 0.95) * (i % 2 ? -1 : 1), at = (x: number) => (i + x) / moves;
        pts.push([at(0.12), 0], [at(0.32), v], [at(0.7), v], [at(0.9), 0]);
      }
      return [{ d: line([...pts, [1, 0]]) }];
    }
    // A smooth curve and its discretized version
    default: {
      const a = vary(1, 1.7) * cycles, b = vary(2.2, 3.4) * cycles, p = vary(0, tau);
      const f = (u: number) => 0.6 * Math.sin(tau * a * u + p) + 0.3 * Math.sin(tau * b * u);
      const n = 24 * cycles;
      return [{ d: steps(Array.from({ length: n }, (_, i) => f((i + 0.5) / n))), faint: true }, { d: plot(f) }];
    }
  }
}
