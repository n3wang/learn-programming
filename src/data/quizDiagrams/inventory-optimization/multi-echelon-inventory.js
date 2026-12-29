import {t, box} from '../kit.js';

export default {
  'network-distribution': {
    hook: 'One goes to many.',
    draw: (p) => p.rows([['serial', '1 → 1 → 1', 'info', ''], ['assembly', 'many → 1', 'info', ''], ['distribution', '1 → many', 'good', 'l']], {m: 0}),
  },
  'guaranteed-service': {
    hook: 'Safe up to the line.',
    draw: (p) => p.rows([['demand below the limit', 'the stock covers it', 'good'], ['demand above', 'you need another plan', 'bad']], {m: 0}),
  },
  'node-safety-stock': {
    hook: 'z, times sigma, times root of x.',
    draw: ({q}) => [t(320, 38, 'z = 1.645, σ = 25, x = 4', {b: 1, z: 21, w: 600}), q(40, 60, 560, 75, box(40, 60, 560, 75, '1.645 × 25 × 2', 'good', {m: 1, z: 23})), q(40, 149, 560, 75, box(40, 149, 560, 75, '82.3', 'good', {z: 23}))],
  },
  'units-vs-cost': {
    hook: 'Few pieces, or cheap pieces.',
    draw: (p) => p.rows([['fewest units', 'case 4', 'good'], ['lowest cost', 'case 3', 'good']], {m: 0}),
  },
  'echelon-middle': {
    hook: 'Me and all below me.',
    draw: ({q, cells}) => [cells(['482', '371', '371'], {y: 55, h: 64, hit: [1, 2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '371 + 371 = 742', 'good', {z: 21}))],
  },
  'multi-echelon-steps': {
    hook: 'Check, stock, cost, compare, targets.',
    draw: ({steps}) => steps(['check the\nrisk period', 'stock at\neach node', 'times cost, add', 'compare', 'local targets', 'echelon targets']),
  },
};
