import {box} from '../kit.js';

export default {
  'local-index': {
    hook: 'Each house has its own list.',
    draw: (p) => p.rows([['partition 0', 'index of its own cars', 'good'], ['partition 1', 'index of its own cars', 'good']], {m: 0}),
  },
  'local-index-cost': {
    hook: 'Write one, ask all.',
    draw: (p) => p.rows([['write', '1 partition', 'good'], ['read "red"', 'all partitions', 'bad']], {m: 0}),
  },
  'tail-latency': {
    hook: 'The slowest one sets the time.',
    draw: ({q, cells}) => [cells(['10 ms', '12 ms', '900 ms', '9 ms'], {y: 55, h: 64, hit: [2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'answer after 900 ms', 'bad', {z: 21}))],
  },
  'global-index-split': {
    hook: 'One big list is one big problem.',
    draw: (p) => p.rows([['all on one node', 'that node is the limit', 'bad'], ['a–r, s–z', 'split by term', 'good']], {m: 0}),
  },
  'global-vs-local': {
    hook: 'Read one, write many.',
    draw: (p) => p.rows([['read "red"', '1 partition', 'good'], ['write a red Honda', '2 or more partitions', 'bad']], {m: 0}),
  },
  'async-index': {
    hook: 'The list is a bit late.',
    draw: ({q, chain}) => [chain([['write the car', 'info', 0, {z: 21}], ['ok', 'info', 0, {z: 21}], ['index is updated\nsoon after', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'at once needs a distributed transaction', 'good', {z: 21}))],
  },
};
