import * as C from './cx';
import {L, A, D, T, F, CIR, P, PO, arc, S, DEG, camera, surface} from './draw';
import {sdiv, unit, neg, chevron, toSphere, onSphere, globe, spot, v3, field, stream} from './geom';
import {wind, gap, loopLine} from './loops';

const {add, sub, mul, scale, conj, abs, arg, pol, rad, f, fz, fdeg, TAU, O, I} = C;

const inv = (z) => sdiv([1, 0], z);
/** Streamlines through the seeds, both ways, each with an arrowhead. */
export const flowLines = (V, seeds, len = 9, o = {}, opt = {}) =>
  seeds.map((z) => {
    const line = [...stream(V, z, -len, {ds: 0.06, ...opt}).reverse(), ...stream(V, z, len, {ds: 0.06, ...opt}).slice(1)];
    return [L(line, {c: 'a', w: 1.3, ...o}), chevron(line, 0.5, o.c ?? 'a')];
  });
const ringSeeds = (n, r, c = O, t0 = 0) => C.range(n).map((k) => add(c, pol(r, t0 + (TAU * k) / n)));
const signed = (n) => (n > 0 ? `+${n}` : f(n));

const FIELDS = [
  {label: 'z (source-like)', V: (z) => z, map: 'z ↦ z', seeds: ringSeeds(12, 0.6)},
  {label: 'iz (whirl)', V: (z) => mul(I, z), map: 'z ↦ iz', seeds: [0.4, 0.9, 1.4, 1.9].map((r) => [r, 0])},
  {label: 'z²', V: (z) => mul(z, z), map: 'z ↦ z²', seeds: [0.4, 0.8, 1.3, 2, -0.4, -0.8, -1.3, -2].map((y) => [0, y]).concat([[1, 0], [-1, 0]])},
  {label: 'z̄ (crosspoint)', V: conj, map: 'z ↦ z̄', seeds: [0.35, 0.75, 1.2].flatMap((s) => [[s, s], [-s, s], [s, -s], [-s, -s]]).concat([[1, 0], [-1, 0], [0, 1], [0, -1]])},
  {label: '1/z', V: inv, map: 'z ↦ 1/z', seeds: [0.35, 0.75, 1.2].flatMap((s) => [[s, s], [-s, s], [s, -s], [-s, -s]]).concat([[1, 0], [-1, 0], [0, 1], [0, -1]])},
];

/** Singular points with their local pictures. */
const SING = [
  {label: 'source', V: (z) => z, seeds: ringSeeds(14, 0.5)},
  {label: 'sink', V: neg, seeds: ringSeeds(14, 0.5)},
  {label: 'vortex', V: (z) => mul(I, z), seeds: [0.3, 0.7, 1.1, 1.5, 1.9].map((r) => [r, 0])},
  {label: 'crosspoint', V: conj, seeds: FIELDS[3].seeds},
  {label: 'double crosspoint', V: (z) => C.ipow(conj(z), 2), seeds: [0.4, 0.85, 1.3].flatMap((r) => ringSeeds(6, r, O, Math.PI / 6)).concat(ringSeeds(6, 1, O, 0))},
  {label: 'dipole', V: (z) => mul(z, z), seeds: FIELDS[2].seeds},
];
const turnPanel = (vals, i, title = 'The arrows, moved to one point') => {
  const u = vals.map(unit);
  const a = C.unwrap(u);
  // Draw the turning as a slowly growing spiral so that repeated turns stay visible.
  const spiral = a.slice(0, i + 1).map((x, k) => pol(0.5 + (0.45 * k) / vals.length, x));
  return PO(title, 1.35, [CIR(O, 1, {w: 0.8}), C.range(17).map((k) => Math.round((k / 16) * i)).map((k) => A(O, u[k], {c: 'muted', w: 0.9})), L(spiral, {c: 'd', w: 2, head: true}), A(O, u[i], {c: 'b', w: 2.8})], {axes: false});
};

