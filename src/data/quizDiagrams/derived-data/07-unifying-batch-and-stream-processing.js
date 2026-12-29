import {box} from '../kit.js';

export default {
  'reprocess-schema': {
    hook: 'Lay the new rail next to the old.',
    draw: (p) => p.rows([['only small changes', 'add a field', 'warn'], ['run all history again', 'a whole new shape,\nstep by step', 'good']], {m: 0}),
  },
  'lambda-double': {
    hook: 'Two kitchens, one recipe, twice the work.',
    draw: ({rows, q}) => [rows([['batch code', 'same logic', 'bad'], ['stream code', 'same logic again', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'and then join the two results', 'bad', {z: 20}))],
  },
  'unified-engine': {
    hook: 'Replay, once, by event time.',
    draw: (p) => p.rows([['old events', 'replay in the\nsame engine', 'good'], ['a crash', 'still exactly once', 'good'], ['windows', 'by event time,\nnot by clock', 'good']], {m: 0}),
  },
};
