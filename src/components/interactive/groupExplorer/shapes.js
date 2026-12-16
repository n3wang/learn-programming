/** Drawings shared by the group-theory figures: polygons, tables, Cayley graphs, solids, tilings. */
import {add, sub, mul, scale, conj, abs, arg, pol, lerp, mid, range, sample, sqrt, div, TAU, O} from '../complexExplorer/cx';
import {L, D, T, F, P} from '../complexExplorer/draw';
import {mob, compose, toSphere, v3, hSeg, hLine, clamp} from '../complexExplorer/geom';
import {memo, mod, isCap} from './groups';

const PI = Math.PI;
export const TONES = ['a', 'b', 'c', 'd', 'theta', 't', 'delta', 'i', 'R', 'k', 'phi', 'r'];
export const tone = (i) => TONES[mod(i, TONES.length)];
/** Keep a one-letter label in the colour it was given, instead of the letter's own colour. */
export const plain = (s) => `${s}⁠`;
export const yes = (b) => (b ? 'yes' : 'no');
/** Ease in and out, so that animated moves start and stop gently. */
export const ease = (t) => t * t * (3 - 2 * t);

/* ---------- plane moves ---------- */

/** Reflection in the line through c at angle a. With t from 0 to 1 the plane turns over in space. */
export const flip = (z, a, t = 1, c = O) => {
  const u = pol(1, a);
  const w = mul(sub(z, c), conj(u));
  return add(c, mul([w[0], w[1] * Math.cos(PI * t)], u));
};
export const turn = (z, a, c = O) => add(c, mul(pol(1, a), sub(z, c)));
/** Long dashed mirror line through c at angle a. */
export const axis = (a, r, label, o = {}, c = O) => [
  L([add(c, pol(-r, a)), add(c, pol(r, a))], {w: 1.3, dash: 1, ...o}),
  label ? T(add(c, pol(r * 1.1, a)), label, o) : [],
];

/* ---------- regular polygons: corner n sits on the axis of s ---------- */

export const corner = (n, j, r = 1, ax = PI / 2) => pol(r, ax + (TAU * (j + 1)) / n);
export const gon = (n, r = 1, ax = PI / 2) => range(n).map((j) => corner(n, j, r, ax));
/** The element dᵏsᵉ (index k + ne) carried out up to time t. */
export const moveD = (n, g, t = 1, ax = PI / 2) => {
  const k = g % n;
  return g < n ? {f: (z) => turn(z, (TAU * k * t) / n), back: false} : {f: (z) => flip(z, ax + (PI * k) / n, t), back: t > 0.5};
};
/** What dᵏsᵉ does to the corners. */
export const cornerPerm = (n, g) => range(n).map((j) => mod((g < n ? j + 1 : -j - 1) + (g % n) - 1, n));
/** A solid-looking polygon: blue in front, orange on the back, with numbers that travel along. */
export const tile = (pts, f, back, {labels, r = 4, size = 14, fo = 0.22} = {}) => {
  const q = pts.map(f);
  const m = scale(q.reduce((s, z) => add(s, z), O), 1 / q.length);
  return [
    F(q, back ? 'b' : 'a', {fo, w: 2}),
    q.map((z, j) => [D(z, undefined, {c: back ? 'b' : 'a', r}), T(lerp(z, m, 0.22), plain(labels ? labels[j] : j + 1), {size, c: back ? 'b' : 'a'})]),
  ];
};
/** Numbered places on the table underneath: they never move. */
export const places = (pts, k = 1.2, o = {}) => [
  L(pts, {closed: true, c: 'muted', w: 1, dash: 1}),
  pts.map((z, j) => T(scale(z, k), plain(j + 1), {c: 'muted', size: 13, ...o})),
];

/* ---------- tables ---------- */

export const cell = (x, y, w, h, c, t) => ({t: 'patch', pts: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c, tone: t});
/**
 * Multiplication table panel. paint(i, j, product) → [tone, strength].
 * Row g, column h holds gh. `order` rearranges the elements.
 */
