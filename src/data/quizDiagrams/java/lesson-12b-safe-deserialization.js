export default {
  'readobject-copy': {
    hook: 'Copy first, then check: the thief still holds the Date.',
    draw: ({q, term}) => [term(20, 64, 600, 122, ['s.defaultReadObject();', '{?|start = new Date(start.getTime());}', '{?|if (start.after(end)) throw …;}'], {z: 20})],
  },
  'readobject-override': {
    hook: 'Do not ask the child before it is dressed.',
    draw: ({q, chain}) => [chain([['parent\nreadObject', 'info', 0, {z: 21}], ['calls hook()', 'gray', 0, {z: 21}], ['child fields\nnot read yet', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'readresolve-field': {
    hook: 'Somebody can photograph the twin before it is removed.',
    draw: ({q, chain}) => [chain([['bytes', 'info', 0, {z: 21}], ['second Elvis\nexists briefly', 'warn', 1, {z: 21}], ['attacker keeps\na reference', 'bad', 1, {z: 21}], ['readResolve', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'enum-singleton': {
    hook: 'Only one? Enum.',
    draw: (p) => p.rows([['class + readResolve', 'one mistake: two objects', 'warn'], ['enum { INSTANCE }', 'the JVM guards it', 'good', 'b']], {z: 21}),
  },
};
