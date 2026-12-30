import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

export default {
  greenshields: {
    id: 'hb/ch084/greenshields',
    title: 'The fundamental diagram',
    subtitle: 'Greenshields: speed falls linearly with density',
    formula: '$q = u_f\\,k\\,(1 - k/k_j)$',
    params: [
      {key: 'k', label: 'density (veh/mi/ln)', meaning: 'Vehicles on a mile of lane.', min: 0, max: 180, step: 5, default: 40},
      {key: 'uf', label: 'free speed (mi/h)', meaning: 'Speed on an empty road.', min: 30, max: 75, step: 5, default: 60},
      {key: 'kj', label: 'jam density (veh/mi/ln)', meaning: 'Bumper to bumper.', min: 140, max: 220, step: 10, default: 180},
    ],
    compute: ({k, uf, kj}) => {
      const kk = Math.min(k, kj);
      const u = uf * (1 - kk / kj);
      const q = kk * u;
      const max = (uf * kj) / 4;
      const x = (d) => 60 + (d / 220) * 520;
      const y = (f) => 190 - (f / ((75 * 220) / 4)) * 165;
      const pts = Array.from({length: 61}, (_, i) => (kj * i) / 60).map((d) => [x(d), y(uf * d * (1 - d / kj))]);
      return {
        chartType: 'line',
        yLabel: 'flow (veh/h/lane) against density',
        series: series(0, kj, 36, (d) => uf * d * (1 - d / kj), kk),
        sketch: sketch([
          line(60, 190, 590, 190, GRAY, {w: 2}),
          line(60, 190, 60, 15, GRAY, {w: 2}),
          t(325, 222, 'density', {c: GRAY}),
          t(70, 20, 'flow', {c: GRAY, a: 'start'}),
          poly(pts, BLUE, 4),
          line(x(0), y(0), x(kk), y(q), AMBER, {w: 3, d: 1}),
          line(x(kj / 2), y(max), x(kj / 2), 190, GRAY, {w: 2, d: 1}),
          dot(x(kk), y(q), RED, 8),
          t(575, 45, kk <= kj / 2 ? 'stable' : 'forced', {c: kk <= kj / 2 ? GREEN : RED, a: 'end', b: true, z: 24}),
        ]),
        stats: [
          {label: 'speed', value: `${r(u, 1)} mi/h`},
          {label: 'flow', value: `${r(q, 0)} veh/h`},
          {label: 'capacity', value: `${r(max, 0)} veh/h`},
        ],
        note: 'The slope of the dashed line from the origin is the speed.',
      };
    },
  },
};
