export default {
  'cit-readonly': {
    hook: 'A const_iterator is a read-only window.',
    draw: (p) => p.rows([['auto it = v.begin(); *it = 5;', 'writes the element', 'info', ''], ['auto it = v.cbegin(); *it = 5;', 'compile error', 'good']], {lw: 340, z: 17}),
  },
  'vector-grow': {
    hook: 'The vector only moves if the move cannot throw.',
    draw: (p) => p.rows([['move ctor is noexcept', 'old elements are moved', 'info', ''], ['move ctor may throw', 'old elements are copied', 'good']], {z: 20}),
  },
  'noexcept-throw': {
    hook: 'noexcept is a promise. Breaking it ends the program.',
    draw: (p) => p.rows([['void f() noexcept', 'throw escapes f()', 'warn', ''], ['the runtime', 'calls std::terminate', 'bad']], {z: 21}),
  },
  'constexpr-runtime': {
    hook: 'constexpr means "can", not "must".',
    draw: (p) => p.rows([['sq(5) in an array bound', 'computed at compile time', 'info', ''], ['sq(n), n from input', 'computed at run time', 'good']], {z: 20}),
  },
  'const-vs-constexpr': {
    hook: 'constexpr is const plus known at compile time.',
    draw: (p) => p.rows([['const int a = 5;', 'const, and constant-foldable', 'info', ''], ['const int b = read();', 'const, but only known at run time', 'good']], {z: 20}),
  },
  'mutable-race': {
    hook: 'Two variables that change together need one lock.',
    draw: (p) => p.rows([['mutable double cache;\nmutable bool valid;', 'guard with ONE mutable mutex', 'good'], ['atomic<double> + atomic<bool>', 'still a race between the two', 'bad', '']], {z: 18, m: 1}),
  },
  'dtor-no-move': {
    hook: 'Declare a destructor and std::move quietly copies.',
    draw: (p) => p.rows([['class W { };', 'copy and move generated', 'info', ''], ['class W { ~W(); };', 'copy generated, move NOT', 'good']], {z: 21}),
  },
};
