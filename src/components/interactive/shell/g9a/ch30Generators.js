import React from 'react';
import { randInt, pickOne } from '../mathRandom';
import { m, nonzero, shuffle } from '../examKit';
import { simplifyRoot } from '../g8a/ch23Generators';
import GeoFig from '../../GeoFig';

/** 第三十章 旋转 — randomized items for MixedPractice. */

const YN = ['是', '不是'];
const rad = (d) => (d * Math.PI) / 180;
const pol = (r, deg) => [r * Math.cos(rad(deg)), r * Math.sin(rad(deg))];
const par = (n) => (n < 0 ? `(${n})` : `${n}`);

/* ---------------- 30.1 图形的旋转 ---------------- */

/** 旋转的性质：对应边、对应角、旋转角 */
export function genRotationProps() {
  const theta = pickOne([25, 30, 35, 40, 45, 50]);
  const alpha = pickOne([60, 70, 75, 80, 90, 100, 110, 120].filter((a) => a > theta + 10 && a + theta < 180));
  const c = randInt(3, 9);
  const b = randInt(3, 9);
  const B = pol(c, 0);
  const C = pol(b * 0.8, theta);
  const Bp = pol(c, alpha);
  const Cp = pol(b * 0.8, theta + alpha);
  return {
    prompt: `如图，${m('\\triangle ABC')} 绕点 ${m('A')} 逆时针旋转 ${alpha}° 得到 ${m("\\triangle AB'C'")}。已知 ${m(`AB = ${c}`)}，${m(`\\angle BAC = ${theta}^\\circ`)}。求 ${m("AB'")}、${m("\\angle B'AC'")}、${m("\\angle CAB'")} 和 ${m("\\angle BAC'")}。`,
    figure: (
      <GeoFig
        width={240}
        points={{ A: [0, 0], B, C, Bp, Cp }}
        segments={['AB', 'BC', 'CA', { s: 'A Bp', color: '#e0245e' }, { s: 'Bp Cp', color: '#e0245e' }, { s: 'Cp A', color: '#e0245e' }]}
        arcs={[{ at: 'A', from: 'B', to: 'Bp', r: 26, label: `${alpha}°` }]}
      />
    ),
    steps: [
      `旋转前、后的图形全等：${m(`AB' = AB = ${c}`)}，${m(`\\angle B'AC' = \\angle BAC = ${theta}^\\circ`)}。`,
      `对应点与旋转中心所连线段的夹角等于旋转角：${m(`\\angle BAB' = ${alpha}^\\circ`)}。`,
      `${m(`\\angle CAB' = \\angle BAB' - \\angle BAC = ${alpha}^\\circ - ${theta}^\\circ = ${alpha - theta}^\\circ`)}。`,
      `${m(`\\angle BAC' = \\angle BAB' + \\angle B'AC' = ${alpha}^\\circ + ${theta}^\\circ = ${alpha + theta}^\\circ`)}。`,
    ],
    answer: `AB′ = ${c}，∠B′AC′ = ${theta}°，∠CAB′ = ${alpha - theta}°，∠BAC′ = ${alpha + theta}°`,
    fields: [
      { name: 'ab', label: "AB′", display: "AB'", value: c },
      { name: 'a1', label: "∠B′AC′（°）", display: "\\angle B'AC'", value: theta },
      { name: 'a2', label: "∠CAB′（°）", display: "\\angle CAB'", value: alpha - theta },
      { name: 'a3', label: "∠BAC′（°）", display: "\\angle BAC'", value: alpha + theta },
    ],
  };
}

