export default {
  'commit-order': {
    hook: '写，加，存，看。',
    draw: ({steps}) => steps(['编辑 about.html', 'git add', 'git commit', 'git log']),
  },
  'untracked-file': {
    hook: '新同学，还没登记。',
    draw: ({q, chain}) => [chain([['logo.png', 'info', 0, {z: 21}], ['Git 看见了', 'warn', 1, {z: 21}], ['还没开始管', 'warn', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'diff-plus': {
    hook: '加号是新的，减号是没了的。',
    draw: (p) => p.rows([['- 你好', '删掉的行', 'info'], ['+ 你好吗', '新加的行', 'good']], {m: 1}),
  },
  'gitignore-modules': {
    hook: '又大又能再下载，就不要存。',
    draw: (p) => p.rows([['index.html', '要存', 'bad', ''], ['node_modules/', '写进 .gitignore', 'good', 'l']], {m: 0}),
  },
  'delete-dot-git': {
    hook: '日记本扔了，过去就没了。',
    draw: ({q, chain}) => [chain([['删掉 .git', 'info', 0, {z: 21}], ['历史全没了', 'bad', 1, {z: 21}], ['只是普通文件夹', 'warn', 1, {z: 21}]], {y: 87, h: 80})],
  },
};
