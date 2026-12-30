export default {
  'tag-dispatch': {
    hook: 'Compute a type from T, then let plain overloading choose.',
    draw: (p) => p.rows([['is_integral<T>', 'true_type or false_type', 'info', ''], ['logAndAddImpl(x, tag)', 'overload picked at compile time', 'good']], {z: 20}),
  },
  'decay-constraint': {
    hook: 'Strip & and const first, then ask "is it a Person?".',
    draw: (p) => p.rows([['T = const Person&', 'decay_t<T> = Person', 'info', ''], ['is_base_of<Person, Person&>', 'false: the check would miss', 'good']], {z: 19}),
  },
  'collapse-table': {
    hook: 'An lvalue reference anywhere wins.',
    draw: (p) => p.rows([['T& &', 'T&', 'info', ''], ['T&& &', 'T&', 'info', ''], ['T&& &&', 'T&&', 'good']], {z: 22}),
  },
  'forward-cast': {
    hook: 'forward<T> = static_cast<T&&>: collapsing does the work.',
    draw: (p) => p.rows([['T = int  ->  T&&', 'int&&', 'info', ''], ['T = int&  ->  T&&', 'int&', 'good']], {z: 21}),
  },
  'array-move': {
    hook: 'array keeps its elements inside, so a move moves each one.',
    draw: (p) => p.rows([['vector: heap buffer', 'steal one pointer', 'info', ''], ['std::array<T, N>', 'N element moves', 'good']], {z: 21}),
  },
  'sso-move': {
    hook: 'A short string lives inside the object: nothing to steal.',
    draw: (p) => p.rows([['long string (heap)', 'move = steal the pointer', 'info', ''], ['short string (inside)', 'move = copy a few bytes', 'good']], {z: 20}),
  },
  'braced-fwd': {
    hook: 'Braces have no type to deduce.',
    draw: (p) => p.rows([['fwd(f, {1, 2, 3})', 'cannot deduce T', 'bad', ''], ['auto il = {1, 2, 3}; fwd(f, il)', 'T = initializer_list<int>&', 'good']], {lw: 330, z: 17}),
  },
  'null-fwd': {
    hook: '0 and NULL become int. nullptr stays a null pointer.',
    draw: (p) => p.rows([['fwd(f, 0) / fwd(f, NULL)', 'T = int: no pointer', 'bad', ''], ['fwd(f, nullptr)', 'T = nullptr_t: works', 'good']], {z: 20}),
  },
};
