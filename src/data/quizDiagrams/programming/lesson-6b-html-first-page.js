export default {
  'bang-tab': {
    hook: '一个感叹号，整个网页。',
    draw: ({q, chain}) => [chain([['!', 'good', 1, {m: 1, z: 21}], ['Tab', 'gray', 0, {m: 1, z: 21}], ['网页模板', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'body-visible': {
    hook: '头看不见，身体看得见。',
    draw: (p) => p.rows([['head 标签', '标题、设置', 'info', ''], ['body 标签', '网页上的文字', 'good', 'l']], {m: 0}),
  },
  'charset-utf8': {
    hook: '没有它，中文变乱码。',
    draw: (p) => p.rows([['没有 charset', 'ä½ å¥½', 'bad', ''], ['charset="UTF-8"', '你好', 'good', 'l']], {m: 0}),
  },
  'closing-tag': {
    hook: '有斜线，就是关门。',
    draw: (p) => p.rows([['<p>', '开始标签', 'info'], ['</p>', '结束标签', 'good']], {m: 0}),
  },
  'live-server': {
    hook: '存一下，它自己变。',
    draw: ({q, chain}) => [chain([['改代码', 'info', 0, {z: 21}], ['保存 Ctrl+S', 'good', 1, {z: 21}], ['浏览器 自动刷新', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};
