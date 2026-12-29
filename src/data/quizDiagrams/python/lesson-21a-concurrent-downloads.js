import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'twenty-gets': {
    hook: 'Waiting can overlap. Threads or asyncio, both are fine.',
    draw: ({q}) => [t(20, 32, 'time for 20 downloads', {a: 'start', b: 1, z: 17}), ...[['one by one', 460, 'bad'], ['threads', 60, 'good'], ['asyncio', 55, 'good']].flatMap(([s, w, c], i) => [t(20, 82 + i * 65, s, {a: 'start', z: 18, b: 1}), i ? q(140, 50 + i * 65, 460, 50, box(140, 50 + i * 65, w, 50, '', c), t(220, 82 + i * 65, 'about the same', {a: 'start', c: GREEN, b: 1, z: 17})) : box(140, 50, w, 50, '', c)])],
  },
  'map-order': {
    hook: 'executor.map hands results out in your order.',
    draw: ({q}) => [t(115, 32, 'you pass', {b: 1, z: 17}), t(320, 32, 'they finish', {b: 1, z: 17}), t(525, 32, 'map yields', {b: 1, z: 17}), ...['BR', 'CN', 'IN'].map((s, i) => box(20, 48 + i * 62, 190, 50, s, 'info', {z: 20})), ...['IN', 'BR', 'CN'].map((s, i) => box(225, 48 + i * 62, 190, 50, s, 'gray', {z: 20})), ...['BR', 'CN', 'IN'].map((s, i) => q(430, 48 + i * 62, 190, 50, box(430, 48 + i * 62, 190, 50, s, 'good', {z: 20})))],
  },
  'process-for-http': {
    hook: 'Processes are for thinking, threads for waiting.',
    draw: (p) => p.rows([['is_prime(n)', 'ProcessPoolExecutor', 'gray', ''], ['requests.get(url)', 'ThreadPoolExecutor:\nprocesses only add weight', 'good']], {heads: ['work', 'use']}),
  },
  'map-waits': {
    hook: 'map stands in line behind the slow one.',
    draw: ({q}) => [...[['slot 1', 'done, printed', 'good'], ['slot 2', 'huge prime, still running', 'warn'], ['slot 3', 'done, but waits for slot 2', 'gray'], ['slot 4', 'done, but waits for slot 2', 'gray']].flatMap(([a, b, c], i) => [box(20, 15 + i * 56, 140, 46, a, 'info', {z: 19}), arrow(165, 38 + i * 56, 213, 38 + i * 56), i ? q(220, 15 + i * 56, 400, 46, box(220, 15 + i * 56, 400, 46, b, c, {z: 19})) : box(220, 15, 400, 46, b, c, {z: 19})])],
  },
};
