import React from 'react';
import { randInt, pickOne } from '../mathRandom';
import { m, num } from '../examKit';
import { simplifyRoot } from '../g8a/ch23Generators';
import GeoFig from '../../GeoFig';
import { frac, ftex } from './util';

/** 第三十一章 圆 — randomized items for MixedPractice. */

const TRIPLES = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [9, 12, 15],
  [8, 15, 17],
  [12, 16, 20],
  [7, 24, 25],
];
const rad = (d) => (d * Math.PI) / 180;
const pol = (r, deg, c = [0, 0]) => [c[0] + r * Math.cos(rad(deg)), c[1] + r * Math.sin(rad(deg))];
const POS = ['圆内', '圆上', '圆外'];
const REL = ['相交', '相切', '相离'];

/** k·√r → [plain, tex] */
function rootStr(k, r) {
  if (r === 1) return [String(k), String(k)];
  return [`${k === 1 ? '' : k}√${r}`, `${k === 1 ? '' : k}\\sqrt{${r}}`];
}
/** √n simplified → [plain, tex] */
const sqrtStr = (n) => rootStr(...simplifyRoot(n));
/** coefficient·π → [plain, tex] */
function piStr(c) {
  const [p, q] = frac(c);
  const head = p === 1 ? '' : p === -1 ? '-' : String(p);
  if (q === 1) return [`${head}π`, `${head}\\pi`];
  return [`${p}π/${q}`, `\\dfrac{${p === 1 ? '' : p}\\pi}{${q}}`];
}

/** A circle figure with points placed by polar angle (degrees). */
function circleFig({ R = 3, pts = {}, segments = [], right = [], arcs = [], extra = {}, width = 210, labelPos = {}, hide = [] }) {
  const points = { O: [0, 0], ...extra };
  Object.entries(pts).forEach(([n, deg]) => (points[n] = pol(R, deg)));
  return <GeoFig width={width} points={points} circles={[{ c: 'O', r: R }]} segments={segments} right={right} arcs={arcs} labelPos={labelPos} hide={hide} />;
}

/* ---------------- 31.1 圆的有关性质 ---------------- */

/** 垂径定理：半径、弦、弦心距知二求一 */
export function genChord() {
  const [d0, h0, r0] = pickOne(TRIPLES.slice(0, 5));
  const s = pickOne([1, 1, 2]);
  const [d, half, r] = Math.random() < 0.5 ? [d0 * s, h0 * s, r0 * s] : [h0 * s, d0 * s, r0 * s];
  const ask = randInt(0, 3);
  const fig = (
    <GeoFig
      width={200}
      points={{ O: [0, 0], A: [-half, -d], B: [half, -d], M: [0, -d] }}
      circles={[{ c: 'O', r }]}
      segments={['AB', 'OA', { s: 'OM', dash: true }]}
      right={['OMB']}
      labelPos={{ M: 's', O: 'n' }}
    />
  );
  const base = `${m('OM \\perp AB')}，垂足为 ${m('M')}。由垂径定理 ${m('AM = BM = \\dfrac{1}{2}AB')}，在 ${m('\\mathrm{Rt}\\triangle OAM')} 中 ${m('OA^2 = OM^2 + AM^2')}。`;
  if (ask === 0)
    return {
      prompt: `⊙${m('O')} 的半径为 ${r}，弦 ${m('AB')} 的长为 ${2 * half}，求圆心 ${m('O')} 到 ${m('AB')} 的距离。`,
      figure: fig,
      steps: [base, `${m(`AM = ${half}`)}，${m(`OM = \\sqrt{${r}^2 - ${half}^2} = ${d}`)}。`],
      answer: String(d),
      fields: [{ name: 'd', label: '距离 OM', display: 'OM', value: d }],
    };
  if (ask === 1)
    return {
      prompt: `⊙${m('O')} 的半径为 ${r}，圆心 ${m('O')} 到弦 ${m('AB')} 的距离为 ${d}，求弦 ${m('AB')} 的长。`,
      figure: fig,
      steps: [base, `${m(`AM = \\sqrt{${r}^2 - ${d}^2} = ${half}`)}，${m(`AB = 2AM = ${2 * half}`)}。`],
      answer: String(2 * half),
      fields: [{ name: 'ab', label: 'AB', display: 'AB', value: 2 * half }],
    };
  if (ask === 2)
    return {
      prompt: `⊙${m('O')} 中，弦 ${m('AB')} 的长为 ${2 * half}，圆心 ${m('O')} 到 ${m('AB')} 的距离为 ${d}，求⊙${m('O')} 的半径。`,
      figure: fig,
      steps: [base, `${m(`OA = \\sqrt{${d}^2 + ${half}^2} = ${r}`)}。`],
      answer: String(r),
      fields: [{ name: 'r', label: '半径', display: 'r', value: r }],
    };
  // 复习题型：直径 CD ⊥ AB，OM : OC = d : r
  const g = [d, r].reduce((a, b) => (b ? (a % b === 0 ? b : a) : a));
  return {
    prompt: `⊙${m('O')} 的直径 ${m(`CD = ${2 * r}`)}，${m('AB')} 是弦，${m('AB \\perp CD')}，垂足为 ${m('M')}，${m(`OM : OC = ${d / g} : ${r / g}`)}。求 ${m('AB')} 的长。`,
    figure: (
      <GeoFig
        width={200}
        points={{ O: [0, 0], A: [-half, -d], B: [half, -d], M: [0, -d], C: [0, -r], D: [0, r] }}
        circles={[{ c: 'O', r }]}
        segments={['AB', 'CD', 'OA']}
        right={['OMB']}
        labelPos={{ M: 'se', O: 'e', C: 's', D: 'n' }}
      />
    ),
    steps: [`${m(`OC = ${r}`)}，${m(`OM = ${r}\\times\\dfrac{${d / g}}{${r / g}} = ${d}`)}。`, base, `${m(`AM = \\sqrt{${r}^2 - ${d}^2} = ${half}`)}，${m(`AB = ${2 * half}`)}。`],
    answer: String(2 * half),
    fields: [{ name: 'ab', label: 'AB', display: 'AB', value: 2 * half }],
  };
}

