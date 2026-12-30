import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, path, r, range, series, sketch, t} from './lib';

const gilliland = (Nmin, Rmin, R) => {
  const Y = 0.75 * (1 - ((R - Rmin) / (R + 1)) ** 0.567);
  return (Nmin + Y) / (1 - Y);
};

const XD = 0.95;
const XB = 0.05;
const Z = 0.5;

// McCabe–Thiele for a saturated-liquid binary feed with constant alpha.
function step(alpha, R) {
  const eq = (y) => y / (alpha - (alpha - 1) * y);
  const rect = (x) => (R / (R + 1)) * x + XD / (R + 1);
  const yq = rect(Z);
  const strip = (x) => XB + ((yq - XB) / (Z - XB)) * (x - XB);
  const pts = [[XD, XD]];
  let y = XD;
  let n = 0;
  while (n < 80) {
    const x = eq(y);
    pts.push([x, y]);
    n += 1;
    if (x <= XB) return {n, pts, yq};
    y = x > Z ? rect(x) : strip(x);
    pts.push([x, y]);
  }
  return {n: null, pts, yq};
}

export default {
  gilliland: {
    id: 'hb/ch058/gilliland',
    title: 'Stages against reflux',
    subtitle: 'Theoretical stages from the correlation',
    formula: '$\\dfrac{N_t-N_{min}}{N_t+1} = 0.75-0.75\\left(\\dfrac{R-R_{min}}{R+1}\\right)^{0.567}$',
    params: [
      {key: 'Nmin', label: 'minimum stages', meaning: 'At total reflux.', min: 5, max: 40, step: 1, default: 28},
      {key: 'Rmin', label: 'minimum reflux', meaning: 'At infinite stages.', min: 0.5, max: 6, step: 0.1, default: 4.9},
      {key: 'k', label: 'R / Rmin', meaning: 'About 1.3 is often economic.', min: 1.05, max: 3, step: 0.05, default: 1.3},
    ],
    compute: ({Nmin, Rmin, k}) => {
      const N = gilliland(Nmin, Rmin, k * Rmin);
      const px = (x) => 70 + ((x - 1) / 2) * 500;
      const py = (v) => 200 - (Math.min(v, 4 * Nmin) / (4 * Nmin)) * 180;
      const curve = range(1.02, 3, 0.03).map((x, i) => `${i ? 'L' : 'M'}${px(x)} ${py(gilliland(Nmin, Rmin, x * Rmin))}`).join(' ');
      return {
        chartType: 'line',
        yLabel: 'theoretical stages against R / Rmin',
        series: series(1.05, 3, 40, (x) => gilliland(Nmin, Rmin, x * Rmin), k),
        sketch: sketch([
          line(70, 20, 70, 200, GRAY, {w: 2}),
          line(70, 200, 570, 200, GRAY, {w: 2}),
          line(70, py(Nmin), 570, py(Nmin), GREEN, {w: 2, dash: true}),
          t(575, py(Nmin), 'Nmin', {c: GREEN}),
          path(curve, 'none', BLUE, 3),
          `<circle cx="${px(k)}" cy="${py(N)}" r="8" fill="${RED}"/>`,
          t(px(k) + 14, py(N) - 10, `${r(N, 0)} stages`, {c: INK, b: true}),
          t(320, 220, 'R / Rmin', {a: 'middle', c: GRAY}),
        ]),
        stats: [
          {label: 'reflux ratio', value: r(k * Rmin, 2)},
          {label: 'theoretical stages', value: r(N, 1)},
        ],
        note: 'Near Rmin the column grows without limit; far above it, heat is wasted.',
      };
    },
  },
  mccabe: {
    id: 'hb/ch058/mccabe',
    title: 'McCabe–Thiele stepping',
    subtitle: 'Binary mixture: feed 0.50 liquid, distillate 0.95, bottoms 0.05',
    formula: '$y = \\dfrac{\\alpha x}{1+(\\alpha-1)x},\\quad y = \\dfrac{R}{R+1}x + \\dfrac{x_D}{R+1}$',
    params: [
      {key: 'alpha', label: 'relative volatility', meaning: 'Higher is easier.', min: 1.2, max: 5, step: 0.1, default: 2.5},
      {key: 'R', label: 'reflux ratio', meaning: 'Reflux divided by distillate.', min: 0.5, max: 12, step: 0.1, default: 2},
    ],
    compute: ({alpha, R}) => {
      const s = step(alpha, R);
      const yf = (alpha * Z) / (1 + (alpha - 1) * Z);
      const Rmin = (XD - yf) / (yf - Z);
      const n = R > Rmin ? s.n : null;
      const px = (x) => 90 + x * 215;
      const py = (y) => 220 - y * 210;
      const d = (pts) => pts.map(([a, b], i) => `${i ? 'L' : 'M'}${px(a)} ${py(b)}`).join(' ');
      const eqc = range(0, 1, 0.025).map((x) => [x, (alpha * x) / (1 + (alpha - 1) * x)]);
      return {
        chartType: 'line',
        yLabel: 'stages needed against reflux ratio',
        series: series(Math.max(0.5, Rmin * 1.05), 12, 40, (x) => step(alpha, x).n || 80, R),
        sketch: sketch([
          path(`M${px(0)} ${py(1)} V${py(0)} H${px(1)}`, 'none', GRAY, 2),
          line(px(0), py(0), px(1), py(1), GRAY, {w: 1, dash: true}),
          path(d(eqc), 'none', INK, 3),
          ...(R > Rmin ? [path(d([[XB, XB], [Z, s.yq], [XD, XD]]), 'none', BLUE, 3), path(d(s.pts), 'none', RED, 2)] : []),
          t(360, 80, n ? `${n} stages` : 'pinched: R ≤ Rmin', {c: n ? RED : AMBER, b: true, z: 24}),
          t(360, 120, `Rmin = ${r(Rmin, 2)}`, {c: INK}),
          t(360, 155, 'black: equilibrium', {c: INK}),
          t(360, 180, 'blue: operating lines', {c: BLUE}),
        ]),
        stats: [
          {label: 'theoretical stages', value: n ? String(n) : '∞'},
          {label: 'minimum reflux', value: r(Rmin, 2)},
        ],
        note: 'Not from the chapter. Assumes constant α and molar flows; the last stage is the reboiler.',
      };
    },
  },
};
