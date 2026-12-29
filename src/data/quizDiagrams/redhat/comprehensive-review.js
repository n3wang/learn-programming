import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'stale-group': {
    hook: 'Groups are stamped on you at login. New stamp? Log in again.',
    draw: ({q}) => [
      line(30, 60, 610, 60, GRAY), dot(90, 60, BLUE), t(90, 35, 'alice logs in', {b: 1}), dot(300, 60, AMBER), t(300, 35, 'added to developers', {b: 1}), dot(520, 60, RED), t(520, 35, 'write fails', {b: 1, c: RED}),
      box(20, 90, 180, 60, 'session groups:\nalice', 'gray'), box(210, 90, 190, 60, '/etc/group:\nalice, developers', 'good'),
      q(420, 90, 200, 60, box(420, 90, 200, 60, 'session groups:\nstill only alice', 'bad')),
      q(120, 175, 400, 60, box(120, 175, 400, 60, 'Fix: log out, log in, check with id', 'good', {z: 18})),
    ],
  },
  'active-enabled': {
    hook: 'active = running NOW. enabled = starts at BOOT.',
    draw: ({q}) => [
      t(225, 35, 'running now?', {z: 17, b: 1}), t(490, 35, 'starts at boot?', {z: 17, b: 1}),
      box(110, 50, 230, 60, 'active', 'good', {z: 20}), tick(320, 80), q(375, 50, 230, 60, box(375, 50, 230, 60, 'disabled', 'bad', {z: 20}), cross(585, 80, 9)),
      t(55, 85, 'web', {z: 18, b: 1}),
      q(20, 145, 290, 80, box(20, 145, 290, 80, 'check\nsystemctl is-enabled', 'info', {z: 18})), arrow(313, 185, 327, 185),
      q(330, 145, 290, 80, box(330, 145, 290, 80, 'fix\nsystemctl enable', 'good', {z: 18})),
    ],
  },
  'find-redirect': {
    hook: 'Stream 1 goes in the file. Stream 2 (errors) goes in the bin.',
    draw: ({q, term}) => [
      term(20, 15, 600, 56, ['$ find / {?|-user} alice {?|>} alice.txt {?|2>} /dev/null'], {z: 20}),
      box(20, 120, 130, 80, 'find', 'info', {m: 1, z: 22}),
      arrow(155, 140, 330, 125, GREEN), t(240, 118, 'found files', {c: GREEN, b: 1}), q(340, 95, 280, 60, box(340, 95, 280, 60, '1  →  alice.txt', 'good', {z: 18, m: 1})),
      arrow(155, 180, 330, 200, RED), t(240, 218, 'Permission denied', {c: RED, b: 1}), q(340, 172, 280, 60, box(340, 172, 280, 60, '2  →  /dev/null', 'bad', {z: 18, m: 1})),
    ],
  },
  'sshd-suspects': {
    hook: 'sshd keeps the first value it reads, and reads only on reload.',
    draw: ({q, term}) => [
      term(20, 15, 600, 60, ['PasswordAuthentication no   {r|# but passwords still work!}'], {z: 18}),
      q(20, 95, 290, 80, box(20, 95, 290, 80, 'Suspect 1: never reloaded\nsystemctl reload sshd', 'bad', {z: 17})),
      q(330, 95, 290, 80, box(330, 95, 290, 80, 'Suspect 2: an earlier drop-in\nsshd_config.d/*.conf says yes', 'bad', {z: 17})),
      q(120, 192, 400, 46, box(120, 192, 400, 46, 'Ask sshd what it uses:  sshd -T', 'good', {z: 18})),
    ],
  },
  'time-sync': {
    hook: 'timedatectl checks and switches. chronyc names the source.',
    draw: ({chain, back}) => [
      `<circle cx="320" cy="55" r="40" fill="#fff" stroke="${INK}" stroke-width="4"/>`, line(320, 55, 320, 28), line(320, 55, 340, 65, RED), t(400, 60, '5 min off', {a: 'start', c: RED, b: 1, z: 18}),
      chain([['timedatectl', 'info', 1, {m: 1}], ['timedatectl\nset-ntp true', 'good', 1, {m: 1}], ['chronyc\nsources', 'info', 1, {m: 1}]], {y: 115, h: 75}),
      back(t(115, 218, 'CHECK', {b: 1, c: BLUE}), t(320, 218, 'FIX', {b: 1, c: GREEN}), t(525, 218, 'WHO WITH?', {b: 1, c: BLUE})),
    ],
  },
  'nightly-backup': {
    hook: 'Create and zip (-cz), then sync it over.',
    draw: ({q}) => [
      folder(20, 70, 90, 100, '/etc'), arrow(115, 125, 245, 125), q(122, 62, 118, 44, t(181, 92, 'tar -czf', {m: 1, b: 1, z: 19, c: BLUE})),
      box(250, 85, 135, 80, 'etc.tar.gz', 'info', {m: 1, z: 18}), arrow(390, 125, 505, 125), q(392, 62, 112, 44, t(448, 92, 'rsync', {m: 1, b: 1, z: 21, c: BLUE})),
      disk(510, 70, 110, 110, 'serverb'), t(325, 200, 'one compressed file', {c: GRAY}), t(325, 225, 'then only the differences, over SSH', {c: GRAY}),
    ],
  },
};
