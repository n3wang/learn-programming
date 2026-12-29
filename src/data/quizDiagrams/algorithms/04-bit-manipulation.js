import {t, box} from '../kit.js';

export default {
  'clear-lowest': {
    hook: 'n & (n − 1) switches off the last lamp.',
    draw: ({q, cells}) => [t(320, 38, 'n = 1 0 1 1 0 0', {b: 1, z: 21, w: 600, m: 1}), cells(['1', '0', '1', '0', '0', '0'], {y: 72, h: 64, hide: [3], hit: [3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the last 1 is gone', 'good', {z: 21}))],
  },
  'power-of-two': {
    hook: 'A power of two has only one lamp on.',
    draw: (p) => p.rows([['8 = 1000', '8 & 7 = 0 → yes', 'good'], ['6 = 0110', '6 & 5 = 4 → no', 'bad']], {z: 22, rm: 1, lw: 220}),
  },
  'lowest-bit': {
    hook: 'n & −n keeps only the last lamp.',
    draw: ({q, cells}) => [t(320, 38, 'n = 1 0 1 1 0 0', {b: 1, z: 21, w: 600, m: 1}), cells(['0', '0', '0', '1', '0', '0'], {y: 72, h: 64, hide: [0, 1, 2, 3, 4, 5], hit: [3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'n & -n', 'good', {m: 1, z: 21}))],
  },
  'even-bit': {
    hook: 'The last bit knows: 0 even, 1 odd.',
    draw: (p) => p.rows([['6 = 110', 'ends in 0: even', 'good'], ['7 = 111', 'ends in 1: odd', 'info']], {z: 23, lw: 220}),
  },
  'shift-left': {
    hook: 'Each step to the left doubles.',
    draw: ({q, chain}) => [chain([['5 = 101', 'info', 0, {m: 1, z: 21}], ['<< 3', 'gray', 0, {m: 1, z: 21}], ['101000', 'good', 1, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, '5 · 8 = 40', 'good', {z: 21}))],
  },
  'kernighan': {
    hook: 'One round for each 1.',
    draw: ({q, chain}) => [chain([['101100', 'info', 0, {m: 1, z: 21}], ['101000', 'good', 1, {m: 1, z: 21}], ['100000', 'good', 1, {m: 1, z: 21}], ['000000', 'good', 1, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'three 1s: three rounds', 'good', {z: 21}))],
  },
  'set-bit': {
    hook: 'OR switches a lamp on.',
    draw: (p) => p.rows([['n OR  (1 << x)', 'switch on', 'good', 'b'], ['n AND (1 << x)', 'only look', 'gray'], ['n XOR (1 << x)', 'flip', 'gray']], {z: 21}),
  },
  'xor-difference': {
    hook: 'XOR shines where they differ.',
    draw: (p) => p.rows([['a', '1 0 1 1', 'info'], ['b', '1 1 1 0', 'info'], ['a ^ b', '0 1 0 1 → 2 differences', 'good', 'b']], {z: 21, rm: 1, lw: 150}),
  },
  'bacteria': {
    hook: 'Doubling is free. Each 1 is a new one.',
    draw: ({q, chain}) => [t(320, 38, 'x = 5 = 101', {b: 1, z: 21, w: 600, m: 1}), chain([['add 1', 'info', 0, {z: 21}], ['×2', 'gray', 0, {z: 21}], ['×2', 'gray', 0, {z: 21}], ['add 1', 'good', 1, {z: 21}], ['5', 'info', 0, {z: 21}]], {y: 70, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'two 1s: two adds = popcount(x)', 'good', {z: 21}))],
  },
};
