import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  phi: {
    hook: 'More air than fuel needs.',
    draw: ({back}) => [
      line(100, 130, 540, 130, INK, {w: 5}),
      line(320, 112, 320, 148, INK, {w: 5}),
      label(320, 175, 'φ = 1', INK, 26),
      dot(250, 130, AMBER, 14),
      label(250, 85, '0.9', AMBER, 30),
      back(label(140, 175, 'lean', GREEN, 28), label(500, 175, 'rich', RED, 28)),
    ],
  },
  stack: {
    hook: 'Warm air, sent outside.',
    draw: ({back}) => [
      box(120, 130, 250, 80, 'furnace', 'warn'),
      path('M300 130 V30 H360 V130', 'none', INK, 4),
      arrow(330, 120, 330, 25, RED, {w: 8}),
      arrow(40, 170, 114, 170, BLUE, {w: 8}),
      label(70, 140, 'air', BLUE, 24),
      back(label(490, 70, 'heat lost', RED, 28)),
    ],
  },
  regen: {
    hook: 'Take turns.',
    draw: ({back}) => [
      box(120, 60, 140, 140, 'bricks', 'bad'),
      box(380, 60, 140, 140, 'bricks', 'info'),
      arrow(190, 20, 190, 54, RED, {w: 6}),
      arrow(450, 54, 450, 20, BLUE, {w: 6}),
      back(label(320, 130, '⇄', GREEN, 56), label(320, 222, 'regenerator', GREEN, 26)),
    ],
  },
  flashback: {
    hook: 'Keep them apart.',
    draw: ({back}) => [
      box(60, 60, 300, 40, 'O₂', 'info'),
      box(60, 130, 300, 40, 'fuel', 'warn'),
      path('M370 80 Q 440 40, 580 115 Q 440 190, 370 150 Z', '#fed7aa', AMBER, 4),
      back(label(210, 215, 'no mixture inside to explode', GREEN, 24)),
    ],
  },
  staging: {
    hook: 'A step at a time.',
    draw: ({back}) => [
      box(60, 100, 130, 40, 'burner', 'gray'),
      path('M192 120 Q 320 60, 580 120 Q 320 180, 192 120 Z', '#fed7aa', AMBER, 4),
      arrow(300, 30, 300, 92, BLUE, {w: 6}),
      arrow(420, 30, 420, 92, BLUE, {w: 6}),
      back(label(360, 215, 'lower peak, less NOx', GREEN, 26)),
    ],
  },
  avail: {
    hook: 'Cooler stack, more useful heat.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'exhaust T', 'available'),
      back(line(120, 50, 500, 180, BLUE, {w: 6}), arrow(380, 110, 260, 70, GREEN, {w: 5}), label(450, 70, 'go left', GREEN, 26)),
    ],
  },
};
