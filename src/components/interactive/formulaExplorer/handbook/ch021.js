import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

const rows = [null, ['mild steel on mild steel', 7e-3, 186], ['brass on tool steel', 6e-4, 95], ['ferritic stainless on tool steel', 1.7e-5, 250], ['PTFE on tool steel', 2.4e-5, 5], ['carbide on carbide', 1e-6, 1300]];

// Schematic Stribeck curve; x is log10 of a normalised ηN/p.
const mu = (x) => {
  const boundary = 0.12 / (1 + Math.exp((x + 0.9) / 0.22));
  const film = 0.001 + 0.012 * 10 ** (0.7 * (x - 1));
  return boundary + film;
};

export default {
  archard: {
    id: 'hb/ch021/archard',
    title: 'Archard’s law',
    subtitle: 'Unlubricated pairs from Table 21.3',
    formula: '$V = kWx/H$',
    params: [
      {key: 'm', label: 'Pair', meaning: '1 to 5, named in the picture.', min: 1, max: 5, step: 1, default: 1},
      {key: 'w', label: 'W (N)', meaning: 'Normal load.', min: 1, max: 100, step: 1, default: 20},
      {key: 'x', label: 'x (m)', meaning: 'Sliding distance.', min: 100, max: 5000, step: 100, default: 1000},
    ],
    compute: ({m, w, x}) => {
      const vol = ([, k, hv], d = x) => (k * w * d * 1000) / (hv * 9.80665);
      const v = vol(rows[m]);
      const len = (val) => Math.max(2, ((Math.log10(val) + 4) / 7) * 300);
      return {
        chartType: 'line',
        yLabel: 'sliding distance, m; height is worn volume in mm³',
        series: series(100, 5000, 25, (d) => vol(rows[m], d), x),
        sketch: sketch([
          rows.slice(1).map((row, i) => {
            const y = 12 + i * 40;
            const val = vol(row);
            return [
              t(250, y + 13, row[0], {a: 'end', z: 14, b: i + 1 === m}),
              `<rect x="260" y="${y}" width="${len(val).toFixed(1)}" height="26" rx="4" fill="${i + 1 === m ? BLUE : GRAY}"/>`,
              t(268 + len(val), y + 13, `${val < 0.01 ? val.toExponential(1) : r(val, 2)}`, {a: 'start', z: 14}),
            ];
          }),
          t(600, 228, 'mm³, log scale', {a: 'end', c: GRAY, z: 14}),
        ]),
        stats: [
          {label: 'worn volume', value: `${v < 0.01 ? v.toExponential(2) : r(v, 3)} mm³`},
          {label: 'k / H', value: `${(rows[m][1] / rows[m][2]).toExponential(1)}`},
        ],
        note: 'Wear spans several orders of magnitude between pairs: choosing materials beats reducing load.',
      };
    },
  },
  stribeck: {
    id: 'hb/ch021/stribeck',
    title: 'Where on the Stribeck curve?',
    subtitle: 'Schematic shape; the horizontal position is viscosity × speed ÷ pressure',
    formula: '$\\mu = f(\\eta N / p)$',
    params: [{key: 's', label: 'log ηN/p', meaning: 'Raise it with viscosity or speed; lower it with load.', min: -2, max: 1, step: 0.1, default: -0.3}],
    compute: ({s}) => {
      const m = mu(s);
      const regime = s < -1.2 ? 'boundary' : s < 0 ? 'mixed' : 'full fluid film';
      const X = (x) => 60 + ((x + 2) / 3) * 540;
      const Y = (v) => 200 - ((Math.log10(v) + 3) / 2.3) * 160;
      return {
        chartType: 'line',
        yLabel: 'log ηN/p; height is friction coefficient',
        series: series(-2, 1, 60, mu, s),
        sketch: sketch([
          line(60, 200, 600, 200, GRAY, {w: 2}),
          line(X(-1.2), 30, X(-1.2), 200, GRAY, {w: 1, dash: 1}),
          line(X(0), 30, X(0), 200, GRAY, {w: 1, dash: 1}),
          poly(Array.from({length: 121}, (_, i) => [X(-2 + i / 40), Y(mu(-2 + i / 40))]), BLUE, 4),
          dot(X(s), Y(m), RED, 9),
          t(X(-1.6), 222, 'boundary', {z: 16}),
          t(X(-0.6), 222, 'mixed', {z: 16}),
          t(X(0.5), 222, 'full film', {z: 16}),
          t(600, 34, `${regime}: μ ≈ ${r(m, m < 0.01 ? 4 : 3)}`, {a: 'end', b: 1, z: 22}),
        ]),
        stats: [
          {label: 'regime', value: regime},
          {label: 'μ (log scale)', value: `${r(m, 4)}`},
        ],
        note: 'Starting and stopping drags a bearing through the boundary regime, where most of its wear happens.',
      };
    },
  },
};
