import {t, box, line, curve, dot, GRAY, GREEN, BLUE} from '../kit.js';

export default {
  'probes-log': {
    hook: 'Half, half, half: log n.',
    draw: ({q, chain}) => [chain([['1000', 'info', 0, {z: 21}], ['500', 'good', 1, {z: 21}], ['250', 'good', 1, {z: 21}], ['125', 'good', 1, {z: 21}], ['… 1', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'about 10 steps: O(log n)', 'good', {z: 21}))],
  },
  'upper-bound': {
    hook: 'l is the last one that fits, r is the first one too big.',
    draw: ({q, cells}) => [t(320, 38, 'k = 5: a[l] ≤ 5 < a[r]', {b: 1, z: 21, w: 600}), cells(['1', '3', '5', '5', '7', '9'], {y: 72, h: 64, hide: [4], hit: [4], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'r: the first element > k (or n)', 'good', {z: 21}))],
  },
  'sentinels': {
    hook: 'Imagine −∞ on the left and +∞ on the right.',
    draw: ({q, cells}) => [cells(['2', '5', '7', '9'], {x: 170, y: 80, w: 300}), q(20, 40, 140, 185, box(30, 80, 120, 64, '−∞', 'good', {z: 24}), t(90, 180, 'L = −1', {m: 1, b: 1, z: 20})), q(480, 40, 140, 185, box(490, 80, 120, 64, '+∞', 'good', {z: 24}), t(550, 180, 'R = n', {m: 1, b: 1, z: 20})), t(320, 190, 'only 0 … n−1 is read', {z: 18})],
  },
  'midpoint-overflow': {
    hook: 'Go from l, half of the way.',
    draw: (p) => p.rows([['(l + r) / 2', 'l + r can overflow', 'bad'], ['l + (r − l) / 2', 'safe', 'good', 'b']], {z: 22}),
  },
  'monotone-predicate': {
    hook: 'No, no, no, yes, yes: one change only.',
    draw: ({q, cells}) => [t(320, 38, 'f(x)', {b: 1, z: 21, w: 600}), cells(['0', '0', '0', '1', '1', '1'], {y: 72, h: 64, hide: [3, 4, 5], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'monotone: 0 → 1 only once', 'good', {z: 21}))],
  },
  'search-answer': {
    hook: 'Guess the answer, ask "is it enough?".',
    draw: ({q, chain}) => [chain([['guess λ', 'info', 0, {z: 21}], ['is λ possible?\nyes / no', 'good', 1, {z: 21}], ['cut the range\nin half', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'continuous-root': {
    hook: 'No jump: it must cross the line.',
    draw: ({q}) => [line(60, 210, 580, 210, GRAY), line(60, 120, 580, 120, GRAY), t(600, 125, 'y', {b: 1, z: 20}), t(90, 235, 'L', {b: 1, z: 19}), t(520, 235, 'R', {b: 1, z: 19}), dot(90, 190, BLUE), dot(520, 40, BLUE), q(110, 20, 390, 180, curve('M90 190C180 200 170 60 260 140S420 100 520 40', BLUE, {plain: 1}), t(330, 60, 'continuous: a root exists', {b: 1, z: 20, c: GREEN}))],
  },
  'powers-of-two': {
    hook: 'Jump 8, 4, 2, 1 up the tree.',
    draw: ({q, chain}) => [chain([['node', 'info', 0, {z: 21}], ['+8', 'good', 1, {z: 21}], ['+4', 'good', 1, {z: 21}], ['+1', 'good', 1, {z: 21}], ['ancestor\n13', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'binary lifting, Fenwick tree', 'good', {z: 21}))],
  },
};
