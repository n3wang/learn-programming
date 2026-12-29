import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'runner-middle': {
    hook: 'Fast is at the end, slow is halfway.',
    draw: ({q, cells}) => [cells(['1', '2', '3', '4', '5', '6', '7'], {y: 90, h: 65, idx: false, hit: [3]}), t(577, 70, 'fast', {b: 1, z: 20}), arrow(577, 200, 577, 162, BLUE), q(20, 165, 500, 60, arrow(317, 200, 317, 162, GREEN), t(317, 220, 'slow', {b: 1, z: 20, c: GREEN}))],
  },
  'loop-start': {
    hook: 'They met. Send one home; the next meeting is the door of the loop.',
    draw: ({q}) => [...['A', 'B', 'C'].flatMap((s, i) => [box(20 + i * 85, 50, 60, 55, s, 'info', {m: 1, z: 22}), arrow(82 + i * 85, 77, 103 + i * 85, 77)]), q(275, 50, 62, 55, box(275, 50, 62, 55, 'D', 'good', {m: 1, z: 24})), ...[[390, 20, 'E'], [480, 50, 'F'], [480, 125, 'G'], [390, 155, 'H']].map(([x, y, s]) => box(x, y, 60, 50, s, 'gray', {m: 1, z: 20})), arrow(340, 65, 386, 50), arrow(453, 48, 478, 65), arrow(510, 103, 510, 122), arrow(476, 160, 453, 175), arrow(386, 175, 312, 110), q(20, 170, 340, 60, box(20, 170, 340, 60, 'one back to head, both step by 1', 'good', {z: 18}))],
  },
  'delete-node-only': {
    hook: 'Dress up as your neighbor, then remove the neighbor.',
    draw: ({q}) => [...['5', '8', '3', '6'].flatMap((s, i) => [box(40 + i * 150, 30, 100, 60, s, i === 1 ? 'warn' : 'info', {m: 1, z: 24}), i < 3 ? arrow(143 + i * 150, 60, 184 + i * 150, 60) : '']), q(40, 135, 550, 75, box(40, 145, 100, 60, '5', 'info', {m: 1, z: 24}), arrow(143, 175, 184, 175), box(190, 145, 100, 60, '3', 'good', {m: 1, z: 24}), arrow(293, 175, 484, 175, GREEN), box(490, 145, 100, 60, '6', 'info', {m: 1, z: 24}), t(388, 162, 'skips the old 3', {b: 1, z: 17}))],
  },
  'kth-element': {
    hook: 'No shortcuts in a chain: k steps for the k-th.',
    draw: ({q}) => [...['1', '2', '…', 'k'].flatMap((s, i) => [box(40 + i * 150, 50, 100, 70, s, i === 3 ? 'warn' : 'info', {m: 1, z: 24}), i < 3 ? arrow(143 + i * 150, 85, 184 + i * 150, 85) : '']), q(180, 155, 280, 65, box(180, 155, 280, 65, 'k hops: O(k)', 'good', {z: 24}))],
  },
  'doubly-linked': {
    hook: 'prev = you can look back.',
    draw: ({q}) => [t(20, 40, 'doubly linked', {a: 'start', b: 1, z: 18}), ...['A', 'B', 'C'].flatMap((s, i) => [box(60 + i * 210, 60, 100, 70, s, 'info', {m: 1, z: 24}), i < 2 ? [arrow(165 + i * 210, 80, 264 + i * 210, 80), arrow(264 + i * 210, 112, 165 + i * 210, 112, GREEN)] : '']), q(60, 165, 520, 60, box(60, 165, 520, 60, 'walk back; delete B without searching for A', 'good', {z: 20}))],
  },
};