/** 例 2 型：圆弧形拱桥求半径 */
export function genArchRadius() {
  const [a, b, c] = pickOne(TRIPLES.slice(0, 5));
  const s = pickOne([1, 2, 3]);
  const flip = Math.random() < 0.5;
  const half = (flip ? a : b) * s;
  const d = (flip ? b : a) * s;
  const R = c * s;
  const h = R - d;
  return {
    prompt: `一座桥的主桥拱是圆弧形，跨度（弧所对的弦长）为 ${2 * half} m，拱高（弧的中点到弦的距离）为 ${h} m。求主桥拱的半径。`,
    figure: (
      <GeoFig
        width={240}
        points={{ O: [0, 0], A: [-half, d], B: [half, d], D: [0, d], C: [0, R] }}
        circles={[{ c: 'O', r: R, dash: true, color: '#8a9bb0' }]}
        segments={['AB', 'OA', { s: 'OC', dash: true }]}
        right={['ODB']}
        labelPos={{ D: 'se', C: 'n', O: 's' }}
      />
    ),
    steps: [
      `设半径为 ${m('R')}。过圆心作 ${m('OC \\perp AB')}，由垂径定理 ${m(`AD = \\dfrac{1}{2}AB = ${half}`)}，${m(`CD = ${h}`)} 是拱高，${m(`OD = R - ${h}`)}。`,
      `${m(`R^2 = ${half}^2 + (R - ${h})^2`)}，${m(`${2 * h}R = ${half * half} + ${h * h}`)}，${m(`R = ${R}`)}（m）。`,
    ],
    answer: `${R} m`,
    fields: [{ name: 'R', label: '半径（m）', display: 'R', value: R }],
  };
}

/** 弧、弦、圆心角 */
export function genCentralAngle() {
  const a = pickOne([30, 36, 40, 45, 50, 60]);
  const fig = circleFig({ pts: { A: 200, B: 200 - a, C: 200 - 2 * a, D: 200 - 3 * a }, segments: ['OA', 'OB', 'OC', 'OD', 'AB', 'BC', 'CD'] });
  return {
    prompt: `如图，⊙${m('O')} 中 ${m('\\overset{\\frown}{AB} = \\overset{\\frown}{BC} = \\overset{\\frown}{CD}')}，${m(`\\angle AOB = ${a}^\\circ`)}。求 ${m('\\angle OAB')} 和 ${m('\\angle AOD')}；弦 ${m('AB')} 与 ${m('CD')} 相等吗？`,
    figure: fig,
    steps: [
      `${m('OA = OB')}，${m(`\\angle OAB = \\dfrac{180^\\circ - ${a}^\\circ}{2} = ${num((180 - a) / 2)}^\\circ`)}。`,
      `同圆中相等的弧所对的圆心角相等：${m(`\\angle BOC = \\angle COD = ${a}^\\circ`)}，${m(`\\angle AOD = 3\\times ${a}^\\circ = ${3 * a}^\\circ`)}。`,
      `相等的弧所对的弦也相等：${m('AB = CD')}。`,
    ],
    answer: `∠OAB = ${num((180 - a) / 2)}°，∠AOD = ${3 * a}°，相等`,
    fields: [
      { name: 'b', label: '∠OAB（°）', display: '\\angle OAB', value: (180 - a) / 2 },
      { name: 'd', label: '∠AOD（°）', display: '\\angle AOD', value: 3 * a },
      { name: 'e', label: 'AB 与 CD', type: 'choice', options: ['相等', '不相等'], value: '相等' },
    ],
  };
}

/** 圆周角定理 */
export function genInscribedAngle() {
  const a = pickOne([40, 50, 60, 70, 80, 100, 110, 120, 130, 140]);
  const major = Math.random() < 0.6;
  const fromCentral = Math.random() < 0.6;
  const C = major ? 90 + randInt(-35, 35) : 270;
  const ins = major ? a / 2 : 180 - a / 2;
  const fig = circleFig({ pts: { A: 270 - a / 2, B: 270 + a / 2, C }, segments: ['OA', 'OB', 'CA', 'CB'], labelPos: major ? {} : { C: 's', O: 'n' } });
  const where = major ? '优弧' : '劣弧';
  if (fromCentral)
    return {
      prompt: `如图，${m('A, B, C')} 是⊙${m('O')} 上的点，点 ${m('C')} 在${where} ${m('AB')} 上，${m(`\\angle AOB = ${a}^\\circ`)}。求 ${m('\\angle ACB')} 和 ${m('\\angle OAB')}。`,
      figure: fig,
      steps: [
        major
          ? `${m('\\angle ACB')} 与 ${m('\\angle AOB')} 对着同一条劣弧 ${m('AB')}：${m(`\\angle ACB = \\dfrac{1}{2}\\angle AOB = ${num(ins)}^\\circ`)}。`
          : `${m('C')} 在劣弧上，${m('\\angle ACB')} 对的是优弧 ${m('AB')}，优弧所对圆心角为 ${m(`360^\\circ - ${a}^\\circ = ${360 - a}^\\circ`)}：${m(`\\angle ACB = \\dfrac{1}{2}\\times ${360 - a}^\\circ = ${num(ins)}^\\circ`)}。`,
        `${m('OA = OB')}：${m(`\\angle OAB = \\dfrac{180^\\circ - ${a}^\\circ}{2} = ${num((180 - a) / 2)}^\\circ`)}。`,
      ],
      answer: `∠ACB = ${num(ins)}°，∠OAB = ${num((180 - a) / 2)}°`,
      fields: [
        { name: 'c', label: '∠ACB（°）', display: '\\angle ACB', value: ins },
        { name: 'o', label: '∠OAB（°）', display: '\\angle OAB', value: (180 - a) / 2 },
      ],
    };
  return {
    prompt: `如图，${m('A, B, C')} 是⊙${m('O')} 上的点，点 ${m('C')} 在${where} ${m('AB')} 上，${m(`\\angle ACB = ${num(ins)}^\\circ`)}。求 ${m('\\angle AOB')}（小于平角的那个）。`,
    figure: fig,
    steps: major
      ? [`同弧所对的圆周角等于圆心角的一半：${m(`\\angle AOB = 2\\angle ACB = ${a}^\\circ`)}。`]
      : [`${m('\\angle ACB')} 对的是优弧，优弧所对的圆心角是 ${m(`2\\times ${num(ins)}^\\circ = ${360 - a}^\\circ`)}。`, `${m(`\\angle AOB = 360^\\circ - ${360 - a}^\\circ = ${a}^\\circ`)}。`],
    answer: `${a}°`,
    fields: [{ name: 'o', label: '∠AOB（°）', display: '\\angle AOB', value: a }],
  };
}

