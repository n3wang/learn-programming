export default {
  'href-attribute': {
    hook: 'href 说：去哪里。',
    draw: ({q, term}) => [term(20, 98, 600, 54, ['<a {?|href}="https://…">去这里</a>'], {z: 20})],
  },
  'img-src-path': {
    hook: '先进文件夹，再拿图片。',
    draw: ({q, chain}) => [chain([['index.html', 'info', 0, {z: 21}], ['img 文件夹', 'gray', 0, {z: 21}], ['hero.png', 'gray', 0, {z: 21}], ['img/hero.png', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'alt-text': {
    hook: '看不见图，就读字。',
    draw: ({q, chain}) => [chain([['图片坏了', 'info', 0, {z: 21}], ['显示 alt 的字', 'good', 1, {z: 21}], ['「一位剑士」', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'need-https': {
    hook: '没有 https，它在自己家里找。',
    draw: (p) => p.rows([['www.aseprite.org', '当成自己的文件', 'bad', ''], ['https://www.aseprite.org', '去外面的网站', 'good', 'l']], {m: 0}),
  },
  'pixelated': {
    hook: '像素要方，不要糊。',
    draw: (p) => p.rows([['普通放大', '糊', 'bad', ''], ['image-rendering: pixelated', '清楚', 'good', 'l']], {m: 0}),
  },
};
