import React from 'react';
import { randInt, pickOne } from '../mathRandom';
import { m, num, gcd, shuffle } from '../examKit';
import { simplifyRoot } from '../g8a/ch23Generators';
import GeoFig from '../../GeoFig';
import { ftex, fplain } from '../g9a/util';

/** 第三十四章 锐角三角函数 — randomized items for MixedPractice. */

const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
  [6, 8, 10],
  [9, 40, 41],
];
const rad = (d) => (d * Math.PI) / 180;
const sin = (d) => Math.sin(rad(d));
const cos = (d) => Math.cos(rad(d));
const tan = (d) => Math.tan(rad(d));
const r1 = (v) => Number(v.toFixed(1));
const rightFig = (a, b, labels = {}) => {
  const k = 4 / Math.max(a, b);
  return <GeoFig width={220} points={{ C: [0, 0], B: [a * k, 0], A: [0, b * k] }} segments={['AB', 'BC', 'CA']} right={['A C B']} labelPos={{ C: 'sw', A: 'nw', B: 'se', ...labels }} />;
};
const frac = (p, q) => {
  const g = gcd(p, q);
  return [p / g, q / g];
};
const ftx = (p, q) => {
  const [a, b] = frac(p, q);
  return b === 1 ? String(a) : `\\dfrac{${a}}{${b}}`;
};

/* ---------------- 34.1 锐角三角函数 ---------------- */

/** 由两边求 sin A、cos A、tan A */
export function genTrigFromSides() {
  const [p, q, h] = pickOne(TRIPLES);
  const [a, b] = Math.random() < 0.5 ? [p, q] : [q, p]; // a = BC (对边), b = AC (邻边)
  const missing = pickOne(['a', 'b', 'c']);
  const given = { a: `BC = ${a}`, b: `AC = ${b}`, c: `AB = ${h}` };
  const shown = Object.keys(given).filter((k) => k !== missing);
  return {
    prompt: `在 ${m('\\mathrm{Rt}\\triangle ABC')} 中，${m('\\angle C = 90^\\circ')}，${shown.map((k) => m(given[k])).join('，')}。求 ${m('\\sin A')}、${m('\\cos A')}、${m('\\tan A')} 的值。`,
    figure: rightFig(a, b),
    steps: [
      `由勾股定理，${missing === 'c' ? m(`AB = \\sqrt{${a}^2 + ${b}^2} = ${h}`) : missing === 'a' ? m(`BC = \\sqrt{${h}^2 - ${b}^2} = ${a}`) : m(`AC = \\sqrt{${h}^2 - ${a}^2} = ${b}`)}。`,
      `${m(`\\sin A = \\dfrac{\\text{对边}}{\\text{斜边}} = \\dfrac{BC}{AB} = ${ftx(a, h)}`)}，${m(`\\cos A = \\dfrac{AC}{AB} = ${ftx(b, h)}`)}，${m(`\\tan A = \\dfrac{BC}{AC} = ${ftx(a, b)}`)}。`,
    ],
    answer: `sin A = ${frac(a, h).join('/')}，cos A = ${frac(b, h).join('/')}，tan A = ${frac(a, b).join('/').replace(/\/1$/, '')}`,
    fields: [
      { name: 's', label: 'sin A', display: '\\sin A', value: a / h },
      { name: 'c', label: 'cos A', display: '\\cos A', value: b / h },
      { name: 't', label: 'tan A', display: '\\tan A', value: a / b },
    ],
  };
}

