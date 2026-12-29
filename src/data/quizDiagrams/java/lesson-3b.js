import {t, box} from '../kit.js';

export default {
  'syntax-error': {
    hook: 'Syntax = grammar. The compiler is the teacher.',
    draw: ({q}) => [t(320, 38, 'System.out.println("Hi")', {b: 1, z: 21, w: 600, m: 1}), q(40, 92, 560, 100, box(40, 92, 560, 100, '; is missing: syntax error, no compile', 'bad', {z: 23}))],
  },
  'logical-error': {
    hook: 'It runs, but it says something wrong.',
    draw: ({q, chain}) => [chain([['compiles', 'good', 0, {z: 21}], ['runs', 'good', 0, {z: 21}], ['prints 45,\nshould be 50', 'warn', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'logical error', 'good', {z: 21}))],
  },
  'divide-by-zero': {
    hook: 'Good grammar, bad idea: it crashes while running.',
    draw: ({q, chain}) => [chain([['compiles', 'good', 0, {z: 21}], ['b = 0', 'info', 0, {z: 21}], ['a / b', 'gray', 0, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'wrong logic, crash at runtime', 'bad', {z: 21}))],
  },
};
