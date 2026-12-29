import {t, box} from '../kit.js';

export default {
  'complete-relation': {
    hook: 'Can you compare any two?',
    draw: ({rows, q}) => [t(320, 32, 'x ≥ y − 1', {b: 1, z: 19, w: 600, m: 1}), rows([['x = 5, y = 2', '5 ≥ 1: yes', 'good'], ['x = 2, y = 5', 'then 5 ≥ 1 the other way', 'good']], {heads: ['', ''], low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'complete', 'good', {z: 20}))],
  },
  'not-transitive': {
    hook: 'Small steps, but one big jump.',
    draw: ({rows}) => [t(320, 32, 'x ≥ y − 1', {b: 1, z: 19, w: 600, m: 1}), rows([['0 and 0.8', 'ok', 'info'], ['0.8 and 1.6', 'ok', 'info'], ['0 and 1.6', 'not ok', 'bad']], {heads: ['', ''], m: 0})],
  },
  'cycle-no-utility': {
    hook: 'Paper, scissors, stone has no top.',
    draw: ({q, chain}) => [chain([['A > B', 'info', 0, {z: 21}], ['B > C', 'info', 0, {z: 21}], ['C > A', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'no number fits', 'bad', {z: 21}))],
  },
  'same-preferences': {
    hook: 'Stretch it, move it: the same.',
    draw: ({rows}) => [t(320, 32, 'u = (x + 2)²', {b: 1, z: 19, w: 600, m: 1}), rows([['3u + 1', 'the same person', 'good'], ['√u', 'another person', 'bad']], {heads: ['', ''], m: 0})],
  },
  'negative-alpha': {
    hook: 'Upside down.',
    draw: (p) => p.rows([['A over B', 'before', 'info'], ['α < 0', 'B over A', 'bad']], {m: 0}),
  },
  'zero-alpha': {
    hook: 'Flat: all is the same.',
    draw: ({rows, q}) => [t(320, 32, '0 · u + β', {b: 1, z: 19, w: 600, m: 1}), rows([['lottery A', 'β', 'good'], ['lottery B', 'β', 'good']], {heads: ['', ''], low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'does not care', 'good', {z: 20}))],
  },
  'allais': {
    hook: 'The same extra should change nothing.',
    draw: ({rows, q}) => [rows([['choice 1', 'the sure prize', 'info'], ['choice 2, same\nthing mixed in', 'the risky one', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'breaks: independence', 'good', {z: 20}))],
  },
  'pooling-mean': {
    hook: 'The middle stays, the wild goes.',
    draw: (p) => p.rows([['mean', 'the same', 'good'], ['ups and downs', 'smaller', 'good']], {m: 0}),
  },
  'perfect-correlation': {
    hook: 'All fall together: no help.',
    draw: (p) => p.rows([['independent', 'one falls, one rises', 'good'], ['the same shock', 'all fall: gain 0', 'bad']], {m: 0}),
  },
  'large-pool-neutral': {
    hook: 'One drop in a big sea.',
    draw: (p) => p.rows([['1', 'r', 'info'], ['10', 'r / 10', 'good'], ['1000', 'about 0', 'good']], {m: 0, heads: ['size of pool','cost of risk']}),
  },
};
