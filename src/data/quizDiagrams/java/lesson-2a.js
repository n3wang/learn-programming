import {t, box} from '../kit.js';

export default {
  'int-division': {
    hook: 'int / int throws the decimals away.',
    draw: ({q, cells}) => [t(320, 38, '17 / 5', {b: 1, z: 21, w: 600, m: 1}), cells(['5', '5', '5', '2'], {y: 72, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '3 full groups: result = 3', 'good', {z: 21}))],
  },
  'remainder': {
    hook: '% is what is left on the table.',
    draw: ({q, cells}) => [t(320, 38, '17 % 5', {b: 1, z: 21, w: 600, m: 1}), cells(['5', '5', '5', '2'], {y: 72, h: 64, hide: [3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '2 is left over', 'good', {z: 21}))],
  },
  'divide-assign': {
    hook: 'x /= 2: x becomes its own half.',
    draw: ({q, chain}) => [chain([['x = 8', 'info', 0, {m: 1, z: 21}], ['x /= 2', 'gray', 0, {m: 1, z: 21}], ['x = 4', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'plus-assign': {
    hook: '+= means: add it to yourself.',
    draw: (p) => p.rows([['x *= 3', 'x = x * 3', 'gray', ''], ['a += b', 'a = a + b', 'good']], {rm: 1, z: 24}),
  },
};
