/** Chapter 7, second half: regular decompositions of the sphere, and counting orbits. */
import {add, scale, pol, rad, range, f, TAU} from '../complexExplorer/cx';
import {L, D, T, F, P, PO, S, DEG, camera} from '../complexExplorer/draw';
import {toSphere, v3} from '../complexExplorer/geom';
import {cyclesOf, sup, memo} from './groups';
import {plain, tone, cell, solid, spindle, solidOf, symmetriesOf, act3, tiling, tilingItems, go, cornerPerm, dots} from './shapes';

const PI = Math.PI;
const TYPES = [[3, 3], [4, 3], [3, 4], [5, 3], [3, 5], [6, 2], [2, 6]];
const TYPE_NAMES = ['(3, 3) tetrahedron', '(4, 3) cube', '(3, 4) octahedron', '(5, 3) dodecahedron', '(3, 5) icosahedron', '(6, 2) two hexagons', '(2, 6) six slices'];

/** Different necklaces: one colouring from each orbit. */
const necklacesOf = memo((n, k, flips) => {
  const G = range(flips ? 2 * n : n).map((g) => cornerPerm(n, g));
  const seen = new Set();
  const out = [];
  for (let c = 0; c < k ** n; c++) {
    if (seen.has(c)) continue;
    const beads = range(n).map((j) => Math.floor(c / k ** j) % k);
    for (const p of G) seen.add(p.reduce((s, x, j) => s + beads[j] * k ** x, 0));
    out.push(beads);
  }
  return out;
});
const BEADS = ['a', 'b', 'c'];
const CUBE_TURNS = [
  {label: 'no turn', count: 1, pick: (s) => s.order === 1},
  {label: 'quarter turn, axis through faces', count: 6, pick: (s) => s.order === 4},
  {label: 'half turn, axis through faces', count: 3, pick: (s) => s.order === 2 && Math.max(...s.axis.map(Math.abs)) > 0.99},
  {label: 'third of a turn, axis through corners', count: 8, pick: (s) => s.order === 3},
  {label: 'half turn, axis through edges', count: 6, pick: (s) => s.order === 2 && Math.max(...s.axis.map(Math.abs)) < 0.99},
];

