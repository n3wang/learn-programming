import {box} from '../kit.js';

export default {
  'lfs-read-path': {
    hook: 'CR, imap, inode, data.',
    draw: ({steps}) => steps(['checkpoint region', 'imap piece', 'inode', 'data block']),
  },
  'cleaning-steps': {
    hook: 'Read many, keep the living, write few.',
    draw: ({steps}) => steps(['read M segments', 'check: is the\nblock live?', 'pack the live\nblocks into N', 'write the\nN segments', 'free the M\nold ones']),
  },
  'lfs-write': {
    hook: 'Collect, then one long write.',
    draw: ({q, chain}) => [chain([['many small\nupdates', 'info', 0, {z: 21}], ['one segment\nin memory', 'good', 1, {z: 21}], ['one long write\nto free space', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'rotation-miss': {
    hook: 'You came one second too late.',
    draw: ({q, chain}) => [chain([['write A', 'info', 0, {z: 21}], ['small\npause', 'gray', 0, {z: 21}], ['A+1 has\npassed', 'bad', 1, {z: 21}], ['wait one\nfull turn', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'so write a big piece at once', 'good', {z: 21}))],
  },
  'inode-map': {
    hook: 'The inode moves. Who knows where?',
    draw: ({q, chain}) => [chain([['inode number', 'info', 0, {z: 21}], ['imap', 'good', 1, {z: 21}], ['newest place\non disk', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'checkpoint-region': {
    hook: 'One thing must stay in place.',
    draw: (p) => p.rows([['data, inodes, imap', 'move all the time', 'warn'], ['checkpoint region', 'fixed place: start here', 'good']], {m: 0}),
  },
  'clean-segments': {
    hook: 'Free whole streets, not single houses.',
    draw: (p) => p.rows([['free single blocks', 'holes: no long write', 'bad'], ['free whole segments', 'room for long writes', 'good']], {m: 0}),
  },
  'wafl-snapshots': {
    hook: 'Old trash becomes a time machine.',
    draw: (p) => p.rows([['LFS', 'old versions:\nclean them away', 'info'], ['WAFL', 'old versions:\nsnapshots for the user', 'good']], {m: 0}),
  },
};
