import {t, box, arrow, GREEN} from '../kit.js';

export default {
  'parameter': {
    hook: 'Parameter: the empty Parking place. Argument: the car.',
    draw: (p) => p.rows([['square(int n)', 'n: parameter', 'good'], ['square(4)', '4: argument', 'info']], {z: 22}),
  },
  'void-return': {
    hook: 'void: you may leave, but with empty hands.',
    draw: (p) => p.rows([['return 5;', 'not allowed', 'bad'], ['return;', 'leave early: fine', 'good']], {heads: ['inside a void method', ''], z: 23}),
  },
  'same-class-call': {
    hook: 'Neighbors in the same class just shout.',
    draw: ({q}) => [box(20, 20, 600, 210, '', 'plain'), t(40, 50, 'class Main', {a: 'start', m: 1, b: 1, z: 20}), box(45, 85, 200, 80, 'describe(n)', 'info', {m: 1, z: 21}), q(255, 70, 160, 110, arrow(255, 125, 408, 125, GREEN), t(330, 105, 'isEven(n)', {m: 1, b: 1, z: 19, c: GREEN}), t(330, 160, 'direct call', {z: 18})), box(420, 85, 180, 80, 'isEven(n)', 'info', {m: 1, z: 21})],
  },
  'local-copy': {
    hook: 'The method gets a photocopy. Draw on it all you like.',
    draw: (p) => p.rows([['square(5): n = 5', 'a copy', 'info'], ['n = 100', 'only the copy', 'warn'], ['the caller\'s 5', 'still 5', 'good']], {z: 21, m: 0}),
  },
};
