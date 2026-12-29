import {box} from '../kit.js';

export default {
  'raii': {
    hook: 'The object locks up when it leaves the room.',
    draw: ({q, chain}) => [chain([['exception', 'bad', 0, {z: 21}], ['locals are\ndestroyed', 'good', 1, {z: 21}], ['file closed,\nlock free', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'a raw pointer has no destructor: leak', 'bad', {z: 21}))],
  },
  'half-constructed': {
    hook: 'Only what was finished is taken down again.',
    draw: ({q, chain}) => [chain([['base: ready', 'good', 0, {z: 21}], ['member a: ready', 'good', 0, {z: 21}], ['throws', 'bad', 0, {z: 21}]], {y: 52, h: 80}), q(20, 172, 290, 60, box(20, 172, 290, 60, 'base and a are destroyed', 'good', {z: 21})), q(330, 172, 290, 60, box(330, 172, 290, 60, '~Class() is not run', 'bad', {z: 21}))],
  },
  'escape-destructor': {
    hook: 'A destructor that throws ends the show.',
    draw: ({q, chain}) => [chain([['~Conn()', 'info', 0, {z: 21}], ['throws', 'warn', 0, {z: 21}], ['std::terminate', 'bad', 1, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'catch it inside the destructor', 'good', {z: 21}))],
  },
  'exception-copied': {
    hook: 'The thrown thing travels, so it is copied.',
    draw: (p) => p.rows([['f(x)', 'may pass x itself', 'info'], ['throw x', 'always a copy', 'good'], ['handlers', 'tried in order,\nfew conversions', 'good']], {z: 20}),
  },
  'catch-by-reference': {
    hook: 'Catch by reference: whole, no copy, nobody deletes.',
    draw: (p) => p.rows([['catch (E e)', 'copy, sliced', 'bad'], ['catch (E* e)', 'who deletes it?', 'bad'], ['catch (const E& e)', 'right', 'good', 'b']], {z: 21}),
  },
  'throw-vs-throw-e': {
    hook: 'throw; passes the original on.',
    draw: (p) => p.rows([['throw;', 'the original,\nfull type', 'good'], ['throw e;', 'a copy, maybe sliced', 'bad']], {z: 24}),
  },
  'noexcept-spec': {
    hook: 'Only one promise is left: I never throw.',
    draw: (p) => p.rows([['void f() throw(X)', 'removed in C++17', 'bad'], ['void f() noexcept', 'never throws', 'good', 'b']], {z: 21}),
  },
  'exception-cost': {
    hook: 'Free on the road, expensive in the ditch.',
    draw: (p) => p.rows([['nothing thrown', 'almost free', 'good'], ['throw … catch', 'very slow', 'bad']], {z: 23}),
  },
};
