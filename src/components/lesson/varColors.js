/**
 * One colour per letter in the visual complex analysis lessons.
 * Tones a–d match the complex-plane arrows (blue, orange, green, purple).
 * z uses the same blue as those arrows. cos and sin keep green and purple.
 */

function letter(id, tone, say, what, extra = {}) {
  return {
    tex: extra.tex || id,
    tone,
    say,
    what,
    read: extra.read,
    macros: extra.macros || [],
  };
}

export const VAR_LETTERS = {
  z: letter('z', 'a', 'z', 'A complex number: a point of the plane, or the arrow from 0 to that point.'),
  Z: letter('Z', 'a', 'Z', 'A complex number named Z, drawn as an arrow from 0.'),
  x: letter('x', 'x', 'x', 'Horizontal coordinate. The real part.'),
  y: letter('y', 'y', 'y', 'Vertical coordinate. The imaginary part, itself a real number.'),
  w: letter('w', 'w', 'w', 'Another complex number, often the value of a function at z.'),
  i: letter('i', 'i', 'i', 'A quarter turn anticlockwise. Also used as an index.', {read: 'eye'}),
  r: letter('r', 'r', 'r', 'Length of an arrow, its modulus.'),
  R: letter('R', 'R', 'R', 'Length of a second arrow, or a radius.', {read: 'capital R'}),
  theta: letter('theta', 'theta', 'θ', 'Angle, in radians.', {tex: '\\theta', read: 'theta', macros: ['\\vartheta']}),
  phi: letter('phi', 'phi', 'φ', 'Another angle.', {tex: '\\phi', read: 'phi', macros: ['\\varphi']}),
  delta: letter('delta', 'delta', 'δ', 'A small change, often a short step.', {tex: '\\delta', read: 'delta'}),
  Delta: letter('Delta', 'Delta', 'Δ', 'A change in a quantity, or a triangle.', {tex: '\\Delta', read: 'capital delta'}),
  pi: letter('pi', 'pi', 'π', 'The number pi. A half turn is pi radians.', {tex: '\\pi', read: 'pi'}),
  Pi: letter('Pi', 'Pi', 'Π', 'A product, or a point named capital pi.', {tex: '\\Pi', read: 'capital pi'}),
  a: letter('a', 'aa', 'a', 'A number named a: a coefficient, a centre, or one step.'),
  b: letter('b', 'bb', 'b', 'A second number named b.'),
  c: letter('c', 'cee', 'c', 'A number named c.'),
  d: letter('d', 'dee', 'd', 'A number named d, or a tiny step in a derivative.'),
  f: letter('f', 'f', 'f', 'A function.'),
  g: letter('g', 'g', 'g', 'A function or a number named g.'),
  h: letter('h', 'h', 'h', 'A small step, or a number named h.'),
  j: letter('j', 'j', 'j', 'An index named j.'),
  k: letter('k', 'k', 'k', 'A whole number, or the growth rate of an exponential.'),
  l: letter('l', 'l', 'l', 'A length or an index named l.'),
  m: letter('m', 'm', 'm', 'A whole number or a slope named m.'),
  n: letter('n', 'n', 'n', 'A whole number: a count, a power, or an index.'),
  o: letter('o', 'o', 'o', 'A point or a centre named o.'),
  p: letter('p', 'p', 'p', 'A point or a real number named p.'),
  q: letter('q', 'q', 'q', 'A point or a real number named q.'),
  s: letter('s', 's', 's', 'A real parameter named s, often arc length or a fraction of a path.'),
  t: letter('t', 't', 't', 'A real parameter. Often time, and then the angle travelled when the speed is 1.'),
  u: letter('u', 'u', 'u', 'A real coordinate or parameter named u.'),
  v: letter('v', 'v', 'v', 'A real coordinate or parameter named v.'),
  A: letter('A', 'A', 'A', 'A complex number named A. Multiplying by it turns and stretches.'),
  B: letter('B', 'B', 'B', 'A complex number named B.'),
  C: letter('C', 'C', 'C', 'A curve, a constant, or a number named C.'),
  D: letter('D', 'D', 'D', 'A number or a region named D.'),
  E: letter('E', 'E', 'E', 'A number or a point named E.'),
  F: letter('F', 'F', 'F', 'A function or a point named F.'),
  G: letter('G', 'G', 'G', 'A function or a point named G.'),
  H: letter('H', 'H', 'H', 'A function or a point named H.'),
  I: letter('I', 'I', 'I', 'A number or an index named I.'),
  J: letter('J', 'J', 'J', 'A number or an index named J.'),
  K: letter('K', 'K', 'K', 'A curve, a point, or a constant named K.'),
  L: letter('L', 'L', 'L', 'A line, a length, or a point named L.'),
  M: letter('M', 'delta', 'M', 'A point or a displacement named M.'),
  N: letter('N', 'N', 'N', 'A whole number or a point named N.'),
  O: letter('O', 'O', 'O', 'The origin, or a point named O.'),
  P: letter('P', 'P', 'P', 'A point named P.'),
  Q: letter('Q', 'Q', 'Q', 'A point named Q.'),
  S: letter('S', 'S', 'S', 'A point or a sum named S.'),
  T: letter('T', 'T', 'T', 'A real number named T. Often the tangent of an angle.'),
  V: letter('V', 'b', 'V', 'Velocity.'),
  X: letter('X', 'X', 'X', 'A vector or a point named X.'),
  Y: letter('Y', 'Y', 'Y', 'A vector or a point named Y.'),
  alpha: letter('alpha', 'alpha', 'α', 'A real parameter or an angle named alpha.', {tex: '\\alpha', read: 'alpha'}),
  beta: letter('beta', 'beta', 'β', 'A real parameter or an angle named beta.', {tex: '\\beta', read: 'beta'}),
  gamma: letter('gamma', 'gamma', 'γ', 'A real parameter or an angle named gamma.', {tex: '\\gamma', read: 'gamma'}),
  Gamma: letter('Gamma', 'Gamma', 'Γ', 'The gamma function, or a curve named capital gamma.', {tex: '\\Gamma', read: 'capital gamma'}),
  epsilon: letter('epsilon', 'epsilon', 'ε', 'A small positive real number.', {tex: '\\epsilon', read: 'epsilon', macros: ['\\varepsilon']}),
  kappa: letter('kappa', 'kappa', 'κ', 'Curvature.', {tex: '\\kappa', read: 'kappa'}),
  lambda: letter('lambda', 'lambda', 'λ', 'A real parameter, often a scale factor.', {tex: '\\lambda', read: 'lambda'}),
  nu: letter('nu', 'nu', 'ν', 'A real parameter named nu.', {tex: '\\nu', read: 'nu'}),
  xi: letter('xi', 'xi', 'ξ', 'Another complex number, a second point beside z.', {tex: '\\xi', read: 'xi'}),
  Xi: letter('Xi', 'Xi', 'Ξ', 'A number named capital xi.', {tex: '\\Xi', read: 'capital xi'}),
  rho: letter('rho', 'rho', 'ρ', 'A distance, like a radius in polar coordinates.', {tex: '\\rho', read: 'rho'}),
  sigma: letter('sigma', 'sigma', 'σ', 'A real parameter named sigma.', {tex: '\\sigma', read: 'sigma'}),
  Sigma: letter('Sigma', 'Sigma', 'Σ', 'A sum, or a point named capital sigma.', {tex: '\\Sigma', read: 'capital sigma'}),
  psi: letter('psi', 'psi', 'ψ', 'An angle or a function named psi.', {tex: '\\psi', read: 'psi'}),
  Psi: letter('Psi', 'Psi', 'Ψ', 'A function or an angle named capital psi.', {tex: '\\Psi', read: 'capital psi'}),
  zeta: letter('zeta', 'zeta', 'ζ', 'A complex number named zeta.', {tex: '\\zeta', read: 'zeta'}),
  Phi: letter('Phi', 'Phi', 'Φ', 'A potential, or an angle named capital phi.', {tex: '\\Phi', read: 'capital phi'}),
  cos: letter('cos', 'd', 'cos', 'Cosine. On the unit circle, the horizontal part.', {tex: '\\cos', read: 'cosine'}),
  sin: letter('sin', 'c', 'sin', 'Sine. On the unit circle, the vertical part.', {tex: '\\sin', read: 'sine'}),
};

