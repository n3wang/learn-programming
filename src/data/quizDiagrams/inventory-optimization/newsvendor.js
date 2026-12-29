import {t, box} from '../kit.js';

export default {
  'not-newsvendor': {
    hook: 'One try. No second truck.',
    draw: (p) => p.rows([['newspaper, one day', 'one order: yes', 'info'], ['new truck when the\nshelf is empty', 'not a newsvendor', 'good']], {m: 0}),
  },
  'muffin-costs': {
    hook: 'Too many costs 1, too few costs 4.',
    draw: ({rows}) => [t(320, 32, 'price 6, cost 2, salvage 1', {b: 1, z: 19, w: 600}), rows([['too many: 2 − 1', '1', 'good'], ['too few: 6 − 2', '4', 'good']], {heads: ['', ''], m: 0})],
  },
  'critical-ratio': {
    hook: 'Under, by under plus over.',
    draw: ({q, chain}) => [chain([['c_u = 4,\nc_o = 1', 'info', 0, {z: 21}], ['4 / (4 + 1)', 'good', 1, {z: 21}], ['0.8', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'c_u / (c_u + c_o)', 'good', {m: 1, z: 21}))],
  },
  'discrete-quantile': {
    hook: 'The first one that reaches the line.',
    draw: ({rows}) => [t(320, 32, 'goal: 0.50', {b: 1, z: 19, w: 600}), rows([['12: 0.40', 'not yet', 'bad'], ['14: 0.60', 'first above: 14', 'good']], {heads: ['', ''], m: 0})],
  },
  'no-double-count': {
    hook: 'Do not cry twice for one lost muffin.',
    draw: (p) => p.rows([['profit formula', 'lost sale is\nalready in it', 'info'], ['lost margin in c_u too', 'counted twice', 'bad']], {m: 0}),
  },
  'newsvendor-steps': {
    hook: 'Once?, costs, ratio, CDF, first Q.',
    draw: ({steps}) => steps(['only one period?', 'c_o and c_u', 'the ratio', 'the CDF', 'first Q that\nreaches it']),
  },
};
