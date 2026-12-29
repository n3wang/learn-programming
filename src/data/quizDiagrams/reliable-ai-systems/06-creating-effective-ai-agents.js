import {box} from '../kit.js';

export default {
  'aisle-seat': {
    hook: 'Remember it, and let them delete it.',
    draw: (p) => p.rows([['"always aisle"', 'goes in the database', 'good'], ['your duty', 'keep it safe,\nuser can delete', 'good']], {m: 0}),
  },
  'loop-detection': {
    hook: 'Same call again? Stop.',
    draw: ({q, chain}) => [chain([['Paris', 'info', 0, {z: 21}], ['Paris', 'info', 0, {z: 21}], ['Paris', 'info', 0, {z: 21}], ['stop', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'and a limit of steps', 'good', {z: 21}))],
  },
  'price-tolerance': {
    hook: 'Forty cents is not a fight.',
    draw: (p) => p.rows([['800.00 = 800.40 ?', 'not equal: alarm', 'bad'], ['less than 1% apart?', 'fine', 'good']], {m: 0}),
  },
  'agent-acts': {
    hook: 'Read, or do.',
    draw: (p) => p.rows([['RAG', 'only reads', 'info'], ['agent', 'books, sends, changes', 'good']], {m: 0}),
  },
  'keyword-guard': {
    hook: 'One word is not the meaning.',
    draw: (p) => p.rows([['travel medical insurance', 'blocked, but fine', 'bad'], ['"doctor stuff"', 'passes, but should not', 'bad']], {m: 0}),
  },
  'kelvin': {
    hook: 'Paris is not an oven.',
    draw: ({rows, q}) => [rows([['the API gave', '293 K', 'info'], ['the code wrote', '293 °C', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'really 20 °C', 'good', {z: 20}))],
  },
  'show-tools': {
    hook: 'Show how you know it.',
    draw: ({q, chain}) => [chain([['answer', 'info', 0, {z: 21}], ['I used: weather,\nflights', 'good', 1, {z: 21}], ['the user\ncan check', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};
