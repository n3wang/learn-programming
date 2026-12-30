export default {
  'deduce-const-ref': {
    hook: 'A reference parameter keeps the argument\'s const.',
    draw: (p) => p.rows([['f(x)   int x', 'T = int', 'info', ''], ['f(cx)   const int cx', 'T = const int', 'good']], {heads: ['void f(T& p)', 'T'], z: 21}),
  },
  'deduce-universal': {
    hook: 'T remembers what you passed: lvalue gives T&.',
    draw: (p) => p.rows([['f(3)   an rvalue', 'T = int', 'info', ''], ['f(x)   an lvalue', 'T = int&', 'good']], {heads: ['void f(T&& p)', 'T'], z: 21}),
  },
  'deduce-by-value': {
    hook: 'By value = a new copy. The copy forgets & and const.',
    draw: (p) => p.rows([['f(x)   int x', 'T = int', 'info', ''], ['f(rx)   const int& rx', 'T = int', 'good']], {heads: ['void f(T p)', 'T'], z: 21}),
  },
  'auto-braces': {
    hook: 'Braces are the one place auto says initializer_list.',
    draw: (p) => p.rows([['auto a = 27;', 'int', 'info', ''], ['auto b = {27};', 'initializer_list<int>', 'good']], {z: 21}),
  },
  'decltype-parens': {
    hook: 'Extra parentheses turn a name into an lvalue expression.',
    draw: (p) => p.rows([['decltype(x)', 'int', 'info', ''], ['decltype((x))', 'int&', 'good']], {z: 23}),
  },
  'typeid-lies': {
    hook: 'typeid forgets & and const: it sees the by-value type.',
    draw: (p) => p.rows([['typeid(const int&)', 'same as typeid(int)', 'good'], ['is_same<const int&, int>', 'false', 'info', '']], {z: 20}),
  },
  'pair-copy': {
    hook: 'The key is const inside the map. Match it, or let auto.',
    draw: (p) => p.rows([['map stores', 'pair<const K, V>', 'info', ''], ['loop says pair<K, V>', 'a temporary copy each time', 'good']], {z: 21}),
  },
  'bool-proxy': {
    hook: 'vector<bool> hands out a proxy, not a bool.',
    draw: (p) => p.rows([['auto x = vector<int>()[0]', 'a real int copy', 'info', ''], ['auto b = vector<bool>()[0]', 'proxy into packed bits', 'good']], {z: 19}),
  },
};