/** 例 4 型：直径所对的圆周角是直角 */
export function genDiameterAngle() {
  const [a, b, c] = pickOne(TRIPLES.slice(0, 4));
  const s = pickOne([1, 2]);
  const [AC, BC, AB] = Math.random() < 0.5 ? [a * s, b * s, c * s] : [b * s, a * s, c * s];
  const [kk, rr] = simplifyRoot(2 * AB * AB);
  // AD = AB/√2 = √(AB²/2) = √(2AB²)/2
  const k2 = kk % 2 === 0 ? kk / 2 : kk;
  const ad = rr === 1 ? [String(kk / 2), String(kk / 2)] : kk % 2 === 0 ? rootStr(k2, rr) : [`${kk}√${rr}/2`, `\\dfrac{${kk}\\sqrt{${rr}}}{2}`];
  const angC = (Math.acos(AC / AB) * 180) / Math.PI; // ∠A
  return {
    prompt: `如图，⊙${m('O')} 的直径 ${m(`AB = ${AB}`)}，弦 ${m(`AC = ${AC}`)}，${m('\\angle ACB')} 的平分线交⊙${m('O')} 于点 ${m('D')}。求 ${m('BC')}、${m('AD')} 的长。`,
    figure: circleFig({ pts: { A: 180, B: 0, C: 2 * angC, D: -90 }, segments: ['AB', 'AC', 'BC', 'CD', 'AD', 'BD'], labelPos: { O: 'n' } }),
    steps: [
      `${m('AB')} 是直径，所以 ${m('\\angle ACB = \\angle ADB = 90^\\circ')}。`,
      `${m(`BC = \\sqrt{${AB}^2 - ${AC}^2} = ${BC}`)}。`,
      `${m('CD')} 平分 ${m('\\angle ACB')}：${m('\\angle ACD = \\angle BCD')}，所以 ${m('\\overset{\\frown}{AD} = \\overset{\\frown}{BD}')}，${m('AD = BD')}。`,
      `在等腰 ${m('\\mathrm{Rt}\\triangle ABD')} 中 ${m(`AD = \\dfrac{\\sqrt 2}{2}AB = ${ad[1]}`)}。`,
    ],
    answer: `BC = ${BC}，AD = ${ad[0]}`,
    fields: [
      { name: 'bc', label: 'BC', display: 'BC', value: BC },
      { name: 'ad', label: 'AD', display: 'AD', type: 'expr', value: ad[0], form: 'radical', placeholder: '如 5√2' },
    ],
  };
}

/** 圆内接四边形 */
export function genCyclicQuad() {
  const kind = randInt(0, 1);
  if (kind === 0) {
    const B = pickOne([70, 80, 95, 100, 105, 110, 115, 120, 125]);
    return {
      prompt: `四边形 ${m('ABCD')} 内接于⊙${m('O')}，${m('E')} 为 ${m('CD')} 延长线上一点。若 ${m(`\\angle B = ${B}^\\circ`)}，求 ${m('\\angle ADC')} 和 ${m('\\angle ADE')}。`,
      figure: circleFig({ pts: { A: 140, B: 210, C: 300, D: 40 }, extra: { E: pol(3, 40).map((v, i) => v + (pol(3, 40)[i] - pol(3, 300)[i]) * 0.45) }, segments: ['AB', 'BC', 'CD', 'DA', 'DE'], hide: ['O'] }),
      steps: [`圆内接四边形的对角互补：${m(`\\angle ADC = 180^\\circ - \\angle B = ${180 - B}^\\circ`)}。`, `${m('\\angle ADE')} 与 ${m('\\angle ADC')} 互为邻补角：${m(`\\angle ADE = 180^\\circ - ${180 - B}^\\circ = ${B}^\\circ`)}，恰好等于 ${m('\\angle B')}（圆内接四边形的外角等于内对角）。`],
      answer: `∠ADC = ${180 - B}°，∠ADE = ${B}°`,
      fields: [
        { name: 'd', label: '∠ADC（°）', display: '\\angle ADC', value: 180 - B },
        { name: 'e', label: '∠ADE（°）', display: '\\angle ADE', value: B },
      ],
    };
  }
  const t = pickOne([80, 100, 110, 120, 130, 140, 150, 160]);
  return {
    prompt: `四边形 ${m('ABCD')} 内接于⊙${m('O')}，${m(`\\angle BOD = ${t}^\\circ`)}（${m('A')} 在优弧 ${m('BD')} 上）。求 ${m('\\angle A')} 和 ${m('\\angle C')}。`,
    figure: circleFig({ pts: { A: 90, B: 270 - t / 2 - 0, C: 270, D: 270 + t / 2 }, segments: ['AB', 'BC', 'CD', 'DA', { s: 'OB', dash: true }, { s: 'OD', dash: true }], labelPos: { O: 'n', C: 's' } }),
    steps: [`${m('\\angle A')} 与 ${m('\\angle BOD')} 对同一条劣弧 ${m('BD')}：${m(`\\angle A = \\dfrac{1}{2}\\times ${t}^\\circ = ${t / 2}^\\circ`)}。`, `对角互补：${m(`\\angle C = 180^\\circ - ${t / 2}^\\circ = ${180 - t / 2}^\\circ`)}。`],
    answer: `∠A = ${t / 2}°，∠C = ${180 - t / 2}°`,
    fields: [
      { name: 'a', label: '∠A（°）', display: '\\angle A', value: t / 2 },
      { name: 'c', label: '∠C（°）', display: '\\angle C', value: 180 - t / 2 },
    ],
  };
}

