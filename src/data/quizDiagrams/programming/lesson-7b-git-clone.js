export default {
  'clone-folder': {
    hook: '仓库叫什么，文件夹就叫什么。',
    draw: ({q, chain}) => [chain([['…/Spoon-Knife.git', 'info', 0, {z: 21}], ['git clone', 'gray', 0, {m: 1, z: 21}], ['Spoon-Knife', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'zip-no-history': {
    hook: 'ZIP 是一张照片，clone 是整本相册。',
    draw: (p) => p.rows([['ZIP', '没有历史，不能 pull', 'bad'], ['git clone', '有历史，能 pull', 'good']], {m: 0}),
  },
  'log-newest': {
    hook: '最新的在最上面。',
    draw: (p) => p.rows([['第 1 行', '最新的提交', 'good'], ['最下面', '最早的提交', 'good']], {m: 0}),
  },
  'clone-depth': {
    hook: '只要最后一页。',
    draw: (p) => p.rows([['git clone', '几 GB 的历史', 'bad', ''], ['git clone --depth 1', '只有最新的', 'good', 'l']], {m: 0}),
  },
  'origin-name': {
    hook: '从哪里来，就叫 origin。',
    draw: ({q, chain}) => [chain([['origin', 'info', 0, {m: 1, z: 21}], ['默认的名字', 'good', 1, {z: 21}], ['克隆的网址', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};
