export default {
  'equals-symmetry': {
    hook: 'If I am like you, you must be like me.',
    draw: (p) => p.rows([['cis.equals("polish")', 'true', 'info'], ['"polish".equals(cis)', 'false', 'info'], ['the rule', 'broken symmetry', 'good']], {z: 21}),
  },
  'point-composition': {
    hook: 'Do not BE a Point, HAVE a Point.',
    draw: (p) => p.rows([['extends Point + color', 'symmetric or transitive:\nnever both', 'bad'], ['Point point; Color color;', 'composition', 'good', 'b']], {z: 20}),
  },
  'treeset-copy': {
    hook: 'Pour it into a new pot.',
    draw: ({q, chain}) => [chain([['HashSet s', 'info', 0, {m: 1, z: 21}], ['new\nTreeSet<>(s)', 'good', 1, {m: 1, z: 21}], ['sorted copy', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'hashcode-minus': {
    hook: 'Minus can jump over the edge.',
    draw: (p) => p.rows([['big − (−big)', 'overflow: wrong sign', 'bad'], ['Integer.compare(a, b)', 'always right', 'good', 'b']], {z: 21}),
  },
};
