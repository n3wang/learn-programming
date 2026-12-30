import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

const axes = (xl, yl) => [line(60, 190, 590, 190, GRAY, {w: 2}), line(60, 190, 60, 15, GRAY, {w: 2}), t(325, 222, xl, {c: GRAY}), t(70, 20, yl, {c: GRAY, a: 'start'})];
const plotXY = (pts, xmax, ymax, color) =>
  poly(
    pts.map(([x, y]) => [60 + (x / xmax) * 520, 190 - (Math.max(0, Math.min(y, ymax)) / ymax) * 165]),
    color,
    4,
  );
const grid = (n, max) => Array.from({length: n + 1}, (_, i) => (i * max) / n);

export default {
  dc: {
    id: 'hb/ch076/dc',
    title: 'Shunt against series motor',
    subtitle: '240 V, both matched at 20 N·m and 1.2 V·s',
    formula: '$\\omega = V/K\\phi - R\\,T/(K\\phi)^2$',
    params: [
      {key: 'V', label: 'voltage (V)', meaning: 'Armature supply.', min: 100, max: 300, step: 10, default: 240},
      {key: 'R', label: 'resistance (Ω)', meaning: 'Armature circuit.', min: 0.2, max: 3, step: 0.1, default: 1},
      {key: 'T', label: 'load torque (N·m)', meaning: 'Operating point.', min: 2, max: 60, step: 1, default: 20},
    ],
    compute: ({V, R, T}) => {
      const k = 1.2;
      const ks = (1.2 * 1.2) / 20;
      const rpm = 60 / (2 * Math.PI);
      const shunt = (q) => Math.max(0, (V / k - (R * q) / (k * k)) * rpm);
      const ser = (q) => Math.max(0, (V / Math.sqrt(ks * q) - R / ks) * rpm);
      const xs = grid(58, 60).map((q) => Math.max(q, 2));
      return {
        chartType: 'line',
        yLabel: 'shunt speed (rpm) against torque',
        series: series(2, 60, 29, shunt, T),
        sketch: sketch([
          ...axes('torque (N·m)', 'speed'),
          plotXY(xs.map((q) => [q, shunt(q)]), 60, 6000, BLUE),
          plotXY(xs.filter((q) => ser(q) <= 6000).map((q) => [q, ser(q)]), 60, 6000, RED),
          dot(60 + (T / 60) * 520, 190 - (Math.min(shunt(T), 6000) / 6000) * 165, BLUE, 7),
          dot(60 + (T / 60) * 520, 190 - (Math.min(ser(T), 6000) / 6000) * 165, RED, 7),
          t(560, 40, 'shunt', {c: BLUE, b: true, a: 'end'}),
          t(560, 60, 'series', {c: RED, b: true, a: 'end'}),
        ]),
        stats: [
          {label: 'shunt speed', value: `${r(shunt(T), 0)} rpm`},
          {label: 'series speed', value: `${r(ser(T), 0)} rpm`},
        ],
        note: 'A series motor races at light load and slows steeply when loaded.',
      };
    },
  },
  induction: {
    id: 'hb/ch076/induction',
    title: 'Induction motor torque and speed',
    subtitle: '4 poles, volts per hertz held constant (230 V at 60 Hz)',
    formula: '$T = \\dfrac{3R_r}{s\\,\\omega_s}\\dfrac{V^2}{(R_s+R_r/s)^2+X^2}$',
    params: [
      {key: 'R2', label: 'rotor resistance (Ω)', meaning: 'Higher moves the peak to lower speed.', min: 0.15, max: 2, step: 0.05, default: 0.3},
      {key: 'f', label: 'supply frequency (Hz)', meaning: 'Sets synchronous speed.', min: 20, max: 60, step: 5, default: 60},
    ],
    compute: ({R2, f}) => {
      const R1 = 0.25;
      const X = (1.4 * f) / 60;
      const V = (230 * f) / 60;
      const ns = 30 * f;
      const ws = (ns * 2 * Math.PI) / 60;
      const torque = (n) => {
        const s = (ns - n) / ns;
        if (s <= 1e-6) return 0;
        return (3 * V * V * R2) / s / (ws * ((R1 + R2 / s) ** 2 + X * X));
      };
      const sMax = Math.min(1, R2 / Math.hypot(R1, X));
      const nMax = ns * (1 - sMax);
      return {
        chartType: 'line',
        yLabel: 'torque (N·m) against rpm',
        series: series(0, ns, 40, torque, nMax),
        sketch: sketch([
          ...axes('speed (rpm), up to 1800', 'torque'),
          plotXY(grid(90, ns).map((n) => [n, torque(n)]), 1800, 320, BLUE),
          dot(60 + (nMax / 1800) * 520, 190 - (Math.min(torque(nMax), 320) / 320) * 165, RED, 8),
          line(60 + (ns / 1800) * 520, 190, 60 + (ns / 1800) * 520, 30, GRAY, {w: 1, dash: true}),
          t(60 + (ns / 1800) * 520, 208, `${ns}`, {c: INK, b: true}),
        ]),
        stats: [
          {label: 'peak torque', value: `${r(torque(nMax), 0)} N·m`},
          {label: 'slip at peak', value: `${r(sMax * 100, 0)} %`},
          {label: 'starting torque', value: `${r(torque(0), 0)} N·m`},
        ],
        note: 'Peak torque keeps its height as rotor resistance changes.',
      };
    },
  },
  sync: {
    id: 'hb/ch076/sync',
    title: 'Power angle',
    subtitle: 'Terminal 1 pu, synchronous reactance in pu',
    formula: '$P = (E V/X_s)\\sin\\delta$',
    params: [
      {key: 'E', label: 'excitation E (pu)', meaning: 'Set by field current.', min: 0.6, max: 2, step: 0.05, default: 1.4},
      {key: 'X', label: 'reactance (pu)', meaning: 'Synchronous reactance.', min: 0.6, max: 2, step: 0.1, default: 1.2},
      {key: 'd', label: 'power angle (°)', meaning: 'Grows with mechanical input.', min: 0, max: 90, step: 1, default: 25},
    ],
    compute: ({E, X, d}) => {
      const rad = (a) => (a * Math.PI) / 180;
      const P = (a) => (E / X) * Math.sin(rad(a));
      const Q = (E * Math.cos(rad(d)) - 1) / X;
      return {
        chartType: 'line',
        yLabel: 'power (pu) against angle',
        series: series(0, 180, 36, P, d),
        sketch: sketch([
          ...axes('power angle (°)', 'P (pu)'),
          plotXY(grid(60, 180).map((a) => [a, P(a)]), 180, 3.4, BLUE),
          dot(60 + (d / 180) * 520, 190 - (Math.min(P(d), 3.4) / 3.4) * 165, RED, 8),
          line(320, 190, 320, 30, AMBER, {w: 2, dash: true}),
          t(325, 40, 'stability limit', {c: AMBER, a: 'start', b: true}),
          t(560, 70, Q >= 0 ? 'exports vars' : 'absorbs vars', {c: Q >= 0 ? GREEN : RED, a: 'end', b: true}),
        ]),
        stats: [
          {label: 'P', value: `${r(P(d), 2)} pu`},
          {label: 'Q', value: `${r(Q, 2)} pu`},
          {label: 'pull-out', value: `${r(E / X, 2)} pu`},
        ],
        note: 'More excitation raises the pull-out power and the reactive output.',
      };
    },
  },
};
