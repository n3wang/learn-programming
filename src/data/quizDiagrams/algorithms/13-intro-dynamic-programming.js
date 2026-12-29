import {t, box, line, arrow, GREEN} from '../kit.js';

export default {
  'memoization': {
    hook: 'Write the answer down, look it up next time.',
    draw: ({q, chain}) => [chain([['f(30)', 'info', 0, {m: 1, z: 21}], ['in the notes?\nyes: read it', 'good', 1, {z: 21}], ['no: compute\nand write', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'fib-slow': {
    hook: 'The same question, asked again and again.',
    draw: ({q}) => [t(320, 38, 'f(5)', {m: 1, b: 1, z: 21}), line(300, 45, 180, 85), line(340, 45, 460, 85), t(180, 108, 'f(4)', {m: 1, b: 1, z: 21}), t(460, 108, 'f(3)', {m: 1, b: 1, z: 21}), line(165, 115, 100, 150), line(195, 115, 260, 150), t(260, 172, 'f(2)', {m: 1, b: 1, z: 21}), t(100, 172, 'f(3)', {m: 1, b: 1, z: 21}), q(400, 135, 220, 90, box(400, 135, 220, 90, 'f(3) twice,\nf(2) three times …', 'bad', {z: 20}))],
  },
  'memo-linear': {
    hook: 'n boxes, each filled once.',
    draw: ({q, cells}) => [t(320, 38, 'memo', {b: 1, z: 21, w: 600}), cells(['0', '1', '1', '2', '3', '5', '8'], {y: 72, h: 64}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'each box once: O(n)', 'good', {z: 21}))],
  },
  'memo-map': {
    hook: 'A tree map takes log n for each look.',
    draw: (p) => p.rows([['array', 'n × O(1) = O(n)', 'info'], ['map<int,int>', 'n × O(log n) = O(n log n)', 'good']], {z: 19, lw: 230}),
  },
  'bottom-up': {
    hook: 'Start from the ground, build up.',
    draw: ({q, cells}) => [t(320, 40, 'fib table', {b: 1, z: 20}), cells(['0', '1', '1', '2', '3', '5'], {y: 80, idx: true}), q(20, 155, 600, 75, arrow(40, 175, 600, 175, GREEN), t(320, 215, 'base cases first, then up to n', {b: 1, z: 21, c: GREEN}))],
  },
  'rolling-memory': {
    hook: 'Only the last two are needed.',
    draw: ({q, cells}) => [cells(['·', '·', '·', '13', '21', '34'], {y: 55, h: 64, hide: [5], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'keep 2 numbers: O(1) memory', 'good', {z: 21}))],
  },
  'top-down-bottom-up': {
    hook: 'Two roads, the same answer.',
    draw: (p) => p.rows([['from n down, with notes', 'top-down', 'info'], ['from 0 up, with a table', 'bottom-up', 'info'], ['both', 'the same recurrence', 'good']], {m: 0, z: 21}),
  },
  'dp-slogan': {
    hook: 'Do not do the same work twice.',
    draw: ({q, chain}) => [chain([['solved once', 'info', 0, {z: 21}], ['saved', 'good', 1, {z: 21}], ['used again', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};
