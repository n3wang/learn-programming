import {t, box, arrow, cross, disk, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'lc-order': {
    hook: 'ALL beats TIME beats LANG: the widest hammer wins.',
    draw: (p) => [t(320, 24, 'Which variable wins?', {z: 18, b: 1}), p.cards([
      {top: 'LANG', big: 'en_US', sub: 'default'},
      {top: 'LC_TIME', big: 'en_GB', sub: 'dates only'},
      {top: 'LC_ALL', big: 'C', sub: 'wins', hit: 1},
    ], {y: 38, h: 200, hide: ['sub']})],
  },
  'color-auto': {
    hook: 'auto = colour for eyes, plain text for files.',
    draw: (p) => [p.rows([
      ['terminal', 'colour', 'good', ''],
      ['pipe or file', 'no codes'],
    ], {lw: 220, m: 0, heads: ['--color=auto into a', 'gets']})],
  },
  'date-f': {
    hook: 'Big to small: year, month, day.',
    draw: ({q, back}) => [
      t(320, 30, 'ls sorts names as text', {b: 1, z: 18}),
      ...['2025-12-31', '2026-01-02', '2026-01-19'].map((s, i) => box(40, 55 + i * 55, 200, 45, s, 'info', {m: 1, z: 18})),
      back(arrow(265, 60, 265, 210, GREEN), t(285, 140, 'also oldest first', {a: 'start', c: GREEN, b: 1})),
      q(440, 90, 170, 70, box(440, 90, 170, 70, '%F', 'good', {m: 1, z: 30})),
    ],
  },
  'journal-volatile': {
    hook: '/run lives in RAM: run out of power, run out of logs.',
    draw: ({q, back}) => [
      box(20, 85, 150, 80, 'journald', 'info', {z: 19}), arrow(175, 125, 235, 125),
      q(240, 80, 170, 90, box(240, 80, 170, 90, '/run/log/journal\nin memory', 'warn', {m: 1, z: 16})),
      arrow(415, 125, 465, 125, RED, {d: 1}), box(470, 85, 150, 80, 'reboot', 'gray', {z: 19}),
      back(cross(325, 195, 14), t(320, 232, 'create /var/log/journal to keep it', {c: GREEN, b: 1})),
    ],
  },
  rpmnew: {
    hook: 'Yours stays, theirs waits as .rpmnew.',
    draw: ({q}) => [
      box(30, 30, 230, 70, 'app.conf\nyour edits', 'good', {m: 1, z: 18}), box(30, 150, 230, 70, 'package update\nnew app.conf', 'info', {z: 17}),
      arrow(265, 185, 375, 185, BLUE), q(385, 150, 230, 70, box(385, 150, 230, 70, 'app.conf.rpmnew', 'warn', {m: 1, z: 18})),
      t(330, 70, 'kept', {c: GREEN, b: 1, z: 18}),
    ],
  },
  macro: {
    hook: 'q records, @ plays, a number repeats.',
    draw: (p) => [p.chain([['qa\nrecord', 'info', 0, {m: 1}], ['edits', 'gray'], ['q\nstop', 'info', 0, {m: 1}], ['20@a\nplay 20 times', 'good', 1, {m: 1}]], {y: 80, h: 90})],
  },
};