/** Downhill paths on an upright torus, traced in its two angles and split where they pass behind. */
const downhill = (cam, R, r, y) =>
  C.range(40).map((j) => {
    // Start on either side at mid-height, spread round the tube, and trace up (dir −1) and down (dir +1).
    const dir = j % 2 ? 1 : -1;
    let [u, v] = [j < 20 ? 0 : Math.PI, (TAU * (Math.floor((j % 20) / 2) + 0.5)) / 10];
    const runs = [[]];
    for (let k = 0; k < 260; k++) {
      const q = R + r * Math.cos(v);
      const [du, dv] = [-Math.cos(u) / q, Math.sin(v) * Math.sin(u) / r];
      const speed = Math.hypot(q * du, r * dv);
      if (speed < 0.02) break;
      u += (0.015 * dir * du) / speed;
      v += (0.015 * dir * dv) / speed;
      const front = cam.see([Math.cos(v) * Math.cos(u), Math.sin(v), Math.cos(v) * Math.sin(u)]).depth < 0;
      if (front) runs[runs.length - 1].push(cam.at(...torus(R, r, y)(u, v)));
      else if (runs[runs.length - 1].length) runs.push([]);
    }
    return runs.filter((l) => l.length > 2).map((l) => [L(l, {c: 'a', w: 1.4}), l.length > 40 && dir > 0 ? chevron(l, 0.5, 'a') : []]);
  });
const torus = (R, r, y) => (u, v) => [(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), y + (R + r * Math.cos(v)) * Math.sin(u)];

