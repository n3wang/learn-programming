import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, path, poly, r, series, sketch, t} from './lib';

const P = (e, th) => (e * Math.sin(th) * (2 + e * Math.cos(th))) / ((2 + e * e) * (1 + e * Math.cos(th)) ** 2);
const peak = (e) => Math.acos((-3 * e) / (2 + e * e));

const ratios = ['2', '1', '0.5', '0.3', '0.1'];
const epsList = [0.9, 0.92, 0.94, 0.96, 0.98, 0.99];
const factors = [
  [0.867, 0.88, 0.905, 0.937, 0.97, 0.99],
  [0.72, 0.745, 0.79, 0.843, 0.91, 0.958],
  [0.5, 0.56, 0.635, 0.732, 0.84, 0.908],
  [0.3, 0.355, 0.435, 0.551, 0.705, 0.81],
  [0.105, 0.115, 0.155, 0.22, 0.36, 0.53],
];

export default {
  film: {
    id: 'hb/ch023/film',
    title: 'Film thickness and pressure',
    subtitle: 'Long bearing, positive pressure lobe; clearance drawn hugely exaggerated',
    formula: '$h = c(1+\\varepsilon\\cos\\theta)$',
    params: [{key: 'e', label: 'ε', meaning: 'Eccentricity ratio; rises with load.', min: 0.05, max: 0.9, step: 0.05, default: 0.5}],
    compute: ({e}) => {
      const th = peak(e);
      const top = P(e, th);
      const X = (a) => 290 + (a / Math.PI) * 300;
      const Y = (p) => 196 - Math.min(1, p / Math.max(top, 0.01)) * (40 + 110 * Math.min(1, top / 2.5));
      return {
        chartType: 'line',
        yLabel: 'eccentricity ratio; height is dimensionless peak pressure',
        series: series(0.05, 0.9, 34, (x) => P(x, peak(x)), e),
        sketch: sketch([
          `<circle cx="130" cy="118" r="88" fill="#fde68a" stroke="${INK}" stroke-width="4"/>`,
          `<circle cx="${(130 - 30 * e).toFixed(1)}" cy="118" r="58" fill="#e5e7eb" stroke="${INK}" stroke-width="3"/>`,
          t(130, 224, 'thinnest film at the left', {z: 14}),
          line(290, 196, 600, 196, GRAY, {w: 2}),
          poly(Array.from({length: 121}, (_, i) => [X((i / 120) * Math.PI), Y(P(e, (i / 120) * Math.PI))]), BLUE, 4),
          dot(X(th), Y(top), RED, 8),
          t(300, 22, `peak at θ = ${r((th * 180) / Math.PI, 0)}°`, {a: 'start', b: 1, z: 20}),
          t(300, 48, `h min = ${r(1 - e, 2)} c`, {a: 'start', c: RED, b: 1, z: 20}),
          t(290, 214, '0°', {z: 14}),
          t(590, 214, '180°', {z: 14}),
        ]),
        stats: [
          {label: 'peak (P−P0)c²/6μVr', value: `${r(top, 3)}`},
          {label: 'h min / c', value: `${r(1 - e, 2)}`},
        ],
        note: 'The chart climbs steeply as ε approaches 1: a heavily loaded journal pays with a very thin film.',
      };
    },
  },
  leakage: {
    id: 'hb/ch023/leakage',
    title: 'Side leakage factor',
    subtitle: 'Values from Table 23.1',
    formula: 'load capacity = long-bearing value × factor',
    params: [{key: 'i', label: 'ε column', meaning: '1 to 6 for ε = 0.90 … 0.99.', min: 1, max: 6, step: 1, default: 1}],
    compute: ({i}) => {
      const col = factors.map((row) => row[i - 1]);
      return {
        chartType: 'line',
        yLabel: 'eccentricity column; height is the factor for L/D = 1',
        series: series(1, 6, 5, (x) => factors[1][Math.round(x) - 1], i),
        sketch: sketch([
          t(600, 18, `ε = ${epsList[i - 1]}`, {a: 'end', b: 1, z: 20}),
          col.map((v, k) => {
            const y = 32 + k * 40;
            return [
              t(150, y + 14, `L/D = ${ratios[k]}`, {a: 'end', z: 17}),
              `<rect x="165" y="${y}" width="${(v * 370).toFixed(1)}" height="28" rx="4" fill="${BLUE}"/>`,
              t(173 + v * 370, y + 14, `${v}`, {a: 'start', z: 16}),
            ];
          }),
        ]),
        stats: [
          {label: 'L/D = 1', value: `${col[1]}`},
          {label: 'L/D = 0.5', value: `${col[2]}`},
        ],
        note: 'At high eccentricity the pressure is concentrated in a small zone, so less of it escapes from the ends.',
      };
    },
  },
};
