import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, label, line, path, plot} from './common.js';

const wall = (x, y) => [line(x, y - 40, x, y + 40, INK, {w: 6})];

export default {
  lumped: {
    hook: 'Mass at the joints, springs between.',
    draw: ({back}) => [
      wall(60, 110),
      line(60, 110, 560, 110, INK, {w: 14}),
      arrow(320, 140, 320, 180, AMBER, {w: 4}),
      back(
        line(60, 206, 560, 206, GRAY, {w: 2, dash: 1}),
        [185, 310, 435, 560].map((x) => dot(x, 206, BLUE, 16)).join(''),
        label(320, 236, 'point masses, weightless links', BLUE, 18),
      ),
    ],
  },
  shapes: {
    hook: 'Static deflection shapes stand in for the dynamic ones.',
    draw: ({back}) => [
      wall(80, 80),
      path('M80 80C240 80 360 110 540 180', 'none', INK, 8),
      arrow(540, 100, 540, 164, RED, {w: 5}),
      label(560, 110, 'P', RED, 22),
      back(label(260, 180, 'y ∝ 3x² − x³', BLUE, 26), label(260, 212, 'used for the mass matrix too', GRAY, 17)),
    ],
  },
  converge: {
    hook: 'Lumped mass climbs towards the exact value from below.',
    draw: ({back}) => [
      axes(80, 40, 440, 160, '', 'ω₁'),
      line(80, 70, 520, 70, GREEN, {w: 3, dash: 1}),
      label(556, 70, 'exact', GREEN, 16),
      label(130, 224, '1', INK, 17),
      label(240, 224, '2', INK, 17),
      label(350, 224, '3', INK, 17),
      label(460, 224, '5 elements', INK, 17),
      back(dot(130, 168, BLUE, 10), dot(240, 106, BLUE, 10), dot(350, 90, BLUE, 10), dot(460, 76, BLUE, 10)),
    ],
  },
  column: {
    hook: 'At the critical load the frequency is zero.',
    draw: ({back}) => [
      line(120, 40, 120, 210, INK, {w: 10}),
      line(80, 214, 160, 214, INK, {w: 6}),
      arrow(120, 6, 120, 36, RED, {w: 6}),
      label(152, 20, 'P', RED, 22),
      axes(280, 40, 270, 160, 'P / Pcr', 'ω'),
      back(plot(280, 40, 270, 160, (u) => 0.85 * Math.sqrt(1 - u), BLUE, 4)),
    ],
  },
};
