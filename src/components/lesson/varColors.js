/**
 * One colour per letter on the Euler lesson.
 * Tones a–d are the complex-plane arrows (blue, orange, green, purple).
 * The other tones are the sliders and letters those arrows do not already use.
 */
export const VAR_LETTERS = {
  theta: {
    tex: '\\theta',
    tone: 'theta',
    say: 'θ',
    read: 'theta',
    what: 'Angle, in radians.',
  },
  t: {
    tex: 't',
    tone: 't',
    say: 't',
    what: 'Time. The particle’s speed is 1, so t is also the angle it has travelled.',
  },
  Z: {
    tex: 'Z',
    tone: 'a',
    say: 'Z',
    what: 'Where the particle is. The blue arrow on the first figure.',
  },
  V: {
    tex: 'V',
    tone: 'b',
    say: 'V',
    what: 'Velocity. The orange arrow: position turned through a right angle.',
  },
  i: {
    tex: 'i',
    tone: 'i',
    say: 'i',
    read: 'eye',
    what: 'A quarter turn anticlockwise. Multiplying by i is that turn.',
  },
  delta: {
    tex: '\\delta',
    tone: 'delta',
    say: 'δ',
    read: 'delta',
    what: 'A short time step. The rose slider, and the rose arrow M/δ.',
  },
  M: {
    tex: 'M',
    tone: 'delta',
    say: 'M',
    what: 'How far the particle moves during that step. Drawn together with δ as the rose arrow M/δ.',
  },
  r: {
    tex: 'r',
    tone: 'r',
    say: 'r',
    what: 'Length of one arrow.',
  },
  R: {
    tex: 'R',
    tone: 'R',
    say: 'R',
    read: 'capital R',
    what: 'Length of the other arrow.',
  },
  phi: {
    tex: '\\phi',
    tone: 'phi',
    say: 'φ',
    read: 'phi',
    what: 'Angle of the arrow whose length is R.',
  },
  k: {
    tex: 'k',
    tone: 'k',
    say: 'k',
    what: 'Growth rate of a real exponential. The moving-particle argument sets it equal to i.',
  },
  cos: {
    tex: '\\cos',
    tone: 'd',
    say: 'cos',
    read: 'cosine',
    what: 'Horizontal part. The purple arrow in the last figure is 2 cos θ.',
  },
  sin: {
    tex: '\\sin',
    tone: 'c',
    say: 'sin',
    read: 'sine',
    what: 'Vertical part. The green arrow in the last figure is 2i sin θ.',
  },
};

/** `\v{theta}` → a KaTeX span in that letter’s colour. */
export function colorTex(tex) {
  return String(tex).replace(/\\v\{([A-Za-z]+)\}/g, (_, name) => {
    const letter = VAR_LETTERS[name];
    if (!letter) return _;
    return `\\htmlClass{cx-var cx-var-${letter.tone}}{${letter.tex}}`;
  });
}
