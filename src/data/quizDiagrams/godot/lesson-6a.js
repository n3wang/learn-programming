import {t} from '../kit.js';

export default {
  'character-body': {
    hook: 'A hero that your code moves.',
    draw: (p) => p.rows([['your code moves it', 'CharacterBody2D', 'good'], ['physics moves it', 'RigidBody2D', 'info']], {m: 0}),
  },
  'static-wall': {
    hook: 'Static: it stands still.',
    draw: ({q, chain}) => [chain([['a wall', 'info', 0, {z: 21}], ['never moves', 'gray', 0, {z: 21}], ['StaticBody2D', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'move-and-slide': {
    hook: 'A small step for each frame.',
    draw: ({q, chain}) => [t(320, 38, 'move_and_slide()', {b: 1, z: 21, w: 600, m: 1}), chain([['position', 'info', 0, {z: 21}], ['+ velocity\n× delta', 'good', 1, {z: 21}], ['stop on\nthe floor', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
};
