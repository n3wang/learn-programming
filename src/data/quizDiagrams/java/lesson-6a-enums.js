import {t, box} from '../kit.js';

export default {
  'int-enum-compiled': {
    hook: 'The number is baked into the client like a raisin.',
    draw: ({q, chain}) => [chain([['APPLE_FUJI\n= 0', 'info', 0, {m: 1, z: 21}], ['client compiled:\nhas 0 inside', 'gray', 0, {z: 21}], ['you\nreorder', 'warn', 0, {z: 21}], ['client still\nuses 0: wrong', 'bad', 1, {z: 21}]], {y: 87, h: 80, gap: 26})],
  },
  'constant-specific-method': {
    hook: 'No apply, no compile.',
    draw: (p) => p.rows([['switch (this)', 'new constant forgotten:\nfails at runtime', 'bad'], ['PLUS("+") { apply(…) }', 'forgotten: does not compile', 'good', 'b']], {z: 20}),
  },
  'bitfield-enumset': {
    hook: 'A mystery number, or a set you can read.',
    draw: (p) => p.rows([['BOLD | ITALIC', '3 (what is 3?)', 'bad'], ['EnumSet.of(BOLD, ITALIC)', '[BOLD, ITALIC]', 'good', 'b']], {rm: 1, z: 19}),
  },
  'set-parameter': {
    hook: 'Ask for "a Set", get the fast one anyway.',
    draw: (p) => p.rows([['applyStyles(EnumSet<Style>)', 'too narrow', 'warn'], ['applyStyles(Set<Style>)', 'EnumSet still fits', 'good', 'b']], {z: 18}),
  },
  'ordinal-buckets': {
    hook: 'A shelf with numbers, or a shelf with names?',
    draw: (p) => p.rows([['buckets[p.ordinal()]', 'index 2 = what?', 'bad'], ['EnumMap<LifeCycle, …>', '{ANNUAL=…, …}', 'good', 'b']], {z: 20}),
  },
  'enummap-class-token': {
    hook: 'Tell the map which enum: show the class.',
    draw: ({q}) => [t(320, 38, 'new EnumMap<>(LifeCycle.class)', {b: 1, z: 21, w: 600, m: 1}), q(40, 92, 560, 100, box(40, 92, 560, 100, 'the Class object gives the key type at runtime', 'good', {z: 23}))],
  },
};
