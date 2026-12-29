export default {
  'c-stays-first': {
    hook: 'While z lives, c lives.',
    draw: ({q, chain}) => [chain([['maybe z', 'info', 0, {z: 21}], ['c is best then', 'good', 1, {z: 21}], ['keep c', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'c-goes-second': {
    hook: 'I know that you are smart.',
    draw: ({q, chain}) => [chain([['P2 is\nrational', 'info', 0, {z: 21}], ['z is out', 'good', 1, {z: 21}], ['P1 knows\nit', 'good', 1, {z: 21}], ['c is out', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'what-remains': {
    hook: 'The wrong ones are out. The rest is open.',
    draw: (p) => p.rows([['c and z', 'will not be played', 'good'], ['a or b, x or y?', 'nobody knows', 'warn']], {m: 0}),
  },
};