/** 例型：正方形中 △ADE 绕 A 旋转 90° */
export function genRotateSquare() {
  const s = randInt(3, 8);
  const e = randInt(1, s - 1);
  const ae2 = s * s + e * e;
  const [k, r] = simplifyRoot(2 * ae2);
  const ee = r === 1 ? String(k) : `${k === 1 ? '' : k}√${r}`;
  const eeTex = r === 1 ? String(k) : `${k === 1 ? '' : k}\\sqrt{${r}}`;
  return {
    prompt: `如图，正方形 ${m('ABCD')} 的边长为 ${s}，${m('E')} 是 ${m('CD')} 上一点，${m(`DE = ${e}`)}。以点 ${m('A')} 为中心，把 ${m('\\triangle ADE')} 顺时针旋转 90° 得到 ${m("\\triangle ABE'")}（${m("E'")} 在 ${m('CB')} 的延长线上）。求 ${m("BE'")}、${m("\\angle EAE'")}、${m("EE'")}，以及四边形 ${m("AECE'")} 的面积。`,
    figure: (
      <GeoFig
        width={220}
        points={{ A: [0, s], B: [s, s], C: [s, 0], D: [0, 0], E: [e, 0], Ep: [s, s + e] }}
        segments={['AB', 'BC', 'CD', 'DA', 'AE', { s: 'A Ep', color: '#e0245e' }, { s: 'B Ep', color: '#e0245e', dash: true }, { s: 'E Ep', dash: true, color: '#8a9bb0' }]}
        labelPos={{ A: 'nw', B: 'e', C: 'se', D: 'sw', E: 's', Ep: 'ne' }}
      />
    ),
    steps: [
      `旋转后 ${m('D \\to B')}（${m('AD = AB')}，${m('\\angle DAB = 90^\\circ')}），${m("E \\to E'")}，${m("\\triangle ABE' \\cong \\triangle ADE")}。`,
      `${m(`BE' = DE = ${e}`)}；旋转角 ${m("\\angle EAE' = 90^\\circ")}。`,
      `${m(`AE = AE' = \\sqrt{${s}^2 + ${e}^2} = \\sqrt{${ae2}}`)}，${m("\\triangle AEE'")} 是等腰直角三角形，${m(`EE' = \\sqrt{2}\\,AE = \\sqrt{${2 * ae2}} = ${eeTex}`)}。`,
      `四边形 ${m("AECE'")} 的面积 = ${m('S_{ABCE}')} + ${m("S_{\\triangle ABE'}")} = ${m('S_{ABCE}')} + ${m('S_{\\triangle ADE}')} = 正方形面积 ${m(`${s * s}`)}。`,
    ],
    answer: `BE′ = ${e}，90°，EE′ = ${ee}，面积 ${s * s}`,
    fields: [
      { name: 'be', label: "BE′", display: "BE'", value: e },
      { name: 'ang', label: "∠EAE′（°）", display: "\\angle EAE'", value: 90 },
      { name: 'ee', label: "EE′", display: "EE'", type: 'expr', value: ee, form: 'radical' },
      { name: 'S', label: "四边形 AECE′ 的面积", display: 'S', value: s * s },
    ],
  };
}