export function tablePanel(title, G, {order = range(G.n), paint, row = -1, col = -1, names = G.names, op = '∘', size, show = true, right} = {}) {
  const n = order.length;
  const px = 340 / (n + 1);
  const longest = Math.max(...names.map((s) => s.length));
  const fs = size ?? clamp(Math.min(px * 0.42, (px * 1.5) / Math.max(longest, 1.6)), 6, 15);
  const items = [];
  const colOrder = right ?? order;
  order.forEach((g, i) => {
    const y = n - 1 - i;
    items.push(cell(-1, y, 1, 1, 'ink', i === row ? 0.3 : 0.03), cell(i, n, 1, 1, 'ink', i === col ? 0.3 : 0.03));
    if (show) items.push(T([-0.5, y + 0.5], plain(names[g]), {size: fs}), T([i + 0.5, n + 0.5], plain(names[colOrder[i]]), {size: fs}));
    colOrder.forEach((h, j) => {
      const x = G.table[g][h];
      const [c, k] = paint(g, h, x, i, j);
      const on = i === row && j === col;
      items.push(cell(j, y, 1, 1, c, k));
      if (show) items.push(T([j + 0.5, y + 0.5], plain(names[x]), {size: on ? fs * 1.25 : fs}));
    });
  });
  items.push(cell(-1, n, 1, 1, 'ink', 0.03), show ? T([-0.5, n + 0.5], op, {size: fs}) : []);
  if (row >= 0 && col >= 0) items.push(L([[col, n - 1 - row], [col + 1, n - 1 - row], [col + 1, n - row], [col, n - row]], {closed: true, w: 2.6}));
  return P(title, [-1, n], [0, n + 1], items, {axes: false});
}

/* ---------- Cayley graphs ---------- */

/** Arrow from z to w with its head part-way, so that arrows meeting at a dot stay apart. */
export const link = (z, w, o = {}) => {
  const pts = o.bend ? sample((s) => add(lerp(z, w, s), mul(sub(w, z), [0, o.bend * 4 * s * (1 - s)])), 0, 1, 16) : [z, w];
  const items = [L(pts, {w: 1.8, ...o})];
  if (!o.both) {
    const i = o.bend ? 10 : 1;
    items.push(o.bend ? L([pts[i - 1], pts[i]], {...o, head: true}) : L([z, lerp(z, w, o.at ?? 0.6)], {...o, head: true}));
  }
  if (o.label) items.push(T(o.bend ? pts[8] : mid(z, w), plain(o.label), {c: o.c, push: arg(sub(w, z)) + PI / 2, size: 12}));
  return items;
};
/** Edges x → xg for each generator {g, c}; a generator of order 2 gets one plain line. */
export const cayleyEdges = (G, pos, gens, dim = () => false) =>
  gens.flatMap(({g, c, bend = 0, w = 1.8, label}) => {
    const flat = G.inv[g] === g;
    return range(G.n).flatMap((x) => {
      const y = G.table[x][g];
      if (flat && y < x) return [];
      return link(pos[x], pos[y], {c, w, both: flat, bend: flat ? 0 : bend, o: dim(x, y) ? 0.18 : 1, label: label && x === 0 ? label : undefined});
    });
  });
export const dots = (G, pos, {names = G.names, c = () => 'ink', r = 4.5, size = 13, at, hide = () => false} = {}) =>
  range(G.n).map((x) => {
    // `at` is a direction in the plane; labels want it with y pointing down.
    const u = at ? at(x) : undefined;
    return D(pos[x], hide(x) ? undefined : plain(names[x]), {c: c(x), r: typeof r === 'function' ? r(x) : r, size, at: u && abs(u) > 1e-6 ? [u[0], -u[1]] : undefined});
  });
/** Two rings: rotations dᵏ outside, reflections dᵏs inside. */
export const rings = (n, R = 1, r = 0.55, ax = PI / 2) => range(2 * n).map((i) => pol(i < n ? R : r, ax + (TAU * (i % n)) / n));
export const circle = (n, R = 1, ax = PI / 2, dir = 1) => range(n).map((i) => pol(R, ax + (dir * TAU * i) / n));

/* ---------- solids ---------- */

