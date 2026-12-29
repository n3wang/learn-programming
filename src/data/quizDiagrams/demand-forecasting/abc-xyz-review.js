import {box} from '../kit.js';

export default {
  'abc-forward': {
    hook: 'Look at the road, not at the mirror.',
    draw: (p) => p.rows([['past sales', 'the mirror', 'bad'], ['next forecast × value', 'the road', 'good']], {m: 0}),
  },
  'xyz-error': {
    hook: 'How wrong was it?',
    draw: ({rows, q}) => [rows([['X', 'small error', 'info'], ['Z', 'big error', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'MAE% + |Bias%| of the past', 'good', {z: 20}))],
  },
  'az-first': {
    hook: 'Much money, hard to guess: go first.',
    draw: (p) => p.rows([['A and Z', 'high value, big error', 'good', 'b'], ['C and X', 'leave it', 'info', '']], {m: 0}),
  },
  'abc-order': {
    hook: 'Hard and big, then big, then hard.',
    draw: ({steps}) => steps(['AZ', 'AX', 'CZ', 'CX']),
  },
  'abc-limits': {
    hook: 'Two eyes only, and a line in the sand.',
    draw: (p) => p.rows([['sizes it looks at', 'only 2', 'good'], ['the limit 80% / 95%', 'you made it up', 'good']], {m: 0}),
  },
  'stars-six': {
    hook: 'Two, plus three, minus one, plus two.',
    draw: ({q, chain}) => [chain([['2', 'info', 0, {z: 21}], ['+ 3', 'gray', 0, {z: 21}], ['− 1', 'gray', 0, {z: 21}], ['+ 2', 'gray', 0, {z: 21}], ['6', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'just-in-case': {
    hook: 'A forecast is not a pillow.',
    draw: ({rows, q}) => [rows([['forecast', 'what will they want?', 'good'], ['extra stock', 'in the supply plan', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '+ 20% makes it biased', 'bad', {z: 20}))],
  },
  'review-first': {
    hook: 'New, tender, end of season, calm.',
    draw: ({steps}) => steps(['new + launch', 'tender', 'end of season', 'small, stable']),
  },
  'review-list-steps': {
    hook: 'Value, error, flags, sort, go.',
    draw: ({steps}) => steps(['value', 'Score%', 'flags', 'stars, sort', 'top down']),
  },
  'xyz-metrics': {
    hook: 'Error and side, error, only wild.',
    draw: ({steps}) => steps(['MAE% + |Bias%|', 'MAE%', 'COV']),
  },
  'abc-history': {
    hook: 'Last year\'s hit is not next year\'s.',
    draw: (p) => p.rows([['last season: empty shelf', 'sold 10', 'info'], ['next season', 'could be 100', 'good']], {m: 0}),
  },
  'c-items': {
    hook: 'Many small things.',
    draw: (p) => p.rows([['A', '5% / 80%', 'info'], ['B', '15% / 15%', 'info'], ['C', '80% / 5%', 'good']], {m: 0, heads: ['class','items / value']}),
  },
  'nuts-bolts': {
    hook: 'No bolt without a nut.',
    draw: ({q, chain}) => [chain([['bolts + 15%', 'info', 0, {z: 21}], ['nuts + 15% too?', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'cx-engine': {
    hook: 'Small and easy: let the machine do it.',
    draw: (p) => p.rows([['AZ', 'you', 'info', ''], ['CX', 'the engine', 'good', 'l']], {m: 0}),
  },
};
