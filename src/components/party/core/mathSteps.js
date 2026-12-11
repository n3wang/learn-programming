/**
 * Step-by-step "how to solve it" for a missed question from mathQuestions.js.
 * Pure: explainQuestion(q) reads the question text (q.lines) and returns
 * steps, or null for kinds with no walkthrough yet (MathExplain.js draws them).
 *
 * A step is {say, vars, rows}:
 *  - `say` is a short {en, zh, es} sentence with {name} slots;
 *  - `vars` fills those slots with colored chips ({t, c});
 *  - `rows` are lines of math tokens: a plain string, a chip
 *    {t, c, x?: crossed out, to?: new value written above},
 *    or a stacked fraction {top: [tokens], bot: [tokens]}.
 * Colors are keys: the same key = the same number moving through the steps,
 * so students can follow it with their eyes.
 */

const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const dash = (n) => (n < 0 ? `−${-n}` : String(n));
const num = (s) => Number(String(s).replace(/−/g, '-'));
const chip = (t, c, extra) => ({t: t != null && typeof t === 'object' ? t : String(t), c, ...extra});
const frac = (top, bot) => ({top: [].concat(top), bot: [].concat(bot)});

/** p/q reduced, as tokens: a whole number or a stacked fraction (sign on top). */
function rational(p, q, c) {
  if (q < 0) {
    p = -p;
    q = -q;
  }
  const g = gcd(Math.abs(p), q);
  const n = p / g;
  const d = q / g;
  return d === 1 ? [chip(dash(n), c)] : [frac(chip(dash(n), c), chip(d, c))];
}

const coefText = (k) => (k === 1 ? '' : k === -1 ? '−' : dash(k));

// ——— fractions ———

function explainSimplify(n, d) {
  const g = gcd(n, d);
  if (g === 1) return null;
  const tn = n / g;
  const td = d / g;
  const result = td === 1 ? [chip(tn, 'ans')] : [frac(chip(tn, 'ans'), chip(td, 'ans'))];
  return [
    {
      say: {
        en: 'Find the biggest number that fits into both {n} and {d}. It is {g}.',
        zh: '找出能同时整除 {n} 和 {d} 的最大的数：{g}。',
        es: 'Busca el número más grande que divide a {n} y a {d}. Es {g}.',
      },
      vars: {n: chip(n), d: chip(d), g: chip(g, 'g')},
      rows: [[frac(chip(n), chip(d)), ' = ', frac([String(tn), ' × ', chip(g, 'g')], [String(td), ' × ', chip(g, 'g')])]],
    },
    {
      say: {
        en: 'The {g} on top and the {g} on the bottom cancel out. What is left is the answer.',
        zh: '分子的 {g} 和分母的 {g} 互相约掉，剩下的就是答案。',
        es: 'El {g} de arriba y el {g} de abajo se cancelan. Lo que queda es la respuesta.',
      },
      vars: {g: chip(g, 'g')},
      rows: [[frac([String(tn), ' × ', chip(g, 'g', {x: true})], [String(td), ' × ', chip(g, 'g', {x: true})]), ' = ', ...result]],
    },
  ];
}

const PAIRS = [
  // [top, bottom, color, diagonal?]
  ['a', 'd', 'c1', true],
  ['c', 'b', 'c2', true],
  ['a', 'b', 'c3', false],
  ['c', 'd', 'c4', false],
];