const PHI = (1 + Math.sqrt(5)) / 2;
const signs = (n) => range(2 ** n).map((b) => range(n).map((k) => ((b >> k) & 1 ? -1 : 1)));
const cyc3 = ([x, y, z]) => [[x, y, z], [z, x, y], [y, z, x]];
const uniq = (vs) => vs.filter((v, i) => vs.findIndex((w) => v3.dot(v, w) > 1 - 1e-6) === i);
const CORNERS = {
  tetra: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]],
  cube: signs(3),
  octa: signs(1).flatMap(([s]) => cyc3([0, 0, s])),
  icosa: signs(2).flatMap(([s, t]) => cyc3([0, s, t * PHI])),
  dodeca: [...signs(3), ...signs(2).flatMap(([s, t]) => cyc3([s / PHI, 0, t * PHI]))],
};
const DUAL = {tetra: 'tetra', cube: 'octa', octa: 'cube', icosa: 'dodeca', dodeca: 'icosa'};
export const SOLIDS = ['tetra', 'cube', 'octa', 'dodeca', 'icosa'];
export const SOLID_NAMES = {tetra: 'tetrahedron', cube: 'cube', octa: 'octahedron', dodeca: 'dodecahedron', icosa: 'icosahedron'};
/** Corners V (unit vectors), faces as corner lists, outward normals N, edges with their two faces. */
export const solidOf = memo((name) => {
  const V = uniq(CORNERS[name].map(v3.unit));
  const N = uniq(CORNERS[DUAL[name]].map((v) => v3.unit(name === 'tetra' ? v3.scale(v, -1) : v)));
  const faces = N.map((n) => {
    const top = Math.max(...V.map((v) => v3.dot(v, n)));
    const on = range(V.length).filter((i) => v3.dot(V[i], n) > top - 1e-6);
    const u = v3.unit(v3.add(V[on[0]], v3.scale(n, -v3.dot(V[on[0]], n))));
    const w = v3.cross(n, u);
    return on.sort((a, b) => Math.atan2(v3.dot(V[a], w), v3.dot(V[a], u)) - Math.atan2(v3.dot(V[b], w), v3.dot(V[b], u)));
  });
  const edges = [];
  faces.forEach((f, k) => f.forEach((a, i) => {
    const b = f[(i + 1) % f.length];
    if (a < b) edges.push({a, b, faces: [k, faces.findIndex((h) => h !== f && h.includes(a) && h.includes(b))]});
  }));
  return {name, V, N, faces, edges};
});
const apply3 = (M, v) => M.map((row) => v3.dot(row, v));
/** All symmetries of a solid: matrix, what it does to the corners, rotation axis and angle. */
export const symmetriesOf = memo((name) => {
  const {V, edges} = solidOf(name);
  const pairs = edges.flatMap(({a, b}) => [[a, b], [b, a]]);
  const frame = ([a, b], s = 1) => {
    const x = V[a];
    const y = v3.unit(v3.add(V[b], v3.scale(x, -v3.dot(V[b], x))));
    return [x, y, v3.scale(v3.cross(x, y), s)];
  };
  const F0 = frame(pairs[0]);
  return [1, -1].flatMap((s) => pairs.map((p) => {
    const F1 = frame(p, s);
    const M = range(3).map((i) => range(3).map((j) => F1[0][i] * F0[0][j] + F1[1][i] * F0[1][j] + F1[2][i] * F0[2][j]));
    const perm = V.map((v) => {
      const w = apply3(M, v);
      return V.findIndex((u) => v3.dot(u, w) > 1 - 1e-6);
    });
    const R = s > 0 ? M : M.map((row) => row.map((x) => -x));
    const angle = Math.acos(clamp((R[0][0] + R[1][1] + R[2][2] - 1) / 2, -1, 1));
    let ax = [R[2][1] - R[1][2], R[0][2] - R[2][0], R[1][0] - R[0][1]];
    if (Math.hypot(...ax) < 1e-6) {
      const cols = range(3).map((j) => [R[0][j] + (j === 0), R[1][j] + (j === 1), R[2][j] + (j === 2)]);
      ax = angle < 1e-6 ? [0, 0, 1] : cols.sort((a, b) => Math.hypot(...b) - Math.hypot(...a))[0];
    }
    return {M, perm, det: s, axis: v3.unit(ax), angle, order: Math.round(angle < 1e-6 ? 1 : lcmTurn(angle))};
  }));
});
const lcmTurn = (a) => range(10).map((k) => k + 1).find((k) => Math.abs(mod(k * a + 1e-7, TAU)) < 1e-5) ?? 1;
export const act3 = (M) => (v) => apply3(M, v);

