import {box} from '../kit.js';

export default {
  'transfer-not-idempotent': {
    hook: 'Did it work? Try again: paid twice.',
    draw: ({q, chain}) => [chain([['COMMIT', 'info', 0, {z: 21}], ['no answer', 'bad', 1, {z: 21}], ['try again', 'warn', 1, {z: 21}], ['22 instead\nof 11', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'two good transactions, one too many', 'bad', {z: 21}))],
  },
  'tcp-dedup': {
    hook: 'A new call does not know the old call.',
    draw: ({rows, q}) => [rows([['same connection', 'TCP drops the double', 'good'], ['new connection', 'TCP knows nothing', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'send your own request ID', 'good', {z: 20}))],
  },
  'unique-partition': {
    hook: 'Same name, same line.',
    draw: ({q, chain}) => [chain([['"ana" from A,\n"ana" from B', 'info', 0, {z: 21}], ['same partition', 'good', 1, {z: 21}], ['first yes,\nsecond no', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'deterministic-resume': {
    hook: 'Same question, same answer, same number.',
    draw: ({q, chain}) => [chain([['crash', 'info', 0, {z: 21}], ['run again: same\noutput, same ID', 'good', 1, {z: 21}], ['double is\ndropped', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'timeliness-vs-integrity': {
    hook: 'Late heals. Wrong does not.',
    draw: (p) => p.rows([['timeliness: old value', 'wait, it gets right', 'good'], ['integrity: lost data', 'stays wrong', 'bad']], {m: 0}),
  },
  'apology-later': {
    hook: 'Say yes, say sorry sometimes.',
    draw: ({q, chain}) => [chain([['order', 'info', 0, {z: 21}], ['yes at\nonce', 'good', 1, {z: 21}], ['check stock\nlater', 'good', 1, {z: 21}], ['sorry,\nmoney back', 'warn', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'bit-flips-scale': {
    hook: 'Rare times a million is every day.',
    draw: (p) => p.rows([['1 disk', 'almost never', 'info'], ['1 million disks', 'it happens', 'bad']], {m: 0}),
  },
  'event-sourcing-audit': {
    hook: 'Keep the receipts.',
    draw: (p) => p.rows([['change the row', 'why? Nobody knows', 'bad'], ['keep the events', 'run again and check', 'good']], {m: 0}),
  },
};
