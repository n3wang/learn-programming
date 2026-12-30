export default {
  'weak-keeps-block': {
    hook: 'Strong count 0 kills the object. Weak count 0 frees the block.',
    draw: (p) => p.rows([['strong = 0', 'object destroyed', 'info', ''], ['weak > 0', 'control block stays', 'good']], {z: 21}),
  },
  'make-shared-memory': {
    hook: 'One allocation holds both: it is freed together.',
    draw: (p) => p.rows([['make_shared, weak still alive', 'destructor ran, memory stays', 'good'], ['last weak_ptr dies', 'the whole block is freed', 'info', '']], {lw: 330, z: 18}),
  },
  'collapse-alias': {
    hook: 'An lvalue reference wins, even through an alias.',
    draw: (p) => p.rows([['add_rvalue_reference_t<int>', 'int&&', 'info', ''], ['add_rvalue_reference_t<int&>', 'int&', 'good']], {lw: 330, z: 17}),
  },
  'collapse-const': {
    hook: 'const stays on the referred type.',
    draw: (p) => p.rows([['f(cx)  cx is const int', 'T = const int&', 'good'], ['p has the type', 'const int&', 'info', '']], {z: 21}),
  },
  'unique-to-shared': {
    hook: 'You can share what you own. You can not unshare.',
    draw: (p) => p.rows([['unique_ptr -> shared_ptr', 'allowed (move)', 'info', ''], ['shared_ptr -> unique_ptr', 'not possible', 'good']], {z: 21}),
  },
  'expired-lock': {
    hook: 'Ask and take in one step.',
    draw: (p) => p.rows([['expired() then lock()', 'gap between the two calls', 'good'], ['auto sp = w.lock();', 'one atomic step', 'info', '']], {z: 21}),
  },
  'pimpl-shared': {
    hook: 'Copying a shared_ptr copies the pointer, not the pointee.',
    draw: (p) => p.rows([['unique_ptr<Impl> + deep copy', 'independent copies', 'info', ''], ['shared_ptr<Impl>', 'copies share one Impl', 'good']], {z: 20}),
  },
  'deleter-capture': {
    hook: 'A deleter with state is stored in the pointer.',
    draw: (p) => p.rows([['captureless deleter', 'one pointer wide', 'info', ''], ['deleter that captures a string', 'pointer + the string', 'good']], {z: 20}),
  },
  'make-unique-array': {
    hook: 'For T[] the argument is the length.',
    draw: (p) => p.rows([['make_unique<int>(5)', 'one int = 5', 'info', ''], ['make_unique<int[]>(5)', 'five ints, all 0', 'good']], {z: 21}),
  },
  'shared-size': {
    hook: 'Object pointer + control-block pointer.',
    draw: (p) => p.rows([['int*', '1 word', 'info', ''], ['shared_ptr<int>', '2 words', 'good']], {z: 24}),
  },
  'forward-twice': {
    hook: 'The second use sees what the first one left.',
    draw: (p) => p.rows([['g(std::forward<T>(x))', 'may move from x', 'warn', ''], ['h(std::forward<T>(x))', 'sees a moved-from x', 'good']], {z: 20}),
  },
  'vector-rvalue': {
    hook: 'vector<T>&& is a plain rvalue reference.',
    draw: (p) => p.rows([['f(std::vector<int>{})', 'binds: an rvalue', 'info', ''], ['f(a)  (an lvalue)', 'compile error', 'good']], {z: 21}),
  },
  'moved-from': {
    hook: 'Valid, but you do not know its value.',
    draw: (p) => p.rows([['s = "new";  ~s()', 'always fine', 'good'], ['s[0]  or  s.front()', 'needs a precondition', 'bad', '']], {z: 21}),
  },
  'bitfield-fwd': {
    hook: 'No address, no reference: copy first.',
    draw: (p) => p.rows([['fwd(f, h.flag)', 'cannot bind T&& to a bit-field', 'bad', ''], ['auto v = h.flag; fwd(f, v)', 'works', 'good']], {z: 19}),
  },
  'sfinae': {
    hook: 'A failed substitution removes the candidate.',
    draw: (p) => p.rows([['enable_if_t<false, R>', 'no ::type: candidate removed', 'good'], ['the other overloads', 'still compete', 'info', '']], {z: 20}),
  },
};
