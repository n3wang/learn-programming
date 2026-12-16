/** Chapters 4 and 5: polynomials, invariant lines, eigenvalues, triangular and diagonal matrices. */
import * as C from '../complexExplorer/cx';
import {L, D, T, F, P, PO, S, arc, graph, DEG} from '../complexExplorer/draw';
import {clamp} from '../complexExplorer/geom';
import {yes, tone, plain} from '../groupExplorer/shapes';
import {num, vt, sumText, opts, arrow, net, cols, det2, inv2, mv, mm, mpow, morph, rot, tileOf, through, dashTo, matrixAt, blank, eig2, eye, diag, norm} from './lin';

const {add, scale, range, rad, pol, lerp, O} = C;

const EIG = [
  {name: 'stretch', M: [[2, 1], [1, 2]]},
  {name: 'shear', M: [[1, 1], [0, 1]]},
  {name: 'turn', M: rot(rad(50))},
  {name: 'flatten', M: [[1, 0.5], [0.5, 0.25]]},
  {name: 'flip', M: [[0.6, 0.8], [0.8, -0.6]]},
];
/** Coefficients of det(z − M), highest power first, for complex entries (Faddeev–LeVerrier). */
export function charPoly(M) {
  const n = M.length;
  const id = range(n).map((i) => range(n).map((j) => (i === j ? [1, 0] : O)));
  const mul = (X, Y) => X.map((r) => range(n).map((j) => r.reduce((s, x, k) => add(s, C.mul(x, Y[k][j])), O)));
  const c = [[1, 0]];
  let X = id;
  for (let k = 1; k <= n; k++) {
    const Y = mul(M, X);
    const t = scale(range(n).reduce((s, i) => add(s, Y[i][i]), O), -1 / k);
    c.push(t);
    X = Y.map((r, i) => r.map((x, j) => (i === j ? add(x, t) : x)));
  }
  return c;
}
/** All roots of a complex polynomial (Durand–Kerner). */
export function rootsOf(c) {
  const n = c.length - 1;
  let z = range(n).map((k) => C.ipow([0.4, 0.9], k));
  const at = (x) => c.reduce((s, a) => add(C.mul(s, x), a), O);
  for (let it = 0; it < 300; it++) {
    z = z.map((x, i) => C.sub(x, C.div(at(x), z.reduce((p, y, j) => (j === i ? p : C.mul(p, C.sub(x, y))), [1, 0]))));
  }
  return z;
}
const NODES = [-3, -1, 1, 3];
const lagrange = (ys) => (x) => ys.reduce((s, y, k) => s + y * NODES.reduce((p, n, j) => (j === k ? p : (p * (x - n)) / (NODES[k] - n)), 1), 0);
const cpx = ([a, b]) => (Math.abs(b) < 0.005 ? num(a) : `${num(a)} ${b < 0 ? '−' : '+'} ${num(Math.abs(b)) === '1' ? '' : num(Math.abs(b))}i`);
const spokes = (M, e, o = {}) => e.vectors.map((u, i) => through(u, {c: i ? 'delta' : 'lambda', w: 3, o: 0.45, ...o}));

