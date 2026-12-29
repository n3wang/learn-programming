export default {
  'node-lts': {
    hook: 'LTS：稳定，用得久。',
    draw: (p) => p.rows([['Current', '最新，常常变', 'info', ''], ['LTS', '稳定，选这个', 'good', 'l']], {m: 0}),
  },
  'open-terminal': {
    hook: 'Ctrl 和 Esc 下面的键。',
    draw: ({q, chain}) => [chain([['VS Code', 'info', 0, {z: 21}], ['Ctrl + `', 'good', 1, {m: 1, z: 21}], ['终端', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'restart-vscode': {
    hook: '先开门，后来的人它不认识。',
    draw: ({q, chain}) => [chain([['先开着', 'info', 0, {z: 21}], ['装 Node', 'gray', 0, {z: 21}], ['找不到', 'bad', 1, {z: 21}], ['关掉再开', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'node-runs-file': {
    hook: 'node 加文件名，就跑。',
    draw: ({q, chain}) => [chain([['node hello.js', 'info', 0, {m: 1, z: 21}], ['运行代码', 'good', 1, {z: 21}], ['终端里 看到文字', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};
