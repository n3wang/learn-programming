import {box} from '../kit.js';

export default {
  's3-regions': {
    hook: 'Copies in two cities.',
    draw: (p) => p.rows([['own server dies', 'files are gone', 'bad'], ['S3 in 2 regions', 'the other has them', 'good']], {m: 0}),
  },
  'edit-conflict': {
    hook: 'Two hands on one page.',
    draw: ({rows, q}) => [rows([['server', 'v2', 'info'], ['your edit from v1', 'conflict', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'show both, you choose', 'good', {z: 20}))],
  },
  'block-storage': {
    hook: 'The desk has the list, the cellar has the boxes.',
    draw: (p) => p.rows([['metadata DB', 'names, versions', 'info'], ['cloud storage', 'the blocks, the content', 'good']], {m: 0}),
  },
  'delta-sync': {
    hook: 'Send only the changed page.',
    draw: (p) => p.rows([['whole file', '2 GB', 'bad'], ['changed block', 'about 4 MB', 'good']], {m: 0}),
  },
  'metadata-acid': {
    hook: 'The list must be right.',
    draw: (p) => p.rows([['key-value, AP', 'may show an old version', 'bad'], ['relational', 'ACID: all see the same', 'good']], {m: 0}),
  },
  'long-poll-drive': {
    hook: 'One way, not often: keep it simple.',
    draw: (p) => p.rows([['chat', 'WebSocket: both\nways, all the time', 'info'], ['Drive', 'long polling:\none way, rarely', 'good']], {m: 0}),
  },
  'block-servers': {
    hook: 'Do it once, in one place.',
    draw: (p) => p.rows([['in each app', 'iOS, Android,\nweb: 3 times', 'bad'], ['block server', 'cut, pack, lock: once', 'good']], {m: 0}),
  },
  'drive-download': {
    hook: 'News, ask, list, blocks, build.',
    draw: ({steps}) => steps(['"a file changed"', 'client asks\nfor metadata', 'API reads the DB', 'client asks\nfor blocks', 'blocks come,\nbuild the file']),
  },
};
