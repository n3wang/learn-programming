import {box} from '../kit.js';

export default {
  'hashset-unique': {
    hook: 'A set is a club: nobody gets in twice.',
    draw: ({q, chain}) => [chain([['add "a"', 'info', 0, {m: 1, z: 21}], ['add "b"', 'info', 0, {m: 1, z: 21}], ['add "a"', 'warn', 0, {m: 1, z: 21}]], {y: 52, h: 80, gap: 30}), q(60, 172, 520, 60, box(60, 172, 520, 60, '{"a", "b"}', 'good', {m: 1, z: 21}))],
  },
  'get-or-default': {
    hook: 'getOrDefault: no Max? Then take my backup.',
    draw: (p) => p.rows([['ages.get("Max")', 'null', 'gray'], ['ages.getOrDefault("Max", 0)', '0', 'good']], {lw: 380}),
  },
  'frequency': {
    hook: 'Frequency = how often.',
    draw: ({q, cells}) => [cells(['x', 'y', 'x', 'z', 'x'], {y: 55, h: 64, hit: [0, 2, 4], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'frequency(list, "x") = 3', 'good', {m: 1, z: 21}))],
  },
  'arrays-tostring': {
    hook: 'Sorted in place, printed in square brackets.',
    draw: ({q, chain}) => [chain([['{3, 1, 2}', 'info', 0, {m: 1, z: 21}], ['Arrays.sort', 'gray', 0, {m: 1, z: 21}], ['[1, 2, 3]', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
};
