import {t, box, arrow} from '../kit.js';

export default {
  'future-tense': {
    hook: 'Write it in the code, not in a note.',
    draw: (p) => p.rows([['// please do not copy', 'nobody reads it', 'bad'], ['= delete,\nexplicit, final', 'the compiler checks it', 'good', 'b']], {z: 20, lw: 310}),
  },
  'virtual-destructor-when': {
    hook: 'Deleted through the parent? Then virtual.',
    draw: ({q, chain}) => [chain([['Base* p', 'info', 0, {m: 1, z: 21}], ['delete p', 'gray', 0, {m: 1, z: 21}], ['virtual ~Base', 'good', 1, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'now ~Derived runs too', 'good', {z: 21}))],
  },
  'partial-assignment': {
    hook: 'You painted only the animal, not the lizard.',
    draw: ({q}) => [t(320, 34, 'Animal& a = lizard1;  a = lizard2;', {m: 1, b: 1, z: 19}), box(60, 60, 230, 60, 'Animal part', 'gray', {z: 21}), box(60, 125, 230, 60, 'Lizard part', 'gray', {z: 21}), q(310, 60, 270, 60, box(310, 60, 270, 60, 'copied', 'good', {z: 21})), q(310, 125, 270, 60, box(310, 125, 270, 60, 'not copied', 'bad', {z: 21}))],
  },
  'non-leaf-abstract': {
    hook: 'Branches abstract, leaves concrete.',
    draw: ({q}) => [box(230, 20, 180, 60, 'parent class', 'info', {z: 20}), arrow(170, 150, 270, 85), arrow(470, 150, 370, 85), box(60, 155, 180, 60, 'leaf', 'info', {z: 20}), box(400, 155, 180, 60, 'leaf', 'info', {z: 20}), q(430, 20, 190, 60, box(430, 20, 190, 60, 'abstract', 'good', {z: 22})), q(250, 155, 140, 60, box(250, 155, 140, 60, 'concrete', 'good', {z: 21}))],
  },
  'extern-c': {
    hook: 'extern "C": keep the plain name.',
    draw: (p) => p.rows([['void f(int)', '_Z1fi', 'gray'], ['extern "C" void f(int)', 'f', 'good']], {heads: ['you write', 'the linker sees'], z: 21, rm: 1}),
  },
  'malloc-free': {
    hook: 'Who opened it closes it.',
    draw: (p) => p.rows([['new', 'delete', 'gray'], ['new[]', 'delete[]', 'gray'], ['malloc', 'free', 'good']], {z: 23, rm: 1}),
  },
  'main-in-cpp': {
    hook: 'C++ lays the table before main and clears it after.',
    draw: ({q, chain}) => [chain([['static objects\nare built', 'good', 1, {z: 21}], ['C++ main()', 'gray', 0, {m: 1, z: 21}], ['static objects\nare destroyed', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'modern-cpp': {
    hook: 'New C++: smart pointers and lambdas.',
    draw: (p) => p.rows([['auto_ptr, throw(X)', 'removed', 'bad', ''], ['unique_ptr, lambdas', 'C++11', 'good', 'b']], {z: 22}),
  },
};
