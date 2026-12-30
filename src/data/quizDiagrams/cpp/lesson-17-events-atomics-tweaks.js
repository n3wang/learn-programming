export default {
  'void-future': {
    hook: 'The shared state remembers the event, even if it came first.',
    draw: (p) => p.rows([['condition variable', 'needs mutex + flag', 'info', ''], ['promise<void> + future<void>', 'no lock, no lost signal', 'good']], {z: 19}),
  },
  'cv-lost': {
    hook: 'A notify with nobody waiting is gone for good.',
    draw: (p) => p.rows([['notify, then wait', 'waits forever without a flag', 'good'], ['flag = true; notify; wait(flag)', 'sees the flag, no wait', 'info', '']], {lw: 330, z: 17}),
  },
  'atomic-vs-volatile': {
    hook: 'volatile is not a lock and not atomic.',
    draw: (p) => p.rows([['volatile int: ++x', 'read, add, write (can interleave)', 'info', ''], ['atomic<int>: ++x', 'one indivisible step', 'good']], {z: 18}),
  },
  'volatile-use': {
    hook: 'volatile: "this access has a visible effect".',
    draw: (p) => p.rows([['hardware register', 'volatile', 'good'], ['data shared by threads', 'std::atomic', 'info', '']], {z: 21}),
  },
  'atomic-copy': {
    hook: 'No single instruction copies two atomics: deleted.',
    draw: (p) => p.rows([['atomic<int> b = a;', 'compile error', 'good'], ['b.store(a.load());', 'two separate steps', 'info', '']], {z: 20}),
  },
  'by-value-cost': {
    hook: 'By value: copy into the parameter, move into the member.',
    draw: (p) => p.rows([['f(lvalue)', '1 copy + 1 move', 'good'], ['f(std::move(x))', '2 moves', 'info', '']], {z: 22}),
  },
  'slicing': {
    hook: 'A Base parameter has room for a Base only.',
    draw: (p) => p.rows([['Derived d;  f(Base b)', 'Base part copied, rest cut off', 'good'], ['f(const Base& b)', 'whole object, no cut', 'info', '']], {z: 20}),
  },
  'emplace-leak': {
    hook: 'new W is unowned until the shared_ptr exists inside the vector.',
    draw: (p) => p.rows([['emplace_back(new W)', 'leaks if reallocation throws', 'good'], ['push_back(shared_ptr<W>(new W))', 'owner exists first', 'info', '']], {lw: 330, z: 17}),
  },
};
