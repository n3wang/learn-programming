import {t, box} from '../kit.js';

export default {
  'save-then-export': {
    hook: '先存原稿，再出成品。',
    draw: ({q, chain}) => [chain([['画完', 'info', 0, {z: 21}], ['Save .aseprite', 'good', 1, {z: 21}], ['Export .png', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'resize-copy-only': {
    hook: '放大的是照片，不是原稿。',
    draw: (p) => p.rows([['导出的 png', '400%', 'info'], ['原来的 .aseprite', '不变', 'good']], {m: 0}),
  },
  'sheet-frames': {
    hook: '宽度除以宽度。',
    draw: ({q}) => [t(320, 38, '总宽 1080，每帧 180', {b: 1, z: 21, w: 600}), q(40, 60, 560, 75, box(40, 60, 560, 75, '1080 / 180', 'good', {m: 1, z: 23})), q(40, 149, 560, 75, box(40, 149, 560, 75, '6 帧', 'good', {z: 23}))],
  },
  'split-tags': {
    hook: '一个标签，一张表。',
    draw: ({q, chain}) => [chain([['一个文件', 'info', 0, {z: 21}], ['Split Tags', 'good', 1, {z: 21}], ['idle walk\nattack', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'numbered-files': {
    hook: '数字自己往上加。',
    draw: ({q, chain}) => [chain([['hero01.png', 'info', 0, {z: 21}], ['hero02.png', 'good', 1, {z: 21}], ['hero03.png', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};
