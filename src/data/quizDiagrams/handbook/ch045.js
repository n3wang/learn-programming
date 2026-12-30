import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  paths: {
    hook: 'The ends fix U.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'V', 'P'),
      path('M160 60 Q 200 170, 460 160', 'none', BLUE, 5),
      path('M160 60 Q 420 60, 460 160', 'none', AMBER, 5),
      dot(160, 60, INK, 10),
      dot(460, 160, INK, 10),
      back(label(330, 210, 'same ΔU, different Q and W', GREEN, 24)),
    ],
  },
  throttle: {
    hook: 'A squeeze does no work.',
    draw: ({back}) => [
      path('M60 60 H280 L320 100 L360 60 H580 M60 180 H280 L320 140 L360 180 H580', 'none', INK, 5),
      arrow(90, 120, 230, 120, BLUE, {w: 7}),
      label(150, 40, 'high p', INK, 22),
      label(480, 40, 'low p', INK, 22),
      back(label(470, 120, 'h₂ = h₁', GREEN, 32)),
    ],
  },
  enthalpy: {
    hook: 'Heating and lifting together.',
    draw: ({back}) => [
      line(220, 30, 220, 180, INK, {w: 5}),
      line(420, 30, 420, 180, INK, {w: 5}),
      line(220, 180, 420, 180, INK, {w: 5}),
      line(224, 90, 416, 90, GRAY, {w: 12}),
      arrow(320, 232, 320, 188, RED, {w: 7}),
      back(arrow(320, 80, 320, 30, BLUE, {w: 6}), label(530, 100, 'Q = ΔH', GREEN, 30)),
    ],
  },
  sign: {
    hook: 'Work paid in counts below zero.',
    draw: ({back}) => [
      path('M240 50 L400 85 V155 L240 190 Z', '#dbeafe', INK, 4),
      arrow(520, 120, 410, 120, AMBER, {w: 8}),
      label(530, 90, 'shaft', INK, 22),
      back(label(150, 120, 'W < 0', RED, 32)),
    ],
  },
  combined: {
    hook: 'One engine’s exhaust, another’s fire.',
    draw: ({back}) => [
      box(60, 30, 200, 70, 'gas turbine', 'plain'),
      box(380, 140, 200, 70, 'steam cycle', 'plain'),
      back(path('M260 65 H480 V135', 'none', RED, 7), arrow(480, 110, 480, 138, RED, {w: 7}), label(380, 40, 'hot exhaust', RED, 24)),
    ],
  },
};
