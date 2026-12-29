export default {
  'junit3-typo': {
    hook: 'A misspelled name is silent.',
    draw: ({q, chain}) => [chain([['tsetFoo()', 'warn', 0, {m: 1, z: 21}], ['JUnit 3 looks\nfor "test…"', 'gray', 0, {z: 21}], ['skipped,\nno warning', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'retention-runtime': {
    hook: 'RUNTIME: still there when the program runs.',
    draw: (p) => p.rows([['SOURCE', 'gone after compiling', 'gray'], ['CLASS', 'in the file, not at runtime', 'gray'], ['RUNTIME', 'visible to reflection', 'good']], {z: 21}),
  },
  'marker-interface': {
    hook: 'A marker interface is a type: the compiler can check it.',
    draw: (p) => p.rows([['serialize(Serializable s)', 'wrong type: compile error', 'good'], ['@Serializable', 'wrong type: found at runtime', 'warn']], {z: 19, lw: 320}),
  },
  'marker-annotation': {
    hook: 'Only an annotation can stick to a method.',
    draw: (p) => p.rows([['marker interface', 'classes only', 'warn'], ['marker annotation', 'class, method, field …', 'good']], {z: 21, m: 0}),
  },
};
