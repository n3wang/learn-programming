import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, poly, r, series, sketch, t} from './lib';

// loss coefficient of the 24-in butterfly valve, Table 40.1 (opening in degrees)
const TABLE = [[20, 189], [30, 68], [40, 22], [50, 6.6], [60, 2.3], [70, 0.9], [80, 0.27], [86, 0.15], [90, 0.18]];
const lossAt = (a) => {
  const i = Math.max(1, TABLE.findIndex(([x]) => x >= a));
  const [x0, k0] = TABLE[i - 1];
  const [x1, k1] = TABLE[i];
  return Math.exp(Math.log(k0) + ((a - x0) / (x1 - x0)) * (Math.log(k1) - Math.log(k0)));
};

export default {
  system: {
    id: 'hb/ch040/system',
    title: 'The same valve in two pipelines',
    subtitle: '24-in butterfly valve, 120 ft of head',
    formula: '$\\Delta z = RQ^2 + K\\,Q^2/(2gA^2)$',
    params: [
      {key: 'a', label: 'opening (°)', meaning: 'Disc angle.', min: 20, max: 86, step: 2, default: 50},
      {key: 'R', label: 'R', meaning: 'Pipe resistance: long rough lines are large.', min: 0, max: 0.1, step: 0.002, default: 0.016},
    ],
    compute: ({a, R}) => {
      const k = 1 / (2 * 32.2 * 3.14 ** 2);
      const Q = (x, res = R) => Math.sqrt(120 / (res + lossAt(x) * k));
      const pct = (x, res) => (100 * Q(x, res)) / Q(86, res);
      const px = (x) => 70 + ((x - 20) / 66) * 380;
      const py = (v) => 200 - v * 1.75;
      const curve = (res) => Array.from({length: 67}, (_, i) => [px(20 + i), py(pct(20 + i, res))]);
      return {
        chartType: 'line',
        yLabel: 'valve opening, degrees; height is flow as % of full open',
        series: series(20, 86, 33, (x) => pct(x, R), a),
        sketch: sketch([
          line(70, 200, 450, 200, GRAY, {w: 2}),
          line(70, 200, 70, 18, GRAY, {w: 2}),
          line(70, py(0), 450, py(100), GRAY, {w: 1, dash: 1}),
          t(450, 222, 'opening', {a: 'end', z: 16, c: GRAY}),
          t(78, 24, 'flow %', {a: 'start', z: 16, c: GRAY}),
          poly(curve(0), GREEN, 3),
          poly(curve(R), BLUE, 5),
          line(px(a), py(pct(a, R)), px(a), 200, AMBER, {w: 2, dash: 1}),
          t(625, 70, `this pipe: ${r(pct(a, R), 0)} %`, {a: 'end', b: 1, z: 22, c: BLUE}),
          t(625, 102, `no friction: ${r(pct(a, 0), 0)} %`, {a: 'end', z: 18, c: GREEN}),
          t(625, 130, `Q = ${r(Q(a), 1)} ft³/s`, {a: 'end', z: 18}),
        ]),
        stats: [
          {label: 'flow', value: `${r(Q(a), 1)} ft³/s`},
          {label: 'of full open', value: `${r(pct(a, R), 0)} %`},
          {label: 'valve K', value: `${r(lossAt(a), 2)}`},
        ],
        note: 'With a lot of pipe friction the curve rises early and then does nothing: the valve only controls when nearly closed.',
      };
    },
  },
};
