import {box} from '../kit.js';

export default {
  'time-of-day-jump': {
    hook: 'The wall clock can jump back.',
    draw: ({rows, q}) => [rows([['start', '10:00:05', 'info'], ['end, after NTP', '10:00:03', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'use a monotonic clock', 'good', {z: 20}))],
  },
  'monotonic-two-machines': {
    hook: 'Each one counts from its own birthday.',
    draw: ({rows, q}) => [rows([['machine A', '9,000 since its boot', 'info'], ['machine B', '120 since its boot', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'cannot be compared', 'bad', {z: 20}))],
  },
  'lww-clock-skew': {
    hook: 'Later, but with a smaller number.',
    draw: ({rows, q}) => [rows([['A writes x = 1', '42.004', 'info'], ['then B: x = 2', '42.003', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'B is thrown away', 'bad', {z: 20}))],
  },
  'clock-interval': {
    hook: 'Not a point, a range.',
    draw: (p) => p.rows([['the clock says', '10:00:00.123456', 'info'], ['the truth', '10:00:00.1 ± 0.05', 'good']], {m: 0}),
  },
  'truetime': {
    hook: 'No overlap, then you are sure.',
    draw: (p) => p.rows([['A [1, 3]  B [5, 7]', 'A was first', 'good'], ['A [1, 4]  B [3, 6]', 'nobody knows', 'bad']], {m: 0}),
  },
  'lease-pause': {
    hook: 'You sleep, the key gets old.',
    draw: ({q, chain}) => [chain([['lease: 10\ns left', 'info', 0, {z: 21}], ['pause 15 s', 'bad', 1, {z: 21}], ['other node\nis leader', 'bad', 1, {z: 21}], ['you still\nwrite', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'no-shared-memory': {
    hook: 'No common room, no common key.',
    draw: (p) => p.rows([['threads', 'shared memory: mutex', 'good'], ['nodes', 'only messages,\nmay get lost', 'bad']], {m: 0}),
  },
  'hard-real-time': {
    hook: 'On time, not fast.',
    draw: ({rows, q}) => [rows([['fast', 'many per second', 'info'], ['real time', 'always before\nthe deadline', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'often slower', 'good', {z: 20}))],
  },
};
