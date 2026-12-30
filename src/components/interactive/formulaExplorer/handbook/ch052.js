import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, line, poly, r, series, sketch, t} from './lib';

const eff = (N, C, counter) => {
  if (!counter) return (1 - Math.exp(-N * (1 + C))) / (1 + C);
  if (Math.abs(1 - C) < 1e-6) return N / (1 + N);
  const e = Math.exp(-N * (1 - C));
  return (1 - e) / (1 - C * e);
};

export default {
  resistance: {
    id: 'hb/ch052/resistance',
    title: 'Which resistance controls?',
    subtitle: 'Flat wall, per square metre',
    formula: '$\\dfrac1U = \\dfrac1{h_h} + R_f + \\dfrac1{h_c}$',
    params: [
      {key: 'hh', label: 'hot side h', meaning: 'Gas 30–200, water 1000+.', min: 30, max: 5000, step: 10, default: 100},
      {key: 'hc', label: 'cold side h', meaning: 'Coefficient on the other side.', min: 30, max: 5000, step: 10, default: 3000},
      {key: 'Rf', label: 'fouling ×10⁻⁴', meaning: 'Deposits, m²K/W.', min: 0, max: 20, step: 1, default: 2},
    ],
    compute: ({hh, hc, Rf}) => {
      const Rs = [1 / hh, Rf * 1e-4, 1 / hc];
      const U = 1 / (Rs[0] + Rs[1] + Rs[2]);
      return {
        chartType: 'line',
        yLabel: 'U, W/m²K, against hot-side coefficient',
        series: series(30, 5000, 50, (x) => 1 / (1 / x + Rs[1] + Rs[2]), hh),
        sketch: sketch([
          bars(
            [
              {label: 'hot side', value: Rs[0] * U * 100, color: RED, text: `${r(Rs[0] * U * 100, 0)} %`},
              {label: 'fouling', value: Rs[1] * U * 100, color: AMBER, text: `${r(Rs[1] * U * 100, 0)} %`},
              {label: 'cold side', value: Rs[2] * U * 100, color: BLUE, text: `${r(Rs[2] * U * 100, 0)} %`},
            ],
            {max: 100, x: 140, w: 400, y: 30, gap: 56},
          ),
        ]),
        stats: [
          {label: 'U', value: `${r(U, 1)} W/m²K`},
          {label: 'U if clean', value: `${r(1 / (Rs[0] + Rs[2]), 1)} W/m²K`},
        ],
        note: 'Improving the side that is already good barely changes U.',
      };
    },
  },
  profile: {
    id: 'hb/ch052/profile',
    title: 'Parallel or counterflow',
    subtitle: 'Hot in at 100 °C, cold in at 20 °C; hot stream has the smaller capacity rate',
    formula: '$\\varepsilon = \\varepsilon(NTU,\\ C_{min}/C_{max})$',
    params: [
      {key: 'N', label: 'NTU', meaning: 'Thermal size UA/Cmin.', min: 0.2, max: 6, step: 0.1, default: 2},
      {key: 'C', label: 'Cmin/Cmax', meaning: '0 for a condenser or boiler; 1 for balanced flows.', min: 0, max: 1, step: 0.05, default: 0.8},
      {key: 'counter', label: 'counterflow (1) / parallel (0)', meaning: 'Flow arrangement.', min: 0, max: 1, step: 1, default: 1},
    ],
    compute: ({N, C, counter}) => {
      const e = eff(N, C, counter);
      const hotOut = 100 - e * 80;
      const coldOut = 20 + C * e * 80;
      // march along the length from the hot inlet
      const n = 60;
      let Th = 100;
      let Tc = counter ? coldOut : 20;
      const hot = [];
      const cold = [];
      for (let i = 0; i <= n; i++) {
        hot.push([50 + (i / n) * 380, 200 - Th * 1.8]);
        cold.push([50 + (i / n) * 380, 200 - Tc * 1.8]);
        const k = N / n;
        const d = Th - Tc;
        const f = Math.exp(-k * (counter ? 1 - C : 1 + C));
        const dNext = d * f;
        const span = Math.abs(1 - (counter ? C : -C)) < 1e-6 ? d * k : (d - dNext) / (counter ? 1 - C : 1 + C);
        Th -= span;
        Tc += counter ? -C * span : C * span;
      }
      return {
        chartType: 'line',
        yLabel: 'effectiveness against NTU',
        series: series(0.2, 6, 30, (x) => eff(x, C, counter), N),
        sketch: sketch([
          line(50, 200, 430, 200, GRAY, {w: 2}),
          poly(hot, RED, 5),
          poly(cold, BLUE, 5),
          t(240, 218, counter ? 'cold flows right to left' : 'both flow left to right', {z: 16, c: GRAY}),
          t(625, 60, `ε = ${r(e, 2)}`, {a: 'end', b: 1, z: 30, c: GREEN}),
          t(625, 105, `hot out ${r(hotOut, 0)} °C`, {a: 'end', z: 20, c: RED}),
          t(625, 140, `cold out ${r(coldOut, 0)} °C`, {a: 'end', z: 20, c: BLUE}),
        ]),
        stats: [
          {label: 'effectiveness', value: r(e, 3)},
          {label: 'hot / cold outlet', value: `${r(hotOut, 1)} / ${r(coldOut, 1)} °C`},
        ],
        note: 'The effectiveness relations are the standard ones for these two arrangements; the chapter refers to the literature for them.',
      };
    },
  },
};
