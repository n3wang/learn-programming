import React from 'react';
import { randInt, pickOne } from '../mathRandom';
import { m, nonzero, num } from '../examKit';
import { simplifyRoot } from '../g8a/ch23Generators';
import GeoFig from '../../GeoFig';
import { ftex, fpar, quadTex, vertexTex, rootFormTex, graphFig, shiftTex } from './util';

/** 第二十八章 二次函数 — randomized items for MixedPractice. */

const OPEN = ['向上', '向下'];
const INCDEC = ['增大', '减小'];

/** Pick a nice graph window around the vertex and roots. */
function windowFor(a, h, k, extraX = []) {
  const xs = [h - 3, h + 3, ...extraX];
  const x0 = Math.min(-1, Math.floor(Math.min(...xs)));
  const x1 = Math.max(1, Math.ceil(Math.max(...xs)));
  const f = (x) => a * (x - h) ** 2 + k;
  const ys = [k, f(x0), f(x1), 0];
  let y0 = Math.min(...ys);
  let y1 = Math.max(...ys);
  if (a > 0) y1 = Math.min(y1, k + 9);
  else y0 = Math.max(y0, k - 9);
  let lo = Math.floor(Math.min(y0, -1)) - 0.5;
  let hi = Math.ceil(Math.max(y1, 1)) + 0.5;
  // keep the figure from getting much taller than it is wide (clip the far side of the curve)
  const cap = (x1 - x0) * 1.15;
  if (hi - lo > cap) {
    if (a > 0) hi = Math.max(lo + cap, 1.5);
    else lo = Math.min(hi - cap, -1.5);
  }
  return [x0, x1, lo, hi];
}

/* ---------------- 28.1.1 二次函数 ---------------- */

/** 写出函数解析式并化成 y = ax² + bx + c */
export function genQuadModel() {
  const kind = randInt(0, 3);
  if (kind === 0) {
    const L = randInt(12, 40);
    const W = randInt(8, L - 2);
    return {
      prompt: `一块矩形绿地长 ${L} m、宽 ${W} m。如果长、宽各增加 ${m('x')} m，写出扩充后的绿地面积 ${m('y')}（m²）与 ${m('x')} 的函数解析式，化成 ${m('y = ax^2 + bx + c')} 的形式，写出 ${m('a, b, c')}。`,
      figure: (
        <GeoFig
          width={240}
          points={{ A: [0, 0], B: [5, 0], C: [5, 3], D: [0, 3], E: [6.2, 0], F: [6.2, 4], G: [0, 4] }}
          hide={['A', 'B', 'C', 'D', 'E', 'F', 'G']}
          polygons={[{ pts: ['A', 'E', 'F', 'G'], fill: 'rgba(42,157,143,0.12)', color: '#2a9d8f', dash: true }, { pts: ['A', 'B', 'C', 'D'] }]}
          caption={`原来 ${L} m × ${W} m，长、宽各加 x m`}
        />
      ),
      steps: [`扩充后长 ${m(`(${L} + x)`)} m，宽 ${m(`(${W} + x)`)} m。`, `${m(`y = (x + ${L})(x + ${W}) = ${quadTex(1, L + W, L * W)}`)}。`, `${m(`a = 1,\\ b = ${L + W},\\ c = ${L * W}`)}。`],
      answer: `y = x² + ${L + W}x + ${L * W}`,
      fields: [
        { name: 'a', label: '二次项系数', display: 'a', value: 1 },
        { name: 'b', label: '一次项系数', display: 'b', value: L + W },
        { name: 'c', label: '常数项', display: 'c', value: L * W },
      ],
    };
  }
  if (kind === 1) {
    const P = pickOne([2, 5, 10, 20, 50, 100]);
    const up = Math.random() < 0.5;
    const b = up ? 2 * P : -2 * P;
    return {
      prompt: `某种商品的价格是 ${P} 元，准备进行两次${up ? '提价' : '降价'}。如果每次${up ? '提价' : '降价'}的百分率都是 ${m('x')}，两次后的价格为 ${m('y')} 元。写出 ${m('y')} 关于 ${m('x')} 的函数解析式（化成一般形式），写出 ${m('a, b, c')}。`,
      steps: [
        `一次${up ? '提价' : '降价'}后：${m(`${P}(1 ${up ? '+' : '-'} x)`)}；两次后：${m(`${P}(1 ${up ? '+' : '-'} x)^2`)}。`,
        `${m(`y = ${P}(1 ${up ? '+' : '-'} x)^2 = ${quadTex(P, b, P)}`)}。`,
      ],
      answer: `y = ${P}x² ${up ? '+' : '−'} ${2 * P}x + ${P}`,
      fields: [
        { name: 'a', label: '二次项系数', display: 'a', value: P },
        { name: 'b', label: '一次项系数', display: 'b', value: b },
        { name: 'c', label: '常数项', display: 'c', value: P },
      ],
    };
  }
  if (kind === 2) {
    const home = Math.random() < 0.5;
    const n = randInt(6, 16);
    const games = home ? n * (n - 1) : (n * (n - 1)) / 2;
    return {
      prompt: `${m('n')} 个球队参加比赛，${home ? '每两队之间都要在双方主场各比赛一场' : '每两队之间进行一场比赛'}。写出比赛场次数 ${m('m')} 与 ${m('n')} 的函数解析式 ${m('m = an^2 + bn')}，并求 ${n} 个队时一共比赛多少场。`,
      steps: home
        ? [`每个队与其他 ${m('(n - 1)')} 个队各赛两场，主客场不同，不重复：${m('m = n(n - 1) = n^2 - n')}。`, `${m(`n = ${n}`)}：${m(`m = ${n}\\times ${n - 1} = ${games}`)}。`]
        : [`每个队与其他 ${m('(n - 1)')} 个队各赛一场，甲对乙与乙对甲是同一场，要除以 2：${m('m = \\frac{1}{2}n(n - 1) = \\frac{1}{2}n^2 - \\frac{1}{2}n')}。`, `${m(`n = ${n}`)}：${m(`m = \\frac{1}{2}\\times ${n}\\times ${n - 1} = ${games}`)}。`],
      answer: home ? `m = n² − n；${games} 场` : `m = ½n² − ½n；${games} 场`,
      fields: [
        { name: 'a', label: '二次项系数', display: 'a', value: home ? 1 : 0.5 },
        { name: 'b', label: '一次项系数', display: 'b', value: home ? -1 : -0.5 },
        { name: 'g', label: `${n} 个队的场数`, display: 'm', value: games },
      ],
    };
  }
  const s = randInt(3, 9);
  return {
    prompt: `正方形 ABCD 的边长是 ${s}。E 是 AB 上一点，F 是 AD 延长线上一点，${m('BE = DF = x')}，四边形 AEGF 是矩形。写出矩形 AEGF 的面积 ${m('y')} 关于 ${m('x')} 的函数解析式（一般形式）。`,
    figure: (
      <GeoFig
        width={220}
        points={{ A: [0, s], B: [0, 0], C: [s, 0], D: [s, s], E: [0, 1.4], F: [s + 1.4, s], G: [s + 1.4, 1.4] }}
        segments={['AB', 'BC', 'CD', 'DA', 'DF', 'FG', 'GE']}
        labelPos={{ A: 'nw', E: 'w', F: 'ne', G: 'se', D: 'n' }}
      />
    ),
    steps: [`${m(`AE = ${s} - x`)}，${m(`AF = ${s} + x`)}。`, `${m(`y = (${s} - x)(${s} + x) = ${quadTex(-1, 0, s * s)}`)}（${m(`0 \\le x < ${s}`)}）。`],
    answer: `y = −x² + ${s * s}`,
    fields: [
      { name: 'a', label: '二次项系数', display: 'a', value: -1 },
      { name: 'b', label: '一次项系数', display: 'b', value: 0 },
      { name: 'c', label: '常数项', display: 'c', value: s * s },
    ],
  };
}