/* ---------------- 31.2 点、直线和圆的位置关系 ---------------- */

/** 点和圆：d 与 r 比较 */
export function genPointCircle() {
  const [a, b, c] = pickOne(TRIPLES.slice(0, 4));
  const r = pickOne([a, b, c, a + 1, b - 1, c + 1, (a + b) / 2, c - 1].filter((v) => v > 0));
  const where = (d) => (d < r ? '圆内' : d === r ? '圆上' : '圆外');
  return {
    prompt: `矩形 ${m('ABCD')} 中 ${m(`AB = ${a}`)}，${m(`AD = ${b}`)}。以点 ${m('A')} 为圆心、${num(r)} 为半径作⊙${m('A')}，点 ${m('B')}、${m('C')}、${m('D')} 分别在⊙${m('A')} 的什么位置？`,
    figure: <GeoFig width={210} points={{ A: [0, 0], B: [a, 0], C: [a, b], D: [0, b] }} circles={[{ c: 'A', r, dash: true, color: '#e0245e' }]} segments={['AB', 'BC', 'CD', 'DA', { s: 'AC', dash: true }]} labelPos={{ A: 'sw', B: 'se', C: 'ne', D: 'nw' }} />,
    steps: [`比较各点到圆心的距离 ${m('d')} 与半径 ${m(`r = ${num(r)}`)}：${m('d < r')} 在圆内，${m('d = r')} 在圆上，${m('d > r')} 在圆外。`, `${m(`AB = ${a}`)}，${m(`AD = ${b}`)}，${m(`AC = \\sqrt{${a}^2 + ${b}^2} = ${c}`)}。`, `B 在${where(a)}，C 在${where(c)}，D 在${where(b)}。`],
    answer: `B ${where(a)}，C ${where(c)}，D ${where(b)}`,
    fields: [
      { name: 'b', label: '点 B', type: 'choice', options: POS, value: where(a) },
      { name: 'c', label: '点 C', type: 'choice', options: POS, value: where(c) },
      { name: 'd', label: '点 D', type: 'choice', options: POS, value: where(b) },
    ],
  };
}

/** 三角形的外接圆半径 */
export function genCircumradius() {
  if (Math.random() < 0.6) {
    const [a, b, c] = pickOne(TRIPLES);
    return {
      prompt: `${m('\\mathrm{Rt}\\triangle ABC')} 中，${m('\\angle C = 90^\\circ')}，${m(`AC = ${a}`)}，${m(`BC = ${b}`)}。求它的外接圆的半径，并说出外心的位置。`,
      steps: [`${m('\\angle C = 90^\\circ')}，斜边 ${m('AB')} 是外接圆的直径（90° 的圆周角所对的弦是直径）。`, `${m(`AB = \\sqrt{${a}^2 + ${b}^2} = ${c}`)}，${m(`R = ${num(c / 2)}`)}。外心是斜边 ${m('AB')} 的中点。`],
      answer: `R = ${num(c / 2)}，外心在斜边中点`,
      fields: [
        { name: 'R', label: '外接圆半径', display: 'R', value: c / 2 },
        { name: 'w', label: '外心位置', type: 'choice', options: ['斜边中点', '直角顶点', '三角形内部', '三角形外部'], value: '斜边中点' },
      ],
    };
  }
  const a = randInt(2, 9) * 3;
  const [p, t] = [`${a / 3}√3`, `${a / 3}\\sqrt{3}`];
  return {
    prompt: `等边三角形的边长为 ${a}，求它的外接圆半径。`,
    figure: <GeoFig width={180} points={{ A: [0, 2], B: pol(2, 210), C: pol(2, 330), O: [0, 0] }} circles={[{ c: 'O', r: 2, dash: true, color: '#8a9bb0' }]} segments={['AB', 'BC', 'CA', 'OB', { s: 'O A', dash: true }]} labelPos={{ O: 'e' }} />,
    steps: [`外心是三边垂直平分线的交点；等边三角形中它也是重心，把中线分成 2 : 1。`, `中线（高）长 ${m(`\\dfrac{\\sqrt 3}{2}\\times ${a}`)}，${m(`R = \\dfrac{2}{3}\\times\\dfrac{\\sqrt 3}{2}\\times ${a} = \\dfrac{\\sqrt 3}{3}\\times ${a} = ${t}`)}。`],
    answer: `R = ${p}`,
    fields: [{ name: 'R', label: '外接圆半径', display: 'R', type: 'expr', value: p, form: 'radical' }],
  };
}

