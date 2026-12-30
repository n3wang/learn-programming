import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, line, path, r, range, series, sketch, t} from './lib';

const iv = (G, T) => {
  const Vt = 1.3;
  const k = 1 - 0.0043 * (T - 25);
  const I0 = 6.4 / (Math.exp(21.5 / Vt) - 1);
  const Isc = (6.4 * G) / 1000;
  const Voc = Vt * Math.log(Isc / I0 + 1) * k;
  const I = (v) => Math.max(0, Isc - I0 * (Math.exp(v / k / Vt) - 1));
  let best = {p: 0, v: 0};
  for (let v = 0; v <= Voc; v += 0.05) if (v * I(v) > best.p) best = {p: v * I(v), v};
  return {Isc, Voc, I, best};
};

const PLANTS = [
  {name: 'trough', suns: 75, eff: 12, color: BLUE},
  {name: 'power tower', suns: 800, eff: 16.5, color: AMBER},
  {name: 'dish–Stirling', suns: 3000, eff: 23, color: GREEN},
];

export default {
  compare: {
    id: 'hb/ch067/compare',
    title: 'Land needed by each concentrator',
    subtitle: 'Mirror area for an annual output, at 2000 kWh/m² of direct sun per year',
    formula: '$A = \\dfrac{E}{\\eta\\,H}$',
    params: [{key: 'E', label: 'annual output (GWh)', meaning: 'Electricity per year.', min: 10, max: 500, step: 10, default: 100}],
    compute: ({E}) => {
      const area = (eff) => (E * 1e6) / ((eff / 100) * 2000) / 1e4;
      return {
        chartType: 'line',
        yLabel: 'trough mirror area, hectares, against GWh per year',
        series: series(10, 500, 49, (x) => (x * 1e6) / (0.12 * 2000) / 1e4, E),
        sketch: sketch([
          bars(
            PLANTS.map((p) => ({label: p.name, value: area(p.eff), color: p.color, text: `${r(area(p.eff), 0)} ha`})),
            {max: area(12), x: 150, w: 370, y: 30, gap: 58},
          ),
        ]),
        stats: PLANTS.map((p) => ({label: `${p.name} mirrors`, value: `${r(area(p.eff), 0)} ha`})),
        note: 'Higher efficiency means less collector for the same energy. Land between mirrors is extra.',
      };
    },
  },
  iv: {
    id: 'hb/ch067/iv',
    title: 'PV module curve',
    subtitle: 'A model 36-cell silicon module',
    formula: '$I = I_{SC} - I_0\\left(e^{V/V_T}-1\\right),\\quad I_{SC}\\propto G$',
    params: [
      {key: 'G', label: 'irradiance G (W/m²)', meaning: '1000 is one sun.', min: 100, max: 1000, step: 50, default: 1000},
      {key: 'T', label: 'cell temperature (°C)', meaning: 'Hot cells lose voltage.', min: 0, max: 70, step: 5, default: 25},
    ],
    compute: ({G, T}) => {
      const m = iv(G, T);
      const px = (v) => 70 + (v / 25) * 500;
      const py = (i) => 195 - (i / 7) * 175;
      const d = range(0, m.Voc, m.Voc / 150).map((v, n) => `${n ? 'L' : 'M'}${px(v)} ${py(m.I(v))}`).join(' ');
      return {
        chartType: 'line',
        yLabel: 'power, W, against voltage, V',
        series: series(0, 25, 50, (v) => v * m.I(v), m.best.v),
        sketch: sketch([
          line(70, 15, 70, 195, GRAY, {w: 2}),
          line(70, 195, 570, 195, GRAY, {w: 2}),
          path(`${d} L${px(m.Voc)} 195`, 'none', BLUE, 4),
          `<rect x="70" y="${py(m.I(m.best.v))}" width="${px(m.best.v) - 70}" height="${195 - py(m.I(m.best.v))}" fill="#dcfce7" opacity="0.6"/>`,
          `<circle cx="${px(m.best.v)}" cy="${py(m.I(m.best.v))}" r="7" fill="${RED}"/>`,
          t(575, 30, `Pmax ${r(m.best.p, 0)} W`, {c: INK, b: true, a: 'end'}),
          t(320, 218, 'voltage, 0 to 25 V (current up)', {c: GRAY}),
        ]),
        stats: [
          {label: 'Isc', value: `${r(m.Isc, 2)} A`},
          {label: 'Voc', value: `${r(m.Voc, 1)} V`},
          {label: 'maximum power point', value: `${r(m.best.v, 1)} V, ${r(m.best.p, 0)} W`},
        ],
        note: 'Halving the light halves the current but barely moves the voltage.',
      };
    },
  },
};
