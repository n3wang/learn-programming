export default {
  'lifesim-first-run': {
    hook: '收邀请，搬，进门，装，跑。',
    draw: ({steps}) => steps(['接受邀请', 'git clone', 'cd 进去', 'npm install', 'npm run web']),
  },
  'repo-not-found': {
    hook: '没有请柬，门就不开。',
    draw: ({q, chain}) => [chain([['网址是对的', 'info', 0, {z: 21}], ['没接受邀请', 'bad', 1, {z: 21}], ['或者账号不对', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'node-modules-folder': {
    hook: '买来的东西放在一个大箱子里。',
    draw: ({q, chain}) => [chain([['npm install', 'info', 0, {m: 1, z: 21}], ['下载', 'good', 1, {z: 21}], ['node_modules', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'npm-scripts': {
    hook: '外号写在 package.json 里。',
    draw: ({q, chain}) => [chain([['npm run web', 'info', 0, {m: 1, z: 21}], ['package.json\n的 scripts', 'good', 1, {z: 21}], ['expo start\n--web', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'switch-branch': {
    hook: '另开一条路，再试。',
    draw: (p) => p.rows([['直接改 main', '会弄乱', 'bad', ''], ['git switch -c 我的分支', '放心改', 'good', 'l']], {m: 0}),
  },
};
