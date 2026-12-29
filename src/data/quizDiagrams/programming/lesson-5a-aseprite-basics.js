export default {
  'cel-cell': {
    hook: '一层一帧，一个格子。',
    draw: ({q, chain}) => [chain([['图层', 'info', 0, {z: 21}], ['×', 'gray', 0, {z: 21}], ['帧', 'info', 0, {z: 21}], ['Cel 格子', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'one-background': {
    hook: '地板只有一块。',
    draw: (p) => p.rows([['普通图层', '很多个', 'info'], ['背景层', '最多 1 个', 'good']], {m: 0}),
  },
  'tab-timeline': {
    hook: '找不到？按 Tab。',
    draw: ({q, chain}) => [chain([['没有时间轴', 'info', 0, {z: 21}], ['Tab', 'good', 1, {m: 1, z: 21}], ['时间轴出来了', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'zoom-key-four': {
    hook: '1、2、4、8：一次大一倍。',
    draw: (p) => p.rows([['1', '100%', 'info'], ['2', '200%', 'info'], ['3', '400%', 'info'], ['4', '800%', 'good', 'b']], {heads: ['按键','放大'], m: 1, rm: 1}),
  },
  'frame-has-no-mode': {
    hook: '颜色模式管整个文件，不管一帧。',
    draw: (p) => p.rows([['一帧有', '时间、标签里的位置、Cel', 'info'], ['整个文件有', '颜色模式', 'good']], {m: 0}),
  },
};
