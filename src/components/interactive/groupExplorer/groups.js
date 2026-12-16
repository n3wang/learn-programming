/**
 * Finite groups as multiplication tables, plus permutations and words.
 * Products are read like functions: in gh the move h comes first, then g.
 */
import {range} from '../complexExplorer/cx';

const SUP = {'-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹'};
const SUB = '₀₁₂₃₄₅₆₇₈₉';
export const sup = (n) => [...String(n)].map((c) => SUP[c] ?? c).join('');
export const low = (n) => [...String(n)].map((c) => SUB[c] ?? c).join('');
/** x, x², x³ … and 1 (or `one`) for the power 0. */
export const power = (x, n, one = '1') => (n === 0 ? one : n === 1 ? x : x + sup(n));
export const mod = (a, n) => ((a % n) + n) % n;
export const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
export const lcm = (a, b) => (a * b) / gcd(a, b);
export const divisors = (n) => range(n).map((k) => k + 1).filter((k) => n % k === 0);
export const isPrime = (n) => n > 1 && divisors(n).length === 2;

/* ---------- permutations of 0 … n−1, written with the numbers 1 … n ---------- */

export const pid = (n) => range(n);
export const pmul = (g, h) => h.map((x) => g[x]);
export const pinv = (g) => {
  const r = [];
  g.forEach((x, i) => { r[x] = i; });
  return r;
};
/** Permutation from cycles of 1-based numbers: perm(4, [1, 2], [3, 4]). */
export const perm = (n, ...cycles) => {
  const p = pid(n);
  for (const c of cycles) c.forEach((x, i) => { p[x - 1] = c[(i + 1) % c.length] - 1; });
  return p;
};
export const cyclesOf = (p) => {
  const seen = new Set();
  return p.map((_, i) => {
    const c = [];
    for (let x = i; !seen.has(x); x = p[x]) {
      seen.add(x);
      c.push(x);
    }
    return c;
  }).filter((c) => c.length);
};
export const cycleText = (p) => cyclesOf(p).filter((c) => c.length > 1).map((c) => `(${c.map((x) => x + 1).join(' ')})`).join('') || '()';
export const permOrder = (p) => cyclesOf(p).reduce((m, c) => lcm(m, c.length), 1);
/** 0 for an even permutation, 1 for an odd one. */
export const parity = (p) => (p.length - cyclesOf(p).length) % 2;
export const allPerms = (n) => (n === 0 ? [[]] : range(n).flatMap((k) => allPerms(n - 1).map((q) => [k, ...q.map((x) => (x < k ? x : x + 1))])));

/* ---------- groups ---------- */

/** Group from its elements (identity first), a product and a key that tells elements apart. */
export function group(name, els, mul, key, names, gens = {}) {
  const at = new Map(els.map((e, i) => [key(e), i]));
  const n = els.length;
  const table = els.map((g) => els.map((h) => at.get(key(mul(g, h)))));
  const inv = table.map((row) => row.indexOf(0));
  return {name, n, els, names, table, inv, gens, m: (...xs) => xs.reduce((g, h) => table[g][h]), find: (e) => at.get(key(e))};
}
/** All products of the given elements, found by walking out from the identity. */
export function closure(gens, id, mul, key) {
  const out = [id];
  const seen = new Set([key(id)]);
  for (let i = 0; i < out.length; i++) {
    for (const g of gens) {
      const x = mul(out[i], g);
      if (!seen.has(key(x))) {
        seen.add(key(x));
        out.push(x);
      }
    }
  }
  return out;
}
const memo = (fn) => {
  const store = new Map();
  return (...a) => {
    const k = a.join('|');
    if (!store.has(k)) store.set(k, fn(...a));
    return store.get(k);
  };
};
export {memo};

