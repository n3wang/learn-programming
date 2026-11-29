import React from 'react';
import { randInt, pickOne } from '../mathRandom';
import { m, num, gcd } from '../examKit';
import GeoFig from '../../GeoFig';
import { ftex, fplain } from '../g9a/util';

/** 第三十三章 相似 — randomized items for MixedPractice. */

const YN = ['相似', '不相似'];
const TRIPLES = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [9, 12, 15],
  [8, 15, 17],
];

/* ---------------- 33.1 图形的相似 ---------------- */

/** 成比例线段、比例中项、比例尺 */
export function genProportion() {
  const kind = randInt(0, 2);
  if (kind === 0) {
    const a = randInt(2, 9);
    const b = randInt(2, 9);
    const k = randInt(2, 5);
    const c = a * k;
    const d = b * k;
    return {
      prompt: `已知线段 ${m(`a = ${a}`)}、${m(`b = ${b}`)}、${m(`c = ${c}`)}，线段 ${m('d')} 使 ${m('a, b, c, d')} 成比例（${m('\\dfrac{a}{b} = \\dfrac{c}{d}')}），求 ${m('d')}。`,
      steps: [`${m('\\dfrac{a}{b} = \\dfrac{c}{d}')} 即 ${m('ad = bc')}。`, `${m(`${a}d = ${b}\\times ${c}`)}，${m(`d = ${d}`)}。`],
      answer: `d = ${d}`,
      fields: [{ name: 'd', label: 'd', display: 'd', value: d }],
    };
  }
  if (kind === 1) {
    const p = randInt(1, 6);
    const q = randInt(1, 6);
    const a = p * p * randInt(1, 2);
    const b = (q * q * a) / (p * p);
    if (!Number.isInteger(b) || a === b) return genProportion();
    const x = Math.sqrt(a * b);
    return {
      prompt: `线段 ${m(`a = ${a}`)}，${m(`b = ${b}`)}。线段 ${m('x')} 满足 ${m('\\dfrac{a}{x} = \\dfrac{x}{b}')}（${m('x')} 叫做 ${m('a')}、${m('b')} 的比例中项），求 ${m('x')}。`,
      steps: [`${m('x^2 = ab')} = ${m(`${a}\\times ${b} = ${a * b}`)}。`, `线段长为正，${m(`x = ${num(x)}`)}。`],
      answer: `x = ${num(x)}`,
      fields: [{ name: 'x', label: 'x', display: 'x', value: x }],
    };
  }
  const scale = pickOne([10000, 20000, 50000, 100000, 500000]);
  const cm = pickOne([1.5, 2, 2.5, 3, 4, 6, 8, 12]);
  const realKm = (cm * scale) / 100000;
  return {
    prompt: `在比例尺为 1 : ${scale} 的地图上，两地间的图上距离为 ${cm} cm，两地的实际距离是多少千米？`,
    steps: [`比例尺 = 图上距离 : 实际距离，实际距离 = ${m(`${cm}\\times ${scale} = ${num(cm * scale)}`)} cm。`, `${num(cm * scale)} cm = ${num(realKm)} km（1 km = 100000 cm）。`],
    answer: `${num(realKm)} km`,
    fields: [{ name: 'km', label: '实际距离（km）', display: 's', value: realKm }],
  };
}

