/** Chapter 1: isometries of the plane and of space. */
import {add, sub, mul, scale, conj, pol, lerp, abs, rad, range, f, O} from '../complexExplorer/cx';
import {L, A, D, T, F, P, PO, S, DEG, ANG, CIR, FLAG, camera, fit} from '../complexExplorer/draw';
import {v3, clamp, mirror} from '../complexExplorer/geom';
import {dihedral, cycleText, pmul} from './groups';
import {axis, flip, turn, gon, moveD, cornerPerm, tile, places, plain, ease, solid, spindle, solidOf, tablePanel, corner} from './shapes';

const PI = Math.PI;
const FIG = [[0, 0], [1.2, 0], [1.2, 0.35], [0.4, 0.35], [0.4, 0.75], [0.9, 0.75], [0.9, 1.1], [0.4, 1.1], [0.4, 1.7], [0, 1.7]];
const shape = (fn, c, o = {}) => F(FIG.map((z) => fn(scale(z, 0.8))), c, {fo: 0.25, w: 1.8, ...o});

const elements = (n, skip = false) => dihedral(n).names.map((label, value) => ({value, label})).slice(skip ? 1 : 0);

export const G1 = {
  fourMoves: {
    title: 'The four kinds of isometry',
    subtitle: 'Watch one F move: every distance inside it stays the same',
    fig: '1.2, 1.3 and 1.7',
    formula: '$d(f(P),f(Q))=d(P,Q)$',
    params: [
      {key: 'kind', label: 'movement', default: 0, options: [{value: 0, label: 'translation'}, {value: 1, label: 'rotation'}, {value: 2, label: 'reflection'}, {value: 3, label: 'glide reflection'}]},
      S('t', 't', 0, 1, 0.01, 1, 'how much of the movement is done'),
      S('w', 'angle', 0, 180, 5, 60, 'of the turn, or of the mirror line', {unit: '°'}),
    ],
    compute({kind, t, w}) {
      const s = ease(t);
      const al = rad(w);
      const v = pol(2.2, al);
      const base = (z) => add(z, [0.9, 0.5]);
      const mv = [
        (z, k) => add(z, scale(v, k)),
        (z, k) => turn(z, al * k),
        (z, k) => flip(z, al, k),
        (z, k) => add(flip(z, al, clamp(2 * k, 0, 1)), scale(v, clamp(2 * k - 1, 0, 1) * 0.8)),
      ][kind];
      const at = (k) => (z) => mv(base(z), k);
      const [p, q] = [FIG[7], FIG[1]].map((z) => scale(z, 0.8));
      const back = kind > 1 && s > (kind === 3 ? 0.25 : 0.5);
      const items = [
        kind === 0 ? A(O, v, {c: 'v', label: 'v'}) : [],
        kind === 1 ? [D(O, 'P', {at: [-1, -1]}), ANG(O, 0, al * s, 0.7, '', {c: 'dee'}), CIR(O, abs(base(p)), {w: 0.8, dash: 1})] : [],
        kind > 1 ? axis(al, 3.4, 'a', {c: 'aa'}) : [],
        kind === 3 ? A(O, scale(v, 0.8), {c: 'v', label: 'v'}) : [],
        shape(at(0), 'a'), shape(at(s), back ? 'b' : 'c'),
        L([at(0)(p), at(0)(q)], {c: 'a', dash: 1, w: 1.2}), L([at(s)(p), at(s)(q)], {c: back ? 'b' : 'c', dash: 1, w: 1.2}),
      ];
      const d = (k) => abs(sub(at(k)(p), at(k)(q)));
      return {
        panels: [PO('The plane', 4, items, {axes: false})],
        stats: [['dashed length before', f(d(0))], ['dashed length now', f(d(s))], ['orientation', kind > 1 ? 'reversed' : 'kept'], ['fixed points', ['none', 'one: P', 'the whole mirror', 'none'][kind]]],
        note: [
          'A translation pushes every point along the same arrow v.',
          'A rotation turns the plane about one fixed point P.',
          'A reflection turns the plane over about its mirror line. In between it passes through space, so the dashed length looks shorter for a moment. At the end it is back.',
          'A glide reflection flips over the mirror and then slides along it. Footprints in the snow follow this pattern.',
        ][kind],
      };
    },
  },
  triangleMoves: {
    title: 'The six isometries of the triangle',
    subtitle: 'Pick the wooden triangle up, move it, and put it back into its place',
    fig: '1.1',
    formula: '$D_3=\\{\\mathrm{id},d,d^2,s_a,s_b,s_c\\}$',
    params: [
      {key: 'g', label: 'movement', default: 1, options: [{value: 0, label: 'id'}, {value: 1, label: 'turn 120°'}, {value: 2, label: 'turn 240°'}, {value: 3, label: 'flip over a'}, {value: 4, label: 'flip over b'}, {value: 5, label: 'flip over c'}]},
      S('t', 't', 0, 1, 0.01, 1, 'how much of the movement is done'),
    ],
    compute({g, t}) {
      const pts = gon(3, 1);
      const m = moveD(3, g, ease(t));
      const p = cornerPerm(3, g);
      return {
        panels: [PO('Place (grey) and triangle', 1.6, [
          ['a', 'b', 'c'].map((s, k) => axis(PI / 2 + (PI * k) / 3 + (k ? PI : 0), 1.36, s, {c: ['aa', 'bb', 'cee'][k], w: g === 3 + k ? 2.4 : 1})),
          places(pts, 1.18), tile(pts, m.f, m.back),
        ], {axes: false})],
        stats: [['1 goes to place', String(p[0] + 1)], ['2 goes to place', String(p[1] + 1)], ['3 goes to place', String(p[2] + 1)], ['side on top', g > 2 ? 'orange (turned over)' : 'blue']],
        note: 'The grey numbers are painted on the table, the coloured ones on the triangle. Six results are possible, and no more: three choices for corner 1, then two for corner 2, and corner 3 has no choice left.',
      };
    },
  },
  squareGrid: {
    title: 'Movements of the square grid',
    subtitle: 'The grid is endless. Which movements put it back onto itself?',
    fig: '1.4',
    params: [
      {key: 'kind', label: 'movement', default: 1, options: [{value: 0, label: 'shift'}, {value: 1, label: 'turn about a corner'}, {value: 2, label: 'turn about a centre'}, {value: 3, label: 'turn about a side'}, {value: 4, label: 'diagonal mirror'}, {value: 5, label: 'glide'}]},
      S('t', 't', 0, 1, 0.01, 0.35, 'how much of the movement is done'),
    ],
    compute({kind, t}) {
      const s = ease(t);
      const mv = [
        (z) => add(z, [2 * s, s]),
        (z) => turn(z, (PI / 2) * s),
        (z) => turn(z, (PI / 2) * s, [0.5, 0.5]),
        (z) => turn(z, PI * s, [0.5, 0]),
        (z) => flip(z, PI / 4, s),
        (z) => add(flip(z, PI / 4, clamp(2 * s, 0, 1), [0.5, 0]), scale([0.5, 0.5], clamp(2 * s - 1, 0, 1))),
      ][kind];
      const N = 7;
      const lines = range(2 * N + 1).flatMap((i) => [[[i - N, -N], [i - N, N]], [[-N, i - N], [N, i - N]]]);
      const sq = [[0, 0], [1, 0], [1, 1], [0, 1]];
      const on = Math.abs(s) < 0.005 || s > 0.995;
      const c = [null, O, [0.5, 0.5], [0.5, 0]][kind];
      return {
        panels: [PO('Old grid (grey) and moved grid (blue)', 3.2, [
          {t: 'segs', segs: lines, c: 'muted', w: 1.2, o: 0.8},
          {t: 'segs', segs: lines.map((l) => l.map(mv)), c: 'a', w: 1.4, o: 0.8},
          F(sq, 'muted', {fo: 0.25}), F(sq.map(mv), 'b', {fo: 0.35}),
          kind === 4 ? axis(PI / 4, 4.4, '', {c: 'd'}) : [], kind === 5 ? axis(PI / 4, 4.4, '', {c: 'd'}, [0.5, 0]) : [],
          c ? D(c, undefined, {c: 'd', r: 5}) : [], kind === 0 ? A(O, [2 * s, s], {c: 'v', label: 'v'}) : [],
        ], {axes: false})],
        stats: [['grid lines match', on ? 'yes' : 'not yet'], ['smallest turn here', ['—', '90°', '90°', '180°', '—', '—'][kind]], ['orientation', kind > 3 ? 'reversed' : 'kept']],
        note: 'At the ends of the slider the two grids cover each other. In between they do not, so only special movements are symmetries of the grid. There are infinitely many of them.',
      };
    },
  },
  figurePermutation: {
    title: 'A movement as a permutation',
    subtitle: 'Number the corners and write down where each one goes',
    fig: '1.5 and 1.6',
    params: [
      {key: 'fig', label: 'figure', default: 1, options: [{value: 0, label: 'rhombus'}, {value: 1, label: 'square'}, {value: 2, label: 'pentagon'}]},
      S('k', 'movement number', 0, 9, 1, 1, 'runs through all the isometries of the figure'),
      S('t', 't', 0, 1, 0.01, 1, 'how much of the movement is done'),
    ],
    compute({fig, k, t}) {
      const n = fig === 2 ? 5 : 4;
      const ok = fig === 0 ? [0, 2, 4, 6] : range(2 * n);
      const g = ok[k % ok.length];
      const sq = fig === 0 ? (z) => [z[0] * 1.7, z[1] * 0.75] : (z) => z;
      const ax = fig === 1 ? PI / 4 : PI / 2;
      const pts = gon(n, 1, ax).map(sq);
      const m = fig === 0 && g >= n ? {f: (z) => flip(z, g === 4 ? PI / 2 : 0, ease(t)), back: t > 0.5} : moveD(n, g, ease(t), ax);
      const p = cornerPerm(n, g);
      const ring = n === 5 ? 0.55 : 0.5;
      const at = range(n).map((j) => corner(n, j, ring, PI / 2));
      return {
        panels: [
          PO('The figure', fig === 0 ? 2.1 : 1.5, [places(pts, fig === 0 ? 1.15 : 1.2), tile(pts, m.f, m.back)], {axes: false}),
          PO('Where each number goes', 0.85, [
            p.map((q, j) => {
              if (q === j) return CIR(scale(at[j], 1.22), 0.1, {c: 'd', w: 1.6});
              const [z, w] = [at[j], at[q]];
              const u = scale(sub(w, z), 0.1 / abs(sub(w, z)));
              const bow = p[q] === j ? 0.2 : 0;
              const b = add(lerp(z, w, 0.5), scale(mul(sub(w, z), [0, 1]), bow));
              const path = range(15).map((i) => { const s = i / 14; return add(scale(add(z, u), (1 - s) ** 2), scale(b, 2 * s * (1 - s)), scale(sub(w, u), s * s)); });
              return L(path, {c: 'd', w: 2, head: true});
            }),
            at.map((z, j) => [D(z, undefined, {r: 10, open: true}), T(z, plain(j + 1), {size: 13})]),
          ], {axes: false}),
        ],
        stats: [['cycle notation', cycleText(p)], ['isometries of this figure', String(ok.length)], ['this is a', g === 0 ? 'identity' : g < n ? 'rotation' : 'reflection']],
        note: 'In (1 2 3 4) each number goes to the next one, and the last goes back to the first. Numbers that stay are left out. If nothing moves, we write ().',
      };
    },
  },
  composeMoves: {
    title: 'One movement after another',
    subtitle: 'In g∘h the right one, h, comes first',
    fig: '1.1',
    formula: '$(g\\circ h)(x)=g(h(x))$',
    params: [
      {key: 'h', label: 'first: h', default: 3, options: elements(3), color: 'h'},
      {key: 'g', label: 'then: g', default: 4, options: elements(3), color: 'g'},
      S('t', 't', 0, 2, 0.01, 2, 'from 0 to 1 we do h, from 1 to 2 we do g'),
    ],
    compute({g, h, t}) {
      const G = dihedral(3);
      const pts = gon(3);
      const [m1, m2] = [moveD(3, h, ease(clamp(t, 0, 1))), moveD(3, g, ease(clamp(t - 1, 0, 1)))];
      const [p, q] = [cornerPerm(3, h), cornerPerm(3, g)];
      const r = G.table[g][h];
      const still = (k, name) => {
        const m = moveD(3, k);
        return [places(pts, 1.22), tile(pts, m.f, m.back)];
      };
      return {
        panels: [
          PO('h, then g', 1.6, [places(pts, 1.2), t < 1 && h >= 3 ? axis(PI / 2 + (PI * (h - 3)) / 3, 1.5, '', {c: 'h'}) : [], t >= 1 && g >= 3 ? axis(PI / 2 + (PI * (g - 3)) / 3, 1.5, '', {c: 'g'}) : [], tile(pts, (z) => m2.f(m1.f(z)), m1.back !== m2.back)], {axes: false}),
          PO(`One single movement: ${G.names[r]}`, 1.6, still(r), {axes: false}),
        ],
        stats: [['h', `${G.names[h]} = ${cycleText(p)}`], ['g', `${G.names[g]} = ${cycleText(q)}`], ['g∘h', `${G.names[r]} = ${cycleText(pmul(q, p))}`], ['h∘g', G.names[G.table[h][g]]]],
        note: g && h && r !== G.table[h][g] ? 'Compare the last two numbers: g∘h and h∘g are different movements. The order matters.' : 'For this pair the order makes no difference. Try two flips, or a flip and a turn.',
      };
    },
  },
  twoMirrors: {
    title: 'Two mirrors make a turn or a shift',
    subtitle: 'Reflect in b, then in a, and compare the start with the end',
    fig: '1.7 and 2.2',
    formula: '$s_a\\circ s_b$: turn by $2\\alpha$, or shift by twice the gap',
    params: [
      {key: 'kind', label: 'mirrors', default: 0, options: [{value: 0, label: 'crossing'}, {value: 1, label: 'parallel'}]},
      S('al', 'α', 5, 90, 1, 35, 'angle from b to a (crossing mirrors)', {unit: '°'}),
      S('gap', 'gap', 0.2, 2, 0.05, 1.2, 'distance from b to a (parallel mirrors)'),
      S('t', 't', 0, 2, 0.01, 2, 'first the flip in b, then the flip in a'),
    ],
    compute({kind, al, gap, t}) {
      const [t1, t2] = [ease(clamp(t, 0, 1)), ease(clamp(t - 1, 0, 1))];
      const base = kind ? (z) => add(scale(z, 0.8), [-1.9, -0.6]) : (z) => add(mul(scale(z, 0.8), pol(1, -0.5)), [1.5, -0.9]);
      const [b1, b2] = kind ? [PI / 2, PI / 2] : [0, rad(al)];
      const [c1, c2] = kind ? [[-0.6, 0], [-0.6 + gap, 0]] : [O, O];
      const r1 = (z, k) => flip(z, b1, k, c1);
      const r2 = (z, k) => flip(z, b2, k, c2);
      const now = (z) => r2(r1(base(z), t1), t2);
      const tip = scale(FIG[8], 0.8);
      const [s0, s1, s2] = [base(tip), r1(base(tip), 1), r2(r1(base(tip), 1), 1)];
      return {
        panels: [PO('The plane', 3.2, [
          axis(b1, 2.65, 'b', {c: 'bb', w: 1.8}, c1), axis(b2, 2.65, 'a', {c: 'aa', w: 1.8}, c2),
          kind ? [] : [CIR(O, abs(s0), {w: 0.9, dash: 1}), ANG(O, 0, rad(al), 0.8, 'α')],
          shape((z) => base(z), 'a'), t > 1 ? shape((z) => r1(base(z), 1), 'muted', {fo: 0.1}) : [],
          shape(now, t1 > 0.5 !== t2 > 0.5 ? 'b' : 'c'),
          t === 2 ? (kind ? A(s0, s2, {c: 'd', label: '2 · gap'}) : [L([s0, O, s2], {c: 'd', w: 1, dash: 1}), ANG(O, Math.atan2(s0[1], s0[0]), Math.atan2(s0[1], s0[0]) + 2 * rad(al), 1.15, '2α', {c: 'd'})]) : [],
        ], {axes: false})],
        stats: kind ? [['gap', f(gap)], ['shift', f(2 * gap)], ['in the other order', 'the same shift backwards']] : [['α', `${al}°`], ['turn', `${2 * al}°`], ['in the other order', `turn by −${2 * al}°`]],
        note: kind ? 'Two parallel mirrors: each point moves straight across, by twice the gap. The result does not depend on where the F started.' : 'Two crossing mirrors: the crossing point stays, and everything turns about it by twice the angle between the mirrors. At 90° both orders give the same half turn.',
      };
    },
  },
  threeMirrors: {
    title: 'Never more than three mirrors',
    subtitle: 'Carry one triangle onto another with at most three reflections',
    params: [
      S('x', 'x', -2, 2.4, 0.05, 1.6, 'where the target triangle stands'),
      S('y', 'y', -2, 2, 0.05, 0.9, 'where the target triangle stands'),
      S('w', 'turn', 0, 360, 5, 70, 'of the target triangle', DEG),
      {key: 'fl', label: 'target', default: 1, options: [{value: 0, label: 'as it is'}, {value: 1, label: 'turned over'}]},
      S('n', 'steps', 0, 3, 1, 3, 'number of reflections done'),
    ],
    compute({x, y, w, fl, n}) {
      const tri = FLAG.map((z) => add(scale(z, 1.8), [-2.6, -2]));
      const to = (z) => add(mul(fl ? conj(add(z, [2.6, 2])) : add(z, [2.6, 2]), pol(1, rad(w))), [x, y]);
      const goal = tri.map(to);
      const stages = [tri];
      const lines = [];
      for (let k = 0; k < 3; k++) {
        const cur = stages[stages.length - 1];
        if (abs(sub(cur[k], goal[k])) < 1e-6) continue;
        const m = scale(add(cur[k], goal[k]), 0.5);
        const u = mul(sub(goal[k], cur[k]), [0, 1]);
        lines.push({m, a: Math.atan2(u[1], u[0]), k});
        stages.push(cur.map((z) => mirror(z, m, add(m, u))));
      }
      const used = lines.length;
      const s = Math.min(n, used);
      return {
        panels: [PO('Match A, then B, then C', 3.8, [
          F(goal, 'muted', {fo: 0.3, w: 1.6}), goal.map((z, i) => abs(sub(z, stages[s][i])) > 1e-6 && T(z, `${'ABC'[i]}′`, {push: Math.atan2(z[1] - (goal[0][1] + goal[1][1] + goal[2][1]) / 3, z[0] - (goal[0][0] + goal[1][0] + goal[2][0]) / 3), c: 'muted', size: 13})),
          stages.slice(0, s + 1).map((st, i) => F(st, i % 2 ? 'b' : 'a', {fo: i === s ? 0.35 : 0.08, w: i === s ? 2 : 1})),
          lines.slice(0, s).map((l, i) => axis(l.a, 5, '', {c: ['aa', 'bb', 'cee'][i], w: i === s - 1 ? 2 : 1}, l.m)),
          stages[s].map((z, i) => D(z, plain('ABC'[i]), {c: 'ink', r: 3, at: [z[0] - stages[s][(i + 1) % 3][0], z[1] - stages[s][(i + 1) % 3][1]]})),
        ], {axes: false})],
        stats: [['reflections needed', String(used)], ['corners in place', String(stages[s].filter((z, i) => abs(sub(z, goal[i])) < 1e-6).length)], ['orientation', fl ? 'reversed (odd number)' : 'kept (even number)']],
        note: 'Each mirror halves the way from a corner to its target. The corners that are already in place lie on the new mirror, so they stay. After three steps all three fit, and then the whole plane fits.',
      };
    },
  },
  tableD3: {
    title: 'The multiplication table of Dₙ',
    subtitle: 'Row g, column h: the entry is g∘h',
    formula: '$g\\circ h$: first $h$, then $g$',
    params: [
      S('n', 'n', 2, 6, 1, 3, 'sides of the polygon'),
      S('g', 'g', 0, 11, 1, 4, 'row'),
      S('h', 'h', 0, 11, 1, 1, 'column'),
    ],
    compute({n, g, h}) {
      const G = dihedral(n);
      const [r, c] = [g % G.n, h % G.n];
      const x = G.table[r][c];
      const pts = gon(Math.max(n, 3));
      return {
        panels: [tablePanel(`D${'₀₁₂₃₄₅₆'[n]}`, G, {paint: (_, __, p) => [p < n ? 'a' : 'b', p % n === 0 ? 0.42 : 0.12 + (0.3 * (p % n)) / n], row: r, col: c})],
        stats: [['g', G.names[r]], ['h', G.names[c]], ['g∘h', G.names[x]], ['h∘g', G.names[G.table[c][r]]]],
        note: 'Blue entries are rotations, orange ones are reflections. The table falls into four blocks: two equal kinds give a rotation, two different kinds give a reflection.',
      };
    },
  },
  cubeTurns: {
    title: 'Turning a cube',
    subtitle: 'Three kinds of axis give all 24 rotations',
    fig: '1.8',
    params: [
      {key: 'kind', label: 'axis through', default: 1, options: [{value: 0, label: 'two faces'}, {value: 1, label: 'two corners'}, {value: 2, label: 'two edges'}]},
      S('i', 'which one', 1, 6, 1, 1, 'there are 3, 4 or 6 axes of this kind'),
      S('w', 'turn', 0, 360, 1, 120, '', DEG),
      S('yaw', 'view', 0, 360, 1, 25, 'walk around the cube', DEG),
    ],
    compute({kind, i, w, yaw}) {
      const cam = camera(rad(yaw), 0.42);
      const {V, N, edges} = solidOf('cube');
      const all = [N, V, edges.map(({a, b}) => v3.unit(v3.add(V[a], V[b])))][kind];
      const half = all.filter((u, j) => all.findIndex((x) => v3.dot(x, u) < -0.999) > j);
      const u = half[(i - 1) % half.length];
      const step = [90, 120, 180][kind];
      const fits = w % step === 0;
      const mv = (v) => v3.turn(v, u, rad(w));
      const p = fits ? V.map((v) => { const x = mv(v); return V.findIndex((y) => v3.dot(x, y) > 0.999); }) : null;
      return {
        panels: [PO('The cube', 1.75, [
          solid(cam, 'cube', {c: 'muted', fo: 0.03, w: 1}), spindle(cam, u, 1.6, {c: 'd'}, [0.58, 1, 0.82][kind]),
          solid(cam, 'cube', {f: mv, labels: range(8).map((k) => String(k + 1)), fo: 0.12}),
        ], {axes: false})],
        stats: [['smallest turn that fits', `${step}°`], ['cube is back in its place', fits ? 'yes' : 'no'], ['corners', p ? cycleText(p) : '—'], ['axes of this kind', String(half.length)]],
        note: `Count the rotations without repeats: 1 identity + 3 axes × 3 turns (faces) + 4 axes × 2 turns (corners) + 6 axes × 1 turn (edges) = 1 + 9 + 8 + 6 = 24.`,
      };
    },
  },
  cubeMirrors: {
    title: 'Mirrors and the point reflection',
    subtitle: 'The other 24 isometries of the cube turn it inside out',
    fig: '1.8',
    params: [
      {key: 'kind', label: 'movement', default: 0, options: [{value: 0, label: 'mirror between faces'}, {value: 1, label: 'mirror through edges'}, {value: 2, label: 'through the centre M'}, {value: 3, label: 'turn and mirror'}]},
      S('t', 't', 0, 1, 0.01, 1, 'how much of the movement is done'),
      S('yaw', 'view', 0, 360, 1, 25, 'walk around the cube', DEG),
    ],
    compute({kind, t, yaw}) {
      const cam = camera(rad(yaw), 0.42);
      const {V} = solidOf('cube');
      const s = ease(t);
      const u = [[1, 0, 0], v3.unit([1, 1, 0]), [1, 0, 0], [0, 0, 1]][kind];
      const press = (v, k) => v3.add(v, v3.scale(u, -(1 - Math.cos(PI * k)) * v3.dot(v, u)));
      const mv = (k) => [
        (v) => press(v, k), (v) => press(v, k), (v) => v3.scale(v, 1 - 2 * k),
        (v) => press(v3.turn(v, u, (PI / 2) * clamp(2 * k, 0, 1)), clamp(2 * k - 1, 0, 1)),
      ][kind];
      const p = V.map((v) => { const x = mv(1)(v); return V.findIndex((y) => v3.dot(x, y) > 0.999); });
      const w = kind === 1 ? v3.unit([1, -1, 0]) : kind === 3 ? [1, 0, 0] : [0, 1, 0];
      const z = kind === 3 ? [0, 1, 0] : [0, 0, 1];
      const size = kind === 1 ? [0.95, 0.75] : [0.78, 0.78];
      const plate = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => cam.at(...v3.add(v3.scale(w, a * size[0]), v3.scale(z, b * size[1]))));
      return {
        panels: [PO('The cube', 1.5, [
          solid(cam, 'cube', {c: 'muted', fo: 0.02, w: 1}), kind === 2 ? D(O, 'M', {c: 'M', at: [1, 1]}) : F(plate, 'aa', {fo: 0.16, w: 1.4}),
          kind === 3 ? spindle(cam, u, 1.3, {}, 0.58) : [],
          solid(cam, 'cube', {f: mv(s), c: s > 0.5 ? 'b' : 'a', labels: range(8).map((k) => String(k + 1))}),
        ], {axes: false})],
        stats: [['corners', cycleText(p)], ['rotations in space', '24'], ['with mirrors', '48'], ['orientation', 'reversed']],
        note: ['Three mirrors lie halfway between opposite faces.', 'Six mirrors contain two opposite edges.', 'The point reflection sends each point to the opposite side of M, at the same distance. It is the same as a half turn about any axis through M, followed by the mirror at right angles to this axis.', 'A quarter turn followed by the mirror across its axis moves every corner. It is neither a rotation nor a reflection.'][kind],
      };
    },
  },
};
