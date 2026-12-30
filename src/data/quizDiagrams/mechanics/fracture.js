import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, curve, dot, line, t} from '../kit.js';
import {circle, label, path} from './common.js';

// Pictures for the questions of the "Fracture Mechanics" lesson.
const plate = (x, y, w, h, crack) =>
  box(x, y, w, h, '', 'info') +
  `<ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${crack / 2}" ry="5" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
const pull = (x, y1, y2) => arrow(x, y1, x, y2, INK, {w: 3});
const axes = () => line(110, 210, 540, 210, GRAY, {w: 2}) + line(110, 30, 110, 210, GRAY, {w: 2});

export default {
  triangle: {
    hook: 'Stress, flaw size, toughness.',
    draw: ({q}) => [
      box(240, 20, 160, 50, 'stress', 'plain', {z: 22}),
      line(285, 72, 180, 168, GRAY, {w: 4}),
      line(355, 72, 460, 168, GRAY, {w: 4}),
      line(260, 195, 380, 195, GRAY, {w: 4}),
      q(70, 170, 190, 50, box(70, 170, 190, 50, 'flaw size', 'warn', {z: 22})),
      q(380, 170, 190, 50, box(380, 170, 190, 50, 'toughness', 'good', {z: 22})),
    ],
  },
  'root-a': {
    hook: 'Failure stress ∝ 1/√a.',
    draw: ({q}) => [
      plate(90, 50, 160, 140, 30),
      plate(330, 50, 160, 140, 120),
      label(170, 226, 'crack 2a', GRAY, 16),
      label(410, 226, 'crack 8a', GRAY, 16),
      q(510, 90, 120, 60, box(510, 90, 120, 60, 'σf / 2', 'good', {z: 24})),
    ],
  },
  'half-length': {
    hook: 'The crack is 2a long.',
    draw: ({q}) => [
      plate(140, 40, 360, 170, 160),
      pull(220, 38, 6),
      pull(420, 38, 6),
      pull(220, 212, 244),
      pull(420, 212, 244),
      arrow(320, 160, 242, 160, INK, {w: 2}),
      arrow(320, 160, 398, 160, INK, {w: 2}),
      q(270, 168, 100, 34, label(320, 192, '2a', RED, 24)),
    ],
  },
  similitude: {
    hook: 'Toughness from the specimen serves the structure.',
    draw: ({q}) => [
      plate(80, 100, 90, 70, 26),
      label(125, 200, 'specimen', GRAY, 16),
      plate(360, 40, 240, 180, 60),
      label(480, 242, 'structure', GRAY, 16),
      q(200, 90, 130, 80, arrow(196, 135, 340, 135, GREEN, {w: 5}), label(264, 118, 'same K_IC', GREEN, 20)),
    ],
  },
  life: {
    hook: 'Initial, critical, allowable, life.',
    draw: ({q}) => [
      axes(),
      curve('M110 195C300 190 440 150 520 40', BLUE, {w: 5, plain: 1}),
      label(540, 236, 'time', GRAY, 16),
      label(116, 24, 'flaw size', GRAY, 16, 'start'),
      q(100, 176, 90, 30, dot(110, 195, RED, 9), label(124, 180, 'initial', RED, 17, 'start')),
      q(440, 30, 120, 40, line(110, 45, 540, 45, RED, {d: 1}), label(440, 38, 'critical', RED, 17, 'end')),
      q(120, 88, 250, 40, line(110, 110, 540, 110, GREEN, {d: 1}), label(130, 102, 'allowable', GREEN, 17, 'start')),
    ],
  },
  growth: {
    hook: 'Longer crack, larger ΔK, faster growth.',
    draw: ({q}) => [
      axes(),
      label(540, 236, 'cycles', GRAY, 16),
      label(116, 24, 'crack length', GRAY, 16, 'start'),
      q(108, 34, 430, 174, curve('M110 195C300 190 440 160 500 40', BLUE, {w: 5, plain: 1}), label(512, 44, 'X', RED, 26, 'start')),
    ],
  },
  collapse: {
    hook: 'Tough enough, and strength governs again.',
    draw: ({q}) => [
      axes(),
      label(540, 236, 'toughness', GRAY, 16),
      label(116, 24, 'failure stress', GRAY, 16, 'start'),
      line(110, 210, 230, 110, BLUE, {w: 5}),
      curve('M230 110C290 65 350 65 420 65L540 65', BLUE, {w: 5, plain: 1}),
      q(360, 30, 190, 80, label(455, 52, 'collapse', RED, 20), line(420, 65, 540, 65, RED, {w: 7})),
    ],
  },
  brittle: {
    hook: 'High strength, little plasticity: brittle.',
    draw: ({q}) => [
      path('M80 80L170 80L150 120L175 160L80 160Z', '#dbeafe', BLUE),
      path('M192 80L280 80L280 160L197 160L172 120Z', '#dbeafe', BLUE),
      label(180, 200, 'snaps: little stretching', GRAY, 16),
      path('M360 80C430 80 440 108 470 108C500 108 510 80 580 80L580 160C510 160 500 132 470 132C440 132 430 160 360 160Z', '#dbeafe', BLUE),
      label(470, 200, 'necks: plastic', GRAY, 16),
      q(90, 20, 180, 44, box(90, 20, 180, 44, 'linear elastic', 'bad', {z: 20})),
      q(380, 20, 180, 44, box(380, 20, 180, 44, 'fully plastic', 'good', {z: 20})),
    ],
  },
};
