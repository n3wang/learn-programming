export default {
  'top-layer-wins': {
    hook: '上面的纸挡住下面的纸。',
    draw: (p) => p.rows([['上面：剑', '看得见', 'good'], ['下面：角色', '被剑挡住', 'good']], {m: 0}),
  },
  'background-locked': {
    hook: '地板搬不动。',
    draw: ({q, chain}) => [chain([['拖不动', 'info', 0, {z: 21}], ['是背景层', 'good', 1, {z: 21}], ['变普通图层', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'linked-cel': {
    hook: '八个格子，一张画。',
    draw: ({q, chain}) => [chain([['8 帧，身体一样', 'info', 0, {z: 21}], ['链接 Cel', 'good', 1, {z: 21}], ['改一次，全变', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'frame-holds-cels': {
    hook: '一帧就是一竖排格子。',
    draw: ({q, chain}) => [chain([['剑 Cel', 'good', 1, {z: 21}], ['身体 Cel', 'good', 1, {z: 21}], ['背景 Cel', 'good', 1, {z: 21}], ['第 3 帧', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};
