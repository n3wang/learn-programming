/** Complex arithmetic on [re, im] pairs, plus small numeric helpers. */
export const TAU = 2 * Math.PI;
export const rad = (deg) => (deg * Math.PI) / 180;
export const deg = (r) => (r * 180) / Math.PI;

export const O = [0, 0];
export const I = [0, 1];
export const add = (...zs) => zs.reduce((s, z) => [s[0] + z[0], s[1] + z[1]], [0, 0]);
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
export const scale = (a, k) => [a[0] * k, a[1] * k];
export const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
export const conj = (a) => [a[0], -a[1]];
export const abs = (a) => Math.hypot(a[0], a[1]);
export const arg = (a) => Math.atan2(a[1], a[0]);
export const div = (a, b) => {
  const d = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
};
export const pol = (r, t) => [r * Math.cos(t), r * Math.sin(t)];
export const exp = (z) => pol(Math.exp(z[0]), z[1]);
export const log = (z) => [Math.log(abs(z)), arg(z)];
export const sqrt = (z) => pol(Math.sqrt(abs(z)), arg(z) / 2);
export const ipow = (z, n) => {
  let w = [1, 0];
  for (let i = 0; i < n; i++) w = mul(w, z);
  return w;
};
export const cos = (z) => [Math.cos(z[0]) * Math.cosh(z[1]), -Math.sin(z[0]) * Math.sinh(z[1])];
export const sin = (z) => [Math.sin(z[0]) * Math.cosh(z[1]), Math.cos(z[0]) * Math.sinh(z[1])];
export const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const mid = (a, b) => lerp(a, b, 0.5);
/** Rotate z about c by angle t. */
export const rotAbout = (z, c, t) => add(c, mul(pol(1, t), sub(z, c)));

/** n+1 evenly spaced samples of f on [a, b]. */
export const sample = (f, a, b, n = 80) =>
  Array.from({length: n + 1}, (_, i) => f(a + ((b - a) * i) / n));
export const range = (n) => Array.from({length: n}, (_, i) => i);

/** Continuous argument of (z - c) along a path, starting from the principal value. */
export function unwrap(path, c = O) {
  let prev = null;
  let acc = 0;
  return path.map((z) => {
    const a = arg(sub(z, c));
    if (prev === null) acc = a;
    else {
      let d = a - prev;
      while (d > Math.PI) d -= TAU;
      while (d < -Math.PI) d += TAU;
      acc += d;
    }
    prev = a;
    return acc;
  });
}

/** The three roots of x³ = 3px + 2q (complex arithmetic throughout, Cardano). */
export function cardano(p, q) {
  const root = sqrt([q * q - p * p * p, 0]);
  let S = add([q, 0], root);
  if (abs(S) < 1e-9) S = sub([q, 0], root);
  if (abs(S) < 1e-9) return {S, T: O, s: [O, O, O], t: [O, O, O], x: [O, O, O]};
  const s = [0, 1, 2].map((k) => pol(Math.cbrt(abs(S)), (arg(S) + TAU * k) / 3));
  const t = s.map((z) => div([p, 0], z));
  return {S, T: ipow(t[0], 3), s, t, x: s.map((z, i) => add(z, t[i]))};
}

/** Smallest "nice" half-width that contains m. */
export function nice(m) {
  for (const h of [0.5, 1, 1.5, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64, 96, 128, 200, 400, 800, 1600]) {
    if (m * 1.12 <= h) return h;
  }
  return m * 1.2;
}

/** Convex hull (monotone chain). */
export function hull(points) {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (pts) => {
    const h = [];
    for (const z of pts) {
      while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], z) <= 0) h.pop();
      h.push(z);
    }
    h.pop();
    return h;
  };
  return [...half(p), ...half(p.reverse())];
}

/** Number → short string, with a true minus sign and no "-0". */
export function f(x, d = 2) {
  if (!Number.isFinite(x)) return '∞';
  const r = Number(x.toFixed(d));
  return String(Object.is(r, -0) ? 0 : r).replace('-', '−');
}
/** Complex → "a + bi". */
export function fz(z, d = 2) {
  const im = Number(z[1].toFixed(d));
  return `${f(z[0], d)} ${im < 0 ? '−' : '+'} ${f(Math.abs(im), d)}i`;
}
export const fdeg = (r, d = 0) => `${f(deg(r), d)}°`;
