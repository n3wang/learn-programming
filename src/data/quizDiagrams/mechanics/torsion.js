import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, curve, dot, line, t} from '../kit.js';
import {circle, fixedWall, label, path} from './common.js';

// Pictures for the questions of the "Axial Loads and Torsion" lesson.
const wallR = (x, y1, y2) => line(x, y1, x, y2, INK, {w: 5});
const stress = (x, y, r) =>
  circle(x, y, r, '#dbeafe', BLUE) +
  line(x, y - r, x, y + r, GRAY, {w: 1}) +
  [-1, -0.66, -0.33, 0.33, 0.66, 1].map((k) => arrow(x, y + k * r, x - k * r * 0.9, y + k * r, RED, {w: 2})).join('') +
  line(x - r * 0.9, y + r, x + r * 0.9, y - r, RED, {w: 2});

export default {
  elongation: {
    hook: 'e = PL/AE: length up, area up faster.',
    draw: ({q}) => [
      box(80, 60, 160, 20, '', 'info'),
      arrow(240, 70, 300, 70, INK, {w: 4}),
      label(160, 44, 'L, d', GRAY),
      box(80, 140, 320, 40, '', 'info'),
      arrow(400, 160, 460, 160, INK, {w: 4}),
      label(240, 212, '2L, 2d', GRAY),
      label(330, 76, 'P', INK, 20),
      label(490, 166, 'P', INK, 20),
      q(500, 60, 120, 56, box(500, 60, 120, 56, 'e / 2', 'good', {z: 26})),
    ],
  },
  indeterminate: {
    hook: 'Equilibrium, compatibility, material, solve.',
    draw: ({q}) => [
      fixedWall(90, 70, 180),
      wallR(550, 70, 180),
      box(90, 105, 290, 40, 'steel', 'gray', {z: 18}),
      box(380, 85, 170, 80, 'aluminum', 'gray', {z: 18}),
      arrow(380, 125, 310, 125, RED, {w: 4}),
      label(330, 100, 'P', RED, 20),
      q(220, 190, 200, 50, box(220, 190, 200, 50, '1 equation, 2 unknowns', 'warn', {z: 16})),
    ],
  },
  thermal: {
    hook: 'Walls cancel the free expansion, so the bar is compressed.',
    draw: ({q}) => [
      fixedWall(120, 60, 180),
      wallR(500, 60, 180),
      box(120, 100, 380, 44, '', 'info'),
      label(310, 80, 'heated, ΔT > 0', AMBER, 20),
      q(110, 90, 410, 64, arrow(70, 122, 150, 122, RED, {w: 7}), arrow(570, 122, 470, 122, RED, {w: 7})),
      q(230, 190, 180, 48, box(230, 190, 180, 48, 'compression', 'bad', {z: 22})),
    ],
  },
  'linear-limit': {
    hook: 'Superposition needs a straight line.',
    draw: ({q, back}) => [
      line(120, 210, 540, 210, GRAY, {w: 2}),
      line(120, 20, 120, 210, GRAY, {w: 2}),
      label(130, 30, 'stress', GRAY, 16, 'start'),
      label(540, 236, 'strain', GRAY, 16),
      line(120, 210, 300, 80, BLUE, {w: 5}),
      curve('M300 80C350 45 430 40 530 60', BLUE, {w: 5, plain: 1}),
      back(dot(300, 80, RED, 9), label(296, 58, 'proportional limit', RED, 17, 'end')),
    ],
  },
  radial: {
    hook: 'τ grows in a straight line from the centre.',
    draw: ({q, back}) => [
      circle(320, 125, 105, '#dbeafe', BLUE),
      dot(320, 125, INK, 5),
      label(470, 130, 'torque T', AMBER, 20, 'start'),
      curve('M455 90C480 140 455 190 425 210', AMBER, {w: 4}),
      q(212, 16, 216, 218, stress(320, 125, 105)),
      back(label(120, 130, 'τ = Tr/J', RED, 24)),
    ],
  },
  diameter: {
    hook: 'Stress ∝ 1/d³, twist ∝ 1/d⁴.',
    draw: ({q}) => [
      circle(150, 110, 40, '#dbeafe', BLUE),
      label(150, 190, 'd', GRAY),
      circle(330, 110, 80, '#dbeafe', BLUE),
      label(330, 220, '2d', GRAY),
      q(450, 55, 170, 50, box(450, 55, 170, 50, 'τ / 8', 'good', {z: 26})),
      q(450, 125, 170, 50, box(450, 125, 170, 50, 'φ / 16', 'good', {z: 26})),
    ],
  },
  gearbox: {
    hook: 'Same power, half the speed, twice the torque.',
    draw: ({q}) => [
      box(60, 90, 120, 70, 'motor', 'gray', {z: 20}),
      line(180, 125, 260, 125, INK, {w: 8}),
      box(260, 70, 130, 110, 'gearbox', 'gray', {z: 20}),
      line(390, 125, 500, 125, INK, {w: 14}),
      label(220, 104, 'n, T', INK, 18),
      label(445, 100, 'n / 2', INK, 18),
      q(500, 100, 110, 50, box(500, 100, 110, 50, '2T', 'good', {z: 28})),
    ],
  },
  hollow: {
    hook: 'The core does little: take it out.',
    draw: ({q, back}) => [
      stress(170, 125, 90),
      circle(450, 125, 90, '#dbeafe', BLUE),
      circle(450, 125, 55, '#fff', BLUE),
      label(170, 240, 'solid', GRAY, 16),
      label(450, 240, 'hollow', GRAY, 16),
      back(`<circle cx="170" cy="125" r="50" fill="none" stroke="${AMBER}" stroke-width="5" stroke-dasharray="10 8"/>`),
    ],
  },
};
