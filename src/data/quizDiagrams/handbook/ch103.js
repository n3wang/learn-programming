import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  steps: {
    hook: 'Fold, shift, times, sum.',
    draw: ({back}) => [
      box(30, 60, 120, 70, 'fold', 'gray'),
      arrow(155, 95, 185, 95, INK, {w: 4}),
      box(190, 60, 120, 70, 'shift', 'gray'),
      arrow(315, 95, 345, 95, INK, {w: 4}),
      box(350, 60, 120, 70, '?', 'warn'),
      arrow(475, 95, 505, 95, INK, {w: 4}),
      box(510, 60, 120, 70, '?', 'warn'),
      back(box(350, 60, 120, 70, 'multiply', 'good'), box(510, 60, 120, 70, 'integrate', 'good')),
    ],
  },
  length: {
    hook: 'Add, then take one.',
    draw: ({back}) => [
      label(170, 60, 'N₁ = 4', BLUE, 36),
      label(470, 60, 'N₂ = 6', RED, 36),
      label(320, 150, 'output: ?', AMBER, 38),
      back(rect(190, 120, 270, 62, '#ffffff'), label(320, 150, 'output: 9', GREEN, 40)),
    ],
  },
  shift: {
    hook: 'A late impulse, a late copy.',
    draw: ({back}) => [
      line(40, 140, 600, 140, INK, {w: 3}),
      path('M80 140 L110 60 L170 140', 'none', BLUE, 6),
      arrow(330, 140, 330, 40, RED, {w: 6}),
      label(330, 170, 'δ(t − 3)', RED, 28),
      label(500, 60, '∗ → ?', AMBER, 36),
      back(path('M430 140 L460 60 L520 140', 'none', GREEN, 6), rect(420, 6, 210, 66, '#ffffff'), label(520, 36, 'x(t − 3)', GREEN, 32)),
    ],
  },
  product: {
    hook: 'Star there, dot here.',
    draw: ({back}) => [
      label(320, 60, 'y = h ∗ x', INK, 40),
      label(320, 155, 'Y = H ? X', AMBER, 40),
      back(rect(200, 124, 240, 62, '#ffffff'), label(320, 155, 'Y = H · X', GREEN, 40)),
    ],
  },
  matched: {
    hook: 'Play it backwards.',
    draw: ({back}) => [
      path('M60 150 L200 40 L200 150 Z', '#dbeafe', BLUE, 5),
      label(130, 185, 's(t)', BLUE, 30),
      label(470, 100, '?', AMBER, 60),
      back(rect(400, 40, 150, 115, '#ffffff'), path('M400 40 L400 150 L540 150 Z', '#dcfce7', GREEN, 5), label(470, 185, 's(t₀ − t)', GREEN, 30)),
    ],
  },
  stable: {
    hook: 'A finite area.',
    draw: ({back}) => [
      line(60, 160, 440, 160, INK, {w: 3}),
      path('M60 160 L60 40 C120 140 240 155 440 158', '#dbeafe', BLUE, 5),
      label(520, 70, '∫|h| ?', AMBER, 36),
      back(rect(440, 42, 180, 58, '#ffffff'), label(530, 70, '∫|h| < ∞', GREEN, 36)),
    ],
  },
  causal: {
    hook: 'Nothing before the kick.',
    draw: ({back}) => [
      line(40, 140, 600, 140, INK, {w: 3}),
      line(320, 20, 320, 180, GRAY, {w: 3}),
      path('M320 140 L320 50 C360 130 450 138 590 139', 'none', BLUE, 6),
      label(180, 100, 'h = ?', AMBER, 40),
      back(rect(110, 70, 150, 58, '#ffffff'), label(185, 100, 'h = 0', GREEN, 40), line(40, 140, 320, 140, GREEN, {w: 8})),
    ],
  },
};
