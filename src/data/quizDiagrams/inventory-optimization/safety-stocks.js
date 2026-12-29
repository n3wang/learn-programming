import {t, box} from '../kit.js';

export default {
  'fill-rate': {
    hook: 'How many pieces at once?',
    draw: (p) => p.rows([['cycle service', 'cycles with no gap', 'info', ''], ['fill rate', 'pieces given at once', 'good', 'l']], {m: 0}),
  },
  'fill-vs-period': {
    hook: 'Count pieces, or count days.',
    draw: (p) => p.rows([['pieces: 7 / 11', '63.6%', 'good'], ['days: 1 / 2', '50%', 'good']], {m: 0}),
  },
  'safety-41': {
    hook: '1.645 times the spread.',
    draw: ({q, chain}) => [chain([['σ = 25', 'info', 0, {z: 21}], ['× 1.645', 'gray', 0, {z: 21}], ['41.1', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'four-weeks-sd': {
    hook: 'Four weeks, only two times.',
    draw: (p) => p.rows([['25 × 4', '100', 'bad'], ['25 × √4', '50', 'good']], {m: 0}),
  },
  'density-height': {
    hook: 'A height is not a chance.',
    draw: (p) => p.rows([['f(x) at one point', 'a height', 'good'], ['area from a to b', 'a chance', 'good']], {m: 0}),
  },
  'correlated-sum': {
    hook: 'Friends move together a bit.',
    draw: ({q}) => [t(320, 38, '25 and 75, ρ = 0.5', {b: 1, z: 21, w: 600}), q(40, 60, 560, 75, box(40, 60, 560, 75, '√(25² + 75² + 2·0.5·25·75)', 'good', {m: 1, z: 23})), q(40, 149, 560, 75, box(40, 149, 560, 75, '90.1', 'good', {z: 23}))],
  },
  'root-tau-condition': {
    hook: 'The weeks must not know each other.',
    draw: (p) => p.rows([['independent, same σ', 'σ√τ', 'good'], ['weeks follow each other', 'not σ√τ', 'bad']], {m: 0}),
  },
  'safety-steps': {
    hook: 'Goal, day, window, z, add.',
    draw: ({steps}) => steps(['which goal\nα, which τ', 'mean, sd for\none period', 'mean × τ, sd × √τ', 'z × sd = SS', 'mean + SS']),
  },
};
