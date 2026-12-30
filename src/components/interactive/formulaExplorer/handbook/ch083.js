import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, r, series, sketch, t} from './lib';

// Highway Capacity Manual 2000 maximum service flows, LOS A to E (four lanes at E).
const FLOWS = {
  55: [550, 880, 1320, 1760, 2200],
  60: [600, 960, 1440, 1824, 2200],
  65: [650, 1040, 1548, 1952, 2200],
  70: [700, 1120, 1644, 2015, 2200],
};
const LOS = 'ABCDEF';
const COLORS = ['#16a34a', '#65a30d', '#ca8a04', '#ea580c', '#dc2626', '#7f1d1d'];
const grade = (q, ffs) => {
  const i = FLOWS[ffs].findIndex((m) => q <= m);
  return i < 0 ? 5 : i;
};

export default {
  freeway: {
    id: 'hb/ch083/freeway',
    title: 'How many lanes?',
    subtitle: 'One direction of a basic freeway segment, passenger car equivalents',
    formula: '$q_{lane} = V / N$',
    params: [
      {key: 'v', label: 'volume (pc/h)', meaning: 'Design hour, one direction.', min: 500, max: 10000, step: 100, default: 4200},
      {key: 'n', label: 'lanes', meaning: 'In that direction.', min: 2, max: 5, step: 1, default: 2},
      {key: 'ffs', label: 'free flow speed (mph)', meaning: '55 to 70.', min: 55, max: 70, step: 5, default: 70},
    ],
    compute: ({v, n, ffs}) => {
      const q = v / n;
      const g = grade(q, ffs);
      const edges = [0, ...FLOWS[ffs], 2600];
      const x = (f) => 40 + (Math.min(f, 2600) / 2600) * 560;
      return {
        chartType: 'line',
        yLabel: 'flow per lane against number of lanes',
        series: series(2, 5, 3, (k) => v / k, n),
        sketch: sketch([
          ...[0, 1, 2, 3, 4, 5].map(
            (i) => `<rect x="${x(edges[i]).toFixed(1)}" y="90" width="${(x(edges[i + 1]) - x(edges[i])).toFixed(1)}" height="55" fill="${COLORS[i]}" opacity="${i === g ? 1 : 0.3}"/>`,
          ),
          ...[0, 1, 2, 3, 4, 5].map((i) => t((x(edges[i]) + x(edges[i + 1])) / 2, 170, LOS[i], {b: true, z: 20})),
          line(x(q), 68, x(q), 152, INK, {w: 4}),
          t(Math.min(Math.max(x(q), 90), 550), 55, `${r(q, 0)} per lane`, {b: true, z: 20}),
        ]),
        stats: [
          {label: 'flow per lane', value: `${r(q, 0)} pc/h`},
          {label: 'level of service', value: LOS[g]},
          {label: 'v/c', value: r(q / 2200, 2)},
        ],
        note: 'Adding one lane can move a segment two grades when it is near capacity.',
      };
    },
  },
};
