import {t, box, line, arrow, curve, dot, GREEN, BLUE} from '../kit.js';

export default {
  'robbins': {
    hook: 'No bridge: you can always come home.',
    draw: ({q}) => [line(80, 60, 200, 60), line(200, 60, 140, 170), line(140, 170, 80, 60), ...[[80, 60], [200, 60], [140, 170]].map(([x, y]) => dot(x, y, BLUE, 13)), line(390, 110, 550, 110), dot(390, 110, BLUE, 13), dot(550, 110, BLUE, 13), t(470, 90, 'bridge', {b: 1, z: 19}), q(40, 190, 230, 45, box(40, 190, 230, 45, 'works', 'good', {z: 21})), q(360, 160, 230, 75, box(360, 160, 230, 75, 'one way only:\nimpossible', 'bad', {z: 20}))],
  },
  'tree-edges-down': {
    hook: 'Tree edges go down from the root.',
    draw: ({q}) => [box(255, 20, 130, 55, 'root', 'info', {z: 20}), box(120, 160, 130, 55, 'a', 'gray', {z: 20}), box(390, 160, 130, 55, 'b', 'gray', {z: 20}), q(130, 85, 380, 68, arrow(290, 82, 200, 152, GREEN), arrow(350, 82, 440, 152, GREEN))],
  },
  'back-edges-up': {
    hook: 'The other edges go up again.',
    draw: ({q}) => [box(100, 20, 130, 50, 'root', 'info', {z: 20}), arrow(165, 74, 165, 102), box(100, 106, 130, 50, 'a', 'gray', {z: 20}), arrow(165, 160, 165, 186), box(100, 190, 130, 50, 'b', 'gray', {z: 20}), q(240, 20, 380, 220, curve('M235 215C360 215 360 45 240 45', GREEN), box(370, 90, 240, 80, 'up to an ancestor', 'good', {z: 22}))],
  },
  'min-scc': {
    hook: 'Every bridge cuts one more piece off.',
    draw: (p) => p.rows([['1 component, 0 bridges', '1 SCC', 'info'], ['1 component, 2 bridges', '1 + 2 = 3 SCCs', 'good']], {m: 0, z: 21}),
  },
};
