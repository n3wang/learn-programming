import React from 'react';
import { randInt, pickOne } from '../mathRandom';
import { m, num, shuffle } from '../examKit';
import GeoFig from '../../GeoFig';

/** 第三十五章 投影与视图 — randomized items for MixedPractice. */

/* ---------- small drawings ---------- */

/** 俯视图上标数字（每格小正方体个数） */
export function TopGrid({ h, labels = true }) {
  const S = 30;
  const rows = h.length;
  const cols = h[0].length;
  return (
    <svg viewBox={`0 0 ${cols * S + 40} ${rows * S + 26}`} style={{ width: cols * S + 40, display: 'block', margin: '6px 0' }}>
      {h.map((row, r) =>
        row.map((v, c) =>
          v ? (
            <g key={`${r}-${c}`}>
              <rect x={20 + c * S} y={4 + r * S} width={S} height={S} fill="rgba(74,144,217,0.15)" stroke="var(--ifm-color-emphasis-800)" />
              {labels ? (
                <text x={20 + c * S + S / 2} y={4 + r * S + S / 2 + 5} fontSize="14" textAnchor="middle" fill="var(--ifm-font-color-base)">
                  {v}
                </text>
              ) : null}
            </g>
          ) : null,
        ),
      )}
      <text x={20 + (cols * S) / 2} y={rows * S + 22} fontSize="11" textAnchor="middle" fill="var(--ifm-color-emphasis-700)">
        ↑ 正面
      </text>
    </svg>
  );
}

/** 一排排方块：columns 是每列的高度 */
export function ColumnView({ cols, caption }) {
  const S = 22;
  const H = Math.max(...cols);
  return (
    <figure style={{ display: 'inline-block', margin: '4px 16px 4px 0', textAlign: 'center' }}>
      <svg viewBox={`0 0 ${cols.length * S + 4} ${H * S + 4}`} style={{ width: cols.length * S + 4, display: 'block' }}>
        {cols.map((n, c) =>
          Array.from({ length: n }, (_, k) => <rect key={`${c}-${k}`} x={2 + c * S} y={2 + (H - 1 - k) * S} width={S} height={S} fill="rgba(42,157,143,0.15)" stroke="var(--ifm-color-emphasis-800)" />),
        )}
      </svg>
      <figcaption style={{ fontSize: '0.8em' }}>{caption}</figcaption>
    </figure>
  );
}

/* ---------------- 35.1 投影 ---------------- */

