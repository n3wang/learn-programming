import React from 'react';
import { randInt, pickOne } from '../mathRandom';
import { m, nonzero, num } from '../examKit';
import GeoFig from '../../GeoFig';
import { ftex, fplain, invTex, graphFig } from './util';

/** 第二十九章 反比例函数 — randomized items for MixedPractice. */

const QUAD = ['一、三', '二、四'];
const INCDEC = ['增大', '减小'];
const DIVISORS = (k) => {
  const out = [];
  for (let d = 1; d <= Math.abs(k); d++) if (k % d === 0) out.push(d, -d);
  return out;
};
const lin = (k, b) => `${k === 1 ? '' : k === -1 ? '-' : k}x${b === 0 ? '' : b < 0 ? ` - ${-b}` : ` + ${b}`}`;

/* ---------------- 29.1.1 反比例函数 ---------------- */

/** 例 1 型：由一组对应值求解析式，再求函数值 */
export function genInverseFromPoint() {
  const k = nonzero(-12, 12) * pickOne([1, 1, 2]);
  const x0 = pickOne(DIVISORS(k).filter((d) => Math.abs(d) <= 8));
  const y0 = k / x0;
  const x1 = pickOne([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8].filter((v) => v !== x0));
  const y1 = k / x1;
  return {
    prompt: `已知 ${m('y')} 是 ${m('x')} 的反比例函数，并且当 ${m(`x = ${x0}`)} 时，${m(`y = ${y0}`)}。（1）求 ${m('k')}，写出 ${m('y')} 关于 ${m('x')} 的函数解析式；（2）当 ${m(`x = ${x1}`)} 时，求 ${m('y')} 的值。`,
    steps: [`设 ${m('y = \\dfrac{k}{x}')}，代入：${m(`${y0} = \\dfrac{k}{${x0}}`)}，${m(`k = ${x0}\\times ${y0 < 0 ? `(${y0})` : y0} = ${k}`)}。所以 ${m(`y = ${invTex(k)}`)}。`, `${m(`x = ${x1}`)}：${m(`y = \\dfrac{${k}}{${x1}} = ${ftex(y1)}`)}。`],
    answer: `k = ${k}；y = ${fplain(y1)}`,
    fields: [
      { name: 'k', label: '（1）k', display: 'k', value: k },
      { name: 'y', label: `（2）x = ${x1} 时`, display: 'y', value: y1 },
    ],
  };
}

/** 判断：哪一个是反比例函数 */
export function genIsInverse() {
  const k = pickOne([2, 3, 5, -2, -3, -5]);
  const opts = [
    [`y = ${invTex(k)}`, true],
    [`y = \\dfrac{x}{${Math.abs(k)}}`, false],
    [`y = \\dfrac{${Math.abs(k)}}{x^2}`, false],
    [`y = \\dfrac{${Math.abs(k)}}{x} + 1`, false],
    [`xy = ${k}`, true],
    [`y = ${k}x^{-1}`, true],
    [`y = \\dfrac{1}{x + ${Math.abs(k)}}`, false],
    [`y = ${Math.abs(k)}x`, false],
  ];
  const isYes = Math.random() < 0.5;
  const [expr, yes] = pickOne(opts.filter(([, y]) => y === isYes));
  return {
    prompt: `${m(expr)} 中，${m('y')} 是 ${m('x')} 的反比例函数吗？如果是，写出 ${m('k')} 的值。`,
    steps: yes
      ? [`能写成 ${m('y = \\dfrac{k}{x}\\ (k \\ne 0)')} 的形式：${m(`y = ${invTex(k)}`)}（${m(`xy = k`)}、${m('y = kx^{-1}')} 都是同一个意思）。`, `${m(`k = ${k}`)}。`]
      : [`反比例函数的形式是 ${m('y = \\dfrac{k}{x}\\ (k \\ne 0)')}：分母是 ${m('x')} 本身（一次），分子是常数，后面不再加常数。`, `${m(expr)} 不是这种形式，不是反比例函数。`],
    answer: yes ? `是，k = ${k}` : '不是',
    fields: [{ name: 'y', label: '是反比例函数吗', type: 'choice', options: ['是', '不是'], value: yes ? '是' : '不是' }, ...(yes ? [{ name: 'k', label: 'k', display: 'k', value: k }] : [])],
  };
}

/* ---------------- 29.1.2 图象和性质 ---------------- */