/** 坐标系中绕点旋转 90° / 180° */
export function genRotatePoint() {
  const aroundOrigin = Math.random() < 0.6;
  const C = aroundOrigin ? [0, 0] : [randInt(-2, 2), randInt(-2, 2)];
  let P;
  do P = [nonzero(-5, 5), nonzero(-5, 5)];
  while (Math.abs(P[0] - C[0]) + Math.abs(P[1] - C[1]) < 2);
  const ang = pickOne([90, -90, 180]);
  const d = [P[0] - C[0], P[1] - C[1]];
  const rd = ang === 90 ? [-d[1], d[0]] : ang === -90 ? [d[1], -d[0]] : [-d[0], -d[1]];
  const Q = [C[0] + rd[0], C[1] + rd[1]];
  const say = ang === 180 ? '旋转 180°' : `${ang > 0 ? '逆' : '顺'}时针旋转 90°`;
  const cName = aroundOrigin ? `原点 ${m('O')}` : `点 ${m(`C(${C[0]},\\ ${C[1]})`)}`;
  const lim = Math.max(6, ...P.map(Math.abs), ...Q.map(Math.abs)) + 1;
  const pts = { P, Pp: Q };
  if (!aroundOrigin) pts.C = C;
  return {
    prompt: `在平面直角坐标系中，把点 ${m(`P(${P[0]},\\ ${P[1]})`)} 绕${cName} ${say}，得到点 ${m("P'")}。求 ${m("P'")} 的坐标。`,
    figure: (
      <GeoFig
        grid
        width={220}
        range={[-lim, lim, -lim, lim]}
        points={pts}
        segments={[...(aroundOrigin ? [] : [{ s: 'C P', dash: true, color: '#8a9bb0' }, { s: 'C Pp', dash: true, color: '#8a9bb0' }])]}
      />
    ),
    steps: [
      aroundOrigin ? `从原点到 P 的「位移」是 ${m(`(${d[0]},\\ ${d[1]})`)}。` : `先看 P 相对旋转中心 C 的位移：${m(`(${P[0]} - ${par(C[0])},\\ ${P[1]} - ${par(C[1])}) = (${d[0]},\\ ${d[1]})`)}。`,
      ang === 180
        ? `旋转 180°：${m('(a, b) \\to (-a, -b)')}，得 ${m(`(${rd[0]},\\ ${rd[1]})`)}。`
        : ang === 90
          ? `逆时针 90°：${m('(a, b) \\to (-b, a)')}（画两个全等的直角三角形就能看出），得 ${m(`(${rd[0]},\\ ${rd[1]})`)}。`
          : `顺时针 90°：${m('(a, b) \\to (b, -a)')}，得 ${m(`(${rd[0]},\\ ${rd[1]})`)}。`,
      aroundOrigin ? `所以 ${m(`P'(${Q[0]},\\ ${Q[1]})`)}。` : `再加回 C 的坐标：${m(`P'(${C[0]} + ${par(rd[0])},\\ ${C[1]} + ${par(rd[1])}) = (${Q[0]},\\ ${Q[1]})`)}。`,
    ],
    answer: `P′(${Q[0]}, ${Q[1]})`,
    fields: [
      { name: 'x', label: "P′ 的横坐标", display: 'x', value: Q[0] },
      { name: 'y', label: "P′ 的纵坐标", display: 'y', value: Q[1] },
    ],
  };
}

/* ---------------- 30.2 中心对称 ---------------- */

/** 关于原点 / x 轴 / y 轴对称的点：求参数 */
export function genSymmetricPoints() {
  const kind = pickOne(['o', 'o', 'x', 'y']);
  const p = nonzero(-4, 4);
  const q = nonzero(-4, 4);
  const x0 = nonzero(-5, 5);
  const y0 = nonzero(-5, 5);
  let a;
  let b;
  if (kind === 'o') {
    a = -x0 - p;
    b = -y0 - q;
  } else if (kind === 'x') {
    a = x0 - p;
    b = -y0 - q;
  } else {
    a = -x0 - p;
    b = y0 - q;
  }
  const name = { o: '原点', x: 'x 轴', y: 'y 轴' }[kind];
  const ex = (v, c) => `${v} ${c < 0 ? '-' : '+'} ${Math.abs(c)}`;
  const rule = { o: '横、纵坐标都互为相反数', x: '横坐标相同，纵坐标互为相反数', y: '横坐标互为相反数，纵坐标相同' }[kind];
  return {
    prompt: `点 ${m(`P(${ex('a', p)},\\ ${y0})`)} 与点 ${m(`Q(${x0},\\ ${ex('b', q)})`)} 关于${kind === 'o' ? '原点' : m(name.slice(0, 1)) + ' 轴'}对称，求 ${m('a')}、${m('b')}。`,
    steps: [
      `关于${name}对称的两点：${rule}。`,
      kind === 'x'
        ? `${m(`${ex('a', p)} = ${x0}`)}，${m(`${ex('b', q)} = ${-y0}`)}。`
        : kind === 'y'
          ? `${m(`${ex('a', p)} = ${-x0}`)}，${m(`${ex('b', q)} = ${y0}`)}。`
          : `${m(`${ex('a', p)} = ${-x0}`)}，${m(`${ex('b', q)} = ${-y0}`)}。`,
      `${m(`a = ${a},\\ b = ${b}`)}。`,
    ],
    answer: `a = ${a}，b = ${b}`,
    fields: [
      { name: 'a', label: 'a', display: 'a', value: a },
      { name: 'b', label: 'b', display: 'b', value: b },
    ],
  };
}