/** 由一个三角函数值和一边求其他边 */
export function genTrigFromOne() {
  const [p, q, h] = pickOne(TRIPLES.slice(0, 5));
  const [a, b] = Math.random() < 0.5 ? [p, q] : [q, p];
  const s = pickOne([1, 2, 3]);
  const fn = pickOne(['sin', 'cos', 'tan']);
  const val = fn === 'sin' ? ftx(a, h) : fn === 'cos' ? ftx(b, h) : ftx(a, b);
  const side = fn === 'tan' ? `AC = ${b * s}` : `AB = ${h * s}`;
  const steps =
    fn === 'tan'
      ? [`${m(`\\tan A = \\dfrac{BC}{AC} = ${val}`)}，${m(`BC = ${b * s}\\times ${val} = ${a * s}`)}。`, `${m(`AB = \\sqrt{${a * s}^2 + ${b * s}^2} = ${h * s}`)}。`]
      : fn === 'sin'
        ? [`${m(`\\sin A = \\dfrac{BC}{AB} = ${val}`)}，${m(`BC = ${h * s}\\times ${val} = ${a * s}`)}。`, `${m(`AC = \\sqrt{${h * s}^2 - ${a * s}^2} = ${b * s}`)}。`]
        : [`${m(`\\cos A = \\dfrac{AC}{AB} = ${val}`)}，${m(`AC = ${h * s}\\times ${val} = ${b * s}`)}。`, `${m(`BC = \\sqrt{${h * s}^2 - ${b * s}^2} = ${a * s}`)}。`];
  const want = fn === 'tan' ? ['bc', 'ab'] : fn === 'sin' ? ['bc', 'ac'] : ['ac', 'bc'];
  const vals = { bc: a * s, ac: b * s, ab: h * s };
  const lab = { bc: 'BC', ac: 'AC', ab: 'AB' };
  return {
    prompt: `在 ${m('\\mathrm{Rt}\\triangle ABC')} 中，${m('\\angle C = 90^\\circ')}，${m(`\\${fn} A = ${val}`)}，${m(side)}。求 ${m(lab[want[0]])} 和 ${m(lab[want[1]])}。`,
    figure: rightFig(a, b),
    steps,
    answer: `${lab[want[0]]} = ${vals[want[0]]}，${lab[want[1]]} = ${vals[want[1]]}`,
    fields: want.map((k) => ({ name: k, label: lab[k], display: lab[k], value: vals[k] })),
  };
}

/** value = [rational, coef of √2, coef of √3] */
const SPECIAL = [
  ['\\sin 30^\\circ', [0.5, 0, 0]],
  ['\\cos 60^\\circ', [0.5, 0, 0]],
  ['\\sin 45^\\circ', [0, 0.5, 0]],
  ['\\cos 45^\\circ', [0, 0.5, 0]],
  ['\\sin 60^\\circ', [0, 0, 0.5]],
  ['\\cos 30^\\circ', [0, 0, 0.5]],
  ['\\tan 30^\\circ', [0, 0, 1 / 3]],
  ['\\tan 45^\\circ', [1, 0, 0]],
  ['\\tan 60^\\circ', [0, 0, 1]],
  ['\\sin^2 45^\\circ', [0.5, 0, 0]],
  ['\\cos^2 30^\\circ', [0.75, 0, 0]],
  ['\\sin^2 60^\\circ', [0.75, 0, 0]],
  ['\\tan^2 60^\\circ', [3, 0, 0]],
  ['\\cos^2 60^\\circ', [0.25, 0, 0]],
];
function surdPlain([r, s2, s3]) {
  const parts = [];
  const push = (c, body) => {
    if (Math.abs(c) < 1e-12) return;
    const [p, q] = frac(Math.round(Math.abs(c) * 12), 12);
    const coef = body ? `${p === 1 ? '' : p}${body}` : `${p}`;
    const t = q === 1 ? coef : `${coef}/${q}`;
    parts.push(`${c < 0 ? '-' : parts.length ? '+' : ''}${t}`);
  };
  push(r, '');
  push(s2, '√2');
  push(s3, '√3');
  return parts.join('') || '0';
}
function surdTex([r, s2, s3]) {
  const parts = [];
  const push = (c, body) => {
    if (Math.abs(c) < 1e-12) return;
    const [p, q] = frac(Math.round(Math.abs(c) * 12), 12);
    const num_ = body ? `${p === 1 ? '' : p}${body}` : `${p}`;
    const t = q === 1 ? num_ : `\\dfrac{${num_}}{${q}}`;
    parts.push(`${c < 0 ? ' - ' : parts.length ? ' + ' : ''}${t}`);
  };
  push(r, '');
  push(s2, '\\sqrt{2}');
  push(s3, '\\sqrt{3}');
  return parts.join('') || '0';
}

