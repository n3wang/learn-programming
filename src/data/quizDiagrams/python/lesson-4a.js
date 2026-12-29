import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'equal-true': {
    hook: '== is a question: are they the same?',
    draw: ({q}) => [box(60, 80, 110, 90, '2', 'info', {m: 1, z: 36}), t(225, 140, '==', {m: 1, b: 1, z: 36}), box(280, 80, 110, 90, '2', 'info', {m: 1, z: 36}), arrow(400, 125, 443, 125), q(450, 80, 160, 90, box(450, 80, 160, 90, 'True', 'good', {m: 1, z: 30}))],
  },
  'not-equal-false': {
    hook: '!= asks: are they different? Here they are not.',
    draw: ({q}) => [box(60, 80, 110, 90, '4', 'info', {m: 1, z: 36}), t(225, 140, '!=', {m: 1, b: 1, z: 36}), box(280, 80, 110, 90, '4', 'info', {m: 1, z: 36}), arrow(400, 125, 443, 125), q(450, 80, 160, 90, box(450, 80, 160, 90, 'False', 'bad', {m: 1, z: 30}))],
  },
  'greater-equal': {
    hook: '>= has an "equal" in it. A tie counts.',
    draw: (p) => p.rows([['5 > 5', 'False', 'gray', ''], ['5 >= 5', 'True', 'good']], {rm: 1, z: 30}),
  },
  'or-true': {
    hook: 'or: one yes is enough.',
    draw: (p) => p.rows([['True or False', 'True', 'good'], ['False or False', 'False', 'gray', '']], {rm: 1, z: 25}),
  },
};
