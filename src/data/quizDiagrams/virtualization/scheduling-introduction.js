import {box} from '../kit.js';

export default {
  'turnaround': {
    hook: 'From the door to done.',
    draw: ({q, chain}) => [chain([['arrives at 10', 'info', 0, {z: 21}], ['waits, runs', 'gray', 0, {z: 21}], ['done at 60', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'turnaround = 60 - 10 = 50', 'good', {m: 1, z: 21}))],
  },
  'convoy': {
    hook: 'One full cart before you.',
    draw: ({q, cells}) => [cells(['A: 100 s', 'B 10', 'C 10'], {y: 55, h: 64, hit: [0], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'B and C wait for the long A', 'bad', {z: 21}))],
  },
  'stcf-preempt': {
    hook: 'Shorter one comes? Let it pass.',
    draw: (p) => p.rows([['SJF', 'A runs to the end', 'warn'], ['STCF', 'B has less left:\nA stops, B runs', 'good']], {m: 0}),
  },
  'round-robin': {
    hook: 'Everyone starts soon, nobody ends soon.',
    draw: (p) => p.rows([['response time', 'good', 'good'], ['turnaround time', 'bad', 'bad']], {m: 0}),
  },
  'io-overlap': {
    hook: 'One waits, one works.',
    draw: (p) => p.rows([['CPU: A, then A waits', 'B runs now', 'good'], ['disk', 'works for A', 'info']], {m: 0}),
  },
  'unknown-length': {
    hook: 'Nobody knows how long.',
    draw: ({q, chain}) => [chain([['job A: ? ms', 'info', 0, {z: 21}], ['job B: ? ms', 'info', 0, {z: 21}], ['which is\nshorter?', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the OS cannot see the future', 'bad', {z: 21}))],
  },
};
