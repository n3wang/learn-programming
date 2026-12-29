import {box} from '../kit.js';

export default {
  'partners-underinvest': {
    hook: 'Half of my work is for you.',
    draw: ({rows, q}) => [rows([['my work gives', '10 to me, 10 to you', 'info'], ['I count', 'only my 10', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'so I work too little', 'bad', {z: 20}))],
  },
  'standards-response': {
    hook: 'Three steps there, one step here.',
    draw: ({q, chain}) => [chain([['θ₂: + 3', 'info', 0, {z: 21}], ['× 1/3', 'gray', 0, {z: 21}], ['Developer\n1: + 1', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'contest-half': {
    hook: 'Two run, half of the prize is burned.',
    draw: ({rows, q}) => [rows([['firm 1', '1/4', 'info'], ['firm 2', '1/4', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'in all 1/2', 'good', {z: 20}))],
  },
};
