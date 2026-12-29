import {t, box, arrow, GREEN} from '../kit.js';

export default {
  'backpressure': {
    hook: '"Give me 3 more", says the slow one.',
    draw: ({q}) => [box(20, 60, 160, 90, 'fast\nproducer', 'info', {z: 22}), box(460, 60, 160, 90, 'slow\nconsumer', 'warn', {z: 22}), arrow(185, 85, 453, 85), q(185, 105, 270, 55, arrow(453, 118, 188, 118, GREEN), t(320, 150, 'request(3)', {m: 1, b: 1, z: 21, c: GREEN})), q(80, 178, 480, 50, box(80, 178, 480, 50, 'only as much as I can take', 'good', {z: 21}))],
  },
  'subscribe-starts': {
    hook: 'No guest, no cooking.',
    draw: ({q, chain}) => [chain([['Flux', 'info', 0, {m: 1, z: 21}], ['map', 'gray', 0, {m: 1, z: 21}], ['filter', 'gray', 0, {m: 1, z: 21}], ['subscribe()', 'good', 1, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'now it starts', 'good', {z: 21}))],
  },
  'fire-and-forget': {
    hook: 'Post a letter and walk away.',
    draw: (p) => p.rows([['request-response', '1 out, 1 back', 'gray'], ['request-stream', '1 out, many back', 'gray'], ['fire-and-forget', '1 out, nothing back', 'good']], {m: 0, z: 21}),
  },
  'rsocket-port': {
    hook: 'The key says it: rsocket, server, port.',
    draw: (p) => p.rows([['server.port', 'HTTP', 'gray'], ['spring.rsocket.server.port', 'the RSocket server listens', 'good']], {z: 19, lw: 330}),
  },
  'reactive-mongo': {
    hook: 'Flux: many. Mono: one or none.',
    draw: (p) => p.rows([['MongoRepository', 'List, Optional', 'gray'], ['ReactiveMongoRepository', 'Flux, Mono', 'good']], {z: 20, rm: 1}),
  },
  'webclient': {
    hook: 'WebClient does not wait at the door.',
    draw: ({q, chain}) => [chain([['WebClient', 'info', 0, {m: 1, z: 21}], ['GET /courses', 'gray', 0, {z: 21}], ['Flux<Course>', 'good', 1, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'a reactive HTTP client: non-blocking', 'good', {z: 21}))],
  },
  'stomp-sendto': {
    hook: 'One speaks, the whole room hears.',
    draw: ({q}) => [box(20, 85, 170, 80, 'return value', 'info', {z: 21}), arrow(195, 125, 233, 125), box(240, 85, 190, 80, '/topic/messages', 'gray', {m: 1, z: 19}), q(435, 25, 185, 200, ...[0, 1, 2].flatMap((i) => [arrow(437, 125, 486, 55 + i * 70), box(492, 28 + i * 70, 125, 54, 'subscriber', 'good', {z: 18})]))],
  },
};
