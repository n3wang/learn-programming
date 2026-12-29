import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'asyncio-run': {
    hook: 'run = start the engine and wait until the trip is over.',
    draw: (p) => p.rows([['asyncio.run(main())', 'drives main to the end,\ncaller waits', 'good'], ['create_task(coro)', 'also start this,\nreturn at once', 'gray']]),
  },
  'requests-in-coroutine': {
    hook: 'async def is a label. Blocking code still blocks.',
    draw: (p) => p.rows([['requests.get(url)', 'whole loop frozen', 'bad'], ['await client.get(url)', 'others run meanwhile', 'good', 'b']], {heads: ['inside a coroutine', 'effect']}),
  },
  'gather-order': {
    hook: 'gather waits for everybody, then lines them up as you called.',
    draw: ({q}) => [t(115, 32, 'you pass', {b: 1, z: 17}), t(320, 32, 'they finish', {b: 1, z: 17}), t(525, 32, 'gather returns', {b: 1, z: 17}), ...['A', 'B', 'C'].map((s, i) => box(20, 48 + i * 62, 190, 50, s, 'info', {z: 22})), ...['C', 'A', 'B'].map((s, i) => box(225, 48 + i * 62, 190, 50, s, 'gray', {z: 22})), q(430, 48, 190, 174, box(430, 48, 190, 174, '[A, B, C]\nall at the end', 'good', {z: 22}))],
  },
  'async-semaphore': {
    hook: 'Only the one at the gate waits. The street stays open.',
    draw: ({q}) => [box(20, 90, 150, 70, 'coroutine 4\nno permit', 'warn', {z: 19}), arrow(175, 125, 213, 125), q(220, 90, 170, 70, box(220, 90, 170, 70, 'only it waits', 'gray', {z: 20})), q(440, 25, 180, 196, ...['coroutine 1', 'coroutine 2', 'coroutine 3'].map((s, i) => box(440, 25 + i * 70, 180, 56, s + '\nruns on', 'good', {z: 17}))), t(300, 210, 'Semaphore(3)', {m: 1, b: 1, z: 17})],
  },
};
