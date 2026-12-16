/** Preliminaries and chapters 1–6: integers, subgroups, quotients, Sylow, products, series. */
import {range, pol, TAU} from '../complexExplorer/cx';
import {L, D, T, F, S} from '../complexExplorer/draw';
import {clamp} from '../complexExplorer/geom';
import {memo, mod, gcd, divisors, cyclic, dihedral, symmetric, alternating, quaternions, product, twisted, subgroups, isNormal, cosets, classes, centre, orderOf, conj, isAbelian, spanned, derived, commutator, isPrime, low, sup} from '../groupExplorer/groups';
import {tone, plain, yes, cell, tablePanel, link, circle} from '../groupExplorer/shapes';
import {blank, opts} from '../linearExplorer/lin';

export const factor = (n) => {
  const out = [];
  for (let p = 2; n > 1; p++) {
    let k = 0;
    while (n % p === 0) {
      n /= p;
      k += 1;
    }
    if (k) out.push([p, k]);
  }
  return out;
};
export const factorText = (n) => factor(n).map(([p, k]) => `${p}${k > 1 ? sup(k) : ''}`).join(' · ') || '1';
const partitions = memo((n, max = n) => (n === 0 ? [[]] : range(Math.min(n, max)).flatMap((i) => partitions(n - i - 1, i + 1).map((p) => [i + 1, ...p]))));
const euclid = (a, b) => (b ? [[a, b, Math.floor(a / b)], ...euclid(b, a % b)] : []);

/** A numbered ring in a diagram. */
export const node = (z, label, c, big, size = 12) => [D(z, undefined, {c, r: big ? 15 : 12}), D(z, undefined, {c, r: big ? 11 : 10.5, open: true}), T(z, plain(label), {size})];

const SMALL = [() => cyclic(6), () => symmetric(3), () => dihedral(4), () => quaternions(), () => product(2, 4), () => alternating(4)];
const SMALL_NAMES = opts('Z₆', 'S₃', 'D₄', 'Q', 'Z₂ × Z₄', 'A₄');
const LAT = [() => cyclic(12), () => symmetric(3), () => dihedral(4), () => quaternions(), () => product(2, 4), () => alternating(4)];
const QUO = [[() => dihedral(4), [0, 2]], [() => quaternions(), [0, 2]], [() => cyclic(12), [0, 4, 8]], [() => symmetric(3), null], [() => alternating(4), null]];
const CLS = [() => symmetric(3), () => dihedral(4), () => quaternions(), () => alternating(4), () => symmetric(4), () => alternating(5)];
const SYL = [() => symmetric(3), () => alternating(4), () => symmetric(4), () => dihedral(6), () => twisted(7, 3, 2)];
const TWIST = [[7, 3, [1, 2, 4]], [5, 4, [1, 2, 4]], [9, 2, [1, 8]], [8, 2, [1, 3, 5, 7]]];
const SERIES = [() => cyclic(12), () => dihedral(8), () => symmetric(3), () => symmetric(4), () => alternating(5)];

/** Subgroups of order pᵏ, found with small steps: enough for the groups used here. */
const sylowOf = memo((i, p) => {
  const G = SYL[i]();
  const q = factor(G.n).find(([x]) => x === p);
  const size = p ** q[1];
  return {G, size, list: subgroups(G).filter((H) => H.length === size)};
});

/** Lower series of commutators: [G, G], [G, [G, G]], … (central) or repeated derived groups. */
const seriesOf = memo((i, central) => {
  const G = SERIES[i]();
  const all = range(G.n);
  const out = [all];
  for (let k = 0; k < 5; k++) {
    const H = out[out.length - 1];
    const N = central ? spanned(G, [...new Set(all.flatMap((g) => H.map((h) => commutator(G, g, h))))]) : derived(G, H);
    if (N.length === H.length) break;
    out.push(N);
  }
  return {G, list: out};
});

