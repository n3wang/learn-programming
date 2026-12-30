import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, curve, dot, line, t} from '../kit.js';
import {beam, label, path, pin, roller} from './common.js';

// Pictures for the questions of the "Bending Stresses in Beams" lesson.
const section = (d) => path(d, '#dbeafe', BLUE);
/** Linear stress arrows about a neutral axis at (x, y0), half depth h. */
const stressLine = (x, y0, h, w) =>
  line(x, y0 - h, x, y0 + h, INK, {w: 3}) +
  line(x - w, y0 - h, x + w, y0 + h, RED, {w: 3}) +
  [-1, -0.5, 0.5, 1].map((k) => arrow(x, y0 + k * h, x + k * w, y0 + k * h, k < 0 ? BLUE : RED, {w: 2})).join('');

export default {
  'neutral-axis': {
    hook: 'No axial force: the neutral axis goes through the centroid.',
    draw: ({q, back}) => [
      section('M200 50H440V100H345V220H295V100H200Z'),
      label(150, 75, 'T section', GRAY, 16),
      back(line(160, 106, 480, 106, RED, {w: 4}), dot(320, 106, INK, 7)),
      back(label(560, 112, 'centroid', RED, 18)),
      label(320, 244, 'where is stress zero?', GRAY, 16),
    ],
  },
  sag: {
    hook: 'Smile: the bottom is stretched.',
    draw: ({q}) => [
      curve('M100 80Q320 200 540 80', GRAY, {w: 34, plain: 1}),
      curve('M118 70C100 30 60 40 66 90', INK),
      curve('M522 70C540 30 580 40 574 90', INK),
      label(60, 130, '+M'),
      label(580, 130, '+M'),
      q(240, 40, 160, 50, box(240, 40, 160, 50, 'compression', 'info', {z: 20})),
      q(240, 180, 160, 50, box(240, 180, 160, 50, 'tension', 'bad', {z: 20})),
    ],
  },
  linear: {
    hook: 'σ = M y / I: a straight line through zero.',
    draw: ({q}) => [
      beam(60, 250, 40, 170),
      line(40, 125, 420, 125, GRAY, {w: 2, d: 1}),
      label(42, 118, 'NA', GRAY, 15),
      q(290, 30, 200, 195, stressLine(380, 125, 85, 90)),
      q(500, 100, 130, 50, box(500, 100, 130, 50, 'σ ∝ y', 'good', {z: 24})),
    ],
  },
  depth: {
    hook: 'S = bh²/6: twice the depth, a quarter of the stress.',
    draw: ({q}) => [
      box(110, 90, 70, 70, '', 'info'),
      label(145, 195, 'depth h'),
      label(145, 222, 'σ', RED, 24),
      box(300, 55, 70, 140, '', 'info'),
      label(335, 225, 'depth 2h'),
      q(430, 90, 150, 70, box(430, 90, 150, 70, 'σ / 4', 'good', {z: 30})),
    ],
  },
  rigidity: {
    hook: 'E is the material, I is the shape; EI resists curvature.',
    draw: ({q, back}) => [
      line(80, 70, 560, 70, GRAY, {w: 8}),
      back(label(320, 46, 'large EI: barely bends', INK, 16)),
      curve('M80 140Q320 250 560 140', GRAY, {w: 8, plain: 1}),
      back(label(320, 140, 'small EI: bends a lot', INK, 16)),
      q(240, 205, 160, 40, box(240, 205, 160, 40, 'M = κ E I', 'good', {z: 20})),
    ],
  },
  concentration: {
    hook: 'Loads, supports and notches disturb the straight-line stress.',
    draw: ({q, back}) => [
      beam(80, 560, 110, 40),
      pin(110, 152),
      roller(530, 150),
      arrow(320, 40, 320, 106, INK, {w: 6}),
      back(`<circle cx="110" cy="148" r="28" fill="none" stroke="${RED}" stroke-width="4"/>`),
      back(`<circle cx="320" cy="112" r="28" fill="none" stroke="${RED}" stroke-width="4"/>`),
      back(`<circle cx="530" cy="148" r="28" fill="none" stroke="${RED}" stroke-width="4"/>`),
    ],
  },
  'two-faces': {
    hook: 'Check both faces at both extreme moments.',
    draw: ({q}) => [
      section('M180 60H460V180H420V90H220V180H180Z'),
      line(150, 92, 490, 92, GRAY, {w: 2, d: 1}),
      label(520, 98, 'NA', GRAY, 15),
      arrow(140, 74, 140, 61, INK, {w: 2}),
      arrow(140, 74, 140, 90, INK, {w: 2}),
      arrow(140, 135, 140, 94, INK, {w: 2}),
      arrow(140, 135, 140, 178, INK, {w: 2}),
      label(112, 80, 'c₂'),
      label(112, 142, 'c₁'),
      q(230, 190, 200, 50, box(230, 190, 200, 50, 'c₁ ≠ c₂', 'good', {z: 22})),
    ],
  },
};
