import {t, box} from '../kit.js';

export default {
  'multiple-inheritance': {
    hook: 'Two parents, one grandparent, twice.',
    draw: ({q, chain}) => [chain([['D', 'info', 0, {z: 21}], ['B and C', 'gray', 0, {z: 21}], ['both have\nan A', 'bad', 1, {z: 21}], ['which A?', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'a tree is simple, a net is not', 'good', {z: 21}))],
  },
  'virtual-draw': {
    hook: 'Each one knows how to draw itself.',
    draw: (p) => p.rows([['switch on the type', 'new shape: change\nevery switch', 'bad'], ['virtual Draw()', 'new shape: one new class', 'good']], {m: 0}),
  },
  'virtual-destructor': {
    hook: 'Clean the whole house, not just the hall.',
    draw: ({rows}) => [t(320, 32, 'Base* p = new Derived; delete p;', {b: 1, z: 19, w: 600, m: 1}), rows([['normal destructor', 'only Base is cleaned', 'bad'], ['virtual destructor', 'Derived and Base', 'good']], {heads: ['', ''], m: 0})],
  },
  'window-has-rectangle': {
    hook: 'A window is not a rectangle. It has one.',
    draw: (p) => p.rows([['Window is a Rectangle', 'strange, tied together', 'bad'], ['Window has a Rectangle', 'simple, easy to test', 'good']], {m: 0}),
  },
  'raii-cleanup': {
    hook: 'You leave the room, the light goes off.',
    draw: (p) => p.rows([['return', 'cleaned', 'good'], ['early return', 'cleaned', 'good'], ['exception', 'cleaned', 'good']], {m: 0}),
  },
  'singleton-risk': {
    hook: 'A door from every room to every room.',
    draw: ({q, chain}) => [chain([['audio, AI, UI', 'info', 0, {z: 21}], ['Singleton', 'gray', 0, {z: 21}], ['hidden\nglobal state', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'hard to test', 'bad', {z: 21}))],
  },
  'override-keyword': {
    hook: '"I wanted to replace that one."',
    draw: (p) => p.rows([['Draw(int) for Draw(float)', 'a new function, no word', 'bad'], ['with override', 'compiler says: error', 'good']], {m: 0}),
  },
  'too-much-auto': {
    hook: 'What is in this box?',
    draw: (p) => p.rows([['auto x = f();', 'what type? Look in f', 'bad'], ['int x = f();', 'you see it', 'good']], {m: 0}),
  },
  'new-standard-wait': {
    hook: 'Not all shops have the new part.',
    draw: ({rows, q}) => [rows([['compiler for PC', 'has it', 'good'], ['compiler for a console', 'maybe not yet', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'and changing old code costs time', 'good', {z: 20}))],
  },
  'user-or-programmer': {
    hook: 'Whose fault? It depends where you stand.',
    draw: (p) => p.rows([['who calls Load() says', '"I am the user"', 'info'], ['who wrote Load() says', '"you gave me a bad path"', 'warn']], {m: 0}),
  },
  'placeholder-asset': {
    hook: 'One bad brick, the house still stands.',
    draw: (p) => p.rows([['crash', 'the whole team waits', 'bad'], ['big red "MISSING"', 'all see it, all go on', 'good']], {m: 0}),
  },
  'bug-stop-now': {
    hook: 'Do not drive on with a broken brake.',
    draw: (p) => p.rows([['bad file from the user', 'say it, go on', 'good'], ['bug in our code', 'stop now: state\nmay be broken', 'bad']], {m: 0}),
  },
  'return-codes': {
    hook: 'Pass the bad news up, floor by floor.',
    draw: ({q, chain}) => [chain([['error in D', 'bad', 0, {z: 21}], ['C must\npass it', 'warn', 1, {z: 21}], ['B must\npass it', 'warn', 1, {z: 21}], ['A can\nfix it', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'raii-exceptions': {
    hook: 'On the way out, each one cleans up.',
    draw: ({q, chain}) => [chain([['throw', 'bad', 0, {z: 21}], ['stack\nunwinds', 'good', 1, {z: 21}], ['destructors\nrun', 'good', 1, {z: 21}], ['catch', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'assert-else': {
    hook: 'Do not steal the else of others.',
    draw: (p) => p.rows([['if (!e) {…}', 'may take the wrong else', 'bad'], ['if (e) {} else {…}', 'always safe', 'good']], {m: 0}),
  },
  'assert-vs-static': {
    hook: 'Check while driving, or in the factory.',
    draw: (p) => p.rows([['ASSERT', 'at run time,\ncan be removed', 'good'], ['static_assert', 'at compile time', 'good']], {m: 0}),
  },
};
