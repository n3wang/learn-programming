export default {
  'transparent-bg': {
    hook: '角色后面要看得见风景。',
    draw: (p) => p.rows([['White', '角色带一个白方块', 'bad', ''], ['Transparent', '后面是空的', 'good', 'l']], {m: 0}),
  },
  'indexed-swap': {
    hook: '换一桶颜料，全部跟着变。',
    draw: ({q, chain}) => [chain([['5 号 = 红', 'info', 0, {z: 21}], ['改成蓝', 'gray', 0, {z: 21}], ['全部变蓝', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'alpha-zero': {
    hook: 'A 是 0，就像玻璃。',
    draw: (p) => p.rows([['A = 255', '看得见', 'info'], ['A = 0', '完全透明', 'good']], {m: 0}),
  },
  'save-aseprite': {
    hook: '想再改，就存原稿。',
    draw: (p) => p.rows([['.png', '图层没有了', 'bad', ''], ['.aseprite', '图层、帧都还在', 'good', 'l']], {m: 0}),
  },
};
