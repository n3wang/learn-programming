import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, poly, r, series, sketch, t} from './lib';

export default {
  flowcurve: {
    id: 'hb/ch037/flowcurve',
    title: 'One law, four fluids',
    subtitle: 'Herschel–Bulkley flow curve',
    formula: '$\\tau = \\tau_y + K\\dot\\gamma^{\\,n}$',
    params: [
      {key: 'ty', label: 'τy (Pa)', meaning: 'Yield stress.', min: 0, max: 40, step: 2, default: 0},
      {key: 'K', label: 'K', meaning: 'Consistency index.', min: 1, max: 10, step: 0.5, default: 4},
      {key: 'n', label: 'n', meaning: 'Power-law index.', min: 0.2, max: 1.6, step: 0.1, default: 0.5},
    ],
    compute: ({ty, K, n}) => {
      const tau = (g) => ty + K * g ** n;
      const newton = Math.abs(n - 1) < 0.05;
      const name = ty > 0 ? (newton ? 'Bingham plastic' : 'Herschel–Bulkley') : newton ? 'Newtonian' : n < 1 ? 'shear-thinning' : 'shear-thickening';
      const top = Math.max(tau(10), 60);
      const px = (g) => 70 + g * 34;
      const py = (s) => 200 - (s / top) * 180;
      const pts = Array.from({length: 61}, (_, i) => [px(i / 6), py(tau(i / 6))]);
      return {
        chartType: 'line',
        yLabel: 'shear rate, 1/s; height is shear stress, Pa',
        series: series(0, 10, 40, tau, 5),
        sketch: sketch([
          line(70, 200, 430, 200, GRAY, {w: 2}),
          line(70, 200, 70, 14, GRAY, {w: 2}),
          t(430, 222, 'shear rate', {a: 'end', z: 16, c: GRAY}),
          t(80, 22, 'stress', {a: 'start', z: 16, c: GRAY}),
          poly(pts, BLUE, 5),
          ty > 0 ? line(62, py(ty), 90, py(ty), RED, {w: 4}) : '',
          ty > 0 ? t(58, py(ty), 'τy', {a: 'end', c: RED, b: 1, z: 18}) : '',
          t(620, 100, name, {a: 'end', b: 1, z: 24, c: ty > 0 ? RED : INK}),
          t(620, 136, `η at 1/s = ${r(tau(1), 1)} Pa·s`, {a: 'end', z: 17}),
          t(620, 162, `η at 10/s = ${r(tau(10) / 10, 2)} Pa·s`, {a: 'end', z: 17}),
        ]),
        stats: [
          {label: 'type', value: name},
          {label: 'stress at 5/s', value: `${r(tau(5), 1)} Pa`},
          {label: 'viscosity at 5/s', value: `${r(tau(5) / 5, 2)} Pa·s`},
        ],
        note: 'τy = 0 and n = 1 is Newtonian; τy > 0 and n = 1 is Bingham.',
      };
    },
  },
  carreau: {
    id: 'hb/ch037/carreau',
    title: 'Carreau viscosity curve',
    subtitle: 'η0 = 1000 Pa·s, η∞ = 1 Pa·s, both axes logarithmic',
    formula: '$\\eta = \\eta_\\infty + (\\eta_0-\\eta_\\infty)[1+(\\lambda\\dot\\gamma)^2]^{(n-1)/2}$',
    params: [
      {key: 'lam', label: 'λ (s)', meaning: 'Time constant.', min: 0.1, max: 10, step: 0.1, default: 1},
      {key: 'n', label: 'n', meaning: 'Power-law index.', min: 0.1, max: 1, step: 0.05, default: 0.4},
    ],
    compute: ({lam, n}) => {
      const eta = (lg) => 1 + 999 * (1 + (lam * 10 ** lg) ** 2) ** ((n - 1) / 2);
      const px = (lg) => 90 + ((lg + 3) / 7) * 470;
      const py = (e) => 200 - (Math.log10(e) / 3.2) * 180;
      const pts = Array.from({length: 71}, (_, i) => [px(-3 + i / 10), py(eta(-3 + i / 10))]);
      const knee = -Math.log10(lam);
      return {
        chartType: 'line',
        yLabel: 'log₁₀ shear rate; height is viscosity, Pa·s',
        series: series(-3, 4, 56, eta, knee),
        sketch: sketch([
          line(90, 200, 560, 200, GRAY, {w: 2}),
          line(90, 200, 90, 14, GRAY, {w: 2}),
          t(560, 222, 'log shear rate', {a: 'end', z: 16, c: GRAY}),
          t(82, py(1000), 'η0', {a: 'end', b: 1, z: 18}),
          t(82, py(1), 'η∞', {a: 'end', b: 1, z: 18}),
          line(px(knee), 30, px(knee), 200, AMBER, {w: 2, dash: 1}),
          t(px(knee), 18, 'λγ̇ = 1', {z: 16, c: AMBER, b: 1}),
          poly(pts, BLUE, 5),
          t(620, 60, n > 0.97 ? 'Newtonian' : 'thins past the knee', {a: 'end', b: 1, z: 20, c: n > 0.97 ? GREEN : RED}),
        ]),
        stats: [
          {label: 'knee at', value: `${r(1 / lam, 2)} 1/s`},
          {label: 'η at 100/s', value: `${r(eta(2), 1)} Pa·s`},
        ],
        note: 'λ moves the knee sideways; n sets the slope of the thinning region.',
      };
    },
  },
};
