import {t, box, line, curve, dot, GRAY, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'welzl-time': {
    hook: 'Shuffle first, and it is linear.',
    draw: (p) => p.rows([['random order', 'expected O(n)', 'good'], ['bad order', 'up to O(n³)', 'gray']], {m: 0, z: 23}),
  },
  'two-point-circle': {
    hook: 'Two points: the line between is the diameter.',
    draw: ({q}) => [curve('M410 125A90 90 0 1 1 230 125A90 90 0 1 1 410 125', GRAY, {plain: 1, d: 1}), dot(230, 125, BLUE, 10), dot(410, 125, BLUE, 10), t(205, 131, 'a', {b: 1, z: 21}), t(436, 131, 'b', {b: 1, z: 21}), q(245, 90, 150, 70, line(240, 125, 400, 125, GREEN, {w: 5}), t(320, 112, 'diameter', {b: 1, z: 20, c: GREEN}))],
  },
  'inside-diameter': {
    hook: 'Inside, the angle is 90° or more.',
    draw: ({q}) => [dot(120, 170, BLUE, 9), dot(380, 170, BLUE, 9), t(100, 200, 'a', {b: 1, z: 21}), t(400, 200, 'b', {b: 1, z: 21}), dot(250, 100, AMBER, 9), t(250, 80, 'z', {b: 1, z: 21}), line(250, 100, 120, 170, GRAY), line(250, 100, 380, 170, GRAY), q(420, 70, 200, 100, box(420, 70, 200, 100, '≥ 90°:\nreal part ≤ 0', 'good', {z: 21})), q(200, 180, 110, 50, t(255, 212, 'inside', {b: 1, z: 21, c: GREEN}))],
  },
  'exact-predicates': {
    hook: 'Points are exact. A center has rounding.',
    draw: (p) => p.rows([['center + radius', 'rounding errors', 'bad'], ['2 or 3 points', 'exact integers', 'good', 'b']], {m: 0, z: 22}),
  },
};
