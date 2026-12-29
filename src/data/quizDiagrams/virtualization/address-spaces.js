import {box} from '../kit.js';

export default {
  'swap-all-slow': {
    hook: 'Do not move the house, change the guest.',
    draw: (p) => p.rows([['save all RAM to disk', 'very slow', 'bad'], ['all stay in RAM,\nswitch the CPU', 'fast', 'good']], {m: 0}),
  },
  'address-space': {
    hook: 'What the program thinks it has.',
    draw: ({q, cells}) => [cells(['code', 'heap', 'free', 'stack'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the program\'s own view of memory', 'good', {z: 21}))],
  },
  'virtual-zero': {
    hook: 'Everyone has a room number 0.',
    draw: (p) => p.rows([['A: virtual 0', 'physical 320 KB', 'good'], ['B: virtual 0', 'physical 128 KB', 'good']], {m: 0}),
  },
  'transparency': {
    hook: 'The magic trick is not seen.',
    draw: (p) => p.rows([['program sees', 'its own private memory', 'good'], ['program does not see', 'that it is virtual', 'good']], {m: 0}),
  },
  'vm-protection': {
    hook: 'Everyone in their own box.',
    draw: ({q, chain}) => [chain([['process A', 'info', 0, {z: 21}], ['stop', 'bad', 1, {z: 21}], ['memory of B', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'isolation', 'good', {z: 21}))],
  },
  'stack-heap-grow': {
    hook: 'They walk toward each other.',
    draw: ({q, cells}) => [cells(['code', 'heap', '>', 'free', '<', 'stack'], {y: 55, h: 64, hide: [2, 4], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'they grow toward each other', 'good', {z: 21}))],
  },
};