export const CH10_FIELDS = {
  vectorField: {
    title: 'A function as a vector field',
    subtitle: 'Do not move z to f(z). Draw f(z) as an arrow that starts at z',
    fig: '10.1 and 10.2',
    formula: '$z\\;\\longmapsto\\;\\text{arrow }f(z)\\text{ attached to }z$',
    params: [{key: 'k', label: 'f(z)', default: 2, options: FIELDS.map(({label}, value) => ({label, value}))}, S('r', '|z|', 0.2, 2, 0.01, 1.2), S('t', 'angle of z', 0, 360, 1, 50, '', DEG)],
    compute({k, r, t}) {
      const {V, seeds, map} = FIELDS[k];
      const z = pol(r, rad(t));
      const w = V(z);
      return {
        panels: [
          PO(`As a mapping: ${map}`, 4, [CIR(O, r, {dash: 1}), L(C.sample((s) => V(pol(r, s)), 0, TAU, 120), {c: 'a', w: 1.6}), A(z, w, {c: 'muted', dash: 1, w: 1.4}), D(z, 'z'), D(w, 'f(z)', {c: 'b'})]),
          PO('As a vector field', 2.5, [flowLines(V, seeds, 8, {w: 0.8, o: 0.55}, {box: 3.5}), field(V, [-2.5, 2.5], [-2.5, 2.5], 11), A(z, add(z, scale(unit(w), Math.min(2.2, abs(w)))), {c: 'b', w: 3}), D(z, 'z', {at: [-1, 1]})]),
        ],
        stats: [['z', fz(z)], ['f(z)', fz(w)], ['length of the arrow', f(abs(w))]],
        note: 'The small arrows are shortened where the field is strong, so that they do not overlap. The thin curves are streamlines: the arrows are tangent to them.',
      };
    },
  },

  sourceSinkField: {
    title: 'A source and an equal sink',
    subtitle: 'Add the two fields at p. The result is tangent to the circle through A, B and p',
    fig: '10.3 and 10.4',
    formula: '$V(z)=\\dfrac1{\\bar z-\\bar a}-\\dfrac1{\\bar z-\\bar b}$',
    params: [S('y', 'height of the circle’s centre', -2, 2, 0.01, 0.6), S('t', 'position of p on the circle', 0, 360, 1, 60, '', DEG), S('d', 'distance between A and B', 0.5, 3, 0.01, 2)],
    compute({y, t, d}) {
      const [a, b] = [[-d / 2, 0], [d / 2, 0]];
      const [P1, P2] = [(z) => inv(conj(sub(z, a))), (z) => neg(inv(conj(sub(z, b))))];
      const V = (z) => add(P1(z), P2(z));
      const c = [0, y];
      const R = Math.hypot(d / 2, y);
      const p = add(c, pol(R, rad(t)));
      const near = Math.min(abs(sub(p, a)), abs(sub(p, b))) < 0.12;
      const k = 1.1;
      const [u, v] = [scale(P1(p), k), scale(P2(p), k)];
      const circles = [-3, -1.7, -0.9, -0.4, 0, 0.4, 0.9, 1.7, 3].map((s) => [0, (s * d) / 2]);
      return {
        panels: [PO('Streamlines', 2.8, [
          circles.map((q) => { const line = arc(q, Math.hypot(d / 2, q[1]), 0, TAU, 120); return L(line, {c: 'a', w: 1}); }),
          L([[-9, 0], [9, 0]], {c: 'a', w: 1}),
          [0.4, 0.9, 1.7].flatMap((s) => [1, -1].map((e) => { const q = [0, (e * s * d) / 2]; const r = Math.hypot(d / 2, q[1]); return [[0, q[1] + r], [0, q[1] - r]].map((m) => A(add(m, [-0.08, 0]), add(m, [0.08, 0]), {c: 'a', w: 1})); })),
          CIR(c, R, {c: 'd', w: 2}),
          near ? [] : [L([add(p, u), add(p, u, v), add(p, v)], {c: 'muted', dash: 1, w: 1}), A(p, add(p, u, v), {w: 3}), A(p, add(p, u), {c: 'c', w: 2}), A(p, add(p, v), {c: 'b', w: 2}), T(add(p, u), 'from A', {c: 'c', push: arg(u)}), T(add(p, v), 'to B', {c: 'b', push: arg(v)})],
          D(a, 'A (source)', {c: 'c', at: [-0.6, 1], r: 6}),
          D(b, 'B (sink)', {c: 'b', at: [0.6, 1], r: 6}),
          D(p, 'p'),
        ], {axes: false})],
        stats: [['|V from A|', near ? '—' : f(abs(P1(p)))], ['|V towards B|', near ? '—' : f(abs(P2(p)))], ['angle between V and the circle', near ? '—' : fdeg(Math.abs(Math.asin(Math.max(-1, Math.min(1, (V(p)[0] * (p[0] - c[0]) + V(p)[1] * (p[1] - c[1])) / abs(V(p)) / R)))), 1)]],
        note: 'The two strengths are in inverse proportion to the distances from A and B. By similar triangles their sum is always tangent to the circle.',
      };
    },
  },

  fieldIndex: {
    title: 'The index of a singular point',
    subtitle: 'Walk once round s, and count how often the arrow of the field turns',
    fig: '10.5 and 10.6',
    formula: '$\\mathcal I_V(s)=\\nu\\big(V(\\Gamma_s),0\\big)$',
    params: [{key: 'k', label: 'singular point', default: 3, options: SING.map(({label}, value) => ({label, value}))}, S('t', 'progress round the loop', 0, 1, 0.005, 0.35, '', {ms: 7000}), S('e', 'distort the loop', 0, 1, 0.01, 0.4, 'The count does not care.')],
    compute({k, t, e}) {
      const {V, seeds, label} = SING[k];
      const G = C.sample((s) => pol(1.35 * (1 + e * (0.28 * Math.cos(3 * s) + 0.16 * Math.sin(2 * s))), s), 0, TAU, 240);
      const vals = G.map(V);
      const i = Math.round(t * 240);
      const n = wind(vals, O);
      const at = (j) => A(G[j], add(G[j], scale(unit(vals[j]), 0.55)), {c: j === i ? 'b' : 'muted', w: j === i ? 3 : 1.3});
      return {
        panels: [
          PO(label, 2.5, [flowLines(V, seeds, 8, {w: 1.1, o: 0.7}, {box: 3.5}), loopLine(G, 'ink', 2), C.range(16).map((j) => at(Math.round((j * i) / 16))), at(i), D(O, 's', {r: 4, c: 'd'}), D(G[i], '', {c: 'b'})], {axes: false}),
          turnPanel(vals, i),
        ],
        stats: [['turned so far', `${f((C.unwrap(vals)[i] - C.unwrap(vals)[0]) / TAU)} turns`], ['index', signed(n)]],
        note: 'Sources, sinks and vortices all have index +1. The index says nothing about direction in or out, only how the arrow turns as you go round.',
      };
    },
  },

  indexSum: {
    title: 'The index of a loop is the sum of the indices inside',
    subtitle: 'Move the loop over a source, a crosspoint and a vortex',
    fig: '10.7 and 10.8',
    formula: '$\\mathcal I_V(L)=\\sum_{s_j\\text{ inside }L}\\mathcal I_V(s_j)$',
    params: [S('x', 'centre: x', -2, 2, 0.01, -0.6), S('y', 'centre: y', -1.6, 1.6, 0.01, 0.1), S('r', 'radius', 0.3, 2.2, 0.01, 1.4), S('t', 'progress', 0, 1, 0.005, 1, '', {ms: 7000})],
    compute({x, y, r, t}) {
      const s = [[-1.3, 0], [0.2, 0.5], [1.5, -0.3]];
      const V = (z) => { const w = mul(mul(sub(z, s[0]), conj(sub(z, s[1]))), sub(z, s[2])); return scale(w, -1 / (1 + abs(w) * 0.2)); };
      const G = arc([x, y], r, 0, TAU, 360);
      const vals = G.map(V);
      const i = Math.round(t * 360);
      const inside = s.map((q) => (abs(sub(q, [x, y])) < r ? 1 : 0));
      const idx = [1, -1, 1];
      const bad = Math.min(...s.map((q) => gap(G, q))) < 0.03;
      return {
        panels: [
          P('Field and loop', [-2.8, 2.8], [-2.3, 2.3], [field(V, [-2.8, 2.8], [-2.3, 2.3], 16, {o: 0.7}), loopLine(G, 'a', 2.4), C.range(14).map((j) => Math.round((j * i) / 14)).map((j) => A(G[j], add(G[j], scale(unit(vals[j]), 0.45)), {c: 'b', w: 1.6})), s.map((q, j) => D(q, signed(idx[j]), {c: 'dcd'[j], r: 6, at: [0, -1]}))], {axes: false}),
          turnPanel(vals, i),
        ],
        stats: [['sum of indices inside', signed(inside.reduce((m, v, j) => m + v * idx[j], 0))], ['turns of the arrow', bad ? 'the loop runs through a singular point' : signed(wind(vals, O))]],
        note: 'This is the topological argument principle again, with h(z) drawn as an arrow at z.',
      };
    },
  },

  indexHoles: {
    title: 'Index theorem for a region with holes',
    subtitle: 'You only need to look at the edges to know the sum of the indices between them',
    fig: '10.9 and 10.10',
    formula: '$\\mathcal I(C)-\\sum_j\\mathcal I(B_j)=\\sum\\mathcal I(s_k)$',
    params: [S('x', 'centre of hole B₁: x', -1.6, 1.8, 0.01, -0.3, 'Slide the hole over a singular point.'), S('y', 'centre of hole B₁: y', -1, 1, 0.01, -0.6), S('r', 'radius of B₁', 0.15, 0.8, 0.01, 0.45)],
    compute({x, y, r}) {
      const s = [[-1.7, 0.35], [0.1, 0.5], [1.5, -0.1]];
      const V = (z) => mul(mul(sub(z, s[0]), conj(sub(z, s[1]))), sub(z, s[2]));
      const oval = C.sample((t) => [2.8 * Math.cos(t), 1.75 * Math.sin(t)], 0, TAU, 300);
      const B1 = arc([x, y], r, 0, TAU, 200);
      const B2 = arc(s[2], 0.45, 0, TAU, 200);
      const ix = (K) => wind(K.map(V), O);
      const out = (z) => (z[0] / 2.8) ** 2 + (z[1] / 1.75) ** 2 > 1 || abs(sub(z, [x, y])) < r || abs(sub(z, s[2])) < 0.45;
      const seeds = [...ringSeeds(10, 0.25, s[0], 0.2), ...ringSeeds(12, 0.75, s[2], 0.1), [0.1, 1.2], [0.1, -0.2], [0.5, 0.55], [-0.4, 0.5]].filter((z) => !out(z));
      const free = s.slice(0, 2).map((q) => !(abs(sub(q, [x, y])) < r));
      const sum = (free[0] ? 1 : 0) - (free[1] ? 1 : 0);
      const bad = s.some((q) => Math.abs(abs(sub(q, [x, y])) - r) < 0.02);
      return {
        panels: [P('Flow between the edges', [-3.1, 3.1], [-2, 2], [
          F(oval, 'a', {fo: 0.1, w: 0}),
          flowLines(V, seeds, 7, {w: 1.1}, {stop: out}),
          loopLine(oval, 'ink', 2.6),
          [B1, B2].map((B, k) => [F(B, 'muted', {fo: 0.45, w: 0}), loopLine(B, 'ink', 2.2, [0.3])]),
          T([x, y], 'B_{1}'), T(s[2], 'B_{2}'), T([2.1, 1.5], 'C'),
          s.slice(0, 2).map((q, k) => (free[k] ? D(q, k ? 's_{2}: −1' : 's_{1}: +1', {c: k ? 'b' : 'd', r: 5, at: [0, -1]}) : [])),
        ], {axes: false})],
        stats: [['ℐ(C)', signed(ix(oval))], ['ℐ(B₁), ℐ(B₂)', bad ? 'B₁ touches a singular point' : `${signed(ix(B1))}, ${signed(ix(B2))}`], ['ℐ(C) − ℐ(B₁) − ℐ(B₂)', bad ? '—' : signed(ix(oval) - ix(B1) - ix(B2))], ['sum over visible singular points', signed(sum)]],
        note: 'Cut the region into pieces. Each cut is traversed both ways and cancels, so only the outer and inner edges are left.',
      };
    },
  },

  sphereFlow: {
    title: 'Flows on the sphere',
    subtitle: 'Whatever the flow, the indices add up to 2',
    fig: '10.11',
    formula: '$\\sum\\mathcal I=\\chi(\\text{sphere})=2$',
    params: [
      {key: 'k', label: 'flow', default: 1, options: [{value: 0, label: 'rotation'}, {value: 1, label: 'one dipole'}, {value: 2, label: 'source and sink'}, {value: 3, label: 'with a crosspoint'}]},
      S('yaw', 'turn the view', 0, 360, 1, 60, '', DEG),
      S('pitch', 'tilt the view', 0, 85, 1, 35, '', {unit: '°'}),
    ],
    compute({k, yaw, pitch}) {
      const cam = camera(rad(yaw), rad(pitch));
      // Velocity fields dz/dt on the plane; all are regular at ∞ when seen on the sphere.
      const sets = [
        {V: (z) => mul(I, z), s: [[O, 1], ['∞', 1]], seeds: [0.2, 0.5, 1, 2, 5].map((r) => [r, 0])},
        {V: () => [1, 0], s: [['∞', 2]], seeds: [-6, -2.5, -1.2, -0.5, 0, 0.5, 1.2, 2.5, 6].map((y) => [0, y])},
        {V: (z) => z, s: [[O, 1], ['∞', 1]], seeds: ringSeeds(14, 1)},
        {V: (z) => sub(mul(z, z), [1, 0]), s: [[[1, 0], 1], [[-1, 0], 1]], seeds: [-4, -1.8, -1, -0.5, 0, 0.5, 1, 1.8, 4].map((y) => [0, y])},
      ];
      if (k === 3) sets[3] = {V: (z) => { const w = mul(mul(sub(z, [1.2, 0]), sub(z, [-0.6, 1])), mul(sub(z, [-0.6, -1]), conj(z))); return scale(w, 1 / (1 + abs(z) ** 2)); }, s: [[[1.2, 0], 1], [[-0.6, 1], 1], [[-0.6, -1], 1], [O, -1], ['∞', 0]], seeds: [...ringSeeds(4, 0.5, O, 0.3), ...ringSeeds(4, 2.6, O, 0.2), ...ringSeeds(2, 0.2, [1.2, 0], 0.4), ...ringSeeds(2, 0.2, [-0.6, 1], 0.4), ...ringSeeds(2, 0.2, [-0.6, -1], 0.4)]};
      const {V, s, seeds} = sets[k];
      // Integrate on the sphere itself, at unit speed there, so that ∞ is nothing special.
      const step = (z, v, h) => add(z, scale(unit(v), (h * (1 + abs(z) ** 2)) / 2));
      const run = (z0, h) => {
        const out = [z0];
        for (let j = 0; j < 130; j++) {
          const z = out[out.length - 1];
          if (abs(z) > 50 || abs(V(z)) < 1e-3) break;
          out.push(step(z, V(step(z, V(z), h / 2)), h));
        }
        return out.map(toSphere);
      };
      const lines = seeds.map((z) => [...run(z, -0.035).reverse(), ...run(z, 0.035).slice(1)]);
      const real = s.filter(([, i]) => i !== 0);
      const sum = k === 3 ? 3 - 1 : real.reduce((m, [, i]) => m + i, 0);
      return {
        panels: [PO('Sphere', 1.2, [
          globe(cam, {fo: 0.13}),
          lines.map((l) => { const j = Math.floor(l.length / 2); const v = cam.see(l[j]); return [onSphere(cam, l, {c: 'a', w: 1.5}), v.depth < 0 && j > 0 ? chevron([cam.at(...l[j - 1]), cam.at(...l[j])], 1, 'a') : []]; }),
          real.map(([z, i]) => spot(cam, z === '∞' ? [0, 0, 1] : toSphere(z), signed(i), {c: i < 0 ? 'b' : 'd', r: 6, at: [0, -1]})),
        ], {axes: false})],
        stats: [['singular points', real.map(([, i]) => signed(i)).join(', ')], ['sum of the indices', signed(sum)]],
        note: 'You cannot comb a hairy ball flat: a sum of 2 cannot be made from no singular points at all.',
      };
    },
  },

  genusFlow: {
    title: 'Water running down a surface with holes',
    subtitle: 'One spring at the top, one drain at the bottom, and two saddles for each hole',
    fig: '10.12 and 10.15',
    formula: '$\\sum\\mathcal I=\\chi(S)=2-2g$',
    params: [S('g', 'number of holes g', 0, 3, 1, 1), S('yaw', 'turn the view', 0, 360, 1, 25, '', DEG)],
    compute({g, yaw}) {
      const cam = camera(rad(yaw), rad(12));
      const [R, r] = [1, 0.42];
      const H = 2 * (R + r) - 0.34;
      const ys = C.range(Math.max(g, 1)).map((k) => (k - (Math.max(g, 1) - 1) / 2) * H);
      const top = ys[ys.length - 1] + R + r;
      const bottom = ys[0] - R - r;
      const big = g === 0 ? 1.3 : 0;
      const parts = g === 0
        ? surface(cam, (u, v) => [big * Math.sin(u) * Math.cos(v), big * Math.sin(u) * Math.sin(v), big * Math.cos(u)], [0, Math.PI, 14], [0, TAU, 28], (x, y, z) => 0.3 + 0.2 * z)
        : ys.flatMap((y) => surface(cam, torus(R, r, y), [0, TAU, 30], [0, TAU, 14], (a, b, z) => 0.3 + 0.12 * (z - y)));
      const dots = g === 0
        ? [[[0, 0, big], 1, 'source'], [[0, 0, -big], 1, 'sink']]
        : [[[0, 0, top], 1, 'source'], ...ys.flatMap((y) => [[[0, 0, y + R - r], -1, 'saddle'], [[0, 0, y - R + r], -1, 'saddle']]), [[0, 0, bottom], 1, 'sink']];
      const h = Math.max(1.8, top + 0.45);
      return {
        panels: [P(`Genus ${g}`, [-Math.max(2.4, h * 0.75), Math.max(2.4, h * 0.75)], [-h, h], [
          parts,
          g === 0
            ? C.range(12).map((j) => onSphere(cam, C.sample((s) => [big * Math.sin(s) * Math.cos((TAU * j) / 12), big * Math.sin(s) * Math.sin((TAU * j) / 12), big * Math.cos(s)], 0.1, 3.04, 50), {c: 'a', w: 1.5}))
            : ys.map((y) => downhill(cam, R, r, y)),
          dots.map(([p, i, name]) => D(cam.at(...p), `${name} ${signed(i)}`, {c: i > 0 ? 'd' : 'b', at: [1, 0], r: 5})),
        ], {axes: false})],
        stats: [['source + sink', '+2'], ['saddles', g ? `${2 * g} × (−1)` : 'none'], ['sum = χ', f(2 - 2 * g)]],
        note: 'For the doughnut the sum is 0. So it can carry a flow with no singular point at all: let the water run round the ring.',
      };
    },
  },

  relativeIndex: {
    title: 'An index without a fixed direction',
    subtitle: 'On a curved surface, measure the angle from a second flow U that has no singular point inside',
    fig: '10.13',
    formula: '$\\mathcal I_V(s)=\\dfrac1{2\\pi}\\,\\delta_L(\\angle UV)$',
    params: [S('b', 'bend U', -1.5, 1.5, 0.01, 0.8), S('t', 'progress round L', 0, 1, 0.005, 0.4, '', {ms: 7000}), {key: 'k', label: 'V', default: 0, options: [{value: 0, label: 'spiral source'}, {value: 1, label: 'crosspoint'}]}],
    compute({b, t, k}) {
      const U = ([x, y]) => [1, b * Math.sin(1.1 * x + 0.4 * y)];
      const V = k ? conj : (z) => mul([1, 0.8], z);
      const n = 240;
      const G = C.sample((s) => pol(1.3 * (1 + 0.1 * Math.cos(2 * s)), s), 0, TAU, n);
      const rel = G.map((z) => mul(V(z), conj(U(z))));
      const a = C.unwrap(rel);
      const turns = a.map((x) => (x - a[0]) / TAU);
      const i = Math.round(t * n);
      const g = G[i];
      return {
        panels: [
          PO('Two flows', 2.2, [flowLines(U, [-2.4, -1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8, 2.4].map((y) => [0, y]), 4, {c: 'muted', w: 1}), flowLines(V, ringSeeds(k ? 8 : 12, k ? 0.5 : 0.3, O, k ? Math.PI / 8 : 0), 6, {c: 'a', w: 1.3}, {stop: (z) => abs(z) > 1.35}), loopLine(G, 'ink', 1.8), A(g, add(g, scale(unit(U(g)), 0.75)), {c: 'muted', w: 3, label: 'U'}), A(g, add(g, scale(unit(V(g)), 0.75)), {c: 'a', w: 3, label: 'V'}), D(O, 's', {c: 'd'})], {axes: false}),
          P('Angle from U to V, in turns', [-0.05, 1.08], [-1.35, 1.35], [L(turns.map((x, j) => [j / n, x]), {c: 'muted', w: 1.2}), L(turns.slice(0, i + 1).map((x, j) => [j / n, x]), {c: 'b', w: 2.6}), D([1, turns[n]], signed(Math.round(turns[n])), {at: [0, -1]})], {ratio: 1}),
        ],
        stats: [['index of V', signed(Math.round(turns[n]))]],
        note: 'Bending U changes the graph but not its end point, because the index of U itself is 0. Only angles between flows are used, so the idea works on any surface.',
      };
    },
  },

  polyhedronCount: {
    title: 'Why the sum is V − E + F',
    subtitle: 'Put a source in every face, a saddle on every edge and a sink at every vertex',
    fig: '10.14',
    formula: '$\\chi=V-E+F$',
    params: [{key: 'k', label: 'surface', default: 0, options: [{value: 0, label: 'sphere'}, {value: 1, label: 'doughnut'}]}, S('m', 'divisions round the axis', 3, 12, 1, 6), S('n', 'divisions the other way', 2, 8, 1, 4), S('yaw', 'turn the view', 0, 360, 1, 20, '', DEG)],
    compute({k, m, n, yaw}) {
      const cam = camera(rad(yaw), rad(32));
      const nn = k ? Math.max(3, n) : n;
      const at = k
        ? (u, v) => { const [a, b] = [TAU * u, TAU * v]; return [(1 + 0.45 * Math.cos(b)) * Math.cos(a), (1 + 0.45 * Math.cos(b)) * Math.sin(a), 0.45 * Math.sin(b)]; }
        : (u, v) => [1.35 * Math.sin(Math.PI * v) * Math.cos(TAU * u), 1.35 * Math.sin(Math.PI * v) * Math.sin(TAU * u), 1.35 * Math.cos(Math.PI * v)];
      const normal = (u, v) => { const e = 1e-3; const p = at(u, v); const d = (q) => v3.add(q, v3.scale(p, -1)); return v3.cross(d(at(u, v + e)), d(at(u + e, v))); };
      const pts = [];
      for (let i = 0; i < m; i++) for (let j = 0; j < nn; j++) {
        pts.push([(i + 0.5) / m, (j + 0.5) / nn, 'c']);
        pts.push([i / m, (j + 0.5) / nn, 'b']);
        if (k || j > 0) { pts.push([(i + 0.5) / m, j / nn, 'b']); pts.push([i / m, j / nn, 'a']); }
      }
      const Vn = k ? m * nn : m * (nn - 1) + 2;
      const E = k ? 2 * m * nn : m * (nn - 1) + m * nn;
      const Fn = m * nn;
      const front = (u, v) => {
        const p = at(u, v);
        const w = v3.unit(normal(u, v));
        // Orient the normal outwards: away from the centre (sphere) or the core circle (doughnut).
        const core = k ? v3.scale([p[0], p[1], 0], 1 / Math.hypot(p[0], p[1])) : [0, 0, 0];
        const out = v3.add(p, v3.scale(core, -1));
        const s = v3.dot(w, out) < 0 ? -1 : 1;
        return cam.see(v3.scale(w, s)).depth < -0.05;
      };
      return {
        panels: [PO('Divided surface', 1.75, [
          surface(cam, at, [0, 1, m * 4], [0, 1, nn * 4], (x, y, z) => 0.1 + 0.05 * z, 'a'),
          C.range(m).map((i) => C.sample((v) => v, 0, 1, 60).map((v) => [i / m, v])).concat(C.range(nn + (k ? 0 : 1)).map((j) => C.sample((u) => u, 0, 1, 90).map((u) => [u, j / nn]))).flatMap((line) => {
            const runs = [[]];
            line.forEach(([u, v]) => { if (k ? front(u, Math.min(v, 0.999)) : front(u, Math.min(0.995, Math.max(0.005, v)))) runs[runs.length - 1].push(cam.at(...at(u, v))); else if (runs[runs.length - 1].length) runs.push([]); });
            return runs.filter((r) => r.length > 1).map((r) => L(r, {w: 1.6}));
          }),
          pts.filter(([u, v]) => front(u, Math.max(0.004, v))).map(([u, v, c]) => D(cam.at(...at(u, v)), '', {c, r: 3.6})),
          k ? [] : [front(0, 0.004) ? D(cam.at(...at(0, 0)), '', {c: 'a', r: 3.6}) : []],
        ], {axes: false})],
        stats: [['faces (green, +1 each)', f(Fn)], ['edges (orange, −1 each)', f(E)], ['vertices (blue, +1 each)', f(Vn)], ['V − E + F', f(Vn - E + Fn)]],
        note: 'The sum is the same for every flow and the same for every way of cutting up the surface, because each is equal to the other.',
      };
    },
  },
};