/** Letters used by the algebra books only, so complex analysis leaves them black. */
const GROUP_ONLY = {
  e: letter('e', 'theta', 'e', ''),
  U: letter('U', 'u', 'U', ''),
  W: letter('W', 'w', 'W', ''),
  tau: letter('tau', 't', 'τ', '', {tex: '\\tau', read: 'tau'}),
  mu: letter('mu', 'b', 'μ', '', {tex: '\\mu', read: 'mu'}),
  chi: letter('chi', 'phi', 'χ', '', {tex: '\\chi', read: 'chi'}),
};
Object.assign(VAR_LETTERS, GROUP_ONLY);

/** What each letter stands for in the group theory lessons. */
const GROUP_NOTES = {
  a: 'A mirror line, or a group element (a generator) named a.',
  b: 'A second mirror line, or a second generator.',
  c: 'A third mirror line or generator, or a constant.',
  d: 'A rotation, usually the smallest turn of a regular polygon. With two points, a distance.',
  e: 'The identity element of a group: the move that changes nothing.',
  f: 'A function, or an isometry.',
  g: 'An element of a group.',
  h: 'Another element of a group, often one from a subgroup H.',
  i: 'An index, or one of the quaternion units.',
  j: 'An index, or one of the quaternion units.',
  k: 'A whole number, a power, or a quaternion unit.',
  l: 'A straight line, or a whole number.',
  m: 'A whole number, such as a second order or a second power.',
  n: 'A whole number: the sides of a polygon, an order, or a power.',
  p: 'A prime number, or the sides of a polygon.',
  q: 'A second prime number, or the polygons at a corner.',
  r: 'A relation, or a radius.',
  s: 'A reflection. A small letter below it names its mirror line.',
  t: 'A translation, a transposition, or the progress of a movement.',
  u: 'A word or an element of a group.',
  v: 'The arrow of a translation, or a word.',
  w: 'A word: a row of generators and their inverses.',
  x: 'An element of a set that a group acts on, a generator, or a coordinate.',
  y: 'A second element, generator or coordinate.',
  z: 'A third element, generator or coordinate.',
  A: 'A point, or a set. With a number below it, an alternating group (the even permutations).',
  B: 'A point, or a set.',
  C: 'A point. C(G) is the centre of G: the elements that commute with all others.',
  D: 'D with a number below it is a dihedral group: the symmetries of a regular polygon.',
  E: 'The group of all isometries of the plane.',
  F: 'A figure, or a free group.',
  G: 'A group.',
  H: 'A subgroup, or a second group.',
  J: 'A subgroup inside another one.',
  K: 'A conjugacy class, or a subgroup.',
  L: 'A lattice or a length.',
  M: 'A point, such as the centre of a cube.',
  N: 'A normal subgroup.',
  O: 'The orthogonal group: the isometries that keep the origin fixed.',
  P: 'A point, or a group presentation.',
  Q: 'A point, or the quaternion group. As ℚ, the rational numbers.',
  R: 'The set of relations of a presentation, or a point. As ℝ, the real numbers.',
  S: 'S with a number below it is a symmetric group: all permutations.',
  T: 'The group of translations.',
  U: 'A subgroup.',
  V: 'A set of corners, or the Klein four-group.',
  W: 'The symmetry group of the cube.',
  X: 'A set that a group acts on, or a set of generators.',
  Y: 'A second set.',
  Z: 'The integers, ℤ. With a number below it, clock arithmetic with that many hours.',
  alpha: 'An angle, or an isometry named alpha.',
  beta: 'An angle, or an isometry named beta.',
  gamma: 'An angle, or a path.',
  Gamma: 'The Cayley graph of a group.',
  delta: 'How thin triangles are: the delta of a hyperbolic space.',
  epsilon: 'An exponent that is +1 or −1.',
  theta: 'An angle.',
  phi: 'A homomorphism: a map between groups that respects the operation.',
  psi: 'A second homomorphism.',
  Phi: 'A map from a Cayley graph into a space.',
  pi: 'The number pi. A half turn is pi radians.',
  sigma: 'A permutation.',
  Sigma: 'A sum.',
  tau: 'A translation.',
  mu: 'A second translation.',
  lambda: 'A scale factor.',
  chi: 'The Euler number: corners minus edges plus faces.',
};

