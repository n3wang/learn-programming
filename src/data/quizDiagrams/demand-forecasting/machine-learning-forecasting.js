import {box} from '../kit.js';

export default {
  'ml-vs-stat': {
    hook: 'You give the rule, or it finds it.',
    draw: (p) => p.rows([['statistical', 'you give the formula', 'info'], ['ML', 'it learns from data', 'good']], {m: 0}),
  },
  'global-model': {
    hook: 'Learn from the brothers.',
    draw: ({q, chain}) => [chain([['5,000 items\nhad promotions', 'info', 0, {z: 21}], ['learned\nthe effect', 'good', 1, {z: 21}], ['new item: same', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'feature-importance': {
    hook: 'Important, but how?',
    draw: (p) => p.rows([['does the model use it?', 'yes, a lot', 'good'], ['does demand go up or down?', 'it does not say', 'warn']], {m: 0}),
  },
  'feature-steps': {
    hook: 'Ask, list, check, start, refine.',
    draw: ({steps}) => steps(['ask the team', 'list', 'is there data?', 'start', 'refine']),
  },
  'boosting-vs-forest': {
    hook: 'One after another, or all at once.',
    draw: (p) => p.rows([['random forest', 'side by side', 'info'], ['boosting', 'one fixes the last one', 'good']], {m: 0}),
  },
  'reduction-25': {
    hook: 'The gain by the old one.',
    draw: ({q, chain}) => [chain([['0.80 − 0.60', 'info', 0, {z: 21}], ['/ 0.80', 'gray', 0, {z: 21}], ['25%', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'vendor-sixty': {
    hook: 'Too good? Ask.',
    draw: ({rows, q}) => [rows([['usual', '0–30%', 'info'], ['the vendor says', '60%', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'doubt it: check the test', 'warn', {z: 20}))],
  },
  'network-layers': {
    hook: 'In, hidden, out.',
    draw: ({steps}) => steps(['input', 'hidden', 'output']),
  },
  'ml-project-steps': {
    hook: 'Goal, data, measure, tune, test, run.',
    draw: ({steps}) => steps(['goal', 'data', 'metrics', 'tune', 'new test data', 'deploy, FVA']),
  },
  'competition-rank': {
    hook: '40, 22, 10.',
    draw: ({steps}) => steps(['Favorita 40%', 'M5 22%', 'Intermarché 10%']),
  },
  'ml-example': {
    hook: 'Many small trees.',
    draw: (p) => p.rows([['Holt-Winters', 'statistics', 'info'], ['moving average', 'statistics', 'info'], ['boosted trees', 'ML', 'good', 'b']], {m: 0}),
  },
  'small-data': {
    hook: 'Three pages do not make a teacher.',
    draw: ({q, chain}) => [chain([['few examples', 'info', 0, {z: 21}], ['no clear\npattern', 'bad', 1, {z: 21}], ['bad model', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'uplift-scenario': {
    hook: 'Ask it twice.',
    draw: ({rows, q}) => [rows([['with promotion', '150', 'good'], ['without', '100', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'uplift = 50', 'good', {z: 20}))],
  },
  'planner-fva': {
    hook: 'A better start, less to fix.',
    draw: ({rows, q}) => [rows([['before: from 45', '+4', 'info'], ['now: 41 → 39', '+2', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'less work too', 'good', {z: 20}))],
  },
  'removed-worst': {
    hook: 'You hid the bad ones.',
    draw: ({q, chain}) => [chain([['take out the\nworst 5%', 'info', 0, {z: 21}], ['nice number', 'bad', 1, {z: 21}], ['not true', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
};
