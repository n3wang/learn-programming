import {t, box, arrow, curve} from '../kit.js';

export default {
  'for-count': {
    hook: 'Start at 0, stop before 5: five turns.',
    draw: ({q}) => [t(320, 38, 'for (int i = 0; i < 5; i++)', {b: 1, z: 21, w: 600, m: 1}), q(40, 60, 560, 75, box(40, 60, 560, 75, 'i = 0, 1, 2, 3, 4', 'good', {m: 1, z: 23})), q(40, 149, 560, 75, box(40, 149, 560, 75, '5 turns', 'good', {z: 23}))],
  },
  'for-order': {
    hook: 'Init once. Then check, do, step, check, do, step …',
    draw: ({q}) => [q(20, 90, 110, 70, box(20, 90, 110, 70, 'init\nonce', 'gray', {z: 20})), arrow(133, 125, 168, 125), q(175, 60, 445, 165, box(175, 90, 130, 70, 'condition', 'info', {z: 20}), arrow(308, 125, 338, 125), box(345, 90, 115, 70, 'body', 'good', {z: 20}), arrow(463, 125, 493, 125), box(500, 90, 115, 70, 'update', 'info', {z: 20}), curve('M557 163 C557 225 240 225 240 166')), t(320, 40, 'for (init; condition; update) { body }', {m: 1, b: 1, z: 20})],
  },
};
