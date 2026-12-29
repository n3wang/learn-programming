import {t, box} from '../kit.js';

export default {
  'one-swap': {
    hook: 'Second best: change just one edge.',
    draw: ({q, chain}) => [chain([['MST', 'info', 0, {z: 21}], ['+ 1 new\nedge', 'good', 1, {z: 21}], ['− 1 old\nedge', 'good', 1, {z: 21}], ['second\nbest', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'heaviest-on-cycle': {
    hook: 'Throw out the heaviest of the ring.',
    draw: ({q, cells}) => [t(320, 38, 'new edge: 9, ring in the MST:', {b: 1, z: 21, w: 600}), cells(['3', '8', '5', '2'], {y: 72, h: 64, hit: [1], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'take out 8: only 1 more', 'good', {z: 21}))],
  },
  'exclude-each': {
    hook: 'V − 1 times Kruskal.',
    draw: ({q, chain}) => [chain([['V − 1 MST edges', 'info', 0, {z: 21}], ['× one Kruskal\nO(E)', 'gray', 0, {z: 21}], ['O(V E)', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'lca-approach': {
    hook: 'For each new edge: jump up the tree.',
    draw: ({q, chain}) => [chain([['E edges', 'info', 0, {z: 21}], ['× path maximum\nlog V', 'gray', 0, {z: 21}], ['O(E log V)', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
};
