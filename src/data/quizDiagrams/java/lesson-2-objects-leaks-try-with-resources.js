import {box} from '../kit.js';

export default {
  'pattern-cache': {
    hook: 'Build the machine once, use it a thousand times.',
    draw: (p) => p.rows([['s.matches("…") in a loop', 'builds the regex each time', 'bad'], ['static final Pattern P', 'built once', 'good', 'b']], {z: 19}),
  },
  'long-autobox': {
    hook: 'Big L, big cost.',
    draw: (p) => p.rows([['Long sum', 'new object at every +=', 'bad'], ['long sum', 'just a number', 'good']], {z: 23}),
  },
  'finalize-lock': {
    hook: 'Do not wait for the cleaner to return your key.',
    draw: ({q, chain}) => [chain([['object\nunreachable', 'info', 0, {z: 21}], ['GC runs?', 'gray', 0, {z: 21}], ['lock released later …\nor never', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'finalizer-attack': {
    hook: 'The house burned down, but the ghost still walks.',
    draw: ({q, chain}) => [chain([['constructor\nthrows', 'warn', 0, {z: 21}], ['finalize() runs', 'gray', 0, {z: 21}], ['attacker gets a\nhalf-built object', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'make the class final', 'good', {z: 21}))],
  },
  'autocloseable': {
    hook: 'Close the door on your way out, by yourself.',
    draw: ({q, term}) => [term(20, 31, 600, 122, ['{?|try (var in = new FileInputStream(f))} {', '  …', '}'], {z: 20}), q(20, 172, 600, 60, box(20, 172, 600, 60, 'closed at the end of the block, always', 'good', {z: 21}))],
  },
  'suppressed': {
    hook: 'The first shout is kept, the second stands below.',
    draw: ({q, chain}) => [chain([['readLine throws A', 'bad', 0, {z: 21}], ['close throws B', 'warn', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'A is thrown, B is suppressed inside it', 'good', {z: 21}))],
  },
};
