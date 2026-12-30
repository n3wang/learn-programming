import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const answer = (text, size = 34, y = 100) => [rect(400, y - 36, 240, 72, '#ffffff'), label(520, y, text, GREEN, size)];
const ask = (text, size = 34, y = 100) => label(520, y, text, AMBER, size);

// Op amp triangle with the minus input at (200, 85) and plus at (200, 135).
const amp = () => [
  path('M200 55 L200 165 L310 110 Z', '#dbeafe', INK, 4),
  label(218, 85, '−', INK, 30),
  label(218, 137, '+', INK, 26),
  line(310, 110, 370, 110, INK, {w: 4}),
];
const feedback = (part) => [
  line(170, 85, 170, 30, INK, {w: 4}),
  line(170, 30, 340, 30, INK, {w: 4}),
  line(340, 30, 340, 110, INK, {w: 4}),
  part,
];
const resistor = (x, y, text) => box(x, y - 18, 70, 36, text, 'gray');

export default {
  virtual: {
    hook: 'Held together by feedback.',
    draw: ({back}) => [
      ...amp(),
      line(90, 85, 200, 85, INK, {w: 4}),
      line(90, 135, 200, 135, INK, {w: 4}),
      label(60, 85, 'v−', BLUE, 30),
      label(60, 135, 'v+', BLUE, 30),
      ask('v− ? v+'),
      back(answer('v− = v+', 40)),
    ],
  },
  inverting: {
    hook: 'Ratio, with a minus.',
    draw: ({back}) => [
      ...amp(),
      resistor(80, 85, '1 k'),
      line(40, 85, 80, 85, INK, {w: 4}),
      line(150, 85, 200, 85, INK, {w: 4}),
      line(150, 135, 200, 135, INK, {w: 4}),
      line(150, 135, 150, 185, INK, {w: 4}),
      line(130, 185, 170, 185, INK, {w: 5}),
      ...feedback(resistor(220, 30, '10 k')),
      ask('gain?'),
      back(answer('−10', 50)),
    ],
  },
  noninv: {
    hook: 'One plus the ratio.',
    draw: ({back}) => [
      ...amp(),
      resistor(60, 85, '1 k'),
      line(30, 85, 60, 85, INK, {w: 4}),
      line(30, 85, 30, 120, INK, {w: 4}),
      line(10, 120, 50, 120, INK, {w: 5}),
      line(130, 85, 200, 85, INK, {w: 4}),
      line(80, 135, 200, 135, INK, {w: 4}),
      label(50, 160, 'in', BLUE, 28),
      ...feedback(resistor(220, 30, '9 k')),
      ask('gain?'),
      back(answer('10', 50)),
    ],
  },
  buffer: {
    hook: 'Copies without loading.',
    draw: ({back}) => [
      ...amp(),
      line(170, 85, 200, 85, INK, {w: 4}),
      line(80, 135, 200, 135, INK, {w: 4}),
      label(50, 135, 'in', BLUE, 28),
      ...feedback(line(170, 30, 340, 30, INK, {w: 4})),
      ask('use?'),
      back(answer('isolate load', 32)),
    ],
  },
  integrator: {
    hook: 'The capacitor accumulates.',
    draw: ({back}) => [
      ...amp(),
      resistor(80, 85, 'R'),
      line(40, 85, 80, 85, INK, {w: 4}),
      line(150, 85, 200, 85, INK, {w: 4}),
      line(170, 85, 170, 30, INK, {w: 4}),
      line(170, 30, 240, 30, INK, {w: 4}),
      line(240, 10, 240, 50, INK, {w: 6}),
      line(265, 10, 265, 50, INK, {w: 6}),
      line(265, 30, 340, 30, INK, {w: 4}),
      line(340, 30, 340, 110, INK, {w: 4}),
      ask('does?'),
      back(answer('integrates', 36)),
    ],
  },
  impedance: {
    hook: 'Feedback multiplies it.',
    draw: ({back}) => [
      ...amp(),
      line(170, 85, 200, 85, INK, {w: 4}),
      arrow(60, 135, 195, 135, AMBER, {w: 6}),
      ...feedback(line(170, 30, 340, 30, INK, {w: 4})),
      label(110, 170, 'Zin', INK, 30),
      ask('Zin ≈ ?'),
      back(answer('a Zi', 46)),
    ],
  },
  slew: {
    hook: 'Too slow to keep up.',
    draw: ({back}) => [
      path('M40 110 Q85 -30 130 110 T220 110 T310 110 T400 110', 'none', GRAY, 4),
      path('M40 130 L85 75 L130 140 L175 75 L220 140 L265 75 L310 140 L355 75 L400 140', 'none', RED, 5),
      ask('cause?'),
      back(answer('slew rate', 40)),
    ],
  },
};