/** 例 3 型：特殊角的三角函数值计算 */
export function genSpecialValues() {
  const terms = shuffle(SPECIAL).slice(0, 3);
  const coefs = terms.map(() => pickOne([1, 1, 2, 3, -1, -2]));
  coefs[0] = Math.abs(coefs[0]);
  const total = [0, 0, 0];
  terms.forEach(([, v], i) => v.forEach((x, j) => (total[j] += coefs[i] * x)));
  const expr = terms.map(([t], i) => `${i === 0 ? '' : coefs[i] < 0 ? ' - ' : ' + '}${Math.abs(coefs[i]) === 1 ? '' : Math.abs(coefs[i])}${t}`).join('');
  const sub = terms
    .map(([, v], i) => {
      const c = Math.abs(coefs[i]);
      const val = surdTex(v);
      const wrapped = /[+-]/.test(val.replace(/^-/, '')) ? `(${val})` : val;
      return `${i === 0 ? '' : coefs[i] < 0 ? ' - ' : ' + '}${c === 1 ? wrapped : `${c}\\times ${wrapped}`}`;
    })
    .join('');
  return {
    prompt: `求值：${m(expr)}。`,
    steps: [`${m('\\sin 30^\\circ = \\tfrac12,\\ \\sin 45^\\circ = \\tfrac{\\sqrt2}{2},\\ \\sin 60^\\circ = \\tfrac{\\sqrt3}{2};\\ \\tan 30^\\circ = \\tfrac{\\sqrt3}{3},\\ \\tan 45^\\circ = 1,\\ \\tan 60^\\circ = \\sqrt3')}；${m('\\sin^2 A')} 表示 ${m('(\\sin A)^2')}。`, `原式 ${m(`= ${sub} = ${surdTex(total)}`)}。`],
    answer: surdPlain(total),
    fields: [{ name: 'v', label: '结果', display: '\\text{原式}', type: 'expr', value: surdPlain(total), form: 'radical', placeholder: '如 1/2+√3' }],
  };
}

/** 例 4 型：由边的比求角（特殊角） */
export function genAngleFromSides() {
  const ang = pickOne([30, 45, 60]);
  const k = pickOne([1, 2, 3]);
  const n = pickOne([1, 2, 3, 5, 6]);
  // AC = k√n,  BC = AC·tan A
  const ac = simplifyRoot(k * k * n);
  const bcSq = ang === 45 ? k * k * n : ang === 60 ? 3 * k * k * n : (k * k * n) / 3;
  const show = (sq) => {
    if (!Number.isInteger(sq)) {
      // (k√(3n))/3 form
      const [a, b] = simplifyRoot(sq * 9);
      return b === 1 ? ftex(a / 3) : `\\dfrac{${a === 1 ? '' : a}\\sqrt{${b}}}{3}`;
    }
    const [a, b] = simplifyRoot(sq);
    return b === 1 ? String(a) : `${a === 1 ? '' : a}\\sqrt{${b}}`;
  };
  const useHyp = Math.random() < 0.5;
  const hypSq = k * k * n + bcSq;
  const given = useHyp ? `AB = ${show(hypSq)},\\ BC = ${show(bcSq)}` : `AC = ${show(ac[0] ** 2 * ac[1])},\\ BC = ${show(bcSq)}`;
  return {
    prompt: `在 ${m('\\mathrm{Rt}\\triangle ABC')} 中，${m('\\angle C = 90^\\circ')}，${m(given)}。求 ${m('\\angle A')} 和 ${m('\\angle B')} 的度数。`,
    steps: useHyp
      ? [`${m(`\\sin A = \\dfrac{BC}{AB} = \\dfrac{${show(bcSq)}}{${show(hypSq)}} = ${{ 30: '\\dfrac12', 45: '\\dfrac{\\sqrt2}{2}', 60: '\\dfrac{\\sqrt3}{2}' }[ang]}`)}，所以 ${m(`\\angle A = ${ang}^\\circ`)}。`, `${m(`\\angle B = 90^\\circ - ${ang}^\\circ = ${90 - ang}^\\circ`)}。`]
      : [`${m(`\\tan A = \\dfrac{BC}{AC} = \\dfrac{${show(bcSq)}}{${show(k * k * n)}} = ${{ 30: '\\dfrac{\\sqrt3}{3}', 45: '1', 60: '\\sqrt3' }[ang]}`)}，所以 ${m(`\\angle A = ${ang}^\\circ`)}。`, `${m(`\\angle B = 90^\\circ - ${ang}^\\circ = ${90 - ang}^\\circ`)}。`],
    answer: `∠A = ${ang}°，∠B = ${90 - ang}°`,
    fields: [
      { name: 'a', label: '∠A（°）', display: '\\angle A', value: ang },
      { name: 'b', label: '∠B（°）', display: '\\angle B', value: 90 - ang },
    ],
  };
}

