import {box} from '../kit.js';

export default {
  'singleton-ok': {
    hook: 'One worker, a short break is fine.',
    draw: (p) => p.rows([['background work', 'a short stop\nis ok: simple', 'good'], ['live requests', 'a stop hurts', 'bad']], {m: 0}),
  },
  'singleton-upgrade': {
    hook: 'Close the old, then open the new.',
    draw: ({q, chain}) => [chain([['old stops', 'info', 0, {z: 21}], ['download, start', 'bad', 1, {z: 21}], ['new runs', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'nobody answers in between', 'bad', {z: 21}))],
  },
  'lock-ttl': {
    hook: 'The key melts by itself.',
    draw: ({q, chain}) => [chain([['owner has\nthe lock', 'info', 0, {z: 21}], ['it crashes', 'bad', 0, {z: 21}], ['TTL ends', 'good', 1, {z: 21}], ['lock is\nfree', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'unlock-version': {
    hook: 'Do not open your neighbor\'s door.',
    draw: ({q, chain}) => [chain([['my lock is over', 'info', 0, {z: 21}], ['B has it now', 'gray', 0, {z: 21}], ['I unlock: B\'s\nlock is gone', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'check the version first', 'good', {z: 21}))],
  },
  'verify-owner': {
    hook: 'Orders from the old boss do not count.',
    draw: (p) => p.rows([['message, version 1', 'old: refuse', 'bad'], ['message, version 2', 'ok', 'good']], {m: 0}),
  },
  'once-tradeoff': {
    hook: 'Nobody works, or two work.',
    draw: (p) => p.rows([['at most once', 'a gap, never double', 'good'], ['at least once', 'no gap, maybe double', 'good']], {m: 0}),
  },
};