/* ---------------- 28.1.2 y = ax² ---------------- */

/** y = ax² 过一点：求 a、开口、另一点的函数值 */
export function genAxSquared() {
  const a = pickOne([1, -1, 2, -2, 3, -3, 0.5, -0.5, 0.25, -0.25]);
  const x0 = nonzero(-4, 4) * (Math.abs(a) < 1 ? 2 : 1);
  const y0 = a * x0 * x0;
  const x1 = nonzero(-4, 4) * (Math.abs(a) < 1 ? 2 : 1);
  return {
    prompt: `抛物线 ${m('y = ax^2')} 经过点 ${m(`(${x0},\\ ${ftex(y0)})`)}。求 ${m('a')}，指出开口方向，并求 ${m(`x = ${x1}`)} 时的函数值。`,
    figure: graphFig({ fns: [{ f: (x) => a * x * x }], marks: { P: [x0, y0] }, range: a > 0 ? [-5, 5, -1.5, Math.max(6, y0 + 1.5)] : [-5, 5, Math.min(-6, y0 - 1.5), 1.5], width: 230 }),
    steps: [
      `代入：${m(`${ftex(y0)} = a\\times ${fpar(x0)}^2 = ${x0 * x0}a`)}，${m(`a = ${ftex(a)}`)}。`,
      `${m(`a ${a > 0 ? '> 0' : '< 0'}`)}，开口${a > 0 ? '向上' : '向下'}，顶点 ${m('(0, 0)')} 是最${a > 0 ? '低' : '高'}点。`,
      `${m(`x = ${x1}`)}：${m(`y = ${ftex(a)}\\times ${fpar(x1)}^2 = ${ftex(a * x1 * x1)}`)}。`,
    ],
    answer: `a = ${ftex(a)}；开口${a > 0 ? '向上' : '向下'}；y = ${ftex(a * x1 * x1)}`,
    fields: [
      { name: 'a', label: 'a', display: 'a', value: a },
      { name: 'o', label: '开口', type: 'choice', options: OPEN, value: a > 0 ? '向上' : '向下' },
      { name: 'y', label: `x = ${x1} 时`, display: 'y', value: a * x1 * x1 },
    ],
  };
}

/* ---------------- 28.1.3 y = a(x − h)² + k ---------------- */

