import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'list-index': {
    hook: 'Index 1 is the second one. Counting starts at 0.',
    draw: ({cells, q}) => [cells(['apple', 'banana', 'cherry'], {y: 55, h: 80, hit: [1]}), t(200, 200, 'fruits[1]', {m: 1, b: 1, z: 24}), arrow(280, 193, 333, 193), q(340, 162, 200, 62, box(340, 162, 200, 62, '"banana"', 'good', {m: 1, z: 24}))],
  },
  'len-empty': {
    hook: 'An empty bag has 0 things in it.',
    draw: (p) => p.rows([['len(["a", "b"])', '2', 'gray', ''], ['len([])', '0', 'good']], {rm: 1, z: 25}),
  },
  'append-end': {
    hook: 'append joins the back of the line.',
    draw: ({q, cells}) => [t(320, 42, 'nums.append(3)', {m: 1, b: 1, z: 24}), cells(['1', '2'], {x: 60, y: 90, w: 340, h: 85, idx: false}), q(405, 90, 164, 85, box(405, 90, 164, 85, '3', 'good', {m: 1, z: 26})), q(400, 185, 175, 42, t(487, 215, 'at the end', {b: 1, z: 20, c: GREEN}))],
  },
  'for-each-loop': {
    hook: 'for x in xs hands you the thing itself, no number needed.',
    draw: (p) => p.rows([['for i in range(len(xs)):', 'i = 0, 1, 2\nneeds xs[i]', 'gray'], ['for x in xs:', 'x = the value itself', 'good']], {lw: 330}),
  },
};
