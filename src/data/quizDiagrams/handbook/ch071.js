import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  pump: {
    hook: 'Shrink it, then pump it.',
    draw: ({back}) => [
      `<rect x="100" y="60" width="150" height="120" rx="10" fill="#e5e7eb" stroke="${INK}" stroke-width="3"/>`,
      label(175, 128, 'vapour', INK, 26),
      arrow(260, 120, 390, 120, INK, {w: 6}),
      `<rect x="400" y="95" width="50" height="50" fill="#93c5fd" stroke="${BLUE}" stroke-width="3"/>`,
      label(425, 175, 'liquid', BLUE, 24),
      back(label(330, 215, 'tiny volume, tiny work', GREEN, 26)),
    ],
  },
  bleed: {
    hook: 'Borrow some on the way through.',
    draw: ({back}) => [
      path('M120 90 L420 45 V175 L120 130 Z', '#dbeafe', BLUE, 4),
      arrow(50, 110, 115, 110, RED, {w: 7}),
      arrow(430, 110, 520, 110, BLUE, {w: 7}),
      box(220, 190, 160, 40, 'heater', 'warn'),
      back(arrow(290, 160, 290, 186, AMBER, {w: 6}), label(470, 215, 'bled steam', GREEN, 24)),
    ],
  },
  evap: {
    hook: 'Sweat like a skin.',
    draw: ({back}) => [
      path('M220 200 C 270 140 270 100 240 45 H400 C 370 100 370 140 420 200 Z', '#f3f4f6', INK, 4),
      ...[270, 310, 350].map((x) => dot(x, 150, BLUE, 7)),
      back(path('M280 130 q-20 -25 0 -50 t0 -40 M340 130 q-20 -25 0 -50 t0 -40', 'none', BLUE, 4), label(510, 100, 'vapour', GREEN, 28)),
    ],
  },
  dry: {
    hook: 'Keep the water in the pipes.',
    draw: ({back}) => [
      line(160, 120, 480, 120, BLUE, {w: 12}),
      ...[190, 220, 250, 280, 310, 340, 370, 400, 430, 460].map((x) => line(x, 85, x, 155, GRAY, {w: 3})),
      back(arrow(260, 200, 260, 162, AMBER, {w: 5}), arrow(380, 80, 380, 42, RED, {w: 5}), label(320, 230, 'air only, no loss', GREEN, 24)),
    ],
  },
  bed: {
    hook: 'Floating coal, chalky trap.',
    draw: ({back}) => [
      `<rect x="200" y="40" width="240" height="160" fill="#fff" stroke="${INK}" stroke-width="4"/>`,
      line(200, 160, 440, 160, INK, {w: 4}),
      ...[[240, 130], [290, 100], [340, 135], [390, 105], [320, 80]].map(([x, y]) => dot(x, y, INK, 11)),
      ...[260, 320, 380].map((x) => arrow(x, 215, x, 170, BLUE, {w: 5})),
      back(...[[265, 110], [365, 120], [310, 125]].map(([x, y]) => circle(x, y, 9, '#f9fafb', GRAY, 3)), label(540, 110, '+ CaCO₃', GREEN, 28)),
    ],
  },
  gaspath: {
    hook: 'Water first, air last.',
    draw: ({back}) => [
      box(60, 90, 110, 60, 'furnace', 'bad'),
      box(220, 90, 140, 60, 'economizer', 'gray'),
      box(410, 90, 140, 60, 'air heater', 'info'),
      arrow(172, 120, 216, 120, RED, {w: 5}),
      arrow(362, 120, 406, 120, RED, {w: 5}),
      arrow(552, 120, 610, 120, GRAY, {w: 5}),
      back(arrow(290, 215, 290, 156, BLUE, {w: 6}), label(400, 205, 'feedwater', GREEN, 26)),
    ],
  },
  rate: {
    hook: 'Fewer Btu for each kWh.',
    draw: ({back}) => [
      `<rect x="150" y="60" width="300" height="40" fill="#9ca3af"/>`,
      `<rect x="150" y="140" width="255" height="40" fill="#60a5fa"/>`,
      label(90, 88, '10,000', INK, 26),
      label(90, 168, '8,500', INK, 26),
      back(label(510, 88, '34 %', INK, 28), label(510, 168, '40 %', GREEN, 30)),
    ],
  },
};
