/** Chapter 6: direct, free and semidirect products, lattices of translations. */
import {add, sub, scale, pol, abs, rad, range, f, TAU, O} from '../complexExplorer/cx';
import {L, A, D, T, F, P, PO, S, DEG, camera} from '../complexExplorer/draw';
import {v3} from '../complexExplorer/geom';
import {product, twisted, orderOf, isAbelian, gcd, lcm, low, sup, memo} from './groups';
import {plain, ease, tone, link, cayleyEdges, dots, spindle, partOf, yes, flip} from './shapes';

const PI = Math.PI;
const HOURS = (n, R = 1) => range(n).map((i) => pol(R, PI / 2 - (TAU * i) / n));
const clock = (n, at, c) => [
  L(range(73).map((i) => pol(1, (TAU * i) / 72)), {c: 'muted', w: 1}),
  HOURS(n).map((z, i) => [D(z, undefined, {r: i === at ? 8 : 4, c: i === at ? c : 'muted'}), T(scale(z, 1.22), plain(i), {size: 14, c: i === at ? c : 'ink'})]),
];

/** Twisted products xᵃyᵇ with y x y⁻¹ = xʳ. */
const TWISTS = [[3, 2, 2], [4, 2, 3], [6, 2, 5], [7, 3, 2], [5, 4, 2], [7, 3, 1], [8, 2, 3]];
const twistLabel = ([n, m, r]) => `Z${low(n)} ${r === 1 ? '×' : '⋊'} Z${low(m)}, r = ${r}`;

/** Tree of triangles for Z₂ * Z₃: element words in s and t, with t taken modulo 3. */
export const tidyST = (w) => {
  const out = [];
  for (const ch of w) {
    const last = out[out.length - 1];
    if (ch === 's') {
      if (last === 's') out.pop();
      else out.push('s');
    } else {
      const k = ch === 't' ? 1 : 2;
      const was = last === undefined || last === 's' ? 0 : last;
      if (was) out.pop();
      if ((was + k) % 3) out.push((was + k) % 3);
    }
  }
  return out.map((x) => (x === 's' ? 's' : 't'.repeat(x))).join('');
};
const triangleTree = memo((depth) => {
  const at = new Map();
  const edges = [];
  const grow = (m, dir, size, word, d) => {
    const corners = range(3).map((j) => add(m, pol(size, dir + (TAU * j) / 3)));
    const names = range(3).map((j) => tidyST(word + 't'.repeat(j)));
    corners.forEach((z, j) => at.set(names[j], z));
    corners.forEach((z, j) => edges.push({kind: 't', z, y: corners[(j + 1) % 3], d}));
    if (d === depth) return;
    corners.forEach((z, j) => {
      if (d && j === 0) return;
      const u = dir + (TAU * j) / 3;
      const y = add(z, pol(size * 0.85, u));
      edges.push({kind: 's', z, y, d});
      grow(add(y, pol(size * 0.5, u)), u + PI, size * 0.5, tidyST(`${names[j]}s`), d + 1);
    });
  };
  grow(O, PI / 2, 0.5, '', 0);
  return {at, edges};
});
const ST_WORDS = ['stst', 'tsts', 'stts', 'stT', 'ststst', 'tst', 'sttst'];

const BOX = [[1, 1], [1, -1], [-1, -1], [-1, 1]];