export const G7B = {
  sphereTiling: {
    title: 'A map of the group on a ball',
    subtitle: 'Regular decompositions of the sphere, cut into fundamental triangles',
    fig: '7.4 – 7.6',
    formula: '$(s_as_b)^p=(s_bs_c)^q=(s_as_c)^2=1$',
    params: [
      {key: 'k', label: 'type (p, q)', color: 'ink', default: 4, options: TYPE_NAMES.map((label, value) => ({value, label}))},
      S('i', 'triangle', 0, 119, 1, 9, 'one triangle for each element of the group'), S('yaw', 'view', 0, 360, 1, 200, 'walk around it', DEG), S('tilt', 'tilt', -80, 80, 1, 25, '', {unit: '°'}),
    ],
    compute({k, i, yaw, tilt}) {
      const [p, q] = TYPES[k];
      const X = tiling(p, q);
      const cam = camera(rad(yaw), rad(tilt));
      const N = X.tiles.length;
      const me = i % N;
      const t = X.tiles[me];
      const spot = (g, c) => { const s = cam.see(toSphere(go(g, X.heart))); return s.depth < 0 ? D(s.p, undefined, {c, r: 4}) : []; };
      return {
        panels: [PO(`${N} triangles on the sphere`, 1.1, [
          L(range(97).map((j) => pol(1, (TAU * j) / 96)), {c: 'muted', w: 1}),
          tilingItems(X, {cam, w: 3, thin: 0.6, paint: (x, j) => (j === 0 ? ['d', 0.85] : j === me ? ['c', 0.85] : [x.f ? 'b' : 'a', 0.2])}), spot(X.tiles[0].g, 'paper'), me ? spot(t.g, 'paper') : [],
        ], {axes: false})],
        stats: [['order of the group', String(N)], ['word of the triangle', t.word ? t.word.split('').join(' ') : 'id'], ['corners − edges + faces', `${N / (2 * q)} − ${N / 4} + ${N / (2 * p)} = 2`], ['angles of a triangle', `${f(180 / p, 1)}° + ${f(180 / q, 1)}° + 90° = ${f(180 / p + 180 / q + 90, 1)}°`]],
        note: 'The thick lines are the sides of the regular polygons. Purple is the triangle of the identity, green the chosen one (turn the ball if you do not see them). Type (p, q) and type (q, p) have the same group.',
      };
    },
  },
  whichGeometry: {
    title: 'Sphere, plane or hyperbolic plane?',
    subtitle: 'Regular p-gons, q at each corner: the angles decide where this is possible',
    formula: '$\\frac1p+\\frac1q\\ \\gtreqless\\ \\frac12$',
    params: [S('p', 'p', 3, 10, 1, 5, 'sides of each polygon'), S('q', 'q', 3, 10, 1, 4, 'polygons at each corner')],
    compute({p, q}) {
      const kind = (a, b) => Math.sign(Math.round((1 / a + 1 / b - 0.5) * 1e6));
      const C = {1: 'c', 0: 'b', '-1': 'a'};
      const sum = 180 / p + 180 / q + 90;
      const bar = [180 / p, 180 / q, 90];
      const k = kind(p, q);
      return {
        panels: [
          P('Green: sphere, orange: plane, blue: hyperbolic', [2, 11], [2, 11], range(8).map((i) => range(8).map((j) => {
            const [a, b] = [i + 3, j + 3];
            const on = a === p && b === q;
            return [cell(i + 3, j + 3, 1, 1, C[kind(a, b)], on ? 0.95 : 0.35), T([i + 3.5, j + 3.5], plain(`${a},${b}`), {size: 12})];
          })).concat([range(8).map((i) => [T([i + 3.5, 2.5], plain(i + 3), {c: 'p'}), T([2.5, i + 3.5], plain(i + 3), {c: 'q'})]), L([[p, q], [p + 1, q], [p + 1, q + 1], [p, q + 1]], {closed: true, w: 3})]), {axes: false}),
          P('Angles of the fundamental triangle', [-5, 225], [-0.6, 1.8], [
            bar.map((x, i) => { const s = bar.slice(0, i).reduce((u, v) => u + v, 0); return [F([[s, 0], [s + x, 0], [s + x, 1], [s, 1]], ['p', 'q', 'muted'][i], {fo: 0.4}), T([s + x / 2, 0.5], `${f(x, 0)}°`, {size: 14})]; }),
            L([[180, -0.2], [180, 1.25]], {c: 'r', w: 2.2, dash: 1}), T([180, 1.5], '180°', {c: 'r'}),
          ], {axes: false, ratio: 1.4}),
        ],
        stats: [['angle sum', `${f(sum, 1)}°`], ['compared with 180°', k > 0 ? 'larger' : k ? 'smaller' : 'equal'], ['possible on', k > 0 ? 'the sphere' : k ? 'the hyperbolic plane' : 'the Euclidean plane'], ['group', k > 0 ? `finite, ${Math.round(720 / (sum - 180))} elements` : 'infinite']],
        note: 'On a sphere the angles of a triangle add up to more than 180°, in the plane to exactly 180°, in the hyperbolic plane to less. Only five pairs are green: they give the five Platonic solids. Infinitely many are blue.',
      };
    },
  },
  necklaces: {
    title: 'How many different necklaces?',
    subtitle: 'Two necklaces count as equal if a symmetry carries one to the other',
    formula: '$\\text{orbits}=\\frac1{|G|}\\sum_{g\\in G}|X^g|$',
    params: [
      S('n', 'n', 3, 7, 1, 4, 'beads'), S('k', 'colours', 2, 3, 1, 2), {key: 'flips', label: 'G consists of', color: 'ink', default: 0, options: [{value: 0, label: 'rotations only'}, {value: 1, label: 'rotations and flips'}]},
      S('i', 'g', 0, 13, 1, 2, 'look at one element'),
    ],
    compute({n, k, flips, i}) {
      const size = flips ? 2 * n : n;
      const g = i % size;
      const reps = necklacesOf(n, k, flips);
      const cyc = (x) => cyclesOf(cornerPerm(n, x));
      const shown = reps.slice(0, 48);
      const cols = Math.ceil(Math.sqrt(shown.length * 1.3));
      const rows = Math.ceil(shown.length / cols);
      const C = cyc(g);
      const at = (j, r = 1) => pol(r, PI / 2 + (TAU * (j + 1)) / n);
      const fixed = range(size).map((x) => k ** cyc(x).length);
      const G = {n, names: range(n).map((j) => String(j + 1))};
      return {
        panels: [
          P(reps.length > 48 ? 'The first 48 different necklaces' : 'All different necklaces', [-0.5, cols - 0.5], [-rows + 0.5, 0.5], shown.map((b, j) => {
            const m = [j % cols, -Math.floor(j / cols)];
            return [L(range(n).map((x) => add(m, at(x, 0.32))), {closed: true, c: 'muted', w: 1}), b.map((c, x) => D(add(m, at(x, 0.32)), undefined, {c: BEADS[c], r: cols > 7 ? 2.8 : 4.6}))];
          }), {axes: false}),
          PO('Beads that g forces to be equal', 1.4, [
            C.map((c, j) => (c.length > 1 ? L(c.map((x) => at(x)), {closed: c.length > 2, c: tone(j + 3), w: 2}) : [])), dots(G, range(n).map((j) => at(j)), {c: (x) => tone(C.findIndex((c) => c.includes(x)) + 3), r: 8}),
          ], {axes: false}),
        ],
        stats: [['colourings fixed by g', `${k}${sup(C.length)} = ${k ** C.length}`], ['sum over all g', fixed.join(' + ')], ['divided by |G|', `${fixed.reduce((s, x) => s + x, 0)} / ${size} = ${reps.length}`], ['all colourings', String(k ** n)]],
        note: 'A colouring stays the same under g exactly when all beads of one cycle have the same colour. The number of necklaces is the average number of fixed colourings.',
      };
    },
  },
  cubeColours: {
    title: 'Painting the faces of a cube',
    subtitle: 'For each kind of turn, faces of one colour must be painted alike',
    formula: '$\\frac1{24}\\left(k^6+3k^4+12k^3+8k^2\\right)$',
    params: [{key: 'g', label: 'turn', default: 3, options: CUBE_TURNS.map((x, value) => ({value, label: x.label}))}, S('k', 'k', 1, 6, 1, 2, 'number of paints'), S('yaw', 'view', 0, 360, 1, 30, 'walk around the cube', DEG)],
    compute({g, k, yaw}) {
      const {N} = solidOf('cube');
      const turns = symmetriesOf('cube').filter((s) => s.det > 0);
      const cyc = (s) => cyclesOf(N.map((v) => { const w = act3(s.M)(v); return N.findIndex((u) => v3.dot(u, w) > 0.99); }));
      const s = turns.find(CUBE_TURNS[g].pick);
      const C = cyc(s);
      const cam = camera(rad(yaw), 0.45);
      const total = CUBE_TURNS.reduce((sum, x) => sum + x.count * k ** cyc(turns.find(x.pick)).length, 0);
      const inner = g === 3 ? 1 : g === 4 ? 0.816 : 0.577;
      return {
        panels: [PO('Faces that must have the same paint', 1.5, [solid(cam, 'cube', {faceTone: (j) => tone([0, 1, 2, 4, 5, 8][C.findIndex((c) => c.includes(j))])}), g ? spindle(cam, s.axis, 1.45, {}, inner) : []], {axes: false})],
        stats: [['turns of this kind', String(CUBE_TURNS[g].count)], ['cycles of faces', C.map((c) => c.length).sort((a, b) => b - a).join(' + ')], ['fixed paintings', `${k}${sup(C.length)} = ${k ** C.length}`], ['different cubes', `${total} / 24 = ${total / 24}`]],
        note: 'With two paints there are 64 ways to paint a cube that stands still, but only 10 really different cubes.',
      };
    },
  },
  squareOrbits: {
    title: 'Fixed points tell you the number of orbits',
    subtitle: 'The symmetries of the polygon act on its corners, its sides and its diagonals',
    params: [S('n', 'n', 3, 8, 1, 4, 'sides of the polygon'), {key: 'what', label: 'the set', default: 0, options: [{value: 0, label: 'corners'}, {value: 1, label: 'pairs of corners'}]}, S('i', 'g', 0, 15, 1, 5, 'an element of Dₙ')],
    compute({n, what, i}) {
      const perms = range(2 * n).map((g) => cornerPerm(n, g));
      const set = what ? range(n).flatMap((a) => range(a).map((b) => [b, a])) : range(n).map((a) => [a]);
      const key = (x) => [...x].sort((a, b) => a - b).join();
      const fixed = perms.map((p) => set.filter((x) => key(x.map((a) => p[a])) === key(x)));
      const g = i % (2 * n);
      const at = (j, r = 1) => pol(r, PI / 2 + (TAU * (j + 1)) / n);
      const orbits = new Set(set.map((x) => [...perms.map((p) => key(x.map((a) => p[a])))].sort()[0])).size;
      const [big, sum] = [Math.max(...fixed.map((x) => x.length)), fixed.reduce((s, x) => s + x.length, 0)];
      const ax = PI / 2 + (PI * (g - n)) / n;
      return {
        panels: [
          PO('Orange: what g leaves in place', 1.35, [
            L(range(n).map((j) => at(j)), {closed: true, w: 1.4}), what ? set.map(([a, b]) => L([at(a), at(b)], {c: 'muted', w: 0.9})) : [], what ? fixed[g].map(([a, b]) => L([at(a), at(b)], {c: 'b', w: 4})) : [],
            g >= n ? L([pol(-1.3, ax), pol(1.3, ax)], {c: 'd', w: 1.6, dash: 1}) : [], range(n).map((j) => [D(at(j), undefined, {c: !what && fixed[g].some((x) => x[0] === j) ? 'b' : 'ink', r: what ? 4 : 7}), T(scale(at(j), 1.18), plain(j + 1), {size: 14})]),
          ], {axes: false}),
          P('Number of fixed things for each element', [-0.6, 2 * n - 0.2], [-0.12 * big, big * 1.1], fixed.map((x, j) => [x.length ? cell(j - 0.4, 0, 0.8, x.length, j === g ? 'b' : 'a', j === g ? 0.8 : 0.4) : D([j, 0], undefined, {r: 2.5, c: j === g ? 'b' : 'a'}), x.length ? T([j, x.length + big * 0.05], plain(x.length), {size: 12}) : []]).concat([L([[-0.5, orbits], [2 * n - 0.4, orbits]], {c: 'd', w: 2, dash: 1})]), {axes: false, ratio: 1.4}),
        ],
        stats: [['sum of fixed things', String(sum)], ['divided by |G|', `${sum} / ${2 * n} = ${sum / (2 * n)}`], ['orbits', String(orbits)]],
        note: 'The dashed line is the average height of the bars. It is always a whole number: the number of orbits.',
      };
    },
  },
};
