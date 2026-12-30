import {BLUE, GRAY, INK, arrow, box, dot, line, t} from '../kit.js';

// Drawing helpers shared by the Engineering Handbook pictures.
export const label = (x, y, s, c = INK, z = 18, a = 'middle') => t(x, y, s, {c, z, b: 1, a});
export const circle = (x, y, r, fill = 'none', stroke = INK, w = 3) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
export const path = (d, fill = 'none', stroke = INK, w = 3) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
/** Curve y = f(u), u from 0 to 1, drawn in the box x, y, w, h (f returns 0 to 1, upwards). */
export const plot = (x, y, w, h, f, color = BLUE, sw = 3) =>
  path(
    'M' + Array.from({length: 81}, (_, i) => `${(x + (w * i) / 80).toFixed(1)} ${(y + h - h * f(i / 80)).toFixed(1)}`).join('L'),
    'none', color, sw,
  );
export const axes = (x, y, w, h, xl = '', yl = '') => [
  arrow(x, y + h, x + w + 14, y + h, GRAY, {w: 2}),
  arrow(x, y + h, x, y - 10, GRAY, {w: 2}),
  xl ? t(x + w, y + h + 18, xl, {c: GRAY, z: 15, a: 'end'}) : '',
  yl ? t(x + 10, y - 4, yl, {c: GRAY, z: 15, a: 'start'}) : '',
];
export const ground = (x1, x2, y) => [
  line(x1, y, x2, y, INK, {w: 4}),
  Array.from({length: Math.floor((x2 - x1) / 22)}, (_, i) => line(x1 + i * 22 + 4, y + 16, x1 + i * 22 + 20, y + 2, GRAY, {w: 2})).join(''),
];
/** Zig-zag spring from (x1, y) to (x2, y). */
export const spring = (x1, x2, y, color = INK, n = 8) => {
  const s = (x2 - x1 - 30) / n;
  return path(`M${x1} ${y}h15` + Array.from({length: n}, (_, i) => `L${x1 + 15 + s * (i + 0.5)} ${y + (i % 2 ? 14 : -14)}`).join('') + `L${x2 - 15} ${y}h15`, 'none', color, 3);
};
/** A row of boxes joined by arrows; items are [text, kind]. */
export const chain = (items, {y = 90, h = 70, x = 20, w = 600, gap = 34, z = 18} = {}) => {
  const bw = (w - gap * (items.length - 1)) / items.length;
  return items.map(([text, kind], i) => [
    box(x + i * (bw + gap), y, bw, h, text, kind || 'info', {z}),
    i ? arrow(x + i * (bw + gap) - gap + 2, y + h / 2, x + i * (bw + gap) - 3, y + h / 2, INK, {w: 3}) : '',
  ]);
};
export {arrow, box, dot, line, t};
