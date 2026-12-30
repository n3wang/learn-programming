import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, path, r, range, series, sketch, t} from './lib';

const kEff = (R, kinf, M2) => kinf / (1 + M2 * ((2.405 / R) ** 2 + (Math.PI / (2 * R)) ** 2));
const heat = (s, t0) => 6.6 * (s ** -0.2 - (s + t0) ** -0.2);
const human = (s) => (s < 60 ? `${r(s, 0)} s` : s < 3600 ? `${r(s / 60, 0)} min` : s < 86400 ? `${r(s / 3600, 1)} h` : s < 3.1536e7 ? `${r(s / 86400, 1)} days` : `${r(s / 3.1536e7, 1)} years`);

export default {
  size: {
    id: 'hb/ch070/size',
    title: 'Critical size',
    subtitle: 'Cylindrical core with height equal to diameter',
    formula: '$k = \\dfrac{k_\\infty}{1+M^2B^2}$',
    params: [
      {key: 'R', label: 'core radius (cm)', meaning: 'Height is 2R.', min: 25, max: 200, step: 5, default: 100},
      {key: 'kinf', label: 'k∞ = ε η f p', meaning: 'Material factors.', min: 1.02, max: 1.4, step: 0.01, default: 1.18},
      {key: 'M2', label: 'migration area M² (cm²)', meaning: 'How far neutrons wander.', min: 30, max: 400, step: 10, default: 60},
    ],
    compute: ({R, kinf, M2}) => {
      const px = (v) => 70 + ((v - 25) / 175) * 500;
      const py = (v) => 195 - ((Math.max(0.4, v) - 0.4) / 1.05) * 175;
      const curve = range(25, 200, 2.5).map((v, i) => `${i ? 'L' : 'M'}${px(v)} ${py(kEff(v, kinf, M2))}`).join(' ');
      const k = kEff(R, kinf, M2);
      const crit = Math.sqrt((M2 * (2.405 ** 2 + (Math.PI / 2) ** 2)) / (kinf - 1));
      return {
        chartType: 'line',
        yLabel: 'k against core radius, cm',
        series: series(25, 200, 35, (v) => kEff(v, kinf, M2), R),
        sketch: sketch([
          line(70, 15, 70, 195, GRAY, {w: 2}),
          line(70, 195, 570, 195, GRAY, {w: 2}),
          line(70, py(1), 570, py(1), GREEN, {w: 2, dash: true}),
          t(575, py(1) - 6, 'k = 1', {c: GREEN, a: 'end', b: true}),
          path(curve, 'none', BLUE, 4),
          line(px(R), 15, px(R), 195, RED, {w: 2, dash: true}),
          t(320, 218, 'core radius, 25 to 200 cm', {c: GRAY}),
        ]),
        stats: [
          {label: 'k', value: r(k, 3)},
          {label: 'state', value: k > 1.0005 ? 'supercritical' : k < 0.9995 ? 'subcritical' : 'critical'},
          {label: 'critical radius', value: `${r(crit, 0)} cm`},
        ],
        note: 'A power reactor is built well above critical size; control absorbers take up the excess.',
      };
    },
  },
  decay: {
    id: 'hb/ch070/decay',
    title: 'Heat after shutdown',
    subtitle: 'Time axis is logarithmic, one second to ten years',
    formula: '$P/P_0 = 0.066\\,[t^{-1/5}-(t+t_0)^{-1/5}]$',
    params: [
      {key: 'lt', label: 'log₁₀ of seconds since shutdown', meaning: '2 is under two minutes, 7.5 is a year.', min: 1, max: 8.5, step: 0.1, default: 3.6},
      {key: 'days', label: 'days of operation', meaning: 't₀ before shutdown.', min: 30, max: 1000, step: 10, default: 360},
    ],
    compute: ({lt, days}) => {
      const t0 = days * 86400;
      const s = 10 ** lt;
      const px = (v) => 70 + ((v - 1) / 7.5) * 500;
      const py = (v) => 195 - (v / 6) * 175;
      const curve = range(1, 8.5, 0.1).map((v, i) => `${i ? 'L' : 'M'}${px(v)} ${py(heat(10 ** v, t0))}`).join(' ');
      const p = heat(s, t0);
      return {
        chartType: 'line',
        yLabel: 'decay heat, % of power, against log₁₀ seconds',
        series: series(1, 8.5, 38, (v) => heat(10 ** v, t0), lt),
        sketch: sketch([
          line(70, 15, 70, 195, GRAY, {w: 2}),
          line(70, 195, 570, 195, GRAY, {w: 2}),
          path(curve, 'none', AMBER, 4),
          line(px(lt), 15, px(lt), 195, RED, {w: 2, dash: true}),
          t(320, 218, 'log₁₀ seconds after shutdown', {c: GRAY}),
          t(560, 40, `${human(s)} after`, {c: INK, a: 'end', b: true}),
        ]),
        stats: [
          {label: 'time', value: human(s)},
          {label: 'decay heat', value: `${r(p, 3)} %`},
          {label: 'of a 3400 MW core', value: `${r(34 * p, 1)} MW`},
        ],
        note: 'Falls quickly at first, then very slowly: hence pools, then casks.',
      };
    },
  },
};
