import {box} from '../kit.js';

export default {
  'cournot-vs-cartel': {
    hook: 'I see my loss, not yours.',
    draw: (p) => p.rows([['cartel', 'counts the loss of both', 'info'], ['Cournot', 'counts only its\nown: makes more', 'good']], {m: 0}),
  },
  'bertrand-price': {
    hook: 'One cent less, one cent less …',
    draw: ({q, chain}) => [chain([['10', 'info', 0, {z: 21}], ['9', 'gray', 0, {z: 21}], ['8', 'gray', 0, {z: 21}], ['down to\ncost', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'price = marginal cost', 'good', {z: 21}))],
  },
  'substitutes-complements': {
    hook: 'Quantity: you up, I down. Price: you up, I up.',
    draw: (p) => p.rows([['Cournot, quantity', 'substitutes', 'good'], ['Bertrand, price', 'complements', 'good']], {m: 0}),
  },
};
