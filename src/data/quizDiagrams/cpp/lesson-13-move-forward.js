export default {
  'move-is-cast': {
    hook: 'std::move is a cast, nothing more.',
    draw: (p) => p.rows([['std::move(x)', 'static_cast<X&&>(x)', 'good'], ['the actual move', 'happens in the receiving constructor', 'info', '']], {z: 20}),
  },
  'const-move': {
    hook: 'A const rvalue cannot bind to T&&, so it falls back to a copy.',
    draw: (p) => p.rows([['Text t(std::move(nonConst));', 'move constructor', 'info', ''], ['Text t(std::move(constObj));', 'copy constructor', 'good']], {lw: 330, z: 17}),
  },
  'universal-or-not': {
    hook: 'T&& is universal only if T is deduced right here.',
    draw: (p) => p.rows([['f(T&& p)', 'universal', 'good'], ['f(vector<T>&& p)', 'rvalue reference only', 'info', ''], ['f(const T&& p)', 'rvalue reference only', 'info', '']], {z: 20}),
  },
  'auto-ref-ref': {
    hook: 'auto&& deduces like T&&: lvalue in, lvalue reference out.',
    draw: (p) => p.rows([['auto&& r = 5;', 'int&&', 'info', ''], ['auto&& r = x;', 'int&', 'good']], {z: 22}),
  },
  'steal': {
    hook: 'move on a universal reference empties the caller.',
    draw: (p) => p.rows([['set(std::string("tmp"))', 'fine: nobody cares', 'info', ''], ['set(myName)', 'myName is now empty', 'good']], {z: 20}),
  },
  'greedy': {
    hook: 'Exact match beats a promotion.',
    draw: (p) => p.rows([['log(T&&) with T = short&', 'exact match', 'good'], ['log(int)', 'needs a promotion', 'warn', '']], {z: 20}),
  },
  'ctor-hijack': {
    hook: 'For a non-const lvalue, Person& beats const Person&.',
    draw: (p) => p.rows([['Person(const Person&)', 'adds const: worse match', 'warn', ''], ['Person(T&&), T = Person&', 'exact match: chosen', 'good']], {z: 20}),
  },
  'return-move': {
    hook: 'return w; may build w straight in the caller.',
    draw: (p) => p.rows([['return w;', 'no move at all (elision)', 'info', ''], ['return std::move(w);', 'one forced move', 'good']], {z: 21}),
  },
};
