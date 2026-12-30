export default {
  'ref-dangle': {
    hook: 'A reference capture does not keep the variable alive.',
    draw: (p) => p.rows([['[base]', 'closure owns a copy', 'info', ''], ['[&base]  (after return)', 'dangling reference', 'good']], {z: 21}),
  },
  'this-capture': {
    hook: '[=] in a member function copies the pointer, not the data.',
    draw: (p) => p.rows([['[=] uses count_', 'copies this (a pointer)', 'good'], ['[count = count_]', 'copies the int', 'info', '']], {z: 21}),
  },
  'static-not-captured': {
    hook: 'Statics are not captured: the lambda reads them live.',
    draw: (p) => p.rows([['local int, [=]', 'snapshot at creation', 'info', ''], ['static / global, [=]', 'read live on every call', 'good']], {z: 21}),
  },
  'init-capture': {
    hook: 'Left of = is the closure member. Right of = is evaluated outside.',
    draw: (p) => p.rows([['[p = std::move(ptr)]', 'closure member p', 'good'], ['[p]  with unique_ptr', 'copy: compile error', 'bad', '']], {z: 20}),
  },
  'move-only-function': {
    hook: 'std::function can be copied, so its callable must be too.',
    draw: (p) => p.rows([['closure with unique_ptr', 'move-only', 'info', ''], ['std::function<int()> f = it;', 'does not compile', 'good']], {z: 20}),
  },
  'decltype-forward': {
    hook: 'decltype(arg) plays the role of the missing T.',
    draw: (p) => p.rows([['arg is an lvalue', 'decltype(arg) = int&', 'info', ''], ['arg is an rvalue', 'decltype(arg) = int', 'good']], {z: 21}),
  },
  'bind-eval-time': {
    hook: 'bind freezes its arguments at bind time.',
    draw: (p) => p.rows([['bind(show, now())', 'now() runs once, now', 'good'], ['[] { show(now()); }', 'now() runs on every call', 'info', '']], {z: 21}),
  },
  'bind-overload': {
    hook: 'A lambda resolves overloads at the call. bind cannot.',
    draw: (p) => p.rows([['bind(f, 5)  with 2 overloads', 'which f? cast needed', 'bad', ''], ['[] { return f(5); }', 'resolved normally', 'good']], {z: 20}),
  },
};
