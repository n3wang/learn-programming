import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, r, series, sketch, t} from './lib';

const fraction = (A, N) => (Math.abs(A - 1) < 1e-9 ? N / (N + 1) : (A ** (N + 1) - A) / (A ** (N + 1) - 1));

export default {
  kremser: {
    id: 'hb/ch059/kremser',
    title: 'Solvent rate or more stages?',
    subtitle: 'Fraction removed with clean entering solvent',
    formula: '$E = \\dfrac{A^{N+1}-A}{A^{N+1}-1}$',
    params: [
      {key: 'A', label: 'absorption factor A = L/(VK)', meaning: 'Raise it with more solvent or a lower K.', min: 0.4, max: 3, step: 0.05, default: 1.4},
      {key: 'N', label: 'theoretical stages N', meaning: 'For stripping, read S in place of A.', min: 1, max: 20, step: 1, default: 4},
    ],
    compute: ({A, N}) => {
      const E = fraction(A, N);
      const cap = Math.min(1, A);
      return {
        chartType: 'line',
        yLabel: 'fraction removed against theoretical stages',
        series: series(1, 20, 19, (x) => fraction(A, x), N),
        sketch: sketch([
          bars(
            [
              {label: 'removed', value: E, color: GREEN, text: `${r(100 * E, 1)} %`},
              {label: 'left behind', value: 1 - E, color: RED, text: `${r(100 * (1 - E), 1)} %`},
              {label: 'best possible', value: cap, color: GRAY, text: `${r(100 * cap, 0)} %`},
            ],
            {max: 1, x: 150, w: 390, y: 30, gap: 58},
          ),
        ]),
        stats: [
          {label: 'fraction removed', value: `${r(100 * E, 2)} %`},
          {label: 'limit with endless stages', value: `${r(100 * cap, 0)} %`},
        ],
        note: A < 1 ? 'Below A = 1 extra stages cannot get past A: add solvent.' : 'Above A = 1 any recovery can be reached with enough stages.',
      };
    },
  },
};
