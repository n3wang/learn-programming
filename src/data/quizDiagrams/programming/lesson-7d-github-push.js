import {t} from '../kit.js';

export default {
  'empty-repo': {
    hook: '新家先空着，再搬东西。',
    draw: (p) => p.rows([['勾了 README', '两边不一样，会冲突', 'bad'], ['什么都不勾', '空的，直接 push', 'good']], {m: 0}),
  },
  'push-origin': {
    hook: 'origin 是远方那个家的名字。',
    draw: ({rows}) => [t(320, 32, 'git push -u origin main', {b: 1, z: 19, w: 600, m: 1}), rows([['origin', '远程仓库的名字', 'good'], ['main', '分支的名字', 'info']], {heads: ['', ''], m: 0})],
  },
  'daily-push': {
    hook: '存，加，记，推。',
    draw: ({steps}) => steps(['保存文件', 'git add .', 'git commit', 'git push']),
  },
  'push-token': {
    hook: '要的不是密码，是通行证。',
    draw: (p) => p.rows([['账号密码', '不行', 'bad'], ['浏览器授权、token', '可以', 'good']], {m: 0}),
  },
  'pages-index': {
    hook: '大门叫 index。',
    draw: ({q, chain}) => [chain([['GitHub Pages', 'info', 0, {z: 21}], ['先找', 'gray', 0, {z: 21}], ['index.html', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
};
