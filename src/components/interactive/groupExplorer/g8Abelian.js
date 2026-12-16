/** Chapter 8: commutators, abelian groups, solvable groups. */
import {add, scale, rad, range, O} from '../complexExplorer/cx';
import {L, D, T, F, P, PO, S, DEG, camera} from '../complexExplorer/draw';
import {dihedral, symmetric, alternating, quaternions, twisted, commutator, derived, divisors, isPrime, gcd, lcm, reduce, wordText, isCap, low, sup} from './groups';
import {plain, tone, cell, partOf, tablePanel, treeOf, yes} from './shapes';
import {treeItems} from './g5Presentations';

const STEP = {a: [1, 0], b: [0, 1], A: [-1, 0], B: [0, -1], x: [1, 0], y: [0, 1], X: [-1, 0], Y: [0, -1]};
const pathOf = (w) => [...w].reduce((p, c) => [...p, add(p[p.length - 1], STEP[c])], [O]);
const grid = (x0, x1, y0, y1) => ({t: 'segs', segs: [...range(x1 - x0 + 1).map((i) => [[x0 + i, y0], [x0 + i, y1]]), ...range(y1 - y0 + 1).map((j) => [[x0, y0 + j], [x1, y0 + j]])], c: 'muted', w: 0.8, o: 0.6});
const colour = (w, pts) => [...w].map((c, i) => (pts[i + 1] ? L([pts[i], pts[i + 1]], {c: 'ax'.includes(c.toLowerCase()) ? 'aa' : 'bb', w: 3.4, head: true}) : []));

const WORDS = ['abAB', 'aabAB', 'abaBAb', 'aabbAB', 'bAbaaB', 'abABabAB'];
const GROUPS = [['D₃', () => dihedral(3)], ['D₄', () => dihedral(4)], ['D₅', () => dihedral(5)], ['D₆', () => dihedral(6)], ['Q', quaternions], ['A₄', () => alternating(4)], ['Z₇ ⋊ Z₃', () => twisted(7, 3, 2)]];
const CHAINS = [['D₄', () => dihedral(4)], ['D₆', () => dihedral(6)], ['Q', quaternions], ['S₃', () => symmetric(3)], ['A₄', () => alternating(4)], ['S₄', () => symmetric(4)], ['A₅', () => alternating(5)], ['S₅', () => symmetric(5)]];

const PAIRS = [[[9], [3, 3]], [[4], [2, 2]], [[8], [4, 2]], [[4, 2], [2, 2, 2]], [[12], [6, 2]], [[6], [3, 2]], [[4, 6], [2, 12]], [[6, 10], [2, 30]]];
const nameOf = (ns) => ns.map((n) => `Z${low(n)}`).join(' × ');
/** How many elements of each order the product of cyclic groups has. */
const orderTally = (ns) => {
  const out = {};
  const visit = (i, o) => {
    if (i === ns.length) out[o] = (out[o] ?? 0) + 1;
    else for (let x = 0; x < ns[i]; x++) visit(i + 1, lcm(o, ns[i] / gcd(x, ns[i])));
  };
  visit(0, 1);
  return out;
};
const bars = (title, tally, ds, c, big) => P(title, [-0.6, Math.max(ds.length, 4) - 0.3], [-big * 0.14, big * 1.14], ds.map((d, i) => [
  tally[d] ? cell(i - 0.4, 0, 0.8, tally[d], c, 0.55) : D([i, 0], undefined, {r: 3, c: 'muted'}), T([i, -big * 0.07], plain(d), {size: 14}), T([i, (tally[d] ?? 0) + big * 0.06], plain(tally[d] ?? 0), {size: 14, c}),
]), {axes: false, ratio: 1.1});

