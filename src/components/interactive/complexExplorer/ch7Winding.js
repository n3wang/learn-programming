import * as C from './cx';
import {L, A, D, T, F, CIR, ANG, P, PO, arc, S, DEG, camera, surface, fit} from './draw';
import {mob, curves, patch, chevron, toSphere, onSphere, globe, spot, swap, hSeg, hCircle, hDist, cross, unit, sdiv} from './geom';
import {wind, gap, burst, loopLine, regionNumbers, loopPath, loopOptions} from './loops';

const {add, sub, mul, scale, conj, abs, arg, pol, rad, f, fz, fdeg, TAU, O} = C;

const XY = (x, y, what = 'p') => [S('x', `${what}: x`, -2.6, 2.6, 0.01, x), S('y', `${what}: y`, -2.4, 2.4, 0.01, y)];
const circle = (r, n = 240, c = O) => arc(c, r, 0, TAU, n);
const view = (pts, h = 1) => fit(pts, h, 1.15);
/** A small family of analytic maps of the unit disc into itself. */
const B = (z, k, a) => scale(mul(z, mob([[1, 0], a, conj(a), [1, 0]], z)), k);

export const CH7_WINDING = {
  windingNumber: {
    title: 'Winding numbers',
    subtitle: 'Stand at p and turn to keep facing the moving point',
    fig: '7.1 and 7.2',
    formula: '$\\nu(L,p)=\\text{net number of anticlockwise turns of }z-p\\text{ as }z\\text{ goes round }L$',
    params: [{key: 'k', label: 'loop', default: 4, options: loopOptions}, ...XY(0.7, 0.1), S('t', 'progress round the loop', 0, 1, 0.002, 0.6, '', {ms: 8000, loop: true})],
    compute({k, x, y, t}) {
      const path = loopPath(k);
      const p = [x, y];
      const i = Math.round(t * (path.length - 1));
      const v = wind(path, p);
      const a = C.unwrap(path, p);
      return {
        panels: [
          PO('The loop and its regions', 2.8, [
            F(path, 'a', {fo: 0.07, w: 0}),
            regionNumbers(path, 2.8, 9),
            loopLine(path, 'ink', 2),
            A(p, path[i], {c: 'b', w: 2.4}),
            D(p, 'p', {c: 'b', at: [-1, 0.6]}),
            D(path[i], 'z', {c: 'b'}),
          ], {axes: false}),
          P('Angle of the arrow, in turns', [-0.08, 1.1], [Math.min(-0.6, v - 0.6, ...a.map((q) => (q - a[0]) / TAU - 0.2)), Math.max(0.6, v + 0.6, ...a.map((q) => (q - a[0]) / TAU + 0.2))], [
            L(a.map((q, j) => [j / (a.length - 1), (q - a[0]) / TAU]), {c: 'muted', w: 1.2}),
            L(a.slice(0, i + 1).map((q, j) => [j / (a.length - 1), (q - a[0]) / TAU]), {c: 'b', w: 2.6}),
            D([1, v], f(v), {c: 'a', at: [0, -1]}),
          ], {ratio: 1}),
        ],
        stats: [['ν(L, p)', gap(path, p) < 0.04 ? '— (p is on L)' : f(v)], ['turned so far', `${f((a[i] - a[0]) / TAU)} turns`]],
        note: 'The number is the same for all points of a region. It changes only when p crosses the curve.',
      };
    },
  },

  crossingRule: {
    title: 'The crossing rule',
    subtitle: 'Walk away from p along any ray, and count the curve crossing your path',
    fig: '7.3 and 7.4',
    formula: '$\\nu=(\\text{crossings from right to left})-(\\text{crossings from left to right})$',
    params: [{key: 'k', label: 'loop', default: 4, options: loopOptions}, S('t', 'direction of the ray', 0, 360, 1, 20, 'The crossings change but the total does not.', DEG), ...XY(-0.4, 0.4)],
    compute({k, t, x, y}) {
      const path = loopPath(k);
      const p = [x, y];
      const u = pol(1, rad(t) + 1e-5);
      const hits = [];
      for (let j = 1; j < path.length; j++) {
        const [a, b] = [sub(path[j - 1], p), sub(path[j], p)];
        const [ha, hb] = [cross(u, a), cross(u, b)];
        if (ha > 0 === hb > 0) continue;
        const z = C.lerp(a, b, ha / (ha - hb));
        const along = z[0] * u[0] + z[1] * u[1];
        if (along > 0) hits.push({z: add(p, z), s: hb > ha ? 1 : -1, along});
      }
      hits.sort((a, b) => a.along - b.along);
      const plus = hits.filter((h) => h.s > 0).length;
      return {
        panels: [PO('Follow the ray outwards', 2.8, [
          F(path, 'a', {fo: 0.07, w: 0}),
          loopLine(path, 'ink', 2),
          A(p, add(p, scale(u, 5.6)), {c: 'muted', w: 1.8}),
          hits.map((h) => [D(h.z, '', {c: h.s > 0 ? 'a' : 'b', r: 8, open: true}), T(h.z, h.s > 0 ? '+' : '−', {c: h.s > 0 ? 'a' : 'b', size: 14})]),
          D(p, 'p', {at: [-1, 0.6]}),
        ], {axes: false})],
        stats: [['right to left (+)', f(plus)], ['left to right (−)', f(hits.length - plus)], ['total', f(2 * plus - hits.length)], ['ν by angles', f(wind(path, p))]],
        note: 'Far away ν = 0. Walking inwards, ν goes up by one each time the curve passes from your left to your right, so the totals must agree.',
      };
    },
  },

  hopfDegree: {
    title: 'Any loop can relax to a standard loop',
    subtitle: 'First pull it onto the unit circle, then even out its speed',
    fig: '7.5, 7.6 and 7.7',
    formula: '$\\Phi_t(\\theta)=\\Phi(\\theta)+t\\,[\\nu\\theta-\\Phi(\\theta)]$',
    params: [{key: 'k', label: 'loop', default: 2, options: loopOptions}, S('s', 'deformation', 0, 2, 0.01, 0.5, '0 to 1 pulls it onto the circle, and 1 to 2 evens it out.', {ms: 7000})],
    compute({k, s}) {
      const path = loopPath(k);
      const a = C.unwrap(path, O);
      const n = path.length - 1;
      const v = wind(path, O);
      const [s1, s2] = [Math.min(s, 1), Math.max(0, s - 1)];
      const ang = a.map((x, j) => x + s2 * (a[0] + (v * TAU * j) / n - x));
      // Spread overlapping turns very slightly so that they can be counted.
      const now = path.map((z, j) => pol((abs(z) + s1 * (1.6 - abs(z))) * (1 + 0.03 * s1 * Math.sin((TAU * j) / n)), ang[j]));
      const g = ang.map((x, j) => [j / n, (x - a[0]) / TAU]);
      const all = a.map((x) => (x - a[0]) / TAU);
      return {
        panels: [
          PO('The loop', 2.8, [CIR(O, 1.6, {dash: 1}), L(path, {c: 'muted', w: 1}), loopLine(now, 'a', 2.6), D(O, '0', {at: [-1, 1]})], {axes: false}),
          P('Φ, in turns', [-0.08, 1.1], [Math.min(-0.4, ...all) - 0.2, Math.max(0.4, ...all) + 0.2], [L([[0, 0], [1, v]], {c: 'muted', dash: 1}), L(g, {c: 'a', w: 2.6}), D([1, v], f(v), {at: [0, -1]})], {ratio: 1}),
        ],
        stats: [['ν at the start', f(v)], ['ν now', f(wind(now, O))]],
        note: 'The loop never touches 0 on the way, so ν cannot jump. Two loops can be deformed into each other without crossing 0 exactly when their winding numbers agree (Hopf).',
      };
    },
  },

  polynomialWinding: {
    title: 'Counting roots by counting turns',
    subtitle: 'The angles of the three arrows add up to the angle of f(z)',
    fig: '7.8',
    formula: '$f(z)=(z-a)(z-b)(z-c)\\;\\Rightarrow\\;\\arg f=\\alpha+\\beta+\\gamma$',
    params: [S('r', 'radius of Γ', 0.2, 3, 0.01, 1.5), S('t', 'position of z', 0, 360, 1, 60, '', DEG), S('c', '|c|', 0.3, 2.8, 0.01, 2)],
    compute({r, t, c}) {
      const roots = [[-0.7, 0.2], [0.4, -0.7], pol(c, 0.45)];
      const g = (z) => roots.reduce((w, q) => mul(w, sub(z, q)), [1, 0]);
      const G = circle(r);
      const z = pol(r, rad(t));
      const im = G.map(g);
      const inside = roots.filter((q) => abs(q) < r).length;
      const [x, y] = view(im, 1);
      return {
        panels: [
          PO('z-plane', 3.2, [loopLine(G, 'a'), roots.map((q, k) => [A(q, z, {c: 'bcd'[k], w: 1.8}), D(q, 'abc'[k], {c: 'bcd'[k], open: abs(q) >= r, at: [-1, 1]})]), D(z, 'z')]),
          P('w-plane', x, y, [loopLine(im, 'a'), A(O, g(z), {w: 2.2}), D(g(z), 'f(z)'), D(O, '', {r: 3})]),
        ],
        stats: [['roots inside Γ', f(inside)], ['ν(f(Γ), 0)', f(wind(im, O))], ['f(z)', fz(g(z))]],
        note: 'The arrow from a root inside Γ makes one full turn. The arrow from a root outside only swings back and forth.',
      };
    },
  },

  mergingRoots: {
    title: 'Two roots that merge still count as two',
    subtitle: 'The graph appears to lose a root. The winding number does not',
    fig: '7.9 and 7.10',
    formula: '$f(z)=(z-a)(z-b)(z-c),\\quad b\\to a$',
    params: [S('e', 'distance between a and b', 0, 1.2, 0.005, 0.8), S('r', 'radius of the loop round a', 0.1, 1.1, 0.01, 0.95)],
    compute({e, r}) {
      const [a, b, c] = [0.8, 0.8 + e, 2.8];
      const g = (z) => mul(mul(sub(z, [a, 0]), sub(z, [b, 0])), sub(z, [c, 0]));
      const G = circle(r, 240, [a, 0]);
      const im = G.map(g);
      const [x, y] = view([...im, O], 0.05);
      return {
        panels: [
          P('Real graph y = f(x)', [0, 3.4], [-2, 2], [L(C.sample((s) => [s, g([s, 0])[0]], 0.1, 3.4, 160), {c: 'b', w: 2.4}), [a, b, c].map((q, k) => D([q, 0], 'abc'[k], {open: true, at: [0, k === 1 ? 1 : -1]}))], {ratio: 1.2}),
          P('z-plane', [-0.4, 3.2], [-1.8, 1.8], [loopLine(G, 'a'), [a, b, c].map((q, k) => D([q, 0], 'abc'[k], {c: k < 2 ? 'b' : 'ink', at: [k ? 1 : -1, 1]}))]),
          P('Image of the loop', x, y, [loopLine(im, 'a'), D(O, '0', {r: 3})]),
        ],
        stats: [['different roots inside', f(e < 0.002 ? 1 : e < r ? 2 : 1)], ['ν(f(Γ), 0)', f(wind(im, O))]],
        note: 'When b reaches a the graph only touches the axis, but the image of the loop still goes round 0 twice. That is why a is called a root of multiplicity 2.',
      };
    },
  },

  splitLoop: {
    title: 'Cut one loop into several',
    subtitle: 'Pinch Γ between the p-points: the winding number is shared out among them',
    fig: '7.11',
    formula: '$\\nu[f(\\Gamma),p]=\\sum_j \\nu[f(\\Gamma_j),p]=\\sum_j\\nu(a_j)$',
    params: [S('s', 'pinch', 0, 1, 0.01, 0.55, '', {ms: 5000}), S('m', 'multiplicity of b', 1, 4, 1, 2)],
    compute({s, m}) {
      const R = [[-2, 0], [0, 0], [2, 0]];
      const g = (z) => mul(mul(sub(z, R[0]), C.ipow(z, m)), sub(z, R[2]));
      const h = (x) => {
        const oval = 1.5 * Math.sqrt(Math.max(0, 1 - (x / 3) ** 2));
        const lobes = Math.abs(Math.cos((Math.PI * x) / 2)) ** 0.6 * 0.85;
        return (1 - s) * oval + s * Math.min(oval, lobes);
      };
      const top = C.sample((x) => [x, h(x)], 3, -3, 180);
      const G = [...top, ...C.sample((x) => [x, -h(x)], -3, 3, 180)];
      const im = G.map((z) => { const w = g(z); return pol(Math.log1p(abs(w)), arg(w)); });
      const [x, y] = view(im, 1);
      return {
        panels: [
          P('z-plane', [-3.4, 3.4], [-2, 2], [F(G, 'a', {fo: 0.12, w: 0}), loopLine(G, 'a', 2.4, [0.1, 0.25, 0.4, 0.6, 0.75, 0.9]), R.map((q, k) => D(q, 'abc'[k], {c: 'b'}))]),
          P('Image (radius shown on a log scale)', x, y, [loopLine(im, 'a', 1.8), D(O, 'p = 0', {c: 'b', r: 3.5, at: [0, 1]})], {axes: false}),
        ],
        stats: [['ν(a), ν(b), ν(c)', `1, ${m}, 1`], ['sum', f(m + 2)], ['ν(f(Γ), 0)', s > 0.995 ? `${m + 2} (three separate loops)` : f(wind(im, O))]],
        note: 'The two sides of a pinched neck are traversed in opposite directions, so they cancel. In the end there is one loop round each root.',
      };
    },
  },

  foldedPlane: {
    title: 'Continuous maps: some points count negatively',
    subtitle: 'h folds the lower half-plane up onto the upper half',
    fig: '7.12',
    formula: '$h(x+iy)=x+i\\,|y|,\\qquad\\nu(p)=+1,\\quad\\nu(\\bar p)=-1$',
    params: [S('d', 'how far Γ reaches down', -0.6, 2.2, 0.01, 1.4, 'Negative: Γ stays above the crease.'), S('h', 'height of p', 0.2, 1.6, 0.01, 0.8)],
    compute({d, h}) {
      const G = arc(O, 1, 0, TAU, 240).map(([a, b]) => [1.25 * a, -d + (2.1 + d) * (0.5 + b / 2)]);
      const im = G.map(([a, b]) => [a, Math.abs(b)]);
      const p = [0.1, h];
      const q = conj(p);
      const crease = L([[-9, 0], [9, 0]], {w: 2});
      return {
        panels: [
          PO('Before', 2.6, [crease, loopLine(G, 'a'), D(p, 'p', {c: 'c', open: !wind(G, p)}), D(q, 'p̄', {c: 'b', open: !wind(G, q)})], {axes: false}),
          PO('After folding', 2.6, [F([[-9, 0], [9, 0], [9, -9], [-9, -9]], 'muted', {fo: 0.25, w: 0}), crease, loopLine(im, 'a'), D(p, 'p', {c: 'c'})], {axes: false}),
        ],
        stats: [['p inside Γ', wind(G, p) ? '+1' : '0'], ['p̄ inside Γ', wind(G, q) ? '−1' : '0'], ['ν(h(Γ), p)', gap(im, p) < 0.02 ? 'p is on the image' : f(wind(im, p))]],
        note: 'On the lower sheet h reverses orientation, so a small loop round p̄ is sent to a loop that turns backwards. An analytic map never does this: its multiplicities are all positive.',
      };
    },
  },

  fixedRim: {
    title: 'A map that fixes the rim',
    subtitle: 'Stretch the inside of the disc over its edge and back',
    fig: '7.13',
    formula: '$\\nu[h(\\Gamma),p]=\\sum\\nu(\\text{points of the disc sent to }p)$',
    params: [S('b', 'overshoot', 0, 1.2, 0.01, 0.6), S('r', 'distance of p from the centre', 0.2, 1.9, 0.01, 1.2)],
    compute({b, r}) {
      const rho = (s) => s + b * 4 * s * s * (1 - s) * 1.6;
      const hits = [];
      const n = 2000;
      for (let k = 1; k <= n; k++) {
        const [u, v] = [rho((k - 1) / n) - r, rho(k / n) - r];
        if (u > 0 !== v > 0) hits.push({s: (k - 0.5) / n, up: v > u});
      }
      const total = hits.reduce((s, h) => s + (h.up ? 1 : -1), 0);
      const t = 0.6;
      const rings = C.range(11).map((k) => k / 10);
      return {
        panels: [
          PO('Disc', 2.1, [rings.map((s) => CIR(O, s, {c: s === 1 ? 'a' : 'muted', w: s === 1 ? 2.8 : 0.8})), hits.map((h) => D(pol(h.s, t), h.up ? '+1' : '−1', {c: h.up ? 'c' : 'b'}))], {axes: false}),
          PO('Image', 2.1, [rings.map((s) => CIR(O, rho(s), {c: s === 1 ? 'a' : 'muted', w: s === 1 ? 2.8 : 0.8})), D(pol(r, t), 'p', {c: 'd'})], {axes: false}),
          P('Radius after against radius before', [0, 1.05], [0, 2.1], [L(C.sample((s) => [s, rho(s)], 0, 1, 80), {c: 'a', w: 2.4}), L([[0, r], [1, r]], {c: 'd', dash: 1}), hits.map((h) => D([h.s, r], h.up ? '+' : '−', {c: h.up ? 'c' : 'b', at: [0, -1]}))], {ratio: 1}),
        ],
        stats: [['points sent to p', f(hits.length)], ['count with signs', f(total)], ['ν(rim, p)', r < 1 ? '1' : '0']],
        note: 'Inside the rim the signed count is always 1, so p is certainly hit. Outside it is 0, and points can be hit only in cancelling pairs.',
      };
    },
  },

  roucheLeash: {
    title: 'Walking a dog round a tree',
    subtitle: 'If the leash is always shorter than your distance from the tree, the dog makes as many turns as you',
    formula: '$|g(z)|<|f(z)|\\text{ on }\\Gamma\\;\\Rightarrow\\;f+g\\text{ and }f\\text{ have equally many roots inside}$',
    params: [S('r', 'radius of Γ', 0.4, 2.2, 0.01, 1.6), S('t', 'position of z', 0, 360, 1, 40, '', DEG)],
    compute({r, t}) {
      const big = (z) => C.ipow(z, 3);
      const small = (z) => add(scale(z, 1.2), [0.8, 0.6]);
      const G = circle(r);
      const z = pol(r, rad(t));
      const man = G.map(big);
      const dog = G.map((q) => add(big(q), small(q)));
      const worst = Math.max(...G.map((q) => abs(small(q)) / abs(big(q))));
      const [x, y] = view([...man, ...dog], 0.5);
      // Durand–Kerner iteration for the three roots.
      const R = (() => {
        let q = [[1, 0.3], [-0.6, 1], [-0.4, -1.1]];
        const p = (w) => add(big(w), small(w));
        for (let i = 0; i < 60; i++) q = q.map((w, k) => sub(w, sdiv(p(w), q.reduce((m, v, j) => (j === k ? m : mul(m, sub(w, v))), [1, 0]))));
        return q;
      })();
      return {
        panels: [
          PO('z-plane', 2.4, [loopLine(G, 'ink', 2), R.map((q) => D(q, '', {c: 'b', open: abs(q) > r})), D(z, 'z')]),
          P('You (blue) and the dog (orange)', x, y, [loopLine(man, 'a'), loopLine(dog, 'b', 1.8), A(big(z), add(big(z), small(z)), {c: 'ink', w: 2, label: 'leash'}), D(big(z), '', {c: 'a'}), D(add(big(z), small(z)), '', {c: 'b'}), D(O, 'tree', {at: [0, 1]})], {axes: false}),
        ],
        stats: [['longest leash ÷ distance', f(worst)], ['your turns (z³)', f(wind(man, O))], ['dog’s turns', f(wind(dog, O))], ['roots of z³ + 1.2z + 0.8 + 0.6i inside', f(R.filter((q) => abs(q) < r).length)]],
        note: worst < 1 ? 'The leash is always too short to reach the tree, so the two counts must agree.' : 'The leash is sometimes long enough to reach the tree, so nothing is guaranteed.',
      };
    },
  },

  maxModulus: {
    title: 'Extremes live on the boundary',
    subtitle: 'An interior point goes to an interior point of the image',
    fig: '7.14',
    formula: '$|f(a)|\\le\\max_{\\Gamma}|f|,\\qquad\\min_\\Gamma u\\le u(a)\\le\\max_\\Gamma u$',
    params: [S('x', 'a: x', -0.9, 0.9, 0.01, 0.2), S('y', 'a: y', -0.9, 0.9, 0.01, 0.3), S('s', 'shape of f', 0, 1.2, 0.01, 0.6, 'f(z) = 1.2 + z + s z².')],
    compute({x, y, s}) {
      const g = (z) => add([1.2, 0.3], z, scale(mul(z, z), s));
      const shape = C.sample((t) => pol(1 + 0.18 * Math.cos(3 * t) + 0.1 * Math.sin(2 * t), t), 0, TAU, 300);
      const k = Math.min(1, (0.93 * (1 + 0.18 * Math.cos(3 * arg([x, y])) + 0.1 * Math.sin(2 * arg([x, y])))) / (abs([x, y]) || 1));
      const a = scale([x, y], k);
      const im = shape.map(g);
      const best = (fn) => shape.reduce((m, z) => (fn(g(z)) > fn(g(m)) ? z : m), shape[0]);
      const marks = [['max |f|', best(abs), 'b'], ['max u', best((w) => w[0]), 'c'], ['min u', best((w) => -w[0]), 'd']];
      const ring = circle(0.12, 40, a);
      const R = abs(g(marks[0][1]));
      const [X, Y] = fit([...im, O], 1, 1.5);
      return {
        panels: [
          PO('z-plane', 1.5, [F(shape, 'a', {w: 2.4, fo: 0.12}), F(ring, 'ink', {fo: 0.2}), D(a, 'a', {r: 3}), marks.map(([, z, c]) => D(z, '', {c}))]),
          P('w-plane', X, Y, [F(im, 'a', {w: 2.4, fo: 0.12}), L(arc(O, R, -0.9, 1.4), {c: 'b', dash: 1, w: 1.2}), F(ring.map(g), 'ink', {fo: 0.2}), D(g(a), 'f(a)', {r: 3}), marks.map(([n, z, c]) => D(g(z), n, {c, at: [c === 'd' ? -1 : 1, c === 'b' ? -1 : 0.7]}))]),
        ],
        stats: [['|f(a)|', f(abs(g(a)), 3)], ['max |f| on Γ', f(R, 3)], ['u(a)', f(g(a)[0], 3)]],
        note: 'A tiny disc round a covers a whole neighbourhood of f(a), including points further from 0. So |f(a)| cannot be the largest value unless f is constant.',
      };
    },
  },

  schwarzLemma: {
    title: 'Schwarz’s lemma',
    subtitle: 'Fix the centre and stay inside the disc: then everything is pulled inwards',
    fig: '7.15',
    formula: '$f(0)=0,\\;|f|<1\\;\\Rightarrow\\;|f(z)|\\le|z|$',
    params: [S('k', 'k', 0.2, 1, 0.01, 1, 'f(z) = k·z·(z + a)/(āz + 1).'), S('a', '|a|', 0, 1, 0.01, 0.6, '|a| = 1 turns f into a plain rotation.'), S('r', '|z|', 0.05, 0.99, 0.01, 0.75), S('t', 'angle of z', 0, 360, 1, 50, '', DEG)],
    compute({k, a: m, r, t}) {
      const a = pol(Math.min(m, 0.9999), 0.5);
      const g = (z) => B(z, k, a);
      const z = pol(r, rad(t));
      const K = circle(r, 200);
      return {
        panels: [
          PO('Disc', 1.15, [CIR(O, 1, {c: 'ink', w: 2.4}), F(K, 'a', {fo: 0.2}), A(O, z), D(z, 'z')], {axes: false}),
          PO('Image', 1.15, [CIR(O, 1, {c: 'ink', w: 2.4}), CIR(O, r, {dash: 1, c: 'a'}), F(K.map(g), 'b', {fo: 0.2}), A(O, g(z)), D(g(z), 'f(z)')], {axes: false}),
        ],
        stats: [['|z|', f(r, 3)], ['|f(z)|', f(abs(g(z)), 3)], ['|f(z)| ÷ |z|', f(abs(g(z)) / r, 3)], ['|f′(0)|', f(k * abs(a), 3)]],
        note: 'The image of the blue disc never leaves the dashed circle. If it touches it at even one point, then f is a rotation.',
      };
    },
  },

  schwarzPick: {
    title: 'Analytic maps shrink hyperbolic distance',
    subtitle: 'Any analytic map of the disc into itself brings points closer together',
    fig: '7.16',
    formula: '$\\mathcal H\\{f(a),f(b)\\}\\le\\mathcal H\\{a,b\\}\\qquad\\text{(Pick)}$',
    params: [
      S('m', 'zero of f: |c|', 0, 0.95, 0.01, 0.5, 'f(z) = k·z·(z + c)/(c̄z + 1).'),
      S('k', 'k', 0.2, 1, 0.01, 1),
      S('r', '|b|', 0, 0.97, 0.01, 0.8),
      S('t', 'angle of b', 0, 360, 1, 100, '', DEG),
    ],
    compute({m, k, r, t}) {
      const g = (z) => B(z, k, pol(m, 2.6));
      const a = [0.45, -0.3];
      const b = pol(r, rad(t));
      const [A1, B1] = [g(a), g(b)];
      const rings = [0.5, 1, 1.5].map((R) => hCircle(a, R));
      const limit = [0.5, 1, 1.5].map((R) => hCircle(A1, R));
      const [h0, h1] = [hDist(a, b), hDist(A1, B1)];
      return {
        panels: [
          PO('Before', 1.12, [CIR(O, 1, {c: 'ink', w: 2.4}), rings.map((q) => F(q, 'a', {fo: 0.07})), L(hSeg(a, b), {c: 'b', w: 2.4}), D(a, 'a'), D(b, 'b', {c: 'b'})], {axes: false}),
          PO('After', 1.12, [CIR(O, 1, {c: 'ink', w: 2.4}), limit.map((q) => L(q, {c: 'a', dash: 1, w: 1.2})), rings.map((q) => F(q.map(g), 'a', {fo: 0.07})), L(hSeg(A1, B1), {c: 'b', w: 2.4}), D(A1, 'A'), D(B1, 'B', {c: 'b'})], {axes: false}),
        ],
        stats: [['ℋ{a, b}', f(h0, 3)], ['ℋ{A, B}', f(h1, 3)], ['ratio', h0 > 1e-6 ? f(h1 / h0, 3) : '—']],
        note: 'Blue: hyperbolic circles round a and their images. Dashed: hyperbolic circles of the same size round A. Each image stays inside its dashed circle.',
      };
    },
  },

  polesAndZeros: {
    title: 'Poles wind the other way',
    subtitle: 'Grow the circle past two zeros and a pole',
    fig: '7.17',
    formula: '$\\nu[f(\\Gamma),0]=N-P$',
    params: [S('r', 'radius of Γ', 0.2, 3, 0.01, 1.3, 'Zeros at distance 0.7 and 1.7. The pole is at 2.3.', {ms: 8000}), S('t', 'position of z', 0, 360, 1, 100, '', DEG)],
    compute({r, t}) {
      const [a, b, c] = [pol(0.7, 2.2), pol(1.7, 0.8), pol(2.3, -0.6)];
      const g = (z) => sdiv(mul(sub(z, a), sub(z, b)), sub(z, c));
      const G = circle(r, 720);
      const z = pol(r, rad(t));
      const im = G.map(g);
      const N = [a, b].filter((q) => abs(q) < r).length;
      const Pn = abs(c) < r ? 1 : 0;
      const h = Math.min(14, Math.max(1.5, ...im.map(abs)) * 1.12);
      return {
        panels: [
          PO('z-plane', 3.2, [loopLine(G, 'a'), [a, b].map((q, k) => [A(q, z, {c: 'bc'[k], w: 1.6}), D(q, 'ab'[k], {c: 'bc'[k], at: [-1, 0.5]})]), burst(c, 0.22, 'd'), A(c, z, {c: 'd', w: 1.6}), T(add(c, [0.35, -0.25]), 'c', {c: 'd'}), D(z, 'z', {at: [-1, -1]})]),
          PO('w-plane', h, [curves(im, {c: 'a', w: 2.4}, 60), [0.12, 0.45, 0.78].map((s) => chevron(im, s, 'a')), A(O, g(z), {w: 2}), D(g(z), 'f(z)'), D(O, '', {r: 3})]),
        ],
        stats: [['zeros inside N', f(N)], ['poles inside P', f(Pn)], ['N − P', f(N - Pn)], ['ν(f(Γ), 0)', gap(G, c) < 0.015 ? 'Γ is at the pole' : f(wind(im, O))]],
        note: 'f(z) divides by the arrow from c. When that arrow makes a positive turn, f makes a negative one.',
      };
    },
  },

  slipOverInfinity: {
    title: 'What happens when Γ crosses a pole',
    subtitle: 'The same image curve on the Riemann sphere: it slides over the point ∞',
    fig: '7.18',
    formula: '$\\nu\\text{ drops by }1\\text{ as }f(\\Gamma)\\text{ passes through }\\infty$',
    params: [S('r', 'radius of Γ', 0.4, 4, 0.01, 2, 'The pole is at distance 2.3.', {ms: 7000}), S('yaw', 'turn the view', 0, 360, 1, 60, '', DEG)],
    compute({r, yaw}) {
      const cam = camera(rad(yaw), rad(28));
      const [a, b, c] = [pol(0.7, 2.2), pol(1.7, 0.8), pol(2.3, -0.6)];
      const g = (z) => scale(sdiv(mul(sub(z, a), sub(z, b)), sub(z, c)), 0.35);
      const G = circle(r, 900);
      const im = G.map(g);
      return {
        panels: [
          PO('z-plane', 4.2, [loopLine(G, 'a'), D(a, 'a', {c: 'b'}), D(b, 'b', {c: 'c'}), burst(c, 0.28, 'd'), T(add(c, [0.45, -0.3]), 'c', {c: 'd'})]),
          PO('f(Γ) on the sphere', 1.25, [globe(cam, {lat: 3, lon: 4}), onSphere(cam, im.map(toSphere), {c: 'a', w: 2.6}), spot(cam, [0, 0, 1], '∞', {at: [0, -1]}), spot(cam, [0, 0, -1], '0', {at: [0, 1]})], {axes: false}),
        ],
        stats: [['ν(f(Γ), 0)', gap(G, c) < 0.015 ? 'passing through ∞' : f(wind(im, O))]],
        note: 'On the sphere nothing dramatic happens: the curve simply slides across the north pole. Seen from 0, it has lost one turn.',
      };
    },
  },

  essentialSingularity: {
    title: 'Poles and essential singularities as landscapes',
    subtitle: 'Height is |f|, cut off at a fixed level',
    fig: '7.19',
    formula: '$e^{1/z}:\\;|f|=e^{\\cos\\theta/r}$',
    params: [
      {key: 'k', label: 'f', default: 2, options: [{value: 0, label: '1/z'}, {value: 1, label: '1/z²'}, {value: 2, label: 'e^(1/z)'}]},
      S('t', 'direction of approach', 0, 360, 1, 30, '', DEG),
      S('yaw', 'turn the view', 0, 360, 1, 35, '', DEG),
    ],
    compute({k, t, yaw}) {
      const cam = camera(rad(yaw), rad(24));
      const m = (r, a) => [1 / r, 1 / (r * r), Math.exp(Math.cos(a) / r)][k];
      const cap = 5;
      const z = (r, a) => Math.min(cap, m(r, a)) * 0.42;
      const at = (r) => cam.at(r * Math.cos(rad(t)), r * Math.sin(rad(t)), z(r, rad(t)));
      const path = C.sample(at, 1.8, 0.02, 120);
      const near = m(0.02, rad(t));
      return {
        panels: [
          P('Height |f(z)|', [-2.3, 2.3], [-1.3, 2.7], [
            surface(cam, (s, a) => { const r = 0.005 + 1.795 * s * s; return [r * Math.cos(a), r * Math.sin(a), z(r, a)]; }, [0, 1, 20], [0, TAU, 48], (x, y, h) => h / 2.1),
            L(path, {c: 'b', w: 2.8}),
          ], {axes: false}),
          P('|f| along that path', [0, 1.8], [0, cap], [L(C.sample((r) => [r, Math.min(cap * 1.1, m(r, rad(t)))], 0.015, 1.8, 200), {c: 'b', w: 2.4})], {ratio: 1}),
        ],
        stats: [['limit along this path', near > 50 ? '∞' : near < 0.02 ? '0' : f(near)], ['kind', ['pole of order 1', 'pole of order 2', 'essential singularity'][k]]],
        note: k === 2 ? 'From the right |f| explodes, from the left it dies away, and along the imaginary direction it stays at 1. In every neighbourhood of 0, f takes every value except 0, infinitely often.' : 'At a pole |f| tends to infinity whichever way you approach.',
      };
    },
  },
};
