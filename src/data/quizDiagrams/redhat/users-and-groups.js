import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'usermod-ag': {
    hook: '-a = add. Without it, -G replaces the whole list.',
    draw: ({q}) => [
      t(320, 28, 'alice is in:  wheel, docker', {z: 18, b: 1}),
      box(20, 55, 230, 75, '-G developers', 'bad', {m: 1, z: 21}), arrow(255, 92, 300, 92, RED), q(305, 55, 315, 75, box(305, 55, 315, 75, 'developers only', 'bad', {z: 20})),
      q(20, 155, 230, 75, box(20, 155, 230, 75, '-aG developers', 'good', {m: 1, z: 21})), arrow(255, 192, 300, 192, GREEN), box(305, 155, 315, 75, 'wheel, docker, developers', 'good', {z: 20}),
    ],
  },
  'passwd-fields': {
    hook: 'User id first, then group id: U before G.',
    draw: ({q, term}) => [
      term(20, 30, 600, 60, ['alice:x:{b|1001}:{y|30000}:Alice:/home/alice:/bin/bash'], {z: 24}),
      arrow(150, 140, 163, 96, BLUE), arrow(290, 140, 228, 96, AMBER),
      q(60, 145, 160, 80, box(60, 145, 160, 80, '3rd: UID\nher number', 'info', {z: 19})), q(240, 145, 180, 80, box(240, 145, 180, 80, '4th: GID\nprimary group', 'warn', {z: 19})),
      t(530, 180, 'then: comment,', {c: GRAY, z: 16}), t(530, 202, 'home, shell', {c: GRAY, z: 16}),
    ],
  },
  'sudo-password': {
    hook: 'su = Switch User: their password. sudo: your own.',
    draw: ({q}) => [
      person(70, 85, BLUE, 'you'), arrow(110, 95, 180, 65, GREEN), arrow(110, 125, 180, 185, RED),
      q(190, 25, 150, 80, box(190, 25, 150, 80, 'sudo', 'good', {m: 1, z: 28})), arrow(345, 65, 385, 65, GREEN), box(390, 25, 230, 80, 'YOUR password\n+ sudoers rules', 'good', {z: 19}),
      q(190, 145, 150, 80, box(190, 145, 150, 80, 'su -', 'bad', {m: 1, z: 28})), arrow(345, 185, 385, 185, RED), box(390, 145, 230, 80, "ROOT's password", 'bad', {z: 20}),
    ],
  },
  'visudo': {
    hook: 'visudo is a spell checker for the most dangerous file.',
    draw: ({q}) => [
      box(20, 85, 130, 80, 'edit\nsudoers', 'gray', {z: 19}), arrow(155, 125, 200, 125), q(205, 80, 180, 90, box(205, 80, 180, 90, 'visudo\nchecks syntax', 'info', {z: 20})),
      arrow(390, 105, 440, 65, GREEN), arrow(390, 145, 440, 185, RED), q(445, 25, 175, 80, box(445, 25, 175, 80, 'ok: saved', 'good', {z: 20})), q(445, 145, 175, 80, box(445, 145, 175, 80, 'error: not saved\nsudo still works', 'warn', {z: 18})),
      t(200, 215, 'a broken file = no sudo for anyone', {c: RED, b: 1, z: 16}),
    ],
  },
  'shadow-aging': {
    hook: 'max 30, then 5 days of grace: 30 + 5 = 35.',
    draw: ({q, term}) => [
      term(120, 10, 400, 46, ['alice:…:19000:0:{y|30}:7:{r|5}::'], {z: 22}),
      box(40, 105, 345, 46, 'password valid', 'good', {z: 17}), q(390, 98, 225, 60, box(388, 105, 75, 46, 'grace', 'warn'), box(466, 105, 144, 46, 'locked out', 'bad', {z: 17})),
      t(40, 175, 'day 0', {a: 'start', b: 1}), t(385, 80, 'day 30', {b: 1, c: AMBER, z: 16}), q(425, 166, 85, 34, t(466, 190, 'day 35', {b: 1, c: RED, z: 18})), t(300, 175, 'warning from day 23', {c: GRAY}),
      t(320, 232, 'max = 30     warn = 7     inactive = 5', {c: GRAY, z: 16}),
    ],
  },
  'userdel': {
    hook: 'userdel removes the person, not the luggage. -r removes both.',
    draw: ({q}) => [
      person(80, 60, RED, 'alice, 1001'), cross(120, 62, 10), t(80, 170, 'userdel alice', {m: 1, b: 1, z: 16}), arrow(150, 100, 230, 100),
      folder(240, 25, 200, 170, '/home/alice'), box(260, 80, 160, 40, 'notes.txt', 'plain', {m: 1, z: 17}), box(260, 132, 160, 40, 'photo.jpg', 'plain', {m: 1, z: 17}),
      q(460, 45, 160, 65, box(460, 45, 160, 65, 'files remain\nowner: 1001', 'warn', {z: 18})), q(460, 125, 160, 65, box(460, 125, 160, 65, 'next UID 1001\nowns them!', 'bad', {z: 18})),
    ],
  },
};
