import {box} from '../kit.js';

export default {
  'up-right-payoff': {
    hook: 'Find the row, then the column.',
    draw: ({q, chain}) => [chain([['row: Up', 'info', 0, {z: 21}], ['column:\nRight', 'info', 0, {z: 21}], ['second\nnumber', 'gray', 0, {z: 21}], ['Player 2\ngets 1', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'best-depends': {
    hook: 'My best move depends on you.',
    draw: (p) => p.rows([['if the other plays Left', 'one row is best', 'info'], ['if the other plays Right', 'another row is best', 'good']], {m: 0}),
  },
  'elimination-order': {
    hook: 'I am smart. You know it. I know you know.',
    draw: ({steps}) => steps(['P1 is rational', 'P2 is, and knows 1', 'P1 knows 2', 'P2 knows 3']),
  },
  'up-is-rational': {
    hook: 'If I think you go right, up is best.',
    draw: ({q, chain}) => [chain([['belief: Right', 'info', 0, {z: 21}], ['best answer: Up', 'good', 1, {z: 21}], ['so it is\nrational', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'random-opponent': {
    hook: 'Take the average, pick the top.',
    draw: (p) => p.rows([['Up', '4/3', 'good'], ['the other rows', 'less than 4/3', 'info']], {m: 0}),
  },
  'opera-observed': {
    hook: 'I go first, you must follow.',
    draw: ({q, chain}) => [chain([['1 goes to Opera', 'info', 0, {z: 21}], ['2 sees it,\nfollows', 'good', 1, {z: 21}], ['Opera, Opera', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'worse-to-see': {
    hook: 'Your eyes are your weakness.',
    draw: (p) => p.rows([['she cannot see', 'he is not sure', 'info'], ['she can see', 'he knows she follows,\nso he picks his', 'bad']], {m: 0}),
  },
  'first-move-plant': {
    hook: 'Burn the bridge behind you.',
    draw: ({q, chain}) => [chain([['build the\nbig plant', 'info', 0, {z: 21}], ['no way back', 'good', 1, {z: 21}], ['the rival\nmust adapt', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'exit-dominated': {
    hook: 'Why play for less than you had?',
    draw: (p) => p.rows([['Exit', '3/2, sure', 'info', ''], ['Play, then Football', '1 at the most', 'bad', 'l']], {m: 0}),
  },
  'forward-induction': {
    hook: 'You gave up 3/2. You must want more.',
    draw: ({q, chain}) => [chain([['he plays,\nnot exits', 'info', 0, {z: 21}], ['gave up 3/2', 'gray', 0, {z: 21}], ['he wants Opera', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'tariff-dilemma': {
    hook: 'Good for me, bad for us.',
    draw: ({rows, q}) => [rows([['one adds a tariff', 'gains', 'info'], ['both add a tariff', 'both are worse off', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'Prisoners\' Dilemma', 'good', {z: 20}))],
  },
  'standard-battle': {
    hook: 'Together, but in your way or mine?',
    draw: ({rows, q}) => [rows([['both use A', 'I am happier', 'good'], ['both use B', 'you are happier', 'good'], ['A and B', 'bad for both', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'Battle of the Sexes', 'good', {z: 20}))],
  },
  'airline-chicken': {
    hook: 'Two cars, one road, who turns?',
    draw: ({rows, q}) => [rows([['I turn', 'I lose face', 'warn'], ['nobody turns', 'both crash', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'Hawk–Dove, V < C', 'good', {z: 20}))],
  },
  'supplier-investment': {
    hook: 'I jump only if you jump.',
    draw: ({rows, q}) => [rows([['both invest', 'both win', 'good'], ['only one', 'loses money', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'investment game, 0 < θ < c', 'good', {z: 20}))],
  },
};
