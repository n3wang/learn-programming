import {t} from '../kit.js';

export default {
  'when-simopt': {
    hook: 'No formula fits? Then play it.',
    draw: (p) => p.rows([['the formula is ok', 'use the formula', 'info'], ['odd demand, food goes bad', 'simulate', 'good']], {m: 0}),
  },
  'climb-threshold': {
    hook: 'Ten percent worse than the best: stop.',
    draw: ({rows}) => [t(320, 32, 'best so far: 100', {b: 1, z: 19, w: 600}), rows([['105', 'go on', 'info'], ['111', 'stop', 'good']], {heads: ['', ''], m: 0})],
  },
  'warm-start': {
    hook: 'Start in the valley, not on the hill.',
    draw: (p) => p.rows([['from 0', 'many slow steps', 'bad'], ['from the Normal guess', 'nearly there', 'good']], {m: 0}),
  },
  'materiality': {
    hook: 'Do not move the shop for a cent.',
    draw: ({rows}) => [t(320, 32, 'the rule: 5%', {b: 1, z: 19, w: 600}), rows([['1.5% better', 'keep the old one', 'good'], ['8% better', 'change', 'info']], {heads: ['', ''], m: 0})],
  },
  'half-review': {
    hook: 'Between "always" and "every week".',
    draw: (p) => p.rows([['L', 'too short', 'info'], ['L + R/2', 'in the middle', 'good'], ['L + R', 'too long', 'info']], {m: 0}),
  },
  'simopt-steps': {
    hook: 'Mean, simulator, start, climb, publish.',
    draw: ({steps}) => steps(['mean and sd', 'build the\nsimulator', 'start at the\nguess, go down', 'go up until\nit stops', 'publish, if\nmuch better']),
  },
};
