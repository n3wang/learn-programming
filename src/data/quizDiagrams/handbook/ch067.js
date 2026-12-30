import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const sun = (x, y) => circle(x, y, 26, '#fde68a', AMBER, 4);

export default {
  hot: {
    hook: 'Tighter focus, hotter engine.',
    draw: ({back}) => [
      sun(70, 50),
      path('M250 50 Q 320 230 390 50', 'none', INK, 6),
      dot(320, 90, RED, 14),
      ...[280, 320, 360].map((x) => line(x, 20, 320, 90, AMBER, {w: 2, dash: true})),
      back(label(500, 110, 'dish: point focus', GREEN, 26)),
    ],
  },
  mirrors: {
    hook: 'Many mirrors, one target.',
    draw: ({back}) => [
      `<rect x="305" y="60" width="30" height="150" fill="#9ca3af" stroke="${INK}" stroke-width="3"/>`,
      `<rect x="290" y="40" width="60" height="30" fill="#f97316" stroke="${INK}" stroke-width="3"/>`,
      ...[100, 180, 460, 540].map((x) => `${line(x - 25, 205, x + 25, 185, BLUE, {w: 8})}${line(x, 190, 320, 58, AMBER, {w: 2, dash: true})}`),
      back(label(320, 25, 'heliostat field', GREEN, 26)),
    ],
  },
  voc: {
    hook: 'Brighter barely lifts it.',
    draw: ({back}) => [
      axes(130, 25, 380, 170, 'light intensity', 'Voc'),
      back(path('M140 185 C 160 90 260 65 500 45', 'none', BLUE, 6), label(370, 100, 'logarithm', GREEN, 30)),
    ],
  },
  quadrant: {
    hook: 'Volts plus, current out.',
    draw: ({back}) => [
      line(120, 115, 520, 115, INK, {w: 3}),
      line(320, 20, 320, 215, INK, {w: 3}),
      label(505, 105, 'V', INK, 22),
      label(335, 30, 'I', INK, 22),
      path('M130 165 H 330 C 420 165 430 140 450 40', 'none', BLUE, 5),
      back(`<rect x="325" y="120" width="110" height="80" fill="#86efac" opacity="0.5"/>`, label(470, 185, 'generates', GREEN, 26)),
    ],
  },
  tracker: {
    hook: 'A dc transformer.',
    draw: ({back}) => [
      box(70, 80, 130, 80, 'array', 'info'),
      box(255, 80, 130, 80, 'MPPT', 'warn'),
      box(440, 80, 130, 80, 'pump', 'plain'),
      arrow(202, 120, 252, 120, INK, {w: 6}),
      arrow(387, 120, 437, 120, INK, {w: 6}),
      back(label(320, 45, 'matches source to load', GREEN, 28)),
    ],
  },
  island: {
    hook: 'No island left alive.',
    draw: ({back}) => [
      box(90, 80, 140, 80, 'inverter', 'info'),
      box(410, 80, 140, 80, 'utility', 'gray'),
      line(230, 120, 300, 120, INK, {w: 6}),
      line(340, 120, 410, 120, INK, {w: 6}),
      label(480, 55, 'outage', RED, 28),
      back(line(300, 120, 335, 85, INK, {w: 6}), label(320, 205, 'open the switch', GREEN, 28)),
    ],
  },
  salt: {
    hook: 'Sunlight kept for later.',
    draw: ({back}) => [
      box(120, 70, 130, 110, 'hot salt', 'bad'),
      box(390, 70, 130, 110, 'cold salt', 'info'),
      arrow(252, 100, 386, 100, RED, {w: 6}),
      arrow(388, 150, 254, 150, BLUE, {w: 6}),
      back(label(320, 40, 'power after sunset', GREEN, 28)),
    ],
  },
};
