import {t, box} from '../kit.js';

export default {
  'lost-update': {
    hook: 'Old paper wins over new paper.',
    draw: ({steps}) => steps(['T1: load 50, add, has 51', 'timer: switch to T2', 'T2: load 50, store 51', 'T1: store 51 again']),
  },
  'thread-switch': {
    hook: 'Change the worker, keep the office.',
    draw: (p) => p.rows([['process switch', 'registers +\naddress space', 'info'], ['thread switch', 'registers only,\nsame address space', 'good']], {m: 0}),
  },
  'why-threads': {
    hook: 'More hands, and no waiting.',
    draw: (p) => p.rows([['many CPUs', 'work in parallel', 'good'], ['slow I/O', 'other work goes on', 'good']], {m: 0}),
  },
  'no-order': {
    hook: 'First born is not first to run.',
    draw: ({q, chain}) => [chain([['create A', 'info', 0, {z: 21}], ['create B', 'info', 0, {z: 21}], ['B may finish\nfirst', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the scheduler decides', 'good', {z: 21}))],
  },
  'counter-three-steps': {
    hook: 'One line of C, three small steps.',
    draw: ({q, chain}) => [t(320, 38, 'counter++', {b: 1, z: 21, w: 600, m: 1}), chain([['load', 'good', 1, {m: 1, z: 21}], ['add 1', 'good', 1, {m: 1, z: 21}], ['store', 'good', 1, {m: 1, z: 21}]], {y: 70, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'a switch can come between them', 'bad', {z: 21}))],
  },
  'mutual-exclusion': {
    hook: 'One key for one bathroom.',
    draw: (p) => p.rows([['T1', 'inside the\ncritical section', 'good'], ['T2', 'waits outside', 'warn']], {m: 0}),
  },
  'indeterminate': {
    hook: 'Same program, other result.',
    draw: ({rows, q}) => [rows([['run 1', '20000000', 'info'], ['run 2', '19345221', 'warn'], ['run 3', '19221041', 'warn']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'it depends on timing', 'good', {z: 20}))],
  },
};