const SHAPES = [
  ['线段', true, true],
  ['角', true, false],
  ['等边三角形', true, false],
  ['等腰梯形', true, false],
  ['平行四边形', false, true],
  ['矩形', true, true],
  ['菱形', true, true],
  ['正方形', true, true],
  ['正五边形', true, false],
  ['正六边形', true, true],
  ['圆', true, true],
  ['直角边不等的直角三角形', false, false],
  ['字母 N', false, true],
  ['字母 H', true, true],
  ['字母 Z', false, true],
  ['字母 A', true, false],
];

/** 轴对称图形？中心对称图形？ */
export function genSymmetricShapes() {
  const [s1, s2] = shuffle(SHAPES).slice(0, 2);
  const why = ([n, ax, ce]) => `${n}：${ax ? '是' : '不是'}轴对称图形，${ce ? '是' : '不是'}中心对称图形${ce ? '（绕中心旋转 180° 与自身重合）' : ''}。`;
  return {
    prompt: `判断下列图形是不是轴对称图形、是不是中心对称图形：①${s1[0]}；②${s2[0]}。`,
    steps: ['轴对称图形：沿一条直线折叠，两旁能完全重合。', '中心对称图形：绕某一点旋转 180° 后与自身重合。', why(s1), why(s2)],
    answer: `①${s1[1] ? '是' : '不是'}/${s1[2] ? '是' : '不是'}；②${s2[1] ? '是' : '不是'}/${s2[2] ? '是' : '不是'}`,
    fields: [
      { name: 'a1', label: `①${s1[0]} 是轴对称图形吗`, type: 'choice', options: YN, value: s1[1] ? '是' : '不是' },
      { name: 'c1', label: `①${s1[0]} 是中心对称图形吗`, type: 'choice', options: YN, value: s1[2] ? '是' : '不是' },
      { name: 'a2', label: `②${s2[0]} 是轴对称图形吗`, type: 'choice', options: YN, value: s2[1] ? '是' : '不是' },
      { name: 'c2', label: `②${s2[0]} 是中心对称图形吗`, type: 'choice', options: YN, value: s2[2] ? '是' : '不是' },
    ],
  };
}

/** 正 n 边形：最小旋转角、是否中心对称 */
export function genRegularRotation() {
  const n = randInt(3, 12);
  const ang = 360 / n;
  return {
    prompt: `正 ${n} 边形绕它的中心至少旋转多少度才能与自身重合？它是中心对称图形吗？`,
    figure: (
      <GeoFig
        width={150}
        points={Object.fromEntries(Array.from({ length: n }, (_, i) => [`V_${i}`, pol(3, 90 + (360 * i) / n)]))}
        hide={Array.from({ length: n }, (_, i) => `V_${i}`)}
        polygons={[{ pts: Array.from({ length: n }, (_, i) => `V_${i}`) }]}
      />
    ),
    steps: [`正 ${n} 边形的 ${n} 个顶点把圆周 ${n} 等分，旋转 ${m(`\\dfrac{360^\\circ}{${n}} = ${Number(ang.toFixed(2))}^\\circ`)} 就与自身重合。`, n % 2 === 0 ? `${n} 是偶数，${m(`180^\\circ = ${n / 2}\\times ${Number(ang.toFixed(2))}^\\circ`)}，旋转 180° 也重合，是中心对称图形。` : `${n} 是奇数，180° 不是 ${Number(ang.toFixed(2))}° 的整数倍，不是中心对称图形。`],
    answer: `${Number(ang.toFixed(2))}°；${n % 2 === 0 ? '是' : '不是'}`,
    fields: [
      { name: 'a', label: '最小旋转角（°）', display: '\\alpha', value: ang },
      { name: 'c', label: '中心对称图形吗', type: 'choice', options: YN, value: n % 2 === 0 ? '是' : '不是' },
    ],
  };
}