/** 例 3 型：经过一点 → 象限、增减性、点是否在图象上 */
export function genInverseProperties() {
  const k = nonzero(-6, 6) * pickOne([2, 3, 4]);
  const x0 = pickOne(DIVISORS(k).filter((d) => Math.abs(d) <= 6));
  const y0 = k / x0;
  const onX = pickOne(DIVISORS(k).filter((d) => d !== x0 && Math.abs(d) <= 12));
  const isOn = Math.random() < 0.5;
  const testY = isOn ? k / onX : k / onX + pickOne([-1, 1]);
  return {
    prompt: `已知反比例函数的图象经过点 ${m(`A(${x0},\\ ${y0})`)}。（1）求 ${m('k')}；这个函数的图象位于哪些象限？在每个象限内 ${m('y')} 随 ${m('x')} 的增大如何变化？（2）点 ${m(`B(${onX},\\ ${testY})`)} 在这个函数的图象上吗？`,
    figure: graphFig({ fns: [{ f: (x) => k / x }], marks: { A: [x0, y0] }, range: [-7, 7, -7, 7], width: 230 }),
    steps: [
      `${m(`k = xy = ${x0}\\times ${y0 < 0 ? `(${y0})` : y0} = ${k}`)}，${m(`y = ${invTex(k)}`)}。`,
      `${m(`k ${k > 0 ? '> 0' : '< 0'}`)}：图象两支在第${k > 0 ? '一、三' : '二、四'}象限，在每个象限内 ${m('y')} 随 ${m('x')} 的增大而${k > 0 ? '减小' : '增大'}。`,
      `看 ${m('xy')} 是否等于 ${k}：${m(`${onX}\\times ${testY < 0 ? `(${testY})` : testY} = ${onX * testY}`)}，${onX * testY === k ? '在图象上' : '不在图象上'}。`,
    ],
    answer: `k = ${k}；第${k > 0 ? '一、三' : '二、四'}象限，${k > 0 ? '减小' : '增大'}；B ${isOn ? '在' : '不在'}`,
    fields: [
      { name: 'k', label: 'k', display: 'k', value: k },
      { name: 'q', label: '图象在第几象限', type: 'choice', options: QUAD, value: k > 0 ? '一、三' : '二、四' },
      { name: 'm', label: '每个象限内 y 随 x 增大而', type: 'choice', options: INCDEC, value: k > 0 ? '减小' : '增大' },
      { name: 'on', label: '点 B 在图象上吗', type: 'choice', options: ['在', '不在'], value: isOn ? '在' : '不在' },
    ],
  };
}

/** 例 4 型：y = (m − c)/x 的图象位置 → m 的范围 */
export function genInverseParam() {
  const c = nonzero(-6, 6);
  const by = pickOne(['quad', 'mono']);
  const pos = Math.random() < 0.5;
  const coef = `m ${c < 0 ? '+' : '-'} ${Math.abs(c)}`;
  const cond = by === 'quad' ? `图象的两支分别在第${pos ? '一、三' : '二、四'}象限` : `在图象的每一支上，${m('y')} 都随 ${m('x')} 的增大而${pos ? '减小' : '增大'}`;
  return {
    prompt: `反比例函数 ${m(`y = \\dfrac{${coef}}{x}`)} 的${cond}，求常数 ${m('m')} 的取值范围。`,
    steps: [`${by === 'quad' ? `两支在第${pos ? '一、三' : '二、四'}象限` : `每支上 y 随 x 增大而${pos ? '减小' : '增大'}`} ⇔ ${m(`k ${pos ? '> 0' : '< 0'}`)}。`, `${m(`${coef} ${pos ? '>' : '<'} 0`)}，${m(`m ${pos ? '>' : '<'} ${c}`)}。`],
    answer: m(`m ${pos ? '>' : '<'} ${c}`),
    fields: [{ name: 'm', label: 'm 的取值范围', type: 'ineq', value: { op: pos ? '>' : '<', bound: c } }],
  };
}

