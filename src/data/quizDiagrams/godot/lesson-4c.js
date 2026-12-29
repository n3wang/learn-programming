import {t, box} from '../kit.js';

export default {
  'new-instance': {
    hook: '.new() makes a new hero.',
    draw: ({q, chain}) => [chain([['class Hero', 'info', 0, {z: 21}], ['Hero.new()', 'good', 1, {m: 1, z: 21}], ['one hero', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'two-heroes': {
    hook: 'Two heroes, two hearts.',
    draw: (p) => p.rows([['a.hp = 1', 'a has 1', 'info'], ['b.hp', 'still 20', 'good']], {m: 0}),
  },
  'dict-field': {
    hook: 'A dot, or a string in brackets.',
    draw: ({q}) => [t(320, 38, 'd = {"hp": 9}', {b: 1, z: 21, w: 600, m: 1}), q(40, 60, 560, 75, box(40, 60, 560, 75, 'd.hp', 'good', {m: 1, z: 23})), q(40, 149, 560, 75, box(40, 149, 560, 75, 'd["hp"]', 'good', {m: 1, z: 23}))],
  },
};
