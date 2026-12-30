import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, path, r, range, series, sketch, t} from './lib';

const toth = (bP, k) => bP / (1 + bP ** k) ** (1 / k);

export default {
  isotherm: {
    id: 'hb/ch061/isotherm',
    title: 'Langmuir against Toth',
    subtitle: 'Fraction of capacity filled, n/m',
    formula: '$\\dfrac{n}{m} = \\dfrac{bP}{[1+(bP)^k]^{1/k}}$',
    params: [
      {key: 'P', label: 'pressure (bar)', meaning: 'Pure gas.', min: 0.1, max: 10, step: 0.1, default: 2},
      {key: 'b', label: 'affinity b (1/bar)', meaning: 'Higher fills sooner.', min: 0.1, max: 5, step: 0.1, default: 1},
      {key: 'k', label: 'heterogeneity k', meaning: '1 is Langmuir.', min: 0.3, max: 1, step: 0.05, default: 0.6},
    ],
    compute: ({P, b, k}) => {
      const th = toth(b * P, k);
      const lg = toth(b * P, 1);
      const px = (x) => 80 + (x / 10) * 480;
      const py = (v) => 195 - v * 175;
      const curve = (kk) => range(0.1, 10, 0.1).map((x, i) => `${i ? 'L' : 'M'}${px(x)} ${py(toth(b * x, kk))}`).join(' ');
      return {
        chartType: 'line',
        yLabel: 'fraction filled against pressure, bar',
        series: series(0.1, 10, 33, (x) => toth(b * x, k), P),
        sketch: sketch([
          line(80, 15, 80, 195, GRAY, {w: 2}),
          line(80, 195, 560, 195, GRAY, {w: 2}),
          line(80, py(1), 560, py(1), GRAY, {w: 1, dash: true}),
          path(curve(1), 'none', GRAY, 3),
          path(curve(k), 'none', BLUE, 4),
          `<circle cx="${px(P)}" cy="${py(th)}" r="8" fill="${RED}"/>`,
          t(565, py(1), 'full', {c: GRAY}),
          t(320, 218, 'blue: Toth    grey: Langmuir', {a: 'middle', c: INK}),
        ]),
        stats: [
          {label: 'Toth n/m', value: r(th, 3)},
          {label: 'Langmuir n/m', value: r(lg, 3)},
        ],
        note: 'Heterogeneity lowers the loading and slows the approach to capacity.',
      };
    },
  },
  breakthrough: {
    id: 'hb/ch061/breakthrough',
    title: 'How sharp is the front?',
    subtitle: 'Constant-pattern breakthrough, time measured from half level',
    formula: '$k\\,(t-t_{0.5}) = \\dfrac{1+a}{a}\\ln\\dfrac{\\phi}{1-\\phi} + \\ln\\dfrac{0.5}{\\phi}$',
    params: [
      {key: 'a', label: 'a = bPy°', meaning: 'Curvature of the isotherm at feed.', min: 0.3, max: 20, step: 0.1, default: 4},
      {key: 'k', label: 'mass transfer k (1/min)', meaning: 'LDF coefficient.', min: 0.05, max: 1, step: 0.05, default: 0.1},
    ],
    compute: ({a, k}) => {
      const time = (phi) => (((1 + a) / a) * Math.log(phi / (1 - phi)) + Math.log(0.5 / phi)) / k;
      const phis = [0.02, ...range(0.05, 0.95, 0.05), 0.98];
      const span = time(0.95) - time(0.05);
      const px = (x) => 320 + x * 2.5;
      const seen = (p) => Math.abs(time(p) * 2.5) <= 260;
      const py = (v) => 195 - v * 175;
      return {
        chartType: 'line',
        yLabel: 'outlet y/y° against minutes from half breakthrough',
        series: phis.map((p) => ({x: +time(p).toFixed(1), y: p, highlight: p === 0.5})),
        sketch: sketch([
          line(60, 195, 580, 195, GRAY, {w: 2}),
          line(320, 15, 320, 195, GRAY, {w: 1, dash: true}),
          path(phis.filter(seen).map((p, i) => `${i ? 'L' : 'M'}${px(time(p))} ${py(p)}`).join(' '), 'none', BLUE, 4),
          ...(seen(0.05) ? [`<circle cx="${px(time(0.05))}" cy="${py(0.05)}" r="7" fill="${GREEN}"/>`] : []),
          ...(seen(0.95) ? [`<circle cx="${px(time(0.95))}" cy="${py(0.95)}" r="7" fill="${RED}"/>`] : []),
          t(70, 40, `5 % to 95 %: ${r(span, 0)} min`, {c: INK, b: true, a: 'start'}),
          t(320, 218, 'same time scale at every setting', {a: 'middle', c: GRAY}),
        ]),
        stats: [{label: '5 % to 95 %', value: `${r(span, 1)} min`}],
        note: 'A sharp front (large a, large k) uses more of the bed before breakthrough.',
      };
    },
  },
};
