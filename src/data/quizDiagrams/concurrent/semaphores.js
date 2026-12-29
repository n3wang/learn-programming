import {box} from '../kit.js';

export default {
  'bounded-buffer-order': {
    hook: 'First the slot, then the lock.',
    draw: ({steps}) => steps(['wait(empty)', 'lock mutex', 'put the item', 'unlock mutex', 'post(full)']),
  },
  'philosophers-order': {
    hook: 'All left, nobody right.',
    draw: ({steps}) => steps(['all call wait(left)', 'all hold the left fork', 'all call wait(right): taken', 'all wait forever']),
  },
  'semaphore-mutex': {
    hook: 'One key: one.',
    draw: ({q, term}) => [term(20, 95, 370, 60, ['sem_init(&m, 0, {?|1});'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, '1 = free, 0 = taken', 'good', {z: 21}))],
  },
  'semaphore-join': {
    hook: 'Nothing done yet: zero.',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['sem_init(&s, 0, {?|0});', 'sem_wait(&s);   {d|// parent}'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'child posts:\n0 becomes 1', 'good', {z: 21}))],
  },
  'mutex-then-full': {
    hook: 'Asleep with the key in the hand.',
    draw: ({rows, q}) => [rows([['consumer', 'holds mutex,\nwaits for full', 'bad'], ['producer', 'needs mutex to post full', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'deadlock', 'bad', {z: 20}))],
  },
  'first-reader': {
    hook: 'First in lights it, last out turns it off.',
    draw: (p) => p.rows([['first reader', 'takes the writelock', 'good'], ['more readers', 'just walk in', 'info'], ['last reader', 'gives it back', 'good']], {m: 0}),
  },
  'philosophers-circle': {
    hook: 'One must reach the other way.',
    draw: ({q, chain}) => [chain([['P0', 'info', 0, {z: 21}], ['P1', 'gray', 0, {z: 21}], ['P2', 'gray', 0, {z: 21}], ['P3', 'gray', 0, {z: 21}], ['P0', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(20, 172, 290, 60, box(20, 172, 290, 60, 'circular wait: deadlock', 'bad', {z: 21})), q(330, 172, 290, 60, box(330, 172, 290, 60, 'fix: one takes right first', 'good', {z: 21}))],
  },
  'zemaphore': {
    hook: 'Zero? Sleep. Else take one.',
    draw: ({q, term}) => [term(20, 64, 600, 122, ['{?|while (value <= 0)}', '    cond_wait(&cond, &lock);', '{?|value--;}'], {z: 20})],
  },
};
