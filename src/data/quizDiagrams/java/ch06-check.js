import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'divides-exponents': {
    hook: 'x fits into y if y has at least as much of each prime.',
    draw: ({q}) => [t(230, 40, 'x', {m: 1, b: 1, z: 22}), t(360, 40, 'y', {m: 1, b: 1, z: 22}), ...[['2', '3', '4'], ['3', '0', '1'], ['5', '1', '2']].flatMap(([p, a, b], i) => [t(90, 88 + i * 62, `prime ${p}`, {b: 1, z: 20}), box(180, 55 + i * 62, 100, 50, a, 'info', {m: 1, z: 24}), box(310, 55 + i * 62, 100, 50, b, 'info', {m: 1, z: 24}), q(440, 55 + i * 62, 180, 50, box(440, 55 + i * 62, 180, 50, `${a} ≤ ${b}  yes`, 'good', {z: 21}))])],
  },
  'gcd-exponents': {
    hook: 'gcd: take the smaller power of each prime.',
    draw: ({q}) => [t(230, 32, 'first', {b: 1, z: 18}), t(360, 32, 'second', {b: 1, z: 18}), t(530, 32, 'gcd', {b: 1, z: 18}), ...[['2', '3', '1', '1'], ['3', '2', '4', '2'], ['5', '0', '1', '0'], ['7', '1', '0', '0']].flatMap(([p, a, b, g], i) => [t(90, 72 + i * 48, `prime ${p}`, {b: 1, z: 19}), box(180, 45 + i * 48, 100, 40, a, 'info', {m: 1, z: 21}), box(310, 45 + i * 48, 100, 40, b, 'info', {m: 1, z: 21}), q(440, 45 + i * 48, 180, 40, box(440, 45 + i * 48, 180, 40, ['2', '3²', '1', '1'][i], g === '0' ? 'gray' : 'good', {m: 1, z: 21}))])],
  },
  'prime-sqrt': {
    hook: 'Factors come in pairs, one on each side of √n.',
    draw: ({q}) => [t(320, 40, 'n = 36', {b: 1, z: 22}), line(40, 130, 600, 130, INK, {w: 3}), ...[[80, '2'], [150, '3'], [220, '4'], [320, '6'], [420, '9'], [490, '12'], [560, '18']].map(([x, s]) => [dot(x, 130, BLUE, 9), t(x, 165, s, {m: 1, b: 1, z: 21})]), t(320, 195, '√n', {b: 1, z: 20}), q(60, 60, 200, 48, box(60, 60, 200, 48, 'enough to test', 'good', {z: 19})), q(380, 60, 210, 48, box(380, 60, 210, 48, 'only the partners', 'gray', {z: 19}))],
  },
  'sieve-start': {
    hook: 'Below p × p, a smaller prime was already there.',
    draw: ({q}) => [t(320, 38, 'p = 5: its multiples', {b: 1, z: 21}), ...[['10', 'by 2'], ['15', 'by 3'], ['20', 'by 2'], ['25', 'start here']].flatMap(([n, s], i) => [box(40 + i * 145, 60, 125, 70, n, i === 3 ? 'warn' : 'info', {m: 1, z: 26}), q(40 + i * 145, 150, 125, 60, box(40 + i * 145, 150, 125, 60, s, i === 3 ? 'good' : 'gray', {z: 19}))])],
  },
  'at-least-one-head': {
    hook: 'At least one = 1 minus none.',
    draw: ({q}) => [...['HHH', 'HHT', 'HTH', 'THH', 'HTT', 'THT', 'TTH', 'TTT'].map((s, i) => box(30 + (i % 4) * 95, 40 + Math.floor(i / 4) * 85, 85, 70, s, 'info', {m: 1, z: 22})), q(430, 40, 190, 70, box(430, 40, 190, 70, 'only TTT fails', 'bad', {z: 19})), q(430, 125, 190, 70, box(430, 125, 190, 70, '1 − 1/8 = 7/8', 'good', {z: 23}))],
  },
  'mutually-exclusive-or': {
    hook: 'No overlap: just add.',
    draw: ({q}) => [`<circle cx="130" cy="125" r="85" fill="#dbeafe" stroke="${BLUE}" stroke-width="3"/><circle cx="320" cy="125" r="95" fill="#dbeafe" stroke="${BLUE}" stroke-width="3"/>`, t(130, 118, 'A', {b: 1, z: 24}), t(130, 148, '0.3', {z: 22}), t(320, 118, 'B', {b: 1, z: 24}), t(320, 148, '0.4', {z: 22}), q(440, 85, 180, 80, box(440, 85, 180, 80, '0.3 + 0.4\n= 0.7', 'good', {z: 24}))],
  },
  'exclusive-not-independent': {
    hook: 'If A happened, B is ruled out. That is a lot of news.',
    draw: ({q}) => [box(20, 40, 210, 70, 'you hear: A happened', 'info', {z: 19}), arrow(235, 75, 293, 75), box(300, 40, 320, 70, 'exclusive: they cannot both happen', 'gray', {z: 18}), q(60, 145, 520, 75, box(60, 145, 520, 75, 'so B is now 0: not independent', 'good', {z: 23}))],
  },
  'basketball-games': {
    hook: 'A weak shooter wants one lucky shot, a strong one wants more tries.',
    draw: ({q}) => [line(60, 130, 580, 130, INK, {w: 3}), ...[[60, 'p = 0'], [320, '0.5'], [580, 'p = 1']].map(([x, s]) => [line(x, 118, x, 142, INK, {w: 3}), t(x, 170, s, {m: 1, b: 1, z: 19})]), q(75, 50, 230, 60, box(75, 50, 230, 60, 'game 1 is better', 'good', {z: 21})), q(335, 50, 230, 60, box(335, 50, 230, 60, 'game 2 is better', 'gray', {z: 21}))],
  },
  'ants-triangle': {
    hook: 'Safe only when all turn the same way: 2 of 8.',
    draw: ({q}) => [line(170, 40, 70, 200, INK, {w: 4}), line(70, 200, 270, 200, INK, {w: 4}), line(270, 200, 170, 40, INK, {w: 4}), ...[[170, 40], [70, 200], [270, 200]].map(([x, y]) => dot(x, y, RED, 14)), t(170, 150, '2 × 2 × 2', {b: 1, z: 20}), t(170, 175, '= 8 ways', {z: 18}), q(330, 45, 290, 70, box(330, 45, 290, 70, 'all left or all right: 2', 'info', {z: 21})), q(330, 140, 290, 70, box(330, 140, 290, 70, '2 / 8 = 1/4', 'good', {z: 25}))],
  },
  'girl-boy-ratio': {
    hook: 'The coin does not know when you stop.',
    draw: ({q}) => [...[['G', '1/2'], ['B G', '1/4'], ['B B G', '1/8'], ['B B B G', '1/16']].flatMap(([s, p], i) => [box(30, 25 + i * 52, 190, 44, s, 'info', {m: 1, z: 20}), t(260, 54 + i * 52, p, {z: 20})]), t(260, 18, '', {}), q(330, 40, 290, 75, box(330, 40, 290, 75, 'girls: 1 per family\nboys: 1 on average', 'gray', {z: 20})), q(330, 140, 290, 75, box(330, 140, 290, 75, 'about 1 : 1', 'good', {z: 27}))],
  },
  'heavy-pill': {
    hook: 'Bottle number = pills taken, so the extra weight names the bottle.',
    draw: ({q}) => [...['1', '2', '3', '…', '20'].map((s, i) => box(30 + i * 118, 30, 100, 65, s === '…' ? '…' : `#${s}\n${s} pill${s === '1' ? '' : 's'}`, 'info', {z: 18})), t(320, 130, 'should be 210 g, scale says 211.3 g', {b: 1, z: 20}), q(60, 155, 250, 65, box(60, 155, 250, 65, 'extra: 1.3 g', 'warn', {z: 23})), q(330, 155, 250, 65, box(330, 155, 250, 65, '÷ 0.1 = bottle 13', 'good', {z: 22}))],
  },
  'egg-drop': {
    hook: 'One more throw of egg 1, one floor less to check with egg 2.',
    draw: ({q}) => [t(110, 30, 'drops of egg 1', {b: 1, z: 17}), t(290, 30, 'gap', {b: 1, z: 17}), t(490, 30, 'worst case total', {b: 1, z: 17}), ...[['1', '14', '1 + 13 = 14'], ['2', '13', '2 + 12 = 14'], ['3', '12', '3 + 11 = 14']].flatMap(([a, g, s], i) => [box(30, 45 + i * 62, 160, 50, a, 'gray', {m: 1, z: 22}), box(210, 45 + i * 62, 160, 50, g, 'info', {m: 1, z: 22}), q(390, 45 + i * 62, 230, 50, box(390, 45 + i * 62, 230, 50, s, 'good', {m: 1, z: 20}))])],
  },
  'lockers': {
    hook: 'Only squares have a divisor without a partner.',
    draw: (p) => p.rows([['12:  1·12  2·6  3·4', '6 toggles: closed', 'gray'], ['16:  1·16  2·8  4·4', '5 toggles: open', 'good']], {heads: ['divisors', 'odd or even?'], z: 21}),
  },
  'poison-binary': {
    hook: '10 strips = 10 bits = 1024 names.',
    draw: ({q}) => [t(20, 40, 'bottle 5 = 101 in binary', {a: 'start', b: 1, z: 21}), ...['strip 2', 'strip 1', 'strip 0'].flatMap((s, i) => [box(60 + i * 180, 60, 150, 50, s, 'info', {z: 20}), q(60 + i * 180, 120, 150, 50, box(60 + i * 180, 120, 150, 50, i === 1 ? '0: no drop' : '1: drop', i === 1 ? 'gray' : 'good', {z: 20}))]), q(60, 183, 510, 46, box(60, 183, 510, 46, 'strips that react spell the number: 2¹⁰ = 1024', 'good', {z: 18}))],
  },
  'puzzle-first': {
    hook: 'Say it, shrink it, spot the rule.',
    draw: ({q}) => [t(320, 50, 'you get a puzzle', {b: 1, z: 22}), q(20, 80, 600, 90, ...['restate it', 'try a small case', 'find the pattern'].flatMap((s, i) => [box(20 + i * 210, 80, 180, 90, `${i + 1}\n${s}`, 'good', {z: 20}), i < 2 ? arrow(203 + i * 210, 125, 226 + i * 210, 125) : '']))],
  },
};
