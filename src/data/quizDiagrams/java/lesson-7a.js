import {t, box, BLUE} from '../kit.js';

export default {
  'nested-count': {
    hook: 'Rows times columns.',
    draw: ({q}) => [t(20, 40, 'row 1..4, col 1..2', {a: 'start', m: 1, b: 1, z: 20}), q(20, 60, 300, 165, ...[0, 1, 2, 3].flatMap((r) => [0, 1].map((c) => t(110 + c * 90, 95 + r * 40, '*', {b: 1, z: 36, c: BLUE})))), q(360, 90, 260, 90, box(360, 90, 260, 90, '4 × 2 = 8', 'good', {z: 28}))],
  },
  'fresh-col': {
    hook: 'New row, back to the left margin, like a typewriter.',
    draw: (p) => p.rows([['row 1', 'col 1, 2, 3', 'info', ''], ['row 2', 'col 1, 2, 3 again', 'good'], ['row 3', 'col 1, 2, 3 again', 'good']], {z: 22, m: 0}),
  },
  'triangle-condition': {
    hook: 'Row 3 gets 3 stars, so the limit is row.',
    draw: ({q}) => [...[1, 2, 3, 4, 5].map((n) => t(40, 20 + n * 40, 'row ' + n, {a: 'start', z: 18}) + t(120, 24 + n * 40, '* '.repeat(n), {a: 'start', b: 1, m: 1, z: 24, c: BLUE})), q(360, 80, 260, 90, box(360, 80, 260, 90, 'col <= row', 'good', {m: 1, z: 27}))],
  },
  'missing-println': {
    hook: 'println is the Enter key.',
    draw: (p) => p.rows([['with println()', '*\n**\n***', 'gray'], ['without', '******', 'good']], {m: 1, rm: 1, z: 22}),
  },
};
