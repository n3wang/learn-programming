/** Small real matrices (arrays of rows), and the drawings that the linear-algebra figures share. */
import {add, scale, range, rad, O} from '../complexExplorer/cx';
import {L, A, T, F, P, camera} from '../complexExplorer/draw';
import {v3} from '../complexExplorer/geom';
import {cell, plain} from '../groupExplorer/shapes';

/* ---------- arithmetic ---------- */

export const dotN = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
export const norm = (v) => Math.sqrt(dotN(v, v));
export const mv = (M, v) => M.map((r) => dotN(r, v));
export const tr = (M) => M[0].map((_, j) => M.map((r) => r[j]));
export const mm = (M, N) => {
  const C = tr(N);
  return M.map((r) => C.map((c) => dotN(r, c)));
};
export const ms = (M, k) => M.map((r) => r.map((x) => x * k));
export const ma = (M, N, k = 1) => M.map((r, i) => r.map((x, j) => x + k * N[i][j]));
export const eye = (n) => range(n).map((i) => range(n).map((j) => (i === j ? 1 : 0)));
export const diag = (d) => d.map((x, i) => d.map((_, j) => (i === j ? x : 0)));
/** Matrix with the given columns. */
export const cols = (...vs) => tr(vs);
export const det2 = ([[a, b], [c, d]]) => a * d - b * c;
export const inv2 = (M) => {
  const k = det2(M);
  const [[a, b], [c, d]] = M;
  return [[d / k, -b / k], [-c / k, a / k]];
};
export const rot = (t) => [[Math.cos(t), -Math.sin(t)], [Math.sin(t), Math.cos(t)]];
/** From the identity (s = 0) to M (s = 1), entry by entry. */
export const morph = (M, s) => M.map((r, i) => r.map((x, j) => (i === j ? 1 : 0) * (1 - s) + x * s));
export const mpow = (M, n) => range(n).reduce((X) => mm(X, M), eye(M.length));

/** Eigenvalues and (when real) unit eigenvectors of a 2×2 matrix. */
export function eig2(M) {
  const [[a, b], [c, d]] = M;
  const h = (a + d) / 2;
  const q = h * h - det2(M);
  if (q < -1e-9) return {real: false, re: h, im: Math.sqrt(-q), values: [], vectors: []};
  const r = Math.sqrt(Math.max(q, 0));
  if (Math.abs(b) + Math.abs(c) + Math.abs(a - d) < 1e-9) return {real: true, scalar: true, values: [h], vectors: []};
  const values = r < 1e-6 ? [h] : [h + r, h - r];
  const vectors = values.map((l) => {
    const u = [[b, l - a], [l - d, c]].sort((x, y) => norm(y) - norm(x))[0];
    return u.map((x) => x / norm(u));
  });
  return {real: true, scalar: false, values, vectors};
}
/** Orthonormal eigenvectors of a symmetric matrix (Jacobi), largest eigenvalue first. */
export function jacobi(S) {
  const n = S.length;
  let M = S.map((r) => [...r]);
  let V = eye(n);
  for (let sweep = 0; sweep < 40; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) {
      for (let q = p + 1; q < n; q++) {
        off += Math.abs(M[p][q]);
        if (Math.abs(M[p][q]) < 1e-13) continue;
        const t = 0.5 * Math.atan2(2 * M[p][q], M[p][p] - M[q][q]);
        const R = eye(n);
        [R[p][p], R[q][q], R[p][q], R[q][p]] = [Math.cos(t), Math.cos(t), -Math.sin(t), Math.sin(t)];
        M = mm(tr(R), mm(M, R));
        V = mm(V, R);
      }
    }
    if (off < 1e-12) break;
  }
  const C = tr(V);
  return range(n).map((i) => ({value: M[i][i], vector: C[i]})).sort((a, b) => b.value - a.value);
}
/** Singular values with right vectors e and left vectors f (f is null where s = 0). */
export function svd(M) {
  return jacobi(mm(tr(M), M)).map(({value, vector}) => {
    const s = Math.sqrt(Math.max(value, 0));
    return {s, e: vector, f: s > 1e-6 ? mv(M, vector).map((x) => x / s) : null};
  });
}
/** Gram–Schmidt on any list, with any inner product; skips vectors that add nothing. */
export const gramSchmidt = (list, ip = dotN) => list.reduce((es, v) => {
  const w = es.reduce((u, e) => u.map((x, i) => x - ip(v, e) * e[i]), v);
  const n = Math.sqrt(ip(w, w));
  return n < 1e-9 ? es : [...es, w.map((x) => x / n)];
}, []);
export const rank = (M) => {
  const R = M.map((r) => [...r]);
  let k = 0;
  for (let j = 0; j < R[0].length && k < R.length; j++) {
    const p = range(R.length).slice(k).sort((x, y) => Math.abs(R[y][j]) - Math.abs(R[x][j]))[0];
    if (Math.abs(R[p][j]) < 1e-8) continue;
    [R[k], R[p]] = [R[p], R[k]];
    for (let i = k + 1; i < R.length; i++) {
      const f = R[i][j] / R[k][j];
      R[i] = R[i].map((x, c) => x - f * R[k][c]);
    }
    k += 1;
  }
  return k;
};