/** 比较 y₁、y₂ 的大小 */
export function genInverseCompare() {
  const pos = Math.random() < 0.5;
  const kind = randInt(0, 2);
  let x1;
  let x2;
  if (kind === 0) {
    x1 = randInt(1, 5);
    x2 = randInt(x1 + 1, 8);
  } else if (kind === 1) {
    x1 = -randInt(4, 8);
    x2 = randInt(x1 + 1, -1);
  } else {
    x1 = -randInt(1, 6);
    x2 = randInt(1, 6);
  }
  if (Math.random() < 0.5) [x1, x2] = [x2, x1];
  const k = pos ? 6 : -6;
  const y1 = k / x1;
  const y2 = k / x2;
  const rel = y1 > y2 ? 'y₁ > y₂' : 'y₁ < y₂';
  const same = Math.sign(x1) === Math.sign(x2);
  return {
    prompt: `点 ${m(`A(${x1},\\ y_1)`)}、${m(`B(${x2},\\ y_2)`)} 都在反比例函数 ${m(`y = \\dfrac{k}{x}\\ (k ${pos ? '> 0' : '< 0'})`)} 的图象上，比较 ${m('y_1')} 与 ${m('y_2')} 的大小。`,
    figure: graphFig({ fns: [{ f: (x) => k / x }], marks: { A: [x1, y1], B: [x2, y2] }, range: [-8.5, 8.5, -7, 7], width: 240, caption: `示意图（以 k = ${k} 为例）` }),
    steps: same
      ? [`两点在同一支上（${x1 > 0 ? '第' + (pos ? '一' : '四') : '第' + (pos ? '三' : '二')}象限）。`, `${m(`k ${pos ? '> 0' : '< 0'}`)}，在每一支上 ${m('y')} 随 ${m('x')} 的增大而${pos ? '减小' : '增大'}；${m(`${x1} ${x1 < x2 ? '<' : '>'} ${x2}`)}，所以 ${m(rel.replace(/₁/g, '_1').replace(/₂/g, '_2'))}。`]
      : [
          `两点不在同一支上，不能用「每一支上的增减性」直接比较！`,
          `${m(`k ${pos ? '> 0' : '< 0'}`)}：${m('x > 0')} 那一支上 ${m(`y ${pos ? '> 0' : '< 0'}`)}，${m('x < 0')} 那一支上 ${m(`y ${pos ? '< 0' : '> 0'}`)}。所以 ${m(rel.replace(/₁/g, '_1').replace(/₂/g, '_2'))}。`,
        ],
    answer: rel,
    fields: [{ name: 'r', label: '大小关系', type: 'choice', options: ['y₁ > y₂', 'y₁ < y₂', 'y₁ = y₂'], value: rel }],
  };
}

/** k 的几何意义：矩形 / 三角形面积 */
export function genKArea() {
  const S = randInt(1, 8) * (Math.random() < 0.5 ? 1 : 2);
  const tri = Math.random() < 0.5;
  const quad = pickOne([1, 2, 3, 4]);
  const absK = tri ? 2 * S : S;
  const k = quad === 1 || quad === 3 ? absK : -absK;
  const px = quad === 1 || quad === 4 ? 2 : -2;
  const P = [px, (Math.sign(k) * 4) / px];
  return {
    prompt: `如图，点 ${m('P')} 在反比例函数 ${m('y = \\dfrac{k}{x}')} 的图象上（第${'一二三四'[quad - 1]}象限），${m('PA \\perp x')} 轴于点 ${m('A')}，${tri ? `连接 ${m('OP')}，${m('\\triangle POA')}` : `${m('PB \\perp y')} 轴于点 ${m('B')}，矩形 ${m('OAPB')}`} 的面积是 ${S}。求 ${m('k')}。`,
    figure: (
      <GeoFig
        grid
        width={220}
        range={[-4, 4, -4.5, 4.5]}
        points={{ O: [0, 0], P, A: [P[0], 0], ...(tri ? {} : { B: [0, P[1]] }) }}
        hide={['O']}
        curves={[{ f: (x) => (Math.sign(k) * 4) / x }]}
        polygons={[{ pts: tri ? ['O', 'A', 'P'] : ['O', 'A', 'P', 'B'], fill: 'rgba(42,157,143,0.18)', color: '#2a9d8f' }]}
        caption="示意图"
      />
    ),
    steps: [
      `设 ${m('P(x, y)')}，则 ${m('PA = |y|')}，${m('OA = |x|')}，${tri ? m('S_{\\triangle POA} = \\dfrac{1}{2}|x|\\cdot|y| = \\dfrac{1}{2}|k|') : m('S_{\\text{矩形}OAPB} = |x|\\cdot|y| = |k|')}。`,
      `${tri ? m(`\\dfrac{1}{2}|k| = ${S}`) : m(`|k| = ${S}`)}，${m(`|k| = ${absK}`)}。`,
      `图象在第${'一二三四'[quad - 1]}象限，${m(`k ${k > 0 ? '> 0' : '< 0'}`)}，所以 ${m(`k = ${k}`)}。`,
    ],
    answer: `k = ${k}`,
    fields: [{ name: 'k', label: 'k', display: 'k', value: k }],
  };
}

