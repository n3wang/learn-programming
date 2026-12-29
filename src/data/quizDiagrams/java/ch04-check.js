import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'dfs-order': {
    hook: 'DFS dives as deep as it can, then backs up.',
    draw: ({q}) => [...[[90, 125, '0'], [200, 50, '1'], [200, 125, '4'], [200, 200, '5'], [310, 50, '3'], [310, 160, '2']].map(([x, y, s], i) => [dot(x, y, '#dbeafe', 26), t(x, y + 8, s, {m: 1, b: 1, z: 22})]), line(110, 108, 180, 66), line(116, 125, 174, 125), line(110, 142, 180, 186), line(226, 50, 284, 50), line(310, 76, 310, 134), line(225, 192, 286, 170), line(200, 76, 200, 99), q(360, 50, 260, 150, box(360, 50, 260, 150, '0 → 1 → 3 → 2 → 5\nback up\n→ 4', 'good', {z: 22}))],
  },
  'bfs-order': {
    hook: 'BFS goes ring by ring, like waves in a pond.',
    draw: ({q}) => [...[[90, 125, '0'], [200, 50, '1'], [200, 125, '4'], [200, 200, '5'], [310, 50, '3'], [310, 160, '2']].map(([x, y, s]) => [dot(x, y, '#dbeafe', 26), t(x, y + 8, s, {m: 1, b: 1, z: 22})]), line(110, 108, 180, 66), line(116, 125, 174, 125), line(110, 142, 180, 186), line(226, 50, 284, 50), line(310, 76, 310, 134), line(225, 192, 286, 170), line(200, 76, 200, 99), q(360, 40, 260, 170, box(360, 40, 260, 50, 'start: 0', 'gray', {z: 20}), box(360, 100, 260, 50, '1 step: 1 4 5', 'good', {z: 20}), box(360, 160, 260, 50, '2 steps: 3 2', 'good', {z: 20}))],
  },
  'pre-order': {
    hook: 'PRE = the node comes before its children.',
    draw: ({q}) => [...[[170, 35, '8'], [90, 110, '3'], [250, 110, '10'], [45, 195, '1'], [135, 195, '6'], [300, 195, '14']].map(([x, y, s]) => [dot(x, y, '#dbeafe', 24), t(x, y + 7, s, {m: 1, b: 1, z: 20})]), line(152, 52, 108, 92), line(188, 52, 232, 92), line(80, 133, 55, 172), line(100, 133, 125, 172), line(262, 132, 288, 173), q(350, 40, 270, 70, box(350, 40, 270, 70, 'node, left, right', 'info', {z: 21})), q(350, 135, 270, 70, box(350, 135, 270, 70, '8 3 1 6 10 14', 'good', {m: 1, z: 22}))],
  },
  'full-tree': {
    hook: 'Full: 0 or 2 children. Complete: filled left to right.',
    draw: ({q}) => [...[[160, 35], [90, 110], [230, 110], [185, 190], [275, 190]].map(([x, y]) => dot(x, y, BLUE, 18)), line(148, 50, 102, 95), line(172, 50, 218, 95), line(220, 126, 195, 173), line(240, 126, 265, 173), t(90, 160, '0 children', {z: 16}), q(340, 40, 280, 75, box(340, 40, 280, 75, 'full', 'good', {z: 26})), q(340, 140, 280, 75, box(340, 140, 280, 75, 'not complete:\nleft side has a gap', 'bad', {z: 20}))],
  },
  'heap-insert': {
    hook: 'Start at the bottom, bubble up while you are smaller.',
    draw: ({q}) => {
      const tree = (x0, v) => [[130, 40], [65, 115], [195, 115], [25, 195], [100, 195], [160, 195], [240, 195]].map(([x, y], i) => (v[i] === '' ? '' : [dot(x0 + x, y, v[i] === '2' ? '#86efac' : '#dbeafe', 22), t(x0 + x, y + 7, v[i], {m: 1, b: 1, z: 19})]));
      const edges = (x0) => [[114, 56, 80, 98], [146, 56, 180, 98], [54, 135, 35, 174], [75, 135, 92, 174], [187, 136, 170, 174], [205, 136, 230, 174]].map(([a, b, c, d]) => line(x0 + a, b, x0 + c, d));
      return [edges(20), tree(20, ['4', '9', '6', '12', '15', '8', '2']), arrow(300, 115, 338, 115), q(345, 15, 275, 215, edges(350), tree(350, ['2', '9', '4', '12', '15', '8', '6']))];
    },
  },
  'adjacency-matrix': {
    hook: 'Matrix: one look at row a, column b. Costs V × V room.',
    draw: ({q}) => [t(165, 32, '?  0 1 2 3'.replace('?', ' '), {m: 1, z: 22}), ...[0, 1, 2, 3].flatMap((r) => [t(65, 72 + r * 45, r, {m: 1, z: 22}), ...[0, 1, 2, 3].map((c) => box(85 + c * 45, 45 + r * 45, 40, 40, (r + c) % 2 ? '1' : '0', r === 1 && c === 2 ? 'warn' : 'plain', {m: 1, z: 19}))]), arrow(280, 110, 333, 110), t(305, 96, '[1][2]', {m: 1, b: 1, z: 16}), q(340, 45, 280, 75, box(340, 45, 280, 75, 'adjacency matrix\nO(1) lookup', 'good', {z: 21})), q(340, 145, 280, 70, box(340, 145, 280, 70, 'adjacency list:\nscan the neighbors', 'gray', {z: 20}))],
  },
};
