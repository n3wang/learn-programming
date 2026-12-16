/** Chapter 7, first half: an example, Sylow subgroups, small orders, finite groups of the plane. */
import {add, scale, pol, abs, rad, range, f, deg, TAU, O} from '../complexExplorer/cx';
import {L, D, T, F, P, PO, S, CIR, ANG} from '../complexExplorer/draw';
import {v3} from '../complexExplorer/geom';
import {cyclic, dihedral, twisted, product, quaternions, symmetric, alternating, subgroups, orderOf, isAbelian, divisors, isPrime, gcd, low, sup} from './groups';
import {plain, tone, cell, link, cayleyEdges, dots, solidOf, yes, axis} from './shapes';
import {solidGraph} from './g4Actions';

const PI = Math.PI;
/** m rings of n dots: xᵃyᵇ stands on ring b at hour a. */
const ringMap = (n, m, big = 1.15, small = 0.42) => range(n * m).map((i) => pol(m === 1 ? big : big - ((big - small) * Math.floor(i / n)) / (m - 1), PI / 2 + (TAU * (i % n)) / n));
const twist = (n, m, r) => ({G: () => twisted(n, m, r), at: () => ringMap(n, m), gens: m === 1 ? [{g: 1, c: 'x'}] : [{g: 1, c: 'x'}, {g: n, c: 'y'}]});
const ring = (n) => ({G: () => cyclic(n), at: () => ringMap(n, 1), gens: n > 1 ? [{g: 1, c: 'x'}] : []});

/** All groups up to order 15: name and drawing. */
const CATALOGUE = {
  1: [['{e}', ring(1)]], 2: [['Z₂', ring(2)]], 3: [['Z₃', ring(3)]],
  4: [['Z₄', ring(4)], ['Z₂ × Z₂', twist(2, 2, 1)]], 5: [['Z₅', ring(5)]],
  6: [['Z₆', ring(6)], ['D₃', twist(3, 2, 2)]], 7: [['Z₇', ring(7)]],
  8: [['Z₈', ring(8)], ['Z₄ × Z₂', twist(4, 2, 1)], ['Z₂ × Z₂ × Z₂', {G: () => product(2, 2, 2), at: () => range(8).map((i) => pol(i % 2 ? 0.55 : 1.15, PI / 4 + (PI / 2) * [0, 1, 3, 2][i >> 1])), gens: [{g: 4, c: 'x'}, {g: 2, c: 'y'}, {g: 1, c: 'a'}]}], ['D₄', twist(4, 2, 3)], ['Q', {G: quaternions, at: () => range(8).map((x) => pol(x < 4 ? 1.1 : 0.5, PI / 2 - (TAU * (x % 4)) / 4)), gens: [{g: 1, c: 'i'}, {g: 4, c: 'j'}]}]],
  9: [['Z₉', ring(9)], ['Z₃ × Z₃', twist(3, 3, 1)]], 10: [['Z₁₀', ring(10)], ['D₅', twist(5, 2, 4)]], 11: [['Z₁₁', ring(11)]],
  12: [['Z₁₂', ring(12)], ['Z₆ × Z₂', twist(6, 2, 1)], ['D₆', twist(6, 2, 5)], ['A₄', {G: () => alternating(4), flat: true}], ['Z₃ ⋊ Z₄', twist(3, 4, 2)]],
  13: [['Z₁₃', ring(13)]], 14: [['Z₁₄', ring(14)], ['D₇', twist(7, 2, 6)]], 15: [['Z₁₅', ring(15)]],
};
/** The graph of A₄ pressed flat: look through one face of the cut-off tetrahedron. */
const flatA4 = () => {
  const X = solidGraph('tetra', 0.3);
  const n = solidOf('tetra').N[0];
  const u = v3.unit(v3.cross(n, [0.3, 0.5, 0.8]));
  const w = v3.cross(n, u);
  const pos = X.pts.map((p) => scale([v3.dot(p, u), v3.dot(p, w)], 1 / (0.85 - v3.dot(p, n))));
  const k = 1.15 / Math.max(...pos.map(abs));
  return {X, pos: pos.map((z) => scale(z, k))};
};

