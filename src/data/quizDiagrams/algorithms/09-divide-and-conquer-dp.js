import {t, box, line, arrow, RED, GREEN} from '../kit.js';

export default {
  'naive-layered': {
    hook: 'm rows × n cells × n choices.',
    draw: ({q, chain}) => [chain([['m rows', 'info', 0, {z: 21}], ['n cells', 'info', 0, {z: 21}], ['n choices\nof k', 'info', 0, {z: 21}], ['O(m n²)', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'monotone-opt': {
    hook: 'The best k never goes back.',
    draw: ({q, cells}) => [t(320, 38, 'best k for j = 1, 2, 3, 4, 5', {b: 1, z: 21, w: 600}), cells(['1', '1', '2', '4', '4'], {y: 72, h: 64, hide: [0, 1, 2, 3, 4], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'opt(i, j) ≤ opt(i, j+1)', 'good', {m: 1, z: 21}))],
  },
  'dc-time': {
    hook: 'n² becomes n log n in each row.',
    draw: (p) => p.rows([['look at every k', 'O(m n²)', 'gray'], ['opt only grows', 'O(m n log n)', 'good']], {m: 0, z: 22}),
  },
  'split-opt': {
    hook: 'The middle knows: small ones left, big ones right.',
    draw: ({q}) => [box(230, 30, 180, 65, 'mid: opt = 6', 'info', {z: 21}), arrow(250, 100, 170, 142), arrow(390, 100, 470, 142), q(40, 148, 260, 75, box(40, 148, 260, 75, 'left: k ≤ 6', 'good', {z: 22})), q(340, 148, 260, 75, box(340, 148, 260, 75, 'right: k ≥ 6', 'good', {z: 22}))],
  },
  'quadrangle': {
    hook: 'Crossing costs less than nesting.',
    draw: ({q}) => [t(320, 34, 'a ≤ b ≤ c ≤ d', {m: 1, b: 1, z: 20}), q(20, 50, 600, 180, line(60, 90, 240, 90, GREEN, {w: 6}), line(120, 115, 300, 115, GREEN, {w: 6}), t(180, 150, 'C(a,c) + C(b,d)', {m: 1, z: 19}), t(330, 110, '≤', {b: 1, z: 34}), line(360, 90, 600, 90, RED, {w: 6}), line(420, 115, 540, 115, RED, {w: 6}), t(480, 150, 'C(a,d) + C(b,c)', {m: 1, z: 19}), t(180, 205, 'crossing', {b: 1, z: 20, c: GREEN}), t(480, 205, 'nested', {b: 1, z: 20, c: RED}))],
  },
  'dc-vs-cht': {
    hook: 'Two keys, often the same door.',
    draw: (p) => p.rows([['C is a line: kx + b', 'convex hull trick', 'info'], ['opt only grows', 'divide and conquer', 'info'], ['often', 'both work', 'good']], {m: 0, z: 20}),
  },
  'first-call': {
    hook: 'Begin with everything: all j, all k.',
    draw: ({q}) => [t(320, 45, 'compute(l, r, optl, optr)', {m: 1, b: 1, z: 22}), q(60, 85, 520, 100, box(60, 85, 520, 100, 'compute(0, n−1, 0, n−1)', 'good', {m: 1, z: 25}))],
  },
  'level-work': {
    hook: 'The k-ranges only touch at the ends.',
    draw: ({q}) => [t(320, 34, 'one level: 4 ranges of k', {b: 1, z: 20}), ...[[40, 110], [150, 200], [350, 70], [420, 180]].map(([x, w], i) => box(x, 60 + (i % 2) * 48, w, 40, `k ${i + 1}`, 'info', {z: 17})), q(100, 165, 440, 60, box(100, 165, 440, 60, 'together about n', 'good', {z: 23}))],
  },
};