/** 例型：相似多边形求角和边 */
export function genSimilarPolygon() {
  const A = pickOne([110, 115, 118, 120, 125]);
  const B = pickOne([70, 75, 78, 80]);
  const C = pickOne([80, 83, 85, 90]);
  const D = 360 - A - B - C;
  const k = pickOne([1.5, 2, 2.5, 3, 0.5]);
  const ab = pickOne([12, 16, 18, 20, 24]);
  const ad = pickOne([18, 21, 24, 30].filter((v) => v !== ab));
  return {
    prompt: `四边形 ${m('ABCD')} 与四边形 ${m('EFGH')} 相似（顶点按顺序对应），${m(`\\angle A = ${A}^\\circ`)}，${m(`\\angle B = ${B}^\\circ`)}，${m(`\\angle G = ${C}^\\circ`)}，${m(`AB = ${ab}`)}，${m(`AD = ${ad}`)}，${m(`EF = ${num(ab * k)}`)}。求 ${m('\\angle H')} 和 ${m('EH')} 的长。`,
    steps: [
      `相似多边形的对应角相等：${m(`\\angle C = \\angle G = ${C}^\\circ`)}，${m(`\\angle D = 360^\\circ - ${A}^\\circ - ${B}^\\circ - ${C}^\\circ = ${D}^\\circ`)}，所以 ${m(`\\angle H = \\angle D = ${D}^\\circ`)}。`,
      `对应边成比例：${m(`\\dfrac{EH}{AD} = \\dfrac{EF}{AB} = \\dfrac{${num(ab * k)}}{${ab}} = ${ftex(k)}`)}，${m(`EH = ${ad}\\times ${ftex(k)} = ${num(ad * k)}`)}。`,
    ],
    answer: `∠H = ${D}°，EH = ${num(ad * k)}`,
    fields: [
      { name: 'h', label: '∠H（°）', display: '\\angle H', value: D },
      { name: 'eh', label: 'EH', display: 'EH', value: ad * k },
    ],
  };
}

/* ---------------- 33.2.1 相似三角形的判定 ---------------- */

/** 平行线分线段成比例 / DE ∥ BC */
export function genParallelSplit() {
  const kind = randInt(0, 1);
  const ad = randInt(2, 6);
  const db = randInt(1, 6);
  const k = pickOne([1, 1.5, 2]);
  const ae = ad * k;
  const ec = db * k;
  const bc = pickOne([5, 6, 8, 10, 12, 15]);
  const de = (bc * ad) / (ad + db);
  if (kind === 0)
    return {
      prompt: `在 ${m('\\triangle ABC')} 中，${m('DE \\parallel BC')}，${m('D')}、${m('E')} 分别在 ${m('AB')}、${m('AC')} 上，${m(`AD = ${ad}`)}，${m(`DB = ${db}`)}，${m(`AE = ${num(ae)}`)}，${m(`BC = ${bc}`)}。求 ${m('EC')} 和 ${m('DE')}。`,
      figure: <GeoFig width={220} points={{ A: [1.6, 4], B: [0, 0], C: [5, 0], D: [1.6 - (1.6 * ad) / (ad + db), 4 - (4 * ad) / (ad + db)], E: [1.6 + (3.4 * ad) / (ad + db), 4 - (4 * ad) / (ad + db)] }} segments={['AB', 'BC', 'CA', 'DE']} labelPos={{ A: 'n', D: 'w', E: 'e' }} />,
      steps: [
        `平行于三角形一边的直线截其他两边，所得的对应线段成比例：${m('\\dfrac{AD}{DB} = \\dfrac{AE}{EC}')}，${m(`\\dfrac{${ad}}{${db}} = \\dfrac{${num(ae)}}{EC}`)}，${m(`EC = ${num(ec)}`)}。`,
        `${m('\\triangle ADE \\backsim \\triangle ABC')}：${m(`\\dfrac{DE}{BC} = \\dfrac{AD}{AB} = \\dfrac{${ad}}{${ad + db}}`)}，${m(`DE = ${bc}\\times\\dfrac{${ad}}{${ad + db}} = ${ftex(de)}`)}。`,
      ],
      answer: `EC = ${num(ec)}，DE = ${fplain(de)}`,
      fields: [
        { name: 'ec', label: 'EC', display: 'EC', value: ec },
        { name: 'de', label: 'DE', display: 'DE', value: de },
      ],
    };
  const ab = randInt(2, 6);
  const bc2 = randInt(2, 8);
  const de2 = randInt(2, 6) * (Math.random() < 0.5 ? 1 : 2);
  const ef = (bc2 * de2) / ab;
  return {
    prompt: `如图，直线 ${m('l_3 \\parallel l_4 \\parallel l_5')}，分别交直线 ${m('l_1')} 于 ${m('A, B, C')}，交直线 ${m('l_2')} 于 ${m('D, E, F')}。${m(`AB = ${ab}`)}，${m(`BC = ${bc2}`)}，${m(`DE = ${de2}`)}，求 ${m('EF')}。`,
    figure: (
      <GeoFig
        width={220}
        points={{ A: [0, 4], B: [0.6, 4 - (4 * ab) / (ab + bc2)], C: [1.2, 0], D: [3, 4], E: [4.2, 4 - (4 * ab) / (ab + bc2)], F: [5.4, 0] }}
        segments={['AC', 'DF', { s: 'AD', color: '#4a90d9' }, { s: 'BE', color: '#4a90d9' }, { s: 'CF', color: '#4a90d9' }]}
        labelPos={{ A: 'w', B: 'w', C: 'w', D: 'e', E: 'e', F: 'e' }}
      />
    ),
    steps: [`两条直线被一组平行线所截，所得的对应线段成比例：${m('\\dfrac{AB}{BC} = \\dfrac{DE}{EF}')}。`, `${m(`\\dfrac{${ab}}{${bc2}} = \\dfrac{${de2}}{EF}`)}，${m(`EF = ${ftex(ef)}`)}。`],
    answer: `EF = ${fplain(ef)}`,
    fields: [{ name: 'ef', label: 'EF', display: 'EF', value: ef }],
  };
}

