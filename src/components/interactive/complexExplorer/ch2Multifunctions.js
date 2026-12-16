import * as C from './cx';
import {L, A, D, T, F, CIR, ANG, P, PO, arc, S, DEG} from './draw';

const {add, sub, mul, scale, abs, arg, pol, rad, f, fz, fdeg, TAU, O} = C;

/** Circle of radius rho through p, bulging towards (and possibly past) the origin. */
function loopThrough(p, rho, turns, t, steps = 240) {
  const c = scale(p, 1 - rho / abs(p));
  const a0 = arg(sub(p, c));
  const at = (s) => add(c, pol(rho, a0 + TAU * turns * s));
  const n = Math.max(2, Math.ceil(steps * Math.abs(turns) * t) + 1);
  return {c, full: CIR(c, rho, {dash: 1, w: 1.2}), path: C.sample(at, 0, t, n), encloses: rho > abs(p) / 2};
}

/** Distance from point c to segment ab. */
function segmentDistance(c, a, b) {
  const d = sub(b, a);
  const q = sub(c, a);
  const t = Math.max(0, Math.min(1, (q[0] * d[0] + q[1] * d[1]) / (d[0] ** 2 + d[1] ** 2)));
  return abs(sub(c, add(a, scale(d, t))));
}

const meanOf = (pts) => scale(add(...pts), 1 / pts.length);
/** Head-to-tail chain of arrows starting at 0. */
const chain = (steps) => {
  const pts = [O];
  steps.forEach((v, k) => pts.push(add(pts[k], v)));
  return pts;
};
const chainPanel = (title, steps, half, o = {}) => {
  const pts = chain(steps);
  const end = pts[pts.length - 1];
  // Centre the view on the chain so that it never drifts out of frame.
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const c = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
  const h = half ?? C.nice(Math.max(0.4, (Math.max(...xs) - Math.min(...xs)) / 2, (Math.max(...ys) - Math.min(...ys)) / 2));
  return P(title, [c[0] - h, c[0] + h], [c[1] - h, c[1] + h], [
    steps.map((_, k) => A(pts[k], pts[k + 1], {c: 'abc'[k % 3], w: 2})),
    abs(end) > h * 0.02 ? A(O, end, {c: 'd', dash: 1, w: 2.4}) : [],
    D(O, '0', {open: 1, at: [0, 1]}),
    D(end, '', {c: 'd'}),
  ], {axes: false, ...o});
};

