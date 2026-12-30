/**
 * Helpers for the handbook formula explorers, one file per chapter:
 * handbook/<file>.js default-exports {name: preset}, used in a lesson as
 * <FormulaExplorer preset="hb/<file>/<name>" />.
 */
import {GRAY, INK, arrow, box, curve, dot, line, renderDiagram, t} from '@site/src/data/quizDiagrams/kit';

export {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, curve, dot, line, t} from '@site/src/data/quizDiagrams/kit';

export const r = (n, d = 1) => +Number(n).toFixed(d);
export const sketch = (parts) => renderDiagram({draw: () => parts}, false);
export const range = (from, to, step) =>
  Array.from({length: Math.round((to - from) / step) + 1}, (_, i) => +(from + i * step).toFixed(6));
/** Points for a line chart, highlighting the one nearest the current value. */
export const series = (from, to, n, f, current) => {
  const xs = Array.from({length: n + 1}, (_, i) => from + ((to - from) * i) / n);
  const near = xs.reduce((best, x, i) => (Math.abs(x - current) < Math.abs(xs[best] - current) ? i : best), 0);
  return xs.map((x, i) => ({x: +x.toPrecision(4), y: +f(x).toPrecision(6), highlight: i === near}));
};
/** An arrow that disappears instead of drawing a stray head when too short. */
export const force = (x1, y1, x2, y2, color, w = 4) =>
  Math.hypot(x2 - x1, y2 - y1) < 6 ? '' : arrow(x1, y1, x2, y2, color, {w});
export const path = (d, fill = 'none', stroke = INK, w = 3) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
export const circle = (x, y, rad, fill = 'none', stroke = INK, w = 3) =>
  `<circle cx="${x}" cy="${y}" r="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
/** Polyline through [x, y] pixel points. */
export const poly = (pts, color = INK, w = 3, fill = 'none') =>
  path('M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L'), fill, color, w);
/** Horizontal bars [{label, value, color, text}], scaled to the largest value. */
export const bars = (items, {max, x = 170, w = 380, y = 30, gap = 52} = {}) => {
  const m = max || Math.max(...items.map((i) => Math.abs(i.value)), 1e-9);
  return items.map((it, k) => {
    const len = Math.max(2, (Math.abs(it.value) / m) * w);
    return [
      t(x - 12, y + k * gap + 16, it.label, {a: 'end', z: 17, b: 1}),
      `<rect x="${x}" y="${y + k * gap}" width="${len.toFixed(1)}" height="30" rx="4" fill="${it.color || GRAY}"/>`,
      t(x + len + 8, y + k * gap + 16, it.text ?? String(r(it.value)), {a: 'start', z: 16}),
    ];
  });
};