/** 例 1 型：三边 / 两边夹角判定 */
export function genSimilarCriteria() {
  const sas = Math.random() < 0.4;
  const yes = Math.random() < 0.55;
  if (!sas) {
    const base = pickOne([
      [4, 6, 8],
      [3, 4, 6],
      [5, 6, 7],
      [2, 3, 4],
      [4, 5, 7],
    ]);
    const k = pickOne([1.5, 2, 2.5, 3]);
    const other = base.map((v) => v * k);
    if (!yes) other[randInt(0, 2)] += pickOne([1, 2]);
    const sorted = [...other].sort((a, b) => a - b);
    const ratios = base.map((v, i) => num(sorted[i] / v, 3));
    return {
      prompt: `${m('\\triangle ABC')} 的三边长为 ${base.join('、')}，${m("\\triangle A'B'C'")} 的三边长为 ${other.map((v) => num(v)).join('、')}。这两个三角形相似吗？`,
      steps: [
        `把两个三角形的边按从小到大对应：${base.map((v, i) => m(`\\dfrac{${num(sorted[i])}}{${v}} = ${ratios[i]}`)).join('，')}。`,
        yes ? `三边成比例，两个三角形相似，相似比 ${num(k)}。` : '三组比不全相等，三边不成比例，不相似。',
      ],
      answer: yes ? `相似` : '不相似',
      fields: [{ name: 's', label: '是否相似', type: 'choice', options: YN, value: yes ? '相似' : '不相似' }],
    };
  }
  const ang = pickOne([40, 60, 75, 100, 120]);
  const ab = randInt(3, 9);
  const ac = randInt(ab + 1, ab + 8);
  const k = pickOne([1.5, 2, 3]);
  const apbp = ab * k;
  const apcp = yes ? ac * k : ac * k + pickOne([1, 2]);
  const angp = ang;
  return {
    prompt: `${m(`\\angle A = ${ang}^\\circ`)}，${m(`AB = ${ab}`)}，${m(`AC = ${ac}`)}；${m(`\\angle A' = ${angp}^\\circ`)}，${m(`A'B' = ${num(apbp)}`)}，${m(`A'C' = ${num(apcp)}`)}。${m('\\triangle ABC')} 与 ${m("\\triangle A'B'C'")} 相似吗？`,
    steps: [`夹角相等：${m("\\angle A = \\angle A'")}。`, `${m(`\\dfrac{A'B'}{AB} = \\dfrac{${num(apbp)}}{${ab}} = ${num(k)}`)}，${m(`\\dfrac{A'C'}{AC} = \\dfrac{${num(apcp)}}{${ac}} = ${num(apcp / ac, 3)}`)}。`, yes ? '两边成比例且夹角相等，两个三角形相似。' : '两边不成比例，不相似。'],
    answer: yes ? '相似' : '不相似',
    fields: [{ name: 's', label: '是否相似', type: 'choice', options: YN, value: yes ? '相似' : '不相似' }],
  };
}

