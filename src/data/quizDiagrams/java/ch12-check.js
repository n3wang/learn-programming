import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'stack-object-lifetime': {
    hook: 'The closing brace sweeps the stack.',
    draw: ({q, term}) => [term(20, 45, 260, 160, ['void f() {', '    Person p(5);', '    ...', '}'], {z: 21}), arrow(286, 183, 333, 183), q(340, 150, 280, 65, box(340, 150, 280, 65, 'p is destroyed here', 'good', {z: 21})), box(340, 45, 280, 65, 'new Person: until delete', 'gray', {z: 19})],
  },
  'cpp-reference': {
    hook: 'A reference is a nickname for life.',
    draw: (p) => p.rows([['int* p', 'may be null,\ncan point elsewhere', 'gray', 'r'], ['int& r = x', 'bound at once,\nnever re-pointed', 'good', 'r']], {z: 21}),
  },
  'pointer-arithmetic': {
    hook: '+2 means two elements, not two bytes.',
    draw: ({q, cells}) => [cells(['arr[0]', 'arr[1]', 'arr[2]', 'arr[3]'], {y: 45, h: 65, idx: false, hit: [2]}), arrow(92, 165, 92, 117, BLUE), t(92, 188, 'p', {m: 1, b: 1, z: 22}), q(160, 120, 460, 78, arrow(392, 165, 392, 117, GREEN), t(392, 188, 'p + 2', {m: 1, b: 1, z: 22, c: GREEN})), t(320, 230, 'each box = sizeof(int)', {z: 17, c: GRAY})],
  },
  'new-vs-malloc': {
    hook: 'malloc gives you a plot. new gives you a house.',
    draw: (p) => p.rows([['malloc(n)', 'raw bytes only', 'gray'], ['new T()', 'bytes + constructor', 'good'], ['delete p', 'destructor + free', 'good', 'b']], {z: 21}),
  },
  'new-without-delete': {
    hook: 'C++ has no cleaner. You wash your own cup.',
    draw: ({q}) => [box(20, 85, 180, 80, 'new int[100]', 'info', {m: 1, z: 20}), arrow(205, 125, 253, 125), box(260, 85, 130, 80, 'no delete[]', 'warn', {z: 20}), arrow(395, 125, 433, 125), q(440, 75, 180, 100, box(440, 75, 180, 100, 'memory leak\nuntil exit', 'bad', {z: 22}))],
  },
  'non-virtual-call': {
    hook: 'No virtual, no surprise: it reads the label on the pointer.',
    draw: (p) => p.rows([['name() not virtual', 'Shape::name\n(pointer type)', 'good'], ['virtual name()', 'Circle::name\n(real object)', 'gray']], {heads: ['Shape* s = new Circle()', 's->name() runs'], z: 21}),
  },
  'virtual-destructor': {
    hook: 'delete through the parent: virtual, or the child is never cleaned.',
    draw: (p) => p.rows([['~Base()', 'only ~Base runs:\nDerived leaks', 'bad'], ['virtual ~Base()', '~Derived, then ~Base', 'good']], {heads: ['delete basePtr', 'what runs']}),
  },
  'shallow-copy-cpp': {
    hook: 'Two owners, one buffer, freed twice.',
    draw: ({q}) => [box(30, 35, 160, 65, 'a.data', 'info', {m: 1, z: 22}), box(30, 150, 160, 65, 'b.data', 'info', {m: 1, z: 22}), t(110, 130, 'b = copy of a', {z: 17}), q(195, 40, 425, 170, arrow(195, 68, 303, 110), arrow(195, 182, 303, 140), box(310, 85, 150, 80, 'one buffer', 'warn', {z: 21}), t(545, 120, 'freed twice:', {b: 1, z: 19, c: RED}), t(545, 145, 'crash', {b: 1, z: 19, c: RED}))],
  },
  'templates-generics': {
    hook: 'C++ bakes a cake per flavor. Java bakes one and hides the label.',
    draw: ({q}) => [t(160, 32, 'C++ template', {b: 1, z: 19}), t(480, 32, 'Java generic', {b: 1, z: 19}), q(20, 48, 280, 175, box(30, 60, 260, 65, 'max<int>', 'good', {m: 1, z: 21}), box(30, 145, 260, 65, 'max<double>', 'good', {m: 1, z: 21})), q(340, 48, 280, 175, box(350, 85, 260, 100, 'one version: Object\n(type erasure)', 'info', {z: 21}))],
  },
  'struct-vs-class': {
    hook: 'struct: open door. class: closed door. The rest is the same.',
    draw: (p) => p.rows([['struct', 'members are public', 'good'], ['class', 'members are private', 'good']], {heads: ['keyword', 'by default'], z: 23}),
  },
  'volatile-cpp': {
    hook: 'volatile: look again each time, somebody else may have changed it.',
    draw: ({q}) => [box(20, 85, 160, 80, 'hardware', 'gray', {z: 21}), arrow(185, 125, 223, 125), box(230, 85, 140, 80, 'variable', 'warn', {z: 21}), arrow(438, 125, 377, 125), q(445, 60, 175, 130, box(445, 60, 175, 130, 'reload on\nevery access,\nno caching', 'good', {z: 20}))],
  },
  'map-unordered-map': {
    hook: 'map = tree, sorted. unordered_map = hash, fast.',
    draw: (p) => p.rows([['std::map', 'balanced tree: sorted,\nO(log n)', 'good'], ['std::unordered_map', 'hash table: no order,\nO(1) average', 'info']], {heads: ['C++', 'inside']}),
  },
};
