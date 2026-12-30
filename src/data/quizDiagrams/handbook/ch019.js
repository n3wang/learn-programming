import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const res = (u, fn) => Math.min(0.95, 0.2 / Math.max(0.06, Math.abs(1 - (u / fn) ** 2)));

export default {
  shaker: {
    hook: 'Hydraulic: force and stroke. Electrodynamic: frequency.',
    draw: ({back}) => [
      box(220, 150, 200, 50, 'shaker', 'gray', {z: 22}),
      box(190, 118, 260, 22, '', 'dark'),
      box(250, 60, 140, 56, 'heavy load', 'warn', {z: 19}),
      arrow(160, 190, 160, 60, BLUE, {w: 5}),
      arrow(160, 60, 160, 190, BLUE, {w: 5}),
      label(100, 126, '2 Hz', BLUE, 22),
      back(label(540, 130, 'hydraulic', GREEN, 26)),
    ],
  },
  drop: {
    hook: 'V = √(2gH): the height sets the velocity change.',
    draw: ({back}) => [
      line(220, 20, 220, 210, GRAY, {w: 6}),
      line(420, 20, 420, 210, GRAY, {w: 6}),
      box(220, 40, 200, 30, 'table', 'info', {z: 18}),
      box(270, 184, 100, 26, 'programmer', 'warn', {z: 14}),
      ground(190, 450, 210),
      arrow(460, 70, 460, 184, AMBER, {w: 4}),
      label(484, 128, 'H', AMBER, 24),
      back(label(100, 120, 'V = √(2gH)', RED, 22)),
    ],
  },
  dc: {
    hook: 'Piezoelectric charge leaks away; a resistive bridge holds.',
    draw: ({back}) => [
      axes(70, 40, 500, 160, 'time', 'output'),
      line(70, 80, 560, 80, GRAY, {w: 4, dash: 1}),
      label(470, 62, 'true: steady', GRAY, 16),
      back(line(70, 84, 560, 84, GREEN, {w: 4}), plot(70, 40, 500, 160, (u) => 0.75 * Math.exp(-4 * u), RED), label(180, 66, 'PR holds', GREEN, 19), label(420, 176, 'PE decays', RED, 19)),
    ],
  },
  mounting: {
    hook: 'Stiffer joint, higher resonance.',
    draw: ({back}) => [
      axes(60, 40, 520, 170, 'frequency', 'response'),
      plot(60, 40, 520, 170, (u) => res(u, 0.3), GRAY),
      plot(60, 40, 520, 170, (u) => res(u, 0.55), GRAY),
      plot(60, 40, 520, 170, (u) => res(u, 0.85), GRAY),
      back(label(216, 30, 'probe', RED, 18), label(346, 30, 'magnet', AMBER, 18), label(502, 30, 'stud', GREEN, 20)),
    ],
  },
  loading: {
    hook: 'If adding mass moves the peak, the sensor is part of the structure.',
    draw: ({back}) => [
      line(60, 60, 60, 190, INK, {w: 6}),
      line(60, 125, 260, 125, GRAY, {w: 10}),
      box(214, 88, 36, 34, '', 'info'),
      axes(330, 40, 250, 160, 'f', ''),
      plot(330, 40, 250, 160, (u) => res(u, 0.65), BLUE),
      back(box(214, 52, 36, 34, '', 'info'), plot(330, 40, 250, 160, (u) => res(u, 0.5), RED), label(455, 30, 'peak shifts down', RED, 18)),
    ],
  },
};