/* ---------- text ---------- */

/** Short number: at most `d` decimals, real minus sign. */
export const num = (x, d = 2) => String(Number((Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d))).replace('-', '−');
export const vt = (v, d = 2) => `(${v.map((x) => num(x, d)).join(', ')})`;
/** a·u + b·v with tidy signs: terms = [[coefficient, name], …]. */
export const sumText = (terms, d = 2) => {
  const t = terms.filter(([k]) => Math.abs(k) >= 0.5 * 10 ** -d);
  if (!t.length) return '0';
  return t.map(([k, name], i) => {
    const m = num(Math.abs(k), d);
    const body = name ? (m === '1' ? name : `${m}${name}`) : m;
    return i ? `${k < 0 ? ' − ' : ' + '}${body}` : `${k < 0 ? '−' : ''}${body}`;
  }).join('');
};
export const opts = (...names) => names.map((label, value) => ({label, value}));

/* ---------- drawings in the plane ---------- */

/** Arrow with its name beyond the tip. */
const named = (from, to, label, c, o) => [A(from, to, {c, w: 2.4, ...o}), label ? T(to, label, {c, o: o.o, push: Math.atan2(to[1] - from[1], to[0] - from[0])}) : []];
export const arrow = (v, label, c, o = {}) => named(O, v, label, c, o);
/** Images of the lines x = k and y = k under M. */
export const net = (M, {n = 8, c1 = 'a', c2 = 'b', o = 0.35, w = 1, far = 12, at = O} = {}) => {
  const f = (x, y) => add(at, mv(M, [x, y]));
  return range(2 * n + 1).flatMap((i) => {
    const k = i - n;
    return [L([f(k, -far), f(k, far)], {c: c2, o, w: k ? w : w * 1.8}), L([f(-far, k), f(far, k)], {c: c1, o, w: k ? w : w * 1.8})];
  });
};
export const SQUARE = [[0, 0], [1, 0], [1, 1], [0, 1]];
/** A flag-shaped letter that shows turns and flips. */
export const EFF = [[0.15, 0.1], [0.35, 0.1], [0.35, 0.42], [0.65, 0.42], [0.65, 0.58], [0.35, 0.58], [0.35, 0.75], [0.8, 0.75], [0.8, 0.92], [0.15, 0.92]];
/** The image of the unit square, with the F inside. */
export const tileOf = (M, c = 'd', o = {}) => [F(SQUARE.map((p) => mv(M, p)), c, {fo: 0.16, ...o}), F(EFF.map((p) => mv(M, p)), c, {fo: 0.45, w: 0})];
/** Whole line in direction u, through the origin or through `at`. */
export const through = (u, o = {}, at = O, r = 20) => {
  const d = scale(u, r / (norm(u) || 1));
  return L([add(at, scale(d, -1)), add(at, d)], {w: 1.6, ...o});
};
export const ring = (M, n = 72) => range(n).map((i) => mv(M, [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n)]));
export const dashTo = (p, q, o = {}) => L([p, q], {c: 'muted', w: 1.3, dash: 1, ...o});

