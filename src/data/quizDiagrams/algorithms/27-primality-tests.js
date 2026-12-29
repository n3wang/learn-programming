import {t, box} from '../kit.js';

export default {
  'trial-sqrt': {
    hook: 'Factors come in pairs: one is small.',
    draw: ({q, cells}) => [t(320, 38, 'n = 91,  √91 = 9.5', {b: 1, z: 21, w: 600, m: 1}), cells(['2', '3', '4', '5', '6', '7', '8', '9'], {y: 72, h: 64, hide: [5], idx: false, hit: [5]}), q(60, 172, 520, 60, box(60, 172, 520, 60, '7 · 13 = 91: found before √n', 'good', {z: 21}))],
  },
  'fermat-witness': {
    hook: 'One broken promise is enough.',
    draw: (p) => p.rows([['result is 1', 'maybe prime', 'gray'], ['result is not 1', 'surely composite', 'good']], {heads: ['aⁿ⁻¹ mod n', ''], m: 0, z: 22}),
  },
  'carmichael': {
    hook: 'Carmichael: a wolf in a prime coat.',
    draw: ({q, chain}) => [t(320, 38, '561 = 3 · 11 · 17', {b: 1, z: 21, w: 600, m: 1}), chain([['every base a\ncoprime to it', 'info', 0, {z: 21}], ['says\n"looks prime"', 'good', 1, {z: 21}], ['but it is not', 'bad', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'miller-rabin-odds': {
    hook: 'Each question catches at least 3 of 4 liars.',
    draw: (p) => p.rows([['1 base', '≥ 75% caught', 'good'], ['2 bases', '≥ 93.75%', 'good'], ['10 bases', '≥ 99.9999%', 'good']], {m: 0, z: 23}),
  },
  'deterministic-bases': {
    hook: 'Up to 64 bits, twelve small primes are enough.',
    draw: ({q, cells}) => [t(320, 38, 'all n < 2⁶⁴', {b: 1, z: 21, w: 600}), cells(['2', '3', '5', '7', '11', '…', '37'], {y: 72, h: 64, hide: [0, 1, 2, 3, 4, 5, 6], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '12 primes: always right', 'good', {z: 21}))],
  },
};
