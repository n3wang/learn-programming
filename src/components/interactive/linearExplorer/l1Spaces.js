/** Chapters 1 and 2: vectors, subspaces, span, bases, dimension. */
import {add, scale, range, pol, rad, O} from '../complexExplorer/cx';
import {L, A, D, T, F, P, PO, S, graph, DEG} from '../complexExplorer/draw';
import {v3, clamp} from '../complexExplorer/geom';
import {yes, tone, cell, plain} from '../groupExplorer/shapes';
import {num, vt, opts, arrow, net, cols, inv2, mv, through, cam3, axes3, arrow3, plane3, line3, dashTo, blank, rank, eye} from './lin';

const XY = (k, x, y, r = 3) => [S(`${k}x`, `${k}: first entry`, -r, r, 0.1, x, '', {color: k}), S(`${k}y`, `${k}: second entry`, -r, r, 0.1, y, '', {color: k})];

/** Fixed small numbers for long lists. */
const LIST_X = [1.2, -0.6, 2, 0.4, -1.4, 0.9, 1.7, -0.8, 0.3, 1.1];
const LIST_Y = [0.5, 1.3, -0.7, 1.6, 0.6, -1.5, 0.4, 1.2, -1, 0.7];
const CURVES = [(x) => Math.sin(x), (x) => 0.35 * x, (x) => Math.exp(-x * x) * 1.5, (x) => Math.cos(2 * x) * 0.8];
const CURVE_NAMES = ['sin x', '0.35x', 'a bump', '0.8 cos 2x'];

const onLine = ([x, y]) => Math.abs(y - x / 2) < 0.06;
const SETS = [
  {name: 'a line through 0', has: onLine, draw: () => through([2, 1], {c: 'a', w: 4}), u: [2, 1], w: [-1, -0.5], zero: 1, plus: 1, times: 1},
  {name: 'a line beside 0', has: ([x, y]) => onLine([x, y - 1]), draw: () => through([2, 1], {c: 'a', w: 4}, [0, 1]), u: [1, 1.5], w: [-1, 0.5], zero: 0, plus: 0, times: 0},
  {name: 'a quarter of the plane', has: ([x, y]) => x > -0.01 && y > -0.01, draw: () => F([[0, 0], [9, 0], [9, 9], [0, 9]], 'a', {fo: 0.2}), u: [2, 0.5], w: [0.5, 1.5], zero: 1, plus: 1, times: 0},
  {name: 'two crossing lines', has: ([x, y]) => onLine([x, y]) || Math.abs(y + x) < 0.06, draw: () => [through([2, 1], {c: 'a', w: 4}), through([1, -1], {c: 'a', w: 4})], u: [2, 1], w: [1, -1], zero: 1, plus: 0, times: 1},
  {name: 'whole-number points', has: ([x, y]) => Math.abs(x - Math.round(x)) + Math.abs(y - Math.round(y)) < 0.04, draw: () => range(81).map((i) => D([(i % 9) - 4, Math.floor(i / 9) - 4], undefined, {c: 'a', r: 3})), u: [2, 1], w: [-1, 1], zero: 1, plus: 1, times: 0},
  {name: 'the whole plane', has: () => true, draw: () => F([[-9, -9], [9, -9], [9, 9], [-9, 9]], 'a', {fo: 0.14}), u: [2, 1], w: [-1, 1.5], zero: 1, plus: 1, times: 1},
];

/** Polynomials of degree ≤ 3 in three bases. */
const NODES = [0, 1 / 3, 2 / 3, 1];
const POLY_BASES = [
  {name: 'powers', f: (k, x) => x ** k, names: ['1', 'x', 'x²', 'x³']},
  {name: 'Lagrange', f: (k, x) => NODES.reduce((s, n, j) => (j === k ? s : (s * (x - n)) / (NODES[k] - n)), 1), names: ['ℓ₀', 'ℓ₁', 'ℓ₂', 'ℓ₃']},
  {name: 'Bernstein', f: (k, x) => [1, 3, 3, 1][k] * x ** k * (1 - x) ** (3 - k), names: ['b₀', 'b₁', 'b₂', 'b₃']},
];
const cubic = (x) => 0.4 + 5.2 * x - 13 * x * x + 8.6 * x ** 3;

