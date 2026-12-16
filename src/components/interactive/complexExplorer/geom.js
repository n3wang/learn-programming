/**
 * Geometry shared by chapters 3–12: circles and inversion, Möbius maps,
 * the Riemann sphere, the hyperbolic plane, and vector fields.
 */
import * as C from './cx';
import {L, A, D, F, arc} from './draw';

const {add, sub, mul, scale, conj, abs, arg, div, pol, TAU, O} = C;

/** Stand-in for ∞: finite, so it never breaks the SVG, but far outside every view. */
export const FAR = [1e7, 0];
export const sdiv = (a, b) => (abs(b) < 1e-9 ? FAR : div(a, b));
export const isFar = (z) => abs(z) > 1e5;
export const ONE = [1, 0];
export const neg = (z) => scale(z, -1);
export const unit = (z) => scale(z, 1 / (abs(z) || 1));
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
export const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
export const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

/** Möbius map (az + b)/(cz + d), stored as [a, b, c, d]. */
export const mob = ([a, b, c, d], z) => (isFar(z) ? sdiv(a, c) : sdiv(add(mul(a, z), b), add(mul(c, z), d)));
export const compose = ([a, b, c, d], [p, q, r, s]) => [
  add(mul(a, p), mul(b, r)),
  add(mul(a, q), mul(b, s)),
  add(mul(c, p), mul(d, r)),
  add(mul(c, q), mul(d, s)),
];
export const inverse = ([a, b, c, d]) => [d, neg(b), neg(c), a];

/** Inversion (reflection) in the circle with centre q and radius R. */
export const invert = (z, q = O, R = 1) => add(q, sdiv([R * R, 0], conj(sub(z, q))));

/** Reflection of z in the line through a and b. */
export const mirror = (z, a, b) => {
  const u = unit(sub(b, a));
  return add(a, mul(mul(u, u), conj(sub(z, a))));
};

/** Circle through three points, or null when they are (nearly) collinear. */
export function circ3(a, b, c) {
  const u = sub(b, a);
  const v = sub(c, a);
  const k = 2 * cross(u, v);
  if (Math.abs(k) < 1e-7) return null;
  const [U, V] = [dot(u, u), dot(v, v)];
  const o = [(v[1] * U - u[1] * V) / k, (u[0] * V - v[0] * U) / k];
  return {c: add(a, o), r: abs(o)};
}

/** A polyline that is broken wherever it runs off towards ∞. */
export function curves(pts, o = {}, big = 40) {
  const runs = [[]];
  let prev = null;
  for (const z of pts) {
    const ok = Number.isFinite(z[0]) && Number.isFinite(z[1]) && abs(z) < big;
    const jump = ok && prev && abs(sub(z, prev)) > big * 0.6;
    if (!ok || jump) runs.push([]);
    if (ok) runs[runs.length - 1].push(z);
    prev = ok ? z : null;
  }
  return runs.filter((r) => r.length > 1).map((r) => L(r, o));
}

/** Filled region, skipped when its image runs off to ∞. */
export const patch = (pts, c, o = {}, big = 40) => (pts.some((z) => !(abs(z) < big)) ? [] : F(pts, c, o));

/** Arrowhead part-way along a path, showing its direction. */
export const chevron = (pts, at = 0.5, c = 'ink') => {
  const i = clamp(Math.round(at * (pts.length - 1)), 1, pts.length - 1);
  if (pts.length < 2 || !(abs(pts[i]) < 1e3) || !(abs(pts[i - 1]) < 1e3)) return [];
  return L([pts[i - 1], pts[i]], {c, w: 1, head: true});
};

/** Closed polygon with each side subdivided, so that its image bends properly. */
export const polygon = (V, n = 12) =>
  V.flatMap((v, k) => C.range(n).map((j) => C.lerp(v, V[(k + 1) % V.length], j / n)));

/* ---------- the Riemann sphere ---------- */

export const toSphere = (z) => {
  if (isFar(z)) return [0, 0, 1];
  const m = z[0] * z[0] + z[1] * z[1];
  return [(2 * z[0]) / (m + 1), (2 * z[1]) / (m + 1), (m - 1) / (m + 1)];
};
export const fromSphere = ([X, Y, Z]) => (1 - Z < 1e-9 ? FAR : [X / (1 - Z), Y / (1 - Z)]);

