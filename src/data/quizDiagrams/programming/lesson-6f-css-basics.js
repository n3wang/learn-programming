import {box} from '../kit.js';

export default {
  'class-dot': {
    hook: 'class 前面有一个点。',
    draw: (p) => p.rows([['标签 p', 'p { }', 'info'], ['class="card"', '.card { }', 'good']], {m: 0}),
  },
  'padding-inside': {
    hook: '里面用 padding，外面用 margin。',
    draw: (p) => p.rows([['文字到边框', 'padding', 'good'], ['边框到别的盒子', 'margin', 'info']], {m: 0}),
  },
  'one-stylesheet': {
    hook: '一件衣服，三个人穿。',
    draw: ({q, chain}) => [chain([['3 个网页', 'info', 0, {z: 21}], ['<link>', 'good', 1, {m: 1, z: 21}], ['一个 style.css', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'missing-semicolon': {
    hook: '少一个分号，两句粘在一起。',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['color: red{r|   }{d|/* 没有 ; */}', 'font-size: 20px;'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, '两条可能都没用', 'bad', {z: 21}))],
  },
  'margin-auto': {
    hook: '左右一样多，就在中间。',
    draw: ({q, chain}) => [chain([['左 auto', 'good', 1, {z: 21}], ['盒子', 'gray', 0, {z: 21}], ['右 auto', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'margin: 0 auto;', 'good', {m: 1, z: 21}))],
  },
};