const SYLOW = [
  ['D₃', () => dihedral(3), 2], ['D₃', () => dihedral(3), 3], ['A₄', () => alternating(4), 2], ['A₄', () => alternating(4), 3],
  ['S₄', () => symmetric(4), 2], ['S₄', () => symmetric(4), 3], ['D₆', () => dihedral(6), 2], ['Z₇ ⋊ Z₃', () => twisted(7, 3, 2), 3], ['Z₇ ⋊ Z₃', () => twisted(7, 3, 2), 7],
];
const part = (n, p) => (n % p ? 1 : p * part(n / p, p));
const primes = (n) => divisors(n).filter(isPrime);

export const G7 = {
  twistedOrder: {
    title: 'How large is this group?',
    subtitle: 'The relation xyx⁻¹ = y² forces y to disappear, or to fit',
    formula: '$G_{m,n}=\\langle x,y\\mid x^m,\\ y^n,\\ xy=y^2x\\rangle$',
    params: [S('m', 'm', 2, 6, 1, 3, 'order demanded for x'), S('n', 'n', 2, 21, 1, 7, 'order demanded for y')],
    compute({m, n}) {
      const u = 2 ** m - 1;
      const k = gcd(n, u);
      const at = (i) => pol(1, PI / 2 - (TAU * i) / Math.max(k, 1));
      const orbit = range(m).reduce((p) => [...p, (p[p.length - 1] * 2) % k], [1 % k]);
      return {
        panels: [PO(`The powers of y that are left: ${k}`, 1.38, [
          CIR(O, 1, {w: 1}), range(k).map((i) => [D(at(i), undefined, {r: orbit.includes(i) && k > 1 ? 6 : 4, c: orbit.includes(i) && k > 1 ? 'y' : 'muted'}), T(scale(at(i), 1.16), i ? plain(`y${i === 1 ? '' : sup(i)}`) : '1', {size: k > 14 ? 11 : 14})]),
          k > 1 ? orbit.slice(0, -1).map((i, j) => (i === orbit[j + 1] ? [] : link(at(i), at(orbit[j + 1]), {c: 'x', w: 2.2, bend: 0.1}))) : [],
        ], {axes: false})],
        stats: [['y equals', `y${sup(2 ** m)}, so y${sup(u)} = 1`], ['true order of y', `gcd(${n}, ${u}) = ${k}`], ['order of the group', `${m} · ${k} = ${m * k}`], ['abelian', yes(k === 1)]],
        note: 'Conjugating with x doubles the exponent of y (arrows). After m steps we must be back, because xᵐ = 1. So y and its power with exponent 2ᵐ are equal. The relations may force more than you wrote down.',
      };
    },
  },
  sylowCount: {
    title: 'What the Sylow theorems allow',
    subtitle: 'The number k of p-Sylow subgroups divides m and leaves remainder 1 modulo p',
    formula: '$|G|=p^l m,\\quad k\\mid m,\\quad k\\equiv1\\ (\\mathrm{mod}\\ p)$',
    params: [S('N', 'group order', 2, 60, 1, 24, '', {color: 'G'}), S('i', 'which prime', 1, 3, 1, 1, 'choose one of the prime divisors', {color: 'p'})],
    compute({N, i}) {
      const ps = primes(N);
      const p = ps[(i - 1) % ps.length];
      const pl = part(N, p);
      const m = N / pl;
      const ds = divisors(m);
      const ok = ds.filter((k) => k % p === 1 % p);
      const W = Math.max(p, 4);
      const rows = Math.ceil((m + 1) / p);
      return {
        panels: [P(`Numbers 0 to ${rows * p - 1}, with p = ${p} in each row`, [-0.1, W + 0.1], [-0.1, Math.max(rows, 3) + 0.1], range(rows * p).map((k) => {
          const [x, y] = [k % p, Math.max(rows, 3) - 1 - Math.floor(k / p)];
          const good = ok.includes(k);
          return [cell(x, y, 1, 1, good ? 'c' : ds.includes(k) ? 'b' : k % p === 1 ? 'a' : 'muted', good ? 0.8 : ds.includes(k) ? 0.35 : k % p === 1 ? 0.2 : 0.05), T([x + 0.5, y + 0.5], plain(k), {size: rows > 12 ? 9 : 15})];
        }), {axes: false, ratio: 1.2})],
        stats: [['order', `${N} = ${pl} · ${m}`], ['prime p', String(p)], ['order of a Sylow subgroup', String(pl)], ['possible numbers k', ok.join(', ')]],
        note: `${ok.length === 1 ? 'Only k = 1 is possible. So there is a single Sylow subgroup for this prime, and it must be normal.' : 'Several numbers are possible. The theorem does not say which of them really occurs.'} Blue: remainder 1. Orange: divisor of m. Green: both.`,
      };
    },
  },
  sylowFind: {
    title: 'Sylow subgroups side by side',
    subtitle: 'One row for each Sylow subgroup, one column for each element of the group',
    params: [{key: 'g', label: 'group and prime', default: 3, options: SYLOW.map(([n, , p], value) => ({value, label: `${n}, p = ${p}`}))}, S('j', 'row', 1, 7, 1, 1, 'choose one subgroup')],
    compute({g, j}) {
      const [name, mk, p] = SYLOW[g];
      const G = mk();
      const pl = part(G.n, p);
      const all = subgroups(G).filter((H) => H.length === pl);
      const me = (j - 1) % all.length;
      const order = range(G.n).sort((a, b) => all.findIndex((H) => H.includes(a)) - all.findIndex((H) => H.includes(b)) || a - b).filter((x) => all.some((H) => H.includes(x)));
      const rest = G.n - order.length;
      const W = order.length;
      return {
        panels: [P(`${name}: subgroups of order ${pl}`, [-0.1, W + 0.1], [-0.1, all.length + 0.1], all.map((H, r) => order.map((x, i) => [
          cell(i, all.length - 1 - r, 1, 1, H.includes(x) ? (x === 0 ? 'd' : tone(r === 3 ? 4 : r)) : 'muted', H.includes(x) ? (r === me ? 0.85 : 0.45) : 0.05),
          H.includes(x) ? T([i + 0.5, all.length - r - 0.5], plain(G.names[x]), {size: W > 12 ? 9 : 12}) : [],
        ])), {axes: false, ratio: W > 12 ? 2.4 : 1.8})],
        stats: [['number of subgroups k', String(all.length)], ['k leaves remainder 1', `${all.length} = ${Math.floor(all.length / p)} · ${p} + 1`], ['k divides m', `${all.length} divides ${G.n / pl}`], ['chosen subgroup', all[me].length > 4 ? `${all[me].length} elements` : all[me].map((x) => G.names[x]).join(', ')], ['elements not shown', String(rest)]],
        note: all.length === 1 ? 'There is only one such subgroup, so conjugation cannot move it: it is normal.' : 'All these subgroups are conjugate to each other: one can be carried to the other. The identity (purple) lies in all of them.',
      };
    },
  },
  smallOrders: {
    title: 'All groups with up to 15 elements',
    subtitle: 'How many different groups are there of each order, and what do they look like?',
    params: [S('N', 'order', 1, 15, 1, 8, '', {color: 'G'}), S('i', 'which group', 1, 5, 1, 5, 'of this order')],
    compute({N, i}) {
      const list = CATALOGUE[N];
      const [name, X] = list[(i - 1) % list.length];
      const G = X.G();
      let items;
      if (X.flat) {
        const {X: Y, pos} = flatA4();
        items = [Y.c.map((y, x) => link(pos[x], pos[y], {c: 'x', w: 1.8})), Y.e.map((y, x) => (y > x ? L([pos[x], pos[y]], {c: 'y', w: 1.8}) : [])), pos.map((z, x) => D(z, undefined, {r: x === Y.start ? 7 : 4.5, c: x === Y.start ? 'd' : 'ink'}))];
      } else {
        const pos = X.at();
        items = [cayleyEdges(G, pos, X.gens), pos.map((z, x) => D(z, undefined, {r: x ? 4.5 : 7, c: x ? 'ink' : 'd'}))];
      }
      return {
        panels: [
          P('Number of groups of each order', [0.2, 15.8], [-0.7, 5.6], range(15).map((k) => k + 1).map((k) => [
            CATALOGUE[k].map((_, j) => cell(k - 0.42, j, 0.84, 0.92, k === N ? (j === (i - 1) % list.length ? 'b' : 'd') : 'a', k === N ? 0.7 : 0.3)), T([k, -0.35], plain(k), {size: 13, c: k === N ? 'ink' : 'muted'}),
          ]), {axes: false, ratio: 1.25}),
          PO(`The graph of ${name}`, 1.35, items, {axes: false}),
        ],
        stats: [['groups of this order', String(list.length)], ['this one', name], ['abelian', yes(isAbelian(G))], ['largest order of an element', String(Math.max(...range(G.n).map((x) => orderOf(G, x))))]],
        note: isPrime(N) ? 'The order is a prime number. Then every element except the identity generates the whole group, so only the cyclic group exists.' : 'Order 8 and order 12 have five groups each. The structure depends on how the order can be divided, not on its size.',
      };
    },
  },
  rosettes: {
    title: 'All finite groups of plane symmetries',
    subtitle: 'Only two families exist: pinwheels and snowflakes',
    formula: '$G\\cong\\mathbb{Z}_n\\quad\\text{or}\\quad G\\cong D_n$',
    params: [S('n', 'n', 1, 12, 1, 5, 'number of rotations'), {key: 'k', label: 'mirrors', default: 0, options: [{value: 0, label: 'no'}, {value: 1, label: 'yes'}]}, S('w', 'shape', -60, 60, 5, 35, 'bend of the leaf', {unit: '°'})],
    compute({n, k, w}) {
      const bend = rad(w);
      const half = Math.min(0.34, 1.1 / n);
      const leaf = [...range(15).map((i) => [i / 14, half * Math.sin((PI * i) / 14)]), ...range(13).map((i) => [1 - (i + 1) / 14, -half * 0.35 * Math.sin((PI * (i + 1)) / 14)])].map(([s, y]) => {
        const c = pol(0.2 + 0.9 * s, bend * s);
        return add(c, pol(y, bend * s + PI / 2));
      });
      const at = (z, g, e) => { const [x, y] = e ? [z[0], -z[1]] : z; const a = (TAU * g) / n; return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; };
      return {
        panels: [PO(k ? 'A snowflake: turns and mirrors' : 'A pinwheel: turns only', 1.35, [
          k ? range(n).map((j) => axis((PI * j) / n, 1.3, '', {c: 'muted', w: 0.9})) : [],
          range(n).map((g) => [F(leaf.map((z) => at(z, g, 0)), g ? 'a' : 'd', {fo: g ? 0.4 : 0.7, w: 1.4}), k ? F(leaf.map((z) => at(z, g, 1)), 'b', {fo: 0.35, w: 1.4}) : []]),
          D(O, undefined, {r: 4}),
        ], {axes: false})],
        stats: [['group', k ? `D${low(n)}` : `Z${low(n)}`], ['elements', String(k ? 2 * n : n)], ['smallest turn', `${f(360 / n, 1)}°`], ['mirrors', String(k ? n : 0)]],
        note: 'The rotations in a finite group are the multiples of the smallest one. Either that is all, or one mirror is added. Then each rotation times this mirror gives one more mirror.',
      };
    },
  },
  latticeTurn: {
    title: 'Why there is no pattern with fivefold turns',
    subtitle: 'P and Q are turning centres with the smallest possible distance 1',
    fig: '7.1 and 7.2',
    params: [S('n', 'n', 2, 12, 1, 5, 'the pattern has turns by 360°/n')],
    compute({n}) {
      const a = TAU / n;
      const Q = [1, 0];
      const Q1 = pol(1, a);
      const P1 = add(Q, pol(1, PI - a));
      const d = Math.abs(1 - 2 * Math.cos(a));
      const ok = d < 1e-9 || d > 1 - 1e-9;
      return {
        panels: [P('Turn Q about P, and P about Q', [-1.6, 2.6], [-0.55, 1.5], [
          CIR(O, 1, {w: 0.8, dash: 1}), CIR(Q, 1, {w: 0.8, dash: 1}), L([O, Q], {w: 2.4}), ANG(O, 0, a, 0.3, '', {c: 'a'}), ANG(Q, PI, PI - a, 0.3, '', {c: 'b'}),
          L([O, Q1], {c: 'a', w: 1.4}), L([Q, P1], {c: 'b', w: 1.4}), d > 1e-9 ? L([Q1, P1], {c: ok ? 'c' : 'r', w: 3}) : [],
          D(O, 'P', {r: 6, c: 'P', at: [0, 1]}), D(Q, 'Q', {r: 6, c: 'Q', at: [0, 1]}), D(Q1, 'Q′', {r: 6, c: 'a', at: [-0.5, -1]}), D(P1, 'P′', {r: 6, c: 'b', at: [0.5, -1]}),
        ], {axes: false, ratio: 2.05})],
        stats: [['turn', `${f(deg(a), 1)}°`], ['distance of P′ and Q′', f(d, 3)], ['allowed', ok ? 'yes' : 'no: shorter than 1']],
        note: ok ? 'P′ and Q′ are also turning centres. Their distance is not smaller than 1 (or they are the same point), so nothing forbids this angle. Only n = 2, 3, 4 and 6 pass the test.' : 'P′ and Q′ would be turning centres too, but closer together than P and Q. That contradicts the choice of P and Q. So a pattern that repeats in two directions cannot have this rotation.',
      };
    },
  },
  orderTwoPrimes: {
    title: 'Groups with p·q elements',
    subtitle: 'Can a group of order p act on the other one in a twisted way?',
    formula: '$|G|=p\\,q,\\quad p>q$',
    params: [{key: 'p', label: 'p', default: 3, options: [3, 5, 7, 11, 13].map((value) => ({value, label: String(value)}))}, {key: 'q', label: 'q', default: 2, options: [2, 3, 5, 7].map((value) => ({value, label: String(value)}))}],
    compute({p, q}) {
      const [a, b] = p > q ? [p, q] : p === q ? [p, 2] : [q, p];
      const can = (a - 1) % b === 0;
      const r = can ? range(a).slice(2).find((x) => range(b).reduce((s) => (s * x) % a, 1) === 1) : 1;
      const G = twisted(a, b, r);
      const pos = ringMap(a, b);
      return {
        panels: [PO(can ? `The twisted group Z${low(a)} ⋊ Z${low(b)}` : `Only Z${low(a * b)}`, 1.35, [
          cayleyEdges(G, pos, [{g: a, c: 'y', w: 1.1}]), range(G.n).map((x) => link(pos[x], pos[G.table[x][1]], {c: tone(Math.floor(x / a)), w: 1.8})), dots(G, pos, {hide: () => true, r: 3.5}), D(pos[0], undefined, {c: 'd', r: 7}),
        ], {axes: false})],
        stats: [['order', `${a} · ${b} = ${a * b}`], ['q divides p − 1', `${yes(can)} (${b} and ${a - 1})`], ['number of groups', can ? '2' : '1'], ['step lengths on the rings', range(b).map((j) => range(j).reduce((s) => (s * r) % a, 1)).join(', ')]],
        note: can ? 'Besides the cyclic group there is a second, non-abelian group: each further ring takes longer steps.' : 'q does not divide p − 1. Then each Sylow subgroup is alone and normal, the two commute, and only the cyclic group is left. The picture shows it as a direct product.',
      };
    },
  },
};