export const G8 = {
  commutatorWalk: {
    title: 'There, across, back, and back again',
    subtitle: 'The commutator asks: does the order matter?',
    formula: '$[g,h]=g\\,h\\,g^{-1}h^{-1}$',
    params: [S('p', 'p', 1, 2, 1, 1, 'g = aᵖ'), S('q', 'q', 1, 2, 1, 1, 'h = b to the power q'), S('t', 't', 0, 1, 0.01, 1, 'walk along the commutator')],
    compute({p, q, t}) {
      const w = `${'a'.repeat(p)}${'b'.repeat(q)}${'A'.repeat(p)}${'B'.repeat(q)}`;
      const flat = pathOf(w);
      const X = treeOf(6, 0.5);
      const tree = range(w.length + 1).map((i) => X.at.get(reduce(w.slice(0, i)).slice(0, 6)));
      const [u, v] = [partOf(flat, t), partOf(tree, t)];
      return {
        panels: [
          P('In ℤ × ℤ', [-0.7, 2.7], [-0.7, 2.7], [grid(-1, 3, -1, 3), t === 1 ? F([[0, 0], [p, 0], [p, q], [0, q]], 'c', {fo: 0.2, w: 0}) : [], colour(w, u), D(O, undefined, {c: 'd', r: 7}), D(u[u.length - 1], undefined, {c: 'b', r: 6})], {axes: false}),
          PO('In the free group', 2.05, [L(v, {c: 'b', w: 7, o: 0.4}), treeItems(X, {w: 1.2}), D(O, undefined, {c: 'd', r: 6}), D(v[v.length - 1], undefined, {c: 'b', r: 5})], {axes: false}),
        ],
        stats: [['word', wordText(w)], ['in ℤ × ℤ', '1: the walk closes'], ['in the free group', `length ${reduce(w).length}, not 1`]],
        note: 'If g and h commute, the four walks form a closed rectangle and the commutator is 1. In the free group nothing commutes, so the walk ends far from its start.',
      };
    },
  },
  abelianize: {
    title: 'Forget the order, keep the numbers',
    subtitle: 'Making a free group abelian leaves only: how many a, how many b',
    formula: '$F_2/F_2^{\\prime}\\cong\\mathbb{Z}^2$',
    params: [{key: 'w', label: 'word', default: 3, options: WORDS.map((w, value) => ({value, label: [...w].map((c) => (isCap(c) ? `${c.toLowerCase()}⁻¹` : c)).join(' ')}))}, S('t', 't', 0, 1, 0.01, 1, 'walk along the word')],
    compute({w: i, t}) {
      const w = WORDS[i];
      const X = treeOf(6, 0.5);
      const tree = range(w.length + 1).map((k) => X.at.get(reduce(w.slice(0, k)).slice(0, 6)));
      const flat = pathOf(w);
      const [u, v] = [partOf(flat, t), partOf(tree, t)];
      const count = (c) => [...w].filter((x) => x === c).length - [...w].filter((x) => x === c.toUpperCase()).length;
      const end = [count('a'), count('b')];
      return {
        panels: [
          PO('The walk in the tree', 2.05, [L(v, {c: 'b', w: 7, o: 0.4}), treeItems(X, {w: 1.2}), D(O, undefined, {c: 'd', r: 6}), D(v[v.length - 1], undefined, {c: 'b', r: 5})], {axes: false}),
          P('The same walk in ℤ × ℤ', [-1.6, 3.4], [-1.6, 3.4], [grid(-2, 4, -2, 4), colour(w, u), D(O, undefined, {c: 'd', r: 7}), D(u[u.length - 1], undefined, {c: 'b', r: 6})], {axes: false}),
        ],
        stats: [['word', wordText(w)], ['sum of exponents', `a: ${end[0]}, b: ${end[1]}`], ['in the commutator subgroup', yes(!end[0] && !end[1])]],
        note: 'Two words have the same image exactly when they contain equally many a and equally many b (inverses count −1). The words with both sums 0 form the commutator subgroup.',
      };
    },
  },
  commutatorTable: {
    title: 'A table of all commutators',
    subtitle: 'Row g, column h: the element [g, h]. Pale cells are pairs that commute',
    params: [{key: 'k', label: 'group', default: 1, options: GROUPS.map(([label], value) => ({value, label}))}, S('g', 'g', 0, 20, 1, 1, 'row'), S('h', 'h', 0, 20, 1, 4, 'column')],
    compute({k, g, h}) {
      const G = GROUPS[k][1]();
      const [a, b] = [g % G.n, h % G.n];
      const table = range(G.n).map((x) => range(G.n).map((y) => commutator(G, x, y)));
      const N = derived(G);
      const C = {...G, table};
      return {
        panels: [tablePanel(`Commutators in ${GROUPS[k][0]}`, C, {op: '[g,h]', row: a, col: b, show: G.n < 13, paint: (_, __, x) => [x ? tone(N.indexOf(x)) : 'muted', x ? 0.5 : 0.08]})],
        stats: [['[g, h]', G.names[table[a][b]]], ['commutator subgroup', N.length > 5 ? `${N.length} elements` : N.map((x) => G.names[x]).join(', ')], ['order of G/G′', `${G.n} / ${N.length} = ${G.n / N.length}`]],
        note: 'The commutators generate a normal subgroup G′. Divide by it, and everything commutes. It is the smallest normal subgroup with this property.',
      };
    },
  },
  orderTally: {
    title: 'Telling abelian groups apart',
    subtitle: 'How many elements are there of each order?',
    params: [{key: 'k', label: 'compare', default: 0, options: PAIRS.map(([a, b], value) => ({value, label: `${nameOf(a)} and ${nameOf(b)}`}))}],
    compute({k}) {
      const [A, B] = PAIRS[k];
      const n = A.reduce((x, y) => x * y, 1);
      const ds = divisors(n).filter((d) => orderTally(A)[d] || orderTally(B)[d]);
      const [a, b] = [orderTally(A), orderTally(B)];
      const big = Math.max(...ds.map((d) => Math.max(a[d] ?? 0, b[d] ?? 0)));
      const same = ds.every((d) => (a[d] ?? 0) === (b[d] ?? 0));
      return {
        panels: [bars(nameOf(A), a, ds, 'a', big), bars(nameOf(B), b, ds, 'b', big)],
        stats: [['elements', String(n)], ['bars are equal', yes(same)], ['isomorphic', yes(same)]],
        note: same ? 'Every order occurs equally often. For finite abelian groups this is enough: the groups are isomorphic.' : 'An isomorphism keeps the order of each element. The bars differ, so these groups cannot be isomorphic.',
      };
    },
  },
  gcdLcm: {
    title: 'Sorting the prime powers',
    subtitle: 'Split a and b into prime powers. In each column, the larger one moves up',
    formula: '$\\mathbb{Z}_a\\times\\mathbb{Z}_b\\cong\\mathbb{Z}_{\\gcd(a,b)}\\times\\mathbb{Z}_{\\mathrm{lcm}(a,b)}$',
    params: [S('a', 'a', 2, 60, 1, 12, 'order of the first factor'), S('b', 'b', 2, 60, 1, 18, 'order of the second factor')],
    compute({a, b}) {
      const ps = divisors(lcm(a, b)).filter(isPrime);
      const pw = (n, p) => (n % p ? 1 : p * pw(n / p, p));
      const [g, l] = [gcd(a, b), lcm(a, b)];
      const W = Math.max(ps.length, 2);
      const draw = (title, rows) => P(title, [-1.3, W + 0.1], [-0.3, 2.3], [
        rows.map(([n, name, c], r) => [T([-0.65, 1.5 - r], name, {c, size: 16}), ps.map((p, i) => [cell(i + 0.06, 1.1 - r, 0.88, 0.8, tone(i), pw(n, p) > 1 ? 0.45 : 0.05), T([i + 0.5, 1.5 - r], plain(pw(n, p)), {size: 18, c: pw(n, p) > 1 ? 'ink' : 'muted'})])]),
      ], {axes: false, ratio: 1.25});
      return {
        panels: [draw('As given', [[a, plain(`a = ${a}`), 'aa'], [b, plain(`b = ${b}`), 'bb']]), draw('Sorted', [[l, plain(`lcm = ${l}`), 'd'], [g, plain(`gcd = ${g}`), 'c']])],
        stats: [['invariant factors', g === 1 ? `only ${l}: the group is cyclic` : `${g} divides ${l}`], ['a · b', `${a * b} = ${g} · ${l}`], ['group', g === 1 ? `Z${low(l)}` : `Z${low(g)} × Z${low(l)}`]],
        note: 'Each tile is a cyclic factor of prime power order. Tiles with different primes may be joined to one cyclic group. Each finite abelian group has exactly one such form in which every number divides the next one.',
      };
    },
  },
  derivedChain: {
    title: 'Peeling a group',
    subtitle: 'Take the commutator subgroup, again and again',
    formula: '$G\\rhd G^{\\prime}\\rhd G^{\\prime\\prime}\\rhd\\dots$',
    params: [{key: 'k', label: 'group', default: 5, options: CHAINS.map(([label], value) => ({value, label}))}],
    compute({k}) {
      const G = CHAINS[k][1]();
      const chain = [range(G.n)];
      while (chain[chain.length - 1].length > 1) {
        const H = derived(G, chain[chain.length - 1]);
        if (H.length === chain[chain.length - 1].length) break;
        chain.push(H);
      }
      const end = chain[chain.length - 1].length;
      const solved = end === 1;
      const R = (i) => 1.5 - i * 0.36;
      return {
        panels: [PO(`The layers of ${CHAINS[k][0]}`, 1.6, chain.map((H, i) => [
          F(range(65).map((j) => [R(i) * Math.cos((j * Math.PI) / 32), R(i) * Math.sin((j * Math.PI) / 32)]), i === chain.length - 1 && !solved ? 'r' : tone(i), {fo: 0.22, w: 2}),
          T([0, i === chain.length - 1 ? 0 : R(i) - 0.18], plain(H.length), {size: 18}),
        ]), {axes: false})],
        stats: [['orders of the layers', chain.map((H) => H.length).join(' ⊃ ')], ['orders of the factor groups', chain.slice(1).map((H, i) => chain[i].length / H.length).join(', ') || 'none'], ['solvable', yes(solved)]],
        note: solved ? 'The chain reaches the identity. All factor groups are abelian, so the group is solvable.' : 'The chain gets stuck: A₅ is equal to its own commutator subgroup. So neither A₅ nor S₅ is solvable. This is the deeper reason why there is no general formula for equations of degree 5.',
      };
    },
  },
  heisenberg: {
    title: 'A closed walk that climbs',
    subtitle: 'In the Heisenberg group, going around an area lifts you by that area',
    formula: '$\\langle x,y,z\\mid[x,z],\\ [y,z],\\ [x,y]=z\\rangle$',
    params: [S('m', 'm', 1, 4, 1, 3, 'steps along x'), S('n', 'n', 1, 4, 1, 2, 'steps along y'), S('t', 't', 0, 1, 0.01, 1, 'walk along the commutator'), S('yaw', 'view', 0, 360, 1, 330, 'walk around it', DEG)],
    compute({m, n, t, yaw}) {
      const w = `${'x'.repeat(m)}${'y'.repeat(n)}${'X'.repeat(m)}${'Y'.repeat(n)}`;
      const corners = [[0, 0], [m, 0], [m, n], [0, n], [0, 0]];
      // Height = area swept out from the starting point, so it only grows on the sides that do not point at it.
      const lift = corners.reduce((p, z, i) => [...p, [...z, i ? p[i - 1][2] + (corners[i - 1][0] * z[1] - corners[i - 1][1] * z[0]) / 2 : 0]], []);
      const cam = camera(rad(yaw), 0.5);
      const k = 0.62;
      const at = ([x, y, z]) => scale(add(cam.at(x - m / 2, y - n / 2, (z - (m * n) / 2) * 0.36), O), k);
      const dense = lift.slice(0, -1).flatMap((p, i) => range(10).map((s) => p.map((v, j) => v + ((lift[i + 1][j] - v) * s) / 10))).concat([lift[4]]);
      const now = partOf(dense.map(at), t);
      const u = partOf(pathOf(w), t);
      return {
        panels: [
          P('Seen from above', [-0.6, 4.6], [-0.6, 4.6], [grid(0, 4, 0, 4), t === 1 ? F([[0, 0], [m, 0], [m, n], [0, n]], 'c', {fo: 0.25, w: 0}) : [], [...w].map((c, i) => (u[i + 1] ? L([u[i], u[i + 1]], {c: c.toLowerCase(), w: 3.2, head: true}) : [])), D(O, undefined, {c: 'd', r: 7})], {axes: false}),
          PO('Seen from the side', 2.1, [
            F([[0, 0, 0], [m, 0, 0], [m, n, 0], [0, n, 0]].map(at), 'c', {fo: 0.2}), range(m * n).map((i) => L([at([0, 0, i]), at([0, 0, i + 1])], {c: 'muted', w: 1.6, head: true})), L(now, {c: 'b', w: 3}), D(at([0, 0, 0]), undefined, {c: 'd', r: 6}), D(now[now.length - 1], undefined, {c: 'b', r: 6}),
          ], {axes: false}),
        ],
        stats: [['word', `[x${m > 1 ? sup(m) : ''}, y${n > 1 ? sup(n) : ''}]`], ['equal to', `z${m * n > 1 ? sup(m * n) : ''}`], ['length of the word', String(2 * m + 2 * n)], ['height', String(m * n)]],
        note: 'x and y do not commute, but their commutator z commutes with everything. So the group is not abelian, and yet only one step away from it: G′ is generated by z, and G″ is trivial.',
      };
    },
  },
};
