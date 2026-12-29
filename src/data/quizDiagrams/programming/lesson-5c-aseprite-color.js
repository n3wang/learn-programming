export default {
  'swap-colors': {
    hook: 'X：左右换手。',
    draw: (p) => p.rows([['按 X 之前', '左键是蓝', 'info'], ['按 X 之后', '左键是黄', 'good']], {m: 0}),
  },
  'pick-color': {
    hook: '按住 Alt，吸一下。',
    draw: ({q, chain}) => [chain([['画上的肤色', 'info', 0, {z: 21}], ['Alt + 左键', 'good', 1, {z: 21}], ['变成前景色', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'delete-transparent': {
    hook: '玻璃上擦掉，还是玻璃。',
    draw: (p) => p.rows([['背景层', '变成背景色', 'info'], ['透明图层', '变成透明', 'good']], {m: 0}),
  },
  'rgb-any-color': {
    hook: '调色板只是常用的几支笔。',
    draw: (p) => p.rows([['Indexed', '只能用调色板里的', 'bad'], ['RGB', '什么颜色都可以', 'good']], {m: 0}),
  },
};
