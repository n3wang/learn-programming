import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

export default {
  wsd: {
    id: 'hb/ch032/wsd',
    title: 'Which material controls?',
    subtitle: 'f′m = 2500 psi, Grade 60, d = 5.3 in, per foot of wall',
    formula: '$M = \\min(M_s, M_m)$',
    params: [
      {key: 'p', label: 'p (%)', meaning: 'Steel ratio As/bd.', min: 0.05, max: 1.2, step: 0.01, default: 0.18},
    ],
    compute: ({p}) => {
      const n = 29 / 2.25;
      const bd2 = 12 * 5.3 * 5.3;
      const calc = (pct) => {
        const q = pct / 100;
        const k = Math.sqrt((n * q) ** 2 + 2 * n * q) - n * q;
        const j = 1 - k / 3;
        return {k, Ms: (24000 * q * j * bd2) / 12, Mm: (0.5 * (2500 / 3) * k * j * bd2) / 12};
      };
      const {k, Ms, Mm} = calc(p);
      const top = Math.max(calc(1.2).Ms, calc(1.2).Mm) * 1.02;
      const X = (v) => 70 + (v / 1.2) * 520;
      const Y = (m) => 190 - Math.min(m / top, 1) * 170;
      const pts = (key) => Array.from({length: 116}, (_, i) => 0.05 + i * 0.01).map((v) => [X(v), Y(calc(v)[key])]);
      const steel = Ms <= Mm;
      return {
        chartType: 'line',
        yLabel: 'steel ratio, %; height is allowable moment, ft·lb per ft',
        series: series(0.05, 1.2, 60, (v) => Math.min(calc(v).Ms, calc(v).Mm), p),
        sketch: sketch([
          line(70, 190, 600, 190, GRAY, {w: 2}),
          line(70, 20, 70, 190, GRAY, {w: 2}),
          poly(pts('Ms'), RED, steel ? 3 : 1.5),
          poly(pts('Mm'), BLUE, steel ? 1.5 : 3),
          line(X(p), 190, X(p), Y(Math.min(Ms, Mm)), GRAY, {w: 1, dash: 1}),
          dot(X(p), Y(Math.min(Ms, Mm)), steel ? RED : BLUE, 9),
          t(88, 30, 'steel Ms', {a: 'start', c: RED, b: 1, z: 17}),
          t(88, 54, 'masonry Mm', {a: 'start', c: BLUE, b: 1, z: 17}),
          t(330, 218, `${steel ? 'steel' : 'masonry'} controls: ${r(Math.min(Ms, Mm), 0)} ft·lb`, {b: 1, z: 20, c: steel ? RED : BLUE}),
        ]),
        stats: [
          {label: 'k', value: `${r(k, 3)}`},
          {label: 'Ms', value: `${r(Ms, 0)}`},
          {label: 'Mm', value: `${r(Mm, 0)}`},
        ],
        note: 'Past the crossing, extra steel buys little: the masonry is already at its limit.',
      };
    },
  },
};
