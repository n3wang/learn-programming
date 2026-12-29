import {t} from '../kit.js';

export default {
  'all-virtual': {
    hook: 'Every address you see is a lie.',
    draw: ({q, chain}) => [t(320, 38, 'printf("%p", &x)', {b: 1, z: 21, w: 600, m: 1}), chain([['virtual address', 'info', 0, {z: 21}], ['MMU + OS', 'good', 1, {z: 21}], ['physical\naddress', 'gray', 0, {z: 21}]], {y: 105, h: 80})],
  },
  'private-illusion': {
    hook: 'Each one thinks it is alone.',
    draw: (p) => p.rows([['process A', 'a big memory, only mine', 'good'], ['process B', 'a big memory, only mine', 'good']], {m: 0}),
  },
  'no-packing': {
    hook: 'You do not pack the suitcase.',
    draw: (p) => p.rows([['programmer', 'just uses code,\nheap, stack', 'good'], ['OS', 'finds the place in RAM', 'good']], {m: 0}),
  },
  'isolation-why': {
    hook: 'Bad neighbors stay outside.',
    draw: ({q, chain}) => [chain([['A has a bug', 'info', 0, {z: 21}], ['write to B?', 'bad', 1, {z: 21}], ['stopped', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'ostep-path': {
    hook: 'Start small, then add.',
    draw: ({q, chain}) => [chain([['base / bounds', 'good', 1, {z: 21}], ['TLB', 'info', 1, {z: 21}], ['page tables', 'info', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'violation-kill': {
    hook: 'Over the fence? Out.',
    draw: ({q, chain}) => [chain([['bad address', 'bad', 0, {z: 21}], ['fault', 'gray', 0, {z: 21}], ['OS kills\nthe process', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
};
