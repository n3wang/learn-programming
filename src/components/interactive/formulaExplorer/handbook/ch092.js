import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, poly, r, series, sketch, t} from './lib';

export default {
  generator: {
    id: 'hb/ch092/generator',
    title: 'Which generator class?',
    subtitle: 'Monthly hazardous waste and the amount stored',
    formula: '$100 \\text{ and } 1000 \\text{ kg per month}$',
    params: [
      {key: 'm', label: 'waste per month (kg)', meaning: 'Not acutely hazardous.', min: 0, max: 2000, step: 20, default: 400},
      {key: 's', label: 'stored on site (kg)', meaning: 'Accumulated.', min: 0, max: 8000, step: 100, default: 2000},
    ],
    compute: ({m, s}) => {
      const cls = m >= 1000 || s >= 6000 ? 2 : m < 100 && s < 1000 ? 0 : 1;
      const names = ['conditionally exempt', 'small quantity', 'large quantity'];
      const x = (v) => 80 + (v / 2000) * 480;
      const y = (v) => 170 - (v / 8000) * 150;
      const region = (x1, y1, fill) => `<rect x="${x(0)}" y="${y(y1)}" width="${x(x1) - x(0)}" height="${170 - y(y1)}" fill="${fill}"/>`;
      return {
        chartType: 'line',
        yLabel: 'class (0 exempt, 1 small, 2 large) against monthly kg',
        series: series(0, 2000, 101, (v) => (v >= 1000 || s >= 6000 ? 2 : v < 100 && s < 1000 ? 0 : 1), m),
        sketch: sketch([
          `<rect x="80" y="20" width="480" height="150" fill="#fecaca"/>`,
          region(1000, 6000, '#fef3c7'),
          region(100, 1000, '#dcfce7'),
          line(80, 170, 560, 170, INK, {w: 3}),
          line(80, 170, 80, 20, INK, {w: 3}),
          `<circle cx="${x(m).toFixed(1)}" cy="${y(s).toFixed(1)}" r="10" fill="${INK}" stroke="#ffffff" stroke-width="3"/>`,
          t(340, 193, 'kg per month →', {c: GRAY, z: 16}),
          t(40, 95, 'stored', {c: GRAY, z: 16}),
          t(320, 212, names[cls], {c: [GREEN, AMBER, RED][cls], b: 1, z: 19}),
        ]),
        stats: [
          {label: 'class', value: names[cls]},
          {label: 'per month', value: `${m} kg`},
          {label: 'stored', value: `${s} kg`},
        ],
        note: 'Crossing either boundary, monthly or stored, moves a generator up.',
      };
    },
  },
  decay: {
    id: 'hb/ch092/decay',
    title: 'Waiting for decay',
    subtitle: 'Fraction of the activity left',
    formula: '$A/A_0 = (1/2)^{t/T}$',
    params: [
      {key: 'T', label: 'half-life (years)', meaning: 'Of the isotope.', min: 1, max: 100, step: 1, default: 30},
      {key: 't', label: 'storage time (years)', meaning: 'Elapsed.', min: 0, max: 300, step: 5, default: 90},
    ],
    compute: ({T, t: time}) => {
      const f = Math.pow(0.5, time / T);
      const pts = Array.from({length: 61}, (_, i) => [70 + i * 8.5, 170 - Math.pow(0.5, (i * 5) / T) * 140]);
      const x = 70 + (time / 300) * 510;
      return {
        chartType: 'line',
        yLabel: 'activity remaining (%) against years',
        series: series(0, 300, 61, (v) => 100 * Math.pow(0.5, v / T), time),
        sketch: sketch([
          line(70, 170, 590, 170, INK, {w: 3}),
          line(70, 170, 70, 20, INK, {w: 3}),
          poly(pts, AMBER, 5),
          line(x, 170, x, 170 - f * 140, BLUE, {w: 3, d: 1}),
          `<circle cx="${x.toFixed(1)}" cy="${(170 - f * 140).toFixed(1)}" r="9" fill="${BLUE}"/>`,
          t(400, 40, `${r(100 * f, 2)} % left`, {b: 1, z: 22}),
          t(330, 200, `${r(time / T, 2)} half-lives`, {c: GRAY, z: 17}),
        ]),
        stats: [
          {label: 'remaining', value: `${r(100 * f, 3)} %`},
          {label: 'half-lives', value: `${r(time / T, 2)}`},
          {label: 'to reach 0.1 %', value: `${r(T * Math.log2(1000), 0)} years`},
        ],
        note: 'Ten half-lives leave about a thousandth.',
      };
    },
  },
};
