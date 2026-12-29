export default {
  'tick-moves': {
    hook: 'Tick: one step to you.',
    draw: ({q, chain}) => [chain([['tick(delta)', 'info', 0, {z: 21}], ['each living\nenemy', 'gray', 0, {z: 21}], ['one step to\nthe player', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'finish-line': {
    hook: 'You run through the line.',
    draw: (p) => p.rows([['StaticBody2D', 'you bump into it', 'bad', ''], ['Area2D', 'you run through,\nit sees you', 'good', 'l']], {m: 0}),
  },
};
