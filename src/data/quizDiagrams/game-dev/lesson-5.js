import {box} from '../kit.js';

export default {
  'orange-cells': {
    hook: 'Orange: hands on. Others: hands off.',
    draw: (p) => p.rows([['orange cell', 'change it', 'good', 'l'], ['other cells', 'a formula: leave it', 'bad', '']], {m: 0}),
  },
  'deterministic': {
    hook: 'You know the end, so why play?',
    draw: (p) => p.rows([['you worked it out', 'always the same end', 'bad'], ['with some luck', 'you want to see it', 'good']], {m: 0}),
  },
  'combat-results': {
    hook: 'Who wins too often?',
    draw: ({rows, q}) => [rows([['card A', 'wins 52%', 'info'], ['card B', 'wins 91%: too strong', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'look at Combat Results', 'good', {z: 20}))],
  },
  'big-swings': {
    hook: 'Too hot, too cold, then right.',
    draw: ({q, chain}) => [chain([['attack 3', 'info', 0, {z: 21}], ['try 9', 'good', 1, {z: 21}], ['playtest', 'good', 1, {z: 21}], ['middle: 6', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};
