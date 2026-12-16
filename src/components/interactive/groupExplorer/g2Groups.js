/** Chapter 2: groups, order, cyclic groups, rules of calculation. */
import {add, sub, scale, pol, rad, range, f, TAU, O} from '../complexExplorer/cx';
import {L, A, D, T, F, P, PO, S, DEG, ANG, CIR, arc, camera} from '../complexExplorer/draw';
import {v3, clamp} from '../complexExplorer/geom';
import {dihedral, cyclic, quaternions, product, cycleText, permOrder, parity, power, mod, gcd, spanned, low} from './groups';
import {axis, flip, turn, gon, moveD, tile, places, ease, tone, solid, spindle, solidOf, symmetriesOf, tablePanel, link, tiling, tilingItems, mirrorLine, MIRROR, yes} from './shapes';

const PI = Math.PI;
const LAWS = [
  {label: 'a + b', fn: (a, b) => a + b, e: 0, inv: (a) => -a},
  {label: 'a + 2b', fn: (a, b) => a + 2 * b},
  {label: 'a − b', fn: (a, b) => a - b},
  {label: 'a + b + 1', fn: (a, b) => a + b + 1, e: -1, inv: (a) => -a - 2},
  {label: 'a · b', fn: (a, b) => a * b, e: 1},
];
/** Groups offered by several figures. */
export const SMALL = [
  ['Z₆', () => cyclic(6)], ['D₃', () => dihedral(3)], ['Z₈', () => cyclic(8)], ['D₄', () => dihedral(4)], ['Q', quaternions], ['Z₄ × Z₂', () => product(4, 2)],
];
export const pickGroup = (list = SMALL, def = 1) => ({key: 'grp', label: 'group', default: def, options: list.map(([label], value) => ({value, label}))});

