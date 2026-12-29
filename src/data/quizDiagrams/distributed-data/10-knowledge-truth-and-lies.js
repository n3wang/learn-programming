import {t, box} from '../kit.js';

export default {
  'declared-dead': {
    hook: '"I am alive!" Nobody hears.',
    draw: ({q, chain}) => [chain([['node hears all', 'info', 0, {z: 21}], ['its words\nare lost', 'bad', 1, {z: 21}], ['others\nsay: dead', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'quorum-truth': {
    hook: 'One can be wrong. Ask more.',
    draw: (p) => p.rows([['one node says "dead"', 'maybe its own fault', 'bad'], ['3 of 5 say "dead"', 'we act', 'good']], {m: 0}),
  },
  'majority-unique': {
    hook: 'There cannot be two halves bigger than half.',
    draw: ({rows}) => [t(320, 32, '5 nodes', {b: 1, z: 19, w: 600}), rows([['group A: 3', 'majority', 'good'], ['group B: 2', 'no majority', 'bad']], {heads: ['', ''], m: 0})],
  },
  'hbase-corruption': {
    hook: 'The old owner wakes up and writes.',
    draw: ({steps}) => steps(['client 1 has the lease', 'long pause, lease ends', 'client 2 gets it, writes', 'client 1 wakes\nand writes too']),
  },
  'fencing-at-storage': {
    hook: 'The door checks the number.',
    draw: ({q, chain}) => [chain([['client 1,\ntoken 33', 'info', 0, {z: 21}], ['storage saw 34', 'good', 1, {z: 21}], ['refused', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the client does not know it is late', 'good', {z: 21}))],
  },
  'server-side-check': {
    hook: 'Do not trust the guests.',
    draw: (p) => p.rows([['client', 'may have a bug, or lie', 'warn'], ['server', 'checks it itself', 'good']], {m: 0}),
  },
  'byzantine': {
    hook: 'Slow is honest. Lying is another thing.',
    draw: (p) => p.rows([['honest', 'slow, dead or old news', 'info'], ['Byzantine', 'sends lies', 'good']], {m: 0}),
  },
  'byzantine-not-needed': {
    hook: 'All in one house.',
    draw: (p) => p.rows([['own data center', 'all nodes are ours', 'good'], ['Bitcoin', 'strangers: needed', 'info']], {m: 0}),
  },
  'same-bug-four-times': {
    hook: 'Four copies, one mistake.',
    draw: ({q, cells}) => [cells(['bug', 'bug', 'bug', 'bug'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'all four are wrong at once', 'bad', {z: 21}))],
  },
  'partially-synchronous': {
    hook: 'Mostly fine, sometimes crazy.',
    draw: (p) => p.rows([['synchronous', 'always in time: not real', 'bad'], ['partially synchronous', 'mostly, sometimes\nvery late', 'good']], {m: 0}),
  },
  'safety-vs-liveness': {
    hook: 'Broken glass, or late bus.',
    draw: (p) => p.rows([['safety broken', 'you can say when,\nnever repaired', 'good'], ['liveness', 'not yet, but\nmay still come', 'good']], {m: 0}),
  },
  'safety-always': {
    hook: 'Never a wrong one, even if we wait.',
    draw: (p) => p.rows([['safety', 'always, even if\nall nodes crash', 'good'], ['liveness', 'only if most\nnodes are up', 'good']], {m: 0}),
  },
};
