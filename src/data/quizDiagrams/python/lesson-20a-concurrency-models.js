import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'sleep-gil': {
    hook: 'A sleeping thread puts the GIL down for others.',
    draw: ({q}) => [t(20, 75, 'thread 1', {a: 'start', b: 1, z: 18}), box(120, 40, 120, 60, 'works', 'info', {z: 19}), box(250, 40, 240, 60, 'time.sleep()', 'gray', {m: 1, z: 19}), box(500, 40, 120, 60, 'works', 'info', {z: 19}), t(20, 185, 'thread 2', {a: 'start', b: 1, z: 18}), q(250, 150, 240, 60, box(250, 150, 240, 60, 'gets the GIL, runs', 'good', {z: 19})), arrow(370, 105, 370, 143, GREEN)],
  },
  'cpu-processes': {
    hook: 'One GIL per process. More cores need more processes.',
    draw: ({q}) => [t(165, 32, 'threads', {b: 1, z: 18}), t(475, 32, 'processes', {b: 1, z: 18}), q(20, 48, 290, 180, box(20, 48, 290, 180, '', 'bad'), t(165, 85, '1 GIL', {b: 1, z: 22}), t(165, 130, 'one core busy,', {z: 18}), t(165, 155, 'the others wait', {z: 18})), q(330, 48, 290, 180, box(330, 48, 290, 180, '', 'good'), ...[0, 1, 2, 3].map((i) => box(345 + (i % 2) * 133, 62 + Math.floor(i / 2) * 80, 127, 70, `GIL ${i + 1}\ncore ${i + 1}`, 'plain', {z: 18})))],
  },
  'async-stuck': {
    hook: 'One thread, no await: nobody else gets a turn.',
    draw: ({q}) => [t(20, 40, 'event loop: 1 thread', {a: 'start', b: 1, z: 18}), box(20, 60, 600, 65, 'is_prime(huge)   no await inside', 'warn', {m: 1, z: 20}), t(20, 170, 'spinner', {a: 'start', b: 1, z: 18}), q(120, 145, 500, 65, box(120, 145, 500, 65, 'never gets a turn, never appears', 'bad', {z: 21}))],
  },
  'thread-spinner': {
    hook: 'Threads are interrupted every 5 ms, so the spinner sneaks in.',
    draw: ({q}) => [t(20, 75, 'is_prime', {a: 'start', b: 1, z: 18, m: 1}), t(20, 185, 'spinner', {a: 'start', b: 1, z: 18, m: 1}), box(130, 40, 490, 60, 'thread 1: computes', 'info', {z: 19}), q(130, 150, 490, 60, ...[0, 1, 2, 3, 4, 5].map((i) => box(130 + i * 83, 150, 74, 60, 'tick', 'good', {z: 18})))],
  },
};
