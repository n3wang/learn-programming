import {t, box} from '../kit.js';

export default {
  'offline-delete': {
    hook: 'Read all first, then never delete, only undo.',
    draw: (p) => p.rows([['delete online', 'hard', 'bad'], ['read all queries first', 'only insert and undo', 'good', 'b']], {m: 0, z: 20}),
  },
  'interval-nodes': {
    hook: 'A life is cut into a few big blocks.',
    draw: ({q}) => [...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => box(40 + i * 70, 185, 64, 42, String(i), 'gray', {m: 1, z: 18})), t(320, 32, 'alive in [1, 7)', {b: 1, z: 20}), q(40, 50, 560, 128, box(110, 125, 64, 42, '1', 'good', {z: 17}), box(180, 70, 134, 42, '2–3', 'good', {z: 18}), box(320, 70, 134, 42, '4–5', 'good', {z: 18}), box(460, 125, 64, 42, '6', 'good', {z: 17}))],
  },
  'no-path-compression': {
    hook: 'Undo needs few, clear changes.',
    draw: (p) => p.rows([['path compression', 'undo breaks the fast average', 'bad'], ['union by size only', 'easy to undo, O(log n)', 'good']], {m: 0, z: 20, lw: 240}),
  },
  'rollback-exact': {
    hook: 'Leave the room exactly as you found it.',
    draw: ({q, chain}) => [chain([['enter:\n2 unites', 'info', 0, {z: 21}], ['children', 'gray', 0, {z: 21}], ['leave:\nundo 2', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'dynamic-connectivity': {
    hook: 'Time tree plus a DSU that can undo.',
    draw: ({q, chain}) => [chain([['edges come\nand go', 'info', 0, {z: 21}], ['segment tree\nover time', 'good', 1, {z: 21}], ['DSU with\nrollback', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'offline-cost': {
    hook: 'Each life is put into log n blocks.',
    draw: ({q, chain}) => [chain([['T(n) per insert', 'info', 0, {z: 21}], ['× log n nodes', 'gray', 0, {z: 21}], ['O(T(n) log n)', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'queries-leaves': {
    hook: 'One leaf = one moment.',
    draw: (p) => p.rows([['inner nodes', 'edges alive\nthe whole time', 'info'], ['leaves', 'the questions', 'good']], {m: 0, z: 22}),
  },
  'unite-return': {
    hook: 'Nothing done? Nothing to undo.',
    draw: (p) => p.rows([['unite(1, 2) → true', '1 undo later', 'info'], ['unite(1, 2) → false', 'no undo', 'good']], {z: 21}),
  },
};
