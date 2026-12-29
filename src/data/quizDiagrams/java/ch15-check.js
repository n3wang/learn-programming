import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'threads-share': {
    hook: 'Flatmates share the kitchen (heap), but each has a bed (stack).',
    draw: ({q}) => [box(20, 15, 600, 220, '', 'plain'), t(40, 42, 'one process', {a: 'start', b: 1, z: 18}), q(40, 55, 560, 60, box(40, 55, 560, 60, 'shared: heap, globals, open files', 'good', {z: 21})), ...[0, 1, 2].map((i) => q(40 + i * 190, 130, 180, 90, box(40 + i * 190, 130, 180, 90, `thread ${i + 1}\nown stack`, 'info', {z: 20})))],
  },
  'process-vs-thread': {
    hook: 'Processes are houses, threads are roommates.',
    draw: (p) => p.rows([['process', 'own memory, heavy', 'info'], ['thread', 'shared memory, light', 'good']], {z: 22}),
  },
  'run-vs-start': {
    hook: 'run() does it yourself. start() hires somebody.',
    draw: (p) => p.rows([['t.run()', 'the current thread\ndoes the work', 'bad'], ['t.start()', 'a new thread\ncalls run()', 'good']], {z: 22}),
  },
  'lost-update': {
    hook: 'Both read 5, both write 6: one count is lost.',
    draw: ({q}) => [t(60, 85, 'thread A', {b: 1, z: 18}), t(60, 175, 'thread B', {b: 1, z: 18}), box(120, 50, 130, 56, 'read 5', 'info', {z: 20}), box(180, 140, 130, 56, 'read 5', 'info', {z: 20}), q(330, 50, 130, 56, box(330, 50, 130, 56, 'write 6', 'bad', {z: 20})), q(390, 140, 130, 56, box(390, 140, 130, 56, 'write 6', 'bad', {z: 20})), q(530, 85, 100, 75, t(580, 118, 'not 7', {b: 1, z: 24, c: RED}))],
  },
  'runnable-over-thread': {
    hook: 'Write the recipe (Runnable), let anyone cook it.',
    draw: ({q}) => [box(20, 25, 260, 75, 'class A extends Thread', 'gray', {m: 1, z: 18}), arrow(285, 62, 333, 62), q(340, 25, 280, 75, box(340, 25, 280, 75, 'your one superclass\nis used up', 'bad', {z: 20})), box(20, 145, 260, 75, 'Runnable task', 'info', {m: 1, z: 20}), arrow(285, 182, 333, 182), q(340, 145, 280, 75, box(340, 145, 280, 75, 'free to extend,\nfits any thread pool', 'good', {z: 20}))],
  },
  'synchronized-same-lock': {
    hook: 'One object, one key: the second one waits.',
    draw: ({q}) => [box(20, 35, 170, 65, 'thread 1: a()', 'info', {z: 20}), box(20, 150, 170, 65, 'thread 2: b()', 'info', {z: 20}), lock(300, 95), t(320, 200, 'lock of this', {b: 1, z: 18}), arrow(195, 67, 283, 105), arrow(195, 182, 283, 145, GRAY, {d: 1}), q(420, 35, 200, 65, box(420, 35, 200, 65, '1 runs', 'good', {z: 22})), q(420, 150, 200, 65, box(420, 150, 200, 65, '2 waits', 'bad', {z: 22}))],
  },
  'volatile-not-atomic': {
    hook: 'volatile lets you see it, not own it.',
    draw: ({q}) => [t(320, 45, 'volatile int count;   count++', {m: 1, b: 1, z: 22}), q(60, 75, 520, 60, ...['read', 'add 1', 'write'].flatMap((s, i) => [box(60 + i * 190, 75, 140, 60, s, 'info', {z: 21}), i < 2 ? arrow(204 + i * 190, 105, 244 + i * 190, 105) : ''])), q(60, 165, 520, 60, box(60, 165, 520, 60, 'three steps: another thread can slip in', 'bad', {z: 21}))],
  },
  'unlock-finally': {
    hook: 'If you leave through the window, the door must still unlock.',
    draw: (p) => p.rows([['lock(); work();\nunlock();', 'work() throws:\nlocked forever', 'bad'], ['try { work(); }\nfinally { unlock(); }', 'always unlocked', 'good']]),
  },
  'deadlock-conditions': {
    hook: 'Only I, I hold, no taking away, in a circle. Hunger is not on the list.',
    draw: ({q}) => [...['mutual exclusion', 'hold and wait', 'no preemption', 'circular wait'].map((s, i) => q(30 + (i % 2) * 300, 45 + Math.floor(i / 2) * 65, 280, 55, box(30 + (i % 2) * 300, 45 + Math.floor(i / 2) * 65, 280, 55, s, 'info', {z: 21}))), t(320, 30, 'all four needed for a deadlock', {b: 1, z: 18}), q(180, 180, 280, 50, box(180, 180, 280, 50, 'starvation: not one', 'bad', {z: 21}))],
  },
  'philosophers-order': {
    hook: 'Low number first, and the circle cannot close.',
    draw: ({q}) => [t(150, 32, 'all take left first', {b: 1, z: 18}), t(480, 32, 'lower number first', {b: 1, z: 18}), box(30, 50, 240, 110, 'each holds one,\neach waits', 'bad', {z: 22}), q(360, 50, 240, 110, box(360, 50, 240, 110, 'last one asks for 1\nbefore 5: it waits\nwith empty hands', 'good', {z: 19})), t(150, 200, 'circle: deadlock', {b: 1, z: 20, c: RED}), q(380, 175, 200, 45, t(480, 205, 'no circle', {b: 1, z: 22, c: GREEN}))],
  },
  'countdown-latch': {
    hook: 'Rocket start: 3, 2, 1, 0, go.',
    draw: ({q}) => [...['worker 1', 'worker 2', 'worker 3'].map((s, i) => box(20, 25 + i * 70, 150, 56, s, 'info', {z: 20})), ...[53, 123, 193].map((y) => arrow(175, y, 233, 123 + (y - 123) / 4)), q(240, 80, 200, 90, box(240, 80, 200, 90, 'CountDownLatch\n3 → 2 → 1 → 0', 'good', {z: 20})), arrow(445, 125, 483, 125), box(490, 85, 130, 80, 'main\ngoes on', 'gray', {z: 21})],
  },
  'blocking-queue': {
    hook: 'Full: the giver waits. Empty: the taker waits.',
    draw: ({q}) => [box(20, 60, 140, 75, 'producer', 'info', {z: 21}), arrow(165, 97, 213, 97), q(220, 60, 200, 75, box(220, 60, 200, 75, 'BlockingQueue', 'good', {m: 1, z: 20})), arrow(425, 97, 473, 97), box(480, 60, 140, 75, 'consumer', 'info', {z: 21}), q(20, 170, 280, 50, box(20, 170, 280, 50, 'put waits when full', 'gray', {z: 20})), q(340, 170, 280, 50, box(340, 170, 280, 50, 'take waits when empty', 'gray', {z: 20}))],
  },
};
