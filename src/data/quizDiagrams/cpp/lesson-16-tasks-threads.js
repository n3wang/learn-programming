export default {
  'thread-throws': {
    hook: 'An exception cannot leave a std::thread: terminate.',
    draw: (p) => p.rows([['std::thread task throws', 'std::terminate', 'good'], ['std::async task throws', 'rethrown by get()', 'info', '']], {z: 21}),
  },
  'default-policy': {
    hook: 'The default policy lets the library choose.',
    draw: (p) => p.rows([['async | deferred', 'either may happen', 'good'], ['launch::async', 'always a new thread', 'info', '']], {z: 21}),
  },
  'wait-for-loop': {
    hook: 'A deferred task starts only when somebody calls get() or wait().',
    draw: (p) => p.rows([['async task + wait_for', 'ready eventually', 'info', ''], ['deferred task + wait_for', 'deferred, forever', 'good']], {z: 20}),
  },
  'joinable-dtor': {
    hook: 'A joinable thread must not be destroyed.',
    draw: (p) => p.rows([['t.join(); then ~thread', 'fine', 'info', ''], ['~thread while joinable', 'std::terminate', 'good']], {z: 21}),
  },
  'unjoinable': {
    hook: 'Unjoinable = no thread of execution is attached.',
    draw: (p) => p.rows([['started, not yet joined', 'joinable', 'info', ''], ['std::thread t;', 'unjoinable', 'good']], {z: 21}),
  },
  'raii-guard': {
    hook: 'Scope exit runs on return and on throw.',
    draw: (p) => p.rows([['return / throw in the scope', '~Guard() runs', 'info', ''], ['inside ~Guard()', 'if joinable: join()', 'good']], {z: 21}),
  },
  'future-dtor-blocks': {
    hook: 'The ignored temporary future waits at the semicolon.',
    draw: (p) => p.rows([['auto f = async(launch::async, t);', 'overlaps until f dies', 'info', ''], ['async(launch::async, t);', 'waits for t right there', 'good']], {lw: 340, z: 17}),
  },
  'which-dtor-blocks': {
    hook: 'Only the async shared state joins in its destructor.',
    draw: (p) => p.rows([['future from async(launch::async)', 'destructor blocks', 'info', ''], ['future from a promise', 'destructor does not block', 'good']], {lw: 330, z: 18}),
  },
};
