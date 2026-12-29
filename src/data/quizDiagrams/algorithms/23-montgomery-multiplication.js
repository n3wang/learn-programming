import {t} from '../kit.js';

export default {
  'r-power-two': {
    hook: 'Choose r = 2ᵐ: dividing is only a shift.',
    draw: (p) => p.rows([['r = 2ᵐ', '/ r is >> m', 'good', 'b'], ['any other r', 'a slow division', 'bad']], {z: 22}),
  },
  'montgomery-form': {
    hook: 'Montgomery wears the coat r.',
    draw: ({q, chain}) => [chain([['x', 'info', 0, {m: 1, z: 21}], ['· r', 'good', 1, {m: 1, z: 21}], ['mod n', 'good', 1, {m: 1, z: 21}], ['x̄', 'info', 0, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'redc': {
    hook: 'REDC: no division by n.',
    draw: (p) => p.rows([['x mod n', 'slow division', 'bad'], ['REDC', 'only mod r and / r: shifts', 'good']], {z: 21, lw: 220}),
  },
  'newton-inverse': {
    hook: 'Newton doubles the correct bits.',
    draw: ({q, chain}) => [t(320, 38, 'correct bits', {b: 1, z: 21, w: 600}), chain([['4', 'info', 0, {m: 1, z: 21}], ['8', 'good', 1, {m: 1, z: 21}], ['16', 'good', 1, {m: 1, z: 21}], ['32', 'good', 1, {m: 1, z: 21}], ['64', 'good', 1, {m: 1, z: 21}]], {y: 105, h: 80})],
  },
};
