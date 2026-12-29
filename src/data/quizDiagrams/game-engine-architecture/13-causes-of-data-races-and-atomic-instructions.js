import {box} from '../kit.js';

export default {
  'lock-free-term': {
    hook: 'Nobody may fall asleep.',
    draw: (p) => p.rows([['"no mutex"', 'just a side effect', 'info'], ['really', 'no thread ever blocks', 'good']], {m: 0}),
  },
  'obstruction-free': {
    hook: 'Alone in the room, you must finish.',
    draw: ({q, chain}) => [chain([['others are\nfrozen', 'info', 0, {z: 21}], ['one has\nthe lock', 'gray', 0, {z: 21}], ['you wait\nfor ever', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'not obstruction-free', 'bad', {z: 21}))],
  },
  'lock-vs-wait-free': {
    hook: 'Someone gets on, or everyone does.',
    draw: (p) => p.rows([['lock-free', 'some thread goes\non, one may starve', 'good'], ['wait-free', 'every thread finishes', 'good']], {m: 0}),
  },
  'interrupts-one-core': {
    hook: 'You close your door, not the others\'.',
    draw: (p) => p.rows([['core 1', 'interrupts off', 'info'], ['core 2', 'still runs, still writes', 'bad']], {m: 0}),
  },
  'aba-problem': {
    hook: 'It looks the same, but it was away.',
    draw: ({q, chain}) => [chain([['read A', 'info', 0, {z: 21}], ['other: B', 'bad', 0, {z: 21}], ['other:\nA again', 'bad', 0, {z: 21}], ['CAS: "same"\n= wrong', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'llsc-immune': {
    hook: 'Did anybody touch it?',
    draw: ({rows, q}) => [rows([['CAS', 'is the value the same?', 'good'], ['LL/SC', 'was there any write?', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'LL/SC sees A, B, A', 'good', {z: 20}))],
  },
  'cas-stronger': {
    hook: 'A yes/no box, or a full note.',
    draw: (p) => p.rows([['test-and-set', 'for 2 threads', 'good'], ['compare-and-swap', 'for any number', 'good']], {m: 0}),
  },
};
