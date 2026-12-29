import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'map-three-workers': {
    hook: 'map returns at once. The waiting starts when you iterate.',
    draw: ({q}) => [box(20, 20, 600, 52, 'executor.map(loiter, range(5))   max_workers=3', 'dark', {m: 1, z: 19}), q(20, 90, 290, 62, box(20, 90, 290, 62, 'returns a generator at once', 'good', {z: 19})), q(330, 90, 290, 62, box(330, 90, 290, 62, '0, 1, 2 start;  3, 4 queue', 'info', {z: 19})), q(20, 168, 600, 62, box(20, 168, 600, 62, 'for r in results: waits for 0, then 1, then 2 …', 'warn', {z: 20}))],
  },
  'as-completed-tqdm': {
    hook: 'as_completed: first done, first out. Tell tqdm the total.',
    draw: (p) => p.rows([['executor.map', 'your order, not live', 'gray', ''], ['as_completed(futures)', 'each one as it lands', 'good', 'b'], ['tqdm(…, total=20)', 'it has no len,\nso give the total', 'good', 'b']]),
  },
  'http-404': {
    hook: 'A missing flag is news, not a disaster.',
    draw: (p) => p.rows([['404', 'caught in download_one:\nnot_found', 'good'], ['500, 503 …', 'raised, counted\nas error outside', 'bad']], {heads: ['HTTP status', 'what happens'], lw: 220}),
  },
  'to-do-map': {
    hook: 'The dict is the coat check: Future in, country code back.',
    draw: ({q}) => [t(320, 32, 'to_do_map', {m: 1, b: 1, z: 20}), ...[['Future 1', 'BR'], ['Future 2', 'CN'], ['Future 3', 'IN']].flatMap(([a, b], i) => [box(100, 48 + i * 62, 200, 50, a, 'gray', {z: 20}), arrow(305, 73 + i * 62, 343, 73 + i * 62), q(350, 48 + i * 62, 190, 50, box(350, 48 + i * 62, 190, 50, b, 'good', {z: 21}))])],
  },
};
