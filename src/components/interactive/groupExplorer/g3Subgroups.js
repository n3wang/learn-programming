/** Chapter 3: subgroups, cosets, homomorphisms, normal subgroups, translations. */
import {add, sub, mul, scale, conj as bar, pol, abs, rad, range, f, TAU, O} from '../complexExplorer/cx';
import {L, A, D, T, F, P, PO, S, DEG, ANG, CIR} from '../complexExplorer/draw';
import {clamp} from '../complexExplorer/geom';
import {dihedral, cyclic, alternating, product, mod, gcd, divisors, cosets, isNormal, subgroups, low, orderOf} from './groups';
import {axis, flip, turn, gon, moveD, cornerPerm, plain, ease, tone, tablePanel, cell, yes} from './shapes';
import {SMALL, pickGroup} from './g2Groups';

const PI = Math.PI;
/** The piece of an n-gon that belongs to dᵏsᵉ: the image of the piece left of the axis. */
export const piece = (n, x, r = 1) => {
  const t = [O, pol(r, PI / 2), scale(add(pol(r, PI / 2), pol(r, PI / 2 + TAU / n)), 0.5)];
  return t.map(moveD(n, x).f);
};
export const heart = (pts) => scale(add(...pts), 1 / pts.length);
/** The 2n pieces of an n-gon. paint(x) → [tone, strength]. */
export const pieces = (n, paint, label) => range(2 * n).map((x) => {
  const t = piece(n, x);
  const [c, fo] = paint(x);
  return [F(t, c, {fo, w: 1}), label ? T(scale(heart(t), 1.2), plain(label(x)), {size: n > 5 ? 11 : 13}) : []];
});

const FIGS = [
  {n: 6, on: [0, 2, 4], label: 'triangle in a hexagon'},
  {n: 6, on: [1, 2, 4, 5], label: 'rectangle in a hexagon'},
  {n: 8, on: [0, 2, 4, 6], label: 'square in an octagon'},
  {n: 8, on: [0, 3, 4, 7], label: 'rectangle in an octagon'},
  {n: 6, on: [5], label: 'one corner'},
];

/** Pairs (group, subgroup) for the coset figures. */
const PAIRS = [
  {label: 'D₃ ⊃ {id, s}', G: () => dihedral(3), H: [0, 3]},
  {label: 'D₃ ⊃ rotations', G: () => dihedral(3), H: [0, 1, 2]},
  {label: 'D₄ ⊃ {id, s}', G: () => dihedral(4), H: [0, 4]},
  {label: 'D₄ ⊃ {id, d²}', G: () => dihedral(4), H: [0, 2]},
  {label: 'D₆ ⊃ {id, d³}', G: () => dihedral(6), H: [0, 3]},
  {label: 'D₆ ⊃ {id, d²s}', G: () => dihedral(6), H: [0, 8]},
];
const pickPair = (def) => ({key: 'pr', label: 'group and subgroup', default: def, options: PAIRS.map((p, value) => ({value, label: p.label}))});

/** Homomorphisms; phi gives the element number in the target group. */
const HOMS = [
  {label: 'Z₁₂ → Z₄', G: () => cyclic(12), H: () => cyclic(4), phi: (x) => x % 4},
  {label: 'Z₁₂ → Z₆', G: () => cyclic(12), H: () => cyclic(6), phi: (x) => x % 6},
  {label: 'D₄ → Z₂', G: () => dihedral(4), H: () => cyclic(2), phi: (x) => (x < 4 ? 0 : 1)},
  {label: 'D₄ → Z₂ × Z₂', G: () => dihedral(4), H: () => product(2, 2), phi: (x) => 2 * (x % 2) + (x < 4 ? 0 : 1)},
  {label: 'D₆ → D₃', G: () => dihedral(6), H: () => dihedral(3), phi: (x) => (x % 3) + (x < 6 ? 0 : 3)},
];

const LATTICES = [...SMALL, ['Z₁₂', () => cyclic(12)], ['A₄', () => alternating(4)]];

