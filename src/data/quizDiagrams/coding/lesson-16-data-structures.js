import {t, box} from '../kit.js';

export default {
  'hash-lookup': {
    hook: 'The key tells the drawer.',
    draw: ({q, chain}) => [chain([['"ana"', 'info', 0, {z: 21}], ['hash', 'good', 1, {z: 21}], ['drawer 7', 'good', 1, {z: 21}], ['value', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'O(1) on average', 'good', {z: 21}))],
  },
  'access-order': {
    hook: 'Jump, climb down, walk.',
    draw: ({steps}) => steps(['array', 'balanced BST', 'linked list']),
  },
  'structure-facts': {
    hook: 'Top is max, half each time, plates and lines.',
    draw: (p) => p.rows([['max-heap root', 'the biggest', 'good'], ['balanced BST', 'search O(log N)', 'good'], ['stack, queue', 'LIFO, FIFO', 'good']], {m: 0}),
  },
  'skewed-bst': {
    hook: 'A tree that is a stick.',
    draw: ({q, chain}) => [chain([['1', 'info', 0, {z: 21}], ['2', 'info', 0, {z: 21}], ['3', 'info', 0, {z: 21}], ['4', 'info', 0, {z: 21}], ['5', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'search: O(N)', 'bad', {z: 21}))],
  },
  'stack-queue-use': {
    hook: 'Plates go deep, lines go wide.',
    draw: (p) => p.rows([['stack', 'DFS, brackets', 'good'], ['queue', 'BFS', 'good']], {m: 0}),
  },
  'append-amortized': {
    hook: 'A move now and then.',
    draw: ({q, cells}) => [cells(['1', '1', 'copy', '1', '1', '1', 'copy'], {y: 55, h: 64, hit: [2, 6], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'amortized O(1)', 'good', {z: 21}))],
  },
  'array-hazards': {
    hook: 'One too far, empty, not the same word.',
    draw: (p) => p.rows([['for i ≤ n', 'off by one', 'bad'], ['[ ] or [5]', 'forgotten', 'bad'], ['subarray, subsequence', 'mixed up', 'bad']], {m: 0}),
  },
  'search-needs-sorted': {
    hook: 'You can halve only a sorted book.',
    draw: (p) => p.rows([['1 4 7 9 12', 'binary search works', 'good'], ['7 1 12 4 9', 'halving makes no sense', 'bad']], {m: 0}),
  },
  'stack-peek': {
    hook: 'Take the top plate, see the next.',
    draw: ({q, chain}) => [chain([['push 1', 'info', 0, {z: 21}], ['push 2', 'info', 0, {z: 21}], ['pop: 2', 'gray', 0, {z: 21}], ['peek: 1', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'balanced-brackets': {
    hook: 'Every door is closed.',
    draw: ({q, cells}) => [cells(['(', '(', ')', '(', ')', ')'], {y: 55, h: 64}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'stack at the end: empty', 'good', {z: 21}))],
  },
  'stack-backends': {
    hook: 'Anything with a quick end.',
    draw: (p) => p.rows([['Python', 'list: append, pop', 'good'], ['C++', 'vector or deque', 'good']], {m: 0}),
  },
  'queue-next': {
    hook: 'First in, first out.',
    draw: ({q, chain}) => [chain([['in: 1', 'info', 0, {z: 21}], ['in: 2', 'info', 0, {z: 21}], ['out: 1', 'gray', 0, {z: 21}], ['out: 2', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'bfs-queue': {
    hook: 'Ring by ring.',
    draw: (p) => p.rows([['level 1', 'A', 'info'], ['level 2', 'B, C', 'info'], ['who waits?', 'a queue', 'good']], {m: 0}),
  },
  'queue-backends': {
    hook: 'Two good ends.',
    draw: (p) => p.rows([['Python', 'collections.deque', 'good'], ['C++', 'std::queue', 'good'], ['only stacks?', 'two of them do it', 'good']], {m: 0}),
  },
  'reverse-list': {
    hook: 'Turn one arrow at a time.',
    draw: ({q, chain}) => [chain([['prev', 'info', 0, {z: 21}], ['curr', 'info', 0, {z: 21}], ['next', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'three pointers, O(1) space', 'good', {z: 21}))],
  },
  'list-facts': {
    hook: 'Walk, tie, not near, two ways.',
    draw: (p) => p.rows([['find number k', 'O(k)', 'good'], ['insert after a known node', 'O(1)', 'good'], ['cache', 'arrays are better', 'good'], ['doubly linked', 'prev and next', 'good']], {m: 0}),
  },
  'floyd-pointers': {
    hook: 'The fast one meets the slow one.',
    draw: ({rows, q}) => [rows([['slow', '1 step', 'good'], ['fast', '2 steps', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'they meet: there is a cycle', 'good', {z: 20}))],
  },
  'hash-expected': {
    hook: 'Good hash, one look.',
    draw: ({rows, q}) => [rows([['get', 'O(1)', 'good'], ['put', 'O(1)', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'expected, with a good hash', 'good', {z: 20}))],
  },
  'separate-chaining': {
    hook: 'Same drawer? Make a list.',
    draw: (p) => p.rows([['bucket 0', 'ana → bob', 'good'], ['bucket 1', 'cy', 'good']], {m: 0}),
  },
  'hash-uses': {
    hook: 'Partner, count, split.',
    draw: (p) => p.rows([['target − x: seen?', 'two-sum', 'good'], ['how many "a"?', 'count', 'good'], ['which machine?', 'shard by key', 'good']], {m: 0}),
  },
  'inorder-steps': {
    hook: 'Left, me, right.',
    draw: ({steps}) => steps(['left', 'node', 'right']),
  },
  'bst-inorder': {
    hook: 'Walk it, get it sorted.',
    draw: ({q, chain}) => [chain([['BST: 5, 3, 8', 'info', 0, {z: 21}], ['in-order', 'gray', 0, {z: 21}], ['3, 5, 8', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'traversal-facts': {
    hook: 'Me first, me last, wide, stick.',
    draw: (p) => p.rows([['pre-order', 'node before its children', 'good'], ['post-order', 'node after its children', 'good'], ['B-tree', 'many ways, for indexes', 'good'], ['insert 1 2 3 4', 'a stick', 'bad']], {m: 0}),
  },
  'heap-children': {
    hook: 'Double, plus one, plus two.',
    draw: ({rows}) => [t(320, 32, 'parent at index i', {b: 1, z: 19, w: 600}), rows([['left', '2i + 1', 'good'], ['right', '2i + 2', 'good']], {heads: ['', ''], m: 0})],
  },
  'extract-min': {
    hook: 'Last one up, then sink.',
    draw: ({q, chain}) => [chain([['take the root', 'info', 0, {z: 21}], ['last one\nto the top', 'good', 1, {z: 21}], ['sift down', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'O(log N)', 'good', {z: 21}))],
  },
  'heap-when': {
    hook: 'The best one, again and again.',
    draw: (p) => p.rows([['min or max, often', 'heap', 'good'], ['who is next?', 'priority queue', 'good'], ['the 10 best', 'top-k', 'good']], {m: 0}),
  },
  'sparse-graph': {
    hook: 'Few friends, short lists.',
    draw: (p) => p.rows([['1 million people, matrix', '10¹² cells', 'bad'], ['1 million people, lists', 'only real friends', 'good']], {m: 0}),
  },
  'bfs-hops': {
    hook: 'The first ring that touches it.',
    draw: ({q, chain}) => [chain([['me', 'info', 0, {z: 21}], ['friends: 1', 'good', 1, {z: 21}], ['their\nfriends: 2', 'good', 1, {z: 21}], ['found', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'BFS', 'good', {z: 21}))],
  },
  'dfs-when': {
    hook: 'Deep down first.',
    draw: (p) => p.rows([['cycle? order of tasks?', 'DFS', 'good'], ['look at the structure', 'goes deep', 'good'], ['very wide graph', 'needs less memory', 'good']], {m: 0}),
  },
};