/** A curve on a sphere centred at c: solid in front, faint and dashed behind. */
export function onSphere(cam, pts, o = {}, c = [0, 0, 0]) {
  const mid = cam.see(c).depth;
  const runs = [];
  let side = null;
  for (const p of pts) {
    const s = cam.see(p);
    const back = s.depth > mid + 1e-6;
    if (back !== side) {
      const last = runs[runs.length - 1];
      runs.push({back, pts: last ? [last.pts[last.pts.length - 1]] : []});
      side = back;
    }
    runs[runs.length - 1].pts.push(s.p);
  }
  return runs.map((r) => L(r.pts, r.back ? {...o, dash: 1, o: 0.4, w: (o.w ?? 1.8) * 0.7, head: false} : o));
}

export const circle3 = (c, u, v, r, n = 96) =>
  C.sample((t) => [0, 1, 2].map((k) => c[k] + r * (Math.cos(t) * u[k] + Math.sin(t) * v[k])), 0, TAU, n);

/** Shaded ball with an optional grid of latitudes and longitudes. */
export function globe(cam, {r = 1, c = [0, 0, 0], col = 'a', lat = 0, lon = 0, fo = 0.1} = {}) {
  const items = [F(arc(cam.at(...c), r, 0, TAU, 96), col, {fo, w: 1.4})];
  for (let k = 1; k <= lat; k++) {
    const a = -Math.PI / 2 + (Math.PI * k) / (lat + 1);
    items.push(onSphere(cam, circle3([c[0], c[1], c[2] + r * Math.sin(a)], [1, 0, 0], [0, 1, 0], r * Math.cos(a)), {c: 'muted', w: 0.8}, c));
  }
  for (let k = 0; k < lon; k++) {
    const a = (Math.PI * k) / lon;
    items.push(onSphere(cam, circle3(c, [Math.cos(a), Math.sin(a), 0], [0, 0, 1], r), {c: 'muted', w: 0.8}, c));
  }
  return items;
}

/** A dot in space; hollow when it lies on the far side of the origin. */
export const spot = (cam, p, label, o = {}) => {
  const s = cam.see(p);
  return D(s.p, label, {open: s.depth > 1e-6, ...o});
};

/* 3-vectors */
export const v3 = {
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  add: (...vs) => vs.reduce((s, v) => [s[0] + v[0], s[1] + v[1], s[2] + v[2]], [0, 0, 0]),
  scale: (a, k) => a.map((x) => x * k),
  unit: (a) => {
    const n = Math.hypot(...a) || 1;
    return a.map((x) => x / n);
  },
  /** Rotate p about the unit axis n through t (Rodrigues). */
  turn: (p, n, t) => {
    const [c, s, d] = [Math.cos(t), Math.sin(t), v3.dot(n, p) * (1 - Math.cos(t))];
    const x = v3.cross(n, p);
    return [0, 1, 2].map((k) => p[k] * c + x[k] * s + n[k] * d);
  },
  /** Great-circle path from a to b. */
  great: (a, b, n = 40) => {
    const t = Math.acos(clamp(v3.dot(a, b), -1, 1));
    const axis = v3.unit(v3.cross(a, b));
    return C.sample((s) => v3.turn(a, axis, s), 0, t, n);
  },
};

/* ---------- the hyperbolic plane ---------- */

/** Disc automorphism that swaps a and 0 (an involution). */
export const swap = (a) => [ONE, neg(a), conj(a), [-1, 0]];
/** Point a fraction s of the way along the h-segment from a to b in the unit disc. */
export const hLerp = (a, b, s) => {
  const M = swap(a);
  const w = mob(M, b);
  const r = Math.min(abs(w), 0.999999);
  return mob(M, pol(Math.tanh(s * Math.atanh(r)), arg(w)));
};
export const hDist = (a, b) => 2 * Math.atanh(Math.min(0.9999999, abs(mob(swap(a), b))));
export const hSeg = (a, b, n = 40) => C.sample((s) => hLerp(a, b, s), 0, 1, n);
/** The complete h-line through a and b, from horizon to horizon. */
export const hLine = (a, b, n = 60) => {
  const M = swap(a);
  const t = arg(mob(M, b));
  return C.sample((s) => mob(M, pol(Math.tanh(s), t)), -9, 9, 2 * n);
};
/** h-circle of hyperbolic radius R about a. */
export const hCircle = (a, R, n = 72) => arc(O, Math.tanh(R / 2), 0, TAU, n).map((z) => mob(swap(a), z));

/* ---------- vector fields ---------- */

