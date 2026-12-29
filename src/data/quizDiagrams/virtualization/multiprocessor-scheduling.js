import {box} from '../kit.js';

export default {
  'affinity-same-cpu': {
    hook: 'Go back to your warm chair.',
    draw: (p) => p.rows([['run on CPU 0 again', 'cache is warm', 'good'], ['run on CPU 1', 'cache is cold', 'bad']], {m: 0}),
  },
  'sqms-lock': {
    hook: 'One queue, one door.',
    draw: ({q, chain}) => [chain([['4 CPUs', 'info', 0, {z: 21}], ['one lock', 'bad', 1, {z: 21}], ['one queue', 'gray', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'more CPUs, more waiting', 'bad', {z: 21}))],
  },
  'mqms-imbalance': {
    hook: 'One works, one sleeps.',
    draw: (p) => p.rows([['CPU 0', 'A, C, E, G', 'warn'], ['CPU 1', 'nothing to do', 'bad']], {m: 0}),
  },
  'work-stealing': {
    hook: 'My line is empty. I take from yours.',
    draw: ({q, chain}) => [chain([['empty queue', 'info', 0, {z: 21}], ['looks at a\nfull one', 'good', 1, {z: 21}], ['takes a job', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};
