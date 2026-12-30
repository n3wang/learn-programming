import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

export default {
  faceSeal: {
    id: 'hb/ch024/faceSeal',
    title: 'Balancing a face seal',
    subtitle: 'ro = 30 mm, ri = 25 mm, 3000 rpm, spring 100 N, K = 0.5',
    formula: '$p_c = (B-K)p + F_s/A_f$',
    params: [
      {key: 'rb', label: 'rb (mm)', meaning: 'Balance radius; larger unloads the face.', min: 25, max: 27.5, step: 0.1, default: 26.3},
      {key: 'p', label: 'p (MPa)', meaning: 'Sealed pressure.', min: 0.5, max: 5, step: 0.5, default: 2},
    ],
    compute: ({rb, p}) => {
      const [ro, ri, Fs, K] = [30, 25, 100, 0.5];
      const area = Math.PI * (ro * ro - ri * ri); // mm^2
      const V = ((ro + ri) / 2 / 1000) * ((3000 * 2 * Math.PI) / 60);
      const B = (x) => (ro * ro - x * x) / (ro * ro - ri * ri);
      const pv = (x) => ((B(x) - K) * p + Fs / area) * V; // MPa·m/s
      const now = pv(rb);
      const limits = [['alumina', 3.5], ['tungsten carbide', 17.5]];
      const X = (v) => 190 + (Math.min(v, 22) / 22) * 420;
      return {
        chartType: 'line',
        yLabel: 'balance radius, mm; height is PV_net, MPa·m/s',
        series: series(25, 27.5, 25, pv, rb),
        sketch: sketch([
          t(20, 26, `B = ${r(B(rb), 3)} (${B(rb) < 1 ? 'balanced' : 'unbalanced'})`, {a: 'start', b: 1, z: 22}),
          t(20, 56, `contact pressure ${r(now / V, 3)} MPa`, {a: 'start', z: 18}),
          limits.map(([name, lim], i) => {
            const y = 96 + i * 54;
            return [
              t(180, y + 14, name, {a: 'end', z: 16}),
              `<rect x="190" y="${y}" width="${(X(Math.max(0, now)) - 190).toFixed(1)}" height="28" rx="4" fill="${now <= lim ? GREEN : RED}"/>`,
              line(X(lim), y - 8, X(lim), y + 36, INK, {w: 3, dash: 1}),
              t(X(lim), y + 46, `limit ${lim}`, {z: 14}),
            ];
          }),
          t(600, 224, `PV = ${r(now, 2)} MPa·m/s`, {a: 'end', b: 1, z: 20}),
        ]),
        stats: [
          {label: 'balance ratio', value: `${r(B(rb), 3)}`},
          {label: 'PV net', value: `${r(now, 2)} MPa·m/s`},
        ],
        note: 'Balancing lowers face load and heat, but too little contact pressure lets the faces part and leak.',
      };
    },
  },
};
