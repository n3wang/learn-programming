/**
 * Statics formula explorers. Besides the chart, each returns a `sketch`: a live
 * picture of the loads, drawn with the quiz diagram kit (640 x 250).
 */
import {
  AMBER,
  BLUE,
  GRAY,
  GREEN,
  INK,
  RED,
  arrow,
  box,
  dot,
  line,
  renderDiagram,
  t,
} from '@site/src/data/quizDiagrams/kit';

const RAD = Math.PI / 180;
const r1 = (n) => +n.toFixed(1);
const newtons = (n) => `${Math.abs(n) >= 100 ? n.toFixed(0) : n.toFixed(1)} N`;
const sketch = (parts) => renderDiagram({draw: () => parts}, false);
const range = (from, to, step) =>
  Array.from({length: Math.round((to - from) / step) + 1}, (_, i) => from + i * step);
/** An arrow that disappears instead of drawing a stray head when too short. */
const force = (x1, y1, x2, y2, color, w = 4) =>
  Math.hypot(x2 - x1, y2 - y1) < 6 ? '' : arrow(r1(x1), r1(y1), r1(x2), r1(y2), color, {w});

export const STATICS_PRESETS = {
  staticsResultant: {
    id: 'staticsResultant',
    title: 'Adding two forces',
    subtitle: 'Parallelogram law: the resultant is the diagonal',
    formula: '$F_R = \\sqrt{F_1^2 + F_2^2 + 2F_1F_2\\cos\\theta}$',
    params: [
      {key: 'f1', label: 'F₁ (N)', meaning: 'Along the horizontal.', min: 10, max: 100, step: 5, default: 60},
      {key: 'f2', label: 'F₂ (N)', meaning: 'At the angle θ from F₁.', min: 10, max: 100, step: 5, default: 80},
      {key: 'theta', label: 'θ (degrees)', meaning: 'Angle between the two forces.', min: 0, max: 180, step: 5, default: 90},
    ],
    compute: ({f1, f2, theta}) => {
      const fr = (a) => Math.sqrt(Math.max(0, f1 * f1 + f2 * f2 + 2 * f1 * f2 * Math.cos(a * RAD)));
      const s = 1.9;
      const [ox, oy] = [240, 205];
      const x1 = ox + f1 * s;
      const x2 = ox + f2 * s * Math.cos(theta * RAD);
      const y2 = oy - f2 * s * Math.sin(theta * RAD);
      const xr = x2 + f1 * s;
      const alpha = Math.atan2(f2 * Math.sin(theta * RAD), f1 + f2 * Math.cos(theta * RAD)) / RAD;
      return {
        chartType: 'line',
        yLabel: 'angle θ between the forces, 0° to 180°',
        series: range(0, 180, 5).map((a) => ({x: a, y: fr(a), highlight: a === theta})),
        sketch: sketch([
          line(x1, oy, r1(xr), r1(y2), GRAY, {w: 2, d: 1}),
          line(r1(x2), r1(y2), r1(xr), r1(y2), GRAY, {w: 2, d: 1}),
          force(ox, oy, x1, oy, BLUE),
          force(ox, oy, x2, y2, GREEN),
          force(ox, oy, xr, y2, RED, 5),
          dot(ox, oy, INK, 6),
          t(r1((ox + x1) / 2), oy + 24, 'F₁', {c: BLUE, b: 1, z: 18}),
          t(r1((ox + x2) / 2) - 18, r1((oy + y2) / 2) - 8, 'F₂', {c: GREEN, b: 1, z: 18}),
          t(20, 36, `F_R = ${newtons(fr(theta))}`, {a: 'start', c: RED, b: 1, z: 24}),
        ]),
        stats: [
          {label: 'Resultant', value: newtons(fr(theta))},
          {label: 'Its angle from F₁', value: `${alpha.toFixed(1)}°`},
        ],
        note: 'Largest when the forces point the same way (F₁ + F₂), smallest when opposed (|F₁ − F₂|).',
      };
    },
  },

  staticsMoment: {
    id: 'staticsMoment',
    title: 'Moment of a force about a pivot',
    subtitle: 'Only the perpendicular distance d turns the bar',
    formula: '$M_O = F\\,d = F\\,r\\sin\\varphi$',
    params: [
      {key: 'f', label: 'F (N)', meaning: 'Force at the free end.', min: 20, max: 500, step: 10, default: 200},
      {key: 'r', label: 'r (m)', meaning: 'Length of the bar from the pivot O.', min: 0.5, max: 5, step: 0.5, default: 3},
      {key: 'phi', label: 'φ (degrees)', meaning: 'Angle between the bar and the force.', min: 0, max: 180, step: 5, default: 30},
    ],
    compute: ({f, r, phi}) => {
      const m = (a) => f * r * Math.sin(a * RAD);
      const [ox, oy] = [250, 126];
      const tipX = ox + r * 48;
      const u = [Math.cos(phi * RAD), -Math.sin(phi * RAD)];
      const len = 30 + f * 0.14;
      // foot of the perpendicular from O onto the line of action
      const k = (ox - tipX) * u[0];
      const foot = [tipX + k * u[0], oy + k * u[1]];
      return {
        chartType: 'line',
        yLabel: 'angle φ between bar and force, 0° to 180°',
        series: range(0, 180, 5).map((a) => ({x: a, y: m(a), highlight: a === phi})),
        sketch: sketch([
          line(r1(tipX - u[0] * 500), r1(oy - u[1] * 500), r1(tipX + u[0] * 200), r1(oy + u[1] * 200), GRAY, {w: 1.5, d: 1}),
          box(ox, oy - 6, r1(tipX - ox), 12, '', 'gray'),
          line(ox, oy, r1(foot[0]), r1(foot[1]), AMBER, {w: 4}),
          force(tipX, oy, tipX + u[0] * len, oy + u[1] * len, RED, 5),
          dot(ox, oy, INK, 9),
          t(ox - 24, oy + 6, 'O', {b: 1, z: 20}),
          t(r1((ox + tipX) / 2), phi < 90 ? oy - 16 : oy + 32, `r = ${r} m`, {b: 1, z: 17}),
          t(20, 36, `d = ${(r * Math.sin(phi * RAD)).toFixed(2)} m`, {a: 'start', c: AMBER, b: 1, z: 22}),
          t(20, 66, `M = ${m(phi).toFixed(0)} N·m`, {a: 'start', c: RED, b: 1, z: 22}),
        ]),
        stats: [
          {label: 'Perpendicular distance d', value: `${(r * Math.sin(phi * RAD)).toFixed(2)} m`},
          {label: 'Moment about O', value: `${m(phi).toFixed(0)} N·m`},
        ],
        note: 'At 0° or 180° the line of action passes through O, so there is no moment at all.',
      };
    },
  },

  staticsLineLoad: {
    id: 'staticsLineLoad',
    title: 'Resultant of a line load',
    subtitle: 'F_R is the area of the load diagram; it acts through the centroid (orange)',
    formula: '$F_R = \\dfrac{(w_1+w_2)L}{2}, \\qquad \\bar{x} = \\dfrac{L\\,(w_1+2w_2)}{3\\,(w_1+w_2)}$',
    params: [
      {key: 'w1', label: 'w₁ (N/m)', meaning: 'Intensity at the left end.', min: 0, max: 800, step: 50, default: 400},
      {key: 'w2', label: 'w₂ (N/m)', meaning: 'Intensity at the right end.', min: 0, max: 800, step: 50, default: 400},
      {key: 'len', label: 'L (m)', meaning: 'Loaded length.', min: 1, max: 8, step: 0.5, default: 4},
    ],
    compute: ({w1, w2, len}) => {
      const fr = ((w1 + w2) * len) / 2;
      const xbar = w1 + w2 ? (len * (w1 + 2 * w2)) / (3 * (w1 + w2)) : len / 2;
      const [left, base] = [80, 195];
      const px = 62 * len;
      const h = (w) => w * 0.1;
      const at = left + (xbar / len) * px;
      return {
        chartType: 'line',
        yLabel: 'position along the beam (m); height is w in N/m',
        series: [
          {x: 0, y: 0},
          {x: 0, y: w1},
          {x: len, y: w2},
          {x: len, y: 0},
        ],
        shadeToX: len,
        refLineX: xbar,
        sketch: sketch([
          line(left, r1(base - h(w1)), r1(left + px), r1(base - h(w2)), BLUE, {w: 2}),
          range(0, 1, 1 / 10).map((p) => {
            const x = left + p * px;
            return force(x, base - h(w1 + p * (w2 - w1)), x, base - 2, BLUE, 2);
          }),
          box(left, base, r1(px), 14, '', 'gray'),
          fr ? force(at, 40, at, base - 2, RED, 6) : '',
          fr ? t(r1(at), 30, `F_R = ${newtons(fr)}`, {c: RED, b: 1, z: 18}) : '',
          t(r1(at), base + 38, `x̄ = ${xbar.toFixed(2)} m`, {c: AMBER, b: 1, z: 18}),
        ]),
        stats: [
          {label: 'Resultant F_R', value: newtons(fr)},
          {label: 'Distance from the left end', value: `${xbar.toFixed(2)} m`},
        ],
        note: 'Uniform load: x̄ = L/2. Triangle: x̄ is one third of L from the tall end.',
      };
    },
  },

  staticsBeam: {
    id: 'staticsBeam',
    title: 'Reactions of a simply supported beam',
    subtitle: 'Pin at A, roller at B, one point load. The chart shows A_y',
    formula: '$A_y = P\\,\\dfrac{L-a}{L}, \\qquad B_y = P\\,\\dfrac{a}{L}$',
    params: [
      {key: 'p', label: 'P (N)', meaning: 'Downward point load.', min: 50, max: 1000, step: 50, default: 300},
      {key: 'len', label: 'L (m)', meaning: 'Span between the supports.', min: 2, max: 10, step: 1, default: 6},
      {key: 'a', label: 'a (m)', meaning: 'Load position from A (never beyond B).', min: 0, max: 10, step: 0.5, default: 2},
    ],
    compute: ({p, len, a}) => {
      const x = Math.min(a, len);
      const ay = (p * (len - x)) / len;
      const by = p - ay;
      const [left, right, y] = [80, 560, 120];
      const at = left + (x / len) * (right - left);
      const h = (n) => (n / p) * 80;
      return {
        chartType: 'line',
        yLabel: 'load position a (m); height is A_y in N',
        series: range(0, len, 0.5).map((s) => ({x: s, y: (p * (len - s)) / len, highlight: s === x})),
        sketch: sketch([
          box(left, y, right - left, 14, '', 'gray'),
          force(at, 30, at, y - 2, RED, 6),
          t(r1(at), 22, `P = ${newtons(p)}`, {c: RED, b: 1, z: 17}),
          force(left, y + 16 + h(ay), left, y + 16, GREEN, 6),
          force(right, y + 16 + h(by), right, y + 16, GREEN, 6),
          t(left, 238, `A_y = ${newtons(ay)}`, {c: GREEN, b: 1, z: 18}),
          t(right, 238, `B_y = ${newtons(by)}`, {c: GREEN, b: 1, z: 18}),
          dot(left, y + 7, INK, 7),
          dot(right, y + 7, INK, 7),
        ]),
        stats: [
          {label: 'A_y', value: newtons(ay)},
          {label: 'B_y', value: newtons(by)},
          {label: 'A_y + B_y', value: newtons(ay + by)},
        ],
        note: 'The nearer support takes the larger share. The two reactions always add up to P.',
      };
    },
  },

  staticsFriction: {
    id: 'staticsFriction',
    title: 'Pushing the table of Example 1.4',
    subtitle: 'Largest P before both legs slip',
    formula: '$P_{max} = \\dfrac{\\mu_s W}{\\cos\\theta - \\mu_s\\sin\\theta}$',
    params: [
      {key: 'mu', label: 'μ_s', meaning: 'Coefficient of static friction.', min: 0.05, max: 0.5, step: 0.05, default: 0.3},
      {key: 'theta', label: 'θ (degrees)', meaning: 'How steeply you push downwards.', min: 0, max: 60, step: 5, default: 30},
      {key: 'w', label: 'W (N)', meaning: 'Load on the table.', min: 100, max: 1000, step: 50, default: 500},
    ],
    compute: ({mu, theta, w}) => {
      const pmax = (a) => (mu * w) / (Math.cos(a * RAD) - mu * Math.sin(a * RAD));
      const p = pmax(theta);
      const na = (3 * w + 2 * p * Math.cos(theta * RAD)) / 6;
      const nb = w + p * Math.sin(theta * RAD) - na;
      const [ax, bx, top, floor] = [170, 440, 80, 200];
      const u = [Math.cos(theta * RAD), Math.sin(theta * RAD)];
      return {
        chartType: 'line',
        yLabel: 'push angle θ, 0° to 60°; height is P_max in N',
        series: range(0, 60, 5).map((a) => ({x: a, y: pmax(a), highlight: a === theta})),
        sketch: sketch([
          box(ax, top, bx - ax, 14, '', 'gray'),
          box(ax, top, 12, floor - top, '', 'gray'),
          box(bx - 12, top, 12, floor - top, '', 'gray'),
          line(100, floor, 540, floor, INK, {w: 2}),
          force(305, 24, 305, top - 2, INK, 5),
          t(305, 18, `W = ${newtons(w)}`, {b: 1, z: 16}),
          force(bx + u[0] * 80, top - u[1] * 80, bx + 2, top, RED, 6),
          t(r1(bx + u[0] * 80) + 10, r1(top - u[1] * 80) + 6, `P = ${newtons(p)}`, {a: 'start', c: RED, b: 1, z: 18}),
          force(ax + 6, floor + 12, ax + 70, floor + 12, AMBER),
          force(bx - 6, floor + 12, bx + 58, floor + 12, AMBER),
          t(305, floor - 24, 'friction = μN at each leg', {c: AMBER, b: 1, z: 15}),
          force(ax - 16, floor + 44, ax - 16, floor - 6, GREEN),
          force(bx + 16, floor + 44, bx + 16, floor - 6, GREEN),
          t(ax - 24, floor + 40, `N_A ${newtons(na)}`, {a: 'end', c: GREEN, b: 1, z: 15}),
          t(bx + 26, floor + 40, `N_B ${newtons(nb)}`, {a: 'start', c: GREEN, b: 1, z: 15}),
        ]),
        stats: [
          {label: 'P_max', value: newtons(p)},
          {label: 'N_A', value: newtons(na)},
          {label: 'N_B', value: newtons(nb)},
        ],
        note: 'Pushing more steeply presses the table into the floor, so friction rises and you need more force.',
      };
    },
  },
  staticsHolePlate: {
    id: 'staticsHolePlate',
    title: 'A plate with a hole',
    subtitle: '200 × 120 mm plate: move the hole and watch the centroid run away from it',
    formula: '$\\bar{x} = \\dfrac{A_p x_p - A_h x_h}{A_p - A_h}$',
    params: [
      {key: 'r', label: 'r (mm)', meaning: 'Radius of the hole.', min: 10, max: 50, step: 5, default: 40},
      {key: 'xh', label: 'x_h (mm)', meaning: 'Where the hole’s centre is, from the left edge.', min: 50, max: 150, step: 5, default: 150},
    ],
    compute: ({r, xh}) => {
      const ap = 200 * 120;
      const ah = Math.PI * r * r;
      const xc = (x) => (ap * 100 - ah * x) / (ap - ah);
      const x = xc(xh);
      const [ox, oy, s] = [120, 30, 1.6];
      return {
        chartType: 'line',
        yLabel: 'hole position x_h, 50 to 150 mm; height is x̄ in mm',
        series: range(50, 150, 5).map((v) => ({x: v, y: xc(v), highlight: v === xh})),
        sketch: sketch([
          box(ox, oy, 200 * s, 120 * s, '', 'info'),
          `<circle cx="${r1(ox + xh * s)}" cy="${oy + 60 * s}" r="${r1(r * s)}" fill="#fff" stroke="${BLUE}" stroke-width="2"/>`,
          line(ox + 100 * s, oy - 14, ox + 100 * s, oy + 120 * s + 10, GRAY, {w: 2, d: 1}),
          dot(r1(ox + x * s), oy + 60 * s, RED, 7),
          t(r1(ox + x * s), oy + 60 * s - 14, 'C', {c: RED, b: 1, z: 18}),
          t(ox + 100 * s, 242, 'middle of the plate', {c: GRAY, z: 14}),
          t(628, 60, `x̄ = ${x.toFixed(1)} mm`, {a: 'end', c: RED, b: 1, z: 20}),
        ]),
        stats: [
          {label: 'Area left', value: `${(ap - ah).toFixed(0)} mm²`},
          {label: 'x̄', value: `${x.toFixed(2)} mm`},
          {label: 'Shift from middle', value: `${(x - 100).toFixed(2)} mm`},
        ],
        note: 'The hole counts as negative area, so the centroid moves away from it: farther for a bigger hole or one nearer an edge.',
      };
    },
  },

  staticsPappus: {
    id: 'staticsPappus',
    title: 'Pappus: spinning a circle into a ring',
    subtitle: 'Area × path of its centroid = volume; rim × path = surface',
    formula: '$V = \\phi R\\,(\\pi a^2), \\quad S = \\phi R\\,(2\\pi a)$',
    params: [
      {key: 'a', label: 'a (cm)', meaning: 'Radius of the circle being spun.', min: 1, max: 5, step: 0.5, default: 3},
      {key: 'R', label: 'R (cm)', meaning: 'From the spin axis to the circle’s centre.', min: 5, max: 12, step: 1, default: 8},
      {key: 'phi', label: 'φ (degrees)', meaning: 'How far round you spin it.', min: 30, max: 360, step: 30, default: 360},
    ],
    compute: ({a, R, phi}) => {
      const vol = (deg) => deg * RAD * R * Math.PI * a * a;
      const area = phi * RAD * R * 2 * Math.PI * a;
      const [cx, cy, s] = [320, 112, 11];
      return {
        chartType: 'line',
        yLabel: 'angle of spin φ, 30° to 360°; height is V in cm³',
        series: range(30, 360, 30).map((d) => ({x: d, y: vol(d), highlight: d === phi})),
        sketch: sketch([
          line(cx, 16, cx, 206, INK, {w: 2, d: 1}),
          `<circle cx="${cx + R * s}" cy="${cy}" r="${a * s}" fill="#dbeafe" stroke="${BLUE}" stroke-width="3"/>`,
          dot(cx + R * s, cy, INK, 5),
          phi === 360 ? `<circle cx="${cx - R * s}" cy="${cy}" r="${a * s}" fill="#dbeafe" stroke="${BLUE}" stroke-width="3"/>` : '',
          force(cx, 196, cx + R * s, 196, AMBER, 3),
          t(cx + R * s + 10, 201, `R = ${R} cm`, {a: 'start', c: AMBER, b: 1, z: 16}),
          t(20, 232, `V = ${vol(phi).toFixed(0)} cm³`, {a: 'start', c: BLUE, b: 1, z: 20}),
          t(620, 232, `S = ${area.toFixed(0)} cm²`, {a: 'end', c: GREEN, b: 1, z: 20}),
        ]),
        stats: [
          {label: 'Centroid travels', value: `${(phi * RAD * R).toFixed(1)} cm`},
          {label: 'Volume', value: `${vol(phi).toFixed(1)} cm³`},
          {label: 'Curved surface', value: `${area.toFixed(1)} cm²`},
        ],
        note: 'Both grow in proportion to R: moving the circle out lengthens the path of its centroid. S is the curved surface only, without the two end discs of a part turn.',
      };
    },
  },

  staticsParallelAxis: {
    id: 'staticsParallelAxis',
    title: 'Moving the axis away from a rectangle',
    subtitle: 'Parallel-axis theorem: the centroidal value plus A d²',
    formula: '$I = \\bar{I} + A d^2 = \\dfrac{b h^3}{12} + b h\\,d^2$',
    params: [
      {key: 'b', label: 'b (cm)', meaning: 'Width, along the axis.', min: 2, max: 12, step: 1, default: 6},
      {key: 'h', label: 'h (cm)', meaning: 'Height, away from the axis.', min: 2, max: 10, step: 1, default: 4},
      {key: 'd', label: 'd (cm)', meaning: 'From the centroid to the new axis.', min: 0, max: 8, step: 0.5, default: 2},
    ],
    compute: ({b, h, d}) => {
      const ibar = (b * h ** 3) / 12;
      const at = (x) => ibar + b * h * x * x;
      const [cx, cy, s] = [270, 72, 13];
      return {
        chartType: 'line',
        yLabel: 'distance d of the axis from the centroid, 0 to 8 cm; height is I in cm⁴',
        series: range(0, 8, 0.5).map((x) => ({x, y: at(x), highlight: x === d})),
        sketch: sketch([
          box(cx - (b * s) / 2, cy - (h * s) / 2, b * s, h * s, '', 'info'),
          dot(cx, cy, INK, 5),
          line(100, cy, 440, cy, GRAY, {w: 2, d: 1}),
          t(96, cy + 5, 'centroidal', {a: 'end', c: GRAY, z: 14}),
          line(100, r1(cy + d * s), 440, r1(cy + d * s), RED, {w: 3}),
          t(446, r1(cy + d * s) + 5, 'axis', {a: 'start', c: RED, b: 1, z: 15}),
          force(cx + (b * s) / 2 + 24, cy, cx + (b * s) / 2 + 24, cy + d * s, AMBER, 3),
          t(628, 40, `Ī = ${ibar.toFixed(0)} cm⁴`, {a: 'end', b: 1, z: 18}),
          t(628, 66, `A d² = ${(b * h * d * d).toFixed(0)} cm⁴`, {a: 'end', c: AMBER, b: 1, z: 18}),
          t(628, 92, `I = ${at(d).toFixed(0)} cm⁴`, {a: 'end', c: RED, b: 1, z: 20}),
        ]),
        stats: [
          {label: 'Ī (own axis)', value: `${ibar.toFixed(1)} cm⁴`},
          {label: 'I (moved axis)', value: `${at(d).toFixed(1)} cm⁴`},
          {label: 'Radius of gyration', value: `${Math.sqrt(at(d) / (b * h)).toFixed(2)} cm`},
        ],
        note: 'Set d = h/2 and the axis lies on the edge: the total becomes b h³/3, four times the centroidal value.',
      };
    },
  },

  staticsRotation: {
    id: 'staticsRotation',
    title: 'Turning the axes: principal moments',
    subtitle: 'I about the x′ axis as it rotates from x',
    formula: "$I_{x'} = \\dfrac{I_x+I_y}{2} + \\dfrac{I_x-I_y}{2}\\cos 2\\theta - I_{xy}\\sin 2\\theta$",
    params: [
      {key: 'ix', label: 'Iₓ (cm⁴)', meaning: 'About the x axis.', min: 6, max: 30, step: 1, default: 20},
      {key: 'iy', label: 'I_y (cm⁴)', meaning: 'About the y axis.', min: 6, max: 30, step: 1, default: 8},
      {key: 'ixy', label: 'I_xy (cm⁴)', meaning: 'Product of inertia; zero for a symmetric section.', min: -6, max: 6, step: 1, default: 4},
      {key: 'theta', label: 'θ (degrees)', meaning: 'Rotation of the x′ axis.', min: 0, max: 180, step: 5, default: 30},
    ],
    compute: ({ix, iy, ixy, theta}) => {
      const avg = (ix + iy) / 2;
      const half = (ix - iy) / 2;
      const at = (a) => avg + half * Math.cos(2 * a * RAD) - ixy * Math.sin(2 * a * RAD);
      const R = Math.hypot(half, ixy);
      const top = R < 1e-9 ? 0 : (Math.atan2(-ixy, half) / 2 / RAD + 180) % 180;
      const [ox, oy] = [200, 125];
      const ray = (a, len) => [r1(ox + len * Math.cos(a * RAD)), r1(oy - len * Math.sin(a * RAD))];
      const axis = (a, len, color, o) => line(...ray(a + 180, len), ...ray(a, len), color, o);
      return {
        chartType: 'line',
        yLabel: 'rotation θ, 0° to 180°; height is I about x′ in cm⁴',
        series: range(0, 180, 5).map((a) => ({x: a, y: at(a), highlight: a === theta})),
        sketch: sketch([
          line(80, oy, 320, oy, GRAY, {w: 2}),
          line(ox, 15, ox, 235, GRAY, {w: 2}),
          t(330, oy + 5, 'x', {c: GRAY, z: 15}),
          R < 1e-9 ? '' : axis(top, 105, RED, {w: 3, d: 1}),
          R < 1e-9 ? '' : axis(top + 90, 105, GREEN, {w: 3, d: 1}),
          axis(theta, 90, BLUE, {w: 4}),
          t(...ray(theta, 112), 'x′', {c: BLUE, b: 1, z: 18}),
          t(390, 60, `I_x′ = ${at(theta).toFixed(2)}`, {a: 'start', c: BLUE, b: 1, z: 20}),
          t(390, 110, `I_max = ${(avg + R).toFixed(2)}`, {a: 'start', c: RED, b: 1, z: 20}),
          t(390, 145, `I_min = ${(avg - R).toFixed(2)}`, {a: 'start', c: GREEN, b: 1, z: 20}),
          t(390, 195, R < 1e-9 ? 'every axis is principal' : `max axis at ${top.toFixed(1)}°`, {a: 'start', z: 17}),
        ]),
        stats: [
          {label: 'I about x′', value: `${at(theta).toFixed(2)} cm⁴`},
          {label: 'I_max, I_min', value: `${(avg + R).toFixed(2)}, ${(avg - R).toFixed(2)}`},
          {label: 'Sum (never changes)', value: `${(ix + iy).toFixed(0)} cm⁴`},
        ],
        note: 'The red and green dashed lines are the principal axes, at right angles; there the product of inertia is zero.',
      };
    },
  },
};
