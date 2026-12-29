import {t, box} from '../kit.js';

export default {
  'eighty-twenty': {
    hook: '20% of the code eats 80% of the time.',
    draw: ({q}) => [t(320, 34, 'the code', {b: 1, z: 19}), box(20, 45, 120, 50, '20%', 'bad', {z: 21}), box(140, 45, 480, 50, '80%', 'gray', {z: 21}), q(20, 110, 600, 80, t(320, 128, 'the time', {b: 1, z: 19}), box(20, 138, 480, 50, '80%', 'bad', {z: 21}), box(500, 138, 120, 50, '20%', 'gray', {z: 21})), q(120, 200, 400, 40, box(120, 200, 400, 40, 'find it with a profiler', 'good', {z: 20}))],
  },
  'lazy-evaluation': {
    hook: 'Do not cook until somebody is hungry.',
    draw: ({q, chain}) => [chain([['ask for\nit later', 'info', 0, {z: 21}], ['nobody asks', 'gray', 0, {z: 21}], ['work never done', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'mutable-cache': {
    hook: 'mutable: this one does not count.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['int size() const {', '  cached_ = count(); }', '{?|mutable} int cached_;'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'may change in\na const method', 'good', {z: 21}))],
  },
  'vector-doubles': {
    hook: 'Move to a house twice as big, and move less often.',
    draw: (p) => p.rows([['grow by 1', 'n pushes: O(n²) copies', 'bad'], ['grow × 2', 'n pushes: O(n),\nO(1) each', 'good']], {m: 0, z: 21}),
  },
  'temporary-literal': {
    hook: 'The type does not fit, so a helper appears.',
    draw: (p) => p.rows([['f(s), s is a string', 'no temporary', 'gray', ''], ['f("hi")', 'a temporary string', 'good']], {heads: ['void f(const string& s)', ''], z: 22}),
  },
  'return-by-value': {
    hook: 'Give the thing, not the address of an empty house.',
    draw: (p) => p.rows([['& to a local', 'dangles', 'bad'], ['& to a static', 'a*b == c*d always true', 'bad'], ['new …', 'leak', 'bad'], ['by value', 'right, no copy', 'good', 'b']], {m: 0, z: 19}),
  },
  'auto-copy-loop': {
    hook: 'auto copies, const auto& looks.',
    draw: (p) => p.rows([['for (auto s : names)', 'copies every string', 'bad'], ['for (const auto& s : names)', 'reads in place', 'good']], {lw: 340, z: 20}),
  },
};
