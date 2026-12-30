import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  single: {
    hook: 'One reservoir is never enough.',
    draw: ({back}) => [
      box(220, 20, 200, 60, 'hot reservoir', 'plain'),
      arrow(320, 82, 320, 112, RED, {w: 8}),
      circle(320, 150, 34, '#dbeafe', INK, 4),
      arrow(358, 150, 470, 150, BLUE, {w: 8}),
      label(545, 150, 'all work?', INK, 24),
      back(line(280, 110, 360, 190, RED, {w: 9}), line(360, 110, 280, 190, RED, {w: 9}), label(130, 150, 'impossible', RED, 26)),
    ],
  },
  property: {
    hook: 'States, not routes.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'S', 'T'),
      dot(200, 150, INK, 10),
      dot(440, 70, INK, 10),
      path('M200 150 C 260 60, 360 50, 440 70', 'none', BLUE, 5),
      path('M200 150 C 300 190, 420 160, 440 70', 'none', AMBER, 5),
      back(label(320, 215, 'same ΔS', GREEN, 28)),
    ],
  },
  boiler: {
    hook: 'The fire is where quality dies.',
    draw: ({back}) => [
      box(60, 60, 140, 120, 'boiler', 'plain'),
      box(280, 40, 130, 60, 'turbine', 'plain'),
      box(280, 140, 130, 60, 'condenser', 'plain'),
      path('M200 70 H280 M345 100 V140 M280 170 H200', 'none', INK, 5),
      back(circle(130, 120, 88, 'none', RED, 6), label(520, 120, '69 %', RED, 34)),
    ],
  },
  quality: {
    hook: 'Hotter heat does more.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'temperature', 'work from 1 kJ'),
      back(path('M110 190 C 190 90, 300 60, 520 45', 'none', GREEN, 6), label(400, 120, '1 − T0/T', GREEN, 28)),
    ],
  },
  sand: {
    hook: 'Gently, grain by grain.',
    draw: ({back}) => [
      line(230, 40, 230, 210, INK, {w: 5}),
      line(410, 40, 410, 210, INK, {w: 5}),
      line(230, 210, 410, 210, INK, {w: 5}),
      line(234, 130, 406, 130, GRAY, {w: 14}),
      ...[[290, 112], [306, 112], [322, 112], [338, 112], [354, 112], [298, 98], [314, 98], [330, 98], [346, 98], [306, 84], [322, 84], [338, 84]].map(([x, y]) => dot(x, y, AMBER, 7)),
      back(arrow(360, 84, 500, 84, GREEN, {w: 5}), label(510, 140, 'most work', GREEN, 24)),
    ],
  },
};
