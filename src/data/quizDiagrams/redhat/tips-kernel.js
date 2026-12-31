import {t, box, arrow, cross, lock, key, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'luks-order': {
    hook: 'Format the safe, open it, shelve it, fill it.',
    draw: (p) => p.steps([['luksFormat', 'lock'], ['open', 'unlock'], ['mkfs', 'disk'], ['mount, copy', 'file']]),
  },
  header: {
    hook: 'No header, no master key, no data.',
    draw: ({q}) => [
      t(320, 30, 'LUKS device', {b: 1, z: 18}), box(40, 55, 150, 80, 'header\nmaster key', 'bad', {z: 18}), box(192, 55, 408, 80, 'encrypted data', 'gray', {z: 20}),
      cross(115, 160, 16), q(200, 165, 390, 55, box(200, 165, 390, 55, 'data stays scrambled for ever', 'warn', {z: 18})),
    ],
  },
  'sysctl-reboot': {
    hook: '-w writes to RAM; a file in sysctl.d writes to the future.',
    draw: (p) => [p.rows([
      ['sysctl -w', 'until reboot', 'warn', ''],
      ['/etc/sysctl.d/*.conf', 'every boot', 'good', 'l'],
    ], {lw: 280})],
  },
  'devel-headers': {
    hook: 'devel is for developing modules; headers for programs.',
    draw: (p) => [t(320, 24, 'Two packages, two jobs', {z: 18, b: 1}), p.cards([
      {top: 'compile a\nnormal program', big: 'headers', sub: 'kernel-headers'},
      {top: 'compile a\nkernel module', big: 'devel', sub: 'kernel-devel', hit: 1},
    ], {y: 38, h: 200, mark: true})],
  },
  'driver-firmware': {
    hook: 'Driver on the CPU, firmware in the thing.',
    draw: ({q}) => [
      box(20, 45, 250, 170, '', 'plain'), t(145, 72, 'main processor', {b: 1, z: 17}), box(45, 100, 200, 80, 'kernel + driver', 'info', {z: 18}),
      box(380, 45, 240, 170, '', 'plain'), t(500, 72, 'device', {b: 1, z: 17}), q(400, 100, 200, 80, box(400, 100, 200, 80, 'firmware', 'good', {z: 20})),
      arrow(275, 140, 375, 140, AMBER), t(325, 122, 'loads', {c: AMBER, b: 1}),
    ],
  },
  grubby: {
    hook: 'grubby grabs the GRUB entries.',
    draw: ({q}) => [
      ...['kernel A', 'kernel B', 'rescue'].map((s, i) => box(400, 30 + i * 68, 220, 56, s, 'gray', {z: 18})),
      q(40, 90, 250, 70, box(40, 90, 250, 70, 'grubby\n--update-kernel=ALL', 'good', {m: 1, z: 17})),
      ...[0, 1, 2].map((i) => arrow(295, 125, 395, 58 + i * 68, GREEN)),
    ],
  },
};
