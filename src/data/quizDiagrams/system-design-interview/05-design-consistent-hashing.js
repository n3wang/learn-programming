import {box} from '../kit.js';

export default {
  'mod-n-storm': {
    hook: 'One falls, all look in the wrong place.',
    draw: ({q, chain}) => [chain([['4 → 3\nservers', 'info', 0, {z: 21}], ['most keys\nmove', 'bad', 1, {z: 21}], ['cache is\nempty', 'bad', 1, {z: 21}], ['DB is hit', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'ring-wrap': {
    hook: 'After the end comes the start.',
    draw: ({q, cells}) => [cells(['15', '40', '65', '90'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '92: go around to 15', 'good', {z: 21}))],
  },
  'ring-fraction': {
    hook: 'The new one takes just its slice.',
    draw: (p) => p.rows([['4 servers, add 1', '1/5 of the keys', 'good'], ['N servers, add 1', '1/(N + 1)', 'good']], {m: 0}),
  },
  'virtual-nodes': {
    hook: 'Many small slices are fair.',
    draw: (p) => p.rows([['1 slice each', 'big and small by luck', 'bad'], ['200 slices each', 'nearly the same', 'good']], {m: 0}),
  },
  'server-removed': {
    hook: 'The next one takes over.',
    draw: ({q, cells}) => [cells(['15 s0', '40 s1', '65 s2', '90 s3'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '(15, 40] go to s2', 'good', {z: 21}))],
  },
  'virtual-node-cost': {
    hook: 'A longer list to keep.',
    draw: (p) => p.rows([['more virtual nodes', 'better balance', 'good'], ['the price', 'more memory,\nslower updates', 'bad']], {m: 0}),
  },
};
