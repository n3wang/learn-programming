import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'write-drain': {
    hook: 'write fills the bucket. await drain() pours it out.',
    draw: ({q}) => [box(20, 40, 180, 75, 'writer.write(b)', 'info', {m: 1, z: 18}), arrow(205, 77, 243, 77), q(250, 40, 150, 75, box(250, 40, 150, 75, 'buffer', 'warn', {z: 22})), arrow(405, 77, 443, 77, GRAY, {d: 1}), box(450, 40, 170, 75, 'network', 'gray', {z: 22}), q(230, 155, 330, 65, box(230, 155, 330, 65, 'await writer.drain()', 'good', {m: 1, z: 21}))],
  },
  'serve-forever': {
    hook: 'If the boss goes home, the shop closes.',
    draw: (p) => p.rows([['await start_server(…)', 'supervisor returns,\nprocess exits', 'bad'], ['… then\nawait serve_forever()', 'stays open', 'good']], {heads: ['last line of supervisor', 'then']}),
  },
  'async-yield': {
    hook: 'yield inside async def? Then loop over it with async for.',
    draw: (p) => p.rows([['async def … return', 'coroutine: await it', 'gray', ''], ['async def … yield', 'async generator:\nasync for', 'good']]),
  },
  'structured-concurrency': {
    hook: 'Nobody leaves the bus until all children are counted.',
    draw: ({q}) => [t(320, 32, 'async with TaskGroup() as tg:', {m: 1, b: 1, z: 19}), box(120, 48, 400, 120, '', 'info'), ...['task 1', 'task 2', 'task 3'].map((s, i) => box(140 + i * 124, 80, 112, 56, s, 'plain', {z: 19})), arrow(320, 172, 320, 184), q(120, 188, 400, 46, box(120, 188, 400, 46, 'block ends only when all are finished', 'good', {z: 18}))],
  },
};
