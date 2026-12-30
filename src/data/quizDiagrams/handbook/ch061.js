import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  sites: {
    hook: 'Best seats go first.',
    draw: ({back}) => [
      path('M80 90 H180 V190 H240 V90 H300 V150 H360 V90 H420 V120 H480 V90 H560', 'none', INK, 6),
      dot(210, 170, AMBER, 14),
      label(320, 40, 'which fills first, and with how much heat?', INK, 22),
      back(label(210, 215, 'deepest: most heat', GREEN, 22), dot(330, 130, AMBER, 14), dot(450, 100, AMBER, 14)),
    ],
  },
  toth: {
    hook: 'All sites alike.',
    draw: ({back}) => [
      label(320, 60, 'n = m bP / [1 + (bP)^k]^(1/k)', INK, 28),
      label(320, 120, 'k = 1', AMBER, 34),
      back(label(320, 185, 'Langmuir', GREEN, 34)),
    ],
  },
  kinetic: {
    hook: 'First through the door.',
    draw: ({back}) => [
      path('M300 20 V95 M300 145 V220', 'none', INK, 14),
      dot(180, 90, BLUE, 16),
      dot(180, 160, RED, 16),
      arrow(202, 90, 260, 100, BLUE, {w: 6}),
      arrow(202, 160, 225, 158, RED, {w: 3}),
      back(dot(380, 110, BLUE, 16), label(480, 110, 'fast one in', GREEN, 26)),
    ],
  },
  rollover: {
    hook: 'Pushed out.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'time', 'outlet'),
      line(100, 100, 540, 100, GRAY, {w: 2, dash: true}),
      label(75, 100, 'feed', GRAY, 20),
      path('M100 190 H210 C 240 190, 230 60, 270 60 H370 C 410 60, 400 100, 440 100 H530', 'none', BLUE, 5),
      back(label(320, 35, 'displaced', GREEN, 26)),
    ],
  },
  swing: {
    hook: 'Squeeze, then let go.',
    draw: ({back}) => [
      path('M270 40 H370 V200 H270 Z', '#f3f4f6', INK, 5),
      label(150, 70, 'high P: load', BLUE, 24),
      label(150, 170, 'low P: release', AMBER, 24),
      arrow(320, 232, 320, 204, BLUE, {w: 6}),
      back(label(500, 120, 'PSA', GREEN, 36)),
    ],
  },
  smb: {
    hook: 'The ports walk.',
    draw: ({back}) => [
      path('M280 20 H360 V220 H280 Z', '#f3f4f6', INK, 5),
      ...[60, 100, 140, 180].map((y) => line(280, y, 360, y, GRAY, {w: 2})),
      arrow(180, 100, 276, 100, BLUE, {w: 5}),
      label(130, 100, 'feed', BLUE, 24),
      back(arrow(180, 140, 276, 140, GREEN, {w: 5}), arrow(410, 100, 410, 180, GREEN, {w: 5}), label(500, 140, 'next port', GREEN, 26)),
    ],
  },
};
