import {box} from '../kit.js';

export default {
  'write-one-down': {
    hook: 'Two of three is enough.',
    draw: ({rows, q}) => [rows([['replica 1', 'ok', 'good'], ['replica 2', 'ok', 'good'], ['replica 3', 'down', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'w = 2: the write is good', 'good', {z: 20}))],
  },
  'read-repair': {
    hook: 'Fix it when you see it, or clean at night.',
    draw: (p) => p.rows([['read repair', 'only when\nsomeone reads it', 'good'], ['anti-entropy', 'always, in the\nbackground', 'good']], {m: 0}),
  },
  'quorum-overlap': {
    hook: 'Two groups of three in five must touch.',
    draw: ({q, cells}) => [cells(['w', 'w', 'w r', 'r', 'r'], {y: 55, h: 64, hit: [2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '3 + 3 > 5', 'good', {m: 1, z: 21}))],
  },
  'sloppy-quorum': {
    hook: 'Your home is closed: sleep at a neighbor\'s.',
    draw: ({q, chain}) => [chain([['write', 'info', 0, {z: 21}], ['home nodes\ncut off', 'bad', 0, {z: 21}], ['other nodes\ntake it', 'good', 1, {z: 21}], ['give it\nback later', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'sloppy-durability': {
    hook: 'It is safe, but where?',
    draw: (p) => p.rows([['is it stored?', 'yes, on w nodes', 'good'], ['will r home nodes have it?', 'maybe not', 'bad']], {m: 0}),
  },
  'lww-loss': {
    hook: 'The last clock wins, the rest is lost.',
    draw: (p) => p.rows([['10:00:01 write A', '"ok", then thrown away', 'bad'], ['10:00:02 write B', 'stays', 'good']], {m: 0}),
  },
  'concurrent-def': {
    hook: 'Not "same time". "Did not know."',
    draw: (p) => p.rows([['B saw A, then wrote', 'A before B', 'info'], ['B did not know A', 'concurrent', 'good']], {m: 0}),
  },
  'version-vector': {
    hook: 'One counter for each copy.',
    draw: (p) => p.rows([['one number: 5', 'from whom?', 'bad'], ['r1: 3, r2: 1, r3: 1', 'clear who saw what', 'good']], {m: 0}),
  },
};