export const G6 = {
  torusGrid: {
    title: 'Two clocks at the same time',
    subtitle: 'Both hands move one hour per step. When do they meet at 0 again?',
    formula: '$\\mathbb{Z}_n\\times\\mathbb{Z}_m$',
    params: [S('n', 'n', 2, 8, 1, 4, 'hours on the first clock'), S('m', 'm', 2, 8, 1, 3, 'hours on the second clock'), S('k', 'k', 0, 24, 1, 7, 'steps')],
    compute({n, m, k}) {
      const size = lcm(n, m);
      const seen = range(Math.min(k, size - 1) + 1).map((j) => [j % n, j % m]);
      const on = [k % n, k % m];
      return {
        panels: [
          P('All pairs', [-0.9, n - 0.3], [-0.9, m - 0.3], [
            range(n).map((i) => range(m).map((j) => D([i, j], undefined, {c: 'muted', r: 3}))), seen.map((z) => D(z, undefined, {c: 'd', r: 6})),
            seen.slice(1).map((z, i) => (z[0] > 0 && z[1] > 0 ? L([seen[i], z], {c: 'd', w: 1.6}) : [L([seen[i], add(seen[i], [0.35, 0.35])], {c: 'd', w: 1.4, dash: 1}), L([sub(z, [0.35, 0.35]), z], {c: 'd', w: 1.4, dash: 1})])),
            D(on, undefined, {c: 'b', r: 8}), range(n).map((i) => T([i, -0.6], plain(i), {size: 13, c: 'n'})), range(m).map((j) => T([-0.6, j], plain(j), {size: 13, c: 'm'})),
          ], {axes: false, ratio: 1}),
          PO(`Clock with n = ${n}`, 1.4, clock(n, on[0], 'n'), {axes: false}), PO(`Clock with m = ${m}`, 1.4, clock(m, on[1], 'm'), {axes: false}),
        ],
        stats: [['pair now', `(${on.join(', ')})`], ['order of (1, 1)', `lcm(${n}, ${m}) = ${size}`], ['number of pairs', String(n * m)], ['one element generates all', yes(size === n * m)]],
        note: gcd(n, m) === 1 ? 'n and m have no common divisor. The steps pass through every pair, so the product is again a cyclic group: Zₙ × Zₘ ≅ Zₙₘ.' : 'n and m have a common divisor. The path closes too early, and no other element does better: the product is not cyclic.',
      };
    },
  },
  directOrTwisted: {
    title: 'Two rings, and one small difference',
    subtitle: 'In the direct product both rings turn the same way. In the dihedral group the inner ring runs backwards',
    fig: '6.1',
    params: [S('n', 'n', 3, 8, 1, 4, 'length of the rings'), {key: 'r', label: 'inner ring', default: 1, options: [{value: 0, label: 'same direction'}, {value: 1, label: 'backwards'}]}],
    compute({n, r}) {
      const G = twisted(n, 2, r ? n - 1 : 1);
      const pos = range(2 * n).map((i) => pol(i < n ? 1.1 : 0.6, PI / 2 + (TAU * (i % n)) / n));
      return {
        panels: [PO(r ? `D${low(n)} = Z${low(n)} ⋊ Z₂` : `Z${low(n)} × Z₂`, 1.45, [
          cayleyEdges(G, pos, [{g: 1, c: 'x'}, {g: n, c: 'y'}]), dots(G, pos, {at: (x) => scale(pos[x], x < n ? 1 : -1), c: (x) => (x ? 'ink' : 'd'), r: (x) => (x ? 4.5 : 7)}),
        ], {axes: false})],
        stats: [['relation', r ? 'y x y⁻¹ = x⁻¹' : 'y x y⁻¹ = x'], ['abelian', yes(isAbelian(G))], ['order of xy', String(orderOf(G, n + 1))], ['elements', String(2 * n)]],
        note: r ? 'Go along y, one step along x, and back along y: you have moved one step backwards. The rotations are still a normal subgroup, but the group {1, y} is not normal.' : 'Go along y, one step along x, and back along y: the result is the same as one step along x. So x and y commute, and both rings are normal subgroups.',
      };
    },
  },
  boxTurns: {
    title: 'The turns of a box',
    subtitle: 'Make the box square at both ends and see how many turns there are',
    params: [
      {key: 'sq', label: 'end faces', default: 1, options: [{value: 0, label: 'rectangles'}, {value: 1, label: 'squares'}]},
      {key: 'g', label: 'turn', default: 1, options: [{value: 0, label: 'long axis'}, {value: 1, label: 'axis through side faces'}, {value: 2, label: 'axis through edges or faces'}]},
      S('t', 't', 0, 1, 0.01, 0.3, 'how much of the turn is done'), S('yaw', 'view', 0, 360, 1, 30, 'walk around the box', DEG),
    ],
    compute({sq, g, t, yaw}) {
      const [a, b, h] = [0.55, sq ? 0.55 : 0.9, 1.15];
      const cam = camera(rad(yaw), 0.35);
      const V = [1, -1].flatMap((z) => BOX.map(([x, y]) => [x * a, y * b, z * h]));
      const ax = g === 0 ? [0, 0, 1] : g === 1 ? [1, 0, 0] : sq ? [Math.SQRT1_2, Math.SQRT1_2, 0] : [0, 1, 0];
      const full = g === 0 && sq ? PI / 2 : PI;
      const W = V.map((v) => v3.turn(v, ax, full * ease(t)));
      const see = W.map((v) => cam.see(v).p);
      const faces = [[0, 1, 2, 3], [7, 6, 5, 4], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]];
      const front = faces.map((q) => cam.see(v3.add(...q.map((i) => W[i]))).depth < 0);
      return {
        panels: [PO(sq ? 'A box with two square faces' : 'A box with three different sides', 1.7, [
          spindle(cam, ax, 1.6, {}, g === 0 ? h : g === 1 ? a : sq ? 0.78 : b),
          faces.map((q, k) => (front[k] ? F(q.map((i) => see[i]), k < 2 ? 'b' : 'a', {fo: 0.2, w: 0}) : [])),
          faces.map((q, k) => L(q.map((i) => see[i]), {closed: true, c: 'a', w: front[k] ? 1.8 : 0.8, dash: !front[k], o: front[k] ? 1 : 0.5})),
          W.slice(0, 4).map((v, i) => T(cam.see(v3.scale(v, 1.12)).p, plain(i + 1), {size: 14})),
        ], {axes: false})],
        stats: [['number of turns', sq ? '8' : '4'], ['group', sq ? 'D₄ (not abelian)' : 'Z₂ × Z₂ (abelian)'], ['this turn', full === PI ? 'a half turn' : 'a quarter turn']],
        note: sq ? 'Eight turns: four about the long axis and four half turns. A quarter turn and a half turn about a side axis do not commute. So this is D₄, and not the group Z₄ × Z₂ that also has eight elements.' : 'The three half turns commute, and two of them in a row give the third. This is the Klein four-group Z₂ × Z₂.',
      };
    },
  },
  friezeMirrors: {
    title: 'Two moves that know nothing of each other',
    subtitle: 'One motif between two borders a and b. Every word in a and b gives one cell',
    fig: '6.3 and 6.4',
    formula: '$D_\\infty=\\mathbb{Z}_2*\\mathbb{Z}_2=\\langle a,b\\mid a^2,b^2\\rangle$',
    params: [
      {key: 'kind', label: 'b is', default: 0, options: [{value: 0, label: 'a second mirror'}, {value: 1, label: 'a half turn'}]},
      S('k', 'cell', -4, 4, 1, 3, 'follow the word to this cell'),
    ],
    compute({kind, k}) {
      const word = (c) => range(Math.abs(c)).map((i) => ((c > 0) === (i % 2 === 0) ? 'b' : 'a')).join('');
      const a = ([x, y]) => [-x, y];
      const b = ([x, y]) => [2 - x, kind ? -y : y];
      const map = (w) => (z) => [...w].reverse().reduce((p, s) => (s === 'a' ? a(p) : b(p)), z);
      const motif = [[0.22, -0.55], [0.22, 0.55], [0.75, 0.55], [0.75, 0.35], [0.42, 0.35], [0.42, 0.12], [0.65, 0.12], [0.65, -0.08], [0.42, -0.08], [0.42, -0.55]];
      return {
        panels: [P('The frieze', [-4.2, 5.2], [-1.45, 1.35], [
          range(9).map((i) => i - 4).map((c) => {
            const w = word(c);
            const m = map(w);
            const back = kind ? [...w].filter((s) => s === 'a').length % 2 : w.length % 2;
            return [F([[c, -0.85], [c + 1, -0.85], [c + 1, 0.85], [c, 0.85]], c === 0 ? 'd' : 'muted', {fo: c === 0 ? 0.14 : 0.03, w: 0}), F(motif.map(m), c === 0 ? 'd' : back ? 'b' : 'a', {fo: c === 0 || c === k ? 0.75 : 0.35, w: c === k ? 2.4 : 1.2}), T([c + 0.5, -1.15], plain(w || 'id'), {size: 15, c: c === k ? 'b' : 'ink'})];
          }),
          range(10).map((i) => i - 4).map((x) => (x % 2 && kind ? D([x, 0], undefined, {c: 'bb', r: 5, open: true}) : L([[x, -0.95], [x, 1]], {c: x % 2 ? 'bb' : 'aa', w: x === 0 || x === 1 ? 3 : 1.6, dash: x !== 0 && x !== 1}))),
          T([0, 1.17], 'a'), T([1, 1.17], 'b'),
        ], {axes: false})],
        stats: [['word', word(k) || 'id'], ['this element is', k === 0 ? 'the identity' : k % 2 === 0 ? (kind && (k / 2) % 2 ? 'a glide reflection' : 'a translation') : kind && word(k)[(Math.abs(k) - 1) / 2] === 'b' ? 'a half turn' : 'a mirror'], ['order', k === 0 ? '1' : k % 2 ? '2' : 'infinite']],
        note: 'Crossing a border of kind a or b adds this letter to the word. Since aa = 1 and bb = 1, only words that take turns are left: no two of them are equal. Both friezes have the same group.',
      };
    },
  },
  freeProductTree: {
    title: 'Triangles joined by bridges',
    subtitle: 'The graph of Z₂ ∗ Z₃: a bridge is s, one side of a triangle is t',
    formula: '$\\langle s,t\\mid s^2,\\ t^3\\rangle$',
    params: [
      {key: 'w', label: 'word', default: 0, options: ST_WORDS.map((w, value) => ({value, label: [...w].map((c) => (c === 'T' ? 't⁻¹' : c)).join(' ')}))},
      S('t', 'time', 0, 1, 0.01, 1, 'walk along the word'),
    ],
    compute({w, t}) {
      const X = triangleTree(4);
      const word = ST_WORDS[w];
      const names = range(word.length + 1).map((i) => tidyST(word.slice(0, i)));
      const pts = partOf(names.map((u) => X.at.get(u)), t);
      const red = names[names.length - 1];
      return {
        panels: [PO('Part of the endless graph', 1.85, [
          L(pts, {c: 'b', w: 8, o: 0.35}), X.edges.map((e) => [L([e.z, e.y], {c: e.kind === 's' ? 's' : 't', w: Math.max(0.6, 2.2 - 0.35 * e.d), head: e.kind === 't' && e.d < 3})]),
          [...X.at.values()].map((z) => D(z, undefined, {r: 1.4})), D(X.at.get(''), undefined, {c: 'd', r: 7}), D(pts[pts.length - 1], undefined, {c: 'b', r: 7}),
        ], {axes: false})],
        stats: [['word', word.replaceAll('T', 't⁻¹')], ['short form', red.replaceAll('tt', 't²') || '1'], ['equal to 1', yes(!red)]],
        note: 'Inside a triangle you may walk around, because t³ = 1. But the triangles themselves are joined like a tree. So a word that really takes turns between s and t, t² is never 1.',
      };
    },
  },
  twistedRings: {
    title: 'A product with a twist',
    subtitle: 'Ring number b takes steps of length rᵇ',
    formula: '$y\\,x\\,y^{-1}=x^{r}$',
    params: [{key: 'k', label: 'group', default: 3, options: TWISTS.map((x, value) => ({value, label: twistLabel(x)}))}, S('b', 'b', 0, 3, 1, 1, 'look at this ring')],
    compute({k, b}) {
      const [n, m, r] = TWISTS[k];
      const G = twisted(n, m, r);
      const R = (j) => 1.15 - (0.75 * j) / Math.max(m - 1, 1);
      const pos = range(n * m).map((i) => pol(R(Math.floor(i / n)), PI / 2 + (TAU * (i % n)) / n));
      const me = b % m;
      const pw = range(me).reduce((s) => (s * r) % n, 1);
      const ring = (x) => Math.floor(x / n);
      return {
        panels: [PO(G.name, 1.45, [
          cayleyEdges(G, pos, [{g: n, c: 'y', w: 1}], () => true),
          range(G.n).map((x) => link(pos[x], pos[G.table[x][1]], {c: tone(ring(x)), w: ring(x) === me ? 2.6 : 1.2, o: ring(x) === me ? 1 : 0.35})),
          dots(G, pos, {hide: (x) => ring(x) > 0, c: (x) => tone(ring(x)), r: (x) => (ring(x) === me ? 5.5 : 3.5), at: (x) => pos[x]}),
        ], {axes: false})],
        stats: [['step length on ring b', `${r}${sup(me)} ≡ ${pw} (mod ${n})`], ['abelian', yes(isAbelian(G))], ['order', `${n} · ${m} = ${G.n}`], ['condition', `${r}${sup(m)} ≡ 1 (mod ${n})`]],
        note: r === 1 ? 'With r = 1 every ring takes the same steps. Nothing is twisted: this is the direct product.' : 'The outer ring is the normal subgroup generated by x. On each further ring the steps are r times as long. After the last ring the steps must fit the first one again. So rᵐ has to leave the remainder 1.',
      };
    },
  },
  latticeRegion: {
    title: 'Two translations fill the plane',
    subtitle: 'One parallelogram for each element τᵐμⁿ',
    fig: '6.5',
    params: [
      S('m', 'm', -2, 2, 1, 1, 'steps along τ'), S('n', 'n', -2, 2, 1, 1, 'steps along μ'),
      S('r', 'length of μ', 0.6, 1.6, 0.05, 1, '', {color: 'mu'}), S('w', 'angle', 40, 140, 1, 65, 'between τ and μ', {unit: '°'}),
    ],
    compute({m, n, r, w}) {
      const [u, v] = [[1, 0], pol(r, rad(w))];
      const at = (i, j) => add(scale(u, i), scale(v, j));
      const cellOf = (i, j) => [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)];
      const mark = (i, j) => [[0.2, 0.2], [0.7, 0.2], [0.2, 0.65]].map(([p, q]) => add(at(i, j), at(p, q)));
      const idx = range(15).flatMap((i) => range(13).map((j) => [i - 7, j - 6])).filter(([i, j]) => abs(at(i, j)) < 6);
      const d = Math.min(...range(7).flatMap((i) => range(7).map((j) => (i === 3 && j === 3 ? 9 : abs(at(i - 3, j - 3))))));
      return {
        panels: [PO('The plane', 3.2, [
          idx.map(([i, j]) => [L([at(i, j), at(i + 1, j)], {c: 'muted', w: 0.8}), L([at(i, j), at(i, j + 1)], {c: 'muted', w: 0.8}), F(mark(i, j), 'a', {fo: 0.18, w: 0.8}), D(at(i, j), undefined, {r: 2.4})]),
          F(cellOf(0, 0), 'd', {fo: 0.25, w: 2}), F(cellOf(m, n), 'b', {fo: 0.25, w: 2}), F(mark(0, 0), 'd', {fo: 0.8}), F(mark(m, n), 'b', {fo: 0.8}),
          A(O, u, {c: 'tau', w: 2.4}), A(O, v, {c: 'mu', w: 2.4}), T(add(scale(u, 0.6), [0, -0.22]), 'τ'), T(add(scale(v, 0.6), [-0.22, 0.05]), 'μ'),
        ], {axes: false})],
        stats: [['element', `τ${sup(m)} μ${sup(n)}`], ['area of the region', f(Math.sin(rad(w)) * r)], ['shortest translation', f(d)]],
        note: 'The purple parallelogram is a fundamental region: its copies cover the plane without gaps. The group is isomorphic to ℤ × ℤ. The order of the steps plays no role, because translations commute.',
      };
    },
  },
  denseShifts: {
    title: 'When translations crowd together',
    subtitle: 'All sums m + n·α for |n| ≤ N, close to the starting point 0',
    params: [
      {key: 'a', label: 'α', default: 2, options: [{value: 0, label: '1/2'}, {value: 1, label: '3/5'}, {value: 2, label: '√2'}, {value: 3, label: 'golden ratio'}]},
      S('N', 'N', 1, 40, 1, 12, 'how many steps of length α are allowed'),
    ],
    compute({a, N}) {
      const al = [0.5, 0.6, Math.SQRT2, (1 + Math.sqrt(5)) / 2][a];
      const pts = range(2 * N + 1).map((i) => i - N).map((n) => ({n, x: n * al - Math.round(n * al)}));
      const small = pts.filter((p) => Math.abs(p.x) > 1e-9).sort((p, q) => Math.abs(p.x) - Math.abs(q.x))[0];
      const gap = small ? Math.abs(small.x) : 1;
      return {
        panels: [P('Images of 0 between −½ and ½', [-0.58, 0.58], [-0.14, 0.2], [
          L([[-0.56, 0], [0.56, 0]], {c: 'muted', w: 1.2}), pts.map((p) => L([[p.x, -0.03], [p.x, 0.03]], {c: 'a', w: 1.6})),
          small ? [L([[0, 0.09], [small.x, 0.09]], {c: 'b', w: 2.4}), L([[small.x, 0], [small.x, 0.09]], {c: 'b', w: 1}), L([[0, 0], [0, 0.09]], {c: 'b', w: 1})] : [],
          D(O, undefined, {c: 'd', r: 6}), T([0, -0.08], '0'), T([-0.5, -0.08], '−½'), T([0.5, -0.08], '½'),
        ], {axes: false, ratio: 2.6})],
        stats: [['number of points here', String(new Set(pts.map((p) => p.x.toFixed(7))).size)], ['nearest image of 0', f(gap, 4)], ['discontinuous', a < 2 ? 'yes' : 'no']],
        note: a < 2 ? 'α is a fraction. The points repeat, and there is a smallest distance. The group is generated by one shortest translation, so it is isomorphic to ℤ.' : 'α is irrational. More steps bring images of 0 as close to 0 as you like. No disc around 0 is free of them, so this group does not act discontinuously.',
      };
    },
  },
  mirrorTurn: {
    title: 'Every symmetry is a rotation, with or without a flip',
    subtitle: 'Write any isometry of the n-gon as rotation times s',
    formula: '$D_n=\\mathbb{Z}_n\\rtimes\\mathbb{Z}_2$',
    params: [S('n', 'n', 3, 8, 1, 5, 'sides of the polygon'), S('k', 'k', 0, 7, 1, 2, 'steps of rotation'), {key: 'e', label: 'flip first', default: 1, options: [{value: 0, label: 'no'}, {value: 1, label: 'yes, s'}]}, S('t', 't', 0, 2, 0.01, 2, 'first the flip, then the rotation')],
    compute({n, k, e, t}) {
      const m = k % n;
      const s1 = ease(Math.min(t, 1));
      const s2 = ease(Math.max(0, t - 1));
      const move = (z) => {
        const w = e ? flip(z, PI / 2, s1) : z;
        const a = (TAU * m * s2) / n;
        return [w[0] * Math.cos(a) - w[1] * Math.sin(a), w[0] * Math.sin(a) + w[1] * Math.cos(a)];
      };
      const pts = range(n).map((j) => pol(1, PI / 2 + (TAU * (j + 1)) / n));
      const back = e && s1 > 0.5;
      const ray = PI / 2 + (PI * m) / n;
      return {
        panels: [PO(`The regular ${n}-gon`, 1.45, [
          L(pts, {closed: true, c: 'muted', w: 1, dash: 1}), pts.map((z, j) => T(scale(z, 1.2), plain(j + 1), {c: 'muted', size: 13})),
          F(pts.map(move), back ? 'b' : 'a', {fo: 0.22, w: 2}), pts.map((z, j) => T(scale(move(z), 0.8), plain(j + 1), {c: back ? 'b' : 'a', size: 15})),
          e ? [L([pol(-1.3, PI / 2), pol(1.3, PI / 2)], {c: 's', w: 1.4, dash: 1}), t >= 2 && m ? L([pol(-1.3, ray), pol(1.3, ray)], {c: 'd', w: 2, dash: 1}) : []] : [],
        ], {axes: false})],
        stats: [['element', `${m === 1 ? 'd' : m ? `d${sup(m)}` : ''}${e ? 's' : ''}` || 'id'], ['result', e ? 'a reflection' : m ? 'a rotation' : 'nothing moves'], ['s dᵏ s⁻¹', m ? (m === n - 1 ? 'd' : `d${sup(n - m)}`) : 'id'], ['elements', `${n} · 2 = ${2 * n}`]],
        note: 'The rotations form a normal subgroup N, and {id, s} is a subgroup H. Each element has exactly one form "rotation times element of H". The purple line is the mirror of the result dᵏs.',
      };
    },
  },
  productTable: {
    title: 'Inside a direct product',
    subtitle: 'Two subgroups that meet only in the identity',
    params: [{key: 'g', label: 'group', default: 1, options: [{value: 0, label: 'Z₂ × Z₂'}, {value: 1, label: 'Z₃ × Z₂'}, {value: 2, label: 'Z₄ × Z₂'}, {value: 3, label: 'Z₃ × Z₃'}]}, S('u', 'u', 0, 3, 1, 1, 'element of U'), S('v', 'v', 0, 2, 1, 1, 'element of V')],
    compute({g, u, v}) {
      const [n, m] = [[2, 2], [3, 2], [4, 2], [3, 3]][g];
      const G = product(n, m);
      const [a, b] = [u % n, v % m];
      const top = orderOf(G, a * m + b);
      return {
        panels: [P('Columns: U moves right, V moves up', [-0.75, n + 0.15], [-0.75, m + 0.15], [
          range(n).map((i) => range(m).map((j) => [
            F([[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], j === 0 && i === 0 ? 'd' : j === 0 ? 'u' : i === 0 ? 'v' : 'muted', {fo: i === a && j === b ? 0.6 : j === 0 || i === 0 ? 0.25 : 0.06, w: 1}),
            T([i + 0.5, j + 0.5], plain(`(${i}, ${j})`), {size: 17}),
          ])),
          T([n / 2, -0.4], 'U', {c: 'u', size: 18}), T([-0.4, m / 2], 'V', {c: 'v', size: 18}),
        ], {axes: false})],
        stats: [['u·v', `(${a}, 0) + (0, ${b}) = (${a}, ${b})`], ['v·u', 'the same'], ['order of this element', `${top} = lcm(${orderOf(G, a * m)}, ${orderOf(G, b)})`], ['intersection of U and V', 'only the identity']],
        note: 'Every element is a product of one element of U and one of V, in exactly one way. U and V are both normal, and each element of U commutes with each element of V.',
      };
    },
  },
};
