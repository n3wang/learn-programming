import {box} from '../kit.js';

export default {
  'ticket-lock-steps': {
    hook: 'Take a number, wait for it.',
    draw: ({steps}) => steps(['FetchAndAdd(ticket): my turn', 'spin while turn != myturn', 'critical section', 'turn = turn + 1']),
  },
  'park-steps': {
    hook: 'Sign the list, open the door, sleep.',
    draw: ({steps}) => steps(['take guard, flag is held', 'join the queue', 'release guard', 'park: sleep']),
  },
  'mutex-job': {
    hook: 'One key for one room.',
    draw: ({q, chain}) => [chain([['lock()', 'info', 0, {z: 21}], ['only one\nthread inside', 'good', 1, {z: 21}], ['unlock()', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'interrupts-one-cpu': {
    hook: 'You closed one door of many.',
    draw: (p) => p.rows([['CPU 0: interrupts off', 'nobody disturbs', 'good'], ['CPU 1', 'still runs, walks in', 'bad']], {m: 0}),
  },
  'flag-not-atomic': {
    hook: 'Both look, both see green.',
    draw: ({q, term}) => [term(20, 48, 600, 88, ['while (flag == 1) ;   {y|// T1 and T2 see 0}', 'flag = 1;             {r|// both set it}'], {z: 20}), q(20, 172, 600, 60, box(20, 172, 600, 60, 'test and set are two steps', 'bad', {z: 21}))],
  },
  'ticket-fair': {
    hook: 'Numbers make a fair line.',
    draw: (p) => p.rows([['test-and-set', 'luck: maybe never', 'warn'], ['ticket lock', 'your number will come', 'good']], {m: 0}),
  },
  'park-why': {
    hook: 'Long wait? Sleep.',
    draw: (p) => p.rows([['spin', 'burns CPU', 'bad'], ['park, futex', 'sleeps until it is woken', 'good']], {m: 0}),
  },
  'priority-inversion': {
    hook: 'The boss blocks the one with the key.',
    draw: (p) => p.rows([['low priority', 'has the lock, cannot run', 'warn'], ['high priority', 'spins forever', 'bad']], {m: 0}),
  },
};