/* ---------------- 34.2.1 解直角三角形 ---------------- */

/** 例 2 型：已知一锐角和一边（计算器） */
export function genSolveRightTriangle() {
  const B = pickOne([25, 28, 32, 35, 38, 40, 42, 50, 52, 55, 58, 62, 65, 70]);
  const kind = pickOne(['b', 'c', 'a']);
  const len = randInt(8, 40);
  let a;
  let b;
  let c;
  if (kind === 'b') {
    b = len;
    a = b / tan(B);
    c = b / sin(B);
  } else if (kind === 'c') {
    c = len;
    a = c * cos(B);
    b = c * sin(B);
  } else {
    a = len;
    b = a * tan(B);
    c = a / cos(B);
  }
  const unknown = ['a', 'b', 'c'].filter((k) => k !== kind);
  const vals = { a, b, c };
  const how = {
    b: [`${m('\\tan B = \\dfrac{b}{a}')}，${m(`a = \\dfrac{b}{\\tan B} = \\dfrac{${len}}{\\tan ${B}^\\circ} \\approx ${r1(a)}`)}；`, `${m('\\sin B = \\dfrac{b}{c}')}，${m(`c = \\dfrac{${len}}{\\sin ${B}^\\circ} \\approx ${r1(c)}`)}。`],
    c: [`${m(`a = c\\cos B = ${len}\\cos ${B}^\\circ \\approx ${r1(a)}`)}；`, `${m(`b = c\\sin B = ${len}\\sin ${B}^\\circ \\approx ${r1(b)}`)}。`],
    a: [`${m(`b = a\\tan B = ${len}\\tan ${B}^\\circ \\approx ${r1(b)}`)}；`, `${m(`c = \\dfrac{a}{\\cos B} = \\dfrac{${len}}{\\cos ${B}^\\circ} \\approx ${r1(c)}`)}。`],
  }[kind];
  return {
    prompt: `在 ${m('\\mathrm{Rt}\\triangle ABC')} 中，${m('\\angle C = 90^\\circ')}，${m(`\\angle B = ${B}^\\circ`)}，${m(`${kind} = ${len}`)}（${m('a, b, c')} 分别是 ${m('\\angle A, \\angle B, \\angle C')} 的对边）。解这个直角三角形（边长保留小数点后一位）。`,
    figure: rightFig(a, b),
    steps: [`${m(`\\angle A = 90^\\circ - ${B}^\\circ = ${90 - B}^\\circ`)}。`, ...how, `可以用 ${m('a^2 + b^2 = c^2')} 检验。`],
    answer: `∠A = ${90 - B}°，${unknown.map((k) => `${k} ≈ ${r1(vals[k])}`).join('，')}`,
    fields: [{ name: 'A', label: '∠A（°）', display: '\\angle A', value: 90 - B }, ...unknown.map((k) => ({ name: k, label: `${k}（保留一位小数）`, display: k, value: r1(vals[k]), tol: 0.051 }))],
  };
}