export const G2 = {
  groupLaws: {
    title: 'Is this a group?',
    subtitle: 'Five ways to combine two whole numbers. Only some of them obey the rules',
    formula: '$(u\\cdot v)\\cdot w=u\\cdot(v\\cdot w)$',
    params: [
      {key: 'law', label: 'operation', default: 1, options: LAWS.map((l, value) => ({value, label: l.label}))},
      S('u', 'u', -4, 4, 1, 1), S('v', 'v', -4, 4, 1, 2), S('w', 'w', -4, 4, 1, 3),
    ],
    compute({law, u, v, w}) {
      const {fn, e, inv} = LAWS[law];
      const [l, r] = [fn(fn(u, v), w), fn(u, fn(v, w))];
      const [uv, vw] = [fn(u, v), fn(v, w)];
      const tree = (x0, left) => {
        const leaf = [[x0 - 1, 0], [x0, 0], [x0 + 1, 0]];
        const m = left ? [x0 - 0.5, 1] : [x0 + 0.5, 1];
        const top = [x0, 2];
        return [
          L([leaf[left ? 0 : 1], m, leaf[left ? 1 : 2]], {c: 'muted', w: 2}), L([m, top, leaf[left ? 2 : 0]], {c: 'muted', w: 2}),
          [u, v, w].map((n, i) => [D(leaf[i], undefined, {r: 15, open: true, c: 'uvw'[i]}), T(leaf[i], f(n), {c: 'uvw'[i]})]),
          D(m, undefined, {r: 16, open: true, c: 'd'}), T(m, f(left ? uv : vw), {c: 'd'}),
          D(top, undefined, {r: 18, open: true, c: l === r ? 'c' : 'b'}), T(top, f(left ? l : r), {c: l === r ? 'c' : 'b', size: 16}),
        ];
      };
      const all = range(9).every((a) => range(9).every((b) => range(9).every((c) => fn(fn(a - 4, b), c) === fn(a - 4, fn(b, c)))));
      return {
        panels: [P('Brackets on the left, and brackets on the right', [-2, 5], [-0.8, 2.7], [tree(0, true), tree(3, false), T([1.5, 2], l === r ? '=' : '≠', {size: 24, c: l === r ? 'c' : 'b'})], {axes: false})],
        stats: [['(u·v)·w', f(l)], ['u·(v·w)', f(r)], ['always equal?', yes(all)], ['identity e', e === undefined ? 'none' : f(e)], ['inverse of u', inv ? f(inv(u)) : law === 4 && Math.abs(u) === 1 ? f(u) : 'none in ℤ']],
        note: [
          'Addition passes every test: ℤ with + is a group.',
          'The brackets matter here, so this operation fails at the first rule. There is no point in asking for inverses.',
          'Subtraction is not associative: (1 − 2) − 3 is not 1 − (2 − 3).',
          'A surprise: this is a group too. Its identity is −1, and the inverse of u is −u − 2. It is ordinary addition in disguise, shifted by one.',
          'Multiplication is associative and 1 is an identity. But 2 has no inverse among the whole numbers, because ½ is missing.',
        ][law],
      };
    },
  },
  generateGroup: {
    title: 'Two movements build a whole group',
    subtitle: 'Begin with the identity and keep multiplying by the generators',
    fig: '2.1',
    formula: '$G=\\langle g_1,\\dots,g_n\\rangle$',
    params: [
      S('n', 'n', 3, 8, 1, 5, 'sides of the polygon'),
      {key: 'gen', label: 'generators', default: 0, options: [{value: 0, label: 'turn d and flip s'}, {value: 1, label: 'two neighbouring flips'}, {value: 2, label: 'only d²'}, {value: 3, label: 'only s'}]},
      S('k', 'steps', 0, 8, 1, 2, 'how many generators we may multiply'),
    ],
    compute({n, gen, k}) {
      const G = dihedral(n);
      const gs = [[1, n], [n, n + 1], [2 % n], [n]][gen];
      const dist = range(G.n).map(() => Infinity);
      dist[0] = 0;
      const todo = [0];
      for (let i = 0; i < todo.length; i++) for (const g of gs.flatMap((x) => [x, G.inv[x]])) {
        const y = G.table[todo[i]][g];
        if (dist[y] === Infinity) { dist[y] = dist[todo[i]] + 1; todo.push(y); }
      }
      const m = Math.PI / n;
      const reached = range(G.n).filter((x) => dist[x] <= k);
      const tri = (x) => {
        const mv = moveD(n, x).f;
        return [O, pol(1, PI / 2), scale(add(pol(1, PI / 2), pol(1, PI / 2 + 2 * m)), 0.5)].map(mv);
      };
      const full = spanned(G, gs).length;
      return {
        panels: [PO('Each piece stands for one element', 1.3, [
          L(gon(n, 1), {closed: true, c: 'muted', w: 1.2}),
          range(G.n).map((x) => F(tri(x), dist[x] <= k ? (x < n ? 'a' : 'b') : 'muted', {fo: dist[x] <= k ? 0.5 - 0.35 * (dist[x] / 8) : 0.05, w: 0.8})),
          range(n).map((j) => L([pol(-1.2, PI / 2 + j * m), pol(1.2, PI / 2 + j * m)], {c: 'muted', w: 0.8, dash: 1})),
          reached.map((x) => { const t = tri(x); return T(scale(add(...t), 0.4), dist[x] === 0 ? 'id' : String(dist[x]), {size: n > 6 ? 11 : 13}); }),
        ], {axes: false})],
        stats: [['elements found', `${reached.length} of ${2 * n}`], ['this set generates', full === 2 * n ? `all of D${low(n)}` : `only ${full} elements`], ['steps for everything', full === 2 * n ? String(Math.max(...dist)) : 'never']],
        note: 'The number in a piece tells how many generators it takes to bring the first piece (id) there. Blue pieces are reached by turning, orange ones by turning over.',
      };
    },
  },
  mirrorRoom: {
    title: 'Three mirrors make the whole grid',
    subtitle: 'Every triangle is a picture of the first one in the mirrors a, b and c',
    fig: '2.1',
    formula: '$G_{(4,4)}=\\langle s_a,s_b,s_c\\rangle$',
    params: [
      S('k', 'reflections', 0, 14, 1, 4, 'how many mirrors the light may meet'),
      {key: 'm', label: 'mirrors in use', default: 0, options: [{value: 0, label: 'a, b and c'}, {value: 1, label: 'only a and b'}, {value: 2, label: 'only a and c'}]},
    ],
    compute({k, m}) {
      const X = tiling(4, 4, 420, 5.6);
      const use = ['abc', 'ab', 'ac'][m];
      const dist = new Map([[0, 0]]);
      const todo = [0];
      for (let i = 0; i < todo.length; i++) for (const s of use) {
        const y = X.tiles[todo[i]].next?.[s];
        if (y !== undefined && !dist.has(y)) { dist.set(y, dist.get(todo[i]) + 1); todo.push(y); }
      }
      const seen = [...dist.values()].filter((d) => d <= k).length;
      return {
        panels: [PO('The floor between the mirrors', 3.6, [
          tilingItems(X, {edges: false, thin: 0.5, paint: (t, i) => (i === 0 ? ['d', 0.85] : dist.has(i) && dist.get(i) <= k ? [t.f ? 'b' : 'a', 0.42 - 0.02 * dist.get(i)] : null)}),
          {t: 'segs', segs: range(8).flatMap((i) => [[[2 * i - 7, -5], [2 * i - 7, 5]], [[-5, 2 * i - 7], [5, 2 * i - 7]]]), c: 'ink', w: 1.4},
          [...use].map((s) => L(mirrorLine(X, s), {c: MIRROR[s], w: 2.4})),
          use.includes('a') ? T([3.35, 0.22], 'a', {c: 'aa', size: 16}) : [], use.includes('b') ? T([3.1, 3.4], 'b', {c: 'bb', size: 16}) : [], use.includes('c') ? T([1.22, 3.3], 'c', {c: 'cee', size: 16}) : [],
        ], {axes: false})],
        stats: [['triangles seen', k >= 14 && m === 0 ? 'more and more' : String(seen)], ['this group is', m === 0 ? 'infinite' : m === 1 ? 'D₄, 8 elements' : 'D₂, 4 elements']],
        note: ['The purple triangle is the space between the three mirrors. Its images fill the whole plane, so the three reflections generate every symmetry of the square grid.', 'Two mirrors that meet at 45° give only eight pictures around the crossing point: the group of one square.', 'Mirrors a and c meet at a right angle. They give just four pictures.'][m],
      };
    },
  },
  orderTwoWays: {
    title: 'The order of two flips matters',
    subtitle: 'Let P make both journeys: first a then b, and first b then a',
    fig: '2.2',
    formula: '$s_b\\circ s_a=s_a\\circ s_b$ only at a right angle',
    params: [S('al', 'α', 10, 90, 1, 36, 'angle from a to b', {unit: '°'}), S('t', 't', 0, 2, 0.01, 2, 'first flip, then second flip')],
    compute({al, t}) {
      const [a, b] = [PI / 2 - 0.3, PI / 2 - 0.3 + rad(al)];
      const z0 = pol(2, a - 0.45);
      const go2 = (p, q) => { const z1 = flip(z0, p, 1); return t <= 1 ? flip(z0, p, ease(t)) : flip(z1, q, ease(t - 1)); };
      const [u, v] = [go2(a, b), go2(b, a)];
      const E = [flip(flip(z0, a), b), flip(flip(z0, b), a)];
      const part = (p, q, c) => [L([z0, flip(z0, p)], {c, w: 1, dash: 1}), t > 1 ? L([flip(z0, p), flip(flip(z0, p), q)], {c, w: 1, dash: 1}) : []];
      return {
        panels: [PO('One point, two journeys', 3, [
          axis(a, 2.6, 'a', {c: 'aa', w: 1.8}), axis(b, 2.6, 'b', {c: 'bb', w: 1.8}), CIR(O, 2, {w: 0.8}), ANG(O, a, b, 0.7, 'α'),
          part(a, b, 'a'), part(b, a, 'c'), D(z0, 'P', {c: 'ink', r: 5}), D(u, undefined, {c: 'a', r: 6}), D(v, undefined, {c: 'c', r: 6}),
          t === 2 ? [T(scale(E[0], 1.32), 'a, then b', {c: 'a'}), al === 90 ? [] : T(scale(E[1], 1.32), 'b, then a', {c: 'c'})] : [],
        ], {axes: false})],
        stats: [['a, then b', `turn by ${2 * al}°`], ['b, then a', `turn by −${2 * al}°`], ['same movement?', yes(al === 90)]],
        note: al === 90 ? 'At a right angle both journeys end at the same point, because a turn by 180° and by −180° agree. Here the two flips commute.' : 'Both journeys are turns by twice the angle, but in opposite directions. So the two flips do not commute.',
      };
    },
  },
  symmetricTable: {
    title: 'Reading "abelian" off the table',
    subtitle: 'Fold the table along its diagonal: do the entries match?',
    formula: '$g\\cdot h=h\\cdot g$ for all $g,h$',
    params: [pickGroup(SMALL, 3), {key: 'show', label: 'mark', default: 1, options: [{value: 0, label: 'all entries'}, {value: 1, label: 'pairs that do not commute'}]}],
    compute({grp, show}) {
      const G = SMALL[grp][1]();
      const bad = range(G.n).flatMap((g) => range(G.n).map((h) => G.table[g][h] !== G.table[h][g])).filter(Boolean).length;
      const pan = tablePanel(SMALL[grp][0], G, {paint: (g, h, x) => (show ? (G.table[g][h] === G.table[h][g] ? ['c', 0.12] : ['b', 0.5]) : [tone(x), 0.4])});
      pan.items.push(L([[0, G.n], [G.n, 0]], {w: 1.6, dash: 1}));
      return {
        panels: [pan],
        stats: [['order |G|', String(G.n)], ['pairs that commute', `${G.n * G.n - bad} of ${G.n * G.n}`], ['abelian', yes(bad === 0)]],
        note: bad ? 'Orange cells differ from their mirror image across the diagonal. A single one is enough: this group is not abelian.' : 'The table is its own mirror image, so the order never matters. The group is abelian.',
      };
    },
  },
  clockSteps: {
    title: 'Walking around a clock',
    subtitle: 'In Zₙ, take steps of size k and see which hours you meet',
    formula: '$\\langle k\\rangle=\\mathbb{Z}_n$ exactly when $\\gcd(k,n)=1$',
    params: [S('n', 'n', 3, 16, 1, 12, 'hours on the clock'), S('k', 'k', 1, 15, 1, 5, 'step size'), S('m', 'steps', 0, 16, 1, 16, 'steps walked so far')],
    compute({n, k, m}) {
      const s = k % n;
      const at = range(n).map((i) => pol(1, PI / 2 - (TAU * i) / n));
      const ord = n / gcd(s, n);
      const path = range(Math.min(m, ord) + 1).map((i) => mod(i * s, n));
      return {
        panels: [PO(`Z${low(n)}: the hours 0 to ${n - 1}`, 1.32, [
          CIR(O, 1, {w: 1}),
          path.slice(1).map((x, i) => (s === 0 ? [] : link(at[path[i]], at[x], {c: 'd', w: 2, at: 0.55}))),
          at.map((z, i) => [D(z, undefined, {c: path.includes(i) ? 'd' : 'muted', r: 5}), T(scale(z, 1.16), String(i), {c: path.includes(i) ? 'ink' : 'muted'})]),
        ], {axes: false})],
        stats: [['gcd(k, n)', String(gcd(s, n))], ['order of k', String(ord)], ['hours reached', String(new Set(path).size)], ['k generates Zₙ', yes(ord === n)]],
        note: ord === n ? 'The walk visits every hour before it returns to 0. So k generates the whole group.' : `The walk closes after ${ord} steps and misses the other hours, because k and n share the factor ${gcd(s, n)}.`,
      };
    },
  },
  friezeZ: {
    title: 'One pattern, the integers in disguise',
    subtitle: 'Two friezes with the same group, made of different movements',
    fig: '1.3 and 2.3',
    formula: '$t_v^i\\circ t_v^j=t_v^{\\,i+j}$',
    params: [{key: 'kind', label: 'frieze', default: 0, options: [{value: 0, label: 'shifts only'}, {value: 1, label: 'glides'}]}, S('i', 'i', -3, 3, 1, 2, 'first power'), S('j', 'j', -3, 3, 1, 1, 'second power')],
    compute({kind, i, j}) {
      const mark = (n, o) => {
        const up = kind && mod(n, 2) ? -1 : 1;
        return L([[n, 0], [n, 0.6 * up], [n + 0.45, 0.6 * up]], {w: 2.4, ...o});
      };
      const row = (y, hi, name) => [
        L([[-5, 0], [5, 0]].map((z) => add(z, [0, y])), {c: 'muted', w: 1}),
        range(13).map((n) => { const it = mark(n - 6, {c: hi.includes(n - 6) ? hi.c : 'muted'}); return {...it, pts: it.pts.map((z) => add(z, [0, y]))}; }),
      ];
      const hop = (p, q, y, c, label) => (p === q ? [] : [L(arc([(p + q) / 2, y - 0.1], Math.abs(q - p) / 2, q > p ? 0 : PI, q > p ? -PI : -PI, 24).map(([x, yy]) => [x, y - 0.1 + (yy - y + 0.1) * 0.45]), {c: 'ink', w: 0}), L(range(21).map((s) => [p + ((q - p) * s) / 20, y - 0.25 - 0.55 * Math.sin((PI * s) / 20)]), {c, w: 2, head: true}), T([(p + q) / 2, y - 1.1], label, {c, size: 22})]);
      const hi = [0, i, i + j];
      hi.c = 'd';
      return {
        panels: [P('The frieze goes on for ever in both directions', [-4.2, 4.2], [-1.6, 1.25], [row(0, hi), hop(0, i, kind ? -0.5 : 0, 'i', 'i'), hop(i, i + j, kind ? -0.5 : 0, 'j', 'j'), range(9).map((n) => T([n - 4, 0.95], String(n - 4).replace('-', '−'), {size: 20, c: 'muted'}))], {axes: false})],
        stats: [['first', `power ${f(i)}`], ['then', `power ${f(j)}`], ['together', `power ${f(i + j)}`], ['orientation', kind && mod(i + j, 2) ? 'reversed' : 'kept']],
        note: kind ? 'The generator here is a glide reflection: slide one place and flip. Its powers still add like whole numbers, so this group is isomorphic to ℤ as well.' : 'Each symmetry is a shift by a whole number of places. Doing two shifts adds the numbers. So the group is ℤ in a different dress.',
      };
    },
  },
  sudokuTable: {
    title: 'Every row and column is complete',
    subtitle: 'Solve g·x = h by looking along row g',
    formula: '$g\\cdot x=h\\iff x=g^{-1}h$',
    params: [pickGroup(), S('g', 'g', 0, 7, 1, 4, 'the row'), S('h', 'h', 0, 7, 1, 2, 'the entry we look for')],
    compute({grp, g, h}) {
      const G = SMALL[grp][1]();
      const [a, b] = [g % G.n, h % G.n];
      const x = G.table[G.inv[a]][b];
      const y = G.table[b][G.inv[a]];
      return {
        panels: [tablePanel(SMALL[grp][0], G, {row: a, col: x, paint: (p, q, v) => (v === b ? ['d', p === a ? 0.75 : 0.35] : p === a ? ['a', 0.28] : ['ink', 0.02])})],
        stats: [['g⁻¹', G.names[G.inv[a]]], ['x with g·x = h', G.names[x]], ['y with y·g = h', G.names[y]], ['same solution?', yes(x === y)]],
        note: 'The wanted entry h (purple) stands exactly once in each row and once in each column. If it stood twice in row g, then g·x = g·x′ would give x = x′ after multiplying by g⁻¹.',
      };
    },
  },
  socksShoes: {
    title: 'Undoing two movements',
    subtitle: 'Socks, then shoes. To undo: shoes first, then socks',
    formula: '$(g\\circ h)^{-1}=h^{-1}\\circ g^{-1}$',
    params: [
      S('n', 'n', 3, 6, 1, 5, 'sides of the polygon'), S('h', 'h', 0, 11, 1, 1, 'done first (socks)'), S('g', 'g', 0, 11, 1, 5, 'done second (shoes)'),
      {key: 'way', label: 'undo with', default: 0, options: [{value: 0, label: 'g⁻¹ first, then h⁻¹'}, {value: 1, label: 'h⁻¹ first, then g⁻¹'}]},
    ],
    compute({n, h, g, way}) {
      const G = dihedral(n);
      const [a, b] = [h % G.n, g % G.n];
      const seq = way ? [a, b, G.inv[a], G.inv[b]] : [a, b, G.inv[b], G.inv[a]];
      const st = seq.reduce((acc, x) => [...acc, G.table[x][acc[acc.length - 1]]], [0]);
      const names = ['start', 'h', 'g', ...(way ? ['h⁻¹', 'g⁻¹'] : ['g⁻¹', 'h⁻¹'])];
      const pts = gon(n, 0.8);
      const ok = st[4] === 0;
      return {
        panels: [P('Five snapshots', [-0.95, 8.95], [-1.55, 1.0], st.map((x, i) => {
          const m = moveD(n, x);
          const c = [i * 2, 0];
          return [
            tile(pts, m.f, m.back, {r: 3.5, size: 21}).flat(2).map((it) => ({...it, ...(it.pts ? {pts: it.pts.map((z) => add(z, c))} : {z: add(it.z, c)})})),
            i ? [A([c[0] - 1.3, -1.25], [c[0] - 0.65, -1.25], {c: 'ink', w: 2})] : [], T([c[0] + (i ? -0.05 : 0), -1.25], names[i], {size: 26, c: names[i][0] === 'h' ? 'h' : names[i][0] === 'g' ? 'g' : 'muted'}),
          ];
        }), {axes: false})],
        stats: [['h', G.names[a]], ['g', G.names[b]], ['after four moves', ok ? 'back at the start' : G.names[st[4]]], ['g∘h = h∘g?', yes(G.table[a][b] === G.table[b][a])]],
        note: way ? (ok ? 'Here the wrong order works by luck, because g and h commute.' : 'Wrong order: the polygon does not come home. Taking the socks off before the shoes does not work.') : 'Undo the last movement first. This always brings the polygon home.',
      };
    },
  },
  elementOrder: {
    title: 'How often until nothing has changed?',
    subtitle: 'Repeat a permutation and watch its cycles turn like gears',
    fig: '2.4',
    formula: '$|g|=\\min\\{n\\ge1: g^n=\\mathrm{id}\\}$',
    params: [S('p', 'p', 1, 7, 1, 3, 'length of the first cycle'), S('q', 'q', 1, 7, 1, 4, 'length of the second cycle'), S('k', 'k', 0, 42, 1, 5, 'how often g has been done', {loop: true, ms: 16000})],
    compute({p, q, k}) {
      const ord = (p * q) / gcd(p, q);
      const wheel = (n, c, col, from) => {
        const r = 0.28 + 0.13 * n;
        const at = range(n).map((i) => add(c, pol(r, PI / 2 - (TAU * i) / n)));
        return [CIR(c, r, {w: 1}), n > 1 ? at.map((z, i) => link(z, at[(i + 1) % n], {c: col, w: 1.4, o: 0.6, bend: n === 2 ? 0.12 : 0})) : [], at.map((z, i) => [D(z, undefined, {c: i === mod(k, n) ? col : 'muted', r: i === mod(k, n) ? 8 : 4}), T(add(c, scale(sub(z, c), 1 + 0.2 / r)), String(from + i), {size: 12, c: 'muted'})]), T(c, `${mod(k, n)}`, {c: col, size: 18})];
      };
      return {
        panels: [P('Two wheels, one step at the same time', [-1.6, 3.8], [-1.5, 1.5], [wheel(p, O, 'p', 1), wheel(q, [2.4, 0], 'q', p + 1)], {axes: false})],
        stats: [['gᵏ with k =', String(k)], ['first wheel home', yes(k % p === 0)], ['second wheel home', yes(k % q === 0)], ['order of g', `${ord} = lcm(${p}, ${q})`]],
        note: k % ord === 0 ? 'Both wheels stand at their start. This happens exactly at the multiples of the order.' : 'A cycle of length p is home after p, 2p, 3p … steps. Both are home together for the first time at the least common multiple.',
      };
    },
  },
  tetraElements: {
    title: 'All 24 symmetries of the tetrahedron',
    subtitle: 'Each permutation of the four corners is a movement',
    fig: '2.5',
    formula: '$|S_4|=4\\cdot3\\cdot2\\cdot1=24$',
    params: [
      {key: 'kind', label: 'type', default: 0, options: [{value: 0, label: 'turn by 120°'}, {value: 1, label: 'turn by 180°'}, {value: 2, label: 'mirror'}, {value: 3, label: 'turn and mirror'}]},
      S('i', 'which one', 1, 8, 1, 1, 'runs through the movements of this type'),
      S('t', 't', 0, 1, 0.01, 1, 'how much of the movement is done'),
      S('yaw', 'view', 0, 360, 1, 200, 'walk around it', DEG),
    ],
    compute({kind, i, t, yaw}) {
      const cam = camera(rad(yaw), 0.35);
      const {V} = solidOf('tetra');
      const all = symmetriesOf('tetra').filter((s) => [s.det > 0 && s.order === 3, s.det > 0 && s.order === 2, s.det < 0 && permOrder(s.perm) === 2, s.det < 0 && permOrder(s.perm) === 4][kind]);
      const s = all[(i - 1) % all.length];
      const e = ease(t);
      const press = (v, k) => v3.add(v, v3.scale(s.axis, -(1 - Math.cos(PI * k)) * v3.dot(v, s.axis)));
      // For det −1 the matrix is −R, and −R = mirror across the axis of R · turn by (angle + 180°).
      const mv = s.det > 0 ? (v) => v3.turn(v, s.axis, s.angle * e) : kind === 2 ? (v) => press(v, e) : (v) => press(v3.turn(v, s.axis, (s.angle + PI) * clamp(2 * e, 0, 1)), clamp(2 * e - 1, 0, 1));
      const back = s.det < 0 && e > (kind === 2 ? 0.5 : 0.75);
      return {
        panels: [PO('The tetrahedron', 1.5, [
          solid(cam, 'tetra', {c: 'muted', fo: 0.03, w: 1}), kind === 2 ? [] : spindle(cam, s.axis, 1.4, {}, 0.7),
          solid(cam, 'tetra', {f: mv, c: back ? 'b' : 'a', labels: ['1', '2', '3', '4']}),
        ], {axes: false})],
        stats: [['corners', cycleText(s.perm)], ['order', String(permOrder(s.perm))], ['movements of this type', String(all.length)], ['parity', parity(s.perm) ? 'odd' : 'even']],
        note: '8 turns by ±120°, 3 turns by 180°, 6 mirrors and 6 mixed movements make 23. With the identity that is 24, the number of ways to arrange four corners.',
      };
    },
  },
};
