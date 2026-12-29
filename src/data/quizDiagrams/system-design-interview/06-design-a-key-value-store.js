import {t, box} from '../kit.js';

export default {
  'no-ca-system': {
    hook: 'The cable will break.',
    draw: (p) => p.rows([['network cut', 'it will happen', 'info'], ['then you choose', 'C or A', 'good']], {m: 0}),
  },
  'cart-ap': {
    hook: 'Always take the order.',
    draw: (p) => p.rows([['CP', '"sorry, not now"', 'bad'], ['AP', 'takes it, merges later', 'good']], {m: 0}),
  },
  'w-equals-one': {
    hook: 'Sent to three, waits for one.',
    draw: (p) => p.rows([['written on', 's1, s2, s3', 'good'], ['waits for', '1 answer', 'good']], {m: 0}),
  },
  'quorum-shares-node': {
    hook: 'The two groups must meet.',
    draw: ({q, cells}) => [t(320, 38, 'N = 3, W = 2, R = 2', {b: 1, z: 21, w: 600}), cells(['W', 'W R', 'R'], {y: 72, h: 64, hit: [1], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'one node has both', 'good', {z: 21}))],
  },
  'fast-writes-strong': {
    hook: 'Easy to write, hard to read.',
    draw: ({rows, q}) => [rows([['W', '1', 'good'], ['R', '3', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '1 + 3 > 3', 'good', {m: 1, z: 20}))],
  },
  'gossip-scale': {
    hook: 'Tell a few, soon all know.',
    draw: (p) => p.rows([['all to all', 'n² messages', 'bad'], ['gossip', 'a few per round', 'good']], {m: 0}),
  },
  'hinted-handoff': {
    hook: 'The neighbor keeps your letters.',
    draw: ({q, chain}) => [chain([['write\nfor s2', 'info', 0, {z: 21}], ['s2 is down', 'bad', 0, {z: 21}], ['s3 keeps\nit, with\na note', 'good', 1, {z: 21}], ['s2 gets\nit back', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'merkle-tree': {
    hook: 'Follow only the branch that differs.',
    draw: (p) => p.rows([['compare all keys', '1,000,000,000', 'bad'], ['compare hashes from the top', 'about 50 paths', 'good']], {m: 0}),
  },
  'write-path': {
    hook: 'Log, memory, disk.',
    draw: ({steps}) => steps(['commit log', 'memtable', 'full: SSTable\non disk']),
  },
  'bloom-maybe': {
    hook: '"No" is sure. "Yes" is maybe.',
    draw: (p) => p.rows([['not present', 'sure: skip the file', 'good'], ['maybe present', 'look in the file', 'warn']], {m: 0}),
  },
  'no-single-point': {
    hook: 'Everyone can do everything.',
    draw: (p) => p.rows([['one master', 'dies: all stop', 'bad'], ['all nodes equal', 'another one goes on', 'good']], {m: 0}),
  },
};
