import {AMBER, BLUE, GRAY, GREEN, INK, RED, circle, line, path, r, series, sketch, t} from './lib';

export default {
  planform: {
    id: 'hb/ch097/planform',
    title: 'Meander or braid?',
    subtitle: 'Lane’s slope and discharge rule for sand bed streams',
    formula: '$S\\,Q^{1/4}$',
    params: [
      {key: 'S', label: 'slope (ft per 1000 ft)', meaning: 'Fall of the channel.', min: 0.05, max: 3, step: 0.05, default: 0.4},
      {key: 'Q', label: 'discharge (thousand cfs)', meaning: 'Mean flow.', min: 0.5, max: 100, step: 0.5, default: 5},
    ],
    compute: ({S, Q}) => {
      const f = (s) => (s / 1000) * Math.pow(Q * 1000, 0.25);
      const v = f(S);
      const kind = v < 0.0017 ? 'meandering' : v > 0.01 ? 'braided' : 'either';
      const channel =
        kind === 'braided'
          ? [
              path('M40 100 C160 60 240 140 360 90 S520 130 600 100', 'none', BLUE, 9),
              path('M40 105 C140 160 260 60 380 130 S520 80 600 105', 'none', BLUE, 7),
              path('M40 100 C180 110 260 100 340 130 S480 60 600 100', 'none', BLUE, 5),
            ]
          : kind === 'meandering'
            ? [path('M40 100 C100 20 160 20 220 100 S340 180 400 100 S520 20 600 100', 'none', BLUE, 18)]
            : [path('M40 100 C140 60 240 60 320 100 S500 140 600 100', 'none', BLUE, 16)];
      return {
        chartType: 'line',
        yLabel: 'S·Q^(1/4) × 1000 against slope (ft per 1000 ft)',
        series: series(0.05, 3, 30, (s) => f(s) * 1000, S),
        sketch: sketch([...channel, t(320, 205, `S·Q^¼ = ${r(v, 4)}: ${kind}`, {b: 1, z: 20, c: kind === 'braided' ? RED : kind === 'meandering' ? GREEN : AMBER})]),
        stats: [
          {label: 'S·Q^¼', value: r(v, 4)},
          {label: 'planform', value: kind},
        ],
        note: 'Below 0.0017 meandering, above 0.01 braided, between them either.',
      };
    },
  },
  critical: {
    id: 'hb/ch097/critical',
    title: 'Will the sand move?',
    subtitle: 'Critical velocity, metric form',
    formula: '$V_c = 6.19\\,y^{1/6} D^{1/3}$',
    params: [
      {key: 'D', label: 'particle size (mm)', meaning: 'Sand to gravel.', min: 0.2, max: 60, step: 0.2, default: 2},
      {key: 'y', label: 'depth (m)', meaning: 'Flow depth.', min: 0.2, max: 8, step: 0.2, default: 2},
      {key: 'V', label: 'flow velocity (m/s)', meaning: 'Mean velocity of the stream.', min: 0.1, max: 4, step: 0.1, default: 1},
    ],
    compute: ({D, y, V}) => {
      const f = (d) => 6.19 * Math.pow(y, 1 / 6) * Math.pow(d / 1000, 1 / 3);
      const Vc = f(D);
      const moves = V > Vc;
      const rad = 8 + Math.sqrt(D) * 4;
      return {
        chartType: 'line',
        yLabel: 'critical velocity (m/s) against particle size (mm)',
        series: series(0.2, 60, 31, f, D),
        sketch: sketch([
          line(40, 160, 600, 160, INK, {w: 4}),
          line(60, 50, 60 + V * 80, 50, BLUE, {w: 6, head: true}),
          circle(moves ? 330 : 200, 160 - rad, rad, moves ? '#fde68a' : '#d1d5db', INK, 3),
          t(520, 50, `V = ${r(V, 1)} m/s`, {c: BLUE, b: 1, z: 18}),
          t(320, 200, moves ? `moves: above Vc = ${r(Vc, 2)} m/s` : `stays: below Vc = ${r(Vc, 2)} m/s`, {b: 1, z: 20, c: moves ? RED : GREEN}),
        ]),
        stats: [
          {label: 'critical velocity', value: `${r(Vc, 2)} m/s`},
          {label: 'flow / critical', value: r(V / Vc, 2)},
        ],
        note: 'Eight times the size only doubles the velocity needed.',
      };
    },
  },
};
