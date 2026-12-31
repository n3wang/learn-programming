import {t, box, arrow, cross, disk, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  inodes: {
    hook: 'Two things run out: blocks and inodes. -i for inodes.',
    draw: ({q}) => [
      t(30, 60, 'blocks', {a: 'start', b: 1, z: 18}), box(130, 40, 470, 35, '', 'gray'), box(130, 40, 188, 35, '40%', 'good'),
      t(30, 130, 'inodes', {a: 'start', b: 1, z: 18}), q(130, 110, 470, 35, box(130, 110, 470, 35, '100% full', 'bad')),
      t(320, 200, 'one inode per file, however small', {c: GRAY, z: 17}),
    ],
  },
  'xfs-shrink': {
    hook: 'XFS only goes up.',
    draw: (p) => [p.rows([
      ['XFS bigger', 'yes, mounted', 'good', ''],
      ['XFS smaller', 'no', 'bad'],
      ['ext4 smaller', 'yes, unmounted', 'info', ''],
    ], {lw: 230, m: 0, low: 238, heads: ['change', 'possible?']})],
  },
  uuid: {
    hook: 'Names are seats, the UUID is the passport.',
    draw: ({q, back}) => [
      t(160, 30, 'last boot', {b: 1, z: 17}), t(480, 30, 'this boot', {b: 1, z: 17}),
      disk(90, 45, 140, 90, '/dev/sdb1'), disk(410, 45, 140, 90, '/dev/sdc1', 'warn'), arrow(235, 90, 405, 90, GRAY, {d: 1}),
      q(150, 165, 340, 55, box(150, 165, 340, 55, 'UUID=709cbe4c-… unchanged', 'good', {m: 1, z: 16})),
    ],
  },
  nofail: {
    hook: 'nofail: no disk, no drama.',
    draw: (p) => [t(320, 24, 'Backup disk unplugged at boot', {z: 18, b: 1}), p.rows([
      ['defaults', 'emergency shell', 'bad', ''],
      ['defaults,nofail', 'boots normally', 'good', 'l'],
    ], {lw: 240, rm: 0})],
  },
  dotfiles: {
    hook: '* skips dots; /. takes everything.',
    draw: ({q}) => [
      box(20, 30, 180, 190, 'old/\n\nreport.txt\n.env\n.config/', 'gray', {m: 1, z: 18}),
      t(290, 65, 'cp -a old/* new/', {m: 1, z: 15}), arrow(205, 85, 420, 85, RED), box(430, 55, 190, 60, 'report.txt', 'bad', {m: 1}),
      t(290, 150, 'cp -a old/. new/', {m: 1, z: 15}), arrow(205, 170, 420, 170, GREEN), q(430, 135, 190, 85, box(430, 135, 190, 85, 'report.txt\n.env  .config/', 'good', {m: 1})),
    ],
  },
  'lvm-order': {
    hook: 'PV → VG → LV → FS, bottom up.',
    draw: (p) => p.steps([['pvcreate', 'disk'], ['vgcreate', 'database'], ['lvcreate', 'partition'], ['mkfs, mount', 'folder']]),
  },
};
