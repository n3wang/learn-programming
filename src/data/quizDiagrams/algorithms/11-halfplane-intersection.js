import {t, box, line, arrow, GRAY, RED, GREEN, BLUE} from '../kit.js';

export default {
  'allowed-left': {
    hook: 'Walk from p to q: your left hand is allowed.',
    draw: ({q}) => [q(20, 20, 285, 215, box(20, 20, 285, 215, 'allowed', 'good', {z: 24})), q(335, 20, 285, 215, box(335, 20, 285, 215, 'forbidden', 'bad', {z: 24})), arrow(320, 230, 320, 30), t(320, 246, 'p', {b: 1, z: 18}), t(320, 22, 'q', {b: 1, z: 18})],
  },
  'angle-of-pq': {
    hook: 'The angle is where the arrow points.',
    draw: ({q}) => [line(150, 200, 420, 200, GRAY, {d: 1}), arrow(150, 200, 370, 70), t(130, 208, 'p', {b: 1, z: 22}), t(390, 70, 'q', {b: 1, z: 22}), q(215, 130, 405, 65, t(265, 187, 'θ', {b: 1, z: 26, c: GREEN}), box(400, 130, 215, 60, 'angle of q − p', 'good', {z: 21}))],
  },
  'always-convex': {
    hook: 'Cut a cake with straight cuts: never a dent.',
    draw: ({q, chain}) => [chain([['half-plane', 'info', 0, {z: 21}], ['half-plane', 'info', 0, {z: 21}], ['half-plane', 'info', 0, {z: 21}], ['convex\nor empty', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'bounding-box': {
    hook: 'Put a fence around the endless land.',
    draw: ({q}) => [line(140, 215, 280, 60, BLUE, {w: 5}), line(500, 215, 360, 60, BLUE, {w: 5}), t(320, 110, 'open: endless', {b: 1, z: 19}), q(60, 130, 520, 105, box(60, 185, 520, 48, '+ 4 half-planes: a big box', 'good', {z: 21}))],
  },
  'sort-incremental-time': {
    hook: 'Sorting is the heavy part.',
    draw: (p) => p.rows([['sort by angle', 'O(N log N)', 'good'], ['deque work', 'O(N)', 'gray'], ['together', 'O(N log N)', 'good']], {m: 0, z: 22}),
  },
  'sorted-by-angle': {
    hook: 'Go around like the hand of a clock.',
    draw: ({q}) => [t(150, 40, 'half-planes', {b: 1, z: 20}), ...[0, 60, 130, 200, 290].map((a, i) => {const r = (a * Math.PI) / 180; const x = +(150 + 85 * Math.cos(r)).toFixed(1); const y = +(145 - 85 * Math.sin(r)).toFixed(1); return arrow(150, 145, x, y, BLUE)}), q(300, 90, 320, 100, box(300, 90, 320, 100, 'sort by angle:\n0° → 360°', 'good', {z: 23}))],
  },
  'deque-ends': {
    hook: 'Only the first and the last can become useless.',
    draw: ({q, cells}) => [t(320, 40, 'sorted half-planes, a new one comes', {b: 1, z: 20}), cells(['h1', 'h2', 'h3', 'h4', 'h5'], {y: 75, idx: false}), q(20, 155, 130, 70, arrow(75, 215, 75, 160, RED), t(100, 205, 'pop', {b: 1, z: 20, c: RED, a: 'start'})), q(480, 155, 140, 70, arrow(560, 215, 560, 160, RED), t(548, 205, 'pop', {b: 1, z: 20, c: RED, a: 'end'})), q(170, 155, 290, 70, box(170, 160, 290, 60, 'only at the ends: deque', 'good', {z: 20}))],
  },
  'parallel-strictest': {
    hook: 'Same direction: the strictest rule wins.',
    draw: ({q}) => [arrow(200, 225, 200, 35, GRAY), arrow(300, 225, 300, 35, GRAY), arrow(400, 225, 400, 35, GRAY), t(200, 25, 'h1', {b: 1, z: 19}), t(300, 25, 'h2', {b: 1, z: 19}), t(400, 25, 'h3', {b: 1, z: 19}), t(110, 130, 'allowed', {b: 1, z: 20}), arrow(170, 150, 60, 150, GREEN), q(425, 90, 195, 90, box(425, 90, 195, 90, 'keep h1:\nthe leftmost', 'good', {z: 22}))],
  },
  'polygon-kernel': {
    hook: 'Stand where you can see every wall.',
    draw: ({q, chain}) => [chain([['each edge', 'info', 0, {z: 21}], ['its inner\nhalf-plane', 'gray', 0, {z: 21}], ['cut all:\nthe kernel', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'inscribed-circle': {
    hook: 'Push the walls in by r. Is there still room?',
    draw: ({q, chain}) => [chain([['guess r', 'info', 0, {z: 21}], ['move all edges\nin by r', 'good', 1, {z: 21}], ['room left?\nbigger r', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'convex-intersection': {
    hook: 'Each edge is one half-plane.',
    draw: ({q, chain}) => [chain([['polygons P, Q', 'info', 0, {z: 21}], ['S edges =\nS half-planes', 'info', 0, {z: 21}], ['O(S log S)', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'linear-programming': {
    hook: 'Every rule cuts the plane.',
    draw: (p) => p.rows([['x + y ≤ 4', 'a half-plane', 'info'], ['x ≥ 0', 'a half-plane', 'info'], ['all rules\ntogether', 'half-plane intersection:\nis it empty?', 'good']], {z: 20, lw: 220}),
  },
};
