import {box} from '../kit.js';

export default {
  'naive-weak': {
    hook: 'To beat a snail is no win.',
    draw: ({q, chain}) => [chain([['naive =\nlast value', 'info', 0, {z: 21}], ['very bad', 'bad', 1, {z: 21}], ['easy to beat', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'ma3-105': {
    hook: 'Add three, by three.',
    draw: ({q, chain}) => [chain([['90 + 120 + 105', 'info', 0, {z: 21}], ['/ 3', 'gray', 0, {z: 21}], ['105', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'fair-test-data': {
    hook: 'Do not test on the homework.',
    draw: (p) => p.rows([['2025: you chose on it', 'looks too good', 'bad'], ['2026: new', 'fair', 'good']], {m: 0}),
  },
  'weekday-benchmarks': {
    hook: 'Three Mondays, one Monday, 3 days, 1 day.',
    draw: ({steps}) => steps(['last 3 Mondays', 'last Monday', 'last 3 days', 'yesterday']),
  },
  'cov-formula': {
    hook: 'Wild by middle.',
    draw: ({q, chain}) => [chain([['standard\ndeviation', 'info', 0, {z: 21}], ['/', 'gray', 0, {z: 21}], ['mean', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'cov-leakage': {
    hook: 'It has seen the answer.',
    draw: ({q, chain}) => [chain([['mean of all\n12 months', 'info', 0, {z: 21}], ['used for\nmonth 3', 'bad', 1, {z: 21}], ['not known then!', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'ice-cream-cov': {
    hook: 'Up in summer, but you know it.',
    draw: ({rows, q}) => [rows([['COV 80%', 'looks wild', 'info'], ['each summer up', 'easy to guess', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'ask a seasonal benchmark', 'good', {z: 20}))],
  },
  'indicator-rank': {
    hook: 'New data, old data, only wild.',
    draw: ({steps}) => steps(['benchmark,\nnew data', 'model, old data', 'COV']),
  },
  'good-steps': {
    hook: 'Benchmarks, best, yours, compare, again.',
    draw: ({steps}) => steps(['simple benchmarks', 'pick the best', 'your MAE, bias', 'compare', 'each cycle']),
  },
  'benchmark-rank': {
    hook: 'Longer mean, less error.',
    draw: ({steps}) => steps(['MA6: 9.3%', 'MA3: 9.7%', 'naive: 16.0%']),
  },
  'is-36-good': {
    hook: 'Good, next to what?',
    draw: (p) => p.rows([['your MAE', '36%', 'info', ''], ['simple benchmark, same data', '45%? then good', 'good', 'l']], {m: 0}),
  },
  'fair-benchmark': {
    hook: 'Mean of a few months.',
    draw: (p) => p.rows([['naive', 'too weak', 'bad'], ['moving average, 3–6', 'fair', 'good', 'b']], {m: 0}),
  },
  'lose-to-ma4': {
    hook: 'The simple one won? Take it.',
    draw: (p) => p.rows([['your model', '32%', 'bad'], ['MA4', '30%: use it', 'good']], {m: 0}),
  },
  'trend-cov': {
    hook: 'Up like stairs: easy.',
    draw: ({q, cells}) => [cells(['20', '40', '60', '80', '100'], {y: 55, h: 64, hide: [4], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'COV is high, but it is easy', 'bad', {z: 21}))],
  },
  'same-lag': {
    hook: 'Both must start on the same line.',
    draw: ({rows, q}) => [rows([['your forecast', 'made at M−3', 'info'], ['the benchmark', 'with data of M−1', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'not fair', 'bad', {z: 20}))],
  },
};
