import {t, box, line, arrow, dot, GREEN, BLUE} from '../kit.js';

export default {
  'template-t': {
    hook: 'T is an empty box label: write any type on it.',
    draw: ({q}) => [box(210, 20, 220, 65, 'Box<T>', 'info', {m: 1, z: 25}), q(20, 95, 600, 130, ...['int', 'string', 'Dog'].flatMap((s, i) => [arrow(320, 98, 120 + i * 200, 148), box(35 + i * 200, 155, 170, 60, `Box<${s}>`, 'good', {m: 1, z: 20})]))],
  },
  'specialization': {
    hook: 'One type gets its own suit.',
    draw: (p) => p.rows([['describe<T>', 'the general version', 'info'], ['describe<bool>', 'a custom version', 'good']], {z: 21}),
  },
  'vector-template': {
    hook: 'vector<…>: fill in the type.',
    draw: (p) => p.rows([['vector<int>', '1, 2, 3', 'info'], ['vector<string>', '"a", "b"', 'info'], ['vector itself', 'a class template', 'good']], {z: 21}),
  },
  'stl': {
    hook: 'STL: boxes, walkers and workers.',
    draw: (p) => p.rows([['vector, map', 'containers', 'good'], ['begin(), end()', 'iterators', 'good'], ['sort, find', 'algorithms', 'good']], {z: 21}),
  },
  'iterator': {
    hook: 'An iterator is a finger on the list.',
    draw: ({q, cells}) => [cells(['3', '1', '4', '1', '5'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'like a pointer: ++it moves, *it reads', 'good', {z: 21}))],
  },
  'end-iterator': {
    hook: 'end() stands behind the last one.',
    draw: ({q, cells}) => [cells(['3', '1', '4', '1'], {y: 60, w: 440, h: 65, idx: false}), t(75, 175, 'begin()', {m: 1, b: 1, z: 19}), arrow(75, 158, 75, 130), q(235, 55, 385, 160, box(465, 60, 104, 65, '', 'plain'), arrow(517, 158, 517, 130, GREEN), t(517, 175, 'end()', {m: 1, b: 1, z: 20, c: GREEN}), t(517, 203, 'one past the last', {z: 18}))],
  },
  'sort-iterators': {
    hook: 'From here to there.',
    draw: ({q}) => [t(320, 38, 'sort(v.begin(), v.end())', {b: 1, z: 21, w: 600, m: 1}), q(40, 92, 560, 100, box(40, 92, 560, 100, 'two iterators: a start and a stop', 'good', {z: 23}))],
  },
  'lambda': {
    hook: 'A function without a name, written on the spot.',
    draw: ({q, term}) => [term(20, 48, 600, 88, ['sort(v.begin(), v.end(),', '  {?|[](int a, int b) { return a > b; }});'], {z: 20}), q(20, 172, 600, 60, box(20, 172, 600, 60, 'no name needed', 'good', {z: 21}))],
  },
  'priority-queue': {
    hook: 'The most important one is always on top.',
    draw: ({q}) => [t(110, 40, 'push 3, 9, 5', {b: 1, z: 20}), q(180, 25, 260, 200, dot(310, 55, GREEN, 26), t(310, 63, '9', {b: 1, z: 22, c: '#fff'}), line(292, 78, 240, 135), line(328, 78, 380, 135), dot(235, 155, BLUE, 26), t(235, 163, '3', {b: 1, z: 22, c: '#fff'}), dot(385, 155, BLUE, 26), t(385, 163, '5', {b: 1, z: 22, c: '#fff'})), q(460, 80, 160, 90, box(460, 80, 160, 90, 'a heap:\ntop() = 9', 'good', {z: 21}))],
  },
};
