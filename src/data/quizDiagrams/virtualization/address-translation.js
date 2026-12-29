import {t, box} from '../kit.js';

export default {
  'os-duties': {
    hook: 'Give, switch, punish, take back.',
    draw: ({steps}) => steps(['create: find a free slot', 'switch: save and\nload base, bounds', 'fault: end the bad process', 'exit: slot is free again']),
  },
  'base-add': {
    hook: 'Virtual + base = physical.',
    draw: ({q, chain}) => [chain([['virtual\n128', 'info', 0, {m: 1, z: 21}], ['< bounds?', 'good', 1, {m: 1, z: 21}], ['+ base\n32768', 'good', 1, {m: 1, z: 21}], ['physical\n32896', 'info', 0, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'bounds-check': {
    hook: 'The fence.',
    draw: ({rows}) => [t(320, 32, 'bounds = 16384', {b: 1, z: 19, w: 600, m: 1}), rows([['virtual 100', 'ok', 'good'], ['virtual 20000', 'fault', 'bad']], {heads: ['', ''], m: 0})],
  },
  'dynamic-relocation': {
    hook: 'New house, change one number.',
    draw: (p) => p.rows([['static', 'addresses fixed\nwhen loaded', 'warn'], ['dynamic', 'base is added at each\naccess: can move', 'good']], {m: 0}),
  },
  'switch-base-bounds': {
    hook: 'One pair on the CPU, many processes.',
    draw: ({q, chain}) => [chain([['A is\nrunning', 'info', 0, {z: 21}], ['save A\'s\nbase, bounds', 'good', 1, {z: 21}], ['load B\'s', 'good', 1, {z: 21}], ['B runs', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'internal-fragmentation': {
    hook: 'Big box, small shoe.',
    draw: ({q, cells}) => [cells(['code', 'heap', 'empty', 'empty', 'stack'], {y: 55, h: 64, hit: [2, 3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'wasted space inside the slot', 'bad', {z: 21}))],
  },
  'static-vs-hardware': {
    hook: 'Paper sign, or a real fence.',
    draw: (p) => p.rows([['loader rewrites addresses', 'no protection', 'bad'], ['base + bounds', 'protected, easy to move', 'good']], {m: 0}),
  },
};
