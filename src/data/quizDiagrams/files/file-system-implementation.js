import {t, box} from '../kit.js';

export default {
  'open-path-steps': {
    hook: 'Inode, data, inode, data, inode.',
    draw: ({steps}) => steps(['root inode (2)', 'root data:\nfind foo', 'inode of foo', 'foo data:\nfind bar', 'inode of bar,\ncheck rights', 'give a file\ndescriptor']),
  },
  'superblock-first': {
    hook: 'Read the cover first.',
    draw: ({q, cells}) => [cells(['S', 'i', 'd', 'I', 'I', 'D', 'D', 'D'], {y: 55, h: 64, hit: [0], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'S = superblock: sizes and places', 'good', {z: 21}))],
  },
  'bitmap-when': {
    hook: 'The map of free seats.',
    draw: (p) => p.rows([['read a file', 'no bitmap', 'gray'], ['new inode or new block', 'look in the bitmap', 'good']], {m: 0}),
  },
  'direct-pointers': {
    hook: 'Most files are small.',
    draw: (p) => p.rows([['small file', 'direct pointers:\none step', 'good'], ['big file', 'indirect: extra steps', 'warn']], {m: 0}),
  },
  'directory-pairs': {
    hook: 'A phone book.',
    draw: (p) => p.rows([['.', '5', 'info'], ['..', '2', 'info'], ['foo.txt', '12', 'info']], {heads: ['name','inode number'], m: 1, rm: 1}),
  },
  'five-ios': {
    hook: 'One small write, five trips.',
    draw: ({q, chain}) => [t(320, 38, 'write 4 KB in a new block', {b: 1, z: 21, w: 600}), chain([['bitmap:\nread, write', 'info', 1, {z: 21}], ['data: write', 'info', 1, {z: 21}], ['inode:\nread, write', 'info', 1, {z: 21}]], {y: 70, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'about 5 I/Os', 'good', {z: 21}))],
  },
  'write-buffer': {
    hook: 'Collect letters, post once.',
    draw: (p) => p.rows([['good side', 'fewer, bigger writes', 'good'], ['bad side', 'crash: the last\nseconds are lost', 'bad']], {m: 0}),
  },
};
