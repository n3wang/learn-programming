/** Chapter 3: linear maps, null spaces, matrices, inverses, quotients, duality. */
import {add, sub, scale, range, rad, deg, pol, sample, O} from '../complexExplorer/cx';
import {L, A, D, T, F, P, PO, S, graph, DEG} from '../complexExplorer/draw';
import {v3, clamp} from '../complexExplorer/geom';
import {yes, tone, plain} from '../groupExplorer/shapes';
import {num, vt, sumText, opts, arrow, net, cols, det2, inv2, mv, mm, rot, morph, tileOf, through, dashTo, matrixAt, blank, cam3, axes3, arrow3, plane3, line3, eye, rank} from './lin';

const M4 = (a, b, c, d, r = 2) => [S('a', 'a', -r, r, 0.1, a), S('b', 'b', -r, r, 0.1, b), S('c', 'c', -r, r, 0.1, c), S('d', 'd', -r, r, 0.1, d)];

const MAPS = [
  {name: 'turn', f: (z) => mv(rot(rad(35)), z), linear: 1, say: 'A turn about 0 keeps parallelograms and keeps 0.'},
  {name: 'shear', f: ([x, y]) => [x + 0.8 * y, y], linear: 1, say: 'Straight lines stay straight and evenly spaced, and 0 stays in place.'},
  {name: 'flatten', f: ([x, y]) => [x, x / 2 + 0 * y], linear: 1, say: 'Many vectors land on the same spot, but the rule is still linear.'},
  {name: 'shift', f: ([x, y]) => [x + 1, y + 0.5], linear: 0, say: 'A shift moves 0. A linear map must send 0 to 0.'},
  {name: 'bend', f: ([x, y]) => [x, y + 0.22 * x * x], linear: 0, say: 'Straight lines become curved, so sums are not kept.'},
];
const FLATS = [
  {name: 'space → plane', M: (a, b) => [[1, 0, -a], [0, 1, -b]], r: 2},
  {name: 'space → line', M: (a, b) => [[1, b, -a], [0.5, b / 2, -a / 2]], r: 1},
  {name: 'everything → 0', M: () => [[0, 0, 0], [0, 0, 0]], r: 0},
];
const CR = [
  [[[1], [2], [-1]], [[1, 2, 0, -1]]],
  [[[1, 0], [2, 1], [-1, 1]], [[1, 2, 0, -1], [0, 1, 1, 2]]],
  [[[1, 0, 0], [2, 1, 0], [-1, 1, 1]], [[1, 2, 0, -1], [0, 1, 1, 2], [0, 0, 1, 1]]],
];
const PA = [[1, 2, 0], [0, 1, 3]];
const PB = [[2, 1], [1, 0], [0, 2]];
/** Level lines of φ(x, y) = ax + by at whole numbers; the zero line is thick. */
const levels = ([a, b], c, {n = 9, o = 0.6, text = true} = {}) => {
  const q = a * a + b * b;
  if (q < 0.02) return [];
  const dir = [-b, a];
  return range(2 * n + 1).map((i) => {
    const k = i - n;
    const p = [(a * k) / q, (b * k) / q];
    return [through(dir, {c, w: k ? 1.1 : 2.4, o: k ? o : 0.9}, p), text && Math.hypot(...p) < 3.4 ? T(add(p, [0.16, 0.22]), plain(num(k)), {c, size: 12}) : []];
  });
};