/** 开口、对称轴、顶点、增减性 */
export function genVertexForm() {
  const a = pickOne([1, -1, 2, -2, 3, -3, 0.5, -0.5]);
  const h = randInt(-4, 4);
  const k = randInt(-5, 5);
  const f = (x) => a * (x - h) ** 2 + k;
  return {
    prompt: `说出抛物线 ${m(`y = ${vertexTex(a, h, k)}`)} 的开口方向、对称轴和顶点；当 ${m(`x ${a > 0 ? '<' : '>'} ${h}`)} 时，${m('y')} 随 ${m('x')} 的增大怎样变化？`,
    figure: graphFig({ fns: [{ f }], marks: { V: [h, k] }, dashed: [[[h, -30], [h, 30]]], range: windowFor(a, h, k), width: 240 }),
    steps: [
      `${m(`a = ${ftex(a)} ${a > 0 ? '> 0' : '< 0'}`)}：开口${a > 0 ? '向上' : '向下'}。`,
      `${m('y = a(x - h)^2 + k')} 的对称轴是 ${m('x = h')}，顶点是 ${m('(h, k)')}：这里对称轴 ${m(`x = ${h}`)}，顶点 ${m(`(${h},\\ ${k})`)}。${h < 0 ? `（注意 ${m(`(${shiftTex(h)})`)} 即 ${m(`(x - (${h}))`)}，${m(`h = ${h}`)}）` : ''}`,
      a > 0 ? `开口向上，对称轴左侧下降：${m(`x < ${h}`)} 时 ${m('y')} 随 ${m('x')} 的增大而减小。` : `开口向下，对称轴右侧下降：${m(`x > ${h}`)} 时 ${m('y')} 随 ${m('x')} 的增大而减小。`,
    ],
    answer: `开口${a > 0 ? '向上' : '向下'}，对称轴 x = ${h}，顶点 (${h}, ${k})，减小`,
    fields: [
      { name: 'o', label: '开口', type: 'choice', options: OPEN, value: a > 0 ? '向上' : '向下' },
      { name: 'h', label: '对称轴 x =', display: 'x', value: h },
      { name: 'vx', label: '顶点横坐标', display: 'h', value: h },
      { name: 'vy', label: '顶点纵坐标', display: 'k', value: k },
      { name: 'm', label: 'y 随 x 增大而', type: 'choice', options: INCDEC, value: '减小' },
    ],
  };
}

/** 平移：y = a(x − h)² + k 向左/右、上/下平移 */
export function genParabolaShift() {
  const a = pickOne([1, -1, 2, -2, 0.5, -0.5, 3]);
  const fromOrigin = Math.random() < 0.4;
  const h = fromOrigin ? 0 : randInt(-3, 3);
  const k = fromOrigin ? 0 : randInt(-3, 3);
  const dx = nonzero(-4, 4);
  const dy = nonzero(-4, 4);
  const say = `向${dx > 0 ? '右' : '左'}平移 ${Math.abs(dx)} 个单位长度，再向${dy > 0 ? '上' : '下'}平移 ${Math.abs(dy)} 个单位长度`;
  return {
    prompt: `把抛物线 ${m(`y = ${vertexTex(a, h, k)}`)} ${say}，得到的抛物线的解析式是 ${m('y = a(x - h)^2 + k')}，求新的 ${m('h')}、${m('k')}。`,
    figure: graphFig({
      fns: [
        { f: (x) => a * (x - h) ** 2 + k, label: `原来`, dash: true, color: '#8a9bb0' },
        { f: (x) => a * (x - h - dx) ** 2 + k + dy, label: '平移后' },
      ],
      range: windowFor(a, h + dx / 2, k + dy / 2, [h - 3, h + dx + 3]),
      width: 250,
    }),
    steps: [
      `平移不改变形状，${m('a')} 不变；只看顶点怎样动：${m(`(${h},\\ ${k}) \\to (${h} ${dx > 0 ? '+' : '-'} ${Math.abs(dx)},\\ ${k} ${dy > 0 ? '+' : '-'} ${Math.abs(dy)}) = (${h + dx},\\ ${k + dy})`)}。`,
      `口诀「左加右减（括号里），上加下减（末尾）」：${m(`y = ${vertexTex(a, h + dx, k + dy)}`)}。`,
    ],
    answer: `y = ${vertexTex(a, h + dx, k + dy)}`,
    fields: [
      { name: 'h', label: '新的 h', display: 'h', value: h + dx },
      { name: 'k', label: '新的 k', display: 'k', value: k + dy },
    ],
  };
}

/** 例 4 型：喷水池水柱 */
export function genFountain() {
  const h = pickOne([1, 1, 2]);
  const D = h + pickOne([2, 3, 4]);
  const K = randInt(2, 5);
  const a = -K / (D - h) ** 2;
  const y0 = a * h * h + K;
  return {
    prompt: `要修建一个圆形喷水池，在池中心竖直安装一根水管，在水管顶端安一个喷水头，使喷出的抛物线形水柱在与池中心的水平距离为 ${h} m 处达到最高，高度为 ${K} m，水柱落地处离池中心 ${D} m。水管应多长？`,
    figure: graphFig({ fns: [{ f: (x) => a * (x - h) ** 2 + K, from: 0, to: D }], marks: { V: [h, K], P: [D, 0] }, range: [-0.5, D + 0.8, -0.5, K + 1], width: 240, caption: '横轴：离池中心距离 x（m）；纵轴：高度 y（m）' }),
    steps: [
      `顶点是 ${m(`(${h},\\ ${K})`)}，设 ${m(`y = a(x - ${h})^2 + ${K}\\ (0 \\le x \\le ${D})`)}。`,
      `过点 ${m(`(${D},\\ 0)`)}：${m(`0 = a(${D} - ${h})^2 + ${K}`)}，${m(`a = ${ftex(a)}`)}。`,
      `水管长就是 ${m('x = 0')} 时的高度：${m(`y = ${ftex(a)}\\times ${h * h} + ${K} = ${ftex(y0)}`)}${Number.isInteger(y0 * 100) ? '' : ` \\approx ${num(y0)}`} m。`,
    ],
    answer: `a = ${ftex(a)}，水管长 ${ftex(y0)} m`,
    fields: [
      { name: 'a', label: 'a', display: 'a', value: a },
      { name: 'y', label: '水管长（m）', display: 'y', value: y0 },
    ],
  };
}

