import {box} from '../kit.js';

export default {
  'more-firms': {
    hook: 'A small piece is easy to give up.',
    draw: ({rows, q}) => [rows([['2', '1/2', 'info'], ['10', '1/10', 'bad']], {low: 172, m: 0, heads: ['firms','my part of the profit']}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'cheating still pays a lot', 'good', {z: 20}))],
  },
  'price-wars': {
    hook: 'Bad luck looks like cheating.',
    draw: ({q, chain}) => [chain([['low demand', 'info', 0, {z: 21}], ['low price', 'warn', 1, {z: 21}], ['who\ncheated?', 'warn', 1, {z: 21}], ['price war', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'nobody did, but it must happen', 'good', {z: 21}))],
  },
  'posted-prices': {
    hook: 'Everyone sees it at once.',
    draw: (p) => p.rows([['secret prices', 'cheating is hidden', 'bad'], ['prices on the wall, daily', 'seen at once', 'good']], {m: 0}),
  },
};
