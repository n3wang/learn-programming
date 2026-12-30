import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot, spring} from './common.js';

const mag = (r, z) => 1 / Math.hypot(1 - r * r, 2 * z * r);
const wave = (y, a, n, c) => path('M' + Array.from({length: 61}, (_, i) => `${60 + (520 * i) / 60} ${y - a * Math.sin((n * Math.PI * i) / 60)}`).join('L'), 'none', c, 4);

export default {
  phase: {
    hook: 'Fast forcing: small motion, opposite in direction.',
    draw: ({back}) => [
      axes(60, 30, 500, 180, 'time', ''),
      line(60, 120, 560, 120, GRAY, {w: 2, dash: 1}),
      plot(60, 30, 500, 180, (u) => 0.5 + 0.42 * Math.sin(26 * u), AMBER),
      label(520, 40, 'force', AMBER, 18),
      back(plot(60, 30, 500, 180, (u) => 0.5 - 0.1 * Math.sin(26 * u), BLUE, 4), label(520, 208, 'motion', BLUE, 18)),
    ],
  },
  resonance: {
    hook: 'At resonance the force leads the motion by 90°.',
    draw: ({back}) => [
      axes(60, 30, 500, 180, 'Ω / ω', 'amplitude'),
      plot(60, 30, 500, 180, (u) => mag(3 * u, 0.1) / 5.4),
      line(227, 30, 227, 210, RED, {w: 2, dash: 1}),
      back(label(350, 70, 'φ = 90°', RED, 26)),
    ],
  },
  shift: {
    hook: 'Stiffer mounts, higher natural frequency.',
    draw: ({back}) => [
      axes(60, 30, 500, 180, 'frequency', 'response'),
      plot(60, 30, 500, 180, (u) => mag(u / 0.35, 0.08) / 6.6),
      line(235, 40, 235, 210, AMBER, {w: 4, dash: 1}),
      label(235, 232, 'running speed', AMBER, 16),
      back(plot(60, 30, 500, 180, (u) => mag(u / 0.7, 0.08) / 6.6, GREEN), label(470, 70, 'peak moved away', GREEN, 18)),
    ],
  },
  absorber: {
    hook: 'The added mass takes the motion.',
    draw: ({q, back}) => [
      ground(120, 340, 220),
      line(190, 220, 190, 170, INK, {w: 5}),
      line(270, 220, 270, 170, INK, {w: 5}),
      box(160, 100, 140, 70, 'machine', 'info', {z: 20}),
      arrow(230, 40, 230, 96, RED, {w: 5}),
      label(262, 56, 'F sin Ωt', RED, 18, 'start'),
      line(300, 136, 390, 136, GRAY, {w: 3, dash: 1}),
      box(390, 110, 70, 52, 'm₂', 'warn', {z: 20}),
      back(arrow(425, 100, 425, 56, AMBER, {w: 4}), arrow(425, 172, 425, 216, AMBER, {w: 4})),
      q(470, 180, 150, 50, box(470, 180, 150, 50, 'absorber', 'good', {z: 20})),
    ],
  },
  modes: {
    hook: 'A symmetric load cannot drive an antisymmetric shape.',
    draw: ({back}) => [
      line(60, 30, 60, 230, INK, {w: 6}),
      line(580, 30, 580, 230, INK, {w: 6}),
      [0, 1, 2, 3, 4, 5, 6, 7].map((i) => arrow(92 + i * 65, 30, 92 + i * 65, 58, AMBER, {w: 3})).join(''),
      wave(100, 30, 1, BLUE),
      wave(160, 24, 2, GRAY),
      wave(210, 20, 3, BLUE),
      back(label(320, 164, '✕ no response', RED, 18)),
    ],
  },
};