/** 直线和圆：d 与 r 比较（Rt△ 斜边上的高） */
export function genLineCircle() {
  const [a, b, c] = pickOne(TRIPLES.slice(0, 4));
  const d = (a * b) / c;
  const exact = Math.abs(d * 100 - Math.round(d * 100)) < 1e-9;
  const r = pickOne([...(exact ? [d, d] : []), Math.floor(d), Math.ceil(d) + (Number.isInteger(d) ? 1 : 0), Math.round(d - 1)].filter((v) => v > 0));
  const rel = r > d ? '相交' : r === d ? '相切' : '相离';
  return {
    prompt: `${m('\\mathrm{Rt}\\triangle ABC')} 中，${m('\\angle C = 90^\\circ')}，${m(`AC = ${a}`)}，${m(`BC = ${b}`)}。以 ${m('C')} 为圆心、${num(r)} 为半径的圆与直线 ${m('AB')} 有怎样的位置关系？有几个公共点？`,
    figure: <GeoFig width={220} points={{ C: [0, 0], A: [0, a], B: [b, 0], D: [(b * a * a) / (c * c), (a * b * b) / (c * c)] }} circles={[{ c: 'C', r, dash: true, color: '#e0245e' }]} segments={['AB', 'BC', 'CA', { s: 'CD', dash: true }]} right={['ACB', 'CDB']} labelPos={{ C: 'sw', D: 'ne' }} />,
    steps: [`作 ${m('CD \\perp AB')}，${m('d = CD')}。${m(`AB = ${c}`)}，由面积 ${m('AC\\cdot BC = AB\\cdot CD')}：${m(`d = \\dfrac{${a}\\times ${b}}{${c}} = ${num(d)}`)}。`, `${m(`r = ${num(r)}`)}，${m(`d ${d < r ? '<' : d === r ? '=' : '>'} r`)}：${rel}，${rel === '相交' ? '两' : rel === '相切' ? '一' : '没有'}${rel === '相离' ? '' : '个'}公共点。`],
    answer: `${rel}，${rel === '相交' ? 2 : rel === '相切' ? 1 : 0} 个`,
    fields: [
      { name: 'd', label: '圆心到 AB 的距离', display: 'd', value: d },
      { name: 'rel', label: '位置关系', type: 'choice', options: REL, value: rel },
      { name: 'n', label: '公共点个数', type: 'choice', options: ['0', '1', '2'], value: String(rel === '相交' ? 2 : rel === '相切' ? 1 : 0) },
    ],
  };
}

/** 切线长定理 */
export function genTangentLength() {
  if (Math.random() < 0.5) {
    const [a, b, c] = pickOne(TRIPLES.slice(0, 5));
    const [r, PA] = Math.random() < 0.5 ? [a, b] : [b, a];
    const ang = (Math.asin(r / c) * 180) / Math.PI;
    return {
      prompt: `${m('PA')}、${m('PB')} 是⊙${m('O')} 的切线，${m('A')}、${m('B')} 为切点。⊙${m('O')} 的半径为 ${r}，${m(`OP = ${c}`)}。求切线长 ${m('PA')}，并说明 ${m('PB')} 等于多少。`,
      figure: <GeoFig width={240} points={{ O: [0, 0], P: [c, 0], A: pol(r, 90 - ang), B: pol(r, -(90 - ang)) }} circles={[{ c: 'O', r }]} segments={['PA', 'PB', 'OA', 'OB', { s: 'OP', dash: true }]} right={['OAP']} />,
      steps: [`切线垂直于过切点的半径：${m('OA \\perp PA')}。`, `${m(`PA = \\sqrt{OP^2 - OA^2} = \\sqrt{${c}^2 - ${r}^2} = ${PA}`)}。`, `切线长定理：${m(`PB = PA = ${PA}`)}。`],
      answer: `PA = PB = ${PA}`,
      fields: [
        { name: 'pa', label: 'PA', display: 'PA', value: PA },
        { name: 'pb', label: 'PB', display: 'PB', value: PA },
      ],
    };
  }
  const t = pickOne([40, 50, 60, 70, 80, 90, 100]);
  const half = (180 - t) / 2;
  const R = 2;
  const OP = R / Math.sin(rad(t / 2));
  return {
    prompt: `${m('PA')}、${m('PB')} 是⊙${m('O')} 的切线，${m('A')}、${m('B')} 为切点，${m(`\\angle APB = ${t}^\\circ`)}。求 ${m('\\angle AOB')} 和 ${m('\\angle PAB')}。`,
    figure: <GeoFig width={240} points={{ O: [0, 0], P: [OP, 0], A: pol(R, 90 - t / 2), B: pol(R, -(90 - t / 2)) }} circles={[{ c: 'O', r: R }]} segments={['PA', 'PB', 'OA', 'OB', 'AB']} right={['OAP', 'OBP']} />,
    steps: [`${m('OA \\perp PA')}，${m('OB \\perp PB')}，四边形 ${m('OAPB')} 内角和 360°：${m(`\\angle AOB = 360^\\circ - 90^\\circ - 90^\\circ - ${t}^\\circ = ${180 - t}^\\circ`)}。`, `${m('PA = PB')}，${m(`\\angle PAB = \\dfrac{180^\\circ - ${t}^\\circ}{2} = ${num(half)}^\\circ`)}。`],
    answer: `∠AOB = ${180 - t}°，∠PAB = ${num(half)}°`,
    fields: [
      { name: 'o', label: '∠AOB（°）', display: '\\angle AOB', value: 180 - t },
      { name: 'p', label: '∠PAB（°）', display: '\\angle PAB', value: half },
    ],
  };
}

