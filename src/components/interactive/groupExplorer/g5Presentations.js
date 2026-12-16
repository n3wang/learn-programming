/** Chapter 5: presentations, free groups, Tietze moves, the word problem. */
import {scale, abs, range} from '../complexExplorer/cx';
import {L, D, T, P, PO, S} from '../complexExplorer/draw';
import {dihedral, cyclic, quaternions, product, evalWord, reduce, wordInv, wordText, isCap, flipCase, low, power} from './groups';
import {tone, rings, circle, cayleyEdges, dots, partOf, treeOf, wordRows, yes} from './shapes';

/** Edges of the tree of the free group ⟨a, b⟩, as plain lines. */
export const treeItems = (X, {hot = () => false, w = 1.4} = {}) => X.edges.map((e) => L([e.z, e.y], {c: e.ch.toLowerCase() === 'a' ? 'aa' : 'bb', w: Math.max(0.5, w - 0.22 * e.d), o: hot(e) ? 1 : 0.55}));
const pick = (key, label, list, def, extra = {}) => ({key, label, default: def, options: list.map((l, value) => ({value, label: l})), ...extra});

const WORDS_D = ['ss', 'dN', 'sdsd', 'dsd', 'sddsdd', 'dsDs', 'ddsds'];
const inD = (w, n) => w.replace('N', 'd'.repeat(n - 1));
const FREE_WORDS = ['abAB', 'aab', 'abBa', 'aBbA', 'abaB', 'aAbBa', 'bbaBA'];

/** Turn a word in d and s into dᵏ or dᵏs, one rule at a time. */
export function normalSteps(word, n) {
  const steps = [{w: word}];
  for (let guard = 0; guard < 60; guard++) {
    const r = steps[steps.length - 1];
    const {w} = r;
    const full = 'd'.repeat(n);
    const free = w.search(/dD|Dd|ss/);
    const swap = w.search(/s[dD]/);
    let next;
    if (free >= 0) next = [free, free + 2, '', w[free] === 's' ? 's s = 1' : 'd d⁻¹ = 1'];
    else if (swap >= 0) next = [swap, swap + 2, `${flipCase(w[swap + 1])}s`, w[swap + 1] === 'd' ? 's d = d⁻¹ s' : 's d⁻¹ = d s'];
    else if (w.includes(full)) next = [w.indexOf(full), w.indexOf(full) + n, '', `${power('d', n)} = 1`];
    else if (w.includes('D')) {
      const k = (w.match(/D/g) ?? []).length;
      next = [0, k, 'd'.repeat((n - (k % n)) % n), `${power('d', -k)} = ${power('d', (n - (k % n)) % n)}`];
    } else break;
    r.mark = [next[0], next[1]];
    steps.push({w: w.slice(0, next[0]) + next[2] + w.slice(next[1]), say: next[3]});
  }
  return steps;
}
const LONG = ['sdsdd', 'ddsdds', 'sdddsd', 'dsdsds', 'sDsdss', 'sdsdsd'];

const QUOTIENTS = [
  {label: 'D₃: a = d, b = s', G: () => dihedral(3), gens: {a: 1, b: 3}, at: () => rings(3, 1.1, 0.5)},
  {label: 'Z₄: a = 1, b = 2', G: () => cyclic(4), gens: {a: 1, b: 2}, at: () => circle(4, 1)},
  {label: 'Z₂ × Z₂', G: () => product(2, 2), gens: {a: 2, b: 1}, at: () => [[-0.8, 0.8], [0.8, 0.8], [-0.8, -0.8], [0.8, -0.8]]},
  {label: 'Q: a = i, b = j', G: quaternions, gens: {a: 1, b: 4}, at: () => [...circle(4, 1.1, Math.PI / 2, -1), ...circle(4, 0.5, Math.PI / 2, -1)]},
];

