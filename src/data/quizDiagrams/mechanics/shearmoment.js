import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, curve, dot, line, t} from '../kit.js';
import {beam, fixedWall, label, path, pin, roller} from './common.js';

// Pictures for the questions of the "Shear and Moment Diagrams" lesson.
const axis = (y, name) => line(80, y, 580, y, GRAY, {w: 2}) + label(50, y + 7, name, GRAY, 18);
const udl = (x1, x2, y) =>
  line(x1, y, x2, y, RED) + Array.from({length: 8}, (_, i) => arrow(x1 + ((x2 - x1) * i) / 7, y, x1 + ((x2 - x1) * i) / 7, y + 30, RED, {w: 2})).join('');

export default {
  'no-load': {
    hook: 'No load: V flat, M straight.',
    draw: ({q}) => [
      beam(80, 580, 30),
      label(330, 24, 'no load on this stretch', GRAY, 16),
      axis(120, 'V'),
      axis(220, 'M'),
      q(80, 74, 510, 42, line(80, 90, 580, 90, BLUE, {w: 5})),
      q(80, 136, 510, 82, line(80, 214, 580, 146, GREEN, {w: 5})),
    ],
  },
  uniform: {
    hook: 'Constant load, sloped shear, parabolic moment.',
    draw: ({q}) => [
      udl(80, 580, 8),
      beam(80, 580, 40),
      axis(115, 'V'),
      axis(232, 'M'),
      q(80, 66, 510, 102, line(80, 75, 580, 155, BLUE, {w: 5})),
      q(80, 172, 510, 66, curve('M80 230Q330 118 580 230', GREEN, {w: 5, plain: 1})),
    ],
  },
  jump: {
    hook: 'A point load: step in V, kink in M.',
    draw: ({q}) => [
      beam(80, 580, 40),
      arrow(330, 2, 330, 38, INK, {w: 5}),
      label(352, 24, 'P', INK, 20),
      axis(120, 'V'),
      axis(230, 'M'),
      q(80, 70, 510, 100, line(80, 85, 330, 85, BLUE, {w: 5}) + line(330, 85, 330, 155, BLUE, {w: 5}) + line(330, 155, 580, 155, BLUE, {w: 5})),
      q(80, 174, 510, 60, line(80, 228, 330, 180, GREEN, {w: 5}) + line(330, 180, 580, 228, GREEN, {w: 5})),
    ],
  },
  'zero-shear': {
    hook: 'dM/dx = V: the moment peaks where the shear crosses zero.',
    draw: ({q}) => [
      axis(80, 'V'),
      line(80, 30, 580, 130, BLUE, {w: 5}),
      axis(230, 'M'),
      curve('M80 228Q330 80 580 228', GREEN, {w: 5, plain: 1}),
      q(270, 60, 120, 110, line(330, 80, 330, 154, RED, {d: 1}), dot(330, 80, RED, 8), dot(330, 154, RED, 8)),
      q(410, 30, 160, 34, label(490, 54, 'V = 0 → M max', RED, 18)),
    ],
  },
  cut: {
    hook: 'Cut, keep the origin side, draw V and M positive.',
    draw: ({q}) => [
      beam(90, 360, 100, 30),
      pin(120, 132),
      line(360, 60, 360, 180, RED),
      label(360, 46, 'cut', RED, 16),
      arrow(90, 190, 358, 190, GRAY, {w: 2}),
      label(224, 214, 'x', GRAY),
      q(372, 56, 130, 130, arrow(382, 70, 382, 160, BLUE, {w: 4}), label(398, 170, 'V', BLUE, 22), curve('M420 168C466 140 466 90 420 62', GREEN, {w: 4}), label(480, 122, 'M', GREEN, 22)),
    ],
  },
  'cantilever-udl': {
    hook: 'Total load times its distance: wL × L/2.',
    draw: ({q}) => [
      udl(100, 480, 50),
      beam(100, 480, 90),
      fixedWall(486, 60, 140),
      arrow(100, 160, 478, 160, GRAY, {w: 2}),
      label(290, 184, 'L', GRAY),
      q(500, 70, 130, 56, box(500, 70, 130, 56, 'wL² / 2', 'good', {z: 24})),
    ],
  },
  'cantilever-ramp': {
    hook: 'A triangle of load: wL/2 at L/3 from the wall.',
    draw: ({q}) => [
      line(100, 90, 480, 20, RED),
      ...[1, 2, 3, 4, 5, 6, 7].map((i) => arrow(100 + i * 54, 90 - i * 10, 100 + i * 54, 88, RED, {w: 2})),
      label(496, 24, 'w', RED, 20),
      beam(100, 480, 90),
      fixedWall(486, 60, 140),
      arrow(100, 160, 478, 160, GRAY, {w: 2}),
      label(290, 184, 'L', GRAY),
      q(500, 70, 130, 56, box(500, 70, 130, 56, 'wL² / 6', 'good', {z: 24})),
    ],
  },
};