/** 例 2 型：内切圆与切线长 */
export function genIncircleSegments() {
  for (;;) {
    const x = randInt(2, 9);
    const y = randInt(2, 9);
    const z = randInt(2, 9);
    const AB = x + y;
    const BC = y + z;
    const CA = z + x;
    if (new Set([AB, BC, CA]).size < 3) continue;
    return {
      prompt: `${m('\\triangle ABC')} 的内切圆⊙${m('O')} 与 ${m('BC')}、${m('CA')}、${m('AB')} 分别相切于点 ${m('D')}、${m('E')}、${m('F')}，且 ${m(`AB = ${AB}`)}，${m(`BC = ${BC}`)}，${m(`CA = ${CA}`)}。求 ${m('AF')}、${m('BD')}、${m('CE')} 的长。`,
      steps: [
        `切线长定理：${m('AF = AE')}，${m('BD = BF')}，${m('CD = CE')}。设 ${m('AF = x')}。`,
        `${m(`BD = BF = ${AB} - x`)}，${m(`CD = CE = ${CA} - x`)}；由 ${m('BD + CD = BC')}：${m(`(${AB} - x) + (${CA} - x) = ${BC}`)}，${m(`x = ${x}`)}。`,
        `${m(`AF = ${x}`)}，${m(`BD = ${y}`)}，${m(`CE = ${z}`)}。（规律：${m('AF = \\dfrac{AB + AC - BC}{2}')}）`,
      ],
      answer: `AF = ${x}，BD = ${y}，CE = ${z}`,
      fields: [
        { name: 'af', label: 'AF', display: 'AF', value: x },
        { name: 'bd', label: 'BD', display: 'BD', value: y },
        { name: 'ce', label: 'CE', display: 'CE', value: z },
      ],
    };
  }
}

/** 内切圆半径、内心角 */
export function genIncircle() {
  if (Math.random() < 0.5) {
    const [a, b, c] = pickOne(TRIPLES);
    const r = (a + b - c) / 2;
    return {
      prompt: `${m('\\mathrm{Rt}\\triangle ABC')} 中，${m('\\angle C = 90^\\circ')}，${m(`AC = ${a}`)}，${m(`BC = ${b}`)}。求它的内切圆半径 ${m('r')}。`,
      steps: [
        `${m(`AB = ${c}`)}。连接内心 ${m('O')} 与三个顶点，把三角形分成三个以 ${m('r')} 为高的小三角形：${m('S = \\dfrac{1}{2}r(AB + BC + CA)')}。`,
        `${m(`\\dfrac{1}{2}\\times ${a}\\times ${b} = \\dfrac{1}{2}r\\times ${a + b + c}`)}，${m(`r = \\dfrac{${a * b}}{${a + b + c}} = ${num(r)}`)}。`,
        `（直角三角形还有 ${m('r = \\dfrac{a + b - c}{2}')}）`,
      ],
      answer: `r = ${num(r)}`,
      fields: [{ name: 'r', label: '内切圆半径', display: 'r', value: r }],
    };
  }
  const B = pickOne([40, 50, 60, 70, 80]);
  const C = pickOne([30, 40, 50, 60, 70, 75].filter((v) => v + B < 170));
  return {
    prompt: `${m('\\triangle ABC')} 中，${m(`\\angle ABC = ${B}^\\circ`)}，${m(`\\angle ACB = ${C}^\\circ`)}，点 ${m('O')} 是 ${m('\\triangle ABC')} 的内心。求 ${m('\\angle BOC')}。`,
    steps: [`内心是三条角平分线的交点：${m(`\\angle OBC = ${num(B / 2)}^\\circ`)}，${m(`\\angle OCB = ${num(C / 2)}^\\circ`)}。`, `${m(`\\angle BOC = 180^\\circ - ${num(B / 2)}^\\circ - ${num(C / 2)}^\\circ = ${num(180 - (B + C) / 2)}^\\circ`)}。（也等于 ${m('90^\\circ + \\dfrac{1}{2}\\angle A')}）`],
    answer: `${num(180 - (B + C) / 2)}°`,
    fields: [{ name: 'o', label: '∠BOC（°）', display: '\\angle BOC', value: 180 - (B + C) / 2 }],
  };
}

/* ---------------- 31.3 正多边形和圆 ---------------- */

/** 正 n 边形的中心角、内角 */
export function genRegularAngles() {
  const n = pickOne([5, 6, 8, 9, 10, 12, 15, 18, 20]);
  return {
    prompt: `求正 ${n} 边形的中心角、每个内角和每个外角的度数。`,
    steps: [`中心角 ${m(`\\dfrac{360^\\circ}{${n}} = ${num(360 / n)}^\\circ`)}；外角也是 ${m(`\\dfrac{360^\\circ}{${n}} = ${num(360 / n)}^\\circ`)}（正多边形的中心角等于外角）。`, `内角 ${m(`180^\\circ - ${num(360 / n)}^\\circ = ${num(180 - 360 / n)}^\\circ`)}（或 ${m(`\\dfrac{(${n} - 2)\\times 180^\\circ}{${n}}`)}）。`],
    answer: `中心角 ${num(360 / n)}°，内角 ${num(180 - 360 / n)}°，外角 ${num(360 / n)}°`,
    fields: [
      { name: 'c', label: '中心角（°）', display: '\\alpha', value: 360 / n },
      { name: 'i', label: '内角（°）', display: '\\beta', value: 180 - 360 / n },
      { name: 'e', label: '外角（°）', display: '\\gamma', value: 360 / n },
    ],
  };
}

