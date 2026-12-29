import {box} from '../kit.js';

export default {
  'journal-steps': {
    hook: 'Note it, sign it, do it, erase the note.',
    draw: ({steps}) => steps(['journal write: TxB + blocks', 'journal commit: TxE', 'checkpoint: final places', 'free the log space']),
  },
  'three-writes': {
    hook: 'The light goes out between two writes.',
    draw: ({q, chain}) => [chain([['inode', 'info', 0, {z: 21}], ['bitmap', 'gray', 0, {z: 21}], ['data', 'gray', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'a crash can come between them: not atomic', 'bad', {z: 21}))],
  },
  'fsck-slow': {
    hook: 'Search the whole house for one key.',
    draw: (p) => p.rows([['fsck', 'reads the whole disk', 'bad'], ['journal', 'reads only the small log', 'good']], {m: 0}),
  },
  'write-ahead': {
    hook: 'First write the plan.',
    draw: ({q, chain}) => [chain([['log: what I will do', 'good', 1, {z: 21}], ['then do it', 'info', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'crash in the middle? Read the log, do it again', 'good', {z: 21}))],
  },
  'txe-last': {
    hook: 'Sign only when the page is full.',
    draw: (p) => p.rows([['TxB, data, data, then TxE', 'safe', 'good'], ['TxB, data, ??, TxE', 'looks complete,\nholds garbage', 'bad']], {m: 0}),
  },
  'data-before-inode': {
    hook: 'First the house, then the address.',
    draw: ({q, chain}) => [chain([['1. file data', 'good', 1, {z: 21}], ['2. inode', 'info', 1, {z: 21}], ['commit', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'an inode never points at garbage', 'good', {z: 21}))],
  },
  'revoke-record': {
    hook: 'This old note is not true any more.',
    draw: ({q, chain}) => [chain([['block 1000\ndeleted', 'info', 0, {z: 21}], ['used by a\nnew file', 'gray', 0, {z: 21}], ['replay writes\nold data', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'a revoke record says: do not replay', 'good', {z: 21}))],
  },
};