/** 例 2 型：两角对应相等（直角三角形中的垂线）；射影定理 */
export function genRightSimilar() {
  if (Math.random() < 0.5) {
    const [a, b, c] = pickOne(TRIPLES);
    const s = pickOne([1, 2]);
    const AC = b * s;
    const AB = c * s;
    const AE = randInt(2, AC - 1);
    const AD = (AC * AE) / AB;
    return {
      prompt: `${m('\\mathrm{Rt}\\triangle ABC')} 中，${m('\\angle C = 90^\\circ')}，${m(`AB = ${AB}`)}，${m(`AC = ${AC}`)}。${m('E')} 是 ${m('AC')} 上一点，${m(`AE = ${AE}`)}，${m('ED \\perp AB')}，垂足为 ${m('D')}。求 ${m('AD')} 的长。`,
      figure: <GeoFig width={240} points={{ A: [0, 0], B: [AB, 0], C: [(AC * AC) / AB, (AC * a * s) / AB], E: [(AE * AC) / AB, (AE * a * s) / AB], D: [AD, 0] }} segments={['AB', 'BC', 'CA', 'ED']} right={['A C B', 'E D A']} labelPos={{ C: 'n', E: 'nw', D: 's' }} />,
      steps: [`${m('\\angle ADE = \\angle C = 90^\\circ')}，${m('\\angle A = \\angle A')}，两角分别相等：${m('\\triangle AED \\backsim \\triangle ABC')}。`, `${m('\\dfrac{AD}{AC} = \\dfrac{AE}{AB}')}，${m(`AD = \\dfrac{AC\\cdot AE}{AB} = \\dfrac{${AC}\\times ${AE}}{${AB}} = ${ftex(AD)}`)}。`],
      answer: `AD = ${fplain(AD)}`,
      fields: [{ name: 'ad', label: 'AD', display: 'AD', value: AD }],
    };
  }
  const p = randInt(1, 6);
  const q = randInt(1, 6);
  const AD = p * p;
  const DB = q * q;
  const CD = p * q;
  return {
    prompt: `${m('\\mathrm{Rt}\\triangle ABC')} 中，${m('\\angle ACB = 90^\\circ')}，${m('CD')} 是斜边 ${m('AB')} 上的高，${m(`AD = ${AD}`)}，${m(`DB = ${DB}`)}。求 ${m('CD')}。`,
    figure: <GeoFig width={230} points={{ A: [0, 0], B: [AD + DB, 0], D: [AD, 0], C: [AD, CD] }} segments={['AB', 'BC', 'CA', 'CD']} right={['A C B', 'C D B']} labelPos={{ C: 'n', D: 's' }} />,
    steps: [`${m('\\angle ACD = 90^\\circ - \\angle A = \\angle B')}，又 ${m('\\angle ADC = \\angle CDB = 90^\\circ')}，所以 ${m('\\triangle ACD \\backsim \\triangle CBD')}。`, `${m('\\dfrac{AD}{CD} = \\dfrac{CD}{DB}')}，${m(`CD^2 = AD\\cdot DB = ${AD * DB}`)}，${m(`CD = ${CD}`)}。`],
    answer: `CD = ${CD}`,
    fields: [{ name: 'cd', label: 'CD', display: 'CD', value: CD }],
  };
}

/* ---------------- 33.2.2 相似三角形的性质 ---------------- */

