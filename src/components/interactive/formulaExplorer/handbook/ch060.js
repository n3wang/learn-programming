import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, r, series, sketch} from './lib';

const counter = (E, N) => (Math.abs(E - 1) < 1e-9 ? N / (N + 1) : (E ** (N + 1) - E) / (E ** (N + 1) - 1));
const cross = (E, N) => 1 - (1 + E / N) ** -N;

export default {
  cascade: {
    id: 'hb/ch060/cascade',
    title: 'Same solvent, better arrangement',
    subtitle: 'Fraction of solute removed from a dilute feed',
    formula: '$f_{counter} = \\dfrac{\\mathcal{E}^{N+1}-\\mathcal{E}}{\\mathcal{E}^{N+1}-1},\\qquad f_{cross} = 1-\\left(1+\\dfrac{\\mathcal{E}}{N}\\right)^{-N}$',
    params: [
      {key: 'E', label: 'extraction factor', meaning: 'Distribution coefficient times solvent-to-feed ratio.', min: 0.5, max: 4, step: 0.1, default: 2},
      {key: 'N', label: 'stages N', meaning: 'Equilibrium stages.', min: 1, max: 12, step: 1, default: 4},
    ],
    compute: ({E, N}) => ({
      chartType: 'line',
      yLabel: 'countercurrent fraction removed against stages',
      series: series(1, 12, 11, (x) => counter(E, x), N),
      sketch: sketch([
        bars(
          [
            {label: 'one contact', value: E / (1 + E), color: GRAY, text: `${r((100 * E) / (1 + E), 1)} %`},
            {label: 'crosscurrent', value: cross(E, N), color: AMBER, text: `${r(100 * cross(E, N), 1)} %`},
            {label: 'countercurrent', value: counter(E, N), color: GREEN, text: `${r(100 * counter(E, N), 1)} %`},
          ],
          {max: 1, x: 150, w: 390, y: 30, gap: 58},
        ),
      ]),
      stats: [
        {label: 'countercurrent', value: `${r(100 * counter(E, N), 2)} %`},
        {label: 'crosscurrent', value: `${r(100 * cross(E, N), 2)} %`},
      ],
      note: 'Crosscurrent splits the same fresh solvent equally between N stages.',
    }),
  },
};