/** A solid in space, with hidden edges dashed. f moves the corners first. */
export function solid(cam, name, {f = (v) => v, c = 'a', fo = 0.1, r = 1, labels, w = 1.8, faceTone, size = 13, push = 1.16} = {}) {
  const {V, faces, edges} = solidOf(name);
  const W = V.map((v) => v3.scale(f(v), r));
  const at = (v) => cam.see(v).p;
  const det = v3.dot(v3.cross(f([1, 0, 0]), f([0, 1, 0])), f([0, 0, 1]));
  const area = (pts) => pts.reduce((s, [x, y], i) => s + x * pts[(i + 1) % pts.length][1] - y * pts[(i + 1) % pts.length][0], 0);
  const front = faces.map((h) => area(h.map((i) => at(W[i]))) * det > 1e-9);
  const items = [];
  if (Math.abs(det) > 0.02) {
    faces.forEach((h, k) => front[k] && items.push(F(h.map((i) => at(W[i])), faceTone ? faceTone(k) : c, {fo: faceTone ? 0.38 : fo, w: 0})));
  }
  edges.forEach(({a, b, faces: [p, q]}) => {
    const seen = front[p] || front[q];
    items.push(L([at(W[a]), at(W[b])], {c, w: seen ? w : 1, dash: !seen, o: seen ? 1 : 0.5}));
  });
  if (labels) W.forEach((v, i) => labels[i] && items.push(T(at(v3.scale(v, push)), plain(labels[i]), {size, o: 1})));
  return items;
}
/** A line through the centre, dashed where it runs inside the solid. */
export const spindle = (cam, u, r = 1.5, o = {}, inner = 0.8) => [
  L([cam.see(v3.scale(u, -r)).p, cam.see(v3.scale(u, -inner)).p], {c: 'd', w: 2, ...o}),
  L([cam.see(v3.scale(u, -inner)).p, cam.see(v3.scale(u, inner)).p], {c: 'd', w: 1.2, dash: 1, ...o}),
  L([cam.see(v3.scale(u, inner)).p, cam.see(v3.scale(u, r)).p], {c: 'd', w: 2, ...o}),
];

/* ---------- tilings by regular p-gons, q at each corner ---------- */

/** Move z ↦ m(z), or m(z̄) when f is 1. */
export const go = ({m, f}, z) => mob(m, f ? conj(z) : z);
const tidy = (m) => {
  const s = sqrt(sub(mul(m[0], m[3]), mul(m[1], m[2])));
  return m.map((x) => div(x, s));
};
export const after = (S1, S2) => ({m: tidy(compose(S1.m, S1.f ? S2.m.map(conj) : S2.m)), f: S1.f ^ S2.f});
export const undo = ({m: [a, b, c, d], f}) => {
  const n = [d, scale(b, -1), scale(c, -1), a];
  return {m: f ? n.map(conj) : n, f};
};
export const STILL = {m: [[1, 0], O, O, [1, 0]], f: 0};
/**
 * The right-angled triangle with corners [centre of a p-gon, middle of a side, corner]
 * and its mirrors: a (centre–middle), b (centre–corner), c (the side).
 * Then (ab)ᵖ = (bc)ᑫ = (ac)² = 1. Each tile keeps the word that leads to it.
 */
