import {t, box} from '../kit.js';

export default {
  'range-three': {
    hook: 'Three numbers, from zero.',
    draw: ({q, cells}) => [t(320, 38, 'range(3)', {b: 1, z: 21, w: 600, m: 1}), cells(['0', '1', '2'], {y: 72, h: 64, hide: [0, 1, 2], idx: false})],
  },
  'index-one': {
    hook: 'Counting starts at zero.',
    draw: ({q, cells}) => [cells(['a', 'b', 'c'], {y: 55, h: 64, hit: [1]}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'items[1] = "b"', 'good', {m: 1, z: 21}))],
  },
};
