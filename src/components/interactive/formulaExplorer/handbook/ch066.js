import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, line, path, r, range, series, sketch, t} from './lib';

const api = (sg) => 141.5 / sg - 131.5;

export default {
  parr: {
    id: 'hb/ch066/parr',
    title: 'Removing the mineral matter',
    subtitle: 'As received: FC = 100 − M − A − volatile matter; 12500 Btu/lb',
    formula: '$\\text{FC}_{dmmf}=\\dfrac{FC-0.15S}{100-(M+1.08A+0.55S)}\\times100$',
    params: [
      {key: 'M', label: 'moisture M (%)', meaning: 'As received.', min: 0, max: 20, step: 1, default: 5},
      {key: 'A', label: 'ash A (%)', meaning: 'Inorganic matter.', min: 0, max: 20, step: 1, default: 8},
      {key: 'S', label: 'sulfur S (%)', meaning: 'By mass.', min: 0, max: 5, step: 0.5, default: 1},
      {key: 'VM', label: 'volatile matter (%)', meaning: 'As received.', min: 10, max: 40, step: 1, default: 32},
    ],
    compute: ({M, A, S, VM}) => {
      const FC = 100 - M - A - VM;
      const fc = ((FC - 0.15 * S) / (100 - (M + 1.08 * A + 0.55 * S))) * 100;
      const btu = ((12500 - 50 * S) / (100 - (1.08 * A + 0.55 * S))) * 100;
      return {
        chartType: 'line',
        yLabel: 'dry mm-free fixed carbon, %, against ash %',
        series: series(0, 20, 20, (a) => ((100 - M - a - VM - 0.15 * S) / (100 - (M + 1.08 * a + 0.55 * S))) * 100, A),
        sketch: sketch([
          bars(
            [
              {label: 'FC as received', value: FC, color: GRAY, text: `${FC} %`},
              {label: 'FC dry, mm-free', value: fc, color: BLUE, text: `${r(fc, 1)} %`},
              {label: 'VM dry, mm-free', value: 100 - fc, color: AMBER, text: `${r(100 - fc, 1)} %`},
            ],
            {max: 100, x: 170, w: 360, y: 30, gap: 58},
          ),
        ]),
        stats: [
          {label: 'fixed carbon', value: `${r(fc, 1)} %`},
          {label: 'moist mm-free heating value', value: `${r(btu, 0)} Btu/lb`},
        ],
        note: fc >= 86 ? 'Anthracitic range.' : fc >= 69 ? 'Bituminous by fixed carbon.' : 'Below 69 %: rank it by heating value.',
      };
    },
  },
  api: {
    id: 'hb/ch066/api',
    title: 'Specific gravity and °API',
    subtitle: 'The two scales run opposite ways',
    formula: '${}^\\circ API = 141.5/SG - 131.5$',
    params: [{key: 'sg', label: 'specific gravity', meaning: 'At 60/60 °F.', min: 0.7, max: 1.05, step: 0.01, default: 0.85}],
    compute: ({sg}) => {
      const px = (x) => 70 + ((x - 0.7) / 0.35) * 500;
      const py = (y) => 195 - (y / 75) * 175;
      return {
        chartType: 'line',
        yLabel: '°API against specific gravity',
        series: series(0.7, 1.05, 35, api, sg),
        sketch: sketch([
          line(70, 15, 70, 195, GRAY, {w: 2}),
          line(70, 195, 570, 195, GRAY, {w: 2}),
          line(70, py(10), 570, py(10), AMBER, {w: 2, dash: true}),
          t(575, py(10) - 6, 'water = 10', {c: AMBER, a: 'end'}),
          path(range(0.7, 1.05, 0.005).map((x, i) => `${i ? 'L' : 'M'}${px(x)} ${py(api(x))}`).join(' '), 'none', BLUE, 4),
          `<circle cx="${px(sg)}" cy="${py(api(sg))}" r="7" fill="${RED}"/>`,
          t(575, 30, `${r(api(sg), 1)} °API`, {c: INK, b: true, a: 'end'}),
          t(320, 218, 'specific gravity, 0.70 to 1.05', {c: GRAY}),
        ]),
        stats: [
          {label: '°API', value: r(api(sg), 1)},
          {label: 'density', value: `${r(sg * 999, 0)} kg/m³`},
        ],
        note: api(sg) > 10 ? 'Floats on water.' : 'Sinks in water.',
      };
    },
  },
};
