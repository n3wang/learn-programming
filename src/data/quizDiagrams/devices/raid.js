import {t, box} from '../kit.js';

export default {
  'subtractive-write': {
    hook: 'Read two, compute, write two.',
    draw: ({steps}) => steps(['read old data, old parity', 'new P = old C ^\nnew C ^ old P', 'write new data', 'write new parity']),
  },
  'raid-looks-one': {
    hook: 'Many disks, one face.',
    draw: ({q, chain}) => [chain([['file system', 'info', 0, {z: 21}], ['one big disk?', 'good', 1, {z: 21}], ['RAID: 4 disks', 'gray', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'no change in the software above', 'good', {z: 21}))],
  },
  'striping-mod': {
    hook: 'Deal the cards around.',
    draw: ({q, cells}) => [t(320, 38, '4 disks: where is block 5?', {b: 1, z: 21, w: 600}), cells(['0', '1', '2', '3', '4', '5'], {y: 72, h: 64, hit: [5]}), q(20, 172, 290, 60, box(20, 172, 290, 60, 'A % N', 'good', {m: 1, z: 21})), q(330, 172, 290, 60, box(330, 172, 290, 60, '5 % 4 = disk 1', 'good', {m: 1, z: 21}))],
  },
  'mirror-half': {
    hook: 'Buy two, use one.',
    draw: ({rows, q}) => [rows([['disk 0 + disk 1', 'A, and a copy of A', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'useful = (N * B) / 2', 'good', {m: 1, z: 20}))],
  },
  'xor-one-missing': {
    hook: 'One hole can be filled.',
    draw: (p) => p.rows([['1 disk lost', 'XOR the others:\nit is back', 'good'], ['2 disks lost', 'gone', 'bad']], {m: 0}),
  },
  'raid4-bottleneck': {
    hook: 'All small writes meet at one disk.',
    draw: (p) => p.rows([['write on disk 0', 'parity disk', 'bad'], ['write on disk 1', 'parity disk', 'bad'], ['write on disk 2', 'parity disk', 'bad']], {m: 0}),
  },
  'raid5-rotate': {
    hook: 'Everyone takes a turn with parity.',
    draw: (p) => p.rows([['RAID-4', 'D D D D P  \nalways one disk', 'bad'], ['RAID-5', 'P moves on in\neach stripe', 'good']], {m: 0}),
  },
};
