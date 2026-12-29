import {t, box} from '../kit.js';

export default {
  'det-product': {
    hook: 'Walk down the diagonal of U and multiply.',
    draw: ({q}) => [t(75, 135, 'A = L ·', {b: 1, z: 24}), ...[['2', '1', '5'], ['0', '3', '4'], ['0', '0', '4']].flatMap((r, i) => r.map((s, j) => box(150 + j * 62, 40 + i * 62, 56, 56, s, i === j ? 'info' : 'gray', {m: 1, z: 22}))), t(240, 245, 'U', {b: 1, z: 20}), q(370, 90, 250, 90, box(370, 90, 250, 90, 'det = 2 · 3 · 4\n= 24', 'good', {m: 1, z: 22}))],
  },
  'lu-cubic': {
    hook: 'Three loops: N³.',
    draw: ({q, chain}) => [chain([['N columns', 'info', 0, {z: 21}], ['N rows', 'info', 0, {z: 21}], ['sum of N', 'info', 0, {z: 21}], ['O(N³)', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'zero-minor': {
    hook: 'A zero in the corner: swap the rows.',
    draw: ({q}) => [t(130, 40, 'det = −1', {m: 1, b: 1, z: 20}), ...[['0', '1'], ['1', '0']].flatMap((r, i) => r.map((s, j) => box(60 + j * 72, 60 + i * 72, 66, 66, s, i + j ? 'gray' : 'bad', {m: 1, z: 25}))), q(250, 60, 370, 66, box(250, 60, 370, 66, 'LU divides by 0', 'bad', {z: 22})), q(250, 140, 370, 66, box(250, 140, 370, 66, 'swap rows, remember the sign', 'good', {z: 21}))],
  },
  'swap-sign': {
    hook: 'Each swap turns the sign.',
    draw: ({q, chain}) => [chain([['det = 5', 'info', 0, {m: 1, z: 21}], ['swap 2\nrows', 'gray', 0, {z: 21}], ['det\n= −5', 'good', 1, {m: 1, z: 21}], ['swap\nagain', 'gray', 0, {z: 21}], ['det = 5', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
};