function explainMultiply(a, b, c, d) {
  const v = {a, b, c, d};
  const steps = [];
  for (const [p, q, color, diagonal] of PAIRS) {
    const g = gcd(v[p], v[q]);
    if (g <= 1) continue;
    const before = {...v};
    v[p] /= g;
    v[q] /= g;
    const cell = (k) => (k === p || k === q ? chip(before[k], color, {x: true, to: String(v[k])}) : chip(before[k], null));
    steps.push({
      say: diagonal
        ? {
            en: 'Cross-cancel first: {x} and {y} can both be divided by {g}. Smaller numbers = easier math!',
            zh: '先交叉约分：{x} 和 {y} 都能被 {g} 整除。数字变小，算起来更容易！',
            es: 'Primero cancela en cruz: {x} y {y} se pueden dividir entre {g}. ¡Números más pequeños = cuentas más fáciles!',
          }
        : {
            en: '{x} and {y} are in the same fraction and both divide by {g}. Cancel them too.',
            zh: '{x} 和 {y} 在同一个分数里，都能被 {g} 整除，也约掉。',
            es: '{x} y {y} están en la misma fracción y ambos se dividen entre {g}. Cancélalos también.',
          },
      vars: {x: chip(before[p], color), y: chip(before[q], color), g: chip(g, color)},
      rows: [[frac(cell('a'), cell('b')), ' × ', frac(cell('c'), cell('d'))]],
    });
  }
  const top = v.a * v.c;
  const bot = v.b * v.d;
  const g = gcd(top, bot);
  const result = bot / g === 1 ? [chip(top / g, 'ans')] : [frac(chip(top / g, 'ans'), chip(bot / g, 'ans'))];
  const multRow = [
    frac(chip(v.a, 'top'), chip(v.b, 'bot')),
    ' × ',
    frac(chip(v.c, 'top'), chip(v.d, 'bot')),
    ' = ',
    frac([chip(v.a, 'top'), ' × ', chip(v.c, 'top')], [chip(v.b, 'bot'), ' × ', chip(v.d, 'bot')]),
    ' = ',
  ];
  if (g > 1) multRow.push(frac(String(top), String(bot)), ' = ');
  multRow.push(...result);
  steps.push({
    say: {
      en: steps.length
        ? 'Now multiply straight across: {top} × {top}, and {bot} × {bot}.'
        : 'Nothing cancels, so multiply straight across: {top} × {top}, and {bot} × {bot}.',
      zh: '分子乘分子（{top}），分母乘分母（{bot}）。',
      es: steps.length
        ? 'Ahora multiplica en línea recta: {top} × {top}, y {bot} × {bot}.'
        : 'No se cancela nada, así que multiplica en línea recta: {top} × {top}, y {bot} × {bot}.',
    },
    vars: {
      top: chip({en: 'top', zh: '上', es: 'arriba'}, 'top'),
      bot: chip({en: 'bottom', zh: '下', es: 'abajo'}, 'bot'),
    },
    rows: [multRow],
  });
  if (g > 1) {
    steps.push({
      say: {
        en: 'Last check: {top} and {bot} still share {g}, so divide both by {g}.',
        zh: '最后检查：{top} 和 {bot} 还有公因数 {g}，都除以 {g}。',
        es: 'Último paso: {top} y {bot} todavía comparten {g}, así que divide ambos entre {g}.',
      },
      vars: {top: chip(top), bot: chip(bot), g: chip(g, 'g')},
      rows: [],
    });
  }
  return steps;
}

// ——— linear equations & one-sided inequalities ———

const FLIP = {'<': '>', '>': '<', '≤': '≥', '≥': '≤'};
const LIN = /^(−?)(\d*)x(?:\s*([+−])\s*(\d+))?\s*(=|<|>|≤|≥)\s*(−?\d+)$/;

/** The left side k·x + b as tokens, with k and b colored (b may be crossed out). */
function lhs(k, b, {bX = false} = {}) {
  const out = [];
  if (k !== 1) out.push(chip(coefText(k), 'k'));
  out.push('x');
  if (b) out.push(b > 0 ? ' + ' : ' − ', chip(Math.abs(b), 'b', bX ? {x: true} : undefined));
  return out;
}