export const A1 = {
  euclid: {
    title: 'The Euclidean algorithm with squares',
    subtitle: 'Cut the largest possible squares off a rectangle until nothing is left',
    formula: '$a=qb+r,\\qquad\\gcd(a,b)=\\gcd(b,r)$',
    params: [S('a', 'a', 2, 34, 1, 21), S('b', 'b', 2, 34, 1, 15), S('s', 'step', 0, 7, 1, 7, 'division after division', {color: 'ink'})],
    compute({a, b, s}) {
      const [m, n] = [Math.max(a, b), Math.min(a, b)];
      const steps = euclid(m, n);
      const g = gcd(a, b);
      const items = [F([[0, 0], [m, 0], [m, n], [0, n]], 'muted', {fo: 0.12, w: 1.4})];
      let [x, y, w, h] = [0, 0, m, n];
      steps.slice(0, s).forEach(([p, q, k], i) => {
        for (let j = 0; j < k; j++) {
          items.push(F([[x, y], [x + q, y], [x + q, y + q], [x, y + q]], tone(i), {fo: 0.35, w: 1.2}));
          if (q / m > 0.07) items.push(T([x + q / 2, y + q / 2], plain(q), {size: 15}));
          if (w >= h) { x += q; w -= q; } else { y += q; h -= q; }
        }
      });
      return {
        panels: [blank('A rectangle a × b', [-0.03 * m, 1.03 * m], [-0.03 * m, Math.max(n, 0.4 * m) + 0.03 * m], items)],
        stats: [...steps.slice(Math.max(0, Math.min(s, steps.length) - 3), s).map(([p, q, k]) => ['division', `${p} = ${k} · ${q} + ${p - k * q}`]), ['gcd(a, b)', String(g)]],
        note: s >= steps.length ? `The smallest square has side ${g}. Squares of this size fill the whole rectangle, and no larger ones do. So ${g} is the greatest common divisor.` : 'After each step a smaller rectangle remains. It has the same common divisors as the one before.',
      };
    },
  },
  clockTimes: {
    title: 'Multiplication on a clock',
    subtitle: 'Each hour x points to the hour a·x',
    formula: '$x\\mapsto a\\cdot x\\pmod n$',
    params: [S('n', 'n', 2, 30, 1, 12, 'hours on the clock'), S('a', 'a', 0, 29, 1, 5)],
    compute({n, a}) {
      const k = a % n;
      const at = circle(n, 1, Math.PI / 2, -1);
      const unit = gcd(k, n) === 1;
      const inv = unit ? range(n).find((x) => (x * k) % n === 1 % n) : null;
      const units = range(n).filter((x) => gcd(x, n) === 1).length;
      return {
        panels: [blank(`The clock with ${n} hours`, [-1.25, 1.25], [-1.25, 1.25], [L(circle(72, 1), {closed: true, c: 'muted', w: 1}), range(n).map((x) => { const y = (x * k) % n; return x === y ? [] : link(at[x], at[y], {c: unit ? 'a' : 'b', w: 1.5, at: 0.55, o: 0.75}); }), range(n).map((x) => [D(at[x], undefined, {c: gcd(x, n) === 1 ? 'c' : 'muted', r: 4.5}), T([at[x][0] * 1.13, at[x][1] * 1.13], plain(x), {size: n > 20 ? 11 : 14, c: gcd(x, n) === 1 ? 'c' : 'muted'})])])],
        stats: [['a modulo n', String(k)], ['gcd(a, n)', String(gcd(k, n))], ['inverse of a', unit ? String(inv) : 'none'], ['number of units φ(n)', String(units)]],
        note: unit ? 'Every hour is hit exactly once. So the step can be undone, and a has an inverse. The green hours are all numbers with this property: the units.' : 'Some hours are hit more than once and others never. So a has no inverse. This happens when a and n have a common divisor.',
      };
    },
  },
  tables: {
    title: 'Groups you will meet again',
    subtitle: 'Row g, column h contains gh. Each element has its own colour',
    params: [{key: 'k', label: 'group', default: 2, options: SMALL_NAMES}, S('g', 'row', 0, 11, 1, 1, '', {color: 'g'}), S('h', 'column', 0, 11, 1, 4, '', {color: 'h'})],
    compute({k, g, h}) {
      const G = SMALL[k]();
      const [a, b] = [g % G.n, h % G.n];
      const [x, y] = [G.table[a][b], G.table[b][a]];
      return {
        panels: [tablePanel(`Table of ${G.name}`, G, {row: a, col: b, paint: (p, q, r) => [tone(r), 0.12 + 0.3 * (Math.floor(r / 12) % 2 ? 1 : 0.6)]})],
        stats: [['gh', `${G.names[a]} · ${G.names[b]} = ${G.names[x]}`], ['hg', `${G.names[b]} · ${G.names[a]} = ${G.names[y]}`], ['order of g', String(orderOf(G, a))], ['abelian', yes(isAbelian(G))]],
        note: isAbelian(G) ? 'The table is symmetric about its main diagonal, because gh = hg for all elements.' : 'The table is not symmetric: for some elements gh and hg differ. But every row and every column still contains each element exactly once.',
      };
    },
  },
  centralizer: {
    title: 'Who commutes with x?',
    subtitle: 'The centralizer of x, the centre of the group, and the conjugates of x',
    formula: '$C_G(x)=\\{g: gx=xg\\},\\qquad |G|=|C_G(x)|\\cdot(\\text{number of conjugates})$',
    params: [{key: 'k', label: 'group', default: 2, options: SMALL_NAMES}, S('x', 'x', 0, 11, 1, 1, 'number of an element')],
    compute({k, x}) {
      const G = SMALL[k]();
      const a = x % G.n;
      const C = range(G.n).filter((g) => G.table[g][a] === G.table[a][g]);
      const Z = centre(G);
      const K = [...new Set(range(G.n).map((g) => conj(G, g, a)))];
      const w = G.n > 8 ? 4 : G.n > 6 ? 4 : 3;
      const R = Math.ceil(G.n / w);
      const board = (title, on, c) => blank(title, [0, w], [0, R], range(G.n).map((g) => { const [i, j] = [Math.floor(g / w), g % w]; return [cell(j + 0.05, R - 1 - i + 0.05, 0.9, 0.9, on(g) ? c(g) : 'ink', on(g) ? 0.5 : 0.04), T([j + 0.5, R - i - 0.5], plain(G.names[g]), {size: G.n > 8 ? 13 : 18}), g === a ? L([[j + 0.05, R - 0.95 - i], [j + 0.95, R - 0.95 - i], [j + 0.95, R - 0.05 - i], [j + 0.05, R - 0.05 - i]], {closed: true, w: 2.6}) : []]; }));
      return {
        panels: [board('Centralizer of x (centre in purple)', (g) => C.includes(g), (g) => (Z.includes(g) ? 'd' : 'a')), board('Conjugates gxg⁻¹', (g) => K.includes(g), () => 'b')],
        stats: [['x', G.names[a]], ['|C(x)|', String(C.length)], ['conjugates', String(K.length)], ['product', `${C.length} · ${K.length} = ${G.n}`]],
        note: K.length === 1 ? 'x commutes with every element. So x lies in the centre, and it is its own only conjugate.' : 'The more elements commute with x, the fewer conjugates it has. The product of the two numbers is always the order of the group.',
      };
    },
  },
  lattice: {
    title: 'The lattice of subgroups',
    subtitle: 'Each dot is a subgroup. A line upwards means “is contained in”',
    params: [{key: 'k', label: 'group', default: 2, options: [{value: 0, label: 'Z₁₂'}, ...SMALL_NAMES.slice(1)]}, S('i', 'subgroup', 0, 9, 1, 3, 'look at one subgroup', {color: 'h'})],
    compute({k, i}) {
      const G = LAT[k]();
      const X = subgroups(G);
      const j = i % X.length;
      const levels = [...new Set(X.map((H) => H.length))];
      const pos = X.map((H) => { const row = X.filter((K) => K.length === H.length); return [((row.indexOf(H) + 0.5) / row.length - 0.5) * 7.4, levels.indexOf(H.length) * (6 / (levels.length - 1)) - 3]; });
      const inside = (H, K) => H.length < K.length && H.every((h) => K.includes(h));
      const edges = X.flatMap((H, a) => X.map((K, b) => [a, b]).filter(([, b]) => inside(H, X[b]) && !X.some((M) => inside(H, M) && inside(M, X[b]))));
      const H = X[j];
      const rel = (a) => a === j || inside(X[a], H) || inside(H, X[a]);
      return {
        panels: [blank(`All subgroups of ${G.name}`, [-4.4, 4.4], [-3.7, 3.7], [edges.map(([a, b]) => L([pos[a], pos[b]], {c: rel(a) && rel(b) ? 'h' : 'muted', w: rel(a) && rel(b) ? 2.4 : 1.2})), X.map((K, a) => node(pos[a], K.length, isNormal(G, K) ? 'd' : 'b', a === j))])],
        stats: [['this subgroup', H.length > 6 ? `${H.length} elements` : `{${H.map((h) => G.names[h]).join(', ')}}`], ['normal', yes(isNormal(G, H))], ['subgroups in total', String(X.length)], ['normal ones (purple)', String(X.filter((K) => isNormal(G, K)).length)]],
        note: 'The number in a dot is the order of the subgroup. All orders divide the order of the group. But not every divisor has to appear: A₄ has no subgroup of order 6.',
      };
    },
  },
  quotient: {
    title: 'A table that falls into blocks',
    subtitle: 'Sort the elements by cosets of a normal subgroup, and look from far away',
    formula: '$(gN)(hN)=ghN$',
    params: [{key: 'k', label: 'G and N', default: 0, options: opts('D₄, N = {id, d²}', 'Q, N = {1, −1}', 'Z₁₂, N = {0, 4, 8}', 'S₃, N = A₃', 'A₄, N of order 4')}, {key: 'm', label: 'show', default: 0, options: opts('elements', 'blocks only')}],
    compute({k, m}) {
      const [make, given] = QUO[k];
      const G = make();
      const N = given ?? subgroups(G).find((H) => isNormal(G, H) && H.length === (k === 3 ? 3 : 4));
      const X = cosets(G, N);
      const which = (g) => X.findIndex((c) => c.includes(g));
      const q = X.length;
      const s = N.length;
      const big = tablePanel(`${G.name}, sorted by cosets`, G, {order: X.flat(), show: !m, paint: (g, h, x) => [tone(which(x)), 0.4]});
      big.items.push(...range(q + 1).map((i) => [L([[i * s, 0], [i * s, G.n]], {w: 1.6}), L([[0, i * s], [G.n, i * s]], {w: 1.6})]).flat());
      const Q = {n: q, names: X.map((c) => `${G.names[c[0]]}N`), table: X.map((a) => X.map((b) => which(G.table[a[0]][b[0]])))};
      return {
        panels: [big, tablePanel('G/N', Q, {size: 14, paint: (a, b, x) => [tone(x), 0.4]})],
        stats: [['|G|', String(G.n)], ['|N|', String(s)], ['|G/N|', `${G.n} / ${s} = ${q}`]],
        note: 'Each block contains elements of only one coset, because N is normal. So the blocks can be multiplied like elements. The small table is the quotient group.',
      };
    },
  },
  composition: {
    title: 'Taking a cyclic group apart',
    subtitle: 'Remove one prime factor at a time, in any order',
    formula: '$1=G_0\\trianglelefteq G_1\\trianglelefteq\\cdots\\trianglelefteq G_k=G$',
    params: [{key: 'n', label: 'group', default: 12, options: [12, 30, 36, 60].map((n) => ({value: n, label: `Z${low(n)}`}))}, S('o', 'order', 0, 11, 1, 0, 'another way to go down', {color: 'ink'})],
    compute({n, o}) {
      const ps = factor(n).flatMap(([p, k]) => range(k).map(() => p));
      const orders = [...new Map(allOrders(ps).map((x) => [x.join(), x])).values()];
      const p = orders[o % orders.length];
      const sizes = p.reduce((s, x) => [...s, s[s.length - 1] / x], [n]);
      const h = (x) => 0.9 + (4.6 * Math.log(x)) / Math.log(n);
      return {
        panels: [blank('A composition series', [-0.5, 2 * sizes.length + 0.2], [-1.1, 6.4], sizes.map((x, i) => [F([[2 * i, 0], [2 * i + 1.1, 0], [2 * i + 1.1, h(x)], [2 * i, h(x)]], x === 1 ? 'muted' : 'a', {fo: 0.3}), T([2 * i + 0.55, h(x) / 2], plain(x === 1 ? '1' : `Z${low(x)}`), {size: 17}), i ? [T([2 * i - 0.45, -0.45], plain(`Z${low(p[i - 1])}`), {size: 16, c: tone(p[i - 1])}), L([[2 * i - 0.8, 0.3], [2 * i - 0.1, 0.3]], {c: tone(p[i - 1]), head: true, w: 2})] : []]))],
        stats: [['factors in this order', p.map((x) => `Z${low(x)}`).join(', ')], ['possible orders', String(orders.length)], ['sorted', [...p].sort((a, b) => a - b).map((x) => `Z${low(x)}`).join(', ')]],
        note: 'The subgroups on the way can differ, but the list of factors is always the same, apart from the order. For numbers this is the factorization into primes. The Jordan–Hölder theorem says the same for all finite groups.',
      };
    },
  },
  classEquation: {
    title: 'The class equation',
    subtitle: 'Sort a group by conjugacy classes and add up their sizes',
    formula: '$|G|=|Z(G)|+\\sum_i[G:C_G(g_i)]$',
    params: [{key: 'k', label: 'group', default: 3, options: opts('S₃', 'D₄', 'Q', 'A₄', 'S₄', 'A₅')}],
    compute({k}) {
      const G = CLS[k]();
      const X = classes(G).sort((a, b) => a.length - b.length);
      const Z = X.filter((c) => c.length === 1).length;
      let x = 0;
      const unit = 10 / G.n;
      return {
        panels: [blank(`${G.n} elements in ${X.length} classes`, [-0.3, 10.3 + 0.25 * X.length], [-1.6, 3], X.map((c, i) => { const w = c.length * unit; const it = [F([[x, 0], [x + w, 0], [x + w, 2], [x, 2]], c.length === 1 ? 'd' : tone(i + 1), {fo: 0.4}), T([x + w / 2, 1], plain(c.length), {size: 17}), T([x + w / 2, -0.45 - 0.5 * (i % 2)], plain(`order ${orderOf(G, c[0])}`), {size: 11, c: 'muted'})]; x += w + 0.25; return it; }))],
        stats: [['class equation', `${G.n} = ${X.map((c) => c.length).join(' + ')}`], ['centre', `${Z} element${Z > 1 ? 's' : ''}`], ['every size divides |G|', 'yes']],
        note: k === 5 ? 'A normal subgroup is a union of classes that contains the identity. But no sum 1 + … of these numbers, except 1 and 60, divides 60. So A₅ has no normal subgroups beside the two trivial ones: it is simple.' : 'Purple classes have one element each. Together they are the centre. All class sizes divide the order of the group.',
      };
    },
  },
  sylow: {
    title: 'Sylow subgroups',
    subtitle: 'All subgroups whose order is the largest possible power of p',
    formula: '$n_p\\equiv1\\pmod p,\\qquad n_p\\mid m,\\qquad|G|=p^km$',
    params: [{key: 'k', label: 'group', default: 1, options: opts('S₃', 'A₄', 'S₄', 'D₆', 'order 21')}, {key: 'j', label: 'p', default: 1, options: opts('smaller prime', 'larger prime')}],
    compute({k, j}) {
      const p = factor(SYL[k]().n)[j][0];
      const {G, size, list} = sylowOf(k, p);
      const n = list.length;
      const R = n === 1 ? 0 : 2.1;
      const meet = list.reduce((s, H) => s.filter((h) => H.includes(h)), list[0]);
      return {
        panels: [blank(`${n} subgroup${n > 1 ? 's' : ''} of order ${size}`, [-3.6, 3.6], [-3.6, 3.6], list.map((H, i) => {
          const c = pol(R, Math.PI / 2 + (TAU * i) / n);
          const own = H.filter((h) => !meet.includes(h));
          const r = n === 1 ? 2.6 : Math.min(1.1, 1.95 * Math.sin(Math.PI / n));
          return [F(circle(40, r).map((z) => [z[0] + c[0], z[1] + c[1]]), tone(i), {fo: 0.15}), own.map((h, a) => { const q = own.length === 1 ? [0, 0] : pol(r * 0.6, Math.PI / 2 + (TAU * a) / own.length); return T([c[0] + q[0], c[1] + q[1]], plain(G.names[h]), {size: n > 4 || own.length > 5 ? 11 : 14}); })];
        }))],
        stats: [['|G|', `${G.n} = ${factorText(G.n)}`], ['p', String(p)], ['Sylow subgroups n_p', String(n)], ['n_p modulo p', String(n % p)], ['normal', yes(n === 1)]],
        note: `${n === 1 ? 'There is only one, so every conjugation sends it to itself: it is normal.' : 'Any two of them are conjugate, so they are copies of each other.'} Elements that all of them share, such as the identity, are left out of the picture${meet.length > 1 ? ` (here ${meet.length} elements)` : ''}.`,
      };
    },
  },
  abelianCount: {
    title: 'All abelian groups of one order',
    subtitle: 'For each prime power choose a way to split the exponent',
    formula: '$G\\cong Z_{p_1^{a_1}}\\times Z_{p_2^{a_2}}\\times\\cdots$',
    params: [S('n', 'n', 2, 200, 1, 72, 'the order'), S('i', 'number', 1, 21, 1, 2, 'choose one of the groups', {color: 'ink'})],
    compute({n, i}) {
      const f = factor(n);
      const all = f.reduce((acc, [p, k]) => acc.flatMap((x) => partitions(k).map((q) => [...x, [p, q]])), [[]]);
      const X = all[(i - 1) % all.length];
      const W = Math.max(...X.map(([, q]) => q.length), 3);
      const inv = range(Math.max(...X.map(([, q]) => q.length))).map((c) => X.reduce((s, [p, q]) => s * (q[c] ? p ** q[c] : 1), 1));
      return {
        panels: [blank('Elementary divisors, one row for each prime', [-1.6, W + 0.4], [-X.length - 0.3, 1.6], [X.map(([p, q], r) => [T([-0.9, -r - 0.5], plain(`p = ${p}`), {size: 15, c: 'muted'}), q.map((e, c) => [cell(c + 0.05, -r - 0.95, 0.9, 0.9, tone(r), 0.4), T([c + 0.5, -r - 0.5], plain(`Z${low(p ** e)}`), {size: 17})])]), inv.map((d, c) => T([c + 0.5, 0.6], plain(`Z${low(d)}`), {size: 17, c: 'd'})), T([-0.9, 0.6], 'product', {size: 14, c: 'd'})])],
        stats: [['n', `${n} = ${factorText(n)}`], ['abelian groups of this order', String(all.length)], ['elementary divisors', X.flatMap(([p, q]) => q.map((e) => p ** e)).join(', ')], ['invariant factors', inv.join(', ')]],
        note: 'Multiply each column: coprime cyclic groups join to one cyclic group. So the same group has two short names. In the purple one, each number is a multiple of the next.',
      };
    },
  },
  semidirect: {
    title: 'One group acts on another',
    subtitle: 'Pairs xᵃyᵇ, where y moves the powers of x around',
    formula: '$y\\,x\\,y^{-1}=x^{r}$',
    params: [{key: 'k', label: 'x and y have order', default: 0, options: TWIST.map(([n, m], value) => ({value, label: `${n} and ${m}`}))}, S('j', 'choice of r', 1, 4, 1, 2, '', {color: 'r'})],
    compute({k, j}) {
      const [n, m, rs] = TWIST[k];
      const r = rs[(j - 1) % rs.length];
      const G = twisted(n, m, r);
      const at = circle(n, 1, Math.PI / 2, -1);
      const X = classes(G).length;
      return {
        panels: [blank('What conjugation by y does to the powers of x', [-1.3, 1.3], [-1.3, 1.3], [range(n).map((a) => { const b = (a * r) % n; return a === b ? [] : link(at[a], at[b], {c: 'r', w: 1.8, bend: 0.1}); }), range(n).map((a) => [D(at[a], undefined, {c: (a * r) % n === a ? 'muted' : 'x', r: 5}), T([at[a][0] * 1.16, at[a][1] * 1.16], plain(a ? `x${a > 1 ? sup(a) : ''}` : '1'), {size: 14, c: 'x'})])]), tablePanel('Table, one colour per power of y', G, {show: false, paint: (a, b, x) => [tone(Math.floor(x / n)), 0.15 + 0.5 * ((x % n) / n)]})],
        stats: [['r', String(r)], ['order of the group', `${n} · ${m} = ${n * m}`], ['abelian', yes(r === 1)], ['conjugacy classes', String(X)]],
        note: r === 1 ? 'With r = 1 nothing moves: x and y commute, and the group is the direct product.' : 'y sends x to another power of x. The powers of x still form a normal subgroup, but x and y do not commute any more.',
      };
    },
  },
  series: {
    title: 'How far is a group from abelian?',
    subtitle: 'Replace the group by its commutators, again and again',
    formula: '$[g,h]=ghg^{-1}h^{-1}$',
    params: [{key: 'k', label: 'group', default: 3, options: opts('Z₁₂', 'D₈', 'S₃', 'S₄', 'A₅')}],
    compute({k}) {
      const a = seriesOf(k, 0);
      const b = seriesOf(k, 1);
      const row = (X, y, c, name) => [T([-0.1, y + 1.15], name, {anchor: 'start', size: 14, c: 'muted'}), X.list.map((H, i) => { const w = 0.35 + (1.35 * Math.log(H.length)) / Math.log(X.G.n); return [F(circle(40, w / 2).map((z) => [z[0] + 0.8 + 2 * i, z[1] + y]), c, {fo: 0.3}), T([0.8 + 2 * i, y], plain(H.length), {size: 16}), i ? L([[2 * i - 1.12 + (0.175 + (0.675 * Math.log(X.list[i - 1].length)) / Math.log(X.G.n)), y], [2 * i + 0.72 - w / 2, y]], {c: 'muted', head: true}) : []]; })];
      const end = (X) => X.list[X.list.length - 1].length;
      return {
        panels: [blank('Orders of the subgroups', [-0.3, 8.7], [-2.9, 2.6], [row(a, 1, 'a', 'derived series: [H, H]'), row(b, -1.7, 'b', 'lower central series: [G, H]')])],
        stats: [['derived series', a.list.map((H) => H.length).join(' → ')], ['solvable', yes(end(a) === 1)], ['lower central series', b.list.map((H) => H.length).join(' → ')], ['nilpotent', yes(end(b) === 1)]],
        note: ['An abelian group has no commutators except 1. One step is enough.', 'The order of D₈ is 16, a power of 2. Such groups are always nilpotent.', 'S₃ is solvable: two steps reach 1. But [G, A₃] = A₃, so the second series gets stuck.', 'S₄ needs three steps: 24 → 12 → 4 → 1. It is solvable but not nilpotent.', 'A₅ is its own commutator subgroup. Both series never move. This is the reason why equations of degree 5 cannot be solved by radicals.'][k],
      };
    },
  },
};
function allOrders(xs) {
  return xs.length < 2 ? [xs] : xs.flatMap((x, i) => allOrders([...xs.slice(0, i), ...xs.slice(i + 1)]).map((r) => [x, ...r]));
}
export {partitions, clamp, mod, isPrime, divisors};
