import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, r, series, sketch} from './lib';

// Correlations from the wider literature, not from the chapter:
// Blasius friction, and Cho and Hartnett's viscoelastic asymptotes.
const fN = (Re) => 0.079 * Re ** -0.25;
const fA = (Re) => 0.2 * Re ** -0.48;
const jA = (Re) => 0.03 * Re ** -0.45;

export default {
  asymptote: {
    id: 'hb/ch056/asymptote',
    title: 'Maximum reduction',
    subtitle: 'Turbulent tube flow: Newtonian solvent against the viscoelastic asymptote',
    formula: '$f_A = 0.20\\,Re^{-0.48},\\quad j_{H,A} = 0.03\\,Re^{-0.45}$',
    params: [{key: 'Re', label: 'Reynolds number', meaning: 'Apparent value for the solution.', min: 6000, max: 60000, step: 1000, default: 20000}],
    compute: ({Re}) => {
      const drag = 100 * (1 - fA(Re) / fN(Re));
      const heat = 100 * (1 - jA(Re) / (fN(Re) / 2));
      return {
        chartType: 'line',
        yLabel: 'friction reduction, %, against Reynolds number',
        series: series(6000, 60000, 27, (x) => 100 * (1 - fA(x) / fN(x)), Re),
        sketch: sketch([
          bars(
            [
              {label: 'friction cut', value: drag, color: BLUE, text: `${r(drag, 0)} %`},
              {label: 'heat transfer cut', value: heat, color: RED, text: `${r(heat, 0)} %`},
            ],
            {max: 100, x: 170, w: 380, y: 60, gap: 70},
          ),
        ]),
        stats: [
          {label: 'friction reduction', value: `${r(drag, 1)} %`},
          {label: 'heat transfer reduction', value: `${r(heat, 1)} %`},
        ],
        note: 'These correlations come from Cho and Hartnett and Blasius; the chapter itself quotes none.',
      };
    },
  },
};
