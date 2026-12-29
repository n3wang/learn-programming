import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'stack-pop': {
    hook: 'A stack of plates: take the top one.',
    draw: ({q}) => [...['7', '1', '9', '3'].map((s, i) => box(220, 25 + i * 51, 200, 45, s, 'info', {m: 1, z: 22})), t(180, 215, 'first in', {z: 18, a: 'end'}), q(440, 20, 180, 200, arrow(430, 47, 473, 47, GREEN), box(480, 20, 140, 55, 'pop: 7', 'good', {z: 22}))],
  },
  'queue-poll': {
    hook: 'A line at the bakery: first come, first served.',
    draw: ({q}) => [t(490, 70, 'new ones join here', {z: 17, c: GRAY}), ...['3', '9', '1', '7'].map((s, i) => box(200 + i * 105, 90, 95, 70, s, 'info', {m: 1, z: 24})), q(20, 90, 170, 70, arrow(195, 125, 158, 125, GREEN), box(20, 90, 130, 70, 'poll: 3', 'good', {z: 22}))],
  },
  'min-stack': {
    hook: 'mins only takes a new record low (or a tie).',
    draw: ({q}) => [t(150, 32, 'push', {b: 1, z: 18}), t(480, 32, 'mins stack', {b: 1, z: 18}), ...['5', '6', '3', '7', '2'].flatMap((s, i) => [box(60, 42 + i * 38, 180, 33, s, 'info', {m: 1, z: 19}), q(380, 42 + i * 38, 200, 33, box(380, 42 + i * 38, 200, 33, ['5', '6 > 5: no', '3', '7 > 3: no', '2'][i], i % 2 ? 'gray' : 'good', {m: 1, z: 18})), arrow(246, 58 + i * 38, 373, 58 + i * 38)])],
  },
  'queue-two-stacks': {
    hook: 'Pour only when oldest is empty.',
    draw: ({q}) => [t(130, 38, 'newest', {b: 1, z: 19}), ...['5', '4'].map((s, i) => box(50, 109 + i * 54, 160, 48, s, 'info', {m: 1, z: 22})), t(340, 38, 'oldest', {b: 1, z: 19}), ...['1', '2', '3'].map((s, i) => box(260, 55 + i * 54, 160, 48, s, 'info', {m: 1, z: 22})), arrow(426, 78, 463, 78, GREEN), q(470, 45, 150, 70, box(470, 45, 150, 70, 'remove: 1', 'good', {z: 21})), q(470, 145, 150, 65, box(470, 145, 150, 65, 'no pouring', 'gray', {z: 20}))],
  },
  'bfs-queue': {
    hook: 'BFS = queue, wave by wave. DFS = stack, deep dive.',
    draw: (p) => p.rows([['BFS: near nodes first', 'queue (FIFO)', 'good'], ['DFS: dive to the bottom', 'stack or recursion', 'gray']], {m: 0, z: 21}),
  },
};
