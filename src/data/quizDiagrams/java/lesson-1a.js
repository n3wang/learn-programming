import {t} from '../kit.js';

export default {
  'subtract': {
    hook: 'Right side first, then store it in the box.',
    draw: ({q, chain}) => [t(320, 38, 'int result = 20 - 10;', {b: 1, z: 21, w: 600, m: 1}), chain([['20 - 10', 'info', 0, {m: 1, z: 21}], ['result = 10', 'good', 1, {m: 1, z: 21}]], {y: 105, h: 80})],
  },
  'assign-equals': {
    hook: '= is an arrow to the left: put it in the box.',
    draw: ({q, chain}) => [t(320, 38, 'int sum = 20 + 10;', {b: 1, z: 21, w: 600, m: 1}), chain([['20 + 10', 'info', 0, {m: 1, z: 21}], ['30', 'gray', 0, {m: 1, z: 21}], ['stored in sum', 'good', 1, {z: 21}]], {y: 105, h: 80, gap: 60})],
  },
  'string-plus-plus': {
    hook: 'Once it is text, everything after it is glued on.',
    draw: ({q, chain}) => [chain([['"Score:\n" + 5', 'info', 0, {m: 1, z: 21}], ['"Score:\n5"', 'warn', 1, {m: 1, z: 21}], ['+ 5', 'gray', 0, {m: 1, z: 21}], ['"Score:\n55"', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'concat-int': {
    hook: '+ glues text and number together.',
    draw: ({q, chain}) => [t(320, 38, 'int age = 12;', {b: 1, z: 21, w: 600, m: 1}), chain([['"Age: " + age', 'info', 0, {m: 1, z: 21}], ['"Age: 12"', 'good', 1, {m: 1, z: 21}]], {y: 105, h: 80})],
  },
};
