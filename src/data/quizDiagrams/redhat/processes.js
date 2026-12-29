import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'ctrl-z-bg': {
    hook: 'Z = Zzz, put it to sleep. bg = wake it in the background.',
    draw: ({q}) => [
      box(20, 85, 160, 80, 'foreground\nstuck', 'warn', {z: 18}), box(245, 85, 150, 80, 'stopped', 'gray', {z: 20}), box(460, 85, 160, 80, 'background\nrunning', 'good', {z: 18}),
      arrow(185, 125, 240, 125, BLUE, {w: 5}), arrow(400, 125, 455, 125, BLUE, {w: 5}), q(150, 25, 125, 44, t(212, 55, 'Ctrl+Z', {b: 1, z: 22, c: BLUE})), q(385, 25, 85, 44, t(427, 55, 'bg', {m: 1, b: 1, z: 26, c: BLUE})),
      curve('M540 170C540 235 100 235 100 173', GRAY, {d: 1}), t(320, 212, 'fg brings it back', {c: GRAY, z: 16}),
    ],
  },
  'state-d': {
    hook: 'D = waiting on Disk. Signals queue until the disk answers.',
    draw: ({q}) => [
      box(20, 30, 130, 70, 'kill -9', 'bad', {m: 1, z: 21}), arrow(155, 65, 235, 65, RED, {d: 1}), t(195, 120, 'has to wait', {c: RED, b: 1}),
      box(245, 25, 150, 85, 'process\nstate D', 'warn', {z: 21}), arrow(400, 67, 455, 67), q(460, 20, 160, 95, disk(460, 15, 160, 100, 'disk I/O\nno answer yet', 'gray', {z: 17})),
      ...[['S', 'sleeping'], ['T', 'stopped, Ctrl+Z'], ['Z', 'zombie, ended']].map(([a, b], i) => box(20 + i * 203, 165, 194, 60, `${a}   ${b}`, 'plain', {z: 17})),
    ],
  },
  'kill-default': {
    hook: 'TERM = please terminate. KILL = no more talking.',
    draw: (p) => [t(320, 24, 'kill PID   (no signal named)  sends …', {z: 18, b: 1}), p.cards([
      {top: 'asks politely:\nclean up, then end', big: 'TERM', sub: '15   the default', hit: 1},
      {top: 'like Ctrl+C', big: 'INT', sub: '2'},
      {top: 're-read your\nconfiguration', big: 'HUP', sub: '1'},
      {top: 'forced end,\ncannot be caught', big: 'KILL', sub: '9'},
    ], {y: 38, h: 200, z: 30})],
  },
  'hup-reload': {
    hook: 'HUP = Hang UP and call again, with the new settings.',
    draw: ({q}) => [
      box(20, 85, 150, 80, 'daemon.conf\nchanged', 'warn', {z: 18}), arrow(175, 125, 390, 125, GREEN, {w: 5}), q(200, 60, 165, 50, t(282, 95, 'kill -HUP', {m: 1, b: 1, z: 24, c: GREEN})),
      box(400, 70, 220, 110, 'daemon keeps running\nand re-reads the file', 'good', {z: 18}), t(320, 220, 'same PID, new settings', {c: GRAY, z: 17}),
    ],
  },
  'load-average': {
    hook: 'Divide by the CPUs. Over 1 each = overloaded. Read 15 → 5 → 1.',
    draw: ({q, back}) => [
      t(320, 28, 'load average:  1.50  1.80  3.90      2 CPUs', {m: 1, b: 1, z: 18}),
      q(60, 45, 520, 170, ...[['15 min ago', 3.9, 'bad'], ['5 min', 1.8, 'good'], ['1 min', 1.5, 'good']].map(([, v, s], i) => box(110 + i * 170, 205 - v * 38, 100, v * 38, '', s) + t(160 + i * 170, 198, v, {z: 20, b: 1})), line(60, 129, 580, 129, RED, {d: 1}), t(575, 120, '2 CPUs = full', {a: 'end', c: RED, b: 1})),
      ...['last 15 min', 'last 5 min', 'last 1 min'].map((s, i) => t(160 + i * 170, 236, s, {b: 1, z: 16})), back(arrow(280, 70, 480, 85, GREEN), t(400, 62, 'going down', {c: GREEN, b: 1})),
    ],
  },
  'pkill-user': {
    hook: 'pkill Picks: -u by user. kill wants a PID, killall a name.',
    draw: (p) => [t(320, 24, 'End processes by …', {z: 18, b: 1}), p.cards([
      {top: 'number', big: 'kill', sub: 'kill 4213'},
      {top: 'exact name', big: 'killall', sub: 'killall httpd'},
      {top: 'user', big: 'pkill', sub: 'pkill -u bob', hit: 1},
    ], {y: 38, h: 200, mark: true})],
  },
};