/* ---------------- 28.1.4 y = ax² + bx + c ---------------- */

function niceGeneral() {
  for (;;) {
    const a = pickOne([1, -1, 2, -2, 3, -3, 0.5, -0.5]);
    const h = nonzero(-4, 4);
    const k = randInt(-6, 6);
    const b = -2 * a * h;
    const c = a * h * h + k;
    if (Number.isInteger(b) && Number.isInteger(c)) return { a, b, c, h, k };
  }
}

/** 配方求对称轴、顶点、最值 */
export function genGeneralVertex() {
  const { a, b, c, h, k } = niceGeneral();
  return {
    prompt: `求抛物线 ${m(`y = ${quadTex(a, b, c)}`)} 的对称轴和顶点，这个函数有最大值还是最小值？是多少？`,
    figure: graphFig({ fns: [{ f: (x) => a * x * x + b * x + c }], marks: { V: [h, k] }, dashed: [[[h, -40], [h, 40]]], range: windowFor(a, h, k), width: 240 }),
    steps: [
      `对称轴 ${m(`x = -\\dfrac{b}{2a} = -\\dfrac{${b}}{2\\times ${fpar(a)}} = ${h}`)}。`,
      `顶点纵坐标：把 ${m(`x = ${h}`)} 代入，${m(`y = ${[a === 1 ? `${fpar(h)}^2` : a === -1 ? `-${fpar(h)}^2` : `${ftex(a)}\\times ${fpar(h)}^2`, `${b < 0 ? '-' : '+'} ${Math.abs(b)}\\times ${fpar(h)}`, c === 0 ? '' : `${c < 0 ? '-' : '+'} ${Math.abs(c)}`].filter(Boolean).join(' ')} = ${k}`)}（也可用 ${m('\\dfrac{4ac - b^2}{4a}')}）。`,
      `配方：${m(`y = ${vertexTex(a, h, k)}`)}。`,
      `${m(`a ${a > 0 ? '> 0' : '< 0'}`)}，开口${a > 0 ? '向上，顶点最低' : '向下，顶点最高'}：当 ${m(`x = ${h}`)} 时有最${a > 0 ? '小' : '大'}值 ${m(String(k))}。`,
    ],
    answer: `对称轴 x = ${h}，顶点 (${h}, ${k})，最${a > 0 ? '小' : '大'}值 ${k}`,
    fields: [
      { name: 'h', label: '对称轴 x =', display: 'x', value: h },
      { name: 'k', label: '顶点纵坐标', display: 'y', value: k },
      { name: 't', label: '最大还是最小', type: 'choice', options: ['最大值', '最小值'], value: a > 0 ? '最小值' : '最大值' },
    ],
  };
}

/** 增减性：x 在什么范围内 y 随 x 的增大而增大 */
export function genMonotonic() {
  const { a, b, c, h } = niceGeneral();
  const want = Math.random() < 0.5 ? '增大' : '减小';
  const right = (a > 0) === (want === '增大');
  return {
    prompt: `已知函数 ${m(`y = ${quadTex(a, b, c)}`)}，当 ${m('x')} 在什么范围内时，${m('y')} 随 ${m('x')} 的增大而${want}？（用 ${m('x > \\square')} 或 ${m('x < \\square')} 回答）`,
    steps: [
      `对称轴 ${m(`x = -\\dfrac{b}{2a} = ${h}`)}，开口${a > 0 ? '向上' : '向下'}。`,
      a > 0 ? '开口向上：对称轴左侧下降，右侧上升。' : '开口向下：对称轴左侧上升，右侧下降。',
      `所以当 ${m(`x ${right ? '>' : '<'} ${h}`)} 时，${m('y')} 随 ${m('x')} 的增大而${want}。`,
    ],
    answer: m(`x ${right ? '>' : '<'} ${h}`),
    fields: [{ name: 'x', label: '范围', type: 'ineq', value: { op: right ? '>' : '<', bound: h } }],
  };
}

/** 待定系数法：三点确定二次函数 */
export function genThreePoints() {
  for (;;) {
    const a = nonzero(-3, 3);
    const b = randInt(-5, 5);
    const c = randInt(-6, 6);
    const xs = pickOne([
      [-1, 0, 1],
      [-1, 1, 2],
      [0, 1, 2],
      [-2, 0, 1],
      [-1, 0, 2],
    ]);
    const pts = xs.map((x) => [x, a * x * x + b * x + c]);
    if (pts.some(([, y]) => Math.abs(y) > 25)) continue;
    const eqs = pts.map(([x, y]) => `${x === 0 ? 'c' : `${x * x === 1 ? '' : x * x}a ${x < 0 ? '-' : '+'} ${Math.abs(x) === 1 ? '' : Math.abs(x)}b + c`} = ${y}`);
    return {
      prompt: `一个二次函数的图象经过 ${pts.map(([x, y]) => m(`(${x},\\ ${y})`)).join('、')} 三点，求这个二次函数的解析式 ${m('y = ax^2 + bx + c')}。`,
      steps: [`把三点坐标代入，得关于 ${m('a, b, c')} 的三元一次方程组：`, m(`\\begin{cases} ${eqs.join(' \\\\ ')} \\end{cases}`), `解得 ${m(`a = ${a},\\ b = ${b},\\ c = ${c}`)}，所以 ${m(`y = ${quadTex(a, b, c)}`)}。`],
      answer: `y = ${quadTex(a, b, c)}`,
      fields: [
        { name: 'a', label: 'a', display: 'a', value: a },
        { name: 'b', label: 'b', display: 'b', value: b },
        { name: 'c', label: 'c', display: 'c', value: c },
      ],
    };
  }
}

