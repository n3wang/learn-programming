import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'dnf-provides': {
    hook: 'Who provides it? dnf asks the shops, rpm asks your cupboard.',
    draw: ({q}) => [
      t(320, 28, 'semanage: command not found', {m: 1, b: 1, z: 18, c: RED}),
      q(20, 50, 260, 75, box(20, 50, 260, 75, 'dnf provides\n"*/semanage"', 'good', {m: 1, z: 19})), arrow(285, 87, 345, 87, GREEN), disk(350, 45, 150, 85, 'repositories', 'info', {z: 17}), tick(545, 87, 14),
      box(20, 155, 260, 75, 'rpm -qf', 'gray', {m: 1, z: 22}), arrow(285, 192, 345, 192), disk(350, 150, 150, 85, 'installed\nfiles only', 'gray', {z: 17}), cross(545, 192, 13),
    ],
  },
  'nvra': {
    hook: 'N-V-R.A: Name, Version, Release, Architecture.',
    draw: ({q, term}) => [
      term(20, 40, 600, 70, ['{g|kernel}-{b|5.14.0}-{y|362.el9}.{d|x86_64}'], {z: 30}),
      ...[['Name', 'what', 95, GREEN], ['Version', 'of the software', 245, BLUE], ['Release', 'build of the package', 400, AMBER], ['Architecture', 'CPU', 545, GRAY]].flatMap(([a, b, x, c], i) => [arrow(x, 150, [95, 225, 370, 505][i], 116, c), q(x - 68, 155, 136, 72, t(x, 183, a, {z: 20, b: 1, c, w: 140}), t(x, 210, b, {z: 14, c: GRAY, w: 140}))]),
    ],
  },
  'old-kernels': {
    hook: 'Never throw away the old key until the new one opens the door.',
    draw: ({q, back, shown}) => [
      t(320, 30, 'installed side by side', {z: 17, b: 1}),
      box(30, 50, 180, 90, 'kernel -427\nolder', 'gray', {z: 18}), box(230, 50, 180, 90, 'kernel -480\nprevious', shown ? 'good' : 'gray', {z: 18}), box(430, 50, 180, 90, 'kernel -503\nnew', shown ? 'bad' : 'gray', {z: 18}), back(cross(590, 68, 9), arrow(320, 172, 320, 146, GREEN)),
      q(160, 175, 320, 56, box(160, 175, 320, 56, 'GRUB: boot the previous one', 'good', {z: 19})),
    ],
  },
  'dnf-local': {
    hook: 'dnf brings the friends along. rpm comes alone.',
    draw: ({q}) => [
      t(110, 90, 'pkg.rpm needs libA', {b: 1, z: 17}), box(35, 100, 150, 60, './pkg.rpm', 'info', {m: 1, z: 18}), arrow(190, 115, 235, 75), arrow(190, 145, 235, 185),
      q(240, 30, 180, 80, box(240, 30, 180, 80, 'dnf install', 'good', {m: 1, z: 20})), arrow(425, 70, 450, 70, GREEN), box(455, 30, 165, 80, 'libA from the\nrepository', 'good', {z: 17}),
      box(240, 145, 180, 80, 'rpm -i', 'gray', {m: 1, z: 22}), arrow(425, 185, 450, 185, RED), q(455, 145, 165, 80, box(455, 145, 165, 80, 'fails:\nlibA missing', 'bad', {z: 18})),
    ],
  },
  'gpgcheck': {
    hook: 'The signature is the seal on the jar. No check, no proof.',
    draw: ({q}) => [
      box(20, 25, 150, 75, 'signed\npackage', 'info', {z: 18}), box(20, 150, 150, 75, 'tampered\npackage', 'bad', {z: 18}),
      t(270, 55, 'gpgcheck=1', {m: 1, b: 1, z: 18, c: GREEN}), arrow(175, 65, 370, 65, GREEN), box(380, 25, 240, 75, 'seal checked', 'good', {z: 20}), 
      t(270, 180, 'gpgcheck=0', {m: 1, b: 1, z: 18, c: RED}), arrow(175, 190, 370, 190, RED), q(380, 150, 240, 75, box(380, 150, 240, 75, 'installs silently\nno proof who made it', 'bad', {z: 19})),
    ],
  },
  'history-undo': {
    hook: 'dnf keeps a diary. undo turns back one page.',
    draw: ({q, term, back}) => [
      term(20, 15, 340, 160, ['{d|ID  command        date}', '41  install vim    Mon', '{r|42  install httpd  Tue}', '43  update curl    Tue'], {z: 18}), t(190, 205, 'dnf history', {m: 1, b: 1, z: 18}),
      arrow(368, 105, 405, 105, RED), q(410, 60, 210, 85, box(410, 60, 210, 85, 'dnf history\nundo 42', 'good', {m: 1, z: 21})), back(t(515, 180, 'only 42 is reversed', {c: GRAY, z: 16})),
    ],
  },
};
