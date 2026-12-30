import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  thixo: {
    hook: 'Time, not rate.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'time at one rate', 'viscosity'),
      plot(110, 40, 400, 140, (u) => 0.25 + 0.65 * Math.exp(-4 * u), BLUE, 5),
      back(label(400, 90, 'thixotropic', GREEN, 28)),
    ],
  },
  yield: {
    hook: 'No flow until pushed hard enough.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'shear rate', 'stress'),
      back(line(110, 130, 500, 50, BLUE, {w: 5}), line(94, 130, 124, 130, RED, {w: 6}), label(150, 112, 'τy', RED, 24), label(390, 150, 'Bingham', GREEN, 28)),
    ],
  },
  deborah: {
    hook: 'The mountains flowed, given long enough.',
    draw: ({back}) => [
      box(70, 60, 180, 90, 'relaxation λ', 'gray', {z: 20}),
      box(390, 85, 60, 40, 'T', 'info', {z: 22}),
      label(320, 196, 'De = λ / T ≫ 1', INK, 26),
      back(label(540, 105, 'solid-like', GREEN, 24)),
    ],
  },
  trouton: {
    hook: 'Stretching costs three times.',
    draw: ({back}) => [
      path('M200 100 C280 110 360 110 440 100 V140 C360 130 280 130 200 140 Z', '#dbeafe', INK, 3),
      arrow(200, 120, 80, 120, RED, {w: 6}),
      arrow(440, 120, 560, 120, RED, {w: 6}),
      label(320, 60, 'η = 2 Pa·s', INK, 26),
      back(label(320, 190, 'extension: 3η = 6', GREEN, 28)),
    ],
  },
  phase: {
    hook: 'A spring gives back everything.',
    draw: ({back}) => [
      plot(80, 50, 480, 130, (u) => 0.5 + 0.45 * Math.sin(4 * Math.PI * u), BLUE, 5),
      label(120, 30, 'strain', BLUE, 22),
      back(plot(80, 50, 480, 130, (u) => 0.5 + 0.3 * Math.sin(4 * Math.PI * u), RED, 4), label(500, 30, 'stress: in phase', RED, 22), label(320, 208, 'G″ = 0', GREEN, 24)),
    ],
  },
};
