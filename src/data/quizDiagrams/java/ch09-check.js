import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'stateless-servers': {
    hook: 'No server remembers you, so any server will do.',
    draw: ({q}) => [box(20, 85, 140, 80, 'load\nbalancer', 'info', {z: 20}), ...[0, 1, 2].flatMap((i) => [arrow(165, 125, 243, 53 + i * 70), box(250, 28 + i * 70, 130, 52, `server ${i + 1}`, 'gray', {z: 19})]), ...[53, 123, 193].map((y) => arrow(385, y, 433, 123 + (y - 123) / 4)), q(440, 60, 180, 130, box(440, 60, 180, 130, 'state lives in a\nshared store:\nadd or remove\nservers freely', 'good', {z: 18}))],
  },
  'vertical-horizontal': {
    hook: 'Vertical: a bigger horse. Horizontal: more horses.',
    draw: ({q}) => [t(160, 32, 'vertical', {b: 1, z: 20}), t(480, 32, 'horizontal', {b: 1, z: 20}), q(20, 45, 280, 185, box(90, 50, 140, 130, 'one bigger\nmachine', 'info', {z: 20}), t(160, 215, 'has a ceiling', {b: 1, z: 19})), q(340, 45, 280, 185, ...[0, 1, 2].map((i) => box(350 + i * 90, 85, 80, 70, `m${i + 1}`, 'good', {z: 20})), t(480, 215, 'must split the work', {b: 1, z: 19}))],
  },
  'cache-not-fresh': {
    hook: 'A cache is a photo: fast to look at, but it can be old.',
    draw: ({q}) => [box(20, 30, 180, 75, 'database\nprice = 12', 'info', {z: 21}), box(440, 30, 180, 75, 'cache\nprice = 10', 'warn', {z: 21}), t(320, 75, 'changed after copying', {z: 17}), q(60, 145, 520, 75, box(60, 145, 520, 75, 'stale: you need a time limit or invalidation', 'bad', {z: 21}))],
  },
  'pdf-queue': {
    hook: 'Take a number, we will call you.',
    draw: ({q}) => [box(20, 30, 130, 75, 'request', 'info', {z: 21}), arrow(155, 67, 203, 67), q(210, 30, 410, 75, box(210, 30, 150, 75, 'queue', 'good', {z: 22}), arrow(365, 67, 408, 67), box(415, 30, 205, 75, 'worker: 30 s', 'good', {z: 21})), q(20, 150, 270, 65, box(20, 150, 270, 65, 'answer at once', 'gray', {z: 21})), q(350, 150, 270, 65, box(350, 150, 270, 65, 'notify when ready', 'gray', {z: 21}))],
  },
  'replication-lag': {
    hook: 'The copy needs a moment. You were faster.',
    draw: ({q}) => [box(20, 25, 130, 65, '1  write', 'info', {z: 21}), arrow(155, 57, 213, 57), box(220, 25, 150, 65, 'primary\nnew', 'good', {z: 20}), arrow(295, 95, 295, 148, GRAY, {d: 1}), t(310, 128, 'copying …', {a: 'start', z: 17, c: GRAY}), box(20, 155, 130, 65, '2  read', 'info', {z: 21}), arrow(155, 187, 213, 187), box(220, 155, 150, 65, 'replica', 'gray', {z: 21}), arrow(375, 187, 418, 187), q(425, 150, 195, 75, box(425, 150, 195, 75, 'still the old\nvalue', 'bad', {z: 21}))],
  },
  'denormalize': {
    hook: 'Copy the data, skip the JOIN.',
    draw: (p) => p.rows([['normalized', 'read: JOIN 4 tables\nwrite: 1 place', 'gray'], ['denormalized', 'read: 1 table\nwrite: every copy', 'good']], {m: 0, z: 20}),
  },
  'shard-modulo': {
    hook: 'Change the divisor and nearly every remainder changes.',
    draw: ({q}) => [t(130, 32, 'hash', {b: 1, z: 18}), t(320, 32, '% 4', {m: 1, b: 1, z: 20}), t(520, 32, '% 5', {m: 1, b: 1, z: 20}), ...[[10, 2, 0], [11, 3, 1], [12, 0, 2]].flatMap(([h, a, b], i) => [box(50, 48 + i * 62, 160, 50, h, 'info', {m: 1, z: 22}), box(240, 48 + i * 62, 160, 50, `server ${a}`, 'gray', {z: 20}), q(430, 48 + i * 62, 180, 50, box(430, 48 + i * 62, 180, 50, `server ${b}: moved`, 'bad', {z: 19}))])],
  },
  'directory-partition': {
    hook: 'One phone book for everybody: lose it and nobody finds anything.',
    draw: ({q}) => [box(20, 85, 120, 80, 'key', 'info', {z: 22}), arrow(145, 125, 193, 125), box(200, 85, 170, 80, 'lookup table', 'warn', {z: 21}), ...[0, 1, 2].flatMap((i) => [arrow(375, 125, 463, 48 + i * 60), box(470, 25 + i * 60, 150, 46, `server ${i + 1}`, 'gray', {z: 18})]), q(130, 183, 310, 46, box(130, 183, 310, 46, 'single point of failure + 1 more hop', 'bad', {z: 17}))],
  },
  'latency-throughput': {
    hook: 'Latency: how long one takes. Throughput: how many get through.',
    draw: ({q}) => [t(90, 75, 'latency', {b: 1, z: 21}), t(90, 190, 'throughput', {b: 1, z: 21}), q(180, 25, 440, 85, arrow(200, 60, 595, 60), dot(200, 60, BLUE, 10), t(400, 95, 'time for one item: 80 ms', {b: 1, z: 20})), q(180, 140, 440, 85, ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => dot(215 + i * 52, 165, GREEN, 11)), t(400, 210, 'items per second: 8 / s', {b: 1, z: 20}))],
  },
  'mapreduce-shuffle': {
    hook: 'Shuffle = sort the mail: the same name into the same box.',
    draw: ({q}) => [t(100, 30, 'map', {b: 1, z: 18}), t(320, 30, 'shuffle', {b: 1, z: 18}), t(540, 30, 'reduce', {b: 1, z: 18}), ...['(cat, 1)', '(dog, 1)', '(cat, 1)'].map((s, i) => box(20, 45 + i * 62, 160, 50, s, 'info', {m: 1, z: 19})), arrow(185, 130, 218, 130), q(225, 45, 190, 174, box(225, 60, 190, 60, 'cat: [1, 1]', 'good', {m: 1, z: 20}), box(225, 145, 190, 60, 'dog: [1]', 'good', {m: 1, z: 20})), arrow(420, 130, 453, 130), box(460, 60, 160, 60, 'cat: 2', 'gray', {m: 1, z: 20}), box(460, 145, 160, 60, 'dog: 1', 'gray', {m: 1, z: 20})],
  },
  'duplicate-urls': {
    hook: 'Equal URLs have equal hashes, so they meet in the same small file.',
    draw: ({q}) => [box(20, 85, 140, 80, '4 TB\nof URLs', 'info', {z: 21}), arrow(165, 125, 243, 125), q(180, 45, 180, 50, t(270, 78, 'hash(url) % 4000', {m: 1, b: 1, z: 17})), q(250, 105, 370, 120, ...['file 0', 'file 1', '…', 'file 3999'].map((s, i) => box(255 + i * 92, 108, 86, 50, s, 'good', {z: 17})), t(435, 200, '~1 GB each: dedupe in memory', {b: 1, z: 19}))],
  },
  'design-scope-first': {
    hook: 'First the fence, then the house.',
    draw: ({q}) => [q(20, 60, 190, 130, box(20, 60, 190, 130, '1  scope\nusers? traffic?\nfeatures?', 'good', {z: 20})), arrow(215, 125, 243, 125), box(250, 60, 170, 130, '2  boxes\nand arrows', 'gray', {z: 20}), arrow(425, 125, 453, 125), box(460, 60, 160, 130, '3  details', 'gray', {z: 20})],
  },
};
