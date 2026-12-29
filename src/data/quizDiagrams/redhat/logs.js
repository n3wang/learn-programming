import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'log-secure': {
    hook: 'Who got in, who failed: that is security, so /var/log/secure.',
    draw: (p) => [t(320, 24, 'What happened?  Which file in /var/log?', {z: 17, b: 1}), p.cards([
      {top: 'login failed\n(ssh, sudo)', big: 'secure', sub: 'authpriv', hit: 1},
      {top: 'most system\nmessages', big: 'messages', sub: '*.info'},
      {top: 'scheduled\njobs', big: 'cron', sub: 'cron.*'},
      {top: 'service start\nat boot', big: 'boot.log', sub: 'boot'},
    ], {y: 38, h: 200, z: 26, mark: true})],
  },
  'priority': {
    hook: 'A priority means this level and everything worse.',
    draw: ({q}) => [
      ...['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'].map((s, i) => box(20 + i * 75.5, 90, 70, 60, `${i}\n${s}`, i === 4 ? 'warn' : 'gray', {z: 15})),
      t(20, 75, 'worse', {a: 'start', b: 1, c: RED}), t(620, 75, 'chatty', {a: 'end', b: 1, c: GRAY}), t(357, 40, 'mail.warning', {m: 1, b: 1, z: 19, c: AMBER}), arrow(357, 48, 357, 84, AMBER),
      q(20, 165, 372, 60, box(20, 165, 372, 60, 'written', 'good', {z: 20})), q(398, 165, 222, 60, box(398, 165, 222, 60, 'NOT written', 'bad', {z: 20})),
    ],
  },
  'journal-volatile': {
    hook: '/run is memory: the reboot wipes it. /var/log/journal is disk: it stays.',
    draw: ({q}) => [
      t(150, 30, 'crash day', {b: 1, z: 17}), line(320, 20, 320, 235, RED, {d: 1}), t(320, 16, 'reboot', {b: 1, c: RED}), t(490, 30, 'after reboot', {b: 1, z: 17}),
      q(30, 45, 240, 80, box(30, 45, 240, 80, '/run/log/journal\nin memory (default)', 'warn', {z: 18})), arrow(275, 85, 365, 85, RED, {d: 1}), q(375, 45, 240, 80, box(375, 45, 240, 80, 'empty', 'bad', {z: 22})),
      q(30, 150, 240, 80, disk(30, 145, 240, 88, '/var/log/journal\non disk', 'good', {z: 18})), arrow(275, 190, 365, 190, GREEN), q(375, 150, 240, 80, box(375, 150, 240, 80, 'journalctl -b -1\nworks', 'good', {z: 18})),
    ],
  },
  'journal-filter': {
    hook: '-u = Unit (who), -p = Priority (how bad).',
    draw: ({q, term}) => [
      term(60, 20, 520, 76, ['$ journalctl {?|-u} sshd {?|-p} err'], {z: 26}),
      q(120, 125, 190, 90, box(120, 125, 190, 90, '-u  Unit\nwhich service', 'info', {z: 20})), q(340, 125, 190, 90, box(340, 125, 190, 90, '-p  Priority\nerr and worse', 'bad', {z: 20})),
    ],
  },
  'clock-agreement': {
    hook: 'Logs are a story. With wrong clocks the pages are shuffled.',
    draw: ({q}) => [
      box(20, 20, 290, 90, 'web server log\n10:00:05  sends request', 'info', {z: 17}), box(330, 20, 290, 90, 'db server log (clock 5 min slow)\n09:55:06  gets request', 'bad', {z: 17}),
      t(320, 145, 'sorted by time:', {c: GRAY}),
      q(20, 160, 600, 70, box(20, 165, 270, 60, '09:55:06  gets request', 'bad', {z: 17}), arrow(295, 195, 345, 195), box(350, 165, 270, 60, '10:00:05  sends request', 'info', {z: 17}), t(320, 185, '?!', {c: RED, b: 1, z: 18})),
    ],
  },
  'logger': {
    hook: 'logger = the thing that logs. It knocks on the front door.',
    draw: ({q}) => [
      box(20, 85, 90, 70, 'shell', 'gray', {z: 18}), arrow(113, 120, 142, 120), q(146, 85, 130, 70, box(146, 85, 130, 70, 'logger', 'good', {m: 1, z: 22})), arrow(280, 120, 312, 120),
      box(316, 85, 120, 70, 'rsyslog\nrules', 'info', {z: 18}), arrow(440, 120, 472, 120), box(476, 85, 144, 70, '/var/log/\nmessages', 'gray', {m: 1}),
      curve('M65 80C120 20 480 20 545 78', RED, {d: 1}), q(280, 15, 90, 44, cross(325, 36)), t(325, 205, 'user.notice', {m: 1, c: GRAY, z: 17}),
    ],
  },
};
