import {box} from '../kit.js';

export default {
  'redirect-302': {
    hook: 'To count, they must come back to us.',
    draw: (p) => p.rows([['301', 'browser remembers:\nwe see no click', 'bad'], ['302', 'every click comes to us', 'good']], {m: 0}),
  },
  'post-vs-get': {
    hook: 'Make, or look.',
    draw: (p) => p.rows([['shorten', 'POST: makes\nsomething new', 'good'], ['redirect', 'GET: only reads', 'good']], {m: 0}),
  },
  'code-length': {
    hook: 'Six letters are enough.',
    draw: (p) => p.rows([['62^5', '0.9 billion', 'bad'], ['62^6', '56.8 billion', 'good']], {m: 0}),
  },
  'sequential-codes': {
    hook: 'House 1, house 2, house 3.',
    draw: ({q, chain}) => [chain([['/1', 'info', 0, {z: 21}], ['/2', 'info', 0, {z: 21}], ['/3', 'info', 0, {z: 21}], ['/4 is easy\nto guess', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'IDs in order, base 62', 'bad', {z: 21}))],
  },
  'bloom-before-db': {
    hook: 'Ask the porter before the archive.',
    draw: ({q, chain}) => [chain([['is the\ncode free?', 'info', 0, {z: 21}], ['Bloom filter:\nsurely free', 'good', 1, {z: 21}], ['no DB search', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'shorten-flow': {
    hook: 'Get, look, number, short, save.',
    draw: ({steps}) => steps(['get the long URL', 'is it known?', 'new ID', 'ID to base 62', 'save, return it']),
  },
  'redirect-cache': {
    hook: 'Never changes, always asked.',
    draw: ({rows, q}) => [rows([['changes', 'never', 'info'], ['reads to writes', '10 : 1', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the cache is never old', 'good', {z: 20}))],
  },
};