export const G3 = {
  figureInside: {
    title: 'A figure inside a figure',
    subtitle: 'Which symmetries of the polygon keep the marked points in their set?',
    fig: '3.1, 3.2 and 3.4',
    formula: '$U=\\{g\\in D_n: g(M)=M\\}$',
    params: [
      {key: 'k', label: 'marked set M', default: 0, options: FIGS.map((x, value) => ({value, label: x.label}))},
      S('i', 'movement number', 0, 15, 1, 2, 'runs through all symmetries of the polygon'),
      S('t', 't', 0, 1, 0.01, 1, 'how much of the movement is done'),
    ],
    compute({k, i, t}) {
      const {n, on} = FIGS[k];
      const G = dihedral(n);
      const g = i % G.n;
      const keeps = (x) => {
        const p = cornerPerm(n, x);
        return on.every((j) => on.includes(p[j]));
      };
      const U = range(G.n).filter(keeps);
      const m = moveD(n, g, ease(t));
      const pts = gon(n);
      const marked = on.map((j) => pts[j]);
      return {
        panels: [
          PO('Polygon and marked points', 1.35, [
            L(pts, {closed: true, c: 'muted', w: 1, dash: 1}),
            F(pts.map(m.f), m.back ? 'b' : 'a', {fo: 0.12, w: 1.8}),
            on.length > 2 ? L(marked.map(m.f), {closed: true, c: 'd', w: 2.4}) : [],
            pts.map((z, j) => T(scale(z, 1.17), plain(j + 1), {c: 'muted', size: 13})),
            marked.map((z) => D(z, undefined, {c: 'd', r: 8, open: true})),
            marked.map((z) => D(m.f(z), undefined, {c: 'd', r: 5})),
          ], {axes: false}),
          PO('The subgroup U (purple)', 1.35, [
            pieces(n, (x) => (U.includes(x) ? ['d', 0.55] : ['muted', 0.06]), n < 8 ? (x) => G.names[x] : undefined),
            L(piece(n, g), {closed: true, w: 2.6}),
          ], {axes: false}),
        ],
        stats: [['movement', G.names[g]], ['keeps the marked set', yes(keeps(g))], ['order of Dₙ', String(G.n)], ['order of U', String(U.length)]],
        note: 'The movements that keep the marked set form a subgroup: do two of them in a row and the set is still kept. Such a subgroup is called the stabilizer of the set.',
      };
    },
  },
  subgroupLattice: {
    title: 'All subgroups at one glance',
    subtitle: 'Small groups below, large ones above. A line means "is contained in"',
    params: [pickGroup(LATTICES, 3), S('i', 'which one', 1, 20, 1, 4, 'choose a subgroup')],
    compute({grp, i}) {
      const G = LATTICES[grp][1]();
      const all = subgroups(G);
      const sizes = [...new Set(all.map((H) => H.length))];
      const pos = all.map((H) => {
        const row = all.filter((K) => K.length === H.length);
        return [(row.indexOf(H) - (row.length - 1) / 2) * Math.min(0.62, 3 / row.length), (2 * sizes.indexOf(H.length)) / Math.max(1, sizes.length - 1)];
      });
      const inside = (H, K) => H.length < K.length && H.every((x) => K.includes(x));
      const pick = (i - 1) % all.length;
      const H = all[pick];
      const edges = all.flatMap((X, a) => all.flatMap((Y, b) => (inside(X, Y) && !all.some((C) => inside(X, C) && inside(C, Y)) ? [[a, b]] : [])));
      const names = H.map((x) => G.names[x]);
      return {
        panels: [P('Each dot is a subgroup, the number is its order', [-1.9, 1.9], [-0.35, 2.35], [
          edges.map(([a, b]) => L([pos[a], pos[b]], a === pick || b === pick ? {c: 'd', w: 2.2} : {c: 'muted', w: 1.2})),
          all.map((K, k) => [
            D(pos[k], undefined, {r: k === pick ? 14 : 11, c: k === pick ? 'd' : isNormal(G, K) ? 'c' : 'b', open: true}),
            T(pos[k], String(K.length), {c: k === pick ? 'd' : 'ink', size: k === pick ? 16 : 13}),
          ]),
        ], {axes: false})],
        stats: [['number of subgroups', String(all.length)], ['chosen subgroup', names.length > 6 ? `${names.slice(0, 5).join(', ')} …` : names.join(', ')], ['its order', `${H.length}, a divisor of ${G.n}`], ['cyclic', yes(H.some((x) => orderOf(G, x) === H.length))], ['normal', yes(isNormal(G, H))]],
        note: 'Green rings are normal subgroups, orange rings are not (see section 3.4). Every order that occurs divides the order of the whole group. A₄ shows that the opposite fails: it has order 12, but no subgroup of order 6.',
      };
    },
  },
  cyclicSubgroups: {
    title: 'Subgroups of a clock are smaller clocks',
    subtitle: 'Two elements a and b can always be replaced by a single one',
    formula: '$\\langle a,b\\rangle=\\langle\\gcd(a,b,n)\\rangle$',
    params: [S('n', 'n', 2, 24, 1, 12, 'hours on the clock'), S('a', 'a', 0, 24, 1, 8, 'first element'), S('b', 'b', 0, 24, 1, 6, 'second element')],
    compute({n, a, b}) {
      const g = gcd(gcd(a % n, b % n), n);
      const H = range(n / g).map((k) => k * g);
      const at = (i, r = 1) => pol(r, PI / 2 - (TAU * i) / n);
      const mark = (x, name, c) => [L([at(x, 0.86), at(x, 0.94)], {c, w: 5}), T(at(x, 0.74), name, {c})];
      return {
        panels: [PO('The subgroup generated by a and b', 1.32, [
          CIR(O, 1, {w: 1}),
          H.length > 2 ? F(H.map((h) => at(h)), 'd', {fo: 0.12, w: 2}) : H.length === 2 ? L(H.map((h) => at(h)), {c: 'd', w: 2}) : [],
          range(n).map((i) => [D(at(i), undefined, {c: H.includes(i) ? 'd' : 'muted', r: H.includes(i) ? 6 : 4}), T(at(i, 1.15), String(i), {size: n > 16 ? 11 : 13, c: H.includes(i) ? 'ink' : 'muted'})]),
          mark(a % n, a % n === b % n ? 'a, b' : 'a', 'aa'), a % n === b % n ? [] : mark(b % n, 'b', 'bb'),
        ], {axes: false})],
        stats: [['gcd(a, b, n)', String(g)], ['one generator is enough', String(g % n)], ['order', String(n / g)], ['subgroups of Zₙ', `${divisors(n).length}, one for each divisor`]],
        note: 'With a and b we also reach their greatest common divisor, by steps forwards and backwards. So every subgroup of a cyclic group is cyclic.',
      };
    },
  },
  cosetPieces: {
    title: 'A subgroup cuts the group into equal parts',
    subtitle: 'Each colour is one left coset gH',
    formula: '$|G|=[G:H]\\cdot|H|$',
    params: [pickPair(2), S('g', 'g', 0, 11, 1, 1, 'an element')],
    compute({pr, g}) {
      const G = PAIRS[pr].G();
      const {H} = PAIRS[pr];
      const n = G.n / 2;
      const C = cosets(G, H);
      const of = (x) => C.findIndex((c) => c.includes(x));
      const me = of(g % G.n);
      const w = H.length;
      const high = C.length;
      return {
        panels: [
          PO('The pieces of the polygon', 1.25, [pieces(n, (x) => [tone(of(x)), of(x) === me ? 0.75 : 0.25], (x) => G.names[x])], {axes: false}),
          P('The same elements, stacked', [-1.2, w + 0.2], [-0.2, high + 0.2], C.map((c, i) => [
            T([-0.6, high - i - 0.5], i ? `${G.names[c[0]]}H` : 'H', {c: tone(i)}),
            H.map((h, j) => [cell(j, high - 1 - i, 1, 1, tone(i), i === me ? 0.7 : 0.25), T([j + 0.5, high - i - 0.5], plain(G.names[G.table[c[0]][h]]), {size: 13})]),
          ]), {axes: false, ratio: 1}),
        ],
        stats: [['|G|', String(G.n)], ['|H|', String(w)], ['number of cosets [G : H]', String(high)], ['coset of g', `${G.names[g % G.n]}H = {${C[me].map((x) => G.names[x]).join(', ')}}`]],
        note: 'All rows have the same length, because multiplying by g never sends two elements of H to the same place. No element lies in two rows. So |H| divides |G|.',
      };
    },
  },
  latticeCosets: {
    title: 'Cosets of an infinite subgroup',
    subtitle: 'The whole numbers, sorted by their remainder',
    formula: '$\\mathbb{Z}=n\\mathbb{Z}\\,\\cup\\,(1+n\\mathbb{Z})\\,\\cup\\dots$',
    params: [S('n', 'n', 2, 8, 1, 3, 'the subgroup nℤ consists of the multiples of n'), S('g', 'g', 0, 12, 1, 4, 'an element of ℤ')],
    compute({n, g}) {
      const r = mod(g, n);
      const on = range(19).map((i) => i - 9).filter((x) => mod(x, n) === r);
      return {
        panels: [P('The number line', [-9.6, 9.6], [-1.5, 1.7], [
          L([[-10, 0], [10, 0]], {c: 'muted', w: 1}),
          range(19).map((i) => {
            const x = i - 9;
            const hit = mod(x, n) === r;
            return [D([x, 0], undefined, {c: tone(mod(x, n)), r: hit ? 10 : 6}), T([x, -0.95], f(x), {size: 13, c: hit ? 'ink' : 'muted'})];
          }),
          on.slice(0, -1).map((x) => L(range(13).map((s) => [x + (n * s) / 12, 0.5 + 0.8 * Math.sin((PI * s) / 12)]), {c: tone(r), w: 1.8, head: true})),
        ], {axes: false})],
        stats: [['index [ℤ : nℤ]', String(n)], ['coset of g', `${r} + ${n}ℤ`], ['g lies in the subgroup', yes(r === 0)]],
        note: 'Two numbers lie in the same coset exactly when their difference is a multiple of n. The subgroup is infinite, and yet there are only n cosets.',
      };
    },
  },
  wrapLine: {
    title: 'Winding a line around a clock',
    subtitle: 'The map φ: ℤ → Zₙ rolls the number line up',
    formula: '$\\varphi(a+b)=\\varphi(a)+\\varphi(b)$',
    params: [
      S('n', 'n', 3, 10, 1, 5, 'hours on the clock'),
      S('x', 'x', -8, 20, 1, 12, 'a whole number'),
      S('t', 't', 0, 1, 0.01, 1, '0: straight line, 1: rolled up'),
    ],
    compute({n, x, t}) {
      const s = ease(t);
      // The line bends into arcs of radius 1/s. Each lap is lifted a little, so that laps stay apart.
      const raw = (u) => {
        const along = ((u - 6 * (1 - s)) * TAU) / n;
        if (s < 0.005) return [along, 0];
        const z = pol(1 / s + s * 0.06 * ((u + 8) / n), PI / 2 - along * s);
        return [z[0], z[1] - (1 - s) / s];
      };
      const line = range(28 * 8 + 1).map((i) => raw(-8 + i / 8));
      const [xs, ys] = [0, 1].map((k) => line.map((z) => z[k]));
      const mid = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
      const zoom = Math.min(1, 3 / (Math.max(...xs) - Math.min(...xs)), 3 / (Math.max(...ys) - Math.min(...ys)));
      const at = (u) => scale(sub(raw(u), mid), zoom);
      const centre = scale(mid, -zoom);
      return {
        panels: [PO('The line of whole numbers', 1.75, [
          L(line.map((z) => scale(sub(z, mid), zoom)), {c: 'muted', w: 1.2}),
          range(29).map((i) => {
            const u = i - 8;
            const ker = mod(u, n) === 0;
            const same = mod(u - x, n) === 0;
            return D(at(u), undefined, {c: ker ? 'd' : same ? 'b' : 'a', r: u === x ? 8 : ker || same ? 4.5 : 2.6});
          }),
          s > 0.97 ? range(n).map((k) => T(add(centre, pol(0.72, PI / 2 - (TAU * k) / n)), String(k), {size: 16, c: k === mod(x, n) ? 'b' : 'muted'})) : [],
          T(add(at(x), s > 0.6 ? pol(0.22, PI / 2 - (TAU * x) / n) : [0, 0.2]), f(x), {c: 'b'}),
        ], {axes: false})],
        stats: [['φ(x)', String(mod(x, n))], ['x in the kernel', yes(mod(x, n) === 0)], ['kernel of φ', `${n}ℤ`], ['image of φ', `all of Z${low(n)}`]],
        note: 'Purple dots are the kernel: all numbers that land on 0. Orange dots land on the same hour as x. They form a coset of the kernel, and all these cosets look alike.',
      };
    },
  },
  homTables: {
    title: 'A homomorphism blurs the table',
    subtitle: 'Give each element the colour of its image. The small table appears inside the big one',
    formula: '$\\varphi(u\\cdot v)=\\varphi(u)\\cdot\\varphi(v)$',
    params: [
      {key: 'h', label: 'map', default: 3, options: HOMS.map((x, value) => ({value, label: x.label}))},
      S('u', 'u', 0, 11, 1, 1, 'row'), S('v', 'v', 0, 11, 1, 4, 'column'),
    ],
    compute({h, u, v}) {
      const G = HOMS[h].G();
      const H = HOMS[h].H();
      const {phi} = HOMS[h];
      const [a, b] = [u % G.n, v % G.n];
      const ker = range(G.n).filter((x) => phi(x) === 0);
      const order = range(H.n).flatMap((y) => range(G.n).filter((x) => phi(x) === y));
      return {
        panels: [
          tablePanel(`The big group ${G.name}`, G, {order, row: order.indexOf(a), col: order.indexOf(b), paint: (_, __, x) => [tone(phi(x)), 0.42]}),
          tablePanel(`The small group ${H.name}`, H, {row: phi(a), col: phi(b), paint: (_, __, x) => [tone(x), 0.42]}),
        ],
        stats: [['φ(u)·φ(v)', H.names[H.table[phi(a)][phi(b)]]], ['φ(u·v)', H.names[phi(G.table[a][b])]], ['kernel', ker.map((x) => G.names[x]).join(', ')], ['|G| = |ker φ| · |im φ|', `${G.n} = ${ker.length} · ${H.n}`]],
        note: 'In the big table the rows are sorted by their image. Whole blocks have one colour, and the blocks multiply exactly like the small group. This is the isomorphism theorem in colour.',
      };
    },
  },
  leftRight: {
    title: 'Left cosets and right cosets',
    subtitle: 'For a normal subgroup both pictures have the same parts',
    fig: '3.4',
    formula: '$gN=Ng$ for all $g$',
    params: [pickPair(0), S('g', 'g', 0, 11, 1, 1, 'an element')],
    compute({pr, g}) {
      const G = PAIRS[pr].G();
      const {H} = PAIRS[pr];
      const n = G.n / 2;
      const x = g % G.n;
      const [C, R] = [cosets(G, H), cosets(G, H, false)];
      const [lx, rx] = [C, R].map((B) => B.find((c) => c.includes(x)));
      const ok = isNormal(G, H);
      const draw = (B, title) => PO(title, 1.25, [pieces(n, (y) => {
        const k = B.findIndex((c) => c.includes(y));
        return [tone(k), B[k].includes(x) ? 0.75 : 0.22];
      }, (y) => G.names[y])], {axes: false});
      return {
        panels: [draw(C, 'Left cosets gH'), draw(R, 'Right cosets Hg')],
        stats: [['gH', lx.map((y) => G.names[y]).join(', ')], ['Hg', rx.map((y) => G.names[y]).join(', ')], ['equal for this g', yes(String(lx) === String(rx))], ['H is normal', yes(ok)]],
        note: ok ? 'The same parts on both sides, for each g. So this subgroup is normal, and its cosets can be multiplied.' : 'The parts differ. One g with gH ≠ Hg is enough: this subgroup is not normal.',
      };
    },
  },
  quotientTable: {
    title: 'Dividing a group by a subgroup',
    subtitle: 'Sort the table by cosets and step back until you see only colours',
    formula: '$g_iN\\cdot g_kN=(g_ig_k)N$',
    params: [
      {key: 'pr', label: 'G and N', default: 3, options: [...PAIRS.map((p, value) => ({value, label: p.label})), {value: 6, label: 'Z₁₂ ⊃ {0, 4, 8}'}, {value: 7, label: 'A₄ ⊃ Klein group'}]},
      {key: 'show', label: 'look', default: 0, options: [{value: 0, label: 'from near'}, {value: 1, label: 'from far'}]},
    ],
    compute({pr, show}) {
      const G = pr < 6 ? PAIRS[pr].G() : pr === 6 ? cyclic(12) : alternating(4);
      const H = pr < 6 ? PAIRS[pr].H : pr === 6 ? [0, 4, 8] : range(12).filter((x) => orderOf(G, x) < 3);
      const C = cosets(G, H);
      const of = (x) => C.findIndex((c) => c.includes(x));
      const w = H.length;
      const pan = tablePanel(show ? 'One cell per coset' : `${G.name}, sorted by cosets`, G, {order: C.flat(), show: !show, paint: (_, __, x) => [tone(of(x)), 0.5]});
      pan.items.push({t: 'segs', segs: range(C.length + 1).flatMap((i) => [[[i * w, 0], [i * w, G.n]], [[0, i * w], [G.n, i * w]]]), c: 'ink', w: show ? 3 : 2});
      if (show) {
        const name = (k) => (k ? `${G.names[C[k][0]]}N` : 'N');
        const fs = C.length > 4 ? 11 : 15;
        C.forEach((c, i) => {
          const at = (i + 0.5) * w;
          pan.items.push(T([-0.5, G.n - at], name(i), {size: 11}), T([at, G.n + 0.5], name(i), {size: 11}));
          C.forEach((b, j) => {
            const k = [...new Set(c.flatMap((x) => b.map((y) => of(G.table[x][y]))))];
            pan.items.push(T([(j + 0.5) * w, G.n - at], k.length === 1 ? name(k[0]) : '?', {size: k.length === 1 ? fs : 20}));
          });
        });
      }
      const ok = isNormal(G, H);
      return {
        panels: [pan],
        stats: [['N is normal', yes(ok)], ['each block has one colour', yes(ok)], ['order of G/N', ok ? `${G.n} / ${w} = ${C.length}` : 'no factor group']],
        note: ok ? 'Each block has a single colour. So "coset times coset" has a clear answer, and the colours form a group of their own: the factor group G/N.' : 'Some blocks mix colours. The product of two cosets depends on which elements you take, so the cosets do not form a group.',
      };
    },
  },
  splitMove: {
    title: 'Every isometry is a turn and a shift',
    subtitle: 'First move about the origin, then push the origin to its place',
    fig: '3.6',
    formula: '$g=\\tau\\circ h,\\quad h\\in O_2$',
    params: [
      S('x', 'x', -2.5, 2.5, 0.1, 1.8, 'where g sends the origin'),
      S('y', 'y', -2.5, 2.5, 0.1, 1, 'where g sends the origin'),
      S('w', 'turn', 0, 360, 5, 70, '', DEG),
      {key: 'fl', label: 'type', default: 0, options: [{value: 0, label: 'orientation kept'}, {value: 1, label: 'reversed'}]},
      S('t', 't', 0, 2, 0.01, 2, 'first h, then τ', {color: 'ink'}),
    ],
    compute({x, y, w, fl, t}) {
      const [s1, s2] = [ease(clamp(t, 0, 1)), ease(clamp(t - 1, 0, 1))];
      const base = [[0.3, 0], [1.4, 0], [1.4, 0.35], [0.65, 0.35], [0.65, 1.5], [0.3, 1.5]];
      const ang = rad(w);
      const al = ang / 2;
      const h = (k) => (z) => (fl ? flip(z, al, k) : turn(z, ang * k));
      const to = [x, y];
      // Fixed point of z ↦ e^{i·ang} z + to, when there is one.
      const c = sub([1, 0], pol(1, ang));
      const fix = abs(c) > 1e-3 ? scale(mul(to, bar(c)), 1 / abs(c) ** 2) : null;
      const along = x * Math.cos(al) + y * Math.sin(al);
      return {
        panels: [PO('The plane', 3.6, [
          L([[-4, 0], [4, 0]], {c: 'muted', w: 0.8}), L([[0, -4], [0, 4]], {c: 'muted', w: 0.8}),
          fl ? axis(al, 3.4, '', {c: 'h'}) : ANG(O, 0, ang * s1, 0.55, 'h', {c: 'h'}),
          F(base, 'muted', {fo: 0.2}), t > 1 ? F(base.map(h(1)), 'a', {fo: 0.08, w: 1}) : [],
          F(base.map((z) => add(h(s1)(z), scale(to, s2))), fl && s1 > 0.5 ? 'b' : 'c', {fo: 0.3, w: 2}),
          A(O, to, {c: 't', label: 'τ'}), D(O, 'O', {at: [-1, -1]}), D(to, 'P', {c: 'P'}),
          !fl && fix && Math.max(...fix.map(Math.abs)) < 3.4 ? D(fix, 'fixed', {c: 'd', r: 5, open: true}) : [],
        ], {axes: false})],
        stats: [['h', fl ? `mirror at ${f(w / 2, 1)}°` : `turn by ${w}°`], ['τ', `shift by (${f(x)}, ${f(y)})`], ['g as one movement', fl ? (Math.abs(along) < 0.02 ? 'a reflection' : 'a glide reflection') : fix ? 'a rotation' : 'a translation']],
        note: 'The split is unique: τ must send O to g(O), and then h = τ⁻¹∘g keeps O fixed. The hollow point shows where a rotation g really has its centre.',
      };
    },
  },
  movedTranslation: {
    title: 'A translation stays a translation',
    subtitle: 'Mirror, shift, mirror again. The result is a shift along the mirrored arrow',
    fig: '3.5',
    formula: '$s_a\\circ t_v\\circ s_a=t_w,\\quad w=s_a(v)$',
    params: [
      S('al', 'mirror angle', 0, 180, 1, 70, 'direction of a', {unit: '°', color: 'aa'}),
      S('w', 'arrow angle', 0, 360, 5, 200, 'direction of v', {...DEG, color: 'v'}),
      S('t', 't', 0, 3, 0.01, 3, 'three movements in a row'),
    ],
    compute({al, w, t}) {
      const a = rad(al);
      const v = pol(1.5, rad(w));
      const vm = flip(v, a);
      const base = [[0, 0], [0.8, 0], [0, 0.4]].map((z) => add(z, add(pol(1.6, a - PI / 2), pol(-0.3, a))));
      const [s1, s2, s3] = [0, 1, 2].map((k) => ease(clamp(t - k, 0, 1)));
      const mv = (z) => flip(add(flip(z, a, s1), scale(v, s2)), a, s3);
      const one = (z) => flip(z, a);
      const p = base[0];
      return {
        panels: [PO('The plane', 3.8, [
          axis(a, 3.3, 'a', {c: 'aa', w: 1.8}),
          F(base, 'a', {fo: 0.35}), t > 1 ? F(base.map(one), 'muted', {fo: 0.15, w: 1}) : [], t > 2 ? F(base.map((z) => add(one(z), v)), 'muted', {fo: 0.15, w: 1}) : [],
          A(one(p), add(one(p), v), {c: 'v', label: 'v'}), A(p, add(p, vm), {c: 'w', label: 'w', dash: 1}),
          F(base.map(mv), t === 3 ? 'c' : 'b', {fo: 0.4, w: 2}),
        ], {axes: false})],
        stats: [['length of v', f(abs(v))], ['length of w', f(abs(vm))], ['result', 'a translation again']],
        note: 'Conjugating a translation by a reflection gives the translation along the mirrored arrow. So the translations form a normal subgroup of the group of all isometries.',
      };
    },
  },
};
