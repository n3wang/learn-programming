export default {
  'const-ref-param': {
    hook: 'The const is in the parameter, so T stays plain.',
    draw: (p) => p.rows([['f(const T& p)  with  int x', 'T = int', 'good'], ['p has the type', 'const int&', 'info', '']], {z: 20}),
  },
  'ref-param-const': {
    hook: 'A reference argument loses its &, keeps its const.',
    draw: (p) => p.rows([['f(T& p)  with  const int& rx', 'T = const int', 'good'], ['p has the type', 'const int&', 'info', '']], {z: 19}),
  },
  'move-deletes-copy': {
    hook: 'Declare a move and the copies are gone.',
    draw: (p) => p.rows([['declares W(W&&)', 'W(const W&) is deleted', 'good'], ['bring it back with', 'W(const W&) = default;', 'info', '']], {z: 20}),
  },
  'copy-only-no-move': {
    hook: 'No generated move: the rvalue binds to const W&.',
    draw: (p) => p.rows([['declares W(const W&)', 'no move constructor', 'info', ''], ['W b(std::move(a));', 'runs the copy constructor', 'good']], {z: 20}),
  },
  'paren-decltype': {
    hook: '(x) is an lvalue expression: decltype says int&.',
    draw: (p) => p.rows([['return x;', 'int (a copy)', 'info', ''], ['return (x);', 'int& to a dead local', 'good']], {z: 22}),
  },
  'array-decay': {
    hook: 'By value, an array becomes a pointer.',
    draw: (p) => p.rows([['int a[3]', 'T p  ->  T = int*', 'good'], ['the size 3', 'is lost', 'info', '']], {z: 22}),
  },
  'array-ref': {
    hook: 'By reference, the array keeps its size.',
    draw: (p) => p.rows([['int a[3]', 'T& p  ->  T = int[3]', 'good'], ['the size 3', 'is part of T', 'info', '']], {z: 22}),
  },
  'deleted-promotion': {
    hook: 'A promotion beats a conversion, deleted or not.',
    draw: (p) => p.rows([['\'a\' to int', 'integral promotion: better', 'info', ''], ['\'a\' to double', 'conversion: worse', 'good']], {z: 22}),
  },
  'enum-size': {
    hook: 'A scoped enum is an int unless you say otherwise.',
    draw: (p) => p.rows([['enum class L { }', 'sizeof(int)', 'good'], ['enum class L : uint8_t { }', '1 byte', 'info', '']], {z: 20}),
  },
  'alias-trait': {
    hook: 'The _t versions are alias templates.',
    draw: (p) => p.rows([['typename remove_const<T>::type', 'C++11 spelling', 'info', ''], ['remove_const_t<T>', 'C++14 spelling', 'good']], {lw: 340, z: 17}),
  },
  'cit-erase': {
    hook: 'C++11: erase and insert take const_iterators.',
    draw: (p) => p.rows([['find(cbegin, cend)', 'a const_iterator', 'info', ''], ['v.erase(const_iterator)', 'compiles and works', 'good']], {z: 20}),
  },
  'dtor-noexcept': {
    hook: 'Destructors are noexcept unless you say otherwise.',
    draw: (p) => p.rows([['~W() { throw 1; }', 'leaves a noexcept function', 'info', ''], ['the runtime', 'std::terminate', 'good']], {z: 21}),
  },
  'constexpr-runtime-init': {
    hook: 'A constexpr variable demands a constant: n is not.',
    draw: (p) => p.rows([['int r = sq(n);', 'fine: run time', 'info', ''], ['constexpr int r = sq(n);', 'compile error', 'good']], {z: 20}),
  },
  'mutex-member': {
    hook: 'A member that cannot be copied makes the class uncopyable.',
    draw: (p) => p.rows([['std::mutex m;', 'not copyable, not movable', 'info', ''], ['the class', 'copy and move are deleted', 'good']], {z: 21}),
  },
  'rule-of-zero': {
    hook: 'Self-managing members: write nothing.',
    draw: (p) => p.rows([['string + vector members', 'generated copy and move are right', 'good'], ['your five functions', 'none', 'info', '']], {z: 20}),
  },
  'template-ctor': {
    hook: 'A template is never a copy constructor.',
    draw: (p) => p.rows([['template<class T> W(const T&)', 'is not a copy constructor', 'info', ''], ['W(const W&)', 'still generated', 'good']], {lw: 330, z: 18}),
  },
};