/* ---------------- 28.2 二次函数与一元二次方程 ---------------- */

/** 与 x 轴的公共点 */
export function genXAxisPoints() {
  const kind = pickOne([2, 2, 2, 1, 0]);
  const a = pickOne([1, 1, -1, 2]);
  let b;
  let c;
  let roots = [];
  if (kind === 2) {
    const r1 = randInt(-5, 4);
    const r2 = randInt(r1 + 1, 6);
    roots = [r1, r2];
    b = -a * (r1 + r2);
    c = a * r1 * r2;
  } else if (kind === 1) {
    const r = nonzero(-4, 4);
    roots = [r];
    b = -2 * a * r;
    c = a * r * r;
  } else {
    const h = randInt(-3, 3);
    const k = randInt(1, 4) * (a > 0 ? 1 : -1);
    b = -2 * a * h;
    c = a * h * h + k;
  }
  const D = b * b - 4 * a * c;
  const h = -b / (2 * a);
  const k = c - (b * b) / (4 * a);
  const fields = [{ name: 'n', label: '与 x 轴公共点个数', type: 'choice', options: ['0', '1', '2'], value: String(kind) }];
  if (kind === 2) fields.push({ name: 'x', label: '公共点的横坐标', display: 'x_1,\\ x_2', type: 'set', value: roots.map(String) });
  if (kind === 1) fields.push({ name: 'x', label: '公共点的横坐标', display: 'x', value: roots[0] });
  fields.push({ name: 'c', label: '与 y 轴交点的纵坐标', display: 'y', value: c });
  return {
    prompt: `抛物线 ${m(`y = ${quadTex(a, b, c)}`)} 与 ${m('x')} 轴有几个公共点？${kind ? '写出公共点的横坐标。' : ''}它与 ${m('y')} 轴交点的纵坐标是多少？`,
    figure: graphFig({ fns: [{ f: (x) => a * x * x + b * x + c }], range: windowFor(a, h, k, roots), width: 230 }),
    steps: [
      `令 ${m('y = 0')}：${m(`${quadTex(a, b, c)} = 0`)}，${m(`\\Delta = ${fpar(b)}^2 - 4\\times ${fpar(a)}\\times ${fpar(c)} = ${D}`)}。`,
      kind === 2
        ? `${m('\\Delta > 0')}，有两个公共点：${m(`${rootFormTex(a, roots[0], roots[1])} = 0`)}，${m(`x_1 = ${roots[0]},\\ x_2 = ${roots[1]}`)}。`
        : kind === 1
          ? `${m('\\Delta = 0')}，只有一个公共点（顶点在 x 轴上）：${m(`${rootFormTex(a, roots[0], roots[0])} = 0`)}，${m(`x = ${roots[0]}`)}。`
          : `${m('\\Delta < 0')}，方程无实数根，抛物线与 ${m('x')} 轴没有公共点。`,
      `令 ${m('x = 0')}：${m(`y = ${c}`)}，与 ${m('y')} 轴交于 ${m(`(0,\\ ${c})`)}。`,
    ],
    answer: kind === 2 ? `2 个：x = ${roots[0]}, ${roots[1]}；y 轴 ${c}` : kind === 1 ? `1 个：x = ${roots[0]}；y 轴 ${c}` : `0 个；y 轴 ${c}`,
    fields,
  };
}

/** 由公共点个数求参数 */
export function genDiscParam() {
  const half = nonzero(-4, 4);
  const b = 2 * half;
  const crit = half * half;
  const kind = randInt(0, 2);
  const say = ['有两个公共点', '只有一个公共点', '没有公共点'][kind];
  const opText = ['\\Delta > 0', '\\Delta = 0', '\\Delta < 0'][kind];
  const steps = [
    `与 ${m('x')} 轴的公共点个数由 ${m(`x^2 ${b < 0 ? '-' : '+'} ${Math.abs(b)}x + k = 0`)} 的根的个数决定。`,
    `${say}：${m(opText)}，${m(`${b * b} - 4k ${['>', '=', '<'][kind]} 0`)}，${m(`k ${['<', '=', '>'][kind]} ${crit}`)}。`,
  ];
  return {
    prompt: `抛物线 ${m(`y = x^2 ${b < 0 ? '-' : '+'} ${Math.abs(b)}x + k`)} 与 ${m('x')} 轴${say}，求 ${m('k')} 的${kind === 1 ? '值' : '取值范围'}。`,
    steps,
    answer: m(`k ${['<', '=', '>'][kind]} ${crit}`),
    fields: kind === 1 ? [{ name: 'k', label: 'k', display: 'k', value: crit }] : [{ name: 'k', label: 'k 的取值范围', type: 'ineq', value: { op: kind === 0 ? '<' : '>', bound: crit } }],
  };
}