/** What each letter stands for in the linear algebra lessons. */
const LINEAR_NOTES = {
  a: 'A number (scalar), often a coefficient.', b: 'A second number, or the right-hand side of an equation.', c: 'A third number.', d: 'A number, or a degree.',
  e: 'A basis vector. e₁, e₂, … often have length 1 and are perpendicular to each other.', f: 'A function, or a second orthonormal basis vector.', g: 'A second function.', h: 'A third function.',
  i: 'An index. In complex numbers, the square root of −1.', j: 'An index, usually of a row.', k: 'An index or a power, usually of a column.', l: 'An index.',
  m: 'A whole number: how many vectors, or how many rows.', n: 'A whole number: often the dimension, or how many columns.',
  p: 'A polynomial.', q: 'A second polynomial.', r: 'A remainder, a rank, or a radius.', s: 'A singular value, or a second polynomial.', t: 'A real number that varies.',
  u: 'A vector in a subspace U.', v: 'A vector.', w: 'A second vector.', x: 'A first coordinate, a variable, or a vector.', y: 'A second coordinate, or a vector.', z: 'A third coordinate, or a complex number.',
  A: 'A matrix.', B: 'A second matrix.', C: 'A change-of-basis matrix. As ℂ, the complex numbers.', D: 'A diagonal matrix, or differentiation.', E: 'An eigenspace.', F: 'As 𝔽, the numbers in use: ℝ or ℂ.', G: 'A generalized eigenspace.',
  H: 'A space.', I: 'The identity: the map that moves nothing.', J: 'A Jordan block.', L: 'L(V, W) is the space of all linear maps from V to W.', M: 'The matrix of a linear map.', N: 'A nilpotent operator.', O: 'The origin.',
  P: 'A projection. P(F) is the space of polynomials.', Q: 'A matrix with perpendicular unit columns.', R: 'A second linear map, or an upper-triangular matrix. As ℝ, the real numbers.', S: 'A second linear map.', T: 'A linear map. From V to V it is called an operator.',
  U: 'A subspace.', V: 'A vector space.', W: 'A second vector space, or a second subspace.', X: 'A third space.', Y: 'A space.', Z: 'A space. As ℤ, the whole numbers.',
  alpha: 'An alternating form, or an angle.', beta: 'A bilinear form, or a number.', gamma: 'A number.', delta: 'A small number.', epsilon: 'A small positive number.', theta: 'An angle.', pi: 'The number pi. As a map, it sends v to the translate v + U.',
  lambda: 'A number (scalar), very often an eigenvalue.', mu: 'A second number or eigenvalue.', sigma: 'A permutation.', tau: 'A bilinear map to a tensor product.', phi: 'A linear functional: a linear map whose values are numbers.', psi: 'A second linear functional.', Sigma: 'A sum.',
};

