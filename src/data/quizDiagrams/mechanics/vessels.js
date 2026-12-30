import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, curve, dot, line, t} from '../kit.js';
import {circle, label, path} from './common.js';

// Pictures for the questions of the "Pressure Vessels" lesson.
const capsule = (x, y, w, h) =>
  path(`M${x} ${y}h${w}a${h / 2} ${h / 2} 0 0 1 0 ${h}h${-w}a${h / 2} ${h / 2} 0 0 1 0 ${-h}z`, '#dbeafe', BLUE, 6);

export default {
  hoop: {
    hook: 'Hoop PR/t, longitudinal PR/2t.',
    draw: ({q}) => [
      capsule(180, 70, 220, 110),
      arrow(290, 125, 290, 76, RED, {w: 4}),
      arrow(290, 125, 290, 174, RED, {w: 4}),
      label(256, 132, 'P', RED, 22),
      q(250, 10, 100, 50, arrow(300, 64, 300, 20, INK, {w: 4}), label(324, 44, 'hoop', INK, 16, 'start')),
      q(470, 95, 150, 60, arrow(466, 125, 540, 125, INK, {w: 4}), label(500, 108, 'long.', INK, 16)),
      q(200, 200, 240, 42, box(200, 200, 240, 42, 'hoop = 2 × long.', 'good', {z: 20})),
    ],
  },
  sphere: {
    hook: 'A sphere shares the load two ways: half the wall.',
    draw: ({q}) => [
      box(110, 50, 180, 140, '', 'info'),
      label(200, 220, 'cylinder: t', GRAY, 18),
      circle(440, 118, 72, '#dbeafe', BLUE, 4),
      label(440, 220, 'sphere: ?', GRAY, 18),
      q(530, 90, 100, 56, box(530, 90, 100, 56, '≈ t/2', 'good', {z: 24})),
    ],
  },
  weld: {
    hook: 'Less examination, lower E, thicker wall.',
    draw: ({q}) => [
      box(80, 110, 210, 34, '', 'gray'),
      box(350, 110, 210, 34, '', 'gray'),
      path('M290 110L350 110L335 144L305 144Z', '#fcd34d', AMBER, 3),
      label(320, 180, 'welded joint', GRAY, 18),
      q(160, 30, 320, 48, box(160, 30, 320, 48, 'full X-ray: E = 1.0', 'good', {z: 20})),
      q(160, 196, 320, 46, box(160, 196, 320, 46, 'less checking: E < 1', 'warn', {z: 20})),
    ],
  },
  creep: {
    hook: 'Hot metal creeps; above about 800 °F the Code accounts for it.',
    draw: ({q}) => [
      line(90, 210, 560, 210, GRAY, {w: 2}),
      line(90, 30, 90, 210, GRAY, {w: 2}),
      label(540, 236, 'temperature', GRAY, 15),
      label(96, 24, 'allowable stress', GRAY, 15, 'start'),
      curve('M90 70C300 72 380 80 430 120C470 160 500 190 550 198', BLUE, {w: 5, plain: 1}),
      q(330, 60, 110, 160, line(380, 80, 380, 210, RED, {d: 1}), label(380, 234, '800 °F', RED, 18)),
    ],
  },
  opening: {
    hook: 'The missing metal’s load crowds around the hole.',
    draw: ({q}) => [
      box(60, 90, 520, 70, '', 'info'),
      circle(320, 125, 30, '#fff', BLUE, 3),
      line(60, 106, 250, 106, GRAY, {w: 2}),
      line(390, 106, 580, 106, GRAY, {w: 2}),
      line(60, 144, 250, 144, GRAY, {w: 2}),
      line(390, 144, 580, 144, GRAY, {w: 2}),
      q(236, 60, 168, 130, curve('M250 106C290 104 290 80 320 80C350 80 350 104 390 106', RED, {w: 3, plain: 1}), curve('M250 144C290 146 290 170 320 170C350 170 350 146 390 144', RED, {w: 3, plain: 1}), label(320, 214, 'stress concentrates', RED, 18)),
    ],
  },
  replacement: {
    hook: 'Give back the area you cut out.',
    draw: ({q}) => [
      box(80, 150, 190, 34, '', 'gray'),
      box(370, 150, 190, 34, '', 'gray'),
      box(240, 60, 30, 90, '', 'warn'),
      box(370, 60, 30, 90, '', 'warn'),
      `<rect x="270" y="150" width="100" height="34" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="8 6"/>`,
      label(320, 208, 'removed', RED, 16),
      q(200, 10, 240, 38, box(200, 10, 240, 38, 'Ar < As + An', 'good', {z: 20})),
    ],
  },
  analysis: {
    hook: 'Rules for simple cases, analysis for the rest.',
    draw: ({q, back}) => [
      capsule(90, 90, 110, 80),
      back(label(145, 220, 'pressure only', GRAY, 16)),
      capsule(380, 90, 110, 80),
      back(arrow(435, 30, 435, 84, AMBER, {w: 5})),
      back(arrow(590, 130, 540, 130, AMBER, {w: 5})),
      back(label(435, 220, 'local and thermal loads', GRAY, 16)),
      q(248, 100, 84, 60, box(248, 100, 84, 60, 'rule', 'plain', {z: 20})),
      q(550, 180, 85, 50, box(550, 180, 85, 50, 'analysis', 'warn', {z: 16})),
    ],
  },
};