/** 周长比、对应线段比 = k；面积比 = k² */
export function genSimilarProperties() {
  const kind = randInt(0, 2);
  if (kind === 0) {
    const [p, q] = pickOne([
      [1, 2],
      [2, 3],
      [3, 4],
      [2, 5],
      [3, 5],
    ]);
    const h = p * randInt(1, 4) * 2;
    const S = p * p * randInt(2, 9);
    return {
      prompt: `${m('\\triangle ABC \\backsim \\triangle DEF')}，相似比为 ${m(`${p} : ${q}`)}。${m('\\triangle ABC')} 的边 ${m('BC')} 上的高为 ${h}，面积为 ${S}，周长为 ${p * 6}。求 ${m('\\triangle DEF')} 的对应高、周长和面积。`,
      steps: [`对应高的比、周长的比都等于相似比：高 ${m(`${h}\\times\\dfrac{${q}}{${p}} = ${num((h * q) / p)}`)}，周长 ${m(`${p * 6}\\times\\dfrac{${q}}{${p}} = ${q * 6}`)}。`, `面积的比等于相似比的平方：${m(`${S}\\times\\left(\\dfrac{${q}}{${p}}\\right)^2 = ${num((S * q * q) / (p * p))}`)}。`],
      answer: `高 ${num((h * q) / p)}，周长 ${q * 6}，面积 ${num((S * q * q) / (p * p))}`,
      fields: [
        { name: 'h', label: '对应高', display: 'h', value: (h * q) / p },
        { name: 'l', label: '周长', display: 'l', value: q * 6 },
        { name: 'S', label: '面积', display: 'S', value: (S * q * q) / (p * p) },
      ],
    };
  }
  if (kind === 1) {
    const ad = randInt(1, 5);
    const db = randInt(1, 5);
    const S = (ad + db) ** 2 * randInt(1, 3);
    const small = (S * ad * ad) / (ad + db) ** 2;
    return {
      prompt: `${m('\\triangle ABC')} 中，${m('DE \\parallel BC')}，${m(`AD = ${ad}`)}，${m(`DB = ${db}`)}，${m('\\triangle ABC')} 的面积为 ${S}。求 ${m('\\triangle ADE')} 的面积和四边形 ${m('DBCE')} 的面积。`,
      steps: [`${m('\\triangle ADE \\backsim \\triangle ABC')}，相似比 ${m(`\\dfrac{AD}{AB} = \\dfrac{${ad}}{${ad + db}}`)}。`, `${m(`S_{\\triangle ADE} = ${S}\\times\\left(\\dfrac{${ad}}{${ad + db}}\\right)^2 = ${num(small)}`)}，${m(`S_{DBCE} = ${S} - ${num(small)} = ${num(S - small)}`)}。`],
      answer: `${num(small)}；${num(S - small)}`,
      fields: [
        { name: 's1', label: '△ADE 的面积', display: 'S_1', value: small },
        { name: 's2', label: '四边形 DBCE 的面积', display: 'S_2', value: S - small },
      ],
    };
  }
  const w = pickOne([10, 8, 6]);
  const hgt = pickOne([5, 4, 3]);
  const fee = pickOne([120, 150, 180, 200]);
  const k = pickOne([2, 3, 1.5]);
  return {
    prompt: `在报纸上刊登广告，一块 ${w} cm × ${hgt} cm 的长方形版面要付 ${fee} 元。如果把版面的边长扩大为原来的 ${k} 倍（每平方厘米的价格相同），要付多少广告费？`,
    steps: [`边长扩大为原来的 ${k} 倍，两个长方形相似，相似比 ${k}，面积变为原来的 ${m(`${k}^2 = ${num(k * k)}`)} 倍。`, `${m(`${fee}\\times ${num(k * k)} = ${num(fee * k * k)}`)}（元）。`],
    answer: `${num(fee * k * k)} 元`,
    fields: [{ name: 'f', label: '广告费（元）', display: '费用', value: fee * k * k }],
  };
}

/* ---------------- 33.2.3 应用举例 ---------------- */

