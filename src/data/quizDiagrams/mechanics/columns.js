import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, curve, dot, line, t} from '../kit.js';
import {circle, label, path} from './common.js';

// Pictures for the questions of the "Columns" lesson.
const ground = (x, y) => box(x - 36, y, 72, 14, '', 'gray');
const hinge = (x, y) => circle(x, y, 7, '#fff', INK, 3);
const load = (x, y) => arrow(x, y - 34, x, y - 4, INK, {w: 4});

export default {
  ends: {
    hook: 'Fix the ends and the bent length between inflections shortens.',
    draw: ({back}) => [
      // fixed-free, pinned-pinned, fixed-fixed, fixed-pinned (deliberately shuffled)
      load(130, 50),
      curve('M80 210C80 150 90 90 130 52', BLUE, {w: 6, plain: 1}),
      ground(80, 212),
      load(250, 50),
      curve('M250 210C200 160 200 100 250 56', BLUE, {w: 6, plain: 1}),
      hinge(250, 210),
      hinge(250, 52),
      load(390, 50),
      curve('M390 210C390 170 340 170 340 132C340 94 390 94 390 52', BLUE, {w: 6, plain: 1}),
      ground(390, 212),
      ground(390, 36),
      load(520, 50),
      curve('M520 210C520 170 480 150 482 120C484 90 500 70 520 52', BLUE, {w: 6, plain: 1}),
      ground(520, 212),
      hinge(520, 52),
      back(label(100, 245, '2L', RED), label(250, 245, 'L', RED), label(390, 245, '0.5L', RED), label(520, 245, '0.7L', RED)),
    ],
  },
  length: {
    hook: 'Load goes as 1/L².',
    draw: ({q}) => [
      load(150, 130),
      curve('M150 220Q115 175 150 132', BLUE, {w: 7, plain: 1}),
      label(150, 244, 'L'),
      load(320, 40),
      curve('M320 220Q250 130 320 42', BLUE, {w: 7, plain: 1}),
      label(320, 244, '2L'),
      q(420, 100, 160, 60, box(420, 100, 160, 60, 'P / 4', 'good', {z: 28})),
    ],
  },
  strength: {
    hook: 'Buckling is about stiffness E, not strength.',
    draw: ({q}) => [
      load(160, 50),
      curve('M160 220Q110 135 160 52', BLUE, {w: 7, plain: 1}),
      label(160, 244, 'mild steel', GRAY, 16),
      load(360, 50),
      curve('M360 220Q310 135 360 52', AMBER, {w: 7, plain: 1}),
      label(360, 244, 'high-strength', GRAY, 16),
      q(440, 100, 170, 60, box(440, 100, 170, 60, 'same Pcr', 'good', {z: 26})),
    ],
  },
  short: {
    hook: 'Short and stocky: it yields before it can buckle.',
    draw: ({q}) => [
      box(250, 110, 140, 100, '', 'info'),
      arrow(320, 40, 320, 106, INK, {w: 8}),
      box(200, 212, 240, 14, '', 'gray'),
      q(430, 130, 170, 60, box(430, 130, 170, 60, 'yield', 'bad', {z: 28})),
    ],
  },
  'two-axes': {
    hook: 'Compare L_eff / r in both planes.',
    draw: ({q}) => [
      box(150, 80, 80, 140, '', 'info'),
      line(100, 150, 290, 150, GRAY, {w: 2, d: 1}),
      line(190, 40, 190, 240, GRAY, {w: 2, d: 1}),
      label(304, 156, 'y', GRAY),
      label(190, 30, 'z', GRAY),
      q(370, 80, 220, 50, box(370, 80, 220, 50, 'Ly / ry = ?', 'plain', {z: 20})),
      q(370, 140, 220, 50, box(370, 140, 220, 50, 'Lz / rz = ?', 'plain', {z: 20})),
      q(370, 200, 220, 40, label(480, 228, 'larger one wins', RED, 20)),
    ],
  },
  'two-rods': {
    hook: 'Same r, twice the area: same stress, twice the load.',
    draw: ({q}) => [
      circle(130, 110, 40, '#dbeafe', BLUE),
      label(130, 190, 'one rod', GRAY, 16),
      circle(300, 110, 40, '#dbeafe', BLUE),
      circle(380, 110, 40, '#dbeafe', BLUE),
      label(340, 190, 'welded pair', GRAY, 16),
      line(240, 110, 440, 110, GRAY, {w: 2, d: 1}),
      q(450, 60, 180, 44, box(450, 60, 180, 44, 'σcr: same', 'plain', {z: 22})),
      q(450, 116, 180, 44, box(450, 116, 180, 44, 'Pcr: × 2', 'good', {z: 22})),
    ],
  },
  tube: {
    hook: 'Material far from the axis, in every direction.',
    draw: ({q, back}) => [
      box(60, 100, 160, 24, '', 'info'),
      label(140, 200, 'strip', GRAY, 16),
      circle(320, 112, 36, '#dbeafe', BLUE),
      label(320, 200, 'solid', GRAY, 16),
      circle(500, 112, 64, '#dbeafe', BLUE),
      circle(500, 112, 52, '#fff', BLUE),
      label(500, 210, 'tube', GRAY, 16),
      back(`<circle cx="500" cy="112" r="72" fill="none" stroke="${GREEN}" stroke-width="5"/>`),
    ],
  },
  'beam-column': {
    hook: 'Squeezed and bent at once.',
    draw: ({q}) => [
      box(120, 110, 400, 22, '', 'gray'),
      arrow(50, 121, 116, 121, INK, {w: 6}),
      arrow(590, 121, 524, 121, INK, {w: 6}),
      arrow(260, 50, 260, 106, AMBER, {w: 5}),
      arrow(380, 50, 380, 106, AMBER, {w: 5}),
      q(220, 170, 200, 54, box(220, 170, 200, 54, 'beam-column', 'good', {z: 22})),
    ],
  },
};