/** Arrows on a lattice. Length is compressed, so strong regions stay readable. */
export function field(V, [x0, x1], [y0, y1], n = 13, o = {}) {
  const gap = (x1 - x0) / n;
  const out = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; (j + 0.5) * gap < y1 - y0; j++) {
      const z = [x0 + (i + 0.5) * gap, y0 + (j + 0.5) * gap];
      const v = V(z);
      const m = abs(v);
      if (!Number.isFinite(m) || m < 1e-6) continue;
      const len = gap * 0.85 * (o.same ? 1 : m / (m + (o.half ?? 0.6)));
      const u = scale(v, len / m / 2);
      out.push(A(sub(z, u), add(z, u), {c: 'muted', w: 1.3, ...o}));
    }
  }
  return out;
}

/** Streamline through z0 at unit speed (RK4), forwards for `len`; stops when it leaves the box or stalls. */
export function stream(V, z0, len, {ds = 0.04, box = 8, stop} = {}) {
  const u = (z) => {
    const v = V(z);
    const m = abs(v);
    return Number.isFinite(m) && m > 1e-5 ? scale(v, Math.sign(len) / m) : null;
  };
  const pts = [z0];
  let z = z0;
  for (let s = 0; s < Math.abs(len); s += ds) {
    const k1 = u(z);
    const k2 = k1 && u(add(z, scale(k1, ds / 2)));
    const k3 = k2 && u(add(z, scale(k2, ds / 2)));
    const k4 = k3 && u(add(z, scale(k3, ds)));
    if (!k4) break;
    z = add(z, scale(add(k1, scale(k2, 2), scale(k3, 2), k4), ds / 6));
    if (Math.max(Math.abs(z[0]), Math.abs(z[1])) > box || stop?.(z)) break;
    pts.push(z);
  }
  return pts;
}

/** Level curves of g on a box (marching squares), joined into long lines: one path per level. */
export function contour(g, [x0, x1], [y0, y1], levels, n = 60, o = {}) {
  const m = Math.max(4, Math.round((n * (y1 - y0)) / (x1 - x0)));
  const [dx, dy] = [(x1 - x0) / n, (y1 - y0) / m];
  const V = new Float64Array((n + 1) * (m + 1));
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) V[i * (m + 1) + j] = g([x0 + dx * i, y0 + dy * j]);
  const jump = o.jump ?? Infinity;
  const ls = [...levels].sort((a, b) => a - b);
  const nets = ls.map(() => ({pt: new Map(), next: new Map()}));
  const lower = (v) => { let [a, b] = [0, ls.length]; while (a < b) { const c = (a + b) >> 1; if (ls[c] < v) a = c + 1; else b = c; } return a; };
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      const c = i * (m + 1) + j;
      const h = [V[c], V[c + m + 1], V[c + m + 2], V[c + 1]];
      const [lo, hi] = [Math.min(...h), Math.max(...h)];
      if (!(Number.isFinite(lo) && Number.isFinite(hi)) || hi - lo > jump) continue;
      for (let l = lower(lo); l < ls.length && ls[l] < hi; l++) {
        const lv = ls[l];
        const {pt, next} = nets[l];
        const hit = [];
        for (let k = 0; k < 4; k++) {
          const [p, r] = [h[k] - lv, h[(k + 1) % 4] - lv];
          if (p > 0 === r > 0) continue;
          const t = p / (p - r);
          // Every grid edge has a number, shared by the two cells beside it.
          const id = 2 * [c, c + m + 1, c + 1, c][k] + (k % 2);
          if (!pt.has(id)) pt.set(id, [[x0 + dx * (i + t), y0 + dy * j], [x0 + dx * (i + 1), y0 + dy * (j + t)], [x0 + dx * (i + 1 - t), y0 + dy * (j + 1)], [x0 + dx * i, y0 + dy * (j + 1 - t)]][k]);
          hit.push(id);
        }
        for (let k = 0; k + 1 < hit.length; k += 2) {
          const [a, b] = [hit[k], hit[k + 1]];
          if (next.has(a)) next.get(a).push(b); else next.set(a, [b]);
          if (next.has(b)) next.get(b).push(a); else next.set(b, [a]);
        }
      }
    }
  }
  return nets.flatMap(({pt, next}) => {
    const segs = [];
    const walk = (from) => {
      const line = [pt.get(from)];
      for (let a = from; next.get(a).length; ) {
        const b = next.get(a).pop();
        const back = next.get(b);
        back.splice(back.indexOf(a), 1);
        line.push(pt.get(b));
        a = b;
      }
      if (line.length > 1) segs.push(line);
    };
    for (const [a, v] of next) if (v.length === 1) walk(a);
    for (const [a, v] of next) if (v.length) walk(a);
    return segs.length ? [{t: 'segs', c: 'muted', w: 1.2, ...o, segs, pts: segs.flat()}] : [];
  });
}
