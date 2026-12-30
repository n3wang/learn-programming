import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

export default {
  reduction: {
    id: 'hb/ch025/reduction',
    title: 'Live load reduction',
    subtitle: 'L/L₀ against influence area',
    formula: '$0.25 + 15/\\sqrt{A}$',
    params: [{key: 'A', label: 'A (ft²)', meaning: 'Influence area.', min: 200, max: 8000, step: 100, default: 1200}],
    compute: ({A}) => {
      const raw = (a) => (a <= 400 ? 1 : 0.25 + 15 / Math.sqrt(a));
      const one = Math.max(0.5, raw(A));
      const many = Math.max(0.4, raw(A));
      const X = (a) => 60 + (a / 8000) * 540;
      const Y = (v) => 200 - v * 160;
      const xs = Array.from({length: 161}, (_, i) => i * 50);
      return {
        chartType: 'line',
        yLabel: 'influence area, ft²; height is L/L₀ for one floor',
        series: series(200, 8000, 39, (a) => Math.max(0.5, raw(a)), A),
        sketch: sketch([
          line(60, 200, 600, 200, GRAY, {w: 2}),
          line(60, 40, 60, 200, GRAY, {w: 2}),
          poly(xs.map((a) => [X(a), Y(Math.max(0.4, raw(a)))]), GREEN, 4),
          poly(xs.map((a) => [X(a), Y(Math.max(0.5, raw(a)))]), BLUE, 4),
          line(X(400), 40, X(400), 200, GRAY, {w: 1, dash: 1}),
          dot(X(A), Y(one), BLUE, 8),
          dot(X(A), Y(many), GREEN, 8),
          t(600, 26, `one floor ${r(one, 2)}`, {a: 'end', c: BLUE, b: 1, z: 22}),
          t(600, 56, `several floors ${r(many, 2)}`, {a: 'end', c: GREEN, b: 1, z: 22}),
          t(X(400) + 6, 220, '400', {z: 14}),
        ]),
        stats: [
          {label: 'column tributary area', value: `${r(A / 4, 0)} ft²`},
          {label: 'office load', value: `${r(50 * one, 1)} psf`},
        ],
        note: 'The reduction bites quickly at first, then flattens against its floor value.',
      };
    },
  },
};