/* ---------- matrices as pictures ---------- */

/** A matrix with its top-left corner at (x, y). paint(i, j, value) → [tone, strength]. */
export function matrixAt(M, x, y, {paint = () => ['ink', 0.02], fmt = (v) => num(v), size = 15, w = 1, h = 1, label} = {}) {
  const [R, C] = [M.length, M[0].length];
  const items = M.flatMap((row, i) => row.map((v, j) => {
    const [c, k] = paint(i, j, v);
    return [cell(x + j * w, y - (i + 1) * h, w, h, c, k), T([x + (j + 0.5) * w, y - (i + 0.5) * h], plain(fmt(v, i, j)), {size, c: 'ink'})];
  }));
  const side = (a, s) => L([[a + s * 0.18, y + 0.08], [a, y + 0.08], [a, y - R * h - 0.08], [a + s * 0.18, y - R * h - 0.08]], {w: 2});
  items.push(side(x - 0.1, 1), side(x + C * w + 0.1, -1));
  if (label) items.push(T([x + (C * w) / 2, y + 0.45], label, {size: 15}));
  return items;
}
/** A panel without axes. */
export const blank = (title, x, y, items, o = {}) => P(title, x, y, items, {axes: false, ...o});

/* ---------- space ---------- */

export const cam3 = (view, tilt = 22) => camera(rad(view), rad(tilt));
const AXES = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
export const axes3 = (cam, r = 2.4, names = ['x', 'y', 'z']) => AXES.map((e, i) => [
  L([cam.at(...v3.scale(e, -r * 0.4)), O], {c: 'muted', w: 1, dash: 1}),
  A(O, cam.at(...v3.scale(e, r)), {c: 'muted', w: 1.2}),
  names ? T(cam.at(...v3.scale(e, r * 1.09)), plain(names[i]), {c: 'muted', size: 12}) : [],
]);
/** Arrow in space; o.from moves its tail. */
export const arrow3 = (cam, v, label, c, {from = [0, 0, 0], ...o} = {}) => named(cam.at(...from), cam.at(...v3.add(from, v)), label, c, o);
/** Square piece of the plane spanned by two vectors, centred at `at`. */
export const plane3 = (cam, u, v, c = 'a', {r = 2, fo = 0.14, at = [0, 0, 0], grid = 4} = {}) => {
  const [p, q] = gramSchmidt([u, v]).map((e) => v3.scale(e, r));
  if (!q) return [];
  const f = (s, t) => cam.at(...v3.add(at, v3.scale(p, s), v3.scale(q, t)));
  return [
    F([f(-1, -1), f(1, -1), f(1, 1), f(-1, 1)], c, {fo, w: 1}),
    range(grid - 1).map((i) => {
      const s = (2 * (i + 1)) / grid - 1;
      return [L([f(s, -1), f(s, 1)], {c, w: 0.6, o: 0.5}), L([f(-1, s), f(1, s)], {c, w: 0.6, o: 0.5})];
    }),
  ];
};
export const line3 = (cam, u, c = 'b', r = 2.6, o = {}, at = [0, 0, 0]) => {
  const e = v3.scale(v3.unit(u), r);
  return L([cam.at(...v3.add(at, v3.scale(e, -1))), cam.at(...v3.add(at, e))], {c, w: 2, ...o});
};
/** The six sides of the box on three vectors. */
export const box3 = (cam, a, b, c, tone = 'd', o = {}) => {
  const f = (i, j, k) => cam.at(...v3.add(v3.scale(a, i), v3.scale(b, j), v3.scale(c, k)));
  const face = (g) => F([g(0, 0), g(1, 0), g(1, 1), g(0, 1)], tone, {fo: 0.07, w: 1.2, ...o});
  return [0, 1].flatMap((k) => [face((s, t) => f(s, t, k)), face((s, t) => f(s, k, t)), face((s, t) => f(k, s, t))]);
};
