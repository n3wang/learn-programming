import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  intensity: {
    hook: 'One magnitude, many intensities.',
    draw: ({back}) => [
      dot(120, 120, RED, 12),
      [60, 130, 220].map((rad) => path(`M${120 + rad * 0.5} ${120 - rad * 0.42} Q${120 + rad * 1.1} 120 ${120 + rad * 0.5} ${120 + rad * 0.42}`, 'none', GRAY, 3)).join(''),
      box(420, 90, 110, 60, 'town', 'info', {z: 20}),
      back(label(520, 40, 'intensity: here', GREEN, 22), label(120, 224, 'magnitude: there', RED, 20)),
    ],
  },
  spectrum: {
    hook: 'Each period is a different building.',
    draw: ({back}) => [
      [[120, 70], [220, 100], [320, 140]].map(([x, h]) => [line(x, 190, x, 190 - h, GRAY, {w: 5}), circle(x, 190 - h, 14, '#fff', BLUE, 4)].join('')).join(''),
      ground(70, 380, 190),
      arrow(150, 215, 300, 215, AMBER, {w: 4}),
      axes(430, 40, 170, 140, '', 'peak'),
      back(path('M430 180 Q470 40 500 90 T590 160', 'none', RED, 4), label(515, 214, 'period', GREEN, 22)),
    ],
  },
  liquefy: {
    hook: 'Loose, wet, uniform sand.',
    draw: ({back}) => [
      line(80, 80, 560, 80, BLUE, {w: 3, dash: 1}),
      label(590, 80, 'water', BLUE, 16),
      Array.from({length: 24}, (_, i) => circle(110 + (i % 8) * 60, 110 + Math.floor(i / 8) * 38, 15, '#fde68a', AMBER, 3)).join(''),
      box(250, 26, 140, 50, 'building', 'gray', {z: 18}),
      back([150, 330, 510].map((x) => arrow(x, 128, x, 82, RED, {w: 3})).join(''), label(100, 40, 'loses strength', RED, 19)),
    ],
  },
  pounding: {
    hook: 'They sway out of step.',
    draw: ({back}) => [
      ground(150, 500, 205),
      box(240, 40, 76, 165, '', 'gray'),
      box(324, 80, 76, 125, '', 'gray'),
      arrow(150, 220, 250, 220, AMBER, {w: 4}),
      back(path('M320 90 l-16 -14 M320 90 l16 -18 M320 90 l18 10 M320 90 l-18 12', 'none', RED, 5), label(500, 90, 'pounding', RED, 26)),
    ],
  },
  moment: {
    hook: '10 to the 1.5 is about 32.',
    draw: ({back}) => [
      box(150, 150, 46, 46, '', 'info'),
      label(173, 220, 'M 6', INK, 20),
      label(440, 220, 'M 7', INK, 20),
      back(box(310, 30, 262, 166, '32 ×', 'bad', {z: 34})),
    ],
  },
};
