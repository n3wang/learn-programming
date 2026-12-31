import {t, box, arrow, folder, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  available: {
    hook: 'Free is wasted memory; look at available.',
    draw: ({q}) => [
      t(320, 28, '7.5 GiB of memory', {b: 1, z: 18}),
      box(30, 50, 160, 70, 'used\n2.1', 'bad', {z: 19}), box(192, 50, 320, 70, 'buff/cache\n4.2', 'info', {z: 19}), box(514, 50, 96, 70, 'free\n1.2', 'gray', {z: 17}),
      q(192, 140, 418, 60, box(192, 140, 418, 60, 'available 5.0 = free + reclaimable cache', 'good', {z: 17})),
      t(110, 175, 'held', {c: GRAY, z: 16}),
    ],
  },
  'two-clocks': {
    hook: 'The chip keeps UTC; the zone is only clothing.',
    draw: ({q}) => [
      q(30, 75, 190, 90, box(30, 75, 190, 90, 'hardware clock\nUTC', 'good', {z: 18})), arrow(225, 120, 290, 120), t(258, 100, 'boot', {c: GRAY}),
      box(295, 75, 150, 90, 'system clock\nin the kernel', 'info', {z: 17}), arrow(450, 120, 500, 120), box(505, 75, 120, 90, 'display\n+ zone', 'gray', {z: 17}),
      t(320, 215, 'battery keeps the first one running', {c: GRAY, z: 16}),
    ],
  },
  'rpm-letters': {
    hook: 'Size, Mode, 5 = MD5-era digest, Time.',
    draw: (p) => [t(320, 24, 'S.5....T.  c  /etc/ssh/sshd_config', {m: 1, b: 1, z: 20}), p.cards([
      {top: 'S', big: 'size'},
      {top: '5', big: 'content'},
      {top: 'T', big: 'time'},
      {top: 'c', big: 'config'},
    ], {y: 45, h: 190, hide: ['big'], z: 26})],
  },
  lastb: {
    hook: 'lastb: the last Bad logins.',
    draw: (p) => [p.rows([
      ['who', 'here now', 'info', ''],
      ['last', 'past logins', 'info', ''],
      ['lastb', 'failed logins', 'bad', 'l'],
    ], {lw: 180, m: 1})],
  },
  sticky: {
    hook: 'Sticky: your files stick to you.',
    draw: ({q}) => [
      folder(230, 35, 180, 130, '/tmp 1777'),
      box(20, 70, 150, 60, 'alice writes', 'good', {z: 18}), box(470, 70, 150, 60, 'bob writes', 'good', {z: 18}), arrow(175, 100, 225, 100, GREEN), arrow(465, 100, 415, 100, GREEN),
      q(150, 180, 340, 50, box(150, 180, 340, 50, "bob cannot delete alice's file", 'bad', {z: 17})),
    ],
  },
  'lspci-k': {
    hook: '-k = Kernel driver.',
    draw: (p) => [p.term(30, 45, 580, 160, [
      '$ lspci {?|-k}',
      '00:19.0 Ethernet controller: Intel ...',
      '        Kernel driver in use: {g|e1000e}',
      '        Kernel modules: e1000e',
    ])],
  },
};
