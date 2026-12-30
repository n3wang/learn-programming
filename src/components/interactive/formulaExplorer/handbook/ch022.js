import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

export default {
  joint: {
    id: 'hb/ch022/joint',
    title: 'A preloaded bolted joint',
    subtitle: 'Preload 20 kN; raise the external load until the joint opens',
    formula: '$F_b = F_i + \\dfrac{k_b}{k_b+k_m}P$',
    params: [
      {key: 'P', label: 'P (kN)', meaning: 'External tensile load.', min: 0, max: 40, step: 1, default: 12},
      {key: 's', label: 'km / kb', meaning: 'Member stiffness over bolt stiffness.', min: 0.5, max: 8, step: 0.5, default: 3},
    ],
    compute: ({P, s}) => {
      const Fi = 20;
      const C = 1 / (1 + s);
      const sep = Fi / (1 - C);
      const bolt = (p) => (p < sep ? Fi + C * p : p);
      const clamp = (p) => Math.max(0, Fi - (1 - C) * p);
      const X = (p) => 70 + (p / 40) * 520;
      const Y = (f) => 200 - (f / 42) * 170;
      const pts = (fn) => Array.from({length: 161}, (_, i) => [X(i / 4), Y(fn(i / 4))]);
      return {
        chartType: 'line',
        yLabel: 'external load, kN; height is bolt force, kN',
        series: series(0, 40, 40, bolt, P),
        sketch: sketch([
          line(70, 200, 600, 200, GRAY, {w: 2}),
          line(70, 30, 70, 200, GRAY, {w: 2}),
          poly(pts(bolt), BLUE, 4),
          poly(pts(clamp), GREEN, 4),
          line(X(P), 30, X(P), 200, GRAY, {w: 1, dash: 1}),
          dot(X(P), Y(bolt(P)), BLUE, 8),
          dot(X(P), Y(clamp(P)), GREEN, 8),
          t(82, 24, `bolt ${r(bolt(P), 1)} kN`, {a: 'start', c: BLUE, b: 1, z: 21}),
          t(330, 24, `clamping ${r(clamp(P), 1)} kN`, {a: 'start', c: GREEN, b: 1, z: 21}),
          t(600, 224, P >= sep ? 'joint open' : `opens at ${r(sep, 1)} kN`, {a: 'end', c: P >= sep ? RED : GRAY, b: 1, z: 18}),
        ]),
        stats: [
          {label: 'bolt share of P', value: `${r(100 * C)} %`},
          {label: 'separation load', value: `${r(sep, 1)} kN`},
        ],
        note: 'Stiffer members flatten the bolt line: less load change reaches the bolt, but the clamp force falls faster.',
      };
    },
  },
  clutch: {
    id: 'hb/ch022/clutch',
    title: 'Disk clutch torque',
    subtitle: 'μ = 0.3, maximum pressure 1 MPa, outer diameter 200 mm, one surface',
    formula: '$T = 0.5\\,\\mu F_a D_m$',
    params: [{key: 'd', label: 'D1 (mm)', meaning: 'Inner diameter.', min: 20, max: 190, step: 5, default: 100}],
    compute: ({d}) => {
      const [mu, p, D] = [0.3, 1, 200];
      const wear = (a) => (0.5 * mu * (0.5 * Math.PI * p * a * (D - a)) * (0.5 * (a + D))) / 1000;
      const press = (a) => (0.5 * mu * ((Math.PI * p * (D * D - a * a)) / 4) * ((2 * (D ** 3 - a ** 3)) / (3 * (D * D - a * a)))) / 1000;
      const ro = 95;
      return {
        chartType: 'line',
        yLabel: 'inner diameter, mm; height is torque with uniform wear, N·m',
        series: series(20, 190, 34, wear, d),
        sketch: sketch([
          `<circle cx="140" cy="122" r="${ro}" fill="${AMBER}" stroke="${INK}" stroke-width="3"/>`,
          `<circle cx="140" cy="122" r="${((ro * d) / D).toFixed(1)}" fill="#fff" stroke="${INK}" stroke-width="3"/>`,
          t(290, 60, `uniform wear ${r(wear(d))} N·m`, {a: 'start', c: BLUE, b: 1, z: 22}),
          t(290, 100, `uniform pressure ${r(press(d))} N·m`, {a: 'start', c: GREEN, b: 1, z: 22}),
          t(290, 150, `D1 / D2 = ${r(d / D, 2)}`, {a: 'start', z: 19}),
        ]),
        stats: [
          {label: 'T (wear)', value: `${r(wear(d))} N·m`},
          {label: 'T (pressure)', value: `${r(press(d))} N·m`},
        ],
        note: 'Under uniform wear the torque peaks near D1/D2 = 0.58: a bigger hole loses area, a smaller one forces the pressure down.',
      };
    },
  },
};
