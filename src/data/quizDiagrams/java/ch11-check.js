import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'testing-pyramid': {
    hook: 'Many small fast tests carry a few big slow ones.',
    draw: ({q}) => [`<path d="M200 20 L250 85 L150 85 Z" fill="#fee2e2" stroke="${RED}" stroke-width="2"/><path d="M145 92 L255 92 L305 157 L95 157 Z" fill="#fef3c7" stroke="${AMBER}" stroke-width="2"/><path d="M90 164 L310 164 L360 230 L40 230 Z" fill="#dcfce7" stroke="${GREEN}" stroke-width="2"/>`, t(200, 75, 'E2E', {b: 1, z: 16}), t(200, 132, 'integration', {b: 1, z: 18}), t(200, 205, 'unit tests', {b: 1, z: 21}), q(385, 25, 235, 60, box(385, 25, 235, 60, 'slow, brittle', 'bad', {z: 20})), q(385, 168, 235, 60, box(385, 168, 235, 60, 'fast, cheap, precise', 'good', {z: 20}))],
  },
  'regression-test': {
    hook: 'A guard at the door for the bug you threw out.',
    draw: ({q}) => [box(20, 85, 130, 80, 'bug', 'bad', {z: 23}), arrow(155, 125, 193, 125), box(200, 85, 130, 80, 'fixed', 'gray', {z: 23}), arrow(335, 125, 373, 125), q(380, 70, 240, 110, box(380, 70, 240, 110, 'regression test:\nit stays fixed', 'good', {z: 22}))],
  },
  'black-white-box': {
    hook: 'White box: you can see inside. Black box: you cannot.',
    draw: ({q}) => [box(30, 35, 270, 110, 'if (x > 0) …\nelse …', 'plain', {m: 1, z: 23}), box(340, 35, 270, 110, 'in → ? → out', 'dark', {m: 1, z: 23}), q(30, 165, 270, 60, box(30, 165, 270, 60, 'white: knows the code', 'info', {z: 20})), q(340, 165, 270, 60, box(340, 165, 270, 60, 'black: only the spec', 'good', {z: 20}))],
  },
  'integration-test': {
    hook: 'Integration: do the parts talk to each other?',
    draw: ({q}) => [...['cart', 'payment', 'database'].flatMap((s, i) => [box(30 + i * 215, 50, 150, 75, s, 'info', {z: 22}), i < 2 ? arrow(185 + i * 215, 87, 239 + i * 215, 87) : '']), q(100, 160, 440, 60, box(100, 160, 440, 60, 'integration test: all of them together', 'good', {z: 21}))],
  },
  'load-test': {
    hook: 'Put more and more on the bridge until it bends.',
    draw: ({q}) => [line(60, 210, 420, 210, INK, {w: 3}), line(60, 210, 60, 30, INK, {w: 3}), t(240, 234, 'users', {z: 17}), t(75, 28, 'response time', {z: 17, a: 'start'}), q(75, 40, 330, 160, curve('M65 195 C230 190 320 180 385 55', RED)), q(440, 80, 180, 100, box(440, 80, 180, 100, 'where does\nit break?', 'good', {z: 22}))],
  },
  'sort-test-cases': {
    hook: 'Normal, empty, one, null, twins, sorted, backwards.',
    draw: ({q}) => [t(320, 40, 'sort(int[] a)', {m: 1, b: 1, z: 23}), q(20, 60, 600, 165, ...[['{3,1,2}', 'normal'], ['{}', 'empty'], ['{7}', 'one'], ['null', 'null'], ['{5,5,5}', 'twins'], ['{1,2,3}', 'sorted'], ['{3,2,1}', 'reverse']].map(([c, n], i) => box(20 + (i % 4) * 152, 65 + Math.floor(i / 4) * 82, 144, 72, `${c}\n${n}`, i ? 'good' : 'info', {m: 1, z: 19})))],
  },
  'define-expected': {
    hook: 'No target, no hit or miss.',
    draw: ({q}) => [q(20, 65, 230, 120, box(20, 65, 230, 120, '1  what is right?\nnull? order?\nin place?', 'good', {z: 20})), arrow(255, 125, 293, 125), box(300, 65, 150, 120, '2  test\ncases', 'gray', {z: 21}), arrow(455, 125, 483, 125), box(490, 65, 130, 120, '3  run', 'gray', {z: 21})],
  },
  'clamp-boundary': {
    hook: 'Bugs live on the border. Test the border and one step over.',
    draw: ({q}) => [line(40, 130, 600, 130, INK, {w: 3}), ...[[100, '0'], [300, '5'], [500, '10']].map(([x, s]) => [line(x, 118, x, 142, INK, {w: 3}), t(x, 170, s, {m: 1, b: 1, z: 21})]), t(320, 45, 'clamp(x, 0, 10)', {m: 1, b: 1, z: 23}), q(60, 75, 540, 48, dot(500, 108, GREEN, 11), dot(550, 108, RED, 11)), q(60, 185, 540, 42, t(520, 214, 'x = 10 and x = 11', {b: 1, z: 20, c: GREEN}))],
  },
  'objects-equals': {
    hook: 'Objects.equals checks for null before it knocks.',
    draw: (p) => p.rows([['null.equals(actual)', 'NullPointerException', 'bad'], ['Objects.equals(\n  null, actual)', 'true or false,\nno crash', 'good']]),
  },
  'average-overflow': {
    hook: 'Test with giants: the sum bursts before the division.',
    draw: ({q}) => [t(320, 40, '(a + b) / 2', {m: 1, b: 1, z: 24}), q(20, 65, 170, 70, box(20, 65, 170, 70, 'a = 2 billion\nb = 2 billion', 'info', {z: 19})), arrow(195, 100, 233, 100), q(240, 65, 170, 70, box(240, 65, 170, 70, '4 billion\nint is full', 'warn', {z: 20})), arrow(415, 100, 453, 100), q(460, 65, 160, 70, box(460, 65, 160, 70, 'negative!', 'bad', {z: 22})), t(320, 200, 'int stops at 2,147,483,647', {z: 20})],
  },
  'test-a-pen': {
    hook: 'First: whose pen is it?',
    draw: ({q}) => [box(20, 85, 150, 80, '"Test a pen"', 'info', {z: 21}), arrow(175, 125, 213, 125), q(220, 75, 170, 100, box(220, 75, 170, 100, 'who uses it,\nfor what?', 'good', {z: 21})), arrow(395, 125, 433, 125), q(440, 25, 180, 200, ...['function', 'faults', 'safety', 'durability'].map((s, i) => box(440, 25 + i * 51, 180, 44, s, 'gray', {z: 19})))],
  },
  'atm-security': {
    hook: 'Two hands in the same till at the same moment.',
    draw: ({q}) => [box(20, 30, 170, 70, 'withdraw 100', 'info', {z: 20}), box(20, 150, 170, 70, 'withdraw 100', 'info', {z: 20}), arrow(195, 65, 263, 108), arrow(195, 185, 263, 142), box(270, 85, 150, 80, 'balance: 100', 'warn', {z: 20}), arrow(425, 125, 463, 125), q(470, 75, 150, 100, box(470, 75, 150, 100, 'only one\nmay succeed', 'good', {z: 20}))],
  },
  'random-crash': {
    hook: 'Same input, same result. So what was different this time?',
    draw: ({q}) => [box(20, 40, 180, 60, 'run 1: ok', 'good', {z: 21}), box(20, 115, 180, 60, 'run 2: crash', 'bad', {z: 21}), t(110, 212, 'same place, at random', {z: 17}), arrow(205, 107, 273, 107), q(280, 25, 340, 200, ...['random numbers', 'the time', 'uninitialized data', 'thread race', 'memory running out'].map((s, i) => box(280, 25 + i * 41, 340, 35, s, 'info', {z: 18})))],
  },
  'slow-page': {
    hook: 'A doctor asks questions before cutting.',
    draw: ({q}) => [box(20, 85, 160, 80, 'slow for\nsome users', 'warn', {z: 20}), arrow(185, 125, 218, 125), q(225, 70, 190, 110, box(225, 70, 190, 110, 'gather data:\nbrowser? region?\npage?', 'good', {z: 20})), arrow(420, 125, 453, 125), q(460, 70, 160, 110, box(460, 70, 160, 110, 'reproduce,\nisolate', 'info', {z: 21}))],
  },
  'practical-test-plan': {
    hook: 'You cannot test it all, so test what hurts most.',
    draw: ({q}) => [t(150, 40, 'everything', {b: 1, z: 20}), q(20, 55, 260, 165, box(20, 55, 260, 165, 'endless inputs:\nimpossible', 'bad', {z: 22})), q(340, 25, 280, 200, t(480, 45, 'by risk and use', {b: 1, z: 20}), ...['payment', 'login', 'color theme'].map((s, i) => box(350, 60 + i * 55, [260, 190, 120][i], 46, s, i < 2 ? 'good' : 'gray', {z: 19})))],
  },
};