export const cyclic = memo((n) => group(`Z${low(n)}`, range(n), (a, b) => (a + b) % n, String, range(n).map(String), {1: 1 % n}));
/** dᵏ has index k, and dᵏs has index n + k. */
export const dihedral = memo((n) => {
  const els = range(2 * n).map((i) => [i % n, i < n ? 0 : 1]);
  const names = els.map(([k, e]) => (e ? (k ? power('d', k) : '') + 's' : power('d', k, 'id')));
  return group(`D${low(n)}`, els, ([k, e], [l, f]) => [mod(k + (e ? -l : l), n), e ^ f], String, names, {d: 1 % n, s: n});
});
export const symmetric = memo((n) => {
  const els = allPerms(n);
  return group(`S${low(n)}`, els, pmul, String, els.map(cycleText));
});
export const alternating = memo((n) => {
  const els = allPerms(n).filter((p) => parity(p) === 0);
  return group(`A${low(n)}`, els, pmul, String, els.map(cycleText));
});
export const permGroup = (name, n, gens, names) => {
  const els = closure(gens, pid(n), pmul, String);
  return group(name, els, pmul, String, els.map(names ?? cycleText));
};
/** 1, i, −1, −i, j, k, −j, −k as pairs iᵃjᵇ. */
export const quaternions = memo(() => {
  const els = range(8).map((i) => [i % 4, i < 4 ? 0 : 1]);
  const names = ['1', 'i', '−1', '−i', 'j', 'k', '−j', '−k'];
  return group('Q', els, ([a, b], [c, d]) => [mod(a + (b ? -c : c) + (b && d ? 2 : 0), 4), b ^ d], String, names, {i: 1, j: 4});
});
/** Zₙ ⋊ Zₘ: pairs xᵃyᵇ with y x y⁻¹ = xʳ. Needs rᵐ ≡ 1 (mod n). */
export const twisted = memo((n, m, r) => {
  const pw = range(m).reduce((p) => [...p, (p[p.length - 1] * r) % n], [1 % n]);
  const els = range(n * m).map((i) => [i % n, Math.floor(i / n)]);
  const names = els.map(([a, b]) => (a || b ? power('x', a, '') + power('y', b, '') : 'id'));
  return group(r % n === 1 ? `Z${low(n)} × Z${low(m)}` : `Z${low(n)} ⋊ Z${low(m)}`, els, ([a, b], [c, d]) => [mod(a + pw[b] * c, n), (b + d) % m], String, names, {x: 1 % n, y: n});
});
export const product = memo((...ns) => {
  const els = ns.reduce((acc, n) => acc.flatMap((e) => range(n).map((k) => [...e, k])), [[]]);
  return group(ns.map((n) => `Z${low(n)}`).join(' × '), els, (a, b) => a.map((x, i) => (x + b[i]) % ns[i]), String, els.map((e) => `(${e.join(',')})`));
});

export const orderOf = (G, g) => {
  let [x, k] = [g, 1];
  while (x !== 0) {
    x = G.table[x][g];
    k += 1;
  }
  return k;
};
export const powersOf = (G, g) => range(orderOf(G, g)).reduce((p, k) => (k ? [...p, G.table[p[k - 1]][g]] : [0]), []);
export const spanned = (G, gens) => closure(gens, 0, (a, b) => G.table[a][b], String).sort((a, b) => a - b);
/** Cosets gH (left) or Hg, as sorted lists; the subgroup itself comes first. */
export const cosets = (G, H, left = true) => {
  const seen = new Set();
  const out = [];
  for (let g = 0; g < G.n; g++) {
    if (seen.has(g)) continue;
    const c = H.map((h) => (left ? G.table[g][h] : G.table[h][g])).sort((a, b) => a - b);
    c.forEach((x) => seen.add(x));
    out.push(c);
  }
  return out;
};
export const conj = (G, g, x) => G.m(g, x, G.inv[g]);
export const isNormal = (G, H) => H.every((h) => range(G.n).every((g) => H.includes(conj(G, g, h))));
export const classes = (G) => {
  const all = range(G.n).map((x) => [...new Set(range(G.n).map((g) => conj(G, g, x)))].sort((a, b) => a - b));
  return all.filter((c, x) => c[0] === x);
};
export const centre = (G) => range(G.n).filter((z) => range(G.n).every((g) => G.table[z][g] === G.table[g][z]));
export const isAbelian = (G) => centre(G).length === G.n;
export const commutator = (G, g, h) => G.m(g, h, G.inv[g], G.inv[h]);
export const derived = (G, H = range(G.n)) => spanned(G, [...new Set(H.flatMap((g) => H.map((h) => commutator(G, g, h))))]);
/** Every subgroup, smallest first (small groups only). */
export const subgroups = (() => {
  const store = new Map();
  return (G) => {
    if (store.has(G.name)) return store.get(G.name);
    const seen = new Map([['0', [0]]]);
    const todo = [[0]];
    while (todo.length) {
      const H = todo.pop();
      for (let g = 1; g < G.n; g++) {
        if (H.includes(g)) continue;
        const K = spanned(G, [...H, g]);
        const k = String(K);
        if (!seen.has(k)) {
          seen.set(k, K);
          todo.push(K);
        }
      }
    }
    const out = [...seen.values()].sort((a, b) => a.length - b.length || String(a).localeCompare(String(b)));
    store.set(G.name, out);
    return out;
  };
})();

/* ---------- words: 'aB' means a b⁻¹ ---------- */

export const isCap = (ch) => ch !== ch.toLowerCase();
export const flipCase = (ch) => (isCap(ch) ? ch.toLowerCase() : ch.toUpperCase());
export const wordInv = (w) => [...w].reverse().map(flipCase).join('');
/** Cancel neighbours such as aa⁻¹ until none are left. */
export const reduce = (w) => {
  const out = [];
  for (const ch of w) {
    if (out.length && out[out.length - 1] === flipCase(ch)) out.pop();
    else out.push(ch);
  }
  return out.join('');
};
/** 'aaB' → a²b⁻¹. */
export const wordText = (w, one = '1') => {
  if (!w) return one;
  return (w.match(/(.)\1*/g) ?? []).map((r) => {
    const k = r.length * (isCap(r[0]) ? -1 : 1);
    return power(r[0].toLowerCase(), k);
  }).join('');
};
export const evalWord = (G, w, gens = G.gens) => [...w].reduce((g, ch) => G.table[g][isCap(ch) ? G.inv[gens[ch.toLowerCase()]] : gens[ch]], 0);
