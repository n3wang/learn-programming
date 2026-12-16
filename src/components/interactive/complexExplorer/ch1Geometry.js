import * as C from './cx';
import {L, A, D, T, F, CIR, ANG, P, PO, arc, S, DEG, FLAG} from './draw';

const {add, sub, mul, scale, conj, abs, arg, pol, rad, f, fz, fdeg, TAU, O} = C;
const cross = (p, q) => p[0] * q[1] - p[1] * q[0];

/** Chapter 1, sections 1.3.6 (areas) and 1.4 (transformations and Euclidean geometry). */
export const CH1_GEOMETRY = {
  signedArea: {
    title: 'Area from any vantage point',
    subtitle: 'Move the origin: the signed triangles always total the same area',
    fig: '1.22',
    formula: '$\\mathcal A=\\tfrac12\\,\\mathrm{Im}\\left[\\bar a b+\\bar b c+\\bar c d+\\bar d a\\right]$',
    params: [
      S('x', 'origin: x', -4, 4, 0.05, -0.2),
      S('y', 'origin: y', -3, 3, 0.05, 0.2, 'Move it outside and some triangles turn negative.'),
    ],
    compute({x, y}) {
      const o = [x, y];
      const V = [[1.9, 0.8], [-1.2, 1.6], [-1, -1.6], [1.6, -1.8]];
      const area = V.map((v, k) => 0.5 * cross(sub(v, o), sub(V[(k + 1) % 4], o)));
      return {
        panels: [P('Green counts +, orange counts −', [-4.4, 4.4], [-3.4, 3.4], [
          V.map((v, k) => F([o, v, V[(k + 1) % 4]], area[k] >= 0 ? 'c' : 'b', {fo: 0.22, w: 1})),
          L(V, {closed: true, w: 2.6}),
          V.map((v, k) => D(v, 'abcd'[k], {open: 1})),
          D(o, '0', {c: 'd', r: 5, at: [-1, 1]}),
        ], {axes: false})],
        stats: [...area.map((v, k) => [`0${'abcd'[k]}${'bcda'[k]}`, f(v)]), ['total', f(area.reduce((s, v) => s + v, 0))]],
        note: 'Whatever is over-counted outside the quadrilateral is subtracted again by the negative triangles.',
      };
    },
  },

  motions: {
    title: 'Direct and opposite motions',
    subtitle: 'Once A′ and B′ are known, only a flip is left to decide',
    fig: '1.23, 1.26 and 1.27',
    formula: '$\\text{direct: } z\\mapsto e^{i\\theta}z+v\\qquad\\text{opposite: } z\\mapsto e^{i\\theta}\\bar z+v$',
    params: [
      {key: 'k', label: 'kind of motion', default: 0, options: [{value: 0, label: 'Direct'}, {value: 1, label: 'Opposite'}]},
      S('t', 'θ', -180, 180, 1, 35, '', DEG),
      S('x', 'Re v', -1, 4, 0.1, 2.4),
      S('y', 'Im v', -2, 2, 0.1, 0.4),
    ],
    compute({k, t, x, y}) {
      const go = (z, flip) => add(mul(pol(1, rad(t)), flip ? conj(z) : z), [x, y]);
      const shift = (z) => add(z, [-4.4, 0]); // draw the original to the left of its own frame
      const tri = [[0, 0], [2.6, 0], [1.9, 1.5]];
      const img = tri.map((z) => go(z, k));
      const other = tri.map((z) => go(z, !k));
      const orient = (p) => cross(sub(p[1], p[0]), sub(p[2], p[0]));
      const dir = scale(sub(img[1], img[0]), 1.2);
      const centroid = scale(add(...img), 1 / 3);
      const away = (z) => [z[0] - centroid[0], centroid[1] - z[1]];
      return {
        panels: [P('Triangle (blue) and its image', [-5, 7], [-4.2, 4.2], [
          F(tri.map(shift), 'a', {fo: 0.3}),
          ['A', 'B', 'C'].map((s, i) => D(shift(tri[i]), s, {c: 'a', open: 1, at: [[-1, 1], [1, 1], [0, -1]][i]})),
          L([sub(img[0], dir), add(img[1], dir)], {c: 'muted', dash: 1, w: 1}),
          F(other, 'muted', {fill: false, dash: 1}),
          F(img, k ? 'b' : 'c', {fo: 0.35}),
          ['A′', 'B′', 'C′'].map((s, i) => D(img[i], s, {open: 1, at: away(img[i])})),
        ], {axes: false})],
        stats: [['lengths', 'preserved'], ['size of angles', 'preserved'], ['sense of angles', orient(img) * orient(tri) > 0 ? 'preserved' : 'reversed']],
        note: 'The dashed triangle is the only other candidate: the mirror image in the line A′B′.',
      };
    },
  },

  klein: {
    title: 'Klein’s idea: geometry is what a group leaves alone',
    subtitle: 'Enlarge the group of allowed transformations and fewer properties survive',
    fig: '1.24',
    formula: '$\\text{geometry}=\\{\\text{properties unchanged by every transformation in the group}\\}$',
    params: [
      {
        key: 'g',
        label: 'group',
        default: 3,
        options: ['Motions', 'Similarities', 'Affine', 'Projective'].map((label, value) => ({value, label})),
      },
      S('s', 'strength', 0, 1, 0.01, 0.8, 'How far to push the transformation.'),
    ],
    compute({g, s}) {
      const q = 1.3;
      const corners = [[-q, -q], [q, -q], [q, q], [-q, q]];
      const move = ([x, y]) => {
        let z = [x, y];
        if (g >= 2) z = [x + 0.6 * s * y, y * (1 - 0.35 * s)];
        if (g === 3) z = scale(z, 1 / (1 + s * (0.3 * x + 0.22 * y)));
        return mul(z, pol(g === 1 ? 1 + 0.5 * s : 1, 0.7 * s));
      };
      // Re-centre the image (a translation belongs to every one of the four groups).
      const middle = scale(add(...corners.map(move)), 1 / 4);
      const go = (z) => sub(move(z), middle);
      const im = corners.map(go);
      const angleOf = (a, b) => Math.abs(C.deg(arg(C.div(a, b))));
      const corner = angleOf(sub(im[1], im[0]), sub(im[3], im[0]));
      const tilt = angleOf(sub(im[1], im[0]), sub(im[2], im[3]));
      const row = [-q, -q / 2, q / 2, q].map((x) => go([x, -q]));
      const d = (i, j) => abs(sub(row[i], row[j]));
      const ks = [-1, -0.5, 0, 0.5, 1].map((k) => k * q);
      const grid = (h, o) => ks.map((k) => [L([h([k, -q]), h([k, q])], o), L([h([-q, k]), h([q, k])], o)]);
      return {
        panels: [
          PO('The figure F', 3.6, [F(corners, 'a'), grid((z) => z, {w: 1.2, c: 'a'})], {axes: false}),
          PO('Its image', 3.6, [F(im, 'b'), grid(go, {w: 1.2, c: 'b'}), row.map((z) => D(z, '', {r: 3}))], {axes: false}),
        ],
        stats: [
          ['bottom edge (was 2.6)', f(d(0, 3))],
          ['corner angle (was 90°)', `${f(corner, 1)}°`],
          ['opposite sides', tilt < 0.05 ? 'parallel' : `${f(tilt, 1)}° apart`],
          ['cross-ratio (was 9)', f((d(0, 2) * d(1, 3)) / (d(0, 1) * d(2, 3)), 3)],
        ],
        note: 'Length survives only motions, angle survives similarities, parallelism survives affine maps. Straight lines and the cross-ratio of the four dots survive even projection.',
      };
    },
  },

  trilateration: {
    title: 'Three distances pin down a point',
    subtitle: 'Two distances leave a mirror image; the third one decides',
    fig: '1.25',
    formula: '$(PA,\\,PB,\\,PC)\\text{ determines }P\\text{ when }A,B,C\\text{ are not collinear}$',
    params: [
      S('x', 'P: x', -2.5, 2.5, 0.05, -0.2),
      S('y', 'P: y', -2.2, 2.2, 0.05, -1.7, 'Cross the line AB and Q meets P.'),
    ],
    compute({x, y}) {
      const [a, b, c] = [[-1.8, 0], [1.8, -0.6], [-0.4, 1.2]];
      const p = [x, y];
      const u = scale(sub(b, a), 1 / abs(sub(b, a)));
      const q = add(a, mul(mul(u, u), conj(sub(p, a))));
      const d = (m, n) => abs(sub(m, n));
      return {
        panels: [P('Circles centred at A and B, both through P', [-4, 4], [-3, 3], [
          F([a, b, c], 'a'),
          CIR(a, d(a, p), {c: 'a', dash: 1, w: 1.2}),
          CIR(b, d(b, p), {c: 'b', dash: 1, w: 1.2}),
          L([a, p], {c: 'a'}),
          L([b, p], {c: 'b'}),
          L([c, p], {c: 'c'}),
          L([c, q], {c: 'c', dash: 1}),
          D(a, 'A', {open: 1}),
          D(b, 'B', {open: 1}),
          D(c, 'C', {open: 1}),
          D(q, 'Q', {c: 'muted'}),
          D(p, 'P'),
        ], {axes: false})],
        stats: [['PA = QA', f(d(a, p))], ['PB = QB', f(d(b, p))], ['PC', f(d(c, p))], ['QC', f(d(c, q))]],
        note: 'Consequence: a distance-preserving map is completely known once you know where it sends one triangle.',
      };
    },
  },

  directMotion: {
    title: 'Every direct motion is a single rotation',
    subtitle: 'Find the centre O that carries segment AB onto A′B′',
    fig: '1.28',
    formula: '$z\\mapsto e^{i\\theta}z+v\\;\\text{ fixes }\\;O=\\dfrac{v}{1-e^{i\\theta}}\\qquad(\\theta\\ne0)$',
    params: [
      S('s', 'progress', 0, 1, 0.01, 1, 'Carry AB along the rotation about O.'),
      S('t', 'angle θ', -180, 180, 1, 70, 'At θ = 0 the centre runs off to infinity.', {unit: '°'}),
      S('x', 'A′: x', -2.5, 2.5, 0.05, 0.6),
      S('y', 'A′: y', -2.5, 2.5, 0.05, 1.6),
    ],
    compute({s, t, x, y}) {
      const [a, b] = [[1.4, -0.8], [3, -1.2]];
      const th = rad(t);
      const a1 = [x, y];
      const b1 = add(a1, mul(pol(1, th), sub(b, a)));
      const v = sub(a1, mul(pol(1, th), a));
      const o = t === 0 ? null : C.div(v, sub([1, 0], pol(1, th)));
      const go = (z) => (o ? C.rotAbout(z, o, th * s) : add(z, scale(v, s)));
      const trail = (z) => L(C.sample((k) => C.rotAbout(z, o, th * k), 0, s, 40), {c: 'muted', w: 1.2});
      return {
        panels: [PO('AB (blue) moving to A′B′ (orange)', 5, [
          o
            ? [
                L([a, o, a1], {c: 'd', dash: 1, w: 1.2}),
                L([b, o, b1], {c: 'd', dash: 1, w: 1.2}),
                trail(a),
                trail(b),
                D(o, 'O', {c: 'd', at: [-1, 0]}),
              ]
            : [A(a, a1, {c: 'd', dash: 1}), A(b, b1, {c: 'd', dash: 1})],
          L([a, b], {c: 'a', w: 4}),
          L([a1, b1], {c: 'b', w: 4, o: 0.5}),
          L([go(a), go(b)], {w: 2}),
          D(a, 'A', {c: 'a', at: [0, 1]}),
          D(b, 'B', {c: 'a', at: [1, 1]}),
          D(a1, 'A′', {c: 'b', at: [-1, -1]}),
          D(b1, 'B′', {c: 'b', at: [1, -1]}),
        ], {axes: false})],
        stats: [['centre O', o ? fz(o) : 'none'], ['motion', o ? `rotation by ${f(t)}°` : `translation by ${fz(v)}`]],
        note: 'O is where the perpendicular bisectors of AA′ and BB′ meet. For small θ it may lie outside the frame.',
      };
    },
  },

  twoReflections: {
    title: 'Two reflections',
    subtitle: 'Crossing mirrors make a rotation; parallel mirrors make a translation',
    fig: '1.29',
    formula: '$\\mathfrak R_{L_2}\\circ\\mathfrak R_{L_1}=\\mathcal R_O^{2\\phi}\\quad\\text{or}\\quad\\mathcal T_{2V}$',
    params: [
      S('p', 'angle φ between mirrors', 0, 90, 1, 40, 'The rotation is through twice this angle.', {unit: '°'}),
      S('d', 'gap V between parallel mirrors', 0, 1.5, 0.05, 1, 'The translation is twice this gap.'),
      S('r', 'position of the flag', -40, 40, 1, -15, 'The result does not depend on where the flag starts.', {unit: '°'}),
    ],
    compute({p, d, r}) {
      const t1 = rad(12);
      const t2 = t1 + rad(p);
      const reflect = (z, t, o = O) => add(o, mul(pol(1, 2 * t), conj(sub(z, o))));
      const flag = FLAG.map((z) => mul(pol(1, rad(r)), add([1.6, -0.5], z)));
      const one = flag.map((z) => reflect(z, t1));
      const two = one.map((z) => reflect(z, t2));
      const n = pol(1, t1 + Math.PI / 2);
      const o1 = scale(n, -1.1);
      const o2 = scale(n, -1.1 + d);
      const g0 = FLAG.map((z) => add(o1, scale(n, -1.1), mul(pol(1, rad(r)), z)));
      const g1 = g0.map((z) => reflect(z, t1, o1));
      const g2 = g1.map((z) => reflect(z, t1, o2));
      const mirror = (o, t, s) => [
        L([add(o, pol(-6, t)), add(o, pol(6, t))], {w: 2.2}),
        T(add(o, pol(3, t)), s, {push: t + Math.PI / 2}),
      ];
      return {
        panels: [
          PO('Intersecting mirrors', 3.6, [
            mirror(O, t1, 'L_{1}'),
            mirror(O, t2, 'L_{2}'),
            CIR(O, abs(flag[0]), {dash: 1, w: 1}),
            ANG(O, t1, t2, 0.8, 'φ', {c: 'd'}),
            F(flag, 'a', {fo: 0.4}),
            F(one, 'muted', {fill: false}),
            F(two, 'b', {fo: 0.4}),
            D(O, 'O', {at: [0, 1]}),
          ], {axes: false}),
          PO('Parallel mirrors', 3.6, [
            mirror(o1, t1, 'L_{1}'),
            mirror(o2, t1, 'L_{2}'),
            A(add(o1, pol(-2.2, t1)), add(o2, pol(-2.2, t1)), {c: 'd', label: 'V'}),
            F(g0, 'a', {fo: 0.4}),
            F(g1, 'muted', {fill: false}),
            F(g2, 'b', {fo: 0.4}),
            A(g0[0], g2[0], {c: 'd', dash: 1, label: '2V'}),
          ], {axes: false}),
        ],
        stats: [
          ['2φ', `${f(2 * p)}°`],
          ['measured turn', fdeg(arg(C.div(sub(two[1], two[0]), sub(flag[1], flag[0]))))],
          ['2 |V|', f(2 * d)],
          ['measured shift', f(abs(sub(g2[0], g0[0])))],
        ],
        note: 'Blue is the start, the empty outline is the first (flipped) image, and orange is the final one, flipped back.',
      };
    },
  },

  dilative: {
    title: 'Dilative rotations',
    subtitle: 'Expand from o by r and turn by θ, in either order',
    fig: '1.31',
    formula: '$\\mathcal D_o^{r,\\theta}(z)=o+re^{i\\theta}(z-o)$',
    params: [
      S('r', 'expansion r', 0.3, 2.2, 0.05, 1.7, 'r < 1 contracts.'),
      S('t', 'rotation θ', 0, 360, 1, 55, '', DEG),
      S('x', 'centre o: x', -1.5, 1.5, 0.05, -0.5),
      S('y', 'centre o: y', -1.5, 1.5, 0.05, -0.5),
    ],
    compute({r, t, x, y}) {
      const o = [x, y];
      const go = (z) => add(o, mul(pol(r, rad(t)), sub(z, o)));
      const shapes = [
        [[0.6, -0.4], [2, -0.2], [1.6, -1.1]],
        arc([0.2, 1], 0.4, 0, TAU, 40),
        [[-1.8, 0.1], [-1.2, 0.2], [-1.3, 0.8], [-1.9, 0.7]],
      ];
      const p = shapes[0][1];
      const a0 = arg(sub(p, o));
      return {
        panels: [PO('Figures (blue) and their images (orange)', 5, [
          shapes.map((s) => F(s, 'a')),
          shapes.map((s) => F(s.map(go), 'b', {fo: 0.35})),
          L([o, p], {c: 'a', dash: 1}),
          L([o, go(p)], {c: 'b', dash: 1}),
          ANG(o, a0, a0 + rad(t), 0.7, 'θ', {c: 'c'}),
          D(p, 'A', {c: 'a', open: 1}),
          D(go(p), 'A′', {c: 'b', open: 1}),
          D(o, 'o', {c: 'd', at: [-1, 1]}),
        ], {axes: false})],
        stats: [['lengths', `× ${f(r)}`], ['areas', `× ${f(r * r)}`], ['angles', 'unchanged']],
        note: 'With the centre at 0 this is simply multiplication by re^(iθ).',
      };
    },
  },

  similarityCentre: {
    title: 'The hidden centre of a similarity',
    subtitle: 'Two circles through the crossing point n meet again at the centre m',
    fig: '1.32',
    formula: '$z\\mapsto re^{i\\theta}z+v\\;\\text{ fixes }\\;m=\\dfrac{v}{1-re^{i\\theta}}$',
    params: [
      S('s', 'progress', 0, 1, 0.01, 1, 'Spiral AB onto A′B′ about m.'),
      S('r', 'ratio r', 0.4, 1.6, 0.02, 1.1, 'Length of A′B′ divided by length of AB.'),
      S('t', 'angle θ', 20, 150, 1, 60, 'Angle between AB and A′B′.', {unit: '°'}),
      S('x', 'slide A′: x', -1, 1.5, 0.05, 0.6),
    ],
    compute({s, r, t, x}) {
      const [a, b] = [[2.2, 0], [-1.4, 0.2]];
      const k = pol(r, rad(t));
      const a1 = [x, 1.6];
      const b1 = add(a1, mul(k, sub(b, a)));
      const m = C.div(sub(a1, mul(k, a)), sub([1, 0], k));
      const [u, w] = [sub(b, a), sub(b1, a1)];
      const n = add(a, scale(u, cross(sub(a1, a), w) / cross(u, w)));
      const circle = (p, q, o) => {
        const [d, e] = [sub(q, p), sub(o, p)];
        const g = 2 * cross(d, e);
        if (Math.abs(g) < 1e-3) return [];
        const [dd, ee] = [d[0] ** 2 + d[1] ** 2, e[0] ** 2 + e[1] ** 2];
        const z = [(e[1] * dd - d[1] * ee) / g, (d[0] * ee - e[0] * dd) / g];
        return CIR(add(p, z), abs(z), {dash: 1, w: 1.2});
      };
      const go = (z) => add(m, mul(pol(r ** s, rad(t) * s), sub(z, m)));
      const extend = (p, q) => [add(p, scale(sub(p, q), 3)), add(q, scale(sub(q, p), 3))];
      return {
        panels: [P('AB (blue) and A′B′ (orange)', [-4.2, 4.2], [-3.3, 3.3], [
          L(extend(a, b), {c: 'muted', w: 0.8}),
          L(extend(a1, b1), {c: 'muted', w: 0.8}),
          circle(a, a1, n),
          circle(b, b1, n),
          F([m, a, a1], 'd', {fo: 0.15}),
          F([m, b, b1], 'd', {fo: 0.15}),
          L([a, b], {c: 'a', w: 3.4}),
          L([a1, b1], {c: 'b', w: 3.4, o: 0.6}),
          L([go(a), go(b)], {w: 2}),
          D(a, 'A', {c: 'a', at: [1, 1]}),
          D(b, 'B', {c: 'a', at: [-1, -1]}),
          D(a1, 'A′', {c: 'b', at: [0, -1]}),
          D(b1, 'B′', {c: 'b', at: [-1, 1]}),
          D(n, 'n', {open: 1, at: [0.4, -1]}),
          D(m, 'm', {c: 'd', at: [0, 1]}),
        ], {axes: false})],
        stats: [['centre m', fz(m)], ['mA′ / mA', f(abs(sub(a1, m)) / abs(sub(a, m)))], ['mB′ / mB', f(abs(sub(b1, m)) / abs(sub(b, m)))]],
        note: 'The two purple triangles are similar, so one ratio r works for both A and B.',
      };
    },
  },
};
