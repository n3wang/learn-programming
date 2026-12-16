import * as C from './cx';
import {L, A, D, T, F, CIR, ANG, P, PO, arc, graph, fit, S, DEG, FLAG, right} from './draw';

const {add, sub, mul, scale, conj, abs, arg, pol, rad, f, fz, fdeg, TAU, O, I} = C;

/** Chapter 1, sections 1.1–1.3 (arithmetic, Euler, first applications). */
export const CH1_ARITHMETIC = {
  complexPlane: {
    title: 'One number, two descriptions',
    subtitle: 'Cartesian x + iy and polar r∠θ name the same point',
    fig: '1.1 and 1.4',
    formula: '$z=x+iy=r\\angle\\theta,\\qquad r=|z|=\\sqrt{x^2+y^2},\\quad \\theta=\\arg z$',
    params: [
      S('x', 'x = Re(z)', -4, 4, 0.1, 3, 'Horizontal coordinate.'),
      S('y', 'y = Im(z)', -4, 4, 0.1, 2, 'Vertical coordinate: the real number multiplying i.'),
    ],
    compute({x, y}) {
      const z = [x, y];
      return {
        panels: [PO('The complex plane', 5, [
          L([[x, 0], z], {c: 'b', dash: 1}),
          L([O, [x, 0]], {c: 'a', w: 3}),
          L([z, conj(z)], {c: 'muted', dash: 1, w: 1}),
          ANG(O, 0, arg(z), 0.8, 'θ', {c: 'c'}),
          A(O, z, {label: 'r'}),
          D(z, 'z'),
          D(conj(z), 'conj z', {c: 'muted', open: 1}),
          T([x, y / 2], 'y', {c: 'b', push: x >= 0 ? 0 : Math.PI}),
        ])],
        stats: [['Cartesian', fz(z, 1)], ['modulus r', f(abs(z))], ['argument θ', fdeg(arg(z), 1)], ['conjugate', fz(conj(z), 1)]],
        note: 'The conjugate is the reflection of z in the real axis: same length, opposite angle.',
      };
    },
  },

  addMultiply: {
    title: 'Adding and multiplying, side by side',
    subtitle: 'Sums complete a parallelogram; products multiply lengths and add angles',
    fig: '1.2',
    formula: '$(R\\angle\\phi)(r\\angle\\theta)=(Rr)\\angle(\\phi+\\theta)$',
    params: [
      S('ra', '|A|', 0.2, 2, 0.05, 1.6, 'Length of A.'),
      S('ta', 'arg A', -180, 180, 1, 15, 'Angle of A.', DEG),
      S('rb', '|B|', 0.2, 2, 0.05, 1.3, 'Length of B.'),
      S('tb', 'arg B', -180, 180, 1, 50, 'Angle of B.', DEG),
    ],
    compute({ra, ta, rb, tb}) {
      const a = pol(ra, rad(ta));
      const b = pol(rb, rad(tb));
      const s = add(a, b);
      const p = mul(a, b);
      const base = [A(O, a, {c: 'a'}), A(O, b, {c: 'b'}), D(a, 'A', {c: 'a'}), D(b, 'B', {c: 'b'})];
      return {
        panels: [
          PO('Addition', 4.4, [L([a, s, b], {c: 'muted', dash: 1, w: 1.2}), A(O, s, {c: 'd', w: 2.6}), base, D(s, 'A+B', {c: 'd'})]),
          PO('Multiplication', 4.4, [
            ANG(O, 0, rad(ta), 0.75, null, {c: 'a'}),
            ANG(O, rad(tb), rad(tb + ta), 1.05, null, {c: 'a'}),
            ANG(O, 0, rad(tb), 0.5, null, {c: 'b'}),
            A(O, p, {c: 'd', w: 2.6}),
            base,
            D(p, 'AB', {c: 'd'}),
          ]),
        ],
        stats: [['A + B', fz(s)], ['AB', fz(p)], ['|A|·|B|', f(ra * rb)], ['arg A + arg B', `${f(ta + tb)}°`]],
        note: 'The blue arc, the angle of A, reappears on top of B’s angle: that is what “add the angles” means.',
      };
    },
  },

  parabolaLine: {
    title: 'A line may miss a parabola',
    subtitle: 'For x² = mx + c, “no real solution” has an honest geometric meaning',
    fig: '1.3a',
    formula: '$x^2=mx+c\\;\\Rightarrow\\; x=\\tfrac12\\left[m\\pm\\sqrt{m^2+4c}\\right]$',
    params: [
      S('m', 'slope m', -4, 4, 0.1, 1, 'Tilt of the line.'),
      S('c', 'intercept c', -8, 8, 0.1, 2, 'Slide the line down until it loses the parabola.'),
    ],
    compute({m, c}) {
      const disc = m * m + 4 * c;
      const xs = disc >= 0 ? [(m - Math.sqrt(disc)) / 2, (m + Math.sqrt(disc)) / 2] : [];
      return {
        panels: [P('y = x² and y = mx + c', [-5, 5], [-10, 20], [
          graph((x) => x * x, -5, 5, {c: 'a', w: 2.4}),
          graph((x) => m * x + c, -5, 5, {c: 'b', dash: 1}, 2),
          xs.map((x) => D([x, x * x], '', {open: 1})),
        ], {ratio: 1.15})],
        stats: [
          ['m² + 4c', f(disc)],
          ['solutions', disc >= 0 ? xs.map((x) => f(x)).join(', ') : `${f(m / 2)} ± ${f(Math.sqrt(-disc) / 2)}i`],
        ],
        note: disc < 0
          ? 'The line misses the curve: here complex roots could be dismissed as meaningless.'
          : 'Each crossing is a real root.',
      };
    },
  },

  cubicLine: {
    title: 'A line never misses a cubic',
    subtitle: 'Bombelli’s puzzle: a real root must exist even when the formula goes complex',
    fig: '1.3b',
    formula: '$x^3=3px+2q\\;\\Rightarrow\\; x=\\sqrt[3]{q+\\sqrt{q^2-p^3}}+\\sqrt[3]{q-\\sqrt{q^2-p^3}}$',
    params: [
      S('p', 'p', -3, 6, 0.1, 5, 'The line has slope 3p.'),
      S('q', 'q', -10, 10, 0.1, 2, 'The line has intercept 2q. Default: x³ = 15x + 4.'),
    ],
    compute({p, q}) {
      const {S: cube, x} = C.cardano(p, q);
      const real = x.filter((z) => Math.abs(z[1]) < 1e-6).map((z) => z[0]).sort((a, b) => a - b);
      const d = q * q - p ** 3;
      return {
        panels: [P('y = x³ and y = 3px + 2q', [-5.5, 5.5], [-100, 100], [
          graph((t) => t ** 3, -5, 5, {c: 'a', w: 2.4}),
          graph((t) => 3 * p * t + 2 * q, -5.5, 5.5, {c: 'b', dash: 1}, 2),
          real.map((t) => D([t, t ** 3], '', {open: 1})),
        ], {ratio: 1.15})],
        stats: [['q² − p³', f(d)], ['inside the cube root', fz(cube)], ['real roots', real.map((t) => f(t)).join(', ')]],
        note: d < 0
          ? 'q² < p³: the formula passes through complex numbers, yet all three roots are real.'
          : 'q² ≥ p³: only real square roots are needed.',
      };
    },
  },

  multiplyPlane: {
    title: 'Multiplying by A acts on the whole plane',
    subtitle: 'Every shape is turned by arg A and expanded by |A|',
    fig: '1.5',
    formula: '$z\\mapsto Az:\\quad\\text{rotate by }\\arg A\\text{, expand by }|A|$',
    params: [
      S('r', '|A|', 0.3, 2.2, 0.05, 1.8, 'Expansion factor.'),
      S('t', 'arg A', 0, 360, 1, 70, 'Rotation angle.', DEG),
    ],
    compute({r, t}) {
      const a = pol(r, rad(t));
      const b = [0.4, -0.95];
      const c = [1.35, -0.9];
      const shapes = [[O, b, add(b, c), c], [[-1.9, 1.1], [-0.6, 0.3], [-1.8, 0.3]], arc([-0.8, 1.5], 0.4, 0, TAU, 40)];
      const m = (pts) => pts.map((z) => mul(a, z));
      return {
        panels: [PO('Before (blue) and after (orange)', 5, [
          shapes.map((s) => F(s, 'a')),
          shapes.map((s) => F(m(s), 'b', {fo: 0.35})),
          D(b, 'B', {c: 'a', open: 1}),
          D(c, 'C', {c: 'a', open: 1}),
          D(mul(a, b), 'AB', {c: 'b', open: 1}),
          D(mul(a, c), 'AC', {c: 'b', open: 1}),
          D(mul(a, add(b, c)), 'A(B+C)', {c: 'b', open: 1}),
        ])],
        stats: [['A', fz(a)], ['A(B+C)', fz(mul(a, add(b, c)))], ['AB + AC', fz(add(mul(a, b), mul(a, c)))]],
        note: 'A parallelogram stays a parallelogram, which is exactly why A(B+C) = AB + AC.',
      };
    },
  },

  multiplySteps: {
    title: 'Why the angles add',
    subtitle: 'Walk a steps along z, turn left 90°, walk b steps along iz',
    fig: '1.6',
    formula: '$(a+ib)\\,z = az + b\\,(iz)$',
    params: [
      S('a', 'a', 1, 5, 1, 4, 'Steps taken along z.'),
      S('b', 'b', 0, 5, 1, 3, 'Steps taken along iz.'),
      S('t', 'arg z', -180, 180, 1, -20, 'Direction of z (with |z| = 1).', DEG),
    ],
    compute({a, b, t}) {
      const z = pol(1, rad(t));
      const iz = mul(I, z);
      const corner = scale(z, a);
      const end = add(corner, scale(iz, b));
      const phi = Math.atan2(b, a);
      return {
        panels: [
          P('The number A = a + ib', [-1, 6], [-1, 6], [
            F([O, [a, 0], [a, b]], 'c'),
            ANG(O, 0, phi, 1, 'φ', {c: 'c'}),
            A(O, [a, b]),
            D([a, b], 'A'),
          ]),
          PO('The same triangle, built on z', 7.4, [
            F([O, corner, end], 'c'),
            C.range(a).map((k) => A(scale(z, k), scale(z, k + 1), {c: 'a', label: k === 0 ? 'z' : ''})),
            C.range(b).map((k) => A(add(corner, scale(iz, k)), add(corner, scale(iz, k + 1)), {c: 'b', label: k === 0 ? 'iz' : ''})),
            b ? right(corner, scale(z, -1), iz, 0.4) : [],
            ANG(O, rad(t), rad(t) + phi, 1.5, 'φ', {c: 'c'}),
            A(O, end, {w: 2.6}),
            D(end, 'Az'),
          ]),
        ],
        stats: [['|A|', f(Math.hypot(a, b))], ['φ = arg A', fdeg(phi, 1)], ['|Az| / |z|', f(abs(end))], ['turn from z to Az', fdeg(arg(C.div(end, z)), 1)]],
        note: 'The two green triangles are similar, so Az lies at angle φ from z and is |A| times as long.',
      };
    },
  },

  eulerOrbit: {
    title: 'Euler’s formula as a journey',
    subtitle: 'If velocity is always i times position, you must go round the unit circle',
    fig: '1.7 and 1.8',
    formula: '$\\v{Z}(\\v{t})=e^{\\v{i}\\v{t}},\\qquad \\v{V}=\\dot{\\v{Z}}=\\v{i}\\v{Z}$',
    params: [
      S('t', 'time t', 0, 6.28, 0.02, 0.9, 'Radians travelled, because the speed is 1.', {loop: true, color: 't'}),
      S('d', 'time step δ', 0.02, 1.5, 0.02, 0.5, 'Shrink δ: the average velocity M/δ turns into V.', {color: 'delta'}),
    ],
    compute({t, d}) {
      const z = pol(1, t);
      const z2 = pol(1, t + d);
      const v = mul(I, z);
      const avg = scale(sub(z2, z), 1 / d);
      const ghosts = C.range(Math.floor(t / 0.15)).map((k) => k * 0.15);
      return {
        panels: [
          PO('Position and velocity', 2.2, [
            CIR(O, 1, {dash: 1, w: 1}),
            L(arc(O, 1, 0, t), {c: 't', w: 2.6}),
            ghosts.map((s) => A(pol(1, s), add(pol(1, s), pol(1, s + Math.PI / 2)), {c: 'b', w: 0.8, o: 0.35})),
            A(O, z, {c: 'a', label: 'Z'}),
            A(z, add(z, v), {c: 'b'}),
            T(add(z, v), 'V = iZ', {c: 'b', push: t + Math.PI / 2}),
            right(z, scale(z, -1), v, 0.13),
            D(z, '', {c: 'a'}),
          ]),
          PO('Average velocity over a step δ', 2.2, [
            CIR(O, 1, {w: 1.2}),
            A(O, z, {c: 'a'}),
            A(O, z2, {c: 'a', dash: 1}),
            A(z, add(z, v), {c: 'b'}),
            A(z, add(z, avg), {c: 'delta'}),
            T(add(z, v), 'V', {c: 'b', push: t + 0.8}),
            T(add(z, avg), 'M/δ', {c: 'delta', push: arg(avg) + 0.6}),
            A(z, z2, {c: 'delta', w: 2.6}),
            D(z, 'Z(t)', {c: 'a'}),
            D(z2, 'Z(t+δ)', {c: 'a', open: 1, at: [-z2[0], z2[1]]}),
          ]),
        ],
        stats: [['e^(it)', fz(z)], ['speed |V|', '1'], ['|V − M/δ|', f(abs(sub(v, avg)), 3)]],
        note: 'Velocity at right angles to position never changes the distance from 0, and unit speed makes angle equal time.',
      };
    },
  },

  eulerSeries: {
    title: 'Euler’s formula as hinged rods',
    subtitle: 'Straight rods give e^θ; bend every joint by 90° and you get e^(iθ)',
    fig: '1.9',
    formula: '$e^{\\v{i}\\v{theta}}=1+\\v{i}\\v{theta}+\\frac{(\\v{i}\\v{theta})^2}{2!}+\\frac{(\\v{i}\\v{theta})^3}{3!}+\\cdots$',
    params: [
      S('h', 'bend × i', 0, 90, 1, 90, '0° gives the real series for e^θ; 90° gives e^(iθ).', {unit: '°', color: 'i'}),
      S('t', 'θ', 0, 3.14, 0.02, 1.7, 'Rod k has length θᵏ/k!.', {color: 'theta'}),
      S('n', 'rods', 1, 14, 1, 12, 'How many terms of the series to lay down.'),
    ],
    compute({h, t, n}) {
      const pts = [O];
      let len = 1;
      for (let k = 0; k < n; k++) {
        pts.push(add(pts[k], pol(len, k * rad(h))));
        len *= t / (k + 1);
      }
      const end = pts[n];
      return {
        panels: [P('Rods laid end to end', ...fit([...pts, [-1, -1], [1, 1]], 1.2), [
          CIR(O, 1, {dash: 1, w: 1}),
          pts.slice(1).map((z, k) => A(pts[k], z, {c: 'abcd'[k % 4], w: 2.4})),
          A(O, end, {c: 'theta', w: 1.2, dash: 1}),
          D(end, '', {c: 'theta', r: 5}),
        ])],
        stats: [
          ['end point', fz(end, 3)],
          ['distance from 0', f(abs(end), 3)],
          ['angle (radians)', f(arg(end), 3)],
          ['cos θ + i sin θ', fz(pol(1, t), 3)],
        ],
        note: h === 90 ? 'With enough rods, the bent chain lands on the unit circle at angle θ.' : 'Keep bending: the end swings round towards the unit circle.',
      };
    },
  },

  cosSin: {
    title: 'Cosine and sine from two rotating arrows',
    subtitle: 'Add e^(iθ) and e^(−iθ) for the cosine; subtract them for the sine',
    fig: '1.10',
    formula: '$e^{\\v{i}\\v{theta}}+e^{-\\v{i}\\v{theta}}=2\\v{cos}\\v{theta},\\qquad e^{\\v{i}\\v{theta}}-e^{-\\v{i}\\v{theta}}=2\\v{i}\\v{sin}\\v{theta}$',
    params: [S('t', 'θ', 0, 360, 1, 40, 'The two arrows are mirror images in the real axis.', {...DEG, color: 'theta'})],
    compute({t}) {
      const a = pol(1, rad(t));
      const b = conj(a);
      const both = [CIR(O, 1, {dash: 1, w: 1}), A(O, a, {c: 'a', label: 'e^{iθ}'}), A(O, b, {c: 'b', label: 'e^{−iθ}'})];
      const s = add(a, b);
      return {
        panels: [
          PO('Sum', 2.5, [both, L([a, s, b], {c: 'muted', dash: 1}), A(O, s, {c: 'd', w: 3}), D(s, '2cos θ', {c: 'd', open: 1, at: [0, 1]})]),
          PO('Difference', 2.5, [both, A(b, a, {c: 'c', w: 3, label: '2i sin θ'})]),
        ],
        stats: [['2 cos θ', f(s[0])], ['2 sin θ', f(a[1] - b[1])]],
        note: 'The sum is always real and the difference is always imaginary.',
      };
    },
  },

  trigAdd: {
    title: 'Trigonometric identities for free',
    subtitle: 'Multiply unit arrows, or take powers of 1 + iT, then read off the parts',
    fig: '1.11',
    formula: '$e^{i(\\theta+\\phi)}=e^{i\\theta}e^{i\\phi},\\qquad \\tan 3\\theta=\\dfrac{3T-T^3}{1-3T^2}$',
    params: [
      S('t', 'θ (left panel)', 0, 180, 1, 48, 'Angle of the first arrow.', {unit: '°'}),
      S('p', 'φ (left panel)', 0, 180, 1, 110, 'Angle of the second arrow.', {unit: '°'}),
      S('T', 'T = tan θ (right panel)', 0.05, 1.2, 0.01, 0.35, 'Height of the point 1 + iT.'),
    ],
    compute({t, p, T: tt}) {
      const a = pol(1, rad(t));
      const b = pol(1, rad(p));
      const ab = mul(a, b);
      const z = [1, tt];
      const pw = [z, C.ipow(z, 2), C.ipow(z, 3)];
      const th = Math.atan(tt);
      const h = C.nice(Math.max(...pw.map(abs)));
      return {
        panels: [
          PO('Adding angles', 1.5, [
            CIR(O, 1, {dash: 1, w: 1}),
            ANG(O, 0, rad(t), 0.3, 'θ', {c: 'a'}),
            ANG(O, rad(p), rad(p + t), 0.45, 'θ', {c: 'a'}),
            A(O, a, {c: 'a'}),
            A(O, b, {c: 'b'}),
            A(O, ab, {c: 'd'}),
            D(a, 'e^{iθ}', {c: 'a'}),
            D(b, 'e^{iφ}', {c: 'b'}),
            D(ab, 'e^{i(θ+φ)}', {c: 'd'}),
          ]),
          PO('Powers of z = 1 + iT', h, [
            L([[1, 0], z], {c: 'muted', dash: 1}),
            pw.map((w, k) => [
              ANG(O, k * th, (k + 1) * th, h * (0.18 + 0.08 * k), 'θ', {c: 'c'}),
              A(O, w, {c: 'abd'[k]}),
              D(w, ['z', 'z²', 'z³'][k], {c: 'abd'[k]}),
            ]),
          ]),
        ],
        stats: [
          ['cos(θ+φ)', f(ab[0], 3)],
          ['cosθcosφ − sinθsinφ', f(a[0] * b[0] - a[1] * b[1], 3)],
          ['slope of z³', f(pw[2][1] / pw[2][0], 3)],
          ['(3T−T³)/(1−3T²)', f((3 * tt - tt ** 3) / (1 - 3 * tt * tt), 3)],
        ],
        note: 'z³ = (1 − 3T²) + i(3T − T³), and its slope is tan 3θ.',
      };
    },
  },

  quadSquares: {
    title: 'Squares on a quadrilateral',
    subtitle: 'Reshape it however you like: the two segments stay equal and perpendicular',
    fig: '1.12 and 1.15a',
    formula: '$A+iB=0\\quad\\Longleftrightarrow\\quad A,\\,B\\text{ are equal in length and perpendicular}$',
    params: [
      S('x2', 'third corner: x', 0.5, 4, 0.05, 2.9),
      S('y2', 'third corner: y', -3, 2, 0.05, -1.1),
      S('x3', 'fourth corner: x', -1, 3, 0.05, 1.5, 'Also the free corner of the triangle.'),
      S('y3', 'fourth corner: y', -4, -0.5, 0.05, -2.4, 'Also the free corner of the triangle.'),
    ],
    compute({x2, y2, x3, y3}) {
      const V = [O, [2.2, 0.7], [x2, y2], [x3, y3]];
      const sq = (a, b) => {
        const n = mul(I, sub(b, a));
        return {pts: [a, b, add(b, n), add(a, n)], c: add(C.mid(a, b), scale(n, 0.5))};
      };
      const s = V.map((v, k) => sq(v, V[(k + 1) % 4]));
      const [p, q, r, u] = s.map((k) => k.c);
      const len = (a, b) => f(abs(sub(a, b)), 3);
      const t1 = sq(V[0], V[1]);
      const t2 = sq(V[3], V[0]);
      const m = C.mid(V[1], V[3]);
      const view = [[-5, 8], [-8, 5]];
      return {
        panels: [
          P('Quadrilateral: join the centres of opposite squares', ...view, [
            s.map((k) => F(k.pts, 'a', {fo: 0.14})),
            L(V, {closed: true, w: 2.2}),
            A(p, r, {c: 'b', w: 2.6}),
            A(q, u, {c: 'd', w: 2.6}),
            D(p, 'p', {open: 1}),
            D(q, 'q', {open: 1}),
            D(r, 'r', {open: 1}),
            D(u, 's', {open: 1}),
          ], {axes: false}),
          P('Triangle: two squares and a midpoint', ...view, [
            F(t1.pts, 'a', {fo: 0.14}),
            F(t2.pts, 'a', {fo: 0.14}),
            L([V[0], V[1], V[3]], {closed: true, w: 2.2}),
            L([t1.c, m], {c: 'b', dash: 1}),
            L([t2.c, m], {c: 'd', dash: 1}),
            right(m, sub(t1.c, m), sub(t2.c, m), 0.45),
            D(t1.c, 'p', {open: 1}),
            D(t2.c, 's', {open: 1}),
            D(m, 'm'),
          ], {axes: false}),
        ],
        stats: [
          ['|pr|', len(p, r)],
          ['|qs|', len(q, u)],
          ['angle between', fdeg(Math.abs(arg(C.div(sub(r, p), sub(u, q)))))],
          ['|pm| and |sm|', `${len(t1.c, m)}, ${len(t2.c, m)}`],
        ],
        note: 'The right-hand result is the key lemma: quarter turns about s and p combine into a half turn about m.',
      };
    },
  },

  translateRotate: {
    title: 'Rotating about any point',
    subtitle: 'Bring a to the origin, rotate there, put it back',
    fig: '1.13',
    formula: '$\\mathcal R_a^{\\theta}=\\mathcal T_a\\circ\\mathcal R_0^{\\theta}\\circ\\mathcal T_a^{-1}:\\quad z\\mapsto e^{i\\theta}(z-a)+a$',
    params: [
      S('s', 'progress', 0, 3, 0.02, 3, '0–1 translate by −a · 1–2 rotate about 0 · 2–3 translate by a.'),
      S('t', 'θ', -180, 180, 1, 80, 'Rotation angle.', {unit: '°'}),
      S('x', 'Re a', -2.5, 2.5, 0.1, 2),
      S('y', 'Im a', -2.5, 2.5, 0.1, 1.2),
    ],
    compute({s, t, x, y}) {
      const a = [x, y];
      const part = (k) => Math.max(0, Math.min(1, s - k));
      const go = (z) => add(mul(pol(1, rad(t) * part(1)), sub(z, scale(a, part(0)))), scale(a, part(2)));
      const start = FLAG.map((z) => add(a, [0.8, 0.2], z));
      const v = [1.6, 0.5];
      const w = [-1, 1.7];
      const base = [-1.2, -1.3];
      const flag = (o, c) => F(FLAG.map((z) => add(o, z)), c, {fo: 0.3});
      return {
        panels: [
          PO('Three moves make one rotation about a', 4.6, [
            F(start, 'muted'),
            F(start.map((z) => C.rotAbout(z, a, rad(t))), 'muted', {fill: false, dash: 1}),
            F(start.map(go), 'b', {fo: 0.4}),
            L([go(a), go(start[0])], {c: 'b', dash: 1, w: 1}),
            D(go(a), '', {c: 'b', open: 1}),
            D(a, 'a'),
            D(O, '0', {open: 1}),
          ]),
          PO('Translations simply add', 2.6, [
            flag(base, 'a'),
            flag(add(base, v), 'a'),
            flag(add(base, v, w), 'b'),
            A(base, add(base, v), {c: 'a', label: 'v'}),
            A(add(base, v), add(base, v, w), {c: 'a', label: 'w'}),
            A(base, add(base, v, w), {c: 'b', label: 'v+w'}),
          ], {axes: false}),
        ],
        stats: [['rule', 'z ↦ e^(iθ)z + k'], ['k = a(1 − e^(iθ))', fz(mul(a, sub([1, 0], pol(1, rad(t)))))]],
        note: 'So a rotation about a is a rotation about 0 followed by a single translation k.',
      };
    },
  },

  twoRotations: {
    title: 'Two rotations make one',
    subtitle: 'Rotate θ about a, then φ about b. Where is the new centre c?',
    fig: '1.14 and 1.30',
    formula: '$\\mathcal R_b^{\\phi}\\circ\\mathcal R_a^{\\theta}=\\mathcal R_c^{\\theta+\\phi},\\qquad c=\\dfrac{ae^{i\\phi}(1-e^{i\\theta})+b(1-e^{i\\phi})}{1-e^{i(\\theta+\\phi)}}$',
    params: [
      S('t', 'θ, about a', 10, 350, 1, 100, '', {unit: '°'}),
      S('p', 'φ, about b', 10, 350, 1, 80, 'Set θ = φ = 180° for a pure translation by 2(b − a).', {unit: '°'}),
      S('s', 'progress', 0, 2, 0.02, 2, '0–1 performs the first rotation, 1–2 the second.'),
    ],
    compute({t, p, s}) {
      const a = [1.4, -0.6];
      const b = [-1.4, -0.6];
      const [th, ph] = [rad(t), rad(p)];
      const full = t + p === 360;
      const go = (z) => C.rotAbout(C.rotAbout(z, a, th * Math.min(1, s)), b, ph * Math.max(0, s - 1));
      const flag = FLAG.map((z) => add([2.3, 0.8], z));
      const z0 = flag[0];
      const z1 = C.rotAbout(z0, a, th);
      const z2 = C.rotAbout(z1, b, ph);
      const k = add(mul(a, mul(pol(1, ph), sub([1, 0], pol(1, th)))), mul(b, sub([1, 0], pol(1, ph))));
      const c = full ? null : C.div(k, sub([1, 0], pol(1, th + ph)));
      const swing = (o, z, ang, col) => L(arc(o, abs(sub(z, o)), arg(sub(z, o)), arg(sub(z, o)) + ang), {c: col, dash: 1, w: 1.3});
      return {
        panels: [PO('First about a (blue), then about b (orange)', 4.8, [
          F(flag, 'muted'),
          F(flag.map(go), 'b', {fo: 0.4}),
          swing(a, z0, th * Math.min(1, s), 'a'),
          s > 1 ? swing(b, z1, ph * (s - 1), 'b') : [],
          c
            ? [L([a, b, c], {closed: true, c: 'd', w: 1.2}), L([z0, c, z2], {c: 'd', dash: 1, w: 1.2}), D(c, 'c', {c: 'd'})]
            : A(z0, z2, {c: 'd', w: 2.4}),
          D(a, 'a', {c: 'a', at: [1, 1]}),
          D(b, 'b', {c: 'b', at: [-1, 1]}),
          D(z0, 'z', {open: 1}),
          D(z2, '', {open: 1}),
        ], {axes: false})],
        stats: [
          ['total angle', `${f(t + p)}°`],
          ['centre c', c ? fz(c) : 'none'],
          ['single move', c ? 'rotation' : `translation ${fz(sub(z2, z0))}`],
        ],
        note: c
          ? 'While θ + φ is below 360°, the purple triangle has angles θ/2 at a and φ/2 at b: the two-mirror construction of section 1.4. As θ + φ nears 360° the centre leaves the frame.'
          : 'θ + φ is a full turn, so directions are unchanged: the result is a translation.',
      };
    },
  },

  spiral: {
    title: 'Velocity on a spiral',
    subtitle: 'Differentiating e^(at) cos bt without any product rule',
    fig: '1.15b and 1.16',
    formula: '$Z(t)=e^{at}e^{ibt},\\qquad V=\\dot Z=(a+ib)\\,Z$',
    params: [
      S('t', 'time t', 0, 6, 0.02, 2.4, '', {loop: true}),
      S('a', 'growth a', -0.6, 0.5, 0.01, 0.3, 'Radial part of the velocity, per unit length.'),
      S('b', 'spin b', -2, 2, 0.05, 1, 'Tangential part of the velocity, per unit length.'),
    ],
    compute({t, a, b}) {
      const at = (s) => C.exp([a * s, b * s]);
      const z = at(t);
      const k = [a, b];
      const v = mul(k, z);
      const radial = scale(z, a);
      const h = C.nice(Math.max(1.2, abs(z) * 1.1, abs(add(z, v))));
      return {
        panels: [
          PO('The spiralling particle', h, [
            CIR(O, 1, {dash: 1, w: 1}),
            L(C.sample(at, 0, 6, 220), {c: 'muted', w: 1.2}),
            L(C.sample(at, 0, t, 200), {w: 2.4}),
            F([z, add(z, radial), add(z, v)], 'c'),
            A(O, z, {c: 'a', label: 'Z'}),
            A(z, add(z, radial), {c: 'c'}),
            A(add(z, radial), add(z, v), {c: 'c'}),
            A(z, add(z, v), {c: 'b', label: 'V', w: 2.6}),
            D(z, ''),
          ]),
          PO('The multiplier a + ib', 2.4, [
            CIR(O, 1, {dash: 1, w: 1}),
            F([O, [a, 0], k], 'c'),
            A(O, k, {c: 'b'}),
            D(k, 'a+ib', {c: 'b'}),
            D([1, 0], '1', {open: 1, at: [1, 1]}),
          ]),
        ],
        stats: [['Z', fz(z)], ['V', fz(v)], ['|V| / |Z|', f(abs(k))], ['angle from Z to V', fdeg(arg(k), 1)]],
        note: 'The green triangle on the spiral is the one on the right, enlarged by |Z| and turned. The angle between Z and V never changes.',
      };
    },
  },

  polyRoots: {
    title: 'Reading a polynomial from its roots',
    subtitle: 'Draw an arrow from each root to z, then multiply the arrows',
    fig: '1.17',
    formula: '$P(z)=(z-c_1)(z-c_2)(z-c_3)=R_1R_2R_3\\,e^{i(\\phi_1+\\phi_2+\\phi_3)}$',
    params: [
      S('x', 'Re z', -1.8, 1.8, 0.02, 0.4),
      S('y', 'Im z', -1.8, 1.8, 0.02, 1.3, 'Try steering z onto a root.'),
    ],
    compute({x, y}) {
      const z = [x, y];
      const roots = [[-1.1, 0.4], [0.6, -0.8], [1.2, 0.5]];
      const arrows = roots.map((c) => sub(z, c));
      const w = arrows.reduce(mul, [1, 0]);
      return {
        panels: [
          PO('Arrows from the roots to z', 2.2, [
            arrows.map((_, k) => [
              A(roots[k], z, {c: 'abc'[k], label: `R_{${k + 1}}`}),
              D(roots[k], `c_{${k + 1}}`, {c: 'abc'[k], open: 1}),
            ]),
            D(z, 'z'),
          ]),
          PO('Their product, P(z)', C.nice(Math.max(1.5, abs(w))), [A(O, w, {c: 'd', w: 2.6}), D(w, 'P(z)', {c: 'd'})]),
        ],
        stats: [
          ['R₁R₂R₃', f(arrows.reduce((s, a) => s * abs(a), 1))],
          ['φ₁+φ₂+φ₃', fdeg(arrows.reduce((s, a) => s + arg(a), 0))],
          ['P(z)', fz(w)],
        ],
        note: 'When z reaches a root one arrow has zero length, so the product collapses to 0.',
      };
    },
  },

  cotes: {
    title: 'Cotes’s polygon and the roots of unity',
    subtitle: 'Multiply the distances from P to every corner of a regular n-gon',
    fig: '1.18 and 1.19',
    formula: '$PC_1\\cdot PC_2\\cdots PC_n=|x^n-1|,\\qquad C_{k+1}=e^{i2\\pi k/n}$',
    params: [
      S('n', 'corners n', 2, 14, 1, 5, 'The corners are the n solutions of zⁿ = 1.'),
      S('x', 'x = OP', 0, 2, 0.01, 1.7, 'P slides along the real axis.'),
    ],
    compute({n, x}) {
      const c = C.range(n).map((k) => pol(1, (TAU * k) / n));
      const p = [x, 0];
      return {
        panels: [PO('Regular n-gon in the unit circle', 2.2, [
          CIR(O, 1, {dash: 1, w: 1}),
          L(c, {closed: true, w: 2.6}),
          c.map((z) => L([p, z], {c: 'b', w: 1.2})),
          c.map((z, k) => D(z, n <= 8 ? `C_{${k + 1}}` : '', {c: 'a', open: 1})),
          D(p, 'P', {c: 'b', at: [1, 1]}),
        ])],
        stats: [
          ['product of distances', f(c.reduce((s, z) => s * abs(sub(p, z)), 1), 3)],
          ['|xⁿ − 1|', f(Math.abs(x ** n - 1), 3)],
          ['angle between roots', `${f(360 / n, 1)}°`],
        ],
        note: 'Roots above the axis pair with roots below it: each conjugate pair gives one real quadratic factor of xⁿ − 1.',
      };
    },
  },

  dotCross: {
    title: 'Dot and cross product in one multiplication',
    subtitle: 'Turn the picture so that a lies on the real axis, then read off b’s parts',
    fig: '1.20 and 1.21',
    formula: '$\\bar a\\,b=|a||b|e^{i\\theta}=\\mathbf a\\cdot\\mathbf b+i\\,(\\mathbf a\\times\\mathbf b)$',
    params: [
      S('ra', '|a|', 0.3, 2, 0.05, 1.8),
      S('ta', 'arg a', -180, 180, 1, 35, '', DEG),
      S('rb', '|b|', 0.3, 2, 0.05, 1.3),
      S('tb', 'arg b', -180, 180, 1, 80, '', DEG),
    ],
    compute({ra, ta, rb, tb}) {
      const a = pol(ra, rad(ta));
      const b = pol(rb, rad(tb));
      const w = mul(conj(a), b);
      const foot = scale(a, w[0] / (ra * ra));
      return {
        panels: [
          PO('a, b and the parallelogram they span', 3.2, [
            F([O, a, add(a, b), b], w[1] >= 0 ? 'c' : 'b', {fo: 0.15, dash: 1}),
            L([b, foot], {c: 'muted', dash: 1}),
            L([O, foot], {c: 'd', w: 5, o: 0.5}),
            A(O, a, {c: 'a'}),
            A(O, b, {c: 'b'}),
            D(a, 'a', {c: 'a'}),
            D(b, 'b', {c: 'b'}),
          ]),
          PO('The product (conjugate of a) × b', 4.6, [
            F([O, [w[0], 0], w], 'd'),
            L([[w[0], 0], w], {c: 'c', w: 3}),
            L([O, [w[0], 0]], {c: 'd', w: 3}),
            A(O, w),
          ]),
        ],
        stats: [['a · b (purple)', f(w[0])], ['a × b (green)', f(w[1])], ['angle θ from a to b', fdeg(arg(w))]],
        note: 'The cross product is the signed area of the parallelogram: positive (green) when b is anticlockwise from a, negative (orange) when clockwise.',
      };
    },
  },
};
