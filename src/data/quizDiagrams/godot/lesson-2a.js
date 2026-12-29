import {box} from '../kit.js';

export default {
  'int-variable': {
    hook: 'var, name, type, value.',
    draw: ({q, term}) => [term(20, 98, 600, 54, ['{?|var} n{?|: int} = 3'], {z: 20})],
  },
  'print-five': {
    hook: 'Two plus three.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['var a = 2', 'var b = a + 3', 'print(b)'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, '5', 'good', {m: 1, z: 21}))],
  },
  'minus-equals': {
    hook: 'Take four away.',
    draw: ({q, chain}) => [chain([['hp = 10', 'info', 0, {z: 21}], ['hp -= 4', 'gray', 0, {z: 21}], ['hp = 6', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};
