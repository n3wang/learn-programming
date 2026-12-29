import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'return-value': {
    hook: 'f() turns into its return value.',
    draw: ({q}) => [t(320, 50, 'print( f() + 3 )', {m: 1, b: 1, z: 26}), arrow(300, 65, 200, 98), box(120, 105, 120, 80, '2', 'info', {m: 1, z: 30}), t(270, 158, '+', {b: 1, z: 34}), box(300, 105, 100, 80, '3', 'info', {m: 1, z: 30}), t(430, 158, '=', {b: 1, z: 34}), q(460, 105, 140, 80, box(460, 105, 140, 80, '5', 'good', {m: 1, z: 34}))],
  },
  'no-return': {
    hook: 'Say nothing, and Python answers None.',
    draw: (p) => p.rows([['def f(): return 2', '2', 'gray', ''], ['def f(): x = 2', 'None', 'good']], {rm: 1, z: 22, heads: ['function', 'f() gives']}),
  },
  'default-argument': {
    hook: 'Leave it out and the default steps in.',
    draw: (p) => p.rows([['greet("Ada", "?")', 'Ada?', 'gray', ''], ['greet("Ada")', 'Ada!', 'good']], {rm: 1, z: 24, heads: ['def greet(name, p="!")', 'returns']}),
  },
  'local-scope': {
    hook: 'What is made in the function stays in the function.',
    draw: ({q}) => [box(30, 40, 270, 170, '', 'info'), t(165, 80, 'def f():', {m: 1, b: 1, z: 22}), box(85, 105, 160, 70, 'x = 5', 'plain', {m: 1, z: 24}), box(440, 95, 180, 80, 'print(x)', 'gray', {m: 1, z: 23}), arrow(436, 135, 306, 135, GRAY, {d: 1}), q(325, 95, 95, 80, cross(372, 135, 26)), q(420, 185, 210, 42, t(530, 212, 'NameError', {m: 1, b: 1, z: 22, c: RED}))],
  },
};
