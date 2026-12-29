import {box} from '../kit.js';

export default {
  'join-vs-merge': {
    hook: 'Some, or all together.',
    draw: (p) => p.rows([['merge', 'goes on when\none is there', 'info'], ['join', 'waits until\nall are there', 'good']], {m: 0}),
  },
  'join-cost': {
    hook: 'Wait for the last one.',
    draw: ({q, cells}) => [cells(['1 min', '1 min', '9 min', '1 min'], {y: 55, h: 64, hit: [2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the next step starts after 9', 'bad', {z: 21}))],
  },
  'reduce-vs-join': {
    hook: 'Count as they come.',
    draw: (p) => p.rows([['join', 'waits for all', 'info'], ['reduce', 'starts early,\nmakes fewer', 'good']], {m: 0}),
  },
  'reduce-tree': {
    hook: 'Two in, one out, same kind.',
    draw: ({q, chain}) => [chain([['3, 4, 5, 6', 'info', 0, {z: 21}], ['7, 11', 'good', 1, {z: 21}], ['18', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'out looks like in', 'good', {z: 21}))],
  },
  'join-before-delete': {
    hook: 'Burn the original last.',
    draw: ({q, chain}) => [chain([['blur all', 'info', 0, {z: 21}], ['join: all done?', 'good', 1, {z: 21}], ['delete\noriginals', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'if it fails: start again', 'good', {z: 21}))],
  },
  'reuse-containers': {
    hook: 'One blur for faces and plates.',
    draw: (p) => p.rows([['faces', 'find face → blur', 'info'], ['cars', 'find plate →\nthe same blur', 'good']], {m: 0}),
  },
};
