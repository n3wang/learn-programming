export default {
  'git-vs-github': {
    hook: 'Git 在电脑里，GitHub 在网上。',
    draw: (p) => p.rows([['Git', '电脑上的程序', 'good'], ['GitHub', '网站，放仓库', 'good']], {m: 0}),
  },
  'clone-download': {
    hook: '克隆：整个搬回家。',
    draw: ({q, chain}) => [chain([['GitHub 仓库', 'info', 0, {z: 21}], ['clone', 'good', 1, {z: 21}], ['我的电脑', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'config-once': {
    hook: '一台电脑，说一次名字。',
    draw: (p) => p.rows([['每次提交', '不用', 'bad'], ['每台电脑', '一次', 'good']], {m: 0}),
  },
  'cd-up': {
    hook: '两个点：上一层。',
    draw: (p) => p.rows([['cd img', '进去 img', 'info', ''], ['cd ..', '回到上一层', 'good', 'l']], {m: 1}),
  },
};