/** 一次函数与反比例函数的交点 */
export function genInverseLine() {
  for (;;) {
    const k = nonzero(-6, 6) * pickOne([1, 2]);
    const ds = DIVISORS(k).filter((d) => Math.abs(d) <= 6);
    const x1 = pickOne(ds);
    const x2 = pickOne(ds.filter((d) => d !== x1 && Math.sign(d) !== Math.sign(x1)));
    if (x2 === undefined) continue;
    const y1 = k / x1;
    const y2 = k / x2;
    const kk = (y2 - y1) / (x2 - x1);
    const b = y1 - kk * x1;
    if (!Number.isInteger(kk) || !Number.isInteger(b) || kk === 0 || Math.abs(y1) > 8 || Math.abs(y2) > 8) continue;
    return {
      prompt: `一次函数 ${m('y = mx + b')} 的图象与反比例函数 ${m('y = \\dfrac{k}{x}')} 的图象交于 ${m(`A(${x1},\\ ${y1})`)}、${m(`B(${x2},\\ n)`)} 两点。求 ${m('k')}、${m('n')} 和一次函数的解析式。`,
      figure: graphFig({ fns: [{ f: (x) => k / x, label: 'y = k/x' }, { f: (x) => kk * x + b, label: 'y = mx + b' }], marks: { A: [x1, y1], B: [x2, y2] }, range: [-7, 7, -8.5, 8.5], width: 240 }),
      steps: [
        `A 在双曲线上：${m(`k = ${x1}\\times ${y1 < 0 ? `(${y1})` : y1} = ${k}`)}。`,
        `B 也在双曲线上：${m(`n = \\dfrac{${k}}{${x2}} = ${y2}`)}。`,
        `直线过 A、B：${m(`\\begin{cases} ${x1}m + b = ${y1} \\\\ ${x2}m + b = ${y2} \\end{cases}`)}，${m(`m = ${kk},\\ b = ${b}`)}，${m(`y = ${lin(kk, b)}`)}。`,
      ],
      answer: `k = ${k}，n = ${y2}，y = ${lin(kk, b)}`,
      fields: [
        { name: 'k', label: 'k', display: 'k', value: k },
        { name: 'n', label: 'n', display: 'n', value: y2 },
        { name: 'm', label: '一次函数的 m', display: 'm', value: kk },
        { name: 'b', label: '一次函数的 b', display: 'b', value: b },
      ],
    };
  }
}

/* ---------------- 29.2 反比例函数与实际问题 ---------------- */

