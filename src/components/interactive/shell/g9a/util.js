import React from 'react';
import { gcd } from '../examKit';
import GeoFig from '../../GeoFig';

/** Shared helpers for 九年级上册 generators. */

/** Best rational p/q (q ≤ 60) for a number that is meant to be a simple fraction. */
export function frac(v) {
  if (Number.isInteger(v)) return [v, 1];
  for (let q = 2; q <= 60; q++) {
    const p = Math.round(v * q);
    if (Math.abs(p / q - v) < 1e-9) {
      const g = gcd(Math.abs(p), q);
      return [p / g, q / g];
    }
  }
  return [v, 1];
}

/** TeX for a number: integers plain, simple fractions as \frac, else a rounded decimal. */
export function ftex(v) {
  const [p, q] = frac(v);
  if (q === 1) return Number.isInteger(p) ? String(p) : String(Number(v.toFixed(4)));
  return `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}`;
}

/** Plain-text number for answers: 3, -1/2. */
export function fplain(v) {
  const [p, q] = frac(v);
  return q === 1 ? String(Number(Number(p).toFixed(4))) : `${p}/${q}`;
}

/** (−3) in parentheses when negative, for substitution steps. */
export const fpar = (v) => (v < 0 ? `\\left(${ftex(v)}\\right)` : ftex(v));

/** Coefficient times variable: 1→x, −1→−x, ½→\frac12 x. `first` controls the leading sign style. */
function term(c, body, first) {
  if (c === 0) return '';
  const abs = Math.abs(c);
  const coef = body && abs === 1 ? '' : ftex(abs);
  const t = `${coef}${body}`;
  if (first) return c < 0 ? `-${t}` : t;
  return c < 0 ? ` - ${t}` : ` + ${t}`;
}

/** ax² + bx + c in TeX (fractional coefficients allowed). */
export function quadTex(a, b, c, v = 'x') {
  const parts = [];
  for (const [co, body] of [
    [a, `${v}^2`],
    [b, v],
    [c, ''],
  ]) {
    if (co !== 0) parts.push(term(co, body, parts.length === 0));
  }
  return parts.length ? parts.join('') : '0';
}

/** (x − h) written nicely: x − 3, x + 2, x. */
export const shiftTex = (h, v = 'x') => (h === 0 ? v : h > 0 ? `${v} - ${ftex(h)}` : `${v} + ${ftex(-h)}`);

/** a(x − h)² + k in TeX. */
export function vertexTex(a, h, k, v = 'x') {
  const sq = h === 0 ? `${v}^2` : `(${shiftTex(h, v)})^2`;
  const head = a === 1 ? sq : a === -1 ? `-${sq}` : `${ftex(a)}${sq}`;
  return k === 0 ? head : `${head} ${k < 0 ? '-' : '+'} ${ftex(Math.abs(k))}`;
}

/** a(x − r1)(x − r2) in TeX. */
export function rootFormTex(a, r1, r2, v = 'x') {
  const head = a === 1 ? '' : a === -1 ? '-' : ftex(a);
  if (r1 === r2) return `${head}(${shiftTex(r1, v)})^2`;
  return `${head}(${shiftTex(r1, v)})(${shiftTex(r2, v)})`;
}

/** k/x in TeX. */
export const invTex = (k, v = 'x') => (k < 0 ? `-\\dfrac{${ftex(-k)}}{${v}}` : `\\dfrac{${ftex(k)}}{${v}}`);

const COLORS = ['#e0245e', '#4a90d9', '#2a9d8f', '#f39c12'];

/**
 * Function-graph figure: fns = [{ f, label, from?, to? }]; marks = { A: [x, y] } labelled points.
 * Range is [x0, x1, y0, y1] (grid units).
 */
export function graphFig({ fns, marks = {}, range, width = 260, dashed = [], segments = [], caption, labelPos }) {
  const curves = fns.map((g, i) => ({ f: g.f, from: g.from, to: g.to, color: g.color || COLORS[i], dash: g.dash }));
  const legend = fns.some((g) => g.label) && fns.length > 1 ? fns.map((g, i) => ({ label: g.label, color: g.color || COLORS[i] })) : undefined;
  const points = { ...marks };
  const hide = [];
  dashed.forEach((d, i) => {
    points[`D${i}a`] = d[0];
    points[`D${i}b`] = d[1];
    hide.push(`D${i}a`, `D${i}b`);
  });
  if (!Object.keys(points).length) {
    points.Z = [0, 0];
    hide.push('Z');
  }
  return (
    <GeoFig
      grid
      width={width}
      range={range}
      points={points}
      hide={hide}
      curves={curves}
      legend={legend}
      labelPos={labelPos}
      caption={caption}
      segments={[...dashed.map((_, i) => ({ s: [`D${i}a`, `D${i}b`], dash: true, color: '#8a9bb0' })), ...segments]}
    />
  );
}

/** Choose a random element different from `avoid`. */
export const pickOther = (arr, avoid) => {
  const rest = arr.filter((v) => v !== avoid);
  return rest[Math.floor(Math.random() * rest.length)];
};

/** Fraction answer as TeX \dfrac (reduced), e.g. probabilities. */
export function probTex(m, n) {
  const g = gcd(m, n);
  const p = m / g;
  const q = n / g;
  return q === 1 ? String(p) : `\\dfrac{${p}}{${q}}`;
}
