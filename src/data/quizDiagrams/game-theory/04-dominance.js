import {t, box} from '../kit.js';

export default {
  'middle-never-best': {
    hook: 'Good for nothing.',
    draw: ({rows, q}) => [rows([['belief Left', 'Top is best', 'info'], ['belief Right', 'Bottom is best', 'info'], ['half, half', 'a mix is best', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'Middle: never', 'bad', {z: 20}))],
  },
  'mixed-dominator': {
    hook: 'Not one of them, but a mix, beats it.',
    draw: (p) => p.rows([['Top alone', 'not better everywhere', 'bad'], ['Bottom alone', 'not better everywhere', 'bad'], ['half Top, half Bottom', 'better everywhere', 'good']], {m: 0}),
  },
  'dominated-no-belief': {
    hook: 'Worse in every weather.',
    draw: ({rows, q}) => [rows([['if it rains', 'worse', 'bad'], ['if it is sunny', 'worse', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'no belief helps', 'good', {z: 20}))],
  },
  'weakly-dominated-tie': {
    hook: 'Same on Right, so B is ok there.',
    draw: ({rows, q}) => [rows([['against L', 'T is better', 'info'], ['against R', 'a tie', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'B is best if you are sure of R', 'good', {z: 20}))],
  },
  'full-support': {
    hook: 'A bit of L is enough to choose T.',
    draw: ({rows, q}) => [rows([['L: chance > 0', 'T is better', 'good'], ['R: chance > 0', 'a tie', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'in all: T wins', 'good', {z: 20}))],
  },
  'two-column-mix': {
    hook: 'Mix me with a better one: only R helps.',
    draw: ({q}) => [t(320, 38, 'pL + (1 − p)R > L', {b: 1, z: 21, w: 600, m: 1}), q(40, 92, 560, 100, box(40, 92, 560, 100, 'only if R > L everywhere', 'good', {z: 23}))],
  },
};
