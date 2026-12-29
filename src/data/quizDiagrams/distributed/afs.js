import {t, box} from '../kit.js';

export default {
  'afsv1-life': {
    hook: 'Bring it all, use it at home, send it all back.',
    draw: ({steps}) => steps(['open: fetch the whole file', 'read and write on\nthe local disk', 'close: store it\nback if changed', 'next open: TestAuth,\nuse the copy']),
  },
  'callback-life': {
    hook: 'No call means still fresh.',
    draw: ({steps}) => steps(['first open: fetch + callback', 'next open: local, no traffic', 'file changes:\ncallback broken', 'next open: fetch again']),
  },
  'afs-goal': {
    hook: 'How many clients can one server feed?',
    draw: ({q, chain}) => [chain([['many clients', 'info', 0, {z: 21}], ['few messages', 'good', 1, {z: 21}], ['one server', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'goal: scale clients per server', 'good', {z: 21}))],
  },
  'full-pathname': {
    hook: 'The server walked every path.',
    draw: ({q, chain}) => [t(320, 38, 'Fetch("/home/remzi/notes.txt")', {b: 1, z: 21, w: 600, m: 1}), chain([['/', 'gray', 0, {m: 1, z: 21}], ['home', 'gray', 0, {m: 1, z: 21}], ['remzi', 'gray', 0, {m: 1, z: 21}], ['notes.txt', 'gray', 0, {m: 1, z: 21}]], {y: 70, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the server CPU walks this every time', 'bad', {z: 21}))],
  },
  'callback-promise': {
    hook: 'Do not ask. I will call you.',
    draw: (p) => p.rows([['NFS', 'client asks\nagain and again', 'warn'], ['AFS callback', 'server tells you\nwhen it changes', 'good']], {m: 0}),
  },
  'visible-on-close': {
    hook: 'Closed means published.',
    draw: ({q, chain}) => [chain([['write', 'info', 0, {z: 21}], ['only local', 'gray', 0, {z: 21}], ['close', 'good', 1, {z: 21}], ['others\nsee it', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'last-closer': {
    hook: 'The last one to close wins it all.',
    draw: ({rows, q}) => [rows([['A closes first', 'A\'s file is gone', 'info'], ['B closes last', 'the whole file is B\'s', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'never a mix', 'good', {z: 20}))],
  },
  'afs-tiny-read': {
    hook: 'One page, but you carry the library.',
    draw: ({rows}) => [t(320, 32, 'read 4 KB inside a 10 GB file', {b: 1, z: 19, w: 600}), rows([['NFS', 'fetches 4 KB', 'good'], ['AFS', 'fetches 10 GB', 'bad']], {heads: ['', ''], m: 0})],
  },
};
