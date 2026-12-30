import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const wheel = () => `${circle(370, 110, 60, '#e5e7eb', INK, 5)}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => circle(370 + 72 * Math.cos((i * Math.PI) / 4), 110 + 72 * Math.sin((i * Math.PI) / 4), 13, '#fde68a', AMBER, 3)).join('')}`;
const jet = () => `${path('M80 165 L180 172 V192 L80 199 Z', '#9ca3af', INK, 3)}${arrow(182, 182, 340, 182, BLUE, {w: 10})}`;

export default {
  impulse: {
    hook: 'Jet first, then push.',
    draw: ({back}) => [wheel(), jet(), back(label(140, 90, 'in open air', GREEN, 28))],
  },
  select: {
    hook: 'High and thin: buckets.',
    draw: ({back}) => [
      path('M80 30 L130 30 L300 190 L80 190 Z', '#e5e7eb', GRAY, 3),
      line(115, 30, 300, 190, BLUE, {w: 4}),
      label(260, 45, 'H = 1000 m', INK, 26),
      label(450, 100, 'small Q', BLUE, 28),
      back(label(450, 170, 'Pelton', GREEN, 34)),
    ],
  },
  bucket: {
    hook: 'Run at half the jet.',
    draw: ({back}) => [
      arrow(80, 120, 320, 120, BLUE, {w: 9}),
      label(190, 98, 'jet V', BLUE, 28),
      path('M360 70 C 430 75 430 165 360 170', 'none', INK, 8),
      arrow(420, 120, 520, 120, AMBER, {w: 6}),
      label(470, 98, 'u = ?', AMBER, 26),
      back(`<rect x="430" y="70" width="90" height="38" fill="#fff"/>`, label(470, 98, 'u = V/2', GREEN, 28)),
    ],
  },
  kaplan: {
    hook: 'Twist the blades too.',
    draw: ({back}) => [
      circle(320, 120, 30, '#9ca3af', INK, 4),
      path('M320 90 C 280 30 370 20 345 95 Z', '#e5e7eb', INK, 3),
      path('M346 135 C 420 150 370 225 320 150 Z', '#e5e7eb', INK, 3),
      path('M294 135 C 240 190 200 100 291 110 Z', '#e5e7eb', INK, 3),
      back(path('M395 55 q35 30 30 70', 'none', GREEN, 4), arrow(424, 110, 425, 128, GREEN, {w: 4}), label(510, 90, 'pitch', GREEN, 30)),
    ],
  },
  setting: {
    hook: 'Deeper is safer.',
    draw: ({back}) => [
      `<rect x="60" y="100" width="520" height="110" fill="#bfdbfe"/>`,
      label(110, 92, 'tailwater', BLUE, 22),
      circle(320, 55, 26, '#f59e0b', INK, 3),
      label(430, 60, 'bubbles?', RED, 26),
      back(arrow(320, 85, 320, 135, GREEN, {w: 6}), circle(320, 165, 26, '#86efac', INK, 3), label(450, 170, 'z down', GREEN, 30)),
    ],
  },
  draft: {
    hook: 'Widen to slow, slow to gain.',
    draw: ({back}) => [
      circle(180, 70, 35, '#f59e0b', INK, 4),
      path('M160 105 C 160 170 250 175 500 200 V140 C 300 140 205 145 200 105', '#dbeafe', BLUE, 4),
      back(arrow(230, 155, 330, 162, RED, {w: 8}), arrow(400, 170, 460, 172, RED, {w: 3}), label(420, 105, 'speed falls, head regained', GREEN, 24)),
    ],
  },
  surge: {
    hook: 'A place for the water to go.',
    draw: ({back}) => [
      line(60, 60, 140, 60, BLUE, {w: 4}),
      line(140, 80, 480, 180, INK, {w: 12}),
      box(490, 160, 80, 45, 'turbine', 'gray'),
      back(`<rect x="290" y="40" width="50" height="90" fill="#dbeafe" stroke="${GREEN}" stroke-width="4"/>`, arrow(315, 120, 315, 60, BLUE, {w: 5}), label(440, 60, 'surge tank', GREEN, 28)),
    ],
  },
};
