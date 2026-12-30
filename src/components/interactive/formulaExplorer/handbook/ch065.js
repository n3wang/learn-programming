import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, line, path, r, range, series, sketch, t} from './lib';

const chart = (fn, min, max, mark, top, labels) => {
  const px = (x) => 70 + ((x - min) / (max - min)) * 500;
  const py = (v) => 195 - (v / top) * 175;
  const d = range(min, max, (max - min) / 100).map((x, i) => `${i ? 'L' : 'M'}${px(x)} ${py(fn(x))}`).join(' ');
  return sketch([
    line(70, 15, 70, 195, GRAY, {w: 2}),
    line(70, 195, 570, 195, GRAY, {w: 2}),
    path(d, 'none', BLUE, 4),
    line(px(mark), 195, px(mark), py(fn(mark)), RED, {w: 2, dash: true}),
    `<circle cx="${px(mark)}" cy="${py(fn(mark))}" r="7" fill="${RED}"/>`,
    ...labels,
  ]);
};

const loss = (r_, S, C, dP) => (100 * r_ * (C / S)) / (1 + r_ - (C + dP) / S);
const factor = (V, dM, T) => ((dM * V * V) / (2 * 8.314 * T)) ** 2;
const energy = (Ci, Coc, Cod) => {
  const a = Ci / Coc;
  const b = Ci / Cod;
  return (2 * 8.314 * 298 * (Ci - Cod) * (Math.log(a) / (a - 1) - Math.log(b) / (b - 1))) / 1000;
};

export default {
  sublime: {
    id: 'hb/ch065/sublime',
    title: 'Loss from a sublimation condenser',
    subtitle: 'Sublimer vapour pressure fixed at 1000 Pa, no pressure drop',
    formula: '$\\text{loss} = \\dfrac{r P_C/P_S}{(1+r)-(P_C+\\Delta P)/P_S}$',
    params: [
      {key: 'C', label: 'condenser vapour pressure (Pa)', meaning: 'Colder condenser, lower value.', min: 5, max: 200, step: 5, default: 50},
      {key: 'q', label: 'inert ratio r', meaning: 'Moles of inert per mole sublimed.', min: 0.2, max: 10, step: 0.2, default: 2},
    ],
    compute: ({C, q}) => ({
      chartType: 'line',
      yLabel: 'percent loss against inert ratio',
      series: series(0.2, 10, 49, (x) => loss(x, 1000, C, 0), q),
      sketch: chart((x) => loss(x, 1000, C, 0), 0.2, 10, q, 25, [
        t(575, 30, `loss ${r(loss(q, 1000, C, 0), 2)} %`, {c: INK, b: true, a: 'end'}),
        t(320, 218, 'inert ratio r, 0.2 to 10', {c: GRAY}),
      ]),
      stats: [
        {label: 'loss per pass', value: `${r(loss(q, 1000, C, 0), 2)} %`},
        {label: 'yield, no recycle', value: `${r(100 - loss(q, 1000, C, 0), 2)} %`},
      ],
      note: 'A colder condenser and less inert gas both cut the loss.',
    }),
  },
  centrifuge: {
    id: 'hb/ch065/centrifuge',
    title: 'Speed is everything in a gas centrifuge',
    subtitle: 'UF₆ isotopes, 320 K, relative to a 400 m/s rotor',
    formula: '$\\Delta U \\propto \\left(\\dfrac{\\Delta M V^2}{2RT}\\right)^2$',
    params: [
      {key: 'V', label: 'peripheral speed (m/s)', meaning: 'Limited by rotor strength.', min: 250, max: 700, step: 10, default: 500},
      {key: 'dM', label: 'mass difference (g/mol)', meaning: '3 for uranium 235/238.', min: 1, max: 4, step: 0.5, default: 3},
    ],
    compute: ({V, dM}) => {
      const rel = factor(V, dM / 1000, 320) / factor(400, 0.003, 320);
      const curveAt = (v) => factor(v, dM / 1000, 320) / factor(400, 0.003, 320);
      return {
        chartType: 'line',
        yLabel: 'relative capacity against speed, m/s',
        series: series(250, 700, 45, curveAt, V),
        sketch: chart(curveAt, 250, 700, V, 17, [
          t(85, 40, `${r(rel, 2)} × baseline`, {c: INK, b: true, a: 'start'}),
          t(320, 218, 'speed, 250 to 700 m/s', {c: GRAY}),
        ]),
        stats: [
          {label: 'relative capacity', value: r(rel, 2)},
          {label: 'ΔM V² / 2RT', value: r(Math.sqrt(factor(V, dM / 1000, 320)), 4)},
        ],
        note: 'Capacity goes as the fourth power of speed and the square of the mass difference.',
      };
    },
  },
  energy: {
    id: 'hb/ch065/energy',
    title: 'Least energy to desalt',
    subtitle: 'NaCl at 25 °C, concentrate leaves at twice the feed',
    formula: '$U = 2RT(C_i-C_{od})\\left[\\dfrac{\\ln a}{a-1}-\\dfrac{\\ln b}{b-1}\\right]$',
    params: [
      {key: 'Ci', label: 'feed (mol/m³)', meaning: 'Seawater is about 600.', min: 20, max: 600, step: 20, default: 100},
      {key: 'rec', label: 'salt removal (%)', meaning: 'Sets the dilute outlet.', min: 50, max: 99, step: 1, default: 90},
    ],
    compute: ({Ci, rec}) => {
      const U = (c) => energy(c, 2 * c, c * (1 - rec / 100));
      return {
        chartType: 'line',
        yLabel: 'kJ per m³ of dilute, against feed concentration',
        series: series(20, 600, 29, U, Ci),
        sketch: chart(U, 20, 600, Ci, 4500, [
          t(85, 40, `${r(U(Ci), 0)} kJ/m³`, {c: INK, b: true, a: 'start'}),
          t(320, 218, 'feed concentration, 20 to 600 mol/m³', {c: GRAY}),
        ]),
        stats: [
          {label: 'minimum', value: `${r(U(Ci), 0)} kJ/m³`},
          {label: 'likely real use', value: `${r((U(Ci) * 10) / 3600, 1)} to ${r((U(Ci) * 20) / 3600, 1)} kWh/m³`},
        ],
        note: 'Energy rises almost in proportion to the salt removed.',
      };
    },
  },
};
