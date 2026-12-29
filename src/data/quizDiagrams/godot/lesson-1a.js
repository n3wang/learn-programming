export default {
  'must-quit': {
    hook: 'Say goodbye, or it never leaves.',
    draw: (p) => p.rows([['without quit()', 'runs on until timeout', 'bad'], ['with quit()', 'ends', 'good']], {m: 0}),
  },
  'init-start': {
    hook: 'The first door is _init.',
    draw: ({q, term}) => [term(20, 47, 600, 156, ['extends SceneTree', 'func {?|_init}():', '    print("hi")', '    quit()'], {z: 20})],
  },
};
