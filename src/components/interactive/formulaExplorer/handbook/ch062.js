import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, line, path, r, range, series, sketch, t} from './lib';

const W = (x) => 1 - Math.exp(-x) * (1 + x + (x * x) / 2 + x ** 3 / 6);
const R = 2.047; // MgSO4·7H2O over MgSO4
const crystals = (S, E) => Math.max(0, (R * (100 * 1000 - S * (2000 - E))) / (100 - S * (R - 1)));

export default {
  yield: {
    id: 'hb/ch062/yield',
    title: 'Yield of magnesium sulfate heptahydrate',
    subtitle: 'Feed: 1000 kg MgSO₄ in 2000 kg water',
    formula: '$P = R\\,\\dfrac{100W_o - S(H_o-E)}{100 - S(R-1)}$',
    params: [
      {key: 'S', label: 'final solubility S', meaning: 'kg anhydrous per 100 kg water; lower when colder.', min: 25, max: 48, step: 1, default: 40},
      {key: 'E', label: 'water evaporated (kg)', meaning: 'Zero for pure cooling.', min: 0, max: 800, step: 20, default: 0},
    ],
    compute: ({S, E}) => {
      const P = crystals(S, E);
      const inCrystal = P / R;
      return {
        chartType: 'line',
        yLabel: 'crystals, kg, against water evaporated, kg',
        series: series(0, 800, 40, (x) => crystals(S, x), E),
        sketch: sketch([
          bars(
            [
              {label: 'crystals made', value: P, color: GREEN, text: `${r(P, 0)} kg`},
              {label: 'salt recovered', value: inCrystal, color: BLUE, text: `${r(inCrystal, 0)} kg`},
              {label: 'salt left dissolved', value: 1000 - inCrystal, color: AMBER, text: `${r(1000 - inCrystal, 0)} kg`},
            ],
            {max: Math.max(3000, P), x: 170, w: 360, y: 30, gap: 58},
          ),
        ]),
        stats: [
          {label: 'crystal mass', value: `${r(P, 0)} kg`},
          {label: 'salt recovery', value: `${r(inCrystal / 10, 1)} %`},
        ],
        note: 'Each kilogram of crystal also carries off water of hydration.',
      };
    },
  },
  msmpr: {
    id: 'hb/ch062/msmpr',
    title: 'Crystal sizes from a mixed vessel',
    subtitle: 'Mass fraction smaller than a given size',
    formula: '$W_x = 1-e^{-x}\\left(1+x+\\dfrac{x^2}{2}+\\dfrac{x^3}{6}\\right),\\; x=\\dfrac{L}{GT}$',
    params: [
      {key: 'G', label: 'growth rate G (mm/h)', meaning: 'Linear growth.', min: 0.02, max: 0.3, step: 0.01, default: 0.1},
      {key: 'T', label: 'residence time T (h)', meaning: '1 to 6 h is usual.', min: 1, max: 6, step: 0.5, default: 2},
    ],
    compute: ({G, T}) => {
      const med = 3.67 * G * T;
      const px = (L) => 70 + (L / 4) * 500;
      const py = (v) => 195 - v * 175;
      return {
        chartType: 'line',
        yLabel: 'mass fraction below size, against size in mm',
        series: series(0, 4, 40, (L) => W(L / (G * T)), med),
        sketch: sketch([
          line(70, 15, 70, 195, GRAY, {w: 2}),
          line(70, 195, 570, 195, GRAY, {w: 2}),
          path(range(0, 4, 0.04).map((L, i) => `${i ? 'L' : 'M'}${px(L)} ${py(W(L / (G * T)))}`).join(' '), 'none', BLUE, 4),
          ...(med <= 4 ? [line(px(med), 195, px(med), py(0.5), RED, {w: 2, dash: true}), `<circle cx="${px(med)}" cy="${py(0.5)}" r="7" fill="${RED}"/>`] : []),
          t(575, 40, `median ${r(med, 2)} mm`, {c: INK, b: true, a: 'end'}),
          t(320, 218, 'size L, 0 to 4 mm', {c: GRAY}),
        ]),
        stats: [
          {label: 'median size by mass', value: `${r(med, 2)} mm`},
          {label: 'GT', value: `${r(G * T, 2)} mm`},
        ],
        note: 'Longer residence gives coarser crystals only if growth rate holds.',
      };
    },
  },
};
