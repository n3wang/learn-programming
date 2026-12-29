import {t, box} from '../kit.js';

export default {
  'content-seen': {
    hook: 'Another cover, the same book.',
    draw: ({q, chain}) => [chain([['2 URLs', 'info', 0, {z: 21}], ['the same\nHTML', 'gray', 0, {z: 21}], ['Content\nSeen?', 'good', 1, {z: 21}], ['keep one', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'url-seen': {
    hook: 'On the list is also "seen".',
    draw: ({q, chain}) => [chain([['linked from\n1,000 pages', 'info', 0, {z: 21}], ['already in\nthe list', 'good', 1, {z: 21}], ['put in once', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'hash-pages': {
    hook: 'Compare the fingerprint, not the person.',
    draw: (p) => p.rows([['letter by letter', 'billions of\npages: too slow', 'bad'], ['by hash', 'one look', 'good']], {m: 0}),
  },
  'bfs-impolite': {
    hook: 'A thousand knocks on one door.',
    draw: ({q, chain}) => [chain([['one site', 'info', 0, {z: 21}], ['links to\nitself', 'gray', 0, {z: 21}], ['queue is\nfull of it', 'bad', 1, {z: 21}], ['all workers\nhit it', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'front-back-queues': {
    hook: 'Front: who first. Back: not too fast.',
    draw: (p) => p.rows([['front queues', 'priority', 'good'], ['back queues', 'politeness', 'good']], {m: 0}),
  },
  'biased-random': {
    hook: 'Mostly the best, sometimes the rest.',
    draw: (p) => p.rows([['always the best', 'the others wait forever', 'bad'], ['random, best more often', 'all get a turn', 'good']], {m: 0}),
  },
  'dns-cache': {
    hook: 'Keep your own phone book.',
    draw: (p) => p.rows([['DNS each time', '10–200 ms, thread waits', 'bad'], ['own DNS cache', 'at once', 'good']], {m: 0}),
  },
  'spider-trap': {
    hook: 'The road that never ends.',
    draw: ({q}) => [t(320, 38, '/foo/bar/foo/bar/foo/bar/…', {b: 1, z: 21, w: 600, m: 1}), q(40, 92, 560, 100, box(40, 92, 560, 100, 'stop at a maximum length', 'good', {z: 23}))],
  },
  'crawl-checkpoint': {
    hook: 'Save the game.',
    draw: (p) => p.rows([['nothing saved', 'begin again', 'bad'], ['state on disk', 'go on from there', 'good']], {m: 0}),
  },
};
