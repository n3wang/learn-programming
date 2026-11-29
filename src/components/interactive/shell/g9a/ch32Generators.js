import React from 'react';
import { randInt, pickOne } from '../mathRandom';
import { m, shuffle, gcd, num } from '../examKit';
import { probTex } from './util';

/** 第三十二章 概率初步 — randomized items for MixedPractice. */

const KINDS = ['必然事件', '不可能事件', '随机事件'];
const pf = (name, label, a, b) => ({ name, label, display: `P`, value: a / b });
const ptex = (a, b) => m(probTex(a, b));
const fracPlain = (a, b) => {
  const g = gcd(a, b) || 1;
  return b / g === 1 ? String(a / g) : `${a / g}/${b / g}`;
};

/** 表格（列表法） */
function Grid({ rows, cols, cell, hi }) {
  return (
    <table style={{ fontSize: '0.85em', margin: '6px 0', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th />
          {cols.map((c) => (
            <th key={c} style={{ padding: '2px 6px' }}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r}>
            <th style={{ padding: '2px 6px' }}>{r}</th>
            {cols.map((c) => (
              <td key={c} style={{ padding: '2px 6px', textAlign: 'center', background: hi(r, c) ? 'rgba(224,36,94,0.18)' : undefined }}>
                {cell(r, c)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ---------------- 32.1 随机事件与概率 ---------------- */

const EVENTS = [
  ['太阳从东方升起', 0],
  ['在一个只装有白球的袋子里摸出一个红球', 1],
  ['掷一枚骰子，向上一面的点数是 7', 1],
  ['掷一枚骰子，向上一面的点数是 6', 2],
  ['掷一枚骰子，向上一面的点数不大于 6', 0],
  ['任意买一张电影票，座位号是偶数', 2],
  ['从 1, 2, 3 中任取两个数，和大于 1', 0],
  ['在标准大气压下，水加热到 100 ℃ 沸腾', 0],
  ['打开电视机，正在播放广告', 2],
  ['367 个人中至少有 2 人生日相同', 0],
  ['三条线段长 1, 2, 4，能围成三角形', 1],
  ['抛一枚硬币，正面向上', 2],
  ['13 个人中至少有 2 人出生月份相同', 0],
  ['明天会下雨', 2],
  ['任意画一个三角形，内角和是 360°', 1],
];

/** 必然 / 不可能 / 随机事件 */
export function genEventKind() {
  const [e1, e2] = shuffle(EVENTS).slice(0, 2);
  const why = (k) => ['一定会发生', '一定不会发生', '可能发生也可能不发生'][k];
  return {
    prompt: `指出下列事件是必然事件、不可能事件还是随机事件：①${e1[0]}；②${e2[0]}。`,
    steps: [`①${e1[0]}：${why(e1[1])}，是${KINDS[e1[1]]}。`, `②${e2[0]}：${why(e2[1])}，是${KINDS[e2[1]]}。`],
    answer: `①${KINDS[e1[1]]}；②${KINDS[e2[1]]}`,
    fields: [
      { name: 'a', label: '①', type: 'choice', options: KINDS, value: KINDS[e1[1]] },
      { name: 'b', label: '②', type: 'choice', options: KINDS, value: KINDS[e2[1]] },
    ],
  };
}

/** 例 1 / 例 2 型：等可能结果的概率 */
export function genSimpleProb() {
  const kind = randInt(0, 2);
  if (kind === 0) {
    const evs = [
      ['点数为 2', [2]],
      ['点数为奇数', [1, 3, 5]],
      ['点数为偶数', [2, 4, 6]],
      ['点数大于 2 且小于 5', [3, 4]],
      ['点数是 3 的倍数', [3, 6]],
      ['点数大于 4', [5, 6]],
      ['点数不小于 3', [3, 4, 5, 6]],
      ['点数是质数', [2, 3, 5]],
    ];
    const [e1, e2] = shuffle(evs).slice(0, 2);
    return {
      prompt: `掷一枚质地均匀的骰子，观察向上一面的点数，求下列事件的概率：（1）${e1[0]}；（2）${e2[0]}。`,
      steps: ['向上一面的点数可能为 1, 2, 3, 4, 5, 6，共 6 种，这些结果出现的可能性相等。', `（1）${e1[0]}：${e1[1].join(', ')}，共 ${e1[1].length} 种，${m(`P = ${probTex(e1[1].length, 6)}`)}。`, `（2）${e2[0]}：${e2[1].join(', ')}，共 ${e2[1].length} 种，${m(`P = ${probTex(e2[1].length, 6)}`)}。`],
      answer: `${fracPlain(e1[1].length, 6)}；${fracPlain(e2[1].length, 6)}`,
      fields: [pf('a', `（1）${e1[0]}`, e1[1].length, 6), pf('b', `（2）${e2[0]}`, e2[1].length, 6)],
    };
  }
  if (kind === 1) {
    const r = randInt(2, 4);
    const g = randInt(1, 3);
    const y = randInt(1, 3);
    const n = r + g + y;
    return {
      prompt: `一个可以自由转动的转盘分成 ${n} 个大小相同的扇形，其中红色 ${r} 个、绿色 ${g} 个、黄色 ${y} 个。转动转盘，求：（1）指针指向红色；（2）指针指向红色或黄色；（3）指针不指向红色的概率。`,
      steps: [`共 ${n} 种等可能的结果。`, `（1）红色 ${r} 种：${ptex(r, n)}。`, `（2）红色或黄色 ${r + y} 种：${ptex(r + y, n)}。`, `（3）不指向红色 ${n - r} 种：${ptex(n - r, n)}，正好是 ${m(`1 - ${probTex(r, n)}`)}。`],
      answer: `${fracPlain(r, n)}；${fracPlain(r + y, n)}；${fracPlain(n - r, n)}`,
      fields: [pf('a', '（1）红色', r, n), pf('b', '（2）红色或黄色', r + y, n), pf('c', '（3）不指向红色', n - r, n)],
    };
  }
  const red = randInt(2, 7);
  const green = randInt(1, 6);
  return {
    prompt: `不透明袋子中装有 ${red} 个红球、${green} 个绿球，这些球除颜色外无其他差别。从袋子中随机摸出 1 个球，摸出红球和摸出绿球的概率分别是多少？`,
    steps: [`共 ${red + green} 个球，每个球被摸到的可能性相等。`, `${m(`P(\\text{红}) = ${probTex(red, red + green)}`)}，${m(`P(\\text{绿}) = ${probTex(green, red + green)}`)}。${red === green ? '可能性相等。' : `红球多，摸出红球的可能性${red > green ? '大' : '小'}。`}`],
    answer: `${fracPlain(red, red + green)}；${fracPlain(green, red + green)}`,
    fields: [pf('r', '红球', red, red + green), pf('g', '绿球', green, red + green)],
  };
}

/** 加球使概率达到指定值；扫雷型比较 */
export function genBallAdjust() {
  if (Math.random() < 0.5) {
    for (;;) {
      const red = randInt(1, 6);
      const white = randInt(2, 9);
      const x = randInt(1, 8);
      const n = red + x + white;
      const g = gcd(red + x, n);
      if (n / g > 12) continue;
      return {
        prompt: `袋中有 ${red} 个红球和 ${white} 个白球（除颜色外都相同）。再放入几个红球，才能使从中随机摸出一个球是红球的概率为 ${ptex(red + x, n)}？`,
        steps: [`设再放入 ${m('x')} 个红球：${m(`\\dfrac{${red} + x}{${red + white} + x} = ${probTex(red + x, n)}`)}。`, `解得 ${m(`x = ${x}`)}（检验：${m(`\\dfrac{${red + x}}{${n}} = ${probTex(red + x, n)}`)}）。`],
        answer: `${x} 个`,
        fields: [{ name: 'x', label: '放入红球个数', display: 'x', value: x }],
      };
    }
  }
  const mines = pickOne([10, 12, 15]);
  const around = pickOne([1, 2, 3]);
  const A = 8;
  const B = 81 - 9;
  const pA = around / A;
  const pB = (mines - around) / B;
  return {
    prompt: `在一个 9×9 的「扫雷」雷区中随机埋藏着 ${mines} 颗地雷，每格最多 1 颗。第一次点击后出现数字 ${around}，表示它周围的 8 个方格（A 区域）中有 ${around} 颗地雷，其余方格是 B 区域。分别求点击 A 区域、B 区域任一方格遇到地雷的概率，下一步应点击哪个区域？`,
    steps: [`A 区域 8 格，有 ${around} 颗雷：${ptex(around, 8)}。`, `B 区域 ${m(`81 - 9 = ${B}`)} 格，有 ${m(`${mines} - ${around} = ${mines - around}`)} 颗雷：${ptex(mines - around, B)}。`, `${m(`${probTex(around, 8)} ${pA > pB ? '>' : '<'} ${probTex(mines - around, B)}`)}，应点击 ${pA > pB ? 'B' : 'A'} 区域。`],
    answer: `${fracPlain(around, 8)}；${fracPlain(mines - around, B)}；点 ${pA > pB ? 'B' : 'A'}`,
    fields: [pf('a', 'A 区域', around, 8), pf('b', 'B 区域', mines - around, B), { name: 'c', label: '下一步点击', type: 'choice', options: ['A', 'B'], value: pA > pB ? 'B' : 'A' }],
  };
}

/* ---------------- 32.2 用列举法求概率 ---------------- */

/** 例 2 型：两枚骰子 */
export function genTwoDice() {
  const evs = [
    ['两枚骰子的点数相同', (a, b) => a === b],
    [`两枚骰子点数的和是 ${pickOne([5, 6, 7, 8, 9, 10])}`, null],
    [`至少有一枚骰子的点数为 ${randInt(1, 6)}`, null],
    ['两枚骰子点数的和大于 9', (a, b) => a + b > 9],
    ['两枚骰子点数的积是奇数', (a, b) => (a * b) % 2 === 1],
    ['第一枚的点数比第二枚大', (a, b) => a > b],
  ].map(([label, f]) => {
    if (f) return [label, f];
    const v = Number(label.match(/\d+$/)[0]);
    return label.startsWith('两枚') ? [label, (a, b) => a + b === v] : [label, (a, b) => a === v || b === v];
  });
  const [e1, e2] = shuffle(evs).slice(0, 2);
  const D = [1, 2, 3, 4, 5, 6];
  const cnt = (f) => D.reduce((s, a) => s + D.filter((b) => f(a, b)).length, 0);
  const c1 = cnt(e1[1]);
  const c2 = cnt(e2[1]);
  return {
    prompt: `同时掷两枚质地均匀的骰子，计算下列事件的概率：（1）${e1[0]}；（2）${e2[0]}。`,
    figure: <Grid rows={D.map((d) => `第一枚 ${d}`)} cols={D} cell={(r, c) => `${r.slice(-1)},${c}`} hi={(r, c) => e1[1](Number(r.slice(-1)), c)} />,
    steps: ['列表：两枚骰子的点数共有 6 × 6 = 36 种可能，它们出现的可能性相等。', `（1）${e1[0]}的结果有 ${c1} 种（表中着色）：${ptex(c1, 36)}。`, `（2）${e2[0]}的结果有 ${c2} 种：${ptex(c2, 36)}。`],
    answer: `${fracPlain(c1, 36)}；${fracPlain(c2, 36)}`,
    fields: [pf('a', `（1）${e1[0]}`, c1, 36), pf('b', `（2）${e2[0]}`, c2, 36)],
  };
}

/** 两次摸球：放回 / 不放回 */
export function genTwoDraws() {
  const back = Math.random() < 0.5;
  const red = randInt(1, 3);
  const white = randInt(1, 3);
  const balls = [...Array.from({ length: red }, (_, i) => `红${red > 1 ? i + 1 : ''}`), ...Array.from({ length: white }, (_, i) => `白${white > 1 ? i + 1 : ''}`)];
  const pairs = [];
  balls.forEach((a, i) => balls.forEach((b, j) => (back || i !== j) && pairs.push([a, b])));
  const same = pairs.filter(([a, b]) => a[0] === b[0]).length;
  const bothRed = pairs.filter(([a, b]) => a[0] === '红' && b[0] === '红').length;
  const n = pairs.length;
  return {
    prompt: `不透明袋子中装有 ${red} 个红球、${white} 个白球，除颜色外无其他差别。随机摸出 1 个球，${back ? '放回并摇匀' : '不放回'}，再随机摸出 1 个。求：（1）两次摸到相同颜色的球；（2）两次都摸到红球的概率。`,
    figure: <Grid rows={balls} cols={balls} cell={(r, c) => (back || r !== c ? `${r}${c}` : '—')} hi={(r, c) => (back || r !== c) && r[0] === c[0]} />,
    steps: [
      `给球编号后列表（行：第一次，列：第二次）${back ? '' : '；不放回，同一个球不能摸两次，对角线去掉'}：共 ${m(`${balls.length}\\times ${back ? balls.length : balls.length - 1} = ${n}`)} 种等可能的结果。`,
      `（1）颜色相同的有 ${same} 种：${ptex(same, n)}。`,
      `（2）两次都是红球的有 ${bothRed} 种：${ptex(bothRed, n)}。`,
    ],
    answer: `${fracPlain(same, n)}；${fracPlain(bothRed, n)}`,
    fields: [pf('a', '（1）颜色相同', same, n), pf('b', '（2）都是红球', bothRed, n)],
  };
}

/** 例 3 型：三步试验，画树状图 */
export function genTreeDiagram() {
  const kind = randInt(0, 1);
  if (kind === 0) {
    const evs = [
      ['三辆车全部直行', (s) => s.every((d) => d === '直')],
      ['两辆车向右转，一辆车向左转', (s) => s.filter((d) => d === '右').length === 2 && s.includes('左')],
      ['至少有两辆车向左转', (s) => s.filter((d) => d === '左').length >= 2],
      ['三辆车行驶方向各不相同', (s) => new Set(s).size === 3],
      ['恰好有一辆车直行', (s) => s.filter((d) => d === '直').length === 1],
    ];
    const [e1, e2] = shuffle(evs).slice(0, 2);
    const all = [];
    for (const a of '直左右') for (const b of '直左右') for (const c of '直左右') all.push([a, b, c]);
    const c1 = all.filter(e1[1]).length;
    const c2 = all.filter(e2[1]).length;
    return {
      prompt: `经过某十字路口的汽车，可能直行，也可能向左转或向右转，这三种可能性大小相同。求三辆汽车经过这个十字路口时，下列事件的概率：（1）${e1[0]}；（2）${e2[0]}。`,
      steps: ['画树状图：第一辆 3 种，每种之后第二辆 3 种，再之后第三辆 3 种，共 3 × 3 × 3 = 27 种等可能的结果。', `（1）${e1[0]}：${c1} 种，${ptex(c1, 27)}。`, `（2）${e2[0]}：${c2} 种，${ptex(c2, 27)}。`],
      answer: `${fracPlain(c1, 27)}；${fracPlain(c2, 27)}`,
      fields: [pf('a', `（1）${e1[0]}`, c1, 27), pf('b', `（2）${e2[0]}`, c2, 27)],
    };
  }
  const evs = [
    ['三枚都正面向上', (s) => s.every((d) => d === '正')],
    ['恰好两枚正面向上', (s) => s.filter((d) => d === '正').length === 2],
    ['至少一枚正面向上', (s) => s.includes('正')],
    ['恰好一枚反面向上', (s) => s.filter((d) => d === '反').length === 1],
  ];
  const [e1, e2] = shuffle(evs).slice(0, 2);
  const all = [];
  for (const a of '正反') for (const b of '正反') for (const c of '正反') all.push([a, b, c]);
  const c1 = all.filter(e1[1]).length;
  const c2 = all.filter(e2[1]).length;
  return {
    prompt: `同时抛掷三枚质地均匀的硬币，求下列事件的概率：（1）${e1[0]}；（2）${e2[0]}。`,
    steps: ['画树状图：共 2 × 2 × 2 = 8 种等可能的结果：正正正、正正反、正反正、正反反、反正正、反正反、反反正、反反反。', `（1）${e1[0]}：${c1} 种，${ptex(c1, 8)}。`, `（2）${e2[0]}：${c2} 种，${ptex(c2, 8)}。${e2[0].startsWith('至少') ? `（也可以用 ${m('1 - P(\\text{三枚都反面}) = 1 - \\frac{1}{8}')}）` : ''}`],
    answer: `${fracPlain(c1, 8)}；${fracPlain(c2, 8)}`,
    fields: [pf('a', `（1）${e1[0]}`, c1, 8), pf('b', `（2）${e2[0]}`, c2, 8)],
  };
}

/* ---------------- 32.3 用频率估计概率 ---------------- */

/** 频率稳定值 → 估计概率，再做应用 */
export function genFrequency() {
  const kind = randInt(0, 2);
  if (kind === 0) {
    const p = pickOne([0.8, 0.85, 0.9, 0.95]);
    const ns = [50, 270, 400, 750, 1500, 3500, 7000, 14000];
    const ms = ns.map((n) => Math.round(n * (p + (Math.random() - 0.5) * (0.12 / Math.sqrt(n / 50)))));
    const plant = pickOne([10000, 20000, 40000, 60000]);
    const need = Math.round(plant * p);
    return {
      prompt: `某林业部门考察一种幼树在一定条件下的移植成活率，统计结果如下表。（1）估计这种幼树移植成活的概率；（2）要成活 ${need} 棵，大约需要移植多少棵？`,
      figure: (
        <table style={{ fontSize: '0.82em' }}>
          <tbody>
            <tr>
              <th>移植总数 n</th>
              {ns.map((n) => (
                <td key={n}>{n}</td>
              ))}
            </tr>
            <tr>
              <th>成活数 m</th>
              {ms.map((v, i) => (
                <td key={i}>{v}</td>
              ))}
            </tr>
            <tr>
              <th>频率 m/n</th>
              {ns.map((n, i) => (
                <td key={n}>{(ms[i] / n).toFixed(3)}</td>
              ))}
            </tr>
          </tbody>
        </table>
      ),
      steps: [`随着移植数增加，频率越来越稳定在 ${p} 附近，所以成活的概率约为 ${p}。`, `需要移植约 ${m(`${need}\\div ${p} = ${num(need / p)}`)} 棵。`],
      answer: `约 ${p}；约 ${num(need / p)} 棵`,
      fields: [
        { name: 'p', label: '（1）成活概率（取稳定值）', display: 'P', value: p, tol: 0.02 },
        { name: 'n', label: '（2）约需移植（棵）', display: 'n', value: plant },
      ],
    };
  }
  if (kind === 1) {
    const N = pickOne([500, 800, 1000, 1200, 1500, 2000]);
    const a = pickOne([50, 80, 100, 120, 150, 200].filter((v) => v < N / 4));
    const n = pickOne([100, 150, 200, 250]);
    const mm = (a * n) / N;
    if (!Number.isInteger(mm)) return genFrequency();
    return {
      prompt: `为估计池塘里有多少条鱼，先捕上 ${a} 条做上标记后放回。过一段时间，等带标记的鱼完全混合于鱼群后，再捕上 ${n} 条，发现其中带标记的鱼有 ${mm} 条。估计池塘里有多少条鱼？`,
      steps: [`第二次捕到的鱼中带标记的频率是 ${m(`\\dfrac{${mm}}{${n}}`)}，用它估计「带标记的鱼占全部鱼的比例」：${m(`\\dfrac{${a}}{N} \\approx \\dfrac{${mm}}{${n}}`)}。`, `${m(`N \\approx ${a}\\times\\dfrac{${n}}{${mm}} = ${N}`)}（条）。`],
      answer: `约 ${N} 条`,
      fields: [{ name: 'N', label: '鱼的条数', display: 'N', value: N }],
    };
  }
  const p = pickOne([0.1, 0.2, 0.25, 0.3, 0.4]);
  const total = pickOne([20, 40, 50, 80, 100].filter((t) => Number.isInteger(t * p)));
  const trials = pickOne([200, 400, 500, 1000]);
  const hits = Math.round(trials * (p + (Math.random() - 0.5) * 0.02));
  return {
    prompt: `一个不透明的盒子里有 ${total} 个除颜色外都相同的球，其中只有红球和白球。每次摸出一个球记下颜色再放回摇匀，重复摸了 ${trials} 次，其中 ${hits} 次摸到红球。估计盒子里大约有多少个红球？`,
    steps: [`摸到红球的频率 ${m(`\\dfrac{${hits}}{${trials}} \\approx ${num(hits / trials, 3)}`)}，大量重复试验时频率稳定在概率附近，估计 ${m(`P(\\text{红}) \\approx ${p}`)}。`, `红球约 ${m(`${total}\\times ${p} = ${num(total * p)}`)} 个。`],
    answer: `约 ${num(total * p)} 个`,
    fields: [{ name: 'r', label: '红球约（个）', display: 'n', value: total * p, tol: 1 }],
  };
}
