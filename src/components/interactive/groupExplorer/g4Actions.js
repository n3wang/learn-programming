/** Chapter 4: permutations, group actions, conjugation, Cayley graphs, tilings of the plane. */
import {add, sub, scale, pol, lerp, abs, arg, rad, range, TAU} from '../complexExplorer/cx';
import {L, D, T, F, P, PO, S, DEG, camera} from '../complexExplorer/draw';
import {v3, clamp} from '../complexExplorer/geom';
import {dihedral, cyclic, quaternions, product, symmetric, alternating, perm, allPerms, pmul, pinv, pid, cyclesOf, cycleText, permOrder, mod, cosets, isNormal, classes, centre, low, orderOf, memo, sup} from './groups';
import {axis, flip, turn, gon, moveD, plain, ease, tone, cell, link, cayleyEdges, dots, rings, circle, solid, solidOf, symmetriesOf, act3, SOLIDS, SOLID_NAMES, tiling, tilingItems, mirrorLine, MIRROR, go, yes} from './shapes';
import {SMALL, pickGroup} from './g2Groups';
import {pieces} from './g3Subgroups';

const PI = Math.PI;
const PERMS5 = memo(() => allPerms(5));

/** The cycles of a permutation as separate rings, side by side. */
export const ringsOf = (p, label = (i) => String(i + 1), hi = []) => {
  const cs = cyclesOf(p).sort((a, b) => b.length - a.length);
  const R = (n) => (n === 1 ? 0.16 : 0.16 + 0.11 * n);
  const width = cs.reduce((s, c) => s + 2 * R(c.length) + 0.34, 0);
  let x = -width / 2;
  const items = cs.flatMap((c, k) => {
    const n = c.length;
    const r = R(n);
    const m = [x + r + 0.17, 0];
    x += 2 * r + 0.34;
    const at = c.map((_, i) => (n === 1 ? m : add(m, pol(r, PI / 2 - (TAU * i) / n))));
    return [
      n > 1 ? at.map((z, i) => link(z, at[(i + 1) % n], {c: tone(k), w: 2, bend: n === 2 ? 0.16 : 0.07})) : [],
      at.map((z, i) => [D(z, undefined, {r: 11, open: true, c: hi.includes(c[i]) ? 'b' : tone(k)}), T(z, plain(label(c[i])), {size: 13})]),
    ];
  });
  return {half: width / 2, items};
};

const NINE = [perm(9, [1, 5], [2, 7], [3, 4, 9, 8]), perm(9, [6, 2], [4, 8, 5])];

/** Cayley graphs of the gallery: group, places of the dots, generators. */
const GRAPHS = [
  {label: 'Z₆ by 1', mk: () => cyclic(6), at: () => circle(6), gens: [{g: 1, c: 'aa', name: 'a'}]},
  {label: 'Z₆ by 2 and 3', mk: () => cyclic(6), at: () => range(6).map((x) => pol(x % 2 ? 0.5 : 1.1, PI / 2 + (TAU * ((2 * x) % 3)) / 3)), gens: [{g: 2, c: 'aa', name: 'a'}, {g: 3, c: 'bb', name: 'b'}]},
  {label: 'D₃ by d and s', mk: () => dihedral(3), at: () => rings(3, 1.1, 0.5), gens: [{g: 1, c: 'dee', name: 'd'}, {g: 3, c: 's', name: 's'}]},
  {label: 'D₃ by two flips', mk: () => dihedral(3), at: () => range(6).map((x) => pol(1, PI / 2 + (TAU * (x % 3)) / 3 + (x < 3 ? 0 : PI / 3))), gens: [{g: 3, c: 'aa', name: 'a'}, {g: 5, c: 'bb', name: 'b'}]},
  {label: 'D₆ by d and s', mk: () => dihedral(6), at: () => rings(6, 1.1, 0.62), gens: [{g: 1, c: 'dee', name: 'd'}, {g: 6, c: 's', name: 's'}]},
  {label: 'Q by i and j', mk: quaternions, at: () => range(8).map((x) => pol(x < 4 ? 1.1 : 0.5, PI / 2 - (TAU * (x % 4)) / 4)), gens: [{g: 1, c: 'i', name: 'i'}, {g: 4, c: 'j', name: 'j'}]},
  {label: 'Z₄ × Z₂', mk: () => product(4, 2), at: () => range(8).map((x) => pol(x % 2 ? 0.55 : 1.1, PI / 4 + (TAU * (x >> 1)) / 4)), gens: [{g: 2, c: 'aa', name: 'a'}, {g: 1, c: 'bb', name: 'b'}]},
];

