import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'cp-into-dir': {
    hook: 'If the target is a folder, the file goes inside and keeps its name.',
    draw: ({q, term}) => [
      term(20, 15, 600, 54, ['$ cp notes.txt docs'], {z: 22}), box(30, 120, 170, 70, 'notes.txt', 'info', {m: 1, z: 19}), arrow(210, 155, 370, 155, GREEN, {w: 5}), t(290, 140, 'copy', {c: GREEN, b: 1}),
      folder(380, 85, 240, 150, 'docs/', 'warn', {z: 18}), q(410, 135, 180, 80, box(410, 145, 180, 60, 'notes.txt', 'good', {m: 1, z: 19})),
    ],
  },
  'etc-config': {
    hook: '/etc = Edit To Configure.',
    draw: (p) => p.cards([
      {top: 'configuration', big: '/etc', sub: '/etc/ssh', hit: 1},
      {top: 'data that\nchanges', big: '/var', sub: 'logs, mail, web'},
      {top: 'this boot\nonly', big: '/run', sub: 'PIDs, sockets'},
      {top: 'installed\nsoftware', big: '/usr', sub: 'programs, docs'},
    ], {mark: true}),
  },
  'dot-dot': {
    hook: '.. = one step up. Then walk down.',
    draw: ({q}) => [
      folder(210, 10, 220, 60, '/home/student'), box(40, 150, 200, 70, 'docs\nyou are here', 'info', {z: 18}), box(400, 150, 200, 70, 'music\ngo here', 'good', {z: 18}),
      curve('M140 145C140 110 190 95 245 78', BLUE, {w: 5}), curve('M395 78C450 95 500 110 500 143', GREEN, {w: 5}),
      q(30, 72, 90, 46, t(75, 106, '..', {m: 1, z: 40, b: 1, c: BLUE})), q(512, 72, 116, 46, t(570, 104, '/music', {m: 1, z: 26, b: 1, c: GREEN})),
    ],
  },
  'glob-not-digit': {
    hook: '[!0-9] = exactly one character, and not a digit.',
    draw: ({q, term}) => [
      term(20, 12, 600, 54, ['report{y|[!0-9]}.txt'], {z: 26}),
      ...[['report1.txt', '1 is a digit'], ['reportA.txt', 'one non-digit', 1], ['report.txt', 'no character'], ['report10.txt', 'two characters']].flatMap(([a, b, ok], i) => {
        const y = 76 + i * 42;
        return [box(20, y, 260, 36, a, 'gray', {m: 1, z: 18}), q(300, y, 320, 36, box(300, y, 320, 36, b, ok ? 'good' : 'bad', {z: 17}), ok ? tick(325, y + 18, 8) : cross(325, y + 18, 7))];
      }),
    ],
  },
  'single-quotes': {
    hook: "Single quotes = glass case: look, but nothing changes inside.",
    draw: ({q, term}) => [
      t(20, 32, "'single'", {a: 'start', m: 1, z: 19, b: 1, c: GREEN}), term(20, 42, 270, 60, ["'Cost: $5 $(date)'"], {z: 20}), arrow(295, 72, 335, 72),
      q(340, 42, 280, 60, box(340, 42, 280, 60, 'Cost: $5 $(date)', 'good', {m: 1, z: 19})),
      t(20, 152, '"double"', {a: 'start', m: 1, z: 19, b: 1, c: AMBER}), term(20, 162, 270, 60, ['"Cost: $5 $(date)"'], {z: 20}), arrow(295, 192, 335, 192),
      q(340, 162, 280, 60, box(340, 162, 280, 60, 'Cost:  Tue Jan 6 …', 'warn', {m: 1, z: 19})),
    ],
  },
  'rm-r': {
    hook: '-r = recursive: the folder and everything below it.',
    draw: (p) => [t(320, 24, 'Which one removes a folder that has files in it?', {z: 17, b: 1}), p.cards([
      {top: 'only an\nempty folder', big: 'rmdir', sub: 'refuses if not empty'},
      {top: 'only files', big: 'rm', sub: 'refuses folders'},
      {top: 'folder and all\nits contents', big: 'rm -r', sub: 'no undo!', hit: 1},
    ], {y: 38, h: 200, mark: true})],
  },
};