/** 例 1 – 例 4 型 */
export function genInverseApplied() {
  const kind = randInt(0, 4);
  if (kind === 0) {
    const V = pickOne([1000, 2000, 4000, 10000]);
    const S = pickOne([100, 200, 250, 400, 500].filter((s) => V % s === 0));
    const d2 = pickOne([8, 12, 15, 16, 30].filter((d) => d !== V / S));
    return {
      prompt: `要在地下修建一个容积为 ${V} m³ 的圆柱形储存室。（1）底面积 ${m('S')}（m²）与深度 ${m('d')}（m）有怎样的函数关系？（2）底面积定为 ${S} m² 时，应向地下掘进多深？（3）如果深度改为 ${d2} m，底面积应为多少（保留两位小数）？`,
      steps: [`${m(`Sd = ${V}`)}，${m(`S = \\dfrac{${V}}{d}`)}。`, `${m(`${S} = \\dfrac{${V}}{d}`)}，${m(`d = ${num(V / S)}`)}（m）。`, `${m(`S = \\dfrac{${V}}{${d2}} \\approx ${(V / d2).toFixed(2)}`)}（m²）。`],
      answer: `S = ${V}/d；${num(V / S)} m；${(V / d2).toFixed(2)} m²`,
      fields: [
        { name: 'd', label: '（2）深度（m）', display: 'd', value: V / S },
        { name: 'S', label: '（3）底面积（m²）', display: 'S', value: Number((V / d2).toFixed(2)), tol: 0.006 },
      ],
    };
  }
  if (kind === 1) {
    const rate = pickOne([20, 30, 40, 50]);
    const days = pickOne([6, 8, 9, 10, 12]);
    const total = rate * days;
    const lim = pickOne([3, 4, 5, 6].filter((t) => t < days && total % t === 0));
    return {
      prompt: `码头工人每天往一艘轮船上装载 ${rate} 吨货物，装载完毕恰好用了 ${days} 天。（1）卸货速度 ${m('v')}（吨/天）与卸货天数 ${m('t')} 之间有怎样的函数关系？（2）要求不超过 ${lim} 天卸载完毕，平均每天至少要卸载多少吨？`,
      steps: [`货物总量 ${m(`${rate}\\times ${days} = ${total}`)} 吨，${m(`v = \\dfrac{${total}}{t}`)}。`, `${m(`t = ${lim}`)}：${m(`v = ${total / lim}`)}。${m('t > 0')} 时 ${m('t')} 越小 ${m('v')} 越大，所以至少每天 ${total / lim} 吨。`],
      answer: `v = ${total}/t；至少 ${total / lim} 吨`,
      fields: [
        { name: 'k', label: '（1）v = k/t 中的 k', display: 'k', value: total },
        { name: 'v', label: '（2）每天至少（吨）', display: 'v', value: total / lim },
      ],
    };
  }
  if (kind === 2) {
    const R = pickOne([1000, 1200, 1500, 1600, 2000]);
    const r = pickOne([0.4, 0.5, 0.6]);
    const l = pickOne([1, 1.2, 1.5, 2]);
    const F = (R * r) / l;
    return {
      prompt: `用撬棍撬动一块大石头，阻力和阻力臂分别为 ${R} N 和 ${r} m。（1）动力臂为 ${l} m 时，撬动石头至少需要多大的力？（2）若想使动力不超过（1）中的一半，动力臂至少要加长多少？`,
      steps: [`杠杆原理：阻力 × 阻力臂 = 动力 × 动力臂，${m(`Fl = ${R}\\times ${r} = ${num(R * r)}`)}，${m(`F = \\dfrac{${num(R * r)}}{l}`)}。`, `${m(`l = ${l}`)}：${m(`F = ${num(F)}`)}（N）。`, `${m(`F = ${num(F / 2)}`)} 时 ${m(`l = ${num((R * r) / (F / 2))}`)}，至少加长 ${m(`${num(2 * l)} - ${l} = ${num(l)}`)}（m）——力减半，动力臂要加倍。`],
      answer: `${num(F)} N；加长 ${num(l)} m`,
      fields: [
        { name: 'F', label: '（1）至少（N）', display: 'F', value: F },
        { name: 'dl', label: '（2）至少加长（m）', display: '\\Delta l', value: l },
      ],
    };
  }
  if (kind === 3) {
    const U = 220;
    const R1 = pickOne([110, 121, 220]);
    const R2 = R1 * 2;
    return {
      prompt: `一个用电器的电阻是可调节的，范围为 ${R1} ~ ${R2} Ω，电压为 ${U} V。已知 ${m('P = \\dfrac{U^2}{R}')}，这个用电器功率的范围是多少？`,
      steps: [`${m(`P = \\dfrac{${U}^2}{R} = \\dfrac{${U * U}}{R}`)}，${m('R > 0')} 时 ${m('R')} 越大 ${m('P')} 越小。`, `${m(`R = ${R1}`)}：${m(`P_{\\max} = ${num((U * U) / R1)}`)} W；${m(`R = ${R2}`)}：${m(`P_{\\min} = ${num((U * U) / R2)}`)} W。`],
      answer: `${num((U * U) / R2)} ~ ${num((U * U) / R1)} W`,
      fields: [
        { name: 'lo', label: '最小功率（W）', display: 'P_{\\min}', value: (U * U) / R2 },
        { name: 'hi', label: '最大功率（W）', display: 'P_{\\max}', value: (U * U) / R1 },
      ],
    };
  }
  const v0 = pickOne([60, 70, 80, 90]);
  const t0 = pickOne([4, 5, 6]);
  const s = v0 * t0;
  const lim = pickOne([3, 4, 5].filter((t) => t < t0));
  return {
    prompt: `一司机驾驶汽车从甲地去乙地，以 ${v0} km/h 的平均速度用 ${t0} h 到达。（1）按原路匀速返回时，速度 ${m('v')} 与时间 ${m('t')} 有怎样的函数关系？（2）如果必须在 ${lim} h 之内回到甲地，返程的平均速度不能小于多少？`,
    steps: [`路程 ${m(`${v0}\\times ${t0} = ${s}`)} km，${m(`v = \\dfrac{${s}}{t}`)}。`, `${m(`t = ${lim}`)} 时 ${m(`v = ${num(s / lim)}`)}；${m('t')} 越小 ${m('v')} 越大，所以速度不能小于 ${num(s / lim)} km/h。`],
    answer: `v = ${s}/t；${num(s / lim)} km/h`,
    fields: [
      { name: 'k', label: '（1）v = k/t 中的 k', display: 'k', value: s },
      { name: 'v', label: '（2）至少（km/h）', display: 'v', value: s / lim },
    ],
  };
}
