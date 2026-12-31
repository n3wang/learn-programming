import {t, box, arrow, cross, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'survive-drop': {
    hook: 'The job lives on the server. Your terminal is only a window onto it.',
    draw: ({q, back}) => [
      box(20, 90, 150, 70, 'your laptop', 'gray', {z: 18}), arrow(175, 125, 300, 125, GRAY, {d: 1}), cross(235, 125, 14),
      box(310, 25, 310, 200, '', 'plain'), t(465, 52, 'server', {b: 1, z: 18}),
      box(330, 70, 270, 130, '', 'info'), t(465, 95, 'screen session', {b: 1, c: BLUE, z: 17}),
      q(350, 112, 230, 72, box(350, 112, 230, 72, 'cp still running\nscreen -r to see it', 'good', {z: 17})),
      back(t(150, 200, 'only the viewer is gone', {c: GREEN, b: 1})),
    ],
  },
  prefixes: {
    hook: 'screen = A, tmux = B: the next letter for the next tool.',
    draw: (p) => [t(320, 24, 'Prefix key of each multiplexer', {z: 18, b: 1}), p.cards([
      {top: 'screen', big: 'Ctrl+A', sub: '^A c  new window'},
      {top: 'tmux', big: 'Ctrl+B', sub: '^B c  new window', hit: 1},
    ], {y: 38, h: 200, mark: true})],
  },
  'detach-reattach': {
    hook: '-d pulls it off there, -r puts it here.',
    draw: ({q}) => [
      box(20, 30, 170, 70, 'office terminal\nAttached', 'warn', {z: 17}), box(450, 30, 170, 70, 'home terminal', 'gray', {z: 17}),
      box(235, 150, 170, 75, 'session "work"', 'info', {z: 18}), arrow(105, 103, 245, 147, AMBER),
      q(230, 40, 185, 50, t(322, 74, 'screen -d -r', {m: 1, b: 1, z: 22, c: GREEN})),
      q(455, 120, 160, 55, t(535, 155, 'moves here', {b: 1, z: 17, c: GREEN})), arrow(408, 165, 525, 103, GREEN, {d: 1}),
    ],
  },
  'col-clean': {
    hook: 'col Cleans; cat -v only shows the dirt.',
    draw: (p) => [p.chain([
      ['typescript\nls^H^H ^[[0m', 'warn', 0, {m: 1}],
      ['col -bx', 'good', 1, {m: 1}],
      ['clean.txt\nplain text', 'info'],
    ], {y: 80, h: 90}), t(320, 215, '-b drops backspaces, -x expands tabs', {c: GRAY, z: 16})],
  },
  'rg-skips': {
    hook: 'rg is fast because it skips. -uuu = unrestricted, three times.',
    draw: (p) => [t(320, 24, 'What rg leaves out unless told otherwise', {z: 18, b: 1}), p.cards([
      {top: 'listed in\n.gitignore', big: 'skip', sub: '-u'},
      {top: 'hidden\n(dot) files', big: 'skip', sub: '-uu'},
      {top: 'binary\nfiles', big: 'skip', sub: '-uuu'},
    ], {y: 38, h: 200})],
  },
  'screen-story': {
    hook: 'Log in, wrap, run, leave, return.',
    draw: (p) => p.steps([['ssh server', 'terminal'], 'screen -S work', 'start job,\n^A d', 'ssh again,\nscreen -r']),
  },
};
