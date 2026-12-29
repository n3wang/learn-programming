import {box} from '../kit.js';

export default {
  'thread-safety-levels': {
    hook: '"Unconditionally": you never bring your own lock.',
    draw: (p) => p.rows([['String', 'immutable', 'info'], ['ConcurrentHashMap', 'unconditionally safe', 'good'], ['Collections.synchronizedMap', 'conditionally: lock to iterate', 'warn'], ['HashMap', 'not thread-safe', 'bad']], {z: 18, lw: 310}),
  },
  'private-lock': {
    hook: 'Keep the key in your own pocket.',
    draw: (p) => p.rows([['synchronized void add()', 'a client can lock the\nobject, and never let go', 'bad'], ['private final Object lock', 'nobody else can reach it', 'good', 'b']], {z: 19, lw: 320}),
  },
  'lazy-init-default': {
    hook: 'Make it now, unless making it hurts.',
    draw: (p) => p.rows([['most fields', 'normal, right away', 'good'], ['costly AND rarely used', 'lazy, after measuring', 'warn']], {m: 0, z: 21}),
  },
  'holder-class': {
    hook: 'The holder sleeps until somebody knocks.',
    draw: ({q, term}) => [term(20, 31, 600, 122, ['private static class Holder {', '  static final Foo F = make(); }', 'static Foo get() { return Holder.F; }'], {z: 20}), q(20, 172, 600, 60, box(20, 172, 600, 60, 'loaded on first use, once, no lock', 'good', {z: 21}))],
  },
  'double-checked-volatile': {
    hook: 'Without volatile you may get a half-built house.',
    draw: ({q, chain}) => [chain([['thread A builds', 'info', 0, {z: 21}], ['field is\nnot null', 'gray', 0, {z: 21}], ['thread B gets a\nhalf-built object', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'volatile', 'good', {m: 1, z: 21}))],
  },
  'no-scheduler': {
    hook: 'Do not build on luck.',
    draw: (p) => p.rows([['Thread.yield(), priorities', 'works here, fails there', 'bad'], ['few running threads, no busy wait', 'works everywhere', 'good', 'b']], {m: 0, z: 18, lw: 330}),
  },
  'avoid-serialization': {
    hook: 'Never open a package from a stranger.',
    draw: ({q, chain}) => [chain([['bytes from\noutside', 'warn', 0, {z: 21}], ['readObject()', 'gray', 0, {m: 1, z: 21}], ['attack\ncode runs', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'use JSON or protobuf', 'good', {z: 21}))],
  },
  'serializable-cost': {
    hook: 'You show your insides, and never take it back.',
    draw: (p) => p.rows([['private fields', 'part of the public API', 'bad'], ['deserializing', 'a hidden constructor', 'bad'], ['every release', 'more to test', 'bad']], {m: 0, z: 20}),
  },
  'transient': {
    hook: 'transient: this one stays home.',
    draw: (p) => p.rows([['String name', 'saved', 'info'], ['transient int cache', 'skipped: back as 0', 'good']], {heads: ['field', 'after saving and loading'], z: 22}),
  },
  'readobject-validate': {
    hook: 'readObject is a back door. Put a guard there too.',
    draw: (p) => p.rows([['new Period(…)', 'checks run', 'info'], ['readObject(bytes)', 'skips them:\ncheck and copy again', 'bad']], {z: 21}),
  },
  'instance-control': {
    hook: 'Only one? Enum.',
    draw: (p) => p.rows([['class + readResolve', 'can be tricked', 'warn'], ['enum Elvis { INSTANCE }', 'the JVM guarantees one', 'good', 'b']], {z: 21}),
  },
  'serialization-proxy': {
    hook: 'Send a letter, not yourself. Then build again by the front door.',
    draw: ({q, chain}) => [chain([['Period', 'info', 0, {z: 21}], ['proxy\n(plain data)', 'good', 1, {z: 21}], ['bytes', 'gray', 0, {z: 21}], ['proxy', 'good', 1, {z: 21}], ['new\nPeriod(…)\n+ checks', 'good', 1, {z: 21}]], {y: 87, h: 80, gap: 26})],
  },
};