export const L3 = {
  linearMap: {
    title: 'A linear map moves the whole plane',
    subtitle: 'Choose where e₁ and e₂ go. Everything else has to follow',
    formula: '$T(xe_1+ye_2)=x\\,Te_1+y\\,Te_2$',
    params: [S('a', 'Te₁: first entry', -2, 2, 0.1, 1.2, '', {color: 'a'}), S('c', 'Te₁: second entry', -2, 2, 0.1, 0.5, '', {color: 'a'}), S('b', 'Te₂: first entry', -2, 2, 0.1, -0.6, '', {color: 'b'}), S('d', 'Te₂: second entry', -2, 2, 0.1, 1.1, '', {color: 'b'}), S('s', 'progress', 0, 1, 0.01, 1, 'from doing nothing to T', {color: 'ink'})],
    compute({a, b, c, d, s}) {
      const M = morph([[a, b], [c, d]], s);
      const v = [2, 1];
      const w = mv(M, v);
      return {
        panels: [PO('The plane after the move', 4, [net(M), tileOf(M), dashTo(mv(M, [2, 0]), w, {c: 'b'}), arrow(mv(M, [1, 0]), 'Te₁', 'a'), arrow(mv(M, [0, 1]), 'Te₂', 'b'), D(w, 'T(2, 1)', {c: 'd', r: 5})])],
        stats: [['Te₁', vt(mv(M, [1, 0]))], ['Te₂', vt(mv(M, [0, 1]))], ['T(2, 1) = 2Te₁ + Te₂', vt(w)]],
        note: 'The grid stays a grid: lines stay straight, parallel and evenly spaced, and 0 does not move. The purple point is always two blue steps and one orange step away.',
      };
    },
  },
  linearTest: {
    title: 'Linear or not?',
    subtitle: 'First add and then move, or first move and then add?',
    formula: '$T(u+v)\\overset{?}{=}Tu+Tv$',
    params: [{key: 'k', label: 'T', default: 0, options: MAPS.map((m, value) => ({label: m.name, value}))}, S('t', 'direction of v', 0, 360, 5, 80, '', {...DEG, color: 'v'})],
    compute({k, t}) {
      const X = MAPS[k];
      const u = [1.7, 0.3];
      const v = pol(1.4, rad(t));
      const [p, q, r] = [X.f(u), X.f(v), X.f(add(u, v))];
      const s = add(p, q);
      const curves = range(13).flatMap((i) => [sample((x) => X.f([x, i - 6]), -7, 7, 28), sample((y) => X.f([i - 6, y]), -7, 7, 28)]).map((pts) => L(pts, {c: 'muted', w: 0.8, o: 0.6}));
      const ok = Math.hypot(...sub(s, r)) < 0.03;
      return {
        panels: [
          PO('Before', 3.6, [net(eye(2), {c1: 'muted', c2: 'muted', o: 0.4, w: 0.8}), dashTo(u, add(u, v), {c: 'v'}), arrow(u, 'u', 'u'), arrow(v, 'v', 'v'), arrow(add(u, v), 'u + v', 'd')], {axes: false}),
          PO('After T', 3.6, [curves, D(O, undefined, {c: 'ink', r: 3}), arrow(p, 'Tu', 'u'), arrow(q, 'Tv', 'v'), ok ? [] : arrow(s, 'Tu + Tv', 'b'), arrow(r, 'T(u + v)', ok ? 'c' : 'd')], {axes: false}),
        ],
        stats: [['T(u + v)', vt(r)], ['Tu + Tv', vt(s)], ['T(0)', vt(X.f(O))], ['linear', yes(X.linear)]],
        note: X.say,
      };
    },
  },
  derivativeMap: {
    title: 'Differentiation is a linear map',
    subtitle: 'From polynomials of degree at most 3 to polynomials of degree at most 2',
    formula: '$D(p)=p\'$',
    params: [S('c1', 'c₁', -2, 2, 0.1, 1, 'number in front of x', {color: 'a'}), S('c2', 'c₂', -2, 2, 0.1, -0.5, 'number in front of x²', {color: 'b'}), S('c3', 'c₃', -2, 2, 0.1, 0.5, 'number in front of x³', {color: 'c'})],
    compute({c1, c2, c3}) {
      const p = (x) => 1 + c1 * x + c2 * x * x + c3 * x ** 3;
      const q = (x) => c1 + 2 * c2 * x + 3 * c3 * x * x;
      const c = [1, c1, c2, c3];
      const M = [[0, 1, 0, 0], [0, 0, 2, 0], [0, 0, 0, 3]];
      const col = (i, j) => (j ? [tone(j - 1), 0.25] : ['ink', 0.04]);
      return {
        panels: [
          P('p in blue, p′ in orange', [-2.2, 2.2], [-6, 6], [graph(p, -2.2, 2.2, {c: 'a', w: 2.4}), graph(q, -2.2, 2.2, {c: 'b', w: 2.4})], {ratio: 0.95}),
          blank('The same rule as a matrix', [-0.4, 8.4], [-2.6, 2.7], [matrixAt(M, 0, 1.5, {paint: col, label: 'D'}), matrixAt(c.map((x) => [x]), 4.6, 2, {w: 1.2, paint: (i) => col(0, i), label: 'p'}), T([6.4, 0], '=', {size: 18}), matrixAt(mv(M, c).map((x) => [x]), 7, 1.5, {w: 1.2, label: 'p′'})]),
        ],
        stats: [['p(x)', sumText([[1], [c1, 'x'], [c2, 'x²'], [c3, 'x³']])], ['p′(x)', sumText([[c1], [2 * c2, 'x'], [3 * c3, 'x²']])]],
        note: 'The derivative of a sum is the sum of the derivatives, so D is linear. D sends every constant to 0. And a polynomial of degree 2 always comes from one of degree 3.',
      };
    },
  },
  nullRange: {
    title: 'What is lost, what is reached',
    subtitle: 'All points on one green line land on the same point',
    formula: '$\\dim V=\\dim\\operatorname{null}T+\\dim\\operatorname{range}T$',
    params: [{key: 'k', label: 'T', default: 0, options: FLATS.map((m, value) => ({label: m.name, value}))}, S('a', 'a', -1.2, 1.2, 0.1, 0.6, 'tilts the null space'), S('h', 'h', -1.5, 1.5, 0.1, 0.8, 'slide v through the null space', {color: 'cee'}), S('view', 'view', 0, 360, 2, 140, 'walk around it', DEG)],
    compute({k, a, h, view}) {
      const X = FLATS[k];
      const M = X.M(a, 0.4);
      const cam = cam3(view);
      const dir = k === 0 ? [a, 0.4, 1] : [a, 0, 1];
      const v = v3.add([1.2, 0.7, 0], v3.scale(dir, h));
      const w = mv(M, v);
      const starts = [[1.2, 0.7, 0], [-1, 1, 0], [0.4, -1.2, 0]];
      const flat = k === 1 ? [dir, [-0.4, 1, 0]] : null;
      return {
        panels: [
          blank('V = space', [-2.9, 2.9], [-2.7, 2.7], [axes3(cam, 2.2), k === 0 ? [line3(cam, dir, 'c', 2.5, {w: 4}), starts.map((s, i) => line3(cam, dir, 'c', 2, {w: 1.2, o: 0.7, dash: i > 0}, s))] : k === 1 ? [plane3(cam, flat[0], flat[1], 'c', {r: 1.9, fo: 0.25}), plane3(cam, flat[0], flat[1], 'c', {r: 1.3, at: [1.48, 0, 0], fo: 0.08})] : [], arrow3(cam, v, 'v', 'v')]),
          P('W = plane', [-2.9, 2.9], [-2.7, 2.7], [k === 0 ? F([[-3, -3], [3, -3], [3, 3], [-3, 3]], 'b', {fo: 0.08, w: 0}) : k === 1 ? through([2, 1], {c: 'b', w: 5, o: 0.4}) : [], k ? [] : starts.map((s) => D(mv(M, s), undefined, {c: 'c', r: 4})), D(O, undefined, {c: 'c', r: 6}), arrow(w, 'Tv', 'v'), D(w, undefined, {c: 'v', r: 4})]),
        ],
        stats: [['Tv', vt(w)], ['dim null T (green)', String(3 - X.r)], ['dim range T (orange)', String(X.r)], ['sum', '3 = dim V']],
        note: ['The thick green line goes to 0. The thin lines are its shifted copies, and each one shrinks to one green point. One dimension is lost and two survive.', 'Now a whole plane is crushed to 0. Two dimensions are lost and one survives: the orange line.', 'Every vector goes to 0. Three dimensions are lost and none survives.'][k],
      };
    },
  },
  matrixProduct: {
    title: 'Row times column',
    subtitle: 'Each entry of AB comes from one row of A and one column of B',
    formula: '$(AB)_{j,k}=\\sum_{r}A_{j,r}B_{r,k}$',
    params: [S('j', 'j', 1, 2, 1, 1, 'row of A', {color: 'a'}), S('k', 'k', 1, 2, 1, 2, 'column of B', {color: 'b'}), S('x', 'A₁₁', -3, 3, 1, 1, 'change one entry of A', {color: 'a'})],
    compute({j, k, x}) {
      const X = PA.map((r) => [...r]);
      X[0][0] = x;
      const C = mm(X, PB);
      const [row, col] = [X[j - 1], PB.map((r) => r[k - 1])];
      return {
        panels: [blank('AB', [-0.5, 9.5], [-2.7, 2.7], [
          matrixAt(X, 0, 1, {paint: (i) => ['a', i === j - 1 ? 0.45 : 0.06], label: 'A', size: 18}), matrixAt(PB, 3.9, 1.5, {paint: (i, c) => ['b', c === k - 1 ? 0.45 : 0.06], label: 'B', size: 18}), T([6.6, 0], '=', {size: 20}), matrixAt(C, 7.3, 1, {paint: (i, c) => ['d', i === j - 1 && c === k - 1 ? 0.5 : 0.06], label: 'AB', size: 18}),
        ])],
        stats: [[`entry (${j}, ${k})`, `${row.map((r, i) => `${num(r)}·${num(col[i])}`).join(' + ')} = ${num(C[j - 1][k - 1])}`], ['sizes', '2×3 times 3×2 gives 2×2']],
        note: 'The row and the column must have the same length. This odd rule is chosen for one reason: the matrix of “first T, then S” is then the product of the matrices of S and T.',
      };
    },
  },
  orderMatters: {
    title: 'ST is not TS',
    subtitle: 'A turn and a shear, done in both orders',
    formula: '$(ST)v=S(Tv)$',
    params: [S('t', 'θ', -90, 90, 5, 40, 'S turns by this angle', {...DEG, color: 'theta'}), S('k', 'k', -2, 2, 0.1, 1, 'T shears by this amount'), S('s', 'progress', 0, 2, 0.02, 2, 'first move, then second move', {color: 'ink'})],
    compute({t, k, s}) {
      const turnBy = (u) => rot(rad(t) * u);
      const shear = (u) => [[1, k * u], [0, 1]];
      const [p, q] = [clamp(s, 0, 1), clamp(s - 1, 0, 1)];
      const one = (title, M, w) => PO(title, 3, [net(M, {o: 0.3}), tileOf(M, w), arrow(mv(M, [1, 0]), undefined, 'a'), arrow(mv(M, [0, 1]), undefined, 'b')], {axes: false});
      const [ST, TS] = [mm(turnBy(1), shear(1)), mm(shear(1), turnBy(1))];
      const same = Math.max(...ST.flat().map((x, i) => Math.abs(x - TS.flat()[i]))) < 1e-9;
      const text = (M) => `${M.map((r) => r.map((x) => num(x)).join('  ')).join(' ; ')}`;
      return {
        panels: [one('ST: shear, then turn', mm(turnBy(q), shear(p)), 'd'), one('TS: turn, then shear', mm(shear(q), turnBy(p)), 'c')],
        stats: [['matrix of ST', text(ST)], ['matrix of TS', text(TS)], ['equal', yes(same)]],
        note: 'ST means: first T, then S. Only in special cases do the two orders agree, for example when θ = 0 or k = 0.',
      };
    },
  },
  columnRow: {
    title: 'Column rank equals row rank',
    subtitle: 'Split a matrix into a few columns times a few rows',
    formula: '$A=CR$',
    params: [S('r', 'r', 1, 3, 1, 2, 'the rank'), S('j', 'column', 1, 4, 1, 2, 'look at one column of A', {color: 'b'})],
    compute({r, j}) {
      const [C, R] = CR[r - 1];
      const X = mm(C, R);
      const c = R.map((row) => row[j - 1]);
      return {
        panels: [blank('3×4 = 3×r times r×4', [-0.5, 11.9], [-2.3, 2.6], [
          matrixAt(X, 0, 1.5, {paint: (i, k) => ['b', k === j - 1 ? 0.45 : 0.05], label: 'A', size: 18}), T([4.6, 0], '=', {size: 20}),
          matrixAt(C, 5.2, 1.5, {paint: (i, k) => [tone(k === 1 ? 2 : k === 2 ? 3 : 0), 0.35], label: 'C', size: 18}),
          matrixAt(R, 5.2 + r + 0.5, r / 2, {paint: (i, k) => ['b', k === j - 1 ? 0.45 : 0.05], label: 'R', size: 18}),
        ])],
        stats: [[`column ${j} of A`, `= ${sumText(c.map((x, i) => [x, ['C₁', 'C₂', 'C₃'][i]]))}`], ['independent columns', String(rank(X))], ['independent rows', String(rank(X[0].map((_, k) => X.map((row) => row[k]))))]],
        note: 'Every column of A is a mix of the r columns of C. At the same time, every row of A is a mix of the r rows of R. So both ranks are at most r, and this works in both directions.',
      };
    },
  },
  inverse: {
    title: 'Doing and undoing',
    subtitle: 'T moves the plane, T⁻¹ moves it back',
    formula: '$T^{-1}T=I=TT^{-1}$',
    params: [...M4(1.5, 0.8, 0.3, 1.2), S('s', 'progress', 0, 2, 0.02, 1, 'do, then undo', {color: 'ink'})],
    compute({a, b, c, d, s}) {
      const M = [[a, b], [c, d]];
      const k = det2(M);
      const ok = Math.abs(k) > 0.02;
      const back = ok ? inv2(M) : null;
      const X = s <= 1 || !ok ? morph(M, Math.min(s, 1)) : mm(morph(back, s - 1), M);
      return {
        panels: [PO('The plane', 4, [net(X), tileOf(X), arrow(mv(X, [1, 0]), undefined, 'a'), arrow(mv(X, [0, 1]), undefined, 'b')])],
        stats: [['T', `${num(a)}  ${num(b)} ; ${num(c)}  ${num(d)}`], ['T⁻¹', ok ? back.map((r) => r.map((x) => num(x)).join('  ')).join(' ; ') : 'does not exist'], ['area of the tile', num(Math.abs(k))], ['invertible', yes(ok)]],
        note: ok ? 'No two points land on the same spot, and every spot is hit. So the move can be undone. The smaller the tile, the larger the numbers in T⁻¹.' : 'The plane is crushed to a line or a point. Different vectors land on the same spot, so nobody can tell where they came from.',
      };
    },
  },
  changeBasis: {
    title: 'One map, two matrices',
    subtitle: 'The map T stays. The basis, and with it the matrix, changes',
    formula: '$B=C^{-1}AC$',
    params: [S('t', 'direction of v₁', -80, 80, 5, 45, '', {...DEG, color: 'a'}), S('g', 'angle from v₁ to v₂', 30, 150, 5, 90, '', {...DEG, color: 'b'})],
    compute({t, g}) {
      const X = [[2, 1], [1, 2]];
      const C = cols(pol(1, rad(t)), pol(1, rad(t + g)));
      const B = mm(inv2(C), mm(X, C));
      const d = Math.abs(B[0][1]) + Math.abs(B[1][0]) < 1e-6;
      const p = [mv(C, [1, 0]), mv(C, [0, 1])];
      return {
        panels: [
          PO('v₁, v₂ and their images', 3.6, [net(C, {o: 0.25}), arrow(mv(X, p[0]), 'Tv₁', 'a', {o: 0.55}), arrow(mv(X, p[1]), 'Tv₂', 'b', {o: 0.55}), arrow(p[0], d ? undefined : 'v₁', 'a', {w: 3}), arrow(p[1], d ? undefined : 'v₂', 'b', {w: 3})]),
          blank('Matrices of the same T', [-0.7, 4.4], [-2.9, 3.2], [matrixAt(X, 0.4, 2.5, {w: 1.5, label: 'A: standard basis', size: 18}), matrixAt(B, 0.4, -0.6, {w: 1.5, label: 'B: basis v₁, v₂', size: 18, paint: (i, j) => [j ? 'b' : 'a', d && i !== j ? 0 : 0.25]})]),
        ],
        stats: [['Tv₁', sumText([[B[0][0], 'v₁'], [B[1][0], 'v₂']])], ['Tv₂', sumText([[B[0][1], 'v₁'], [B[1][1], 'v₂']])], ['only diagonal entries', yes(d)]],
        note: d ? 'In this basis the matrix is diagonal: T only stretches v₁ and v₂. Chapter 5 looks for such a basis on purpose.' : 'The columns of B say how Tv₁ and Tv₂ are built from v₁ and v₂. Try the directions 45° and −45° with a right angle between the two.',
      };
    },
  },
  quotient: {
    title: 'Lines become points',
    subtitle: 'The quotient space V/U: each line parallel to U counts as one thing',
    formula: '$(v+U)+(w+U)=(v+w)+U$',
    params: [S('t', 'direction of U', 20, 160, 5, 60, '', {...DEG, color: 'u'}), S('a', 'slide v', -2, 2, 0.1, 0.5, 'along its own line', {color: 'v'}), S('b', 'slide w', -2, 2, 0.1, -0.4, 'along its own line', {color: 'w'})],
    compute({t, a, b}) {
      const u = pol(1, rad(t));
      const hit = (z) => z[0] - (z[1] * u[0]) / u[1];
      const v = add([1, 0], scale(u, 1 + a));
      const w = add([-2.2, 0], scale(u, 1.4 + b));
      const s = add(v, w);
      const line = (z, c) => through(u, {c, w: 2}, z);
      return {
        panels: [PO('V = the plane', 4, [range(15).map((i) => through(u, {c: 'muted', w: 0.7, o: 0.6}, [i - 7, 0])), line(O, 'u'), line(v, 'v'), line(w, 'w'), line(s, 'd'), arrow(v, 'v', 'v'), arrow(w, 'w', 'w'), arrow(s, 'v + w', 'd'), [[O, 'u'], [v, 'v'], [w, 'w'], [s, 'd']].map(([z, c]) => D([hit(z), 0], undefined, {c, r: 5}))])],
        stats: [['v + U meets the axis at', num(hit(v))], ['w + U meets the axis at', num(hit(w))], ['(v + w) + U meets it at', num(hit(s))], ['dim V/U', '2 − 1 = 1']],
        note: 'Slide v and w: the arrows change, but the purple line stays. So lines can be added without knowing which point on them was used. Each line is fixed by one number, so V/U is a line.',
      };
    },
  },
  functional: {
    title: 'A functional is a ruler for vectors',
    subtitle: 'φ gives every vector a number. Lines show where this number is the same',
    formula: '$\\varphi(x,y)=ax+by$',
    params: [S('a', 'a', -2, 2, 0.1, 1), S('b', 'b', -2, 2, 0.1, 0.5), S('vx', 'v: first entry', -3, 3, 0.1, 2, '', {color: 'v'}), S('vy', 'v: second entry', -3, 3, 0.1, 1.4, '', {color: 'v'})],
    compute({a, b, vx, vy}) {
      const q = a * vx + b * vy;
      const flat = Math.hypot(a, b) < 0.15;
      return {
        panels: [PO('Where φ is …, −1, 0, 1, 2, …', 3.8, [levels([a, b], 'phi'), arrow([vx, vy], 'v', 'v')], {axes: false})],
        stats: [['φ(v)', `${num(a)}·${num(vx)} + ${num(b)}·${num(vy)} = ${num(q)}`], ['null space', flat ? 'the whole plane' : 'the thick line']],
        note: flat ? 'φ is (almost) zero, so its lines are too far apart to see.' : 'Count the lines that the arrow crosses: that is φ(v). Larger a and b push the lines closer together, and then the same arrow crosses more of them.',
      };
    },
  },
  dualBasis: {
    title: 'The dual basis reads off coordinates',
    subtitle: 'φ₁ counts steps of v₁, and φ₂ counts steps of v₂',
    formula: '$\\varphi_j(v_k)=\\begin{cases}1&j=k\\\\0&j\\ne k\\end{cases}$',
    params: [S('t', 'direction of v₁', -40, 40, 5, 10, '', {...DEG, color: 'a'}), S('s', 'direction of v₂', 60, 140, 5, 75, '', {...DEG, color: 'b'}), S('vx', 'v: first entry', -3, 3, 0.1, 2.2, '', {color: 'v'}), S('vy', 'v: second entry', -3, 3, 0.1, 1.6, '', {color: 'v'})],
    compute({t, s, vx, vy}) {
      const C = cols(pol(1.2, rad(t)), pol(1, rad(s)));
      const R = inv2(C);
      const v = [vx, vy];
      const c = mv(R, v);
      const one = (i, title, col) => PO(title, 3.2, [levels(R[i], col), arrow(mv(C, [1, 0]), 'v₁', 'a'), arrow(mv(C, [0, 1]), 'v₂', 'b'), arrow(v, 'v', 'v')], {axes: false});
      return {
        panels: [one(0, 'Lines of φ₁', 'a'), one(1, 'Lines of φ₂', 'b')],
        stats: [['φ₁', sumText([[R[0][0], 'x'], [R[0][1], 'y']])], ['φ₂', sumText([[R[1][0], 'x'], [R[1][1], 'y']])], ['φ₁(v), φ₂(v)', vt(c)], ['φ₁(v)v₁ + φ₂(v)v₂', vt(mv(C, c))]],
        note: 'The zero line of φ₁ runs along v₂, and the tip of v₁ lies on its line number 1. Turn only v₂: then φ₁ changes too, although v₁ did not move.',
      };
    },
  },
  dualMap: {
    title: 'The dual map works backwards',
    subtitle: 'Measure after the move, or pull the ruler back and measure before it',
    formula: '$T\'(\\varphi)=\\varphi\\circ T$',
    params: [S('k', 'shear', -1.5, 1.5, 0.1, 1, 'what T does'), S('t', 'direction of φ', 0, 180, 5, 30, '', {...DEG, color: 'phi'}), S('v', 'direction of v', 0, 360, 5, 60, '', {...DEG, color: 'v'})],
    compute({k, t, v: g}) {
      const M = [[1, k], [0, 1]];
      const f = pol(1, rad(t));
      const pulled = mv([[1, 0], [k, 1]], f);
      const v = pol(2, rad(g));
      const w = mv(M, v);
      const val = f[0] * w[0] + f[1] * w[1];
      return {
        panels: [PO('Before T: v and T′φ', 3.4, [levels(pulled, 'phi'), arrow(v, 'v', 'v')], {axes: false}), PO('After T: Tv and φ', 3.4, [levels(f, 'phi'), arrow(w, 'Tv', 'v')], {axes: false})],
        stats: [['(T′φ)(v)', num(pulled[0] * v[0] + pulled[1] * v[1])], ['φ(Tv)', num(val)], ['entries of φ', vt(f)], ['entries of T′φ', vt(pulled)]],
        note: 'Both arrows cross the same number of lines. T moves vectors from left to right, and T′ moves rulers from right to left. Its matrix is the transpose: rows and columns swapped.',
      };
    },
  },
};
export {M4, levels, deg};