/** What each letter stands for in the abstract algebra lessons. */
const ALGEBRA_NOTES = {
  a: 'An element of a group, a ring or a field, or a whole number.', b: 'A second element.', c: 'A third element.', d: 'A divisor, often the greatest common divisor, or a degree.', e: 'A basis vector, an idempotent (e² = e), or an exponent.',
  f: 'A polynomial, or a map.', g: 'An element of a group, or a second polynomial.', h: 'A second group element, or a third polynomial.', i: 'An index, or the square root of −1.', j: 'An index, or a quaternion unit.', k: 'A whole number, a quaternion unit, or a field.', l: 'A whole number.',
  m: 'A whole number, or an element of a module.', n: 'A whole number: a modulus, a degree or a dimension.', p: 'A prime number, or a polynomial.', q: 'A second prime, a power of a prime, or a quotient.', r: 'A rotation in a group, an element of a ring, or a remainder.', s: 'A reflection in a group, or an element of a ring.', t: 'A variable, or a transcendental element.',
  u: 'A unit (an element with an inverse), or a vector.', v: 'A vector.', w: 'A vector or a word.', x: 'A variable, or an element.', y: 'A second variable or element.', z: 'A third variable or element, or a complex number.',
  A: 'A matrix, a module, or an abelian group.', B: 'A second matrix or module.', C: 'A module or a curve. As ℂ, the complex numbers.', D: 'A set of denominators, or a whole number. With a number below it, a dihedral group.', E: 'A field between two others.', F: 'A field: a place where you can add, subtract, multiply and divide. F with a number below it has that many elements.',
  G: 'A group, often a Galois group.', H: 'A subgroup. In homology, a group that measures what is missing.', I: 'An ideal: the multiples in a generalized sense.', J: 'A second ideal, or a Jordan block.', K: 'A larger field, a kernel, or a second subgroup.', L: 'A third field.', M: 'A module, or a maximal ideal.', N: 'A normal subgroup, a submodule, or a norm.',
  O: 'A ring of whole numbers inside a field.', P: 'A prime ideal, or a Sylow subgroup.', Q: 'A second prime ideal, or the quaternion group. As ℚ, the rational numbers.', R: 'A ring: a place where you can add, subtract and multiply. As ℝ, the real numbers.', S: 'A second ring, a set, or a linear map. With a number below it, a symmetric group.', T: 'A linear map.',
  U: 'A submodule or an open set.', V: 'A vector space, or the zeros of some polynomials.', W: 'A second vector space or variety.', X: 'A set, or a space.', Y: 'A second set or space.', Z: 'The whole numbers, ℤ. Z(G) is the centre of a group.',
  alpha: 'A root of a polynomial, or a map.', beta: 'A second root, or a map.', gamma: 'A third root, or a map.', delta: 'A map, or a square root of the discriminant.', theta: 'An angle, or an element that generates a field.', lambda: 'An eigenvalue or a number.', mu: 'A multiplication map, or a number.', nu: 'A valuation: how often a prime divides.',
  pi: 'The projection onto a quotient, a prime element, or the number 3.14…', rho: 'A root of 1, or a representation.', sigma: 'An automorphism or a permutation.', tau: 'A second automorphism or a transposition.', phi: 'A homomorphism. φ(n) counts the units modulo n.', psi: 'A second homomorphism, or a character.', chi: 'A character: the trace of each group element.',
  zeta: 'A root of 1: a corner of a regular polygon on the unit circle.', Phi: 'A cyclotomic polynomial.', Sigma: 'A sum.', Delta: 'The discriminant.', epsilon: 'A sign, +1 or −1.', Pi: 'A product.',
};