function explainLinear(k, b, op, rhs, answerText) {
  const ineq = op !== '=';
  const steps = [];
  const right = rhs - b;
  if (b) {
    const add = b < 0;
    steps.push({
      say: add
        ? {
            en: 'Goal: get x alone. The x side has {b}. Do the opposite: add {n} to BOTH sides.',
            zh: '目标：让 x 单独留下。x 这边有 {b}，做相反的事：两边都加 {n}。',
            es: 'Meta: dejar la x sola. Ese lado tiene {b}. Haz lo contrario: suma {n} en AMBOS lados.',
          }
        : {
            en: 'Goal: get x alone. The x side has {b}. Do the opposite: subtract {n} from BOTH sides.',
            zh: '目标：让 x 单独留下。x 这边有 {b}，做相反的事：两边都减 {n}。',
            es: 'Meta: dejar la x sola. Ese lado tiene {b}. Haz lo contrario: resta {n} en AMBOS lados.',
          },
      vars: {b: chip(`${b > 0 ? '+' : '−'}${Math.abs(b)}`, 'b'), n: chip(Math.abs(b), 'b')},
      rows: [
        [
          ...lhs(k, b, {bX: true}),
          add ? ' + ' : ' − ',
          chip(Math.abs(b), 'b', {x: true}),
          ` ${op} `,
          dash(rhs),
          add ? ' + ' : ' − ',
          chip(Math.abs(b), 'b'),
        ],
        [...lhs(k, 0), ` ${op} `, chip(dash(right), 'r')],
      ],
    });
  }
  if (k !== 1) {
    const flip = ineq && k < 0;
    const finalOp = flip ? FLIP[op] : op;
    const opTok = flip ? chip(finalOp, 'flip') : op;
    const say =
      k === -1
        ? {
            en: '−x means −1 × x. Divide both sides by {k} (it just flips every sign).',
            zh: '−x 就是 −1 × x。两边同时除以 {k}（相当于每个符号都变号）。',
            es: '−x significa −1 × x. Divide ambos lados entre {k} (solo cambia los signos).',
          }
        : {
            en: 'x is being multiplied by {k}. Do the opposite: divide BOTH sides by {k}.',
            zh: 'x 被乘了 {k}。做相反的事：两边都除以 {k}。',
            es: 'x está multiplicada por {k}. Haz lo contrario: divide AMBOS lados entre {k}.',
          };
    const rows = [
      [
        frac([chip(dash(k), 'k', {x: true}), 'x'], chip(dash(k), 'k', {x: true})),
        ' ',
        opTok,
        ' ',
        frac(chip(dash(right), b ? 'r' : null), chip(dash(k), 'k')),
      ],
      ['x ', opTok, ' ', ...rational(right, k, 'ans')],
    ];
    if (answerText && /\./.test(answerText)) rows[1].push(' = ', chip(answerText.replace(/-/g, '−'), 'ans'));
    const divide = {say, vars: {k: chip(dash(k), 'k')}, rows};
    if (!flip) steps.push(divide);
    if (flip) {
      steps.push({
        say: {
          en: 'Watch out! Dividing (or multiplying) by a NEGATIVE number flips the sign: {a} turns into {b}.',
          zh: '注意！除以（或乘以）负数时，不等号要反向：{a} 变成 {b}。',
          es: '¡Cuidado! Dividir (o multiplicar) por un número NEGATIVO voltea el signo: {a} se vuelve {b}.',
        },
        vars: {a: chip(op, 'flip'), b: chip(finalOp, 'flip')},
        rows: [],
      });
      steps.push(divide);
    } else if (k < 0 && !ineq) {
      steps.push({
        say: {
          en: 'Sign rule: − ÷ − = +, and + ÷ − = −.',
          zh: '符号规则：负 ÷ 负 = 正，正 ÷ 负 = 负。',
          es: 'Regla de signos: − ÷ − = +, y + ÷ − = −.',
        },
        vars: {},
        rows: [],
      });
    }
  }
  // Check by plugging a whole-number answer back in (equations only).
  if (!ineq && right % k === 0) {
    const x = right / k;
    const row = [];
    if (k !== 1) row.push(chip(dash(k), 'k'), ' × ');
    row.push(chip(x < 0 ? `(${dash(x)})` : String(x), 'ans'));
    if (b) row.push(b > 0 ? ' + ' : ' − ', chip(Math.abs(b), 'b'));
    row.push(' = ', dash(rhs), ' ✓');
    steps.push({
      say: {
        en: 'Check: put {x} back in place of x.',
        zh: '检验：把 {x} 代回 x。',
        es: 'Comprueba: pon {x} en lugar de x.',
      },
      vars: {x: chip(dash(x), 'ans')},
      rows: [row],
    });
  }
  return steps;
}

/** Steps for a missed question, or null when this kind of problem has no walkthrough. */
export function explainQuestion(q) {
  if (!q || !Array.isArray(q.lines)) return null;
  const first = typeof q.lines[0] === 'string' ? q.lines[0].trim() : '';
  const second = typeof q.lines[1] === 'string' ? q.lines[1].trim() : '';
  let m = /^(\d+)\/(\d+)\s*=\s*\?$/.exec(first);
  if (m) return explainSimplify(+m[1], +m[2]);
  m = /^(\d+)\/(\d+)\s*×\s*(\d+)\/(\d+)\s*=\s*\?$/.exec(first);
  if (m) return explainMultiply(+m[1], +m[2], +m[3], +m[4]);
  m = LIN.exec(first);
  if (m && (second === 'x = ?' || second === 'x ?')) {
    const k = (m[1] ? -1 : 1) * (m[2] ? +m[2] : 1);
    const b = m[3] ? (m[3] === '+' ? 1 : -1) * +m[4] : 0;
    if (!k) return null;
    return explainLinear(k, b, m[5], num(m[6]), q.a == null ? '' : String(q.a));
  }
  return null;
}