/** 问题型：小球飞行高度 h = vt − 5t² */
export function genBallFlight() {
  const T = pickOne([4, 4, 6, 8]);
  const v = 5 * T;
  const t1 = randInt(1, T / 2 - 1);
  const t2 = T - t1;
  const H = 5 * t1 * t2;
  const top = 5 * (T / 2) ** 2;
  return {
    prompt: `以一定的速度将小球沿与地面成一定角度的方向击出，小球的飞行高度 ${m('h')}（m）与飞行时间 ${m('t')}（s）之间的关系是 ${m(`h = ${v}t - 5t^2`)}。（1）飞行高度达到 ${H} m 时需要多少时间？（2）飞行高度能否达到 ${top + 1} m？（3）小球从飞出到落地要多少时间？`,
    figure: graphFig({ fns: [{ f: (t) => (v * t - 5 * t * t) / 5, from: 0, to: T }], dashed: [[[0, H / 5], [T, H / 5]]], range: [-0.5, T + 0.7, -0.6, top / 5 + 1.2], width: 250, caption: `纵轴单位 5 m；虚线 h = ${H}` }),
    steps: [
      `（1）${m(`${H} = ${v}t - 5t^2`)}，即 ${m(`t^2 - ${T}t + ${H / 5} = 0`)}，${m(`t_1 = ${t1},\\ t_2 = ${t2}`)}：上升和下降时各经过一次。`,
      `（2）${m(`${top + 1} = ${v}t - 5t^2`)}，${m(`t^2 - ${T}t + ${num((top + 1) / 5)} = 0`)}，${m(`\\Delta = ${T * T} - 4\\times ${num((top + 1) / 5)} < 0`)}，无实数根，达不到（最高只有 ${top} m）。`,
      `（3）落地时 ${m('h = 0')}：${m(`${v}t - 5t^2 = 0`)}，${m(`t = 0`)}（飞出）或 ${m(`t = ${T}`)}（落地），要 ${T} s。`,
    ],
    answer: `${t1} s 或 ${t2} s；不能；${T} s`,
    fields: [
      { name: 't', label: `（1）达到 ${H} m 的时间（两个）`, display: 't_1,\\ t_2', type: 'set', value: [String(t1), String(t2)] },
      { name: 'can', label: `（2）能否达到 ${top + 1} m`, type: 'choice', options: ['能', '不能'], value: '不能' },
      { name: 'T', label: '（3）落地时间（s）', display: 't', value: T },
    ],
  };
}

/** 看图象：y < 0（或 y > 0）时 x 的取值范围；对称轴 */
export function genGraphInequality() {
  const a = pickOne([1, 1, -1]);
  const r1 = randInt(-4, 2);
  const r2 = randInt(r1 + 1, 5);
  const b = -a * (r1 + r2);
  const c = a * r1 * r2;
  const h = (r1 + r2) / 2;
  const k = a * (h - r1) * (h - r2);
  const sign = a > 0 ? '<' : '>';
  return {
    prompt: `画出函数 ${m(`y = ${quadTex(a, b, c)}`)} 的图象，利用图象回答：（1）对称轴是什么？（2）${m('x')} 取什么值时，函数值${a > 0 ? '小于' : '大于'} 0？`,
    figure: graphFig({ fns: [{ f: (x) => a * x * x + b * x + c }], marks: { A: [r1, 0], B: [r2, 0] }, range: windowFor(a, h, k, [r1, r2]), width: 240, labelPos: { A: a > 0 ? 'nw' : 'sw', B: a > 0 ? 'ne' : 'se' } }),
    steps: [
      `令 ${m('y = 0')}：${m(`${rootFormTex(a, r1, r2)} = 0`)}，与 ${m('x')} 轴交于 ${m(`A(${r1}, 0)`)}、${m(`B(${r2}, 0)`)}。`,
      `对称轴经过 AB 的中点：${m(`x = \\dfrac{${r1} + ${fpar(r2)}}{2} = ${ftex(h)}`)}。`,
      `开口${a > 0 ? '向上' : '向下'}，两交点之间的部分在 ${m('x')} 轴${a > 0 ? '下' : '上'}方：${m(`${r1} < x < ${r2}`)} 时 ${m(`y ${sign} 0`)}。`,
    ],
    answer: `x = ${ftex(h)}；${r1} < x < ${r2}`,
    fields: [
      { name: 'h', label: '（1）对称轴 x =', display: 'x', value: h },
      { name: 'r', label: `（2）y ${sign} 0 时 x 的范围`, type: 'range', value: { lo: r1, loIncl: false, hi: r2, hiIncl: false } },
    ],
  };
}

/** 例：用图象估计一元二次方程的根（保留一位小数） */
export function genApproxRoot() {
  for (;;) {
    const b = randInt(-4, 4);
    const c = randInt(-6, -1);
    const D = b * b - 4 * c;
    const sq = Math.sqrt(D);
    if (Number.isInteger(sq)) continue;
    const r = (-b + sq) / 2;
    const n = Math.floor(r);
    const f = (x) => x * x + b * x + c;
    const mid = n + 0.5;
    return {
      prompt: `利用函数 ${m(`y = ${quadTex(1, b, c)}`)} 的图象估计方程 ${m(`${quadTex(1, b, c)} = 0`)} 的正根：（1）这个根在哪两个相邻整数之间？（2）用取平均数的方法，求它的近似值（保留小数点后一位）。`,
      figure: graphFig({ fns: [{ f }], range: [Math.floor(-b / 2) - 4, Math.floor(-b / 2) + 4, Math.floor(c - (b * b) / 4) - 1, 6], width: 240 }),
      steps: [
        `${m(`x = ${n}`)} 时 ${m(`y = ${f(n)} < 0`)}，${m(`x = ${n + 1}`)} 时 ${m(`y = ${f(n + 1)} > 0`)}：曲线连续，在 ${m(`${n} < x < ${n + 1}`)} 之间经过 ${m('x')} 轴。`,
        `取中点 ${m(`x = ${mid}`)}：${m(`y = ${num(f(mid), 4)}`)} ${f(mid) < 0 ? `< 0，根在 ${m(`${mid}`)} 与 ${m(`${n + 1}`)} 之间` : `> 0，根在 ${m(`${n}`)} 与 ${m(`${mid}`)} 之间`}。继续取中点，直到两端都四舍五入成同一个一位小数。`,
        `用求根公式核对：${m(`x = \\dfrac{${-b} + \\sqrt{${D}}}{2} \\approx ${num(r, 3)}`)}，所以 ${m(`x \\approx ${r.toFixed(1)}`)}。`,
      ],
      answer: `${n} 与 ${n + 1} 之间；x ≈ ${r.toFixed(1)}`,
      fields: [
        { name: 'n', label: '（1）较小的整数', display: 'n', value: n },
        { name: 'x', label: '（2）近似值', display: 'x \\approx', value: Number(r.toFixed(1)) },
      ],
    };
  }
}

