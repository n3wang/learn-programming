export default {
  'table-row': {
    hook: 'r 是 row：一行。',
    draw: (p) => p.rows([['td 标签', '一格', 'info', ''], ['tr 标签', '一行', 'good', 'l']], {m: 0}),
  },
  'password-input': {
    hook: '类型是 password，就变圆点。',
    draw: (p) => p.rows([['type="text"', 'abc', 'info', ''], ['type="password"', '●●●', 'good', 'l']], {m: 0}),
  },
  'radio-same-name': {
    hook: '名字一样，才是一组。',
    draw: (p) => p.rows([['name 不一样', '可以选三个', 'bad', 'l'], ['name 一样', '只能选一个', 'good', 'l']], {m: 0}),
  },
  'table-header': {
    hook: 'h 是 header：表头。',
    draw: (p) => p.rows([['td 标签', '普通', 'info', ''], ['th 标签', '粗，居中', 'good', 'l']], {m: 0}),
  },
};
