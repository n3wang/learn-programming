import {t, box, arrow, cross, RED} from '../kit.js';

export default {
  'exceptions-not-control': {
    hook: 'Do not use the fire alarm as a doorbell.',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['try { while (true) a[i++].go(); }', 'catch (ArrayIndexOutOfBounds…) {}'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'slow, and hides\nreal bugs', 'bad', {z: 21}))],
  },
  'checked-exception': {
    hook: 'Can they fix it? Checked. Is it your bug? Unchecked.',
    draw: (p) => p.rows([['insufficient funds', 'caller can react: checked', 'good'], ['index −1', 'a bug: runtime exception', 'info']], {m: 0, z: 20}),
  },
  'avoid-checked': {
    hook: 'Offer a box that may be empty, not a bomb.',
    draw: (p) => p.rows([['throws CheckedException', 'every caller needs try/catch', 'warn'], ['Optional<T> get()', 'empty = no', 'good', 'b'], ['hasNext() + next()', 'ask first', 'good', 'b']], {z: 19}),
  },
  'illegal-argument': {
    hook: 'Bad Argument from you, bad State in me.',
    draw: (p) => p.rows([['IllegalArgumentException', 'your value is wrong', 'good', 'b'], ['IllegalStateException', 'the object is not ready', 'info'], ['UnsupportedOperation…', 'cannot do that at all', 'gray']], {lw: 330, z: 19}),
  },
  'exception-translation': {
    hook: 'Translate it for the boss, but attach the original.',
    draw: ({q, chain}) => [chain([['NumberFormat\nException', 'bad', 0, {m: 1, z: 21}], ['catch, wrap', 'good', 1, {z: 21}], ['ConfigException\n(msg, e)', 'good', 0, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'translation, and the cause is kept', 'good', {z: 21}))],
  },
  'exception-detail': {
    hook: 'Tell the doctor the numbers.',
    draw: (p) => p.rows([['"error"', 'useless', 'bad'], ['"index 9, size 5"', 'shows what failed', 'good', 'b'], ['"password = …"', 'never secrets', 'bad', 'b']], {z: 21}),
  },
  'failure-atomicity': {
    hook: 'If it fails, nothing happened.',
    draw: ({q, chain}) => [chain([['object: A', 'info', 0, {z: 21}], ['call fails', 'gray', 0, {z: 21}], ['object: still A', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'check first, change after', 'good', {z: 21}))],
  },
  'ignored-exception': {
    hook: 'An empty catch is a smoke alarm without a battery.',
    draw: (p) => p.rows([['catch (E e) { }', 'the error disappears', 'bad'], ['catch (E ignored) {\n  // why it is fine }', 'only then', 'good', 'b']], {z: 19}),
  },
  'stop-requested': {
    hook: 'You waved, but the other one never looked.',
    draw: ({q}) => [box(20, 40, 180, 75, 'main:\nstop = true', 'info', {m: 1, z: 20}), box(440, 40, 180, 75, 'worker:\nwhile (!stop)', 'info', {m: 1, z: 20}), q(205, 40, 230, 75, arrow(210, 77, 432, 77, RED, {d: 1}), cross(320, 77, 13)), q(20, 150, 290, 70, box(20, 150, 290, 70, 'may never see it,\nmay run forever', 'bad', {z: 20})), q(330, 150, 290, 70, box(330, 150, 290, 70, 'volatile or\nsynchronized', 'good', {z: 20}))],
  },
  'serial-number': {
    hook: '++ is three moves, and somebody can step in.',
    draw: ({q, chain}) => [t(320, 38, 'volatile int n;  n++', {b: 1, z: 21, w: 600, m: 1}), chain([['read n', 'info', 1, {z: 21}], ['add 1', 'info', 1, {z: 21}], ['write n', 'info', 1, {z: 21}]], {y: 70, h: 80}), q(20, 172, 290, 60, box(20, 172, 290, 60, 'two threads, same number', 'bad', {z: 21})), q(330, 172, 290, 60, box(330, 172, 290, 60, 'AtomicLong', 'good', {z: 21}))],
  },
  'alien-method': {
    hook: 'Do not call a stranger while you hold the only key.',
    draw: ({q, chain}) => [chain([['you hold\nthe lock', 'warn', 0, {z: 21}], ['call client\ncode', 'gray', 0, {z: 21}], ['it wants a lock too:\ndeadlock', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'executor': {
    hook: 'Hand out tasks, do not hire a person for each one.',
    draw: ({q}) => [...[0, 1, 2, 3].map((i) => box(20 + i * 62, 90, 54, 70, 'task', 'info', {z: 16})), arrow(272, 125, 313, 125), q(320, 50, 300, 150, box(320, 50, 300, 150, '', 'plain'), t(470, 82, 'ExecutorService', {m: 1, b: 1, z: 20}), ...[0, 1, 2].map((i) => box(335 + i * 93, 105, 84, 70, `thread\n${i + 1}`, 'good', {z: 18})))],
  },
  'concurrency-utilities': {
    hook: 'Buy the lock, do not build it.',
    draw: (p) => p.rows([['wait / notify', 'easy to get wrong', 'bad'], ['BlockingQueue', 'hand things over', 'info', 'l'], ['CountDownLatch', 'wait for N tasks', 'info', 'l'], ['ConcurrentHashMap', 'share a map', 'info', 'l']], {z: 19}),
  },
};
