import {t, box, arrow, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'desktop-override': {
    hook: 'Home first: your copy shadows the system one.',
    draw: ({q}) => [
      t(320, 24, 'Search order, first match wins', {z: 18, b: 1}),
      q(100, 45, 440, 55, box(100, 45, 440, 55, '1  ~/.local/share/applications', 'good', {m: 1, z: 17})),
      box(100, 110, 440, 55, '2  /usr/local/share/applications', 'gray', {m: 1, z: 17}),
      box(100, 175, 440, 55, '3  /usr/share/applications  (packages)', 'gray', {m: 1, z: 17}),
    ],
  },
  'cron-fields': {
    hook: 'Minute Hour Day Month Weekday: "My Hungry Dog Must Walk".',
    draw: ({q}) => [
      ...[['30', 'minute'], ['2', 'hour'], ['*', 'day of\nmonth'], ['*', 'month'], ['6', 'day of\nweek']].map(([v, n], i) => box(20 + i * 122, 30, 110, 60, v, 'info', {m: 1, z: 30}) + box(20 + i * 122, 98, 110, 55, n, 'plain', {z: 16})),
      q(150, 175, 340, 55, box(150, 175, 340, 55, 'Saturdays at 02:30', 'good', {z: 20})),
    ],
  },
  'cron-or': {
    hook: 'Two day fields set = either one is enough.',
    draw: ({q}) => [
      t(320, 30, '0 9 13 * 5', {m: 1, b: 1, z: 28}),
      box(40, 70, 220, 70, 'every 13th', 'info', {z: 20}), box(380, 70, 220, 70, 'every Friday', 'info', {z: 20}),
      q(270, 80, 100, 50, t(320, 115, 'OR', {b: 1, z: 32, c: GREEN})), t(320, 200, 'not only Friday the 13th', {c: GRAY, z: 17}),
    ],
  },
  percent: {
    hook: 'cron reads % as Enter. Escape it.',
    draw: (p) => [p.rows([
      ['date +%F', 'cut off at %', 'bad', ''],
      ['date +\\%F', '2026-01-19'],
    ], {lw: 240, rm: 1, heads: ['in a crontab', 'result']})],
  },
  'once-or-repeat': {
    hook: 'at = one appointment, cron = a routine.',
    draw: (p) => [t(320, 24, 'Which scheduler?', {z: 18, b: 1}), p.cards([
      {top: 'once,\nlater', big: 'at', sub: 'at 03:00', hit: 1},
      {top: 'again and\nagain', big: 'cron', sub: 'crontab -e'},
      {top: 'missed while\npowered off', big: 'anacron', sub: 'cron.daily'},
    ], {y: 38, h: 200})],
  },
  reisub: {
    hook: 'REISUB: Reboot Even If System Utterly Broken.',
    draw: (p) => p.steps([['E and I\nterminate', 'power'], ['S\nsync', 'save'], ['U\nread-only', 'lock'], ['B\nreboot', 'reload']]),
  },
};
