import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'root-reset-order': {
    hook: 'Break in, make writable, step inside, relabel, leave.',
    draw: (p) => p.steps([
      ['Edit GRUB entry\nadd rd.break', 'edit'],
      ['Remount /sysroot\nread-write', 'unlock'],
      ['chroot /sysroot\npasswd root', 'key'],
      ['touch\n/.autorelabel', 'tag'],
      ['exit twice\nrelabel and boot', 'power'],
    ]),
  },
  'autorelabel': {
    hook: 'New shadow file, wrong label: SELinux says no until you relabel.',
    draw: ({q}) => [
      box(20, 25, 230, 80, '/etc/shadow\nnew password', 'warn', {m: 1, z: 19}), arrow(255, 65, 325, 65, RED), q(330, 25, 290, 80, box(330, 25, 290, 80, 'wrong SELinux label\n= login blocked', 'bad', {z: 19})),
      q(20, 145, 230, 80, box(20, 145, 230, 80, 'touch\n/.autorelabel', 'good', {m: 1, z: 20})), arrow(255, 185, 325, 185, GREEN), q(330, 145, 290, 80, box(330, 145, 290, 80, 'label shadow_t\n= login works', 'good', {z: 19})),
    ],
  },
  'bind-mounts': {
    hook: 'The tools inside need a window to the live kernel.',
    draw: ({q}) => [
      box(20, 20, 260, 215, '', 'info'), t(150, 45, 'live rescue system', {b: 1, z: 17}), box(360, 20, 260, 215, '', 'warn'), t(490, 45, 'chroot: broken system', {b: 1, z: 17}),
      ...['/dev', '/proc', '/sys', '/run'].flatMap((s, i) => [box(45, 58 + i * 43, 120, 36, s, 'plain', {m: 1, z: 18}), arrow(170, 76 + i * 43, 372, 76 + i * 43, GREEN, {w: 2})]),
      q(380, 65, 225, 75, box(380, 65, 225, 75, 'devices + processes\nvisible inside', 'good', {z: 18})), q(380, 152, 225, 70, box(380, 152, 225, 70, 'grub2-install, dnf\nnow work', 'good', {z: 18})),
    ],
  },
  'pending-sectors': {
    hook: 'Pending sectors rising = the disk is saying goodbye. Copy now.',
    draw: ({shown, chain}) => [
      line(40, 120, 300, 120, GRAY), line(40, 20, 40, 120, GRAY), ...[2, 4, 9, 16].map((v, i) => box(60 + i * 60, 118 - v * 5.5, 42, v * 5.5, '', 'bad')), t(170, 145, 'Current_Pending_Sector', {m: 1, z: 15, b: 1}), t(285, 22, '16', {b: 1, c: RED, z: 18}),
      disk(420, 20, 160, 110, shown ? 'cannot be read\nreliably' : 'your disk', 'bad', {z: 17}),
      chain([['① copy the data off now', 'warn', 1], ['② replace the disk', 'good', 1]], {y: 170, h: 60}),
    ],
  },
  'mtr-loss': {
    hook: 'Real loss carries on to the end. One bad hop alone is just shy.',
    draw: ({q, back}) => [
      ...[0, 0, 50, 0, 0, 0, 0, 0].flatMap((v, i) => {
        const x = 30 + i * 74;
        return [box(x, 130 - v * 1.6, 60, 26 + v * 1.6, `${v}%`, v ? 'warn' : 'good', {z: 17}), t(x + 30, 178, `hop ${i + 1}`, {b: 1})];
      }),
      back(t(500, 60, 'destination: 0% loss', {c: GREEN, b: 1, z: 17}), arrow(570, 72, 578, 122, GREEN)),
      q(60, 195, 520, 44, box(60, 195, 520, 44, 'no problem: hop 3 only limits its own replies', 'good', {z: 18})),
    ],
  },
  'lspci-k': {
    hook: 'PCI holds the network card. -k = kernel driver.',
    draw: (p) => p.cards([
      {top: 'USB devices', big: 'lsusb', sub: 'sticks, mice'},
      {top: 'PCI cards\n+ driver', big: 'lspci -k', sub: 'shows the driver', hit: 1},
      {top: 'processor', big: 'lscpu', sub: 'cores, flags'},
      {top: 'disks', big: 'lsblk', sub: 'partitions'},
    ], {z: 26, hide: ['big', 'sub']}),
  },
};
