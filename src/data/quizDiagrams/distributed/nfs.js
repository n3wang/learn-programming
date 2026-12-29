import {box} from '../kit.js';

export default {
  'nfs-open-read': {
    hook: 'Ask the name once, then use the handle.',
    draw: ({steps}) => steps(['open: LOOKUP gives a handle', 'READ handle, offset 0', 'READ handle, next offset', 'close: no message']),
  },
  'close-to-open': {
    hook: 'Close sends, open asks.',
    draw: ({steps}) => steps(['C1 writes: only its RAM', 'C1 closes: flush to server', 'C2 opens: GETATTR, newer', 'C2 reads fresh data']),
  },
  'stateless': {
    hook: 'No memory, nothing to repair.',
    draw: ({q, chain}) => [chain([['server crashes', 'bad', 0, {z: 21}], ['restarts', 'gray', 0, {z: 21}], ['just goes on', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'stateless: simple, fast recovery', 'good', {z: 21}))],
  },
  'generation-number': {
    hook: 'Same room, new guest.',
    draw: (p) => p.rows([['old handle: inode 12, gen 1', 'refused', 'bad'], ['new handle: inode 12, gen 2', 'ok', 'good']], {m: 0}),
  },
  'idempotent-retry': {
    hook: 'Do it twice, same result.',
    draw: ({rows, q}) => [rows([['message lost', 'send again', 'good'], ['server crashed', 'send again', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'requests are idempotent', 'good', {z: 20}))],
  },
  'flush-on-close': {
    hook: 'Close sends it home.',
    draw: (p) => p.rows([['without', 'other clients\nsee old data', 'bad'], ['flush on close', 'next open sees\nthe new data', 'good']], {m: 0}),
  },
  'stable-before-ok': {
    hook: 'Say "done" only when it is on disk.',
    draw: (p) => p.rows([['"ok", still in RAM', 'crash: data is gone', 'bad'], ['on disk, then "ok"', 'crash: data is safe', 'good']], {m: 0}),
  },
  'attribute-cache': {
    hook: 'Do not ask every second.',
    draw: (p) => p.rows([['no cache', 'GETATTR on every open', 'bad'], ['attribute cache', 'few questions, a bit old', 'good']], {m: 0}),
  },
};