/** 例 4 / 例 5 / 复习题 11 */
export function genSimilarMeasure() {
  const kind = randInt(0, 2);
  if (kind === 0) {
    const pole = pickOne([1.5, 1.6, 1.8, 2]);
    const sh = pickOne([2, 2.4, 2.5, 3]);
    const big = pickOne([30, 45, 60, 90, 120, 201]);
    const H = (big * pole) / sh;
    return {
      prompt: `在某一时刻，测得一根高为 ${pole} m 的竹竿的影长为 ${sh} m，同时测得一栋建筑物的影长为 ${big} m。这栋建筑物有多高？`,
      figure: <GeoFig width={260} points={{ O: [0, 0], B: [0, 3], A: [4, 0], F: [5.5, 0], E: [5.5, 0.6], D: [6.4, 0] }} segments={['OB', 'OA', { s: 'AB', dash: true, color: '#f39c12' }, 'EF', 'FD', { s: 'ED', dash: true, color: '#f39c12' }]} right={['B O A', 'E F D']} labelPos={{ B: 'n', E: 'n' }} caption="太阳光是平行光线" />,
      steps: [`太阳光线平行，物体与它的影子构成的两个直角三角形相似（同一时刻物高与影长成比例）。`, `${m(`\\dfrac{H}{${big}} = \\dfrac{${pole}}{${sh}}`)}，${m(`H = ${big}\\times\\dfrac{${pole}}{${sh}} = ${num(H)}`)}（m）。`],
      answer: `${num(H)} m`,
      fields: [{ name: 'H', label: '高度（m）', display: 'H', value: H }],
    };
  }
  if (kind === 1) {
    const QS = pickOne([30, 40, 45, 50, 60]);
    const QR = pickOne([40, 50, 60, 80]);
    const k = pickOne([1.5, 2, 2.5, 3]);
    const ST = QR * k;
    const PQ = (QS * QR) / (ST - QR);
    return {
      prompt: `为了估算河的宽度，在河对岸选定目标点 ${m('P')}，在近岸取点 ${m('Q')} 和 ${m('S')}，使 ${m('P, Q, S')} 共线且 ${m('PS')} 与河垂直；在过 ${m('S')} 且垂直于 ${m('PS')} 的直线上取点 ${m('T')}，${m('PT')} 与过 ${m('Q')} 且垂直于 ${m('PS')} 的直线交于 ${m('R')}。测得 ${m(`QS = ${QS}`)} m，${m(`ST = ${num(ST)}`)} m，${m(`QR = ${QR}`)} m，求河宽 ${m('PQ')}。`,
      figure: <GeoFig width={220} points={{ P: [0, 5], Q: [0, 2], S: [0, 0], R: [1.6, 2], T: [4, 0] }} segments={['PS', 'QR', 'ST', 'PT']} right={['P Q R', 'P S T']} labelPos={{ P: 'n', Q: 'w', S: 'w', R: 'ne', T: 'e' }} />,
      steps: [`${m('QR \\parallel ST')}，${m('\\triangle PQR \\backsim \\triangle PST')}，${m('\\dfrac{PQ}{PS} = \\dfrac{QR}{ST}')}。`, `${m(`\\dfrac{PQ}{PQ + ${QS}} = \\dfrac{${QR}}{${num(ST)}}`)}，${m(`${num(ST)}PQ = ${QR}(PQ + ${QS})`)}，${m(`PQ = ${num(PQ)}`)}（m）。`],
      answer: `${num(PQ)} m`,
      fields: [{ name: 'pq', label: '河宽（m）', display: 'PQ', value: PQ }],
    };
  }
  for (;;) {
    const a = pickOne([60, 80, 90, 100, 120, 150]);
    const h = pickOne([40, 60, 80, 100, 120]);
    const x = (a * h) / (a + h);
    if (!Number.isInteger(x * 10)) continue;
    return {
      prompt: `一块锐角三角形材料 ${m('ABC')}，边 ${m(`BC = ${a}`)} mm，高 ${m(`AD = ${h}`)} mm。把它加工成正方形零件，使正方形的一边在 ${m('BC')} 上，其余两个顶点分别在 ${m('AB')}、${m('AC')} 上。正方形的边长是多少？`,
      figure: <GeoFig width={230} points={{ A: [2, 4], B: [0, 0], C: [6, 0], D: [2, 0], E: [0.8, 1.6], F: [4.4, 1.6], G: [4.4, 0], H: [0.8, 0] }} segments={['AB', 'BC', 'CA', { s: 'AD', dash: true }, { s: 'EF', color: '#e0245e' }, { s: 'FG', color: '#e0245e' }, { s: 'EH', color: '#e0245e' }]} right={['A D C']} labelPos={{ A: 'n', D: 's', E: 'w', F: 'e', G: 's', H: 's' }} />,
      steps: [`设正方形边长为 ${m('x')}。${m('EF \\parallel BC')}，${m('\\triangle AEF \\backsim \\triangle ABC')}，对应高的比等于相似比：${m('\\dfrac{EF}{BC} = \\dfrac{AD - x}{AD}')}。`, `${m(`\\dfrac{x}{${a}} = \\dfrac{${h} - x}{${h}}`)}，${m(`${h}x = ${a}(${h} - x)`)}，${m(`x = \\dfrac{${a}\\times ${h}}{${a} + ${h}} = ${num(x)}`)}（mm）。`],
      answer: `${num(x)} mm`,
      fields: [{ name: 'x', label: '边长（mm）', display: 'x', value: x }],
    };
  }
}

