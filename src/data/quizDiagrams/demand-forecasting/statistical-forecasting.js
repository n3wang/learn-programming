import {box} from '../kit.js';

export default {
  'univariate': {
    hook: 'Uni: only one thing.',
    draw: (p) => p.rows([['univariate', 'only past demand', 'good'], ['predictive', '+ price, weather …', 'info']], {m: 0}),
  },
  'level-trend-season': {
    hook: 'Base, steps, wave.',
    draw: ({q, chain}) => [chain([['500', 'info', 0, {z: 21}], ['+ 3 × 10', 'gray', 0, {z: 21}], ['+ 50', 'gray', 0, {z: 21}], ['580', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'smoothing-ninety': {
    hook: 'Half old, half new.',
    draw: ({q, chain}) => [chain([['0.5 × 100', 'info', 0, {z: 21}], ['+ 0.5 × 80', 'gray', 0, {z: 21}], ['90', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'overfit-rank': {
    hook: 'More knobs, more risk.',
    draw: ({steps}) => steps(['Holt-Winters', 'Holt', 'simple smoothing', 'moving average']),
  },
  'weather-short': {
    hook: 'Who knows the rain in a month?',
    draw: (p) => p.rows([['3 days', 'good', 'good'], ['> 2 weeks', 'nobody knows', 'bad']], {m: 0}),
  },
  'self-cannibal': {
    hook: 'You eat your own next week.',
    draw: ({q, chain}) => [chain([['dip', 'bad', 1, {z: 21}], ['big sale', 'info', 0, {z: 21}], ['dip', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'self-cannibalisation', 'good', {z: 21}))],
  },
  'leading-indicator': {
    hook: 'Points times four.',
    draw: ({q, chain}) => [chain([['2,500', 'info', 0, {z: 21}], ['× 4', 'gray', 0, {z: 21}], ['10,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'known-ahead': {
    hook: 'Holiday, event, promotion, weather.',
    draw: ({steps}) => steps(['holidays', 'events', 'promotions', 'weather']),
  },
  'model-loop': {
    hook: 'Look, choose, fit, check.',
    draw: ({steps}) => steps(['look', 'choose', 'fit', 'check errors']),
  },
  'before-model-steps': {
    hook: 'Level, data, measure, benchmark, build.',
    draw: ({steps}) => steps(['level, horizon', 'demand data', 'metrics', 'benchmarks', 'build, test']),
  },
  'seasonal-zero': {
    hook: 'Ups and downs cancel.',
    draw: ({q, cells}) => [cells(['+50', '+10', '−20', '−40'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'sum = 0', 'good', {z: 21}))],
  },
  'additive-trend': {
    hook: 'Steps, not a rocket.',
    draw: (p) => p.rows([['+ 10 each month', '100 → 340 in 2 years', 'good'], ['× 1.1 each month', '100 → 985', 'bad']], {m: 0}),
  },
  'flag-promotions': {
    hook: 'Do not erase it: put a flag.',
    draw: (p) => p.rows([['erase by hand', 'each month again', 'bad'], ['flag it, or model it', 'good', 'good']], {m: 0}),
  },
  'overfitting': {
    hook: 'It sees faces in the clouds.',
    draw: ({q, chain}) => [chain([['only noise', 'info', 0, {z: 21}], ['"a pattern!"', 'bad', 1, {z: 21}], ['overfitting', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'scenario-models': {
    hook: 'Ask "what if?"',
    draw: (p) => p.rows([['time series', 'only the past', 'info'], ['predictive', 'what if price − 10%?', 'good']], {m: 0}),
  },
};
