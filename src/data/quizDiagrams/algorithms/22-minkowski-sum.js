import {t, box, line, AMBER} from '../kit.js';

export default {
  'minkowski-size': {
    hook: 'The edges of both, put in one ring.',
    draw: ({q}) => [box(30, 70, 110, 110, 'P: 4', 'info', {z: 22}), t(175, 135, '+', {b: 1, z: 34}), line(210, 180, 330, 180, AMBER, {w: 5}), line(330, 180, 270, 70, AMBER, {w: 5}), line(270, 70, 210, 180, AMBER, {w: 5}), t(270, 160, 'Q: 3', {b: 1, z: 20}), t(375, 135, '=', {b: 1, z: 34}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'at most\n4 + 3 = 7 edges', 'good', {z: 21}))],
  },
  'minkowski-angle': {
    hook: 'Sort the edges like the hand of a clock.',
    draw: ({q, chain}) => [chain([['edges of P', 'info', 0, {z: 21}], ['edges of Q', 'info', 0, {z: 21}], ['one list,\nsorted by angle', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'minkowski-cross': {
    hook: 'Cross tells who turns first, without rounding.',
    draw: (p) => p.rows([['atan2', 'rounding', 'bad'], ['sign of the cross product', 'exact', 'good', 'b']], {m: 0, z: 22}),
  },
  'minkowski-distance': {
    hook: 'Distance of two = distance from 0 to one.',
    draw: ({q, chain}) => [t(320, 38, 'dist(P, Q)', {b: 1, z: 21, w: 600, m: 1}), chain([['P + (−Q)', 'good', 1, {m: 1, z: 21}], ['distance\nto point 0', 'info', 0, {z: 21}]], {y: 105, h: 80})],
  },
};