/* ---------------- 28.3 二次函数与实际问题 ---------------- */

/** 竖直上抛：最大高度 */
export function genMaxHeight() {
  const v = pickOne([20, 30, 40, 50]);
  const T = v / 5;
  const t = T / 2;
  const top = 5 * t * t;
  return {
    prompt: `从地面竖直向上抛出一小球，小球的高度 ${m('h')}（m）与运动时间 ${m('t')}（s）之间的关系式是 ${m(`h = ${v}t - 5t^2\\ (0 \\le t \\le ${T})`)}。小球运动的时间是多少时，小球最高？最大高度是多少？`,
    figure: graphFig({ fns: [{ f: (s) => (v * s - 5 * s * s) / 10, from: 0, to: T }], marks: { V: [t, top / 10] }, range: [-0.5, T + 0.6, -0.6, top / 10 + 1.2], width: 250, caption: '纵轴单位 10 m' }),
    steps: [
      `${m('a = -5 < 0')}，抛物线开口向下，顶点最高。`,
      `${m(`t = -\\dfrac{b}{2a} = -\\dfrac{${v}}{2\\times(-5)} = ${num(t)}`)}（s）。`,
      `${m(`h = \\dfrac{4ac - b^2}{4a} = \\dfrac{-${v}^2}{4\\times(-5)} = ${num(top)}`)}（m）。`,
    ],
    answer: `${num(t)} s 时最高，${num(top)} m`,
    fields: [
      { name: 't', label: '时间（s）', display: 't', value: t },
      { name: 'h', label: '最大高度（m）', display: 'h', value: top },
    ],
  };
}

/** 篱笆围矩形（可靠墙），面积最大 */
export function genFenceArea() {
  const wall = Math.random() < 0.6;
  if (!wall) {
    const L = pickOne([20, 24, 36, 40, 60, 80, 100]);
    const s = L / 4;
    return {
      prompt: `用总长为 ${L} m 的篱笆围成矩形场地。矩形的一边长 ${m('l')} 是多少米时，场地的面积 ${m('S')} 最大？最大面积是多少？`,
      steps: [`另一边长 ${m(`\\left(\\dfrac{${L}}{2} - l\\right) = (${L / 2} - l)`)} m，${m(`S = l(${L / 2} - l) = -l^2 + ${L / 2}l\\ (0 < l < ${L / 2})`)}。`, `${m(`l = -\\dfrac{b}{2a} = ${num(s)}`)} 时 ${m(`S`)} 最大：${m(`S = ${num(s)}\\times ${num(s)} = ${num(s * s)}`)}（m²）——此时是正方形。`],
      answer: `l = ${num(s)} m，S = ${num(s * s)} m²`,
      fields: [
        { name: 'l', label: 'l（m）', display: 'l', value: s },
        { name: 'S', label: '最大面积（m²）', display: 'S', value: s * s },
      ],
    };
  }
  const L = pickOne([20, 24, 30, 32, 36, 40, 48]);
  const free = L / 2;
  const W = Math.random() < 0.65 ? free + randInt(1, 6) : free - randInt(2, Math.min(6, free / 2 - 1));
  const capped = free > W;
  const len = capped ? W : free;
  const wid = (L - len) / 2;
  const area = len * wid;
  return {
    prompt: `用一段长为 ${L} m 的篱笆围成一个一边靠墙的矩形菜园，墙长为 ${W} m。这个矩形的长（平行于墙的边）、宽各为多少时，菜园的面积最大？最大面积是多少？`,
    figure: (
      <GeoFig
        width={230}
        points={{ A: [0, 0], B: [6, 0], C: [6, 3], D: [0, 3], W1: [-1, 3], W2: [7, 3] }}
        hide={['A', 'B', 'C', 'D', 'W1', 'W2']}
        segments={[{ s: ['W1', 'W2'], width: 4, color: '#8a9bb0' }, 'AB', 'BC', 'DA']}
        caption={`墙长 ${W} m（上方粗线），篱笆围三边`}
      />
    ),
    steps: [
      `设宽（垂直于墙）为 ${m('x')} m，长为 ${m(`(${L} - 2x)`)} m，${m(`S = x(${L} - 2x) = -2x^2 + ${L}x`)}。`,
      `长不能超过墙：${m(`0 < ${L} - 2x \\le ${W}`)}，即 ${m(`${num((L - W) / 2)} \\le x < ${L / 2}`)}。`,
      capped
        ? `顶点在 ${m(`x = ${num(L / 4)}`)}，此时长 ${m(`${free} > ${W}`)}，超出墙长，取不到。在 ${m(`x \\ge ${num(wid)}`)} 的范围内 ${m('S')} 随 ${m('x')} 增大而减小，所以 ${m(`x = ${num(wid)}`)}（长 = 墙长 ${W} m）时面积最大：${m(`S = ${W}\\times ${num(wid)} = ${num(area)}`)}（m²）。`
        : `顶点 ${m(`x = -\\dfrac{${L}}{2\\times(-2)} = ${num(L / 4)}`)} 在范围内，长 ${m(`${L} - 2\\times ${num(L / 4)} = ${free} \\le ${W}`)}，最大面积 ${m(`S = ${free}\\times ${num(wid)} = ${num(area)}`)}（m²）。`,
    ],
    answer: `长 ${num(len)} m，宽 ${num(wid)} m，${num(area)} m²`,
    fields: [
      { name: 'len', label: '长（m）', display: '长', value: len },
      { name: 'wid', label: '宽（m）', display: '宽', value: wid },
      { name: 'S', label: '最大面积（m²）', display: 'S', value: area },
    ],
  };
}

