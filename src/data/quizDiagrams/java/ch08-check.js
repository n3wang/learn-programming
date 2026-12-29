import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'fib-tree-count': {
    hook: 'The same small question, asked three times.',
    draw: ({q}) => {
      const n = [[320, 25, 'f5'], [180, 80, 'f4'], [460, 80, 'f3'], [100, 135, 'f3'], [260, 135, 'f2'], [400, 135, 'f2'], [520, 135, 'f1'], [60, 190, 'f2'], [140, 190, 'f1']];
      const e = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [3, 8]];
      return [e.map(([a, b]) => line(n[a][0], n[a][1] + 16, n[b][0], n[b][1] - 16)), n.map(([x, y, s]) => box(x - 28, y - 18, 56, 36, s, 'info', {m: 1, z: 18})), q(300, 180, 280, 48, box(300, 180, 280, 48, 'f2 appears 3 times', 'good', {z: 21}))];
    },
  },
  'fib-calls': {
    hook: 'Every call makes two more: doubling, doubling.',
    draw: ({q}) => [...[1, 2, 4, 8, 16].map((c, i) => Array.from({length: c}, (_, k) => dot(210 + (k - (c - 1) / 2) * (c > 8 ? 22 : 40), 30 + i * 46, BLUE, 8))), q(420, 60, 200, 130, box(420, 60, 200, 130, '1, 2, 4, 8, 16 …\nO(2ⁿ)', 'bad', {z: 24}))],
  },
  'fib-memo': {
    hook: 'Compute once, write it down, look it up.',
    draw: ({q, cells}) => [t(320, 40, 'memo', {m: 1, b: 1, z: 22}), cells(['0', '1', '1', '2', '3', '5'], {y: 75, h: 65}), q(120, 165, 400, 60, box(120, 165, 400, 60, 'each slot is filled once: O(n)', 'good', {z: 22}))],
  },
  'triple-step': {
    hook: 'The last hop was 1, 2 or 3: add the three before.',
    draw: ({q, cells}) => [cells(['1', '1', '2', '4'], {y: 60, w: 440, h: 70}), t(530, 52, '4', {m: 1, z: 15, c: GRAY}), q(470, 60, 130, 70, box(470, 60, 130, 70, '7', 'good', {m: 1, z: 28})), ...[180, 290, 400].map((x) => curve(`M${x} 135 C${x} 190 ${x + 60} 190 ${520 - (400 - x) / 8} 138`)), q(200, 185, 240, 44, t(320, 215, '4 + 2 + 1 = 7', {b: 1, z: 24, c: GREEN}))],
  },
  'robot-grid': {
    hook: 'You come from above or from the left. Add them.',
    draw: ({q}) => [box(290, 20, 100, 80, '3', 'info', {m: 1, z: 30}), box(150, 130, 100, 80, '4', 'info', {m: 1, z: 30}), arrow(340, 103, 340, 126), arrow(254, 170, 284, 170), q(290, 130, 100, 80, box(290, 130, 100, 80, '7', 'good', {m: 1, z: 32})), q(430, 140, 170, 60, t(515, 178, '3 + 4', {b: 1, z: 28, c: GREEN}))],
  },
  'bottom-up-not': {
    hook: 'Two roads, the same answer.',
    draw: ({q}) => [box(20, 35, 220, 70, 'recursion + memo', 'info', {z: 21}), box(20, 145, 220, 70, 'bottom-up table', 'info', {z: 21}), arrow(245, 70, 353, 110), arrow(245, 180, 353, 140), q(360, 85, 260, 80, box(360, 85, 260, 80, 'the same answer', 'good', {z: 23}))],
  },
};
