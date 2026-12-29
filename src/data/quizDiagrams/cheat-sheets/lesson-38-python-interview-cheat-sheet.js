import {box} from '../kit.js';

export default {
  'deque-bfs': {
    hook: 'First in line, first served.',
    draw: (p) => p.rows([['list.pop(0)', 'all others move: O(n)', 'bad'], ['deque.popleft()', 'O(1)', 'good', 'b']], {m: 1}),
  },
  'seen-set': {
    hook: 'A set answers at once.',
    draw: (p) => p.rows([['x in list', 'looks at every one: O(n)', 'bad'], ['x in set, dict', 'one look: O(1)', 'good', 'b']], {m: 1}),
  },
  'max-heap-negate': {
    hook: 'Turn the numbers upside down.',
    draw: ({q, cells}) => [cells(['3', '9', '5'], {y: 55, h: 64, idx: false}), q(20, 172, 290, 60, box(20, 172, 290, 60, 'push -3, -9, -5', 'good', {m: 1, z: 21})), q(330, 172, 290, 60, box(330, 172, 290, 60, 'pop -9 → 9', 'good', {m: 1, z: 21}))],
  },
  'fixed-window': {
    hook: 'One comes in, one goes out.',
    draw: ({q, cells}) => [cells(['2', '1', '5', '3', '7'], {y: 55, h: 64, hit: [1, 2, 3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'next sum = sum + 7 - 1', 'good', {z: 21}))],
  },
};
