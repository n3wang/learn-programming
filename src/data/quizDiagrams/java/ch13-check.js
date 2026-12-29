import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'overloading': {
    hook: 'overLOAD: load up on parameters. The compiler picks.',
    draw: (p) => p.rows([['area(2.5)', 'area(double)', 'info', ''], ['area(3)', 'area(int)', 'info', ''], ['who chooses?', 'the compiler:\noverloading', 'good']], {z: 21}),
  },
  'overriding-runtime': {
    hook: 'The variable says Animal, the object barks.',
    draw: ({q}) => [t(320, 45, 'Animal a = new Dog();', {m: 1, b: 1, z: 24}), box(20, 85, 170, 80, 'a.speak()', 'info', {m: 1, z: 22}), arrow(195, 125, 263, 125), box(270, 85, 130, 80, 'a Dog', 'warn', {z: 23}), arrow(405, 125, 443, 125), q(450, 85, 170, 80, box(450, 85, 170, 80, 'Dog.speak()', 'good', {m: 1, z: 20}))],
  },
  'final-keyword': {
    hook: 'final = done. No new value, no override, no subclass.',
    draw: (p) => p.rows([['final variable', 'no new value', 'gray'], ['final method', 'no override', 'good'], ['final class', 'no subclass', 'gray']], {z: 23}),
  },
  'finally-after-return': {
    hook: 'finally always gets the last word.',
    draw: ({q}) => [box(20, 85, 170, 80, 'try\nreturn 1', 'info', {m: 1, z: 22}), arrow(195, 125, 233, 125), q(240, 85, 180, 80, box(240, 85, 180, 80, 'finally\nprints x', 'good', {m: 1, z: 22})), arrow(425, 125, 463, 125), box(470, 85, 150, 80, 'method\nreturns', 'gray', {z: 22})],
  },
  'finalize-unreliable': {
    hook: 'finalize: maybe later, maybe never. close(): now.',
    draw: (p) => p.rows([['finalize()', 'late or never,\ndeprecated', 'bad'], ['try (var in = …) { }', 'closed right away', 'good', 'b']], {z: 21}),
  },
  'private-constructor': {
    hook: 'The key hangs on the inside of the door.',
    draw: ({q}) => [box(20, 25, 190, 75, 'outside:\nnew A()', 'gray', {m: 1, z: 20}), arrow(215, 62, 273, 62), q(280, 25, 340, 75, box(280, 25, 340, 75, 'compile error', 'bad', {z: 22})), box(20, 145, 190, 75, 'inside A:\nnew A()', 'info', {m: 1, z: 20}), arrow(215, 182, 273, 182), q(280, 145, 340, 75, box(280, 145, 340, 75, 'works: singletons, utilities', 'good', {z: 21}))],
  },
  'treemap': {
    hook: 'Need order? Climb the tree: TreeMap.',
    draw: (p) => p.rows([['HashMap', 'no order', 'gray'], ['LinkedHashMap', 'insertion order', 'gray'], ['TreeMap', 'sorted, floorKey()', 'good']], {z: 21}),
  },
  'linkedhashmap': {
    hook: 'Linked = a thread through the entries, in the order they came.',
    draw: ({q}) => [...['b', 'a', 'c'].flatMap((s, i) => [box(60 + i * 200, 50, 120, 70, `"${s}"`, 'info', {m: 1, z: 24}), i < 2 ? arrow(185 + i * 200, 85, 254 + i * 200, 85) : '']), t(320, 30, 'O(1) lookup, and out in the order they went in', {z: 18}), q(140, 155, 360, 65, box(140, 155, 360, 65, 'LinkedHashMap', 'good', {m: 1, z: 25}))],
  },
  'list-int-illegal': {
    hook: 'After erasure only objects are left, and int is not one.',
    draw: (p) => p.rows([['List<int>', 'compile error', 'bad'], ['List<Integer>', 'works: int is boxed', 'good', 'b']], {z: 22}),
  },
  'equals-without-hashcode': {
    hook: 'Twins sent to different rooms never meet.',
    draw: ({q}) => [box(20, 30, 180, 70, 'p1 = (1, 2)', 'info', {m: 1, z: 20}), box(20, 150, 180, 70, 'p2 = (1, 2)', 'info', {m: 1, z: 20}), t(110, 131, 'equals: true', {b: 1, z: 18}), arrow(205, 65, 293, 65), arrow(205, 185, 293, 185), q(300, 30, 320, 70, box(300, 30, 320, 70, 'bucket 3', 'gray', {z: 21})), q(300, 150, 320, 70, box(300, 150, 320, 70, 'bucket 11: not found', 'bad', {z: 21}))],
  },
  'reflection': {
    hook: 'Reflection: call it by its name, at your own risk.',
    draw: ({q}) => [box(20, 85, 180, 80, '"testLogin"\na name as text', 'info', {z: 20}), arrow(205, 125, 243, 125), q(250, 85, 180, 80, box(250, 85, 180, 80, 'found and called\nat runtime', 'good', {z: 20})), q(450, 85, 170, 80, box(450, 85, 170, 80, 'slower, no\ncompiler check', 'bad', {z: 20}))],
  },
  'functional-interface': {
    hook: 'One empty slot in the interface, one lambda to fill it.',
    draw: ({q}) => [box(20, 85, 220, 80, '(a, b) -> a - b', 'info', {m: 1, z: 21}), arrow(245, 125, 293, 125), q(300, 55, 320, 140, box(300, 55, 320, 140, 'Comparator<Integer>\n1 abstract method,\n2 parameters', 'good', {z: 21}))],
  },
  'streams-lazy': {
    hook: 'The pipes stay dry until you open the tap at the end.',
    draw: ({q}) => [...['stream()', 'filter', 'map'].flatMap((s, i) => [box(20 + i * 145, 60, 120, 70, s, 'gray', {m: 1, z: 19}), arrow(143 + i * 145, 95, 161 + i * 145, 95)]), box(460, 60, 160, 70, 'collect', 'info', {m: 1, z: 21}), q(20, 160, 410, 60, box(20, 160, 410, 60, 'lazy: nothing has run yet', 'gray', {z: 21})), q(460, 160, 160, 60, box(460, 160, 160, 60, 'now it runs', 'good', {z: 21}))],
  },
};
