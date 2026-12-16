/** Closed curves, winding numbers and contour integrals shared by chapters 7–12. */
import * as C from './cx';
import {L, T} from './draw';
import {chevron} from './geom';

const {add, sub, mul, scale, abs, TAU} = C;

/** Smooth (Catmull–Rom) curve through the given points. */
export function spline(V, {n = 14, closed = true} = {}) {
  const N = V.length;
  const at = (k) => (closed ? V[(k + N) % N] : V[Math.min(N - 1, Math.max(0, k))]);
  const out = [];
  for (let k = 0; k < (closed ? N : N - 1); k++) {
    const [a, b, c, d] = [at(k - 1), at(k), at(k + 1), at(k + 2)];
    for (let j = 0; j < n; j++) {
      const t = j / n;
      out.push(
        [0, 1].map((i) => 0.5 * (2 * b[i] + (c[i] - a[i]) * t + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * t * t + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * t ** 3)),
      );
    }
  }
  out.push(at(closed ? 0 : N - 1));
  return out;
}

/** Signed number of turns of a closed path about p. */
export const wind = (path, p = C.O) => {
  const a = C.unwrap(path, p);
  return Math.round((a[a.length - 1] - a[0]) / TAU);
};

/** ∫ f(z) dz along a polyline, by midpoint sums. */
export const integral = (f, path) => {
  let s = C.O;
  for (let k = 1; k < path.length; k++) s = add(s, mul(f(C.mid(path[k - 1], path[k])), sub(path[k], path[k - 1])));
  return s;
};

/** Distance from p to the nearest vertex of a path. */
export const gap = (path, p) => Math.min(...path.map((z) => abs(sub(z, p))));

/** Asterisk marking a singularity; s is its radius in plane units. */
export const burst = (z, s, c = 'ink') =>
  C.range(5).map((k) => L([add(z, C.pol(s, (k * Math.PI) / 5 + 0.2)), add(z, C.pol(-s, (k * Math.PI) / 5 + 0.2))], {c, w: 1.3}));

/** A loop drawn with a couple of arrowheads. */
export const loopLine = (path, c = 'a', w = 2.4, at = [0.12, 0.45, 0.78]) => [L(path, {c, w}), at.map((s) => chevron(path, s, c))];

/** The winding number written across the regions cut out by a loop. */
export const regionNumbers = (path, h, n = 8) => {
  const g = (2 * h) / n;
  return C.range(n * n).flatMap((k) => {
    const z = [-h + ((k % n) + 0.5) * g, -h + (Math.floor(k / n) + 0.5) * g];
    if (gap(path, z) < g * 0.36) return [];
    const v = wind(path, z);
    return T(z, C.f(v), {size: 12, c: v > 0 ? 'a' : v < 0 ? 'b' : 'muted'});
  });
};

export const LOOPS = [
  {label: 'oval', V: [[2.2, 0], [1.4, 1.4], [-0.6, 1.7], [-2.2, 0.6], [-1.7, -1.2], [0.5, -1.7]]},
  {label: 'clockwise quadrilateral', line: true, V: [[-2.3, -1.6], [-1.4, 1.2], [1.2, 1.9], [2.3, -1.2]]},
  {label: 'loop inside a loop', V: [[2.3, 0], [1.7, 1.7], [-0.4, 2.1], [-2.1, 0.8], [-1.7, -1.2], [0, -1.5], [1.2, -0.5], [0.7, 0.8], [-0.5, 0.9], [-0.9, 0], [-0.1, -0.9], [1.5, -1.2]]},
  {label: 'figure of eight', V: [[0, 0], [1.4, 1.2], [2.4, 0.2], [1.6, -1.1], [0, 0], [-1.4, 1.2], [-2.4, 0.2], [-1.6, -1.1]]},
  {label: 'tangled', V: [[2.3, -0.3], [1.9, 1.5], [0.2, 2.2], [-1.8, 1.8], [-2.4, 0], [-1.5, -1.8], [0.6, -2.1], [1.3, -0.8], [0.6, 0.5], [-0.8, 1.1], [-1.4, 0.2], [-0.6, -0.8], [0.7, -0.6], [1.6, 0.4], [0.9, 1.2], [0.1, 0.3], [0.6, -1.3], [1.9, -1.7]]},
  {label: 'coil', V: [[-1.9, -1.9], [-2.2, 0.4], [-1.5, 2], [0.8, 2.2], [2.2, 1], [2, -1.2], [0.6, -1.7], [-0.8, -1.1], [-0.9, 0.2], [0.1, 0.8], [0.8, 0.1], [0.4, 0.1], [0, 0.4], [-0.5, 0], [-0.3, -0.8], [0.6, -1.1], [1.5, -0.7], [1.6, 0.8], [0.6, 1.6], [-0.9, 1.4], [-1.6, 0.2], [-1.4, -1.9]]},
];
export const loopPath = (k) => {
  const {V, line} = LOOPS[k];
  return line ? [...V.flatMap((v, i) => C.range(24).map((j) => C.lerp(v, V[(i + 1) % V.length], j / 24))), V[0]] : spline(V);
};
export const loopOptions = LOOPS.map(({label}, value) => ({label, value}));
