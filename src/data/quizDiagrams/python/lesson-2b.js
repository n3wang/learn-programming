import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'string-concat': {
    hook: '+ is glue. It adds no space.',
    draw: ({q}) => [box(30, 40, 200, 70, '"Agent"', 'info', {m: 1, z: 25}), t(270, 88, '+', {b: 1, z: 36}), box(310, 40, 160, 70, '"007"', 'info', {m: 1, z: 25}), arrow(250, 115, 250, 148), q(100, 155, 300, 70, box(100, 155, 300, 70, 'Agent007', 'good', {m: 1, z: 30}))],
  },
  'str-number': {
    hook: 'Text only glues to text. str() turns 12 into text.',
    draw: (p) => p.rows([['"You have " + 12', 'TypeError', 'bad'], ['"You have " + str(12)', 'You have 12', 'good', '']], {rm: 1}),
  },
  'int-leading-zeros': {
    hook: 'A number has no zeros in front.',
    draw: ({q}) => [box(30, 80, 180, 90, '"007"\ntext', 'info', {m: 1, z: 25}), arrow(216, 125, 383, 125), t(300, 110, 'int( )', {m: 1, b: 1, z: 22}), q(390, 80, 220, 90, box(390, 80, 220, 90, '7\na number', 'good', {m: 1, z: 26}))],
  },
  'abs-value': {
    hook: 'abs = how far from zero. Distance is never negative.',
    draw: ({q}) => [line(40, 170, 600, 170, INK, {w: 3}), ...[[80, '-9'], [320, '0'], [560, '9']].flatMap(([x, s]) => [line(x, 160, x, 180, INK, {w: 3}), t(x, 210, s, {m: 1, b: 1, z: 22})]), arrow(320, 130, 86, 130, GREEN), t(320, 45, 'abs(-9)', {m: 1, b: 1, z: 24}), q(140, 75, 130, 48, t(205, 110, '9 steps', {b: 1, z: 24, c: GREEN}))],
  },
};
