import {AMBER, BLUE, GRAY, GREEN, INK, RED, circle, line, poly, r, series, sketch, t} from './lib';

export default {
  rational: {
    id: 'hb/ch094/rational',
    title: 'Before and after paving',
    subtitle: 'Peak flow and the extra volume of a triangular storm',
    formula: '$Q = C i A, \\quad V_{extra} = (C_2 - C_1) i A T_c$',
    params: [
      {key: 'C', label: 'runoff coefficient after', meaning: 'Developed; before is 0.2.', min: 0.2, max: 0.95, step: 0.05, default: 0.7},
      {key: 'i', label: 'intensity (in./h)', meaning: 'From the IDF curve.', min: 1, max: 8, step: 0.5, default: 3},
      {key: 'A', label: 'area (acres)', meaning: 'Below 200.', min: 5, max: 200, step: 5, default: 40},
    ],
    compute: ({C, i, A}) => {
      const Tc = 20;
      const before = 0.2 * i * A;
      const after = C * i * A;
      const top = Math.max(after, 1);
      const y = (q) => 180 - (q / top) * 140;
      const tri = (q, color, fill) => poly([[80, 180], [320, y(q)], [560, 180]], color, 4, fill);
      // Triangle of base 2 Tc: volume = peak × Tc.
      const extra = (after - before) * Tc * 60;
      return {
        chartType: 'line',
        yLabel: 'peak flow (cfs) against runoff coefficient',
        series: series(0.2, 0.95, 16, (v) => v * i * A, C),
        sketch: sketch([
          tri(after, RED, '#fecaca'),
          tri(before, GREEN, '#dcfce7'),
          line(60, 180, 600, 180, INK, {w: 3}),
          t(320, y(after) - 12, `${r(after, 0)} cfs`, {c: RED, b: 1, z: 19}),
          t(500, 60, `before ${r(before, 0)} cfs`, {c: GREEN, b: 1, z: 18}),
          t(320, 205, 'rain lasts Tc = 20 min; the flow falls for another 20', {c: GRAY, z: 15}),
        ]),
        stats: [
          {label: 'peak after', value: `${r(after, 1)} cfs`},
          {label: 'increase', value: `${r(after - before, 1)} cfs`},
          {label: 'extra volume', value: `${r(extra, 0)} ft³`},
        ],
        note: 'Real projects also change the time of concentration, usually shortening it and raising the peak further.',
      };
    },
  },
  pipe: {
    id: 'hb/ch094/pipe',
    title: 'Pipe capacity and velocity',
    subtitle: 'Concrete pipe flowing just full, n = 0.013',
    formula: '$Q = \\frac{1.49}{n} A R^{2/3} S^{1/2}$',
    params: [
      {key: 'D', label: 'diameter (in.)', meaning: 'Minimum often 18.', min: 18, max: 72, step: 6, default: 24},
      {key: 'S', label: 'slope (%)', meaning: 'Of the pipe.', min: 0.05, max: 2, step: 0.05, default: 0.25},
    ],
    compute: ({D, S}) => {
      const cap = (d, s) => {
        const ft = d / 12;
        return (1.49 / 0.013) * ((Math.PI * ft * ft) / 4) * Math.pow(ft / 4, 2 / 3) * Math.sqrt(s / 100);
      };
      const Q = cap(D, S);
      const V = Q / ((Math.PI * (D / 12) ** 2) / 4);
      const ok = V >= 3 && V <= 8;
      const R = 20 + D;
      return {
        chartType: 'line',
        yLabel: 'capacity (cfs) against diameter (in.)',
        series: series(18, 72, 10, (v) => cap(v, S), D),
        sketch: sketch([
          circle(150, 110, R, '#dbeafe', INK, 6),
          t(150, 110, `${D} in.`, {b: 1, z: 19}),
          t(440, 70, `${r(Q, 1)} cfs`, {b: 1, z: 30}),
          t(440, 120, `${r(V, 1)} ft/s`, {b: 1, z: 24, c: ok ? GREEN : RED}),
          t(440, 160, V < 3 ? 'too slow: solids settle' : V > 8 ? 'too fast: erosion' : 'velocity in range', {c: ok ? GREEN : RED, z: 18}),
        ]),
        stats: [
          {label: 'capacity', value: `${r(Q, 1)} cfs`},
          {label: 'velocity', value: `${r(V, 2)} ft/s`},
          {label: 'head loss per 100 ft', value: `${r(S, 2)} ft`},
        ],
        note: 'Flowing full at the pipe slope, the friction slope equals the pipe slope.',
      };
    },
  },
};
