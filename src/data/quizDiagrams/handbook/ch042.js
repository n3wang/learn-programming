import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const pipe = (y1, y2) => [line(60, y1, 580, y1, INK, {w: 5}), line(60, y2, 580, y2, INK, {w: 5})];
const bubbles = [[140, 120], [210, 90], [260, 140], [330, 105], [400, 135], [470, 95], [530, 125]];

export default {
  void: {
    hook: 'Steam takes up room.',
    draw: ({back}) => [
      pipe(60, 180),
      label(320, 30, '1 % steam by mass', INK, 24),
      back(path('M60 62 H580 V178 H60 Z', '#e5e7eb', 'none', 0), line(60, 172, 580, 172, BLUE, {w: 10}), label(320, 120, 'over 90 % of the volume', GREEN, 28)),
    ],
  },
  superficial: {
    hook: 'Half the room, double the speed.',
    draw: ({back}) => [
      pipe(60, 180),
      line(60, 120, 580, 120, GRAY, {w: 3}),
      label(130, 92, 'vapour', INK, 22),
      label(130, 150, 'liquid', BLUE, 22),
      label(320, 30, 'j = 2 m/s, α = 0.5', INK, 24),
      back(arrow(240, 90, 500, 90, GREEN, {w: 7}), label(370, 215, 'u = 4 m/s', GREEN, 28)),
    ],
  },
  flooding: {
    hook: 'The updraught wins.',
    draw: ({back}) => [
      line(250, 20, 250, 220, INK, {w: 5}),
      line(390, 20, 390, 220, INK, {w: 5}),
      line(262, 30, 262, 200, BLUE, {w: 10}),
      line(378, 30, 378, 200, BLUE, {w: 10}),
      arrow(320, 200, 320, 60, GRAY, {w: 7}),
      back(label(500, 90, 'liquid held up', RED, 24)),
    ],
  },
  ledinegg: {
    hook: 'A steep supply pins the flow.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'flow', 'Δp'),
      path('M100 190 C 220 20, 270 60, 320 110 S 430 170, 520 50', 'none', BLUE, 5),
      back(line(320, 40, 320, 190, GREEN, {w: 6}), label(420, 45, 'steep supply', GREEN, 22)),
    ],
  },
  pressure: {
    hook: 'The phases grow alike.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'pressure', 'multiplier'),
      back(path('M120 45 C 200 150, 300 172, 520 178', 'none', BLUE, 6), label(430, 140, '→ 1 at critical', GREEN, 24)),
    ],
  },
};