/** 例型：正三 / 四 / 六边形的边长、边心距、面积 */
export function genRegularPolygon() {
  const n = pickOne([3, 4, 6, 6]);
  const R = randInt(1, 5) * 2;
  const h = R / 2;
  let side;
  let apo;
  let area;
  let steps;
  if (n === 6) {
    side = [String(R), String(R)];
    apo = rootStr(h, 3);
    area = rootStr((3 * R * R) / 2, 3);
    steps = [`中心角 60°，${m('\\triangle OBC')} 是等边三角形，边长 ${m(`a = R = ${R}`)}。`, `边心距 ${m(`r = \\sqrt{${R}^2 - ${h}^2} = ${apo[1]}`)}。`, `${m(`S = \\dfrac{1}{2}\\times 6a\\times r = \\dfrac{1}{2}\\times ${6 * R}\\times ${apo[1]} = ${area[1]}`)}。`];
  } else if (n === 4) {
    side = rootStr(R, 2);
    apo = rootStr(h, 2);
    area = [String(2 * R * R), String(2 * R * R)];
    steps = [`中心角 90°，${m(`a = \\sqrt{R^2 + R^2} = ${side[1]}`)}。`, `边心距 ${m(`r = \\dfrac{a}{2} = ${apo[1]}`)}。`, `${m(`S = a^2 = ${2 * R * R}`)}。`];
  } else {
    side = rootStr(R, 3);
    apo = [String(h), String(h)];
    area = rootStr((3 * R * R) / 4, 3);
    steps = [`中心角 120°，边心距所对的角 60°，边心距 ${m(`r = \\dfrac{R}{2} = ${h}`)}。`, `半边长 ${m(`\\sqrt{${R}^2 - ${h}^2} = ${rootStr(h, 3)[1]}`)}，${m(`a = ${side[1]}`)}。`, `${m(`S = \\dfrac{1}{2}\\times 3a\\times r = ${area[1]}`)}。`];
  }
  const name = { 3: '正三角形', 4: '正方形', 6: '正六边形' }[n];
  return {
    prompt: `${n === 6 ? `一个亭子的地基是半径为 ${R} m 的${name}` : `半径为 ${R} 的圆内接${name}`}。求它的边长、边心距和面积。`,
    figure: (
      <GeoFig
        width={180}
        points={{ O: [0, 0], ...Object.fromEntries(Array.from({ length: n }, (_, i) => [`V_${i}`, pol(3, 90 + (360 * i) / n)])), P: pol(3 * Math.cos(Math.PI / n), 90 + 180 / n) }}
        hide={[...Array.from({ length: n }, (_, i) => `V_${i}`)]}
        circles={[{ c: 'O', r: 3, dash: true, color: '#8a9bb0' }]}
        polygons={[{ pts: Array.from({ length: n }, (_, i) => `V_${i}`) }]}
        segments={[{ s: ['O', 'V_0'], color: '#e0245e' }, { s: ['O', 'P'], dash: true }]}
        right={[['O', 'P', 'V_0']]}
        labelPos={{ O: 's' }}
      />
    ),
    steps,
    answer: `边长 ${side[0]}，边心距 ${apo[0]}，面积 ${area[0]}`,
    fields: [
      { name: 'a', label: '边长', display: 'a', type: 'expr', value: side[0], form: 'radical' },
      { name: 'r', label: '边心距', display: 'r', type: 'expr', value: apo[0], form: 'radical' },
      { name: 'S', label: '面积', display: 'S', type: 'expr', value: area[0], form: 'radical' },
    ],
  };
}

/* ---------------- 31.4 弧长和扇形面积 ---------------- */

const piField = (name, label, display, c) => ({ name, label, display, type: 'expr', value: piStr(c)[0], placeholder: '如 6π' });

/** 弧长、扇形面积 */
export function genArcSector() {
  const n = pickOne([30, 45, 60, 72, 90, 120, 135, 150, 240, 270]);
  const R = pickOne([2, 3, 4, 6, 8, 9, 10, 12]);
  const l = (n * R) / 180;
  const S = (n * R * R) / 360;
  return {
    prompt: `扇形的圆心角为 ${n}°，半径为 ${R}。求它的弧长和面积（结果保留 ${m('\\pi')}）。`,
    figure: (
      <GeoFig
        width={160}
        points={{ O: [0, 0], A: [R, 0], B: pol(R, n), ...Object.fromEntries(Array.from({ length: 31 }, (_, i) => [`Q_${i}`, pol(R, (n * i) / 30)])) }}
        hide={Array.from({ length: 31 }, (_, i) => `Q_${i}`)}
        polygons={[{ pts: ['O', ...Array.from({ length: 31 }, (_, i) => `Q_${i}`)], fill: 'rgba(224,36,94,0.12)', color: '#e0245e' }]}
        circles={[{ c: 'O', r: R, dash: true, color: '#8a9bb0' }]}
        caption={`圆心角 ${n}°，半径 ${R}`}
      />
    ),
    steps: [`${m(`l = \\dfrac{n\\pi R}{180} = \\dfrac{${n}\\times ${R}\\pi}{180} = ${piStr(l)[1]}`)}。`, `${m(`S = \\dfrac{n\\pi R^2}{360} = \\dfrac{${n}\\times ${R * R}\\pi}{360} = ${piStr(S)[1]}`)}（或 ${m('S = \\dfrac{1}{2}lR')}）。`],
    answer: `l = ${piStr(l)[0]}，S = ${piStr(S)[0]}`,
    fields: [piField('l', '弧长', 'l', l), piField('S', '扇形面积', 'S', S)],
  };
}