/** 例 1 型：已知两边（含根号），解直角三角形 */
export function genSolveRightExact() {
  const ang = pickOne([30, 60]);
  const n = pickOne([2, 3, 5, 6]);
  // AC = √n, BC = √(3n) when A = 60
  const acSq = n;
  const bcSq = ang === 60 ? 3 * n : n / 3;
  if (!Number.isInteger(bcSq)) return genSolveRightExact();
  const [ka, ra] = simplifyRoot(acSq);
  const [kb, rb] = simplifyRoot(bcSq);
  const [kh, rh] = simplifyRoot(acSq + bcSq);
  const hyp = rh === 1 ? String(kh) : `${kh === 1 ? '' : kh}√${rh}`;
  const hypT = rh === 1 ? String(kh) : `${kh === 1 ? '' : kh}\\sqrt{${rh}}`;
  const t = (k, r) => (r === 1 ? String(k) : `${k === 1 ? '' : k}\\sqrt{${r}}`);
  return {
    prompt: `在 ${m('\\mathrm{Rt}\\triangle ABC')} 中，${m('\\angle C = 90^\\circ')}，${m(`AC = ${t(ka, ra)}`)}，${m(`BC = ${t(kb, rb)}`)}。解这个直角三角形。`,
    steps: [`${m(`\\tan A = \\dfrac{BC}{AC} = ${ang === 60 ? '\\sqrt3' : '\\dfrac{\\sqrt3}{3}'}`)}，${m(`\\angle A = ${ang}^\\circ`)}，${m(`\\angle B = ${90 - ang}^\\circ`)}。`, `${m(`AB = \\sqrt{AC^2 + BC^2} = \\sqrt{${acSq} + ${bcSq}} = ${hypT}`)}（也可以用 30° 角所对的直角边等于斜边的一半）。`],
    answer: `∠A = ${ang}°，∠B = ${90 - ang}°，AB = ${hyp}`,
    fields: [
      { name: 'A', label: '∠A（°）', display: '\\angle A', value: ang },
      { name: 'B', label: '∠B（°）', display: '\\angle B', value: 90 - ang },
      { name: 'c', label: 'AB', display: 'AB', type: 'expr', value: hyp, form: 'radical' },
    ],
  };
}

/* ---------------- 34.2.2 应用举例 ---------------- */

/** 仰角、俯角 */
export function genElevation() {
  if (Math.random() < 0.5) {
    const [al, be] = pickOne([
      [30, 60],
      [30, 45],
      [45, 60],
      [45, 30],
      [60, 30],
    ]);
    const d = pickOne([60, 90, 100, 120, 150, 200]);
    const up = d * tan(al);
    const down = d * tan(be);
    return {
      prompt: `从热气球 ${m('A')} 看一栋楼顶部 ${m('B')} 的仰角为 ${al}°，看这栋楼底部 ${m('C')} 的俯角为 ${be}°，热气球与楼的水平距离为 ${d} m。这栋楼有多高（结果取整数）？`,
      figure: <GeoFig width={Math.round(Math.min(240, 400 / (tan(al) + tan(be))))} points={{ A: [0, 2 * tan(be)], D: [2, 2 * tan(be)], B: [2, 2 * tan(be) + 2 * tan(al)], C: [2, 0] }} segments={['AB', 'AC', { s: 'AD', dash: true }, 'BC']} right={['A D C']} labelPos={{ A: 'w', D: 'e', B: 'ne', C: 'se' }} caption={`仰角 ∠BAD = ${al}°，俯角 ∠CAD = ${be}°`} />,
      steps: [`视线在水平线上方的角是仰角，下方的是俯角。在 ${m('\\mathrm{Rt}\\triangle ABD')} 中，${m(`BD = AD\\tan ${al}^\\circ = ${d}\\tan ${al}^\\circ \\approx ${num(up)}`)}。`, `在 ${m('\\mathrm{Rt}\\triangle ACD')} 中，${m(`CD = ${d}\\tan ${be}^\\circ \\approx ${num(down)}`)}。`, `${m(`BC = BD + CD \\approx ${Math.round(up + down)}`)}（m）。`],
      answer: `约 ${Math.round(up + down)} m`,
      fields: [{ name: 'h', label: '楼高（m，取整数）', display: 'BC', value: Math.round(up + down), tol: 1 }],
    };
  }
  const [al, be] = pickOne([
    [30, 60],
    [30, 45],
    [45, 60],
  ]);
  const d = pickOne([20, 30, 40, 50, 60, 100]);
  const h = d / (1 / tan(al) - 1 / tan(be));
  return {
    prompt: `在地面上 ${m('A')} 处测得塔顶 ${m('P')} 的仰角为 ${al}°，向塔前进 ${d} m 到达 ${m('B')} 处，测得塔顶的仰角为 ${be}°（${m('A, B')} 与塔底 ${m('Q')} 在同一直线上）。求塔高 ${m('PQ')}（保留小数点后一位）。`,
    figure: <GeoFig width={240} points={{ A: [0, 0], B: [2, 0], Q: [4.6, 0], P: [4.6, 2.6] }} segments={['AQ', 'PQ', 'AP', 'BP']} right={['P Q A']} labelPos={{ P: 'n' }} />,
    steps: [`设 ${m('PQ = h')}。${m(`AQ = \\dfrac{h}{\\tan ${al}^\\circ}`)}，${m(`BQ = \\dfrac{h}{\\tan ${be}^\\circ}`)}。`, `${m(`AQ - BQ = AB`)}：${m(`h\\left(\\dfrac{1}{\\tan ${al}^\\circ} - \\dfrac{1}{\\tan ${be}^\\circ}\\right) = ${d}`)}，${m(`h \\approx ${r1(h)}`)}（m）。`],
    answer: `约 ${r1(h)} m`,
    fields: [{ name: 'h', label: '塔高（m）', display: 'h', value: r1(h), tol: 0.11 }],
  };
}

