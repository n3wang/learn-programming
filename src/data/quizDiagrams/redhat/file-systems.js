import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'hard-link': {
    hook: 'A file lives until its last name is removed.',
    draw: ({q, back}) => [
      box(20, 30, 190, 60, 'report.txt', 'bad', {m: 1, z: 18}), cross(192, 38, 10), box(20, 160, 190, 60, 'hardlink.txt', 'good', {m: 1, z: 18}),
      line(215, 60, 330, 105, GRAY, {d: 1}), t(285, 65, 'rm', {m: 1, c: RED, b: 1, z: 18}), arrow(215, 190, 330, 145, GREEN),
      q(340, 75, 280, 100, box(340, 75, 130, 100, 'inode\nlinks 2 → 1', 'info', {z: 17}), arrow(473, 125, 497, 125), disk(500, 75, 120, 100, 'data\nstill here', 'good', {z: 16})),
      back(t(480, 215, 'gone only at 0 links', {b: 1, c: GRAY})),
    ],
  },
  'mount-uuid': {
    hook: '/dev/sdb1 is a seat number. The UUID is the passport.',
    draw: ({q}) => [
      t(170, 30, 'Boot 1', {z: 18, b: 1}), t(470, 30, 'Boot 2 (disk added)', {z: 18, b: 1}),
      box(70, 45, 200, 44, '/dev/sdb1', 'info', {m: 1, z: 18}), q(370, 45, 200, 44, box(370, 45, 200, 44, '/dev/sdc1', 'bad', {m: 1, z: 18})),
      disk(95, 100, 150, 80, 'my data', 'warn', {z: 17}), disk(395, 100, 150, 80, 'my data', 'warn', {z: 17}),
      q(70, 195, 500, 42, box(70, 195, 500, 42, 'UUID=3f1c-…  the same on every boot', 'good', {z: 18})),
    ],
  },
  'target-busy': {
    hook: "You can't fold up the floor someone is standing on.",
    draw: ({q, term}) => [
      term(20, 15, 600, 74, ['# umount /mnt/data', '{r|umount: /mnt/data: target is busy.}'], {z: 20}),
      folder(60, 105, 240, 130, '/mnt/data', 'warn', {z: 18}),
      q(80, 150, 200, 78, person(120, 160, RED), t(150, 178, 'your shell', {a: 'start', b: 1}), t(150, 200, 'is in here', {a: 'start'})),
      q(340, 120, 280, 100, box(340, 120, 280, 46, 'who?  lsof  /  fuser -vm', 'info', {z: 17}), box(340, 176, 280, 46, 'then leave:  cd /', 'good', {z: 17})),
    ],
  },
  'symlink': {
    hook: 'A symlink is a signpost: it can point anywhere.',
    draw: ({q}) => [
      box(20, 15, 240, 220, '', 'gray'), t(140, 38, 'file system A', {b: 1}), box(380, 15, 240, 220, '', 'gray'), t(500, 38, 'file system B', {b: 1}),
      folder(420, 80, 160, 100, 'photos/'),
      q(40, 60, 200, 66, box(40, 60, 200, 66, 'symbolic link\nstores a path', 'good', {z: 17})), arrow(245, 93, 410, 120, GREEN, {w: 4}),
      q(40, 150, 200, 66, box(40, 150, 200, 66, 'hard link\nsame inode, same fs', 'bad', {z: 17})), line(245, 183, 372, 165, RED, {d: 1}), q(300, 150, 44, 44, cross(320, 172)),
    ],
  },
  'locate-db': {
    hook: "locate reads yesterday's list. find walks the house now.",
    draw: ({q}) => [
      box(20, 25, 150, 80, 'locate', 'gray', {m: 1, z: 22}), arrow(175, 65, 215, 65), q(220, 25, 240, 80, disk(220, 20, 240, 88, 'database\nupdated once a day', 'warn', {z: 16})), t(480, 72, 'no new.txt', {a: 'start', c: RED, b: 1, z: 18}),
      box(20, 145, 150, 80, 'find', 'good', {m: 1, z: 22}), arrow(175, 185, 215, 185, GREEN), folder(220, 135, 240, 95, 'live files: new.txt'), tick(500, 185, 14),
      q(478, 112, 142, 38, t(549, 137, 'fix: updatedb', {c: GREEN, b: 1, z: 17})),
    ],
  },
  'find-size': {
    hook: '+ is more than, - is less than, no sign is exactly.',
    draw: ({q, term}) => [
      term(20, 15, 600, 54, ['$ find /home {?|-type f} -size {?|+50M}'], {z: 22}),
      line(40, 150, 600, 150, GRAY, {w: 5}), dot(320, 150, INK, 11), t(320, 185, '50 MiB', {b: 1, z: 17}),
      arrow(340, 125, 590, 125, GREEN, {w: 5}), arrow(300, 125, 50, 125, GRAY, {w: 5}),
      q(420, 78, 110, 36, t(475, 105, '+50M', {m: 1, z: 24, b: 1, c: GREEN})), q(120, 78, 110, 36, t(175, 105, '-50M', {m: 1, z: 24, b: 1, c: GRAY})),
      t(475, 185, 'bigger', {z: 17, b: 1, c: GREEN}), t(175, 185, 'smaller', {z: 17, c: GRAY}), t(320, 225, 'regular files only, not directories', {c: GRAY}),
    ],
  },
};