export const L5 = {
  rootFactor: {
    title: 'A root means a factor',
    subtitle: 'Divide p(x) by x − c. The remainder is the height p(c)',
    formula: '$p(x)=(x-c)\\,q(x)+p(c)$',
    params: [S('c', 'c', -3, 3, 0.1, 1.5), S('k', 'lift', -4, 4, 0.2, 0, 'moves the whole curve up or down', {color: 'p'})],
    compute({c, k}) {
      // p = x³/2 − x² − 5x/2 + 3 + k, by Horner's rule
      const a = [0.5, -1, -2.5, 3 + k];
      const q = [a[0], a[1] + a[0] * c];
      q.push(a[2] + q[1] * c);
      const r = a[3] + q[2] * c;
      const f = (x) => ((a[0] * x + a[1]) * x + a[2]) * x + a[3];
      const g = (x) => (q[0] * x + q[1]) * x + q[2];
      return {
        panels: [P('p in blue, q in green', [-4, 4], [-9, 9], [graph(f, -4, 4, {c: 'a', w: 2.6}), graph(g, -4, 4, {c: 'c', w: 1.8}), L([[c, 0], [c, f(c)]], {c: 'b', w: 3}), D([c, f(c)], 'p(c)', {c: 'b', r: 5, at: [0.8, f(c) < 0 ? 1 : -1]}), D([c, 0], undefined, {c: 'cee', r: 4})], {ratio: 1.2})],
        stats: [['p(x)', sumText([[a[0], 'x³'], [a[1], 'x²'], [a[2], 'x'], [a[3]]])], ['q(x)', sumText([[q[0], 'x²'], [q[1], 'x'], [q[2]]])], ['remainder p(c)', num(r)], ['x − c is a factor', yes(Math.abs(r) < 0.005)]],
        note: Math.abs(r) < 0.005 ? 'c is a root of p. The orange bar is gone, so p is exactly (x − c)·q.' : 'Move c until the orange bar has length 0. With lift 0 this happens at 1, 3 and −2.',
      };
    },
  },
  rootPairs: {
    title: 'Where the roots go',
    subtitle: 'Lift a parabola off the axis. Its two roots meet, and then leave the real line',
    formula: '$z^2+bz+c=0$',
    params: [S('b', 'b', -4, 4, 0.1, -2), S('c', 'c', -4, 6, 0.1, 2)],
    compute({b, c}) {
      const q = b * b - 4 * c;
      const w = C.sqrt([q, 0]);
      const z = [1, -1].map((s) => scale(add([-b, 0], scale(w, s)), 0.5));
      return {
        panels: [P('The graph over the real numbers', [-4, 4], [-6, 10], [graph((x) => x * x + b * x + c, -4, 4, {c: 'a', w: 2.6}), q >= 0 ? z.map((r) => D([r[0], 0], undefined, {c: 'd', r: 5})) : []], {ratio: 0.95}), PO('The roots in the complex plane', 4.8, [q < 0 ? L([[-b / 2, -9], [-b / 2, 9]], {c: 'muted', w: 1, dash: 1}) : [], z.map((r, i) => D(r, i && Math.abs(q) < 0.01 ? undefined : `z${'₁₂'[i]}`, {c: 'd', r: 5, at: [1, r[1] > 0 ? -1 : r[1] < 0 ? 1 : i ? 1 : -1]}))], {imaginary: true})],
        stats: [['b² − 4c', num(q)], ['roots', z.map(cpx).join(' and ')]],
        note: q < -0.005 ? 'The graph misses the axis, so there is no real root. But in the complex plane there are still two, in mirror positions.' : q > 0.005 ? 'Two real roots. Increase c to push them together.' : 'Both roots have met. We count this root twice.',
      };
    },
  },
  interpolation: {
    title: 'Four heights, one cubic',
    subtitle: 'Choose a height at each of four places',
    formula: '$p\\in\\mathcal P_3(\\mathbb R),\\qquad p(-3),\\,p(-1),\\,p(1),\\,p(3)\\text{ given}$',
    params: NODES.map((n, i) => S(`y${i}`, `height at ${num(n)}`, -3, 3, 0.1, [-1, 1.5, -0.5, 2][i], '', {color: tone(i)})),
    compute(v) {
      const ys = range(4).map((i) => v[`y${i}`]);
      const p = lagrange(ys);
      const d = range(4).map((k) => p(k));
      const c3 = (d[3] - 3 * d[2] + 3 * d[1] - d[0]) / 6;
      const c2 = (d[2] - 2 * d[1] + d[0]) / 2 - 3 * c3;
      return {
        panels: [P('The only cubic through the four points', [-4, 4], [-5, 5], [NODES.map((n) => L([[n, -9], [n, 9]], {c: 'muted', w: 1, dash: 1})), graph(p, -4, 4, {c: 'ink', w: 2.4}), ys.map((y, i) => D([NODES[i], y], undefined, {c: tone(i), r: 6}))], {ratio: 1.25})],
        stats: [['p(x)', sumText([[c3, 'x³'], [c2, 'x²'], [d[1] - d[0] - c2 - c3, 'x'], [d[0]]], 3)]],
        note: 'A second cubic through the same points cannot exist: the difference would have four roots, but degree at most 3. So “take the four heights” is an isomorphism from the cubics to lists of four numbers.',
      };
    },
  },
  eigenHunt: {
    title: 'Hunting eigenvectors',
    subtitle: 'Turn v until Tv points along the same line',
    formula: '$Tv=\\lambda v,\\qquad v\\ne0$',
    params: [{key: 'k', label: 'T', default: 0, options: EIG.map((m, value) => ({label: m.name, value}))}, S('t', 'direction of v', 0, 360, 1, 20, '', {...DEG, color: 'v'})],
    compute({k, t}) {
      const M = EIG[k].M;
      const e = eig2(M);
      const v = pol(1, rad(t));
      const w = mv(M, v);
      const hit = Math.abs(det2(cols(v, w))) < 0.02;
      return {
        panels: [PO('v on the unit circle', 3.2, [L(arc(O, 1, 0, 2 * Math.PI, 72), {c: 'muted', w: 1}), L(range(72).map((i) => mv(M, pol(1, (i * Math.PI) / 36))), {c: 'd', w: 1, closed: true, dash: 1}), hit ? through(v, {c: 'c', w: 6, o: 0.35}) : [], arrow(w, 'Tv', hit ? 'c' : 'd'), arrow(v, 'v', 'v')])],
        stats: [['v', vt(v)], ['Tv', vt(w)], ['same line', hit ? `yes: λ ≈ ${num(v[0] * w[0] + v[1] * w[1])}` : 'no'], ['eigenvalues', e.real ? e.values.map((x) => num(x)).join(', ') : 'no real ones']],
        note: ['Two lines survive: one is stretched by 3, the other does not change at all.', 'Only the horizontal line survives. A shear has one eigenvalue and just one line of eigenvectors.', 'Every vector is turned by 50°, so no line survives. Over the complex numbers there are two eigenvalues, e^(±50°i).', 'One line is stretched by 1.25. The line across it goes to 0, so its eigenvalue is 0.', 'A mirror keeps its own line (λ = 1) and reverses the line across it (λ = −1).'][k],
      };
    },
  },
  minPoly: {
    title: 'The list v, Tv, T²v',
    subtitle: 'In a plane the third vector is always a mix of the first two',
    formula: '$T^2v=t\\,Tv-d\\,v\\quad\\Rightarrow\\quad(T^2-tT+dI)v=0$',
    params: [S('t', 't', -1.5, 1.5, 0.1, 1.2, 'coefficient of Tv'), S('d', 'd', -1.2, 1.2, 0.1, 0.8, 'minus the coefficient of v'), S('g', 'direction of v', 0, 360, 5, 20, '', {...DEG, color: 'v'})],
    compute({t, d, g}) {
      const M = [[0, -d], [1, t]];
      const N = mm([[1.4, 0.2], [0, 1.2]], mm(M, inv2([[1.4, 0.2], [0, 1.2]])));
      const v = pol(1.6, rad(g));
      const [w, x] = [mv(N, v), mv(mm(N, N), v)];
      const r = C.sqrt([t * t - 4 * d, 0]);
      const z = [1, -1].map((s) => scale(add([t, 0], scale(r, s)), 0.5));
      return {
        panels: [PO('Follow v through T', 4, [dashTo(O, scale(w, t), {c: 'b', w: 2}), dashTo(scale(w, t), x, {c: 'v', w: 2}), arrow(v, 'v', 'v'), arrow(w, 'Tv', 'b'), arrow(x, 'T²v', 'c')])],
        stats: [['t·Tv − d·v', vt(add(scale(w, t), scale(v, -d)))], ['T²v', vt(x)], ['minimal polynomial', `z²${sumText([[-t, 'z'], [d]]) === '0' ? '' : ` ${sumText([[-t, 'z'], [d]]).replace(/^−/, '− ').replace(/^(?!−)/, '+ ')}`}`], ['its zeros = eigenvalues', z.map(cpx).join(', ')]],
        note: 'The dashed path goes t steps along Tv and then −d steps along v. It ends at T²v for every direction of v. So the same polynomial kills every vector.',
      };
    },
  },
  triangular: {
    title: 'Upper-triangular: the corner does the sliding',
    subtitle: 'The eigenvalues stand on the diagonal',
    formula: '$T e_1=\\lambda e_1,\\qquad T e_2=b\\,e_1+\\mu e_2$',
    params: [S('l', 'λ', -2, 2, 0.1, 1.5, 'first diagonal entry', {color: 'lambda'}), S('m', 'μ', -2, 2, 0.1, 0.8, 'second diagonal entry', {color: 'b'}), S('b', 'b', -2, 2, 0.1, 1, 'the entry above the diagonal')],
    compute({l, m, b}) {
      const M = [[l, b], [0, m]];
      const e = eig2(M);
      return {
        panels: [PO('The plane after T', 3.6, [net(M), tileOf(M), e.scalar ? [] : [through([1, 0], {c: 'lambda', w: 4, o: 0.4}), Math.abs(l - m) < 0.01 ? [] : through([b, m - l], {c: 'b', w: 4, o: 0.4})], arrow(mv(M, [1, 0]), 'Te₁', 'a'), arrow(mv(M, [0, 1]), 'Te₂', 'b')]), blank('Its matrix', [-0.6, 2.9], [-1.8, 1.9], [matrixAt(M, 0.15, 1.1, {size: 24, w: 1, h: 1, paint: (i, j) => (i === j ? [i ? 'b' : 'lambda', 0.35] : j ? ['bb', 0.2] : ['ink', 0.02])})])],
        stats: [['eigenvalues', l === m ? num(l) : `${num(l)} and ${num(m)}`], ['eigenvector for λ', '(1, 0)'], ['eigenvector for μ', l === m ? (b ? 'none beside (1, 0)' : 'every vector') : vt([b, m - l])], ['invertible', yes(l !== 0 && m !== 0)]],
        note: 'The line of e₁ never turns, and b only slides things along it. So b changes the second eigenvector, but not the eigenvalues. Set μ = λ and watch the second line fall onto the first.',
      };
    },
  },
  diagonalSteps: {
    title: 'Three easy steps instead of one hard one',
    subtitle: 'Go to the eigenvectors, stretch, and come back',
    formula: '$A=CDC^{-1}$',
    params: [S('s', 'step', 0, 3, 0.02, 3, 'C⁻¹, then D, then C', {color: 'ink'}), S('l', 'λ', -1.5, 2, 0.1, 1.6, 'first eigenvalue', {color: 'lambda'}), S('m', 'μ', -1.5, 2, 0.1, 0.5, 'second eigenvalue', {color: 'b'})],
    compute({s, l, m}) {
      const Cm = cols(pol(1, rad(25)), pol(1, rad(105)));
      const Dm = diag([l, m]);
      const R = inv2(Cm);
      const [x, y, z] = [0, 1, 2].map((k) => clamp(s - k, 0, 1));
      const A = mm(Cm, mm(Dm, R));
      const X = mm(morph(Cm, z), mm(morph(Dm, y), morph(R, x)));
      const e = [mv(X, pol(1.3, rad(25))), mv(X, pol(1.3, rad(105)))];
      return {
        panels: [PO('The plane so far', 3.4, [net(X, {o: 0.3}), tileOf(X), through(e[0], {c: 'lambda', o: 0.35, w: 4}), through(e[1], {c: 'b', o: 0.35, w: 4}), arrow(e[0], undefined, 'lambda'), arrow(e[1], undefined, 'b')])],
        stats: [['now', ['ready', 'C⁻¹: put the eigenvectors on the axes', 'D: stretch along the axes', 'C: put the eigenvectors back'][Math.ceil(s)]], ['A', A.map((r) => r.map((v) => num(v)).join('  ')).join(' ; ')]],
        note: 'In the middle step only a diagonal matrix works, and that is easy to understand. The full move looks complicated only because we watch it from the wrong grid.',
      };
    },
  },
  powers: {
    title: 'Fibonacci by eigenvalues',
    subtitle: 'Each step turns (a, b) into (b, a + b)',
    formula: '$F_n=\\frac{1}{\\sqrt5}\\left(\\varphi^n-\\psi^n\\right)$',
    params: [S('n', 'n', 0, 12, 1, 5, 'steps'), {key: 'k', label: 'start', default: 0, options: opts('(0, 1)', '(2, 1)', 'along ψ')}],
    compute({n, k}) {
      const M = [[0, 1], [1, 1]];
      const psi = (1 - Math.sqrt(5)) / 2;
      const s = [[0, 1], [2, 1], [1, psi]][k];
      const pts = range(n + 1).map((i) => mv(mpow(M, i), s));
      const last = pts[n];
      const r = Math.max(2, ...last.map(Math.abs)) * 1.15;
      return {
        panels: [PO('The last step, zoomed to fit', r, [through([1, (1 + Math.sqrt(5)) / 2], {c: 'lambda', w: 4, o: 0.4}, O, 4 * r), through([1, psi], {c: 'b', w: 4, o: 0.4}, O, 4 * r), L(pts, {c: 'muted', w: 1}), pts.map((p) => D(p, undefined, {c: 'd', r: 3.5})), arrow(last, '', 'd')])],
        stats: [[`after ${n} steps`, vt(last, 3)], ['second entry ÷ first entry', Math.abs(last[0]) < 1e-9 ? '–' : num(last[1] / last[0], 5)], ['eigenvalues', '1.618… and −0.618…']],
        note: k === 2 ? 'This start lies on the eigenline of ψ = −0.618…, so it flips and shrinks and never leaves the line.' : 'The part along ψ shrinks with each step, and the part along φ grows. So the points settle on the φ line, and the ratio tends to the golden number 1.618…',
      };
    },
  },
  gershgorin: {
    title: 'Eigenvalues live in discs',
    subtitle: 'Centres are the diagonal entries. Each radius adds up the rest of its row',
    formula: '$|z-A_{j,j}|\\le\\sum_{k\\ne j}|A_{j,k}|$',
    params: [S('s', 's', 0, 1, 0.01, 0.6, 'turn up all entries off the diagonal')],
    compute({s}) {
      const M = [[[3, 1], [0.9, 0], [0, 0.8]], [[-0.7, 0.3], [-2, 1.5], [0.8, 0]], [[0.5, 0], [-0.9, 0.6], [0, -2.4]]];
      const X = M.map((r, i) => r.map((x, j) => (i === j ? x : scale(x, s))));
      const z = rootsOf(charPoly(X));
      const radii = X.map((r, i) => r.reduce((t, x, j) => (j === i ? t : t + C.abs(x)), 0));
      return {
        panels: [PO('The complex plane', 5, [radii.map((r, i) => [r > 0.01 ? F(arc(X[i][i], r, 0, 2 * Math.PI, 60), tone(i), {fo: 0.14}) : [], D(X[i][i], undefined, {c: tone(i), r: 3})]), z.map((w) => D(w, undefined, {c: 'lambda', r: 5, open: true}))], {imaginary: true})],
        stats: [['radii', radii.map((r) => num(r)).join(', ')], ['eigenvalues (rings)', z.map(cpx).join(';  ')]],
        note: 'At s = 0 the matrix is diagonal, and each ring sits on its centre. Then the rings drift away, but never out of the discs. So you can see roughly where eigenvalues are without computing them.',
      };
    },
  },
  commuting: {
    title: 'Same eigenvectors, so the order does not matter',
    subtitle: 'S and T each stretch along two perpendicular lines. Turn the lines of T',
    formula: '$ST=TS$',
    params: [S('g', 'angle between the lines of S and T', 0, 90, 5, 30, '', {unit: '°'}), S('t', 'direction of v', 0, 360, 5, 65, '', {...DEG, color: 'v'})],
    compute({g, t}) {
      const Q = rot(rad(g));
      const X = diag([1.6, 0.6]);
      const Y = mm(Q, mm(diag([0.5, 1.7]), inv2(Q)));
      const v = pol(1.7, rad(t));
      const [p, q] = [mv(X, mv(Y, v)), mv(Y, mv(X, v))];
      const gap = norm(add(p, scale(q, -1)));
      const all = g % 90 === 0;
      return {
        panels: [PO('Two orders', 3.6, [[0, 90].map((a) => [through(pol(1, rad(a)), {c: 'a', w: 3, o: 0.3}), through(pol(1, rad(a + g)), {c: 'b', w: 3, o: 0.3})]), L([O, v, mv(Y, v), p], {c: 'c', w: 1, dash: 1}), L([O, v, mv(X, v), q], {c: 'd', w: 1, dash: 1}), arrow(v, 'v', 'v'), arrow(p, gap < 0.03 ? 'STv = TSv' : 'STv', 'c'), gap < 0.03 ? [] : arrow(q, 'TSv', 'd')], {axes: false})],
        stats: [['STv', vt(p)], ['TSv', vt(q)], ['ST = TS', yes(all)]],
        note: all ? 'The lines of S (blue) and T (orange) are the same. In this basis both matrices are diagonal, and diagonal matrices always commute.' : 'Blue and orange lines are different, so the two orders end at different points for most v. At 0° and 90° the lines agree.',
      };
    },
  },
};
export {spokes, eye, lerp, plain, T, cpx};
