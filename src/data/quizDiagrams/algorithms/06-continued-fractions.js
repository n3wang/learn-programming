import {t, box} from '../kit.js';

export default {
  'euclid-cf': {
    hook: 'Divide, turn around, again: Euclid.',
    draw: ({q, chain}) => [chain([['43 / 19', 'info', 0, {m: 1, z: 21}], ['2 rest\n5', 'good', 1, {m: 1, z: 21}], ['19 / 5', 'info', 0, {m: 1, z: 21}], ['3 rest\n4', 'good', 1, {m: 1, z: 21}], ['5 / 4', 'info', 0, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the same steps as gcd(43, 19)', 'good', {z: 21}))],
  },
  'two-expansions': {
    hook: 'The last number can break off a 1.',
    draw: (p) => p.rows([['[2; 3, 4]', 'same number', 'good'], ['[2; 3, 3, 1]', 'same number', 'good'], ['every rational number', 'exactly 2 ways', 'good']], {z: 21}),
  },
  'coprime-convergents': {
    hook: 'Convergents come already simplified.',
    draw: ({rows}) => [t(320, 32, 'π: 3/1, 22/7, 333/106', {b: 1, z: 19, w: 600}), rows([['gcd(22, 7)', '1', 'good'], ['gcd(333, 106)', '1', 'good']], {heads: ['', ''], z: 23})],
  },
  'irrational-unique': {
    hook: 'An endless number has only one list.',
    draw: (p) => p.rows([['rational: list ends', '2 ways', 'gray'], ['irrational:\nlist never ends', 'exactly 1 way', 'good']], {m: 0, z: 21}),
  },
  'convergent-error': {
    hook: 'The error is smaller than 1 over q squared.',
    draw: ({q, chain}) => [t(320, 38, 'π ≈ 22/7,  q = 7', {b: 1, z: 21, w: 600, m: 1}), chain([['error 0.0013', 'info', 0, {z: 21}], ['<', 'gray', 0, {z: 21}], ['1/7² = 0.020', 'good', 1, {m: 1, z: 21}]], {y: 70, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, '| r − p/q | ≤ 1/q²', 'good', {z: 21}))],
  },
  'stern-brocot': {
    hook: 'Mediant: add the tops, add the bottoms.',
    draw: ({q, chain}) => [chain([['1/2', 'info', 0, {m: 1, z: 21}], ['(1+1)/(2+1)\n= 2/3', 'good', 1, {m: 1, z: 21}], ['1/1', 'info', 0, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'convergent-recurrence': {
    hook: 'New = a × last + the one before.',
    draw: ({q, chain}) => [t(320, 38, 'a = 3, 7, 15 …  tops: 1, 3, 22', {b: 1, z: 21, w: 600}), chain([['15 · 22 + 3', 'info', 0, {m: 1, z: 21}], ['333', 'good', 1, {m: 1, z: 21}]], {y: 70, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'p = a · p(k−1) + p(k−2)', 'good', {m: 1, z: 21}))],
  },
  'best-approximation': {
    hook: 'The best small fractions stand on the steps and between them.',
    draw: (p) => p.rows([['on the steps', 'convergents', 'good'], ['between two steps', 'semiconvergents', 'good']], {m: 0, z: 22}),
  },
};
