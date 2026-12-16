/** Chapter 10: van Kampen diagrams, quasi-isometries, area, thin triangles, combings. */
import {add, sub, scale, pol, lerp, abs, range, sample, f, TAU, O} from '../complexExplorer/cx';
import {L, D, T, F, P, PO, S, CIR} from '../complexExplorer/draw';
import {isCap, flipCase, wordInv, wordText, reduce, mod} from './groups';
import {plain, link, partOf, letterTone, letterText, wordRows, yes, tone} from './shapes';

const PI = Math.PI;
const grid = (x0, x1, y0, y1) => ({t: 'segs', segs: [...range(x1 - x0 + 1).map((i) => [[x0 + i, y0], [x0 + i, y1]]), ...range(y1 - y0 + 1).map((j) => [[x0, y0 + j], [x1, y0 + j]])], c: 'muted', w: 0.8, o: 0.7});

/* ---------- the diagram that proves k⁴ = 1 in the quaternion group ---------- */
const QV = {O: [-1.5, 0], A: [0, -1.5], B: [1.5, 0], C: [0, 1.5], u: [0.25, 0.45], v: [0.2, -0.45], w: [-0.6, -0.12]};
const QN = {O: '1', A: 'k', B: '−1', C: '−k', u: '−j', v: '−i', w: 'j'};
const QE = [['O', 'A', 'k'], ['A', 'B', 'k'], ['B', 'C', 'k'], ['C', 'O', 'k'], ['B', 'u', 'j'], ['u', 'O', 'j'], ['A', 'v', 'j'], ['O', 'w', 'j'], ['u', 'v', 'k'], ['v', 'w', 'k']];
const QCELLS = [['A', 'B', 'u', 'v'], ['O', 'A', 'v', 'w'], ['u', 'O', 'w', 'v'], ['B', 'C', 'O', 'u']];
const QTEXT = ['k j k = j', 'k j k = j', 'k² = j²', 'k² = j²'];

/* ---------- small cancellation ---------- */
const turns = (w) => range(w.length).map((i) => w.slice(i) + w.slice(0, i));
const star = (r) => [...new Set([...turns(r), ...turns(wordInv(r))])];
/** Longest piece that starts at each letter of the cyclic word r. */
const pieceAt = (r) => turns(r).map((u) => Math.max(0, ...star(r).filter((v) => v !== u).map((v) => { let k = 0; while (k < u.length && u[k] === v[k]) k += 1; return k; })));
/** Fewest pieces that make up the whole relator, with their starting points. */
const cover = (r) => {
  const len = pieceAt(r);
  if (len.some((x) => x === 0)) return null;
  return range(r.length).map((s) => {
    const cuts = [];
    for (let i = s; i < s + r.length; i += len[i % r.length]) cuts.push(i);
    return cuts;
  }).sort((a, b) => a.length - b.length)[0];
};
const RELATORS = ['abAB', 'abABcdCD', 'aabb', 'abaBAB', 'aaaaa', 'aabbccdd'];

/* ---------- Dehn's algorithm ---------- */
const dehnSteps = (word, r) => {
  const steps = [{w: word}];
  const all = star(r);
  for (let guard = 0; guard < 20; guard++) {
    const cur = steps[steps.length - 1];
    const {w} = cur;
    let next = null;
    const free = range(Math.max(0, w.length - 1)).find((i) => w[i + 1] === flipCase(w[i]));
    if (free !== undefined) next = [free, free + 2, '', 'cancel a letter with its inverse'];
    for (let len = Math.min(r.length, w.length); !next && len > r.length / 2; len--) {
      for (let i = 0; i + len <= w.length && !next; i++) {
        const hit = all.find((u) => u.startsWith(w.slice(i, i + len)));
        if (hit) next = [i, i + len, wordInv(hit.slice(len)), `${len} letters of the relator become ${r.length - len}`];
      }
    }
    if (!next) break;
    cur.mark = [next[0], next[1]];
    steps.push({w: w.slice(0, next[0]) + next[2] + w.slice(next[1]), say: next[3]});
  }
  return steps;
};
const SURFACE = 'abABcdCD';
const DEHN = [
  {label: 'surface group: a word equal to 1', r: SURFACE, w: reduce('abABcdCCDabABc')},
  {label: 'surface group: another one', r: SURFACE, w: reduce('abABcdDabABcdCCD')},
  {label: 'surface group: not equal to 1', r: SURFACE, w: 'abABabAB'},
  {label: 'ℤ × ℤ: a² b a⁻² b⁻¹', r: 'abAB', w: 'aabAAB'},
  {label: 'ℤ × ℤ: a² b² a⁻² b⁻²', r: 'abAB', w: 'aabbAABB'},
];

