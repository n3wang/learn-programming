import {t, box} from '../kit.js';

export default {
  'sqrt-limit': {
    hook: 'Factors come in pairs: one is small.',
    draw: ({rows}) => [t(320, 32, 'n = 36,  √n = 6', {b: 1, z: 19, w: 600, m: 1}), rows([['2 · 18, 3 · 12, 4 · 9', 'the small one is ≤ 6', 'good'], ['both > 6', 'product > 36', 'bad']], {heads: ['', ''], z: 20, lw: 310, m: 1})],
  },
  'wheel-two': {
    hook: 'No 2 inside? Then no even number.',
    draw: ({q, cells}) => [cells(['3', '4', '5', '6', '7', '8', '9'], {y: 55, h: 64, hide: [1, 3, 5], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'skip all even numbers', 'good', {z: 21}))],
  },
  'fermat-close': {
    hook: 'Fermat likes twins.',
    draw: (p) => p.rows([['p = 101, q = 103', 'close: found at once', 'good'], ['p = 3, q = 3467', 'far apart: slow', 'bad']], {z: 21}),
  },
  'primality-first': {
    hook: 'First ask: is it already prime?',
    draw: ({q, chain}) => [chain([['n', 'info', 0, {z: 21}], ['prime test', 'good', 1, {z: 21}], ['prime:\nstop', 'info', 1, {z: 21}], ['else: ρ,\np−1 …', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'p-minus-one': {
    hook: 'p − 1 must be made of small pieces.',
    draw: (p) => p.rows([['p − 1 = 2³ · 3 · 5', 'found', 'good'], ['p − 1 = 2 · 7919', 'not found', 'bad']], {z: 22}),
  },
  'rho-collision': {
    hook: 'The same birthday, seen only by p.',
    draw: ({q, chain}) => [chain([['gcd(x−y, n)\n> 1', 'info', 0, {m: 1, z: 21}], ['x = y\n(mod p)', 'good', 1, {m: 1, z: 21}], ['a factor p', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'tortoise-hare': {
    hook: 'The turtle walks 1, the hare jumps 2.',
    draw: (p) => p.rows([['turtle', '+1', 'good'], ['hare', '+2', 'good']], {m: 0, rm: 1, z: 25}),
  },
  'rho-retry': {
    hook: 'No luck? Throw the dice again.',
    draw: (p) => p.rows([['gcd = p', 'a factor', 'info'], ['gcd = n', 'try another\nstart x₀ or c', 'good']], {z: 22}),
  },
};
