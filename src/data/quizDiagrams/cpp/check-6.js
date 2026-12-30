export default {
  'closure-safe-copy': {
    hook: 'A copy lives in the closure. A reference points at a dead frame.',
    draw: (p) => p.rows([['[&]  after return', 'dangling reference', 'info', ''], ['[=]  after return', 'still 5', 'good']], {z: 21}),
  },
  'ref-safe-local': {
    hook: 'References are safe while the variable is alive.',
    draw: (p) => p.rows([['for_each(..., [&total]...)', 'closure dies first: safe', 'good'], ['return [&total]...', 'closure outlives total', 'bad', '']], {z: 19}),
  },
  'where-result-lives': {
    hook: 'Task and future meet in a shared state.',
    draw: ({chain}) => chain([['task', 'warn', 0, {z: 21}], ['shared\nstate', 'good', 1, {z: 21}], ['future', 'info', 0, {z: 21}]], {y: 80, h: 90}),
  },
  'why-shared-state': {
    hook: 'Either side may end first. The state outlives both.',
    draw: (p) => p.rows([['task finishes first', 'result waits in the state', 'info', ''], ['future dies first', 'state still receives the result', 'good']], {z: 20}),
  },
  'mutable-needed': {
    hook: 'A by-value capture is const unless the lambda is mutable.',
    draw: (p) => p.rows([['[n] { ++n; }', 'compile error', 'good'], ['[n]() mutable { ++n; }', 'changes the closure\'s own copy', 'info', '']], {z: 20}),
  },
  'closure-copy': {
    hook: 'A copy of a closure copies its state at that moment.',
    draw: ({chain}) => chain([['c() -> 1\nn = 1', 'info', 0, {z: 20}], ['d = c\nn = 1', 'gray', 0, {z: 20}], ['c(), c()\nc: n = 3', 'info', 0, {z: 20}], ['d()\n= ?', 'good', 1, {z: 20}]], {y: 80, h: 90}),
  },
  'future-valid': {
    hook: 'A future gives its value away once.',
    draw: (p) => p.rows([['before get()', 'valid() = true', 'info', ''], ['after get()', 'valid() = false', 'good']], {z: 22}),
  },
  'thread-ref': {
    hook: 'The thread copies its arguments. A copy is not an lvalue to bind.',
    draw: (p) => p.rows([['thread t(inc, n)', 'compile error', 'good'], ['thread t(inc, std::ref(n))', 'works, changes n', 'info', '']], {z: 20}),
  },
  'set-twice': {
    hook: 'A promise delivers once.',
    draw: (p) => p.rows([['p.set_value()', 'first time: fine', 'info', ''], ['p.set_value()  again', 'future_error', 'good']], {z: 21}),
  },
  'atomic-plus': {
    hook: 'x = x + 1 is a load, then a store. Two steps.',
    draw: (p) => p.rows([['x = x + 1', 'load ... store (can interleave)', 'info', ''], ['++x', 'one indivisible step', 'good']], {z: 20}),
  },
  'array-by-value': {
    hook: 'No heap buffer to steal: every element moves.',
    draw: (p) => p.rows([['by value: vector', 'cheap move', 'info', ''], ['by value: array<int, 10000>', 'costs O(N)', 'good']], {z: 20}),
  },
  'emplace-explicit': {
    hook: 'emplace skips the explicit-constructor safety net.',
    draw: (p) => p.rows([['v.push_back(new int)', 'rejected: explicit', 'info', ''], ['v.emplace_back(new int)', 'compiles: can leak', 'good']], {z: 21}),
  },
  'volatile-flag': {
    hook: 'volatile is not a synchronization tool.',
    draw: (p) => p.rows([['volatile bool ready', 'data race: undefined', 'bad'], ['atomic<bool> ready', 'correct', 'good', '']], {z: 21}),
  },
};
