import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'boot-order': {
    hook: 'Each stage loads the next: Firmware, GRUB, Kernel, Initramfs, Systemd.',
    draw: (p) => p.steps([
      ['Firmware\ntests hardware,\npicks boot disk', 'chip'],
      ['GRUB\nloads kernel\n+ initramfs', 'list'],
      ['Kernel\nunpacks the\ninitramfs', 'unpack'],
      ['Initramfs\nmounts the\nreal root', 'plug'],
      ['systemd\nstarts the\ndefault target', 'play'],
    ]),
  },
  'emergency-target': {
    hook: 'emergency = the bare minimum: / read-only and a shell.',
    draw: ({q}) => [
      t(20, 28, 'less and less is running', {a: 'start', c: GRAY}),
      box(20, 40, 600, 56, 'multi-user.target     services + network + all disks', 'good', {z: 17}),
      box(20, 108, 430, 56, 'rescue.target     local disks read-write', 'warn', {z: 17}),
      q(20, 176, 270, 60, box(20, 176, 270, 60, 'emergency.target', 'bad', {z: 19})),
      t(305, 212, '/ mounted read-only, root shell', {a: 'start', z: 17, b: 1}),
    ],
  },
  'grub-cfg': {
    hook: "Don't edit the printout. Edit the source, then print again.",
    draw: ({q, back}) => [
      box(20, 25, 200, 80, '/etc/default/grub\nthe source', 'good', {m: 1}), arrow(225, 65, 255, 65),
      q(260, 25, 150, 80, box(260, 25, 150, 80, 'grub2-mkconfig\nor kernel update', 'info')), arrow(415, 65, 445, 65),
      box(450, 25, 170, 80, 'grub.cfg\nwhat GRUB reads', 'gray', {m: 1}),
      person(80, 160, RED), t(80, 222, 'hand edit', {c: RED, b: 1}), curve('M110 180C300 210 500 190 530 115', RED, {d: 1}),
      back(cross(330, 192), t(430, 230, 'overwritten next time', {c: RED, b: 1, z: 17})),
    ],
  },
  'old-kernel': {
    hook: 'RHEL keeps the old kernels as spare tyres. Pick one in GRUB.',
    draw: ({q, term}) => [
      term(20, 15, 380, 220, ['{d|GRUB menu}', '{r|kernel 5.14.0-503   PANIC}', '', '{d|kernel 0-rescue}'], {z: 18}),
      q(32, 125, 356, 44, box(32, 125, 356, 44, '> kernel 5.14.0-427  (previous)', 'good', {m: 1})),
      q(420, 40, 200, 160, box(420, 25, 200, 80, '① server is up\non the old kernel', 'good'), arrow(520, 108, 520, 138), box(420, 145, 200, 90, '② keep it default\ngrubby --set-default', 'info')),
    ],
  },
  'isolate': {
    hook: 'isolate = change NOW. set-default = change NEXT boot.',
    draw: ({q}) => [
      t(330, 35, 'NOW', {z: 18, b: 1, c: GREEN}), t(530, 35, 'NEXT BOOT', {z: 18, b: 1, c: BLUE}),
      line(230, 50, 620, 50, GRAY, {w: 2}),
      q(20, 65, 200, 70, box(20, 65, 200, 70, 'isolate', 'good', {m: 1, z: 20})), box(240, 65, 180, 70, 'text mode', 'good', {z: 17}), box(440, 65, 180, 70, 'unchanged', 'gray', {z: 17}),
      box(20, 155, 200, 70, 'set-default', 'info', {m: 1, z: 20}), q(240, 155, 180, 70, box(240, 155, 180, 70, 'unchanged', 'gray', {z: 17})), q(440, 155, 180, 70, box(440, 155, 180, 70, 'text mode', 'info', {z: 17})),
    ],
  },
  'shutdown-time': {
    hook: 'A clock time that has passed today means the same time tomorrow.',
    draw: ({q}) => [
      line(30, 130, 610, 130, GRAY), dot(90, 130, GRAY), t(90, 105, '22:00 today', {b: 1, c: GRAY}), t(90, 165, 'already gone', {c: GRAY}),
      dot(220, 130, AMBER, 12), t(220, 105, '23:00 now', {b: 1, c: AMBER}), t(220, 165, 'shutdown -h 22:00', {m: 1, z: 14}),
      q(300, 60, 315, 130, line(350, 85, 350, 200, INK, {d: 1, w: 2}), t(350, 72, 'midnight', {c: GRAY}), curve('M266 88C330 25 450 25 520 84', INK, {w: 2, d: 1}), dot(530, 130, RED, 14), t(530, 105, '22:00 tomorrow', {b: 1, c: RED, z: 17}), t(530, 165, 'power off', {b: 1, c: RED, z: 17})),
    ],
  },
};
