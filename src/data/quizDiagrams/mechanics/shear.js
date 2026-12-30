import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, curve, dot, line, t} from '../kit.js';
import {beam, label, path} from './common.js';

// Pictures for the questions of the "Shear Stresses in Beams" lesson.
const section = (d) => path(d, '#dbeafe', BLUE);
const iBeam = (x, y) => section(`M${x} ${y}h160v30h-66v120h66v30h-160v-30h66v-120h-66z`);

export default {
  'free-surface': {
    hook: 'No shear on a free face, so none on the face at right angles either.',
    draw: ({q}) => [
      beam(100, 540, 90, 110),
      box(290, 90, 60, 36, '', 'warn'),
      label(320, 60, 'free top surface', GRAY, 16),
      q(200, 80, 80, 60, arrow(276, 98, 214, 98, RED, {w: 3}), label(246, 130, '0', RED, 22)),
      q(360, 80, 80, 60, arrow(362, 96, 362, 134, RED, {w: 3}), label(392, 122, '0', RED, 22)),
      q(230, 200, 180, 44, box(230, 200, 180, 44, 'τ = 0 at the face', 'good', {z: 18})),
    ],
  },
  parabola: {
    hook: 'Zero at the faces, a maximum at the neutral axis.',
    draw: ({q}) => [
      section('M140 40H260V210H140Z'),
      line(100, 125, 520, 125, GRAY, {w: 2, d: 1}),
      line(360, 40, 360, 210, INK),
      q(355, 30, 180, 190, curve('M360 40Q560 125 360 210', RED, {w: 5, plain: 1}), arrow(360, 125, 456, 125, RED, {w: 4}), label(496, 118, 'τ max', RED)),
    ],
  },
  factors: {
    hook: 'Rectangle 3/2, circle 4/3 of the average.',
    draw: ({q}) => [
      section('M110 50H210V170H110Z'),
      `<circle cx="450" cy="110" r="64" fill="#dbeafe" stroke="${BLUE}" stroke-width="3"/>`,
      q(90, 190, 140, 50, box(90, 190, 140, 50, '1.5 V/A', 'good', {z: 22})),
      q(380, 190, 140, 50, box(380, 190, 140, 50, '4V / 3A', 'good', {z: 22})),
    ],
  },
  'first-moment': {
    hook: 'Q: the cut-off area times the distance of its centroid.',
    draw: ({q, back}) => [
      section('M180 30H340V220H180Z'),
      line(140, 125, 400, 125, GRAY, {w: 2, d: 1}),
      line(150, 165, 370, 165, RED),
      label(132, 170, 'level', RED, 16, 'end'),
      back(`<rect x="182" y="167" width="156" height="51" fill="#fcd34d"/>`, dot(260, 192, INK, 6), label(300, 198, 'A₁')),
      back(arrow(420, 192, 420, 128, AMBER, {w: 3}), label(436, 165, 'ȳ₁', AMBER, 20, 'start')),
      q(470, 100, 150, 54, box(470, 100, 150, 54, 'Q = A₁ ȳ₁', 'good', {z: 22})),
    ],
  },
  'web-flange': {
    hook: 'Web takes the shear, flanges take the bending.',
    draw: ({q, back}) => [
      iBeam(150, 35),
      back(arrow(296, 100, 250, 100, AMBER), box(300, 80, 70, 42, 'web', 'warn', {z: 18})),
      q(390, 130, 220, 60, box(390, 130, 220, 60, '90 to 98 % of V', 'good', {z: 22})),
    ],
  },
  'web-average': {
    hook: 'Average over the web: V / (t h₁).',
    draw: ({q, back}) => [
      iBeam(120, 35),
      back(`<rect x="186" y="65" width="28" height="120" fill="#fcd34d" stroke="${AMBER}" stroke-width="3"/>`),
      arrow(330, 60, 330, 190, RED, {w: 6}),
      label(352, 130, 'V', RED, 24, 'start'),
      q(420, 90, 190, 64, box(420, 90, 190, 64, 'τ ≈ V / (t h₁)', 'good', {z: 22})),
    ],
  },
  'flange-faces': {
    hook: 'The width jumps at the joint; the simple assumption breaks there.',
    draw: ({q, back}) => [
      section('M290 20h60v130h160v50H130v-50h160z'),
      back(label(210, 146, 'free face', GRAY, 16)),
      back(label(430, 146, 'free face', GRAY, 16)),
      q(150, 90, 120, 40, box(150, 90, 120, 40, 'τ = 0', 'bad', {z: 18})),
      q(370, 90, 120, 40, box(370, 90, 120, 40, 'τ = 0', 'bad', {z: 18})),
      q(270, 205, 100, 36, box(270, 205, 100, 36, 'τ ≠ 0', 'good', {z: 18})),
      arrow(320, 140, 320, 180, RED, {w: 5}),
    ],
  },
};
