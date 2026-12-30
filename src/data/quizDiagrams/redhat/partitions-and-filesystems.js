import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'new-disk-order': {
    hook: 'Find, cut, format, name, write down, test.',
    draw: (p) => p.steps([
      ['Find the disk\nlsblk', 'search'],
      ['Table + partition\nparted', 'partition'],
      ['File system\nmkfs.xfs', 'table'],
      ['Read the UUID\nblkid', 'tag'],
      ['Write the line\n/etc/fstab', 'edit'],
      ['Make the folder, test\nmkdir, mount -a', 'plug'],
    ]),
  },
  'gpt': {
    hook: 'MBR stops at 2 TiB. GPT = for Gigantic ParTitions.',
    draw: ({q}) => [
      t(320, 28, 'new disk: 4 TiB', {z: 18, b: 1}), box(40, 40, 560, 34, '', 'gray'),
      q(40, 95, 560, 60, box(40, 95, 280, 60, 'MBR reaches 2 TiB', 'bad', {z: 19}), line(320, 85, 320, 165, RED, {w: 5}), t(460, 131, 'out of reach', {c: RED, b: 1, z: 17})),
      q(40, 175, 560, 60, box(40, 175, 560, 60, 'GPT covers the whole disk', 'good', {z: 20})),
    ],
  },
  'xfs-shrink': {
    hook: 'XFS only grows. To shrink: pour out, smaller glass, pour back.',
    draw: ({q, chain}) => [
      disk(30, 15, 170, 90, 'XFS 100 GB', 'info', {z: 18}), arrow(210, 60, 420, 60, RED, {d: 1}), t(315, 38, 'shrink in place', {c: RED, b: 1, z: 17}), cross(315, 62, 10), disk(440, 35, 120, 60, '50 GB', 'gray', {z: 17}),
      chain([['① back up\nthe data', 'warn', 1], ['② new smaller\nmkfs.xfs', 'info', 1], ['③ restore\nthe data', 'good', 1]], {y: 145, h: 85}),
    ],
  },
  'fstab-uuid': {
    hook: 'Names are given out at each boot. The UUID is written on the disk.',
    draw: ({q, term, back}) => [
      term(20, 12, 600, 50, ['{?|UUID=3f1c-…}  /srv/data  xfs  defaults  0 0'], {z: 20}),
      t(100, 95, 'today', {b: 1, z: 16}), t(100, 185, 'next boot', {b: 1, z: 16}),
      box(180, 70, 200, 44, 'vdb1 = data', 'good', {m: 1, z: 18}), box(400, 70, 200, 44, 'vdc1 = backup', 'gray', {m: 1, z: 18}),
      q(180, 160, 200, 44, box(180, 160, 200, 44, 'vdb1 = backup', 'bad', {m: 1, z: 18})), q(400, 160, 200, 44, box(400, 160, 200, 44, 'vdc1 = data', 'good', {m: 1, z: 18})),
      back(line(290, 118, 490, 156, GREEN, {w: 2}), line(490, 118, 290, 156, GRAY, {w: 2}), t(390, 232, 'vdb1 may be another partition tomorrow', {c: GRAY, z: 16})),
    ],
  },
  'mount-a': {
    hook: 'mount -a is the rehearsal. The reboot is the show.',
    draw: ({q}) => [
      box(20, 85, 130, 80, 'edit fstab\n(typo?)', 'warn', {z: 18}), arrow(155, 105, 215, 65, GREEN), arrow(155, 145, 215, 190, RED),
      box(220, 25, 140, 75, 'mount -a', 'good', {m: 1, z: 20}), arrow(365, 62, 405, 62, GREEN), q(410, 25, 210, 75, box(410, 25, 210, 75, 'error shown now\neasy to fix', 'good', {z: 18})),
      box(220, 150, 140, 75, 'reboot', 'gray', {m: 1, z: 20}), arrow(365, 187, 405, 187, RED), q(410, 150, 210, 75, box(410, 150, 210, 75, 'boot stops in\nemergency mode', 'bad', {z: 18})),
    ],
  },
  'grow-order': {
    hook: 'Bigger pot first, then the plant can grow.',
    draw: ({q}) => [
      t(110, 30, 'now', {b: 1, z: 17}), box(20, 50, 180, 130, '', 'gray', {sw: 4}), box(34, 64, 152, 102, 'ext4', 'info', {z: 20}), t(110, 210, 'partition is full', {c: GRAY}), arrow(205, 115, 225, 115),
      q(230, 15, 185, 220, t(322, 30, '① partition', {b: 1, z: 17}), box(232, 50, 180, 170, '', 'good', {sw: 4}), box(246, 64, 152, 102, 'ext4', 'info', {z: 20})), arrow(417, 115, 436, 115),
      q(440, 15, 185, 220, t(532, 30, '② resize2fs', {b: 1, z: 17}), box(442, 50, 180, 170, '', 'gray', {sw: 4}), box(456, 64, 152, 142, 'ext4', 'good', {z: 22})),
    ],
  },
};
