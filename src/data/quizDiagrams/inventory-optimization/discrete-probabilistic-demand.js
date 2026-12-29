import {t, box} from '../kit.js';

export default {
  'histogram-gaps': {
    hook: 'Only the middle gets a chance.',
    draw: (p) => p.rows([['10: bin center', '30%', 'info'], ['11, 12, 13', '0%', 'bad']], {m: 0, heads: ['demand','chance']}),
  },
  'kde-smooth': {
    hook: 'A hill, not steps.',
    draw: (p) => p.rows([['histogram', 'steps: you\nchoose the edges', 'bad'], ['KDE', 'smooth: you choose\nonly the width', 'good']], {m: 0}),
  },
  'scott-bandwidth': {
    hook: 'More data, thinner hills.',
    draw: ({rows, q}) => [t(320, 32, 'h = σ · n^?', {b: 1, z: 19, w: 600, m: 1}), rows([['n = 32', 'σ / 2', 'good']], {heads: ['', ''], low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'n^(−1/5)', 'good', {m: 1, z: 20}))],
  },
  'kde-truncate': {
    hook: 'Cut the grid, keep the hills.',
    draw: ({q, chain}) => [chain([['min − 3h', 'good', 1, {z: 21}], ['the data', 'gray', 0, {z: 21}], ['max + 3h', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'nearly all of it is inside', 'good', {z: 21}))],
  },
  'fold-negative': {
    hook: 'Nobody buys minus two.',
    draw: ({q, cells}) => [cells(['−2', '−1', '0', '1', '2'], {y: 55, h: 64, hit: [2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'add the minus part to 0', 'good', {z: 21}))],
  },
  'kde-to-pmf': {
    hook: 'Width, fit, grid, sum to 1, fold.',
    draw: ({steps}) => steps(['choose the width', 'fit the KDE', 'set the grid', 'make the sum 1', 'fold minus onto 0']),
  },
};