/* ---------------- 33.3 位似 ---------------- */

/** 以原点为位似中心：(x, y) → (kx, ky) 或 (−kx, −ky) */
export function genHomothety() {
  const k = pickOne([2, 3, 0.5, 1.5]);
  const pts = [
    [randInt(-4, 4) * 2, randInt(1, 4) * 2],
    [randInt(-4, 4) * 2, randInt(-4, -1) * 2],
  ];
  const same = Math.random() < 0.5;
  const s = same ? k : -k;
  const img = pts.map(([x, y]) => [x * s, y * s]);
  return {
    prompt: `以原点 ${m('O')} 为位似中心，把 ${m(`A(${pts[0][0]},\\ ${pts[0][1]})`)}、${m(`B(${pts[1][0]},\\ ${pts[1][1]})`)} 所在的图形${k > 1 ? '放大' : '缩小'}，相似比为 ${ftex(k)}，且所得图形与原图形在位似中心的${same ? '同侧' : '两侧'}。写出 ${m("A'")}、${m("B'")} 的坐标。`,
    steps: [`以原点为位似中心、相似比为 ${m('k')}：${m('(x, y) \\to (kx, ky)')}（同侧）或 ${m('(-kx, -ky)')}（两侧）。`, `${m(`A'(${img[0][0]},\\ ${img[0][1]})`)}，${m(`B'(${img[1][0]},\\ ${img[1][1]})`)}。`],
    answer: `A′(${img[0][0]}, ${img[0][1]})，B′(${img[1][0]}, ${img[1][1]})`,
    fields: [
      { name: 'ax', label: "A′ 横坐标", display: "x_{A'}", value: img[0][0] },
      { name: 'ay', label: "A′ 纵坐标", display: "y_{A'}", value: img[0][1] },
      { name: 'bx', label: "B′ 横坐标", display: "x_{B'}", value: img[1][0] },
      { name: 'by', label: "B′ 纵坐标", display: "y_{B'}", value: img[1][1] },
    ],
  };
}

/** 位似图形的面积比、周长比 */
export function genHomothetyRatio() {
  const [p, q] = pickOne([
    [1, 2],
    [1, 3],
    [2, 3],
    [1, 4],
  ]);
  const S = q * q * randInt(1, 5);
  return {
    prompt: `${m('\\triangle ABC')} 与 ${m("\\triangle A'B'C'")} 是位似图形，位似中心为 ${m('O')}，${m(`OB' : OB = ${p} : ${q}`)}。${m('\\triangle ABC')} 的面积为 ${S}，求 ${m("\\triangle A'B'C'")} 的面积。`,
    steps: [`位似图形是相似图形，相似比 ${m(`\\dfrac{OB'}{OB} = \\dfrac{${p}}{${q}}`)}。`, `${m(`S' = ${S}\\times\\left(\\dfrac{${p}}{${q}}\\right)^2 = ${num((S * p * p) / (q * q))}`)}。`],
    answer: String(num((S * p * p) / (q * q))),
    fields: [{ name: 's', label: "△A′B′C′ 的面积", display: "S'", value: (S * p * p) / (q * q) }],
  };
}

export { gcd };