export const tiling = memo((p, q, max = 700, reach) => {
  const gap = 1 / p + 1 / q - 0.5;
  const kind = Math.abs(gap) < 1e-9 ? 'flat' : gap > 0 ? 'round' : 'hyper';
  const A0 = PI / p;
  const ch = Math.cos(PI / q) / Math.sin(A0);
  let x0 = 1;
  let c;
  let V0;
  if (kind === 'flat') {
    c = {m: [[-1, 0], [2 * x0, 0], O, [1, 0]], f: 1};
    V0 = pol(x0 / Math.cos(A0), A0);
  } else if (kind === 'hyper') {
    x0 = Math.tanh(Math.acosh(ch) / 2);
    const k = (x0 + 1 / x0) / 2;
    c = {m: [[k, 0], [-1, 0], [1, 0], [-k, 0]], f: 1};
    V0 = pol(Math.tanh(Math.acosh(1 / (Math.tan(A0) * Math.tan(PI / q))) / 2), A0);
  } else {
    x0 = Math.tan(Math.acos(ch) / 2);
    const k = (x0 - 1 / x0) / 2;
    c = {m: [[k, 0], [1, 0], [1, 0], [-k, 0]], f: 1};
    V0 = pol(Math.tan(Math.acos(1 / (Math.tan(A0) * Math.tan(PI / q))) / 2), A0);
  }
  const gens = {a: {m: [[1, 0], O, O, [1, 0]], f: 1}, b: {m: [pol(1, 2 * A0), O, O, [1, 0]], f: 1}, c};
  for (const k of 'abc') gens[k].m = tidy(gens[k].m);
  const tri = [O, [x0, 0], V0];
  const heart = kind === 'flat' ? scale(add(...tri), 1 / 3) : kind === 'hyper' ? scale(add(...tri), 0.36) : scale(add(tri[1], tri[2]), 0.34);
  const key = (g) => {
    const z = go(g, heart);
    return (kind === 'round' ? toSphere(z) : z).map((v) => Math.round(v * (kind === 'hyper' ? 2e4 : 2e3))).join();
  };
  const tiles = [{g: STILL, word: '', f: 0}];
  const at = new Map([[key(STILL), 0]]);
  const far = reach ?? (kind === 'hyper' ? 0.985 : 7);
  for (let i = 0; i < tiles.length && tiles.length < max; i++) {
    const t = tiles[i];
    t.next = {};
    for (const s of 'abc') {
      const g = after(t.g, gens[s]);
      if (kind !== 'round' && abs(go(g, heart)) > far) continue;
      const k = key(g);
      if (!at.has(k)) {
        at.set(k, tiles.length);
        tiles.push({g, word: t.word + s, f: g.f});
      }
      t.next[s] = at.get(k);
    }
  }
  return {p, q, kind, tri, gens, tiles, heart, find: (g) => at.get(key(g))};
});
/** Path from z to w along a straight line of the geometry. */
export const straight = (kind, z, w, n = 8) => {
  if (kind === 'flat') return [z, w];
  if (kind === 'hyper') return hSeg(z, w, n);
  return v3.great(toSphere(z), toSphere(w), n);
};
export const tileEdge = (X, g, i, j, n) => straight(X.kind, go(g, X.tri[i]), go(g, X.tri[j]), n);
/** Draw a tiling. view(point) → panel point or null when hidden. paint(tile, i) → [tone, strength] or null. */
export function tilingItems(X, {cam, paint, edges = true, w = 1.6, thin = 0} = {}) {
  const items = [];
  const put = (pts) => (cam ? pts.map((v) => cam.see(v)) : null);
  const steps = X.tiles.length < 30 ? 16 : 5;
  // Parts behind the horizon are pulled to the rim, so that a tile never sticks out of the ball.
  const rim = (v) => (v.depth > 0 ? scale(v.p, 1 / (abs(v.p) || 1)) : v.p);
  X.tiles.forEach((t, i) => {
    const sides = [[0, 1], [1, 2], [2, 0]].map(([a, b]) => tileEdge(X, t.g, a, b, X.kind === 'flat' ? 1 : steps));
    const shown = cam ? sides.map(put) : sides;
    if (cam && shown.flat().every((v) => v.depth > -1e-3)) return;
    const pts = cam ? shown.map((s) => s.map(rim)) : shown;
    const col = paint ? paint(t, i) : null;
    if (col) items.push(F(pts.flatMap((s) => s.slice(0, -1)), col[0], {fo: col[1], w: thin}));
    const side = cam ? shown[1].filter((v) => v.depth < 0.02).map((v) => v.p) : pts[1];
    if (edges && side.length > 1) items.push(L(side, {w: cam ? w : X.kind === 'hyper' ? clamp(w * 1.3 * (1 - abs(go(t.g, X.heart)) ** 2), 0.35, w) : w}));
  });
  return items;
}
/** Whole mirror line of a generator in the flat or hyperbolic plane. */
export const mirrorLine = (X, s, g = STILL, r = 9) => {
  const [i, j] = {a: [0, 1], b: [0, 2], c: [1, 2]}[s];
  const [z, w] = [go(g, X.tri[i]), go(g, X.tri[j])];
  if (X.kind === 'hyper') return hLine(z, w);
  const u = scale(sub(w, z), r / abs(sub(w, z)));
  return [sub(z, u), add(z, u)];
};
export const MIRROR = {a: 'aa', b: 'bb', c: 'cee'};

