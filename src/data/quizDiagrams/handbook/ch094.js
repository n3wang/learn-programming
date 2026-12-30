import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  rational: {
    hook: 'Just multiply the three.',
    draw: ({back}) => [
      box(60, 80, 100, 70, 'C 0.5', 'info'),
      box(200, 80, 100, 70, 'i 3', 'info'),
      box(340, 80, 100, 70, 'A 10', 'info'),
      label(520, 115, 'Q = ?', AMBER, 36),
      back(rect(455, 90, 150, 50, '#ffffff'), label(525, 115, '15 cfs', GREEN, 36)),
    ],
  },
  century: {
    hook: 'One over the period.',
    draw: ({back}) => [
      label(200, 115, '100-year storm', INK, 38),
      arrow(370, 115, 440, 115, INK, {w: 5}),
      label(530, 115, '? %', AMBER, 40),
      back(rect(465, 85, 140, 60, '#ffffff'), label(530, 115, '1 %', GREEN, 42)),
    ],
  },
  grade: {
    hook: 'Add the speed back.',
    draw: ({back}) => [
      rect(60, 150, 520, 55, '#dbeafe', INK),
      line(60, 60, 580, 100, RED, {w: 5}),
      line(60, 110, 580, 150, BLUE, {w: 5}),
      label(120, 40, 'EGL', RED, 26),
      label(540, 125, 'HGL', BLUE, 26),
      arrow(300, 125, 300, 82, INK, {w: 4}),
      label(380, 105, 'gap?', AMBER, 26),
      back(rect(330, 93, 110, 36, '#ffffff'), label(385, 110, 'V²/2g', GREEN, 28)),
    ],
  },
  inlet: {
    hook: 'Spill, then squeeze.',
    draw: ({back}) => [
      rect(40, 40, 560, 100, '#dbeafe'),
      rect(40, 140, 220, 60, '#9ca3af', INK),
      rect(380, 140, 220, 60, '#9ca3af', INK),
      arrow(320, 90, 320, 200, BLUE, {w: 8}),
      label(150, 90, 'submerged', INK, 26),
      label(480, 90, 'acts as?', INK, 30),
      back(rect(400, 65, 180, 50, '#dbeafe'), label(490, 90, 'orifice', GREEN, 34)),
    ],
  },
  storage: {
    hook: 'Hold the excess.',
    draw: ({back}) => [
      line(60, 190, 580, 190, INK, {w: 3}),
      path('M60 190 Q180 -40 300 190', 'none', RED, 5),
      path('M60 190 Q260 80 560 190', 'none', GREEN, 5),
      label(300, 45, 'new', RED, 24),
      label(480, 130, 'old', GREEN, 24),
      label(480, 60, 'storage?', AMBER, 30),
      back(path('M63 188 Q180 -30 258 130 Q180 130 63 188 Z', AMBER, AMBER, 2), label(480, 95, 'the excess area', AMBER, 26)),
    ],
  },
  flush: {
    hook: 'The first water is the dirtiest.',
    draw: ({back}) => [
      line(60, 190, 580, 190, INK, {w: 3}),
      path('M60 190 L130 40 Q200 170 560 180', 'none', '#92400e', 6),
      label(400, 35, 'concentration', INK, 26),
      label(400, 80, 'name of the start?', AMBER, 26),
      back(rect(265, 58, 270, 45, '#ffffff'), label(400, 80, 'first flush', GREEN, 34)),
    ],
  },
  pond: {
    hook: 'Retention retains.',
    draw: ({back}) => [
      path('M40 60 L110 190 L270 190 L340 60', 'none', INK, 5),
      path('M360 60 L430 190 L590 190 L660 60', 'none', INK, 5),
      path('M82 140 L110 190 L270 190 L298 140 Z', '#93c5fd', BLUE, 3),
      label(190, 40, '?', AMBER, 36),
      label(490, 40, 'dry between storms', INK, 24),
      back(rect(90, 10, 200, 60, '#ffffff'), label(190, 40, 'retention', GREEN, 32)),
    ],
  },
};
