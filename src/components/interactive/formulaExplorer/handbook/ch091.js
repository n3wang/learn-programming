import {AMBER, BLUE, GRAY, GREEN, INK, circle, line, poly, r, series, sketch, t} from './lib';

const truck = (x, y, color) => [
  `<rect x="${x}" y="${y}" width="40" height="24" rx="4" fill="${color}"/>`,
  `<rect x="${x + 42}" y="${y + 8}" width="14" height="16" rx="3" fill="${INK}"/>`,
  circle(x + 10, y + 27, 5, INK),
  circle(x + 46, y + 27, 5, INK),
];

export default {
  trucks: {
    id: 'hb/ch091/trucks',
    title: 'How many truck loads?',
    subtitle: 'One week of residential collection',
    formula: '$n = 7 P g / (V \\rho)$',
    params: [
      {key: 'P', label: 'people', meaning: 'Served by the route system.', min: 2000, max: 50000, step: 1000, default: 10000},
      {key: 'g', label: 'generation (lb/person/day)', meaning: 'US range of cities 1.9 to 5.5.', min: 1.9, max: 5.5, step: 0.1, default: 3.3},
      {key: 'V', label: 'truck size (yd³)', meaning: '20 is common.', min: 9, max: 32, step: 1, default: 20},
    ],
    compute: ({P, g, V}) => {
      const load = V * 500;
      const n = Math.ceil((7 * P * g) / load);
      // One icon per ten loads keeps the picture readable.
      const icons = Math.min(40, Math.ceil(n / 10));
      const grid = Array.from({length: icons}, (_, i) => truck(50 + (i % 8) * 70, 20 + Math.floor(i / 8) * 34, AMBER)).flat();
      return {
        chartType: 'line',
        yLabel: 'loads per week against population',
        series: series(2000, 50000, 49, (v) => (7 * v * g) / load, P),
        sketch: sketch([...grid, t(320, 207, `${n} loads a week (each icon is up to 10)`, {b: 1, z: 17})]),
        stats: [
          {label: 'weight per week', value: `${r((7 * P * g) / 2000, 0)} tons`},
          {label: 'per load', value: `${r(load / 2000, 1)} tons`},
          {label: 'loads', value: `${n}`},
        ],
        note: 'Assumes 500 lb/yd³ in the truck and full loads.',
      };
    },
  },
  landfill: {
    id: 'hb/ch091/landfill',
    title: 'Landfill space used each year',
    subtitle: 'Waste compacted to 1000 lb/yd³, before soil cover',
    formula: '$V = 365 P g (1 - R) / \\rho$',
    params: [
      {key: 'P', label: 'people', meaning: 'Served.', min: 10000, max: 500000, step: 10000, default: 100000},
      {key: 'R', label: 'recycled or composted (%)', meaning: 'Diverted from burial.', min: 0, max: 70, step: 1, default: 30},
      {key: 'H', label: 'fill depth (ft)', meaning: 'Height of waste.', min: 10, max: 100, step: 5, default: 30},
    ],
    compute: ({P, R, H}) => {
      const g = 4.5;
      const yd3 = (365 * P * g * (1 - R / 100)) / 1000;
      const acres = yd3 / (H / 3) / 4840;
      const top = 180 - H * 1.3;
      const w = Math.min(520, 40 + acres * 18);
      const x0 = 320 - w / 2;
      return {
        chartType: 'line',
        yLabel: 'thousand yd³ a year against recycling rate',
        series: series(0, 70, 36, (v) => (365 * P * g * (1 - v / 100)) / 1e6, R),
        sketch: sketch([
          poly([[x0, 180], [x0 + 25, top], [x0 + w - 25, top], [x0 + w, 180]], INK, 3, '#d6b98c'),
          line(20, 180, 620, 180, GREEN, {w: 5}),
          t(320, top - 10, `${r(acres, 2)} acres a year`, {b: 1, z: 18}),
          t(320, 205, `${r(yd3 / 1000, 0)} thousand yd³`, {c: GRAY, z: 16}),
        ]),
        stats: [
          {label: 'volume a year', value: `${r(yd3, 0)} yd³`},
          {label: 'area a year', value: `${r(acres, 2)} acres`},
          {label: 'weight buried', value: `${r(yd3 / 2, 0)} tons`},
        ],
        note: 'Uses 4.5 lb per person per day. Soil cover adds volume on top of this.',
      };
    },
  },
};
