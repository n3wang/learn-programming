import {GRAY, INK, box, dot, line, t} from '../kit.js';

// Small drawing helpers shared by the mechanics-of-materials pictures.
export const label = (x, y, s, c = INK, z = 18, a = 'middle') => t(x, y, s, {c, z, b: 1, a});
export const beam = (x1, x2, y, h = 14) => box(x1, y, x2 - x1, h, '', 'gray');
export const pin = (x, y) => `<path d="M${x} ${y}l-16 26h32z" fill="#d1d5db" stroke="${INK}" stroke-width="2"/>` + dot(x, y, INK, 6);
export const roller = (x, y) =>
  `<circle cx="${x}" cy="${y + 10}" r="10" fill="#d1d5db" stroke="${INK}" stroke-width="2"/>` + line(x - 22, y + 22, x + 22, y + 22, INK, {w: 3});
export const fixedWall = (x, y1, y2) =>
  line(x, y1, x, y2, INK, {w: 5}) +
  Array.from({length: Math.floor((y2 - y1) / 16)}, (_, i) => line(x - 14, y1 + i * 16 + 16, x, y1 + i * 16 + 2, GRAY, {w: 2})).join('');
export const circle = (x, y, r, fill = 'none', stroke = INK, w = 3) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
export const path = (d, fill = 'none', stroke = INK, w = 3) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
