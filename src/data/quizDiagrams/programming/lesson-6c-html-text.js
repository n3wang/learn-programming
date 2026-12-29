export default {
  'ordered-list': {
    hook: 'o 是 order：有顺序。',
    draw: (p) => p.rows([['ul 标签', '• • •', 'info', ''], ['ol 标签', '1. 2. 3.', 'good', 'l']], {m: 0}),
  },
  'spaces-collapse': {
    hook: '很多空格，只剩一个。',
    draw: (p) => p.rows([['代码里', '你好 +6 个空格+ 世界', 'info'], ['浏览器里', '你好 世界', 'good']], {m: 0}),
  },
  'br-line': {
    hook: 'br：断一下。',
    draw: (p) => p.rows([['p 标签', '另起一段', 'info', ''], ['br 标签', '只换一行', 'good', 'l']], {m: 0}),
  },
  'ul-needs-li': {
    hook: '列表里只能放 li。',
    draw: (p) => p.rows([['<ul><li>A</li></ul>', '对', 'good'], ['<ul><p>A</p></ul>', '错', 'bad']], {m: 0}),
  },
  'html-comment': {
    hook: '写给自己看的纸条。',
    draw: (p) => p.rows([['<p>你好</p>', '看得见', 'info'], ['注释', '看不见', 'good']], {m: 0}),
  },
};
