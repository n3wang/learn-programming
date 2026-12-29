import {t} from '../kit.js';

export default {
  'create-index-cdc': {
    hook: 'Scan, catch up, follow.',
    draw: ({q, chain}) => [t(320, 38, 'CREATE INDEX = a new follower', {b: 1, z: 21, w: 600}), chain([['scan a snapshot', 'good', 1, {z: 21}], ['catch up\non writes', 'good', 1, {z: 21}], ['follow every\nchange', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'federated-vs-unbundled': {
    hook: 'One to read, one to write.',
    draw: (p) => p.rows([['federated', 'one place to\nread from many', 'good'], ['unbundled', 'writes reach\nall, in order', 'good']], {m: 0}),
  },
  'when-unbundle': {
    hook: 'One tool can do it? Use one.',
    draw: (p) => p.rows([['one product does all', 'use it', 'good'], ['no product does all', 'combine several', 'good']], {m: 0}),
  },
};