/** 探究 2 型：涨价，利润最大 */
export function genProfit() {
  for (;;) {
    const cost = pickOne([20, 30, 40, 50, 60]);
    const p0 = cost + pickOne([10, 15, 20, 25]);
    const d = pickOne([5, 10, 20]);
    const n0 = pickOne([200, 300, 400, 500, 600]);
    // y = (p0 − cost + x)(n0 − d x); vertex x* = (n0/d − (p0 − cost)) / 2
    const xs = (n0 / d - (p0 - cost)) / 2;
    if (!Number.isInteger(xs) || xs <= 0 || n0 - d * xs <= 0 || xs > 40) continue;
    const price = p0 + xs;
    const best = (p0 - cost + xs) * (n0 - d * xs);
    const A = -d;
    const B = n0 - d * (p0 - cost);
    const C = (p0 - cost) * n0;
    return {
      prompt: `某商品现在的售价为每件 ${p0} 元，每星期可卖出 ${n0} 件。市场调查反映：每涨价 1 元，每星期要少卖出 ${d} 件。已知商品的进价为每件 ${cost} 元，在涨价的情况下，如何定价才能使利润最大？最大利润是多少？`,
      steps: [
        `设每件涨价 ${m('x')} 元，每件利润 ${m(`(${p0 - cost} + x)`)} 元，每星期卖出 ${m(`(${n0} - ${d}x)`)} 件。`,
        `${m(`y = (${p0 - cost} + x)(${n0} - ${d}x) = ${quadTex(A, B, C)}`)}，${m(`0 \\le x \\le ${n0 / d}`)}。`,
        `${m(`x = -\\dfrac{${B}}{2\\times(${A})} = ${xs}`)} 时 ${m('y')} 最大：${m(`y = ${p0 - cost + xs}\\times ${n0 - d * xs} = ${best}`)}（元）。`,
        `定价 ${m(`${p0} + ${xs} = ${price}`)} 元。`,
      ],
      answer: `定价 ${price} 元，最大利润 ${best} 元`,
      fields: [
        { name: 'p', label: '定价（元）', display: '定价', value: price },
        { name: 'y', label: '最大利润（元）', display: 'y', value: best },
      ],
    };
  }
}

/** 探究 3 型：抛物线形拱桥 */
export function genArchBridge() {
  for (;;) {
    const s = randInt(2, 5);
    const H = randInt(1, 4);
    const d = randInt(1, 3);
    const x2 = ((H + d) * s * s) / H;
    if (!Number.isInteger(x2)) continue;
    const [k, r] = simplifyRoot(x2);
    const half = r === 1 ? String(k) : `${k === 1 ? '' : k}√${r}`;
    const halfTex = r === 1 ? String(k) : `${k === 1 ? '' : k}\\sqrt{${r}}`;
    const wTex = r === 1 ? String(2 * k) : `${2 * k}\\sqrt{${r}}`;
    const wPlain = r === 1 ? String(2 * k) : `${2 * k}√${r}`;
    const a = -H / (s * s);
    return {
      prompt: `一座抛物线形拱桥，当拱顶离水面 ${H} m 时，水面宽 ${2 * s} m。水面下降 ${d} m 时，水面宽度是多少？（以拱顶为原点、对称轴为 y 轴建立坐标系）`,
      figure: graphFig({
        fns: [{ f: (x) => a * x * x }],
        marks: { A: [-s, -H], B: [s, -H] },
        dashed: [
          [
            [-s - 2, -H],
            [s + 2, -H],
          ],
          [
            [-s - 2, -H - d],
            [s + 2, -H - d],
          ],
        ],
        range: [-s - 2, s + 2, -H - d - 1, 1],
        width: 250,
      }),
      steps: [
        `设 ${m('y = ax^2')}，过点 ${m(`(${s},\\ -${H})`)}：${m(`-${H} = ${s * s}a`)}，${m(`a = ${ftex(a)}`)}。`,
        `水面下降 ${d} m，水面纵坐标 ${m(`-${H + d}`)}：${m(`${quadTex(a, 0, 0)} = -${H + d}`)}，${m(`x^2 = ${x2}`)}，${m(`x = \\pm ${halfTex}`)}。`,
        `水面宽 ${m(`2\\times ${halfTex} = ${wTex}`)} m${r === 1 ? '' : `（约 ${num(2 * k * Math.sqrt(r))} m）`}。`,
      ],
      answer: `${wPlain} m`,
      fields: [{ name: 'w', label: '新的水面宽（m）', display: 'w', type: 'expr', value: wPlain, form: 'radical', placeholder: '如 2√6' }],
      _half: half,
    };
  }
}
