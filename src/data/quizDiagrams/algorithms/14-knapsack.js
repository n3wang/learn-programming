import {t, box, arrow, GREEN} from '../kit.js';

export default {
  'zero-one-down': {
    hook: 'One of each? Walk down.',
    draw: ({q, cells}) => [t(320, 38, '0-1 knapsack: item weight 2', {b: 1, z: 20}), cells(['0', '1', '2', '3', '4', '5'], {y: 65, idx: false}), q(20, 150, 600, 80, arrow(590, 170, 50, 170, GREEN), t(320, 212, 'j from W down: old values are used', {b: 1, z: 21, c: GREEN}))],
  },
  'complete-up': {
    hook: 'As many as you like? Walk up.',
    draw: ({q, cells}) => [t(320, 38, 'complete knapsack: item weight 2', {b: 1, z: 20}), cells(['0', '1', '2', '3', '4', '5'], {y: 65, idx: false}), q(20, 150, 600, 80, arrow(50, 170, 590, 170, GREEN), t(320, 212, 'j going up: the item can be used again', {b: 1, z: 21, c: GREEN}))],
  },
  'knapsack-time': {
    hook: 'Items × capacity.',
    draw: ({q}) => [...[0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3, 4, 5, 6, 7].map((c) => box(130 + c * 38, 55 + r * 38, 34, 34, '', 'info'))), t(280, 40, 'capacity W', {b: 1, z: 19}), t(70, 135, 'n items', {b: 1, z: 19}), q(460, 85, 160, 80, box(460, 85, 160, 80, 'O(n W)', 'good', {m: 1, z: 25}))],
  },
  'wrong-direction': {
    hook: 'Wrong way: the same ring is packed twice.',
    draw: ({q, chain}) => [t(320, 38, 'j going up, weight 2, value 5', {b: 1, z: 21, w: 600, m: 1}), chain([['f[2] = 5', 'info', 0, {m: 1, z: 21}], ['f[4] =\nf[2] + 5', 'bad', 1, {m: 1, z: 21}], ['item used twice', 'bad', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'binary-grouping': {
    hook: '1, 2, 4 and a rest make every number.',
    draw: ({q, chain}) => [t(320, 38, '10 copies', {b: 1, z: 21, w: 600}), chain([['1', 'good', 1, {m: 1, z: 21}], ['2', 'good', 1, {m: 1, z: 21}], ['4', 'good', 1, {m: 1, z: 21}], ['3', 'good', 1, {m: 1, z: 21}]], {y: 70, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'only log k bundles', 'good', {z: 21}))],
  },
  'monotone-queue': {
    hook: 'With the queue, copies cost nothing extra.',
    draw: (p) => p.rows([['every copy', 'O(W · Σk)', 'gray'], ['bundles', 'O(W · Σ log k)', 'gray'], ['monotone queue', 'O(n W)', 'good']], {m: 0, z: 22}),
  },
  'mixed-knapsack': {
    hook: 'Each item gets its own loop.',
    draw: (p) => p.rows([['one copy', 'loop down', 'good'], ['endless copies', 'loop up', 'good'], ['k copies', 'bundles', 'good']], {m: 0, z: 23}),
  },
  'charm-bracelet': {
    hook: 'Each charm once: 0 or 1.',
    draw: ({q, chain}) => [chain([['each charm\nonly once', 'info', 0, {z: 21}], ['weight ≤ W', 'info', 0, {z: 21}], ['0-1 knapsack', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};