const TIETZE = [
  ['⟨x, y, z | x y = y z,  y z = z x⟩', 'the start: three generators, two relations'],
  ['⟨x, y, z | z = y⁻¹ x y,  x y = z x⟩', 'solve the first relation for z'],
  ['⟨x, y | x y = y⁻¹ x y x⟩', 'z is now superfluous: replace it everywhere'],
  ['⟨x, y | y x y = x y x⟩', 'multiply by y from the left'],
  ['⟨x, y, a, b | y x y = x y x,  a = x y,  b = x y x⟩', 'add two new names a and b'],
  ['⟨x, y, a, b | y a = b,  x = a⁻¹ b,  y = b⁻¹ a²⟩', 'solve for x and y'],
  ['⟨a, b | b⁻¹ a² a = b⟩', 'now x and y are superfluous'],
  ['⟨a, b | a³ = b²⟩', 'the end: two generators, one relation'],
];

export const G5 = {
  wordPath: {
    title: 'A word is a walk. A relation is a round trip',
    subtitle: 'Follow the letters through the graph of Dₙ, starting at id',
    formula: '$w=1\\text{ in }G\\iff\\text{the path of }w\\text{ is closed}$',
    params: [
      S('n', 'n', 3, 6, 1, 3, 'the group is Dₙ'),
      {key: 'w', label: 'word w', default: 2, options: ['s s', 'dⁿ', 's d s d', 'd s d', 's d² s d²', 'd s d⁻¹ s', 'd² s d s'].map((label, value) => ({value, label}))},
      S('t', 't', 0, 1, 0.01, 1, 'walk along the word'),
    ],
    compute({n, w, t}) {
      const G = dihedral(n);
      const word = inD(WORDS_D[w], n);
      const pos = rings(n, 1.1, 0.6);
      const path = [...word].reduce((p, _, i) => [...p, evalWord(G, word.slice(0, i + 1))], [0]);
      const end = path[path.length - 1];
      const walked = partOf(path.map((x) => pos[x]), t);
      return {
        panels: [PO(`The graph of D${low(n)}`, 1.4, [
          L(walked, {c: end === 0 ? 'c' : 'b', w: 9, o: 0.35}), cayleyEdges(G, pos, [{g: 1, c: 'dee'}, {g: n, c: 's'}]),
          dots(G, pos, {at: (x) => scale(pos[x], x < n ? 1 : -1)}), D(pos[0], undefined, {c: 'd', r: 7}), D(walked[walked.length - 1], undefined, {c: end === 0 ? 'c' : 'b', r: 7}),
        ], {axes: false})],
        stats: [['word', wordText(word)], ['it ends at', G.names[end]], ['w is a relation', yes(end === 0)]],
        note: end === 0 ? 'The walk comes back to id. So this word is equal to 1 in the group: it is a relation. It stays a round trip from any other starting point.' : 'The walk ends somewhere else, so this word is not a relation in this group. Try another n.',
      };
    },
  },
  normalForm: {
    title: 'Tidying up a word',
    subtitle: 'Push every s to the right and cancel what you can',
    formula: '$D_n=\\langle s,d\\mid s^2,\\ d^n,\\ sdsd\\rangle$',
    params: [
      S('n', 'n', 3, 6, 1, 4, 'the group is Dₙ'),
      pick('w', 'word', LONG.map((w) => wordText(w)), 1),
      S('k', 'steps', 0, 12, 1, 12, 'use one rule after the other'),
    ],
    compute({n, w, k}) {
      const steps = normalSteps(LONG[w], n);
      const cur = Math.min(k, steps.length - 1);
      const now = steps[cur];
      const done = cur === steps.length - 1;
      return {
        panels: [wordRows('One row for each step. The box shows what changes next', steps, cur, {min: 7, wide: 11})],
        stats: [['rule just used', now.say ?? 'none yet'], ['word now', wordText(now.w, 'id')], ['finished', yes(done)], ['value in Dₙ', dihedral(n).names[evalWord(dihedral(n), LONG[w])]]],
        note: 'The relation sdsd = 1 says the same as sd = d⁻¹s. With it every s can travel to the right. In the end only dᵏ or dᵏs is left, so there are at most 2n elements. Hence no further relation is needed.',
      };
    },
  },
  freeTree: {
    title: 'The tree of a free group',
    subtitle: 'a: one step right, b: one step up. No road ever leads around in a circle',
    fig: 'F.2',
    params: [
      pick('w', 'word', FREE_WORDS.map((w) => [...w].map((c) => (isCap(c) ? `${c.toLowerCase()}⁻¹` : c)).join(' ')), 0),
      S('m', 'copies', 1, 2, 1, 1, 'how often the word is repeated'),
      S('t', 't', 0, 1, 0.01, 1, 'walk along the word'),
    ],
    compute({w, m, t}) {
      const X = treeOf(5, 0.5);
      const word = FREE_WORDS[w].repeat(m);
      const nodes = range(word.length + 1).map((i) => reduce(word.slice(0, i)).slice(0, 5));
      const red = reduce(word);
      const pts = partOf(nodes.map((u) => X.at.get(u)), t);
      return {
        panels: [PO('The Cayley graph of F₂', 2.05, [
          L(pts, {c: 'b', w: 8, o: 0.35}), treeItems(X), D([0, 0], '1', {c: 'd', r: 6, at: [-1, 1]}), D(pts[pts.length - 1], undefined, {c: 'b', r: 6}),
        ], {axes: false})],
        stats: [['word', wordText(word)], ['reduced word', wordText(red)], ['length', `${word.length} → ${red.length}`], ['equal to 1', yes(!red)]],
        note: 'A walk returns to 1 only if it goes back along the same roads. So the only words equal to 1 are those that cancel completely. Violet roads are a, pink roads are b. In the picture the roads get shorter, but in the graph all have length 1.',
      };
    },
  },
  pingPong: {
    title: 'Ping-pong on the tree',
    subtitle: 'The power aᵏ throws the whole set X_b into X_a, and bᵏ throws X_a into X_b',
    formula: '$a^k(X_b)\\subset X_a,\\quad b^k(X_a)\\subset X_b\\quad(k\\neq0)$',
    params: [
      {key: 'who', label: 'player', default: 0, options: [{value: 0, label: 'a'}, {value: 1, label: 'b'}]},
      S('k', 'k', -3, 3, 1, 1, 'the power'),
    ],
    compute({who, k}) {
      const X = treeOf(6, 0.5);
      const [me, you] = who ? ['b', 'a'] : ['a', 'b'];
      const pw = (k < 0 ? me.toUpperCase() : me).repeat(Math.abs(k));
      const from = [...X.at.keys()].filter((w) => w && w[0].toLowerCase() === you && w.length < 5);
      const to = from.map((w) => reduce(pw + w)).filter((w) => X.at.has(w));
      return {
        panels: [PO('Blue: before, orange: after', 2.05, [
          treeItems(X, {w: 1.2}), from.map((w) => D(X.at.get(w), undefined, {c: 'a', r: 4.6 - 0.6 * w.length})), to.map((w) => D(X.at.get(w), undefined, {c: 'b', r: Math.max(1.6, 4.6 - 0.5 * w.length)})),
          D([0, 0], undefined, {c: 'd', r: 5}), who ? T([-1.6, 1.4], 'X_{a}: left and right', {c: 'muted'}) : T([-1.4, 1.6], 'X_{b}: top and bottom', {c: 'muted'}),
        ], {axes: false})],
        stats: [['player', wordText(pw)], ['blue set', `all words that begin with ${you}^{±1}`.replace('^{±1}', ' or its inverse')], ['it lands', k ? `in the set of words that begin with ${k < 0 ? `${me}⁻¹` : me}` : 'on itself']],
        note: 'Take a word such as a²b³a⁻¹b, put one more a in front and start with a point of X_b that is not hit. The ball flies from side to side and never comes home. So no such word is the identity, and a and b generate a free group.',
      };
    },
  },
  treeQuotient: {
    title: 'Every group is a folded tree',
    subtitle: 'Vertices of one colour become the same element',
    formula: '$G\\cong F(X)/\\overline{R}$',
    params: [pick('g', 'group', QUOTIENTS.map((q) => q.label), 0), S('m', 'radius', 1, 5, 1, 4, 'how much of the tree is shown')],
    compute({g, m}) {
      const Q = QUOTIENTS[g];
      const G = Q.G();
      const X = treeOf(m, 0.5);
      const pos = Q.at();
      const words = [...X.at.keys()];
      const val = (w) => evalWord(G, w, Q.gens);
      const col = (x) => (x === 0 ? 'd' : tone([0, 1, 2, 4, 5, 6, 7, 8][x - 1]));
      const ker = words.filter((w) => val(w) === 0).length;
      return {
        panels: [
          PO('The tree of the free group', 2.05, [treeItems(X, {w: 1.2}), words.map((w) => D(X.at.get(w), undefined, {c: col(val(w)), r: Math.max(2, 7 - 1.1 * w.length)}))], {axes: false}),
          PO(`The group ${G.name}`, 1.45, [cayleyEdges(G, pos, [{g: Q.gens.a, c: 'aa'}, {g: Q.gens.b, c: 'bb'}]), dots(G, pos, {c: col, r: 7, at: (x) => scale(pos[x], abs(pos[x]) < 0.7 ? -1 : 1)})], {axes: false}),
        ],
        stats: [['words shown', String(words.length)], ['of these equal to 1', String(ker)], ['elements of the group', String(G.n)]],
        note: 'The purple vertices form the kernel R̄: all words that are equal to 1 in the group. Glue vertices of one colour together, and the endless tree folds up to the small graph.',
      };
    },
  },
  tietze: {
    title: 'Two faces of the same group',
    subtitle: 'Each line presents the same group. Only names and relations change',
    formula: '$\\langle x,y,z\\mid xy=yz=zx\\rangle\\cong\\langle a,b\\mid a^3=b^2\\rangle$',
    params: [S('k', 'step', 0, 7, 1, 3, 'one Tietze step after the other')],
    compute({k}) {
      return {
        panels: [P('From three generators to two', [0, 11], [-0.2, 8.1], TIETZE.slice(0, k + 1).map(([p], i) => [
          i === k ? L([[0.1, 7.1 - i], [10.9, 7.1 - i], [10.9, 7.9 - i], [0.1, 7.9 - i]], {closed: true, c: 'b', w: 2}) : [],
          T([5.5, 7.5 - i], p, {size: 15, c: i === k ? 'ink' : 'muted'}),
        ]), {axes: false, ratio: 1.6})],
        stats: [['step', `${k} of 7`], ['what happens', TIETZE[k][1]]],
        note: 'Two kinds of steps are allowed, forwards and backwards: add a relation that follows from the others, or add a new generator together with its definition. Two finite presentations of one group can always be joined by such steps.',
      };
    },
  },
  compareWords: {
    title: 'Are these two words equal?',
    subtitle: 'In Dₙ you can always decide: bring both words to normal form and compare',
    params: [
      S('n', 'n', 3, 6, 1, 3, 'the group is Dₙ'),
      pick('u', 'first word u', LONG.map((w) => wordText(w)), 0, {color: 'u'}), pick('v', 'second word v', LONG.map((w) => wordText(w)), 1, {color: 'v'}),
      S('k', 'steps', 0, 12, 1, 12, 'steps of the method', {color: 'ink'}),
    ],
    compute({n, u, v, k}) {
      const [A, B] = [LONG[u], LONG[v]].map((w) => normalSteps(w, n));
      const [a, b] = [A, B].map((s) => Math.min(k, s.length - 1));
      const done = a === A.length - 1 && b === B.length - 1;
      const [x, y] = [A[a].w, B[b].w];
      const test = LONG[u] + wordInv(LONG[v]);
      return {
        panels: [wordRows('First word u', A, a, {min: 7, wide: 7}), wordRows('Second word v', B, b, {min: 7, wide: 7})],
        stats: [['u now', wordText(x, 'id')], ['v now', wordText(y, 'id')], ['u = v in the group', done ? yes(x === y) : 'not decided yet'], ['u·v⁻¹ = 1', done ? yes(evalWord(dihedral(n), test) === 0) : 'not decided yet']],
        note: 'This method always stops, so the word problem for Dₙ is decidable. There are finite presentations for which no method whatsoever can do this.',
      };
    },
  },
};