/** 例 5 型：方位角；练习型：有无触礁危险 */
export function genBearing() {
  if (Math.random() < 0.55) {
    const t1 = pickOne([50, 55, 60, 65, 70]);
    const t2 = pickOne([30, 34, 40, 45]);
    const PA = pickOne([40, 60, 80, 100]);
    const PC = PA * sin(t1);
    const PB = PC / sin(t2);
    return {
      prompt: `一艘海轮位于灯塔 ${m('P')} 的北偏东 ${t1}° 方向、距离灯塔 ${PA} n mile 的 ${m('A')} 处，它沿正南方向航行一段时间后，到达位于灯塔 ${m('P')} 的南偏东 ${t2}° 方向上的 ${m('B')} 处。这时 ${m('B')} 处距离灯塔 ${m('P')} 有多远（结果取整数）？`,
      figure: <GeoFig width={200} points={{ P: [0, 0], C: [PC / 20, 0], A: [PC / 20, (PA * cos(t1)) / 20], B: [PC / 20, -PC / 20 / tan(t2)], N: [0, 2.5] }} segments={['PA', 'PB', 'AB', { s: 'PC', dash: true }, { s: 'P N', dash: true, color: '#8a9bb0' }]} right={['P C A']} hide={['N']} labelPos={{ P: 'w', C: 'e', A: 'ne', B: 'se' }} caption="虚线竖直向上是正北" />,
      steps: [`作 ${m('PC \\perp AB')} 于 ${m('C')}。${m(`\\angle APC = 90^\\circ - ${t1}^\\circ = ${90 - t1}^\\circ`)}，${m(`PC = PA\\cos ${90 - t1}^\\circ = ${PA}\\cos ${90 - t1}^\\circ \\approx ${num(PC, 3)}`)}。`, `在 ${m('\\mathrm{Rt}\\triangle BPC')} 中，${m(`\\angle B = ${t2}^\\circ`)}，${m(`PB = \\dfrac{PC}{\\sin ${t2}^\\circ} \\approx ${Math.round(PB)}`)}（n mile）。`],
      answer: `约 ${Math.round(PB)} n mile`,
      fields: [{ name: 'pb', label: 'PB（n mile，取整数）', display: 'PB', value: Math.round(PB), tol: 1 }],
    };
  }
  const s = pickOne([8, 10, 12, 16, 20]);
  const d = (s * Math.sqrt(3)) / 2;
  const R = pickOne([Math.floor(d) - 1, Math.floor(d), Math.ceil(d), Math.ceil(d) + 1]);
  const safe = d > R;
  return {
    prompt: `海中有一个小岛 ${m('A')}，它周围 ${R} n mile 内有暗礁。渔船由西向东航行，在 ${m('B')} 点测得小岛 ${m('A')} 在北偏东 60° 方向上，航行 ${s} n mile 到达 ${m('D')} 点，这时测得小岛 ${m('A')} 在北偏东 30° 方向上。如果渔船不改变航线继续向东航行，有没有触礁的危险？`,
    figure: <GeoFig width={220} points={{ B: [0, 0], D: [2, 0], A: [3, 1.73], E: [3, 0], F: [4.2, 0] }} segments={['BF', 'BA', 'DA', { s: 'AE', dash: true }]} right={['A E D']} labelPos={{ A: 'n', E: 's' }} />,
    steps: [`作 ${m('AE \\perp BD')} 的延长线于 ${m('E')}。${m('\\angle ABD = 30^\\circ')}，${m('\\angle ADE = 60^\\circ')}，所以 ${m('\\angle BAD = 30^\\circ = \\angle ABD')}，${m(`AD = BD = ${s}`)}。`, `${m(`AE = AD\\sin 60^\\circ = ${s}\\times\\dfrac{\\sqrt3}{2} = ${num(s / 2)}\\sqrt3 \\approx ${num(d)}`)}。`, `${m(`${num(d)} ${safe ? '>' : '<'} ${R}`)}，${safe ? '没有触礁危险' : '有触礁危险'}。`],
    answer: safe ? '没有危险' : '有危险',
    fields: [
      { name: 'd', label: '小岛到航线的距离（保留一位小数）', display: 'AE', value: r1(d), tol: 0.051 },
      { name: 'y', label: '有没有危险', type: 'choice', options: ['有危险', '没有危险'], value: safe ? '没有危险' : '有危险' },
    ],
  };
}

