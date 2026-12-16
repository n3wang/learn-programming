/**
 * Tiny drawing vocabulary. Every helper returns a plain object in *plane
 * coordinates*; PlaneView turns them into SVG. Colours are keys:
 * a (blue) · b (orange) · c (green) · d (purple) · ink · muted.
 * Labels may contain ^{…} and _{…}.
 */
import {abs, add, pol, sample, scale, TAU} from './cx';

export const L = (pts, o = {}) => ({t: 'line', pts, c: 'ink', ...o});
export const A = (from, to, o = {}) => ({t: 'arrow', from, to, c: 'ink', ...o});
export const D = (z, label, o = {}) => ({t: 'pt', z, label, c: 'ink', ...o});
export const T = (z, s, o = {}) => ({t: 'text', z, s, c: 'ink', ...o});
/** Filled region; fo = fill opacity, w = 0 removes the outline. */
export const F = (pts, c = 'a', o = {}) => ({t: 'line', pts, closed: true, c, fill: true, fo: 0.2, w: 1.2, ...o});

export const arc = (c, r, a0, a1, n) =>
  sample((s) => add(c, pol(r, s)), a0, a1, n ?? Math.max(8, Math.ceil(Math.abs(a1 - a0) * 16)));
export const CIR = (c, r, o = {}) => L(arc(c, r, 0, TAU, 96), {c: 'muted', ...o});
/** Directed angle arc with a label at its middle. */
export const ANG = (c, a0, a1, r, label, o = {}) => {
  if (Math.abs(a1 - a0) < 0.02) return [];
  const items = [L(arc(c, r, a0, a1), {w: 1.4, head: Math.abs(a1 - a0) * r > 0.08, ...o})];
  if (label) items.push(T(add(c, pol(r, (a0 + a1) / 2)), label, {push: (a0 + a1) / 2, c: o.c ?? 'ink', size: 13}));
  return items;
};
export const graph = (fn, a, b, o = {}, n = 160) => L(sample((x) => [x, fn(x)], a, b, n), o);

/** Panel: x/y are [min, max]. `ratio` (w/h) decouples the axes for real graphs. */
export const P = (title, x, y, items, o = {}) => ({title, x, y, items: items.flat(Infinity).filter(Boolean), ...o});
/** Square panel centred at the origin. */
export const PO = (title, h, items, o = {}) => P(title, [-h, h], [-h, h], items, o);

/** Square [x, y] view that contains all the points, with padding and a minimum half-width. */
export function fit(points, min = 0.8, pad = 1.18) {
  const [xs, ys] = [0, 1].map((k) => points.map((p) => p[k]));
  const box = [xs, ys].map((v) => [Math.min(...v), Math.max(...v)]);
  const h = Math.max(min, ...box.map(([a, b]) => ((b - a) / 2) * pad));
  return box.map(([a, b]) => [(a + b) / 2 - h, (a + b) / 2 + h]);
}

/** Orthographic camera: yaw about the vertical axis, then tilt. */
export function camera(yaw, pitch) {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const see = ([x, y, z]) => {
    const depth = x * sy + y * cy;
    return {p: [x * cy - y * sy, z * cp + depth * sp], depth: depth * cp - z * sp};
  };
  return {see, at: (x, y, z) => see([x, y, z]).p};
}

/**
 * Painter-sorted patches for a parametric surface S(u, v) → [x, y, z].
 * tone(x, y, z) ∈ [0, 1] sets how strongly each patch is tinted.
 */
export function surface(cam, S, [u0, u1, nu], [v0, v1, nv], tone, c = 'a') {
  const patches = [];
  const at = (i, j) => S(u0 + ((u1 - u0) * i) / nu, v0 + ((v1 - v0) * j) / nv);
  const grid = Array.from({length: nu + 1}, (_, i) => Array.from({length: nv + 1}, (_, j) => at(i, j)));
  for (let i = 0; i < nu; i++) {
    for (let j = 0; j < nv; j++) {
      const q = [grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]];
      const m = [0, 1, 2].map((k) => (q[0][k] + q[1][k] + q[2][k] + q[3][k]) / 4);
      const seen = q.map(cam.see);
      patches.push({
        depth: (seen[0].depth + seen[1].depth + seen[2].depth + seen[3].depth) / 4,
        item: {t: 'patch', pts: seen.map((s) => s.p), tone: tone(...m), c},
      });
    }
  }
  return patches.sort((a, b) => b.depth - a.depth).map((x) => x.item);
}

/** Slider shorthand: key, label, min, max, step, default, meaning, extras. */
export const S = (key, label, min, max, step, def, meaning = '', extra = {}) => ({
  key, label, min, max, step, default: def, meaning, ...extra,
});
export const DEG = {unit: '°', loop: true};

/** An asymmetric triangle, so that flips are visible. */
export const FLAG = [[0, 0], [1.1, 0], [0, 0.55]];

/** Little square marking the right angle at z between directions a and b. */
export const right = (z, a, b, s = 0.18) => {
  const u = scale(a, s / (abs(a) || 1));
  const v = scale(b, s / (abs(b) || 1));
  return L([add(z, u), add(z, u, v), add(z, v)], {w: 1.2});
};
