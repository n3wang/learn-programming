import {box} from '../kit.js';

export default {
  'health-proxy': {
    hook: 'Little money spent is not little pain.',
    draw: ({q, chain}) => [chain([['past spending', 'info', 0, {z: 21}], ['less care\nin the past', 'bad', 1, {z: 21}], ['"less ill":\nwrong', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'oversample-bad': {
    hook: 'More copies of bad is more bad.',
    draw: ({rows, q}) => [rows([['short, poor answers × 1', 'bad', 'info'], ['short, poor answers × 5', 'worse', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'fix the answers', 'good', {z: 20}))],
  },
  'counterfactual': {
    hook: 'Change only the name.',
    draw: ({rows, q}) => [rows([['"Emily" asks', 'answer A', 'info'], ['"Lakisha" asks', 'the same answer?', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'no user data needed', 'good', {z: 20}))],
  },
  'intersectional': {
    hook: 'Two things together can hurt more.',
    draw: (p) => p.rows([['look at race only', 'misses some', 'warn'], ['look at gender only', 'misses some', 'warn'], ['look at both together', 'finds it', 'good']], {m: 0}),
  },
  'softmax-mean': {
    hook: 'One divided by n, always.',
    draw: ({rows, q}) => [rows([['group A: mean', '1 / n', 'info'], ['group B: mean', '1 / n', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'difference: always 0', 'bad', {z: 20}))],
  },
  'fairness-choice': {
    hook: 'You cannot have both.',
    draw: ({rows, q}) => [rows([['calibrated?', 'yes', 'good'], ['same error rates too?', 'no', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'choose what matters most', 'good', {z: 20}))],
  },
  'constitutional-ai': {
    hook: 'Rules, look again, learn from it.',
    draw: ({q, chain}) => [chain([['rules', 'info', 0, {z: 21}], ['criticize\nand rewrite', 'good', 1, {z: 21}], ['RL with\nAI votes', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'ignorecase-names': {
    hook: 'Small letters look like names now.',
    draw: (p) => p.rows([['John Smith', 'name: removed', 'good'], ['the patient, chest pain', 'removed too', 'bad']], {m: 0}),
  },
  'luhn-check': {
    hook: 'Real cards do the math right.',
    draw: (p) => p.rows([['card number', 'checksum fits', 'good'], ['order number', 'mostly does not fit', 'bad']], {m: 0}),
  },
  'right-to-erasure': {
    hook: 'You can clean a shelf, not a brain.',
    draw: (p) => p.rows([['in the model weights', 'cannot take it out', 'bad'], ['in a database', 'delete the row', 'good']], {m: 0}),
  },
  'no-secrets-in-prompt': {
    hook: 'What is not there cannot be stolen.',
    draw: (p) => p.rows([['secret in the prompt', 'can be tricked out', 'bad'], ['secret in the backend', 'out of reach', 'good']], {m: 0}),
  },
  'block-draft': {
    hook: 'Stop it at the door.',
    draw: ({q, chain}) => [chain([['"stop taking\nyour\nmedication"', 'bad', 0, {z: 21}], ['block', 'good', 1, {z: 21}], ['safe\nanswer', 'good', 1, {z: 21}], ['log', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'redact-everywhere': {
    hook: 'The log can talk too.',
    draw: (p) => p.rows([['to the model', 'cleaned text', 'info'], ['logs, monitors', 'cleaned text too', 'good']], {m: 0}),
  },
  'fail-safe': {
    hook: 'Not sure? Then it is not safe.',
    draw: ({q, chain}) => [chain([['the check\ncrashes', 'info', 0, {z: 21}], ['safe: False', 'good', 1, {z: 21}], ['log, safe\nmessage', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'adoption-order': {
    hook: 'Measure, ground, act, watch.',
    draw: ({steps}) => steps(['measure', 'ground in facts', 'agents, with limits', 'watch, then grow']),
  },
};
