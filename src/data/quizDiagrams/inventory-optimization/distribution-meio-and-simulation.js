import {t} from '../kit.js';

export default {
  'zero-coverage': {
    hook: 'No umbrella here, a bigger one there.',
    draw: (p) => p.rows([['node with x = 0', 'no safety stock', 'good'], ['nodes below', 'cover more', 'good']], {m: 0}),
  },
  'pooling-two-stores': {
    hook: 'Add the squares, then the root.',
    draw: ({rows}) => [t(320, 32, '√(10² + 15²)', {b: 1, z: 19, w: 600, m: 1}), rows([['just add', '25', 'bad'], ['the right way', '18.03', 'good']], {heads: ['', ''], m: 0})],
  },
  'imperfect-upstream': {
    hook: 'The shop before you can be empty too.',
    draw: ({q, chain}) => [chain([['upstream', 'info', 0, {z: 21}], ['sometimes\nempty', 'bad', 1, {z: 21}], ['you wait\nlonger', 'bad', 1, {z: 21}], ['a bit\nbelow α', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'meio-objective': {
    hook: 'Each stock times its own price.',
    draw: (p) => p.rows([['count the units', 'not the goal', 'bad'], ['Σ h × SS', 'the smallest', 'good']], {m: 0}),
  },
  'meio-steps': {
    hook: 'Demand, plans, cost, choose.',
    draw: ({steps}) => steps(['mean and sd at each node', 'list the plans', 'stock and cost of each', 'choose, then test']),
  },
};
