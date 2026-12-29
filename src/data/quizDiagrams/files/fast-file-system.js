import {t, box} from '../kit.js';

export default {
  'old-unix-seeks': {
    hook: 'It treated the disk like RAM.',
    draw: ({q, chain}) => [chain([['inode here', 'info', 0, {z: 21}], ['long seek', 'bad', 0, {z: 21}], ['data far away', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'only about 2% of the bandwidth', 'bad', {z: 21}))],
  },
  'block-groups': {
    hook: 'The disk hides its shape.',
    draw: (p) => p.rows([['cylinder groups', 'drive does not\ntell the geometry', 'bad'], ['block groups', 'just neighbor\nblock numbers', 'good']], {m: 0}),
  },
  'same-dir-same-group': {
    hook: 'Families live together.',
    draw: (p) => p.rows([['/a, /a/x, /a/y', 'group 1', 'good'], ['/b, /b/z', 'group 2', 'good']], {m: 0}),
  },
  'large-file-exception': {
    hook: 'The big guest may not fill the house.',
    draw: (p) => p.rows([['big file in one group', 'no room for\nits neighbors', 'bad'], ['big file in pieces', 'spread over many groups', 'good']], {m: 0}),
  },
  'amortize-seek': {
    hook: 'Long trip? Buy a lot.',
    draw: (p) => p.rows([['seek, 4 KB, seek, 4 KB', 'mostly seeking', 'bad'], ['seek, 4 MB, seek, 4 MB', 'mostly reading', 'good']], {m: 0}),
  },
  'sub-blocks': {
    hook: 'Small shoe, small box.',
    draw: ({rows}) => [t(320, 32, 'a file of 512 bytes', {b: 1, z: 19, w: 600}), rows([['4 KB block', '3.5 KB empty', 'bad'], ['sub-block of 512 B', 'nothing lost', 'good']], {heads: ['', ''], m: 0})],
  },
};
