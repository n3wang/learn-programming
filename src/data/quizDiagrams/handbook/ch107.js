import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  tau: {
    hook: 'Coil over resistor.',
    draw: ({back}) => [
      line(60, 180, 420, 180, INK, {w: 3}),
      line(60, 180, 60, 20, INK, {w: 3}),
      path('M60 180 C120 60 220 45 420 42', 'none', BLUE, 6),
      label(530, 100, 'τ = ?', AMBER, 40),
      back(rect(440, 70, 180, 60, '#ffffff'), label(530, 100, 'τ = L/R', GREEN, 38)),
    ],
  },
  startl: {
    hook: 'The coil takes it all.',
    draw: ({back}) => [
      box(120, 40, 150, 70, 'L', 'gray'),
      box(370, 40, 150, 70, 'R', 'gray'),
      line(270, 75, 370, 75, INK, {w: 4}),
      line(60, 75, 120, 75, INK, {w: 4}),
      line(520, 75, 580, 75, INK, {w: 4}),
      label(320, 160, 'V at t = 0⁺ is across?', AMBER, 30),
      back(box(120, 40, 150, 70, 'L: V', 'good'), box(370, 40, 150, 70, 'R: 0', 'good'), rect(120, 135, 400, 54, '#ffffff'), label(320, 160, 'the inductor', GREEN, 34)),
    ],
  },
  open: {
    hook: 'No change, no current.',
    draw: ({back}) => [
      line(80, 100, 270, 100, INK, {w: 4}),
      line(270, 60, 270, 140, INK, {w: 8}),
      line(320, 60, 320, 140, INK, {w: 8}),
      line(320, 100, 510, 100, INK, {w: 4}),
      label(295, 185, 'DC steady state', INK, 28),
      label(560, 60, '?', AMBER, 48),
      back(rect(500, 16, 130, 86, '#ffffff'), label(565, 60, 'open', GREEN, 36)),
    ],
  },
  roots: {
    hook: 'Look downstairs.',
    draw: ({back}) => [
      label(220, 60, 'N(s)', INK, 40),
      line(130, 95, 310, 95, INK, {w: 4}),
      label(220, 135, 'D(s)', INK, 40),
      label(480, 100, 'roots of?', AMBER, 34),
      back(rect(385, 72, 200, 58, '#ffffff'), label(485, 100, 'D(s) = 0', GREEN, 36)),
    ],
  },
  critical: {
    hook: 'Two roots on one spot.',
    draw: ({back}) => [
      line(80, 110, 360, 110, GRAY, {w: 3}),
      line(300, 20, 300, 200, GRAY, {w: 3}),
      label(490, 110, 'roots are?', AMBER, 34),
      back(label(180, 110, '✱', RED, 46), rect(385, 80, 220, 60, '#ffffff'), label(495, 110, 'equal', GREEN, 40)),
    ],
  },
  final: {
    hook: 'DC slips through the coil.',
    draw: ({back}) => [
      line(80, 40, 440, 40, INK, {w: 4}),
      line(80, 170, 440, 170, INK, {w: 4}),
      box(130, 70, 80, 70, 'R', 'gray'),
      box(260, 70, 80, 70, 'L', 'gray'),
      box(390, 70, 80, 70, 'C', 'gray'),
      line(170, 40, 170, 70, INK, {w: 3}),
      line(170, 140, 170, 170, INK, {w: 3}),
      line(300, 40, 300, 70, INK, {w: 3}),
      line(300, 140, 300, 170, INK, {w: 3}),
      line(430, 40, 430, 70, INK, {w: 3}),
      line(430, 140, 430, 170, INK, {w: 3}),
      label(560, 105, 'v = ?', AMBER, 38),
      back(rect(495, 76, 130, 58, '#ffffff'), label(560, 105, 'v = 0', GREEN, 40)),
    ],
  },
  cutoff: {
    hook: 'One over RC.',
    draw: ({back}) => [
      line(60, 180, 450, 180, INK, {w: 3}),
      line(60, 180, 60, 20, INK, {w: 3}),
      path('M60 50 C160 52 220 90 280 130 S400 165 450 170', 'none', BLUE, 6),
      line(230, 180, 230, 95, GRAY, {w: 3, d: 1}),
      label(530, 100, 'ω₀ = ?', AMBER, 36),
      back(rect(455, 70, 170, 60, '#ffffff'), label(540, 100, '1/RC', GREEN, 40)),
    ],
  },
};
