import {t, box, line, arrow, GREEN} from '../kit.js';

export default {
  'knuth-drop': {
    hook: 'Knuth takes one n away.',
    draw: ({q, chain}) => [chain([['O(n³)', 'info', 0, {m: 1, z: 21}], ['smaller range\nfor k', 'gray', 0, {z: 21}], ['O(n²)', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'knuth-window': {
    hook: 'The best k lives between two neighbors.',
    draw: ({q, cells}) => [t(320, 36, 'all k', {b: 1, z: 20}), cells(['·', '·', '·', '·', '·', '·', '·', '·'], {y: 55, h: 50, idx: false}), q(20, 115, 600, 115, line(170, 130, 390, 130, GREEN, {w: 7}), box(20, 155, 290, 60, 'from opt(i, j−1)', 'good', {m: 1, z: 20}), box(330, 155, 290, 60, 'to opt(i+1, j)', 'good', {m: 1, z: 20}))],
  },
  'knuth-condition': {
    hook: 'The same rule again: the quadrangle inequality.',
    draw: ({q, chain}) => [chain([['quadrangle\ninequality on C', 'good', 1, {z: 21}], ['opt grows', 'info', 0, {z: 21}], ['Knuth works', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'fill-order': {
    hook: 'Short ranges first.',
    draw: ({q}) => [box(220, 30, 200, 60, 'dp(i, j)', 'info', {m: 1, z: 22}), arrow(190, 150, 270, 95), arrow(450, 150, 370, 95), q(50, 155, 240, 65, box(50, 155, 240, 65, 'dp(i, j−1)', 'good', {m: 1, z: 22})), q(350, 155, 240, 65, box(350, 155, 240, 65, 'dp(i+1, j)', 'good', {m: 1, z: 22}))],
  },
};
