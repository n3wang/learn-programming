import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'result-has-n': {
    hook: 'Runners arrive in any order, so each wears a number.',
    draw: ({q}) => [t(110, 32, 'jobs', {b: 1, z: 18}), t(480, 32, 'results arrive', {b: 1, z: 18}), ...['n = 2', 'n = 99991', 'n = 7'].map((s, i) => box(20, 48 + i * 62, 180, 50, s, 'info', {m: 1, z: 18})), arrow(210, 135, 333, 135), q(340, 48, 280, 174, ...['n=2      True', 'n=7      True', 'n=99991  True'].map((s, i) => box(340, 48 + i * 62, 280, 50, s, 'good', {m: 1, z: 18})))],
  },
  'poison-pill': {
    hook: 'A copied object() is a stranger. None is None everywhere.',
    draw: (p) => p.rows([['object()', 'new object after pickle:\nis fails', 'bad'], ['None, 0, ...', 'the same value\nin the child', 'good']], {heads: ['sentinel sent to a process', 'the child sees']}),
  },
  'threads-slower': {
    hook: 'More cooks, one knife: they only pass it around.',
    draw: ({q}) => [t(20, 32, 'time for is_prime work (CPython)', {a: 'start', b: 1, z: 17}), ...[['1 thread', 200, 'gray'], ['4 threads', 260, 'bad'], ['8 threads', 330, 'bad'], ['processes', 70, 'good']].flatMap(([s, w, c], i) => [t(20, 72 + i * 48, s, {a: 'start', z: 17, b: 1}), i ? q(130, 48 + i * 48, 350, 38, box(130, 48 + i * 48, w, 38, '', c)) : box(130, 48, w, 38, '', c)])],
  },
  'wsgi-processes': {
    hook: 'The server forks. Your view stays simple.',
    draw: ({q}) => [box(20, 85, 150, 80, 'requests', 'info', {z: 20}), arrow(175, 125, 213, 125), box(220, 85, 150, 80, 'app server\n(gunicorn)', 'gray', {z: 19}), q(420, 25, 200, 200, ...[0, 1, 2, 3].map((i) => box(420, 25 + i * 52, 200, 44, `Python process ${i + 1}`, 'good', {z: 17}))), arrow(375, 125, 413, 125)],
  },
  'task-queue': {
    hook: 'Drop the order at the counter and go. The kitchen cooks later.',
    draw: ({q}) => [box(20, 40, 130, 80, 'view', 'info', {z: 22}), arrow(155, 80, 203, 80), q(210, 40, 170, 80, box(210, 40, 170, 80, 'queue: job', 'good', {z: 20})), arrow(385, 80, 443, 80), q(450, 40, 170, 80, box(450, 40, 170, 80, 'worker, later\nany machine', 'good', {z: 19})), arrow(85, 125, 85, 168), box(20, 175, 270, 50, 'answers the user at once', 'gray', {z: 18})],
  },
};
