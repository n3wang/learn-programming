import {t, box} from '../kit.js';

export default {
  'stream-no-terminal': {
    hook: 'No tap at the end, no water.',
    draw: ({q, chain}) => [chain([['stream()', 'info', 0, {m: 1, z: 21}], ['filter', 'gray', 0, {m: 1, z: 21}], ['map', 'gray', 0, {m: 1, z: 21}], ['(no terminal\noperation)', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'nothing happens at all', 'bad', {z: 21}))],
  },
  'chars-ints': {
    hook: 'chars() gives numbers, not letters.',
    draw: ({q, chain}) => [chain([['"Hello".chars()', 'info', 0, {m: 1, z: 21}], ['IntStream', 'warn', 1, {z: 21}], ['72 101 108\n108 111', 'bad', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'stream-only-api': {
    hook: 'Some want to walk, not to swim.',
    draw: (p) => p.rows([['Stream<E>', 'no for-each loop', 'warn'], ['Collection<E>', 'loop or stream', 'good', 'b']], {z: 22}),
  },
  'power-set': {
    hook: 'Each new element doubles the pile.',
    draw: (p) => p.rows([['3 elements', '8 subsets', 'info'], ['10 elements', '1,024 subsets', 'warn'], ['20 elements', '1,048,576 subsets', 'bad']], {m: 0, z: 22}),
  },
  'iterate-limit-parallel': {
    hook: 'You cannot cut a rope that is still being made.',
    draw: ({q, chain}) => [chain([['iterate', 'gray', 0, {m: 1, z: 21}], ['limit(20)', 'gray', 0, {m: 1, z: 21}], ['.parallel()', 'warn', 0, {m: 1, z: 21}], ['may never\nfinish', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'range-parallel': {
    hook: 'A range is a cake: easy to cut.',
    draw: ({q}) => [t(320, 38, 'rangeClosed(2, n).parallel()', {m: 1, b: 1, z: 21}), box(20, 65, 600, 46, '2 … n', 'info', {m: 1, z: 20}), q(20, 125, 600, 46, ...[1, 2, 3, 4].map((c, i) => box(20 + i * 152, 125, 144, 46, 'core ' + c, 'good', {z: 19}))), q(130, 185, 380, 46, box(130, 185, 380, 46, 'splits well: can be faster', 'good', {z: 20}))],
  },
};
