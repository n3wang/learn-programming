import {t, box, arrow, cross, disk, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'if-of': {
    hook: 'if = in from, of = out to.',
    draw: ({q}) => [
      disk(60, 60, 160, 120, '/dev/sdb'), box(420, 75, 160, 90, 'disk.img', 'good', {m: 1, z: 20}), arrow(230, 120, 410, 120, GREEN, {w: 5}),
      q(245, 60, 150, 45, t(320, 92, 'if=/dev/sdb', {m: 1, b: 1, z: 16, c: BLUE})), q(245, 140, 150, 45, t(320, 172, 'of=disk.img', {m: 1, b: 1, z: 16, c: BLUE})),
    ],
  },
  'loop-p': {
    hook: '-P = Partitions, please.',
    draw: ({q}) => [
      box(20, 85, 170, 80, 'disk.img', 'gray', {m: 1, z: 20}), arrow(195, 125, 300, 125), t(248, 108, 'losetup', {m: 1, z: 15}),
      ...['loop0p1', 'loop0p2', 'loop0p3'].map((s, i) => q(320, 30 + i * 68, 200, 56, box(320, 30 + i * 68, 200, 56, s, 'good', {m: 1, z: 20}))),
    ],
  },
  sparse: {
    hook: 'ls measures length, du measures weight.',
    draw: ({q}) => [
      t(320, 30, 'disk.img', {m: 1, b: 1, z: 20}), box(40, 55, 560, 60, '', 'plain'), box(40, 55, 40, 60, '', 'info'), box(300, 55, 25, 60, '', 'info'),
      t(320, 145, 'ls -lh: 5.0G (length)', {m: 1, z: 17}), q(130, 165, 380, 55, box(130, 165, 380, 55, 'du -h: 83M (holes take no space)', 'good', {z: 17})),
    ],
  },
  'open-deleted': {
    hook: 'The name is gone, the reader is not.',
    draw: ({q}) => [
      box(20, 45, 170, 65, 'name\n(removed)', 'bad', {z: 17}), cross(105, 135), box(235, 100, 170, 80, 'inode + data\nstill used', 'warn', {z: 17}),
      q(450, 100, 170, 80, box(450, 100, 170, 80, 'process\nholds it open', 'info', {z: 17})), arrow(445, 140, 412, 140, BLUE),
      t(320, 225, 'lsof +L1', {m: 1, b: 1, z: 18, c: GRAY}),
    ],
  },
  'clear-log': {
    hook: ': > empties the glass, rm swaps the glass.',
    draw: (p) => [p.rows([
      [': > app.log', 'same file, empty', 'good', 'l'],
      ['rm + touch', 'new file, service\nwrites the old one', 'bad', ''],
    ], {lw: 220})],
  },
  'ssd-erase': {
    hook: 'The SSD decides where writes land.',
    draw: ({q, back}) => [
      box(20, 90, 150, 70, 'write zeros\nto block 7', 'info', {z: 17}), arrow(175, 125, 250, 125),
      box(260, 40, 100, 170, 'flash\ntrans-\nlation', 'gray', {z: 17}),
      box(440, 40, 180, 70, 'new cell: zeros', 'good', {z: 17}), q(440, 140, 180, 70, box(440, 140, 180, 70, 'old cell: data\nstill there', 'bad', {z: 17})),
      arrow(365, 80, 435, 75, GREEN), back(arrow(365, 170, 435, 175, RED, {d: 1})),
    ],
  },
};