/** Everything the 3-D Cayley graph needs, once per group and cut. */
export const solidGraph = memo((name, cut) => {
  const {V, edges} = solidOf(name);
  const R = symmetriesOf(name).filter((s) => s.det > 0);
  const {a, b} = edges[0];
  const p = v3.add(v3.scale(V[a], 1 - cut), v3.scale(V[b], cut));
  const pts = R.map((s) => act3(s.M)(p));
  const find = (v) => pts.findIndex((q) => Math.hypot(q[0] - v[0], q[1] - v[1], q[2] - v[2]) < 1e-5);
  const turnA = R.find((s) => s.order === 3 && s.perm[a] === a);
  const half = R.find((s) => s.perm[a] === b && s.perm[b] === a);
  const next = (g) => R.map((s) => find(act3(s.M)(act3(g.M)(p))));
  return {pts, start: find(p), c: next(turnA), e: next(half)};
});

const TILES = [[3, 6], [4, 4], [6, 3]];
const SIZE = [0.62, 1, 0.85];

export const G4 = {
  strings: {
    title: 'Even and odd permutations',
    subtitle: 'Join each number to its image by a string and count the crossings',
    params: [S('i', 'permutation', 0, 119, 1, 46, 'runs through all 120 permutations of 5 numbers')],
    compute({i}) {
      const p = PERMS5()[i];
      const x = (k) => k * 0.8 - 1.6;
      const cross = range(5).flatMap((a) => range(a).filter((b) => p[b] > p[a]).map((b) => [b, a]));
      return {
        panels: [P('Strings from top to bottom', [-2.3, 2.3], [-1.5, 1.5], [
          range(5).map((a) => L([[x(a), 1], [x(p[a]), -1]], {c: tone(a), w: 2.4})),
          cross.map(([a, b]) => {
            const s = (b - a) / (b - a + p[a] - p[b]);
            return D([x(a) + (x(p[a]) - x(a)) * s, 1 - 2 * s], undefined, {open: true, r: 5});
          }),
          range(5).map((a) => [T([x(a), 1.22], String(a + 1)), T([x(a), -1.24], String(a + 1))]),
        ], {axes: false})],
        stats: [['permutation', cycleText(p)], ['crossings', String(cross.length)], ['parity', cross.length % 2 ? 'odd' : 'even'], ['5 − number of cycles', String(5 - cyclesOf(p).length)]],
        note: 'Each crossing is one swap of neighbours. You can pull the strings about and change the number of crossings, but only by an even number. So "even" and "odd" belong to the permutation itself.',
      };
    },
  },
  swapCycles: {
    title: 'One swap cuts or joins cycles',
    subtitle: 'Multiply p by the transposition (i j) and compare the rings',
    formula: '$p\\longmapsto p\\circ(i\\ j)$',
    params: [S('n', 'start', 0, 5, 1, 1, 'six different permutations p', {color: 'p'}), S('i', 'i', 1, 7, 1, 2, 'first number'), S('j', 'j', 1, 7, 1, 5, 'second number')],
    compute({n, i, j}) {
      const p = [perm(7, [1, 2, 3, 4, 5, 6, 7]), perm(7, [1, 2, 3, 4], [5, 6, 7]), perm(7, [1, 2], [3, 4], [5, 6]), pid(7), perm(7, [1, 4, 2, 6], [3, 7]), perm(7, [1, 5, 3], [2, 4, 7])][n];
      const q = pmul(p, i === j ? pid(7) : perm(7, [i, j]));
      const [a, b] = [p, q].map((x) => ringsOf(x, undefined, [i - 1, j - 1]));
      const h = Math.max(1.4, a.half, b.half) + 0.05;
      const same = cyclesOf(p).some((c) => c.includes(i - 1) && c.includes(j - 1));
      return {
        panels: [P(`Before: ${cycleText(p)}`, [-h, h], [-1.15, 1.15], a.items, {axes: false}), P(`After: ${cycleText(q)}`, [-h, h], [-1.15, 1.15], b.items, {axes: false})],
        stats: [['rings before', String(cyclesOf(p).length)], ['rings after', String(cyclesOf(q).length)], ['i and j', i === j ? 'are equal: nothing happens' : same ? 'in one ring: it is cut' : 'in two rings: they are joined']],
        note: 'Numbers that stay fixed count as rings of length 1. A swap always changes the number of rings by exactly one. So an even number of swaps can never give the same result as an odd number.',
      };
    },
  },
  cayleyTheorem: {
    title: 'Every group is a group of permutations',
    subtitle: 'Multiplying by g shuffles the elements of the group',
    formula: '$x\\longmapsto g\\cdot x$',
    params: [pickGroup(SMALL, 1), S('g', 'g', 0, 7, 1, 4, 'the element that does the shuffling')],
    compute({grp, g}) {
      const G = SMALL[grp][1]();
      const a = g % G.n;
      const at = circle(G.n, 1, PI / 2, -1);
      const p = G.table[a];
      const cs = cyclesOf(p);
      return {
        panels: [PO(`${SMALL[grp][0]}: each x goes to g·x`, 1.4, [
          a ? range(G.n).map((x) => {
            const both = p[p[x]] === x;
            return both && p[x] < x ? [] : link(at[x], at[p[x]], {c: tone(cs.findIndex((c) => c.includes(x))), w: 2.2, both, bend: both ? 0 : 0.08});
          }) : [],
          at.map((z, x) => [D(z, undefined, {r: 5}), T(scale(z, 1.2), plain(G.names[x]))]),
        ], {axes: false})],
        stats: [['g', G.names[a]], ['as a permutation', cs.filter((c) => c.length > 1).map((c) => `(${c.map((x) => G.names[x]).join(' ')})`).join('') || '()'], ['length of every cycle', String(orderOf(G, a))]],
        note: 'Different elements g give different shuffles, and doing two shuffles in a row is the shuffle of the product. So the group is a subgroup of the permutations of its own elements. A line without an arrow swaps its two ends.',
      };
    },
  },
  orbitSquare: {
    title: 'The orbit of a point',
    subtitle: 'Where can the symmetries of the polygon send P?',
    fig: '4.2',
    formula: '$Gx=\\{g(x): g\\in G\\}$',
    params: [
      S('n', 'n', 3, 6, 1, 4, 'sides of the polygon'),
      S('r', 'r', 0, 1, 0.02, 0.7, 'distance of P from the centre'),
      S('w', 'θ', 0, 90, 1, 20, 'direction of P, measured from a mirror', {unit: '°'}),
    ],
    compute({n, r, w}) {
      const step = 180 / n;
      const near = Math.round(w / step) * step;
      const z = pol(r, PI / 2 - rad(Math.abs(w - near) < 1.1 ? near : w));
      const pts = range(2 * n).map((g) => moveD(n, g).f(z));
      const orb = pts.filter((p, i) => pts.findIndex((q) => abs(sub(p, q)) < 1e-6) === i);
      const stab = range(2 * n).filter((g) => abs(sub(pts[g], z)) < 1e-6);
      const G = dihedral(n);
      return {
        panels: [PO('The polygon with its mirrors', 1.25, [
          L(gon(n), {closed: true, w: 1.8}),
          range(n).map((k) => axis(PI / 2 + (PI * k) / n, 1.2, '', stab.includes(n + k) ? {c: 'd', w: 2.4} : {c: 'muted', w: 0.9})),
          orb.map((p) => D(p, undefined, {c: 'b', r: 6})), D(z, 'P', {c: 'P', r: 6, at: z[0] < -0.01 ? [-1, 1] : [1, 1]}),
        ], {axes: false})],
        stats: [['points in the orbit', String(orb.length)], ['stabilizer of P', stab.length > 6 ? `all ${stab.length} elements` : stab.map((g) => G.names[g]).join(', ')], ['orbit · stabilizer', `${orb.length} · ${stab.length} = ${2 * n}`]],
        note: stab.length === 1 ? 'P lies on no mirror, so each element sends it to a different place. The orbit has as many points as the group has elements.' : stab.length === 2 ? 'P lies on a mirror (purple). This mirror keeps P in place, and the orbit has only half as many points.' : 'The centre stays where it is under every element. Its orbit is a single point.',
      };
    },
  },
  orbitsNine: {
    title: 'Two permutations, and where they can take you',
    subtitle: 'Follow the arrows of g and h from a starting number, in both directions',
    formula: '$g=(1\\ 5)(2\\ 7)(3\\ 4\\ 9\\ 8),\\quad h=(6\\ 2)(4\\ 8\\ 5)$',
    params: [S('x', 'x', 1, 9, 1, 1, 'starting number'), S('k', 'steps', 0, 5, 1, 2, 'how many arrows you may follow')],
    compute({x, k}) {
      const at = [[-2.2, 0.7], [1.5, 0.75], [-0.2, -1], [0.2, 0.15], [-1.2, 0.7], [2.4, 0.2], [1.5, -0.8], [-1.2, -0.75], [0.7, -0.85]];
      let reach = new Set([x - 1]);
      for (let i = 0; i < k; i++) reach = new Set([...reach].flatMap((v) => [v, ...NINE.flatMap((p) => [p[v], pinv(p)[v]])]));
      const draw = (p, c) => p.flatMap((y, v) => (y === v || (p[y] === v && y < v) ? [] : link(at[v], at[y], {c, w: 2.2, both: p[y] === v, bend: c === 'b' ? 0.1 : 0})));
      return {
        panels: [P('The nine numbers. Blue: g, orange: h', [-2.6, 2.8], [-1.35, 1.15], [
          draw(NINE[0], 'a'), draw(NINE[1], 'b'),
          at.map((z, v) => [reach.has(v) ? D(z, undefined, {r: 15, c: 'd', open: true}) : [], D(z, undefined, {r: 12, open: true, c: reach.has(v) ? 'd' : 'ink'}), T(z, String(v + 1), {size: 14, c: reach.has(v) ? 'd' : 'ink'})]),
        ], {axes: false})],
        stats: [['reached so far', [...reach].map((v) => v + 1).sort().join(', ')], ['the orbits', '{1, 3, 4, 5, 8, 9} and {2, 6, 7}']],
        note: 'However many steps you take, you never leave your orbit. The orbits cut the nine numbers into separate islands.',
      };
    },
  },
  conjugateMove: {
    title: 'The same movement, seen from elsewhere',
    subtitle: 'Go home with α⁻¹, do the movement g there, and return with α',
    fig: '4.4',
    formula: '$\\alpha\\circ g\\circ\\alpha^{-1}$',
    params: [
      {key: 'kind', label: 'g is', color: 'g', default: 0, options: [{value: 0, label: 'the mirror l'}, {value: 1, label: 'a quarter turn about P'}]},
      S('x', 'shift of α', -1, 2.5, 0.1, 2.2), S('w', 'turn of α', 0, 180, 5, 60, '', {unit: '°'}),
      S('t', 't', 0, 3, 0.01, 3, 'three movements in a row'),
    ],
    compute({kind, x, w, t}) {
      const a = rad(w);
      const al = (z) => add(turn(z, a), [x, 0.7]);
      const un = (z) => turn(sub(z, [x, 0.7]), -a);
      const home = [-1.4, 0];
      const g = (z, k = 1) => (kind ? turn(z, (PI / 2) * k, home) : flip(z, PI / 2, k, home));
      const start = [[0.35, 0.2], [1.1, 0.2], [0.35, 0.65]].map((z) => al(add(z, home)));
      const [s1, s2, s3] = [0, 1, 2].map((k) => ease(clamp(t - k, 0, 1)));
      // Between two stations the triangle is carried along by a turn and a shift of its own frame.
      const carry = (A0, B0, s) => {
        const d = mod(arg(sub(B0[1], B0[0])) - arg(sub(A0[1], A0[0])) + PI, TAU) - PI;
        return A0.map((z) => add(lerp(A0[0], B0[0], s), turn(sub(z, A0[0]), d * s)));
      };
      const A1 = start.map(un);
      const A2 = A1.map((z) => g(z));
      const A3 = A2.map(al);
      const now = t <= 1 ? carry(start, A1, s1) : t <= 2 ? A1.map((z) => g(z, s2)) : carry(A2, A3, s3);
      return {
        panels: [PO('The plane', 3.7, [
          kind ? [D(home, 'P', {c: 'P', r: 6, at: [-1, -1]}), D(al(home), 'α(P)', {c: 'd', r: 6, at: [-1, -1]})] : [axis(PI / 2, 2, 'l', {c: 'aa', w: 1.8}, home), axis(PI / 2 + a, 2, 'α(l)', {c: 'd', w: 1.8}, al(home))],
          F(start, 'a', {fo: 0.35}), t > 1 ? F(A1, 'muted', {fo: 0.15, w: 1}) : [], t > 2 ? F(A2, 'muted', {fo: 0.15, w: 1}) : [],
          t === 3 ? L([start, A1, A2, A3].map((s) => s[0]), {c: 'muted', w: 1, dash: 1}) : [],
          F(now, t === 3 ? 'c' : 'b', {fo: 0.4, w: 2}),
        ], {axes: false})],
        stats: [['g', kind ? 'turn by 90° about P' : 'mirror l'], ['α∘g∘α⁻¹', kind ? 'turn by 90° about α(P)' : 'mirror α(l)'], ['type of movement', 'the same as g']],
        note: 'The detour through the home place gives the same kind of movement, but at the place where α carries the mirror or the centre. Conjugate elements do the same thing in different places.',
      };
    },
  },
  relabel: {
    title: 'Conjugation renames the numbers',
    subtitle: 'The arrows keep their shape. Only the labels change, from x to h(x)',
    formula: '$h\\,(x_1\\,x_2\\dots x_k)\\,h^{-1}=(h(x_1)\\,h(x_2)\\dots h(x_k))$',
    params: [
      {key: 'g', label: 'g', default: 0, options: [{value: 0, label: '(1 2 3)(4 5)'}, {value: 1, label: '(1 2)(3 4)'}, {value: 2, label: '(1 2 3 4 5)'}, {value: 3, label: '(1 4)'}]},
      S('i', 'h', 0, 119, 1, 37, 'runs through all permutations of 5 numbers'),
    ],
    compute({g, i}) {
      const p = [perm(5, [1, 2, 3], [4, 5]), perm(5, [1, 2], [3, 4]), perm(5, [1, 2, 3, 4, 5]), perm(5, [1, 4])][g];
      const h = PERMS5()[i];
      const q = pmul(pmul(h, p), pinv(h));
      const [a, b] = [ringsOf(p), ringsOf(p, (x) => String(h[x] + 1))];
      const w = Math.max(1.3, a.half) + 0.05;
      return {
        panels: [P('g', [-w, w], [-1, 1], a.items, {axes: false}), P('h g h⁻¹', [-w, w], [-1, 1], b.items, {axes: false})],
        stats: [['h', cycleText(h)], ['h g h⁻¹', cycleText(q)], ['cycle lengths', cyclesOf(p).map((c) => c.length).sort((x, y) => y - x).join(' + ')], ['order', String(permOrder(q))]],
        note: 'Two permutations are conjugate in Sₙ exactly when their cycles have the same lengths.',
      };
    },
  },
  orbitStabilizer: {
    title: 'Counting the symmetries of a solid',
    subtitle: 'How many places can one part go to, and how many movements keep it?',
    fig: '4.1',
    formula: '$|G|=|Gx|\\cdot|G(x)|$',
    params: [
      {key: 'k', label: 'solid', default: 1, options: SOLIDS.map((s, value) => ({value, label: SOLID_NAMES[s]}))},
      {key: 'part', label: 'part x', default: 0, options: [{value: 0, label: 'a face'}, {value: 1, label: 'a corner'}, {value: 2, label: 'an edge'}]},
      S('i', 'place', 1, 30, 1, 1, 'a place that x can go to'),
      S('yaw', 'view', 0, 360, 1, 25, 'walk around it', DEG),
    ],
    compute({k, part, i, yaw}) {
      const name = SOLIDS[k];
      const cam = camera(rad(yaw), 0.4);
      const {V, faces, edges} = solidOf(name);
      const count = [faces.length, V.length, edges.length][part];
      const x = (i - 1) % count;
      const order = symmetriesOf(name).length / 2;
      const at = (j) => cam.at(...V[j]);
      const mark = [() => F(faces[x].map(at), 'b', {fo: 0.5, w: 2.4}), () => D(at(x), undefined, {c: 'b', r: 9}), () => L([at(edges[x].a), at(edges[x].b)], {c: 'b', w: 6})][part]();
      return {
        panels: [PO(`The ${SOLID_NAMES[name]}`, 1.2, [mark, solid(cam, name, {fo: 0.07})], {axes: false})],
        stats: [['places (orbit)', String(count)], ['rotations that keep x', String(order / count)], ['number of rotations', `${count} · ${order / count} = ${order}`], ['with mirrors', String(2 * order)]],
        note: 'Change the part: the two factors change, but their product stays the same. You can count the whole group by looking at a single face.',
      };
    },
  },
  classEquation: {
    title: 'A group falls into classes',
    subtitle: 'Elements of one colour are conjugate: they do the same thing in different places',
    formula: '$|G|=|K_1|+|K_2|+\\dots+|K_r|$',
    params: [
      {key: 'grp', label: 'group', default: 1, options: ['D₃', 'D₄', 'D₅', 'D₆', 'Q', 'A₄', 'S₄'].map((label, value) => ({value, label}))},
      S('k', 'class', 1, 8, 1, 4, 'choose one class'),
    ],
    compute({grp, k}) {
      const G = [() => dihedral(3), () => dihedral(4), () => dihedral(5), () => dihedral(6), quaternions, () => alternating(4), () => symmetric(4)][grp]();
      const K = classes(G).sort((a, b) => a.length - b.length || a[0] - b[0]);
      const of = (x) => K.findIndex((c) => c.includes(x));
      const i = (k - 1) % K.length;
      const Z = centre(G);
      const long = grp > 4;
      const wide = Math.max(...K.map((c) => c.length));
      const panels = [P('One row for each class', [-0.05, wide + 0.05], [-0.05, K.length + 0.05], K.map((c, r) => c.map((x, j) => [
        cell(j, K.length - 1 - r, 1, 1, tone(r), r === i ? 0.7 : 0.28), T([j + 0.5, K.length - r - 0.5], plain(G.names[x]), {size: long ? 12 : 14}),
      ])), {axes: false, ratio: long ? 2.2 : 1})];
      if (grp < 4) panels.push(PO('The same colours on the pieces', 1.15, pieces(G.n / 2, (x) => [tone(of(x)), of(x) === i ? 0.75 : 0.25], (x) => G.names[x]), {axes: false}));
      return {
        panels,
        stats: [['class equation', `${G.n} = ${K.map((c) => c.length).join(' + ')}`], ['chosen class', K[i].map((x) => G.names[x]).join(', ')], ['centre C(G)', Z.map((x) => G.names[x]).join(', ')]],
        note: 'An element that commutes with everything is alone in its class. These elements form the centre. The size of each class divides the order of the group.',
      };
    },
  },
  cayleyGallery: {
    title: 'Cayley graphs: a map of the group',
    subtitle: 'Every element is a town, every generator is a kind of road',
    fig: '4.7, 4.8 and 4.9',
    params: [
      {key: 'k', label: 'group and generators', default: 2, options: GRAPHS.map((g, value) => ({value, label: g.label}))},
      S('w', 'word', 0, 15, 1, 5, 'sixteen different short walks'),
      S('t', 't', 0, 1, 0.01, 1, 'walk along the word'),
    ],
    compute({k, w, t}) {
      const {mk, at, gens} = GRAPHS[k];
      const G = mk();
      const pos = at();
      const word = gens.length === 1 ? range(1 + (w % 6)).map(() => 0) : [3, 2, 1, 0].map((i) => (w >> i) & 1);
      const path = word.reduce((p, s) => [...p, G.table[p[p.length - 1]][gens[s].g]], [0]);
      const m = Math.round(t * word.length);
      return {
        panels: [PO('Start at the purple dot, the identity', 1.4, [
          path.slice(1, m + 1).map((x, i) => L([pos[path[i]], pos[x]], {c: 'b', w: 9, o: 0.3})),
          cayleyEdges(G, pos, gens),
          dots(G, pos, {at: (x) => scale(pos[x], abs(pos[x]) < 0.7 ? -1 : 1)}), D(pos[0], undefined, {c: 'd', r: 7}), m ? D(pos[path[m]], undefined, {c: 'b', r: 7}) : [],
        ], {axes: false})],
        stats: [['generators', gens.map((g) => `${g.name} = ${G.names[g.g]}`).join(', ')], ['word so far', word.slice(0, m).map((s) => gens[s].name).join(' · ') || '(empty)'], ['it ends at', G.names[path[m]]], ['roads at each town', String(gens.reduce((s, g) => s + (G.inv[g.g] === g.g ? 1 : 2), 0))]],
        note: 'A road with the label g leads from x to x·g. A word is a walk: read it from left to right. A road without an arrow belongs to a generator of order 2, which leads forth and back.',
      };
    },
  },
  graphCosets: {
    title: 'Seeing cosets in the graph',
    subtitle: 'Pull each coset together to one point',
    fig: '4.9',
    params: [
      S('n', 'n', 3, 7, 1, 3, 'the group is Dₙ'),
      {key: 'h', label: 'subgroup', default: 0, options: [{value: 0, label: 'all rotations'}, {value: 1, label: '{id, s}'}]},
      S('t', 't', 0, 1, 0.01, 0.4, '0: full graph, 1: pulled together'),
    ],
    compute({n, h, t}) {
      const G = dihedral(n);
      const C = cosets(G, h ? [0, n] : range(n));
      const of = (x) => C.findIndex((c) => c.includes(x));
      const pos = rings(n, 1.15, 0.6);
      const goal = C.map((c, i) => (h ? pol(0.87, PI / 2 + (TAU * i) / n) : [i ? 0.7 : -0.7, 0]));
      const now = pos.map((z, x) => lerp(z, goal[of(x)], ease(t)));
      const ok = isNormal(G, C[0]);
      return {
        panels: [PO(`The graph of D${low(n)}`, 1.45, [
          cayleyEdges(G, now, [{g: 1, c: 'dee'}, {g: n, c: 's'}]), dots(G, now, {c: (x) => tone(of(x)), r: 7, hide: () => t > 0.75, at: (x) => scale(pos[x], x < n ? 1 : -1)}),
          t > 0.75 ? C.map((c, i) => T(add(goal[i], scale(goal[i], 0.32 / abs(goal[i]))), i ? `${G.names[c[0]]}H` : 'H', {c: tone(i)})) : [],
        ], {axes: false})],
        stats: [['cosets', String(C.length)], ['H is normal', yes(ok)], ['result', ok ? 'the graph of Z₂' : 'not a Cayley graph']],
        note: ok ? 'From one colour, all roads s lead to the other colour, and all roads d stay. Two towns and one kind of road are left: the graph of the factor group Z₂.' : 'From the town {x, xs} one road d leads forwards and another road d leads backwards. In a Cayley graph only one road of each kind may leave a town, so there is no factor group.',
      };
    },
  },
  graphSolid: {
    title: 'Rotation groups drawn on their solids',
    subtitle: 'One dot for each rotation: a turn c about a corner and a half turn s about an edge',
    fig: '4.10',
    params: [
      {key: 'k', label: 'group', default: 1, options: [{value: 0, label: 'A₄'}, {value: 1, label: 'S₄'}, {value: 2, label: 'A₅'}]},
      S('cut', 'cut', 0.05, 0.45, 0.01, 0.28, 'how far the dots stand from the corners'),
      S('yaw', 'view', 0, 360, 1, 20, 'walk around it', DEG),
    ],
    compute({k, cut, yaw}) {
      const X = solidGraph(['tetra', 'cube', 'dodeca'][k], cut);
      const cam = camera(rad(yaw), 0.35);
      const see = X.pts.map((v) => cam.see(v));
      const seg = (i, j, c) => {
        const d = see[i].depth + see[j].depth;
        return {d, it: L([see[i].p, see[j].p], {c, w: d > 0.1 ? 1 : 2.4, o: d > 0.1 ? 0.4 : 1})};
      };
      const items = [...X.c.map((j, i) => seg(i, j, 'cee')), ...X.e.flatMap((j, i) => (j > i ? [seg(i, j, 's')] : []))].sort((x, y) => y.d - x.d).map((x) => x.it);
      return {
        panels: [PO(`The ${see.length} elements of ${['A₄', 'S₄', 'A₅'][k]}`, 1.02, [items, see.map((s, i) => D(s.p, undefined, {r: i === X.start ? 7 : 3, c: i === X.start ? 'd' : 'ink'}))], {axes: false})],
        stats: [['elements', String(see.length)], ['roads at each dot', '3'], ['relations', `c³ = s² = (cs)${sup([3, 4, 5][k])} = 1`]],
        note: 'The triangles belong to the turn c, the other roads to the half turn s. Walk around one of the large faces: c and s take turns. This gives the third relation.',
      };
    },
  },
  graphAct: {
    title: 'The group moves its own map',
    subtitle: 'Multiply every element by g from the left: roads go to roads of the same kind',
    fig: '4.9',
    formula: '$x\\longmapsto g\\cdot x$',
    params: [S('n', 'n', 3, 6, 1, 3, 'the group is Dₙ'), S('g', 'g', 0, 11, 1, 1, 'the element that moves the graph'), S('t', 't', 0, 1, 0.01, 1, 'how much of the movement is done')],
    compute({n, g, t}) {
      const G = dihedral(n);
      const a = g % G.n;
      const pos = rings(n, 1.1, 0.55);
      const s = ease(t);
      const now = pos.map((z, x) => {
        const w = pos[G.table[a][x]];
        return a < n ? turn(z, ((TAU * a) / n) * s) : lerp(z, w, s);
      });
      return {
        panels: [PO('Grey: the places. Colour: the moved graph', 1.4, [
          pos.map((z, x) => T(scale(z, x < n ? 1.17 : 0.6), plain(G.names[x]), {c: 'muted', size: 12})),
          cayleyEdges(G, now, [{g: 1, c: 'dee'}, {g: n, c: 's'}]), now.map((z, x) => D(z, undefined, {r: x === 0 ? 7 : 5, c: x === 0 ? 'd' : 'ink'})),
        ], {axes: false})],
        stats: [['g', G.names[a]], ['the purple dot id goes to', G.names[a]], ['dots that stay', a ? 'none' : 'all']],
        note: a < n ? 'A rotation turns the whole map. Roads lead from x to x·d or x·s, and g·(x·d) = (g·x)·d, so they stay roads of the same kind.' : 'A flip exchanges the two rings. No dot stays in place: only the identity has fixed dots. We say that the group acts freely on its graph.',
      };
    },
  },
  planeTiling: {
    title: 'A map of a group in the plane',
    subtitle: 'One triangle for each symmetry, and one dot in each triangle',
    fig: '4.11 – 4.16',
    formula: '$(s_as_b)^p=(s_bs_c)^q=(s_as_c)^2=1$',
    params: [
      {key: 'k', label: 'tiling (p, q)', color: 'ink', default: 0, options: [{value: 0, label: 'triangles (3, 6)'}, {value: 1, label: 'squares (4, 4)'}, {value: 2, label: 'hexagons (6, 3)'}]},
      {key: 'show', label: 'show', default: 2, options: [{value: 0, label: 'triangles'}, {value: 1, label: 'Cayley graph'}, {value: 2, label: 'both'}]},
      S('i', 'element', 0, 60, 1, 14, 'a triangle, and the word that leads to it'),
    ],
    compute({k, show, i}) {
      const X = tiling(...TILES[k], 620, 8);
      const z = (w) => scale(w, SIZE[k]);
      const t = X.tiles[i];
      const H = X.tiles.map((x) => z(go(x.g, X.heart)));
      const path = [...t.word].reduce((p, s) => [...p, X.tiles[p[p.length - 1]].next[s]], [0]);
      const near = (j) => Math.max(...H[j].map(Math.abs)) < 3.6;
      return {
        panels: [PO(['Equilateral triangles, 6 at each corner', 'Squares, 4 at each corner', 'Hexagons, 3 at each corner'][k], 3.1, [
          tilingItems(X, {w: 1.6, thin: 0.5, paint: (x, j) => (j === 0 ? ['d', 0.8] : j === i ? ['b', 0.75] : show !== 1 && near(j) ? [x.f ? 'b' : 'a', 0.16] : null)}).map((it) => ({...it, pts: it.pts.map(z)})),
          show ? X.tiles.flatMap((x, j) => (near(j) ? [...'abc'].flatMap((s) => (x.next?.[s] > j ? [L([H[j], H[x.next[s]]], {c: MIRROR[s], w: 1.8})] : [])) : [])) : [],
          [...'abc'].map((s) => L(mirrorLine(X, s).map(z), {c: MIRROR[s], w: 2, dash: 1, o: 0.7})),
          i ? L(path.map((j) => H[j]), {w: 3, head: true}) : [],
        ], {axes: false})],
        stats: [['word', t.word ? t.word.split('').join(' ') : 'id'], ['length', String(t.word.length)], ['orientation', t.f ? 'reversed' : 'kept'], ['at each corner', `${[6, 4, 3][k]} tiles, ${[12, 8, 6][k]} small triangles`]],
        note: 'The purple triangle is the fundamental region. Its sides lie on the mirrors a (violet), b (pink) and c (green). Crossing a side of kind a, b or c adds this letter to the word. The black walk is a path in the Cayley graph.',
      };
    },
  },
  wallpaper: {
    title: 'Design your own wallpaper',
    subtitle: 'Put one leaf into the fundamental region. The group does the rest',
    fig: '4.12',
    params: [
      {key: 'k', label: 'tiling', default: 1, options: TILES.map(([p, q], value) => ({value, label: `(${p}, ${q})`}))},
      S('x', 'place', 0, 1, 0.01, 0.45, 'of the leaf'), S('w', 'turn', 0, 360, 5, 30, 'direction of the leaf', DEG), S('len', 'size', 0.2, 1.4, 0.05, 0.9, 'of the leaf'),
    ],
    compute({k, x, w, len}) {
      const X = tiling(...TILES[k], 620, 8);
      const u = SIZE[k];
      const c = lerp(scale(X.tri[2], 0.35), X.tri[1], x);
      const a = rad(w);
      const up = range(13).map((i) => [(i / 12) * len, 0.22 * len * Math.sin((PI * i) / 12) * (1.4 - i / 12)]);
      const down = range(11).map((i) => [(1 - (i + 1) / 12) * len, -0.1 * len * Math.sin((PI * (i + 1)) / 12)]);
      const leaf = [...up, ...down].map((z) => add(c, turn(z, a)));
      return {
        panels: [PO('The pattern', 3.4, [
          X.tiles.map((t, i) => (abs(go(t.g, c)) * u < 5.4 ? F(leaf.map((z) => scale(go(t.g, z), u)), i === 0 ? 'd' : t.f ? 'b' : 'a', {fo: i === 0 ? 0.9 : 0.5, w: 1}) : [])),
          L(X.tri.map((z) => scale(z, u)), {closed: true, w: 1.6, dash: 1}),
        ], {axes: false})],
        stats: [['turns in the pattern', ['60°, 120°, 180°', '90°, 180°', '60°, 120°, 180°'][k]], ['one copy for', 'each element of the group']],
        note: k === 1 ? 'Blue leaves are turned or shifted copies, orange ones are mirror images. The whole pattern repeats without end.' : 'The tilings (3, 6) and (6, 3) have the same group. Triangles and hexagons are only two ways to look at it.',
      };
    },
  },
};
