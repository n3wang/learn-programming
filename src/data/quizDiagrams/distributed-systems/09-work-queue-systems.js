import {box} from '../kit.js';

export default {
  'version-v1': {
    hook: 'Put the 1 there on day one.',
    draw: (p) => p.rows([['/items, later v2', 'painful', 'bad'], ['/api/v1/items', 'cheap now', 'good']], {m: 0}),
  },
  'completion-in-manager': {
    hook: 'Who ticks the list?',
    draw: (p) => p.rows([['source', 'only gives the items', 'info'], ['manager', 'knows what is done,\nfor all queues', 'good']], {m: 0}),
  },
  'kubernetes-jobs': {
    hook: 'Kubernetes keeps the notes.',
    draw: (p) => p.rows([['run until it works', 'Job', 'good'], ['which item?', 'annotation on the Job', 'good']], {m: 0}),
  },
  'stable-queue': {
    hook: 'Faster out than in.',
    draw: ({rows, q}) => [rows([['in', 'every 60 s', 'info'], ['out: 120 / 3', 'every 40 s', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'stable', 'good', {z: 20}))],
  },
  'cap-parallelism': {
    hook: 'Fewer hands, longer line.',
    draw: (p) => p.rows([['machines in use', 'less at the peak', 'good'], ['wait in a rush', 'longer', 'bad']], {m: 0}),
  },
  'multiworker': {
    hook: 'Small tools behind one handle.',
    draw: ({q, chain}) => [chain([['item', 'info', 0, {z: 21}], ['find face', 'good', 1, {z: 21}], ['tag', 'good', 1, {z: 21}], ['blur', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'one worker, many containers you use again', 'good', {z: 21}))],
  },
};
