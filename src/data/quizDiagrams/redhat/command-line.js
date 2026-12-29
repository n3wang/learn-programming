import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'ctrl-a': {
    hook: 'A is the start of the alphabet: Ctrl+A = start of the line. E = End.',
    draw: ({q, term}) => [
      term(20, 90, 600, 60, ['$ {r|sduo} systemctl restart httpd.service'], {z: 22}),
      arrow(320, 75, 65, 75, GREEN), q(20, 15, 150, 46, box(20, 15, 150, 46, 'Ctrl+A', 'good', {z: 20})),
      arrow(340, 75, 560, 75, GRAY), q(470, 15, 150, 46, box(470, 15, 150, 46, 'Ctrl+E', 'gray', {z: 20})),
      box(20, 180, 290, 46, 'Ctrl+U  deletes back to the start', 'bad'), box(330, 180, 290, 46, 'Ctrl+R  searches the history', 'gray'),
    ],
  },
  'prompt': {
    hook: 'who @ where, then the folder. # means you are root.',
    draw: ({q, term}) => [
      term(60, 25, 520, 70, ['[{r|root}@{y|servera} {b|tmp}]{g|#}'], {z: 36}),
      ...[[135, 'WHO', 'user root', RED], [285, 'WHERE', 'host servera', AMBER], [410, 'FOLDER', 'directory tmp', BLUE], [530, '#', 'root account', GREEN]].flatMap(([x, a, b, c], i) => [
        arrow(x, 145, [125, 270, 405, 470][i], 102, c), q(x - 56, 150, 112, 76, t(x, 180, a, {z: 18, b: 1, c}), t(x, 208, b, {z: 15, w: 112})),
      ]),
    ],
  },
  'semicolon': {
    hook: '; is a full stop: finish one command, then start the next.',
    draw: ({q, term}) => [
      term(20, 20, 280, 80, ['$ date{?|;} whoami'], {z: 24}), arrow(305, 60, 345, 60),
      box(350, 20, 125, 80, '① date\nruns', 'good'), arrow(478, 60, 494, 60, INK, {w: 2}), box(498, 20, 122, 80, '② whoami\nruns', 'good'),
      term(20, 140, 280, 80, ['$ date whoami'], {z: 24}), arrow(305, 180, 345, 180, RED),
      q(350, 140, 270, 80, box(350, 140, 270, 80, 'one command: whoami is\njust an argument of date', 'bad')),
    ],
  },
  'tab-tab': {
    hook: 'One Tab completes. Two Tabs tell you the choices.',
    draw: ({q, term, back}) => [
      term(20, 20, 270, 90, ['$ systemctl re_'], {z: 20}),
      box(330, 20, 130, 90, 'Tab', 'gray', {z: 24}), arrow(465, 65, 495, 65), box(500, 20, 120, 90, 'nothing:\n3 matches', 'bad'),
      q(330, 135, 130, 95, box(330, 135, 130, 95, 'Tab  Tab', 'good', {z: 22})), back(arrow(325, 182, 300, 182, GREEN)),
      q(20, 135, 270, 95, term(20, 135, 270, 95, ['{g|reboot   reload}', '{g|restart}'], {z: 19})),
    ],
  },
  'history-bang': {
    hook: '!ls looks back from the newest and stops at the first match.',
    draw: ({q, term, back}) => [
      term(20, 20, 330, 150, ['1  ls /etc', '2  date', '3  ls -l'], {z: 24}), term(20, 185, 330, 50, ['$ !ls'], {z: 22}),
      q(380, 20, 240, 215, arrow(420, 205, 420, 135, GREEN, {w: 5}), t(450, 210, 'search upwards', {a: 'start', z: 17, b: 1}), t(450, 140, 'ls -l  first match', {a: 'start', z: 17, c: GREEN, b: 1}), t(450, 60, 'ls /etc  too old', {a: 'start', z: 17, c: GRAY})),
      back(box(26, 118, 318, 46, '', 'plain').replace('fill="#ffffff"', 'fill="none"').replace('#d1d5db', GREEN)),
    ],
  },
  'virtual-console': {
    hook: 'F1 = First screen = the graphical login.',
    draw: (p) => [t(320, 24, 'Virtual consoles on RHEL 9', {z: 17, b: 1}), p.cards([
      {top: 'login screen', big: 'F1', sub: 'Ctrl+Alt+F1', hit: 1},
      {top: 'your desktop\n(after login)', big: 'F2', sub: 'Ctrl+Alt+F2'},
      {top: 'text consoles', big: 'F3-F6', sub: 'Ctrl+Alt+F3 …'},
    ], {y: 38, h: 200, mark: true})],
  },
};
