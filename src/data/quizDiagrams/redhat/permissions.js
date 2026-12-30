import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'check-order': {
    hook: 'Root, owner, group, other: the first match decides, then it stops.',
    draw: (p) => p.steps([
      ['Is alice root?\nno', 'shield'],
      ['Is alice the owner?\nno, bob is', 'user'],
      ['In group developers?\nYES: use  ---', 'users'],
      ['Denied. "other r--"\nis never checked', 'deny'],
    ]),
  },
  'chmod-750': {
    hook: '7 = rwx, 5 = r-x, 0 = nothing. Add r4 + w2 + x1.',
    draw: ({q}) => [['Owner', 7], ['Group', 5], ['Others', 0]].flatMap(([n, v], i) => {
      const x = 30 + i * 200;
      return [
        t(x + 90, 28, n, {z: 18, b: 1}), t(x + 90, 95, v, {z: 60, b: 1, c: BLUE}), arrow(x + 90, 108, x + 90, 135),
        q(x, 145, 180, 90, ['r4', 'w2', 'x1'].map((s, j) => (v & (4 >> j) ? box(x + j * 61, 150, 56, 80, `${s[0]}\n${s[1]}`, 'good', {m: 1, z: 24}) : box(x + j * 61, 150, 56, 80, '-', 'plain', {m: 1, z: 24, c: GRAY})))),
      ];
    }),
  },
  'delete-needs-dir': {
    hook: 'A directory is a list of names. Deleting edits the list.',
    draw: ({q}) => [
      person(60, 85, BLUE, 'alice'), arrow(95, 110, 195, 110, RED), t(145, 95, 'rm', {m: 1, b: 1, z: 20}),
      folder(205, 20, 240, 205, 'drwxr-xr-x root', 'warn', {z: 16}), box(225, 75, 200, 40, 'a.txt', 'plain', {m: 1, z: 17}), box(225, 122, 200, 40, 'mine.txt (alice)', 'info', {m: 1, z: 17}), box(225, 169, 200, 40, 'z.txt', 'plain', {m: 1, z: 17}),
      q(460, 30, 160, 85, box(460, 30, 160, 85, 'needs w on\nthe directory', 'warn', {z: 18})), q(460, 135, 160, 85, box(460, 135, 160, 85, 'alice has r-x\n= denied', 'bad', {z: 18})),
    ],
  },
  'setgid-dir': {
    hook: 'g+s: the Group Sticks to every new file.',
    draw: ({q}) => [
      t(160, 30, 'without', {b: 1, z: 17, c: RED}), t(480, 30, 'with the fix', {b: 1, z: 17, c: GREEN}), folder(30, 45, 260, 190, '/srv/team'), folder(350, 45, 260, 190, '/srv/team'),
      box(50, 100, 220, 50, 'a.txt   group alice', 'bad', {z: 17}), box(50, 165, 220, 50, 'b.txt   group bob', 'bad', {z: 17}),
      q(370, 88, 220, 40, t(480, 116, 'drwxrwsr-x   g+s', {m: 1, b: 1, z: 19, c: GREEN})), box(370, 135, 220, 40, 'a.txt   group team', 'good', {z: 17}), box(370, 183, 220, 40, 'b.txt   group team', 'good', {z: 17}),
    ],
  },
  'umask': {
    hook: 'Files start at 666. umask takes bits away.',
    draw: ({q}) => [
      ...[['start', '666', 'info', 20], ['umask', '027', 'bad', 95]].flatMap(([a, n, s, y]) => [t(30, y + 38, a, {a: 'start', z: 20, b: 1}), ...[...n].map((d, i) => box(170 + i * 150, y, 130, 60, d, s, {z: 32}))]),
      line(160, 168, 610, 168, INK), t(30, 215, 'new file', {a: 'start', z: 20, b: 1}),
      ...['6', '4', '0'].map((d, i) => q(170 + i * 150, 178, 130, 60, box(170 + i * 150, 178, 130, 60, d, 'good', {z: 32}))),
    ],
  },
  'setuid': {
    hook: 'u+s: the program wears its owner\'s hat, whoever starts it.',
    draw: ({q}) => [
      person(55, 90, BLUE, 'alice'), arrow(90, 115, 150, 115), box(155, 70, 190, 90, 'passwd\nrwsr-xr-x  root', 'warn', {m: 1, z: 18}), arrow(350, 115, 395, 115),
      q(400, 70, 95, 90, person(447, 82, RED, 'as root')), arrow(500, 115, 522, 115), box(525, 70, 100, 90, '/etc/\nshadow', 'bad', {m: 1, z: 17}),
      t(250, 200, 's where the owner x should be', {z: 17, c: AMBER, b: 1}), t(320, 40, 'How can alice change a file only root can write?', {z: 17, c: GRAY}),
    ],
  },
};
