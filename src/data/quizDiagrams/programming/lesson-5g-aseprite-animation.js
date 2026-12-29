import {t, box} from '../kit.js';

export default {
  'alt-n-frame': {
    hook: 'Alt+N：复制一张再改。',
    draw: ({q, chain}) => [chain([['第 1 帧', 'info', 0, {z: 21}], ['Alt+N', 'good', 1, {m: 1, z: 21}], ['一样的第 2 帧', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'frames-per-second': {
    hook: '一秒是 1000 毫秒。',
    draw: ({q}) => [t(320, 38, '每帧 50 ms', {b: 1, z: 21, w: 600}), q(40, 60, 560, 75, box(40, 60, 560, 75, '1000 / 50', 'good', {m: 1, z: 23})), q(40, 149, 560, 75, box(40, 149, 560, 75, '20 帧', 'good', {z: 23}))],
  },
  'onion-skin': {
    hook: '像薄薄的纸，看得见上一张。',
    draw: ({q, chain}) => [chain([['画第 2 帧', 'info', 0, {z: 21}], ['F3 洋葱皮', 'good', 1, {z: 21}], ['看见第 1 帧', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'ping-pong': {
    hook: '去了，再回来。',
    draw: (p) => p.rows([['Forward', '1 2 3 4, 1 2 3 4', 'info', ''], ['Ping-pong', '1 2 3 4 3 2 1', 'good', 'l']], {m: 0}),
  },
  'tags-actions': {
    hook: '每段动作贴一张标签。',
    draw: (p) => p.rows([['1–4 帧', '标签 idle', 'good'], ['5–12 帧', '标签 walk', 'good'], ['13–18 帧', '标签 attack', 'good']], {m: 0}),
  },
};
