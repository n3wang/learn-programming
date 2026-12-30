import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, path, r, range, series, sketch, t} from './lib';

const nsOf = (rpm, Q, H) => ((rpm * Math.PI) / 30) * Math.sqrt(Q) / (2 * 9.81 * H) ** 0.75;

export default {
  select: {
    id: 'hb/ch073/select',
    title: 'Which turbine?',
    subtitle: 'Specific speed from speed, flow and head (η = 0.9 for power)',
    formula: '$N_s = \\omega\\sqrt{Q}/(2gH)^{3/4}$',
    params: [
      {key: 'H', label: 'net head (m)', meaning: 'Height of water available.', min: 5, max: 1500, step: 5, default: 100},
      {key: 'Q', label: 'flow (m³/s)', meaning: 'Through one unit.', min: 1, max: 300, step: 1, default: 50},
      {key: 'rpm', label: 'speed (rpm)', meaning: 'Set by the generator poles.', min: 75, max: 750, step: 25, default: 250},
    ],
    compute: ({H, Q, rpm}) => {
      const ns = nsOf(rpm, Q, H);
      const P = (0.9 * 1000 * 9.81 * Q * H) / 1e6;
      const type = ns < 0.03 ? 'below the Pelton range' : ns <= 0.2 ? 'Pelton (several jets above 0.08)' : ns < 0.3 ? 'between impulse and Francis' : ns <= 2 ? 'Francis' : ns <= 2.5 ? 'Francis or propeller' : 'propeller or Kaplan';
      const px = (v) => 60 + ((Math.log10(v) + 2) / 3) * 520;
      const band = (lo, hi, y, c, label) =>
        `<rect x="${px(lo)}" y="${y}" width="${px(hi) - px(lo)}" height="30" rx="5" fill="${c}" opacity="0.35"/>` + t((px(lo) + px(hi)) / 2, y + 20, label, {c: INK, b: true});
      const clamped = Math.min(10, Math.max(0.01, ns));
      return {
        chartType: 'line',
        yLabel: 'specific speed against head, m',
        series: series(5, 1500, 40, (h) => nsOf(rpm, Q, h), H),
        sketch: sketch([
          band(0.03, 0.2, 40, AMBER, 'Pelton'),
          band(0.3, 2.5, 80, BLUE, 'Francis'),
          band(1.8, 6, 120, GREEN, 'Kaplan'),
          line(60, 175, 580, 175, GRAY, {w: 2}),
          ...[0.01, 0.1, 1, 10].map((v) => line(px(v), 170, px(v), 180, GRAY, {w: 2}) + t(px(v), 198, String(v), {c: GRAY})),
          line(px(clamped), 25, px(clamped), 175, RED, {w: 4}),
          t(320, 220, 'specific speed (log)', {c: GRAY}),
        ]),
        stats: [
          {label: 'Ns', value: r(ns, 3)},
          {label: 'suggests', value: type},
          {label: 'power', value: `${r(P, 1)} MW`},
        ],
        note: 'Band limits are approximate and overlap in practice.',
      };
    },
  },
  setting: {
    id: 'hb/ch073/setting',
    title: 'Setting above tailwater',
    subtitle: 'Vapour head neglected',
    formula: '$z = H_a - 0.26\\,N_s^{1.64} H$',
    params: [
      {key: 'ns', label: 'specific speed', meaning: 'Higher is more cavitation prone.', min: 0.3, max: 2.5, step: 0.05, default: 0.9},
      {key: 'H', label: 'net head (m)', meaning: 'Across the unit.', min: 5, max: 100, step: 1, default: 40},
      {key: 'alt', label: 'site altitude (m)', meaning: 'Lowers atmospheric head.', min: 0, max: 3000, step: 100, default: 0},
    ],
    compute: ({ns, H, alt}) => {
      const Ha = 10.3 - (1.1 * alt) / 1000;
      const sig = 0.26 * ns ** 1.64;
      const z = Ha - sig * H;
      const water = 95;
      const y = Math.min(195, Math.max(25, water - z * 6));
      return {
        chartType: 'line',
        yLabel: 'allowable setting, m, against head',
        series: series(5, 100, 20, (h) => Ha - sig * h, H),
        sketch: sketch([
          `<rect x="60" y="${water}" width="520" height="110" fill="#bfdbfe" opacity="0.6"/>`,
          line(60, water, 580, water, BLUE, {w: 3}),
          t(90, water - 6, 'tailwater', {c: BLUE, a: 'start'}),
          line(320, water, 320, y, GRAY, {w: 2, dash: true}),
          `<circle cx="320" cy="${y}" r="20" fill="#f59e0b" stroke="${INK}" stroke-width="3"/>`,
          t(355, y + 5, `runner at z = ${r(z, 1)} m`, {c: INK, a: 'start', b: true}),
        ]),
        stats: [
          {label: 'σ required', value: r(sig, 3)},
          {label: 'atmospheric head', value: `${r(Ha, 2)} m`},
          {label: 'z allowable', value: `${r(z, 2)} m`},
        ],
        note: 'The drawing is clipped for very large submergence.',
      };
    },
  },
};