/* ---------- words walking on a drawn graph ---------- */

/** Follow a word from `start`; step(position, letter) → position. Returns all positions visited. */
export const walk = (start, word, step) => [...word].reduce((path, ch) => [...path, step(path[path.length - 1], ch)], [start]);
/** The first `t` (0…1) of a polyline, by number of segments. */
export const partOf = (pts, t) => {
  if (pts.length < 2) return pts;
  const s = clamp(t, 0, 1) * (pts.length - 1);
  const i = Math.min(Math.floor(s), pts.length - 2);
  return [...pts.slice(0, i + 1), lerp(pts[i], pts[i + 1], s - i)];
};

/** Corner positions of the free group's tree; words up to `depth`, each branch shorter by k. */
export const treeOf = memo((depth, k = 0.5, letters = 'ab') => {
  const dir = {a: [1, 0], b: [0, 1], A: [-1, 0], B: [0, -1]};
  const out = new Map([['', O]]);
  const edges = [];
  const grow = (w, z, len, d) => {
    if (d === depth) return;
    for (const ch of letters + letters.toUpperCase()) {
      if (w && w[w.length - 1] === (isCap(ch) ? ch.toLowerCase() : ch.toUpperCase())) continue;
      const y = add(z, scale(dir[ch], len));
      out.set(w + ch, y);
      edges.push({from: w, to: w + ch, ch, z, y, d});
      grow(w + ch, y, len * k, d + 1);
    }
  };
  grow('', O, 1, 0);
  return {at: out, edges};
});

/* ---------- words as rows of coloured letters ---------- */

const LETTER = {a: 'aa', b: 'bb', c: 'cee', d: 'dee', s: 's', t: 't', x: 'x', y: 'y', z: 'a', i: 'i', j: 'j', k: 'k'};
export const letterTone = (ch) => LETTER[ch.toLowerCase()] ?? 'ink';
export const letterText = (ch) => (isCap(ch) ? `${ch.toLowerCase()}⁻¹` : ch);
/**
 * One row per step: rows = [{w, mark: [from, to], say}]. Rows after `cur` are left out.
 * The marked letters are the ones that the next step changes.
 */
export function wordRows(title, rows, cur, {min = 6, wide = 10} = {}) {
  const W = Math.max(wide, ...rows.map((r) => r.w.length));
  const H = Math.max(min, rows.length);
  const items = rows.slice(0, cur + 1).map((r, i) => {
    const y = H - 1 - i;
    const last = i === cur;
    const letters = [...r.w];
    return [
      letters.length ? letters.map((ch, j) => [
        {...cell(j + 0.04, y + 0.1, 0.92, 0.8, letterTone(ch), last ? 0.4 : 0.16)},
        T([j + 0.5, y + 0.5], plain(letterText(ch)), {c: 'ink', size: 18, o: last ? 1 : 0.65}),
      ]) : T([0.5, y + 0.5], plain('1'), {size: 17}),
      r.mark && r.mark[1] > r.mark[0] ? L([[r.mark[0], y + 0.04], [r.mark[1], y + 0.04], [r.mark[1], y + 0.96], [r.mark[0], y + 0.96]], {closed: true, c: 'b', w: 2.2}) : [],
    ];
  });
  return P(title, [-0.15, W + 0.15], [-0.1, H + 0.1], items, {axes: false});
}
