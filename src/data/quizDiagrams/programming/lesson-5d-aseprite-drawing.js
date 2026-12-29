export default {
  'eraser-background': {
    hook: '地板擦不出洞。',
    draw: (p) => p.rows([['普通图层', '擦成透明', 'info'], ['背景层', '擦成背景色', 'good']], {m: 0}),
  },
  'pixel-perfect': {
    hook: '转角不要多一点。',
    draw: (p) => p.rows([['不打开', '转角有多的像素', 'bad', ''], ['Pixel-perfect', '线条干净', 'good', 'l']], {m: 0}),
  },
  'lock-alpha': {
    hook: '透明的地方锁住了。',
    draw: (p) => p.rows([['Simple Ink', '会涂到外面', 'bad', ''], ['Lock Alpha', '只涂有颜色的地方', 'good', 'l']], {m: 0}),
  },
  'bucket-contiguous': {
    hook: '水只流到相连的地方。',
    draw: (p) => p.rows([['相连，同色', '填上', 'good'], ['不相连', '不填', 'bad'], ['颜色有点不同', '不填', 'bad']], {m: 0}),
  },
  'shift-square': {
    hook: 'Shift 让四边一样长。',
    draw: (p) => p.rows([['U + 拖动', '长方形', 'info', ''], ['U + 拖动 + Shift', '正方形', 'good', 'l']], {m: 0}),
  },
};