/** Chapter 2, sections 2.6–2.8 (multifunctions, logarithm, averaging). */
export const CH2_MULTIFUNCTIONS = {
  rootLoop: {
    title: 'A multifunction changes its mind',
    subtitle: 'Walk z round a loop and follow its root continuously',
    fig: '2.28 and 2.29',
    formula: '$\\sqrt[n]{z}=\\sqrt[n]{r}\\,e^{i\\theta/n},\\qquad \\theta\\text{ followed without jumps}$',
    params: [
      S('t', 'journey', 0, 1, 0.005, 1, 'Travel along the whole path.', {loop: true, ms: 9000}),
      S('rho', 'loop radius', 0.3, 2, 0.1, 1.5, 'The loop surrounds 0 once its radius passes about 1.'),
      S('turns', 'laps', 1, 4, 1, 1, 'How many times to go round.'),
      S('n', 'root n', 2, 5, 1, 3, 'n = 3 is the cube root.'),
    ],
    compute({t, rho, turns, n}) {
      const p = pol(2.05, rad(70));
      const {path, full, encloses} = loopThrough(p, rho, turns, t);
      const th = C.unwrap(path);
      const root = path.map((z, i) => pol(abs(z) ** (1 / n), th[i] / n));
      const values = C.range(n).map((k) => pol(2.05 ** (1 / n), (rad(70) + TAU * k) / n));
      const now = path.length - 1;
      const nu = encloses ? turns : 0;
      return {
        panels: [
          PO('z-plane', 2.6, [full, L(path, {c: 'a', w: 2.6}), A(O, path[now], {w: 1.2}), D(O, '0', {c: 'b', r: 5}), D(p, 'p', {open: 1}), D(path[now], 'z', {c: 'a', at: [1, 1]})]),
          PO(`The ${['', '', 'square', 'cube', 'fourth', 'fifth'][n]} root of z`, 2, [
            L(values, {closed: true, c: 'muted', dash: 1, w: 1}),
            L(root, {c: 'a', w: 2.6}),
            values.map((z, k) => D(z, 'abcde'[k], {open: 1})),
            D(root[now], '', {c: 'a', r: 5}),
          ]),
        ],
        stats: [
          ['total change in arg z', fdeg(th[now] - th[0])],
          ['change in arg of the root', fdeg((th[now] - th[0]) / n)],
          ['full path winds round 0', `${nu}×`],
          ['final value', nu % n === 0 ? 'back at a' : `moved to ${'abcde'[nu % n]}`],
        ],
        note: encloses
          ? 'The loop encircles 0, so the root comes back different. After n laps it finally returns: 0 is a branch point of order n − 1.'
          : 'The loop does not encircle 0, so the root returns to where it started.',
      };
    },
  },

  connectedRegion: {
    title: 'Simply connected or not?',
    subtitle: 'Try to slide one path onto another without leaving the region',
    fig: '2.30',
    formula: '$\\text{simply connected}\\;\\Longleftrightarrow\\;\\text{every path between two points deforms into every other}$',
    params: [
      S('s', 'deform the path', 0, 1, 0.01, 0.2, '0 is the lower path, 1 is the upper path.'),
      S('h', 'hole size', 0, 0.6, 0.02, 0.4, 'Set to 0 to fill the hole in.'),
      S('g', 'gap between two islands (right)', -1, 1, 0.02, 0.4, 'A positive gap disconnects the region.'),
    ],
    compute({s, h, g}) {
      const path = C.sample((u) => [-1.6 * Math.cos(u), (2 * s - 1) * 1.05 * Math.sin(u)], 0, Math.PI, 60);
      const clear = h === 0 ? Infinity : Math.min(...path.slice(1).map((z, i) => segmentDistance(O, path[i], z)));
      const hit = clear < h;
      const ell = (c, a, b) => C.sample((u) => add(c, [a * Math.cos(u), b * Math.sin(u)]), 0, TAU, 80);
      const left = [-1.15 - g / 2, 0];
      const rightC = [1.15 + g / 2, 0];
      return {
        panels: [
          P('Deforming a path', [-2.6, 2.6], [-1.9, 1.9], [
            F(ell(O, 2.3, 1.55), 'a', {fo: 0.18}),
            h > 0 ? {t: 'line', pts: arc(O, h, 0, TAU, 60), closed: true, c: 'paper', fill: true, fo: 1, w: 0} : [],
            h > 0 ? CIR(O, h, {c: 'a', w: 1.4}) : [],
            L(path, {c: hit ? 'b' : 'ink', w: 2.8}),
            D([-1.6, 0], '', {open: 1}),
            D([1.6, 0], '', {open: 1}),
          ], {axes: false}),
          P('Connected or disconnected', [-2.8, 2.8], [-1.9, 1.9], [
            F(ell(left, 1.15, 0.9), 'a', {fo: 0.18, w: 1}),
            F(ell(rightC, 1.15, 0.9), 'a', {fo: 0.18, w: 1}),
            L([left, rightC], {c: g > 0 ? 'b' : 'ink', w: 2.4, dash: g > 0}),
            D(left, '', {open: 1}),
            D(rightC, '', {open: 1}),
          ], {axes: false}),
        ],
        stats: [['left region', h === 0 ? 'simply connected' : 'multiply connected'], ['path', hit ? 'blocked by the hole' : 'inside the region'], ['right region', g > 0 ? 'disconnected' : 'connected']],
        note: 'If a region without holes avoids every branch point, no loop inside it can surround one. Such a region supports single-valued branches.',
      };
    },
  },

  branchCut: {
    title: 'Cutting the plane to separate the branches',
    subtitle: 'A cut from 0 to infinity stops every loop round 0, and three honest cube roots appear',
    fig: '2.31 and 2.32',
    formula: '$f_1,\\;f_2,\\;f_3:\\quad f_{k+1}(z)=e^{2\\pi i/3}f_k(z)$',
    params: [
      S('q', 'arg z, measured from the cut', 1, 359, 1, 120, 'Go right round, from one lip of the cut to the other.', {unit: '°'}),
      S('r', '|z|', 0.2, 2.4, 0.02, 1.4),
      S('a', 'direction of the cut', -180, 180, 1, 180, '180° gives the principal branch.', {unit: '°'}),
      S('w', 'wiggle of the cut', 0, 1, 0.01, 0.35, 'Any curve from 0 to infinity that does not cross itself will do.'),
    ],
    compute({q, r, a, w}) {
      const theta = (s) => rad(a) - TAU + w * Math.sin(2.6 * s) * Math.min(1, s);
      const R = 4;
      const rs = C.sample((s) => s, 0, R, 160);
      const lip = (k) => rs.map((s) => pol(Math.cbrt(s), (theta(s) + TAU * k) / 3));
      const edge = theta(R);
      const region = (k) => [...lip(k), ...arc(O, Math.cbrt(R), (edge + TAU * k) / 3, (edge + TAU * (k + 1)) / 3, 40), ...lip(k + 1).reverse()];
      const t = theta(r) + rad(q);
      const z = pol(r, t);
      const colour = ['a', 'b', 'c'];
      const images = [0, 1, 2].map((k) => pol(Math.cbrt(r), (t + TAU * k) / 3));
      return {
        panels: [
          PO('z-plane with its cut', 2.7, [
            L(rs.map((s) => pol(s, theta(s))), {w: 3}),
            L(arc(O, r, theta(r), t, 80), {c: 'd', w: 1.8, head: true}),
            D(O, '0', {open: 1}),
            D(z, 'z', {c: 'd'}),
          ]),
          PO('The three branches', 1.45, [
            [0, 1, 2].map((k) => F(region(k), colour[k], {fo: 0.22, w: 1.2})),
            images.map((v, k) => [
              L(arc(O, Math.cbrt(r), (theta(r) + TAU * k) / 3, (t + TAU * k) / 3, 40), {c: colour[k], w: 2}),
              D(v, `f_{${k + 1}}`, {c: colour[k], r: 5}),
            ]),
            D(O, '', {open: 1}),
          ]),
        ],
        stats: images.map((v, k) => [`f${'₁₂₃'[k]}(z)`, fz(v)]),
        note: 'As z reaches the far lip of the cut, each branch arrives exactly where the next one starts. Crossing the cut would mean jumping from one branch to another.',
      };
    },
  },

  twoBranchPoints: {
    title: 'One function, two branch points',
    subtitle: 'Follow the square root of z² + 1 round a loop: one branch point flips the sign, two cancel out',
    fig: '2.34 and 2.35',
    formula: '$\\sqrt{z^2+1}=\\sqrt{(z-i)(z+i)}=\\sqrt{r_1r_2}\\;e^{i(\\theta_1+\\theta_2)/2}$',
    params: [
      S('t', 'journey', 0, 1, 0.005, 1, '', {loop: true, ms: 8000}),
      S('rho', 'loop radius', 0.4, 2.4, 0.1, 0.7, 'Large loops surround both i and −i.'),
      S('y', 'height of the loop’s centre', -1.4, 1.4, 0.05, 1),
    ],
    compute({t, rho, y}) {
      const rr = rho + 0.013; // keeps the loop from running exactly through ±i
      const c = [0, y];
      const path = C.sample((s) => add(c, pol(rr, TAU * s)), 0, t, Math.ceil(300 * t) + 2);
      const t1 = C.unwrap(path, [0, 1]);
      const t2 = C.unwrap(path, [0, -1]);
      const val = path.map((z, i) => pol(Math.sqrt(abs(sub(z, [0, 1])) * abs(sub(z, [0, -1]))), (t1[i] + t2[i]) / 2));
      const now = path.length - 1;
      const inside = [1, -1].filter((s) => Math.abs(s - y) < rr).length;
      return {
        panels: [
          PO('z-plane', 4, [
            L([[0, 1], [0, -1]], {c: 'muted', w: 3}),
            CIR(c, rr, {dash: 1, w: 1}),
            L(path, {c: 'a', w: 2.6}),
            A([0, 1], path[now], {c: 'b', label: 'r_{1}', w: 1.5}),
            A([0, -1], path[now], {c: 'c', label: 'r_{2}', w: 1.5}),
            D([0, 1], 'i', {c: 'b', at: [-1, 0]}),
            D([0, -1], '−i', {c: 'c', at: [-1, 0]}),
            D(path[now], 'z', {c: 'a'}),
          ]),
          PO('Value of the square root', C.nice(Math.max(1.5, ...val.map(abs))), [
            L(val, {c: 'a', w: 2.6}),
            D(val[0], 'start', {open: 1}),
            D(scale(val[0], -1), '−start', {open: 1, c: 'muted'}),
            D(val[now], '', {c: 'a', r: 5}),
          ]),
        ],
        stats: [['change in θ₁', fdeg(t1[now] - t1[0])], ['change in θ₂', fdeg(t2[now] - t2[0])], ['branch points inside', String(inside)], ['after a full loop', inside === 1 ? 'sign flips' : 'returns unchanged']],
        note: 'The grey segment from −i to i is a sufficient cut: a loop that never crosses it surrounds both branch points or neither.',
      };
    },
  },

  logLoop: {
    title: 'The logarithm never comes home',
    subtitle: 'Each anticlockwise lap round 0 raises log z by 2πi',
    fig: '2.36',
    formula: '$\\log z=\\ln|z|+i\\arg z$',
    params: [
      S('t', 'journey', 0, 1, 0.005, 1, '', {loop: true, ms: 8000}),
      S('rho', 'loop radius', 0.5, 2.7, 0.1, 2, 'The loop surrounds 0 once its radius passes √2.'),
      {key: 'dir', label: 'direction', default: 1, options: [{value: 1, label: 'Anticlockwise'}, {value: -1, label: 'Clockwise'}]},
    ],
    compute({t, rho, dir}) {
      const p = [2, 2];
      const {path, full, encloses} = loopThrough(p, rho, dir, t);
      const th = C.unwrap(path);
      const w = path.map((z, i) => [Math.log(abs(z)), th[i]]);
      const now = path.length - 1;
      const w0 = w[0];
      return {
        panels: [
          PO('z-plane', 4.2, [full, L(path, {c: 'a', w: 2.6}), A(O, path[now], {w: 1.2}), D(O, '0', {c: 'b', r: 5}), D(p, '2+2i', {open: 1}), D(path[now], '', {c: 'a'})]),
          P('log z', [-5, 5], [-7, 8.5], [
            [-1, 0, 1].map((k) => D([w0[0], w0[1] + TAU * k], ['w − 2πi', 'w', 'w + 2πi'][k + 1], {open: 1, at: [1, 0]})),
            L(w, {c: 'a', w: 2.6}),
            D(w[now], '', {c: 'a', r: 5}),
          ]),
        ],
        stats: [['log z now', fz(w[now])], ['change so far', fz(sub(w[now], w0))], ['after a full loop', encloses ? `${dir > 0 ? '+' : '−'}2πi` : 'no change']],
        note: 'Unlike a root, no number of laps in the same direction brings the value back: 0 is a logarithmic branch point.',
      };
    },
  },

  logMap: {
    title: 'The principal logarithm and its jump',
    subtitle: 'A cut ring of the z-plane unrolls into a rectangle of height 2π',
    fig: '2.37',
    formula: '$\\mathrm{Log}\\,z=\\ln|z|+i\\,\\mathrm{Arg}\\,z,\\qquad -\\pi<\\mathrm{Arg}\\,z\\le\\pi$',
    params: [
      S('t', 'angle of z', 0, 360, 1, 120, 'Pass 180° and Log z drops by 2πi.', DEG),
      S('r', '|z|', 0.37, 2.7, 0.01, 2.2),
      S('s', 'morph', 0, 1, 0.01, 1, '0 shows the ring, 1 shows its image.', {ms: 4000}),
    ],
    compute({t, r, s}) {
      const go = (z) => C.lerp(z, C.log(z), s);
      const PI = Math.PI - 1e-6;
      const rs = C.range(9).map((k) => Math.exp(-1 + 0.25 * k));
      const ts = C.range(17).map((k) => -PI + (2 * PI * k) / 16);
      const draw = (map) => [
        rs.map((q) => L(arc(O, q, -PI, PI, 96).map(map), {c: 'b', w: 0.9})),
        ts.map((q) => L(C.sample((k) => map(pol(k, q)), rs[0], rs[8], 20), {c: 'a', w: 0.9})),
        F(dense4(-0.2).map(map), 'muted', {fo: 0.25, w: 0}),
      ];
      const z = pol(r, rad(t));
      const lg = C.log(t === 180 ? [-r, 0] : z);
      return {
        panels: [
          PO('z-plane, cut along the negative real axis', 3.2, [draw((p) => p), L([[-3.2, 0], O], {w: 3.4}), D(O, '', {open: 1}), D(z, 'z', {c: 'd', r: 5})]),
          PO('w-plane, w = Log z', 4.2, [
            s === 1 ? [L([[-4.2, Math.PI], [4.2, Math.PI]], {w: 1.6}), L([[-4.2, -Math.PI], [4.2, -Math.PI]], {dash: 1, w: 1.2, c: 'muted'}), T([-3, Math.PI], 'iπ', {push: Math.PI / 2}), T([-3, -Math.PI], '−iπ', {push: -Math.PI / 2})] : [],
            draw(go),
            D(C.lerp(z, lg, s), 'w', {c: 'd', r: 5}),
          ]),
        ],
        stats: [['Arg z', fdeg(lg[1])], ['Log z', fz(lg)], ['on a branch without the jump', fz([lg[0], rad(t)])]],
        note: t > 180 ? 'z has crossed the cut, so the principal value has jumped down by 2πi.' : 'Circles go to vertical segments and rays go to horizontal ones.',
      };
    },
  },

  centroid: {
    title: 'The centroid balances its arrows',
    subtitle: 'The arrows from a point p to all the points sum to zero only when p is the centroid',
    fig: '2.38 and 2.39',
    formula: '$\\sum_{j=1}^n(z_j-p)=n(Z-p),\\qquad Z=\\frac1n\\sum_{j=1}^n z_j$',
    params: [
      S('s', 'move p towards Z', 0, 1, 0.01, 1, 'At 1 the point p sits exactly on the centroid.'),
      S('x', 'loose point: x', -3, 3, 0.05, 2.2, 'Drag one of the points about.'),
      S('y', 'loose point: y', -3, 3, 0.05, -1.2),
    ],
    compute({s, x, y}) {
      const pts = [[0.6, 1.7], [-0.4, 1.3], [-1.5, 0.6], [-1.9, -0.9], [0.5, -0.8], [1.1, 0.6], [x, y]];
      const Z = meanOf(pts);
      const p = C.lerp([-3.4, 2.4], Z, s);
      const arrows = pts.map((z) => sub(z, p));
      const total = add(...arrows);
      return {
        panels: [
          PO('Arrows from p; the shaded region is the convex hull', 4, [
            F(C.hull(pts), 'c', {fo: 0.12, dash: 1}),
            pts.map((z, k) => A(p, z, {c: 'abc'[k % 3], w: 1.5})),
            pts.map((z, k) => D(z, '', {r: k === 6 ? 5.5 : 3.5, c: k === 6 ? 'b' : 'ink'})),
            D(Z, 'Z', {c: 'd', open: 1, r: 5}),
            s < 1 ? D(p, 'p') : [],
          ], {axes: false}),
          chainPanel('The same arrows, head to tail', arrows),
        ],
        stats: [['Z', fz(Z)], ['sum of arrows', fz(total)], ['n(Z − p)', fz(scale(sub(Z, p), pts.length))]],
        note: s === 1 ? 'The chain closes up. Z always lies inside the convex hull.' : 'From a point outside the hull all the arrows lean the same way, so they cannot cancel.',
      };
    },
  },

  ngonSum: {
    title: 'Regular polygons average to their centre',
    subtitle: 'Placed head to tail, the arrows to the vertices form another regular polygon',
    fig: '2.40',
    formula: '$\\sum_{k=0}^{n-1}e^{i(\\alpha+2\\pi k/n)}=0$',
    params: [
      S('n', 'vertices n', 2, 12, 1, 5),
      S('a', 'rotate the polygon', 0, 360, 1, 10, '', DEG),
      S('k', 'arrows added', 0, 12, 1, 12, 'Add the arrows one at a time.'),
    ],
    compute({n, a, k}) {
      const v = C.range(n).map((j) => pol(1, rad(a) + (TAU * j) / n));
      const used = v.slice(0, Math.min(k, n));
      const total = used.length ? add(...used) : O;
      return {
        panels: [
          PO('Regular n-gon', 1.5, [L(v, {closed: true, c: 'muted', dash: 1}), v.map((z, j) => A(O, z, {c: 'abc'[j % 3], o: j < k ? 1 : 0.25})), D(O, '0', {open: 1})], {axes: false}),
          used.length
            ? chainPanel('Head to tail', used, 1 / Math.sin(Math.PI / n) / 2 + 0.6)
            : PO('Head to tail', 1.5, [D(O, '0', {open: 1})], {axes: false}),
        ],
        stats: [['sum so far', fz(total)], ['turn between arrows', `${f(360 / n, 1)}°`]],
        note: 'Alternative argument: rotating the polygon by 360°/n leaves it unchanged, so its sum must be unchanged too. Only 0 survives a rotation.',
      };
    },
  },

  ngonPowers: {
    title: 'Powers of a regular polygon',
    subtitle: 'The image of an n-gon under zᵐ still averages to 0, unless n divides m',
    fig: '2.41',
    formula: '$\\langle z^m\\rangle=0\\quad\\text{unless }m\\text{ is a multiple of }n$',
    params: [
      S('m', 'power m', 1, 14, 1, 2),
      S('n', 'vertices n', 2, 12, 1, 6),
      S('a', 'rotate the polygon', 0, 60, 1, 9, '', {unit: '°'}),
    ],
    compute({m, n, a}) {
      const v = C.range(n).map((k) => pol(1, rad(a) + (TAU * k) / n));
      const w = v.map((z) => C.ipow(z, m));
      const gcd = (p, q) => (q ? gcd(q, p % q) : p);
      const g = gcd(m, n);
      const distinct = n / g;
      const corners = C.range(distinct).map((k) => pol(1, rad(a) * m + (TAU * k) / distinct));
      return {
        panels: [
          PO('z-plane', 1.5, [CIR(O, 1, {w: 1}), F(v, 'a'), v.map((z, k) => A(O, z, {c: 'abc'[k % 3], w: 1.5})), D(v[0], 'z_{0}', {c: 'a'})]),
          PO(`w-plane, w = zᵐ${g > 1 ? ` (each point hit ${g} times)` : ''}`, 1.5, [CIR(O, 1, {w: 1}), F(corners, 'b'), corners.map((z) => A(O, z, {w: 1.6})), D(w[0], 'image of z_{0}', {c: 'a', at: [0, w[0][1] >= 0 ? -1 : 1]})]),
        ],
        stats: [['distinct image points', String(distinct)], ['each hit', `${g}×`], ['average of images', fz(meanOf(w))]],
        note: distinct === 1 ? 'm is a multiple of n: every vertex lands on the same point, so the average is not 0.' : `The images form ${distinct === 2 ? 'an opposite pair' : `a regular ${distinct}-gon`}.`,
      };
    },
  },

  ngonShifted: {
    title: 'Move the polygon away from 0',
    subtitle: 'The images look lopsided, yet their average is exactly kᵐ whenever n > m',
    fig: '2.42 and 2.43',
    formula: '$n>m\\;\\Rightarrow\\;\\frac1n\\sum_{j=0}^{n-1}(k+Re^{i\\theta_j})^m=k^m$',
    params: [
      S('m', 'power m', 1, 7, 1, 4, 'Raise m to n and the balance breaks.'),
      S('n', 'vertices n', 2, 10, 1, 6),
      S('R', 'radius of the polygon', 0.1, 1, 0.01, 0.5),
      S('t', 'arg k', 0, 360, 1, 62, 'The centre k has |k| = 1.1.', DEG),
    ],
    compute({m, n, R, t}) {
      const k = pol(1.1, rad(t));
      const v = C.range(n).map((j) => add(k, pol(R, 0.2 + (TAU * j) / n)));
      const w = v.map((z) => C.ipow(z, m));
      const km = C.ipow(k, m);
      const arrows = w.map((z) => sub(z, km));
      const curve = arc(k, R, 0, TAU, 160).map((z) => C.ipow(z, m));
      const reach = Math.max(...curve.map((z) => abs(sub(z, km)))) * 1.15;
      return {
        panels: [
          PO('z-plane', 2.2, [CIR(k, R, {c: 'a', w: 1.4}), F(v, 'a'), v.map((z) => A(k, z, {w: 1.2})), A(O, k, {c: 'd', label: 'k'}), D(O, '', {open: 1})]),
          P('w-plane: images and kᵐ', [km[0] - reach, km[0] + reach], [km[1] - reach, km[1] + reach], [L(curve, {c: 'a', w: 1.4}), arrows.map((_, j) => A(km, w[j], {c: 'abc'[j % 3], w: 1.6})), D(km, 'k^{m}', {c: 'd', at: [1, 1]})]),
          chainPanel('Those arrows, head to tail', arrows),
        ],
        stats: [['average of images', fz(meanOf(w), 3)], ['kᵐ', fz(km, 3)], ['difference', f(abs(sub(meanOf(w), km)), 4)]],
        note: n > m ? 'The chain closes: a polynomial of degree m cannot fool a polygon with more than m vertices.' : 'n ≤ m: the chain no longer closes.',
      };
    },
  },

  circleAverage: {
    title: 'Gauss’s Mean Value Theorem',
    subtitle: 'Average eᶻ over the vertices of a polygon and you almost get its value at the centre',
    fig: '2.44 and 2.45',
    formula: '$\\dfrac1{2\\pi}\\displaystyle\\int_0^{2\\pi}f(k+Re^{i\\theta})\\,d\\theta=f(k)$',
    params: [
      S('n', 'vertices n', 2, 16, 1, 6, 'As n grows the average becomes exact.'),
      S('R', 'radius R', 0.2, 2, 0.01, 1),
      S('x', 'centre k (real)', -1, 1, 0.01, 0),
    ],
    compute({n, R, x}) {
      const k = [x, 0];
      const v = C.range(n).map((j) => add(k, pol(R, 0.75 + (TAU * j) / n)));
      const w = v.map(C.exp);
      const ek = C.exp(k);
      const arrows = w.map((z) => sub(z, ek));
      const curve = arc(k, R, 0, TAU, 140).map(C.exp);
      const reach = Math.max(...curve.map((z) => abs(sub(z, ek)))) * 1.15;
      const err = abs(sub(meanOf(w), ek));
      return {
        panels: [
          PO('z-plane', 3.2, [CIR(k, R, {c: 'a', w: 1.6}), F(v, 'a'), v.map((z) => A(k, z, {w: 1.2})), D(k, 'k', {c: 'd', at: [0.6, 1]})]),
          P('w-plane, w = eᶻ', [ek[0] - reach, ek[0] + reach], [ek[1] - reach, ek[1] + reach], [L(curve, {c: 'a', w: 1.6}), w.map((z, j) => A(ek, z, {c: 'abc'[j % 3], w: 1.6})), D(ek, 'e^{k}', {c: 'd', at: [-1, 1]})]),
          chainPanel('Those arrows, head to tail', arrows),
        ],
        stats: [['average over vertices', fz(meanOf(w), 5)], ['eᵏ', f(ek[0], 5)], ['error', err < 1e-7 ? '< 0.0000001' : f(err, 7)]],
        note: 'eᶻ is not a polynomial, but its series is extremely well approximated by one, so a handful of vertices already does the job.',
      };
    },
  },
};

/** Dense outline of a ring sector used as a landmark on the log map. */
function dense4(a) {
  const [r0, r1, t0, t1] = [Math.exp(-0.25), Math.exp(0.5), a + 0.6, a + 1.4];
  return [...arc(O, r1, t0, t1, 20), ...arc(O, r0, t1, t0, 20)];
}