/* ---------- maps between lines ---------- */
const MAPS = [
  {label: 'rounding down', f: (x) => Math.floor(x), y: [-12, 12], good: true},
  {label: '2x + 3 sin 2x', f: (x) => 2 * x + 3 * Math.sin(2 * x), y: [-26, 26], good: true},
  {label: 'x²', f: (x) => x * x, y: [-30, 110], good: false},
  {label: '3 sin x', f: (x) => 3 * Math.sin(x), y: [-12, 12], good: false},
];

export const G10 = {
  vanKampenGrid: {
    title: 'A proof that you can see',
    subtitle: 'The boundary reads the word, each tile uses the relation ab = ba once',
    fig: '10.1 – 10.3',
    formula: '$b^n a^m b^{-n}a^{-m}=1$',
    params: [S('m', 'm', 1, 5, 1, 2, 'steps along a'), S('n', 'n', 1, 4, 1, 2, 'steps along b'), S('k', 'tiles', 0, 20, 1, 3, 'fill the diagram tile by tile')],
    compute({m, n, k}) {
      const fill = Math.min(k, m * n);
      // Tiles are filled from the top right corner, so that the part that is left keeps the base point Q.
      const tiles = range(m * n).map((i) => [m - 1 - (i % m), n - 1 - Math.floor(i / m)]);
      const full = Math.floor(fill / m);
      const part = fill % m;
      const top = n - full;
      const now = [O, [0, top], ...(part ? [[m - part, top], [m - part, top - 1], [m, top - 1]] : [[m, top]]), [m, 0]];
      const word = fill === m * n ? '' : `${'b'.repeat(top)}${'a'.repeat(m - part)}${part ? `B${'a'.repeat(part)}` : ''}${'B'.repeat(part ? top - 1 : top)}${'A'.repeat(m)}`;
      return {
        panels: [P('The diagram', [-0.7, m + 0.7], [-0.7, Math.max(n, 2) + 0.7], [
          tiles.map(([x, y], i) => F([[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], i < fill ? 'c' : 'a', {fo: i < fill ? 0.4 : 0.08, w: 0.8})),
          range(n + 1).flatMap((y) => range(m).map((x) => L([[x, y], [x + 0.6, y]], {c: 'aa', w: 1.4, head: true}))), range(m + 1).flatMap((x) => range(n).map((y) => L([[x, y], [x, y + 0.6]], {c: 'bb', w: 1.4, head: true}))),
          range(n + 1).map((y) => L([[0, y], [m, y]], {c: 'aa', w: 1.6})), range(m + 1).map((x) => L([[x, 0], [x, n]], {c: 'bb', w: 1.6})), fill < m * n ? L(now, {closed: true, w: 4.5, o: 0.6}) : [],
          D(O, 'Q', {c: 'd', r: 7, at: [-1, 1]}), T([m / 2, -0.4], 'a', {c: 'aa'}), T([-0.4, n / 2], 'b', {c: 'bb'}),
        ], {axes: false, ratio: 1.4})],
        stats: [['word that is left', wordText(word)], ['tiles used', `${fill} of ${m * n}`], ['length of the first word', String(2 * m + 2 * n)], ['area of the diagram', String(m * n)]],
        note: 'Start at Q: up along b, right along a, down and back. Each filled tile replaces a piece of the border by the other way around the tile. When all tiles are used up, the word has become 1.',
      };
    },
  },
  quaternionDiagram: {
    title: 'Why k⁴ = 1 in the quaternion group',
    subtitle: 'Four tiles, each one a defining relation. The outside reads k k k k',
    fig: '10.4',
    formula: '$Q=\\langle k,j\\mid k^2=j^2,\\ j=kjk\\rangle$',
    params: [S('m', 'tiles', 0, 4, 1, 2, 'add one tile after the other')],
    compute({m}) {
      return {
        panels: [PO('The van Kampen diagram', 2, [
          QCELLS.slice(0, m).map((c, i) => F(c.map((x) => QV[x]), tone(i), {fo: i === m - 1 ? 0.45 : 0.2, w: 0})),
          QE.map(([p, q, s]) => link(QV[p], QV[q], {c: s === 'k' ? 'k' : 'j', w: 2.6})),
          QE.map(([p, q, s]) => T(add(lerp(QV[p], QV[q], 0.42), scale([-(QV[q][1] - QV[p][1]), QV[q][0] - QV[p][0]], -0.14 / abs(sub(QV[q], QV[p])))), s, {size: 14})),
          Object.keys(QV).map((x) => D(QV[x], plain(QN[x]), {r: x === 'O' ? 7 : 5, c: x === 'O' ? 'd' : 'ink', at: 'uvw'.includes(x) ? {u: [1, -1], v: [1, 1], w: [-0.6, 1]}[x] : undefined})),
        ], {axes: false})],
        stats: [['tiles so far', String(m)], ['this tile says', m ? QTEXT[m - 1] : 'nothing yet'], ['the outside says', 'k⁴ = 1']],
        note: 'The presentation never mentions k⁴ = 1. But four tiles with the given relations fit together so that the border reads k four times. The labels at the dots show the value of the word from the purple dot to this place.',
      };
    },
  },
  quasiLine: {
    title: 'Two graphs of the same group',
    subtitle: 'ℤ with steps of length 1, and ℤ with steps of length 2 and 3',
    params: [S('x', 'x', 0, 18, 1, 13, 'walk from 0 to x')],
    compute({x}) {
      const d2 = x === 0 ? 0 : x === 1 ? 2 : Math.ceil(x / 3);
      const steps = x === 1 ? [3, -2] : [...Array(Math.max(0, x - 2 * d2)).fill(3), ...Array(Math.max(0, 3 * d2 - x)).fill(2)];
      const path = steps.reduce((p, s) => [...p, p[p.length - 1] + s], [0]);
      const bow = (a, b, y, o) => L(range(13).map((i) => [a + ((b - a) * i) / 12, y + Math.sign(b - a) * 0.26 * Math.abs(b - a) * Math.sin((PI * i) / 12)]), o);
      const on = (y, v) => D([v, y], undefined, {r: v === 0 || v === x ? 7 : 3.5, c: v === 0 ? 'd' : v === x ? 'b' : 'ink'});
      return {
        panels: [P('Above: generator 1. Below: generators 2 and 3', [-1.6, 19.6], [-4.6, 3.4], [
          L([[-2, 1.8], [20, 1.8]], {c: 'a', w: 1.4}), x ? L([[0, 1.8], [x, 1.8]], {c: 'b', w: 6, o: 0.45}) : [], range(21).map((v) => on(1.8, v - 1)),
          range(21).flatMap((v) => [bow(v - 1, v + 1, -2.6, {c: 'c', w: 1, o: 0.6}), bow(v + 2, v - 1, -2.6, {c: 'delta', w: 1, o: 0.6})]),
          path.slice(1).map((b, i) => bow(path[i], b, -2.6, {c: 'b', w: 4, head: true})), range(21).map((v) => on(-2.6, v - 1)), [0, 6, 12, 18].map((v) => T([v, 0.7], plain(v), {size: 13, c: 'muted'})),
        ], {axes: false, ratio: 2})],
        stats: [['distance with step 1', String(x)], ['distance with steps 2, 3', String(d2)], ['comparison', `${x}/3 ≤ ${d2} ≤ ${x} + 1`]],
        note: 'The numbers differ, but only by a factor of at most 3 and an extra 1. From far away both graphs look like a line. This is what quasi-isometric means.',
      };
    },
  },
  quasiPlane: {
    title: 'The grid, seen from far away',
    subtitle: 'Walk along the streets, or fly',
    formula: '$\\tfrac1{\\sqrt2}\\,d_{\\mathrm{grid}}\\le d\\le d_{\\mathrm{grid}}$',
    params: [S('m', 'm', 0, 30, 1, 9, 'blocks to the right'), S('n', 'n', 0, 30, 1, 6, 'blocks upwards')],
    compute({m, n}) {
      const R = Math.max(5, m, n) * 1.12;
      const [a, b] = [m + n, Math.hypot(m, n)];
      const N = Math.ceil(R);
      return {
        panels: [P('Streets (orange) and flight (blue)', [-R * 0.08, R], [-R * 0.08, R], [grid(0, N, 0, N), L([[0, 0], [m, 0], [m, n]], {c: 'b', w: 3.4}), L([O, [m, n]], {c: 'a', w: 3}), D(O, undefined, {c: 'd', r: 7}), D([m, n], 'g', {c: 'g', r: 6, at: [-1, -1]}), L(range(31).map((i) => pol(b, (PI / 2) * (i / 30))), {c: 'a', w: 1, dash: 1}), L([[a, 0], [0, a]], {c: 'b', w: 1, dash: 1})], {axes: false})],
        stats: [['along the streets', String(a)], ['through the air', f(b, 2)], ['ratio', b ? f(a / b, 3) : 'none'], ['always between', '1 and √2 ≈ 1.414']],
        note: 'The way along the streets is longer, but never more than √2 times. And every point of the plane has a street corner nearby. So the group ℤ × ℤ and the plane are quasi-isometric: they have the same large shape.',
      };
    },
  },
  quasiGraph: {
    title: 'Which maps keep the large shape?',
    subtitle: 'For every x₀ the graph must stay between the outer and the inner lines',
    formula: '$\\tfrac1\\lambda|x-y|-\\varepsilon\\le|f(x)-f(y)|\\le\\lambda|x-y|+\\varepsilon$',
    params: [{key: 'k', label: 'f', default: 2, options: MAPS.map((x, value) => ({value, label: x.label}))}, S('x', 'x₀', -9, 9, 0.5, 5, 'place to look from', {color: 'x'}), S('l', 'λ', 1, 6, 0.5, 3, 'factor'), S('e', 'ε', 0, 12, 0.5, 6, 'constant')],
    compute({k, x, l, e}) {
      const M = MAPS[k];
      const y0 = M.f(x);
      const bad = (u) => { const [d, v] = [Math.abs(u - x), Math.abs(M.f(u) - y0)]; return v > l * d + e + 1e-9 || v < d / l - e - 1e-9; };
      const xs = range(401).map((i) => -10 + i / 20);
      const runs = [];
      xs.forEach((u) => { const b = bad(u); const last = runs[runs.length - 1]; if (last && last.b === b) last.pts.push([u, M.f(u)]); else runs.push({b, pts: [...(last ? [last.pts[last.pts.length - 1]] : []), [u, M.f(u)]]}); });
      const ray = (g, o) => [1, -1].flatMap((s) => [1, -1].map((v) => L([[x, y0 + v * g(0)], [x + 25 * s, y0 + v * g(25)]], o)));
      const start = e * l;
      return {
        panels: [P(`f(x) = ${M.label}`, [-10, 10], M.y, [
          ray((d) => l * d + e, {c: 'c', w: 1.6, dash: 1}), [1, -1].flatMap((s) => [1, -1].map((v) => L([[x + s * start, y0], [x + s * (start + 30), y0 + (v * 30) / l]], {c: 'delta', w: 1.6, dash: 1}))),
          runs.map((r) => L(r.pts, {c: r.b ? 'r' : 'a', w: r.b ? 3.2 : 2.4})), D([x, y0], undefined, {c: 'd', r: 6}),
        ], {ratio: 1.6})],
        stats: [['whole graph between the lines', yes(!xs.some(bad))], ['quasi-isometry', M.good ? 'yes, for suitable λ and ε' : 'no, for no λ and ε']],
        note: M.good ? 'The map may jump or wobble, as long as the error stays bounded. With suitable λ and ε no red part is left, wherever you place x₀.' : 'Choose λ and ε as large as you like: far enough out there is always a red part. So this map is not a quasi-isometry.',
      };
    },
  },
  areaAndLength: {
    title: 'How much can a fence enclose?',
    subtitle: 'The largest area for a fence of length L, in two worlds',
    params: [S('l', 'L', 1, 30, 0.5, 14, 'length of the fence')],
    compute({l}) {
      const flat = (x) => (x * x) / (4 * PI);
      const hyp = (x) => Math.sqrt(x * x + 4 * PI * PI) - 2 * PI;
      return {
        panels: [P('Area against length', [0, 30], [0, 72], [
          L(sample((x) => [x, flat(x)], 0, 30, 60), {c: 'b', w: 3}), L(sample((x) => [x, hyp(x)], 0, 30, 60), {c: 'a', w: 3}), L([[0, 0], [30, 30]], {c: 'muted', w: 1, dash: 1}), L([[l, 0], [l, flat(l)]], {c: 'muted', w: 1}),
          D([l, flat(l)], undefined, {c: 'b', r: 6}), D([l, hyp(l)], undefined, {c: 'a', r: 6}), T([20.5, 46], 'Euclidean', {c: 'b'}), T([25, 13], 'hyperbolic', {c: 'a'}),
        ], {ratio: 1.5})],
        stats: [['Euclidean: L²/(4π)', f(flat(l), 1)], ['hyperbolic', f(hyp(l), 1)], ['twice the fence gives', `${f(flat(2 * l) / flat(l), 1)} times, and ${f(hyp(2 * l) / hyp(l), 1)} times the area`]],
        note: 'In the Euclidean plane the area grows like the square of the length. In the hyperbolic plane it always stays below the dashed line "area = length". Groups have the same two kinds of behaviour, with tiles of a diagram in place of area.',
      };
    },
  },
  smallPieces: {
    title: 'How much can two relators share?',
    subtitle: 'A piece is a stretch of letters that occurs in two different ways',
    params: [{key: 'k', label: 'relator', default: 1, options: RELATORS.map((r, value) => ({value, label: wordText(r)}))}],
    compute({k}) {
      const r = RELATORS[k];
      const n = r.length;
      const len = pieceAt(r);
      const cuts = cover(r);
      const at = (i, R = 1) => pol(R, PI / 2 - (TAU * i) / n);
      return {
        panels: [PO('The relator, read around a tile', 1.5, [
          range(n).map((i) => { const ch = r[i]; const [z, w] = [at(i), at(i + 1)]; const c = letterTone(ch); return [L([z, w], {c, w: 3}), L(isCap(ch) ? [w, lerp(w, z, 0.55)] : [z, lerp(z, w, 0.55)], {c, w: 3, head: true}), T(scale(lerp(z, w, 0.5), 1.17), plain(letterText(ch)), {c, size: 17})]; }),
          cuts ? cuts.map((s, j) => { const e = j + 1 < cuts.length ? cuts[j + 1] : cuts[0] + n; return L(sample((x) => pol(0.72, PI / 2 - (TAU * x) / n), s + 0.12, e - 0.12, 16), {c: tone(j), w: 5}); }) : CIR(O, 0.72, {dash: 1}),
          range(n).map((i) => D(at(i), undefined, {r: 4})),
        ], {axes: false})],
        stats: [['longest piece', len.every((x) => !x) ? 'there are no pieces' : `${Math.max(...len)} ${Math.max(...len) === 1 ? 'letter' : 'letters'}`], ['pieces needed for the relator', cuts ? String(cuts.length) : 'impossible'], ['condition', cuts ? `C(${cuts.length})` : 'C(p) for every p'], ['consequence', !cuts || cuts.length >= 7 ? 'area grows linearly' : cuts.length >= 6 ? 'area grows at most quadratically' : 'C(p) alone does not decide']],
        note: 'The inner arcs show a division into as few pieces as possible. If this takes many pieces, two neighbouring tiles of a diagram can only share a short border. Then the diagram cannot have many tiles for a short boundary.',
      };
    },
  },
  thinCompare: {
    title: 'Thin in a tree, fat in the grid',
    subtitle: 'Let both triangles grow',
    fig: '10.7 and 10.8',
    params: [S('n', 'n', 1, 8, 1, 4, 'size of the triangle')],
    compute({n}) {
      const leg = (a) => pol(n, a);
      const A = [PI / 2, PI / 2 + TAU / 3, PI / 2 - TAU / 3];
      const off = (a, s) => pol(0.16 * s, a + PI / 2);
      const side = (a, b, s, c) => L([add(leg(a), off(a, s)), scale(add(pol(1, a), pol(1, b)), 0.17), add(leg(b), off(b, -s))], {c, w: 3});
      return {
        panels: [
          PO('In a tree', 9.4, [range(3).map((i) => [L([O, pol(9, A[i])], {c: 'muted', w: 1}), range(8).map((j) => [L([pol(j + 1, A[i]), add(pol(j + 1, A[i]), pol(0.9, A[i] + 1))], {c: 'muted', w: 1}), L([pol(j + 1, A[i]), add(pol(j + 1, A[i]), pol(0.9, A[i] - 1))], {c: 'muted', w: 1})])]), side(A[0], A[1], 1, 'a'), side(A[1], A[2], 1, 'b'), side(A[2], A[0], 1, 'c'), A.map((a) => D(leg(a), undefined, {r: 6}))], {axes: false}),
          P('In the grid of ℤ × ℤ', [-0.9, 8.9], [-0.9, 8.9], [grid(0, 8, 0, 8), F([[0, 0], [n, 0], [n, n], [0, n]], 'muted', {fo: 0.1, w: 0}), L([[0, 0], [n, 0]], {c: 'a', w: 3.4}), L([[n, 0], [n, n]], {c: 'b', w: 3.4}), L([[0, 0], [0, n], [n, n]], {c: 'c', w: 3.4}), L([[0, 0], [0, n]], {c: 'd', w: 7, o: 0.4}), [[0, 0], [n, 0], [n, n]].map((z) => D(z, undefined, {r: 6})), D([0, n], 'X', {c: 'X', r: 7, at: [-1, -1]})], {axes: false}),
        ],
        stats: [['tree: greatest gap', '0'], ['grid: from X to the other sides', String(n)], ['one δ for all triangles', 'tree: yes, grid: no']],
        note: 'Each side is a shortest path. In the tree every side lies completely on the two others. In the grid the green side takes the corner X, and X is n steps away from both other sides. So free groups are hyperbolic, and ℤ × ℤ is not.',
      };
    },
  },
  dehnSteps: {
    title: 'A greedy method for the word problem',
    subtitle: 'Whenever more than half of a relator appears, replace it by the shorter rest',
    params: [{key: 'k', label: 'example', default: 0, options: DEHN.map((x, value) => ({value, label: x.label}))}, S('s', 'steps', 0, 10, 1, 10, 'of the method')],
    compute({k, s}) {
      const {w, r} = DEHN[k];
      const steps = dehnSteps(w, r);
      const cur = Math.min(s, steps.length - 1);
      const now = steps[cur];
      const done = cur === steps.length - 1;
      return {
        panels: [wordRows('One row for each step. The box shows what is replaced next', steps, cur, {min: 6, wide: 12})],
        stats: [['relator', wordText(r)], ['rule just used', now.say ?? 'none yet'], ['length now', String(now.w.length)], ['result', !done ? 'not finished' : now.w ? 'stuck: no rule fits' : 'the word is equal to 1']],
        note: k === 4 ? 'The method gets stuck, although the word is equal to 1 in ℤ × ℤ. For this group the greedy method is not reliable.' : k === 3 ? 'Here the method succeeds. But try the next word: in ℤ × ℤ the method is not reliable.' : 'Each step makes the word shorter, so the method stops quickly. For the surface group it always gives the right answer: it ends with 1 exactly if the word is equal to 1.',
      };
    },
  },
  fellowTravel: {
    title: 'Two walkers with neighbouring goals',
    subtitle: 'Both start at 1 and move one step at a time. How far apart do they get?',
    fig: '10.10',
    params: [
      {key: 'k', label: 'rule', default: 0, options: [{value: 0, label: 'always first a, then b'}, {value: 1, label: 'depends on the goal'}]},
      S('m', 'm', 0, 7, 1, 4, 'first goal g: steps along a'), S('n', 'n', 0, 7, 1, 5, 'steps along b'), S('t', 't', 0, 15, 1, 6, 'time'),
    ],
    compute({k, m, n, t}) {
      const way = (x, y) => {
        const first = !(k && mod(x, 2));
        const pts = [O];
        const go = (dx, dy, c) => { for (let i = 0; i < c; i++) pts.push(add(pts[pts.length - 1], [dx, dy])); };
        if (first) { go(1, 0, x); go(0, 1, y); } else { go(0, 1, y); go(1, 0, x); }
        return pts;
      };
      const [u, v] = [way(m, n), way(m + 1, n)];
      const at = (p, s) => p[Math.min(s, p.length - 1)];
      const d = (p, q) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]);
      const far = Math.max(...range(v.length).map((s) => d(at(u, s), at(v, s))));
      const shift = (p, e) => p.map((z) => add(z, [e, e]));
      const [p, q] = [at(u, t), at(v, t)];
      return {
        panels: [P('The grid of ℤ × ℤ', [-0.8, 8.8], [-0.8, 7.8], [
          grid(0, 8, 0, 7), L(shift(u, 0.06), {c: 'a', w: 1.6, o: 0.6}), L(shift(v, -0.06), {c: 'b', w: 1.6, o: 0.6}), L(shift(partOf(u, t / Math.max(1, u.length - 1)), 0.06), {c: 'a', w: 4}), L(shift(partOf(v, t / Math.max(1, v.length - 1)), -0.06), {c: 'b', w: 4}),
          L([p, [q[0], p[1]], q], {c: 'd', w: 2.4, dash: 1}), D(O, '1', {c: 'ink', r: 6, at: [-1, 1]}), D(p, undefined, {c: 'a', r: 7}), D(q, undefined, {c: 'b', r: 7}), D([m, n], 'g', {open: true, r: 5, c: 'g', at: [-1, -1]}), D([m + 1, n], 'ga', {open: true, r: 5, c: 'b', at: [1, -1]}),
        ], {axes: false})],
        stats: [['distance now', String(d(p, q))], ['largest distance on the way', String(far)], ['good combing', k ? 'no: it grows with g' : 'yes: never more than 2']],
        note: k ? 'Goals with an odd first number are reached over b first. Two neighbouring goals get completely different ways, and the walkers lose sight of each other.' : 'With one fixed rule, walkers to neighbouring goals always stay close. A group with such a system of paths is called combable.',
      };
    },
  },
};
