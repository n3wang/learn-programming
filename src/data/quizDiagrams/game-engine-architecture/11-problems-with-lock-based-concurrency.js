import {t, box} from '../kit.js';

export default {
  'deadlock-two': {
    hook: 'You have my key, I have yours.',
    draw: (p) => p.rows([['thread 1 has A', 'waits for B', 'bad'], ['thread 2 has B', 'waits for A', 'bad']], {m: 0}),
  },
  'lock-order': {
    hook: 'Always A first.',
    draw: ({rows, q}) => [rows([['thread 1', 'A, then B', 'good'], ['thread 2', 'A, then B', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'no circle', 'good', {z: 20}))],
  },
  'coffman-two': {
    hook: 'Two rules you can break.',
    draw: (p) => p.rows([['only one at a time', 'keep it', 'gray'], ['nobody can take it away', 'keep it', 'gray'], ['hold and wait', 'break this', 'good'], ['circle', 'or this', 'good']], {m: 0}),
  },
  'livelock': {
    hook: 'Asleep, or dancing in the hallway.',
    draw: (p) => p.rows([['deadlock', 'sleep, nothing runs', 'bad'], ['livelock', 'run, but get nowhere', 'bad']], {m: 0}),
  },
  'same-backoff': {
    hook: 'Left, right, left, right: together.',
    draw: (p) => p.rows([['both wait 10 ms', 'hit again, and again', 'bad'], ['10 ms and 17 ms', 'one gets through', 'good']], {m: 0}),
  },
  'starvation': {
    hook: 'The big ones must eat fast.',
    draw: (p) => p.rows([['high priority, long', 'the small one never runs', 'bad'], ['high priority, short', 'the small one gets time', 'good']], {m: 0}),
  },
  'priority-inversion': {
    hook: 'The king waits for the servant.',
    draw: ({q, chain}) => [chain([['L takes\nthe lock', 'info', 0, {z: 21}], ['H comes', 'gray', 0, {z: 21}], ['H needs\nthe lock', 'bad', 1, {z: 21}], ['H waits\nfor L', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'inversion-three': {
    hook: 'The third one stands in the way.',
    draw: ({q, chain}) => [chain([['L has\nthe lock', 'info', 0, {z: 21}], ['M pushes\nL away', 'bad', 1, {z: 21}], ['L cannot\nfinish', 'bad', 1, {z: 21}], ['H waits\nfor M', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'priority-inherit': {
    hook: 'Give the servant the king\'s hat.',
    draw: ({q, chain}) => [chain([['H waits\nfor L', 'info', 0, {z: 21}], ['L gets H\'s\npriority', 'good', 1, {z: 21}], ['L ends\nfast', 'good', 1, {z: 21}], ['H runs', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'left-first': {
    hook: 'All take the left. All wait.',
    draw: ({rows}) => [t(320, 32, '5 philosophers, 5 chopsticks', {b: 1, z: 19, w: 600}), rows([['left hand', 'all have one', 'info'], ['right hand', 'all wait, for ever', 'bad']], {heads: ['', ''], m: 0})],
  },
  'waiter': {
    hook: 'Both, or none.',
    draw: (p) => p.rows([['1 is free', 'you get nothing', 'bad'], ['2 are free', 'you get both', 'good']], {m: 0}),
  },
  'n-minus-one': {
    hook: 'Four at the table: one can eat.',
    draw: (p) => p.rows([['deadlock?', 'cannot happen', 'good'], ['starvation?', 'can still happen', 'warn']], {m: 0}),
  },
};
