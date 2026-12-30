export default {
  'move-only': {
    hook: 'unique_ptr has one owner. Move it, never copy it.',
    draw: (p) => p.rows([['auto b = std::move(a);', 'b owns it, a is null', 'info', ''], ['auto b = a;', 'compile error', 'good']], {z: 21}),
  },
  'deleter-size': {
    hook: 'A deleter is stored inside the pointer: empty is free.',
    draw: (p) => p.rows([['default / captureless lambda', 'size of one raw pointer', 'info', ''], ['function-pointer deleter', 'two words', 'good']], {z: 20}),
  },
  'two-blocks': {
    hook: 'Every shared_ptr built from a raw pointer starts a new count.',
    draw: (p) => p.rows([['shared_ptr p2(p1);', 'one control block, count 2', 'info', ''], ['shared_ptr p2(raw);', 'second block: double delete', 'good']], {z: 20}),
  },
  'weak-lock': {
    hook: 'lock() = "still alive? then lend me a shared_ptr".',
    draw: (p) => p.rows([['strong count > 0', 'a valid shared_ptr', 'info', ''], ['strong count = 0', 'an empty shared_ptr', 'good']], {z: 21}),
  },
  'cycle': {
    hook: 'A points to B, B points to A: neither count reaches 0.',
    draw: (p) => p.rows([['A --shared--> B\nB --shared--> A', 'both leak', 'bad'], ['A --shared--> B\nB --weak--> A', 'both are freed', 'good', '']], {z: 19}),
  },
  'alloc-count': {
    hook: 'make_shared puts the object and the counts in one block.',
    draw: (p) => p.rows([['shared_ptr<W>(new W)', '2 allocations', 'info', ''], ['make_shared<W>()', '1 allocation', 'good']], {z: 21}),
  },
  'make-limits': {
    hook: 'make_* cannot take a deleter.',
    draw: (p) => p.rows([['custom deleter needed', 'shared_ptr<T>(new T, deleter)', 'good'], ['plain construction', 'make_shared<T>(args)', 'info', '']], {z: 20}),
  },
  'pimpl-dtor': {
    hook: 'delete needs the complete type, in the .cpp, after Impl.',
    draw: (p) => p.rows([['header', '~Widget();   (declared only)', 'info', ''], ['source', 'Widget::~Widget() = default;', 'good']], {z: 20}),
  },
};
