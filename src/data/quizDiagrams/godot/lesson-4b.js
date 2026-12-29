import {box} from '../kit.js';

export default {
  'return-back': {
    hook: 'The waiter brings it back.',
    draw: ({q, chain}) => [chain([['you call\nadd(2, 3)', 'info', 0, {z: 21}], ['add', 'gray', 0, {z: 21}], ['return: 5\ncomes to you', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'print-add': {
    hook: 'Put 2 and 3 in, get the sum.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['func add(a: int, b: int) -> int:', '    return a + b', 'print(add(2, 3))'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, '5', 'good', {m: 1, z: 21}))],
  },
  'typed-function': {
    hook: 'func, name, what goes in, what comes out.',
    draw: ({q, term}) => [term(20, 98, 600, 54, ['{?|func} hit(hp{?|: int}) {?|-> int}:'], {z: 20})],
  },
};
