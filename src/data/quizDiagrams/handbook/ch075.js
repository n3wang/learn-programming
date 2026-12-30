import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, label, line, path} from './common.js';

const bar = (x, w, c) => `<rect x="${x}" y="70" width="${w}" height="70" fill="${c}" stroke="${INK}" stroke-width="3"/>`;

export default {
  waste: {
    hook: 'Do not throw the heat away.',
    draw: ({back}) => [
      bar(100, 150, '#93c5fd'),
      bar(250, 290, '#d1d5db'),
      label(175, 115, 'power', INK, 26),
      label(480, 115, 'rejected', INK, 26),
      back(bar(250, 170, '#fde68a'), label(335, 115, 'used heat', INK, 26), label(320, 195, 'same fuel, more output', GREEN, 28)),
    ],
  },
  topping: {
    hook: 'Top of the temperature ladder: power.',
    draw: ({back}) => [
      box(60, 80, 150, 70, 'fuel', 'gray'),
      box(250, 80, 150, 70, '1st ?', 'plain'),
      box(440, 80, 150, 70, '2nd ?', 'plain'),
      arrow(210, 115, 248, 115, INK, {w: 5}),
      arrow(400, 115, 438, 115, INK, {w: 5}),
      back(box(250, 80, 150, 70, 'power', 'good'), box(440, 80, 150, 70, 'heat', 'warn')),
    ],
  },
  carnot: {
    hook: 'One minus cold over hot.',
    draw: ({back}) => [
      box(200, 20, 240, 55, 'hot 893 K', 'bad'),
      box(200, 160, 240, 55, 'cold 288 K', 'info'),
      arrow(320, 78, 320, 156, AMBER, {w: 14}),
      back(label(470, 125, '68 %', GREEN, 40)),
    ],
  },
  purpa: {
    hook: 'Heat counts half.',
    draw: ({back}) => [
      bar(120, 132, '#93c5fd'),
      bar(252, 136, '#fde68a'),
      label(186, 115, 'E 33', INK, 26),
      label(320, 115, 'Q 34', INK, 26),
      label(470, 115, '% of fuel', INK, 24),
      back(label(320, 190, '33 + 17 = 50 %', GREEN, 32)),
    ],
  },
  quality: {
    hook: 'Work beats warmth.',
    draw: ({back}) => [
      label(170, 80, '1 kWh power', BLUE, 30),
      label(470, 80, '1 kWh heat', AMBER, 30),
      label(320, 140, 'equal value?', INK, 28),
      back(label(320, 200, 'heat ≈ half as much work', GREEN, 28)),
    ],
  },
  tracking: {
    hook: 'Follow heat, trade power.',
    draw: ({back}) => [
      box(60, 80, 160, 70, 'CHP', 'gray'),
      box(420, 20, 160, 70, 'site', 'plain'),
      box(420, 150, 160, 70, 'grid', 'plain'),
      arrow(220, 100, 415, 55, BLUE, {w: 8}),
      label(320, 40, 'demand met', INK, 22),
      back(arrow(220, 130, 415, 185, GREEN, {w: 8}), label(270, 200, 'surplus sold', GREEN, 26)),
    ],
  },
  peak: {
    hook: 'Run only for the spikes.',
    draw: ({back}) => [
      path('M80 170 L200 165 L260 60 L300 165 L400 160 L450 50 L500 165 L580 170', 'none', INK, 5),
      line(80, 120, 580, 120, GRAY, {w: 3, dash: true}),
      label(330, 215, 'daily demand', INK, 24),
      back(path('M225 120 L260 60 L283 120 Z', '#86efac', GREEN, 3), path('M422 120 L450 50 L477 120 Z', '#86efac', GREEN, 3), label(350, 45, 'peaks', GREEN, 28)),
    ],
  },
};
