import {box} from '../kit.js';

export default {
  'who-writes': {
    hook: 'One pen, many readers.',
    draw: (p) => p.rows([['leader', 'reads and writes', 'good'], ['followers', 'only reads', 'good']], {m: 0}),
  },
  'sync-vs-async': {
    hook: 'Safe and slow, or fast and risky.',
    draw: (p) => p.rows([['synchronous', 'copy is sure, but a\nslow follower stops all', 'good'], ['asynchronous', 'fast, but the last\nwrites may be lost', 'warn']], {m: 0}),
  },
  'one-sync-follower': {
    hook: 'One slow friend stops the whole group.',
    draw: ({q, chain}) => [chain([['write', 'info', 0, {z: 21}], ['wait for\nall 5', 'gray', 0, {z: 21}], ['one is\nslow', 'bad', 1, {z: 21}], ['nobody\ncan write', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'follower-recovery': {
    hook: 'A bookmark, or a new boss.',
    draw: (p) => p.rows([['follower comes back', 'knows its place,\nasks for the rest', 'good'], ['leader is dead', 'choose a new one,\ntell all, lost writes', 'bad']], {m: 0}),
  },
  'github-ids': {
    hook: 'The same number, two people.',
    draw: ({q, chain}) => [chain([['new leader\nis behind', 'info', 0, {z: 21}], ['gives ID\n17 again', 'bad', 1, {z: 21}], ['Redis has\nold 17', 'bad', 1, {z: 21}], ['wrong user\nsees it', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'failover-timeout': {
    hook: 'Not too nervous, not too calm.',
    draw: (p) => p.rows([['5 seconds', 'a small delay:\nchange for nothing', 'bad'], ['5 minutes', 'long time\nwithout a leader', 'bad']], {m: 0}),
  },
  'statement-now': {
    hook: 'Same words, other result.',
    draw: (p) => p.rows([['leader', '10:00:01', 'info'], ['follower', '10:00:03', 'bad']], {heads: ['SET t = NOW()','value'], m: 0, rm: 1}),
  },
  'wal-coupled': {
    hook: 'The log speaks the old disk language.',
    draw: ({rows, q}) => [rows([['leader v12, follower v12', 'works', 'good'], ['leader v12, follower v13', 'cannot read it', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'no upgrade without a stop', 'good', {z: 20}))],
  },
  'logical-log': {
    hook: 'Say "row changed", not "byte 512".',
    draw: ({rows, q}) => [rows([['WAL', 'byte 512 on page 7', 'bad'], ['row log', 'id 5: name = Ana', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'others can read it too', 'good', {z: 20}))],
  },
};