/** 例 1 型：弯形管道的展直长度 */
export function genPipeLength() {
  const n = pickOne([60, 90, 100, 120, 150]);
  const R = pickOne([300, 450, 600, 900, 1200]);
  const L1 = pickOne([500, 600, 700, 800]);
  const arc = (n * Math.PI * R) / 180;
  const total = 2 * L1 + arc;
  return {
    prompt: `制造弯形管道时要先按中心线计算「展直长度」。一段管道由两段长 ${L1} mm 的直管和一段圆心角 ${n}°、半径 ${R} mm 的弯管组成，求展直长度 ${m('L')}（结果取整数，${m('\\pi')} 取计算器值）。`,
    steps: [`弯管的弧长 ${m(`l = \\dfrac{${n}\\times ${R}\\pi}{180} = ${ftex((n * R) / 180)}\\pi \\approx ${Math.round(arc)}`)}（mm）。`, `${m(`L = 2\\times ${L1} + ${ftex((n * R) / 180)}\\pi \\approx ${Math.round(total)}`)}（mm）。`],
    answer: `约 ${Math.round(total)} mm`,
    fields: [{ name: 'L', label: '展直长度（mm）', display: 'L', value: Math.round(total), tol: 1 }],
  };
}

/** 圆锥的侧面积、展开图圆心角 */
export function genCone() {
  const r = randInt(2, 10) * pickOne([1, 1, 5]);
  const l = pickOne([2, 3, 4, 5, 6].map((k) => r * k).concat([r + 2, r * 2 + 1].filter((v) => (360 * r) % v === 0)));
  const ang = (360 * r) / l;
  return {
    prompt: `圆锥的底面半径为 ${r} cm，母线长为 ${l} cm。求它的侧面积、全面积（结果保留 ${m('\\pi')}）和侧面展开图的圆心角。`,
    figure: <GeoFig width={150} points={{ S: [0, 4], A: [-2, 0], B: [2, 0], O: [0, 0] }} segments={['SA', 'SB', 'AB', { s: 'SO', dash: true }]} labelPos={{ S: 'n', O: 's' }} caption={`r = ${r}，l = ${l}`} />,
    steps: [
      `侧面展开图是扇形：半径是母线 ${m(`l = ${l}`)}，弧长是底面周长 ${m(`2\\pi r = ${2 * r}\\pi`)}。`,
      `${m(`S_{\\text{侧}} = \\dfrac{1}{2}\\times ${2 * r}\\pi\\times ${l} = \\pi r l = ${r * l}\\pi`)}（cm²）；${m(`S_{\\text{全}} = ${r * l}\\pi + \\pi\\times ${r}^2 = ${r * l + r * r}\\pi`)}（cm²）。`,
      `${m(`\\dfrac{n\\pi\\times ${l}}{180} = ${2 * r}\\pi`)}，${m(`n = \\dfrac{360 r}{l} = ${num(ang)}`)}°。`,
    ],
    answer: `侧面积 ${r * l}π，全面积 ${r * l + r * r}π，${num(ang)}°`,
    fields: [piField('s', '侧面积（cm²）', 'S_{侧}', r * l), piField('t', '全面积（cm²）', 'S_{全}', r * l + r * r), { name: 'n', label: '圆心角（°）', display: 'n', value: ang }],
  };
}

/** 例 2 型：弓形面积（排水管道） */
export function genSegmentArea() {
  const kind = pickOne([60, 90, 120]);
  const R = randInt(1, 4) * 2;
  // segment = sector − triangle
  const secC = (kind * R * R) / 360;
  let tri;
  let triTex;
  let triPlain;
  if (kind === 90) {
    tri = (R * R) / 2;
    triTex = String(tri);
    triPlain = String(tri);
  } else {
    tri = (Math.sqrt(3) / 4) * R * R;
    const c = (R * R) / 4;
    triTex = `${c}\\sqrt{3}`;
    triPlain = `${c}√3`;
  }
  const [secP, secT] = piStr(secC);
  const plain = `${secP}-${triPlain}`;
  const water = kind === 120 ? `水面高 ${R / 2}（水面到管底）` : kind === 90 ? `水面弦所对的圆心角是 90°` : `水面宽 ${R}`;
  return {
    prompt: `水平放置的圆柱形排水管道的截面半径是 ${R}，${water}，水在圆心下方。求截面上有水部分的面积（结果保留 ${m('\\pi')} 和根号）。`,
    figure: <GeoFig width={190} points={{ O: [0, 0], A: pol(R, 270 - kind / 2), B: pol(R, 270 + kind / 2) }} circles={[{ c: 'O', r: R }]} segments={['AB', { s: 'OA', dash: true }, { s: 'OB', dash: true }]} labelPos={{ O: 'n' }} />,
    steps: [
      kind === 120
        ? `连接 ${m('OA, OB')}，作 ${m('OC \\perp AB')} 交 ${m('AB')} 于 ${m('D')}、交圆于 ${m('C')}：${m(`OD = ${R} - ${R / 2} = ${R / 2} = DC`)}，${m('AD')} 垂直平分 ${m('OC')}，${m('AC = AO = OC')}，${m('\\angle AOD = 60^\\circ')}，${m('\\angle AOB = 120^\\circ')}。`
        : kind === 60
          ? `${m(`AB = OA = OB = ${R}`)}，${m('\\triangle OAB')} 是等边三角形，${m('\\angle AOB = 60^\\circ')}。`
          : `${m('\\angle AOB = 90^\\circ')}。`,
      `有水部分是弓形 = 扇形 ${m('OAB')} − ${m('\\triangle OAB')}。`,
      `${m(`S_{\\text{扇形}} = \\dfrac{${kind}\\pi\\times ${R}^2}{360} = ${secT}`)}；${m(`S_{\\triangle OAB} = ${triTex}`)}。`,
      `${m(`S = ${secT} - ${triTex} \\approx ${num(secC * Math.PI - tri)}`)}。`,
    ],
    answer: `${secP} − ${triPlain}`,
    fields: [{ name: 'S', label: '有水部分面积', display: 'S', type: 'expr', value: plain, placeholder: '如 4π-6√3' }],
  };
}

export { sqrtStr };