/** 中心投影：路灯下的影长 */
export function genLampShadow() {
  const H = pickOne([4.5, 5, 6, 6.4, 7.2, 8]);
  const h = pickOne([1.5, 1.6, 1.8]);
  const d = pickOne([2, 3, 4, 5, 6]);
  const s = (h * d) / (H - h);
  const two = Math.random() < 0.5;
  const d2 = d + pickOne([2, 3, 4]);
  const s2 = (h * d2) / (H - h);
  return {
    prompt: `路灯 ${m('P')} 离地面 ${H} m，身高 ${h} m 的小明站在离路灯底部 ${d} m 处。他在路灯下的影长是多少（保留两位小数）？${two ? `如果他再沿直线远离路灯走 ${d2 - d} m，影长变为多少？` : ''}`,
    figure: <GeoFig width={260} points={{ P: [0, H], O: [0, 0], B: [d, 0], A: [d, h], C: [d + s, 0] }} segments={['PO', 'OC', 'AB', { s: 'P C', dash: true, color: '#f39c12' }, { s: 'B C', color: '#e0245e', width: 3 }]} right={['P O B', 'A B C']} labelPos={{ P: 'n', A: 'n', C: 'se' }} caption="灯光是从一点发出的：中心投影" />,
    steps: [`人 ${m('AB')} 与路灯 ${m('PO')} 都垂直于地面，${m('AB \\parallel PO')}，${m('\\triangle CAB \\backsim \\triangle CPO')}。`, `设影长 ${m('BC = x')}：${m(`\\dfrac{x}{x + ${d}} = \\dfrac{${h}}{${H}}`)}，${m(`x = \\dfrac{${h}\\times ${d}}{${H} - ${h}} \\approx ${num(s)}`)}（m）。`, ...(two ? [`走到 ${d2} m 处：${m(`x' = \\dfrac{${h}\\times ${d2}}{${num(H - h)}} \\approx ${num(s2)}`)}（m）。离点光源越远，影子越长。`] : [])],
    answer: two ? `${num(s)} m；${num(s2)} m` : `${num(s)} m`,
    fields: [{ name: 's', label: '影长（m）', display: 'x', value: Number(s.toFixed(2)), tol: 0.006 }, ...(two ? [{ name: 's2', label: '新的影长（m）', display: "x'", value: Number(s2.toFixed(2)), tol: 0.006 }] : [])],
  };
}

const PROJ = [
  ['太阳光下树木的影子', '平行投影'],
  ['路灯下行人的影子', '中心投影'],
  ['手电筒照射下手的影子', '中心投影'],
  ['皮影戏中的影子（灯光照射）', '中心投影'],
  ['日晷指针在刻度盘上的影子', '平行投影'],
  ['阳光下同一时刻旗杆和教学楼的影子', '平行投影'],
  ['放映幻灯片时屏幕上的图像', '中心投影'],
];
const ORTHO = [
  ['线段平行于投影面', '与原线段等长的线段'],
  ['线段倾斜于投影面', '比原线段短的线段'],
  ['线段垂直于投影面', '一个点'],
  ['正方形纸板平行于投影面', '与原正方形全等的正方形'],
  ['正方形纸板倾斜于投影面', '矩形（变窄）'],
  ['正方形纸板垂直于投影面', '一条线段'],
];

/** 中心投影 / 平行投影；正投影的形状 */
export function genProjectionKind() {
  const [a] = shuffle(PROJ).slice(0, 1);
  const o = pickOne(ORTHO);
  const opts = ORTHO.map(([, v]) => v).filter((v, i, arr) => arr.indexOf(v) === i);
  return {
    prompt: `（1）「${a[0]}」是中心投影还是平行投影？（2）投影线垂直于投影面时，${o[0]}，它的正投影是什么？`,
    steps: [`（1）由同一点（点光源）发出的光线形成的投影是中心投影；投影线互相平行（如太阳光）形成平行投影。「${a[0]}」是${a[1]}。`, `（2）投影线垂直于投影面的平行投影叫正投影。${o[0]}时，正投影是${o[1]}。`],
    answer: `${a[1]}；${o[1]}`,
    fields: [
      { name: 'k', label: '（1）', type: 'choice', options: ['中心投影', '平行投影'], value: a[1] },
      { name: 'o', label: '（2）正投影', type: 'choice', options: opts, value: o[1] },
    ],
  };
}

/** 平行投影：同一时刻物高与影长成比例（含墙上影子） */
export function genSunShadow() {
  const pole = pickOne([1, 1.2, 1.5, 2]);
  const ps = pickOne([0.8, 1.2, 1.5, 2, 2.4]);
  const ground = pickOne([4, 5, 6, 8, 9]);
  const wall = pickOne([1, 1.2, 1.5, 2]);
  const H = (ground * pole) / ps + wall;
  return {
    prompt: `同一时刻，高 ${pole} m 的竹竿影长 ${ps} m。一棵树的影子一部分落在地面上，长 ${ground} m，另一部分落在墙上，高 ${wall} m。这棵树高多少（保留一位小数）？`,
    figure: <GeoFig width={240} points={{ T: [0, 3.2], B: [0, 0], W: [3, 0], E: [3, 0.9] }} segments={['TB', 'BW', { s: 'W E', color: '#e0245e', width: 3 }, { s: 'T E', dash: true, color: '#f39c12' }, { s: ['W', 'E'], color: '#8a9bb0' }]} right={['T B W']} labelPos={{ T: 'n', E: 'e', W: 'se' }} caption="墙上的部分不用换算，直接加上" />,
    steps: [`太阳光是平行光，同一时刻物高与影长成比例：地面上 ${ground} m 的影子对应的树高 ${m(`${ground}\\times\\dfrac{${pole}}{${ps}} = ${num((ground * pole) / ps)}`)} m。`, `墙上的影子与树的上部等高（光线平行，墙与树平行），树高 ${m(`${num((ground * pole) / ps)} + ${wall} \\approx ${num(H, 1)}`)} m。`],
    answer: `约 ${num(H, 1)} m`,
    fields: [{ name: 'H', label: '树高（m）', display: 'H', value: Number(H.toFixed(1)), tol: 0.051 }],
  };
}

/* ---------------- 35.2 三视图 ---------------- */

const SOLIDS = [
  ['圆柱（立放）', '矩形', '矩形', '圆'],
  ['圆锥（立放）', '三角形', '三角形', '圆（带圆心）'],
  ['球', '圆', '圆', '圆'],
  ['正方体', '正方形', '正方形', '正方形'],
  ['长方体（长、宽、高互不相等）', '矩形', '矩形', '矩形'],
  ['正三棱柱（侧面朝前）', '矩形（中间一条竖线）', '矩形', '三角形'],
  ['正四棱锥', '三角形', '三角形', '正方形（带对角线）'],
  ['圆台', '梯形', '梯形', '两个同心圆'],
];
const VIEW_OPTS = ['矩形', '三角形', '圆', '正方形', '梯形', '圆（带圆心）', '两个同心圆', '矩形（中间一条竖线）', '正方形（带对角线）'];

/** 基本几何体的三视图 */
export function genSolidViews() {
  const s = pickOne(SOLIDS);
  const reverse = Math.random() < 0.35 && !['球', '正方体'].includes(s[0]);
  if (reverse) {
    const opts = shuffle(SOLIDS.filter((x) => x !== s)).slice(0, 3).map((x) => x[0]);
    const choices = shuffle([s[0], ...opts]);
    return {
      prompt: `一个几何体的三视图：主视图是${s[1]}，左视图是${s[2]}，俯视图是${s[3]}。这个几何体是什么？`,
      steps: ['主视图、左视图反映物体的高，俯视图反映物体从上往下看的形状。', `主、左视图是${s[1]}，俯视图是${s[3]}：是${s[0]}。`],
      answer: s[0],
      fields: [{ name: 'g', label: '几何体', type: 'choice', options: choices, value: s[0] }],
    };
  }
  const pick = (v) => shuffle([v, ...shuffle(VIEW_OPTS.filter((x) => x !== v)).slice(0, 3)]);
  return {
    prompt: `${s[0]}的主视图、左视图、俯视图分别是什么图形？`,
    steps: ['主视图：从前向后看；左视图：从左向右看；俯视图：从上向下看。', `${s[0]}：主视图${s[1]}，左视图${s[2]}，俯视图${s[3]}。`],
    answer: `${s[1]}、${s[2]}、${s[3]}`,
    fields: [
      { name: 'z', label: '主视图', type: 'choice', options: pick(s[1]), value: s[1] },
      { name: 'l', label: '左视图', type: 'choice', options: pick(s[2]), value: s[2] },
      { name: 'f', label: '俯视图', type: 'choice', options: pick(s[3]), value: s[3] },
    ],
  };
}

/** 俯视图上标数字 → 小正方体个数、主视图、左视图 */
export function genCubeStack() {
  const rows = 2;
  const cols = 3;
  let h;
  do h = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (Math.random() < 0.8 ? randInt(1, 3) : 0)));
  while (h.flat().filter(Boolean).length < 4 || h[0].every((v, c) => !v && !h[1][c]) || h.some((r) => r.every((v) => !v)) || [0, 1, 2].some((c) => !h[0][c] && !h[1][c]));
  const total = h.flat().reduce((s, v) => s + v, 0);
  const front = [0, 1, 2].map((c) => Math.max(h[0][c], h[1][c]));
  // 左视图：站在左边向右看，后排（俯视图上方的第 0 行）出现在左边，前排在右边
  const left = [0, 1].map((r) => Math.max(...h[r]));
  return {
    prompt: `一个由若干个相同的小正方体搭成的几何体，俯视图如图，小正方形中的数字表示在该位置的小正方体的个数（下方是正面）。（1）这个几何体共有多少个小正方体？（2）主视图从左到右每一列各有几个小正方形？（3）左视图从左到右每一列各有几个小正方形？`,
    figure: <TopGrid h={h} />,
    steps: [`（1）把数字加起来：${h.flat().filter(Boolean).join(' + ')} = ${total}。`, `（2）主视图（从前往后看）每一列的高度是这一列中最大的数：${front.join('、')}。`, `（3）左视图（从左往右看），看到的是每一行（前后方向）中最大的数；左视图的左边对应后排，右边对应前排：${left.join('、')}。`],
    answer: `${total} 个；主视图 ${front.join('、')}；左视图 ${left.join('、')}`,
    fields: [
      { name: 't', label: '（1）小正方体个数', display: 'n', value: total },
      ...front.map((v, i) => ({ name: `f${i}`, label: `（2）主视图第 ${i + 1} 列`, display: `${i + 1}`, value: v })),
      ...left.map((v, i) => ({ name: `l${i}`, label: `（3）左视图第 ${i + 1} 列`, display: `${i + 1}`, value: v })),
    ],
  };
}

/** 由主视图和俯视图，求小正方体个数的最少、最多 */
export function genCubeRange() {
  let top;
  let colH;
  do {
    top = Array.from({ length: 2 }, () => Array.from({ length: 3 }, () => (Math.random() < 0.75 ? 1 : 0)));
    colH = [0, 1, 2].map(() => randInt(1, 3));
  } while ([0, 1, 2].some((c) => !top[0][c] && !top[1][c]) || top.flat().filter(Boolean).length < 4);
  const cnt = [0, 1, 2].map((c) => top[0][c] + top[1][c]);
  const max = cnt.reduce((s, n, c) => s + n * colH[c], 0);
  const min = cnt.reduce((s, n, c) => s + colH[c] + (n - 1), 0);
  return {
    prompt: `用小正方体搭一个几何体，它的主视图和俯视图如图（俯视图下方是正面）。搭这样的几何体，最少需要几个小正方体？最多需要几个？`,
    figure: (
      <div style={{ display: 'flex', gap: 20, alignItems: 'flex-end', flexWrap: 'wrap' }}>
        <ColumnView cols={colH} caption="主视图" />
        <figure style={{ margin: 0, textAlign: 'center' }}>
          <TopGrid h={top} labels={false} />
          <figcaption style={{ fontSize: '0.8em' }}>俯视图</figcaption>
        </figure>
      </div>
    ),
    steps: [
      `俯视图确定每个位置有没有方块：各列分别有 ${cnt.join('、')} 个位置。主视图确定每一列的最高层数：${colH.join('、')}。`,
      `最多：每个位置都堆到这一列的最高层数，${cnt.map((n, c) => `${n}×${colH[c]}`).join(' + ')} = ${max}。`,
      `最少：每一列只要有一个位置达到最高层数，其余位置各放 1 个，${cnt.map((n, c) => `(${colH[c]} + ${n - 1})`).join(' + ')} = ${min}。`,
    ],
    answer: `最少 ${min} 个，最多 ${max} 个`,
    fields: [
      { name: 'mn', label: '最少', display: 'n_{\\min}', value: min },
      { name: 'mx', label: '最多', display: 'n_{\\max}', value: max },
    ],
  };
}

/** 例 5 型：由三视图求表面积、体积 */
export function genViewsArea() {
  const kind = randInt(0, 2);
  if (kind === 0) {
    const d = pickOne([2, 4, 6, 8, 10]);
    const h = pickOne([3, 5, 6, 8, 10, 12]);
    const r = d / 2;
    const S = 2 * r * r + d * h; // ×π
    const V = r * r * h;
    return {
      prompt: `一个几何体的主视图和左视图都是长 ${d}、高 ${h} 的矩形，俯视图是直径为 ${d} 的圆。求这个几何体的表面积和体积（结果保留 ${m('\\pi')}）。`,
      figure: <GeoFig width={240} points={{ A: [0, 0], B: [2, 0], C: [2, 2 * (h / d)], D: [0, 2 * (h / d)], O: [4.2, 1] }} hide={['O', 'A', 'B', 'C', 'D']} segments={['AB', 'BC', 'CD', 'DA']} circles={[{ c: 'O', r: 1 }]} caption="主视图（左）与俯视图（右）" />,
      steps: [`由三视图可知这是一个圆柱，底面半径 ${r}，高 ${h}。`, `表面积 ${m(`2\\pi r^2 + 2\\pi r h = 2\\pi\\times ${r * r} + 2\\pi\\times ${r}\\times ${h} = ${S}\\pi`)}。`, `体积 ${m(`\\pi r^2 h = ${V}\\pi`)}。`],
      answer: `${S}π；${V}π`,
      fields: [
        { name: 'S', label: '表面积', display: 'S', type: 'expr', value: `${S}π`, placeholder: '如 6π' },
        { name: 'V', label: '体积', display: 'V', type: 'expr', value: `${V}π`, placeholder: '如 6π' },
      ],
    };
  }
  if (kind === 1) {
    const [r, h, l] = pickOne([
      [3, 4, 5],
      [6, 8, 10],
      [5, 12, 13],
      [9, 12, 15],
    ]);
    return {
      prompt: `一个几何体的主视图和左视图都是底边长 ${2 * r}、高 ${h} 的等腰三角形，俯视图是直径为 ${2 * r} 的圆（带圆心）。求它的侧面积和全面积（结果保留 ${m('\\pi')}）。`,
      steps: [`这是一个圆锥，底面半径 ${r}，高 ${h}，母线长 ${m(`l = \\sqrt{${r}^2 + ${h}^2} = ${l}`)}。`, `侧面积 ${m(`\\pi r l = ${r * l}\\pi`)}，全面积 ${m(`${r * l}\\pi + ${r * r}\\pi = ${r * l + r * r}\\pi`)}。`],
      answer: `${r * l}π；${r * l + r * r}π`,
      fields: [
        { name: 's', label: '侧面积', display: 'S_{侧}', type: 'expr', value: `${r * l}π`, placeholder: '如 6π' },
        { name: 't', label: '全面积', display: 'S_{全}', type: 'expr', value: `${r * l + r * r}π`, placeholder: '如 6π' },
      ],
    };
  }
  const a = randInt(2, 8);
  const b = randInt(2, 8);
  const c = randInt(2, 10);
  return {
    prompt: `一个长方体的主视图是长 ${a}、高 ${c} 的矩形，俯视图是长 ${a}、宽 ${b} 的矩形。求它的左视图的面积、长方体的表面积和体积。`,
    figure: (
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <GeoFig width={110} points={{ A: [0, 0], B: [a, 0], C: [a, c], D: [0, c] }} hide={['A', 'B', 'C', 'D']} segments={['AB', 'BC', 'CD', 'DA']} caption={`主视图 ${a}×${c}`} />
        <GeoFig width={110} points={{ A: [0, 0], B: [a, 0], C: [a, b], D: [0, b] }} hide={['A', 'B', 'C', 'D']} segments={['AB', 'BC', 'CD', 'DA']} caption={`俯视图 ${a}×${b}`} />
      </div>
    ),
    steps: [`主视图与俯视图「长对正」：长 ${a}；主视图给出高 ${c}；俯视图给出宽 ${b}。左视图是宽 × 高 = ${b} × ${c} = ${b * c}（「高平齐、宽相等」）。`, `表面积 ${m(`2(${a}\\times ${b} + ${a}\\times ${c} + ${b}\\times ${c}) = ${2 * (a * b + a * c + b * c)}`)}，体积 ${m(`${a}\\times ${b}\\times ${c} = ${a * b * c}`)}。`],
    answer: `${b * c}；${2 * (a * b + a * c + b * c)}；${a * b * c}`,
    fields: [
      { name: 'l', label: '左视图面积', display: 'S_{左}', value: b * c },
      { name: 'S', label: '表面积', display: 'S', value: 2 * (a * b + a * c + b * c) },
      { name: 'V', label: '体积', display: 'V', value: a * b * c },
    ],
  };
}
