import {t, box, line, arrow, cross, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'time-wait': {
    hook: 'real minus (user + sys) is mostly waiting.',
    draw: ({q}) => [
      t(320, 30, '30 seconds on the clock', {b: 1, z: 18}),
      box(30, 55, 580, 55, '', 'gray'), box(30, 55, 8, 55, '', 'good'),
      t(46, 135, 'CPU: 0.2 s', {a: 'start', c: GREEN, b: 1}), q(200, 62, 250, 41, t(325, 90, 'waiting: 29.8 s', {b: 1, z: 20, c: AMBER})),
      t(320, 190, 'user = own code   sys = kernel working for it', {c: GRAY, z: 16}),
    ],
  },
  'nice-scale': {
    hook: 'Nicer to others = less for me.',
    draw: ({q}) => [
      line(60, 125, 580, 125, GRAY, {w: 6}),
      ...[['-20', 60], ['0', 327], ['19', 580]].map(([v, x]) => box(x - 35, 100, 70, 50, v, 'plain', {m: 1, z: 22})),
      q(20, 165, 160, 55, box(20, 165, 160, 55, 'most CPU', 'good', {z: 18})), q(460, 165, 160, 55, box(460, 165, 160, 55, 'least CPU', 'warn', {z: 18})),
      t(320, 50, 'nice value', {b: 1, z: 20}),
    ],
  },
  'busy-mount': {
    hook: 'fuser -m: who is sitting on this Mount?',
    draw: ({q}) => [
      box(400, 60, 220, 130, '/mnt\nbusy', 'bad', {m: 1, z: 22}),
      box(30, 40, 180, 60, 'shell: cd /mnt', 'gray', {m: 1, z: 16}), box(30, 150, 180, 60, 'less /mnt/log', 'gray', {m: 1, z: 16}),
      arrow(215, 70, 395, 100, GRAY), arrow(215, 180, 395, 150, GRAY),
      q(230, 105, 150, 45, t(305, 135, 'fuser -vm', {m: 1, b: 1, z: 22, c: BLUE})),
    ],
  },
  'strace-enoent': {
    hook: 'strace shows where it really looks; ENOENT = no such entry.',
    draw: (p) => [p.term(30, 40, 580, 170, [
      '$ strace -e trace={?|openat} ./app',
      'openat(.., "/etc/app.conf", O_RDONLY)',
      '      = -1 {r|ENOENT} (No such file)',
      'openat(.., "/etc/app/app.cfg", ..) = 3',
    ])],
  },
  'xargs-space': {
    hook: 'Zero is the one byte a file name cannot hold.',
    draw: ({q, back}) => [
      t(320, 30, 'one file:  my report.log', {m: 1, b: 1, z: 18}),
      t(90, 90, 'split on spaces', {b: 1, z: 16}), box(180, 68, 100, 40, 'my', 'bad', {m: 1}), box(290, 68, 160, 40, 'report.log', 'bad', {m: 1}), cross(490, 88),
      t(90, 170, '-print0 / -0', {b: 1, z: 16, m: 1}), q(180, 148, 270, 40, box(180, 148, 270, 40, 'my report.log', 'good', {m: 1})),
      back(t(320, 230, 'names end at a NUL byte', {c: GREEN, b: 1})),
    ],
  },
  'kill-zero': {
    hook: 'Signal 0: knock, but do not enter.',
    draw: (p) => [p.rows([
      ['kill -0 4512', 'alive? exit 0', 'good'],
      ['kill 4512', 'TERM: please stop', 'warn', ''],
      ['kill -9 4512', 'KILL: gone', 'bad', ''],
    ], {lw: 230, rm: 0})],
  },
};
