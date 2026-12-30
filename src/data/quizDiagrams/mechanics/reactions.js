import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, curve, dot, line, t} from '../kit.js';
import {beam, fixedWall, label, pin, roller} from './common.js';

// Pictures for the questions of the "Reactions" lesson.
export default {
  fixed: {
    hook: 'Fixed: stops x, y and turning, so two forces and a moment.',
    draw: ({q, back}) => [
      fixedWall(150, 60, 190),
      beam(150, 480, 118),
      back(arrow(30, 125, 132, 125, RED, {w: 5})),
      back(arrow(180, 228, 180, 140, RED, {w: 5})),
      back(curve('M190 80A45 45 0 0 1 266 100', RED, {w: 5})),
      q(420, 180, 180, 56, box(420, 180, 180, 56, '3 unknowns', 'good', {z: 22})),
    ],
  },
  cable: {
    hook: 'You cannot push with a rope.',
    draw: ({q, back}) => [
      line(150, 20, 450, 20, INK, {w: 5}),
      line(300, 20, 300, 130, BLUE, {w: 3}),
      box(230, 130, 140, 70, 'body', 'info', {z: 18}),
      q(320, 40, 150, 70, arrow(330, 110, 330, 40, GREEN, {w: 5}), label(346, 80, 'tension', GREEN, 18, 'start')),
      back(label(300, 232, 'no compression: it goes slack', GRAY, 16)),
    ],
  },
  thrust: {
    hook: 'Journal: 4 unknowns, slides. Thrust: 5, cannot slide.',
    draw: ({q, back}) => [
      box(60, 100, 520, 30, '', 'gray'),
      box(160, 80, 60, 70, '', 'info'),
      label(190, 176, 'journal'),
      box(420, 80, 60, 70, '', 'info'),
      box(480, 70, 16, 90, '', 'dark'),
      label(460, 190, 'thrust'),
      back(arrow(100, 60, 180, 60, AMBER, {w: 3}), arrow(180, 60, 100, 60, AMBER, {w: 3}), label(140, 44, 'free to slide', AMBER, 15)),
      q(370, 200, 180, 44, box(370, 200, 180, 44, '+ axial force', 'good', {z: 20})),
    ],
  },
  ball: {
    hook: 'Ball joint: held in place, free to turn. Forces yes, moments no.',
    draw: ({q, back}) => [
      `<circle cx="300" cy="140" r="46" fill="#dbeafe" stroke="${BLUE}" stroke-width="3"/>`,
      curve('M236 130A66 66 0 0 0 364 130', INK, {w: 8, plain: 1}),
      line(300, 94, 300, 30, BLUE, {w: 14}),
      back(arrow(150, 140, 232, 140, RED, {w: 5})),
      back(arrow(300, 244, 300, 192, RED, {w: 5})),
      back(arrow(420, 226, 356, 182, RED, {w: 5})),
      q(430, 60, 180, 56, box(430, 60, 180, 56, '3 forces', 'good', {z: 22})),
    ],
  },
  propped: {
    hook: 'Propped cantilever: 3 + 1 = 4 unknowns, one too many.',
    draw: ({q}) => [
      fixedWall(100, 50, 180),
      beam(100, 500, 100),
      roller(490, 114),
      arrow(300, 40, 300, 94, INK, {w: 5}),
      label(318, 56, 'P'),
      q(130, 170, 240, 60, box(130, 170, 240, 60, '4 unknowns − 3 = 1', 'good', {z: 20})),
    ],
  },
  arch: {
    hook: 'Each internal pin gives one more equation: M = 0 there.',
    draw: ({q, back}) => [
      line(150, 200, 320, 50, GRAY, {w: 16}),
      line(320, 50, 490, 200, GRAY, {w: 16}),
      pin(150, 204),
      pin(490, 204),
      dot(320, 52, INK, 10),
      back(box(345, 20, 170, 56, 'M = 0 here', 'good', {z: 22})),
      back(label(320, 236, '4 reactions, 3 + 1 equations', GRAY, 16)),
    ],
  },
  parallel: {
    hook: 'All reactions parallel: nothing holds it sideways.',
    draw: ({q}) => [
      beam(100, 540, 100),
      roller(130, 114),
      roller(320, 114),
      roller(510, 114),
      arrow(130, 215, 130, 150, RED, {w: 4}),
      arrow(320, 215, 320, 150, RED, {w: 4}),
      arrow(510, 215, 510, 150, RED, {w: 4}),
      q(230, 30, 200, 50, arrow(240, 55, 420, 55, AMBER, {w: 6}), label(330, 40, 'slides', AMBER, 20)),
    ],
  },
  concurrent: {
    hook: 'Concurrent reactions have no moment about their meeting point.',
    draw: ({q, back}) => [
      box(220, 70, 200, 110, '', 'info'),
      line(150, 230, 320, 60, RED, {w: 2, d: 1}),
      line(490, 230, 320, 60, RED, {w: 2, d: 1}),
      line(320, 240, 320, 30, RED, {w: 2, d: 1}),
      arrow(170, 210, 216, 164, RED, {w: 5}),
      arrow(470, 210, 424, 164, RED, {w: 5}),
      arrow(320, 232, 320, 184, RED, {w: 5}),
      dot(320, 60, INK, 8),
      back(curve('M272 60A48 48 0 0 1 366 48', AMBER, {w: 6}), label(430, 44, 'can turn', AMBER, 20)),
    ],
  },
};
