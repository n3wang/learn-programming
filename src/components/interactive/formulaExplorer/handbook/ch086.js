import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, path, poly, r, series, sketch, t} from './lib';

const CAP = 6000;

const queue = (q, f, T, div) => {
  const qd = q * (1 - div / 100);
  const cr = f * CAP;
  const hours = T / 60;
  const Q = Math.max(0, qd - cr) * hours;
  const drain = Q / (CAP - qd);
  return {qd, cr, Q, hours, drain, delay: (Q / 2) * (hours + drain)};
};

// Standard normal cumulative probability (Abramowitz and Stegun 7.1.26).
const phi = (x) => {
  const z = Math.abs(x) / Math.SQRT2;
  const k = 1 / (1 + 0.3275911 * z);
  const e = k * (0.254829592 + k * (-0.284496736 + k * (1.421413741 + k * (-1.453152027 + k * 1.061405429))));
  const erf = 1 - e * Math.exp(-z * z);
  return 0.5 * (1 + (x < 0 ? -erf : erf));
};
const quantile = (p) => {
  let lo = -8;
  let hi = 8;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (phi(mid) < p) lo = mid;
    else hi = mid;
  }
  return lo;
};

export default {
  queue: {
    id: 'hb/ch086/queue',
    title: 'Queue behind an incident',
    subtitle: 'Three freeway lanes, 6000 veh/h when clear',
    formula: '$D = \\frac{Q}{2}\\left(T + \\frac{Q}{c - q}\\right),\\quad Q = (q - c_r)T$',
    params: [
      {key: 'q', label: 'demand (veh/h)', meaning: 'Arriving traffic.', min: 2000, max: 5600, step: 200, default: 5000},
      {key: 'f', label: 'capacity left', meaning: 'Fraction of 6000 veh/h still getting past.', min: 0.2, max: 0.9, step: 0.05, default: 0.5},
      {key: 'T', label: 'incident duration (min)', meaning: 'Until cleared.', min: 5, max: 90, step: 5, default: 45},
      {key: 'div', label: 'traffic diverted (%)', meaning: 'Demand sent elsewhere.', min: 0, max: 30, step: 5, default: 0},
    ],
    compute: ({q, f, T, div}) => {
      const a = queue(q, f, T, div);
      const end = (a.hours + a.drain) * 60;
      const span = Math.max(end, T);
      const top = Math.max(a.qd * span, 1) / 60;
      const x = (m) => 50 + (m / span) * 550;
      const y = (n) => 175 - (n / top) * 150;
      const O = [x(0), y(0)];
      const clear = [x(T), y((Math.min(a.cr, a.qd) * T) / 60)];
      const done = [x(span), y((a.qd * span) / 60)];
      return {
        chartType: 'line',
        yLabel: 'vehicles queued against minutes',
        series: series(0, span, 40, (m) => (a.Q === 0 ? 0 : m <= T ? ((a.qd - a.cr) * m) / 60 : Math.max(0, (a.Q * (end - m)) / (end - T))), T),
        sketch: sketch([
          a.Q > 0 ? poly([O, clear, done, O], 'none', 0, '#fde68a') : '',
          line(50, 175, 610, 175, GRAY, {w: 2}),
          line(50, 175, 50, 20, GRAY, {w: 2}),
          poly([O, done], BLUE, 4),
          poly([O, clear, done], RED, 4),
          line(x(T), 175, x(T), 25, GRAY, {w: 2, d: 1}),
          t(x(T), 188, 'cleared', {c: GRAY, z: 14}),
          t(70, 28, 'vehicles', {c: GRAY, z: 14, a: 'start'}),
          t(70, 55, 'arrivals', {c: BLUE, z: 16, a: 'start', b: 1}),
          t(70, 78, 'departures', {c: RED, z: 16, a: 'start', b: 1}),
          t(600, 150, a.Q > 0 ? 'shaded area = delay' : 'no queue forms', {c: INK, z: 16, a: 'end', b: 1}),
        ]),
        stats: [
          {label: 'longest queue', value: `${r(a.Q, 0)} veh`},
          {label: 'queue gone after', value: a.Q > 0 ? `${r(end, 0)} min` : 'none'},
          {label: 'total delay', value: `${r(a.delay, 0)} veh·h`},
        ],
        note: 'Compare clearing 15 minutes sooner with diverting 10 % of the traffic. This model ignores where the queue physically reaches.',
      };
    },
  },
  roc: {
    id: 'hb/ch086/roc',
    title: 'Where to set the alarm',
    subtitle: 'A test statistic with unit spread, shifted by an incident',
    formula: '$P_F = P(l > \\lambda \\mid H_0),\\quad P_D = P(l > \\lambda \\mid H_1)$',
    params: [
      {key: 's', label: 'separation', meaning: 'How far an incident shifts the statistic, in standard deviations.', min: 0.5, max: 4, step: 0.25, default: 2},
      {key: 'k', label: 'threshold λ', meaning: 'Alarm if the statistic exceeds this.', min: -1, max: 4, step: 0.1, default: 1.6},
    ],
    compute: ({s, k}) => {
      const pf = 1 - phi(k);
      const pd = 1 - phi(k - s);
      const x = (v) => 30 + ((v + 3) / 10) * 580;
      const y = (v, m) => 165 - Math.exp(-((v - m) ** 2) / 2) * 120;
      const curvePts = (m, from = -3) =>
        Array.from({length: 61}, (_, i) => from + ((7 - from) * i) / 60).map((v) => [x(v), y(v, m)]);
      const tail = (m, fill) => poly([[x(k), 165], ...curvePts(m, k), [x(7), 165]], 'none', 0, fill);
      return {
        chartType: 'line',
        yLabel: 'detection probability against false alarm probability',
        series: series(0, 1, 40, (p) => (p <= 0 ? 0 : p >= 1 ? 1 : 1 - phi(quantile(1 - p) - s)), pf),
        sketch: sketch([
          tail(s, 'rgba(22,163,74,0.25)'),
          tail(0, 'rgba(220,38,38,0.45)'),
          line(30, 165, 610, 165, GRAY, {w: 2}),
          poly(curvePts(0), BLUE, 4),
          poly(curvePts(s), AMBER, 4),
          path(`M${x(k)} 25 L${x(k)} 175`, 'none', INK, 3),
          t(x(k), 188, 'λ', {c: INK, b: 1, z: 18}),
          t(x(0), 30, 'normal', {c: BLUE, b: 1, z: 16}),
          t(Math.max(x(s), x(0) + 100), 30, 'incident', {c: AMBER, b: 1, z: 16}),
          t(600, 70, 'red: false alarm', {c: RED, a: 'end', z: 14}),
          t(600, 92, 'green + red: detected', {c: GREEN, a: 'end', z: 14}),
        ]),
        stats: [
          {label: 'detection', value: `${r(100 * pd, 1)} %`},
          {label: 'false alarm, per test', value: `${r(100 * pf, 2)} %`},
          {label: 'missed', value: `${r(100 * (1 - pd), 1)} %`},
        ],
        note: 'Moving λ only trades one error for the other. A better sensor or statistic (more separation) improves both.',
      };
    },
  },
};
