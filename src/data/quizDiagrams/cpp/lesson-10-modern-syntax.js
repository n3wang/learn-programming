export default {
  'brace-initlist': {
    hook: 'Braces prefer the initializer_list constructor.',
    draw: (p) => p.rows([['vector<int> a(10, 20)', '10 elements, all 20', 'info', ''], ['vector<int> b{10, 20}', '2 elements: 10 and 20', 'good']], {z: 20}),
  },
  'vexing-parse': {
    hook: 'If it can be a declaration, it is a declaration.',
    draw: (p) => p.rows([['Timer t{};', 'an object', 'info', ''], ['Timer t();', 'a function declaration', 'good']], {z: 22}),
  },
  'narrowing': {
    hook: 'Braces refuse lossy conversions.',
    draw: (p) => p.rows([['int y(3.7);', 'y = 3 (silent)', 'info', ''], ['int x{3.7};', 'compile error: narrowing', 'good']], {z: 22}),
  },
  'nullptr-overload': {
    hook: '0 is an int. nullptr is not.',
    draw: (p) => p.rows([['f(0)', 'f(int)', 'info', ''], ['f(nullptr)', 'f(void*)', 'good']], {heads: ['void f(int); void f(void*);', 'called'], z: 22}),
  },
  'alias-template': {
    hook: 'typedef cannot take a template parameter.',
    draw: (p) => p.rows([['typedef', 'needs a wrapper struct and ::type', 'warn', ''], ['using Table<T> = ...', 'Table<int> directly', 'good']], {z: 20}),
  },
  'scoped-enum': {
    hook: 'enum class: no leaking names, no silent ints.',
    draw: (p) => p.rows([['enum E { red }; int n = red;', 'compiles', 'warn', ''], ['enum class E { red }; int n = E::red;', 'compile error', 'good']], {lw: 340, z: 17}),
  },
  'deleted-vs-private': {
    hook: 'Say "not allowed" where the compiler can read it.',
    draw: (p) => p.rows([['private + not defined', 'fails at LINK time, for friends too', 'warn', ''], ['= delete', 'fails at compile time, with "deleted"', 'good']], {z: 19}),
  },
  'override-const': {
    hook: 'One missing const = a different function.',
    draw: (p) => p.rows([['virtual void f() const;', 'base signature', 'info', ''], ['void f() override;', 'compile error: no match', 'good']], {z: 19}),
  },
};
