import {box} from '../kit.js';

export default {
  'function': {
    hook: 'Write it once, call it by name.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['{?|void greet()} { cout << "Hi"; }', 'greet();', 'greet();'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'written once,\ncalled twice', 'good', {z: 21}))],
  },
  'void-return': {
    hook: 'void = empty hands.',
    draw: (p) => p.rows([['int f()', 'gives back a number', 'gray'], ['void f()', 'gives back nothing', 'good']], {z: 22}),
  },
  'parameters': {
    hook: 'Parameter: the empty Parking place.',
    draw: ({q, term}) => [term(20, 95, 370, 60, ['int add(int a, int b)'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'a and b: parameters\n(names in\nthe definition)', 'good', {z: 21}))],
  },
  'arguments': {
    hook: 'Argument: the car you park.',
    draw: ({q, term}) => [term(20, 95, 370, 60, ['add(3, 7)'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, '3 and 7: arguments\n(real values)', 'good', {z: 21}))],
  },
  'default-parameter': {
    hook: 'Say nothing and you get the usual.',
    draw: (p) => p.rows([['hi("Ana")', 'Hi Ana', 'info'], ['hi()', 'Hi you', 'good']], {z: 22, heads: ['void hi(string n = "you")', '']}),
  },
  'default-at-end': {
    hook: 'The optional ones wait at the end.',
    draw: (p) => p.rows([['f(int a = 1, int b)', 'f(5): which one?', 'bad'], ['f(int a, int b = 1)', 'f(5): a is 5', 'good', 'b']], {z: 21}),
  },
  'overloading': {
    hook: 'One name, many keys.',
    draw: (p) => p.rows([['print(5)', 'print(int)', 'info'], ['print("a")', 'print(string)', 'info'], ['this is called', 'overloading', 'good']], {z: 21}),
  },
  'local-variable': {
    hook: 'What is born in the function dies in the function.',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['void f() { int x = 5; }', 'void g() { cout << x; }'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'compile error:\ng does not know x', 'bad', {z: 21}))],
  },
  'overload-return-type': {
    hook: 'The compiler looks at what goes in, not at what comes out.',
    draw: (p) => p.rows([['int print(int)\nvoid print(int)', 'error: same input', 'bad'], ['int print(int)\nvoid print(string)', 'fine', 'good']], {z: 21}),
  },
};