/** Meanings for the Letters key, one table per book. */
export const BOOK_NOTES = {group: GROUP_NOTES, linear: LINEAR_NOTES, algebra: ALGEBRA_NOTES};

const inBook = (id, book) => Boolean(id && VAR_LETTERS[id]) && (Boolean(book) || !GROUP_ONLY[id]);

export const LETTER_ORDER = Object.keys(VAR_LETTERS);

const MACRO_ID = {};
const GLYPH_ID = {};
for (const [id, row] of Object.entries(VAR_LETTERS)) {
  if (row.tex.startsWith('\\')) MACRO_ID[row.tex] = id;
  for (const macro of row.macros) MACRO_ID[macro] = id;
  GLYPH_ID[row.say] = id;
}

const SKIP_ARG = new Set(['\\text', '\\mathrm', '\\operatorname', '\\textrm', '\\textit', '\\mbox', '\\tag', '\\label']);

function wrap(id, body) {
  const row = VAR_LETTERS[id];
  if (!row) return body;
  return `\\htmlClass{cx-var cx-var-${row.tone}}{${body}}`;
}

/** Scripts and one-token macros (`^n`, `\bar z`, `\frac1z`) need the colour span in a group. */
function scriptBefore(src, i) {
  let j = i - 1;
  while (j >= 0 && (src[j] === ' ' || src[j] === '\n' || src[j] === '\t')) j -= 1;
  return src[j] === '^' || src[j] === '_';
}

function emit(id, body, src, i) {
  const span = wrap(id, body);
  const operator = id === 'cos' || id === 'sin';
  if (operator && !scriptBefore(src, i)) return span;
  return `{${span}}`;
}

function skipBalanced(tex, i) {
  let depth = 0;
  for (let j = i; j < tex.length; j++) {
    if (tex[j] === '\\') {
      j += 1;
      continue;
    }
    if (tex[j] === '{') depth += 1;
    else if (tex[j] === '}') {
      depth -= 1;
      if (depth === 0) return j + 1;
    }
  }
  return tex.length;
}

