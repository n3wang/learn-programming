export default {
  'shift-add-selection': {
    hook: 'Shift 是「再加一块」。',
    draw: ({q, chain}) => [chain([['已选一块', 'info', 0, {z: 21}], ['Shift + 拖动', 'good', 1, {z: 21}], ['两块都选了', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'canvas-size': {
    hook: '纸变大，人不变。',
    draw: (p) => p.rows([['Sprite Size', '角色也变大', 'bad', ''], ['Canvas Size', '只有纸变大', 'good', 'l']], {m: 0}),
  },
  'rotsprite': {
    hook: '转像素画，用 RotSprite。',
    draw: (p) => p.rows([['普通旋转', '很多锯齿', 'bad', ''], ['RotSprite', '线条好看', 'good', 'l']], {m: 0}),
  },
  'reselect': {
    hook: '多按一个 Shift，选区回来。',
    draw: (p) => p.rows([['Ctrl+D', '取消选区', 'info', ''], ['Ctrl+Shift+D', '找回选区', 'good', 'l']], {m: 0}),
  },
  'trim-empty': {
    hook: '把空白的边剪掉。',
    draw: ({q, chain}) => [chain([['四周有空白', 'info', 0, {z: 21}], ['Trim', 'good', 1, {z: 21}], ['只剩角色', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};