/** Subspaces of space as spanning lists. */
const FLOOR = [[1, 0, 0], [0, 1, 0]];
const PAIRS = [
  ['two planes', FLOOR, [[0, 1, 0.2], [0, 0, 1]]],
  ['one plane, twice', FLOOR, [[1, 1, 0], [1, -1, 0]]],
  ['plane, line outside', FLOOR, [[0.6, 0.3, 1]]],
  ['plane, line inside', FLOOR, [[1, 0.8, 0]]],
  ['two lines', [[1, 0.2, 0.3]], [[-0.4, 1, 0.5]]],
];
const TRADES = [
  {say: 'x = e₁ + e₂, y = e₂ + e₃', steps: [['x', 'e₁', 'x uses e₁, so x can take its place'], ['y', 'e₂', 'y uses e₂, so y can take its place']]},
  {say: 'x = e₁, y = e₁ + e₂, z = e₁ + e₂ + e₃', steps: [['x', 'e₁', 'x takes the place of e₁'], ['y', 'e₂', 'y needs e₂, so y takes its place'], ['z', 'e₃', 'z needs e₃, so z takes its place']]},
];

export const L1 = {
  vectorAdd: {
    title: 'Adding and stretching arrows',
    subtitle: 'Walk along one arrow, then along the other',
    formula: '$u+v=(u_1+v_1,\\ u_2+v_2),\\quad \\lambda u=(\\lambda u_1,\\ \\lambda u_2)$',
    params: [...XY('u', 2.6, 0.4), ...XY('v', 0.2, 2), S('k', 'λ', -2, 2, 0.1, 1, 'stretches u', {color: 'lambda'})],
    compute({ux, uy, vx, vy, k}) {
      const u = scale([ux, uy], k);
      const v = [vx, vy];
      const s = add(u, v);
      const one = k === 1;
      return {
        panels: [PO('The plane', 4, [F([O, u, s, v], 'd', {fo: 0.08, w: 0}), dashTo(v, s, {c: 'u'}), dashTo(u, s, {c: 'v'}), one ? [] : A(O, [ux, uy], {c: 'u', w: 1.2, o: 0.4}), arrow(u, one ? 'u' : 'λu', 'u'), arrow(v, 'v', 'v'), arrow(s, one ? 'u + v' : 'λu + v', 'd')])],
        stats: [['λu', vt(u)], ['v', vt(v)], ['λu + v', vt(s)], ['v + λu', vt(add(v, u))]],
        note: 'Both walks end at the same corner of the parallelogram. So the order does not matter: u + v = v + u.',
      };
    },
  },
  longLists: {
    title: 'A list with n entries',
    subtitle: 'No arrow can show ten directions, but one bar per entry can',
    formula: '$(\\lambda x+y)_j=\\lambda x_j+y_j$',
    params: [S('n', 'n', 2, 10, 1, 7, 'entries in each list'), S('k', 'λ', -2, 2, 0.1, 1, 'stretches x', {color: 'lambda'})],
    compute({n, k}) {
      const bars = (title, f, c) => blank(title, [0.3, n + 0.7], [-5.6, 5.6], [range(n).map((j) => F([[j + 0.65, 0], [j + 1.35, 0], [j + 1.35, f(j)], [j + 0.65, f(j)]], c, {fo: 0.45})), L([[0, 0], [n + 1, 0]], {c: 'muted', w: 1.2}), range(n).map((j) => T([j + 1, -5.2], plain(j + 1), {c: 'muted', size: 13}))], {ratio: 0.9});
      const z = (j) => k * LIST_X[j] + LIST_Y[j];
      return {
        panels: [bars('λx', (j) => k * LIST_X[j], 'x'), bars('y', (j) => LIST_Y[j], 'y'), bars('λx + y', z, 'd')],
        stats: [['entry 1', `${num(k * LIST_X[0])} + ${num(LIST_Y[0])} = ${num(z(0))}`], ['numbers in one list', String(n)], ['the space', `ℝⁿ with n = ${n}`]],
        note: 'Every column is added on its own. Nothing in this rule needs n to be 2 or 3, so n can be any whole number.',
      };
    },
  },
  functionSpace: {
    title: 'Functions are vectors too',
    subtitle: 'Add two curves point by point, or stretch one',
    formula: '$(\\lambda f+g)(x)=\\lambda f(x)+g(x)$',
    params: [{key: 'i', label: 'f', default: 0, options: opts(...CURVE_NAMES)}, {key: 'j', label: 'g', default: 1, options: opts(...CURVE_NAMES)}, S('k', 'λ', -2, 2, 0.1, 1, 'stretches f', {color: 'lambda'}), S('x', 'x', -4, 4, 0.1, 1.5, 'look at one place')],
    compute({i, j, k, x}) {
      const f = (t) => k * CURVES[i](t);
      const g = CURVES[j];
      return {
        panels: [P('Three functions', [-4.4, 4.4], [-3.4, 3.4], [graph(f, -4.4, 4.4, {c: 'f', w: 1.8}), graph(g, -4.4, 4.4, {c: 'g', w: 1.8}), graph((t) => f(t) + g(t), -4.4, 4.4, {c: 'd', w: 2.8}), A([x, 0], [x, f(x)], {c: 'f', w: 2}), A([x, f(x)], [x, f(x) + g(x)], {c: 'g', w: 2}), D([x, f(x) + g(x)], undefined, {c: 'd', r: 5})], {ratio: 1.3})],
        stats: [['λf(x)', num(f(x))], ['g(x)', num(g(x))], ['(λf + g)(x)', num(f(x) + g(x))]],
        note: 'The purple curve is the sum: at each x the two heights are added. The zero vector of this space is the function that is 0 everywhere.',
      };
    },
  },
  oddRules: {
    title: 'A strange vector space',
    subtitle: 'Positive numbers, where “add” means multiply and “stretch” means take a power',
    formula: '$x\\oplus y=x\\cdot y,\\qquad\\lambda\\odot x=x^{\\lambda}$',
    params: [S('x', 'x', 0.25, 4, 0.05, 2, 'a positive number'), S('y', 'y', 0.25, 4, 0.05, 1.5, 'another one'), S('k', 'λ', -2, 2, 0.1, 1, 'a scalar', {color: 'lambda'})],
    compute({x, y, k}) {
      const z = x ** k * y;
      const at = (v) => clamp(Math.log2(v), -5.6, 5.6);
      const row = (h, title, f, unit, mark) => [
        L([[-6, h], [6, h]], {c: 'muted', w: 1.2}),
        range(11).map((i) => [L([[i - 5, h - 0.12], [i - 5, h + 0.12]], {c: 'muted', w: 1}), T([i - 5, h - 0.5], plain(f(i - 5)), {size: 12, c: 'muted'})]),
        T([-5.8, h + 1.5], title, {anchor: 'start', size: 14, c: 'muted'}),
        T([0, h - 1], plain(unit), {size: 12}),
        [[x, 'x', 0.75], [y, 'y', 0.75], [z, 'd', 0.75]].map(([v, c]) => D([at(v), h], plain(mark(v)), {c, r: 5.5, at: [0, -1]})),
      ];
      return {
        panels: [blank('The same points, named in two ways', [-6.1, 6.1], [-4.2, 4.2], [row(1.6, 'positive numbers', (e) => (e < 0 ? `1/${2 ** -e}` : 2 ** e), 'the zero vector is 1', (v) => num(v)), row(-2.6, 'their logarithms, base 2', (e) => num(e), 'the zero vector is 0', (v) => num(Math.log2(v)))], {ratio: 1.45})],
        stats: [['(λ ⊙ x) ⊕ y', `${num(x ** k)} · ${num(y)} = ${num(z)}`], ['in logarithms', `${num(k * Math.log2(x))} + ${num(Math.log2(y))} = ${num(Math.log2(z))}`], ['zero vector', '1'], ['opposite of x', num(1 / x)]],
        note: 'All rules of a vector space hold here, although the zero vector is the number 1. The logarithm turns this space into the ordinary number line.',
      };
    },
  },
  subspaceTest: {
    title: 'Is it a subspace?',
    subtitle: 'Add two vectors of the blue set, or stretch one, and see if you leave the set',
    params: [{key: 'k', label: 'set', default: 0, options: SETS.map((s, value) => ({label: s.name, value}))}, {key: 'm', label: 'test', default: 0, options: opts('add u + w', 'stretch u')}, S('a', 'λ', -2, 2, 0.1, 1.5, 'only for stretching', {color: 'lambda'})],
    compute({k, a, m}) {
      const X = SETS[k];
      const r = m ? scale(X.u, a) : add(X.u, X.w);
      const ok = X.has(r);
      const all = X.zero && X.plus && X.times;
      return {
        panels: [PO('The set in blue', 4.2, [X.draw(), m ? [] : [dashTo(X.u, r), dashTo(X.w, r), arrow(X.w, 'w', 'w')], arrow(X.u, 'u', 'u'), arrow(r, m ? 'λu' : 'u + w', ok ? 'c' : 'b'), D(r, undefined, {c: ok ? 'c' : 'b', r: 5})])],
        stats: [['result is in the set', yes(ok)], ['contains 0', yes(X.zero)], ['closed under adding', yes(X.plus)], ['closed under stretching', yes(X.times)], ['subspace', yes(all)]],
        note: all ? 'You can never leave this set. It is a vector space inside the plane.' : 'This set is not a subspace. One way out is enough. Try both tests and different λ, and look for the orange arrow.',
      };
    },
  },
  sumOfSubspaces: {
    title: 'The sum of two lines',
    subtitle: 'Walk along the first line, then in the direction of the second',
    formula: '$U+W=\\{u+w: u\\in U,\\ w\\in W\\}$',
    params: [S('a', 'a', -2, 2, 0.1, 1.4, 'steps along U', {color: 'u'}), S('b', 'b', -2, 2, 0.1, 1.2, 'steps along W', {color: 'w'}), S('view', 'view', 0, 360, 2, 60, 'walk around it', DEG)],
    compute({a, b, view}) {
      const cam = cam3(view);
      const [p, q] = [[1, 0.3, 0.2], [-0.3, 0.8, 0.6]];
      const [u, w] = [v3.scale(p, a), v3.scale(q, b)];
      return {
        panels: [blank('Lines U and W in space', [-3, 3], [-2.7, 2.7], [axes3(cam), plane3(cam, p, q, 'd', {r: 2.1}), line3(cam, p, 'u', 2.6, {o: 0.6}), line3(cam, q, 'w', 2.6, {o: 0.6}), arrow3(cam, u, 'u', 'u'), arrow3(cam, w, '', 'w', {from: u}), T(cam.at(...v3.add(u, v3.scale(w, 0.5))), 'w', {c: 'w', push: 0.8}), arrow3(cam, v3.add(u, w), 'u + w', 'd')])],
        stats: [['u', vt(u)], ['w', vt(w)], ['u + w', vt(v3.add(u, w))]],
        note: 'All sums together fill the purple plane. It is the smallest subspace that contains both lines. The two lines alone are not a subspace.',
      };
    },
  },
  directSum: {
    title: 'Exactly one way to split',
    subtitle: 'Write v as u + w, with u on the line U and w on the line W',
    formula: '$V=U\\oplus W\\iff V=U+W\\text{ and }U\\cap W=\\{0\\}$',
    params: [S('t', 'angle between U and W', 10, 170, 5, 70, '', DEG), ...XY('v', 1.6, 2.2)],
    compute({t, vx, vy}) {
      const e = [1, 0];
      const f = pol(1, rad(t));
      const v = [vx, vy];
      const [a, b] = mv(inv2(cols(e, f)), v);
      const [u, w] = [scale(e, a), scale(f, b)];
      return {
        panels: [PO('V = the plane', 4.4, [through(e, {c: 'u', o: 0.5}), through(f, {c: 'w', o: 0.5}), dashTo(u, v, {c: 'w'}), dashTo(w, v, {c: 'u'}), arrow(u, 'u', 'u'), arrow(w, 'w', 'w'), arrow(v, 'v', 'v'), T([4, -0.35], 'U', {c: 'u'}), T(scale(f, 3.9), 'W', {c: 'w', push: rad(t) - 1.57})])],
        stats: [['u', vt(u)], ['w', vt(w)], ['u + w', vt(add(u, w))], ['other ways', 'none']],
        note: 'For each angle there is exactly one parallelogram with sides on U and W and with v at its tip. If the two lines were the same line, this would fail: most vectors would have no such sum, and 0 would have many.',
      };
    },
  },
  spanOfTwo: {
    title: 'Everything you can reach',
    subtitle: 'All combinations of two vectors',
    formula: '$\\mathrm{span}(v_1,v_2)=\\{a_1v_1+a_2v_2\\}$',
    params: [S('t', 'direction of v₂', 0, 180, 5, 75, 'at 15° and only there it is parallel to v₁', {...DEG, color: 'b'}), S('a', 'a₁', -3, 3, 0.1, 1.5, '', {color: 'a'}), S('b', 'a₂', -3, 3, 0.1, 1, '', {color: 'b'})],
    compute({t, a, b}) {
      const p = pol(1.2, rad(15));
      const q = pol(1.1, rad(t));
      const same = t === 15;
      const [x, y] = [scale(p, a), scale(q, b)];
      const r = add(x, y);
      return {
        panels: [PO('The plane', 4.8, [same ? through(p, {c: 'd', w: 6, o: 0.3}) : net(cols(p, q), {o: 0.3}), dashTo(x, r, {c: 'b'}), dashTo(y, r, {c: 'a'}), arrow(p, same ? '' : 'v₁', 'a'), arrow(q, same ? 'v₁, v₂' : 'v₂', 'b'), D(r, 'a₁v₁ + a₂v₂', {c: 'd', r: 5})])],
        stats: [['point', vt(r)], ['the span is', same ? 'only a line' : 'the whole plane'], ['independent', yes(!same)]],
        note: same ? 'Now v₂ is a multiple of v₁. It adds no new direction, so all combinations stay on one line.' : 'The directions are different. The skew grid covers the plane, so every point can be reached, and in only one way.',
      };
    },
  },
  dependence3D: {
    title: 'Does the third vector help?',
    subtitle: 'Two vectors span a plane. Lift the third one out of it',
    params: [S('h', 'h', -1.5, 1.5, 0.1, 0.8, 'height of v₃ above the plane', {color: 'd'}), S('view', 'view', 0, 360, 2, 60, 'walk around it', DEG)],
    compute({h, view}) {
      const cam = cam3(view, 26);
      const [p, q] = [[1.7, 0.2, 0], [0.3, 1.6, 0]];
      const base = v3.add(v3.scale(p, 0.5), v3.scale(q, 0.6));
      const r = v3.add(base, [0, 0, h]);
      const flat = Math.abs(h) < 0.05;
      return {
        panels: [blank('Space', [-2.9, 2.9], [-2.4, 2.6], [plane3(cam, p, q, 'a', {r: 2}), axes3(cam, 2.2), arrow3(cam, p, 'v₁', 'a'), arrow3(cam, q, 'v₂', 'b'), dashTo(cam.at(...base), cam.at(...r), {c: 'd'}), arrow3(cam, r, 'v₃', 'd')])],
        stats: [['v₃', vt(r)], ['independent', yes(!flat)], ['span of all three', flat ? 'a plane' : 'all of space'], ['relation', flat ? 'v₃ = 0.5v₁ + 0.6v₂' : 'none']],
        note: flat ? 'v₃ lies in the plane of the other two. You can leave it out, and the span stays the same.' : 'However small the height is, v₃ opens a new direction. Now the three vectors reach every point of space.',
      };
    },
  },
  exchange: {
    title: 'Trading vectors',
    subtitle: 'Put independent vectors into a spanning list, one at a time',
    params: [{key: 'k', label: 'independent list', default: 0, options: opts('x, y', 'x, y, z')}, S('s', 'step', 0, 3, 1, 1, 'one trade after the other')],
    compute({k, s}) {
      const X = TRADES[k];
      const n = Math.min(s, X.steps.length);
      const row = (i) => ['e₁', 'e₂', 'e₃'].map((w, j) => (j < i ? X.steps[j][0] : w));
      return {
        panels: [blank('Each row spans the whole space', [-0.2, 3.2], [3 - X.steps.length, 4.1], range(n + 1).map((i) => row(i).map((w, j) => [
          cell(j + 0.05, 3.08 - i, 0.9, 0.7, j < i ? 'd' : 'a', i === n ? 0.45 : 0.15),
          T([j + 0.5, 3.43 - i], plain(w), {size: 20}),
          i === j + 1 ? T([j + 0.5, 3.93 - i], '↓', {size: 14, c: 'd'}) : [],
        ])))],
        stats: [['given', X.say], ['last trade', n ? X.steps[n - 1][2] : 'none yet'], ['independent vectors', String(X.steps.length)], ['spanning vectors', '3']],
        note: 'Each trade keeps the length of the row, and the row still spans. The purple vectors never run out of partners. So an independent list is never longer than a spanning list.',
      };
    },
  },
  coordinates: {
    title: 'One vector, two descriptions',
    subtitle: 'The purple arrow stays. Only the grid behind it changes',
    formula: '$v=c_1v_1+c_2v_2$',
    params: [S('t', 'direction of v₁', -10, 60, 5, 20, '', {...DEG, color: 'a'}), S('s', 'direction of v₂', 75, 165, 5, 110, '', {...DEG, color: 'b'}), ...XY('v', 2.2, 1.8)],
    compute({t, s, vx, vy}) {
      const M = cols(pol(1.1, rad(t)), pol(1, rad(s)));
      const v = [vx, vy];
      const c = mv(inv2(M), v);
      const one = (title, N, [x, y], n1, n2) => PO(title, 3.6, [net(N, {o: 0.28}), dashTo(mv(N, [x, 0]), v, {c: 'b'}), dashTo(mv(N, [0, y]), v, {c: 'a'}), arrow(mv(N, [1, 0]), n1, 'a'), arrow(mv(N, [0, 1]), n2, 'b'), arrow(v, 'v', 'v')], {axes: false});
      return {
        panels: [one('Standard basis', eye(2), v, 'e₁', 'e₂'), one('Another basis', M, c, 'v₁', 'v₂')],
        stats: [['in the standard basis', vt(v)], ['in the other basis', vt(c)], ['c₁v₁ + c₂v₂', vt(mv(M, c))]],
        note: 'Both pairs of numbers describe the same arrow. A basis gives every vector exactly one address.',
      };
    },
  },
  polyBasis: {
    title: 'Three bases for one curve',
    subtitle: 'Polynomials of degree at most 3. The target curve never changes',
    formula: '$p=c_0q_0+c_1q_1+c_2q_2+c_3q_3$',
    params: [{key: 'k', label: 'basis', default: 0, options: POLY_BASES.map((b, value) => ({label: b.name, value}))}, S('t', 'pieces', 0, 4, 0.05, 4, 'add the four pieces one after the other', {color: 'd'})],
    compute({k, t}) {
      const B = POLY_BASES[k];
      const c = [[0.4, 5.2, -13, 8.6], NODES.map(cubic), [0.4, 0.4 + 5.2 / 3, 0.4 + 10.4 / 3 - 13 / 3, cubic(1)]][k];
      const part = (x) => c.reduce((s, a, j) => s + a * B.f(j, x) * clamp(t - j, 0, 1), 0);
      const view = k ? [-0.9, 2.3] : [-13, 10];
      return {
        panels: [
          P('The four pieces', [0, 1], view, range(4).map((j) => graph((x) => c[j] * B.f(j, x), 0, 1, {c: tone(j), w: 2.2, o: t > j ? 1 : 0.25})), {ratio: 1}),
          P('Their sum', [0, 1], view, [graph(cubic, 0, 1, {c: 'd', w: 6, o: 0.25}), graph(part, 0, 1, {c: 'd', w: 2.4})], {ratio: 1}),
        ],
        stats: range(4).map((j) => [`coefficient of ${B.names[j]}`, num(c[j])]),
        note: `${['With powers of x, large pieces cancel each other.', 'In this basis the four coefficients are simply the values of p at 0, ⅓, ⅔ and 1.', 'Drawing programs use these pieces: the coefficients are the heights of four control points.'][k]} Each basis has four members, because the space has dimension 4.`,
      };
    },
  },
  dimSum: {
    title: 'Counting directions',
    subtitle: 'Two subspaces of space, their sum and their intersection',
    formula: '$\\dim(U+W)=\\dim U+\\dim W-\\dim(U\\cap W)$',
    params: [{key: 'k', label: 'U and W', default: 0, options: PAIRS.map((s, value) => ({label: s[0], value}))}, S('view', 'view', 0, 360, 2, 50, 'walk around it', DEG)],
    compute({k, view}) {
      const cam = cam3(view, 24);
      const [, X, Y] = PAIRS[k];
      const show = (B, c) => (B.length === 2 ? plane3(cam, B[0], B[1], c, {r: 1.9}) : line3(cam, B[0], c, 2.5, {w: 3}));
      const [a, b, s] = [X.length, Y.length, rank([...X, ...Y])];
      const meet = a + b - s;
      const cut = meet !== 1 ? null : b === 1 ? Y[0] : v3.cross(v3.cross(...X), v3.cross(...Y));
      return {
        panels: [blank('Space', [-3, 3], [-2.6, 2.6], [axes3(cam), show(X, 'u'), show(Y, 'w'), cut ? line3(cam, cut, 'd', 2.2, {w: 4}) : [], T([-2.6, 2.25], 'U', {c: 'u', size: 17}), T([-2.2, 2.25], 'W', {c: 'w', size: 17})])],
        stats: [['dim U', String(a)], ['dim W', String(b)], ['dim (U ∩ W)', String(meet)], ['dim (U + W)', `${a} + ${b} − ${meet} = ${s}`], ['direct sum', yes(meet === 0)]],
        note: meet ? 'The common directions belong to both U and W. Adding the two dimensions counts them twice, so subtract them once.' : 'U and W share only the zero vector, so nothing is counted twice. The sum is direct.',
      };
    },
  },
};
export {XY};
