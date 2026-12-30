import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  engine: {
    hook: 'The rest has to go somewhere.',
    draw: ({back}) => [
      box(250, 90, 140, 70, 'engine', 'plain'),
      arrow(320, 20, 320, 84, RED, {w: 10}),
      label(380, 45, '300 kW', RED, 24, 'start'),
      arrow(394, 125, 500, 125, GREEN, {w: 6}),
      label(550, 125, '100 kW', GREEN, 24),
      arrow(320, 164, 320, 225, BLUE, {w: 8}),
      back(label(200, 195, '200 kW', BLUE, 30)),
    ],
  },
  pump: {
    hook: 'Little volume, little work.',
    draw: ({back}) => [
      circle(180, 120, 78, '#fef3c7', AMBER, 5),
      circle(470, 120, 12, '#dbeafe', BLUE, 5),
      label(180, 215, '1 kg of vapour', INK, 22),
      label(470, 215, '1 kg of liquid', INK, 22),
      back(label(470, 70, 'v is tiny', GREEN, 26)),
    ],
  },
  throttle: {
    hook: 'Nothing in, nothing out.',
    draw: ({back}) => [
      line(60, 70, 260, 70, INK, {w: 5}),
      line(60, 170, 260, 170, INK, {w: 5}),
      line(380, 70, 580, 70, INK, {w: 5}),
      line(380, 170, 580, 170, INK, {w: 5}),
      path('M260 70 L320 112 L380 70 M260 170 L320 128 L380 170', 'none', INK, 5),
      label(150, 120, 'high P', RED, 26),
      label(490, 120, 'low P', BLUE, 26),
      back(label(320, 40, 'h₄ = h₃', GREEN, 30)),
    ],
  },
  cop: {
    hook: 'Moved, not made.',
    draw: ({back}) => [
      box(250, 90, 140, 70, 'fridge', 'info'),
      arrow(80, 125, 244, 125, AMBER, {w: 4}),
      label(150, 100, 'work 1', AMBER, 24),
      back(
        arrow(320, 225, 320, 166, BLUE, {w: 12}),
        label(400, 205, 'heat 3.4', BLUE, 26, 'start'),
        arrow(320, 84, 320, 20, RED, {w: 14}),
        label(400, 45, 'heat 4.4', RED, 26, 'start'),
      ),
    ],
  },
  lift: {
    hook: 'A higher climb costs more.',
    draw: ({back}) => [
      line(100, 50, 540, 50, RED, {w: 5}),
      label(580, 50, 'T_H', RED, 26),
      line(100, 130, 540, 130, BLUE, {w: 5, dash: true}),
      line(100, 195, 540, 195, BLUE, {w: 5}),
      arrow(220, 125, 220, 56, AMBER, {w: 6}),
      arrow(420, 190, 420, 56, AMBER, {w: 6}),
      back(label(500, 165, 'lower COP', GREEN, 24)),
    ],
  },
};