function endOfGroup(tex, i) {
  let j = i;
  while (tex[j] === ' ') j += 1;
  if (tex[j] !== '{') return i;
  return skipBalanced(tex, j);
}

/** Colour known letters in a TeX string. Returns the TeX and the letter ids used. */
export function colorLessonMath(tex, book) {
  const src = String(tex);
  const ids = [];
  const seen = new Set();
  const note = (id) => {
    if (!inBook(id, book) || seen.has(id)) return;
    seen.add(id);
    ids.push(id);
  };
  let out = '';
  let i = 0;
  while (i < src.length) {
    if (src.startsWith('\\htmlClass', i)) {
      let j = endOfGroup(src, i + '\\htmlClass'.length);
      j = endOfGroup(src, j);
      out += src.slice(i, j);
      i = j;
      continue;
    }
    if (src[i] === '\\' && src[i + 1] === '\\') {
      out += '\\\\';
      i += 2;
      continue;
    }
    if (src[i] === '\\') {
      const macro = src.slice(i).match(/^\\[a-zA-Z]+/);
      if (macro) {
        const name = macro[0];
        const id = MACRO_ID[name];
        if (inBook(id, book)) {
          note(id);
          out += emit(id, name, src, i);
          i += name.length;
          continue;
        }
        if (SKIP_ARG.has(name) || name === '\\begin' || name === '\\end') {
          const j = endOfGroup(src, i + name.length);
          let k = j;
          if (name === '\\begin') {
            const env = src.slice(i + name.length, j).replace(/[{}\s]/g, '');
            if (env === 'array' || env === 'subarray' || env === 'tabular') {
              let p = j;
              while (src[p] === ' ' || src[p] === '\n' || src[p] === '\t') p += 1;
              if (src[p] === '{') k = skipBalanced(src, p);
            }
          }
          out += src.slice(i, k);
          i = k;
          continue;
        }
        out += name;
        i += name.length;
        continue;
      }
    }
    const glyph = GLYPH_ID[src[i]];
    if (inBook(glyph, book) && !/^[A-Za-z]$/.test(src[i])) {
      note(glyph);
      out += emit(glyph, src[i], src, i);
      i += 1;
      continue;
    }
    if (/[A-Za-z]/.test(src[i]) && inBook(src[i], book)) {
      note(src[i]);
      out += emit(src[i], src[i], src, i);
      i += 1;
      continue;
    }
    out += src[i];
    i += 1;
  }
  return {tex: out, ids};
}

/** `\v{theta}` and bare letters → KaTeX spans in those letters’ colours. */
export function colorTex(tex, book) {
  const withV = String(tex).replace(/\\v\{([A-Za-z]+)\}/g, (full, name) => {
    const row = VAR_LETTERS[name];
    if (!row) return full;
    return wrap(name, row.tex);
  });
  return colorLessonMath(withV, book).tex;
}

function isolatedId(text) {
  const src = String(text);
  for (const ch of src) {
    if (inBook(GLYPH_ID[ch]) && !/^[A-Za-z]$/.test(ch)) return GLYPH_ID[ch];
  }
  const match = src.match(/(^|[^A-Za-z])([A-Za-z])(?![A-Za-z])/);
  if (match && inBook(match[2])) return match[2];
  return null;
}

/** Letter id named by a slider label, if the label is clearly about one letter. */
export function idFromLabel(label) {
  const text = String(label || '');
  if (text.includes(':')) {
    const id = isolatedId(text.split(':').pop());
    if (id) return id;
  }
  if (text.includes('=')) {
    const id = isolatedId(text.split('=')[0]);
    if (id) return id;
  }
  return isolatedId(text);
}

/** CSS tone for a slider. An explicit `color` wins. */
export function toneForParam(param) {
  if (!param) return null;
  if (param.color) return param.color;
  const id = idFromLabel(param.label);
  return id ? VAR_LETTERS[id].tone : null;
}

/** Tone for a graph label that is exactly one letter, such as z or θ. */
export function toneForExactLabel(text) {
  const s = String(text || '').trim();
  if (!s) return null;
  const id = GLYPH_ID[s] || (s.length === 1 && VAR_LETTERS[s] ? s : null);
  return inBook(id) ? VAR_LETTERS[id].tone : null;
}
