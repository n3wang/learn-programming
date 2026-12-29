import {t, box, line, arrow, dot, GRAY, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'edge-below': {
    hook: 'Look straight down: the first edge you see.',
    draw: ({q}) => [line(80, 215, 560, 180, BLUE, {w: 5}), line(80, 110, 560, 150, BLUE, {w: 5}), line(80, 40, 560, 25, BLUE, {w: 5}), dot(300, 75, AMBER, 11), t(330, 72, 'query', {b: 1, z: 20, a: 'start'}), q(180, 92, 440, 70, arrow(300, 88, 300, 124, GREEN), t(480, 124, 'this edge', {b: 1, z: 20, c: GREEN}))],
  },
  'event-order': {
    hook: 'First look, then ask, then remove, then add.',
    draw: (p) => p.rows([['vertical edges and questions', 'first', 'good'], ['edges that end (DEL)', 'then', 'good'], ['edges that start (ADD)', 'last', 'good']], {m: 0, z: 20, lw: 340}),
  },
  'active-set': {
    hook: 'A sorted tree: who is just below me?',
    draw: ({q, chain}) => [chain([['edges now\nactive', 'info', 0, {z: 21}], ['balanced tree,\nbottom to top', 'good', 1, {z: 21}], ['O(log n)', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'outer-face': {
    hook: 'Nothing below: you are outside.',
    draw: ({q}) => [box(200, 40, 240, 100, 'polygon', 'info', {z: 22}), dot(520, 90, AMBER, 11), t(520, 65, 'query', {b: 1, z: 19}), line(520, 105, 520, 225, GRAY, {d: 1}), q(200, 165, 300, 60, box(200, 165, 300, 60, 'no edge below: outside', 'good', {z: 21}))],
  },
};
