import {t, box} from '../kit.js';

export default {
  'p99-not-average': {
    hook: 'One page, many requests, one slow one.',
    draw: (p) => p.rows([['average', '50 ms: looks fine', 'warn'], ['p99', '2 s: many users meet it', 'good']], {m: 0}),
  },
  'idempotent-retry': {
    hook: 'Press the lift button twice: same lift.',
    draw: (p) => p.rows([['set x = 5, twice', '5: try again freely', 'good'], ['add 5, twice', '10', 'bad']], {m: 0}),
  },
  'delivery-semantics': {
    hook: 'Maybe twice, or maybe never.',
    draw: (p) => p.rows([['at least once', 'may come twice', 'good'], ['at most once', 'may get lost', 'good'], ['exactly once', 'very hard', 'bad']], {m: 0}),
  },
  'cap-tradeoff': {
    hook: 'Pick two.',
    draw: ({q, cells}) => [cells(['C', 'A', 'P'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'when the network is cut: C or A', 'good', {z: 21}))],
  },
  'live-not-ready': {
    hook: 'Awake, but not dressed.',
    draw: ({rows}) => [t(320, 32, 'still loading big files', {b: 1, z: 19, w: 600}), rows([['liveness', 'ok: do not restart', 'good'], ['readiness', 'no: send no traffic yet', 'good']], {heads: ['', ''], m: 0})],
  },
};
