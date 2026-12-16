import * as C from './cx';
import {L, A, D, T, F, CIR, P, PO, arc, graph, S, DEG, fit} from './draw';
import {sdiv, curves} from './geom';
import {integral, burst, loopLine} from './loops';
import {FN} from './funcs';

const {add, sub, mul, scale, abs, arg, pol, rad, f, fz, TAU, O} = C;

const FNS = [0, 1, 3, 4].map((k) => FN[k]);
const options = FNS.map(({label}, value) => ({label, value}));
const ringPts = (a, r, n) => C.range(n).map((k) => add(a, pol(r, (TAU * (k + 0.5)) / n)));
const mean = (v) => scale(add(...v), 1 / v.length);
const inv = (z) => sdiv([1, 0], z);

export const CH9_CAUCHY = {
  cauchyMean: {
    title: 'The value at the centre is the average over the circle',
    subtitle: 'The images of evenly spaced points balance at f(a)',
    fig: '5.3 and 9.1',
    formula: '$f(a)=\\displaystyle\\frac1{2\\pi i}\\oint_L\\frac{f(z)}{z-a}\\,dz=\\langle f\\rangle_{C_r}$',
    params: [{key: 'k', label: 'f(z)', default: 1, options}, S('r', 'radius of the circle', 0.05, 1.5, 0.01, 1.1), S('x', 'a: x', -1, 1, 0.01, 0.3), S('y', 'a: y', -1, 1, 0.01, 0.4), S('n', 'points on the circle', 3, 24, 1, 12)],
    compute({k, r, x, y, n}) {
      const g = FNS[k].go;
      const a = [x, y];
      const pts = ringPts(a, r, n);
      const im = pts.map(g);
      const c = C.sample((t) => add(a, pol(r, t)), 0, TAU, 160);
      const m = mean(im);
      const [X, Y] = fit([...c.map(g), O], 1, 1.12);
      return {
        panels: [
          PO('z-plane', 2.6, [L(c, {c: 'a', w: 2.2}), pts.map((z) => [L([a, z], {c: 'muted', w: 0.8}), D(z, '', {c: 'a', r: 3})]), D(a, 'a', {at: [0.7, 0.7]})]),
          P('w-plane', X, Y, [L(c.map(g), {c: 'a', w: 2.2}), im.map((w) => [L([m, w], {c: 'muted', w: 0.8}), D(w, '', {c: 'a', r: 3})]), D(g(a), '', {c: 'b', r: 8, open: true}), D(m, 'average', {r: 3, at: [1, 0.8]})]),
        ],
        stats: [['average of the images', fz(m, 4)], ['f(a)', fz(g(a), 4)]],
        note: 'Shrink the circle and the average cannot change, because the contour may be deformed. At radius 0 it is plainly f(a), so it was f(a) all along.',
      };
    },
  },

  cauchyInside: {
    title: 'The rim knows everything',
    subtitle: 'Recover f inside from its values on the boundary alone',
    formula: '$f(a)=\\displaystyle\\frac1{2\\pi i}\\oint_L\\frac{f(z)}{z-a}\\,dz$',
    params: [{key: 'k', label: 'f(z)', default: 0, options}, S('r', '|a|', 0, 2, 0.01, 0.8, 'Go through the rim at |a| = 1.3.'), S('t', 'angle of a', 0, 360, 1, 40, '', DEG), S('n', 'samples of f on the rim', 6, 80, 1, 40)],
    compute({k, r, t, n}) {
      const g = FNS[k].go;
      const R = 1.3;
      const a = pol(r, rad(t));
      // On the circle dz = i z dθ, so the integral is the average of f(z)·z/(z − a).
      const got = (b) => mean(ringPts(O, R, n).map((z) => mul(g(z), sdiv(z, sub(z, b)))));
      const path = C.sample((s) => { const q = pol(s, rad(t)); return [s, abs(got(q))]; }, 0, 2, 160);
      const top = Math.max(1, ...C.sample((s) => abs(g(pol(s, rad(t)))), 0, 2, 40)) * 1.15;
      const weight = ringPts(O, R, n).map((z) => ({z, w: R / abs(sub(z, a))}));
      return {
        panels: [
          PO('z-plane: weight of each rim value', 2.2, [CIR(O, R, {c: 'a', w: 2}), weight.map(({z, w}) => D(z, '', {c: 'a', r: Math.min(9, 1 + 1.4 * w)})), D(a, 'a', {c: 'b'})]),
          P('|f| along the ray through a', [0, 2], [0, top], [graph((s) => abs(g(pol(s, rad(t)))), 0, 2, {c: 'muted', w: 1.4, dash: 1}), L(path, {c: 'b', w: 2.6}), L([[R, 0], [R, top]], {c: 'a', w: 1.4}), T([R, top * 0.92], 'rim', {c: 'a', push: 0}), D([r, abs(got(a))], '', {c: 'b'})], {ratio: 1.2}),
        ],
        stats: [['computed from the rim', fz(got(a), 3)], ['f(a)', fz(g(a), 3)], ['a is', r < R - 0.01 ? 'inside: they agree' : r > R + 0.01 ? 'outside: the integral is 0' : 'on the rim']],
        note: 'Orange is computed only from the sampled rim values. Inside it reproduces f, and outside it gives 0. Close to the rim you need more samples.',
      };
    },
  },

  derivativeMean: {
    title: 'The derivative as an average of large amplitwists',
    subtitle: 'Compare the arrows from a with their images, all the way round',
    fig: '9.2',
    formula: '$f^{\\prime}(a)=\\displaystyle\\frac1{2\\pi i}\\oint\\frac{f(z)}{(z-a)^2}\\,dz,\\qquad F_a(z)=\\frac{f(z)-f(a)}{z-a}$',
    params: [{key: 'k', label: 'f(z)', default: 0, options}, S('r', 'radius', 0.05, 1.5, 0.01, 0.9), S('t', 'position of z', 0, 360, 1, 40, '', DEG), S('n', 'points on the circle', 3, 24, 1, 12)],
    compute({k, r, t, n}) {
      const {go: g, d} = FNS[k];
      const a = [0.6, 0.35];
      const Fa = (z) => sdiv(sub(g(z), g(a)), sub(z, a));
      const z = add(a, pol(r, rad(t)));
      const c = C.sample((s) => add(a, pol(r, s)), 0, TAU, 160);
      const vals = ringPts(a, r, n).map(Fa);
      const m = mean(vals);
      const [X, Y] = fit(c.map(g), 0.6, 1.2);
      const [U, V] = fit([...c.map(Fa), O], 0.8, 1.15);
      return {
        panels: [
          PO('z-plane', 2.4, [L(c, {c: 'a', w: 2}), A(a, z, {c: 'b', label: 'V', w: 2.6}), D(a, 'a', {at: [-1, 1]}), D(z, 'z')]),
          P('w-plane', X, Y, [L(c.map(g), {c: 'a', w: 2}), A(g(a), g(z), {c: 'b', w: 2.6}), D(g(a), 'f(a)', {at: [-1, 1]}), D(g(z), '')]),
          P('Amplitwist values Fₐ(z)', U, V, [L(c.map(Fa), {c: 'd', w: 2}), vals.map((w) => D(w, '', {c: 'd', r: 2.5})), A(O, Fa(z), {c: 'b', w: 2}), D(d(a), '', {c: 'c', r: 8, open: true}), D(m, 'average', {r: 3, at: [1, 0.8]})]),
        ],
        stats: [['Fₐ(z) for this arrow', fz(Fa(z))], ['average', fz(m, 4)], ['f′(a)', fz(d(a), 4)]],
        note: 'For a tiny circle every arrow undergoes nearly the same amplitwist f′(a). For a large circle they differ, yet their average is still exactly f′(a).',
      };
    },
  },

  taylorRadius: {
    title: 'A Taylor series reaches as far as the nearest singularity',
    subtitle: 'f(z) = 1/(z − p) + 1/(z − q), expanded about 0',
    fig: '9.3',
    formula: '$f(z)=\\displaystyle\\sum_{n\\ge0}c_nz^n,\\quad c_n=\\frac1{2\\pi i}\\oint\\frac{f(Z)}{Z^{n+1}}\\,dZ$',
    params: [S('r', '|z|', 0, 2.2, 0.01, 1), S('t', 'angle of z', 0, 360, 1, 50, '', DEG), S('p', '|p|', 0.6, 2.4, 0.01, 1.4), S('n', 'highest power', 0, 40, 1, 12)],
    compute({r, t, p: pm, n}) {
      const [p, q] = [pol(pm, -0.5), pol(1.9, 2.4)];
      const g = (z) => add(inv(sub(z, p)), inv(sub(z, q)));
      // 1/(z − s) = −Σ zⁿ/sⁿ⁺¹
      const coef = (k) => scale(add(inv(C.ipow(p, k + 1)), inv(C.ipow(q, k + 1))), -1);
      const z = pol(r, rad(t));
      const part = [O];
      for (let k = 0; k <= n; k++) part.push(add(part[k], mul(coef(k), C.ipow(z, k))));
      const R = Math.min(pm, 1.9);
      const end = part[n + 1];
      const w = g(z);
      const [X, Y] = fit([w, O, ...part.filter((v) => abs(sub(v, w)) < 2.5)], 0.8, 1.2);
      return {
        panels: [
          PO('z-plane', 2.6, [F(arc(O, R, 0, TAU, 80), 'a', {fo: 0.13, w: 1.6}), burst(p, 0.16, 'b'), T(add(p, [0.25, -0.2]), 'p', {c: 'b'}), burst(q, 0.16, 'b'), T(add(q, [-0.25, 0.2]), 'q', {c: 'b'}), A(O, z, {w: 2}), D(z, 'z')]),
          P('Partial sums in the w-plane', X, Y, [curves(part, {c: 'a', w: 1.4}, 1e3), part.map((v) => D(v, '', {c: 'a', r: 2.2})), D(w, 'f(z)', {c: 'b', r: 5})]),
        ],
        stats: [['radius of convergence', f(R)], ['|z| ÷ radius', f(r / R)], ['error after these terms', abs(sub(end, w)) > 1e4 ? 'enormous' : f(abs(sub(end, w)), 4)]],
        note: r < R - 0.005 ? 'Inside the disc the sums close in on f(z). The nearer z is to the rim, the slower it goes.' : 'Outside the disc the sums run away, although f(z) itself is perfectly well defined.',
      };
    },
  },

  residuePole: {
    title: 'What survives an integral is the residue',
    subtitle: 'Integrate each term of a Laurent series once round the pole',
    formula: '$f(z)=\\dfrac{a_{-2}}{z^2}+\\dfrac{a_{-1}}z+a_0+a_1z,\\qquad\\displaystyle\\oint f\\,dz=2\\pi i\\,a_{-1}$',
    params: [S('b', 'a₋₂', -2, 2, 0.01, 1), S('a', 'a₋₁ (the residue)', -2, 2, 0.01, 1), S('c', 'a₁', -2, 2, 0.01, 0.8), S('r', 'radius', 0.4, 1.6, 0.01, 1), S('t', 'progress', 0, 1, 0.005, 1, '', {ms: 6000})],
    compute({b, a, c, r, t}) {
      const n = 180;
      const z = C.sample((s) => pol(r, s), 0, TAU, n);
      const i = Math.round(t * n);
      const run = (g) => {
        const out = [O];
        for (let k = 0; k < n; k++) out.push(add(out[k], mul(g(C.mid(z[k], z[k + 1])), sub(z[k + 1], z[k]))));
        return out;
      };
      const parts = [run((w) => scale(inv(mul(w, w)), b)), run((w) => scale(inv(w), a)), run((w) => scale(w, c))];
      const total = z.map((_, k) => add(parts[0][k], parts[1][k], parts[2][k]));
      const [X, Y] = fit([...total, ...parts.flat()], 3.4, 1.12);
      return {
        panels: [
          PO('Path', 1.9, [CIR(O, r, {w: 1}), L(z.slice(0, i + 1), {c: 'ink', w: 2.6}), burst(O, 0.14), D(z[i], 'z')]),
          P('Running totals', X, Y, [parts.map((q, k) => L(q.slice(0, i + 1), {c: 'acd'[k], w: 1.8})), L(total.slice(0, i + 1), {c: 'b', w: 3}), D(total[i], '', {c: 'b', r: 5})]),
        ],
        stats: [['a₋₂ term (blue)', fz(parts[0][i])], ['a₋₁ term (green)', fz(parts[1][i])], ['a₁ term (purple)', fz(parts[2][i])], ['total (orange)', fz(total[i])]],
        note: 'After a full turn every term has closed up except the 1/z term, which has climbed to 2πi times the residue.',
      };
    },
  },

  semicircle: {
    title: 'A real integral by way of the upper half-plane',
    subtitle: 'The half-circle J contributes less and less, and the residue does the rest',
    fig: '9.4[a]',
    formula: '$\\displaystyle\\int_{-\\infty}^{\\infty}\\frac{dx}{x^2+1}=2\\pi i\\cdot\\frac1{2i}=\\pi$',
    params: [
      {key: 'k', label: 'f(z)', default: 0, options: [{value: 0, label: '1/(z² + 1)'}, {value: 1, label: '1/(z⁴ + 1)'}, {value: 2, label: '1/(z² + 1)²'}]},
      S('R', 'radius R', 0.2, 12, 0.02, 2.5, '', {ms: 8000}),
    ],
    compute({k, R}) {
      const g = [(z) => inv(add(mul(z, z), [1, 0])), (z) => inv(add(C.ipow(z, 4), [1, 0])), (z) => inv(C.ipow(add(mul(z, z), [1, 0]), 2))][k];
      const poles = [[[0, 1], [0, -1]], [1, 3, 5, 7].map((m) => pol(1, (m * Math.PI) / 4)), [[0, 1], [0, -1]]][k];
      const exact = [Math.PI, Math.PI / Math.SQRT2, Math.PI / 2][k];
      const line = integral(g, C.sample((x) => [x, 0], -R, R, 800));
      const bow = integral(g, arc(O, R, 0, Math.PI, 800));
      const h = Math.max(1.6, R * 1.15);
      return {
        panels: [
          P('Closed contour L + J', [-h, h], [-h * 0.55, h * 1.15], [F(arc(O, R, 0, Math.PI, 60), 'a', {fo: 0.08, w: 0}), loopLine([[-R, 0], [0, 0], [R, 0]], 'b', 2.8, [0.5]), loopLine(arc(O, R, 0, Math.PI, 60), 'a', 2.4, [0.3, 0.7]), poles.map((p) => burst(p, h * 0.06, p[1] > 0 ? 'd' : 'muted')), T(pol(R * 1.08, 2), 'J', {c: 'a'}), T([R / 2, 0], 'L', {c: 'b', push: -Math.PI / 2})]),
          P('Contributions as R grows', [0, 12], [-1.2, 3.8], [L([[0, exact], [12, exact]], {c: 'd', dash: 1}), graph((x) => integral(g, C.sample((s) => [s, 0], -x, x, 160))[0], 0, 12, {c: 'b', w: 2.4}, 70), D([R, line[0]], 'L', {c: 'b', at: [0, 1]}), R > 1.02 ? D([R, bow[0]], 'J', {c: 'a', at: [0, -1]}) : []], {ratio: 1.2}),
        ],
        stats: [['along L', f(line[0], 4)], ['along J', Math.abs(R - 1) < 0.02 ? 'J hits a pole' : fz(bow, 4)], ['L + J', Math.abs(R - 1) < 0.02 ? '—' : fz(add(line, bow), 4)], ['2πi × residues', R > 1 ? f(exact, 4) : '0 (no pole inside yet)']],
        note: 'Once the pole is inside, L + J never changes. As R grows, J fades away, so L by itself tends to the answer.',
      };
    },
  },

  cosineIntegral: {
    title: 'Integrals of cos θ become contour integrals',
    subtitle: 'On the unit circle, cos θ = ½(z + 1/z)',
    fig: '9.4[b]',
    formula: '$\\displaystyle\\int_0^{2\\pi}\\frac{d\\theta}{a+\\cos\\theta}=\\frac{2\\pi}{\\sqrt{a^2-1}}\\qquad(a>1)$',
    params: [S('a', 'a', 1.05, 4, 0.01, 1.25), S('t', 'θ', 0, 360, 1, 50, '', DEG)],
    compute({a, t}) {
      const s = Math.sqrt(a * a - 1);
      const [q, p] = [-a + s, -a - s];
      const g = (x) => 1 / (a + Math.cos(x));
      const num = C.range(720).reduce((m, k) => m + g(((k + 0.5) * TAU) / 720) * (TAU / 720), 0);
      const z = pol(1, rad(t));
      const top = 1 / (a - 1);
      return {
        panels: [
          P('z-plane', [-3.2, 1.8], [-2, 2], [loopLine(arc(O, 1, 0, TAU, 120), 'a'), A(O, z, {w: 1.8}), L([z, [z[0], 0]], {c: 'muted', dash: 1}), L([O, [z[0], 0]], {c: 'b', w: 3}), D(z, 'z'), burst([q, 0], 0.13, 'd'), T([q, -0.35], 'q', {c: 'd'}), burst([p, 0], 0.13, 'muted'), T([p, -0.35], 'p', {c: 'muted'})]),
          P('1/(a + cos θ)', [0, TAU], [0, top * 1.1], [F([[0, 0], ...C.sample((x) => [x, g(x)], 0, TAU, 120), [TAU, 0]], 'a', {w: 2}), D([rad(t), g(rad(t))], '', {c: 'b'})], {ratio: 1}),
        ],
        stats: [['pole inside, q', f(q, 3)], ['pole outside, p', f(p, 3)], ['2π/√(a² − 1)', f(TAU / s, 4)], ['area found numerically', f(num, 4)]],
        note: 'The two poles satisfy pq = 1, so exactly one of them lies inside the circle. As a → 1 they meet on the circle and the integral blows up.',
      };
    },
  },

  cotangentSum: {
    title: 'Adding up an infinite series with residues',
    subtitle: 'A square contour collects one term of Σ 1/n² from each whole number',
    fig: '9.5',
    formula: '$\\displaystyle\\sum_{n=1}^\\infty\\frac1{n^2}=\\frac{\\pi^2}6$',
    params: [S('N', 'N', 1, 12, 1, 3, 'The square has corners (N + ½)(±1 ± i).', {ms: 6000})],
    compute({N}) {
      const g = (z) => { const w = scale(z, Math.PI); return sdiv(scale(sdiv(C.cos(w), C.sin(w)), Math.PI), mul(z, z)); };
      const h = N + 0.5;
      const V = [[h, -h], [h, h], [-h, h], [-h, -h], [h, -h]];
      const path = V.slice(1).flatMap((v, k) => C.range(160).map((j) => C.lerp(V[k], v, j / 160))).concat([V[0]]);
      const loop = scale(mul(integral(g, path), [0, -1]), 1 / TAU)[0];
      const sum = C.range(N).reduce((s, k) => s + 1 / (k + 1) ** 2, 0);
      const part = (m) => C.range(m).reduce((s, k) => s + 1 / (k + 1) ** 2, 0);
      return {
        panels: [
          PO('z-plane', Math.max(2.4, h * 1.25), [loopLine(path, 'a', 2.4, [0.14, 0.4, 0.64, 0.9]), C.range(2 * N + 5).map((k) => k - N - 2).map((k) => burst([k, 0], h * 0.05, k === 0 ? 'b' : Math.abs(k) <= N ? 'd' : 'muted'))]),
          P('Partial sums', [0, 13], [0.8, 1.8], [L([[0, Math.PI ** 2 / 6], [13, Math.PI ** 2 / 6]], {c: 'b', dash: 1}), C.range(12).map((k) => D([k + 1, part(k + 1)], '', {c: k + 1 <= N ? 'd' : 'muted', r: 3})), T([2.6, 1.7], 'π²/6', {c: 'b'})], {ratio: 1}),
        ],
        stats: [['residue at 0', f(-(Math.PI ** 2) / 3, 4)], ['other residues, 2Σ 1/n²', f(2 * sum, 4)], ['their total', f(2 * sum - Math.PI ** 2 / 3, 4)], ['(1/2πi)∮', f(loop, 4)], ['Σ so far', f(sum, 4)]],
        note: 'The function is π cot(πz)/z². As N grows, the integral round the square tends to 0, so all the residues must cancel: 2Σ1/n² = π²/3.',
      };
    },
  },

  laurentRings: {
    title: 'One function, three different series',
    subtitle: 'f(z) = 1/((z − 1)(z − 2)), expanded in powers of z',
    fig: '9.6 and 9.7',
    formula: '$f(z)=\\displaystyle\\sum_{n=-\\infty}^{\\infty}a_nz^n\\quad\\text{in an annulus}$',
    params: [S('r', '|z|', 0.1, 3.4, 0.01, 1.5), S('t', 'angle of z', 0, 360, 1, 110, '', DEG), S('n', 'powers up to ±n', 1, 40, 1, 10)],
    compute({r, t, n}) {
      const z = pol(r, rad(t));
      const g = (w) => inv(mul(sub(w, [1, 0]), sub(w, [2, 0])));
      const zone = r < 1 ? 0 : r < 2 ? 1 : 2;
      // f = 1/(z − 2) − 1/(z − 1); each piece is expanded inwards or outwards.
      const pw = (k) => (k >= 0 ? C.ipow(z, k) : inv(C.ipow(z, -k)));
      const coef = (k) => (k >= 0 ? (zone < 2 ? -(2 ** -(k + 1)) : 0) + (zone < 1 ? 1 : 0) : (zone === 2 ? 2 ** (-k - 1) : 0) - (zone > 0 ? 1 : 0));
      const S0 = (m) => add(O, ...C.range(2 * m + 1).map((j) => scale(pw(j - m), coef(j - m))));
      const w = g(z);
      const list = C.range(n + 1).map(S0);
      const [X, Y] = fit([w, O, ...list.filter((v) => abs(sub(v, w)) < 2)], 0.5, 1.2);
      const rim = Math.abs(r - 1) < 0.005 || Math.abs(r - 2) < 0.005;
      const disc = (q) => arc(O, q, 0, TAU, 72);
      const ring = (a, b) => [...disc(b), ...disc(a).reverse()];
      return {
        panels: [
          PO('z-plane', 3.6, [zone === 0 ? F(disc(1), 'a', {w: 0}) : zone === 1 ? F(ring(1, 2), 'a', {w: 0}) : F(ring(2, 6), 'a', {w: 0}), CIR(O, 1, {dash: 1}), CIR(O, 2, {dash: 1}), burst([1, 0], 0.18, 'b'), burst([2, 0], 0.18, 'b'), A(O, z, {w: 2}), D(z, 'z')]),
          P('Partial sums', X, Y, [curves(list, {c: 'a', w: 1.4}, 1e3), list.map((v) => D(v, '', {c: 'a', r: 2.2})), D(w, 'f(z)', {c: 'b', r: 5})]),
        ],
        stats: [['region', ['|z| < 1: Taylor series', '1 < |z| < 2: Laurent series', '|z| > 2: another Laurent series'][zone]], ['a₋₂, a₋₁, a₀, a₁', [-2, -1, 0, 1].map((k) => f(coef(k), 3)).join(', ')], ['error', rim ? 'on the rim: no convergence' : f(abs(sub(list[n], w)), 4)]],
        note: 'The annulus is bounded by singularities. Each region has its own coefficients, although the function is the same.',
      };
    },
  },
};
