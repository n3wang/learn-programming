import {t} from '../kit.js';

export default {
  'area-detects': {
    hook: 'A light beam, not a wall.',
    draw: (p) => p.rows([['StaticBody2D', 'stops you', 'info'], ['Area2D', 'sees you go in and out', 'good']], {m: 0}),
  },
  'mask-layer-zero': {
    hook: 'I do not look for you.',
    draw: ({rows}) => [t(320, 32, 'A.mask & B.layer', {b: 1, z: 19, w: 600, m: 1}), rows([['0', 'they never meet', 'good'], ['not 0', 'they can meet', 'info']], {heads: ['', ''], m: 0})],
  },
  'hurtbox-area': {
    hook: 'You run through a coin, not into it.',
    draw: ({q, chain}) => [chain([['coin, hurtbox', 'info', 0, {z: 21}], ['Area2D', 'good', 1, {z: 21}], ['"touched!"', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};
