import {t, box, arrow} from '../kit.js';

export default {
  'mpm-time': {
    hook: 'V phases × V² = V³.',
    draw: ({q, chain}) => [chain([['≤ V phases', 'info', 0, {z: 21}], ['V² work each', 'info', 0, {z: 21}], ['O(V³)', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'potential': {
    hook: 'The smaller door decides.',
    draw: ({q}) => [t(130, 60, 'in: 7', {b: 1, z: 22}), arrow(60, 110, 235, 110), box(240, 70, 160, 80, 'v', 'info', {m: 1, z: 26}), arrow(405, 110, 580, 110), t(500, 60, 'out: 4', {b: 1, z: 22}), q(120, 170, 400, 55, box(120, 170, 400, 55, 'p(v) = min(7, 4) = 4', 'good', {m: 1, z: 22}))],
  },
  'reference-node': {
    hook: 'Start with the weakest.',
    draw: ({q, cells}) => [cells(['p=6', 'p=9', 'p=2', 'p=5'], {y: 55, h: 64, hit: [2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the smallest potential: push 2 through it', 'good', {z: 21}))],
  },
  'mpm-vs-dinic': {
    hook: 'Same floors, another way to fill them.',
    draw: (p) => p.rows([['BFS levels', 'both', 'info'], ['Dinic', 'finds paths with DFS', 'info'], ['MPM', 'pushes through the weakest node', 'good']], {m: 0, z: 20, lw: 210}),
  },
};
