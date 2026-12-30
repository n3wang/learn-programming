/**
 * Mechanics-of-materials formula explorers. Like the statics ones, each returns
 * a `sketch` drawn with the quiz diagram kit (640 x 250) beside the chart.
 */
import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, curve, dot, line, renderDiagram, t} from '@site/src/data/quizDiagrams/kit';
import {circle, fixedWall, path, pin, roller} from '@site/src/data/quizDiagrams/mechanics/common';

const r1 = (n) => +n.toFixed(1);
const sketch = (parts) => renderDiagram({draw: () => parts}, false);
const range = (from, to, step) =>
  Array.from({length: Math.round((to - from) / step) + 1}, (_, i) => +(from + i * step).toFixed(4));
/** An arrow that disappears instead of drawing a stray head when too short. */
const force = (x1, y1, x2, y2, color, w = 4) =>
  Math.hypot(x2 - x1, y2 - y1) < 6 ? '' : arrow(r1(x1), r1(y1), r1(x2), r1(y2), color, {w});

export const MECHANICS_PRESETS = {
  mechFrame: {
    id: 'mechFrame',
    title: 'Reactions of the frame in Figure 4.6',
    subtitle: 'Change the two loads and read the four reactions',
    formula: '$R_{Ay} = \\dfrac{P}{2}, \\; R_{Cx} = 15w, \\; M_C = -15w(7.5)$',
    params: [
      {key: 'p', label: 'P (kip)', meaning: 'Load at the middle of AB.', min: 0, max: 40, step: 2, default: 20},
      {key: 'w', label: 'w (kip/ft)', meaning: 'Load on the 15 ft vertical member.', min: 0, max: 5, step: 0.5, default: 2},
    ],
    compute: ({p, w}) => {
      const mc = -15 * w * 7.5;
      const [ax, by, cx, cy, dy] = [170, 90, 330, 220, 50];
      return {
        chartType: 'line',
        yLabel: 'side load w, 0 to 5 kip/ft; height is the size of M_C in kip·ft',
        series: range(0, 5, 0.5).map((v) => ({x: v, y: 15 * v * 7.5, highlight: v === w})),
        sketch: sketch([
          line(ax, by, cx, by, GRAY, {w: 12}),
          line(cx, dy, cx, cy, GRAY, {w: 12}),
          pin(ax, by + 6),
          dot(cx, by, INK, 8),
          line(cx - 30, cy + 4, cx + 30, cy + 4, INK, {w: 5}),
          p ? force((ax + cx) / 2, by - 30 - p, (ax + cx) / 2, by - 8, BLUE, 5) : '',
          t((ax + cx) / 2 - 12, 34, `P = ${p}`, {a: 'end', c: BLUE, b: 1, z: 17}),
          w ? range(dy + 6, cy - 14, 24).map((y) => force(cx + 14 + w * 14, y, cx + 10, y, AMBER, 2)).join('') : '',
          t(cx + 24 + w * 14, 70, `w = ${w}`, {a: 'start', c: AMBER, b: 1, z: 17}),
          t(ax - 24, 130, `R_Ay ${(p / 2).toFixed(0)}`, {a: 'end', c: GREEN, b: 1, z: 18}),
          t(470, 150, `R_Cx = ${(15 * w).toFixed(1)}`, {a: 'start', c: RED, b: 1, z: 18}),
          t(470, 180, `R_Cy = ${(p / 2).toFixed(0)}`, {a: 'start', c: RED, b: 1, z: 18}),
          t(470, 210, `M_C = ${(mc + 0).toFixed(1)}`, {a: 'start', c: RED, b: 1, z: 18}),
          t(ax, by + 56, 'A', {b: 1}),
          t(cx - 18, by - 10, 'B', {b: 1}),
          t(cx - 42, cy, 'C', {b: 1}),
          t(cx - 18, dy + 6, 'D', {b: 1}),
        ]),
        stats: [
          {label: 'R_Ay = R_Cy', value: `${(p / 2).toFixed(1)} kip`},
          {label: 'R_Cx', value: `${(15 * w).toFixed(1)} kip`},
          {label: 'M_C', value: `${(mc + 0).toFixed(1)} kip·ft`},
        ],
        note: 'P never reaches the fixed end’s moment: its force goes into CBD at B, on the line through C.',
      };
    },
  },
  mechFlexure: {
    id: 'mechFlexure',
    title: 'Bending stress in a rectangular beam',
    subtitle: 'Depth helps far more than width',
    formula: '$\\sigma_{max} = \\dfrac{M}{S} = \\dfrac{6M}{b h^2}$',
    params: [
      {key: 'm', label: 'M (kN·m)', meaning: 'Bending moment at the section.', min: 1, max: 20, step: 1, default: 5},
      {key: 'b', label: 'b (mm)', meaning: 'Width of the section.', min: 30, max: 150, step: 10, default: 60},
      {key: 'h', label: 'h (mm)', meaning: 'Depth, in the direction of bending.', min: 60, max: 240, step: 10, default: 120},
    ],
    compute: ({m, b, h}) => {
      const smax = (depth) => (6 * m * 1e6) / (b * depth * depth);
      const s = smax(h);
      const [sx, sy, hpx, wpx] = [200, 125, h * 0.82, b * 0.82];
      const reach = Math.min(170, 14 + s * 0.6);
      return {
        chartType: 'line',
        yLabel: 'depth h, 60 to 240 mm; height is the maximum stress in MPa',
        series: range(60, 240, 10).map((v) => ({x: v, y: smax(v), highlight: v === h})),
        sketch: sketch([
          box(r1(sx - wpx / 2), r1(sy - hpx / 2), r1(wpx), r1(hpx), '', 'info'),
          line(30, sy, 560, sy, GRAY, {w: 2, d: 1}),
          line(450, r1(sy - hpx / 2), 450, r1(sy + hpx / 2), INK, {w: 3}),
          line(r1(450 - reach), r1(sy - hpx / 2), r1(450 + reach), r1(sy + hpx / 2), RED, {w: 3}),
          force(450, r1(sy - hpx / 2), 450 - reach, r1(sy - hpx / 2), BLUE, 3),
          force(450, r1(sy + hpx / 2), 450 + reach, r1(sy + hpx / 2), RED, 3),
          t(628, 30, `σ max = ${s.toFixed(1)} MPa`, {a: 'end', c: RED, b: 1, z: 20}),
          t(30, 30, 'compression', {a: 'start', c: BLUE, z: 15}),
          t(30, 236, 'tension', {a: 'start', c: RED, z: 15}),
        ]),
        stats: [
          {label: 'I', value: `${((b * h ** 3) / 12 / 1e6).toFixed(2)} ×10⁶ mm⁴`},
          {label: 'S', value: `${((b * h * h) / 6 / 1e3).toFixed(1)} ×10³ mm³`},
          {label: 'σ max', value: `${s.toFixed(1)} MPa`},
        ],
        note: 'Stress falls with the square of the depth but only in proportion to the width: stand a plank on edge.',
      };
    },
  },
  mechWebShear: {
    id: 'mechWebShear',
    title: 'Shear over the web of an I-beam',
    subtitle: 'Flange width b = 100 mm, depth h = 200 mm, web depth h₁ = 176 mm',
    formula: '$\\tau = \\dfrac{V}{8It}\\left[b(h^2-h_1^2) + t(h_1^2-4y_1^2)\\right]$',
    params: [
      {key: 'v', label: 'V (kN)', meaning: 'Shear force at the section.', min: 10, max: 200, step: 10, default: 80},
      {key: 't', label: 't (mm)', meaning: 'Web thickness.', min: 4, max: 20, step: 1, default: 7},
    ],
    compute: ({v, t: tw}) => {
      const [b, h, h1] = [100, 200, 176];
      const I = (b * h ** 3 - b * h1 ** 3 + tw * h1 ** 3) / 12;
      const at = (y) => ((v * 1000) / (8 * I * tw)) * (b * (h * h - h1 * h1) + tw * (h1 * h1 - 4 * y * y));
      const tmax = at(0);
      const tmin = at(h1 / 2);
      const ave = (v * 1000) / (tw * h1);
      const webShare = (tw * h1 * (tmin + (2 / 3) * (tmax - tmin))) / (v * 1000);
      const [cx, cy, s] = [150, 125, 1.1];
      const x0 = 330;
      const k = 190 / tmax;
      const top = cy - (h1 / 2) * s;
      const bot = cy + (h1 / 2) * s;
      return {
        chartType: 'line',
        yLabel: 'height y₁ in the web from the neutral axis, mm; value is τ in MPa',
        series: range(-88, 88, 11).map((y) => ({x: y, y: at(y), highlight: y === 0})),
        sketch: sketch([
          path(`M${cx - 55} ${cy - 110}h110v${13}h${-(55 - (tw * s) / 2)}v${h1 * s}h${55 - (tw * s) / 2}v13h-110v-13h${55 - (tw * s) / 2}v${-h1 * s}h${-(55 - (tw * s) / 2)}z`, '#dbeafe', BLUE, 2),
          line(x0, r1(top), x0, r1(bot), INK, {w: 3}),
          path(`M${x0} ${r1(top)}L${r1(x0 + tmin * k)} ${r1(top)}Q${r1(x0 + (2 * tmax - tmin) * k)} ${cy} ${r1(x0 + tmin * k)} ${r1(bot)}L${x0} ${r1(bot)}Z`, '#fee2e2', RED, 2),
          line(r1(x0 + ave * k), r1(top - 8), r1(x0 + ave * k), r1(bot + 8), GREEN, {w: 2, d: 1}),
          t(x0 + 8, cy + 5, `max ${tmax.toFixed(1)}`, {a: 'start', c: RED, b: 1, z: 18}),
          t(x0 + 8, r1(top + 18), `min ${tmin.toFixed(1)}`, {a: 'start', c: RED, z: 15}),
          t(628, 244, `average V/(t h₁) = ${ave.toFixed(1)} MPa`, {a: 'end', c: GREEN, b: 1, z: 15}),
        ]),
        stats: [
          {label: 'τ max / τ min', value: `${tmax.toFixed(1)} / ${tmin.toFixed(1)} MPa`},
          {label: 'V/(t h₁)', value: `${ave.toFixed(1)} MPa (${((ave / tmax - 1) * 100).toFixed(0)} %)`},
          {label: 'Carried by the web', value: `${(webShare * 100).toFixed(0)} %`},
        ],
        note: 'Green dashed: the design shortcut V/(t h₁). The thinner the web, the higher the stress, roughly in inverse proportion.',
      };
    },
  },
  mechShearMoment: {
    id: 'mechShearMoment',
    title: 'Shear and moment of a simple beam',
    subtitle: 'A 6 m span with one point load and a uniform load',
    formula: '$\\dfrac{dV}{dx} = w, \\quad \\dfrac{dM}{dx} = V$',
    params: [
      {key: 'p', label: 'P (kN)', meaning: 'Downward point load.', min: 0, max: 20, step: 1, default: 12},
      {key: 'a', label: 'a (m)', meaning: 'Its distance from the left support.', min: 0.5, max: 5.5, step: 0.5, default: 4},
      {key: 'w', label: 'w (kN/m)', meaning: 'Uniform downward load over the span.', min: 0, max: 8, step: 0.5, default: 2},
    ],
    compute: ({p, a, w}) => {
      const L = 6;
      const ra = (p * (L - a)) / L + (w * L) / 2;
      const rb = p + w * L - ra;
      const V = (x) => ra - w * x - (x > a ? p : 0);
      const M = (x) => ra * x - (w * x * x) / 2 - p * Math.max(0, x - a);
      let xm = a;
      if (w > 0 && ra - w * a < 0) xm = ra / w;
      else if (w > 0 && ra - w * a - p > 0) xm = (ra - p) / w;
      const mm = M(xm);
      const X = (x) => r1(70 + x * 80);
      const vmax = Math.max(ra, rb, 1e-9);
      const Vy = (v) => r1(120 - (v / vmax) * 36);
      const My = (m) => r1(236 - (m / Math.max(mm, 1)) * 54);
      const pts = range(0, L, 0.25);
      const shear = `M${X(0)} 120L${X(0)} ${Vy(ra)}L${X(a)} ${Vy(V(a))}L${X(a)} ${Vy(V(a) - p)}L${X(L)} ${Vy(-rb)}L${X(L)} 120Z`;
      const moment = `M${pts.concat([a, xm]).sort((u, v) => u - v).map((x) => `${X(x)} ${My(M(x))}`).join('L')}Z`;
      return {
        chartType: 'line',
        yLabel: 'position x along the beam, m; height is the bending moment in kN·m',
        series: pts.map((x) => ({x, y: M(x), highlight: Math.abs(x - xm) < 0.126})),
        sketch: sketch([
          box(X(0), 40, 480, 10, '', 'gray'),
          pin(X(0), 50),
          roller(X(L), 50),
          w ? range(0, L, 0.5).map((x) => force(X(x), 40 - 4 - w * 2, X(x), 39, AMBER, 2)).join('') : '',
          p ? force(X(a), 2, X(a), 38, INK, 5) : '',
          p ? t(X(a) + 8, 16, `${p} kN`, {a: 'start', b: 1, z: 15}) : '',
          path(shear, '#dbeafe', BLUE, 2),
          line(X(0), 120, X(L), 120, GRAY, {w: 1}),
          path(moment, '#dcfce7', GREEN, 2),
          line(X(xm), 80, X(xm), My(mm), RED, {w: 2, d: 1}),
          t(40, 126, 'V', {c: BLUE, b: 1}),
          t(40, 222, 'M', {c: GREEN, b: 1}),
          t(628, 105, `${vmax.toFixed(1)} kN`, {a: 'end', c: BLUE, z: 15}),
          t(628, 200, `max ${mm.toFixed(1)}`, {a: 'end', c: RED, b: 1, z: 17}),
        ]),
        stats: [
          {label: 'Reactions', value: `${ra.toFixed(1)} / ${rb.toFixed(1)} kN`},
          {label: 'Max moment', value: `${mm.toFixed(2)} kN·m`},
          {label: 'at x', value: `${xm.toFixed(2)} m`},
        ],
        note: 'The red dashed line drops from where the shear passes through zero to the top of the moment diagram.',
      };
    },
  },
  mechColumn: {
    id: 'mechColumn',
    title: 'Buckling of a steel column',
    subtitle: 'E = 200 GPa, yield 250 MPa',
    formula: '$\\sigma_{cr} = \\dfrac{\\pi^2 E}{(K L / r)^2}$',
    params: [
      {key: 'ends', label: 'Ends (1–4)', meaning: '1 fixed-fixed, 2 fixed-pinned, 3 pinned-pinned, 4 fixed-free.', min: 1, max: 4, step: 1, default: 3},
      {key: 'len', label: 'L (m)', meaning: 'Physical length.', min: 0.5, max: 4, step: 0.25, default: 1.5},
      {key: 'r', label: 'r (mm)', meaning: 'Radius of gyration about the buckling axis.', min: 5, max: 40, step: 1, default: 10},
    ],
    compute: ({ends, len, r}) => {
      const [name, k] = [['fixed-fixed', 0.5], ['fixed-pinned', 0.7], ['pinned-pinned', 1], ['fixed-free', 2]][ends - 1];
      const slender = (k * len * 1000) / r;
      const euler = (l) => (Math.PI ** 2 * 200000) / (l * l);
      const s = Math.min(250, euler(slender));
      const [x, top, bot] = [110, 56, 206];
      const bent = [
        `M${x} ${bot}C${x} 170 ${x - 40} 170 ${x - 40} 131C${x - 40} 92 ${x} 92 ${x} ${top}`,
        `M${x} ${bot}C${x} 170 ${x - 44} 145 ${x - 40} 112C${x - 36} 85 ${x - 16} 72 ${x} ${top}`,
        `M${x} ${bot}Q${x - 80} 131 ${x} ${top}`,
        `M${x} ${bot}C${x} 150 ${x - 14} 100 ${x - 52} ${top + 4}`,
      ][ends - 1];
      const loadX = ends === 4 ? x - 52 : x;
      const px = (l) => 250 + Math.min(l, 400) * 0.92;
      const py = (v) => 210 - (Math.min(v, 250) / 250) * 160;
      const curvePts = range(90, 400, 10).map((l) => `${r1(px(l))} ${r1(py(euler(l)))}`);
      return {
        chartType: 'line',
        yLabel: 'length L, 0.5 to 4 m; height is the failure stress in MPa',
        series: range(0.5, 4, 0.25).map((v) => ({x: v, y: Math.min(250, euler((k * v * 1000) / r)), highlight: v === len})),
        sketch: sketch([
          path(bent, 'none', BLUE, 6),
          force(loadX, top - 36, loadX, top - 6, INK, 4),
          box(x - 34, bot + 2, 68, 12, '', 'gray'),
          ends === 1 ? box(x - 34, top - 14, 68, 12, '', 'gray') : '',
          ends === 2 || ends === 3 ? circle(x, top, 7, '#fff', INK, 3) : '',
          ends === 3 ? circle(x, bot, 7, '#fff', INK, 3) : '',
          t(x, 244, name, {b: 1, z: 17}),
          line(250, 210, 626, 210, GRAY, {w: 2}),
          line(250, 40, 250, 210, GRAY, {w: 2}),
          line(250, py(250), r1(px(Math.PI * Math.sqrt(800))), py(250), AMBER, {w: 3}),
          path(`M${curvePts.join('L')}`, 'none', GREEN, 3),
          dot(r1(px(slender)), r1(py(s)), RED, 9),
          t(626, 232, 'L_eff / r', {a: 'end', c: GRAY, z: 15}),
          t(260, 36, 'stress', {a: 'start', c: GRAY, z: 15}),
          t(626, 70, `σ = ${s.toFixed(0)} MPa`, {a: 'end', c: RED, b: 1, z: 22}),
        ]),
        stats: [
          {label: 'L_eff', value: `${(k * len).toFixed(2)} m`},
          {label: 'L_eff / r', value: slender.toFixed(0)},
          {label: 'Governs', value: euler(slender) < 250 ? 'Euler buckling' : 'yield (check intermediate formulas)'},
        ],
        note: 'The red dot sits on the yield line (amber) for stocky columns and slides down Euler’s curve (green) as they get slender.',
      };
    },
  },
  mechVessel: {
    id: 'mechVessel',
    title: 'Wall thickness of a vessel',
    subtitle: 'ASME formulas of Table 9.3, with D = 2R',
    formula: '$t_{cyl} = \\dfrac{PR}{SE - 0.6P}, \\quad t_{sph} = \\dfrac{PR}{2SE - 0.2P}$',
    params: [
      {key: 'p', label: 'P (psi)', meaning: 'Design pressure.', min: 100, max: 1500, step: 50, default: 700},
      {key: 'r', label: 'R (in)', meaning: 'Inside radius.', min: 12, max: 72, step: 6, default: 30},
      {key: 's', label: 'S (psi)', meaning: 'Allowable stress (Table 9.2).', min: 6500, max: 16600, step: 100, default: 16600},
      {key: 'e', label: 'E', meaning: 'Weld joint efficiency.', min: 0.6, max: 1, step: 0.05, default: 1},
    ],
    compute: ({p, r, s, e}) => {
      const cyl = (q) => (q * r) / (s * e - 0.6 * q);
      const tc = cyl(p);
      const th = (p * r) / (2 * s * e - 0.2 * p);
      const te = (p * 2 * r) / (2 * s * e - 0.2 * p);
      const rows = [
        ['cylinder', tc, BLUE],
        ['hemisphere', th, GREEN],
        ['2:1 ellipsoid', te, AMBER],
      ];
      const k = 330 / Math.max(tc, te);
      return {
        chartType: 'line',
        yLabel: 'design pressure P, psi; height is the cylinder thickness in inches',
        series: range(100, 1500, 100).map((q) => ({x: q, y: cyl(q), highlight: q === p})),
        sketch: sketch(
          rows.flatMap(([name, v, color], i) => {
            const y = 50 + i * 68;
            return [
              t(170, y + 26, name, {a: 'end', b: 1, z: 18}),
              `<rect x="186" y="${y}" width="${r1(Math.max(3, v * k))}" height="38" fill="${color}"/>`,
              t(r1(194 + v * k), y + 26, `${v.toFixed(2)} in`, {a: 'start', z: 17}),
            ];
          }),
        ),
        stats: [
          {label: 'Cylinder', value: `${tc.toFixed(3)} in`},
          {label: 'Hemisphere', value: `${th.toFixed(3)} in (${((th / tc) * 100).toFixed(0)} %)`},
          {label: '2:1 ellipsoidal', value: `${te.toFixed(3)} in`},
        ],
        note: 'The hemisphere stays near half the cylinder; the ellipsoidal head is close to the cylinder, which makes welding them together easy.',
      };
    },
  },
  mechStepBar: {
    id: 'mechStepBar',
    title: 'The bar of Figure 10.4: load and heat',
    subtitle: 'Steel 20 in × 2 in², aluminium 10 in × 4 in², between rigid walls',
    formula: '$P_{ST} = -\\tfrac{3}{7}P - 446\\,\\Delta T, \\quad P_{AL} = \\tfrac{4}{7}P - 446\\,\\Delta T$',
    params: [
      {key: 'p', label: 'P (lb)', meaning: 'Load at the junction, towards the steel wall.', min: 0, max: 14000, step: 1000, default: 7000},
      {key: 'dt', label: 'ΔT (°F)', meaning: 'Temperature change of the whole bar.', min: -20, max: 20, step: 2, default: 0},
    ],
    compute: ({p, dt}) => {
      const heat = (7800 / 1.75 / 10) * dt;
      const pst = (-3 * p) / 7 - heat;
      const pal = (4 * p) / 7 - heat;
      const color = (n) => (Math.abs(n) < 1 ? '#e5e7eb' : n > 0 ? '#fecaca' : '#bfdbfe');
      const tag = (n) => (Math.abs(n) < 1 ? 'no stress' : n > 0 ? 'tension' : 'compression');
      return {
        chartType: 'line',
        yLabel: 'temperature change ΔT, °F; height is the steel stress in psi',
        series: range(-20, 20, 2).map((v) => ({x: v, y: ((-3 * p) / 7 - (7800 / 1.75 / 10) * v) / 2, highlight: v === dt})),
        sketch: sketch([
          fixedWall(60, 40, 190),
          line(580, 40, 580, 190, INK, {w: 5}),
          `<rect x="60" y="95" width="346" height="40" fill="${color(pst)}" stroke="${INK}" stroke-width="2"/>`,
          `<rect x="406" y="75" width="174" height="80" fill="${color(pal)}" stroke="${INK}" stroke-width="2"/>`,
          p ? force(406, 115, 406 - 40 - p / 250, 115, INK, 5) : '',
          p ? t(352, 86, `P = ${p}`, {b: 1, z: 17}) : '',
          t(200, 165, `steel ${Math.round(pst / 2)} psi`, {b: 1, z: 19}),
          t(200, 190, tag(pst), {z: 17, c: GRAY}),
          t(493, 185, `Al ${Math.round(pal / 4)} psi`, {b: 1, z: 19}),
          t(493, 210, tag(pal), {z: 17, c: GRAY}),
          t(30, 236, 'blue: compression, red: tension', {a: 'start', z: 15, c: GRAY}),
        ]),
        stats: [
          {label: 'P steel / P alum.', value: `${Math.round(pst)} / ${Math.round(pal)} lb`},
          {label: 'σ steel', value: `${Math.round(pst / 2)} psi`},
          {label: 'σ aluminium', value: `${Math.round(pal / 4)} psi`},
        ],
        note: 'Superposition: the load and the temperature effects are computed separately and added.',
      };
    },
  },
  mechShaft: {
    id: 'mechShaft',
    title: 'Power, torque and shaft stress',
    subtitle: 'A steel shaft, G = 80 GPa, 1 m long',
    formula: '$T = \\dfrac{P}{2\\pi f}, \\quad \\tau_{max} = \\dfrac{T c}{J}, \\quad \\phi = \\dfrac{TL}{JG}$',
    params: [
      {key: 'kw', label: 'Power (kW)', meaning: 'Power transmitted.', min: 5, max: 100, step: 5, default: 30},
      {key: 'rpm', label: 'Speed (rpm)', meaning: 'Rotational speed.', min: 100, max: 3000, step: 100, default: 900},
      {key: 'd', label: 'd (mm)', meaning: 'Outside diameter.', min: 20, max: 80, step: 5, default: 40},
      {key: 'k', label: 'dᵢ/d', meaning: 'Bore ratio; 0 is solid.', min: 0, max: 0.9, step: 0.1, default: 0},
    ],
    compute: ({kw, rpm, d, k}) => {
      const torque = (kw * 1000) / ((2 * Math.PI * rpm) / 60);
      const J = (Math.PI / 32) * d ** 4 * (1 - k ** 4);
      const tau = (torque * 1000 * (d / 2)) / J;
      const twist = ((torque * 1000 * 1000) / (J * 80000)) * (180 / Math.PI);
      const [x, y] = [170, 125];
      const R = 30 + d * 0.9;
      const reach = Math.min(130, tau * 1.4);
      return {
        chartType: 'line',
        yLabel: 'speed, 100 to 3000 rpm; height is the maximum shear stress in MPa',
        series: range(100, 3000, 100).map((n) => ({x: n, y: (((kw * 1000) / ((2 * Math.PI * n) / 60)) * 1000 * (d / 2)) / J, highlight: n === rpm})),
        sketch: sketch([
          circle(x, y, r1(R), '#dbeafe', BLUE),
          k ? circle(x, y, r1(R * k), '#fff', BLUE) : '',
          dot(x, y, INK, 4),
          line(410, r1(y - R), 410, r1(y + R), GRAY, {w: 2}),
          path(`M410 ${r1(y - R * k)}L${r1(410 - reach * k)} ${r1(y - R * k)}L${r1(410 - reach)} ${r1(y - R)}L410 ${r1(y - R)}Z`, '#fee2e2', RED, 2),
          path(`M410 ${r1(y + R * k)}L${r1(410 + reach * k)} ${r1(y + R * k)}L${r1(410 + reach)} ${r1(y + R)}L410 ${r1(y + R)}Z`, '#fee2e2', RED, 2),
          t(628, 40, `τ max ${tau.toFixed(1)} MPa`, {a: 'end', c: RED, b: 1, z: 20}),
          t(628, 236, `T = ${torque.toFixed(0)} N·m`, {a: 'end', b: 1, z: 18}),
        ]),
        stats: [
          {label: 'Torque', value: `${torque.toFixed(1)} N·m`},
          {label: 'τ max', value: `${tau.toFixed(1)} MPa`},
          {label: 'Twist over 1 m', value: `${twist.toFixed(2)}°`},
          {label: 'Weight vs solid', value: `${((1 - k * k) * 100).toFixed(0)} %`},
        ],
        note: 'Bore it to half the diameter: a quarter of the weight goes, the stress rises only about 7 %.',
      };
    },
  },
  mechFracture: {
    id: 'mechFracture',
    title: 'Fracture or yield?',
    subtitle: 'A wide plate with a through crack of length 2a (E = 200 GPa)',
    formula: '$K_I = \\sigma\\sqrt{\\pi a}, \\quad \\sigma_f = \\min\\left(\\sigma_y, \\dfrac{K_{IC}}{\\sqrt{\\pi a}}\\right)$',
    params: [
      {key: 'a', label: 'a (mm)', meaning: 'Half the crack length.', min: 1, max: 40, step: 1, default: 8},
      {key: 'kic', label: 'K_IC (MPa√m)', meaning: 'Fracture toughness.', min: 20, max: 150, step: 5, default: 60},
      {key: 'sy', label: 'σ_y (MPa)', meaning: 'Yield strength.', min: 250, max: 1500, step: 50, default: 600},
      {key: 's', label: 'σ (MPa)', meaning: 'Applied stress.', min: 50, max: 600, step: 25, default: 250},
    ],
    compute: ({a, kic, sy, s}) => {
      const brittle = (mm) => kic / Math.sqrt((Math.PI * mm) / 1000);
      const sf = (mm) => Math.min(sy, brittle(mm));
      const K = s * Math.sqrt((Math.PI * a) / 1000);
      const ac = ((kic / s) ** 2 / Math.PI) * 1000;
      const fails = s >= sf(a);
      const half = a * 2.6;
      return {
        chartType: 'line',
        yLabel: 'half crack length a, 1 to 40 mm; height is the failure stress in MPa',
        series: range(1, 40, 1).map((v) => ({x: v, y: sf(v), highlight: v === a})),
        sketch: sketch([
          box(170, 46, 300, 160, '', fails ? 'bad' : 'info'),
          ...[200, 260, 320, 380, 440].flatMap((x) => [
            force(x, 44, x, 44 - 10 - s / 25, INK, 3),
            force(x, 208, x, 208 + 10 + s / 25, INK, 3),
          ]),
          `<ellipse cx="320" cy="126" rx="${r1(half)}" ry="${r1(3 + a * 0.12)}" fill="#fff" stroke="${INK}" stroke-width="2"/>`,
          t(320, 170, `2a = ${2 * a} mm`, {b: 1, z: 18}),
          t(12, 80, `K = ${K.toFixed(1)}`, {a: 'start', b: 1, z: 20}),
          t(12, 108, `K_IC = ${kic}`, {a: 'start', z: 18}),
          t(628, 80, fails ? 'FAILS' : 'holds', {a: 'end', c: fails ? RED : GREEN, b: 1, z: 26}),
          t(628, 110, brittle(a) < sy ? 'limit: fracture' : 'limit: yield', {a: 'end', z: 16, c: GRAY}),
        ]),
        stats: [
          {label: 'K_I', value: `${K.toFixed(1)} MPa√m`},
          {label: 'Failure stress', value: `${sf(a).toFixed(0)} MPa`},
          {label: 'Critical a at σ', value: `${ac.toFixed(1)} mm`},
          {label: 'G = K²/E', value: `${((K * K) / 200000 * 1000).toFixed(1)} kJ/m²`},
        ],
        note: 'For short cracks or tough steel the plate yields first; lengthen the crack and fracture takes over. (Real transitions are smoother than this corner.)',
      };
    },
  },
};