/** 坡度、坡角 */
export function genSlope() {
  const mm = pickOne([1, 1.5, 2, 2.5, 3]);
  const h = pickOne([4, 5, 6, 8, 10, 12]);
  const w = mm * h;
  const L = h * Math.sqrt(1 + mm * mm);
  const ang = (Math.atan(1 / mm) * 180) / Math.PI;
  return {
    prompt: `拦水坝的一个斜坡，坡面的铅直高度为 ${h} m，坡度 ${m(`i = 1 : ${mm}`)}（坡度是铅直高度与水平宽度的比）。求这个斜坡的水平宽度、坡长（保留一位小数）和坡角（保留一位小数）。`,
    figure: <GeoFig width={220} points={{ B: [0, 0], F: [Math.min(4, 4), 0], A: [4, 4 / mm] }} segments={['BF', 'FA', 'BA']} right={['B F A']} labelPos={{ A: 'ne', F: 'se' }} caption={`i = 1 : ${mm}`} />,
    steps: [`坡度 ${m('i = \\dfrac{h}{l} = \\tan\\alpha')}：${m(`\\dfrac{${h}}{l} = \\dfrac{1}{${mm}}`)}，水平宽度 ${m(`l = ${num(w)}`)} m。`, `坡长 ${m(`\\sqrt{${h}^2 + ${num(w)}^2} \\approx ${r1(L)}`)} m。`, `${m(`\\tan\\alpha = \\dfrac{1}{${mm}}`)}，用计算器得 ${m(`\\alpha \\approx ${r1(ang)}^\\circ`)}。坡度越大，坡越陡。`],
    answer: `${num(w)} m，${r1(L)} m，${r1(ang)}°`,
    fields: [
      { name: 'w', label: '水平宽度（m）', display: 'l', value: w },
      { name: 'L', label: '坡长（m）', display: 'AB', value: r1(L), tol: 0.051 },
      { name: 'a', label: '坡角（°）', display: '\\alpha', value: r1(ang), tol: 0.051 },
    ],
  };
}

export { fplain };
